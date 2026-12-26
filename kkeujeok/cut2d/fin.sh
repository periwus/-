#!/bin/bash
# 남은 장면을 한국판부터 모두 뽑고, 한국판 합치기와 일본판 뽑기를 함께 한 뒤 일본판을 합친다
OK=/tmp/claude-0/s/260731527490/scratchpad/ok; cd /home/user/-/kkeujeok/cut2d; ALL=$(seq -s, 1 31)
./ren.sh ko $ALL 4 > $OK/ko.txt 2>&1; ls ../cut3d/out/sam3_ko/p/*_?????.mp4 | wc -l; grep 실패 $OK/ko.txt && exit 1
(cd ../cut3d && VER=3 ./sam_finish.sh ko > $OK/ko합침.txt 2>&1; touch $OK/ko합침끝) &
./ren.sh ja $ALL 4 > $OK/ja.txt 2>&1; wait; grep 실패 $OK/ja.txt && exit 1
cd ../cut3d && VER=3 ./sam_finish.sh ja > $OK/ja합침.txt 2>&1; touch $OK/ja합침끝
