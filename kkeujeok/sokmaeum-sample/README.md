# 끄적끄적 "하루 1분 속마음" 도입부 시험 영상 (2판)
코드로 그린 캐릭터 영상(1920x1080, 30fps, 35초, 소리 없음).
- `engine.js` 선·말풍선·시계 / `characters.js` 캐릭터 4종(person, cat, mochi, pencil)
- `scenes.js` 장면·자막·샷 목록 / `camera.js` 카메라 이동·잔상·원근
- `npm install && node render.js` -> `out/sample.mp4` (캐릭터 바꾸기: `STYLE=cat node render.js`)
- `node render.js 1.2 5` -> 그 시각의 정지 그림 / `node sheet.js` -> 캐릭터 후보 한 장
