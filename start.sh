#!/usr/bin/env bash
# Starts the tracker on http://localhost:8765 (keep this window open while you use it)
cd "$(dirname "$0")"
URL="http://localhost:8765"
(sleep 1; (command -v xdg-open >/dev/null && xdg-open "$URL") || (command -v open >/dev/null && open "$URL")) >/dev/null 2>&1 &
python3 -m http.server 8765 --bind 127.0.0.1
