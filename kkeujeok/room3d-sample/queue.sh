#!/bin/bash
# 앞의 뽑기가 끝나면 이어서: ./queue.sh s05 이름 장수
exec 9>out/lock; flock 9; ./full.sh "$@"
