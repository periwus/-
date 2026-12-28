# 공룡알 편: 목소리 + 효과음 + 배경 음악 -> 완성/소리_{ko|ja}.wav, 완성/소리없음_{말}.mp4 가 있으면 붙인다
# 쓰는 법: node 그림/소리자리.js ko 다음에 python3 소리.py ko [--test]   자리는 (줄 번호, 그 줄 말의 몇 할, 더한 초) 라서 목소리가 바뀌어도 저절로 맞는다
import json,re,subprocess,pathlib,sys,numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt
B=pathlib.Path(__file__).resolve().parent;H=B.parent/'cut3d';sys.path.insert(0,str(H));import music as M
LG=sys.argv[1];O=B/'완성';O.mkdir(exist_ok=True);SR=48000;rng=np.random.default_rng(4)
SC=json.loads((B/f'그림/시간표_{LG}.js').read_text(encoding='utf8').split('=',1)[1].rstrip().rstrip(';'));ST={s['no']:s['start'] for s in SC};END=ENDX=SC[-1]['start']+SC[-1]['dur'];LN={x['n']:(s['start']+x['t'],x['v']) for s in SC for x in s['lines']};NX={a['no']:b['start'] for a,b in zip(SC,SC[1:])};EN=lambda n:NX.get(n,END)  # 다음 장면은 번호가 아니라 이야기 차례로 찾는다
T=lambda n,f=0,s=0:LN[n][0]+f*LN[n][1]+s
W=lambda t:t;N=int(ENDX*SR);A3=(H/'sam_sound.py').read_text(encoding='utf8');S0=(H/'sound.py').read_text(encoding='utf8');cut=lambda s,a,b:s[s.index(a):s.index(b,s.index(a))]
exec(cut(S0,'# ---------- 소리 재료','FZ=['),globals())
# ---------- 목소리 ----------
voice=np.zeros(N,np.float32);vf=B/f'음성/{LG}.json'
if vf.exists():
    V=json.loads(vf.read_text(encoding='utf8'));pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',B/f'음성/{LG}_tight.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32);mid=np.median([v['lv'] for v in V.values() if v['lv'] is not None])
    CHO=set()  # 사내들이 한꺼번에 말하는 줄: 높낮이와 때를 조금씩 바꿔 여러 사람처럼 겹친다
    for n,v in V.items():
        n=int(n);c=pcm[int(v['src'][0]*SR):int(v['src'][1]*SR)].copy()
        if v['lv'] is not None:c*=10**(np.clip((mid-v['lv'])*.7,-5,5)/20)
        if n in CHO:
            y=c*.75
            for k,(r,d,g) in enumerate(((.89,.02,.5),(.94,.045,.45),(1.06,.03,.4),(.84,.06,.4),(1.0,.075,.35))):
                z=np.interp(np.arange(0,len(c)-1,r),np.arange(len(c)),c).astype(np.float32);z=np.interp(np.linspace(0,len(z)-1,len(c)),np.arange(len(z)),z) if abs(r-1)<.02 else z
                z=np.concatenate([np.zeros(int(d*SR),np.float32),z*g]);m=max(len(y),len(z));y=np.pad(y,(0,m-len(y)))+np.pad(z,(0,m-len(z)))
            c=y.astype(np.float32)
        i=int(T(n)*SR);c=c[:N-i];voice[i:i+len(c)]+=c
    e=np.sqrt(np.convolve(voice[::48]**2,np.ones(400)/400,'same'));voice*=10**(-19/20)/np.sqrt((e[e>.01]**2).mean())
else: print('목소리 파일이 아직 없어 음악과 효과음만 만든다')
exec(cut(A3,'def boing(','# ---------- 어디에'),globals())
def glove(): return .6*np.pad(slide(.22,500,2600),(0,int(.03*SR)))+np.pad(clap()[:int(.12*SR)],(int(.13*SR),0))  # 고무장갑 착
def shovel(): return np.concatenate([slide(.3,900,5200)*.8,thud(120,.05)[:int(.2*SR)]])
def sob(d=1.6): t=tt(d);x=np.zeros(len(t));return sum(np.roll(flt(np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.08*np.sin(2*np.pi*5.5*t+f))*(1-.12*t/d))/SR)),'band',[350,1400]),int(k*.09*SR)) for k,f in enumerate((130,155,98,175,117)))*np.sin(np.pi*t/d)**.5*(1+.35*np.sin(2*np.pi*4*t))
def glug(): return np.concatenate([pop(300)*.7,pop(360)*.6,pop(420)*.5])
def drop(): return sweep(.09,900,1500)*env(.09,.002,.025)
def beans(): return sum(np.pad(pop(rng.uniform(900,2000))[:int(.05*SR)]*rng.uniform(.2,.7),(int(k*SR),int((.75-k)*SR))) for k in np.sort(rng.uniform(0,.7,26)))
def ringv(d=1.1): return buzz(d)*.35+np.pad(np.concatenate([I['ring'].mean(1)[:int(min(d,2.1)*SR)]]),(0,max(0,int(d*SR)-len(I['ring'][:int(min(d,2.1)*SR)]))))[:int(d*SR)]
def tone(): t=tt(1.0);return (np.sin(2*np.pi*440*t)+np.sin(2*np.pi*480*t))*np.minimum(np.minimum(t/.02,(1-t)/.03),1)  # 신호 가는 소리
# ---------- 화면이 알려 준 시각 ----------
EV=json.loads((B/f'음성/자리_{LG}.json').read_text());POPS={}
for l in (B/'대본.txt').read_text(encoding='utf8').split('\n'):
    if l and l[0] not in '#@': POPS[len(POPS)+1]=l.split('|')[5].strip()
