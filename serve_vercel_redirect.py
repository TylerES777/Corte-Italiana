"""Tiny server that bounces the Claude Code preview panel to the live Vercel URL.

Serves a single HTML file with a meta-refresh + JS redirect to
https://la-bruschetteria.vercel.app/ so the user sees the live, deployed
site in the preview panel instead of a local dev copy.
"""
import os, http.server, socketserver
from pathlib import Path

PORT = int(os.environ.get("PORT", "3000"))
HOST = os.environ.get("HOST", "127.0.0.1")
TARGET = (Path(__file__).resolve().parent / "_redirect_to_vercel").resolve()
os.chdir(TARGET)


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


with ReusableTCPServer((HOST, PORT), http.server.SimpleHTTPRequestHandler) as httpd:
    print(f"Redirecting {HOST}:{PORT} -> https://la-bruschetteria.vercel.app/")
    httpd.serve_forever()
