from flask import current_app


def build_frontend_url(path: str) -> str:
    base = current_app.config["FRONTEND_ORIGIN"].rstrip("/")
    return f"{base}{path}"


def maybe_email_payload(token_type: str, token: str):
    if not current_app.config.get("SHOW_DEV_TOKENS", False):
        return None

    if token_type == "verify-email":
        return {
            "verification_token": token,
            "verification_url": build_frontend_url(f"/verify-email?token={token}"),
        }

    if token_type == "reset-password":
        return {
            "reset_token": token,
            "reset_url": build_frontend_url(f"/forgot-password?token={token}"),
        }

    return None
