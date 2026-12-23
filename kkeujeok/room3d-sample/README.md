# 회의실 입체 시험 장면 (12초)

「하루에 딱 1분, 속마음이 들린다면?」의 회의실 장면을 three.js 입체 공간으로 만든 시험판입니다. 소리는 없습니다.

- `kit.js` 만화 명암, 검은 테두리, 달걀 머리 캐릭터(표정, 팔, 노란 목도리)
- `main.js` 회의실, 인물, 시간표, 카메라 9컷
- `render.js` 영상 뽑기. 자막과 말풍선은 `../sokmaeum-sample/engine.js`와 그 글꼴을 함께 씁니다.

```
(cd ../sokmaeum-sample && npm install) && npm install
node render.js          # out/sample.mp4
node render.js 1.2 5    # 정지 그림 out/stills
```
