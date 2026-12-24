# 효과음 + 배경 음악 + 목소리 -> out/속마음_완성.mp4   (먼저 python3 mix.py 로 out/voice_track.wav 를 만든다)
import json,os,re,subprocess,pathlib,sys,numpy as np,mido
from scipy.signal import butter,sosfilt,sosfiltfilt,resample_poly
import music as M
JA=bool(os.environ.get('JA'));H=pathlib.Path(__file__).parent;SR=48000;rng=np.random.default_rng(7)
SC=json.loads((H.parent/'sokmaeum-main/timeline.json').read_text(encoding='utf8'))
nf=lambda f:int(subprocess.run(['ffprobe','-v','error','-show_entries','stream=nb_frames','-of','csv=p=0',f],capture_output=True,text=True,check=True).stdout)
ST={};T=0
for s in SC: ST[s['no']]=T/30;T+=nf(next((H/'out').glob(f"{s['no']:02}_*_음성맞춤.mp4")))
END=T/30;W=lambda t:t;even=np.arange;ENDX=END;O=H/'out'
if JA:  # 일본어판: 아래에 적힌 한국판 시각을 이야기 시각을 거쳐 일본어판 시각으로 옮긴다
    from scipy.interpolate import PchipInterpolator as PC
    O=H/'out/ja';JD={s['no']:round((s['end']-s['start'])*30) for s in json.loads((H/'../sokmaeum-ja/timeline.json').read_text(encoding='utf8'))};rj=lambda f:json.loads(re.search(r'TIMING=(.*);',(H/f).read_text(encoding='utf8'))[1]);KK,KJ=rj('timing.js'),rj('../sokmaeum-ja/timing.js');KK['s01']=eval(re.search(r'KEY=J1\?\.KEY\|\|(\[\[.*?\]\]);',(H/'main.js').read_text(encoding='utf8'))[1],{'HT':13.95,'END':15.35});KJ['s01']=json.loads((H/'../sokmaeum-ja/data.js').read_text(encoding='utf8').split('JAD=',1)[1].rstrip().rstrip(';'))['S1']['KEY']
    SJ={};T=0
    for s in SC: SJ[s['no']]=T/30;T+=JD[s['no']]
    ENDX=T/30;pa=[];pb=[]
    for n in ST:
        A,B=np.array(KK[f's{n:02}'],float),np.array(KJ[f's{n:02}'],float);y=np.linspace(0,A[-1,1],4000);ra,rb=np.linspace(0,A[-1,0],4000),np.linspace(0,B[-1,0],4000);ya,yb=PC(A[:,0],A[:,1])(ra),PC(B[:,0],B[:,1])(rb);pa+=list(ST[n]+np.interp(y,ya,ra)-(1e-4 if n>1 else 0));pb+=list(SJ[n]+np.interp(y,yb,rb))
    pa,pb=np.maximum.accumulate(pa),np.maximum.accumulate(pb);W=lambda t:float(np.interp(t,pa,pb));even=lambda a,b,s:np.interp(np.arange(W(a),W(b),s),pb,pa)  # 초침처럼 고르게 나야 하는 소리
N=int(ENDX*SR)
rd=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32)
def fit(a): b=np.zeros((N,)+a.shape[1:],np.float32);b[:min(N,len(a))]=a[:N];return b
voice=fit(rd(O/'voice_track.wav'))
# ---------- 소리 재료 ----------
tt=lambda d:np.arange(int(d*SR))/SR
flt=lambda x,k,f,o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x,axis=0)
nz=lambda d:rng.standard_normal(int(d*SR))
def sweep(d,f0,f1,curve=1): t=tt(d);f=f0*(f1/f0)**((t/d)**curve);return np.sin(2*np.pi*np.cumsum(f)/SR)
def bandsweep(d,f0,f1,q=.5):  # 바람 소리: 지나가는 소리 높이가 바뀌는 잡음
    x=nz(d);n=len(x);out=np.zeros(n);k=12
    for i in range(k):
        c=f0*(f1/f0)**((i+.5)/k);w=np.clip(1-abs(np.arange(n)/n*k-i-.5),0,1);out+=flt(x,'band',[c*(1-q/2),c*(1+q/2)])*w
    return out
