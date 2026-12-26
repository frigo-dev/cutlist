#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [ -z "${OCTOPURS:-}" ]; then
  if command -v octopurs >/dev/null 2>&1; then
    OCTOPURS="$(command -v octopurs)"
  elif [ -x "$ROOT_DIR/../../octopurs/bin/octopurs" ]; then
    OCTOPURS="$ROOT_DIR/../../octopurs/bin/octopurs"
  else
    OCTOPURS="octopurs"
  fi
fi
PROFILE_FLAG="${1:---release}"

cd "$ROOT_DIR"

echo "[cutlist-desktop] Building Browser bundle + native Rust library via octopurs ($PROFILE_FLAG)..."
"$OCTOPURS" build desktop "$PROFILE_FLAG" --lib --lib-name cutlist_backend --out "$ROOT_DIR/src-tauri/cutlist_backend"

# Keep generated Rust crate source-only (strip any nested target/ or Cargo.lock)
rm -rf "$ROOT_DIR/src-tauri/cutlist_backend/target" "$ROOT_DIR/src-tauri/cutlist_backend/Cargo.lock"

echo "[cutlist-desktop] Staging 100% offline frontend assets in src-tauri/frontend/..."
mkdir -p "$ROOT_DIR/src-tauri/frontend"
cp "$ROOT_DIR/desktop/web/index.html" "$ROOT_DIR/src-tauri/frontend/index.html"
cp "$ROOT_DIR/desktop/web/tauri-transport.js" "$ROOT_DIR/src-tauri/frontend/tauri-transport.js"
cp "$ROOT_DIR/web/styles.css" "$ROOT_DIR/src-tauri/frontend/styles.css"
cp "$ROOT_DIR/web/icon.svg" "$ROOT_DIR/src-tauri/frontend/icon.svg"
cp "$ROOT_DIR/desktop/.octopurs/public/browser.bundle.mjs" "$ROOT_DIR/src-tauri/frontend/app.mjs"

# Guarantee zero external tracking scripts in the offline Desktop frontend
if grep -qi "cloudflareinsights\|beacon\.min\.js" "$ROOT_DIR/src-tauri/frontend/index.html"; then
  echo "[cutlist-desktop] ERROR: external analytics script detected in offline desktop index.html!" >&2
  exit 1
fi

echo "[cutlist-desktop] Ready:"
du -sh "$ROOT_DIR/src-tauri/cutlist_backend" "$ROOT_DIR/src-tauri/frontend"
