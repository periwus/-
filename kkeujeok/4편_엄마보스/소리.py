# 엄마 보스 편: 목소리 + 효과음 + 배경 음악 -> 완성/소리_{ko|ja}.wav, 완성/소리없음_{말}.mp4 가 있으면 붙인다
# 쓰는 법: node 그림/소리자리.js ko 다음에 python3 소리.py ko [--test]   자리는 (줄 번호, 그 줄 말의 몇 할, 더한 초) 라서 목소리가 바뀌어도 저절로 맞는다
import json,re,subprocess,pathlib,sys,numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt
B=pathlib.Path(__file__).resolve().parent;H=B.parent/'cut3d';sys.path.insert(0,str(H));import music as M
LG=sys.argv[1];O=B/'완성';O.mkdir(exist_ok=True);SR=48000;rng=np.random.default_rng(4)
SC=json.loads((B/f'그림/시간표_{LG}.js').read_text(encoding='utf8').split('=',1)[1].rstrip().rstrip(';'));ST={s['no']:s['start'] for s in SC};END=ENDX=SC[-1]['start']+SC[-1]['dur'];LN={x['n']:(s['start']+x['t'],x['v']) for s in SC for x in s['lines']};EN=lambda n:ST[n+1] if n<20 else END
T=lambda n,f=0,s=0:LN[n][0]+f*LN[n][1]+s
W=lambda t:t;N=int(ENDX*SR);A3=(H/'sam_sound.py').read_text(encoding='utf8');S0=(H/'sound.py').read_text(encoding='utf8');cut=lambda s,a,b:s[s.index(a):s.index(b,s.index(a))]
exec(cut(S0,'# ---------- 소리 재료','FZ=['),globals())
# ---------- 목소리 ----------
voice=np.zeros(N,np.float32);vf=B/f'음성/{LG}.json'
if vf.exists():
    V=json.loads(vf.read_text(encoding='utf8'));pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',B/f'음성/{LG}_tight.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32);mid=np.median([v['lv'] for v in V.values() if v['lv'] is not None])
    CHO={4,85,90,94,121,165,175}  # 사내들이 한꺼번에 말하는 줄: 높낮이와 때를 조금씩 바꿔 여러 사람처럼 겹친다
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
    if n!=1: put(ST[n]+.12,pop(620),-20,0,'제목');put(ST[n],whoosh(.3),-24,0,'장 넘김')
for i,((n,k),t) in enumerate(sorted(AT.items())): put(t-.07,whoosh(.32),-21,(-.45,.45)[i%2],'움직임 컷')
for s,e in EV.items():
    for j,(t,l,c,st) in enumerate(e['shots']):
        if j and c<0: put(ST[int(s)]+t-.05,whoosh(.24),-29 if st==e['shots'][j-1][3] else -26,(-.3,.3)[j%2],'컷')
    for t,am in e['hits']: k=min(am/.12,1);put(ST[int(s)]+t,thud(110-60*k,.05+.16*k),-20+10*k,0,'화면 쿵')
exec(cut(A3,'def many(',"for s,e in EV.items():\n    for t,l,_ in e['pops']"),globals())
bow=lambda t,n=17,g=.055,db=-15:[put(t+i*g,thud(170-3*i,.05),db+(i==n-1)*3,(-.6,.6)[i%2]*(1-i/n),'착') for i in range(n)]
SELF={'착','두근두근','되감기','정적','쾅','엉엉','삐익','뚝','똑','끼익','후다닥','꾹'}  # 줄에서 따로 넣는 소리
Z2={'엥?':(lambda:pop(640),-16),'뜨끔':(lambda:down(.25,900,500),-18),'복선':(lambda:I['ear'],-19),'끄응':(lambda:creak(.6),-20),'땀':(lambda:pop(760),-18),'아놔':(lambda:I['trom'][:int(.8*SR)],-24),'눈치 0':(lambda:pop(300),-17),'수상함':(lambda:I['harp'],-23),'어?':(lambda:pop(640),-16),'땡':(lambda:buzz(.45),-19),'살금':(lambda:steps(3,.22,220),-22),'아 무':(lambda:I['ear'],-19),'귀 테러':(lambda:I['trom'][:int(.6*SR)],-25),'하필':(lambda:pop(330),-16),'뭉클':(lambda:I['harp'],-22),'아하':(lambda:I['ear'],-18),'아':(lambda:I['ear'],-22),'띵':(lambda:I['lift'],-14),'ㅠㅠ':(lambda:down(.5,620,300),-24)}
for s,e in EV.items():
    for t,l in e['pops']:
        w=POPS[l]
        if w in SELF: continue
        if w in Z2: put(ST[int(s)]+t,Z2[w][0](),Z2[w][1],0,w)
        else: word(w,ST[int(s)]+t,l)
