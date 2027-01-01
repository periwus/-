# 대본.txt + (있으면) 음성/ko.json -> 그림/시간표_ko.js. 음성이 없으면 글자 수로 어림한다
import re,json,pathlib,sys
LG=sys.argv[1] if len(sys.argv)>1 else 'ko';JA=LG=='ja'
D=pathlib.Path(__file__).parent;S=[];n=0;K=[0,239]  # 줄 번호: 처음 스무 장면은 1~239, 나중에 끼운 21~25장면은 240~321 (끼운 자리와 상관없이 번호가 그대로다)
for l in (D/'대본.txt').read_text(encoding='utf8').split('\n'):
    if l[:2]=='# ':a=l[2:].split('|');S.append(dict(no=int(a[0]),title=a[1],lines=[]))
    elif l[:1]=='@':
        a,k,c=l[1:].split('|')
        if S[-1]['lines']: S[-1]['lines'][-1]['act']=(float(k),len(c.split(';')))
        else: S[-1]['lead']=(float(k),len(c.split(';')))  # 첫 줄보다 먼저 나오는 말 없는 볼거리: 줄 번호 대신 -장면번호로 부른다
    elif l.strip():
        j=int(S[-1]['no']>20);K[j]+=1;n=K[j];w,k,jt,scr,_,p=l.split('|');S[-1]['lines'].append(dict(n=n,who=w,ko=jt if JA else k,scr=scr,pop=p.strip()))
assert K==[239,321],K
if JA:
    PJ={int(a):b for a,b in (l.split('|') for l in (D/'일본어_띄움.txt').read_text(encoding='utf8').split('\n') if l)};TJ=(D/'일본어_제목.txt').read_text(encoding='utf8').split('\n');HG=re.compile('[가-힣]')
    for s in S:
        s['title']=TJ[s['no']-1]
        for x in s['lines']:
            if x['pop'] and not (re.fullmatch(r'[\d%]+',x['pop'])):x['pk']=x['pop'];x['pop']=PJ.pop(x['n'])
            assert not HG.search(x['pop']+x['ko']),x
    assert not PJ,PJ
# 말이 끝난 뒤 더 쉬는 시간(줄: 초)
GP={};EARLY={}  # EARLY: 바로 앞 볼거리가 시작될 때 읽어 버리는 해설(줄: 그림이 나오는 초)
exec((D/'쉼.py').read_text(encoding='utf8')) if (D/'쉼.py').exists() else None
vf=D/f'음성/{LG}.json';V=json.loads(vf.read_text(encoding='utf8')) if vf.exists() else None;T=0;out=[]
NW={int(l.split('|')[0]) for l in (D/'새해설.txt').read_text(encoding='utf8').split('\n') if l}  # 다시 녹음할 해설: 새 녹음(ko.json 에 new 표시)이 오기 전에는 길이를 어림한다
for s in S:
    t=.1 if s['no']>1 else 0;R=[];L=s.get('lead')
    if L:t+=L[0]+.1
    for x in s['lines']:
        sn=re.findall(r'[^.?!。？！…]+[.?!。？！…]*\s*',x['ko'])
        if V and str(x['n']) in V and (JA or x['n'] not in NW or V[str(x['n'])].get('new')):v=V[str(x['n'])];d=v['d'];c=[[round(t+a,3),b] for a,b in v['cap']]
        else:
            w=[len(re.sub(r'[\s.,?!…。、？！]','',q))*.12+.34+.26*q.count(',') for q in sn];d=sum(w);c=[];u=t
            for q,z in zip(sn,w):c.append([round(u,3),q.strip()]);u+=z
        if x['n'] in EARLY:
            q=R[-1];z=q['t']+q['act'][0]+.12;c=[[round(a-t+z,3),b] for a,b in c];vt=z;vd=d;d=EARLY[x['n']];y0=dict(vt=round(z,3),ce=round(z+vd,3))
        else:y0={}
        m=[]
        for a,b in c:
            if m and len(m[-1][1])+len(b)<(25 if JA else 19):m[-1][1]+=('' if JA else ' ')+b
            else:m.append([a,b])
        q=.45 if '정적' in x['scr'] else .1;e=d+GP.get(x['n'],q)+.06;y=dict(n=x['n'],who=x['who'],t=round(t,3),v=round(d,3),cap=m,pop=x['pop'],**({'pk':x['pk']} if 'pk' in x else {}),**y0)
        if 'act' in x:y['act']=[round(e,3),*x['act']];e+=x['act'][0]
        y['d']=round(e,3);R.append(y);t+=e
    t+=.3;f=round(t*24);out.append(dict(no=s['no'],title=s['title'],start=round(T/24,4),dur=round(f/24,4),lines=R,**({'lead':L} if L else {})));T+=f
(D/f'그림/시간표_{LG}.js').write_text('window.EP='+json.dumps(out,ensure_ascii=False)+';',encoding='utf8');print('음성' if V else '어림',f'{T/24/60:.2f}분')
for x in out:print(x['no'],x['title'],f"{x['lines'][0]['n']}~{x['lines'][-1]['n']}",x['dur'],'막:',x.get('lead',''),{l['n']:l['act'] for l in x['lines'] if 'act' in l})
