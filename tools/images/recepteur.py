# Récepteur local : enregistre dans tools/images/recu/ les images envoyées par une page du navigateur.
# Usage : python tools/images/recepteur.py   (écoute sur http://127.0.0.1:8792, Ctrl+C pour arrêter)
import os, re, sys
from http.server import BaseHTTPRequestHandler, HTTPServer

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "recu")
os.makedirs(OUT, exist_ok=True)


class H(BaseHTTPRequestHandler):
    def cors(self):
        self.send_header("Access-Control-Allow-Origin", "https://gemini.google.com")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "content-type")
        self.send_header("Access-Control-Allow-Private-Network", "true")

    def do_OPTIONS(self):
        self.send_response(204); self.cors(); self.end_headers()

    def do_GET(self):
        page = b"<!doctype html><meta charset=utf-8><title>reception</title><pre id=o>reception...</pre><script>(async()=>{const d=JSON.parse(decodeURIComponent(location.hash.slice(1)));const out=[];for(const k in d){const b=await (await fetch(d[k])).blob();const r=await fetch(\"/\"+k,{method:\"POST\",body:b});out.push(k+\" \"+b.size+\" \"+r.status)}document.getElementById(\"o\").textContent=\"FINI \"+out.join(\" | \")})().catch(e=>{document.getElementById(\"o\").textContent=\"ERREUR \"+e})</script>"
        self.send_response(200); self.send_header("Content-Type", "text/html"); self.end_headers(); self.wfile.write(page)

    def do_POST(self):
        name = re.sub(r"[^a-z0-9_-]", "", self.path.strip("/").lower())[:40]
        n = int(self.headers.get("Content-Length", "0"))
        if not name or n <= 0 or n > 8_000_000:
            self.send_response(400); self.cors(); self.end_headers(); return
        data = self.rfile.read(n)
        ext = ".webp" if data[:4] == b"RIFF" else ".png" if data[:4] == b"\x89PNG" else ".jpg"
        with open(os.path.join(OUT, name + ext), "wb") as f:
            f.write(data)
        self.send_response(200); self.cors(); self.end_headers(); self.wfile.write(b"ok")

    def log_message(self, *a):
        pass


HTTPServer(("127.0.0.1", 8792), H).serve_forever()
