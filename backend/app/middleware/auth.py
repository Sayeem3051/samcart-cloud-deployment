from functools import wraps

import jwt
from app.models.refresh_session import RefreshSession
from app.models.user import User
from app.utils.responses import error
from app.utils.security import decode_jwt, sha256_digest, utcnow
from flask import g, request


def _extract_access_token() -> str | None:
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        return auth_header.split(" ", 1)[1].strip()

    cookie_token = request.cookies.get("samcart_access_token")
    if cookie_token:
        return cookie_token

    return None


def get_authenticated_user_from_access_token() -> User | None:
    token = _extract_access_token()
    if not token:
        return None

    try:
        payload = decode_jwt(token)
    except jwt.PyJWTError:
        return None

    if payload.get("type") != "access":
        return None

    try:
        user_id = int(payload.get("sub"))
    except (TypeError, ValueError):
        return None

    return User.query.filter_by(id=user_id, is_active=True).first()


def get_authenticated_user_from_refresh_cookie() -> User | None:
    token = request.cookies.get("samcart_refresh_token")
    if not token:
        return None

    try:
        payload = decode_jwt(token)
    except jwt.PyJWTError:
        return None

    if payload.get("type") != "refresh":
        return None

    session = RefreshSession.query.filter_by(jti=payload.get("jti")).first()
    if not session or session.revoked_at is not None or session.expires_at < utcnow():
        return None

    if session.token_hash != sha256_digest(token):
        return None

    try:
        user_id = int(payload.get("sub"))
    except (TypeError, ValueError):
        return None

    return User.query.filter_by(id=user_id, is_active=True).first()


def login_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user = get_authenticated_user_from_access_token()
        if not user:
            return error("Unauthorized", status_code=401)
        g.current_user = user
        return fn(*args, **kwargs)

    return wrapper


def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user = get_authenticated_user_from_access_token()
        if not user:
            return error("Unauthorized", status_code=401)
        if user.role != "ADMIN":
            return error("Forbidden", status_code=403)
        g.current_user = user
        return fn(*args, **kwargs)

    return wrapper
