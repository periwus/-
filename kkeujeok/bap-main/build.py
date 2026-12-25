import re,pathlib
D=pathlib.Path(__file__).parent;S=[];n=0
for l in (D/'script.txt').read_text(encoding='utf8').split('\n'):
    if l.startswith('# '):
        t=l[2:].split('|');S.append((t[0],t[1],t[2],t[3],[]))
    elif l:
        n+=1;S[-1][4].append((n,*l.split('|')))
A=[x for s in S for x in s[4]]
RD=[('一日一食','いちにちいっしょく'),('美咲','みさき'),('上の階','うえのかい'),('七階','ななかい'),('一秒','いちびょう'),('味見','あじみ'),('真っ二つ','まっぷたつ')]
def rd(t):
    for a,b in RD:t=t.replace(a,b)
    return t
F={'엄마','서연','사회자','할머니'};slow={x[0] for s in S if s[1]=='힘없는 날' for x in s[4]}
def rng(v):
    v=sorted(v);o=[];i=0
    while i<len(v):
        j=i
        while j+1<len(v) and v[j+1]==v[j]+1:j+=1
        o.append(str(v[i]) if i==j else f'{v[i]}~{v[j]}');i=j+1
    return ', '.join(o)
fem=rng([x[0] for x in A if x[1] in F]);sl=rng(slow)
(D/'원고_한국어.txt').write_text('\n'.join(x[2] for x in A)+'\n',encoding='utf8');(D/'원고_일본어.txt').write_text('\n'.join(rd(x[3]) for x in A)+'\n',encoding='utf8')
m=['# 엄마 밥을 먹으면 힘이 100배 세진다면? — 대본과 콘티','',f'- 장면 {len(S)}개, 대사 {len(A)}줄','- 일본판 제목: もし母のご飯で力が100倍になったら？','- 음식은 두 나라에서 같은 그림을 쓰도록 계란말이와 감자조림으로 정함','']
for s in S:
    m+=[f'## {s[0]}. {s[1]} / {s[2]} ({s[3]})','','| 번호 | 누가 | 한국어 | 일본어 | 화면 | 추임새 |','|---|---|---|---|---|---|']+[f'| {x[0]} | {x[1]} | {x[2]} | {x[3]} | {x[4]} | {x[5]} |' for x in s[4]]+['']
(D/'대본_콘티.md').write_text('\n'.join(m),encoding='utf8')
g=f'''어사이드 지시문: 엄마 밥 편 음성 (한국어, 일본어)

12월 26일 낮 12시에 두 나라에 올릴 영상의 음성만 만듭니다. 한국어를 먼저 끝내고 바로 올린 뒤, 이어서 일본어를 만듭니다.

[꼭 지켜 주세요]
- 결제, 업그레이드, 크레딧 구매는 누르지 않습니다.
- 비밀번호나 인증번호를 묻는 화면이 나오면 멈추고 알려 주세요.
- 전에 만든 프로젝트는 고치거나 지우지 않습니다.
- 원고는 한 글자도 바꾸지 않습니다. 일본어에서 히라가나로 쓴 곳은 잘못 읽지 않게 한 것입니다. 자동 다듬기 제안도 받지 않습니다.

[1. 한국어] 새 프로젝트 이름: 끄적끄적_엄마밥_한국어
- 기본: 테오, 속도 +3
- 선아로 할 줄: {fem}
- 속도 0으로 할 줄: {sl} (목소리는 위의 규칙 그대로)
- 드라이브에 올릴 이름: bap_ko.srt, bap_ko_1.wav, bap_ko_2.wav, bap_ko_3.wav

[2. 일본어] 새 프로젝트 이름: 끄적끄적_엄마밥_일본어
- 기본: 미나토, 속도 +3
- 쿄코 2로 할 줄: {fem}
- 속도 0으로 할 줄: {sl}
- 드라이브에 올릴 이름: bap_ja.srt, bap_ja_1.wav, bap_ja_2.wav, bap_ja_3.wav
- 미나토가 보이스복스(VOICEVOX) 목소리인지 브루에서 확인해 알려 주세요. 맞으면 만들지 말고 먼저 알려 주세요.

[음성 저장 방법] 첫 편과 같습니다.
- 자막을 저장한 뒤에는 프로젝트를 고치지 않습니다.
- 클립별 음성을 순서대로 이어 붙여 똑같이 셋으로 나눕니다. 24kHz, 모노, 16비트. 소리 크기 조절과 압축은 하지 않습니다.
- 드라이브 「속마음_음성」 폴더에 올립니다. 공개로 바꾸지 않습니다.

[끝나면 알려 주세요] 클립 수, 전체 길이, 쓴 크레딧, 원고와 다르게 된 곳(없으면 없음)

줄 번호는 아래 원고의 번호입니다. 붙여 넣을 때는 번호를 뺍니다.

[한국어 원고]
'''+'\n'.join(f'{x[0]}. {x[2]}' for x in A)+'\n\n[일본어 원고]\n'+'\n'.join(f'{x[0]}. {rd(x[3])}' for x in A)+'\n'
(D/'어사이드_지시문_엄마밥_음성.txt').write_text(g,encoding='utf8')
print(len(S),len(A),sum(len(x[2]) for x in A),'여자',fem,'느리게',sl)
