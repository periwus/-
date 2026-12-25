# 엄마 반찬 편: 목소리 + 효과음 + 배경 음악 -> out/bap_{ko|ja}/mix.wav, 영상이 있으면 완성.mp4
# 쓰는 법: python3 bap_sound.py ko [--test]    효과음 자리는 (줄 번호, 그 줄 말의 몇 할, 더한 초) 로 적어 두 나라 말에 저절로 맞는다
import json,re,subprocess,pathlib,sys,numpy as np,mido
from scipy.signal import butter,sosfilt,sosfiltfilt,resample_poly
import music as M
LG=sys.argv[1];H=pathlib.Path(__file__).parent;B=H.parent/'bap-main';O=H/f'out/bap_{LG}';O.mkdir(parents=True,exist_ok=True);SR=48000;rng=np.random.default_rng(11)
SC=json.loads(re.search(r'BAP=(.*);',(B/f'tl_{LG}.js').read_text(encoding='utf8'))[1]);ST={s['no']:s['start'] for s in SC};END=SC[-1]['start']+SC[-1]['dur'];ENDX=END;LN={x['n']:(s['start']+x['t'],x['v']) for s in SC for x in s['lines']};EN=lambda n:ST[n+1] if n<22 else END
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
C=lambda n,k=1,db=-18:[put(T(n,(i+.5)/k*.5),pop(rng.uniform(420,760)),db,'글자') if False else put(T(n,.35,i*.12),pop(rng.uniform(420,760)),db,(-.4,.4,0,-.2)[i%4],'글자 톡') for i in range(k)]
# ---------- 어디에 무엇을 ----------
# 장이 바뀔 때 제목
for n in ST:
    if n not in(1,18,22): put(ST[n]+.12,pop(620),-19,0,'제목');put(ST[n],whoosh(.3),-24,0,'장 넘김')
