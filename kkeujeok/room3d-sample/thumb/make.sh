#!/bin/bash
# 썸네일 그리기: 본편 장면의 무대만 가져와 새 자세로 찍는다 -> out/썸네일_a~c_한국·일본.jpg
cd "$(dirname "$0")/.."; for p in a:s04 b:s15 c:s03; do k=${p%%:*}; s=${p##*:}
 sed '/-* 시간표 -*/,$d' $s.js > thumb_$k.js; cat thumb/$k.js >> thumb_$k.js; sed "s/$s\.js/thumb_$k.js/;s#<style>#<link rel=stylesheet href=/sokmaeum-sample/node_modules/@fontsource/mochiy-pop-one/index.css><style>#" $s.html > thumb_$k.html
 (PAGE=thumb_$k timeout 200 node render.js 0 1 2>&1 | grep -v ' ms$'; for l in 00.00:한국 01.00:일본; do ffmpeg -y -v error -i out/stills_thumb_$k/${l%%:*}.jpg -vf scale=1280:720:flags=lanczos -q:v 2 -frames:v 1 out/썸네일_${k}_${l##*:}.jpg; done) & done; wait; rm -f thumb_[abc].js thumb_[abc].html
