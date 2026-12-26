#!/bin/bash
# 이전 영상(왼쪽)과 새 방식(오른쪽)을 같은 말끼리 맞춰 나란히: 이전 영상은 읽기만 한다
OLD=../room3d-sample/out/1판/초능력_ko.mp4;D=out/side;mkdir -p $D;i=0
for q in "8.88 3.4 4.0" "61.87 1.63 1.75" "76.685 1.5 1.5" "78.065 2.63 2.75" "80.7 0.9 0.9" "81.675 2.2 2.2";do set -- $q;i=$((i+1));ffmpeg -nostdin -y -v error -ss $(python3 -c "print(457.4+$1)") -t $2 -i $OLD -an -vf "fps=30,tpad=stop_mode=clone:stop_duration=1,trim=duration=$3,setpts=PTS-STARTPTS,scale=952:-2" -c:v libx264 -crf 14 $D/$i.mp4 & done;wait
for k in 1 2 3 4 5 6;do echo "file '$k.mp4'";done > $D/l.txt;ffmpeg -nostdin -y -v error -f concat -safe 0 -i $D/l.txt -c copy $D/old.mp4
F=/tmp/claude-0/s/260731527490/scratchpad/jua.ttf
ffmpeg -nostdin -y -v error -i $D/old.mp4 -i out/${TO:-팔씨름_새방식}.mp4 -filter_complex "[1:v]fps=30,scale=952:-2[b];[0:v][b]hstack=inputs=2:shortest=1,pad=1920:760:8:150:color=0x1d1838,drawtext=fontfile=$F:text='이전 영상':fontsize=60:fontcolor=0xb9b3d6:x=480-tw/2:y=50,drawtext=fontfile=$F:text='새 방식 (관절 인형)':fontsize=60:fontcolor=0xffd23f:x=1440-tw/2:y=50,format=yuv420p" -map 1:a -c:a copy -c:v libx264 -crf 17 -movflags +faststart out/${TO2:-팔씨름_나란히}.mp4
