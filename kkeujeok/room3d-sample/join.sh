#!/bin/bash
# 열다섯 장을 차례대로 붙여 한 편으로: ./join.sh  →  out/속마음_전체_소리없음.mp4
cd out || exit 1; F=속마음_전체_소리없음.mp4; : > all.txt; SUM=0
for f in 01_회의실_15초_음성맞춤.mp4 $(ls | grep -E '^(0[2-9]|1[0-5])_.*\.mp4$' | sort); do echo "file '$f'" >> all.txt; SUM=$((SUM+$(ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 "$f"))); done
[ "$(wc -l < all.txt)" = 15 ] || { echo "장면이 15개가 아님"; cat all.txt; exit 1; }
ffmpeg -y -loglevel error -f concat -safe 0 -i all.txt -c copy -movflags +faststart $F
ffmpeg -v error -i $F -f null - && echo decode ok; echo "합계 $SUM 장"; ffprobe -v error -count_frames -show_entries stream=width,height,nb_read_frames:format=duration -of csv=p=0 $F