env=lambda d,a,r:np.minimum(tt(d)/a,1)*np.exp(-np.maximum(tt(d)-a,0)/r)
def pop(f=520): return sweep(.11,f*.6,f*1.9)*env(.11,.004,.03)
def click():  # 딸깍
    y=np.zeros(int(.16*SR))
    for at,g,f in((0,1,2600),(.065,.7,3400)):
        i=int(at*SR);c=(flt(nz(.05),'band',[f*.6,f*1.5])*.5+np.sin(2*np.pi*f*.5*tt(.05)))*env(.05,.0008,.007);y[i:i+len(c)]+=g*c
    return y
def thud(f=62,r=.16): return sweep(.5,f*2.1,f,.35)*env(.5,.003,r)+.35*flt(nz(.5),'low',420)*env(.5,.001,.03)
def whoosh(d=.38,up=True): x=bandsweep(d,*((350,3200) if up else (3000,300)));return x*np.sin(np.pi*np.linspace(0,1,len(x))**(1.5 if up else .7))**2
def freeze(): d=1.1;t=tt(d);return (sweep(d,900,70,.6)*.5+bandsweep(d,4500,200)*.8)*np.exp(-t/.33)*np.minimum(t/.008,1)
def thaw(): d=.55;t=tt(d);return (sweep(d,140,900,1.6)*.35+bandsweep(d,300,5000)*.9)*(t/d)**2*np.minimum((d-t)/.02,1)
def tick(f=2100): return (np.sin(2*np.pi*f*tt(.04))+.6*flt(nz(.04),'high',3000))*env(.04,.0006,.006)
def slide(d,lo,hi): x=flt(nz(d),'band',[lo,hi]);return x*np.sin(np.pi*np.linspace(0,1,len(x)))**.6*(1+.5*flt(nz(d),'low',18)*20)
def metal(): t=tt(.9);return sum(np.sin(2*np.pi*f*t+i)*np.exp(-t/r) for i,(f,r) in enumerate([(523,.25),(1187,.3),(1894,.2),(2713,.14),(3920,.08)]))*np.minimum(t/.001,1)
def crickets(d):
    t=tt(d);ch=(np.sin(2*np.pi*22*t)>0)*((t%.62)<.3);return np.sin(2*np.pi*4300*t)*flt(ch.astype(float),'low',90)
def heart(): return np.concatenate([thud(48,.07)[:int(.24*SR)],.7*thud(44,.07)])
def rain(d):  # 천막에 떨어지는 비 (양쪽이 다르게)
    o=[]
    for _ in 'LR':
        a=flt(nz(d),'band',[500,7500],1)*.35+flt(nz(d),'low',300)*.25;drops=np.zeros(len(a));P=flt(nz(.02),'band',[900,2600])*env(.02,.0004,.004)
        for i in rng.integers(0,len(a)-len(P),int(d*42)): drops[i:i+len(P)]+=P*rng.uniform(.3,1.6)
        o.append(a+drops)
    return np.stack(o,1)
def rumble(d,f=140): return np.stack([flt(nz(d),'low',f)+.12*flt(nz(d),'band',[300,1400],1) for _ in 'LR'],1)
def rail(d):  # 덜컹덜컹
    y=np.zeros(int(d*SR));c=(thud(95,.05)*.7)[:int(.2*SR)]+flt(nz(.2),'band',[700,2200])*env(.2,.001,.015)
    t=.1
    while t<d-.4:
        for q in(0,.13): i=int((t+q)*SR);y[i:i+len(c)]+=c*(1 if q==0 else .75)
        t+=.62
    return y
