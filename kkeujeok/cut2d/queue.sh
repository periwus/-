#!/bin/bash
# 다 그린 장면(표시 파일)을 차례로 두 나라 말로 뽑는다. 표시 끝이 $1 시각(초)까지
OK=/tmp/claude-0/s/260731527490/scratchpad/ok; cd /home/user/-/kkeujeok/cut2d
while [ $(date +%s) -lt $1 ]; do n=0; for f in $(ls $OK | grep -E '^[0-9]+$'); do s=$((10#$f)); for L in ko ja; do [ -e $OK/$f.$L ] && continue; n=1; ./ren.sh $L $s 4 > $OK/$f.$L.log 2>&1; mv $OK/$f.$L.log $OK/$f.$L; done; done; [ -e $OK/stop ] && break; [ $n = 0 ] && sleep 15; done; echo 줄 끝
