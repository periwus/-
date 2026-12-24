# 일본어 말소리 시각 <-> 한국판 장면의 이야기 시각을 짝지어 timing.js 와 글자 사전 data.js 를 만든다: python3 match.py
import re,json,pathlib,unicodedata
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
H=pathlib.Path(__file__).parent;R=H.parent/'room3d-sample';SC=json.loads((H/'timeline.json').read_text(encoding='utf8'))
nm=lambda t:re.sub(r'[\s。、？！?!.,…]','',t);src=(H/'make.py').read_text(encoding='utf8');YOMI=eval(re.search(r'^YOMI=(\[.*?\])',src,re.M|re.S)[1])
def yomi(t):
    for a,b in YOMI:t=t.replace(a,b)
    return t
LN={x['n']:(s,x) for s in SC for x in s['lines']};D={};TM={};OPEN=[]
cues={};no=0
for l in (H/'cues.txt').read_text(encoding='utf8').splitlines():
    if l[:1]=='#' or not l: continue
    if '|' not in l: no=int(l);cues[no]=[];continue
    n,t,j=l.split('|');cues[no].append((int(n),float(t),j))
def onset(x,i):  # 줄 x 의 i 번째 글자가 나오는 때. 쉬는 틈 근처면 틈이 끝나는 곳
    if not x['chars'] or i==0: return 0.
    t=x['chars'][i];g=[b for a,b in x['gaps'] if a-.2<=t<=b+.2];return min(g,key=lambda b:abs(b-t)) if g else t
for no,cs in cues.items():
    s=(R/f's{no:02}.js').read_text(encoding='utf8');con={k:float(v) for k,v in re.findall(r'\b([A-Z]{2,5})=(\d+\.?\d*)\b',s)};num=lambda v:con.get(v) if re.match('[A-Z]',v) else float(v)
    kr={}
    for a,t in re.findall(r"\[([\d.]+|[A-Z]+),'([^']+)'\]",s)+re.findall(r"\{a:([\d.]+),b:[\d.]+,s:'([^']+)'",s)+re.findall(r"think\(t,([\d.]+),[\d.]+,'([^']+)'",s):
        if num(a) is not None: kr.setdefault(round(num(a),2),t)
    sc=next(q for q in SC if q['no']==no);K=[(0.,0.)] if sc['lines'][0]['t']>sc['start']+.001 else [];pos={};full={};used=set()
    for n,t,j in cs:
        x=LN[n][1];i=pos.get(n,0);k=nm(yomi(j));assert nm(x['voice'])[i:i+len(k)]==k,(n,j,nm(x['voice'])[i:]);r=x['t']-sc['start']+onset(x,i);pos[n]=i+len(k);full[n]=full.get(n,'')+j
        if t or not K: K.append((round(r,3),t))
        q=next((v for a,v in kr.items() if abs(a-t)<.03),None)
        if q is None: print('  자막 짝 없음',no,n,t,j)
        else: used.add(q);D[q]='梅干し、ひと箱。もうひと箱。' if q=='김치 한 통. 또 김치 한 통.' else j
    for n in {c[0] for c in cs}:
        assert pos[n]==len(nm(LN[n][1]['voice'])),n
    left=[(a,v) for a,v in kr.items() if v not in used and re.search('[가-힣]',v)];
    if left: print('  남은 한국어',no,left)
    K.append((round(sc['end']-sc['start'],3),con['END'] if 'END' in con else float(re.search(r'END:([\d.]+)',s)[1])))
    sl=[(b[1]-a[1])/(b[0]-a[0]) for a,b in zip(K,K[1:])];print(no,' '.join(f'{v:.2f}'+('<<<' if not .55<v<1.7 else '') for v in sl));TM[f's{no:02}']=K
# 1장: main.js 의 맞춤점
L=[x for x in SC[0]['lines']];t=lambda i,j=None:round(L[i]['t']+(onset(L[i],nm(yomi(L[i]['say'])).index(nm(yomi(j)))) if j else 0),3)
a2,a3,a4,a5=t(1),t(2),t(3),t(4);c1,c2=t(3,'カレーか'),t(3,'ラーメンか');HT=t(4,'虚無');E1=round(SC[0]['end'],3);KT=round(HT-1.15,2)
J1={'LN':[0,a2,a3,a4,a5],'END':E1,'HT':HT,'KT':KT,'KEY':[[0,0],[round(a2*.52,2),.62],[a2,1.8],[a2+1.15,3.15],[a3-.95,3.95],[a3-.8,4.12],[a3+.05,4.24],[a3+.15,4.3],[a4-.62,5.15],[a4-.47,5.3],[a4-.27,5.45],[a4,5.85],[c1-.12,6.35],[c1,6.45],[c2,7.35],[round((c2+a5)/2+.05,2),8.35],[a5,9.35],[KT,9.95],[KT+.45,10.35],[HT,11],[E1,12]]}
J1['KEY']=[[round(a,3),b] for a,b in J1['KEY']];assert all(a[0]<b[0] for a,b in zip(J1['KEY'],J1['KEY'][1:])),J1['KEY'];print(1,' '.join(f'{(b[1]-a[1])/(b[0]-a[0]):.2f}' for a,b in zip(J1['KEY'],J1['KEY'][1:])),J1['LN'],HT)
for k,v in zip(re.findall(r"'([^']*[가-힣][^']*)'",re.search(r'const cap=r=>(.*)',(R/'main.js').read_text(encoding='utf8'))[1]),[L[0]['say'],L[1]['say'],L[2]['say'],'虚無です。','うわ。貴重な一分、ラーメンに使っちゃいました。']): D[k]=v
W={}
for l in (H/'signs.txt').read_text(encoding='utf8').splitlines():
    if l[:1]=='#' or '=' not in l: continue
    k,v=l.split('=',1);m=re.match(r'(.*)@([\d.]+)$',v)
    if m: v=m[1];W[k]=float(m[2])
    D[k]=v
