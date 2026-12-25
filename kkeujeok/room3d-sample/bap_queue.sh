#!/bin/bash
# 앞의 한국어 뽑기가 끝나면: 3장 + 한국어 합치기 + 소리 -> 일본어 전체 + 소리
while pgrep -f 'bap_full.sh ko' >/dev/null; do sleep 10; done
echo "앞의 일 끝: $(date -u +%T)"; cat out/bap_ko/full1.log
./bap_full.sh ko && python3 bap_sound.py ko; echo "한국어 끝: $(date -u +%T)"
./bap_full.sh ja && python3 bap_sound.py ja; echo "일본어 끝: $(date -u +%T)"
