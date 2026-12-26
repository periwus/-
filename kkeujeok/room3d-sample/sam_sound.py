# 세 시간만 초능력 편: 목소리 + 효과음 + 배경 음악 -> out/sam_{ko|ja}/mix.wav, 영상이 있으면 완성.mp4
# 쓰는 법: python3 sam_sound.py ko [--test]    효과음 자리는 (줄 번호, 그 줄 말의 몇 할, 더한 초) 로 적어 두 나라 말에 저절로 맞는다
import json,re,subprocess,pathlib,sys,numpy as np,mido
from scipy.signal import butter,sosfilt,sosfiltfilt,resample_poly
import music as M
LG=sys.argv[1];H=pathlib.Path(__file__).parent;B=H.parent/'3h-main';O=H/f'out/sam{__import__("os").environ.get("VER","2")}_{LG}';O.mkdir(parents=True,exist_ok=True);SR=48000;rng=np.random.default_rng(11)
SC=json.loads(re.search(r'BAP=(.*);',(B/f'tl_{LG}.js').read_text(encoding='utf8'))[1]);ST={s['no']:s['start'] for s in SC};END=SC[-1]['start']+SC[-1]['dur'];ENDX=END;LN={x['n']:(s['start']+x['t'],x['v']) for s in SC for x in s['lines']};EN=lambda n:ST[n+1] if n<31 else END
T=lambda n,f=0,s=0:LN[n][0]+f*LN[n][1]+s
W=lambda t:t;even=np.arange;N=int(ENDX*SR)
src=(H/'sound.py').read_text(encoding='utf8');exec(src[src.index('# ---------- 소리 재료'):src.index('FZ=[')],globals())
# ---------- 목소리 놓기 ----------
voice=np.zeros(N,np.float32);vf=B/f'audio/{LG}.json'
if vf.exists():
    V=json.loads(vf.read_text(encoding='utf8'));pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',B/f'audio/{LG}_tight.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32);mid=np.median([v['lv'] for v in V.values() if v['lv'] is not None])
    for n,v in V.items():
        c=pcm[int(v['src'][0]*SR):int(v['src'][1]*SR)].copy()
        if v['lv'] is not None:c*=10**(np.clip((mid-v['lv'])*.7,-5,5)/20)
        i=int(T(int(n))*SR);c=c[:N-i];voice[i:i+len(c)]+=c
    e=np.sqrt(np.convolve(voice[::48]**2,np.ones(400)/400,'same'));voice*=10**(-19/20)/np.sqrt((e[e>.01]**2).mean())
else: print('목소리 파일이 아직 없어 음악과 효과음만 만든다')
# ---------- 새 소리 ----------
def boing(d=.5,f=180): t=tt(d);return np.sin(2*np.pi*np.cumsum(f*(1+.9*t/d+.25*np.sin(2*np.pi*14*t)))/SR)*np.exp(-t/.16)*np.minimum(t/.004,1)
def fire(d=.9): return flt(nz(d),'band',[120,1500])*np.minimum(tt(d)/.05,1)*np.exp(-np.maximum(tt(d)-d*.45,0)/.15)*(1+.5*np.sign(flt(nz(d),'low',25)))
def bite(): return sum(np.pad(flt(nz(.05),'band',[900,4200])*env(.05,.001,.012),(int(k*.07*SR),int((3-k)*.07*SR)))*g for k,g in enumerate((1,.6,.8,.4)))
def growl(d=1.1): t=tt(d);f=70+45*np.sin(2*np.pi*1.7*t)+18*np.sin(2*np.pi*5.3*t);return np.sin(2*np.pi*np.cumsum(f)/SR)*(1+.7*np.sin(2*np.pi*23*t))*np.sin(np.pi*t/d)**.7+.25*flt(nz(d),'band',[90,420])*np.sin(np.pi*t/d)
def lidt(): return thud(240,.03)+.5*click()[:int(.16*SR)].sum()*0
def squeak(f=1400): return sweep(.18,f,f*1.5)*env(.18,.02,.06)
def sneeze(): d=.6;return bandsweep(d,3500,500)*np.exp(-tt(d)/.13)+.6*thud(110,.08)[:int(d*SR)].repeat(2)[:int(d*SR)]
def flute(f,d): t=tt(d);return (np.sin(2*np.pi*f*t+.25*np.sin(2*np.pi*5.5*t))+.25*np.sin(4*np.pi*f*t)+.12*flt(nz(d),'band',[1500,5000]))*np.minimum(np.minimum(t/.03,(d-t)/.05),1)
def meow(d=.7): t=tt(d);k=t/d;f=520+330*np.sin(np.pi*k**.8);x=sum(np.sin(2*np.pi*np.cumsum(f*h)/SR)/h for h in range(1,7));return flt(x,'band',[500,2600])*np.sin(np.pi*k)**.6
def fan(d): t=tt(d);return flt(nz(d),'band',[120,900])*(1+.6*np.sin(2*np.pi*11*t))
def dial(d=.6): t=tt(d);return np.sin(2*np.pi*440*t)*np.minimum(np.minimum(t/.01,(d-t)/.02),1)
def crash(): return thud(48,.22)+.5*np.pad(flt(nz(.3),'band',[300,2500])*env(.3,.001,.06),(0,int(.2*SR)))
def dang(f=523,d=2.0): t=tt(d);return sum(g*np.sin(2*np.pi*f*h*t)*np.exp(-t/r) for h,g,r in((1,1,.7),(2.01,.5,.4),(2.76,.35,.3),(5.4,.2,.12),(.5,.4,.9)))*np.minimum(t/.002,1)
def crack(d=.55):
    y=np.zeros(int(d*SR))
    for i in range(16): k=int(rng.uniform(0,.8)**1.5*d*SR);p=flt(nz(.04),'band',[1500,7000])*env(.04,.0005,.006);p=p[:len(y)-k];y[k:k+len(p)]+=p*rng.uniform(.3,1)
    return y
