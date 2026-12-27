#!/bin/bash
# 완성본 장면을 큰 화면 24장으로 뽑는다 (소리 없음, 이미 있는 장면은 건너뜀): ./완성뽑기.sh ko "장면 번호들"
# 다 되면: ./완성뽑기.sh ko 잇기  -> 완성/소리없음_ko.mp4
cd "$(dirname "$0")"; O=../완성/장면_$1; mkdir -p $O
if [ "$2" = 잇기 ]; then
 python3 - $1 > $O/차례.txt <<'P'
import json,sys,pathlib
e=json.loads(pathlib.Path(f'시간표_{sys.argv[1]}.js').read_text(encoding='utf8').split('=',1)[1].strip().rstrip(';'))
for s in e: print("file '%s%02d.mp4'"%(sys.argv[1],s['no']))
P
 ffmpeg -y -v error -f concat -safe 0 -i $O/차례.txt -c copy -movflags +faststart ../완성/소리없음_$1.mp4 && ffprobe -v error -show_entries stream=duration,nb_frames,width,height -of csv=p=0 ../완성/소리없음_$1.mp4; exit; fi
for s in $2; do f=$O/$1$(printf %02d $s).mp4; [ -s $f ] || { t=$(date +%s); N=1 F=24 Q="?s=$s&l=$1&look=same&m=.5" node 그리기.js 편 $f.tmp.mp4 && mv $f.tmp.mp4 $f; echo "$s $(($(date +%s)-t))초"; }; done
