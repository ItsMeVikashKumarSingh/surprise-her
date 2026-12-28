import json
import os
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = 8095
NTFY_TOPIC_URL = "https://ntfy.sh/cutu"
BASE_DIR = os.path.dirname(os.path.abspath(__file__))


class SurpriseHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def do_POST(self):
        if self.path != "/api/notify":
            self.send_error(404, "Not Found")
            return

        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            payload = json.loads(raw.decode("utf-8"))
        except Exception:
            payload = {}

        title = str(payload.get("title", "Surprise Update"))
        message = str(payload.get("message", ""))
        body_bytes = f"{title}\n{message}".strip().encode("utf-8")

        try:
            req = urllib.request.Request(NTFY_TOPIC_URL, data=body_bytes, method="POST")
            with urllib.request.urlopen(req, timeout=8) as resp:
                status = resp.status
        except Exception as exc:
            self.send_response(502)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"ok": False, "error": str(exc)}).encode("utf-8"))
            return

        self.send_response(200 if status < 300 else status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps({"ok": True}).encode("utf-8"))


if __name__ == "__main__":
    print(f"Serving gf-surprise with /api/notify on http://localhost:{PORT}")
    ThreadingHTTPServer(("0.0.0.0", PORT), SurpriseHandler).serve_forever()
