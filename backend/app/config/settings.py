import os
from datetime import timedelta


def _env(name: str, default: str) -> str:
    value = os.getenv(name)
    if value is None:
        return default

    cleaned = value.strip().strip('"').strip("'")
    if cleaned.startswith(f"{name}="):
        cleaned = cleaned.split("=", 1)[1].strip().strip('"').strip("'")
    return cleaned or default


class Config:
    def __init__(self):
        self.SECRET_KEY = _env("SECRET_KEY", "change-me")
        self.SQLALCHEMY_DATABASE_URI = _env(
            "DATABASE_URL",
            "mysql+pymysql://root:password@localhost:3306/samcart",
        )
        self.SQLALCHEMY_TRACK_MODIFICATIONS = False

        self.JWT_SECRET_KEY = _env("JWT_SECRET_KEY", self.SECRET_KEY)
        self.ACCESS_TOKEN_EXPIRES = timedelta(
            minutes=int(_env("ACCESS_TOKEN_EXPIRES_MINUTES", "15"))
        )
        self.REFRESH_TOKEN_EXPIRES = timedelta(
            days=int(_env("REFRESH_TOKEN_EXPIRES_DAYS", "30"))
        )
        self.PASSWORD_RESET_TOKEN_EXPIRES = timedelta(
            minutes=int(_env("PASSWORD_RESET_TOKEN_EXPIRES_MINUTES", "30"))
        )
        self.EMAIL_VERIFICATION_TOKEN_EXPIRES = timedelta(
            hours=int(_env("EMAIL_VERIFICATION_TOKEN_EXPIRES_HOURS", "24"))
        )

        self.FRONTEND_ORIGIN = _env("FRONTEND_ORIGIN", "http://localhost:3000")
        self.COOKIE_SECURE = _env("COOKIE_SECURE", "false").lower() == "true"
        self.COOKIE_SAMESITE = _env("COOKIE_SAMESITE", "Lax")
        self.SHOW_DEV_TOKENS = _env("SHOW_DEV_TOKENS", "true").lower() == "true"
        self.DEBUG = False


class DevelopmentConfig(Config):
    def __init__(self):
        super().__init__()
        self.DEBUG = True


class ProductionConfig(Config):
    def __init__(self):
        super().__init__()
        self.DEBUG = False


config_by_name = {
    "development": DevelopmentConfig,
    "production": ProductionConfig,
}
