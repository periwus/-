#!/bin/bash
# 합치기 + 소리 + 보낼 크기로 줄이기 + 검사: ./bap_finish.sh ko|ja
L=$1; [ $L = ko ] && N=한국 || N=일본; O=out/bap_$L; rm -f "$O/엄마반찬_${N}_보내기.mp4"
./bap_full.sh $L && python3 bap_sound.py $L && ffmpeg -nostdin -y -v error -i $O/엄마반찬_$L.mp4 -c:v libx264 -preset veryfast -b:v 4200k -maxrate 9000k -bufsize 14000k -pix_fmt yuv420p -c:a copy -movflags +faststart $O/tmp.mp4 && mv $O/tmp.mp4 "$O/엄마반찬_${N}_보내기.mp4"
ls -la "$O/엄마반찬_${N}_보내기.mp4"; ffprobe -v error -select_streams v -show_entries stream=width,height,nb_frames -of compact "$O/엄마반찬_${N}_보내기.mp4"
ffmpeg -nostdin -hide_banner -i "$O/엄마반찬_${N}_보내기.mp4" -vn -af ebur128=peak=true,silencedetect=n=-45dB:d=1.2 -f null - 2>&1 | grep -E "^ +I:|Peak:|silence_" | tail -3; echo "끝 $L $(date -u +%T)"
