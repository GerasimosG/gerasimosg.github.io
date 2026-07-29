#!/usr/bin/env bash
set -Eeuo pipefail

repository_root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
chromium_path="${CHROME_PATH:-${PLAYWRIGHT_CHROMIUM_PATH:-/usr/bin/chromium}}"
source_html="${repository_root}/assets/social-card.html"
output_png="${repository_root}/public/social-card.png"
temporary_png="${output_png}.tmp.png"

if [[ ! -x "${chromium_path}" ]]; then
  printf 'Chromium executable is unavailable: %s\n' "${chromium_path}" >&2
  exit 1
fi

if [[ ! -f "${source_html}" ]]; then
  printf 'Social-card HTML is unavailable: %s\n' "${source_html}" >&2
  exit 1
fi

mkdir -p -- "$(dirname -- "${output_png}")"
rm -f -- "${temporary_png}"
trap 'rm -f -- "${temporary_png}"' EXIT

"${chromium_path}" \
  --headless \
  --no-sandbox \
  --disable-gpu \
  --hide-scrollbars \
  --force-device-scale-factor=1 \
  --window-size=1200,630 \
  --screenshot="${temporary_png}" \
  "file://${source_html}"

node -e '
  const fs = require("node:fs");
  const path = process.argv[1];
  const png = fs.readFileSync(path);
  if (png.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") process.exit(2);
  if (png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) process.exit(3);
' "${temporary_png}"

mv -- "${temporary_png}" "${output_png}"
trap - EXIT
printf 'Generated %s (1200x630)\n' "${output_png}"
