#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PURJS="${PURJS:-/Users/0x1/Documents/htdocs/purjs/bin/purjs}"

cd "$ROOT_DIR"

echo "[cutlist] Compiling PureScript bundle with purjs..."
"$PURJS" --release --strict --spago --bundle-only --main Main

mkdir -p dist
cp web/index.html dist/index.html
cp web/styles.css dist/styles.css
cp web/icon.svg dist/icon.svg
cp output/Main/main.bundle.mjs dist/app.mjs

echo "[cutlist] Built static site in $ROOT_DIR/dist/"
ls -lh dist/
