# CutList

Fast, 100% local 2D guillotine panel cut list optimizer for woodworking, sheet goods, glass, and metal. Built in PureScript and compiled to a single static ES2022+ bundle via `purjs`.

## Features

* **Real through-cuts (guillotine tree):** every layout is backed by an exact guillotine decomposition feasible on a table saw or panel saw.
* **Exact integer math (`0.1 mm`):** zero floating-point drift on blade kerf, perimeter trim, and boundary checks.
* **Multi-strategy portfolio:** evaluates up to 96 combinations of sorting, placement heuristics, and horizontal/vertical split rules in milliseconds.
* **Workshop details:** locked grain direction vs rotatable parts, visual 4-edge banding picker and total linear banding calculation, reusable offcut prioritization and one-click re-stocking, step-by-step saw fence cut sequence with interactive SVG highlighting.
* **Metric & Imperial:** seamless switching between `mm`, `cm`, and fractional inches (1/16").
* **Zero accounts, zero subscriptions:** runs 100% in your browser with local `.cutlist.json` save/load, spreadsheet CSV paste import, layered R12 DXF export, and clean printable workshop sheets (`Print / PDF`).

## Build & Test

Requires [`spago`](https://github.com/purescript/spago) and [`purjs`](https://github.com/0x000000000000000000001/purjs):

```bash
# Install PureScript dependencies
spago fetch

# Run automated geometric invariant tests
purjs --strict --spago --spago-test --main Test.Main && node output/Test.Main/main.mjs

# Build standalone static site in dist/
./scripts/build.sh
```

Serve `dist/` with any static HTTP server (or deploy directly to Cloudflare Workers / Pages).

## Desktop App (100% Offline: Windows / Linux / macOS)

CutList Desktop uses the exact same PureScript codebase split by [`octopurs`](https://github.com/0x000000000000000000001/octopurs) (`--lib`) into a browser UI (`purjs`) and an embedded native Rust solver + local disk storage crate (`purust --lib`), hosted inside a thin Tauri 2 shell (`src-tauri/`) with zero JSON/Serde IPC and zero external network requests.

```bash
# 1. Regenerate the embedded Rust backend crate + offline frontend from PureScript
./scripts/build-desktop.sh --release

# 2. Build the native Desktop binary (or use `cargo tauri build` for .dmg / .msi / .AppImage / .deb)
cargo build --release --manifest-path src-tauri/Cargo.toml
```

Projects (`.cutlist.json`) and named wood stock libraries (`.stock.json`) are stored as plain, human-readable JSON files in your OS app data directory (`CUTLIST_DATA_DIR` override supported).
