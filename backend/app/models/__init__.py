def register_models():
    from app.models.address import Address  # noqa: F401
    from app.models.email_verification_token import EmailVerificationToken  # noqa: F401
    from app.models.password_reset_token import PasswordResetToken  # noqa: F401
    from app.models.refresh_session import RefreshSession  # noqa: F401
    from app.models.role import Role  # noqa: F401
    from app.models.user import User  # noqa: F401
