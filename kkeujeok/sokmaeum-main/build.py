# 대본(script.txt) -> 콘티, 브루 원고, 시간표. 음성이 나오면 audio/001.mp3 … 길이로 시간표를 다시 맞춘다.
import re,json,subprocess,pathlib
H=pathlib.Path(__file__).parent;SC=[];n=0
for l in (H/'script.txt').read_text(encoding='utf8').splitlines():
    if not l.strip() or l[0]=='#': continue
    p=[x.strip() for x in l.lstrip('@').split('|')]
    if l[0]=='@': SC.append(dict(no=int(p[0]),place=p[1],role=p[2],lines=[]));continue
    n+=1;t=p[1];syl=len(re.findall('[가-힣]',t));f=H/'audio'/f'{n:03}.mp3'
    if f.exists(): d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(f)]))+.35
    elif syl==0: d=3.0
    else: d=syl/5.0+.25*len(re.findall(r'[.,?!…]',t))+.7+(1.2 if '(속)' in p[0] else 0)
    SC[-1]['lines'].append(dict(n=n,who=p[0],say=t,view=p[2],d=round(d,2)))
T=0
for s in SC:
    s['start']=round(T,2)
    for x in s['lines']: x['t']=round(T,2);T+=x['d']
    T+=.8;s['end']=round(T,2)
mm=lambda s:f'{int(s//60)}:{int(s%60):02}'
(H/'timeline.json').write_text(json.dumps(SC,ensure_ascii=False,indent=1),encoding='utf8')
o=['# 남의 속마음이 들린다면? 단, 하루에 1분만 — 대본과 콘티 (2차, 주인공은 당신)','',f'- 예상 길이: 약 {mm(T)} (음성이 나오기 전 어림값)',f'- 장면 {len(SC)}개, 대사 {n}줄','- **해설**은 보는 사람에게 말을 겁니다. **당신**은 주인공이 직접 하는 말입니다.','- "(속)"은 세상이 멈춘 동안 들리는 속마음입니다.','']
for s in SC:
    o+=[f"## {s['no']}. {s['place']} ({mm(s['start'])}~{mm(s['end'])})",'',f"**{s['role']}**",'','| 번호 | 누가 | 말 | 화면과 카메라 |','|---|---|---|---|']+[f"| {x['n']} | {x['who']} | {x['say']} | {x['view']} |" for x in s['lines']]+['']
(H/'대본_콘티.md').write_text('\n'.join(o),encoding='utf8')
(H/'브루_원고.txt').write_text('\n'.join(x['say'] for s in SC for x in s['lines'] if re.search('[가-힣]',x['say']))+'\n',encoding='utf8')
who={}
for s in SC:
    for x in s['lines']: who[x['who'].split('(')[0]]=who.get(x['who'].split('(')[0],0)+1
print(mm(T),n,'줄',len(SC),'장면',who)
