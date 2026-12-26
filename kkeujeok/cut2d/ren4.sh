#!/bin/bash
# 4판(입체 배경 + 평면 인물) 뽑기: ./ren4.sh 말 '장면 장면 ...' [몇 갈래] -> cut3d/out/sam4_말/p (끝난 조각은 건너뛴다)
cd /home/user/-/kkeujeok/cut3d; L=$1; O=out/sam4_$L; mkdir -p $O/p; [ -f $O/list.txt ] || cp out/sam3_$L/list.txt $O/list.txt; [ $L = ja ] && export JA=1; export N=1 O EP=3h-main PRE=veryfast
one(){ F=$O/p/$(printf '%02d_%05d' $1 $2).mp4; n=$(($3-$2)); case " 5 11 12 13 14 15 16 17 19 20 21 25 27 28 " in *" $1 "*) export PG=n3;; *) export PG=n2;; esac; [ $1 = 17 ] && [ $2 -ge 300 ] && export PG=n2; c(){ ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 $F 2>/dev/null; }
 for k in 1 2 3; do [ "$(c)" = $n ] && return; SC=$1 FROM=$2 TO=$3 OUT=$F.t.mp4 node render2.js </dev/null 2>&1 | grep -v 완료; mv $F.t.mp4 $F; done; [ "$(c)" = $n ] || echo "실패 $1 $2"; }; export -f one
nice -n 5 xargs -P ${3:-4} -L 1 bash -c 'one $0 $1 $2' < <(for s in $2; do awk -v s=$s '$1==s' $O/list.txt; done); echo "끝 $L $(date -u +%T)"
