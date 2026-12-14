#!/bin/zsh
# Renders each cover direction to a 3168x792 PNG (2x LinkedIn's 1584x396).
# Usage: ./render.sh            -> a, b, c
cd "${0:A:h}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p export
URL="file://${PWD// /%20}/cover.html"
for v in a b c; do
  hash="$v"; out="export/sprout-linkedin-cover-$v.png"
  "$CHROME" --headless=new --hide-scrollbars --force-device-scale-factor=2 \
    --window-size=1584,396 \
    --screenshot="$PWD/$out" "$URL#$hash" >/dev/null 2>&1
  echo "$out"
done
