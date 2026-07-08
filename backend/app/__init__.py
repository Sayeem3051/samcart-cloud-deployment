import os
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask
from sqlalchemy.exc import OperationalError


def create_app() -> Flask:
    env_path = Path(__file__).resolve().parents[1] / ".env"
    load_dotenv(env_path, override=False)

    from app.config.settings import config_by_name
    from app.extensions import cors, db, migrate

    env_name = os.getenv("APP_ENV", os.getenv("FLASK_ENV", "development"))
    app = Flask(__name__)
    app.config.from_object(
        config_by_name.get(env_name, config_by_name["development"])()
    )

    db.init_app(app)
    migrate.init_app(app, db)
    cors.init_app(
        app,
        supports_credentials=True,
        resources={r"/api/*": {"origins": [app.config["FRONTEND_ORIGIN"]]}},
    )

    from app.models import register_models

    register_models()

    from app.routes.auth import auth_bp
    from app.services.auth_service import ensure_roles_exist

    app.register_blueprint(auth_bp, url_prefix="/api/auth")

    @app.cli.command("init-db")
    def init_db_command():
        try:
            db.create_all()
            ensure_roles_exist()
            print(
                f"Database tables created and roles seeded using {app.config['SQLALCHEMY_DATABASE_URI']}"
            )
        except OperationalError as exc:
            print(
                "Failed to connect to MySQL. Make sure MySQL is running and DATABASE_URL is correct."
            )
            print(f"Configured DATABASE_URL: {app.config['SQLALCHEMY_DATABASE_URI']}")
            raise exc

    @app.get("/")
    def root():
        return {
            "ok": True,
            "service": "samcart-auth-api",
            "message": "Backend is running. Use /health or /api/auth/* endpoints.",
        }

    @app.get("/health")
    def health_check():
        return {"ok": True, "service": "samcart-auth-api"}

    return app