def snap(): return np.concatenate([click()[:int(.05*SR)],np.zeros(int(.25*SR))])+flt(nz(.05+.25),'band',[700,5000])*env(.3,.0005,.018)
def rip(d=.45): return flt(nz(d),'band',[1400,6500])*(.4+.6*(np.sin(2*np.pi*46*tt(d))>0))*np.sin(np.pi*tt(d)/d)**.5
def flap(n=6): return np.concatenate([flt(nz(.09),'band',[250,1800])*env(.09,.012,.022)*(.6+.4*(i%2)) for i in range(n)])
def coo(): d=.5;t=tt(d);f=430+60*np.sin(np.pi*t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)*(1+.5*np.sin(2*np.pi*22*t))*np.sin(np.pi*t/d)
def snore(d=1.3): t=tt(d);return (flt(nz(d),'band',[90,700])*(.35+.65*(np.sin(2*np.pi*28*t)>.2)))*np.sin(np.pi*t/d)
def clap(): return flt(nz(.25),'band',[900,4500])*env(.25,.0008,.022)+.5*flt(nz(.25),'band',[400,1500])*env(.25,.001,.05)
def broom(d=.5): return flt(nz(d),'band',[1800,7500])*np.sin(np.pi*tt(d)/d)**.8
def slurp(d=.8): return bandsweep(d,500,3200)*(1+.7*np.sin(2*np.pi*24*tt(d)))*np.minimum(tt(d)/.05,1)
def roar(d): return rumble(d,170)
def wind(d): t=tt(d);return flt(nz(d),'band',[250,1100])*(1+.55*np.sin(2*np.pi*.31*t)+.3*np.sin(2*np.pi*.83*t+1))
def crowd(d): return sum(np.roll(flt(nz(d),'band',[500+150*q,1700+400*q])*(1+.5*np.sin(2*np.pi*(1.3+.7*q)*tt(d)+q)),q*700) for q in range(4))
def cheer(d=1.8): t=tt(d);return crowd(d)*np.minimum(t/.15,1)*np.exp(-np.maximum(t-d*.4,0)/(.3*d))
def engine(d): t=tt(d);return np.tanh(1.5*(np.sin(2*np.pi*46*t+1.2*np.sin(2*np.pi*2.1*t))+.5*np.sin(2*np.pi*92*t)))+.35*flt(nz(d),'low',240)
def skid(d=1.6): t=tt(d);f=880+120*np.sin(2*np.pi*2.3*t)+60*np.sin(2*np.pi*9*t);x=sum(np.sin(2*np.pi*np.cumsum(f*h)/SR)/h for h in(1,1.5,2.02));return (x*.5+flt(nz(d),'band',[900,4000])*.6)*np.sin(np.pi*t/d)**.6
def creak(d=.9): t=tt(d);f=210+70*np.sin(np.pi*t/d);x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR));return flt(x,'band',[400,2600])*np.sin(np.pi*t/d)*(1+.4*np.sin(2*np.pi*17*t))
def sea(d): t=tt(d);return flt(nz(d),'band',[200,2600])*(.6+.4*np.sin(2*np.pi*.23*t))
def shine(): return I['harp']
def dum(): return np.concatenate([thud(58,.12)[:int(.2*SR)],thud(46,.28)])
def rew(d=.9): t=tt(d);return (sweep(d,300,2400)*.5+bandsweep(d,600,5000))*(.5+.5*np.sign(np.sin(2*np.pi*17*t)))*np.sin(np.pi*t/d)**.5
def down(d=.6,a=900,b=220): return sweep(d,a,b)*env(d,.01,d*.5)
def up(d=.6,a=200,b=1000): return sweep(d,a,b)*env(d,.03,d*.5)
def steps(n,g=.17,f=150): 
    y=np.zeros(int((n*g+.5)*SR))
    for i in range(n): k=int(i*g*SR);p=thud(f*(1+.1*(i%2)),.03)[:int(.25*SR)];y[k:k+len(p)]+=p
    return y
# ---------- 어디에 무엇을: 화면이 알려 준 시각 ----------
EV=json.loads((H/f'out/ev_{LG}.json').read_text());KO={x['n']:x['pop'] for s in json.loads(re.search(r'BAP=(.*);',(B/'tl_ko.js').read_text(encoding='utf8'))[1]) for x in s['lines']}
AT={(l,c):ST[int(s)]+t for s,e in EV.items() for t,l,c,_ in e['shots'] if c>=0}
A=lambda n,k,s=0:AT[(n,k)]+s
for n in ST:
    if n!=1: put(ST[n]+.12,pop(620),-20,0,'제목');put(ST[n],whoosh(.3),-24,0,'장 넘김')
for i,((n,k),t) in enumerate(sorted(AT.items())): put(t-.07,whoosh(.32),-22,(-.45,.45)[i%2],'움직임 컷')
for s,e in EV.items():
    p=None
    for t,l,c,st in e['shots']:
        if c<0 and p and st!=p: put(ST[int(s)]+t-.05,whoosh(.26),-27,0,'자리 바뀜')
        p=st
    for t,am,l in e['hits']: k=min(am/.12,1);put(ST[int(s)]+t,thud(110-60*k,.05+.16*k),-20+11*k,0,'화면 쿵')
def many(t,k,f,db,g=.12): [put(t+i*g,pop(f() if callable(f) else f),db,(-.35,.35,0)[i%3],'글자 톡') for i in range(k)]
def word(w,t,n):
    r=lambda:rng.uniform(420,760);z={'쿵':(thud(60,.2),-12),'쾅':(crash(),-8),'철퍼덕':(thud(75,.16)+.0,-12),'턱':(thud(85,.12),-12),'두둥':(dum(),-12),'뽕':(pop(700),-12),'뽁':(pop(560),-11),'쌩':(whoosh(.45),-15),'쌔앵':(whoosh(.7),-14),'슝':(whoosh(.9),-13),'딩동':(I['bell'],-19),'찰칵':(click(),-11),'삑':(dial(.18),-24),'쩌적':(crack(),-11),'쩍':(crack(.4),-9),'뚝':(snap(),-11),'푸드덕':(flap(8),-13),'구구':(np.concatenate([coo(),coo()]),-20),'드르렁':(snore(1.4),-14),'쿨쿨':(snore(1.0),-21),'드르륵':(slide(.5,300,2200)*(1+.6*np.sign(np.sin(2*np.pi*31*tt(.5)))),-14),'짝':(clap(),-10),'싹':(broom(.6),-15),'찌익':(rip(),-13),'딸깍':(click(),-9),'철썩':(clap()+.6*thud(170,.05)[:int(.25*SR)],-12),'후루룩':(slurp(),-17),'되감기':(rew(1.1),-17),'번쩍':(up(.35,300,1500),-19),'폴짝':(boing(.4,260),-18),'척':(thud(170,.05),-14),'쓱':(broom(.45),-17),'벌떡':(boing(.4,220),-16),'풉':(pop(330),-15),'소름':(I['harp'],-20),'훗':(I['ear'],-22),'이야':(I['tada'],-19),'우와':(I['harp'],-19),'개이득':(I['ear'],-18),'개꿀':(I['ear'],-18),'귤':(pop(520),-15),'영차':(thud(75,.1),-15),'불쑥':(pop(300),-15),'발연기':(I['trom'][:int(.8*SR)],-24)}
    if w in('댕',):
        put(t,dang(392),-13,0,'댕');return
    if w=='톡톡': [put(t+i*.2,thud(520,.03)+0,-14,.2,'톡톡') for i in(0,1)];return
    if w=='톡': put(t,pop(600),-15,.4,'톡');return
    if w in('두근','두근두근'): [put(t+i*.55,heart(),-15,0,'두근') for i in range(3)];return
    if w in z: put(t,z[w][0],z[w][1],0,w);return
    if set(w)<={'ㄷ'}: many(t,len(w),330,-17);return
    if set(w)<={'ㅋ'} or set(w)<={'ㅎ'}: many(t,len(w),r,-18);return
    if set(w)<={'ㅠ'}: put(t,down(.5,620,300),-22,0,'ㅠㅠ');return
    put(t,pop({'헐':300,'헉':280,'어?':640,'??':680}.get(w,440)),-16,0,w)
