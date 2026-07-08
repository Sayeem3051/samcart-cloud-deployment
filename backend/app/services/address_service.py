from app.extensions import db
from app.models.address import Address
from app.models.user import User
from app.services.auth_service import ServiceError

REQUIRED_FIELDS = [
    "first_name",
    "last_name",
    "address_line_1",
    "city",
    "state",
    "postal_code",
    "country",
]


def list_addresses(user: User):
    return [address.to_dict() for address in user.addresses]


def _validate(payload: dict):
    errors = {}
    for field in REQUIRED_FIELDS:
        if not (payload.get(field) or "").strip():
            errors[field] = f"{field.replace('_', ' ').title()} is required"
    if errors:
        raise ServiceError("Validation failed", 422, errors)


def create_address(user: User, payload: dict):
    _validate(payload)
    is_default = bool(payload.get("is_default"))

    if is_default:
        Address.query.filter_by(user_id=user.id, is_default=True).update(
            {"is_default": False}
        )

    address = Address(
        user_id=user.id,
        label=(payload.get("label") or "").strip() or None,
        first_name=payload.get("first_name").strip(),
        last_name=payload.get("last_name").strip(),
        phone=(payload.get("phone") or "").strip() or None,
        address_line_1=payload.get("address_line_1").strip(),
        address_line_2=(payload.get("address_line_2") or "").strip() or None,
        city=payload.get("city").strip(),
        state=payload.get("state").strip(),
        postal_code=payload.get("postal_code").strip(),
        country=payload.get("country").strip(),
        is_default=is_default,
    )
    db.session.add(address)
    db.session.commit()
    return address


def update_address(user: User, address_id: int, payload: dict):
    address = Address.query.filter_by(id=address_id, user_id=user.id).first()
    if not address:
        raise ServiceError("Address not found", 404)

    merged = {
        "label": payload.get("label", address.label or ""),
        "first_name": payload.get("first_name", address.first_name),
        "last_name": payload.get("last_name", address.last_name),
        "phone": payload.get("phone", address.phone or ""),
        "address_line_1": payload.get("address_line_1", address.address_line_1),
        "address_line_2": payload.get("address_line_2", address.address_line_2 or ""),
        "city": payload.get("city", address.city),
        "state": payload.get("state", address.state),
        "postal_code": payload.get("postal_code", address.postal_code),
        "country": payload.get("country", address.country),
        "is_default": payload.get("is_default", address.is_default),
    }
    _validate(merged)

    if bool(merged["is_default"]):
        Address.query.filter_by(user_id=user.id, is_default=True).update(
            {"is_default": False}
        )

    for key, value in merged.items():
        setattr(address, key, value if value != "" else None)
    db.session.commit()
    return address


def delete_address(user: User, address_id: int):
    address = Address.query.filter_by(id=address_id, user_id=user.id).first()
    if not address:
        raise ServiceError("Address not found", 404)

    db.session.delete(address)
    db.session.commit()
    return {"deleted": True}
