#!/bin/sh
# Copies the lyrics view into a running Music Assistant container.
# Usage: ./install.sh [container name]   (run it where the docker command works)
set -eu
cd "$(dirname "$0")/src"
C=${1:-$(docker ps --format '{{.Names}}' | grep -m1 -E 'music[-_]assistant' || true)}
[ -n "$C" ] || { echo "Kein Music-Assistant-Container gefunden. Name angeben: ./install.sh <container>" >&2; exit 1; }
F=$(docker exec "$C" sh -c 'for p in /app/venv/bin/python python3; do "$p" -c "import os, music_assistant_frontend as f; print(os.path.dirname(f.__file__))" 2>/dev/null && break; done' || true)
[ -n "$F" ] || { echo "Music-Assistant-Oberflaeche in $C nicht gefunden." >&2; exit 1; }
docker cp ./. "$C:$F/assets/"
docker exec "$C" sh -c 'grep -q assets/lyrics.js "$1/index.html" || sed -i "s#</head>#  <script type=\"module\" src=\"./assets/lyrics.js\"></script>\n  </head>#" "$1/index.html"; grep -q assets/lyrics.js "$1/index.html"' sh "$F"
echo "Fertig: $C. Music Assistant im Browser neu laden."
