#!/bin/bash
# 장면 정지 그림을 모아 본다: ./모아보기.sh 장면 [ko|ja] [시각…]  시각이 없으면 컷마다 한 장
cd "$(dirname "$0")"; S=$1; L=${2:-ko}; shift 2; O=/tmp/claude-0/s/260731527490/scratchpad/e4/$L$S-$(date +%H%M%S)$$; mkdir -p $O; Q="?s=$S&l=$L&look=same&m=${M:-.6}" node 그리기.js 편 $O "$@" | grep -v ms$; [ -f $O/00.00.jpg ] || ls $O | head -1 >/dev/null
montage $O/*.jpg -tile ${T:-3}x -geometry ${G:-620}x+4+4 -background black $O/모음.jpg; echo $O/모음.jpg
