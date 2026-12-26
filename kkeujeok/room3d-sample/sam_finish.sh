#!/bin/bash
# 합치기 + 소리 + 보낼 크기로 줄이기 + 검사: ./sam_finish.sh ko|ja (보내기 한도 400메가라 2650k)
L=$1; [ $L = ko ] && N=한국 || N=일본; O=out/sam${VER:-2}_$L; rm -f "$O/초능력_${N}_보내기.mp4"
./sam_full.sh $L && python3 sam_sound.py $L && ffmpeg -nostdin -y -v error -i $O/초능력_$L.mp4 -c:v libx264 -preset medium -b:v 2650k -maxrate 8000k -bufsize 14000k -pix_fmt yuv420p -c:a copy -movflags +faststart $O/tmp.mp4 && mv $O/tmp.mp4 "$O/초능력_${N}_보내기.mp4"
ls -la "$O/초능력_${N}_보내기.mp4"; ffprobe -v error -select_streams v -show_entries stream=width,height,nb_frames -of compact "$O/초능력_${N}_보내기.mp4"
ffmpeg -nostdin -hide_banner -i "$O/초능력_${N}_보내기.mp4" -vn -af ebur128=peak=true,silencedetect=n=-45dB:d=1.2 -f null - 2>&1 | grep -E "^ +I:|Peak:|silence_" | tail -3; echo "끝 $L $(date -u +%T)"
