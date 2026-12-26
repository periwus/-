#!/bin/bash
# 세 시간만 초능력 편 전체 뽑기: ./sam_full.sh ko|ja  -> out/sam_{말}/소리없음.mp4   (끊겨도 다시 부르면 남은 조각만 뽑는다)
L=$1; O=out/sam${VER:-2}_$L; mkdir -p $O/p; [ $L = ja ] && export JA=1; export N=1 O EP=3h-main PG=e3
python3 - $L > $O/list.txt <<'P'
import json,re,sys
for s in json.loads(re.search(r'BAP=(.*);',open(f'../3h-main/tl_{sys.argv[1]}.js').read())[1]):
    if str(s['no']) in __import__('os').environ.get('SKIP','').split(','): continue
    f=round(s['dur']*30)
    for a in range(0,f,150): print(s['no'],a,min(f,a+150))
P
one(){ F=$O/p/$(printf '%02d_%05d' $1 $2).mp4; n=$(($3-$2)); c(){ ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 $F 2>/dev/null; }
  for k in 1 2 3; do [ "$(c)" = $n ] && return; SC=$1 FROM=$2 TO=$3 OUT=$F node render2.js </dev/null 2>&1 | grep -v 완료; done; [ "$(c)" = $n ] || echo "실패 $1 $2"; }; export -f one
xargs -P 4 -L 1 bash -c 'one $0 $1 $2' < $O/list.txt
awk '{printf "file '"'p/%02d_%05d.mp4'"'\n",$1,$2}' $O/list.txt > $O/all.txt
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i $O/all.txt -c copy -movflags +faststart $O/소리없음.mp4
echo "$L 장수 $(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $O/소리없음.mp4) / $(awk '{s+=$3-$2}END{print s}' $O/list.txt)"
