"""Sobe o servidor estático do snippet web-app-minimal.

Uso::

    python run.py

Depois abra http://localhost:8000 no navegador.
"""

from __future__ import annotations

import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

RAIZ = Path(__file__).resolve().parent


def main() -> int:
    """Inicia o servidor HTTP na porta 8000.

    Returns:
        Nunca retorna em operação normal; ``0`` ao encerrar com Ctrl+C.
    """
    handler = functools.partial(SimpleHTTPRequestHandler, directory=str(RAIZ))
    servidor = ThreadingHTTPServer(("127.0.0.1", 8000), handler)
    print("servindo em http://localhost:8000 (Ctrl+C para parar)")
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nencerrado")
    finally:
        servidor.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
