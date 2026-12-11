"""じぶんドリルを テスト用に 配信する: config.js は 空（ログインなし）、sw.js は 何もしない もの に さしかえる"""
import http.server, socketserver, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8767
# ?mock=trial ／ ?mock=active&kids=2 で ひらくと、にせの Supabase で ログイン済み・購入画面を 確かめられる（サーバには つながない）
MOCK = r"""window.JIBUN_CONFIG = { supabaseUrl: '', supabaseAnonKey: '', trialDays: 3, priceMonth: 2200, priceMonthExtra: 1100, priceYear: 22000, priceYearExtra: 11000 };
(function () {
  var q = new URLSearchParams(location.search), mode = q.get('mock'); if (!mode) return;
  window.JIBUN_CONFIG.supabaseUrl = 'https://mock.invalid'; window.JIBUN_CONFIG.supabaseAnonKey = 'mock';
  var end = new Date(Date.now() + (mode === 'trial' ? 2 : 20) * 86400000).toISOString();
  var ent = mode === 'trial' ? { status: 'trial', current_period_end: end } : { status: 'active', plan: 'month', kids: +(q.get('kids') || 1), current_period_end: end, stripe_customer_id: 'cus_mock', stripe_subscription_id: 'sub_mock' };
  window.MOCK_CALLS = [];
  function chain() { var c = { select: function () { return c; }, eq: function () { return c; }, upsert: function () { return Promise.resolve({ error: null }); }, maybeSingle: function () { return Promise.resolve({ data: ent, error: null }); }, then: function (a, b) { return Promise.resolve({ data: [], error: null }).then(a, b); } }; return c; }
  var user = { id: 'u_mock', email: 'test@example.com' };
  var client = { auth: { getSession: function () { return Promise.resolve({ data: { session: { user: user } } }); }, onAuthStateChange: function () {}, signOut: function () { return Promise.resolve(); } },
    from: function () { return chain(); },
    functions: { invoke: function (name, o) { MOCK_CALLS.push([name, o.body]); if (name === 'seats') { ent.kids = o.body.kids; return Promise.resolve({ data: { kids: o.body.kids } }); } return Promise.resolve({ data: {} }); } } };
  var lib = { createClient: function () { return client; } };
  Object.defineProperty(window, 'supabase', { get: function () { return lib; }, set: function () {}, configurable: false });
})();"""
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_GET(self):
        p = self.path.split('?')[0]
        if p == '/config.js': return self._send(MOCK)
        if p == '/sw.js': return self._send("self.addEventListener('install', function () { self.skipWaiting(); });")
        return super().do_GET()
    def _send(self, body):
        b = body.encode('utf-8'); self.send_response(200); self.send_header('Content-Type', 'application/javascript; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(('127.0.0.1', PORT), H) as httpd: httpd.serve_forever()
