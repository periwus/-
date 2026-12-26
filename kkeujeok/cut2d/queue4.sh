#!/bin/bash
# 한국판 평면 장면이 끝나면: 한국판 입체 장면 -> (한국판 합치기와 함께) 일본판 전체 -> 일본판 합치기
OK=/tmp/claude-0/s/260731527490/scratchpad/ok4; mkdir -p $OK; cd /home/user/-/kkeujeok/cut2d
until grep -q "^끝 ko" "$1"; do sleep 3; done
./ren4.sh ko "17 5 11 13 14 15 16 19 20 21 25 27 28 3 12 $(seq -s ' ' 1 31)" 4 > $OK/ko.txt 2>&1; grep 실패 $OK/ko.txt && exit 1; touch $OK/ko끝
(cd ../cut3d && VER=4 nice -n 0 ./sam_finish.sh ko > $OK/ko합침.txt 2>&1; touch $OK/ko합침끝) &
./ren4.sh ja "$(seq -s ' ' 1 31)" 4 > $OK/ja.txt 2>&1; wait; grep 실패 $OK/ja.txt && exit 1; touch $OK/ja끝
cd ../cut3d && VER=4 ./sam_finish.sh ja > $OK/ja합침.txt 2>&1; touch $OK/ja합침끝
