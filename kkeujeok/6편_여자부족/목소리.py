# 브루 목소리(음성/원본/warrior_ko.srt + warrior_ko_1~6.wav) -> 말 사이 빈틈을 줄인 음성/{ko|ja}_tight.wav 와 음성/{ko|ja}.json (줄마다 길이, 자막 시각, 소리 위치)
# 쓰는 법: python3 목소리.py ko [원본폴더 나갈폴더]   그다음 python3 시간표.py, node 그림/소리자리.js ko, python3 소리.py ko
import json,re,subprocess,pathlib,sys,numpy as np
D=pathlib.Path(__file__).parent;LG=sys.argv[1];A=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else D/'음성/원본';OUTD=pathlib.Path(sys.argv[3]) if len(sys.argv)>3 else D/'음성';OUTD.mkdir(exist_ok=True);SR=24000;h=SR//200
# 녹음 둘을 합친다: warrior(옛 녹음, 옛 원고 239줄)에서는 음성표에 「옛 녹음」인 줄만, warrior_add(새 녹음)는 음성표의 「새 녹음」 줄을 줄 번호 차례대로
TB=[l.split('|') for l in (D/'음성표.txt').read_text(encoding='utf8').split('\n')[1:] if l.strip()];NEW=sorted((int(q[2]),q[4]) for q in TB if q[5]=='새 녹음');OLD={int(q[2]) for q in TB if q[5]=='옛 녹음'}
R0=[l for l in (D/'원고_한국어_옛.txt').read_text(encoding='utf8').split('\n') if l.strip()];assert (len(R0),len(NEW),len(OLD))==(239,181,140)
SRC=[('warrior',list(range(1,240)),R0)]+([('warrior_add',*map(list,zip(*NEW)))] if list(A.glob(f'warrior_add_{LG}.srt')) else []);SHOW={}
if LG=='ja':  # 일본어는 녹음 하나(321줄, 나오는 차례). 읽은 글은 읽기_일본어.txt, 자막 글은 원고_일본어.txt
    rl=lambda f:[l for l in (D/f).read_text(encoding='utf8').split('\n') if l.strip()];ON=[int(q[2]) for q in TB if q[2].isdigit()];Y,W=rl('읽기_일본어.txt'),rl('원고_일본어.txt');assert len(ON)==len(Y)==len(W)==321
    SRC=[('warrior',ON,Y)];SHOW=dict(zip(ON,W));OLD=set(ON);NEW=[]
SLOWL={79,107,108,112,129,147,148,149,150,151,152,153,154,155,156,157,158,163,169,170,171,172,173,186,187,201,206,209,211,213,218,227,230,231,232,233};CAP={0:.17,1:.5}
# 귀로 확인해 고친 자리: 자막이 바뀌는 때(초), 너무 작은 말 키우기(줄: 시작, 끝, 데시벨)
FIX=dict(ja={},ko={})[LG];UP=dict(ja={},ko={})[LG]
nm=lambda t:re.sub(r'[\s「」。、？！?!.,…~]','',t);sec=lambda x:(lambda a,b,c:int(a)*3600+int(b)*60+float(c))(*x.replace(',','.').split(':'));SN=lambda t:[q for q in re.findall(r'[^.?!。？！…]+[.?!。？！…]*\s*',t)]
dec=lambda P:np.concatenate([np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32) for f in sorted(A.glob(f'{P}_{LG}_[0-9].*'))])
OUT={};buf=[];T=0;FB=[];TX={}
for P0,NUM,READ in SRC:
    PC=[dec(P0)];pcm=PC[0];OFF=[0]
    TP=dict().get(LG,1)  # 말 빠르기: 1보다 작으면 천천히
    if TP!=1: pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={TP}','-f','f32le','-'],input=pcm.tobytes(),stdout=subprocess.PIPE,check=True).stdout,np.float32)
    db=20*np.log10(np.sqrt((pcm[:len(pcm)//h*h].reshape(-1,h)**2).mean(1))+1e-7);LOUD=db>-46
    S=[]
    for P,pc,o in zip((P0,),PC,OFF):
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
    FIXT={'warrior':{},'warrior_add':{}}[P0]  # 자막 시각이 틀렸거나 말이 붙어 귀로(받아쓰기로) 정한 자리
    def quiet(t):
        for u,v in FIXT.items():
            if abs(u-t)<.02: return v
        c=round(t*200);ok=lambda i:i-3<0 or i+3>len(LOUD) or not LOUD[i-3:i+3].any()
        r=next((i/200 for d in range(80) for i in(c-d,c+d) if ok(i)),None)
        if r is not None and (abs(r-t)<=.13 or LOUD[min(c,round(r*200)):max(c,round(r*200))].mean()<.6): return r
        a=max(0,c-24);z=np.convolve(db[a:c+25],np.ones(5)/5,'same')[2:-2];q=(a+2+int(z.argmin()))/200;FB.append((round(t,2),round(q,2),None if r is None else round(r,2)));return q
    pos=0
    for n,rd in zip(NUM,READ):
        sh=SHOW.get(n,rd);k=nm(rd);ch=S[pos:pos+len(k)];pos+=len(k)
        if P0=='warrior' and n not in OLD: continue
        sl=int(n in SLOWL);i,j=round(quiet(ch[0][1])*200),min(len(LOUD),round(quiet(ch[-1][2])*200));runs=[]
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
        rf=next((D/'음성/바꿈').glob(f'{n:03d}.*'),None)  # 한 줄만 다시 녹음했을 때: 음성/바꿈/092.wav 처럼 넣으면 그 줄만 갈아 끼운다
        if rf:
            z=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',rf,'-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32);on=np.flatnonzero(np.abs(z)>.012);z=z[max(0,on[0]-900):on[-1]+1700];cap=[[round(q*len(z)/len(y),3),c] for q,c in cap];y=z.copy();d=len(y)/SR;print('바꿔 끼운 줄',n,rd)
        e=np.sqrt((y[:len(y)//h*h].reshape(-1,h)**2).mean(1));e=e[e>.01]
        OUT[n]=dict(d=round(d,4),cap=cap,src=[round(T,4),round(T+d,4)],lv=round(float(20*np.log10(np.sqrt((e**2).mean()))),1) if len(e) else None,**({'new':True} if P0=='warrior_add' else {}));TX[n]=rd;buf.append(y);T+=d
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',OUTD/f'{LG}_tight.wav'],input=np.concatenate(buf).tobytes(),check=True)
(OUTD/f'{LG}.json').write_text(json.dumps({str(n):OUT[n] for n in sorted(OUT)},ensure_ascii=False),encoding='utf8')
v=sorted((nm(TX[n]).__len__()/OUT[n]['d'],n) for n in OUT);print('말',round(T,1),'초. 가장 느린/빠른 줄',[(n,round(x,1),OUT[n]['d']) for x,n in v[:5]+v[-5:]])

print('빠진 줄',sorted({n for n,_ in NEW}-set(OUT)) and len({n for n,_ in NEW}-set(OUT)));print('말이 붙어 있어 가장 작은 소리에서 자른 곳',len(FB),FB[:40])
