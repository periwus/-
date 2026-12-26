#!/bin/bash
# 새 방식으로 장면 뽑기: ./ren.sh 말 장면 [몇 갈래]  -> cut3d/out/sam3_말/p (끝난 조각은 건너뛴다. 다시 뽑으려면 먼저 그 조각을 지운다)
cd /home/user/-/kkeujeok/cut3d; L=$1; O=out/sam3_$L; mkdir -p $O/p; [ -f $O/list.txt ] || cp out/sam2_$L/list.txt $O/list.txt; [ $L = ja ] && export JA=1; export N=1 O EP=3h-main PG=n2
one(){ F=$O/p/$(printf '%02d_%05d' $1 $2).mp4; n=$(($3-$2)); c(){ ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 $F 2>/dev/null; }
 for k in 1 2 3; do [ "$(c)" = $n ] && return; SC=$1 FROM=$2 TO=$3 OUT=$F.t.mp4 node render2.js </dev/null 2>&1 | grep -v 완료; mv $F.t.mp4 $F; done; [ "$(c)" = $n ] || echo "실패 $1 $2"; }; export -f one
for S in ${2//,/ }; do grep "^$S " $O/list.txt; done | nice -n 5 xargs -P ${3:-3} -L 1 bash -c 'one $0 $1 $2'; echo "끝 $L $2 $(date -u +%T)"