# ---------- 줄마다 손으로 넣는 소리 ----------
mk=lambda a,b,db=-37:bed(a,b,crowd(b-a+.2),db,'시장 소리',.4,.3)
mk(0,T(4),-35);put(T(2,.35),thud(150,.05),-15,.2,'대파 턱');put(T(3,.15),dum(),-15,0,'열일곱');bow(CT[4][0]+.12);[put(CT[4][0]+.1,clap(),-12,0,'착')];put(T(5,0,-.05),I['roll'][:int(.3*SR)],-26,0,'');[put(T(7,.35+.12*i),pop(420+50*i),-23,(-.4,.4)[i%2],'끄덕') for i in range(5)];put(T(8,.1),I['gong'],-15,0,'그림자');put(T(9,.4),up(1.2,180,520),-25,0,'다가간다');put(T(9,1),I['ear'],-24,0,'')
put(T(10,.0),rew(1.3),-15,0,'되감기');bed(CT[11][0],EN(2),engine(EN(2)-CT[11][0]+.2),-39,'버스',.3,.3);[put(T(12,.25+.14*i),click(),-22,0,'손가락') for i in range(3)];put(CT[13][0]+.15,ringv(1.3),-17,.1,'전화');put(T(13,.82),dial(.16),-20,.1,'끊김');put(T(14,.55),slide(.25,600,2600),-22,.2,'주머니');put(CT[15][-1]+.2,I['harp'],-20,0,'반짝')
put(T(16,.02),clap(),-19,0,'볼 잡기');put(CT[17][0]+.35,creak(.5),-20,0,'체중계');put(T(17,.5),I['lift'],-24,0,'');put(T(18,.3),thud(120,.07),-16,.1,'병');[put(T(19,.55+.2*i),slide(.18,900,4000),-21,(-.3,.3)[i],'소매') for i in(0,1)];[put(CT[20][0]+.35+.55*i,creak(.5),-17,(-.2,.2)[i%2],'끙') for i in range(4)];put(T(21,1,.1),click(),-12,0,'톡');put(T(21,1,.22),pop(560),-9,0,'뽁');put(CT[22][0]+.5,snap(),-11,0,'천장에 박힘');put(T(24,.55),boing(),-18,0,'알통')
mk(ST[4],T(36,.95));put(T(25,.3),thud(90,.1),-17,0,'짐');[put(T(29,.1),creak(.35),-22,0,'눈썹'),put(T(29,1,.1),dum(),-15,0,'')];put(T(30,.7),drop(),-14,.2,'땀');put(T(32,.75),dang(1500,.5),-20,.2,'열쇠');[put(T(33,.75,i*.13),dang(1800+150*i,.4),-19,0,'동전') for i in range(3)];bow(CT[34][0]+1.1,8,.05,-24);put(CT[36][0]+.02,cheer(.7),-27,0,'');put(T(36,1,-.05),snap(),-15,0,'뚝');put(T(37,.5),crickets(1.2),-30,0,'정적');[put(T(38,f),flt(nz(.45),'band',[2500,9000])*(np.sin(2*np.pi*13*tt(.45))>-.3),-19,(-.2,.2)[i%2],'바스락') for i,f in enumerate((.18,.42,.66,.86))];mk(T(39),EN(4));put(T(39,.8),slide(.2,900,3000),-23,0,'지갑')
mk(ST[5],EN(5));put(T(41,.6),steps(5,.13,240),-23,.2,'꼬마 걸음');[put(T(44,.55+.15*i),whoosh(.25),-17,(-.4,.4)[i%2],'휙휙') for i in range(3)];put(T(45,0,-.05),thud(75,.14),-13,0,'떡 산더미');[put(T(46,.15+.25*i),pop(260),-20,0,'오물') for i in range(3)];put(T(47,.6),dang(1050,.6),-21,0,'엄지')
bed(ST[6],EN(6),flt(nz(3.0),'band',[400,2200]),-46,'동네 바람',.3,.3)
[put(T(48,.35)+b,flute(f,l),-24,.1,'휘파람') for b,f,l in((0,1318,.28),(.3,1568,.28),(.6,2093,.5),(1.15,1760,.28),(1.45,1568,.5))];put(CT[49][0]+.05,engine(1.0),-22,.3,'버스');put(CT[49][0]+1.0,skid(1.0),-15,.2,'끼이익');put(T(50,.65),I['lift'],-22,0,'파란불');put(A(50,0,.3),I['harp'],-24,0,'꽃 향기');put(A(50,1),down(.7,1300,300),-19,.2,'화분');put(A(50,1,.75),thud(70,.16),-11,.2,'배로 받음');put(A(50,2,.7),broom(.35),-16,0,'쓱');put(A(50,3,.2),growl(.6),-20,.3,'으르렁');put(A(50,3,1.2),pop(880),-16,0,'하트');[put(A(50,3,1.6+.18*i),thud(420,.03),-22,.3,'꼬리') for i in range(4)];put(A(50,4,.15),whoosh(.4),-16,0,'휙');put(A(50,4,.45),snap(),-14,0,'딱 멈춤');put(T(52,.55),creak(.4),-21,.2,'참는다');put(T(52,1,.05),sneeze(),-15,.3,'재채기')
bed(ST[7],EN(7),crickets(EN(7)-ST[7]+.2),-48,'밤',.4,.4);put(T(53,.55),slide(.6,250,1500),-18,0,'서랍');put(T(53,.95),I['harp'],-26,0,'빛');put(T(54,.15),flap(3),-21,0,'공책');[put(T(55,f),thud(420,.03),-18,0,'짚는다') for f in(.05,.55)];[put(T(56,.35+.05*i),pop(520+45*i),-22,(-.5,.5)[i%2],'숫자') for i in range(12)];put(T(57,.1),slide(.25,1500,6000),-20,0,'사진');put(T(58,.35),I['msg'],-17,0,'반짝');[put(CT[59][0]+.8+.085*i,tick(1500+30*(i%5)),-20,(-.3,.3)[i%2],'이름') for i in range(36)];put(T(60,.45),crash(),-9,0,'보스');put(T(60,.45),I['gong'],-13,0,'');[put(T(61,.5+.17*i),thud(150,.06),-14,(-.4,0,.4)[i],'받지 않음') for i in range(3)];[put(T(62,f),whoosh(.3),-18,(-.5,0,.5)[i],'붉은 실') for i,f in enumerate((.12,.42,.8))]
bed(ST[8],T(66),crickets(T(66)-ST[8]+.1),-42,'새벽',.2,.3);put(T(65,.5),creak(1.0),-15,.2,'문');put(T(66,.8),glove(),-9,0,'착');bed(T(67),A(72,0),wind(A(72,0)-T(67)+.1),-38,'밤바람',.4,.2);put(T(67,.1),steps(6,.24,200),-23,0,'살금살금');put(CT[68][0]+.5,shovel(),-19,-.3,'삽');put(CT[68][0]+1.5,shovel(),-18,.3,'삽');put(T(68,.8),dum(),-13,0,'그림자');put(T(70,.05),I['gong'],-15,0,'');put(T(71,.6),clap(),-16,0,'입 막기');put(T(72,.25),steps(8,.1),-15,0,'후다닥');put(T(72,.75),thud(160,.06),-15,.2,'신발')
[put(A(72,0,i*.17),thud((330,150)[i%2],.03),-15,(-.3,.3)[i%2],'또각') for i in range(10)];put(A(72,1,.35),flap(5),-14,.2,'빨래');put(A(72,2,.25),meow(.7),-13,.3,'고양이');put(A(72,2,.95),steps(5,.08,260),-19,.4,'도망');put(A(72,3,.3),slide(.7,300,2600),-17,0,'이불 속으로');put(A(72,3,1.0),snore(.7),-22,0,'자는 척');put(A(72,4,.3),creak(.5),-20,.2,'문틈');put(A(72,4,.9),dang(1568,.8),-22,.2,'눈 반짝');put(CT[73][0],rew(.5),-22,0,'그 자리');put(T(73,.7),thud(80,.12),-14,0,'무 산더미');[put(T(74,.55+.15*i),shovel()*.5,-20,(-.2,.2)[i%2],'덮어 준다') for i in range(3)]
put(T(75,.1),I['bell'],-28,0,'아침');[put(T(75,.4,i*.3),thud((330,170)[i%2],.03),-20,0,'한 짝') for i in range(4)];put(T(76,.45),crack(.4),-12,0,'저금통');put(T(76,.6),beans(),-17,0,'동전');put(T(77,.4),dang(98,1.8),-20,0,'철문');[put(T(78,.08*i),thud(260,.02),-22,(-.2,.2)[i%2],'후들') for i in range(9)];put(CT[79][0]+.1,crash(),-9,0,'쾅');put(T(79,.0,-.1),creak(.8),-18,0,'문');put(T(80,.3),drop(),-24,.3,'물방울');put(T(80,1),drop(),-26,-.3,'물방울');put(T(81,.05),slide(.3,300,1500),-23,0,'실눈');[put(CT[81][0]+.9+.16*i,broom(.14),-21,(-.5,.5)[i%2],'긁적') for i in range(16)];put(T(83,.1),snap(),-17,0,'멈춤');put(T(84,.5),I['harp'],-26,0,'');put(CT[85][0]+.05,sob(2.4),-13,0,'엉엉');put(CT[85][0]+.4,sob(1.8),-18,.4,'엉엉');[put(T(86,.4+.12*i),slide(.1,1500,6000),-22,0,'세기') for i in range(4)]
put(T(87,.4),creak(.4),-24,0,'');put(T(88,.1),crack(.35),-16,0,'얼음');[put(T(88,.5+.12*i),thud(300,.04),-20,(-.5,.5)[i%2],'옆구리') for i in range(4)];put(T(89,.5),whoosh(.5),-17,0,'손 열일곱');[put(T(90,f),thud(110,.08),-13,0,'가위바위보') for f in(.05,.4)];put(T(90,.8),clap(),-10,0,'보');put(T(92,.8),drop(),-15,.2,'진땀');[put(T(94,.05+.2*i),dang(f,.5),-19,0,'도레미') for i,f in enumerate((262,294,330))];put(T(94,.72),squeak(1500).repeat(2),-14,0,'삐익');put(T(94,.9),crack(.5),-11,.3,'유리창');put(T(96,.75),slide(.25,900,4000),-21,0,'봉투');put(T(98,.55),squeak(1500).repeat(2),-14,0,'삐익')
mk(ST[11],T(102,1));bed(ST[11],T(101),engine(T(101)-ST[11]),-30,'긴 차',.2,.3);put(T(100,.0,1.2),creak(1.0),-13,0,'끼임');put(T(100,.1),sum(np.pad(sweep(.35,f,f)*env(.35,.01,.4),0) for f in(392,494)),-20,.2,'빵빵');[put(CT[101][0]+.3+.35*i,thud(260,.04),-18,.1,'구두') for i in range(4)];put(T(102,.15),flap(3),-18,0,'종이');put(CT[104][0]+.62,thud(130,.08),-12,0,'툭');put(CT[104][0]+.75,beans(),-13,0,'콩나물');put(CT[104][0]+1.0,beans(),-17,.3,'콩나물');put(T(105,.2),dum(),-19,0,'');[put(T(106,.45+.1*i),pop(300),-23,(-.4,.4)[i%2],'줍기') for i in range(5)];[put(T(107,.3,.085*i),thud(240,.02),-20,(-.2,.2)[i%2],'부들') for i in range(16)]
put(T(108,.6),pop(760),-17,0,'콩알');put(T(109,.55),whoosh(.4),-14,0,'대파');put(T(109,.75),I['tada'],-19,0,'');put(T(110,0,-.05),thud(65,.2),-13,0,'버틴다');[put(T(110,.3,.09*i),thud(260,.02),-22,(-.2,.2)[i%2],'후들') for i in range(12)];put(CT[111][0]+.1,snap(),-13,0,'멈춤');[put(T(111,.55+.03*i),pop(330+12*i),-25,(-.5,.5)[i%2],'고개') for i in range(12)];put(T(112,.5),drop(),-14,0,'눈물');put(T(114,.85),pop(520),-15,0,'톡');put(T(114,1),snap(),-9,0,'똑');put(T(115,.45),thud(150,.06),-13,0,'툭');bed(T(115,.8),T(117),wind(T(117)-T(115,.8)+.1),-33,'바람',.3,.1);put(T(116,.75),creak(.4),-18,.3,'그 소리');put(T(117,1,.1),glove(),-6,0,'착');put(T(117,1,.25),I['gong'],-12,0,'')
put(T(118,.05),thud(150,.05),-12,.1,'대파 척');[put(A(118,0,.35+.5*i),whoosh(.35),-15,(-.6,.6)[i%2],'물처럼') for i in range(5)];[put(A(118,0,2.95+.1*i),thud(480,.05),-12,(-.4,.4)[i%2],'이마 콩') for i in range(5)];[put(A(118,1,.2+.22*i),slide(.18,900,5000),-16,(-.3,.3)[i%2],'묶기') for i in range(6)];put(A(118,1,1.7),snap(),-11,0,'매듭');put(A(118,1,2.3),boing(.5,240),-17,0,'');put(A(118,2,.0),whoosh(1.0),-13,.2,'귤 비행');[put(A(118,2,1.9+.07*i),pop(430+22*i),-17,(-.4,0,.4)[i%3],'귤') for i in range(24)];put(A(118,3,1.15),thud(85,.14),-11,0,'톡 멈춤');put(A(118,3,1.5),creak(.7),-18,0,'바늘');put(A(118,3,2.4),I['lift'],-15,0,'띵');put(A(118,4,0),I['roll'],-18,0,'올라간다');put(A(118,4,1.2),crickets(1.0),-28,0,'조용');[put(A(118,4,2.7+.06*i),thud(120,.06),-14,(-.5,.5)[i%2],'무릎') for i in range(9)];put(A(118,5,0),whoosh(1.1),-13,0,'솟는다');[put(A(118,5,1.6+.22*i),snap()[:int(.2*SR)],-23,(-.4,.4)[i%2],'콩나물 똑') for i in range(9)];[put(T(119,.1+.13*i),snap()[:int(.2*SR)],-24,(-.4,.4)[i%2],'똑') for i in range(6)];put(T(120,.6),pop(520),-18,0,'톡');bow(CT[121][0]+.1);put(CT[121][0]+.1,clap(),-11,0,'착')
put(T(122,0,-.05),thud(75,.14),-14,0,'');put(T(123,.6),up(.25,500,900),-24,0,'눈 피함');[put(T(125,.3+.25*i),creak(.25),-24,0,'장갑') for i in range(2)];put(T(126,.4),flap(4),-17,0,'벽보');put(CT[126][-1]+.15,I['tada'],-15,0,'전국 제일');put(T(127,.3),slide(.25,900,4000),-20,0,'장부')
put(T(128,.1),slide(.3,400,2200),-24,0,'모자');bed(CT[129][0],T(131),simmer(T(131)-CT[129][0]+.1),-37,'국 끓는 소리',.3,.3);[put(T(129,.45+.12*i),slurp(.4),-22,(-.4,.4)[i%2],'후루룩') for i in range(4)];put(T(130,.05),I['harp'],-24,0,'');[put(T(130,.5+.04*i),dang(900+35*i,.25),-23,(-.3,.3)[i%2],'그릇') for i in range(11)];[put(T(131,.55+.035*i),pop(450+25*i),-23,(-.5,.5)[i%2],'도시락') for i in range(12)];[put(t+.02,click(),-20,0,'지난 장면') for t in CT[132][1:]];[put(T(133,.4+.12*i),tick(1500),-21,0,'세기') for i in range(4)];put(T(134,.35),slide(.9,1200,5000),-18,0,'종이 편다');put(CT[136][0]+.25,I['gong'],-13,0,'');put(CT[136][0]+1.9,thud(170,.07),-13,0,'모자 툭');put(T(138,.35),dang(1000,.4),-23,0,'');put(CT[138][-1]+.1,steps(7,.1),-17,.3,'뛰어나감');put(CT[140][0]+3.0,thud(95,.1),-12,0,'국그릇 턱');[put(T(141,.45+.16*i),slurp(.45),-20,(-.1,.1)[i%2],'먹는다') for i in range(3)];put(T(142,.8),thud(200,.06),-13,0,'받침')
put(T(143,.05),cheer(1.2),-25,0,'웃음');put(CT[144][0]+1.85,snap(),-12,0,'뚝');put(T(146,.1),slide(.3,900,3500),-21,0,'숨긴다');put(T(147,.75),whoosh(.35),-13,0,'휙');put(T(148,.95),click(),-9,0,'꾹');[put(T(149,f),tone(),-22,0,'신호') for f in(.0,.55)];[put(T(149,.2)+.8*i,heart(),-13,0,'두근') for i in range(4)];put(CT[150][0]+.3,ringv(2.1),-23,.5,'벨');put(CT[151][0]+.1,ringv(2.1),-13,0,'벨');put(T(151,.6),I['harp'],-17,0,'빛')
put(T(152,.1),ringv(.8),-20,0,'');put(CT[153][-1]+.35,drop(),-11,0,'첫 빗방울');R0,R1=CT[154][0]-.3,CT[163][0];bed(R0,R1,rain(R1-R0+.2),-31,'비',.6,.4);put(T(154,.35),rumble(1.8,90),-20,0,'먼 천둥');[put(T(154,.5+.09*i),steps(1,.1,80),-19,(-.4,.4)[i%2],'발소리') for i in range(5)];put(T(155,.35),flt(nz(.3),'band',[900,6000])*env(.3,.004,.07),-15,0,'첨벙');put(T(156,.6),whoosh(.4),-16,0,'대파');[put(CT[157][i]-.02,click(),-19,0,'같은 자세') for i in(1,2)];put(T(158,1),slurp(.25),-23,0,'훌쩍');put(CT[159][0]+2.5,flt(nz(.4),'band',[600,5000])*env(.4,.004,.1),-11,0,'물웅덩이');put(CT[159][0]+2.5,thud(60,.2),-13,0,'무릎');put(T(161,.6),flap(3),-19,0,'웃옷');put(T(162,.55),whoosh(.6),-19,0,'손을 편다');put(CT[163][0]+.05,I['ear'],-21,0,'')
bow(CT[165][0]+.12,18);put(CT[165][0]+.1,clap(),-11,0,'착');put(CT[165][0]+.1,dum(),-12,0,'');put(CT[166][0],rew(.5),-21,0,'첫 장면');put(CT[166][1],I['harp'],-20,0,'');put(T(168,.9),I['ear'],-27,0,'');put(T(170,.3),slide(.2,900,2600),-26,0,'소매');put(CT[171][0]+.95,thud(140,.07),-13,0,'봉지 턱');put(CT[171][0]+1.0,beans(),-24,0,'')
bed(ST[19],T(174),printer(1.5)*.4+flt(nz(1.5),'band',[200,900]),-46,'사무실',.2,.2);put(T(172,.15),I['bell'][:int(1.4*SR)],-27,0,'아침');put(T(172,.7),snore(.7),-24,0,'하품');put(CT[173][0]+1.1,crash(),-10,0,'서류 산');put(CT[174][0]+.1,I['lift'],-14,0,'띵');put(CT[174][0]+.55,slide(1.0,200,1300),-19,0,'문');put(CT[174][0]+1.5,thud(75,.15),-13,0,'구두');bow(CT[175][0]+.75);put(CT[175][0]+.75,clap(),-11,0,'착');put(T(176,.2),printer(1.6),-24,.4,'복사기');put(T(176,1,.1),crickets(.5),-33,0,'');put(T(177,.35),thud(110,.08),-14,0,'부장님도 착')
bed(ST[20],T(181),wind(T(181)-ST[20]+.1),-42,'옥상',.3,.3);put(ST[20]+.3,ringv(1.8),-17,.1,'전화');put(CT[179][0]+.95,whoosh(.25),-13,0,'재빠른 손');put(CT[179][0]+1.05,click(),-13,0,'받음');[put(T(180,.6+.2*i),coo(),-28,.5,'비둘기') for i in(0,1)];put(T(181,1),click(),-12,0,'뚝');[put(T(181,1,.25+.35*i),dial(.18),-27,0,'뚜') for i in range(2)];put(CT[182][0]+.35,flap(5),-22,.3,'비둘기 앉음');[put(CT[182][0]+1.1+.9*i,thud(520,.02),-24,.2,'콕콕') for i in(0,1)];put(CT[182][0]+.46*(CT[183][0]-CT[182][0]),flap(9),-17,.2,'날아감');put(T(182,.6),I['harp'],-24,0,'')
for i,h in enumerate((0,4,7,9,12,16,19)): put(CT[184][0]+.4+.32*i,dang(392*2**(h/12),1.2),-21,(-.4,.4)[i%2],'전화선')
bed(CT[185][0],END,crickets(END-CT[185][0]+.1),-44,'밤',.4,1.5);put(CT[185][1]+.05,I['gong'],-15,0,'다 알고 있었다');bow(CT[185][2]+.8,17,.05,-19)
# ---------- 음악: 이 편의 가락(엄마 가락)은 보스의 자리에서만 온전히 나온다 ----------
exec(cut(A3,'R=range;TUNE2','m=M.MIN;S=ST').replace("'sam_'","'boss_'"),globals())
TUNE2=[[(1,0,.5),(3,.5,.5),(5,1,1),(8,2,1.5),(7,3.5,.5)],[(6,0,1),(5,1,1),(6,2,2)],[(4,0,.5),(6,.5,.5),(8,1,1),(6,2,1.5),(5,3.5,.5)],[(5,0,1),(4,1,.5),(3,1.5,.5),(2,2,2)]];m=M.MIN;S=ST;C0=lambda n,k=0:CT[n][k]
cue('01',0,T(3),'uke',60,bpm=122,tail=.1);cue('01b',T(3),C0(4),'sneak',57,m,130,tail=.03);cue('01c',C0(5),T(8),'funny',55,bpm=112,tail=.1);cue('01d',T(8),EN(1),'epic',57,m,104,mom=True,tail=.4)
cue('02',C0(11),T(13),'bossa',62,bpm=108,tail=.1);cue('02b',T(14),EN(2),'sneak',57,m,112,-1)
cue('03',S[3],T(20),'uke',65,bpm=124,tail=.05);cue('03b',T(20),T(21),'rush',57,m,142,tail=.03);cue('03c',T(22,.5),EN(3),'funny',55,bpm=114)
cue('04',S[4],T(29),'uke',60,bpm=126,tail=.05);cue('04b',T(30),T(33),'sneak',55,m,126,tail=.1);cue('04c',T(33),T(36,.95),'bossa',65,bpm=116,tail=.03);cue('04d',T(38),EN(4),'funny',55,bpm=118)
cue('05',S[5],T(44),'uke',62,bpm=116,tail=.1);cue('05b',T(44),T(45,0,-.05),'sneak',57,m,128,tail=.02);cue('05c',T(45,.5),EN(5),'funny',58,bpm=112)
cue('06',S[6],A(50,0),'uke',67,bpm=128,tail=.05);cue('06b',A(50,0),A(50,4,.45),'chaos',60,bpm=150,tail=.02);cue('06c',T(51),EN(6),'sneak',57,m,112,-1)
cue('07',S[7],T(58),'sneak',55,m,108,-1,tail=.2);cue('07b',T(58),T(60,.45),'rush',57,m,132,tail=.02);cue('07c',T(61),T(64),'hush',53,m,70,tail=.1);cue('07d',T(64,.25),EN(7),'funny',53,bpm=108,g=-1)
cue('08',S[8],T(70),'hush',55,m,72,tail=.2);cue('08b',T(70),T(72),'epic',55,m,108,tail=.1);cue('08c',T(72),T(73),'chaos',57,m,156,tail=.1);cue('08d',T(73),EN(8),'uke',60,bpm=114,g=-1)
cue('09',S[9],T(79,0,-.1),'sneak',57,m,116,tail=.03);cue('09b',T(82,.3),T(85),'hush',57,m,72,tail=.1);cue('09c',C0(85),EN(9),'show',58,bpm=116)
cue('10',S[10],T(89),'sneak',55,m,122,tail=.1);cue('10b',T(89),T(91),'show',60,bpm=136,tail=.05);cue('10c',T(92),T(94,.7),'bossa',62,bpm=104,tail=.02);cue('10d',T(95),EN(10),'funny',55,bpm=112)
cue('11',S[11],T(104),'sneak',53,m,112,tail=.1);cue('11b',T(105),EN(11),'hush',53,m,70,1,tail=.3)
cue('12',S[12],T(110),'uke',60,bpm=112,g=-1,tail=.05);cue('12b',T(110),C0(111),'rush',57,m,144,tail=.02);cue('12c',T(112),T(114),'piano',57,m,72,mom=True,tail=.1);cue('12d',T(114),T(114,.98),'sneak',53,m,112,tail=.02)
cue('13',S[13],T(119),'show',57,m,148,1,True,.1);cue('13b',T(119),C0(121),'funny',58,bpm=118,tail=.03)
cue('14',S[14],T(124),'funny',55,bpm=112,tail=.1);cue('14b',T(124),T(126),'hush',57,m,70,tail=.1);cue('14c',T(126),T(127),'show',60,bpm=138,mom=True,tail=.1);cue('14d',T(127),EN(14),'sneak',55,m,118)
cue('15',S[15],T(130),'piano',60,bpm=76,mom=True,tail=.2);cue('15b',T(130),T(133),'warm',60,bpm=84,mom=True,tail=.4);cue('15c',T(133),T(135),'sneak',57,m,108,tail=.1);cue('15d',T(136),T(137),'epic',55,m,108,tail=.2);cue('15e',T(137),T(141),'piano',57,m,70,tail=.4);cue('15f',T(141),EN(15),'warm',62,bpm=86,mom=True,tail=.3)
cue('16',S[16],C0(144)+1.85,'uke',60,bpm=118,g=-1,tail=.02);cue('16b',T(145),T(147),'hush',57,m,72,tail=.1);cue('16c',T(147),T(148,.95),'rush',57,m,136,tail=.02);cue('16d',T(151,.4),EN(16),'hush',60,bpm=70,tail=.5)
cue('17',T(154),T(156),'hush',53,m,70,1,tail=.3);cue('17b',T(156),T(159),'piano',60,bpm=68,mom=True,tail=.3);cue('17c',T(159),C0(163),'warm',60,bpm=74,g=.5,mom=True,tail=.6);cue('17d',C0(163)+.3,EN(17),'uke',60,bpm=108,g=-1,tail=.3)
cue('18',S[18],C0(165),'piano',60,bpm=78,mom=True,tail=.05);cue('18b',C0(165)+.6,T(167),'epic',60,bpm=108,g=1,mom=True,tail=.6);cue('18c',T(167),T(171),'piano',60,bpm=68,mom=True,tail=.4);cue('18d',T(171),EN(18),'warm',60,bpm=88,mom=True,tail=.3)
cue('19',S[19],C0(174),'bossa',62,bpm=104,tail=.1);cue('19b',C0(175),T(176),'show',60,bpm=140,mom=True,tail=.05);cue('19c',T(177),EN(19),'funny',55,bpm=112)
cue('20',C0(180),T(181,.98),'uke',65,bpm=112,g=-1,tail=.1);cue('20b',T(182),T(184),'piano',60,bpm=68,mom=True,tail=.4);cue('20c',T(184),C0(185),'warm',60,bpm=84,mom=True,tail=.3);cue('20d',C0(185,2),END-.6,'warm',60,bpm=92,g=1,mom=True,tail=.55)
QUIET=('02b','05c','07','07c','08','09b','11b','12c','14b','15','15e','16b','16d','17','17b','18c','20b')
print('짧거나 거꾸로인 음악',[(q[0],round(q[2]-q[1],2)) for q in Q if q[2]-q[1]<1.2])
mixs=cut(A3+'\x00','bgm=np.zeros',"f=O/'소리없음.mp4'").replace("QUIET=('02b','10b','11c','12d','15','18b','19d','20','21','22b','24','25','25c','26','26c','27d','28c','30c')",'').replace("O/'mix.wav'","O/f'소리_{LG}.wav'").replace("O/'fx_log.json'","O/f'효과음_{LG}.json'");exec(mixs,globals())
f=O/f'소리없음_{LG}.mp4'
if '--test' not in sys.argv and f.exists():
    o=O/f'엄마보스_{LG}.mp4';subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14.5-L:.2f}dB,alimiter=limit=0.79:level=false:attack=3:release=80,apad','-t',str(ENDX),'-ar','48000','-c:a','aac','-b:a','256k','-movflags','+faststart',o],check=True);print(o)
