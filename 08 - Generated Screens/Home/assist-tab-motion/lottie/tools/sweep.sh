#!/bin/bash
# usage: tools/sweep.sh "VAR=val VAR2=val" "VAR=val" ...   renders each variant at 60%, 24 samples, prints scores
cd "$(dirname "$0")/.."
i=0
for v in "$@"; do
  i=$((i+1))
  env $v CLOVER_PCT=60 blender -b --factory-startup --python tools/blender_clover.py -- --still --samples 24 2>&1 | grep -E -i "error|Traceback" | head -3
  echo "== [$i] $v"
  python3 tools/score_render.py build/blender/clover-full.png | grep -E "36pt|p10|p50|p90|L_std|texture|rim|centre"
  cp build/blender/clover-full.png "build/blender/sweep-$i.png"
done
