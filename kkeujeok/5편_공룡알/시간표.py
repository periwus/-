# 대본.txt + (있으면) 음성/ko.json -> 그림/시간표_ko.js. 음성이 없으면 글자 수로 어림한다
import re,json,pathlib,sys
LG=sys.argv[1] if len(sys.argv)>1 else 'ko';JA=LG=='ja'  # ja: 대본.txt 셋째 칸(일본어)과 장면 제목 줄 다섯째 칸, 일본어_띄움.txt
D=pathlib.Path(__file__).parent;S=[];n=0
for l in (D/'대본.txt').read_text(encoding='utf8').split('\n'):
    if l[:2]=='# ':a=l[2:].split('|');S.append(dict(no=int(a[0]),title=a[4] if JA else a[1],lines=[]))
    elif l[:1]=='@':a,k,c=l[1:].split('|');S[-1]['lines'][-1]['act']=(float(k),len(c.split(';')))
    elif l.strip():
        n+=1;w,k,jt,scr,_,p=l.split('|');S[-1]['lines'].append(dict(n=n,who=w,ko=jt.strip() if JA else k,scr=scr,pop=p.strip()))
assert n==346,n
if JA:
    PJ=dict(l.split('|') for l in (D/'일본어_띄움.txt').read_text(encoding='utf8').split('\n') if l)
    for s in S:
        for x in s['lines']:
            if x['pop']:x['pk']=x['pop'];x['pop']=PJ[x['pop']]
            assert x['ko'] and not re.search('[가-힣ㄱ-ㅎㅠ]',x['pop']+x['ko']),x
# 말이 끝난 뒤 더 쉬는 시간(줄: 초)
GP={};exec((D/'쉼.py').read_text(encoding='utf8')) if (D/'쉼.py').exists() else None
vf=D/f'음성/{LG}.json';V=json.loads(vf.read_text(encoding='utf8')) if vf.exists() else None;T=0;out=[]
for s in S:
    t=.1 if s['no']>1 else 0;R=[]
    for x in s['lines']:
        sn=re.findall(r'[^.?!。？！…]+[.?!。？！…]*\s*',x['ko'])
        if V:v=V[str(x['n'])];d=v['d'];c=[[round(t+a,3),b] for a,b in v['cap']]
        else:
            w=[len(q)*.106+(.173 if q.strip()[-1] in '.?!。？！…' else 0) for q in sn];d=sum(w);c=[];u=t
            for q,z in zip(sn,w):c.append([round(u,3),q.strip()]);u+=z
        m=[]
        for a,b in c:
            if m and len(m[-1][1])+len(b)<19:m[-1][1]+=('' if JA else ' ')+b
            else:m.append([a,b])
        q=.45 if '정적' in x['scr'] else .1;e=d+GP.get(x['n'],q)+.06;y=dict(n=x['n'],who=x['who'],t=round(t,3),v=round(d,3),cap=m,pop=x['pop'],**({'pk':x['pk']} if 'pk' in x else {}))
        if 'act' in x:y['act']=[round(e,3),*x['act']];e+=x['act'][0]
        y['d']=round(e,3);R.append(y);t+=e
    t+=.3;f=round(t*24);out.append(dict(no=s['no'],title=s['title'],start=round(T/24,4),dur=round(f/24,4),lines=R));T+=f
(D/f'그림/시간표_{LG}.js').write_text('window.EP='+json.dumps(out,ensure_ascii=False)+';',encoding='utf8');print('음성' if V else '어림',f'{T/24/60:.2f}분')
for x in out:print(x['no'],x['title'],f"{x['lines'][0]['n']}~{x['lines'][-1]['n']}",x['dur'],'막:',{l['n']:l['act'] for l in x['lines'] if 'act' in l})
