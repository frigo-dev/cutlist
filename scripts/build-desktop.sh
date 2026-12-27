#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [ -z "${OCTOPURS:-}" ]; then
  if [ -x "$ROOT_DIR/../../octopurs/bin/octopurs" ]; then
    OCTOPURS="$ROOT_DIR/../../octopurs/bin/octopurs"
  elif command -v octopurs >/dev/null 2>&1; then
    OCTOPURS="$(command -v octopurs)"
  else
    OCTOPURS="octopurs"
  fi
fi
PROFILE_FLAG="${1:---release}"

cd "$ROOT_DIR"

echo "[cutlist-desktop] Building Browser bundle, static assets, and native Rust library via octopurs ($PROFILE_FLAG)..."
"$OCTOPURS" build desktop "$PROFILE_FLAG"

# Keep generated Rust crate source-only (strip any nested target/ or Cargo.lock)
rm -rf "$ROOT_DIR/src-tauri/cutlist_backend/target" "$ROOT_DIR/src-tauri/cutlist_backend/Cargo.lock"

# Guarantee zero external tracking scripts in the offline Desktop frontend
if grep -qi "cloudflareinsights\|beacon\.min\.js" "$ROOT_DIR/src-tauri/frontend/index.html"; then
  echo "[cutlist-desktop] ERROR: external analytics script detected in offline desktop index.html!" >&2
  exit 1
fi

echo "[cutlist-desktop] Ready:"
du -sh "$ROOT_DIR/src-tauri/cutlist_backend" "$ROOT_DIR/src-tauri/frontend"
