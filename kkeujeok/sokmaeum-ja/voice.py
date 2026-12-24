# 브루 일본어 목소리 -> 말 사이 빈틈을 줄인 목소리(audio/tight.flac)와 시간표(timeline.json, 한국판과 같은 모양)
import json,re,subprocess,pathlib,tempfile,numpy as np
H=pathlib.Path(__file__).parent;SR=48000;h=SR//200
KO=json.loads((H/'../sokmaeum-main/timeline.json').read_text(encoding='utf8'));JA={o['n']:o for o in json.loads((H/'timeline_ja.json').read_text(encoding='utf8'))}
SLOW={9,10,11,13,14};LEAD={2:.3,3:.12,4:.35,5:.35,6:.25,7:.1,8:.25,13:.9};GAP={4:.3,87:.35,34:.5,63:.45,5:.1,20:.1,21:.2,30:.2,32:.3,42:.25,82:.25,105:.25,109:.25}
# 말 사이 뜸을 더 준 곳: 줄 번호 -> [(이 말 앞에서, 몇 초)]
EXTRA={4:[('カレーか',.35),('ラーメンか',.5)],5:[('虚無',.4)],12:[('腰',.12),('水',.12)],25:[('言わない',.2),('いや',.15)],31:[('いや',.15),('やば',.1),('チョキ。',.2)],32:[('いや',.15),('ああ',.3)],50:[('引き出し',.3)],59:[('なんて',.1)],82:[('ぐっと',.15)],87:[('どこか',.2)],89:[('聞いても',.25)],90:[('青い',.2)]}
CAP={0:.16,1:.5};TEMPO={0:1.06,1:1.0}  # 말 사이 쉬는 시간의 가장 긴 값, 빠른 장면만 아주 조금 빠르게
nm=lambda t:re.sub(r'[\s。、？！?!.,…]','',t);sec=lambda x:(lambda a,b,c:int(a)*3600+int(b)*60+float(c))(*x.replace(',','.').split(':'))
pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',H/'audio/voice.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32)
db=20*np.log10(np.sqrt((pcm[:len(pcm)//h*h].reshape(-1,h)**2).mean(1))+1e-7);LOUD=db>-46
S=[];CL=[]
for a,b,t in re.findall(r'(\S+) --> (\S+)[^\n]*\n(.*?)(?=\n\s*\n|\Z)',(H/'audio/voice.srt').read_text(encoding='utf-8-sig').replace('\r',''),re.S):
    a,b,t=sec(a),sec(b),nm(t);S+=[(c,a+(b-a)*i/len(t),a+(b-a)*(i+1)/len(t)) for i,c in enumerate(t)];CL.append((a,b))
def quiet(t):  # 줄 경계가 말 한가운데면 가까운 조용한 곳으로
    c=round(t*200);ok=lambda i:i-3<0 or i+3>len(LOUD) or not LOUD[i-3:i+3].any()
    return next((i/200 for d in range(80) for i in(c-d,c+d) if ok(i)),t)
pos=0;out=[];T=0.;CH={};GP={}
for s in KO:
    sl=int(s['no'] in SLOW)
    for x in s['lines']:
        o=JA[x['n']]
        if 'voice' not in o: continue
        k=nm(o['voice']);assert ''.join(c for c,_,_ in S[pos:pos+len(k)])==k;ch=S[pos:pos+len(k)];pos+=len(k)
        i,j=round(quiet(ch[0][1])*200),min(len(LOUD),round(quiet(ch[-1][2])*200));L=np.flatnonzero(LOUD[i:j])+i;runs=[]
        for f in L:  # 소리 나는 토막들
            if runs and f-runs[-1][1]<=1: runs[-1][1]=f+1
            else: runs.append([f,f+1])
        seg=[];PA,PB=8,14  # 앞 0.04초, 뒤 0.07초 여유
        for a,b in runs:
            a,b=max(i,a-PA),min(j,b+PB)
            if seg and a-seg[-1][1]<=CAP[sl]*200: seg[-1][1]=b
            else: seg.append([a,b])
        ex={}
        for w0,g in EXTRA.get(x['n'],[]):
            i0=k.index(nm(w0)) if w0[-1]!='。' else k.rindex(nm(w0));c=round(ch[i0][1]*200);B=[(abs((seg[q][1]+seg[q+1][0])/2-c),q) for q in range(len(seg)-1)];b=min(B) if B else (999,0)
            if b[0]<=50: ex[seg[b[1]+1][0]]=g;continue
            m=min(range(c-26,c+27),key=lambda f:db[f]);q=next(q for q,(a,e) in enumerate(seg) if a<m<e);a,e=seg[q];seg[q:q+1]=[[a,m],[m,e]];ex[m]=g-CAP[sl];print('틈 만듦',x['n'],w0,'소리 크기',round(db[m]))
        parts=[];mp=[];t=0.
        for q,(a,b) in enumerate(seg):
            c=pcm[a*h:b*h].copy();n=int(.006*SR);c[:n]*=np.linspace(0,1,n);c[-n:]*=np.linspace(1,0,n);mp.append((a/200,b/200,t));parts.append(c);t+=len(c)/SR
            if q<len(seg)-1: g=int((CAP[sl]+ex.get(seg[q+1][0],0))*SR);parts.append(np.zeros(g,np.float32));t+=g/SR
        y=np.concatenate(parts)
        if TEMPO[sl]!=1:
            y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={TEMPO[sl]}','-f','f32le','-'],input=y.tobytes(),stdout=subprocess.PIPE,check=True).stdout,np.float32)
        def w(u,mp=mp,sl=sl):
            for a,b,t0 in mp:
                if u<a: return t0/TEMPO[sl]
                if u<=b: return (t0+u-a)/TEMPO[sl]
            return (mp[-1][2]+mp[-1][1]-mp[-1][0])/TEMPO[sl]
        d=len(y)/SR;x['src']=[round(T,4),round(T+d,4)];CH[x['n']]=[round(w(a),3) for _,a,_ in ch];GP[x['n']]=[[round((m0[2]+m0[1]-m0[0])/TEMPO[sl],3),round(m1[2]/TEMPO[sl],3)] for m0,m1 in zip(mp,mp[1:])];x['d']=round(d+(.4 if sl else .06)+GAP.get(x['n'],0)+(.35 if o['pop'] else 0),3);out.append(y);T+=d
T1=0
for s in KO:
    s['start']=round(T1,3);T1+=LEAD.get(s['no'],0)
    for x in s['lines']:
        o=JA[x['n']];x['ko']=x['say'];x['say']=o['ja'];x['voice']=o.get('voice','');x['chars']=CH.get(x['n'],[]);x['gaps']=GP.get(x['n'],[]);x['pop']=o['pop']
        x['t']=round(T1,3);T1+=x['d']
    T1+=.8 if s['no'] in SLOW else .15;s['end']=round(T1,3)
(H/'timeline.json').write_text(json.dumps(KO,ensure_ascii=False),encoding='utf8')
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','flac',H/'audio/tight.flac'],input=np.concatenate(out).astype(np.float32).tobytes(),check=True)
K0=json.loads((H/'../sokmaeum-main/timeline.json').read_text(encoding='utf8'))
print('말',round(T,1),'초, 영상',round(T1,1),'초');print('장면 길이 배율',[(s['no'],round(s['end']-s['start'],1),round((s['end']-s['start'])/(k['end']-k['start']),2)) for s,k in zip(KO,K0)])
