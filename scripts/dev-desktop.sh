#!/usr/bin/env bash
# Live Desktop development workflow for CutList:
#   - Runs `octopurs dev desktop` (watches desktop/, ../src/Cutlist/**/*.purs, and
#     browser_static files; incrementally updates src-tauri/cutlist_backend/ and
#     src-tauri/frontend/ without unnecessary Cargo rebuilds)
#   - Launches `cargo tauri dev` alongside the watcher (pass `--watch-only` to run only octopurs dev)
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

WATCH_ONLY=0
if [ "${1:-}" = "--watch-only" ]; then
  WATCH_ONLY=1
fi

cd "$ROOT_DIR"

if grep -qi "cloudflareinsights\|beacon\.min\.js" "$ROOT_DIR/desktop/web/index.html"; then
  echo "[cutlist-dev] ERROR: external analytics script detected in offline desktop index.html!" >&2
  exit 1
fi

if [ "$WATCH_ONLY" -eq 1 ]; then
  exec "$OCTOPURS" dev desktop
fi

WATCH_PID=""
cleanup() {
  if [ -n "$WATCH_PID" ]; then
    kill -TERM "$WATCH_PID" 2>/dev/null || true
    wait "$WATCH_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

"$OCTOPURS" dev desktop &
WATCH_PID=$!

# Wait for initial build artifacts before starting cargo tauri dev
for _ in $(seq 1 240); do
  if [ -f "$ROOT_DIR/src-tauri/cutlist_backend/src/lib.rs" ] && [ -f "$ROOT_DIR/src-tauri/frontend/app.mjs" ]; then
    break
  fi
  if ! kill -0 "$WATCH_PID" 2>/dev/null; then
    echo "[cutlist-dev] octopurs dev exited unexpectedly." >&2
    exit 1
  fi
  sleep 0.25
done

if cargo tauri --version >/dev/null 2>&1; then
  cargo tauri dev
else
  echo "[cutlist-dev] 'cargo tauri' not found; octopurs dev watcher is running (Ctrl-C to stop)." >&2
  wait "$WATCH_PID"
fi