AT={(l,c):ST[int(s)]+t for s,e in EV.items() for t,l,c,_ in e['shots'] if c>=0};A=lambda n,k,s=0:AT[(n,k)]+s;CT={}
for s,e in EV.items():
    for t,l,c,_ in e['shots']: CT.setdefault(l,[]).append(ST[int(s)]+t)
for n in ST:
    if ST[n]>0: put(ST[n]+.12,pop(620),-20,0,'제목');put(ST[n],whoosh(.3),-24,0,'장 넘김')
for i,((n,k),t) in enumerate(sorted(AT.items())): put(t-.07,whoosh(.32),-21,(-.45,.45)[i%2],'움직임 컷')
for s,e in EV.items():
    for j,(t,l,c,st) in enumerate(e['shots']):
        if j and c<0: put(ST[int(s)]+t-.05,whoosh(.24),-29 if st==e['shots'][j-1][3] else -26,(-.3,.3)[j%2],'컷')
    for t,am in e['hits']: k=min(am/.12,1);put(ST[int(s)]+t,thud(110-60*k,.05+.16*k),-20+10*k,0,'화면 쿵')
exec(cut(A3,'def many(',"for s,e in EV.items():\n    for t,l,_ in e['pops']"),globals())
def growll(d=1.6,f=70): t=tt(d);y=flt(np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.25*np.sin(np.pi*t/d))+6*np.sin(2*np.pi*23*t))/SR)),'band',[60,1500])*1.0+flt(nz(d),'band',[120,2600])*.8;return y*np.minimum(t/.06,1)*np.minimum((d-t)/(d*.45),1)*(1+.4*np.sin(2*np.pi*27*t))  # 크앙
def chirp(k=1.0): t=tt(.12);f=k*(3100+1500*np.sin(np.pi*t/.12));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.12)**1.5
def tweet(k=1.0,n=2): return np.concatenate([np.concatenate([chirp(k*(1+.06*i)),np.zeros(int(.05*SR))]) for i in range(n)])
def yawn(d=1.1): return flt(nz(d),'band',[250,1500])*np.sin(np.pi*tt(d)/d)**2+.5*sweep(d,240,130)*np.sin(np.pi*tt(d)/d)**2
def bang(): return crack(.18)+np.pad(thud(120,.12)[:int(.18*SR)],(0,max(0,int(.18*SR)-int(.18*SR))))[:int(.18*SR)]
def zip_(): return np.concatenate([click()*.6 for _ in range(9)])
def boink(): return pop(700)*1.0
def grow(): return up(.5,140,420)
def boot(t,n=6,g=.12,db=-20,f=230): [put(t+i*g,thud(f,.03),db,(-.25,.25)[i%2],'발소리') for i in range(n)]
SELF={'되감기','정적','두 배!','쿨쿨','드르렁','딩동','두근두근','×128','하나','둘','깜짝!','zzz','꼬르륵','쨍','안경까지 5일','안경까지 1일','안경 0일','5분만','피곤','2위','1위: ?','1위','정답!','되감기','셋?','20년 뒤'}  # 줄에서 따로 넣는 소리
Z2={'엥?':(lambda:pop(640),-16),'뜨끔':(lambda:down(.25,900,500),-18),'헐':(lambda:pop(300),-16),'헉':(lambda:pop(280),-16),'알?':(lambda:pop(520),-15),'절반?':(lambda:pop(760),-16),'살금':(lambda:steps(3,.2,240),-22),'규칙 2개':(lambda:I['ear'],-20),'이름: 멍구':(lambda:I['tada'],-20),'하필':(lambda:pop(330),-16),'거래':(lambda:I['ear'],-18),'아놔':(lambda:I['trom'][:int(.7*SR)],-25),'큰일':(lambda:pop(280),-15),'두둥':(lambda:dum(),-14),'수상함':(lambda:I['harp'],-23),'아직':(lambda:pop(420),-18),'어?':(lambda:pop(640),-16),'두 배':(lambda:dum(),-14),'아':(lambda:I['ear'],-22),'아니요':(lambda:buzz(.35),-20),'멍구':(lambda:pop(620),-16),'쉿':(lambda:slide(.35,2500,7000),-26),'ㅠㅠ':(lambda:down(.5,620,300),-23)}
for s,e in EV.items():
    for t,l in e['pops']:
        w=POPS[l]
        if w in SELF: continue
        if w in Z2: put(ST[int(s)]+t,Z2[w][0](),Z2[w][1],0,w)
        else: word(w,ST[int(s)]+t,l)
