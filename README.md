# CutList

Fast, 100% local **2D guillotine panel** and **1D linear bar** cut list optimizer for woodworking, sheet goods, battens, moldings, glass, and metal. Built from a single PureScript codebase compiled to a static Web bundle (`purjs`) and a native offline Desktop app for Windows, Linux, and macOS (`octopurs --lib` + `purust --lib` + Tauri 2).

## Features

* **2D real through-cuts (guillotine tree):** every layout is backed by an exact guillotine decomposition feasible on a table saw, track saw, or panel saw (96 multi-strategy portfolio combinations).
* **1D linear cutting optimizer:** dedicated mode for battens, framing lumber, rails, and moldings (`ExactFill` branch-and-bound + BFD + FFD), with offcut prioritization, end-trim, SVG bar diagrams, and 1D CSV import.
* **Exact integer math (`0.1 mm`):** zero floating-point drift on blade kerf, perimeter/end trim, and boundary checks.
* **Workshop details:** explicit 3-state grain direction per part (`Free`, `Grain L`, `Grain W`), visual 4-edge banding picker and total linear banding calculation, reusable offcut prioritization and one-click apply-cut-to-stock updates, step-by-step saw fence cut sequence (`D1..D4` trim separated from `#1+` main cuts) with click-to-lock and `<- / ->` navigation.
* **Lightweight direct Vector PDF 1.4 export:** pure-PureScript vector PDF generator (~8 to 40 KB per workshop dossier) for both 2D and 1D plans, plus layered R12 DXF export (`SHEET`, `TRIM`, `PARTS`, `CUTS`, `LABELS`), spreadsheet CSV paste import, and classic printing.
* **Metric & Imperial:** seamless switching between `mm`, `cm`, and fractional inches (1/16"), with inline arithmetic (`800 - 36`, `(1200 - 3*18) / 2`).
* **Zero accounts, zero subscriptions, 100% offline Desktop:** projects (`.cutlist.json`) and named wood stocks (`.stock.json`) stay as plain, human-readable JSON files on your computer.

## Build & Test

Requires [`spago`](https://github.com/purescript/spago), [`purjs`](https://github.com/0x000000000000000000001/purjs), Node.js, and Rust (for Desktop tests/builds). Set `PURJS=/path/to/purjs` and `OCTOPURS=/path/to/octopurs` if they are not on your `PATH`.

```bash
# Install PureScript dependencies
spago fetch

# Run the full anti-regression test suite:
# 10 PureScript suites (2D/1D invariants, PDF 1.4 xref/WinAnsi, Engine/BC)
# + Node UI smoke test on dist/app.mjs
# + Rust FFI (Disk.rs) & Octo.Wire integration tests (cargo test)
./scripts/test.sh

# Build standalone static Web site in dist/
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

## License & Distribution

* **Source code (`GNU AGPL-3.0`):** CutList's source code is free and open-source software licensed under the **GNU Affero General Public License v3.0** (see [LICENSE](LICENSE)). Anyone may study, compile, modify, and redistribute the code under the terms of the AGPL-3.0 (including sharing source modifications if deployed as a network service).
* **Official installers & trademark:** Following the model used by projects such as Ardour, Krita, and Aseprite, the **CutList** name, brand, logo (`web/icon.svg` and desktop icons), and official precompiled/signed desktop installers are maintained separately by the author. During the public beta, precompiled installers are distributed free of charge; after beta, official precompiled and code-signed desktop installers may be offered for a modest one-time purchase (no subscription) to sustainably fund ongoing maintenance and OS code-signing certificates. Third-party forks and redistributions must use a distinct name and logo.
