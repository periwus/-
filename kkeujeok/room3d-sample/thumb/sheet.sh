#!/bin/bash
# 여섯 장 모아 보기 (작은 크기 = 휴대전화 크기)
cd "$(dirname "$0")/../out"; a=(); for k in a b c; do for l in 한국 일본; do a+=(-i 썸네일_${k}_$l.jpg); done; done
ffmpeg -y -v error "${a[@]}" -filter_complex "$(for i in 0 1 2 3 4 5; do echo -n "[$i]scale=960:-1[v$i];"; done)[v0][v1]hstack[p];[v2][v3]hstack[q];[v4][v5]hstack[r];[p][q][r]vstack=3" 썸네일_모아보기.jpg
