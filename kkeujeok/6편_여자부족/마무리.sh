#!/bin/bash
# 장면이 다 나오면 잇고, 섞어 둔 소리를 붙이고, 보낼 크기로 줄이고 검사: ./마무리.sh ko
cd "$(dirname "$0")"; L=$1; P=$PWD/완성/장면_$L; [ $L = ko ] && N=한국판 || N=일본판
until [ $(ls $P/$L??.mp4 2>/dev/null | wc -l) = 20 ]; do sleep 5; done
python3 - $L $P <<'P' || exit 1
import json,subprocess,sys
L,P=sys.argv[1:];e=json.loads(open(f'그림/시간표_{L}.js',encoding='utf8').read().split('=',1)[1].strip().rstrip(';'));bad=0
for s in e:
    n=subprocess.run(['ffprobe','-v','error','-show_entries','stream=nb_frames','-of','csv=p=0',f"{P}/{L}{s['no']:02d}.mp4"],capture_output=True,text=True).stdout.strip()
    if n!=str(round(s['dur']*24)): bad=1;print('그림 수 다름',s['no'],n,round(s['dur']*24))
open(P+'/차례.txt','w').write(''.join(f"file '{P}/{L}{s['no']:02d}.mp4'\n" for s in e));print('장면',len(e));sys.exit(bad)
P
I=$(ffmpeg -hide_banner -i 완성/소리_$L.wav -af ebur128=framelog=quiet -f null - 2>&1 | grep "I:" | awk '{print $2}'); G=$(python3 -c "print(round(-14.5-($I),2))"); D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 완성/소리_$L.wav)
M=완성/여자부족_$L.mp4; O=완성/여자부족_${N}_완성.mp4
ffmpeg -nostdin -y -v error -f concat -safe 0 -i $P/차례.txt -i 완성/소리_$L.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,alimiter=limit=0.79:level=false:attack=3:release=80" -ar 48000 -c:a aac -b:a 224k -movflags +faststart $M || exit 1
B=$(python3 -c "print(int(368e6*8/$D/1000-230))")
ffmpeg -nostdin -y -v error -i $M -c:v libx264 -preset faster -b:v ${B}k -maxrate 9000k -bufsize 15000k -pix_fmt yuv420p -c:a copy -movflags +faststart 완성/줄임_$L.mp4 && mv 완성/줄임_$L.mp4 $O || exit 1
ls -la $M $O; ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of csv=p=0 $O
ffmpeg -nostdin -hide_banner -i $O -vn -af ebur128=framelog=quiet:peak=true,silencedetect=n=-45dB:d=1.2 -f null - 2>&1 | grep -E "^ +I:|Peak:|silence_"; echo "마무리 끝 $(date +%T)"
