# 대본.txt 하나 -> 콘티, 한국어 원고, 일본어 원고
import pathlib,collections
D=pathlib.Path(__file__).parent;S=[];n=0;T=0;m=[];A=[];acts=[]
sec=lambda x:len(x.replace(' ',''))*.1771
for l in (D/'대본.txt').read_text(encoding='utf8').split('\n'):
    if l[:2]=='# ':
        t=l[2:].split('|');assert len(t)==5,l
        S.append((t,int(T)));m+=['',f'## {t[0]}. {t[1]} / {t[4]} ({t[2]}, {int(T//60)}:{int(T%60):02d}부터)','',f'**뜻밖의 한 방:** {t[3]}','','| 번호 | 누가 | 한국어 | 일본어 | 화면 | 카메라 | 추임새 |','|---|---|---|---|---|---|---|']
    elif l[:1]=='@':
        a,s,c=l[1:].split('|');c=c.split(';');acts.append((a,int(s),c));T+=int(s)
        m+=['',f'**액션: {a} ({s}초, 말 없이 소리와 움직임만)**','']+[f'{i+1}. {q}' for i,q in enumerate(c)]+['','| 번호 | 누가 | 한국어 | 일본어 | 화면 | 카메라 | 추임새 |','|---|---|---|---|---|---|---|']
    elif l:
        t=l.split('|');assert len(t)==6,(len(t),l);n+=1;A.append(t);T+=sec(t[1]);m.append(f'| {n} | '+' | '.join(t)+' |')
h=['# 우리 엄마가 전설의 보스라면? / もしお母さんが伝説のボスだったら？','',f'- 장면 {len(S)}개, 대사 {n}줄, 약 {int(T//60)}분 {int(T%60)}초 (지난 편 말 빠르기로 어림)','- 배경: 명암을 딱 끊은 입체 시장. 인물: 테두리 굵은 납작한 그림','- 피, 칼, 총, 담배, 문신 없음. 실제 조직이나 상표 이름 없음. 싸움은 장보기 기술로만','- 일본판에서 바꾼 것: 콩나물국은 돼지고기 된장국, 김은 오이, 두식은 테쓰, 백창호는 시라카와 마사루, 돈은 엔']
(D/'엄마보스_대본_콘티.md').write_text('\n'.join(h+m)+'\n',encoding='utf8')
(D/'원고_한국어.txt').write_text('\n'.join(t[1] for t in A)+'\n',encoding='utf8');(D/'원고_일본어.txt').write_text('\n'.join(t[2] for t in A)+'\n',encoding='utf8')
print(len(S),'장면',n,'줄',f'{T/60:.1f}분','카메라 겹침',[k for k,v in collections.Counter(t[4] for t in A).items() if v>1],collections.Counter(t[0] for t in A))
print([(s[0][1],f'{s[1]//60}:{s[1]%60:02d}') for s in S]);print('긴 줄',[t[1] for t in A if len(t[1])>42])
