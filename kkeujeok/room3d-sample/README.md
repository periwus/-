# 회의실 입체 시험 장면 (12초)

「하루에 딱 1분, 속마음이 들린다면?」의 회의실 장면입니다. 소리는 없습니다.
인물은 굵은 테두리의 납작한 만화 그림, 배경은 테두리 없는 사실적인 입체 공간으로 나눠 표현합니다.

- `cast.js` 인물: 얼굴 표정(매 순간 새로 그림), 손가락, 옷, 머리카락, 노란 목도리
- `room.js` 회의실: 햇빛, 창밖 도시, 책장, 탁자 소품, 짜장면과 짬뽕
- `fx.js` 마무리: 구석 그늘, 배경 흐림, 진한 색
- `main.js` 시간표, 카메라 9컷, 노란 실, 자막과 말풍선(`../sokmaeum-sample/engine.js` 사용)
- `render.js` 영상 뽑기

```
(cd ../sokmaeum-sample && npm install) && npm install
N=4 node render.js                       # out/sample.mp4
FROM=0 TO=90 OUT=out/a.mp4 node render.js # 일부 구간만
node render.js 1.2 5                     # 정지 그림 out/stills
```

## 2장: 엄마 택배 (35초)

- `stage.js` 다음 장면들도 같이 쓰는 무대: 카메라, 움직임 번짐, 입체 낱자, 노란 시계
- `s02_sets.js` 내 방, 아파트 마당과 택배 트럭, 계단, 상자, 김치통, 물컵, 쪽지
- `s02.js` 시간표, 카메라 24컷, 연기, 자막 (`../sokmaeum-main/timeline.json`의 2장 시간에 맞춤)
- `cast.js`에 택배 기사님 옷과 모자, 쪼그려 앉기와 뛰기(`fL`, `fR`), 목도리 벗기(`scarf`)를 더함

```
PAGE=s02 node render.js 1.2 14.6 27.9                     # 정지 그림 out/stills_s02
PAGE=s02 FROM=0 TO=265 N=1 OUT=out/p0.mp4 node render.js  # 네 조각으로 나눠 동시에 뽑으면 빠름
```

## 3장: 골목길 고양이 (12초)

- `cat.js` 고양이(표정, 꼬리, 털색을 바꿔 여러 마리)
- `s03.js` 골목 세트, 시간표, 카메라 8컷, 연기, 자막 (3장 시간에 맞춤)
- `stage.js`에 조명과 노란 실을 함께 쓰는 부품으로 추가 (`lights`, `yarnKit`)

```bash
PAGE=s03 node render.js 4.5 8.5                            # 정지 그림 out/stills_s03
PAGE=s03 FROM=0 TO=369 N=1 OUT=out/p0.mp4 node render.js
```

## 4장부터 15장까지

- `kit.js` 함께 쓰는 부품: 옷(`wear`), 방(`boxRoom`), 가구, 창밖 그림(`cityDraw`), 생각 풍선, 시간표 돌리기(`go`). 한 장면에서 여러 번 멈추려면 `segs`
- `office.js` 첫 장면의 회의실을 다시 쓰는 부품 (9장, 15장)
- `s04.js` 소개팅, `s05.js` 커피 내기, `s06.js` 층간소음, `s07.js` 중고 책상, `s08.js` 속마음 맛집, `s09.js` 서연 씨, `s10.js` 포장마차, `s11.js` 엄마 전화, `s12.js` 기차, `s13.js` 엄마 집, `s14.js` 두고 온 시계, `s15.js` 또 월요일 회의
- 지금 시간은 글자 수로 어림한 것입니다. 목소리 파일이 오면 장면마다 `shots`, `lines`, `thinks`의 시각을 다시 맞춥니다.

```bash
./shot.sh s13 1.6 20.5 41.6              # 정지 그림 모아 보기 out/sheet_s13.jpg
./full.sh s13 13_엄마집_56초 1680        # 한 장면 전체 (초 x 30)
./queue.sh s14 14_두고온시계_8초 238     # 앞 장면이 끝나면 이어서
./join.sh                                # 열다섯 장을 한 편으로
```
