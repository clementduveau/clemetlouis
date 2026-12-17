#!/usr/bin/env bash
# Subset the font masters in assets/fonts/ttf to WOFF2 for the French-only page.
# Usage: tools/qa/subset-fonts.sh
# Output: assets/fonts/woff2/<name>.woff2 and prints their sizes.
set -euo pipefail

root=$(cd "$(dirname "$0")/../.." && pwd)
charset="$root/assets/fonts/french-charset.txt"
out="$root/assets/fonts/woff2"
mkdir -p "$out"

subset() {
  local src="$1" name="$2"
  pyftsubset "$root/assets/fonts/ttf/$src" \
    --text-file="$charset" \
    --flavor=woff2 \
    --layout-features='*' \
    --no-hinting \
    --desubroutinize \
    --name-IDs='*' \
    --output-file="$out/$name.woff2"
}

# EB Garamond: display + body (upright and italic)
subset 'EBGaramond[wght].ttf' ebgaramond
subset 'EBGaramond-Italic[wght].ttf' ebgaramond-italic
# Work Sans: labels, nav, buttons
subset 'WorkSans[wght].ttf' worksans
# Bodoni Moda: ampersand face only (unicode-range U+26), so subset to that single glyph
pyftsubset "$root/assets/fonts/ttf/BodoniModa[opsz,wght].ttf" \
  --unicodes=U+0026 \
  --flavor=woff2 \
  --layout-features='*' \
  --no-hinting \
  --desubroutinize \
  --name-IDs='*' \
  --output-file="$out/bodonimoda-amp.woff2"

ls -l "$out"