# ---------- 줄마다 손으로 넣는 소리 ----------
room=lambda a,b,db=-47:bed(a,b,flt(nz(b-a+.2),'band',[200,900]),db,'방',.2,.2)
birdsong=lambda a,b,db=-31:[put(t,tweet(rng.uniform(.8,1.15),int(rng.integers(1,4))),db+rng.uniform(-4,2),rng.uniform(-.7,.7),'참새들') for t in np.arange(a+.2,b-.4,.62)]
air=lambda a,b,db=-43:bed(a,b,wind(b-a+.2),db,'바람',.3,.3)
halve=lambda t,n=1,db=-10:[put(t+i*.1,pop(620+90*i),db,0,'뿅') for i in range(n)]
# 1 이불 속
put(T(1,.1),growl(.9),-22,0,'꾸르륵');put(T(1,1),thud(80,.12),-15,0,'');[put(T(2,.3+.4*i),thud(210,.04),-17,(-.2,.2)[i],'슬리퍼') for i in(0,1)];[put(T(3,.3,i*.12),click(),-13,.1,'문고리') for i in range(4)];put(T(4,.35),whoosh(.3),-16,0,'꼬리');[put(T(5,.5+.2*i),thud(520,.03),-17,.3,'톡톡') for i in range(3)];put(T(6,.4),yawn(1.3),-15,0,'하아암');put(T(7,.1),dum(),-11,0,'두 배');put(T(8,.05),clap()*.6,-22,0,'뺨')
D1=A(8,0);put(D1,snore(1.5),-12,0,'드르렁');put(D1+.3,grow(),-16,0,'커진다');put(A(8,1,.3),creak(.6),-17,0,'천장')
put(T(9,.85),thud(50,.25),-10,0,'하나');put(T(10,.02),crack(.7),-8,0,'우지끈');put(T(10,.12),crash(),-9,0,'침대')
# 2 골목
put(T(11,.0),rew(1.3),-16,0,'되감기');air(T(12),EN(2),-44);put(T(12,.45),pop(640),-17,0,'부장님');put(T(13,.4),pop(480),-20,0,'');put(T(14,.3),tweet(1,2),-18,.1,'짹');[put(T(15,.35+.15*i),whoosh(.2),-19,(-.3,.3)[i%2],'훠이') for i in range(3)];put(T(15,.6),flap(8),-15,.2,'파닥');put(T(16,.55),whoosh(.35),-13,0,'');put(T(16,.72),thud(90,.18),-7,0,'뻥');put(T(16,.75),dang(330,1.2),-15,0,'댕');put(T(17,.3),boing(.4,300),-19,0,'깡총')
put(T(18,.35),dum(),-14,0,'알');put(T(19,.6),I['ear'],-22,0,'');put(T(20,.1),growl(1.0),-19,0,'꼬르륵');put(T(20,.6),I['harp'],-22,0,'계란말이')
# 3 부엌
room(ST[3],EN(3));put(T(21,.35),dang(260,.9),-13,0,'프라이팬');[put(T(22,f),thud(480,.05),-12,0,'톡') for f in(.03,.72,.85)];put(T(23,.05),thud(520,.05),-11,0,'톡');put(T(23,.05,.25),thud(520,.05),-13,0,'톡')
put(A(23,0),crack(.6),-9,0,'쩍');put(A(23,1),pop(560),-9,0,'쏙');put(A(23,1,.15),I['harp'],-19,0,'뾰로롱');put(T(25,.6),thud(95,.16),-9,0,'박치기');put(T(26,.1),dang(784,.8),-20,-.1,'띵');put(T(26,.25),dang(880,.8),-20,.1,'띵');put(T(27,0),creak(.35),-18,.2,'벌컥');put(T(27,.05),thud(110,.1),-14,.2,'문');put(T(28,.75),pop(780),-8,0,'뿅');put(T(29,.12),dang(700,.35),-17,0,'덮기');boot(T(29,.5),9,.11,-18,420);put(T(30,.7),dang(2300,.7),-13,0,'쨍');put(T(30,.72),crack(.3),-14,0,'안경');put(T(31,.3),flt(nz(.5),'band',[200,1200])*np.sin(np.pi*tt(.5)/.5),-24,0,'뿌우');[put(T(32,.5+.14*i),thud(140,.06),-17,0,'톡톡') for i in range(2)];put(T(33,.6),slide(.4,1500,5000),-20,0,'동그라미');[put(T(34,.4,.25*i),tick(1800),-19,0,'째깍') for i in range(4)]
# 4 강아지
room(ST[4],EN(4));put(T(35,.1),snore(.9),-22,0,'쿨');put(T(36,.5),broom(.35),-18,0,'연필');put(T(37,.18),up(.4,220,560),-15,-.3,'두 배');put(T(37,.7),pop(780),-10,.3,'절반');put(T(38,0,.05),I['gong'],-20,0,'어흥');put(T(38,.4),pop(760),-10,0,'뿅');[put(T(39,.1+.2*i),(up(.18,250,500) if i%2 else pop(760)),-17,0,'커졌다 작아졌다') for i in range(4)];put(T(40,.55),creak(.3),-17,.2,'문');put(T(40,.62),thud(100,.13),-12,.2,'벌컥');put(CT[41][0]+.05,flt(nz(.6),'band',[200,1200])*np.sin(np.pi*tt(.6)/.6),-24,0,'뿌우');[put(T(42,.25+.22*i),clap()*.8,-13,(-.3,.3)[i%2],'찰싹') for i in range(3)];[put(T(43,.3+.15*i),squeak(900)[:int(.14*SR)],-24,0,'뽀득') for i in range(3)];put(T(45,.4),click(),-14,0,'발톱');put(T(46,.2),drop(),-15,0,'땀');[put(T(47,.55+.1*i),flute(f,.22),-25,0,'흥얼') for i,f in enumerate((1047,1319,1568,1319))];boot(T(48,.4),8,.09,-17,260)
# 5 산책
put(T(49,.2),crickets(.8),-32,0,'휑');birdsong(CT[50][0],T(55),-36);[put(T(50,.1+.18*i),flute(f,.26),-24,-.1,'흥얼') for i,f in enumerate((1047,1175,1319,1568))];put(A(50,0,.2),growl(.5),-19,.3,'으르렁');[put(A(50,0,.75+.42*i),thud(170-10*i,.06),-13,(-.5,0,.5,.2)[i%4],'벌러덩') for i in range(4)];[put(A(50,0,.85+.42*i),squeak(1500+100*i),-22,(-.5,0,.5,.2)[i%4],'깽') for i in range(4)];put(A(50,1,.7),slide(.7,400,1800),-18,0,'뼈다귀');put(A(50,1,1.6),dang(900,.3),-22,0,'');put(A(50,2,.7),creak(.35),-23,0,'꾸벅');put(A(50,2,1.1),dang(180,.8),-20,0,'전봇대');put(T(51,.55),thud(220,.06),-14,0,'붕어빵 툭');put(T(52,.7),dang(2093,.7),-18,0,'반짝');[put(T(53,.5+.14*i),squeak(700)[:int(.12*SR)],-25,0,'눈 비비기') for i in range(3)];boot(T(54,.4),5,.24,-21,130);put(T(55,.45),I['bell'],-15,0,'딩동');put(T(55,.1),crickets(1.2),-34,0,'밤');[put(T(56,.3+.18*i),thud(65,.13),-15,0,'쿵쿵') for i in(0,1)];put(T(58,.75),creak(.35),-19,0,'문');put(T(58,1),click(),-11,0,'철컥')
# 6 가방
[put(T(59,.45+.13*i),broom(.2),-18,(-.4,.4)[i%2],'쓱싹') for i in range(4)];bed(CT[60][0],T(62,1),crowd(T(62,1)-CT[60][0]+.1),-39,'학교 앞',.3,.3);put(T(60,.5),zip_(),-18,0,'지퍼');[put(T(61,.35+.12*i),flt(nz(.12),'band',[500,3500])*env(.12,.01,.05),-19,0,'꿈틀') for i in range(5)];put(T(62,.5),thud(180,.05),-18,0,'토닥');room(CT[63][0],EN(6));put(T(63,.1),flap(2),-22,0,'책');put(T(65,.4),pop(500),-13,0,'척');put(T(66,.3),clap()*.7,-13,0,'악수')
LUL=(784,659,587,659,523,587,494,523);[put(T(67,.2)+i*.42,dang(f,1.0),-27,(-.3,.3)[i%2],'자장가') for i,f in enumerate(LUL)];[put(T(68,.1+.12*i),pop(420+40*i),-22,(-.4,.4)[i%2],'글자') for i in range(7)];[put(T(69,.1+.075*i),thud(240-10*i,.05),-16,(-.6,.6)[i%2]*(1-i/12),'콕') for i in range(11)];put(T(70,.05),up(.25,500,1800),-17,0,'번쩍')
put(A(70,0,0),snore(1.4),-12,0,'드르렁');[put(A(70,0,.25+.11*i),click(),-13+i*.4,(-.2,.2)[i%2],'지퍼 터짐') for i in range(11)];put(A(70,1,.0),grow(),-13,0,'부푼다');put(A(70,1,.1),snore(1.4),-13,0,'드르렁');[put(A(70,1,.4+.2*i),creak(.3),-17,(-.4,0,.4)[i],'책상') for i in range(3)];[put(T(71,f),thud(75,.14),-11,0,'수학') for f in(.5,.8)];put(A(71,0,0),snore(1.5),-10,0,'또 드르렁');put(A(71,0,.3),grow(),-13,0,'');put(A(71,0,1.25),dang(1400,.5),-15,.2,'형광등')
# 7 멍
room(ST[7],EN(7));put(T(72,.0),snap(),-10,0,'분필');put(T(73,1),crickets(.7),-31,0,'정적');put(T(74,.6),up(.4,300,700),-20,0,'까치발');[put(T(75,.4+.15*i),thud(130,.08),-15,0,'통통') for i in range(3)];[put(T(76,.4,.3*i),heart(),-13,0,'두근') for i in range(4)];put(T(76,.95),drop(),-15,0,'꿀꺽')
put(A(76,0,0),growll(2.6,62),-5,0,'크아아앙');put(A(76,0,.05),I['gong'],-15,0,'');[put(A(76,0,.15+.12*i),flap(3),-18,(-.6,.6)[i%2],'공책') for i in range(6)];put(A(76,0,.4),crash(),-17,.3,'창문');put(A(76,1,.0),wind(1.1),-16,0,'바람');put(T(77,.6),slide(.4,500,2500),-19,0,'목도리');put(T(77,1),sneeze(),-21,0,'훌쩍');put(T(79,.05),I['gong'],-22,0,'어흥');put(T(79,.9),crickets(.7),-31,0,'');put(T(80,.75),yawn(.9),-16,0,'하아');[put(T(81,.25+.055*i),thud(700,.02),-17,(-.2,.2)[i%2],'또각') for i in range(9)];put(T(82,.45),dang(2093,.9),-14,0,'안경 번쩍');put(T(82,.45),dum(),-14,0,'');put(T(83,.55),freeze(),-20,0,'숨');[put(T(83,.1,.5*i),tick(1500),-22,0,'초침') for i in range(2)]
halve(A(83,0,.25));halve(A(83,1,.15),2);put(A(83,1,.5),boing(.35,300),-19,0,'귀 빼꼼');[put(T(84,.2,.5*i),heart(),-17,0,'콩닥') for i in range(4)];put(T(85,.35),dum(),-15,0,'물음표');put(T(86,.55),down(.7,500,220),-23,0,'피곤')
# 8 급식실
bed(ST[8],CT[91][0],crowd(CT[91][0]-ST[8]+.1),-40,'급식실',.3,.3);put(T(87,.55),sob(1.1),-19,0,'훌쩍');put(T(88,.1),bite(),-14,0,'바삭');put(T(89,.65),flap(4),-17,0,'책장');put(T(90,.5),bite(),-14,0,'바삭');put(T(90,.8),sob(1.4),-15,.1,'엉엉');[put(T(91,.4,.13*i),thud(900,.02),-14,.2,'콕콕콕') for i in range(8)];put(T(92,.45),whoosh(.35),-14,0,'꼬리');put(T(92,.6),thud(110,.13),-8,0,'빠악');put(T(92,.62),up(1.2,400,2400),-20,0,'하늘로');air(CT[93][0],EN(8),-31)
# 9 금요일 밤
bed(ST[9],EN(9),crickets(EN(9)-ST[9]+.2),-46,'밤',.3,.3);[put(T(94,.4,.25*i),tick(1800),-20,0,'째깍') for i in range(4)];put(T(95,.4),creak(.5),-18,0,'꾸욱');put(A(95,0,.1),I['gong'],-16,0,'가면');put(A(95,0,.25),dum(),-17,0,'');put(A(95,1,.65),bang(),-8,0,'빵');put(A(95,1,.68),clap(),-10,0,'');put(A(95,2,.2),slide(.25,1500,6000),-18,0,'받아쓰기');put(A(95,2,.6),I['trom'][:int(.8*SR)],-24,0,'빵점');[put(A(95,3,.1+.24*i),slurp(.22),-14,(-.2,.2)[i%2],'할짝') for i in range(5)];put(T(96,.5),drop(),-18,0,'침');put(T(97,.4),dang(1175,.7),-22,0,'띵');put(T(99,.5),flt(nz(.5),'band',[800,4000])*np.sin(np.pi*tt(.5)/.5),-24,0,'바스락');[put(T(100,.35)+i*1.0,snore(1.1),-22,0,'쿨쿨') for i in range(2)];put(T(100,.8),grow(),-21,0,'')
# 10 둘
room(ST[10],T(105));put(T(101,.1),I['bell'],-27,0,'아침');[put(CT[102][0]+.05+.09*i,dang(1900,.12),-21,0,'따르릉') for i in range(10)];put(T(102,.62),click(),-9,0,'딸깍');put(T(103,0,.05),thud(45,.3),-7,0,'둘');put(T(103,.4),click(),-12,0,'문고리');put(T(104,.5),snore(1.3),-14,0,'드르렁');put(T(105,.55),dang(2093,.9),-13,0,'번쩍');put(CT[106][-1]+.1,creak(.35),-17,0,'창문');put(CT[106][-1]+.55,pop(420),-9,0,'뽕');put(CT[106][-1]+1.0,thud(80,.13),-13,0,'사뿐')
boot(A(106,0),16,.16,-15,95);put(A(106,0,.2),whoosh(.9),-16,0,'');boot(A(106,1),16,.16,-15,95);put(A(106,1,.3),dang(700,.4),-19,-.3,'빨랫줄');put(A(106,1,.8),flap(5),-16,.3,'빨래');put(A(106,1,1.4),crash(),-15,0,'천막');[put(A(106,1,1.7+.1*i),pop(380+30*i),-20,(-.4,.4)[i%2],'붕어빵') for i in range(6)];boot(A(106,2),16,.16,-18,95);put(A(106,2,.1),flap(14),-14,.2,'참새');[put(A(106,2,.5+.5*i),tweet(1.2,3),-16,.2,'짹짹') for i in range(3)];bed(T(107),T(107,1),simmer(T(107,1)-T(107)+.1),-32,'물 주기',.1,.1)
# 11 운동장
air(ST[11],A(115,0),-37);put(T(109,.45),pop(500),-13,0,'척');put(T(110,.05),flap(8),-16,.2,'파닥');put(A(110,0,.3),tweet(1,1),-10,0,'짹');put(A(110,1,.35),tweet(.55,1),-9,0,'멍구 짹');put(A(110,2,.4),I['harp'],-22,0,'이마');put(T(111,1),crickets(.4),-33,0,'');put(T(112,.6),down(1.0,520,300),-27,0,'스르르');[put(T(113,.1),snore(.6),-26,.2,'쿨')];put(T(114,.3),flap(4),-17,0,'책장');put(T(115,.6),drop(),-14,0,'꿀꺽')
S7=[A(115,0,a) for a in(.7,1.5,2.3)]+[A(115,1,a) for a in(.1,.62,1.12,1.6,2.08,2.56)]+[A(115,2,.5)]
for i,t in enumerate(S7): put(t-.05,snore(.9 if i<3 else .55),-15+i*.7,(-.2,.2)[i%2],'드르렁');put(t,up(.35,140+10*i,420-20*i),-17+i*.5,0,'두 배');put(t+.02,thud(110-7*i,.08+.02*i),-16+i*.9,0,'쿵')
bed(A(115,1),A(115,2,2.0),rumble(A(115,2,2.0)-A(115,1)+.1,80),-24,'땅 울림',.6,.4);put(A(115,2,.55),crash(),-13,0,'');put(T(116,.55),dum(),-9,0,'×128');put(T(116,.55),I['gong'],-12,0,'');put(T(117,.4),dang(1175,.8),-15,0,'정답');put(T(118,.3),rumble(2.0,60),-20,0,'웅장');put(T(118,.75),I['choir'],-20,0,'')
# 12 기억나요
put(CT[119][-1]-.35,whoosh(.6),-15,0,'눈 속으로');put(CT[119][-1],rew(1.0),-17,0,'되감기');put(T(120,.5),I['harp'],-23,0,'포근');put(T(121,.35),flap(7),-18,.2,'파닥');put(CT[121][-1]+.75,thud(70,.25),-7,0,'뻥');[put(T(122,.1,.09*i),thud(260,.02),-21,(-.2,.2)[i%2],'덜덜') for i in range(14)]
put(A(122,0),growll(3.2,46),-3,0,'크아아아아앙');put(A(122,0,.05),I['gong'],-13,0,'');bed(A(122,0),A(122,1,1.4),wind(3.1),-19,'모래바람',.1,.4);bed(A(122,0),A(122,1,1.4),rumble(3.1,60),-22,'',.1,.4);[put(T(123,.4,.1*i),thud(700,.015),-24,0,'떨리는 분필') for i in range(8)];put(T(124,.5),creak(.4),-20,0,'갸웃');put(T(124,.72),pop(780),-9,.1,'뿅');[put(CT[125][0]+.3+.48*i,thud(200,.06),-19+1.6*i,(-.1,.1)[i%2],'탁') for i in range(6)];put(T(126,.35),I['tada'],-17,0,'엄마다')
# 13 셋 셀 때까지
air(ST[13],T(139),-42);put(T(127,.45),dang(2093,.8),-17,0,'안경');[put(T(128,.1,.42*i),slide(.3,900,4000),-20,(.3,-.3)[i%2],'지난 장면') for i in range(4)];put(T(129,.4),creak(.3),-23,0,'꾸벅');put(T(130,.62),whoosh(.4),-12,0,'');put(T(130,.68),thud(60,.2),-8,0,'뻥');put(T(131,.0),creak(.9),-18,0,'끼익');boot(T(132,.1),5,.16,-20,200);put(T(133,.35),thud(190,.07),-11,0,'탁');put(T(134,1),crickets(.6),-30,0,'정적');put(T(135,.25),growll(.8,60),-11,0,'크앙?');put(T(136,.25),dum(),-13,0,'그림자');put(T(137,.05),I['roll'],-18,0,'두구두구');put(T(137,.72),crash(),-10,0,'쾅')
put(T(139,.05),thud(42,.35),-6,0,'하나');put(T(139,.1),freeze(),-14,0,'언다');put(T(140,.15),thud(170,.05),-13,0,'척');put(T(141,.05),thud(38,.4),-4,0,'둘');put(T(141,.1),I['gong'],-13,0,'물결')
for i,a in enumerate((.15,.45,.75,1.05,1.35,1.65,1.9)): put(A(141,0,a),pop(300+75*i),-7,0,'뿅');put(A(141,0,a),down(.2,900-60*i,300),-20,0,'')
[put(A(141,1,a),pop(600+90*i),-10,.2,'뿅') for i,a in enumerate((.2,.65,1.1))];put(A(141,2,.8),thud(90,.14),-11,0,'무릎');put(T(142,.4),whoosh(.25),-14,0,'');put(T(142,.45),thud(170,.06),-11,0,'척');put(T(143,.45),tweet(1,2),-14,-.1,'짹');put(T(143,.8),tweet(1.35,2),-14,.2,'짹');air(CT[144][0],T(145),-34);[put(CT[145][0]+.1+.3*i,pop(420+30*i),-22,(-.3,.3)[i%2],'끄덕') for i in range(7)]
put(A(145,0,-.3),down(.75,2200,300),-20,0,'떨어진다');[put(A(145,0,.45+.55*i),thud(150+15*i,.07),-9-4*i,.1*i,'통') for i in range(3)]
# 14 옛날
air(ST[14],CT[147][0],-42);put(T(146,.3),flap(4),-17,0,'책장');put(CT[147][0],I['harp'],-19,0,'책 속으로');put(T(147,.35),down(3.0,1800,160),-19,.2,'슈우우');bed(T(147,.3),T(148,0,1.0),fire(1)*0+flt(nz(1.0),'band',[200,1800]),-32,'불길',.8,.05);put(T(148,0,1.0),crash(),-5,0,'쿵');put(T(148,0,1.0),thud(36,.5),-6,0,'');[put(T(148,0,1.35+.11*i),pop(480+rng.uniform(0,420)),-9,(-.6,.6)[i%2]*rng.uniform(.3,1),'뿅') for i in range(9)];[put(T(148,0,2.4+.07*i),pop(700+rng.uniform(0,400)),-19,rng.uniform(-.8,.8),'먼 뿅') for i in range(10)]
[put(A(148,0,.45+.24*i),tweet(rng.uniform(.8,1.3),int(rng.integers(1,3))),-16,(-.5,0,.5)[i%3],'짹') for i in range(6)];bed(CT[149][0],CT[150][0],wind(CT[150][0]-CT[149][0]+.1),-30,'찬 바람',.3,.3);put(T(150,.6),tweet(1.35,1),-22,0,'');[put(CT[151][0]+(T(151,1,.6)-CT[151][0])*i/5+.02,dang(f,1.6),-24,(-.3,.3)[i%2],'밤') for i,f in enumerate((523,587,659,784,1047))];put(T(152,.6),snore(.7),-26,0,'쿨');put(T(153,.33),up(.25,400,1600),-14,0,'번쩍');put(T(154,.1),I['gong'],-19,0,'어흥');put(T(154,.6),flap(10),-14,.1,'파닥');put(T(154,.6),tweet(1.2,4),-15,.1,'짹짹')
# 15 이십 년 뒤
birdsong(ST[15],T(157),-27);[put(T(156,f),pop(520+120*i),-14,0,'하나 둘') for i,f in enumerate((.44,.64))];put(T(156,.8),tweet(1.35,2),-15,0,'짹');put(T(157,0),slide(.9,300,3500),-14,0,'촤르륵');put(CT[157][-1],I['tada'],-20,0,'20년 뒤');bed(CT[158][0],CT[161][0],printer(1.5)*.3+flt(nz(1.5),'band',[200,900]),-45,'사무실',.2,.2);put(T(158,.45),crickets(.5),-33,0,'정적');put(T(159,.75),slide(.2,900,2600),-23,0,'쓱');put(A(159,0,.05),up(.3,500,900),-20,0,'');put(A(159,0,.35),growll(.7,190),-9,0,'작은 크앙');put(A(159,1,.02),whoosh(.7),-12,0,'콧수염');put(T(160,.35),slide(.2,900,2600),-22,0,'서류');boot(T(160,.75),4,.24,-19,130)
put(T(161,.05),slide(.8,300,1400),-20,0,'커튼');birdsong(T(161,.3),T(162,.3),-29);[put(T(162,.45)+i*1.3,snore(.8)*.7,-27,0,'쿨') for i in range(2)];V4=LN[164][1]
for i,q in enumerate((.45,.62,.8)): put(T(164,q),up(.35,200-30*i,480-60*i),-14+2*i,0,'두 배');put(T(164,q,.03),thud(100-20*i,.12+.05*i),-13+2*i,0,'');put(T(164,q),creak(.4),-17,0,'전깃줄')
put(T(164,.62),flap(9),-17,.3,'날아간다');put(T(164,.8),snore(1.5),-9,0,'드르렁');put(T(164,.85),I['gong'],-15,0,'')
# ---------- 음악 ----------
exec(cut(A3,'R=range;TUNE2','m=M.MIN;S=ST').replace("'sam_'","'dino_'"),globals())
m=M.MIN;S=ST;C0=lambda n,k=0:CT[n][k]
cue('01',0,T(7),'sneak',57,m,126,tail=.05);cue('01b',T(7),T(9),'rush',57,m,142,tail=.05);cue('01c',T(9),T(10),'hush',53,m,72,tail=.03)
cue('02',C0(12),T(14),'uke',62,bpm=112,tail=.1);cue('02b',T(14),T(16,.6),'sneak',57,m,112,-1,tail=.03);cue('02c',T(17),EN(2),'funny',55,bpm=114)
cue('03',S[3],T(23),'uke',60,bpm=120,tail=.05);cue('03b',A(23,1),T(27),'bossa',62,bpm=116,tail=.05);cue('03c',T(27),T(31),'sneak',57,m,132,tail=.05);cue('03d',T(31),EN(3),'funny',58,bpm=112)
cue('04',S[4],T(38),'uke',65,bpm=118,tail=.05);cue('04b',T(39),T(40,.6),'show',60,bpm=132,tail=.03);cue('04c',T(41),T(47),'sneak',55,m,118,tail=.1);cue('04d',T(47),EN(4),'uke',67,bpm=124)
cue('05',S[5],T(50),'hush',57,m,76,tail=.05);cue('05b',T(50),T(51,.5),'show',62,bpm=132,tail=.05);cue('05c',T(52),T(55),'bossa',62,bpm=108,tail=.1);cue('05d',T(55),EN(5),'sneak',55,m,108)
cue('06',S[6],T(63),'uke',62,bpm=122,tail=.05);cue('06b',T(63),T(66),'sneak',57,m,120,tail=.05);cue('06c',T(66),T(67),'show',60,bpm=136,tail=.05);cue('06d',T(67),T(70),'piano',60,bpm=66,tail=.05);cue('06e',T(70),A(71,0),'rush',57,m,146,tail=.05)
cue('07',S[7],T(73),'hush',53,m,70,tail=.03);cue('07b',T(74),T(76),'funny',55,bpm=112,tail=.05);cue('07c',T(76),A(76,0),'sneak',57,m,136,tail=.02);cue('07d',T(77),T(79),'funny',55,bpm=118,tail=.05);cue('07e',T(80),T(82,.45),'sneak',55,m,112,tail=.02);cue('07f',A(83,0),T(86),'epic',55,m,112,tail=.1);cue('07g',T(86),EN(7),'funny',53,bpm=104,g=-1)
cue('08',S[8],T(91),'bossa',62,bpm=108,tail=.05);cue('08b',T(91),T(92),'sneak',57,m,104,tail=.05);cue('08c',T(92),EN(8),'uke',65,bpm=128)
cue('09',S[9],A(95,0),'hush',57,m,72,tail=.05);cue('09b',A(95,0),T(96),'chaos',58,bpm=146,tail=.05);cue('09c',T(96),T(98),'piano',60,bpm=68,tail=.2);cue('09d',T(98),EN(9),'warm',60,bpm=74,tail=.4)
cue('10',S[10],T(103),'uke',60,bpm=104,tail=.02);cue('10b',T(104),T(106),'sneak',57,m,118,tail=.03);cue('10c',T(106),T(107),'chaos',60,bpm=154,tail=.05);cue('10d',T(107),EN(10),'funny',55,bpm=112)
cue('11',S[11],T(110),'uke',60,bpm=108,g=-1,tail=.1);cue('11b',T(110),A(110,0),'hush',60,bpm=74,tail=.05);cue('11c',A(110,2),T(113),'piano',60,bpm=68,tail=.2);cue('11d',T(113),T(115,.7),'sneak',57,m,120,tail=.03);cue('11e',A(115,0),T(116,.5),'epic',55,m,128,1,tail=.05);cue('11f',T(117),T(118),'show',62,bpm=128,tail=.05);cue('11g',T(118),EN(11),'epic',57,bpm=100,tail=.4)
cue('12',CT[119][-1],T(121,.35),'piano',60,bpm=66,tail=.2);cue('12b',T(122),A(122,0),'sneak',53,m,130,tail=.02);cue('12c',T(123),T(125),'funny',55,bpm=108,tail=.05);cue('12d',T(125),T(126,.3),'hush',53,m,84,tail=.03);cue('12e',T(126,.35),EN(12),'show',62,bpm=132)
cue('13',S[13],T(129),'funny',55,bpm=112,tail=.05);cue('13b',T(129),T(131),'bossa',62,bpm=112,tail=.03);cue('13c',T(131),T(134),'sneak',55,m,124,tail=.05);cue('13d',T(136),T(137,.7),'epic',53,m,112,tail=.03);cue('13e',T(138),T(139),'hush',53,m,70,tail=.02);cue('13f',A(141,0),T(142),'chaos',58,bpm=150,tail=.05);cue('13g',T(143),T(145),'uke',62,bpm=108,g=-1,tail=.1);cue('13h',T(145),EN(13),'funny',55,bpm=112)
cue('14',S[14],T(147),'hush',57,m,74,tail=.1);cue('14b',T(147),T(148,0,.95),'epic',55,m,108,tail=.02);cue('14c',A(148,0),T(150),'piano',60,bpm=66,tail=.3);cue('14d',T(150),T(153),'warm',60,bpm=72,tail=.2);cue('14e',T(153),EN(14),'show',62,bpm=140)
cue('15',S[15],T(157),'uke',65,bpm=112,g=-1,tail=.05);cue('15b',CT[157][-1],T(158,.4),'show',62,bpm=128,tail=.03);cue('15c',T(159),T(161),'funny',55,bpm=112,tail=.1);cue('15d',T(161),T(164),'warm',60,bpm=72,tail=.2);cue('15e',T(164),END-.2,'sneak',57,m,132,1,tail=.2)
QUIET=('01c','05','07','08b','09','09c','09d','11b','11c','12','12d','13e','14','14c','14d','15d')
print('짧거나 거꾸로인 음악',[(q[0],round(q[2]-q[1],2)) for q in Q if q[2]-q[1]<1.2])
mixs=cut(A3+'\x00','bgm=np.zeros',"f=O/'소리없음.mp4'").replace("QUIET=('02b','10b','11c','12d','15','18b','19d','20','21','22b','24','25','25c','26','26c','27d','28c','30c')",'').replace("O/'mix.wav'","O/f'소리_{LG}.wav'").replace("O/'fx_log.json'","O/f'효과음_{LG}.json'");exec(mixs,globals())
f=O/f'소리없음_{LG}.mp4'
if '--test' not in sys.argv and f.exists():
    o=O/f'공룡알_{LG}.mp4';subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14.5-L:.2f}dB,alimiter=limit=0.79:level=false:attack=3:release=80,apad','-t',str(ENDX),'-ar','48000','-c:a','aac','-b:a','256k','-movflags','+faststart',o],check=True);print(o)
