from app.middleware.auth import (
    get_authenticated_user_from_access_token,
    get_authenticated_user_from_refresh_cookie,
    login_required,
)
from app.services.address_service import (
    create_address,
    delete_address,
    list_addresses,
    update_address,
)
from app.services.auth_service import (
    ServiceError,
    change_password,
    check_auth_state,
    create_password_reset,
    delete_account,
    handle_validation_error,
    login_user,
    logout_user,
    refresh_user_session,
    register_user,
    resend_verification,
    reset_password,
    update_profile,
    verify_email_token,
)
from app.utils.responses import error, success
from app.utils.validators import ValidationError
from flask import Blueprint, current_app, g, jsonify, request
from sqlalchemy.exc import OperationalError

auth_bp = Blueprint("auth", __name__)


def _set_access_cookie(response, access_token: str):
    max_age = int(current_app.config["ACCESS_TOKEN_EXPIRES"].total_seconds())
    response.set_cookie(
        "samcart_access_token",
        access_token,
        max_age=max_age,
        httponly=True,
        secure=current_app.config["COOKIE_SECURE"],
        samesite=current_app.config["COOKIE_SAMESITE"],
        path="/",
    )


def _clear_access_cookie(response):
    response.set_cookie(
        "samcart_access_token",
        "",
        max_age=0,
        httponly=True,
        secure=current_app.config["COOKIE_SECURE"],
        samesite=current_app.config["COOKIE_SAMESITE"],
        path="/",
    )


def _set_refresh_cookie(response, refresh_token: str):
    max_age = int(current_app.config["REFRESH_TOKEN_EXPIRES"].total_seconds())
    response.set_cookie(
        "samcart_refresh_token",
        refresh_token,
        max_age=max_age,
        httponly=True,
        secure=current_app.config["COOKIE_SECURE"],
        samesite=current_app.config["COOKIE_SAMESITE"],
        path="/",
    )


def _clear_refresh_cookie(response):
    response.set_cookie(
        "samcart_refresh_token",
        "",
        max_age=0,
        httponly=True,
        secure=current_app.config["COOKIE_SECURE"],
        samesite=current_app.config["COOKIE_SAMESITE"],
        path="/",
    )


def _handle_exception(exc):
    if isinstance(exc, ValidationError):
        try:
            handle_validation_error(exc)
        except ServiceError as service_exc:
            return error(
                service_exc.message, service_exc.status_code, errors=service_exc.errors
            )

    if isinstance(exc, ServiceError):
        return error(exc.message, exc.status_code, errors=exc.errors)

    if isinstance(exc, OperationalError):
        current_app.logger.exception("Database operation failed")
        return error(
            "Database connection failed. Check DATABASE_URL and MySQL credentials.",
            status_code=503,
            errors={
                "database": "Unable to connect to MySQL with the configured credentials."
            },
        )

    raise exc


@auth_bp.post("/register")
def register():
    try:
        payload = register_user(request.get_json(silent=True) or {})
        response = jsonify(
            {"success": True, "message": "Registration successful", **payload}
        )
        response.status_code = 201
        _set_access_cookie(response, payload["access_token"])
        _set_refresh_cookie(response, payload["refresh_token"])
        return response
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.post("/login")
def login():
    try:
        payload = login_user(request.get_json(silent=True) or {})
        response = jsonify({"success": True, "message": "Login successful", **payload})
        _set_access_cookie(response, payload["access_token"])
        _set_refresh_cookie(response, payload["refresh_token"])
        return response
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.post("/logout")
def logout():
    try:
        payload = logout_user(
            (request.get_json(silent=True) or {}).get("refresh_token")
        )
        response = jsonify({"success": True, "message": "Logged out", **payload})
        _clear_access_cookie(response)
        _clear_refresh_cookie(response)
        return response
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.post("/refresh")
def refresh():
    try:
        payload = refresh_user_session(
            (request.get_json(silent=True) or {}).get("refresh_token")
        )
        response = jsonify({"success": True, "message": "Token refreshed", **payload})
        _set_access_cookie(response, payload["access_token"])
        _set_refresh_cookie(response, payload["refresh_token"])
        return response
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.get("/me")
@login_required
def me():
    return success(
        "Current user loaded",
        user=g.current_user.to_dict(),
        addresses=list_addresses(g.current_user),
    )


@auth_bp.put("/profile")
@login_required
def profile():
    try:
        user = update_profile(g.current_user, request.get_json(silent=True) or {})
        return success("Profile updated", user=user.to_dict())
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.put("/password")
@login_required
def password():
    try:
        user = change_password(g.current_user, request.get_json(silent=True) or {})
        return success("Password updated", user=user.to_dict())
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.delete("/account")
@login_required
def delete_current_account():
    try:
        payload = delete_account(g.current_user, request.get_json(silent=True) or {})
        response = jsonify({"success": True, "message": "Account deleted", **payload})
        _clear_access_cookie(response)
        _clear_refresh_cookie(response)
        return response
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.get("/check")
def check():
    access_user = get_authenticated_user_from_access_token()
    refresh_user = get_authenticated_user_from_refresh_cookie()
    state = check_auth_state(access_user=access_user, refresh_user=refresh_user)
    return success("Auth check complete", **state)


@auth_bp.post("/forgot-password")
def forgot_password():
    try:
        payload = create_password_reset(
            (request.get_json(silent=True) or {}).get("email") or ""
        )
        return success(
            "If the account exists, a reset link has been prepared",
            **payload,
        )
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.post("/reset-password")
def reset_password_route():
    try:
        payload = reset_password(request.get_json(silent=True) or {})
        return success("Password has been reset", **payload)
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.get("/verify-email/<token>")
def verify_email(token: str):
    try:
        user = verify_email_token(token)
        return success("Email verified", user=user.to_dict())
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.post("/verify-email/resend")
@login_required
def resend_verify_email():
    try:
        payload = resend_verification(g.current_user)
        return success("Verification email prepared", **payload)
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.get("/addresses")
@login_required
def get_addresses():
    return success("Addresses loaded", addresses=list_addresses(g.current_user))


@auth_bp.post("/addresses")
@login_required
def add_address():
    try:
        address = create_address(g.current_user, request.get_json(silent=True) or {})
        return success("Address added", address=address.to_dict())
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.put("/addresses/<int:address_id>")
@login_required
def edit_address(address_id: int):
    try:
        address = update_address(
            g.current_user, address_id, request.get_json(silent=True) or {}
        )
        return success("Address updated", address=address.to_dict())
    except Exception as exc:
        return _handle_exception(exc)


@auth_bp.delete("/addresses/<int:address_id>")
@login_required
def remove_address(address_id: int):
    try:
        payload = delete_address(g.current_user, address_id)
        return success("Address deleted", **payload)
    except Exception as exc:
        return _handle_exception(exc)
