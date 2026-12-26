#!/bin/bash
# 장면 하나만 다시 뽑아 바꿔 끼운다: ./redo19.sh 말 장면
cd "$(dirname "$0")" || exit 1
L=$1; export SC=$2 N=1 EP=3h-main PG=e3; [ "$L" = ja ] && export JA=1; mkdir -p out/redo19
one(){ F=$(printf '%02d_%05d.mp4' $SC $1); for k in 1 2 3; do FROM=$1 TO=$2 OUT=out/redo19/$F node render2.js </dev/null 2>&1 | grep -v 완료; [ "$(ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 out/redo19/$F)" = $(($2-$1)) ] && { mv out/redo19/$F out/sam2_$L/p/$F; echo "바꿈 $F"; return; }; done; echo "실패 $F"; }; export -f one; export L
grep "^$SC " out/sam2_$L/list.txt | awk '{print $2,$3}' | xargs -P 2 -L 1 bash -c 'one $0 $1'
echo 끝
