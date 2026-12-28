# 공룡알 편: 목소리 + 효과음 + 배경 음악 -> 완성/소리_{ko|ja}.wav, 완성/소리없음_{말}.mp4 가 있으면 붙인다
# 쓰는 법: node 그림/소리자리.js ko 다음에 python3 소리.py ko [--test]   자리는 (줄 번호, 그 줄 말의 몇 할, 더한 초) 라서 목소리가 바뀌어도 저절로 맞는다
import json,re,subprocess,pathlib,sys,numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt
B=pathlib.Path(__file__).resolve().parent;H=B.parent/'cut3d';sys.path.insert(0,str(H));import music as M
LG=sys.argv[1];O=B/'완성';O.mkdir(exist_ok=True);SR=48000;rng=np.random.default_rng(4)
SC=json.loads((B/f'그림/시간표_{LG}.js').read_text(encoding='utf8').split('=',1)[1].rstrip().rstrip(';'));ST={s['no']:s['start'] for s in SC};END=ENDX=SC[-1]['start']+SC[-1]['dur'];LN={x['n']:(s['start']+x['t'],x['v']) for s in SC for x in s['lines']};NX={a['no']:b['start'] for a,b in zip(SC,SC[1:])};EN=lambda n:NX.get(n,END)  # 다음 장면은 번호가 아니라 이야기 차례로 찾는다
USED=set()  # 손으로 소리를 넣은 줄
def T(n,f=0,s=0): USED.add(n);return LN[n][0]+f*LN[n][1]+s
U=lambda n,f=0,s=0:LN[n][0]+f*LN[n][1]+s  # 깔리는 소리와 음악 자리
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
USED.clear()  # 목소리 자리는 손으로 넣은 소리가 아니다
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
SELF={'되감기','정적','두 배!','쿨쿨','드르렁','딩동','두근두근','×128','하나','둘','깜짝!','zzz','꼬르륵','쨍','안경까지 5일','안경까지 1일','안경 0일','5분만','피곤','2위','1위: ?','1위','정답!','되감기','셋?','20년 뒤','2위: ?','×256','1시간 뒤','3시간','2시','가정 방문'}  # 줄에서 따로 넣는 소리
Z2={'엥?':(lambda:pop(640),-16),'뜨끔':(lambda:down(.25,900,500),-18),'헐':(lambda:pop(300),-16),'헉':(lambda:pop(280),-16),'알?':(lambda:pop(520),-15),'절반?':(lambda:pop(760),-16),'살금':(lambda:steps(3,.2,240),-22),'규칙 2개':(lambda:I['ear'],-20),'이름: 멍구':(lambda:I['tada'],-20),'하필':(lambda:pop(330),-16),'거래':(lambda:I['ear'],-18),'아놔':(lambda:I['trom'][:int(.7*SR)],-25),'큰일':(lambda:pop(280),-15),'두둥':(lambda:dum(),-14),'수상함':(lambda:I['harp'],-23),'아직':(lambda:pop(420),-18),'어?':(lambda:pop(640),-16),'두 배':(lambda:dum(),-14),'아':(lambda:I['ear'],-22),'아니요':(lambda:buzz(.35),-20),'멍구':(lambda:pop(620),-16),'쉿':(lambda:slide(.35,2500,7000),-26),'통함':(lambda:I['ear'],-20),'천재':(lambda:I['ear'],-18),'납작':(lambda:thud(90,.12),-14),'안 돼':(lambda:pop(280),-15),'기다려':(lambda:pop(420),-20),'강적':(lambda:dum(),-14),'정적':(lambda:crickets(.8),-31),'3위':(lambda:dum(),-17),'억울':(lambda:down(.5,620,300),-23),'인정':(lambda:dang(1175,.6),-20),'선수':(lambda:I['ear'],-19),'무적':(lambda:I['tada'],-21),'만세':(lambda:I['tada'],-18),'엄지':(lambda:pop(900),-16),'복선':(lambda:dum(),-16),'수업 중':(lambda:I['bell'],-22),'배신':(lambda:pop(280),-15),'식탁':(lambda:I['ear'],-19),'의리':(lambda:I['harp'],-24),'작전':(lambda:dum(),-15),'휴':(lambda:down(.4,600,350),-24),'붕어빵':(lambda:I['ear'],-19),'박치기':(lambda:I['ear'],-22),'나쁜 놈':(lambda:down(.5,500,220),-20),'제일 긴 말':(lambda:up(.9,300,900),-22),'뭉클':(lambda:I['harp'],-24),'ㅠㅠ':(lambda:down(.5,620,300),-23)}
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
nightb=lambda a,b,db=-46:bed(a,b,crickets(b-a+.2),db,'밤',.3,.3)
halve=lambda t,n=1,db=-10:[put(t+i*.1,pop(620+90*i),db,0,'뿅') for i in range(n)]
LUL=(784,659,587,659,523,587,494,523)
def bark(k=1.0): t=tt(.2);f=k*(300+230*np.sin(np.pi*np.minimum(t/.13,1)));return flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),'band',[260,2400])*np.minimum(t/.008,1)*np.exp(-np.maximum(t-.07,0)/.035)+.35*flt(nz(.2),'band',[500,2600])*env(.2,.002,.03)  # 멍
def howl(d=1.3,k=1.0): t=tt(d);f=k*(380+210*np.sin(np.pi*np.minimum(t/d*1.3,1))+9*np.sin(2*np.pi*5*t));return (np.sin(2*np.pi*np.cumsum(f)/SR)+.35*np.sin(4*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*t/d)**.6  # 아우우
def burp(d=.6): t=tt(d);return flt(np.sign(np.sin(2*np.pi*np.cumsum(95+35*np.sin(np.pi*t/d)+14*np.sin(2*np.pi*19*t))/SR)),'band',[90,1100])*np.sin(np.pi*t/d)**.5  # 끄억
def poot(d=1.2): t=tt(d);return flt(np.sign(np.sin(2*np.pi*np.cumsum(105-35*t/d+10*np.sin(2*np.pi*13*t))/SR)),'band',[80,1500])*np.minimum(t/.03,1)*np.minimum((d-t)/.12,1)*(.75+.25*np.sin(2*np.pi*13*t))  # 뿌우웅
def whistle(d=.6): t=tt(d);return np.sin(2*np.pi*2350*t+5*np.sin(2*np.pi*32*t))*np.minimum(np.minimum(t/.02,(d-t)/.05),1)
def coin(): return np.concatenate([dang(2200,.12)[:int(.09*SR)],dang(2900,.5)])
def bubble(): return np.concatenate([pop(300+90*i)*.7 for i in range(4)])
def chain(): return sum(np.pad(tick(rng.uniform(2500,4200)),(int(k*SR),int((.4-k)*SR))) for k in np.linspace(0,.38,14))
def puff_(d=.5): return flt(nz(d),'band',[200,1200])*np.sin(np.pi*tt(d)/d)
put(T(1,.1),growl(.9),-22,0,'꾸르륵');put(T(1,1),thud(80,.12),-15,0,'');[put(T(2,.3+.4*i),thud(210,.04),-17,(-.2,.2)[i],'슬리퍼') for i in(0,1)];[put(T(3,.3,i*.12),click(),-13,.1,'문고리') for i in range(4)];put(T(4,.35),whoosh(.3),-16,0,'꼬리');[put(T(5,.5+.2*i),thud(520,.03),-17,.3,'톡톡') for i in range(3)];put(T(6,.4),yawn(1.3),-15,0,'하아암');put(T(7,.1),dum(),-11,0,'두 배');put(T(8,.05),clap()*.6,-22,0,'뺨')
D1=A(8,0);put(A(8,1,.3),creak(.6),-17,0,'천장');put(T(9,.85),thud(50,.25),-10,0,'하나');put(T(10,.02),crack(.7),-8,0,'우지끈');put(T(10,.12),crash(),-9,0,'침대');put(T(11,.0),rew(1.3),-16,0,'되감기');put(T(12,.45),pop(640),-17,0,'부장님');put(T(13,.4),pop(480),-20,0,'');put(T(14,.3),tweet(1,2),-18,.1,'짹');[put(T(15,.35+.15*i),whoosh(.2),-19,(-.3,.3)[i%2],'훠이') for i in range(3)];put(T(15,.6),flap(8),-15,.2,'파닥')
put(T(16,.55),whoosh(.35),-13,0,'');put(T(16,.72),thud(90,.18),-7,0,'뻥');put(T(16,.75),dang(330,1.2),-15,0,'댕');put(T(17,.3),boing(.4,300),-19,0,'깡총');put(T(18,.35),dum(),-14,0,'알');put(T(19,.6),I['ear'],-22,0,'');put(T(20,.1),growl(1.0),-19,0,'꼬르륵');put(T(20,.6),I['harp'],-22,0,'계란말이');put(T(21,.35),dang(260,.9),-13,0,'프라이팬');[put(T(22,f),thud(480,.05),-12,0,'톡') for f in(.03,.72,.85)]
put(T(23,.05),thud(520,.05),-11,0,'톡');put(T(23,.05,.25),thud(520,.05),-13,0,'톡');put(A(23,0),crack(.6),-9,0,'쩍');put(A(23,1),pop(560),-9,0,'쏙');put(A(23,1,.15),I['harp'],-19,0,'뾰로롱');put(T(25,.6),thud(95,.16),-9,0,'박치기');put(T(26,.1),dang(784,.8),-20,-.1,'띵');put(T(26,.25),dang(880,.8),-20,.1,'띵');put(T(27,0),creak(.35),-18,.2,'벌컥');put(T(27,.05),thud(110,.1),-14,.2,'문')
put(T(28,.75),pop(780),-8,0,'뿅');put(T(29,.12),dang(700,.35),-17,0,'덮기');boot(T(29,.5),9,.11,-18,420);put(T(30,.7),dang(2300,.7),-13,0,'쨍');put(T(30,.72),crack(.3),-14,0,'안경');put(T(31,.3),flt(nz(.5),'band',[200,1200])*np.sin(np.pi*tt(.5)/.5),-24,0,'뿌우');[put(T(32,.5+.14*i),thud(140,.06),-17,0,'톡톡') for i in range(2)];put(T(33,.6),slide(.4,1500,5000),-20,0,'동그라미')
[put(T(34,.4,.25*i),tick(1800),-19,0,'째깍') for i in range(4)];put(T(47,.1),snore(.9),-22,0,'쿨');put(T(48,.5),broom(.35),-18,0,'연필');put(T(49,.18),up(.4,220,560),-15,-.3,'두 배');put(T(49,.7),pop(780),-10,.3,'절반');put(T(50,0,.05),I['gong'],-20,0,'어흥');put(T(50,.4),pop(760),-10,0,'뿅');[put(T(51,.1+.2*i),(up(.18,250,500) if i%2 else pop(760)),-17,0,'커졌다 작아졌다') for i in range(4)]
put(T(52,.55),creak(.3),-17,.2,'문');put(T(52,.62),thud(100,.13),-12,.2,'벌컥');put(CT[53][0]+.05,flt(nz(.6),'band',[200,1200])*np.sin(np.pi*tt(.6)/.6),-24,0,'뿌우');[put(T(54,.25+.22*i),clap()*.8,-13,(-.3,.3)[i%2],'찰싹') for i in range(3)];[put(T(55,.3+.15*i),squeak(900)[:int(.14*SR)],-24,0,'뽀득') for i in range(3)];put(T(57,.4),click(),-14,0,'발톱');put(T(58,.2),drop(),-15,0,'땀')
[put(T(59,.55+.1*i),flute(f,.22),-25,0,'흥얼') for i,f in enumerate((1047,1319,1568,1319))];boot(T(60,.4),8,.09,-17,260);[put(T(78,.1+.18*i),flute(f,.26),-24,-.1,'흥얼') for i,f in enumerate((1047,1175,1319,1568))];put(A(78,0,.2),growl(.5),-19,.3,'으르렁');[put(A(78,0,.75+.42*i),thud(170-10*i,.06),-13,(-.5,0,.5,.2)[i%4],'벌러덩') for i in range(4)]
[put(A(78,0,.85+.42*i),squeak(1500+100*i),-22,(-.5,0,.5,.2)[i%4],'깽') for i in range(4)];put(A(78,1,.7),slide(.7,400,1800),-18,0,'뼈다귀');put(A(78,1,1.6),dang(900,.3),-22,0,'');put(A(78,2,.7),creak(.35),-23,0,'꾸벅');put(A(78,2,1.1),dang(180,.8),-20,0,'전봇대');put(T(79,.55),thud(220,.06),-14,0,'붕어빵 툭');put(T(80,.7),dang(2093,.7),-18,0,'반짝')
[put(T(81,.5+.14*i),squeak(700)[:int(.12*SR)],-25,0,'눈 비비기') for i in range(3)];boot(T(82,.4),5,.24,-21,130);[put(T(74,.3+.18*i),thud(65,.13),-15,0,'쿵쿵') for i in(0,1)];put(T(76,.75),creak(.35),-19,0,'문');put(T(76,1),click(),-11,0,'철컥');[put(T(102,.45+.13*i),broom(.2),-18,(-.4,.4)[i%2],'쓱싹') for i in range(4)];bed(CT[103][0],T(105,1),crowd(T(105,1)-CT[103][0]+.1),-39,'학교 앞',.3,.3)
put(T(103,.5),zip_(),-18,0,'지퍼');[put(T(104,.35+.12*i),flt(nz(.12),'band',[500,3500])*env(.12,.01,.05),-19,0,'꿈틀') for i in range(5)];put(T(105,.5),thud(180,.05),-18,0,'토닥');put(T(106,.1),flap(2),-22,0,'책');put(T(108,.4),pop(500),-13,0,'척');[put(T(113,.2)+i*.42,dang(f,1.0),-27,(-.3,.3)[i%2],'자장가') for i,f in enumerate(LUL)]
[put(T(114,.1+.12*i),pop(420+40*i),-22,(-.4,.4)[i%2],'글자') for i in range(7)];[put(T(115,.1+.075*i),thud(240-10*i,.05),-16,(-.6,.6)[i%2]*(1-i/12),'콕') for i in range(11)];put(T(116,.05),up(.25,500,1800),-17,0,'번쩍');put(A(116,0,0),snore(1.4),-12,0,'드르렁');[put(A(116,0,.25+.11*i),click(),-13+i*.4,(-.2,.2)[i%2],'지퍼 터짐') for i in range(11)];put(A(116,1,.0),grow(),-13,0,'부푼다')
put(A(116,1,.1),snore(1.4),-13,0,'드르렁');[put(A(116,1,.4+.2*i),creak(.3),-17,(-.4,0,.4)[i],'책상') for i in range(3)];[put(T(117,f),thud(75,.14),-11,0,'수학') for f in(.5,.8)];put(A(117,0,0),snore(1.5),-10,0,'또 드르렁');put(A(117,0,.3),grow(),-13,0,'');put(A(117,0,1.25),dang(1400,.5),-15,.2,'형광등');put(T(118,.0),snap(),-10,0,'분필');put(T(119,1),crickets(.7),-31,0,'정적')
put(T(120,.6),up(.4,300,700),-20,0,'까치발');[put(T(121,.4+.15*i),thud(130,.08),-15,0,'통통') for i in range(3)];[put(T(122,.4,.3*i),heart(),-13,0,'두근') for i in range(4)];put(T(122,.95),drop(),-15,0,'꿀꺽');put(A(122,0,0),growll(2.6,62),-5,0,'크아아앙');put(A(122,0,.05),I['gong'],-15,0,'');[put(A(122,0,.15+.12*i),flap(3),-18,(-.6,.6)[i%2],'공책') for i in range(6)];put(A(122,0,.4),crash(),-17,.3,'창문')
put(A(122,1,.0),wind(1.1),-16,0,'바람');put(T(123,.6),slide(.4,500,2500),-19,0,'목도리');put(T(123,1),sneeze(),-21,0,'훌쩍');put(T(125,.05),I['gong'],-22,0,'어흥');put(T(125,.9),crickets(.7),-31,0,'');put(T(126,.75),yawn(.9),-16,0,'하아');[put(T(127,.25+.055*i),thud(700,.02),-17,(-.2,.2)[i%2],'또각') for i in range(9)];put(T(128,.45),dang(2093,.9),-14,0,'안경 번쩍');put(T(128,.45),dum(),-14,0,'')
put(T(129,.55),freeze(),-20,0,'숨');[put(T(129,.1,.5*i),tick(1500),-22,0,'초침') for i in range(2)];halve(A(129,0,.25));halve(A(129,1,.15),2);put(A(129,1,.5),boing(.35,300),-19,0,'귀 빼꼼');[put(T(130,.2,.5*i),heart(),-17,0,'콩닥') for i in range(4)];put(T(131,.35),dum(),-15,0,'물음표');put(T(135,.55),sob(1.1),-19,0,'훌쩍');put(T(136,.1),bite(),-14,0,'바삭');put(T(137,.65),flap(4),-17,0,'책장')
put(T(138,.5),bite(),-14,0,'바삭');put(T(138,.8),sob(1.4),-15,.1,'엉엉');[put(T(139,.4,.13*i),thud(900,.02),-14,.2,'콕콕콕') for i in range(8)];put(T(209,.4),dang(1175,.7),-22,0,'띵');[put(T(218,.35)+i*1.0,snore(1.1),-22,0,'쿨쿨') for i in range(2)];put(T(218,.8),grow(),-21,0,'');put(T(219,.1),I['bell'],-27,0,'아침');[put(CT[220][0]+.05+.09*i,dang(1900,.12),-21,0,'따르릉') for i in range(10)]
put(T(220,.62),click(),-9,0,'딸깍');put(T(221,0,.05),thud(45,.3),-7,0,'둘');put(T(221,.4),click(),-12,0,'문고리');put(T(222,.5),snore(1.3),-14,0,'드르렁');put(T(223,.55),dang(2093,.9),-13,0,'번쩍');put(CT[224][-1]+.1,creak(.35),-17,0,'창문');put(CT[224][-1]+.55,pop(420),-9,0,'뽕');put(CT[224][-1]+1.0,thud(80,.13),-13,0,'사뿐')

bed(T(243),T(243,1),simmer(T(243,1)-T(243)+.1),-32,'물 주기',.1,.1);put(T(245,.45),pop(500),-13,0,'척');put(T(246,.05),flap(8),-16,.2,'파닥');put(A(247,0,.3),tweet(1,1),-10,0,'짹');put(A(247,1,.35),tweet(.55,1),-9,0,'멍구 짹');put(A(247,2,.4),I['harp'],-22,0,'이마');put(T(248,1),crickets(.4),-33,0,'');put(T(249,.6),down(1.0,520,300),-27,0,'스르르');[put(T(250,.1),snore(.6),-26,.2,'쿨')]
put(T(251,.3),flap(4),-17,0,'책장');put(T(252,.6),drop(),-14,0,'꿀꺽');bed(A(252,1),A(252,2,2.0),rumble(A(252,2,2.0)-A(252,1)+.1,80),-24,'땅 울림',.6,.4);put(A(252,2,.55),crash(),-13,0,'');put(T(253,.55),dum(),-9,0,'×128');put(T(253,.55),I['gong'],-12,0,'');put(T(254,.4),dang(1175,.8),-15,0,'정답');put(T(255,.3),rumble(2.0,60),-20,0,'웅장');put(T(255,.75),I['choir'],-20,0,'')
put(CT[274][-1]-.35,whoosh(.6),-15,0,'눈 속으로');put(CT[274][-1],rew(1.0),-17,0,'되감기');put(T(275,.5),I['harp'],-23,0,'포근');put(T(276,.35),flap(7),-18,.2,'파닥');put(CT[276][-1]+.75,thud(70,.25),-7,0,'뻥');[put(T(281,.1,.09*i),thud(260,.02),-21,(-.2,.2)[i%2],'덜덜') for i in range(14)];put(A(281,0),growll(3.2,46),-3,0,'크아아아아앙');put(A(281,0,.05),I['gong'],-13,0,'')
bed(A(281,0),A(281,1,1.4),wind(3.1),-19,'모래바람',.1,.4);bed(A(281,0),A(281,1,1.4),rumble(3.1,60),-22,'',.1,.4);[put(T(267,.4,.1*i),thud(700,.015),-24,0,'떨리는 분필') for i in range(8)];put(T(268,.5),creak(.4),-20,0,'갸웃');put(T(268,.72),pop(780),-9,.1,'뿅');[put(CT[282][0]+.3+.48*i,thud(200,.06),-19+1.6*i,(-.1,.1)[i%2],'탁') for i in range(6)];put(T(283,.35),I['tada'],-17,0,'엄마다')
put(T(284,.45),dang(2093,.8),-17,0,'안경');[put(T(285,.1,.42*i),slide(.3,900,4000),-20,(.3,-.3)[i%2],'지난 장면') for i in range(4)];put(T(287,.4),creak(.3),-23,0,'꾸벅');put(T(288,.62),whoosh(.4),-12,0,'');put(T(288,.68),thud(60,.2),-8,0,'뻥');put(T(289,.0),creak(.9),-18,0,'끼익');boot(T(290,.1),5,.16,-20,200);put(T(291,.35),thud(190,.07),-11,0,'탁');put(T(292,1),crickets(.6),-30,0,'정적')
put(T(293,.25),growll(.8,60),-11,0,'크앙?');put(T(301,.25),dum(),-13,0,'그림자');put(T(302,.05),I['roll'],-18,0,'두구두구');put(T(302,.72),crash(),-10,0,'쾅');put(T(304,.05),thud(42,.35),-6,0,'하나');put(T(304,.1),freeze(),-14,0,'언다');put(T(305,.15),thud(170,.05),-13,0,'척');put(T(306,.05),thud(38,.4),-4,0,'둘');put(T(306,.1),I['gong'],-13,0,'물결')
for i,a in enumerate((.15,.45,.75,1.05,1.35,1.65,1.9)): put(A(306,0,a),pop(300+75*i),-7,0,'뿅');put(A(306,0,a),down(.2,900-60*i,300),-20,0,'');[put(A(306,1,a),pop(600+90*i),-10,.2,'뿅') for i,a in enumerate((.2,.65,1.1))];put(A(306,2,.8),thud(90,.14),-11,0,'무릎');put(T(307,.4),whoosh(.25),-14,0,'');put(T(307,.45),thud(170,.06),-11,0,'척');put(T(308,.45),tweet(1,2),-14,-.1,'짹')
put(T(308,.8),tweet(1.35,2),-14,.2,'짹');air(CT[309][0],T(310),-34);[put(CT[310][0]+.1+.3*i,pop(420+30*i),-22,(-.3,.3)[i%2],'끄덕') for i in range(7)];put(T(324,.3),flap(4),-17,0,'책장');put(CT[325][0],I['harp'],-19,0,'책 속으로');put(T(325,.35),down(3.0,1800,160),-19,.2,'슈우우')
bed(T(325,.3),T(326,0,1.0),fire(1)*0+flt(nz(1.0),'band',[200,1800]),-32,'불길',.8,.05);put(T(326,0,1.0),crash(),-5,0,'쿵');put(T(326,0,1.0),thud(36,.5),-6,0,'');[put(T(326,0,1.35+.11*i),pop(480+rng.uniform(0,420)),-9,(-.6,.6)[i%2]*rng.uniform(.3,1),'뿅') for i in range(9)];[put(T(326,0,2.4+.07*i),pop(700+rng.uniform(0,400)),-19,rng.uniform(-.8,.8),'먼 뿅') for i in range(10)]
[put(A(326,0,.45+.24*i),tweet(rng.uniform(.8,1.3),int(rng.integers(1,3))),-16,(-.5,0,.5)[i%3],'짹') for i in range(6)];bed(CT[327][0],CT[328][0],wind(CT[328][0]-CT[327][0]+.1),-30,'찬 바람',.3,.3);put(T(328,.6),tweet(1.35,1),-22,0,'');[put(CT[329][0]+(T(329,1,.6)-CT[329][0])*i/5+.02,dang(f,1.6),-24,(-.3,.3)[i%2],'밤') for i,f in enumerate((523,587,659,784,1047))];put(T(330,.6),snore(.7),-26,0,'쿨')
put(T(331,.33),up(.25,400,1600),-14,0,'번쩍');put(T(332,.1),I['gong'],-19,0,'어흥');put(T(332,.6),flap(10),-14,.1,'파닥');put(T(332,.6),tweet(1.2,4),-15,.1,'짹짹');[put(T(334,f),pop(520+120*i),-14,0,'하나 둘') for i,f in enumerate((.44,.64))];put(T(334,.8),tweet(1.35,2),-15,0,'짹');put(T(335,0),slide(.9,300,3500),-14,0,'촤르륵');put(CT[335][-1],I['tada'],-20,0,'20년 뒤')
bed(CT[336][0],CT[343][0],printer(1.5)*.3+flt(nz(1.5),'band',[200,900]),-45,'사무실',.2,.2);put(T(336,.45),crickets(.5),-33,0,'정적');put(T(340,.35),slide(.2,900,2600),-22,0,'서류');boot(T(340,.75),4,.24,-19,130);put(T(343,.05),slide(.8,300,1400),-20,0,'커튼');birdsong(T(343,.3),T(344,.3),-29);[put(T(344,.45)+i*1.3,snore(.8)*.7,-27,0,'쿨') for i in range(2)]
for i,q in enumerate((.45,.62,.8)): put(T(346,q),up(.35,200-30*i,480-60*i),-14+2*i,0,'두 배');put(T(346,q,.03),thud(100-20*i,.12+.05*i),-13+2*i,0,'');put(T(346,q),creak(.4),-17,0,'전깃줄');put(T(346,.62),flap(9),-17,.3,'날아간다');put(T(346,.8),snore(1.5),-9,0,'드르렁');put(T(346,.85),I['gong'],-15,0,'')
D1=A(8,0);put(D1,snore(1.5),-12,0,'드르렁');put(D1+.3,grow(),-16,0,'커진다')
S7=[A(252,0,a) for a in(.7,1.5,2.3)]+[A(252,1,a) for a in(.1,.62,1.12,1.6,2.08,2.56)]+[A(252,2,.5)]
for i,t in enumerate(S7): put(t-.05,snore(.9 if i<3 else .55),-15+i*.7,(-.2,.2)[i%2],'드르렁');put(t,up(.35,140+10*i,420-20*i),-17+i*.5,0,'두 배');put(t+.02,thud(110-7*i,.08+.02*i),-16+i*.9,0,'쿵')
# 말 없는 장면들
[put(A(40,0,.1+.21*i),bite(),-12,(-.2,.2)[i%2],'와삭') for i in range(5)];put(A(40,1,.15),pop(280),-14,0,'떡')
put(A(66,0,.12),thud(42,.3),-7,0,'쿵');put(A(66,0,.15),crash(),-14,0,'');put(A(66,1,.1),dang(1400,.4),-17,.2,'전등');put(A(66,1,.35),boing(.4,300),-17,0,'밥그릇');put(A(66,1,.75),dang(700,.4),-15,0,'댕그랑')
[put(A(69,0,.05+.24*i),thud(75-3*i,.1),-12,(-.5,.5)[i%2],'데굴') for i in range(6)];put(A(69,1,.05),creak(.6),-19,.1,'전등');[put(A(69,1,.3+.3*i),crack(.25),-15,(-.4,0,.4)[i],'액자') for i in range(3)];put(A(69,0),rumble(2.6,90),-20,0,'')
halve(A(95,0,.2),2);put(A(95,0,.35),slide(.3,1500,5000),-20,0,'쏙')
put(A(133,0,.15),burp(.8),-9,0,'끄억');[put(A(133,0,.5+.1*i),pop(500+40*i),-22,(-.4,.4)[i%2],'글자') for i in range(5)];put(A(133,1,.35),thud(150,.06),-12,0,'도장');put(A(133,1,.45),dang(1568,.6),-22,0,'')
put(A(143,0,.02),whoosh(1.1),-9,0,'슈웅');put(A(143,0,.1),fire(1.2),-17,0,'불');halve(A(143,1,.12));put(A(143,1,.3),whoosh(.45),-13,.3,'머리 위로')
put(A(147,0,.35),thud(110,.13),-6,0,'빠악');put(A(147,0,.38),up(1.3,400,2400),-19,0,'하늘로');put(A(147,0,.5),puff_(.5),-22,0,'')
for i,a in enumerate((.12,.62,1.1)): put(A(158,0,a),snore(.5),-16,0,'쿨');put(A(158,0,a+.05),up(.3,180-20*i,460-50*i),-14+i,0,'쑥');put(A(158,0,a+.08),thud(110-15*i,.1),-15+i,0,'')
put(A(158,1,.05),flap(12),-13,.1,'푸드덕');put(A(158,1,.3),tweet(1.3,3),-17,.1,'짹짹')
put(A(165,0,.05),growll(1.0,80),-8,0,'크앙');put(A(165,0,.2),dang(330,.9),-18,.2,'가로등');put(A(165,0,.3),buzz(.35),-26,.2,'깜빡');put(A(166,0,.08),growll(.7,115),-13,0,'작은 크앙')
put(A(169,0,.3),bark(1.0),-11,-.1,'멍');put(A(169,1,.3),growll(.5,150),-15,.1,'므앙');put(A(169,1,.65),meow(.4),-22,.1,'');put(A(169,2,.2),squeak(1500),-21,.2,'도리');put(A(169,3,.3),squeak(700),-20,0,'볼')
put(A(170,0,.25),bark(1.35),-12,0,'멍')
put(A(175,0,.15),meow(.6),-13,-.2,'야옹');put(A(175,1,.2),creak(.5),-20,0,'거북이');put(A(175,2,.2),bubble(),-15,.1,'뽀글');put(A(175,3,.2),meow(.45),-24,.2,'');put(A(175,3,.3),squeak(900),-17,.2,'아기');[put(A(175,k,0),pop(520+80*k),-18,0,'') for k in range(4)]
put(A(201,0,.02),poot(1.5),-9,0,'뿌우우웅');put(A(201,0,.1),up(1.0,150,320),-22,0,'부푼다');put(A(201,1,.05),flap(4),-19,0,'펄럭');[put(A(201,1,.5+.12*i),dang(1500+150*i,.3),-16,(-.4,0,.4)[i],'찻잔') for i in range(3)]
put(A(207,0,.1),I['gong'],-16,0,'가면');put(A(207,0,.25),dum(),-17,0,'');put(A(207,1,.65),bang(),-8,0,'빵');put(A(207,1,.68),clap(),-10,0,'');put(A(207,2,.2),slide(.25,1500,6000),-18,0,'시험지');put(A(207,2,.6),I['trom'][:int(.8*SR)],-24,0,'빵점');[put(A(207,3,.1+.24*i),slurp(.22),-14,(-.2,.2)[i%2],'할짝') for i in range(5)]
[put(A(211,0,.1+.45*i),thud(150+20*(i%2),.06),-15,(-.2,.2)[i%2],'체조') for i in range(4)];[put(A(211,1,.15+.4*i),(squeak(1700) if i%2 else pop(880)),-10,(-.3,.3)[i%2],'뿅망치') for i in range(4)];[put(A(211,2,.3+.35*i),click(),-10,(-.2,.2)[i%2],'빨래집게') for i in range(4)]
put(A(237,0,.05),yawn(1.3),-12,0,'하아암');put(A(237,1,.02),wind(1.0),-15,0,'더운 바람')
[put(A(262,0,.2+.9*i),tick(1600),-16,0,'째깍') for i in range(3)];[put(A(262,1,.1+.4*i),pop(700+120*i),-17,(-.3,0,.3)[i],'떠오른다') for i in range(3)];put(A(262,1,.2),I['harp'],-23,0,'')
halve(A(267,1,.1));halve(A(267,1,.45));halve(A(267,1,.75));put(A(267,0,.1),snore(1.0),-13,0,'드르렁')
put(A(286,0,.35),thud(36,.5),-6,0,'쿵');put(A(286,0,.4),crash(),-12,0,'');put(A(286,1,.25),crash(),-11,.2,'전등');put(A(286,1,.28),crack(.4),-12,.2,'')
put(A(296,0,.25),bark(1.3),-11,0,'멍')
put(A(318,0,.0),up(2.8,220,520),-26,0,'해');[put(A(318,0,.1+.3*i),tick(1500),-24,(-.2,.2)[i%2],'째깍') for i in range(9)]
put(A(322,0,.0),down(.9,2200,300),-18,0,'떨어진다');put(A(322,0,.95),thud(170,.08),-7,0,'툭');put(A(322,0,.97),boing(.4,260),-14,0,'통')
put(A(339,0,.3),bark(1.55),-11,-.1,'멍');put(A(339,1,.02),whoosh(.5),-14,0,'콧수염');put(A(339,1,.1),boing(.35,500),-18,0,'');put(A(339,2,.12),burp(.6),-10,0,'끄억');[put(A(339,2,.25+.06*i),pop(560+40*i),-23,-.3,'글자') for i in range(7)]
V4=LN[346][1]
for i,q in enumerate((.45,.62,.8)): put(T(346,q),up(.35,200-30*i,480-60*i),-14+2*i,0,'두 배');put(T(346,q,.03),thud(100-20*i,.12+.05*i),-13+2*i,0,'');put(T(346,q),creak(.4),-17,0,'전깃줄')
put(T(346,.62),flap(9),-17,.3,'날아간다');put(T(346,.8),snore(1.5),-9,0,'드르렁');put(T(346,.85),I['gong'],-15,0,'')
[put(T(214,.3)+i*.38,dang(f,1.0),-27,(-.3,.3)[i%2],'자장가') for i,f in enumerate(LUL[:6])]
# ---------- 대본의 (소리: …) 를 읽어 나머지 줄을 채운다 ----------
SND={'탁':(lambda:thud(190,.06),-16),'덜컥':(click,-13),'휙':(lambda:whoosh(.3),-17),'톡톡':(lambda:np.concatenate([thud(420,.03)[:int(.14*SR)]]*2),-17),'하아암':(lambda:yawn(1.2),-16),'하아':(lambda:yawn(.9),-17),'두둥':(dum,-14),'속닥':(lambda:slide(.4,2500,7000),-28),'쿵':(lambda:thud(65,.18),-12),'우지끈':(lambda:crack(.6),-10),'되감기':(lambda:rew(1.0),-17),'뿅':(lambda:pop(780),-11),'바람':(lambda:wind(1.4),-27),'짹':(lambda:tweet(1,2),-18),'짹짹':(lambda:tweet(1.1,3),-18),'파닥':(lambda:flap(7),-16),'뻥':(lambda:thud(90,.18),-9),'정적':(lambda:crickets(.7),-33),'꼬르륵':(lambda:growl(.9),-19),'톡':(lambda:thud(480,.05),-14),'띵':(lambda:dang(1175,.7),-19),'벌컥':(lambda:creak(.35),-16),'뿌우':(puff_,-24),'쓱':(lambda:broom(.3),-19),'쓱쓱':(lambda:np.concatenate([broom(.22),broom(.22)]),-19),'째깍':(lambda:tick(1700),-17),'쪼르륵':(lambda:simmer(.6),-24),'도리도리':(lambda:np.concatenate([whoosh(.18)]*3),-21),'부르르':(lambda:np.concatenate([thud(240,.02)[:int(.06*SR)]]*6),-19),'콩':(lambda:thud(160,.09),-11),'킁킁':(lambda:np.concatenate([slide(.12,600,2600),np.zeros(int(.06*SR)),slide(.12,600,2600)]),-18),'헉':(lambda:pop(280),-18),'통통':(lambda:np.concatenate([thud(150,.07)[:int(.2*SR)]]*2),-15),'샤랄라':(lambda:I['harp'],-20),'쿨쿨':(lambda:snore(1.1),-19),'쿨':(lambda:snore(.9),-20),'드르렁':(lambda:snore(1.3),-13),'뚝딱':(lambda:np.concatenate([click(),pop(640)]),-15),'뿅뿅':(lambda:np.concatenate([pop(700),pop(820)]),-12),'찰싹':(clap,-15),'뽀득':(lambda:squeak(900),-22),'딸깍':(click,-11),'주르륵':(drop,-16),'흥얼':(lambda:np.concatenate([flute(f,.24) for f in(1047,1319,1568)]),-25),'다다다':(lambda:np.concatenate([thud(210,.03)[:int(.09*SR)]]*7),-17),'푹':(lambda:thud(130,.07),-15),'팔랑':(lambda:flap(3),-18),'척':(lambda:pop(500),-16),'휘익':(lambda:whoosh(.4),-16),'털썩':(lambda:thud(75,.15),-12),'끼익':(lambda:creak(.6),-18),'똑':(drop,-17),'잔잔':(lambda:I['harp'],-26),'딩동':(lambda:I['bell'],-15),'철컥':(click,-11),'휑':(lambda:crickets(.8),-32),'툭':(lambda:thud(220,.06),-14),'반짝':(lambda:dang(2093,.7),-19),'반짝반짝':(lambda:np.concatenate([dang(2093,.18),dang(2637,.6)]),-20),'번쩍':(lambda:dang(2093,.8),-16),'터벅':(lambda:np.concatenate([thud(130,.05)[:int(.25*SR)]]*3),-20),'웅성':(lambda:crowd(1.4),-28),'끼기긱':(lambda:creak(.8),-17),'톡톡톡':(lambda:np.concatenate([dang(1500,.1)]*5),-20),'치카치카':(lambda:np.concatenate([broom(.13)]*5),-18),'띠용':(lambda:boing(.5,320),-14),'스르릉':(lambda:slide(.6,2500,8000)+.3*dang(2600,.6),-18),'쩍':(lambda:crack(.4),-12),'덜덜':(lambda:np.concatenate([thud(260,.02)[:int(.07*SR)]]*8),-21),'끔벅':(lambda:np.concatenate([pop(420),np.zeros(int(.08*SR)),pop(420)]),-19),'꼭':(lambda:squeak(700),-24),'쓱싹':(lambda:np.concatenate([broom(.18),broom(.18),broom(.18)]),-18),'지퍼':(zip_,-18),'꿈틀':(lambda:np.concatenate([slide(.12,500,3500)]*3),-19),'토닥':(lambda:np.concatenate([thud(180,.05)[:int(.2*SR)]]*2),-18),'착':(clap,-17),'드르륵':(lambda:slide(.35,300,1600),-17),'촤르륵':(lambda:flap(6),-17),'훌쩍':(sneeze,-22),'자장가':(lambda:np.concatenate([dang(f,.4) for f in(784,659,587)]),-27),'콕':(lambda:thud(240,.05),-17),'콕콕콕':(lambda:np.concatenate([thud(900,.02)[:int(.1*SR)]]*6),-15),'뚝':(snap,-11),'쭈욱':(lambda:up(.5,250,700),-20),'쭈우욱':(lambda:up(1.2,200,900),-19),'꿀꺽':(drop,-14),'또각':(lambda:thud(700,.02),-16),'또각또각':(lambda:np.concatenate([thud(520,.02)[:int(.12*SR)]]*5),-17),'콩닥':(heart,-16),'스윽':(lambda:slide(.4,900,3000),-21),'바삭':(bite,-14),'엉엉':(lambda:sob(1.3),-16),'휘잉':(lambda:wind(1.4),-25),'휘이잉':(lambda:wind(2.0),-23),'붕붕':(lambda:np.concatenate([whoosh(.22)]*3),-15),'폴폴':(lambda:puff_(.7),-24),'휙휙':(lambda:np.concatenate([whoosh(.2),whoosh(.2)]),-15),'삐익':(whistle,-19),'와아':(lambda:cheer(1.8),-17),'바스락':(lambda:slide(.5,1500,6500),-23),'사각사각':(lambda:np.concatenate([broom(.14)]*4),-21),'덥석':(lambda:thud(200,.06),-12),'휘이이':(lambda:down(1.0,1500,260),-19),'또박':(lambda:pop(460),-19),'우물':(lambda:squeak(500),-23),'타닥타닥':(lambda:np.concatenate([thud(330,.02)[:int(.08*SR)]]*8),-20),'찌르르':(lambda:crickets(1.2),-28),'와락':(lambda:thud(120,.09),-14),'아우우':(lambda:np.concatenate([howl(1.1,1.0),howl(1.2,1.25)]),-18),'야옹':(meow,-15),'뽀글':(bubble,-16),'찰랑':(lambda:bubble()*.7,-19),'응애':(lambda:squeak(900),-20),'멍':(lambda:bark(1.7),-14),'척척척':(lambda:np.concatenate([pop(480)]*4),-13),'턱':(lambda:thud(85,.12),-12),'펑':(lambda:flap(2)+0,-10),'할짝':(lambda:slurp(.35),-14),'펄럭':(lambda:flap(6),-14),'달그락':(lambda:np.concatenate([dang(1700,.12),dang(1500,.25)]),-19),'호호':(lambda:np.concatenate([flute(880,.09),flute(780,.09)]),-27),'호호호':(lambda:np.concatenate([flute(880,.09),flute(780,.09),flute(700,.09)]),-26),'휘휘':(lambda:np.concatenate([whoosh(.2),whoosh(.2)]),-20),'두근두근':(lambda:np.concatenate([heart(),heart()]),-14),'쓰담':(lambda:broom(.4),-24),'갸웃':(lambda:creak(.3),-24),'질질':(lambda:slide(1.0,300,1500),-20),'질끈':(lambda:creak(.3),-18),'째깍째깍':(lambda:np.concatenate([np.pad(tick(f),(0,int(.2*SR))) for f in(1700,1500,1700,1500)]),-17),'불끈':(lambda:up(.25,200,500),-19),'꾸벅':(lambda:creak(.3),-23),'햇살':(lambda:I['bell'],-28),'뽕':(lambda:pop(420),-10),'끽':(lambda:squeak(1100),-17),'화끈':(lambda:up(.5,300,900),-20),'두구두구':(lambda:I['roll'],-19),'짠':(lambda:I['tada'],-16),'짤랑':(coin,-17),'흠흠':(lambda:np.concatenate([growl(.18),np.zeros(int(.08*SR)),growl(.18)]),-22),'파르르':(lambda:flap(5),-20),'쿵쿵쿵':(lambda:np.concatenate([thud(60,.12)[:int(.26*SR)]]*4),-10),'스르르':(lambda:down(1.0,520,300),-27),'웅장':(lambda:I['choir'],-20),'꼼지락':(lambda:np.concatenate([squeak(600),squeak(700)]),-24),'쿠구궁':(lambda:thud(40,.4),-9),'찌그덩':(lambda:creak(.6)+.4*np.pad(crack(.4)[:int(.4*SR)],(0,int(.6*SR)-int(.4*SR))),-13),'끄으응':(lambda:creak(1.0),-17),'띠링':(lambda:np.concatenate([dang(1568,.12),dang(2093,.5)]),-18),'벌떡':(lambda:up(.25,250,700),-16),'메아리':(lambda:np.concatenate([puff_(.25),puff_(.25)*.5,puff_(.25)*.25]),-22),'쿡':(lambda:pop(600),-15),'포근':(lambda:I['harp'],-24),'빰':(lambda:I['tada'],-17),'주춤':(lambda:np.concatenate([thud(170,.04)[:int(.15*SR)]]*2),-19),'크앙?':(lambda:growll(.7,70),-15),'뜨끔':(lambda:down(.25,900,500),-18),'끄덕':(lambda:pop(440),-20),'흥':(lambda:slide(.2,800,3000),-23),'손사래':(lambda:np.concatenate([whoosh(.16)]*3),-21),'데굴데굴':(lambda:np.concatenate([thud(110,.06)[:int(.18*SR)]]*5),-16)}
miss=[];AUTO=0;L0=[l for l in (B/'대본.txt').read_text(encoding='utf8').split('\n') if l and l[0] not in '#@']
for n,l in enumerate(L0,1):
    q=re.search(r'\(소리: ([^)]*)\)',l)
    if not q or n in USED: continue
    w=q[1].split(', ');k=len(w)
    for i,x in enumerate(w):
        if x not in SND: miss.append((n,x)) if x!='뾰로롱' else 0;continue
        f=.86 if x in('정적','휑') else (.3+.5*i/k);put(U(n,f),SND[x][0](),SND[x][1],(0,-.15,.15)[n%3],x);AUTO+=1
print('손으로 넣은 줄',len(USED),'대본에서 읽어 넣은 소리',AUTO,'모르는 소리',miss)
# ---------- 자리마다 깔리는 소리 ----------
air(U(12),EN(2),-44);room(ST[3],EN(3));room(ST[4],EN(4));room(ST[5],EN(5));room(ST[6],EN(6));birdsong(ST[7],U(79),-37);bed(ST[8],CT[95][0],crowd(CT[95][0]-ST[8]+.1),-42,'골목',.3,.3);room(CT[104][0],EN(11));bed(ST[12],CT[139][0],crowd(CT[139][0]-ST[12]+.1),-41,'급식실',.3,.3);air(ST[13],EN(14),-41);bed(U(148),U(149),wind(U(149)-U(148)+.1),-33,'',.3,.3)
nightb(ST[15],EN(15));room(ST[16],EN(16));room(ST[17],EN(17));nightb(ST[18],EN(18));room(ST[19],EN(19));birdsong(ST[20],U(226),-38);air(ST[21],A(252,0),-37);air(ST[22],EN(22),-42);air(ST[23],A(281,0),-42);air(ST[24],U(304),-42);air(ST[25],EN(25),-42);air(ST[26],CT[325][0],-42);birdsong(ST[27],U(335),-27)
bed(CT[336][0],CT[341][0],flt(nz(CT[341][0]-CT[336][0]+.1),'band',[200,900]),-45,'사무실',.2,.2);birdsong(U(341),U(342),-33)
# ---------- 음악 ----------
exec(cut(A3,'R=range;TUNE2','m=M.MIN;S=ST').replace("'sam_'","'dino_'"),globals())
m=M.MIN;S=ST;T=U
z=lambda n,a,b,mood,key,sp,tail=.05,g=0:cue(n,a,b,mood,key,m if mood in('sneak','rush') or mood in('hush','epic') and n not in('21bq','21g') else M.MAJ,sp,g,tail=tail)
# 이름 끝이 q 인 곡은 조용한 자리
z('01',0,T(7),'sneak',57,126);z('01b',T(7),T(9),'rush',57,142);z('01cq',T(9),T(10),'hush',53,72,.03)
z('02',CT[12][0],T(14),'uke',62,112,.1);z('02b',T(14),T(16,.6),'sneak',57,112,.03,-1);z('02c',T(17),EN(2),'funny',55,114,.2)
z('03',S[3],T(23),'uke',60,120);z('03b',A(23,1),T(27),'bossa',62,116);z('03c',T(27),T(31),'sneak',57,132);z('03d',T(31),EN(3),'funny',58,112,.2)
z('04',S[4],T(39),'uke',65,104);z('04b',T(39),A(40,0),'bossa',60,112);z('04c',A(40,0),T(43),'chaos',58,146);z('04d',T(43),EN(4),'funny',55,112,.2)
z('05',S[5],T(48),'funny',57,112);z('05b',T(48),T(50),'uke',65,118);z('05c',T(51),T(52,.6),'show',60,132,.03);z('05d',T(53),T(59),'sneak',55,118,.1);z('05e',T(59),EN(5),'uke',67,124,.2)
z('06',S[6],T(64),'bossa',62,110);z('06b',T(64),T(70),'show',60,126,.03);z('06cq',T(71),T(73),'piano',60,66,.2);z('06d',T(73),EN(6),'sneak',55,108,.2)
z('07q',S[7],T(78),'hush',57,76);z('07b',T(78),T(79,.5),'show',62,132);z('07c',T(80),EN(7),'bossa',62,108,.2)
z('08',S[8],T(86),'uke',62,116);z('08b',T(86),T(91),'sneak',57,112);z('08c',T(91),T(93),'funny',55,116);z('08d',T(93),T(94),'epic',53,112,.02);z('08e',A(95,0),T(100),'funny',53,106,.1);z('08fq',T(100),EN(8),'hush',53,72,.2)
z('09',S[9],T(103),'uke',60,116);z('09b',T(103),T(106),'bossa',62,120);z('09c',T(106),T(109),'sneak',57,120);z('09d',T(109),T(110),'funny',55,112);z('09e',T(111),T(112),'show',60,124);z('09fq',T(112),EN(9),'piano',60,68,.2)
z('10q',S[10],T(116),'piano',60,66);z('10b',T(116),A(117,0),'rush',57,146);z('10cq',T(118),T(119),'hush',53,70,.03);z('10d',T(120),EN(10),'funny',55,112,.2)
z('11',S[11],A(122,0),'sneak',57,136,.02);z('11b',T(123),T(125),'funny',55,118);z('11c',T(126),T(128,.45),'sneak',55,112,.02);z('11d',A(129,0),T(132),'epic',55,112,.1);z('11e',T(132),EN(11),'funny',53,104,.2)
z('12',S[12],T(139),'bossa',62,108);z('12bq',T(139),EN(12),'sneak',57,104,.2)
z('13',S[13],T(143),'show',60,122);z('13b',T(143),A(143,1),'epic',53,124,.02);z('13c',T(144),T(146),'funny',57,118);z('13d',T(146),T(147),'chaos',60,150);z('13eq',T(147),A(147,0,.3),'hush',53,80,.02);z('13f',T(148),T(150),'uke',62,112);z('13g',T(150),T(151),'show',62,138,.02)
z('14',S[14],T(155),'funny',55,120);z('14b',T(155),T(157),'rush',57,146);z('14cq',T(157),A(158,0),'piano',62,70);z('14d',A(158,0),T(160,.5),'chaos',58,150);z('14e',T(161),T(162),'funny',53,112);z('14fq',T(162),EN(14),'hush',57,72,.3)
z('15q',S[15],T(168),'hush',57,78);z('15b',T(168),A(169,0),'uke',60,104);z('15c',A(169,0),A(170,0),'bossa',62,106);z('15d',T(171),EN(15),'warm',60,76,.3)
z('16',S[16],A(175,0),'uke',65,118);z('16b',A(175,0),T(176),'show',62,130);z('16c',T(176),T(182),'funny',55,116);z('16d',T(182),T(184),'sneak',57,116);z('16e',T(184),EN(16),'epic',55,116,.2)
z('17',S[17],T(189),'funny',57,114);z('17b',T(189),T(192),'rush',57,144);z('17c',T(192),T(199),'bossa',62,104);z('17d',T(199),A(201,0),'sneak',57,112,.02);z('17eq',T(203),T(205),'piano',60,68);z('17f',T(205),EN(17),'funny',55,108,.2)
z('18',S[18],A(207,0),'sneak',55,112);z('18b',A(207,0),T(208),'chaos',58,146);z('18cq',T(208),T(210),'piano',60,68);z('18d',T(210),T(212),'show',62,134);z('18e',T(212),T(214),'funny',55,112);z('18fq',T(214),T(217),'piano',60,66);z('18gq',T(217),EN(18),'warm',60,72,.4)
z('19',S[19],T(221),'uke',60,104,.02);z('19b',T(222),T(224),'sneak',57,118,.03);z('19c',T(224),EN(19),'rush',60,150,.1)
z('20',S[20],T(230),'funny',55,114);z('20b',T(230),T(234),'rush',57,140);z('20c',T(234),T(237),'show',62,126);z('20dq',T(237),A(237,0),'hush',53,76,.02);z('20e',T(238),T(239),'bossa',62,108);z('20f',T(239,.5),T(242),'sneak',57,112,.03);z('20g',T(242),EN(20),'chaos',60,154,.1)
z('21',S[21],T(246),'uke',60,108,.1,-1);z('21bq',T(246),A(247,0),'hush',60,76);z('21cq',A(247,2),T(250),'piano',60,68,.2);z('21d',T(250),T(252,.7),'sneak',57,120,.03);z('21e',A(252,0),T(253,.5),'epic',55,128,.05,1);z('21f',T(254),T(255),'show',62,128);z('21g',T(255),EN(21),'epic',57,100,.3)
z('22',S[22],T(259),'funny',53,104);z('22b',T(259),T(262),'sneak',57,126);z('22cq',A(262,0),T(263),'hush',57,80);z('22d',T(264),T(268),'show',60,136);z('22e',T(268),T(269),'funny',55,108);z('22fq',T(269),EN(22),'warm',60,72,.3)
z('23q',S[23],T(273),'piano',62,68);z('23b',T(273),T(274),'sneak',53,112);z('23cq',CT[274][-1],T(279),'piano',60,66,.2);z('23dq',T(279),T(280),'hush',53,70,.02);z('23e',T(281),A(281,0),'sneak',53,130,.02);z('23fq',T(282),T(283,.3),'hush',53,84,.03);z('23g',T(283,.35),EN(23),'show',62,132,.2)
z('24',S[24],T(286),'funny',55,112);z('24b',T(286),T(288,.6),'bossa',62,112,.03);z('24c',T(289),T(292),'sneak',55,124);z('24d',T(294),T(296),'funny',55,116);z('24e',T(297),T(301),'funny',57,112);z('24f',T(301),T(303),'epic',53,112,.03);z('24gq',T(304),T(306),'hush',53,70,.02);z('24h',A(306,0),T(307),'chaos',58,150);z('24i',T(308),T(310),'uke',62,108,.1,-1);z('24j',T(310),EN(24),'funny',55,112,.2)
z('25q',S[25],T(316),'warm',60,80);z('25b',T(316),A(318,0),'funny',55,112);z('25cq',A(318,0),T(319),'piano',60,70);z('25d',T(319),A(322,0),'bossa',62,106);z('25e',T(323),EN(25),'funny',55,112,.2)
z('26q',S[26],T(325),'hush',57,74,.1);z('26b',T(325),T(326,0,.95),'epic',55,108,.02);z('26cq',A(326,0),T(328),'piano',60,66,.3);z('26dq',T(328),T(331),'warm',60,72,.2);z('26e',T(331),EN(26),'show',62,140,.2)
z('27',S[27],T(335),'uke',65,112,.05,-1);z('27b',CT[335][-1],T(337),'show',62,128,.03);z('27c',T(338),T(341),'funny',55,112,.1);z('27dq',T(341),T(346),'warm',60,72,.2);z('27e',T(346),END-.2,'sneak',57,132,.2,1)
QUIET=tuple(q[0] for q in Q if q[0].endswith('q'))
print('짧거나 거꾸로인 음악',[(q[0],round(q[2]-q[1],2)) for q in Q if q[2]-q[1]<1.2])
mixs=cut(A3+'\x00','bgm=np.zeros',"f=O/'소리없음.mp4'").replace("QUIET=('02b','10b','11c','12d','15','18b','19d','20','21','22b','24','25','25c','26','26c','27d','28c','30c')",'').replace("O/'mix.wav'","O/f'소리_{LG}.wav'").replace("O/'fx_log.json'","O/f'효과음_{LG}.json'");exec(mixs,globals())
f=O/f'소리없음_{LG}.mp4'
if '--test' not in sys.argv and f.exists():
    o=O/f'공룡알_{LG}.mp4';subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14.5-L:.2f}dB,alimiter=limit=0.79:level=false:attack=3:release=80,apad','-t',str(ENDX),'-ar','48000','-c:a','aac','-b:a','256k','-movflags','+faststart',o],check=True);print(o)
