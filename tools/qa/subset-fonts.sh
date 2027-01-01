#!/usr/bin/env bash
# Subset the font masters in assets/fonts/ttf to WOFF2 for the French-only page.
# Usage: tools/qa/subset-fonts.sh
# Output: assets/fonts/woff2/<name>.woff2 and prints their sizes.
set -euo pipefail

root=$(cd "$(dirname "$0")/../.." && pwd)
charset="$root/assets/fonts/french-charset.txt"
out="$root/assets/fonts/woff2"
mkdir -p "$out"

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

subset() {
  local src="$1" name="$2"
  pyftsubset "$src" \
    --text-file="$charset" \
    --flavor=woff2 \
    --layout-features='*' \
    --no-hinting \
    --desubroutinize \
    --name-IDs='*' \
    --output-file="$out/$name.woff2"
}

# Pin fixed axes before subsetting (Fraunces SOFT=50/WONK=1, Archivo wdth=100):
# the shipped files keep only opsz+wght (Fraunces) / wght (Archivo), which
# roughly halves their size. CSS never sets SOFT/WONK/wdth any more.
subset_pinned() {
  local src="$1" name="$2"; shift 2
  python3 -m fontTools.varLib.instancer "$root/assets/fonts/ttf/$src" "$@" \
    -o "$tmp/$name.ttf" >/dev/null 2>&1
  subset "$tmp/$name.ttf" "$name"
}

# Fraunces: titles + body (upright and italic)
subset_pinned 'Fraunces[SOFT,WONK,opsz,wght].ttf' fraunces SOFT=50 WONK=1
subset_pinned 'Fraunces-Italic[SOFT,WONK,opsz,wght].ttf' fraunces-italic SOFT=50 WONK=1
# Great Vibes: script for the names and a few words only
subset "$root/assets/fonts/ttf/GreatVibes-Regular.ttf" greatvibes
# Archivo: labels, nav, buttons
subset_pinned 'Archivo[wdth,wght].ttf' archivo wdth=100

ls -l "$out"
