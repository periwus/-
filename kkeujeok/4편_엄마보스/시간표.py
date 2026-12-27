# 대본.txt + (있으면) 음성/ko.json, ja.json -> 그림/시간표_ko.js, 시간표_ja.js. 음성이 없으면 글자 수로 어림한다
import re,json,pathlib
D=pathlib.Path(__file__).parent;S=[];n=0
def read(f,n):  # 끼운 장면은 대본_추가.txt 에 있고 줄 번호는 186 부터라서 이미 녹음한 줄 번호가 바뀌지 않는다
    R=[]
    for l in (D/f).read_text(encoding='utf8').split('\n'):
        if l[:2]=='# ':a=l[2:].split('|');R.append(dict(no=int(a[0]),ko=a[1],ja=a[4],af=int(a[5]) if len(a)>5 else 0,lines=[]))
        elif l[:1]=='@':a,k,c=l[1:].split('|');R[-1]['lines'][-1]['act']=(int(k),len(c.split(';')))
        elif l:n+=1;w,k,j,_,_,p=l.split('|');R[-1]['lines'].append(dict(n=n,who=w,ko=k,ja=j,pop=p.strip()))
    return R,n
S,n=read('대본.txt',0);assert n==185
for x in read('대본_추가.txt',n)[0]:S.insert(next(i for i,q in enumerate(S) if q['no']==x['af'])+1,x)
POP={'딩동':'ピンポーン','찰칵':'カシャッ','ㅋㅋㅋ':'www','ㅋㅋ':'ww','어?':'えっ?','엥?':'えっ?','두둥':'ドーン','ㅠㅠ':'泣','헐':'ええっ','헉':'あっ','ㄷㄷㄷ':'ガクガク','아놔':'なんだよ','하필':'よりによって','수상함':'あやしい','아':'あ','두근두근':'ドキドキ','이야':'おお〜','뚝':'プツッ','쾅':'バーン','땡':'ブブー','되감기':'巻き戻し','뜨끔':'ギクッ','복선':'伏線','땀':'汗','끄응':'うーん','눈치 0':'空気ゼロ','정적':'シーン','끼익':'ギィ','살금':'そろり','후다닥':'ダダダッ','아 무':'あ、大根','착':'ビシッ','엉엉':'うわーん','귀 테러':'耳が…','삐익':'ピィーッ','똑':'ポキッ','뭉클':'じーん','아하':'なるほど','꾹':'ポチッ','띵':'チーン'}
miss={x['pop'] for s in S for x in s['lines']}-{''}-set(POP);assert not miss,miss
# 말이 끝난 뒤 더 쉬는 시간 (줄 번호: 초)
GP={188:.5,191:.4,194:.4,195:.5,200:.5,206:.3,214:.3,215:1.0,224:.6,225:.5,228:.5,231:.3,232:.3,239:.5,241:.7,246:.6,247:.3,249:.4,251:.7,257:.5,264:.6,266:.4,271:.7,274:.3,277:.6,280:.7,283:.5,285:.6,287:.7,288:.4,289:.6,290:.6,291:.9,292:.6,4:.5,8:.4,9:.5,21:.6,22:.3,29:.6,36:.5,37:.5,46:.3,60:.7,61:.8,64:.3,70:.5,80:.9,82:.4,85:1.0,90:.5,94:.7,102:.3,107:.5,110:.4,114:.6,117:.8,121:.8,125:.5,135:.7,139:.5,140:.7,144:.5,146:.4,151:.9,158:.5,160:.9,163:.7,165:.8,168:.6,169:.8,170:.5,175:.6,176:.5,181:.4,182:.6,183:.6,185:1.2}
def build(L):
    vf=D/f'음성/{L}.json';V=json.loads(vf.read_text(encoding='utf8')) if vf.exists() else None;T=0;out=[]
    for s in S:
        t=.1 if s['no']>1 else 0;R=[]
        for x in s['lines']:
            sn=re.findall(r'[^.?!。？！…]+[.?!。？！…]*\s*',x[L])
            if V:v=V[str(x['n'])];d=v['d'];c=[[round(t+a,3),b] for a,b in v['cap']]
            else:
                r,z0=(.106,.173) if L=='ko' else (.107,.188);w=[len(q.replace(' ','') if L=='ja' else q)*r+(z0 if q.strip()[-1] in '.?!。？！…' else 0) for q in sn];d=sum(w);c=[];u=t
                for q,z in zip(sn,w):c.append([round(u,3),q.strip()]);u+=z
            m=[]
            for a,b in c:
                if m and len(m[-1][1])+len(b)<(19 if L=='ko' else 17):m[-1][1]+=(' ' if L=='ko' else '')+b
                else:m.append([a,b])
            e=d+GP.get(x['n'],0)+.06;y=dict(n=x['n'],who=x['who'],t=round(t,3),v=round(d,3),cap=m,pop=(x['pop'] if L=='ko' else POP[x['pop']]) if x['pop'] else '')
            if 'act' in x:y['act']=[round(e,3),*x['act']];e+=x['act'][0]
            y['d']=round(e,3);R.append(y);t+=e
        t+=12 if s['no']==20 else .25 if s['no'] in(17,26,28,18) else .08;f=round(t*24);out.append(dict(no=s['no'],title=s[L],start=round(T/24,4),dur=round(f/24,4),lines=R));T+=f
    (D/f'그림/시간표_{L}.js').write_text('window.EP='+json.dumps(out,ensure_ascii=False)+';',encoding='utf8');print(L,'음성' if V else '어림',f'{T/24/60:.2f}분',[round(x['dur']) for x in out])
build('ko');build('ja')
