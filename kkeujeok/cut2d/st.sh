#!/bin/bash
# 정지 그림 모아 보기: ./st.sh 장면 [ko|ja] [초…]  초가 없으면 컷마다 한 장 -> scratch/n2_장면_말.jpg
cd /home/user/-/kkeujeok/cut3d; export SC=$1 EP=3h-main PG=${PG:-n2}; L=${2:-ko}; [ $L = ja ] && export JA=1; shift 2; O=/tmp/claude-0/s/260731527490/scratchpad/n2/$L$SC; mkdir -p $O; rm -f "${O:?}"/*.jpg
nice node ../cut2d/still.js $O "$@"
