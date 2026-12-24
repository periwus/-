# 대본(script.txt) -> 콘티, 브루 원고, 목소리 순서표, 시간표.
# 브루에서 받은 audio/voice.srt 가 있으면(소리는 audio/voice.mp3) 실제 말 길이로 시간표를 다시 맞춘다. 줄 사이 빈 소리는 버린다.
import re,json,pathlib
SLOW={9,10,11,13,14}  # 마음을 건드리는 장면만 천천히. 나머지는 샘플처럼 쉴 틈 없이
LEAD={2:.3,4:.35,5:.35,6:.25,8:.25,13:.9};GAP={34:.7,63:.45}  # 장면을 열고 말이 나오기까지, 그 줄이 끝나고 쉬는 시간(초)
H=pathlib.Path(__file__).parent;SC=[];n=0
SEOU={'엄마','상대','서연','고양이','직원','신입','학생'}  # 선아 목소리. 나머지는 모두 테오
def say2(t,slow):  # 브루용: 앞의 말줄임표를 떼고, 빠른 장면은 쉼표도 빼서 쉬지 않게 한다
    t=re.sub(r'^…\s*','',t); return t if slow else t.replace(',','')
han=lambda t:re.sub(r'[^가-힣0-9A-Za-z]','',t)
SRT=[]
def sec(x): h,m,z=x.replace(',','.').split(':');return int(h)*3600+int(m)*60+float(z)
f=H/'audio'/'voice.srt'
if f.exists():  # 글자마다 시각을 어림해 두고, 대본 순서대로 잘라 쓴다
    for a,b,t in re.findall(r'(\d+:\d+:\d+[,.]\d+) --> (\d+:\d+:\d+[,.]\d+)[^\n]*\n(.*?)(?=\n\s*\n|\Z)',f.read_text(encoding='utf-8-sig').replace('\r',''),re.S):
        a,b,t=sec(a),sec(b),han(t); SRT+=[(c,a+(b-a)*i/len(t),a+(b-a)*(i+1)/len(t)) for i,c in enumerate(t)]
pos=0
for l in (H/'script.txt').read_text(encoding='utf8').splitlines():
    if not l.strip() or l[0]=='#': continue
    p=[x.strip() for x in l.lstrip('@').split('|')]
    if l[0]=='@': SC.append(dict(no=int(p[0]),place=p[1],role=p[2],sub=p[3] if len(p)>3 else '',subhow=p[4] if len(p)>4 else '',lines=[]));continue
    slow=SC[-1]['no'] in SLOW;n+=1;t=p[1];syl=len(re.findall('[가-힣]',t));src=None
    if pos<len(SRT) and syl:  # 자막이 앞부분만 있으면 거기까지만 맞추고, 나머지는 어림값
        k=han(t);got=''.join(c for c,_,_ in SRT[pos:pos+len(k)])
        if got!=k: raise SystemExit(f'{n}번 줄이 음성 자막과 다릅니다: 대본 "{k}" / 자막 "{got}"')
        src=[round(SRT[pos][1],3),round(SRT[pos+len(k)-1][2],3)];pos+=len(k);d=src[1]-src[0]+(.35 if slow else .08)
    elif syl==0: d=2.5 if slow else 1.5
    else: v,g,a,b=(5.0,.25,.6,.8) if slow else (6.2,.1,.2,.3);d=syl/v+g*len(re.findall(r'[.,?!]+|…',t))+a+(b if '(속)' in p[0] else 0)
    d+=GAP.get(n,0)
    if len(p)>4: d+=.35  # 추임새가 툭 들어갈 틈
    SC[-1]['lines'].append(dict(n=n,who=p[0],say=t,view=p[2],pop=p[3] if len(p)>3 else '',how=p[4] if len(p)>4 else '',src=src,d=round(d,2),cuts=max(1,round(d/(3.5 if slow else 1.5)))))
T=0
for s in SC:
    s['start']=round(T,2);T+=LEAD.get(s['no'],0)
    for x in s['lines']: x['t']=round(T,2);T+=x['d']
    T+=.8 if s['no'] in SLOW else .15;s['end']=round(T,2)
