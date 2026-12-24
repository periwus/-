#!/bin/bash
# 한 장면 전체 뽑기 (네 조각 동시에): ./full.sh s04 이름
export PAGE=$1; F=out/$2.mp4; TOT=$3; for i in 0 1 2 3; do FROM=$((TOT*i/4)) TO=$((TOT*(i+1)/4)) N=1 OUT=out/$1_p$i.mp4 node render.js >/dev/null & done; wait
for i in 0 1 2 3; do echo "file '$1_p$i.mp4'"; done > out/$1_list.txt; ffmpeg -y -loglevel error -f concat -safe 0 -i out/$1_list.txt -c copy -movflags +faststart $F
ffmpeg -v error -i $F -f null - && echo decode ok; ffprobe -v error -count_frames -show_entries stream=width,height,nb_read_frames:format=duration -of csv=p=0 $F
ffmpeg -y -loglevel error -i $F -vf "fps=2.5,scale=426:-1,tile=8x$(((TOT/12+8)/8))" -frames:v 1 out/full_$1.jpg
