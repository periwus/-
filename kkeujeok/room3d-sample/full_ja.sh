#!/bin/bash
# 일본어판 전체 뽑기: ./full_ja.sh [장 번호...]  ->  out/ja/NN_이름_음성맞춤.mp4 (장마다 네 조각 동시에)
export JA=1 N=1; mkdir -p out/ja; exec 9>out/lock; flock 9
while read -r p n f; do echo "== $n $f"; export PAGE=$p; F=out/ja/${n}_음성맞춤.mp4
  for i in 0 1 2 3; do FROM=$((f*i/4)) TO=$((f*(i+1)/4)) OUT=out/ja/${p}_p$i.mp4 node render.js </dev/null 9>&- | grep -v 완료 & done; wait
  for i in 0 1 2 3; do echo "file '${p}_p$i.mp4'"; done > out/ja/$p.txt; ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i out/ja/$p.txt -c copy -movflags +faststart $F
  c=$(ffprobe -v error -count_frames -show_entries stream=nb_read_frames -of csv=p=0 $F); [ "$c" = "$f" ] && echo "장수 맞음 $c" || echo "장수 다름 $c / $f"
done < <(python3 - "$@" <<'P'
import json,sys
N='- 회의실 엄마택배 골목고양이 소개팅 커피내기 층간소음 네고 속마음맛집 서연 포장마차 엄마전화 기차 엄마집 두고온시계 또월요일'.split()
for s in json.load(open('../sokmaeum-ja/timeline.json')):
    if len(sys.argv)<2 or str(s['no']) in sys.argv[1:]: print('index' if s['no']==1 else f"s{s['no']:02}",f"{s['no']:02}_{N[s['no']]}",round((s['end']-s['start'])*30))
P
)
echo 끝
