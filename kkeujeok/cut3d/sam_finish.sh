#!/bin/bash
# 빠른 마무리(일본판): 예전 크기 조각만 가볍게 바꾼 뒤 그대로 잇고, 미리 섞어 둔 소리를 붙인다
L=$1; O=out/sam4_$L; T=/tmp/claude-0/s/260731527490/scratchpad/light.stamp; mkdir -p $O/q; export O
date -u +%T; ls $O/p | grep -v t.mp4 | while read f; do [ $O/p/$f -nt $T.done ] && ln -sf ../p/$f $O/q/$f || { [ -f $O/q/$f ] || echo $f; }; done | xargs -r -P 4 -I{} sh -c 'ffmpeg -nostdin -y -v error -i $O/p/{} -threads 1 -c:v libx264 -preset veryfast -crf 28.5 $O/q/{}.t.mp4 && mv $O/q/{}.t.mp4 $O/q/{}'
awk -v d="$PWD/$O/q" '{printf "file '"'%s/%02d_%05d.mp4'"'\n",d,$1,$2}' $O/list.txt > $O/q.txt; date -u +%T
until [ -f $O/소리끝 ]; do sleep 1; done
ffmpeg -nostdin -y -v error -f concat -safe 0 -i $O/q.txt -i $O/소리.m4a -map 0:v -map 1:a -c copy -movflags +faststart $O/tmp.mp4 && mv $O/tmp.mp4 out/4판/초능력_일본_새카메라_완성.mp4
date -u +%T; ls -la out/4판; ffprobe -v error -show_entries stream=codec_name,nb_frames,duration -of compact out/4판/초능력_일본_새카메라_완성.mp4