def simmer(d):
    y=.1*flt(nz(d),'band',[300,1500],1)
    for i in rng.integers(0,len(y)-2500,int(d*6)): b=sweep(.05,rng.uniform(180,320),rng.uniform(380,620))*env(.05,.006,.014);y[i:i+len(b)]+=b*rng.uniform(.04,.14)
    return y
def printer(d): t=tt(d);return flt(nz(d),'band',[1500,5200])*(np.sin(2*np.pi*27*t)>-.1)*np.minimum(np.minimum(t/.02,(d-t)/.03),1)
def buzz(d): t=tt(d);return (np.sin(2*np.pi*165*t)+.5*np.sin(2*np.pi*330*t)+.3*np.sin(2*np.pi*497*t))*np.minimum(np.minimum(t/.02,(d-t)/.04),1)
def midi(name,notes,sec,bpm=120):  # 악기로 내는 효과음
    c=M.Cue('fx_'+name,60,M.MAJ,999,999*60/bpm);[c.add(*x) for x in notes];return c,sec
GL=lambda pr,seq,st,l,v:[(pr,i*st,l,p,v) for i,p in enumerate(seq)]
MF={'harp':midi('harp',GL(46,[67,69,72,74,76,79,81,84,86,88,91],.11,1,70),2.2),'ear':midi('ear',[(9,0,1,88,84),(9,.12,1.5,95,74)],1.6),
 'bell':midi('bell',[(14,0,2,76,86),(14,1,3,72,80)],2.8),'lift':midi('lift',[(11,0,2,84,92),(9,0,2,84,60)],1.8),
 'trom':midi('trom',[(57,0,.7,58,92),(57,.75,.7,57,92),(57,1.5,.7,56,92),(57,2.25,2.6,55,96)],3.2),
 'choir':midi('choir',[(52,0,4,p,96) for p in(60,64,67,72,76)]+[(-1,0,2,49,84)]+GL(46,[72,76,79,84,88,91,96],.09,1,66),3.2),
 'ring':midi('ring',[(12,b+i*.25,.3,p,88) for b in(0,2) for i,p in enumerate((76,79,84,79,76,79))],2.2),
 'msg':midi('msg',[(9,0,.4,86,84),(9,.16,.8,91,84)],1.0),'msg2':midi('msg2',[(9,0,.4,91,80),(9,.16,.8,96,84)],1.0),
 'horse':midi('horse',[(-1,i*.62+k,.1,n,v) for i in range(6) for k,n,v in((0,76,96),(.2,77,80),(.33,77,88))],2.0),
 'roll':midi('roll',[(-1,i*.0625,.1,38,30+i*1.5) for i in range(32)],1.3),'tada':midi('tada',[(61,0,.2,p,88) for p in(67,71,74)]+[(61,.33,1.4,p,96) for p in(72,76,79)]+[(-1,.33,1,49,70)],1.8),
 'gong':midi('gong',[(47,0,2,40,110),(48,0,1.5,40,70),(48,0,1.5,41,70)],1.6),'cafe':midi('cafe',[(9,0,1,91,60),(9,.3,1.5,86,56)],1.5)}
KEYS={3:5,4:5,5:-2,6:-5,7:-5,8:3}  # 실·귀 소리를 장면 음악의 조에 맞춘다
for k in set(KEYS.values()): MF[f'harp{k}']=midi(f'harp{k}',[(p,b,l,n+k,v) for p,b,l,n,v in MF['harp'][0].n],2.2);MF[f'ear{k}']=midi(f'ear{k}',[(p,b,l,n+k,v) for p,b,l,n,v in MF['ear'][0].n],1.6)
def load():
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(3) as x: r=list(x.map(lambda k:MF[k][0].render()[:int(MF[k][1]*SR)],MF))
    for a in r: n=int(.12*SR);a[-n:]*=np.linspace(1,0,n)[:,None]
    return dict(zip(MF,r))
