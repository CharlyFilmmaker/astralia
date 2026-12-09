"""Serve Astralia privately on this computer, preserving a stable browser origin."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
import threading
import webbrowser

ROOT = Path(__file__).resolve().parent / 'dist'
HOST, PORT = '127.0.0.1', 8765
URL = f'http://{HOST}:{PORT}/'

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

def main():
    if not (ROOT / 'index.html').is_file():
        print('No se encuentra la carpeta dist. Conserva los archivos juntos.')
        return 1
    try:
        server = ThreadingHTTPServer((HOST, PORT), partial(Handler, directory=str(ROOT)))
    except OSError:
        print(f'El puerto {PORT} está ocupado. Cierra la otra instancia de Astralia y vuelve a abrirla.')
        return 1
    print(f'ASTRALIA · Abre {URL} en tu navegador.\nNo requiere cuenta ni inicio de sesión.\nMantén esta ventana abierta mientras la usas. Para terminar, pulsa Control+C.', flush=True)
    threading.Timer(0.5, lambda: webbrowser.open(URL)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
    return 0

if __name__ == '__main__':
    sys.exit(main())
