#!/bin/bash
# 836 px crops of the 1024 frame (same box as every comparison), transparent, for compare-ab.html
cd "$(dirname "$0")/../build/blender/ab"
magick ../../../../assets/assist-clover-ahmad-1024.png -crop 836x836+94+94 +repage knit.png
for v in A B C; do [ -f $v-1024.png ] && magick $v-1024.png -crop 836x836+94+94 +repage $v.png; done
ls -la *.png
