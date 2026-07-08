import uuid
from datetime import timedelta

import jwt
from app.extensions import db
from app.models.email_verification_token import EmailVerificationToken
from app.models.password_reset_token import PasswordResetToken
from app.models.refresh_session import RefreshSession
from app.models.role import Role
from app.models.user import User
from app.utils.email import maybe_email_payload
from app.utils.security import (
    decode_jwt,
    encode_jwt,
    generate_random_token,
    hash_password,
    sha256_digest,
    utcnow,
    verify_password,
)
from app.utils.validators import (
    ValidationError,
    ensure_email,
    ensure_name,
    ensure_password_strength,
    ensure_phone,
)
from flask import current_app, request


class ServiceError(Exception):
    def __init__(
        self, message: str, status_code: int = 400, errors: dict | None = None
    ):
        super().__init__(message)
        self.message = message
        self.status_code = status_code
        self.errors = errors or {}


def ensure_roles_exist():
    for name, description in (
        ("USER", "Customer account"),
        ("ADMIN", "Administrator account"),
    ):
        if not Role.query.filter_by(name=name).first():
            db.session.add(Role(name=name, description=description))
    db.session.commit()


def _issue_access_token(user: User) -> str:
    return encode_jwt(
        {
            "sub": str(user.id),
            "email": user.email,
            "role": user.role,
            "type": "access",
        },
        current_app.config["ACCESS_TOKEN_EXPIRES"],
    )


def _issue_refresh_token(user: User):
    jti = uuid.uuid4().hex
    token = encode_jwt(
        {
            "sub": str(user.id),
            "role": user.role,
            "type": "refresh",
            "jti": jti,
        },
        current_app.config["REFRESH_TOKEN_EXPIRES"],
    )
    expires_at = utcnow() + current_app.config["REFRESH_TOKEN_EXPIRES"]

    session = RefreshSession(
        user_id=user.id,
        jti=jti,
        token_hash=sha256_digest(token),
        expires_at=expires_at,
        ip_address=request.headers.get("X-Forwarded-For", request.remote_addr),
        user_agent=(request.user_agent.string or "")[:255],
    )
    db.session.add(session)
    db.session.commit()
    return token, session


def _revoke_session(session: RefreshSession | None):
    if session and session.revoked_at is None:
        session.revoked_at = utcnow()
        db.session.commit()


def build_auth_payload(user: User):
    access_token = _issue_access_token(user)
    refresh_token, _ = _issue_refresh_token(user)
    return {
        "user": user.to_dict(),
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "Bearer",
        "access_token_expires_in": int(
            current_app.config["ACCESS_TOKEN_EXPIRES"].total_seconds()
        ),
    }


def register_user(payload: dict):
    ensure_roles_exist()

    first_name = (payload.get("first_name") or "").strip()
    last_name = (payload.get("last_name") or "").strip()
    email = ensure_email((payload.get("email") or "").strip())
    phone = (payload.get("phone") or "").strip() or None
    password = payload.get("password") or ""
    confirm_password = payload.get("confirm_password") or ""

    ensure_name("first_name", first_name)
    ensure_name("last_name", last_name)
    ensure_phone(phone)
    ensure_password_strength(password)

    if password != confirm_password:
        raise ServiceError(
            "Validation failed", 422, {"confirm_password": "Passwords do not match"}
        )

    if User.query.filter_by(email=email).first():
        raise ServiceError(
            "An account with this email already exists",
            409,
            {"email": "Email already in use"},
        )

    user = User(
        first_name=first_name,
        last_name=last_name,
        email=email,
        phone=phone,
        password_hash=hash_password(password),
        role="USER",
        email_verified=False,
    )
    db.session.add(user)
    db.session.commit()

    verification_meta = create_email_verification(user)
    return {**build_auth_payload(user), **verification_meta}


def login_user(payload: dict):
    email = ensure_email((payload.get("email") or "").strip())
    password = payload.get("password") or ""

    user = User.query.filter_by(email=email, is_active=True).first()
    if not user or not verify_password(password, user.password_hash):
        raise ServiceError(
            "Invalid email or password",
            401,
            {"credentials": "Invalid email or password"},
        )

    return build_auth_payload(user)


def _extract_refresh_token(provided_refresh_token: str | None = None) -> str:
    return provided_refresh_token or request.cookies.get("samcart_refresh_token") or ""


def refresh_user_session(provided_refresh_token: str | None = None):
    token = _extract_refresh_token(provided_refresh_token)
    if not token:
        raise ServiceError("Refresh token is missing", 401)

    try:
        payload = decode_jwt(token)
    except jwt.PyJWTError as exc:
        raise ServiceError("Refresh token is invalid or expired", 401) from exc

    if payload.get("type") != "refresh":
        raise ServiceError("Refresh token is invalid", 401)

    session = RefreshSession.query.filter_by(jti=payload.get("jti")).first()
    if not session or session.revoked_at is not None or session.expires_at < utcnow():
        raise ServiceError("Refresh token is no longer valid", 401)

    if session.token_hash != sha256_digest(token):
        raise ServiceError("Refresh token is invalid", 401)

    user = User.query.filter_by(id=int(payload.get("sub")), is_active=True).first()
    if not user:
        raise ServiceError("User not found", 404)

    _revoke_session(session)
    return build_auth_payload(user)


