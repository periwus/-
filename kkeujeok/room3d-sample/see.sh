#!/bin/bash
# see.sh 장면 시각들… : 정지 그림을 한 장으로 모은다
export SC=$1; shift; rm -f out/stills_b$SC/*.jpg; node render2.js "$@" 2>&1 | grep -v ' ms$'
montage out/stills_b$SC/*.jpg -tile 4x -geometry 480x270+3+3 out/see_$SC.jpg
