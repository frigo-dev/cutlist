#!/usr/bin/env bash
# Mirrors a built release from private `frigo-dev/cutlist` to public `frigo-dev/cutlist-releases`,
# rewrites `latest.json` asset URLs to the public repository, and verifies anonymous HTTP 200 access.
set -euo pipefail

TAG="${1:?Usage: $0 <tag> (e.g. v1.3.2)}"
PRIVATE_REPO="frigo-dev/cutlist"
PUBLIC_REPO="frigo-dev/cutlist-releases"

TMP_DIR="$(mktemp -d /tmp/cutlist-pub-XXXXXX)"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "[publish] Downloading assets for $TAG from $PRIVATE_REPO..."
gh release download "$TAG" -R "$PRIVATE_REPO" -D "$TMP_DIR" --clobber

if [ -f "$TMP_DIR/latest.json" ]; then
  python3 - "$TMP_DIR/latest.json" "$PRIVATE_REPO" "$PUBLIC_REPO" <<'PY'
import sys, pathlib
p = pathlib.Path(sys.argv[1])
src, dst = sys.argv[2], sys.argv[3]
p.write_text(
    p.read_text("utf-8").replace(
        f"https://github.com/{src}/releases/download/",
        f"https://github.com/{dst}/releases/download/",
    ),
    "utf-8",
)
PY
fi

NOTES="$(gh release view "$TAG" -R "$PRIVATE_REPO" --json body -q '.body')"

if gh release view "$TAG" -R "$PUBLIC_REPO" >/dev/null 2>&1; then
  gh release upload "$TAG" "$TMP_DIR/"* -R "$PUBLIC_REPO" --clobber
  gh release edit "$TAG" -R "$PUBLIC_REPO" --draft=false --latest --title "CutList $TAG" --notes "$NOTES"
else
  gh release create "$TAG" "$TMP_DIR/"* -R "$PUBLIC_REPO" --title "CutList $TAG" --latest --notes "$NOTES"
fi

echo "[publish] Verifying anonymous public access (logged_in=no)..."
curl -fsSLI "https://github.com/$PUBLIC_REPO/releases/latest" | grep -iE "^HTTP/|^location:" | head -n 4
if [ -f "$TMP_DIR/latest.json" ]; then
  curl -fsSL "https://github.com/$PUBLIC_REPO/releases/latest/download/latest.json" | grep -q "\"version\""
  echo "[publish] Public latest.json verified OK!"
fi
echo "[publish] Done: https://github.com/$PUBLIC_REPO/releases/tag/$TAG"
