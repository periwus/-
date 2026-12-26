#!/bin/bash
# 한국판, 일본판을 차례로 끝까지: 뽑기 + 소리 + 보낼 크기 (끊겨도 다시 부르면 이어서)
cd "$(dirname "$0")" || exit 1
for l in ${@:-ko ja}; do ./sam_finish.sh $l; done; echo 모두끝
