"""じぶんドリルを テスト用に 配信する: config.js は 空（ログインなし）、sw.js は 何もしない もの に さしかえる"""
import http.server, socketserver, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8767
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_GET(self):
        p = self.path.split('?')[0]
        if p == '/config.js': return self._send("window.JIBUN_CONFIG = { supabaseUrl: '', supabaseAnonKey: '', trialDays: 3, priceMonth: 3980, priceYear: 35760 };")
        if p == '/sw.js': return self._send("self.addEventListener('install', function () { self.skipWaiting(); });")
        return super().do_GET()
    def _send(self, body):
        b = body.encode('utf-8'); self.send_response(200); self.send_header('Content-Type', 'application/javascript; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(('127.0.0.1', PORT), H) as httpd: httpd.serve_forever()
