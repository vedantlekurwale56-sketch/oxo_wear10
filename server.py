"""
OXO WEAR — Python 3 Web Server & REST API
Serves static HTML/CSS/JS/Media assets and exposes JSON REST endpoints backed by SQLite.
Run: python server.py
"""

import json
import mimetypes
import os
import re
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

import database

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
HOST = os.environ.get("OXO_HOST", "127.0.0.1")
PORT = int(os.environ.get("OXO_PORT", "8000"))

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


class OxoHandler(BaseHTTPRequestHandler):
    server_version = "OxoWearHTTP/1.0"

    def _send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > 1_000_000:
            raise ValueError("Invalid request payload size")
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            return self._send_json(HTTPStatus.OK, {"status": "ok", "brand": "OXO WEAR"})

        if path == "/api/products":
            qs = parse_qs(parsed.query)
            category = qs.get("category", [None])[0]
            search = qs.get("search", [None])[0]
            sort = qs.get("sort", ["popular"])[0]
            collection = qs.get("collection", [None])[0]
            items = database.list_products(
                category=category, search=search, sort=sort, collection=collection
            )
            return self._send_json(HTTPStatus.OK, {"products": items, "count": len(items)})

        if path.startswith("/api/products/"):
            product_id = path.split("/api/products/", 1)[1].strip("/")
            product = database.get_product(product_id)
            if not product:
                return self._send_json(HTTPStatus.NOT_FOUND, {"error": "Product not found"})
            return self._send_json(HTTPStatus.OK, {"product": product})

        rel_path = "index.html" if path == "/" else path.lstrip("/")
        safe_path = os.path.normpath(os.path.join(BASE_DIR, rel_path))
        if not safe_path.startswith(BASE_DIR):
            return self._send_json(HTTPStatus.FORBIDDEN, {"error": "Access denied"})

        if safe_path.endswith((".py", ".db", ".sqlite")) or os.path.basename(safe_path).startswith("."):
            return self._send_json(HTTPStatus.FORBIDDEN, {"error": "Restricted resource"})

        if os.path.isdir(safe_path):
            safe_path = os.path.join(safe_path, "index.html")

        if not os.path.isfile(safe_path):
            not_found_html = (
                "<!DOCTYPE html><html><head><meta charset='utf-8'><title>404 | OXO WEAR</title>"
                "<link rel='stylesheet' href='/css/tokens.css'><link rel='stylesheet' href='/css/global.css'>"
                "</head><body style='display:grid;place-items:center;min-height:100vh;text-align:center;'>"
                "<div><p style='color:#D9232E;letter-spacing:0.2em;font-size:12px;'>ERROR 404</p>"
                "<h1 style='font-size:4rem;margin:12px 0;'>PAGE NOT FOUND</h1>"
                "<a href='/index.html' class='btn btn-primary'>RETURN TO OXO WEAR</a></div></body></html>"
            ).encode("utf-8")
            self.send_response(HTTPStatus.NOT_FOUND)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(not_found_html)))
            self.end_headers()
            self.wfile.write(not_found_html)
            return

        mime_type, _ = mimetypes.guess_type(safe_path)
        if not mime_type:
            mime_type = "application/octet-stream"

        with open(safe_path, "rb") as f:
            data = f.read()

        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", mime_type)
        self.send_header("Content-Length", str(len(data)))
        if safe_path.endswith((".png", ".jpg", ".jpeg", ".webp", ".svg")):
            self.send_header("Cache-Control", "public, max-age=86400")
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        try:
            payload = self._read_json_body()
        except Exception:
            return self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid JSON body"})

        if path == "/api/orders":
            required = [
                "customerName",
                "customerEmail",
                "customerPhone",
                "shippingAddress",
                "city",
                "postalCode",
                "country",
                "shippingMethod",
                "items",
            ]
            missing = [k for k in required if not payload.get(k)]
            if missing:
                return self._send_json(
                    HTTPStatus.BAD_REQUEST,
                    {"error": f"Missing required fields: {', '.join(missing)}"},
                )
            if not EMAIL_RE.match(str(payload["customerEmail"])):
                return self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid email address"})
            if not isinstance(payload["items"], list) or len(payload["items"]) == 0:
                return self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Bag cannot be empty"})

            order = database.create_order(payload)
            return self._send_json(HTTPStatus.CREATED, {"order": order})

        if path == "/api/contact":
            name = str(payload.get("name", "")).strip()
            email = str(payload.get("email", "")).strip()
            subject = str(payload.get("subject", "General Enquiry")).strip()
            message = str(payload.get("message", "")).strip()

            if len(name) < 2:
                return self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Please enter your full name"})
            if not EMAIL_RE.match(email):
                return self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Please enter a valid email address"})
            if len(message) < 10:
                return self._send_json(
                    HTTPStatus.BAD_REQUEST, {"error": "Message must be at least 10 characters"}
                )

            saved = database.save_contact(
                {
                    "name": name,
                    "email": email,
                    "subject": subject,
                    "orderRef": str(payload.get("orderRef", "")).strip(),
                    "message": message,
                }
            )
            return self._send_json(HTTPStatus.CREATED, {"contact": saved})

        if path == "/api/newsletter":
            email = str(payload.get("email", "")).strip()
            if not EMAIL_RE.match(email):
                return self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Please enter a valid email address"})
            res = database.save_newsletter(email)
            return self._send_json(HTTPStatus.CREATED, res)

        return self._send_json(HTTPStatus.NOT_FOUND, {"error": "Unknown endpoint"})

    def log_message(self, format, *args):
        print(f"[OXO WEAR] {self.address_string()} - {format % args}")


def run():
    database.init_db()
    server = ThreadingHTTPServer((HOST, PORT), OxoHandler)
    print(f"OXO WEAR server running at http://{HOST}:{PORT}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down OXO WEAR server.")
        server.server_close()


if __name__ == "__main__":
    run()
