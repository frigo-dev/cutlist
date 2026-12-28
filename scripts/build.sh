#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [ -z "${PURJS:-}" ]; then
  if command -v purjs >/dev/null 2>&1; then
    PURJS="$(command -v purjs)"
  elif [ -x "$ROOT_DIR/../../purjs/bin/purjs" ]; then
    PURJS="$ROOT_DIR/../../purjs/bin/purjs"
  else
    PURJS="purjs"
  fi
fi

cd "$ROOT_DIR"

echo "[cutlist] Compiling PureScript bundle with purjs..."
"$PURJS" --release --strict --spago --bundle-only --main Main

mkdir -p dist
cp web/index.html dist/index.html
cp web/styles.css dist/styles.css
cp web/icon.svg dist/icon.svg
cp web/og-card.png dist/og-card.png
cp web/robots.txt dist/robots.txt
cp web/sitemap.xml dist/sitemap.xml
cp output/Main/main.bundle.mjs dist/app.mjs

echo "[cutlist] Built static site in $ROOT_DIR/dist/"
ls -lh dist/
