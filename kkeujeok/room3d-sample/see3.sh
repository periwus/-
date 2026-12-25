#!/bin/bash
# see3.sh 장면 [시각…]: 컷마다 한 장씩 뽑아 번호를 붙여 모은다 (여러 장면은 동시에 부른다)
cd "$(dirname "$0")" || exit 1
export SC="${1:?장면 번호}" PG=e3 EP=3h-main; shift
D="out/stills_e3_$SC"; [ -n "$JA" ] && D="out/ja/stills_e3_$SC"
rm -f "${D:?}"/*.jpg
node see3.js "$@"
