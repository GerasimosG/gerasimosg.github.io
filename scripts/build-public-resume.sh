#!/usr/bin/env bash
set -Eeuo pipefail

repository_root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
chromium_path="${PLAYWRIGHT_CHROMIUM_PATH:-/usr/bin/chromium}"
source_html="${repository_root}/resume/gerasimos-giachos-public.html"
output_pdf="${repository_root}/public/cv/gerasimos-giachos-cv.pdf"
temporary_pdf="${output_pdf}.tmp"

if [[ ! -x "${chromium_path}" ]]; then
  printf 'Chromium executable is unavailable: %s\n' "${chromium_path}" >&2
  exit 1
fi

if [[ ! -f "${source_html}" ]]; then
  printf 'Public resume HTML is unavailable: %s\n' "${source_html}" >&2
  exit 1
fi

mkdir -p -- "$(dirname -- "${output_pdf}")"
rm -f -- "${temporary_pdf}"
trap 'rm -f -- "${temporary_pdf}"' EXIT

"${chromium_path}" \
  --headless \
  --no-sandbox \
  --disable-gpu \
  --no-pdf-header-footer \
  --print-to-pdf="${temporary_pdf}" \
  "file://${source_html}"

if [[ ! -s "${temporary_pdf}" ]]; then
  printf 'Chromium did not create a non-empty PDF.\n' >&2
  exit 1
fi

mv -- "${temporary_pdf}" "${output_pdf}"
trap - EXIT
printf 'Generated %s\n' "${output_pdf}"
