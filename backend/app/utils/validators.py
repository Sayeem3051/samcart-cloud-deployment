from email_validator import EmailNotValidError, validate_email


class ValidationError(Exception):
    def __init__(self, errors: dict[str, str]):
        super().__init__("Validation failed")
        self.errors = errors


def ensure_email(email: str) -> str:
    try:
        normalized = validate_email(email, check_deliverability=False)
        return normalized.email.lower()
    except EmailNotValidError as exc:
        raise ValidationError({"email": str(exc)}) from exc


def ensure_password_strength(password: str):
    errors = []
    if len(password) < 8:
        errors.append("Password must be at least 8 characters")
    if not any(char.isalpha() for char in password):
        errors.append("Password must include at least one letter")
    if not any(char.isdigit() for char in password):
        errors.append("Password must include at least one number")
    if errors:
        raise ValidationError({"password": " ".join(errors)})


def ensure_name(field: str, value: str):
    if not value or len(value.strip()) < 2:
        raise ValidationError({field: f"{field.replace('_', ' ').title()} is required"})


def ensure_phone(phone: str | None):
    if phone and len(phone.strip()) < 7:
        raise ValidationError({"phone": "Phone number is invalid"})