for s,e in EV.items():
    for t,l,_ in e['pops']: word(KO[l],ST[int(s)]+t,l)
# ---------- 줄마다 손으로 넣는 소리 ----------
bed(0,T(7),roar(T(7)+.2),-29,'운석',.2,.05);bed(0,T(7),fire(1)*0+flt(nz(1.0),'band',[300,2500]),-35,'불길',.2,.05);put(A(1,0),down(1.0,1400,200),-19,0,'떨어진다');put(A(1,2),crash(),-9,0,'받았다');put(A(1,3,.05),crack(.7),-15,0,'바닥 꺼짐');put(T(3,.1),crowd(1.4),-25,0,'웅성');[put(T(5,0,i*.5),tick(1900),-19,0,'초침') for i in range(3)];put(T(8,0,-.05),whoosh(.6),-15,0,'이불');put(T(9,.1),I['ear'],-24,0,'')
bed(ST[2],EN(2),wind(EN(2)-ST[2]+.2),-37,'눈바람',.3,.3);put(T(10,.5),creak(),-22,.1,'버스 삐걱');put(T(13,.55),snore(.7),-26,0,'하품');put(T(14,.6),pop(760),-20,0,'땀');[put(T(15,.3,i*.5),tick(1800 if i%2 else 1500),-21,0,'초침') for i in range(11)];put(T(17,.2),creak(1.1),-20,0,'삐걱')
put(T(19,.05),steps(5,.2),-22,0,'걷기');[put(T(20,.1,i*.5),tick(1500+200*(i%2)),-20,0,'똑딱') for i in range(4)];put(T(21,.5),pop(380),-13,0,'뽁');put(T(22,.1),I['trom'][:int(.7*SR)],-25,0,'');put(T(23,.4),click(),-15,0,'도로 꽂기');put(T(24,.5),creak(.5),-24,0,'문');put(T(25,.1),crash(),-9,0,'문 뜯김');put(A(25,3,.3),thud(90,.12),-13,0,'착')
put(T(27,.55),creak(.6),-18,0,'냉장고');put(T(28,.45),creak(.5),-20,0,'꽈배기');put(T(29,.35),crack(.3),-14,0,'의자');[put(T(32,f),thud(70,.12),-14,p,'들기') for f,p in((.1,-.4),(.6,.4))];put(T(34,.5),rip(.2),-24,0,'봉지');put(T(35,.4),creak(.5),-22,0,'');put(T(36,.1),pop(240),-13,.2,'퍽')
put(A(39,0),thud(60,.2),-11,0,'출발');put(A(39,1),steps(8,.1),-17,0,'벽 달리기');put(A(39,2),clap(),-19,0,'빨래');put(A(39,3),boing(),-18,0,'자전거');put(A(39,4),meow(),-17,.3,'고양이');put(A(39,5),skid(.6),-22,0,'미끄러짐');put(T(40,.7),bite(),-18,0,'냠');put(T(41,.8),up(.3,200,500),-22,0,'웅크림');put(T(42,0,-.1),whoosh(1.0),-13,0,'솟는다');put(T(44,.2),pop(300),-20,0,'');put(T(45),down(2.0,1300,200),-20,0,'떨어진다');put(A(45,1),flap(6),-18,.2,'새');put(T(46,0,-.05),crash(),-8,0,'착지');put(T(47,.1),I['trom'][:int(1.1*SR)],-23,0,'회사')
[put(T(48,.1+.2*i),broom(.35),-24,(-.2,.2)[i%2],'빗질') for i in range(5)];put(T(50,.3),pop(620),-18,0,'');put(T(52,.4),down(.5,700,200),-17,0,'무거워짐');put(T(53,.1),creak(.9),-17,0,'부들');put(T(53,1),crash(),-9,0,'깔림');put(T(57,.15),creak(.6),-21,0,'영차')
put(T(59,.1),up(1.0,260,800),-24,0,'바늘');put(T(59,1),dang(392),-19,0,'');put(T(60,.3),I['harp'],-23,0,'노란빛');put(T(61,.35),thud(500,.03),-19,0,'빈 통');put(T(62,.55),click(),-14,0,'시계 찰칵')
put(T(65,.15),simmer(1.4),-19,0,'물 붓기');put(T(66,0,-.03),whoosh(1.0),-14,0,'솟는다');put(A(66,1),engine(.9)*0+flt(nz(.9),'band',[150,900]),-22,.3,'비행기');put(A(66,3),I['choir'],-21,0,'우주');[put(A(66,4,.2+.13*i),pop(480+60*i),-19,(i-2)/3,'방울') for i in range(6)];put(A(66,5,.45),thud(75,.14),-16,0,'달에 착');put(T(69,.02),slurp(),-15,0,'후루룩');put(T(70,0,-.1),thud(180,.06),-16,.3,'털썩');put(T(73,.35),clap(),-14,.2,'철썩');[put(T(74,.3,i*.5),tick(1700),-22,0,'초침') for i in range(4)]
bed(ST[9],T(82,.6),sea(T(82,.6)-ST[9]+.2),-34,'바다',.2,.6);put(T(76,0,-.1),thud(65,.2),-12,0,'섬에 쿵');put(T(77,.2),dang(196,1.2),-24,.4,'배 고동');put(A(78,0),I['choir'],-19,0,'빛 한 줄');put(A(78,1),np.concatenate([flt(nz(1.4),'band',[200,2400])*np.sin(np.pi*tt(1.4)/1.4)]),-13,0,'갈라진다');put(A(78,2),steps(9,.13),-17,0,'달리기');put(A(78,3),coo().repeat(3),-20,0,'고래');[put(A(78,4,i*.2),tick(1500+80*i),-17,0,'초침') for i in range(6)];put(T(80,.55),I['gong'],-19,0,'상어');[put(T(81,.1+.25*i),pop(500+50*i),-21,(-.4,.4)[i%2],'꾸벅') for i in range(4)];put(T(82,.75,.2),np.asarray(flt(nz(1.5),'band',[150,1800])*np.sin(np.pi*tt(1.5)/1.5)),-20,0,'닫힌다');put(T(84,.05),I['ear'],-23,.3,'뉴스')
put(T(85,.55),dang(130,1.5),-22,0,'피아노 퉁');put(T(87,.1),up(.5,150,380),-20,0,'들기');put(T(88,.4),bite(),-19,0,'붕어빵');put(T(89,.05),pop(260),-19,0,'');[put(T(92,.1+.3*i),thud(80,.12),-14,(-.4,0,.4)[i],'짐 쿵') for i in range(3)];put(T(93,.05),steps(8,.12),-20,0,'나르기');put(T(94,.1),I['ear'],-23,0,'뜻 모를');put(T(96,.9),thud(140,.07),-16,.2,'문 닫힘')
[put(T(99,f),tick(1600),-16,0,'초침') for f in(.05,.35,.7)];put(T(100,0,-.05),I['tada'][:int(1.0*SR)],-19,0,'출근');put(A(100,1),skid(.6),-19,0,'오토바이');put(A(100,2),boing(),-18,0,'화분');put(A(100,3),whoosh(.7),-17,0,'한 바퀴');[put(A(100,4,i*.09),pop(460+30*i),-20,(-.4,0,.4)[i%3],'사과') for i in range(9)];put(A(100,5,.3),bite(),-14,0,'덥석');put(T(101,.55),thud(70,.14),-14,0,'트럭');put(T(102,.6),I['ear'],-22,0,'');put(T(105,.2),I['roll'],-24,0,'');put(T(107),crickets(1.6),-31,0,'귀뚜라미');put(T(109,.3),I['ear'],-24,0,'말끔');put(T(110,.55),broom(.5),-20,0,'싹')
[put(T(112,.4,i*.5),tick(1700),-21,0,'초침') for i in range(4)];put(T(113,.3),thud(120,.08),-19,.3,'그림자');put(A(114,0),steps(9,.11),-17,0,'달리기');put(A(114,1),boing(.6,200),-16,0,'빨랫줄');put(A(114,2),dang(330,.5),-22,.3,'장독');put(A(114,3),pop(300),-16,0,'신발');put(A(114,4,.4),thud(130,.08),-13,0,'덥석');put(T(118,.05),creak(.4),-22,.3,'창문');put(T(121,.02),crash(),-10,0,'와르르');put(T(124,.35),slurp(.7),-20,0,'후루룩')
put(T(125,.05),I['bell'][:int(1.4*SR)],-26,0,'아침');put(T(126,.6),snore(.7),-26,0,'하품');put(T(128),thud(110,.08),-14,.2,'후다닥');put(T(132,.45),snap(),-15,0,'컵');put(T(132,.9),dang(1400,.5),-20,0,'쨍');put(T(134,.2),I['gong'],-22,0,'부릅');put(T(135,.35),snap(),-15,.2,'볼펜');put(T(137,.3),snore(.6),-27,0,'')
put(T(138,.1),I['ear'],-23,0,'');put(T(140,.45),flt(nz(.5),'band',[2500,8000])*env(.5,.01,.12),-18,0,'가루');put(T(141,.5),slurp(.4),-24,0,'빨대');put(T(142,.1),I['choir'],-28,0,'무서운 장면');put(T(144,.75),creak(.45),-16,0,'꽉');put(T(145,0,-.05),crack(.3),-13,0,'뽑힘');put(T(148,.1),crickets(1.2),-31,0,'')
put(T(150,.1),wind(2.0),-33,0,'');put(T(152,.75),thud(60,.2),-12,0,'쓰러짐');put(T(153,.5),steps(9,.11),-18,.3,'달아남');put(T(155,.6),I['cafe'],-20,0,'편의점 문');put(T(156,.6),snore(.6),-25,0,'하암');[put(T(157,f),thud(110,.07),-17,0,'상자') for f in(.6,.85)];put(T(158,.1),thud(80,.12),-15,0,'열 상자')
put(T(163,.1),I['choir'],-27,0,'귀신');put(T(164,.3),slide(.3,900,4000),-21,0,'숨김');put(T(165,.1),I['roll'],-22,0,'');put(T(170,.1),steps(12,.13),-23,0,'줄');[put(T(171,.35,i*.1),pop(520+25*i),-19,(-.4,0,.4)[i%3],'뽕뽕') for i in range(12)];put(T(172,.3),I['harp'],-22,0,'대단')
put(T(173,.1),slide(.2,1500,6000),-23,0,'포스터');bed(T(175),T(198,-.02),crowd(T(198)-T(175)+.2),-39,'관중',.3,.1);put(T(175,0,-.1),I['tada'],-18,0,'시작');put(T(175,.3),cheer(),-20,0,'함성');put(T(176,.8),crash(),-12,0,'첫 판');[put(A(177,i,.1),crash(),-11,(-.3,.3,0)[i],'쾅') for i in range(3)];put(T(177,.65),snore(.6),-25,0,'하품');put(T(179,.8),thud(90,.1),-14,0,'졌다');put(T(180,0,-.05),I['gong'],-15,0,'등장');put(T(180,.3),cheer(2.2),-17,0,'함성');bed(T(181),T(182),fan(T(182)-T(181)+.1),-30,'선풍기',.3,.3);put(T(182,.8),dum(),-16,0,'')
put(A(183,0),crash(),-10,0,'맞붙음');put(A(183,1),whoosh(.7),-15,0,'현수막');[put(A(183,2,i*.12),pop(700+40*i),-21,(-.3,.3)[i%2],'땀') for i in range(6)];put(A(183,3),bite(),-15,0,'냠');put(A(183,4),crack(.8),-10,0,'금');put(A(183,5),whoosh(.9),-15,0,'빙글');put(A(183,6),fan(.95),-18,0,'선풍기');put(A(183,7),rip(),-13,0,'소매');put(A(183,8),crash(),-6,0,'넘어감');put(A(183,8,.15),up(.8,200,1500),-17,0,'날아감');put(A(183,9,.1),bite(),-16,0,'냠냠');put(T(184,.02),crash(),-9,0,'쿵');put(T(184,.1),cheer(2.4),-15,0,'함성');put(T(186,.5),slide(.25,1500,6000),-22,0,'명함');put(T(188,.75),I['roll'],-19,0,'상대는');put(T(189,.05),I['trom'][:int(.9*SR)],-23,0,'');put(T(191,.6),creak(.35),-24,0,'');put(T(193,.1),slurp(.4),-23,0,'물');put(T(193,.8),squeak(1700),-24,0,'안경');[put(T(194,.05,i*.5),tick(1700),-18,0,'초침') for i in range(5)];put(T(197,.1),cheer(2.2),-17,0,'함성')
put(T(199,.05),steps(7,.12),-21,0,'뛰기');put(T(200,.55),whoosh(.6),-17,0,'폴짝');put(T(201,.75),thud(90,.1),-17,0,'착');bed(T(201),T(210),wind(T(210)-T(201)+.2),-34,'옥상 바람',.6,.2);[put(T(204,.1,i*.16),thud(210,.04),-18,.1,'덜컹') for i in range(4)];put(T(205,.2),creak(.6),-22,0,'낑낑');put(T(206,1,.25),crickets(.6),-34,0,'');put(T(208,0,.1),I['choir'],-30,0,'')
put(T(210,0,-.05),whoosh(1.1),-12,0,'붕');put(A(210,1),wind(1.0),-22,0,'');put(A(210,2),boing(),-19,0,'전깃줄');put(A(210,4,.4),thud(80,.12),-13,0,'착');put(T(212,.4),I['ear'],-22,0,'장갑')
[put(T(214,.2+.2*i),pop(420+60*i),-21,(-.4,.4)[i%2],'손') for i in range(4)];put(T(217,.6),pop(520),-13,0,'뿅');[put(A(217,i),flap(6),-17,(-.4,.4)[i%2],'푸드덕') for i in range(4)];put(A(217,1),slide(.9,200,1200),-19,0,'의자 바퀴');put(A(217,2),slide(.9,1800,7000),-21,0,'서류');put(A(217,3,.3),thud(70,.16),-12,0,'몸을 던짐');put(T(220,.4),creak(.8),-21,0,'문');bed(T(221),T(227),sum(np.concatenate([np.pad(pop(f)*.6,(0,int(.25*SR)))for f in(660,880,784,988)]*3)[None]),-36,'오락실',.3,.4);put(T(222,.6),down(.5,900,300),-19,0,'놓침');put(T(224,.1),creak(.4),-23,0,'');put(T(226,.1),I['tada'],-17,0,'뽑았다')
bed(T(228),EN(20),wind(EN(20)-T(228)+.2),-40,'눈',.5,.5);put(T(229,.1),I['ear'],-26,0,'');[put(T(230,.1,i*.8),heart(),-19,0,'두근') for i in range(3)];put(T(233,.1),I['harp'],-24,0,'결심');put(T(234,.45),engine(1.6),-27,.3,'버스')
bed(ST[21],T(243,.4),engine(T(243,.4)-ST[21]+.2),-36,'버스 소리',.3,.2);put(T(235,.45),slide(.6,300,1600)+0,-19,.2,'문');put(T(235,1),I['lift'],-23,0,'딩');put(T(239,.05),pop(560),-21,0,'')
put(T(243,.55),skid(1.6),-15,0,'미끄러짐');put(A(244,0),skid(1.0),-16,-.2,'핸들');put(A(244,1),skid(1.0),-14,.3,'옆으로');put(A(244,2),creak(.6),-18,0,'손잡이');put(A(244,3),whoosh(.5),-14,.3,'눈사람');put(A(244,4),I['harp'],-22,0,'느려짐');put(A(244,5),crash(),-8,0,'난간');put(A(244,5,.2),crack(.7),-13,0,'불꽃');put(A(244,6),creak(1.0),-14,0,'허공');put(A(244,7),down(.9,700,160),-17,0,'벼랑');put(T(245,.55),flap(7),-17,.3,'비둘기');bed(T(246,.5),EN(22),wind(EN(22)-T(246,.5)+.2),-34,'벼랑 바람',.4,.1);[put(T(247,.45,i*.75),creak(.6),-19,(-.2,.2)[i%2],'까딱') for i in range(3)];put(T(249,.6),creak(.8),-17,0,'');[put(T(250,.1,i*.5),tick(1700),-21,0,'초침') for i in range(6)];[put(T(252,.2,i*.8),heart(),-15,0,'두근') for i in range(3)];put(T(254,.75),dang(1500,.6)+crack(.6)[:int(.6*SR)].mean()*0,-15,0,'창문');put(A(254,0),whoosh(1.0),-13,0,'뛴다');put(A(254,2,.2),thud(60,.18),-12,0,'박참');put(A(254,4),I['choir'],-15,0,'하얘짐')
put(T(255,0,-.05),crash(),-7,0,'받쳤다');bed(ST[23]+.5,T(284),wind(T(284)-ST[23]+.1),-36,'눈바람',.4,.05);put(T(256,.1),creak(.8),-19,0,'');[put(T(258,f),thud(150,.05),-18,p,'내림') for f,p in((.3,-.2),(.8,.2))];put(T(262,.5),steps(6,.1),-19,0,'뛰어내림');put(T(263,.6),up(.3,300,600),-21,0,'');put(T(265,.1),creak(.6),-18,0,'기우뚱');[put(T(266,.1,i*.28),pop(480+40*i),-20,0,'귤 줍기') for i in range(4)];put(T(268,.5),I['harp'],-24,0,'안도');put(T(269,.05),I['gong'],-20,0,'아직');put(T(270),steps(6,.12),-19,0,'뛰어듦');put(T(271,.5),creak(.8),-20,0,'')
put(T(272,0,-.1),rew(.5),-23,0,'그 장면');[put(T(273,.05,i*.5),tick(1700 if i%2 else 1450),-17,0,'초침') for i in range(int((T(279)-T(273))/.5))];[put(T(n),thud(52,.2),-12,0,'하나씩') for n in(279,280,281,282,283)];[put(T(n,0,.24),heart(),-18,0,'두근') for n in(279,280,281,282)]
put(T(285,.5),down(1.0,900,120),-17,0,'힘이 빠짐');put(T(286,.2),creak(1.2),-13,0,'기운다');bed(T(285),T(297,.4),wind(T(297,.4)-T(285)+.1),-35,'바람',.4,.4);put(T(288,.1),skid(.8),-22,0,'발 미끄러짐');put(T(290,.45),thud(90,.1),-16,0,'매달림');put(T(291,.5),thud(90,.1),-17,0,'');[put(A(292,i),steps(8,.12),-18,(-.4,.4)[i%2],'달려옴') for i in range(5)];put(A(292,0),thud(130,.07),-15,.2,'문 벌컥');put(T(294,.1),steps(6,.17,70),-13,0,'쿵쿵');put(T(295,.7),thud(60,.18),-11,0,'매달림');put(T(297,.4),creak(.9),-18,0,'수평');put(T(300,.2),slide(.6,300,1600),-20,0,'앞문')
put(T(303,.5),slide(.3,900,4000),-23,0,'장갑');put(T(305,.6),dum(),-10,0,'번쩍');put(A(305,0),whoosh(1.0),-13,0,'바람');put(A(305,1),wind(1.1),-20,0,'소용돌이');put(A(305,2),I['choir'],-17,0,'떠오름');put(A(305,3),click(),-19,0,'모자');put(A(305,4,.5),thud(90,.1),-15,0,'사뿐');put(T(306,.95),I['lift'],-20,0,'주차 끝');put(T(313,.35),I['harp'],-20,0,'넘어간다');put(T(314,0,-.1),sum(np.pad(sweep(.45,620,930)*env(.45,.05,.3),(i*21600,(3-i)*21600)) for i in range(4)),-27,.4,'구조대');put(T(316,.1),cheer(1.4),-19,0,'')
put(T(318,.4),up(.4,300,800),-21,0,'바늘');put(T(319,.1),pop(520),-17,0,'');put(T(320,.4),up(.4,300,800),-21,0,'바늘');put(T(321,.1),broom(.6),-15,0,'싹');put(T(322,.05),rew(.7),-23,0,'지난 장면');put(T(324,.5),boing(),-18,0,'알통');put(T(325,.1),I['gong'],-20,0,'');put(T(327,.1),I['choir'],-22,0,'당당');[put(T(328,.1,i*.1),snap(),-19,(-.3,.3)[i%2],'볼펜') for i in range(6)];put(T(329,.4),up(.4,300,800),-22,0,'바늘');put(T(330,.1),I['tada'],-18,0,'놀이터 반');put(T(332,.3),I['harp'],-21,0,'건넴');put(T(334,.1),I['ear'],-26,0,'')
for i,h in enumerate((0,2,4,5,7,9,11,12)): put(A(335,i),dang(392*2**(h/12),1.3),-20,(-.3,.3)[i%2],'빛 이어짐')
put(A(335,1),engine(.8),-27,0,'');put(A(335,3),broom(.7),-18,0,'눈');put(A(335,5,.2),snap(),-15,0,'뚝');put(A(335,7),I['choir'],-17,0,'해가 뜬다')
put(T(336,.6),up(.4,300,800),-22,0,'바늘');put(T(337,.4),snap(),-16,0,'');put(T(339,.6),I['harp'],-20,0,'아침 반');put(T(341,.3),crack(.25),-18,0,'뽁');put(T(342,.6),I['ear'],-22,0,'');put(T(344,.7),I['ear'],-24,0,'손');put(T(347,.4),I['harp'],-25,0,'')
put(T(349,.85),pop(680),-15,0,'뽕');put(T(350,.7),I['harp'],-23,0,'');put(T(353,0,-.05),thud(110,.08),-15,0,'불쑥')
bed(T(355,.3),T(359),roar(T(359)-T(355,.3)+.1),-29,'운석',1.2,.03);put(T(356,0,-.1),down(1.4,1500,200),-17,0,'내려온다');put(T(357,0,-.05),crash(),-6,0,'받았다');put(T(357,.6),creak(.9),-19,0,'무겁다');[put(T(358,.0,i*.5),tick(1900),-17,0,'초침') for i in range(4)];put(T(360,.2),crickets(.7),-33,0,'');put(T(361,0,-.05),I['gong'],-17,0,'');put(A(363,1),steps(5,.15),-19,0,'받쳐 줌');put(A(363,2),I['roll'],-19,0,'');put(A(363,3),crash(),-7,0,'던졌다');put(A(363,3),whoosh(1.3),-12,0,'슝');put(A(363,4),fire(1.2),-17,0,'');put(A(363,5),slurp(.6),-19,0,'우주인');put(A(363,6,.5),I['ear'],-19,0,'반짝');put(T(365,.35),clap(),-13,0,'손뼉')
[put(T(368,.4,i*.16),dang(392*2**(h/12),.7),-22,(i-3)/5,'여덟 칸') for i,h in enumerate((0,2,4,5,7,9,11,12))];put(T(369,.75),up(.3,300,560),-20,0,'물음표');put(T(371,.6),pop(640),-20,0,'병뚜껑');put(T(372,.5),click(),-18,0,'문고리');[put(T(373,.55,i*.22),thud(520,.03),-13,0,'톡톡') for i in(0,1)];put(T(374,.45),crack(.5),-15,.2,'금');put(T(375,.15),crack(.6),-9,0,'금 가요');[put(T(375,1,-.05+i*.25),tick(1700 if i%2 else 1450),-20,0,'똑딱') for i in range(3)]
# ---------- 음악 ----------
R=range;TUNE2=[[(1,0,1.5),(5,1.5,.5),(8,2,2)],[(6,0,1.5),(5,1.5,.5),(3,2,2)],[(4,0,1),(6,1,1),(8,2,1),(6,3,1)],[(5,0,1.5),(2,1.5,.5),(5,2,2)]];CH2=[1,6,4,5]
Q=[];SH=[(70,(0,.5,1,1.5,2,2.5,3,3.5),38),(36,(0,2),58),(39,(1,3),34)]
def cue(nm,a,b,style,key=60,mode=M.MAJ,bpm=120,g=0,mom=False,tail=.5):
    n=max(1,round((b-a)*bpm/240));c=M.Cue('sam_'+LG+nm,key,mode,n*4,b-a,len(Q)+5);B=R(n);A2=R(min(1,n-1),n);sv=(M.TUNE,M.CH)
    if mom: M.TUNE,M.CH=TUNE2,CH2
    h=R(n//2,n)
    if style=='sneak': c.tune(12,B,1,80,.5);c.tune(45,h,1,62,.4);c.off(45,B,0,58);c.bass(32,B);c.drum(B,M.SWING)
    if style=='uke': c.tune(78,A2,1,60);c.tune(9,h,2,44);c.off(24,B,0,66,.35,(.5,1,1.5,2.5,3,3.5));c.bass(32,B);c.drum(B,SH)
    if style=='rush': c.arp(45,B,1,66,.5,(0,2,1,2,3,2,1,2),.3);c.tune(13,h,1,66,.5);c.bass(33,B,-2,80,((0,0,.4),(0,1,.4),(0,1.5,.4),(4,2.5,.4),(4,3,.8)));c.drum(B,[(36,(0,1,2,3),64),(54,(.5,1.5,2.5,3.5),38),(38,(1,3),44)])
    if style=='funny': c.tune(70,B,0,74,.55);c.tune(71,h,1,58,.7);c.off(45,B,1,54);c.bass(58,B,-1,60);c.drum(B,[(37,(1,3),36),(42,(0,1,2,3),30)])
    if style=='bossa': c.tune(66,A2,0,56,.95);c.off(4,B,0,58,.6,(0,1.5,3));c.bass(32,B,-2,70,((0,0,1.4),(4,1.5,.45),(4,2,1.4),(0,3.5,.45)));c.drum(B,[(42,(0,.5,1,1.5,2,2.5,3,3.5),32),(37,(0,1.5,3),44),(36,(0,1.5,2),50)])
    if style=='show': c.tune(61,B,0,60,.6);c.tune(13,h,2,46,.5);c.off(21,B,0,50);c.bass(58,B,-1,72);c.drum(B,[(36,(0,2),70),(38,(1,3),48),(42,(.5,1.5,2.5,3.5),34)])
    if style=='chaos': c.arp(13,B,2,66,.25,(0,1,2,3,2,1,3,2),.2);c.tune(61,B,0,66,.5);c.off(45,B,1,60,.2,(.5,1.5,2.5,3.5));c.bass(58,B,-1,80,((0,0,.4),(4,1,.4),(0,2,.4),(4,3,.4)));c.drum(B,[(36,(0,1,2,3),66),(38,(.5,1.5,2.5,3.5),50),(42,(0,.5,1,1.5,2,2.5,3,3.5),30)])
    if style=='folk': c.arp(24,B,0,56);c.tune(73,A2,1,52,.95);c.bass(32,B,-2,52,((0,0,3.5),));c.pad(48,h,0,34)
    if style=='piano': c.arp(0,B,-1,42,1,(0,2,3,2),2);c.tune(0,A2,1,50,1);c.pad(49,h,-1,32)
    if style=='warm': c.arp(0,B,-1,42);c.tune(0,B,1,56,1);c.tune(73,h,1,44,1);c.arp(24,h,0,44);c.pad(48,A2,0,40);c.bass(32,h,-2,54,((0,0,1.9),(4,2,1.9)))
    if style=='epic': c.tune(61,B,0,74,1);c.pad(52,B,0,54);c.pad(48,B,0,56);c.bass(58,B,-1,78,((0,0,1.9),(0,2,1.9)));c.drum(B,[(47,(0,2),70),(49,(0,),44)])
    if style=='hush': c.pad(49,B,-1,34);[c.add(11,b*4+2,2,c.p((5,3,6,2)[b%4],1),40) for b in B]
    M.TUNE,M.CH=sv;Q.append((nm,a,b,g,c,tail))
m=M.MIN;S=ST
# 이 편의 가락(TUNE2)은 '영웅' 자리에서만 나온다: 꿈속 운석, 온 동네 달려오기, 기사님의 한 손, 힘 이어달리기, 마지막 운석
cue('01',0,T(5),'epic',57,m,112,0,True,.1);cue('01b',T(9),EN(1),'uke',60,bpm=118,g=-1);cue('02',S[2],T(14),'sneak',57,m,126);cue('02b',T(14),EN(2),'hush',57,m,72,-1,tail=.2)
cue('03',T(19),T(24),'uke',60,bpm=120,tail=.1);cue('03b',T(25),T(26),'rush',57,m,146,tail=.1);cue('03c',T(26),EN(3),'funny',53,bpm=108,g=-1);cue('04',S[4],T(32),'sneak',55,m,120);cue('04b',T(32),T(34),'show',60,bpm=130,tail=.15);cue('04c',T(34),EN(4),'funny',55,bpm=112)
cue('05',S[5],T(41),'rush',55,m,144,tail=.2);cue('05b',T(41),T(45),'bossa',62,bpm=112,tail=.1);cue('05c',T(45),T(46),'chaos',57,m,152,tail=.05);cue('05d',T(46,.4),EN(5),'funny',53,bpm=106,g=-1)
cue('06',S[6],T(51),'uke',65,bpm=126,tail=.05);cue('06b',T(52),T(54),'chaos',55,m,140,tail=.05);cue('06c',T(54,.2),EN(6),'funny',55,bpm=110);cue('07',S[7],EN(7),'sneak',57,m,120)
cue('08',S[8],T(66),'uke',62,bpm=122,tail=.05);cue('08b',T(66),T(67),'rush',60,bpm=148,tail=.5);cue('08c',T(67),EN(8),'bossa',65,bpm=104,g=-1);cue('09',S[9],T(78),'sneak',55,m,122,tail=.1);cue('09b',T(78,.8),T(79),'epic',57,m,126,tail=.6);cue('09c',T(79),T(82,.5),'rush',57,m,140,tail=.05);cue('09d',T(83),EN(9),'funny',58,bpm=112)
cue('10',S[10],T(94),'uke',60,bpm=120,tail=.3);cue('10b',T(94),EN(10),'hush',57,m,72,-1,tail=.8);cue('11',S[11],T(100),'sneak',57,m,132,tail=.05);cue('11b',T(100),T(107),'show',62,bpm=140,tail=.2);cue('11c',T(107,.8),EN(11),'hush',55,m,74,-1,tail=.6)
cue('12',S[12],T(114),'sneak',53,m,120,tail=.1);cue('12b',T(114),T(116),'rush',55,m,150,tail=.1);cue('12c',T(116),T(119),'funny',55,bpm=114,tail=.05);cue('12d',T(122),EN(12),'folk',60,bpm=84,g=-1,tail=1);cue('13',S[13],T(133),'uke',64,bpm=122);cue('13b',T(133),EN(13),'funny',53,m,104)
cue('14',S[14],T(142),'bossa',62,bpm=108);cue('14b',T(142),T(145),'sneak',57,m,118,tail=.03);cue('14c',T(146),EN(14),'funny',55,bpm=104,g=-1);cue('15',S[15],T(153),'piano',60,bpm=78,g=-1,tail=.2);cue('15b',T(153),T(155),'rush',55,m,138,tail=.3);cue('15c',T(155),EN(15),'bossa',60,bpm=96,g=-1)
cue('16',S[16],T(165),'sneak',55,m,122,tail=.1);cue('16b',T(165),EN(16),'show',58,bpm=122);cue('17',S[17],T(175),'uke',65,bpm=130,tail=.1);cue('17b',T(175),T(180),'show',60,bpm=140,tail=.1);cue('17c',T(180),T(183),'epic',55,m,112,tail=.1);cue('17d',T(183),T(184),'chaos',57,m,156,tail=.1);cue('17e',T(184),T(188),'funny',58,bpm=116,tail=.2);cue('17f',T(189),T(194),'uke',60,bpm=112,tail=.2);cue('17g',T(197),T(198),'funny',53,bpm=108,tail=.05)
cue('18',S[18],T(201),'sneak',57,m,120);cue('18b',T(203),T(209),'hush',55,m,72,tail=.2);cue('18c',T(210),T(211),'epic',57,m,124,tail=.4);cue('18d',T(212),EN(18),'sneak',55,m,108,-1);cue('19',S[19],T(217),'sneak',58,m,126,tail=.05);cue('19b',T(217),T(219),'chaos',60,bpm=150,tail=.1);cue('19c',T(219),T(221),'sneak',53,m,112);cue('19d',T(221),EN(19),'folk',62,bpm=92,g=-1,tail=.6)
cue('20',S[20],EN(20),'piano',57,bpm=70,g=-1,tail=1);cue('21',S[21],EN(21),'warm',60,bpm=84,g=-1,tail=.3)
cue('22',S[22],T(246),'chaos',55,m,152,tail=.05);cue('22b',T(247),T(254),'hush',53,m,66,tail=.2);cue('22c',T(254),EN(22),'epic',57,m,120,1,tail=.05);cue('23',T(256),T(267),'rush',57,m,136,tail=.3);cue('23b',T(269),EN(23),'rush',58,m,146,tail=.2);cue('24',S[24],T(279),'hush',57,m,72,tail=.1)
cue('25',T(286),T(289),'hush',53,m,66,tail=.8);cue('25b',T(289),T(297),'epic',60,bpm=108,g=.5,mom=True,tail=.6);cue('25c',T(297,.5),EN(25),'piano',60,bpm=72,g=-1,tail=.6)
cue('26',T(303),T(305),'hush',57,m,74,tail=.05);cue('26b',T(305,.5),T(307),'epic',60,bpm=104,g=.5,mom=True,tail=.8);cue('26c',T(307),T(314),'warm',60,bpm=78,g=-.5,tail=.5);cue('26d',T(314),EN(26),'uke',62,bpm=116,g=-1)
cue('27',S[27],T(323),'show',60,bpm=122);cue('27b',T(323),T(329),'funny',55,bpm=116);cue('27c',T(329),T(333),'uke',62,bpm=124);cue('27d',T(333),A(335,0),'folk',60,bpm=80,g=-1,tail=.3);cue('27e',A(335,0),EN(27),'epic',60,bpm=112,mom=True,tail=.8)
cue('28',S[28],T(338),'sneak',57,m,112,tail=.1);cue('28b',T(339),T(344),'bossa',62,bpm=100,g=-1);cue('28c',T(344),EN(28),'piano',60,bpm=66,g=-1,mom=True,tail=1);cue('29',S[29],EN(29),'uke',65,bpm=122)
cue('30',T(356),T(359),'epic',57,m,116,.5,True,.05);cue('30b',T(361),T(364),'epic',60,bpm=112,g=.5,mom=True,tail=.5);cue('30c',T(364),T(366),'warm',60,bpm=76,g=-.5,mom=True,tail=.4);cue('30d',T(366),EN(30),'funny',55,bpm=110);cue('31',S[31],T(371),'uke',60,bpm=112,g=-1);cue('31b',T(371),T(374),'sneak',55,m,104,-1,tail=.3);cue('32',T(375,0,2.5),END-.7,'warm',60,bpm=84,g=-.5,mom=True,tail=.65)
put(T(375,0,3.15),pop(520),-15,.2,'반창고');put(T(375,0,3.95),pop(680),-15,.25,'반창고')
bgm=np.zeros((N,2),np.float32);QUIET=('02b','10b','11c','12d','15','18b','19d','20','21','22b','24','25','25c','26','26c','27d','28c','30c')
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(3) as ex: XS=list(ex.map(lambda q:q[4].render(),Q))
for (nm,a,b,g,_,tl),x in zip(Q,XS):
    n=int((b-a)*SR);tail=int(tl*SR);x=x[:n+tail].copy();x*=10**(((-26.5 if nm in QUIET else -24.5)+g)/20)/(np.sqrt((x[:n]**2).mean())+1e-9);k=max(1,min(tail,len(x)));x[-k:]*=np.linspace(1,0,k)[:,None]**1.5;i=int(a*SR);x=x[:N-i];bgm[i:i+len(x)]+=x
v=np.sqrt(np.convolve(voice[::48]**2,np.ones(60)/60,'same'));on=(v>.012).astype(float);dk=np.zeros(len(on));z=0
for i,o in enumerate(on): z+=(o-z)*(1/50 if o>z else 1/320);dk[i]=z
dk=np.interp(np.arange(N),np.arange(len(dk))*48,dk).astype(np.float32)[:,None]
md=sosfiltfilt(butter(1,[1200,4200],'band',fs=SR,output='sos'),bgm,axis=0).astype(np.float32);bgm=(bgm-.45*md*dk)*10**(-9*dk/20);fx*=10**(-3.5*dk/20)
mix=np.stack([voice,voice],1)+bgm+fx;w=O/'mix.wav';(O/'fx_log.json').write_text(json.dumps(LOG,ensure_ascii=False))
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',w],input=mix.astype(np.float32).tobytes(),check=True)
r=subprocess.run(['ffmpeg','-i',w,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;L=float(r[r.rindex('I:')+2:].split()[0]);rm=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1)
print('길이',round(END,1),'섞은 크기',L,'효과음',len(LOG),'음악',len(Q),'목소리/음악/효과음',rm(voice),rm(bgm),rm(fx))
f=O/'소리없음.mp4'
if '--test' not in sys.argv and f.exists():
    o=O/f'초능력_{LG}.mp4';subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14.5-L:.2f}dB,alimiter=limit=0.79:level=false:attack=3:release=80,apad','-t',str(ENDX),'-ar','48000','-c:a','aac','-b:a','256k','-movflags','+faststart',o],check=True);print(o)