put(T(1,0,.1),whoosh(.5),-20,0,'머리 위로');put(T(2,.5),slide(.35,900,4200),-19,.2,'긁적');put(T(2,.85),slide(.35,900,4200),-18,-.2,'긁적');C(2,3);put(T(3),squeak(),-19,0,'깜짝');put(T(4,.15),thud(90,.1),-15,0,'현타')
put(T(5,.6),I['bell'],-19,.2,'딩동');[put(T(6,.55,i*.28),thud(130,.05),-16,(-.2,.2)[i%2],'상자 덜컹') for i in range(3)];C(7,3);put(T(8),slide(.3,900,5000),-20,0,'상자 열기');[put(T(8,.15,i*.13),pop(400+45*i),-19,(i-3)/6,'통 하나씩') for i in range(7)];put(T(8,.75),slide(.25,2500,8000),-21,0,'쪽지');put(T(10,.1),growl(.6),-22,0,'배');put(T(11,.12),bite(),-17,0,'아삭');put(T(11,.85),whoosh(.5),-20,0,'하아');put(T(12,0),fire(1.1),-13,0,'불');put(T(12,.35),pop(300),-16,0,'헐');put(T(13),thud(80,.12),-15,0,'')
put(T(15,.1),bite(),-19,0,'');put(T(15,.3),sweep(.7,180,900)*env(.7,.05,.4),-21,0,'쑥쑥');put(T(15,.85),thud(200,.04),-19,.3,'리모컨');[put(T(16,.3,i*.22),pop(480+70*i),-15,(-.5,-.2,.2,.5)[i],'뿅') for i in range(4)];put(T(17,.35),I['ear'],-20,0,'오 초 뒤');put(T(18,.75),thud(110,.07),-12,0,'발가락');put(T(19,0),thud(110,.07),-11,0,'진짜 발가락');put(T(20,.12),sweep(.4,900,260)*env(.4,.01,.2),-19,0,'작아짐');put(T(20,.6),I['harp'],-22,0,'둥둥');put(T(21,1,.55),I['harp'],-20,0,'상상');[put(T(21,1,1.05+q),sweep(.22,140+60*i,420+120*i)*env(.22,.01,.12)+.5*thud(70,.08)[:int(.22*SR)],-13,(-.3,.3,0)[i],'근육 불끈') for i,q in enumerate((0,.22,.48))];put(T(21,1,1.1),slide(.3,2500,7000),-20,.2,'소매 찢어짐');put(T(21,1,2.18),whoosh(.35),-17,0,'번쩍');put(T(21,1,2.3),crash(),-8,0,'500kg 쿵');put(T(21,1,2.55),pop(300),-17,.3,'엄마 깜짝');put(T(21,1,3.3),thud(900,.05),-18,.5,'국자');put(T(21,1,4.5),I['gong'],-19,.2,'엄마 비명 얼굴');put(T(21,1,5.05),I['tada'][:int(.6*SR)],-19,0,'찡긋');put(T(21,1,5.75),pop(240)[:int(.1*SR)],-13,0,'펑');put(T(22,.1),I['trom'][:int(1.0*SR)],-23,0,'그냥')
put(T(23,.72),growl(1.0),-14,0,'꼬르륵');put(T(23,1,.05),thud(80,.12),-15,0,'떨어짐');[put(T(24,f),thud(150,.05),-16,p,'안 돼요') for f,p in((.28,-.3),(.6,.3))];put(T(24,.75),I['ear'],-22,0,'');put(T(26,.1),pop(300),-18,0,'')
[put(T(27,.1,i*.17),thud(150,.03),-21,(-.2,.2)[i%2],'뛰기') for i in range(14)];C(27,2);put(T(28,.25),thud(),-12,0,'부장님');put(T(28,.75),pop(500),-18,0,'멸치');put(T(29,.05),sweep(.4,900,260)*env(.4,.01,.2),-19,0,'작아짐');[put(T(30,f),x,db,p,'넘고 넘고') for f,x,db,p in((.12,thud(60,.12),-13,-.2),(.45,boing(),-19,.1),(.75,whoosh(.4),-19,.3))];put(T(32,.8),sneeze(),-9,0,'에취');put(T(32,1),whoosh(.6),-17,.3,'날아감');put(T(33,.35),thud(100,.08),-15,0,'착지');put(T(35),I['gong'],-18,0,'눈 마주침');put(T(36,.2),pop(300),-20,0,'');put(T(37,.7),pop(260),-19,0,'')
put(T(38,.35),thud(70,.12),-14,0,'서류 쿵');[put(T(39,.05+.115*i),pop(460+60*i),-15,(i-2)/3,'뿅') for i in range(5)];C(41,4);[put(T(42,f),pop(q),-17,p,'바위') for f,q,p in((.45,420,-.3),(.6,480,.3),(.75,540,0))];[put(T(43,.1,i*.11),tick(1500),-22,0,'백 번') for i in range(12)];put(T(43,.8),thud(90,.1),-15,0,'')
put(T(44,.4),I['roll'],-23,0,'두구두구');put(T(45,.1),I['ear'],-19,0,'연근');put(T(46,.05),I['tada'],-19,0,'이겼다');[put(T(46,.5,i*.08),thud(260,.03),-20,(-.3,.3)[i%2],'컵 쌓기') for i in range(9)];C(46,2);put(T(47,.6),pop(520),-19,0,'');put(T(48,.65),I['gong'],-15,0,'부장님');put(T(49),thud(),-11,0,'쿵');put(T(50,.15),slide(.8,300,1400),-20,0,'꿀꺽꿀꺽');put(T(50,.8),tick(1700),-22,0,'시계');put(T(50,.92),tick(1500),-22,0,'시계')
put(T(52,.1),bite(),-18,0,'');put(T(52,.55),I['roll'],-21,0,'불 나온다');put(T(53,.05),pop(380),-19,0,'');put(T(56,.72),thud(240,.04),-10,0,'탁');put(T(57,.1),I['trom'][:int(.8*SR)],-24,0,'수상함')
put(T(59,.55),sweep(.6,180,900)*env(.6,.05,.35),-20,0,'쑥쑥');put(T(60,.8),fire(1.0),-14,0,'화르륵');put(T(61,.45),sweep(.4,900,260)*env(.4,.01,.2),-19,0,'');put(T(61,.8),I['ear'],-19,.2,'반지');put(T(62,.55),I['harp'],-23,0,'둥둥');put(T(63,.4),meow(),-17,.2,'냐옹')
[put(T(64,.4,i*.42),heart(),-17,0,'두근') for i in range(4)];put(T(65,.6),pop(520),-20,0,'');put(T(67,0),I['harp'],-19,0,'떠오름');put(T(68,.1),whoosh(1.2),-22,0,'하늘');put(T(73),growl(1.5),-11,0,'꼬르르륵');put(T(74,.1),pop(260),-18,0,'');put(T(74,.75),sweep(1.1,1100,160)*env(1.1,.05,.8),-19,0,'떨어진다');put(T(75,.05),np.pad(flt(nz(.6),'band',[600,5000])*env(.6,.002,.18),(0,0)),-12,0,'낙엽');put(T(75,.05),thud(70,.12),-14,0,'풍덩')
put(T(77,.75),thud(90,.1),-17,0,'하필');[put(T(80,f),slide(.35,200,900),-20,0,'수레') for f in(.2,.62)];[put(T(80,f),thud(80,.07),-19,0,'한 발') for f in(.42,.9)];put(T(82,.5),I['ear'],-24,0,'')
put(T(83,.6),pop(300),-17,0,'헉');put(T(84,0,-.25),dial(.22),-28,.2,'전화');put(T(89,.75),click(),-13,.2,'뚝');put(T(89,.95),np.concatenate([dial(.2),np.zeros(int(.12*SR)),dial(.2)]),-28,.2,'뚜뚜');[put(T(90,f),x,-19,p,'요리') for f,x,p in((.2,tick(900),-.2),(.5,slide(.3,400,1800),.1),(.8,fire(.7)*.7,.2))];put(T(91,0),I['tada'][:int(.45*SR)],-19,0,'짠');put(T(91,.6),thud(70,.12),-13,0,'숯');put(T(92,.4),bite(),-18,0,'바삭')
put(T(94,.8),thud(200,.04),-18,0,'벽보');put(T(95,.6),I['tada'],-18,0,'휴가');C(97,3);put(T(98,.1),fire(.9),-17,0,'눈에 불');put(T(99,.25),pop(480),-20,0,'')
put(T(100,.5),I['ear'],-25,0,'');put(T(101,.4),pop(420),-21,0,'');C(102,3,-20);bed(T(103),EN(14),simmer(EN(14)-T(103)+.2),-38,'된장 끓는 소리',.4,.3)
put(T(104,0,-.1),I['roll'],-20,0,'시작');put(T(104,.9),I['tada'],-18,0,'빰');[put(T(105,.35,i*.17),flute(f,.17)+flute(f*1.26,.17),-21,0,'코피리') for i,f in enumerate((880,988,1109,988,880,740,880,1109))];put(T(106,.1),I['harp'],-22,0,'접시');C(106,2);put(T(108,.6),thud(120,.05),-20,0,'');put(T(109,.1),I['roll'],-21,0,'마지막');[put(T(110,.1+.3*i),pop(420+90*i),-18,(i-1)/2,'불 분신 둥둥') for i in range(3)];[put(T(111,.35,i*.12),pop(400+50*i),-17,(-.2,.2)[i%2],'먹기') for i in range(7)];put(T(111,1),growl(.35),-15,0,'꿀꺽');put(T(112),I['ear'],-18,0,'엄마 목소리')
put(T(114,.4),growl(.9),-20,0,'배가 따뜻');[put(T(115,.25,i*.1),pop(480+60*i),-14,(i-2)/3,'뿅') for i in range(5)];put(T(115,.75),sweep(.5,1000,240)*env(.5,.01,.25),-17,0,'작아짐');put(T(116,.1),I['harp'],-22,0,'둥둥');[put(T(116,.5,i*.33),fire(.7),-14,(-.5,.5,0,.4)[i%4],'펑') for i in range(4)];put(T(117,.4),boing(),-17,0,'머리 묶임');put(T(118,.15),pop(500),-21,0,'')
put(T(120,.1),I['ear'],-18,0,'연근');bed(T(121),T(129,.55),fan(T(129,.55)-T(121)+.1),-27,'환풍기',.8,.05);[put(T(n,0,-.02),thud(60,.14),-12,0,'숫자') for n in(122,123,124)];put(T(125,0,-.05),whoosh(.4),-14,0,'에잇');put(T(125,.3),I['gong'],-15,0,'')
put(T(126,.1),I['choir'],-17,0,'도시락 빛');put(T(127,.75),bite(),-17,0,'한입');[put(T(128,f),sweep(.5,60,190)*env(.5,.02,.25)+.7*thud(50,.18),-10,0,'쑥') for f in(.42,.57,.72)];[put(T(128,.5,i*.12),tick(2600),-20,(-.4,.4)[i%2],'단추') for i in range(4)];put(T(129,.2),thud(52,.2),-11,0,'천장');put(T(129,0,1.1),thud(70,.12),-12,.2,'손바닥');put(T(130,.1),pop(240)[:int(.1*SR)],-15,0,'폭');[put(T(131,.02,i*.05),pop(420+40*i),-19,(i-2)/3,'헐') for i in range(5)];put(T(132,.1),thud(46,.2),-17,0,'')
put(T(138,1),thud(260,.03),-28,0,'')
put(T(141,0,-.12),crash(),-7,0,'문 쾅');put(T(142,.3),I['gong'],-17,0,'국자');put(T(143,.05),pop(420),-20,0,'');[put(T(145,.12+.17*i),slide(.12,1200,3800),-23,(i-2)/3,'한 숟갈') for i in range(5)];put(T(146,.05),slide(.4,500,2600),-19,0,'후루룩');put(T(146,.65),I['harp'],-21,0,'하나로');put(T(147,0),pop(700),-12,0,'뿅');put(T(148,.15),sweep(1.2,320,110)*env(1.2,.1,.8),-19,0,'스르륵');put(T(151,.4),I['ear'],-22,0,'')
put(T(152,0,-.1),I['roll'],-19,0,'두구두구');put(T(152,.7),I['tada'],-16,0,'일등');bed(T(152,.75),T(153,1.0),sum(np.roll(flt(nz(T(153,1)-T(152,.75)+.2),'band',[900,3500])*(np.sin(2*np.pi*(7+q)*tt(T(153,1)-T(152,.75)+.2)+q)>.3),q*900) for q in range(4)),-31,'박수',.1,.8);C(153,3);put(T(154,.6),slide(.25,2500,8000),-21,0,'봉투')
put(T(157,.35),slide(.5,250,1500),-21,0,'냉장고 문');[put(T(157,.55,i*.1),pop(420+45*i),-21,(i-3)/6,'꽉') for i in range(7)];put(T(158,.45),I['bell'][:int(1.2*SR)],-20,0,'하나 더');put(T(159,0,-.1),slide(.25,2500,8000),-21,0,'쪽지')
put(T(160,.6),thud(240,.04),-19,0,'뚜껑');put(T(161,0),bite(),-20,0,'');put(T(162,.5),I['ear'],-22,0,'');put(T(163,.5),sweep(.5,90,260)*env(.5,.02,.25),-13,0,'쑤욱');put(T(163,.55),pop(420),-17,0,'');put(T(165,.1),I['choir'],-25,0,'노란 빛');put(T(167,.45),pop(280),-17,0,'잠깐');put(T(167,.95),crickets(.9),-30,0,'귀뚜라미');put(T(168,.75),meow(),-15,.3,'냐옹')
# ---------- 음악 ----------
R=range;TUNE2=[[(1,0,1.5),(2,1.5,.5),(3,2,1),(5,3,1)],[(4,0,1.5),(3,1.5,.5),(2,2,2)],[(3,0,1.5),(5,1.5,.5),(8,2,1),(7,3,1)],[(6,0,1),(5,1,1),(1,2,2)]];CH2=[1,5,6,4]
Q=[];SH=[(70,(0,.5,1,1.5,2,2.5,3,3.5),38),(36,(0,2),58),(39,(1,3),34)]
def cue(nm,a,b,style,key=60,mode=M.MAJ,bpm=120,g=0,mom=False,tail=.5):
    n=max(1,round((b-a)*bpm/240));c=M.Cue('bap_'+LG+nm,key,mode,n*4,b-a,len(Q)+5);B=R(n);A2=R(min(1,n-1),n);sv=(M.TUNE,M.CH)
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
cue('01',S[1],EN(1),'sneak',57,m,132);cue('02',S[2],T(12,0),'uke',60,bpm=124,tail=.1);cue('02b',T(12,1.0),EN(3),'uke',65,bpm=128);cue('04',S[4],EN(4),'funny',52,m,112,-1);cue('05',S[5],T(32,0),'rush',55,m,138,tail=.1);cue('05b',T(33,.5),EN(5),'sneak',57,m,120,-1)
cue('06',S[6],EN(6),'show',58,bpm=126);cue('07',S[7],T(48,.55),'rush',57,m,132,tail=.15);cue('07b',T(50),EN(7),'sneak',54,m,112);cue('08',S[8],T(54,1.0),'funny',55,bpm=116);cue('08b',T(55),EN(8),'hush',57,m,72,-2);cue('09',S[9],EN(9),'uke',67,bpm=126)
cue('10',S[10],T(73),'bossa',65,bpm=116,tail=.05);cue('10b',T(75,.6),EN(10),'uke',65,bpm=116,g=-2);cue('11',S[11],EN(11),'folk',60,bpm=84,g=-1,mom=True,tail=1.4)
cue('12',S[12],T(89,.75),'funny',53,bpm=112,tail=.1);cue('12b',T(90),T(91,.55),'uke',62,bpm=120,tail=.05);cue('12c',T(92),EN(12),'piano',57,bpm=72,g=-1,mom=True,tail=1.4);cue('13',S[13],EN(13),'uke',62,bpm=130);cue('14',S[14],EN(14),'folk',55,bpm=88,g=-1,mom=True)
cue('15',S[15],T(109,1),'show',60,bpm=134);cue('15b',T(110),T(111,1),'rush',55,m,132,tail=.05);cue('16',S[16],T(121,.9),'chaos',57,m,150,tail=.2);cue('17',S[17],T(127,1),'hush',60,bpm=80,tail=.3);cue('17b',T(128),T(131),'epic',60,bpm=96,tail=1.2)
cue('18',S[18]+.3,T(138,1),'piano',57,m,66,-2,True,1.6);cue('18b',T(139,.0),EN(18),'warm',60,bpm=70,g=-1.5,mom=True,tail=.4);cue('19',T(142),T(144,1),'epic',57,m,112,-2,tail=.5);cue('19b',T(145),EN(19),'warm',62,bpm=84,mom=True,tail=1);cue('20',S[20],T(153,1),'show',65,bpm=130);cue('20b',T(154),EN(20),'piano',60,bpm=76,mom=True,tail=1)
cue('21',S[21],EN(21),'folk',64,bpm=96,mom=True);cue('22',S[22],T(167),'warm',60,bpm=80,mom=True,tail=.2);cue('22b',T(168),END,'uke',60,bpm=124,tail=.02)
bgm=np.zeros((N,2),np.float32);QUIET=('11','12c','14','18','18b','20b','21','22','08b','17','19b')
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
    o=O/f'엄마반찬_{LG}.mp4';subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14.5-L:.2f}dB,alimiter=limit=0.79:level=false:attack=3:release=80,apad','-t',str(ENDX),'-ar','48000','-c:a','aac','-b:a','256k','-movflags','+faststart',o],check=True);print(o)
