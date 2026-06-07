# Jalankan dengan perintah: python server.py
import http.server
import socketserver

PORT = 8000

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server berjalan di http://localhost:{PORT}")
    httpd.serve_forever()