def logout_user(provided_refresh_token: str | None = None):
    token = _extract_refresh_token(provided_refresh_token)
    if token:
        try:
            payload = decode_jwt(token)
            session = RefreshSession.query.filter_by(jti=payload.get("jti")).first()
            _revoke_session(session)
        except jwt.PyJWTError:
            pass
    return {"logged_out": True}


def get_current_user(user_id: int):
    user = User.query.filter_by(id=user_id, is_active=True).first()
    if not user:
        raise ServiceError("User not found", 404)
    return user


def update_profile(user: User, payload: dict):
    first_name = (payload.get("first_name") or user.first_name).strip()
    last_name = (payload.get("last_name") or user.last_name).strip()
    phone = (payload.get("phone") or "").strip() or None
    avatar_url = (payload.get("avatar_url") or "").strip() or None

    ensure_name("first_name", first_name)
    ensure_name("last_name", last_name)
    ensure_phone(phone)

    user.first_name = first_name
    user.last_name = last_name
    user.phone = phone
    user.avatar_url = avatar_url
    db.session.commit()
    return user


def change_password(user: User, payload: dict):
    current_password = payload.get("current_password") or ""
    new_password = payload.get("new_password") or ""
    confirm_password = payload.get("confirm_password") or ""

    if not verify_password(current_password, user.password_hash):
        raise ServiceError(
            "Current password is incorrect",
            422,
            {"current_password": "Current password is incorrect"},
        )

    ensure_password_strength(new_password)
    if new_password != confirm_password:
        raise ServiceError(
            "Validation failed", 422, {"confirm_password": "Passwords do not match"}
        )

    user.password_hash = hash_password(new_password)
    db.session.commit()
    return user


def delete_account(user: User, payload: dict):
    password = payload.get("password") or ""
    if not verify_password(password, user.password_hash):
        raise ServiceError(
            "Password is incorrect", 422, {"password": "Password is incorrect"}
        )

    RefreshSession.query.filter_by(user_id=user.id).delete()
    PasswordResetToken.query.filter_by(user_id=user.id).delete()
    EmailVerificationToken.query.filter_by(user_id=user.id).delete()
    db.session.delete(user)
    db.session.commit()
    return {"deleted": True}


def create_password_reset(email: str):
    normalized_email = ensure_email((email or "").strip())
    user = User.query.filter_by(email=normalized_email, is_active=True).first()
    if not user:
        return {"sent": True}

    raw_token = generate_random_token(32)
    record = PasswordResetToken(
        user_id=user.id,
        token_hash=sha256_digest(raw_token),
        expires_at=utcnow() + current_app.config["PASSWORD_RESET_TOKEN_EXPIRES"],
    )
    db.session.add(record)
    db.session.commit()
    return {"sent": True, **(maybe_email_payload("reset-password", raw_token) or {})}


def reset_password(payload: dict):
    token = payload.get("token") or ""
    password = payload.get("password") or ""
    confirm_password = payload.get("confirm_password") or ""

    ensure_password_strength(password)
    if password != confirm_password:
        raise ServiceError(
            "Validation failed", 422, {"confirm_password": "Passwords do not match"}
        )

    record = PasswordResetToken.query.filter_by(token_hash=sha256_digest(token)).first()
    if not record or record.used_at is not None or record.expires_at < utcnow():
        raise ServiceError("Reset token is invalid or expired", 400)

    user = User.query.filter_by(id=record.user_id, is_active=True).first()
    if not user:
        raise ServiceError("User not found", 404)

    user.password_hash = hash_password(password)
    record.used_at = utcnow()
    db.session.commit()
    return {"reset": True}


def create_email_verification(user: User):
    raw_token = generate_random_token(32)
    record = EmailVerificationToken(
        user_id=user.id,
        token_hash=sha256_digest(raw_token),
        expires_at=utcnow() + current_app.config["EMAIL_VERIFICATION_TOKEN_EXPIRES"],
    )
    db.session.add(record)
    db.session.commit()
    return maybe_email_payload("verify-email", raw_token) or {}


def verify_email_token(token: str):
    record = EmailVerificationToken.query.filter_by(
        token_hash=sha256_digest(token)
    ).first()
    if not record or record.used_at is not None or record.expires_at < utcnow():
        raise ServiceError("Verification token is invalid or expired", 400)

    user = User.query.filter_by(id=record.user_id, is_active=True).first()
    if not user:
        raise ServiceError("User not found", 404)

    user.email_verified = True
    record.used_at = utcnow()
    db.session.commit()
    return user


def resend_verification(user: User):
    if user.email_verified:
        return {"already_verified": True}
    return create_email_verification(user)


def check_auth_state(access_user=None, refresh_user=None):
    user = access_user or refresh_user
    if not user:
        return {"authenticated": False, "user": None}
    return {"authenticated": True, "user": user.to_dict()}


def handle_validation_error(exc: ValidationError):
    raise ServiceError("Validation failed", 422, exc.errors) from exc
