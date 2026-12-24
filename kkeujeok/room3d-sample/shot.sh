#!/bin/bash
# 정지 그림 모아 보기: ./shot.sh s04 1 2 3 ...
export PAGE=$1; shift; rm -rf out/stills_$PAGE; a=("$@"); n=${#a[@]}; q=$(((n+3)/4))
for((i=0;i<n;i+=q)); do timeout 200 node render.js "${a[@]:i:q}" 2>&1 | grep -v ' ms$' | sort | uniq -c | head -5 & done; wait
ffmpeg -y -loglevel error -pattern_type glob -i "out/stills_$PAGE/*.jpg" -vf "scale=640:-1,tile=4x$(((n+3)/4)):padding=4" -frames:v 1 out/sheet_$PAGE.jpg
