<p align="center">
  <img src="src-tauri/icons/icon.png" alt="CutList logo" width="120" />
</p>

<h1 align="center">CutList</h1>

<p align="center">
  Fast, 100% local <strong>2D guillotine panel</strong> and <strong>1D linear bar</strong> cut list optimizer.
</p>

<p align="center">
  <strong>Zero accounts · Zero telemetry · 100% offline</strong>
</p>

<p align="center">
  Written in <a href="https://www.purescript.org/">PureScript</a> ·
  Web via <a href="https://github.com/0x000000000000000000001/purjs"><code>purjs</code></a> ·
  Desktop via <a href="https://github.com/0x000000000000000000001/octopurs"><code>octopurs</code></a> +
  <a href="https://github.com/0x000000000000000000001/purust"><code>purust</code></a> +
  <a href="https://v2.tauri.app/">Tauri 2</a>
</p>

<p align="center">
  <a href="https://cutlist.frigo-dev.workers.dev/"><strong>Try Web App</strong></a> ·
  <a href="https://github.com/frigo-dev/cutlist-releases/releases/latest"><strong>Download Desktop</strong></a> ·
  <a href="https://ko-fi.com/frigodev"><strong>Support on Ko-fi</strong></a> ·
  <a href="LICENSE"><strong>GNU AGPL-3.0</strong></a>
</p>

---

CutList turns a list of boards, panels, offcuts, and parts into real workshop cutting plans directly on your machine (woodworking, sheet goods, battens, moldings, glass, and metal). One PureScript codebase compiles to both a standalone static Web bundle and a lightweight native offline Desktop app for **Windows**, **Linux**, and **macOS** (~15-27 MB installers for `.deb`/`.rpm`/`.exe`/`.msi`/`.dmg`).

## Features

- **2D real through-cuts (guillotine):** 96-strategy portfolio generating cuts feasible on a table saw, track saw, or panel saw, with perimeter trim (`D1..D4`), step-by-step fence sequence (`<- / ->`, click-to-lock), explicit 3-state grain (`Free` / `Grain L` / `Grain W`), and 4-edge banding totals.
- **1D linear cutting mode:** dedicated optimizer for battens, framing lumber, rails, and moldings (`ExactFill` branch-and-bound + BFD + FFD), end-trim, offcut prioritization, SVG bar layouts, and 1D CSV import.
- **Exact integer math (`0.1 mm`):** zero floating-point drift on blade kerf, trim, unit conversion (`mm`, `cm`, fractional `1/16"`), and inline expressions (`800 - 36`, `(1200 - 3*18) / 2`).
- **Workshop exports:** direct pure-PureScript **Vector PDF 1.4** (~8 to 40 KB, crisp at any zoom, 2D & 1D), layered R12 **DXF** (`SHEET`, `TRIM`, `PARTS`, `CUTS`, `LABELS`), CSV paste import, and classic print.
- **Stocks & local projects:** reusable named wood stocks (`.stock.json`), one-click apply-cut-to-stock (deducts used boards, re-injects reusable offcuts), and plain human-readable `.cutlist.json` files.

## Download

| Target | Link | Notes |
| --- | --- | --- |
| **Web** | [cutlist.frigo-dev.workers.dev](https://cutlist.frigo-dev.workers.dev/) | Runs locally in your browser, nothing uploaded |
| **Desktop** | [Latest Release](https://github.com/frigo-dev/cutlist-releases/releases/latest) | 100% offline native app (`.msi` / `.exe`, `.AppImage` / `.deb` / `.rpm`, `.dmg`) |

> **First launch (unsigned beta installers):**
> - **macOS (Apple Silicon `aarch64.dmg` & Intel `x64.dmg`, Gatekeeper):** drag `CutList.app` into `/Applications`, then run `xattr -cr /Applications/CutList.app` once in Terminal (or allow it in *System Settings -> Privacy & Security -> Open Anyway*).
> - **Windows (SmartScreen):** click *More info -> Run anyway*.

## Build & Test

Requires Node.js, Rust (for Desktop builds/tests), and the portable [`octopurs`](https://github.com/0x000000000000000000001/octopurs/releases/latest) toolchain archive (bundles `octopurs`, `purjs`, `purust`, and stdlibs for Linux `amd64`/`arm64`, macOS `arm64`, and Windows `amd64`, with zero `purs` or `spago` install required):

```bash
# Add the portable Octopurs toolchain to PATH (example: Linux x86_64)
curl -fsSL https://github.com/0x000000000000000000001/octopurs/releases/download/v0.8.0/octopurs-0.8.0-linux-amd64-portable.tar.gz | tar -xz
export PATH="$PWD/octopurs-0.8.0-linux-amd64-portable/bin:$PATH"

octopurs fetch        # Download PureScript dependencies from spago.lock (no purs/spago required)
./scripts/test.sh     # PureScript suites + UI smoke + Rust Disk/Octo.Wire tests (auto-generates Desktop backend if missing)
./scripts/build.sh    # Build standalone static Web bundle in dist/
```

<details>
<summary>Build the native Desktop app (Tauri 2 + embedded Rust solver)</summary>

CutList Desktop splits the same PureScript codebase via [`octopurs --lib`](https://github.com/0x000000000000000000001/octopurs) into a browser UI (`purjs`) and an embedded native Rust solver + local storage crate (`purust --lib`) inside `src-tauri/`, with zero JSON/Serde IPC and zero network calls. The generated directories (`src-tauri/cutlist_backend/` and `src-tauri/frontend/`) are kept out of Git and generated automatically on demand and in CI.

```bash
# 1. Generate the embedded Rust backend crate + offline frontend
./scripts/build-desktop.sh --release

# 2. Build the native Desktop binary (or `cargo tauri build` for installers)
cargo build --release --manifest-path src-tauri/Cargo.toml
```

Projects (`.cutlist.json`) and stocks (`.stock.json`) are stored in your OS app data directory (`CUTLIST_DATA_DIR` override supported).

</details>

## Support

CutList is free, ad-free, and 100% local. If it saves you time and material in the shop, you can leave a one-time tip (no account required) on [Ko-fi](https://ko-fi.com/frigodev) to help fund ongoing updates and official Windows/macOS code-signing certificates.

## License & Distribution

- **Source code (`GNU AGPL-3.0`):** licensed under the **GNU Affero General Public License v3.0** ([LICENSE](LICENSE)). You may study, compile, modify, and redistribute the code under AGPL-3.0 terms (including publishing source modifications when deployed as a network service).
- **Official installers & trademark:** following the Ardour / Krita / Aseprite model, the **CutList** name, brand, logo (`web/icon.svg` and desktop icons), and official precompiled/code-signed installers are maintained separately by the author. Precompiled installers are free during public beta and may later be offered for a modest one-time purchase (no subscription) to fund ongoing maintenance and signing certificates. Third-party forks must use a distinct name and logo.
