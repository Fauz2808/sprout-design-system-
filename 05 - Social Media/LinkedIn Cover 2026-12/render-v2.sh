#!/bin/zsh
# Round 2 (14 Dec): renders cover-v2.html directions d, e, f to 3168x792 PNGs (2x LinkedIn's 1584x396).
cd "${0:A:h}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p export/v2
URL="file://${PWD// /%20}/cover-v2.html"
for v in d e f; do
  out="export/v2/sprout-linkedin-cover-$v.png"
  "$CHROME" --headless=new --hide-scrollbars --force-device-scale-factor=2 --virtual-time-budget=4000 \
    --window-size=1584,396 --screenshot="$PWD/$out" "$URL#$v" >/dev/null 2>&1
  echo "$out"
done
