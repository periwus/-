#!/bin/bash
# 2~15장을 음성 길이에 맞춰 차례로 뽑기 (장마다 네 조각 동시에): ./render_all.sh
exec 9>out/lock; flock 9
while read -r p n f; do echo "== $n $f"; ./full.sh $p "${n}_음성맞춤" $f </dev/null; done < <(python3 - <<'P'
import json
N='- - 엄마택배 골목고양이 소개팅 커피내기 층간소음 네고 속마음맛집 서연 포장마차 엄마전화 기차 엄마집 두고온시계 또월요일'.split()
for s in json.load(open('../sokmaeum-main/timeline.json')):
    if s['no']>1: print(f"s{s['no']:02} {s['no']:02}_{N[s['no']]} {round((s['end']-s['start'])*30)}")
P
)
echo 끝