mm=lambda s:f'{int(s//60)}:{int(s%60):02}'
(H/'timeline.json').write_text(json.dumps(SC,ensure_ascii=False,indent=1),encoding='utf8')
o=['# 남의 속마음이 들린다면? 단, 하루에 1분만 — 대본과 콘티 (7차, 소제목과 추임새)','',f'- 예상 길이: 약 {mm(T)} (음성이 나오기 전 어림값)',f'- 장면 {len(SC)}개, 대사 {n}줄','- **해설**은 보는 사람에게 말을 겁니다. **당신**은 주인공이 직접 하는 말입니다.','- **소제목**은 장면이 열릴 때, **추임새**는 말이 끝나고 툭 나옵니다. 둘 다 장면 속 물건처럼 보이고 소리로는 읽지 않습니다. 감동 장면에는 없습니다.','- "(속)"은 세상이 멈춘 동안 들리는 속마음입니다.','']
for s in SC:
    o+=[f"## {s['no']}. {s['place']} ({mm(s['start'])}~{mm(s['end'])})",'',f"**{s['role']}** · {'천천히' if s['no'] in SLOW else '빠르게'}",'',*([f"소제목: **{s['sub']}** — {s['subhow']}",''] if s['sub'] else []),'| 번호 | 누가 | 말 | 화면과 카메라 | 추임새 글자 | 컷 |','|---|---|---|---|---|---|']+[f"| {x['n']} | {x['who']} | {x['say']} | {x['view']} | {('**'+x['pop']+'** — '+x['how']) if x['how'] else x['pop']} | {x['cuts']} |" for x in s['lines']]+['']
(H/'대본_콘티.md').write_text('\n'.join(o),encoding='utf8')
B=[(x,s['no'] in SLOW,s) for s in SC for x in s['lines'] if re.search('[가-힣]',x['say'])]
(H/'브루_원고.txt').write_text('\n'.join(say2(x['say'],sl) for x,sl,_ in B)+'\n',encoding='utf8')
def rng(ns):
    o=[]
    for k in ns:
        if o and o[-1][1]==k-1:o[-1][1]=k
        else:o.append([k,k])
    return ', '.join(f'{a}' if a==b else f'{a}~{b}' for a,b in o)
voice=lambda x:'선아' if x['who'].split('(')[0] in SEOU else '테오'
chars=sum(len(say2(x['say'],sl)) for x,sl,_ in B)
v=['# 브루 목소리 순서표','',f'- 원고 {len(B)}줄 = 클립 {len(B)}개, 약 {chars}자 (100자에 1크레딧이면 약 {-(-chars//100)}크레딧)','',
 '1. 모든 클립: **테오, 속도 +3**',
 '2. 선아로 바꿀 클립: **'+rng([i for i,(x,_,_) in enumerate(B,1) if voice(x)=='선아'])+'**',
 '3. 속도를 0으로 바꿀 클립(감동 장면): **'+rng([i for i,(_,sl,_) in enumerate(B,1) if sl])+'**','','| 클립 | 목소리 | 속도 | 누가 | 말 |','|---|---|---|---|---|']
v+=[f"| {i} | {voice(x)} | {'0' if sl else '+3'} | {x['who']} | {say2(x['say'],sl)} |" for i,(x,sl,_) in enumerate(B,1)]
(H/'브루_목소리표.md').write_text('\n'.join(v)+'\n',encoding='utf8')
who={}
for s in SC:
    for x in s['lines']: who[x['who'].split('(')[0]]=who.get(x['who'].split('(')[0],0)+1
print('음성에 맞춘 줄',sum(x['src'] is not None for s in SC for x in s['lines']),'/',sum(bool(re.search('[가-힣]',x['say'])) for s in SC for x in s['lines']));print('컷',sum(x['cuts'] for s in SC for x in s['lines']),mm(T),n,'줄',len(SC),'장면',who)
