#!/bin/bash
# 장면마다 작은 미리보기 영상 (소리 없음): ./미리보기.sh ko 나갈폴더 "장면 번호들"
cd "$(dirname "$0")"; mkdir -p "$2"; for s in $3; do f=$2/$1$(printf %02d $s).mp4; [ -s $f ] || { N=1 F=${F:-6} V=scale=960:-2 Q="?s=$s&l=$1&look=same&m=.5" node 그리기.js 편 $f.tmp.mp4 && mv $f.tmp.mp4 $f; }; done