I=load();fx=np.zeros((N,2),np.float32);LOG=[]
def put(t,x,db,pan=0,name=''):  # 가장 큰 곳을 db 로 맞춰 t초에 놓는다
    x=np.asarray(x,np.float32);x=x if x.ndim==2 else np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.2
    x=x/(abs(x).max()+1e-9)*10**(db/20);i=int(W(t)*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x;LOG.append((round(W(t),2),name,db))
def bed(a,b,x,rms,name='',fi=.4,fo=.5):  # 깔리는 소리
    a,b=W(a),W(b);x=np.asarray(x,np.float32);x=x if x.ndim==2 else np.stack([x,x],1);L=int((b-a)*SR)
    while len(x)<L: c=min(SR//5,len(x)//4);e=np.linspace(0,1,c)[:,None];x=np.concatenate([x[:-c],x[-c:]*(1-e)+x[:c]*e,x[c:]]).astype(np.float32)
    x=x[:L].copy();n,m=int(fi*SR),int(fo*SR);x[:n]*=np.linspace(0,1,n)[:,None];x[-m:]*=np.linspace(1,0,m)[:,None]
    x*=10**(rms/20)/np.sqrt((x**2).mean());i=int(a*SR);x=x[:N-i];fx[i:i+len(x)]+=x;LOG.append((round(a,2),name+'~'+str(round(b,2)),rms))
P=lambda ts,x,db,name,pan=0:[put(t,x() if callable(x) else x,db,pan if not isinstance(pan,(list,tuple)) else pan[i%len(pan)],name) for i,t in enumerate(ts)]
def tuned(n,t): k=KEYS.get(max(s for s in ST if ST[s]<=t),0);return n+(str(k) if k else '')
# ---------- 어디에 무엇을 ----------
FZ=[(7.62,11.38),(29.68,40.58),(55.25,59.05),(67.8,78.71),(88.1,99.02),(111.23,120.71),(132.79,138.99)]
for a,b in FZ: put(a,click(),-11,0,'딸깍');put(a+.07,freeze(),-15,0,'멈춤');put(a+.2,I[tuned('harp',a)],-22,.2,'실');put(b-.5,thaw(),-19,0,'풀림')
for t in(8.2,34.4,56.69,68.93,88.8,111.87,133.21,153.12,157.17,162.27,165.28,170.7): put(t,I[tuned('ear',t)],-18,.25,'귀에 톡')
for a,b in FZ:  # 멈춘 세상의 초침
    for i,t in enumerate(even(a+1,b-.45,.5)): put(t,tick(2100 if i%2 else 1700),-27 if a!=55.25 else -20,-.1,'초침')
# 1 회의
put(3.95,thud(),-11,0,'부장님 쿵');P([4.95,5.1],lambda:pop(330),-17,'ㄷㄷ',(-.3,.3));P([9.35,10.25],lambda:pop(600),-17,'짜장 짬뽕',(-.5,.5));P([12.7,12.88,13.06,13.24],lambda:pop(rng.uniform(420,760)),-18,'ㅋㅋㅋㅋ',(-.5,-.2,.2,.5));put(13.95,thud(90,.08),-17,0,'현타')
# 2 택배
put(15.54,thud(80,.12),-12,0,'상자 쿵');put(17.05,slide(.3,900,5000),-20,0,'상자 열기');P([18.06,19.12,20.66],lambda:pop(480),-15,'쏙',(-.3,-.1,.2));P([18.79,19.94],lambda:thud(100,.07),-15,'김치통',-.3);P([23.74,24.11,24.49],lambda:thud(120,.06)+.4*metal()[:int(.5*SR)],-13,'시계 던짐',(-.1,.3,.1));put(25.73,slide(.25,2500,8000),-22,0,'쪽지');put(28.0,slide(.5,600,2600),-24,0,'목도리');put(30.0,whoosh(.9),-20,0,'한 바퀴');put(32.6,whoosh(.9),-17,.2,'창밖으로');P([36.53],lambda:pop(260),-16,'허리')
P(even(40.95,42.6,.17),lambda:thud(150,.03),-21,'계단',(-.2,.2));P([41.01,41.28,41.54,41.8],lambda:pop(rng.uniform(500,700)),-18,'ㅈㅅㅈㅅ',(-.5,-.25,.25,.5));P([43.88,45.05],lambda:pop(420),-15,'손가락');put(46.32,thud(),-11,0,'일 분 쿵');put(48.62,whoosh(.3),-20,0,'')
# 3 고양이
put(51.45,whoosh(.25),-20,0,'');put(53.87,I['gong'],-17,0,'눈싸움');P([54.23],lambda:pop(280),-18,'ㅡㅡ');put(59.95,whoosh(.6,False),-21,0,'멀어짐')
# 4 소개팅
P([61.93,62.53],lambda:pop(560),-17,'소제목',(-.2,.2));put(62.95,I['cafe'],-20,.3,'식당 문');P([68.95,69.5],lambda:pop(500),-21,'');put(73.22,I['tada'],-20,0,'고백?');put(75.0,whoosh(.25),-17,0,'');put(76.0,thud(),-10,0,'고춧가루 쾅');P([76.75,77.58],lambda:pop(640),-18,'ㅋ',.4);bed(78.75,80.3,crickets(1.6),-31,'귀뚜라미',.1,.3)
P([80.4,80.95,81.5,82.05],lambda:slide(.12,1500,4500),-26,'밥 먹기')
# 5 커피 내기
put(82.95,thud(90,.1),-14,0,'컵 쿵');put(84.22,whoosh(.3),-19,0,'');P([85.83,87.77],lambda:whoosh(.22),-21,'');P([89.67,90.56,92.12,92.63,93.77],lambda:pop(rng.uniform(380,720)),-17,'가위 보',(-.4,.4,0,-.3,.3));P([92.66,93.66,94.66],lambda:tick(1500),-14,'3 2 1');put(97.5,I['roll'],-21,0,'두구두구');put(99.03,thud(),-11,0,'가위바위보');put(99.55,I['trom'],-20,0,'빠밤');put(101.93,printer(1.35),-23,.1,'영수증');put(103.2,I['cafe'],-22,.2,'띠링')
# 6 층간소음
put(104.12,I['lift'],-19,0,'엘리베이터 띵');put(106.5,slide(.6,200,1400),-23,0,'문');P([107.26,107.59,107.92,108.26],lambda:thud(55,.13),-11,'쿵쿵쿵');put(108.55,I['horse'],-15,0,'말 달리기');P([109.04,109.43,109.82],lambda:thud(60,.12),-16,'');put(115.16,I['gong'],-15,0,'무서운 눈빛');P([116.29,116.36,116.43],lambda:pop(rng.uniform(300,420)),-18,'ㅎㄷㄷ',(0,.25,.5));put(117.2,pop(620),-17,.4,'귤');put(120.6,I['lift'],-19,0,'띵');put(120.85,slide(.6,200,1400),-23,0,'문');P([124.55,124.9,125.25],lambda:thud(170,.03),-20,'귤 톡톡',(.3,-.2,.4));put(127.43,thud(55,.2),-9,0,'또 쿵')
# 7 중고 책상
P([128.66,128.95],lambda:pop(560),-17,'말풍선',(-.1,.2));put(129.85,I['bell'],-18,0,'딩동');put(134.45,thud(100,.08),-17,-.3,'주먹');put(141.2,slide(.3,2500,8000),-23,0,'봉투');P([143.2,143.65],lambda:pop(360),-20,'귤');put(145.5,slide(.45,250,1800),-20,0,'서랍')
# 8 속마음 맛집
put(148.73,thud(),-13,0,'간판');P([150.5,150.83,151.09,151.28,151.44,151.58,151.71,151.84],click,-13,'딸깍 연타',(-.3,.3));P([152.02,155.92,159.97,163.9,168.83],lambda:whoosh(.26),-18,'다음');P([152.3,154.44],lambda:metal(),-18,'역기');put(158.04,whoosh(.7),-19,0,'의자 빙글');P([158.5,159.0],lambda:pop(700),-19,'');bed(160.0,163.85,rumble(3.9,200),-33,'버스',.15,.2);put(162.29,thud(),-13,0,'가스 불');put(163.95,I['cafe'],-20,.2,'카페 문');put(167.34,pop(500),-17,0,'컵');bed(168.85,174.85,rumble(6,240),-33,'지하철',.15,.3);put(169.98,thud(110,.06),-17,0,'고개 툭')
# 9 서연
put(179.55,click(),-13,0,'딸깍');put(179.62,freeze(),-20,0,'멈춤');put(180.15,I['ear'],-23,0,'');[put(t,tick(1700 if i%2 else 1500),-24,0,'초침') for i,t in enumerate(even(180.6,187.1,.75))];put(189.2,thud(180,.03),-21,0,'시계 내려놓음')
# 10 포장마차: 끝까지 빗소리
bed(ST[10]-.2,ST[11]+.5,rain(ST[11]-ST[10]+.7),-33,'비',.8,1.2);P([202.16,202.71],click,-12,'안 눌림');P([206.3,206.55,206.8,207.0],click,-17,'낮에 연타');put(208.5,thud(200,.03),-24,0,'')
# 11 엄마 전화
P([227.1,228.35],lambda:I['ring'][:int(1.15*SR)],-19,'전화벨',.3);P([227.1,228.35],lambda:buzz(.55),-27,'부르르',.3);put(233.95,pop(300),-17,0,'끊기');put(234.0,np.concatenate([np.sin(2*np.pi*480*tt(.16)),np.zeros(int(.1*SR)),np.sin(2*np.pi*480*tt(.16))]),-29,0,'뚜뚜');P([234.55,234.75,234.95,235.15,235.35,235.6,235.85,236.1],lambda:slide(.08,2200,7000),-24,'통화 기록',(-.3,.3))
# 12 기차
bed(ST[12]-.1,ST[13]+.1,rumble(ST[13]-ST[12]+.3,170),-35,'기차',.3,.5);bed(ST[12],ST[13],rail(ST[13]-ST[12]+.1),-33,'덜컹덜컹',.2,.5);put(251.75,slide(.35,1500,6000),-23,0,'가방')
# 13 엄마 집: 국 끓는 소리는 멈춘 동안 사라졌다가 다시 난다
put(252.72,slide(.55,250,1500),-20,-.2,'문');bed(253.0,263.1,simmer(10.2),-41,'국 끓는 소리',.6,.05);put(259.55,thud(260,.03)+.25*metal()[:int(.5*SR)],-19,0,'국그릇');put(263.08,click(),-13,0,'딸깍');put(263.15,freeze(),-20,0,'멈춤')
P([264.9,266.1,267.3],heart,-17,'두근');put(268.7,I['ear'],-24,0,'');P(even(287.2,291.3,1.0),lambda:tick(1500),-29,'초침');bed(291.46,307.0,simmer(15.7),-42,'다시 끓는 소리',.3,1.5);put(299.95,slide(.5,250,1500),-21,.3,'이불장');put(302.95,thud(75,.1),-17,.2,'이불 풀썩')
# 14 두고 온 시계
put(309.0,tick(1700),-27,0,'');put(311.5,I['msg'],-20,0,'톡');put(312.2,I['msg2'],-20,0,'톡')
# 15 또 월요일
put(318.47,thud(),-12,0,'부장님 쿵');P([319.1,319.25],lambda:pop(330),-17,'ㄷㄷ',(-.3,.3));P([323.9,324.65],lambda:tick(1300),-22,'정적');put(325.98,I['choir'],-20,0,'짬짜면 후광');put(326.63,thud(),-12,0,'ㅇㅈ');put(330.8,I['harp'],-23,0,'실');put(332.85,slide(.3,1500,5000),-18,-.3,'ㅊㄹ 툭')
# ---------- 음악 놓기 ----------
bgm=np.zeros((N,2),np.float32);Q=M.cues(ST,END,W)
for (nm,a,b,g,_),x in zip(Q,M.render_all(Q)):
    n=int((b-a)*SR);tail=int({'15c':.01,'01':.2,'08':.01,'10a':1.6,'09':.9,'13c':1.6,'15a':.6}.get(nm,.5)*SR);x=x[:n+tail].copy();body=x[:n];lo,hi=(-27,0) if nm in('09','10a','10b','11','12','13a','13b','13c','13d') else (-24.5,0)
    x*=10**((lo+g)/20)/np.sqrt((body**2).mean());k=min(tail,len(x));x[-k:]*=np.linspace(1,0,k)[:,None]**1.5
    if nm=='08':  # 테이프가 늘어지며 멈춤
        m=int(.55*SR);seg=x[n-m:n].copy();pos=(np.linspace(0,1,m)-np.linspace(0,1,m)**2/2)*m;x[n-m:n]=np.stack([np.interp(pos,np.arange(m),seg[:,c]) for c in(0,1)],1)*np.linspace(1,.25,m)[:,None];x=x[:n]
    i=int(a*SR);x=x[:N-i];bgm[i:i+len(x)]+=x
def ramp(pts):  # [(초, 값)] 을 부드럽게 잇는 조절선
    t,v=zip(*pts);t=[W(q) for q in t];return np.interp(np.arange(N)/SR,t,v).astype(np.float32)
wet=ramp([(0,0)]+[p for a,b in FZ for p in((a,0),(a+.12,1),(b-.15,1),(b,0))]+[(END,0)])[:,None]  # 멈춘 세상에서는 음악이 먹먹하고 작게
bgm=bgm*(1-wet)+sosfiltfilt(butter(2,620,'low',fs=SR,output='sos'),bgm,axis=0).astype(np.float32)*wet*1.0
bgm*=ramp([(0,1),(75.9,1),(76.0,.35),(78.65,.35),(78.71,0),(80.2,0),(80.5,1),(99.35,1),(99.5,.45),(101.6,.45),(102,1),(END,1)])[:,None]
v=np.sqrt(np.convolve(voice[::48]**2,np.ones(60)/60,'same'));on=(v>.012).astype(float);duck=np.zeros(len(on));z=0  # 말할 때 음악을 줄인다
for i,o in enumerate(on): z+=(o-z)*(1/50 if o>z else 1/320);duck[i]=z
duck=np.interp(np.arange(N),np.arange(len(duck))*48,duck).astype(np.float32)[:,None]
mid=sosfiltfilt(butter(1,[1200,4200],'band',fs=SR,output='sos'),bgm,axis=0).astype(np.float32);bgm=(bgm-.45*mid*duck)*10**(-9*duck/20);fx*=10**(-3.5*duck/20)
# ---------- 합치기 ----------
vo=np.stack([voice,voice],1);mix=vo+bgm+fx;np.savez_compressed(O/'stems.npz',v=voice[::4],b=bgm[::4,0],f=fx[::4,0]);(O/'fx_log.json').write_text(json.dumps(LOG,ensure_ascii=False))
w=O/'mix.wav';subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',w],input=mix.astype(np.float32).tobytes(),check=True)
r=subprocess.run(['ffmpeg','-i',w,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;L=float(r[r.rindex('I:')+2:].split()[0])
if '--test' in sys.argv: print('소리만',L,len(LOG));sys.exit()
o=O/'속마음_완성.mp4';subprocess.run(['ffmpeg','-y','-v','error','-i',O/'속마음_전체_소리없음.mp4','-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14.5-L:.2f}dB,alimiter=limit=0.79:level=false:attack=3:release=80,apad','-t',str(ENDX),'-ar','48000','-c:a','aac','-b:a','256k','-movflags','+faststart',o],check=True)
print('섞은 크기',L,'효과음',len(LOG),'개',o)
