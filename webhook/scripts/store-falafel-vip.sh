#!/usr/bin/env bash
# Puts the two Falafel VIP PDFs into the ORDERS store, next to the book, the
# same way /api/books stores an upload: pieces of at most 20 MB first, then
# the manifest `book:the-edible-codex:<lang>` that points downloads at them.
# Run by .github/workflows/store-falafel-vip.yml; the files never go on the site.
# يضع ملفّي فلافل VIP في مخزن الكتاب نفسه، فيحمّلهما المشتري بعد الدفع مثل الكتاب.
#
#   scripts/store-falafel-vip.sh <arabic.pdf> <english.pdf> <wrangler kv flags…>
#   e.g. … --namespace-id <id> --remote    or    … --binding ORDERS --local
set -euo pipefail

AR=$1
EN=$2
shift 2
TARGET=("$@")
PRODUCT=the-edible-codex
PIECE=$((20 * 1024 * 1024))

store() {
  local lang=$1 file=$2 filename=$3
  [ "$(head -c 5 "$file")" = "%PDF-" ] || { echo "::error::$file is not a PDF"; exit 1; }
  local size version dir chunks n piece
  size=$(stat -c %s "$file")
  # The same file always gets the same version, so a re-run only overwrites.
  version=$(sha256sum "$file" | cut -c 1-12)
  dir=$(mktemp -d)
  split -b "$PIECE" -d -a 2 "$file" "$dir/piece-"
  chunks=$(find "$dir" -type f | wc -l)
  [ "$chunks" -le 20 ] || { echo "::error::$file is too large"; exit 1; }
  n=0
  for piece in "$dir"/piece-*; do
    npx wrangler kv key put "book:$PRODUCT:$lang:$version:$n" --path "$piece" \
      --metadata "{\"size\":$(stat -c %s "$piece")}" "${TARGET[@]}"
    n=$((n + 1))
  done
  npx wrangler kv key put "book:$PRODUCT:$lang" \
    "{\"version\":\"$version\",\"chunks\":$chunks,\"size\":$size,\"filename\":\"$filename\"}" "${TARGET[@]}"
  rm -rf "$dir"
  echo "$lang: $filename, $size bytes in $chunks piece(s), version $version"
}

store falafel-ar "$AR" Falafel-VIP-Arabic.pdf
store falafel-en "$EN" Falafel-VIP-English.pdf
