import base64
import hashlib
import json
import os
import re
import sqlite3
import time
import uuid
from contextlib import closing
from datetime import datetime, timezone
from ipaddress import ip_address
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from flask import Flask, jsonify, request
from waitress import serve
from werkzeug.exceptions import HTTPException

app = Flask(__name__)
PHOTO_LIMIT = 10 * 1024 * 1024
ATTACHMENT_LIMIT = 16 * 1024 * 1024
ORIGINS = frozenset(os.getenv("INQUIRY_ORIGINS", "https://coolmeike.com,https://www.coolmeike.com").split(","))
app.config.update(MAX_CONTENT_LENGTH=ATTACHMENT_LIMIT + 256 * 1024, MAX_FORM_PARTS=24)
LIMITS = dict(model=120, customModel=300, quantity=100, email=254, country=120,
              powerSupply=120, refrigerant=60, application=1000, lang=8, mode=16)


def error(status, code, message, field=None):
    return jsonify(ok=False, error=dict(code=code, message=message, field=field)), status


@app.errorhandler(HTTPException)
def http_error(exc):
    return error(exc.code, "REQUEST_ERROR", exc.description)


@app.after_request
def inquiry_headers(response):
    if request.path == "/api/inquiries":
        origin = request.headers.get("Origin")
        response.vary.add("Origin")
        response.headers["Cache-Control"] = "no-store"
        if origin in ORIGINS:
            response.headers["Access-Control-Allow-Origin"] = origin
            response.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
            response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return response


@app.get("/api/health")
def health():
    return jsonify(ok=True, service="coolmeike-inquiry", configured=bool(os.getenv("RESEND_API_KEY")))


def within_quota():
    # Render's public ingress overwrites CF-Connecting-IP. Only trust it there.
    address = request.remote_addr or "unknown"
    if os.getenv("RENDER") == "true":
        try:
            address = str(ip_address(request.headers.get("CF-Connecting-IP", "")))
        except ValueError:
            pass
    peer = hashlib.sha256(address.encode()).hexdigest()
    now = int(time.time())
    with closing(sqlite3.connect(os.getenv("QUOTA_DB", "quota.sqlite3"), timeout=10)) as db, db:
        db.execute("CREATE TABLE IF NOT EXISTS attempts (peer TEXT, ts INTEGER)")
        db.execute("BEGIN IMMEDIATE")
        db.execute("DELETE FROM attempts WHERE ts <= ?", (now - 600,))
        count, = db.execute("SELECT count(*) FROM attempts WHERE peer=?", (peer,)).fetchone()
        if count >= 12:
            return False
        db.execute("INSERT INTO attempts VALUES (?, ?)", (peer, now))
    return True


def image_type(data):
    if data.startswith(b"\xff\xd8\xff"):
        return "jpeg"
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if data.startswith(b"RIFF") and data[8:12] == b"WEBP":
        return "webp"
    return None


def deliver(payload, reference):
    req = Request("https://api.resend.com/emails", json.dumps(payload).encode("utf-8"), {
        "Authorization": "Bearer " + os.environ["RESEND_API_KEY"],
        "Content-Type": "application/json",
        "Idempotency-Key": reference,
    })
    with urlopen(req, timeout=25) as response:
        if not json.load(response).get("id"):
            raise ValueError("Resend did not return a message ID.")


@app.post("/api/inquiries")
def inquiry():
    if request.headers.get("Origin") not in ORIGINS:
        return error(403, "ORIGIN_NOT_ALLOWED", "Submit the inquiry from the COOLMEIKE website.")
    if not os.getenv("RESEND_API_KEY"):
        return error(503, "BACKEND_UNAVAILABLE", "Please use email or WhatsApp.")
    if not within_quota():
        return error(429, "RATE_LIMITED", "Please try again in ten minutes.")
    if request.mimetype != "multipart/form-data":
        return error(415, "VALIDATION_ERROR", "Submit the inquiry form as multipart data.")
    fields = {key: request.form.get(key, "").strip() for key in LIMITS}
    if request.form.get("website") or fields["mode"] not in {"quote", "replacement"}:
        return error(400, "VALIDATION_ERROR", "Invalid inquiry.")
    for key, limit in LIMITS.items():
        multiline = "\r" in fields[key] or "\n" in fields[key]
        if len(fields[key]) > limit or (multiline and key != "application"):
            return error(400, "VALIDATION_ERROR", "Please check this field.", key)
    if not re.fullmatch(r"[^\s@<>,;:]+@[^\s@<>,;:]+\.[^\s@<>,;:]+", fields["email"]):
        return error(400, "INVALID_EMAIL", "Enter a valid contact email.", "email")
    if fields["mode"] == "replacement" and not fields["country"]:
        return error(400, "MISSING_REQUIRED_FIELD", "Enter your country or region.", "country")
    uploads = request.files.getlist("photos")
    if len(uploads) > 3:
        return error(400, "TOO_MANY_FILES", "Upload up to three photos.", "photos")
    ref = "CMK-" + uuid.uuid4().hex[:16].upper()
    payload = {
        "to": [os.getenv("INQUIRY_TO", "noahluke1105@gmail.com")],
        "from": os.getenv("RESEND_FROM", "COOLMEIKE <inquiries@notify.coolmeike.com>"),
        "reply_to": fields["email"],
        "subject": f"COOLMEIKE inquiry {ref} | {fields['model'] or 'Selection request'}",
        "text": "\n".join([ref] + [f"{key}: {value}" for key, value in fields.items() if value]),
    }
    attachments = []
    total_bytes = 0
    for index, upload in enumerate(uploads, 1):
        data = upload.read(PHOTO_LIMIT + 1)
        if len(data) > PHOTO_LIMIT:
            return error(413, "FILE_TOO_LARGE", "Each photo must be 10 MB or smaller.", "photos")
        kind = image_type(data)
        if not kind or upload.mimetype != f"image/{kind}":
            return error(415, "INVALID_FILE_TYPE", "Use a JPEG, PNG or WebP photo.", "photos")
        total_bytes += len(data)
        if total_bytes > ATTACHMENT_LIMIT:
            return error(413, "FILE_TOO_LARGE", "Total photo size must be 16 MB or smaller.", "photos")
        attachments.append({"content": base64.b64encode(data).decode("ascii"),
                            "filename": f"nameplate-{index}.{kind}"})
    if attachments:
        payload["attachments"] = attachments
    try:
        deliver(payload, ref)
    except HTTPError as exc:
        app.logger.warning("Resend rejected inquiry %s (HTTP %s)", ref, exc.code)
        return error(503, "DELIVERY_FAILED", "Delivery could not be confirmed. Please use email or WhatsApp.")
    except (URLError, OSError, ValueError):
        app.logger.warning("Resend delivery response unavailable for inquiry %s", ref)
        return error(503, "DELIVERY_FAILED", "Delivery could not be confirmed. Please use email or WhatsApp.")
    return jsonify(ok=True, inquiryId=ref, receivedAt=datetime.now(timezone.utc).isoformat(),
                   message="Inquiry accepted for email delivery."), 201


if __name__ == "__main__":
    host = "0.0.0.0" if os.getenv("RENDER") == "true" else "127.0.0.1"
    serve(app, host=host, port=int(os.getenv("PORT", "8080")),
          max_request_body_size=app.config["MAX_CONTENT_LENGTH"])
