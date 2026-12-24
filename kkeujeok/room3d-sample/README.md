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
