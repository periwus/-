# 배경 음악: 주제 가락 하나를 장면마다 다른 악기와 빠르기로 연주한다 (악기 소리: MuseScore_General, 자유 이용 허락)
import mido,subprocess,pathlib,random,numpy as np
from concurrent.futures import ThreadPoolExecutor
SR=48000;SF='/usr/share/sounds/sf3/MuseScore_General_Full.sf3';TMP=pathlib.Path('/tmp/sokmaeum_music');TMP.mkdir(exist_ok=True)
MAJ=[0,2,4,5,7,9,11];MIN=[0,2,3,5,7,8,11]
# 가락 (음계 몇 번째 음, 박, 길이) 4마디, 화음은 1-6-4-5
TUNE=[[(3,0,1),(5,1,.5),(6,1.5,.5),(5,2,1),(3,3,1)],[(1,0,1),(3,1,.5),(5,1.5,.5),(6,2,2)],[(6,0,1),(8,1,.5),(6,1.5,.5),(5,2,1),(4,3,1)],[(5,0,1),(2,1,1),(3,2,.5),(2,2.5,1.5)]]
CH=[1,6,4,5]
class Cue:
    def __init__(s,name,key,mode,beats,sec,seed=1): s.name,s.key,s.sc,s.beats,s.sec=name,key,mode,beats,sec;s.bpm=beats/sec*60;s.n=[];s.r=random.Random(seed)
    def p(s,d,o=0): q,m=divmod(d-1,7);return s.key+12*(q+o)+s.sc[m]
    def add(s,prog,b,l,pit,v):  # prog -1 은 타악기
        if 0<=b<s.beats-1e-6: s.n.append((prog,b+s.r.uniform(-.006,.006)*(b>0),l,pit,max(1,min(127,int(v+s.r.uniform(-5,5))))))
    def chord(s,bar): r=CH[bar%4];return[r,r+2,r+4]
    def tune(s,prog,bars,o=0,v=80,stac=.9):
        for b in bars:
            for d,t,l in TUNE[b%4]: s.add(prog,b*4+t,l*stac,s.p(d,o),v+(6 if t==0 else 0))
    def off(s,prog,bars,o=0,v=58,l=.28,at=(1,3)):  # 뒷박 화음
        for b in bars:
            for t in at:
                for d in s.chord(b): s.add(prog,b*4+t,l,s.p(d if d<8 else d-7,o),v)
    def bass(s,prog,bars,o=-2,v=78,pat=((0,0,.9),(4,2,.9))):
        for b in bars:
            r=s.chord(b)[0];r=r-7 if r>4 else r
            for d,t,l in pat: s.add(prog,b*4+t,l,s.p(r+d+7,o-1),v)
    def arp(s,prog,bars,o=0,v=56,step=.5,order=(0,1,2,3,2,1,2,1),l=1.2):
        for b in bars:
            c=s.chord(b);c=[x-7 if c[0]>4 else x for x in c]+[c[0]+(0 if c[0]>4 else 7)]
            for i in range(int(4/step)): s.add(prog,b*4+i*step,l,s.p(c[order[i%len(order)]],o),v+(8 if i==0 else 0))
    def pad(s,prog,bars,o=0,v=50):
        for b in bars:
            for d in s.chord(b): s.add(prog,b*4,3.95,s.p(d if d<8 else d-7,o),v)
    def drum(s,bars,pat):
        for b in bars:
            for k,ts,v in pat:
                for t in ts: s.add(-1,b*4+t,.1,k,v)
    def end(s,progs,v=74,deg=(1,3,5,8),b=None):  # 끝맺는 한 방
        b=s.beats-1 if b is None else b
        for pr,o in progs:
            for d in deg: s.add(pr,b,.8,s.p(d,o),v)
    def render(s):
        mid=mido.MidiFile(ticks_per_beat=480);tr=mido.MidiTrack();mid.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=int(60e6/s.bpm)));ev=[];ch={-1:9};free=[c for c in range(16) if c!=9]
        for pr,b,l,pit,v in s.n:
            if pr not in ch: ch[pr]=free.pop(0);ev.append((0,-1,mido.Message('program_change',channel=ch[pr],program=pr)))
            a=max(0,int(b*480));ev+=[(a,1,mido.Message('note_on',channel=ch[pr],note=pit,velocity=v)),(max(a+20,int((b+l)*480)),0,mido.Message('note_off',channel=ch[pr],note=pit))]
        t=0
        for a,_,m in sorted(ev,key=lambda e:(e[0],e[1])): m.time=a-t;t=a;tr.append(m)
        f=TMP/(s.name+'.mid');w=TMP/(s.name+'.wav');old=f.read_bytes() if f.exists() and w.exists() else b'';mid.save(f)
        if f.read_bytes()!=old: subprocess.run(['fluidsynth','-ni','-q','-g','.5','-r',str(SR),'-T','wav','-O','float','-F',w,SF,f],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',w,'-f','f32le','-ac','2','-ar',str(SR),'-'],stdout=subprocess.PIPE,check=True).stdout,np.float32).reshape(-1,2).copy()
R=range
SWING=[(42,(0,1,2,3),44),(42,(.5,1.5,2.5,3.5),28),(37,(1,3),52),(36,(0,2),60)]
def cues(ST,END,at=lambda t:t):
    """(이름, 시작 초, 끝 초, 크기 dB, Cue). ST: 장면 시작 초"""
    Q=[];S=lambda n:ST[n];E=lambda n:ST[n+1] if n<15 else END
    def new(n,a,b,key,mode,beats,g): a,b=at(a),at(b);c=Cue(n,key,mode,beats,b-a,len(Q)+3);Q.append((n,a,b,g,c));return c
    # 1 회의: 살금살금
    c=new('01',S(1),E(1),57,MIN,32,0);B=R(8);c.tune(12,B,1,84,.5);c.tune(45,R(4,8),1,66,.4);c.off(45,B,0,60);c.bass(32,B);c.drum(B,SWING);c.n=[x for x in c.n if x[1]<31-.1];c.end([(45,1),(12,1),(32,-2)])
    # 2 택배: 신나는 우쿨렐레풍
    c=new('02',S(2),E(2),60,MAJ,68,0);B=R(16);c.tune(9,R(0,4),1,60);c.tune(78,R(4,16),1,62);c.tune(9,R(8,16),2,44);c.off(24,B,0,66,.35,(.5,1,1.5,2.5,3,3.5));c.bass(32,B);c.drum(B,[(70,(0,.5,1,1.5,2,2.5,3,3.5),40),(36,(0,2),58),(39,(1,3),34)]);c.end([(24,0),(9,2),(32,-2)],b=64)
    # 3 고양이와 눈싸움: 서부극
    c=new('03',S(3),E(3),62,MIN,24,0);B=R(6)
    for b in B:
        for t in(0,.75,1,1.75,2,2.75,3,3.75): c.add(25,b*4+t,.3,c.p([1,1,6,6,1,1][b]-(7 if b in(2,3) else 0),-1),70)
        c.add(47,b*4,.8,c.p([1,1,6,6,1,1][b],-3),64)
    for d,t,l in[(5,0,1.4),(8,1.5,.45),(7,2,2),(5,4,1.4),(8,5.5,.45),(9,6,2),(8,8,1.5),(6,9.5,.5),(5,10,2),(4,12,1.5),(3,13.5,.5),(2,14,2),(5,16,1.4),(8,17.5,.45),(7,18,2)]: c.add(78,t,l,c.p(d,1),76)
    c.end([(25,0),(45,0),(47,-2)],deg=(1,5,8),b=22)
    # 4 소개팅: 보사노바
    c=new('04',S(4),E(4),65,MAJ,40,0);B=R(10);c.tune(66,R(1,10),0,58,.95);c.off(4,B,0,58,.6,(0,1.5,3));c.bass(32,B,-2,70,((0,0,1.4),(4,1.5,.45),(4,2,1.4),(0,3.5,.45)));c.drum(B,[(42,(0,.5,1,1.5,2,2.5,3,3.5),32),(37,(0,1.5,3),44),(36,(0,1.5,2,3.5),42)])
    # 5 커피 내기: 승부
    c=new('05',S(5),E(5),55,MIN,48,0);B=R(12);c.arp(45,B,1,66,.5,(0,2,1,2,3,2,1,2),.3);c.tune(61,R(4,12),0,58,.5);c.bass(33,B,-2,82,((0,0,.4),(0,1,.4),(0,1.5,.4),(4,2.5,.4),(4,3,.8)));c.drum(B,[(36,(0,1,2,3),66),(54,(.5,1.5,2.5,3.5),40),(38,(1,3),42)]);c.n=[x for x in c.n if x[1]<44-.1];c.end([(61,0),(45,1),(33,-2)],b=44)
    # 6 층간소음: 밤의 살금살금
    c=new('06',S(6),E(6),52,MIN,48,-1.5);B=R(12);c.tune(70,R(0,8),0,76,.55);c.tune(71,R(8,12),1,60,.7);c.off(45,B,1,54);c.bass(45,B,-1,76);c.drum(B,[(37,(1,3),36),(42,(0,1,2,3),28)]);c.n=[x for x in c.n if x[1]<46-.1];c.end([(45,1),(71,1),(45,-1)],b=46)
    # 7 중고 책상: 흥정하다가 따뜻해진다
    c=new('07',S(7),E(7),55,MAJ,40,0);A=R(4);W=R(4,10);c.tune(71,A,1,70,.6);c.bass(58,A,-1,66);c.off(21,A,0,50);c.drum(A,[(42,(0,1,2,3),34),(37,(1,3),40)]);c.tune(0,W,1,62,1);c.arp(24,W,0,48);c.pad(49,W,0,44);c.bass(32,W,-2,56,((0,0,3.5),))
    # 8 속마음 맛집: 빠른 디스코 (마지막은 테이프가 늘어지듯 멈춘다)
    c=new('08',S(8),174.88,60,MIN,56,0);B=R(14);c.tune(27,B,1,74,.6);c.tune(61,R(4,14),0,54,.5);c.off(28,B,1,60,.2,(.5,1.5,2.5,3.5));c.bass(33,B,-2,84,((0,0,.4),(7,.5,.3),(0,1,.4),(7,1.5,.3),(0,2,.4),(7,2.5,.3),(4,3,.4),(7,3.5,.3)));c.drum(B,[(36,(0,1,2,3),76),(39,(1,3),56),(46,(.5,1.5,2.5,3.5),40),(42,(0,1,2,3),36)])
    # 9 서연: 띄엄띄엄 피아노
    c=new('09',S(9),187.37,57,MIN,12,-3)
    for d,t,l in[(8,0,3),(5,1,2),(3,2,2),(6,4,3),(3,5,2),(1,6,2),(4,8,3),(1,9,2),(5,10,2)]: c.add(0,t,l,c.p(d,0),46)
    c.pad(49,R(3),0,24)
    # 10 포장마차: 빗속 피아노 -> 침묵 -> 따뜻하게
    c=new('10a',S(10),217.3,57,MIN,32,-2);B=R(8);c.arp(0,R(0,7),-1,44,1,(0,2,3,2),2);c.tune(0,R(0,3),1,50,1);c.tune(0,R(4,7),1,46,1);c.pad(49,R(2,7),-1,30)
    c=new('10b',221.07,E(10)+.9,60,MAJ,8,-1);c.tune(0,R(2),1,58,1);c.arp(0,R(2),-1,46);c.pad(48,R(2),0,44);c.bass(42,R(2),-1,48,((0,0,3.9),))
    # 11 엄마 전화: 통화 기록이 쌓일 때부터
    c=new('11',234.51,E(11),57,MIN,12,-3);c.tune(0,R(3),1,44,1);c.arp(0,R(3),-1,34,1,(0,2,3,2),2)
    # 12 기차
    c=new('12',S(12),E(12),60,MAJ,12,-1);c.arp(25,R(3),0,60);c.tune(73,R(3),1,52,.95);c.bass(32,R(3),-2,52,((0,0,3.5),))
    # 13 엄마 집
    c=new('13a',S(13)+.5,263.08,60,MAJ,16,-2);c.arp(24,R(4),0,54);c.tune(21,R(4),0,40,.95);c.bass(32,R(4),-2,46,((0,0,3.5),))
    c=new('13b',263.2,268.75,57,MIN,8,-6);c.pad(49,R(1),-1,40);c.add(10,2,2,c.p(5,2),40);c.add(10,4,2,c.p(3,2),40);[c.add(48,4,4,c.p(d,-1),34) for d in(4,6,8)]
    c=new('13c',268.75,291.46,60,MAJ,32,0);B=R(7);c.tune(10,R(0,4),1,62,1);c.tune(0,R(4,7),1,60,1);c.tune(10,R(4,7),2,36,1);c.arp(0,B,-1,40);c.pad(49,R(2,7),0,36);c.tune(48,R(4,7),0,46,1);c.bass(42,R(4,7),-1,50,((0,0,3.9),));c.add(10,28,3,c.p(3,1),50);c.add(10,29.5,2,c.p(2,1),42);c.pad(49,[7],0,26)
    c=new('13d',295.59,E(13),60,MAJ,16,0);c.arp(0,R(4),-1,42);c.tune(0,R(0,2),1,48,1);c.tune(73,R(2,4),1,50,1);c.arp(24,R(2,4),0,46);c.pad(48,R(1,4),0,40);c.bass(32,R(2,4),-2,54,((0,0,1.9),(4,2,1.9)))
    # 14 두고 온 시계
    c=new('14',S(14),E(14),60,MAJ,12,0);c.tune(9,R(3),1,54);c.tune(0,R(3),1,54);c.arp(24,R(3),0,56);c.bass(32,R(3),-2,60);c.pad(48,R(3),0,34);c.drum(R(1,3),[(70,(0,.5,1,1.5,2,2.5,3,3.5),30)])
    # 15 또 월요일: 1장과 똑같이 -> 조용 -> 짬짜면 -> 밝게
    c=new('15a',S(15),323.0,57,MIN,18,0);B=R(5);c.tune(12,B,1,84,.5);c.off(45,B,0,60);c.bass(32,B);c.drum(B,SWING);c.n=[x for x in c.n if x[1]<16.9];c.end([(45,0),(32,-2)],70,(1,5),17)
    c=new('15b',327.65,331.77,60,MAJ,8,-.5);c.tune(78,R(2),1,62);c.tune(9,R(2),2,46);c.tune(12,R(2),1,60,.6);c.off(24,R(2),0,64,.35,(.5,1,1.5,2.5,3,3.5));c.bass(32,R(2));c.pad(48,R(2),0,40);c.drum(R(2),[(70,(0,.5,1,1.5,2,2.5,3,3.5),38),(36,(0,2),60),(39,(1,3),36)])
    c=new('15c',331.85,END,60,MAJ,4,-2)
    for t,d in((0,5),(.5,5),(1,6),(1.5,5)): c.add(45,t,.25,c.p(d,0),74);c.add(12,t,.25,c.p(d,1),66)
    c.end([(45,0),(12,1),(24,0),(32,-2)],80,(1,3,5,8),2.7)
    return Q
def render_all(Q):
    with ThreadPoolExecutor(3) as x: return list(x.map(lambda q:q[4].render(),Q))
