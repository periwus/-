#!/bin/bash
# 고친 조각만 다시 뽑기: ./bap_redo.sh ko|ja "장 시작장" ...   (옛 조각은 새 조각이 다 된 뒤에 바뀐다)
L=$1; shift; O=out/bap_$L; [ $L = ja ] && export JA=1; export N=1 O
one(){ T=$(awk -v s=$1 -v a=$2 '$1==s&&$2==a{print $3}' $O/list.txt); F=$O/p/$(printf '%02d_%05d' $1 $2); n=$((T-$2)); G=$O/new_$(printf '%02d_%05d' $1 $2).mp4
 for k in 1 2 3; do SC=$1 FROM=$2 TO=$T OUT=$G node render2.js </dev/null 2>&1 | grep -v 완료; [ "$(ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 $G 2>/dev/null)" = $n ] && mv $G $F.mp4 && echo "바꿈 $L $1 $2" && return; done; echo "실패 $L $1 $2"; }; export -f one
printf '%s\n' "$@" | xargs -P 4 -L 1 bash -c 'one $0 $1'