# 입체 글자: 글꼴 윤곽을 선으로 풀어 담는다. (글자들, 글자 하나의 폭, 높이, 가로 밀기)
F=TTFont(H.parent/'sokmaeum-sample/node_modules/@fontsource/mochiy-pop-one/files/mochiy-pop-one-japanese-400-normal.woff2');F2=TTFont(H.parent/'sokmaeum-sample/node_modules/@fontsource/mochiy-pop-one/files/mochiy-pop-one-latin-400-normal.woff2')
def outline(ch):
    f=F if ord(ch) in F.getBestCmap() else F2;gs=f.getGlyphSet();p=DecomposingRecordingPen(gs);gs[f.getBestCmap()[ord(ch)]].draw(p);C=[];c=[]
    for op,a in p.value:
        if op=='moveTo': c=[a[0]]
        elif op=='lineTo': c.append(a[0])
        elif op=='qCurveTo':
            q=list(a);P0=c[-1]
            for i in range(len(q)-1):
                e=q[i+1] if i==len(q)-2 else ((q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2)
                c+=[tuple((1-u)**2*P0[k]+2*u*(1-u)*q[i][k]+u*u*e[k] for k in(0,1)) for u in(.25,.5,.75,1)];P0=e
        elif op=='curveTo': P0=c[-1];c+=[tuple((1-u)**3*P0[k]+3*u*(1-u)**2*a[0][k]+3*u*u*(1-u)*a[1][k]+u**3*a[2][k] for k in(0,1)) for u in(.17,.33,.5,.67,.83,1)]
        elif op in('closePath','endPath'): C.append(c)
    return C
def glyph(s,w,h=1.,ox=0.):
    out=[]
    for i,ch in enumerate(s):
        C=outline(ch);X=[p[0] for c in C for p in c];Y=[p[1] for c in C for p in c];x0,x1,y0,y1=min(X),max(X),min(Y),max(Y);hh=h*(.62 if ch in'ィ' else 1);cx=(i-(len(s)-1)/2)*w*1.08+ox
        for c in C:
            q=[(round((x-(x0+x1)/2)/(x1-x0)*w+cx,4),round((y-y0)/(y1-y0)*hh-h/2,4)) for x,y in c];r=[q[0]]
            for p in q[1:]:
                if abs(p[0]-r[-1][0])+abs(p[1]-r[-1][1])>.004: r.append(p)
            if abs(r[0][0]-r[-1][0])+abs(r[0][1]-r[-1][1])<.004: r.pop()
            out.append(r)
    return out
GK=glyph('ガク',.7,1.1)
G={'index':{'ㄷ':[GK],'ㅋ':[glyph('w',1.1,.85)]},'s02':{'ㅈ':[glyph('ゴ',1),glyph('ン',1)],'ㅅ':[glyph('メ',1),glyph('！',.36)]},'s04':{'ㅋ':[glyph('w',1.15,.9)]},'s06':{'ㅎ':[glyph('ヒ',1)],'ㄷ':[glyph('ィ',.75)]},'s15':{'ㄷ':[GK],'ㅇ':[glyph('それ',.88,1,-.36)],'ㅈ':[glyph('な',.95)],'ㅊ':[glyph('ハ',1.05)],'ㄹ':[glyph('ヨ',.85)]}}
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
(H/'timing.js').write_text('// match.py 가 만든 파일. [실제 시각, 이야기 시각]\nexport const TIMING='+J(TM)+';\n',encoding='utf8')
(H/'data.js').write_text('// match.py 가 만든 파일: 글자 사전, 폭 허용값, 입체 글자, 1장 시간\nwindow.JAD='+J({'D':D,'W':W,'G':G,'S1':J1})+';\n',encoding='utf8');print('사전',len(D),'개')
