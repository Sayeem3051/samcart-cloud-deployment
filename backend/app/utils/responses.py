from flask import jsonify


def success(message: str, **kwargs):
    return jsonify({"success": True, "message": message, **kwargs})


def error(message: str, status_code: int = 400, **kwargs):
    return jsonify({"success": False, "message": message, **kwargs}), status_code
