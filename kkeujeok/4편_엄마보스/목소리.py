# 브루 목소리(음성/원본/boss_ko.srt + boss_ko_1~4.wav) -> 말 사이 빈틈을 줄인 음성/{ko|ja}_tight.wav 와 음성/{ko|ja}.json (줄마다 길이, 자막 시각, 소리 위치)
# 쓰는 법: python3 목소리.py ko [원본폴더 나갈폴더]   그다음 python3 시간표.py, node 그림/소리자리.js ko, python3 소리.py ko
import json,re,subprocess,pathlib,sys,numpy as np
D=pathlib.Path(__file__).parent;LG=sys.argv[1];A=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else D/'음성/원본';OUTD=pathlib.Path(sys.argv[3]) if len(sys.argv)>3 else D/'음성';SR=24000;h=SR//200
src=(D/'음성지시문.py').read_text(encoding='utf8');_A=A;exec(src[:src.index('used=')]);T0=A;A=_A
KO=[t[1] for t in T0];READ=KO if LG=='ko' else ja;SHOW=KO if LG=='ko' else [t[2] for t in T0]
assert len(READ)==len(SHOW)==185
E={'__file__':str(D/'x'),'__name__':'x'};exec((D/'음성지시문_추가.py').read_text(encoding='utf8'),E);READ=READ+(E['ko'] if LG=='ko' else E['ja']);SHOW=SHOW+[t[1 if LG=='ko' else 2] for t in E['A']]
SLOWL={61,125,138,139,140,158,159,160,161,163,168,169,170,182,183,184,250,262,264,265,275,281,282,283,286,287,288,289,290};CAP={0:.17,1:.5}
# 귀로 확인해 고친 자리: 자막이 바뀌는 때(초), 너무 작은 말 키우기(줄: 시작, 끝, 데시벨)
FIX=dict(ja={},ko={})[LG];UP=dict(ja={},ko={})[LG]
nm=lambda t:re.sub(r'[\s「」。、？！?!.,…~]','',t);sec=lambda x:(lambda a,b,c:int(a)*3600+int(b)*60+float(c))(*x.replace(',','.').split(':'));SN=lambda t:[q for q in re.findall(r'[^.?!。？！…]+[.?!。？！…]*\s*',t)]
dec=lambda P:np.concatenate([np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32) for f in sorted(A.glob(f'{P}_{LG}_[0-9].*'))])
PC=[dec('boss'),dec('boss2')];pcm=np.concatenate(PC);OFF=[0,len(PC[0])/SR]
TP=dict().get(LG,1)  # 말 빠르기: 1보다 작으면 천천히
if TP!=1: pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={TP}','-f','f32le','-'],input=pcm.tobytes(),stdout=subprocess.PIPE,check=True).stdout,np.float32)
db=20*np.log10(np.sqrt((pcm[:len(pcm)//h*h].reshape(-1,h)**2).mean(1))+1e-7);LOUD=db>-46
S=[]
for P,pc,o in zip(('boss','boss2'),PC,OFF):
    last=0
    for a,b,t in re.findall(r'(\S+) --> (\S+)[^\n]*\n(.*?)(?=\n\s*\n|\Z)',(A/f'{P}_{LG}.srt').read_text(encoding='utf-8-sig').replace('\r',''),re.S):
        a,b,t=sec(a),sec(b),nm(t);last=max(last,b);a,b=(a+o)/TP,(b+o)/TP;S+=[(c,a+(b-a)*i/len(t),a+(b-a)*(i+1)/len(t)) for i,c in enumerate(t)]
    print(P,'소리',round(len(pc)/SR,2),'초, 자막 끝',round(last,2),'초')
    if abs(len(pc)/SR-last)>2: sys.exit('소리와 자막의 길이가 다릅니다. 다시 확인이 필요합니다.')
got=''.join(c for c,_,_ in S);want=nm(''.join(READ))
if got!=want:
    import difflib
    for o,i,j,k,l in difflib.SequenceMatcher(None,want,got,autojunk=False).get_opcodes():
        if o!='equal': print('원고와 다름:',want[max(0,i-8):j+5],'->',got[max(0,k-8):l+5])
    m=[None]*len(want)
    for i,k,z in difflib.SequenceMatcher(None,want,got,autojunk=False).get_matching_blocks():
        for q in range(z): m[i+q]=S[k+q]
    for i in range(len(m)):
        if m[i] is None: p=m[i-1] if i else S[0];m[i]=(want[i],p[2],p[2])
    S=m
FB=[]
FIX={'ja':{404.88:405.28,453.63:453.58}}.get(LG,{})  # 자막 시각이 틀렸거나 말이 붙어 귀로(받아쓰기로) 정한 자리
def quiet(t):
    for u,v in FIX.items():
        if abs(u-t)<.02: return v
    c=round(t*200);ok=lambda i:i-3<0 or i+3>len(LOUD) or not LOUD[i-3:i+3].any()
    r=next((i/200 for d in range(80) for i in(c-d,c+d) if ok(i)),None)
    if r is not None and (abs(r-t)<=.13 or LOUD[min(c,round(r*200)):max(c,round(r*200))].mean()<.6): return r
    a=max(0,c-24);z=np.convolve(db[a:c+25],np.ones(5)/5,'same')[2:-2];q=(a+2+int(z.argmin()))/200;FB.append((round(t,2),round(q,2),None if r is None else round(r,2)));return q
pos=0;OUT={};buf=[];T=0
for n,(rd,sh) in enumerate(zip(READ,SHOW),1):
    k=nm(rd);ch=S[pos:pos+len(k)];pos+=len(k);sl=int(n in SLOWL);i,j=round(quiet(ch[0][1])*200),min(len(LOUD),round(quiet(ch[-1][2])*200));runs=[]
    for f in np.flatnonzero(LOUD[i:j])+i:
        if runs and f-runs[-1][1]<=1: runs[-1][1]=f+1
        else: runs.append([f,f+1])
    runs=[r for r in runs if r[1]-r[0]>2];assert runs,(n,rd)
    seg=[]
    for a,b in runs:
        a,b=max(i,a-8),min(j,b+14)
        if seg and a-seg[-1][1]<=CAP[sl]*200: seg[-1][1]=b
        else: seg.append([a,b])
    parts=[];mp=[];t=0.
    for q,(a,b) in enumerate(seg):
        c=pcm[a*h:b*h].copy();m=int(.006*SR);c[:m]*=np.linspace(0,1,m);c[-m:]*=np.linspace(1,0,m);mp.append((a/200,b/200,t));parts.append(c);t+=len(c)/SR
        if q<len(seg)-1: g=int(CAP[sl]*SR);parts.append(np.zeros(g,np.float32));t+=g/SR
    y=np.concatenate(parts);d=len(y)/SR
    def w(u):
        for a,b,t0 in mp:
            if u<a: return t0
            if u<=b: return t0+u-a
        return d
    a,b=SN(rd),SN(sh);cap=[];p=0
    if len(a)!=len(b): print('문장 수 다름',n,rd,sh)
    for x,z in zip(a,b):
        s0=ch[min(p,len(ch)-1)][1]
        if p and len(mp)>1:  # 문장이 바뀌는 곳은 가까운 쉬는 자리에 맞춘다
            g=min(mp[1:],key=lambda m:abs(m[0]-s0));s0=g[0] if abs(g[0]-s0)<.45 else s0
        cap.append([round(w(s0) if p else 0,3),z.strip()]);p+=len(nm(x))
    if n in FIX:
        assert len(FIX[n])==len(cap)-1;cap=[cap[0]]+[[u,z[1]] for u,z in zip(FIX[n],cap[1:])]
    if n in UP:
        a,b,g=UP[n];i,j=int(a*SR),int(b*SR);y=y.copy();y[i:j]=np.tanh(y[i:j]*10**(g/20)/.9)*.9
    e=np.sqrt((y[:len(y)//h*h].reshape(-1,h)**2).mean(1));e=e[e>.01]
    OUT[n]=dict(d=round(d,4),cap=cap,src=[round(T,4),round(T+d,4)],lv=round(float(20*np.log10(np.sqrt((e**2).mean()))),1) if len(e) else None);buf.append(y);T+=d
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',OUTD/f'{LG}_tight.wav'],input=np.concatenate(buf).tobytes(),check=True)
(OUTD/f'{LG}.json').write_text(json.dumps(OUT,ensure_ascii=False),encoding='utf8')
v=sorted((nm(READ[n-1]).__len__()/OUT[n]['d'],n) for n in OUT);print('말',round(T,1),'초. 가장 느린/빠른 줄',[(n,round(x,1),OUT[n]['d']) for x,n in v[:5]+v[-5:]])

print('말이 붙어 있어 가장 작은 소리에서 자른 곳',len(FB),FB[:40])
