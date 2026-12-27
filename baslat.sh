#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

PORT="${1:-8080}"

# Seçilen port doluysa boş bir port bul
while python3 -c "import socket, sys; s = socket.socket(); s.settimeout(0.2); r = s.connect_ex(('127.0.0.1', int(sys.argv[1]))); s.close(); sys.exit(0 if r == 0 else 1)" "$PORT" 2>/dev/null; do
  PORT=$((PORT + 1))
done

URL="http://127.0.0.1:${PORT}"

echo "============================================================"
echo " Analog Haberleşme Lab — Final Sınavı Platformu"
echo " Adres : ${URL}"
echo " Kapatmak için: Ctrl + C"
echo "============================================================"

# Tarayıcıyı kısa gecikmeyle aç
(
  sleep 0.6
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$URL" >/dev/null 2>&1 &
  fi
) &

exec python3 -m http.server "$PORT" --bind 127.0.0.1
