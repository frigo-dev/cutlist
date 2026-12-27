#!/usr/bin/env bash
# Unified anti-regression test runner for CutList:
#   1. PureScript 10-suite business/invariant/PDF/Engine test suite (`Test.Main` via `purjs --strict`)
#   2. Web bundle build (`dist/app.mjs`) + Node DOM UI smoke test (`test/smoke-ui.mjs`)
#   3. Rust FFI (`Disk.rs`) + Tauri host + `octopurs`/`purust` `Octo.Wire` integration tests (`cargo test`)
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

echo "=== [1/3] PureScript anti-regression test suite (Test.Main) ==="
"$PURJS" --strict --spago --spago-test --main Test.Main
node --input-type=module -e "import { main } from './output/Test.Main/index.js'; main();"

echo ""
echo "=== [2/3] Web build + Node DOM UI smoke test (dist/app.mjs) ==="
./scripts/build.sh
node test/smoke-ui.mjs

echo ""
echo "=== [3/3] Rust FFI (Disk.rs) + Octo.Wire integration tests (cargo test) ==="
if [ ! -f "$ROOT_DIR/src-tauri/cutlist_backend/Cargo.toml" ] || [ ! -f "$ROOT_DIR/src-tauri/frontend/index.html" ]; then
  echo "[test.sh] Generated Desktop backend/frontend not found, running ./scripts/build-desktop.sh --release..."
  ./scripts/build-desktop.sh --release
fi
cargo test --manifest-path src-tauri/Cargo.toml

echo ""
echo "ALL CUTLIST ANTI-REGRESSION CHECKS PASSED!"
