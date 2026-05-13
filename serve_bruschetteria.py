"""Serve the La Bruschetteria static site on the port chosen by the preview harness.

Respects $PORT (preview autoPort) and $HOST. Serves from ../La Bruschetteria
so the rebuilt site is the one shown in the preview panel, not LA CORTE ITALIANA.
"""
import os
import http.server
import socketserver
from pathlib import Path

PORT = int(os.environ.get("PORT", "8765"))
HOST = os.environ.get("HOST", "127.0.0.1")
TARGET = (Path(__file__).resolve().parent.parent / "La Bruschetteria").resolve()

os.chdir(TARGET)


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


with ReusableTCPServer((HOST, PORT), http.server.SimpleHTTPRequestHandler) as httpd:
    print(f"Serving {TARGET} at http://{HOST}:{PORT}")
    httpd.serve_forever()
