import pathlib,collections
D=pathlib.Path(__file__).parent;S=[];n=0
for l in (D/'script.txt').read_text(encoding='utf8').split('\n'):
    if l.startswith('# '): t=l[2:].split('|');assert len(t)==4,l;S.append((*t,[]))
    elif l:
        t=l.split('|');assert len(t)==5,l;n+=1;S[-1][4].append((n,*t))
def sec(x): return len(x.replace(' ',''))*.1771
T=0;m=[];rows=[]
for s in S:
    d=sum(sec(x[2]) for x in s[4]);rows.append((T,s));m+=[f'## {s[0]}. {s[1]} ({s[2]}, {int(T//60)}:{int(T%60):02d}부터)','']
    if s[3]:m+=[f'**뜻밖의 한 방:** {s[3]}','']
    m+=['| 번호 | 누가 | 대사 | 화면 | 카메라 | 추임새 |','|---|---|---|---|---|---|']+['| '+' | '.join(map(str,x))+' |' for x in s[4]]+[''];T+=d
h=['# 하루 딱 세 시간만 초능력이 생긴다면? — 한국어 대본과 카메라 콘티','',f'- 장면 {len(S)}개, 대사 {n}줄, 약 {int(T//60)}분 {int(T%60)}초 (지난 편 말 빠르기로 어림)','- 저녁 일곱 시부터 화면 구석에 손목시계가 늘 떠 있음','']
(D/'세시간만_초능력_대본_콘티.md').write_text('\n'.join(h+m),encoding='utf8');(D/'원고_한국어.txt').write_text('\n'.join(x[2] for s in S for x in s[4])+'\n',encoding='utf8')
c=[x[4] for s in S for x in s[4]];print(len(S),n,f'{T/60:.1f}분','카메라 겹침',[k for k,v in collections.Counter(c).items() if v>1]);print(collections.Counter(x[1] for s in S for x in s[4]))
for t,s in rows:print(f'{int(t//60)}:{int(t%60):02d}',s[0],s[1])
