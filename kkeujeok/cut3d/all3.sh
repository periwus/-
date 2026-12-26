#!/bin/bash
# all3.sh [장면…]: 여러 장면의 확인용 그림을 네 개씩 동시에 뽑는다. 오류만 out/all3{_ja}.log 에 남긴다
cd "$(dirname "$0")" || exit 1; G=out/all3${JA:+_ja}.log; : > $G
printf '%s\n' ${@:-$(seq 1 31)} | xargs -P 4 -I{} bash -c './see3.sh {} 2>&1 | grep -v "^ *at\|^$" | cut -c1-300 | sed "s/^/[{}] /" >> '$G'; echo "{} 끝" >> '$G
echo 모두끝 >> $G
