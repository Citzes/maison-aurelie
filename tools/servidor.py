import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

class SinCache(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

puerto = int(sys.argv[1]) if len(sys.argv) > 1 else 8124
raiz = Path(__file__).resolve().parent.parent
ThreadingHTTPServer(("127.0.0.1", puerto), partial(SinCache, directory=str(raiz))).serve_forever()
