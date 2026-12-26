# 시험본 소리: 목소리(지금 완성본과 같은 녹음) + 효과음 + 짧은 음악 -> out/mix.wav -> out/팔씨름_새방식.mp4
import json,re,subprocess,pathlib,sys,numpy as np,mido
from scipy.signal import butter,sosfilt,sosfiltfilt,resample_poly
R3=pathlib.Path(__file__).resolve().parent.parent/'room3d-sample';sys.path.insert(0,str(R3));import music as M,os
O=pathlib.Path(__file__).resolve().parent/'out';B=R3.parent/'3h-main';SR=48000;DUR=13.1;N=int(DUR*SR);rng=np.random.default_rng(5);LG='cut';W=lambda t:t;even=np.arange;H=R3;os.chdir(R3)
a=(R3/'sound.py').read_text(encoding='utf8');exec(a[a.index('# ---------- 소리 재료'):a.index('FZ=[')])
b=(R3/'sam_sound.py').read_text(encoding='utf8');exec(b[b.index('# ---------- 새 소리'):b.index('# ---------- 어디에')]);R=range;Q=[];TUNE2=CH2=None;SH=[(70,(0,.5,1,1.5,2,2.5,3,3.5),38),(36,(0,2),58),(39,(1,3),34)];exec(b[b.index('def cue('):b.index('m=M.MIN;S=ST')])
V=json.loads((B/'audio/ko.json').read_text());pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',B/'audio/ko_tight.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32)
voice=np.zeros(N,np.float32)
for n,t,c0,c1 in((176,.2,0,None),(188,4.05,2.6,None),(189,4.72,0,None),(194,5.8,1.33,None),(195,7.3,0,None),(196,10.05,0,None),(197,10.95,0,1.42)):
    s,e=V[str(n)]['src'];x=pcm[int((s+c0)*SR):int((e if c1 is None else s+c1)*SR)].copy();k=240;x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k);i=int(t*SR);voice[i:i+len(x)]+=x[:N-i]
e=np.sqrt(np.convolve(voice[::48]**2,np.ones(400)/400,'same'));voice*=10**(-19/20)/np.sqrt((e[e>.01]**2).mean())
H1,H2=2.93,10.1
bed(0,9.4,crowd(9.6),-38,'관중',.2,.3);put(1.5,whoosh(.3),-20,0,'당겨 봄');put(1.6,creak(.6),-18,.3,'부들');put(2.3,creak(.6),-17,.3,'부들')
put(H1-.1,whoosh(.25),-15,0,'휙');put(H1,crash(),-9,0,'넘어감');put(H1+.05,whoosh(.9),-13,.3,'날아감');put(H1+.1,down(.8,1100,240),-20,.3,'날아감');put(H1+.25,cheer(1.3),-19,0,'함성')
put(3.95,whoosh(.3),-21,0,'컷');put(4.1,steps(4,.42,170),-20,.2,'걸음');put(5.7,whoosh(.25),-24,0,'컷');put(6.48,clap(),-13,0,'손 잡기');put(6.5,thud(90,.1),-14,0,'손 잡기');put(8.7,whoosh(.35),-20,.2,'컷');put(9.04,dang(1400,.8),-20,.2,'안경');put(9.45,dang(392,.9),-17,0,'열 시');[put(9.42+.3*i,heart(),-14,0,'두근') for i in range(2)]
put(H2-.13,whoosh(.2),-13,0,'휙');put(H2,crash(),-4,0,'쾅');put(H2+.01,thud(44,.35),-6,0,'쾅');put(H2+.04,crack(.7),-12,.1,'쪼개짐');put(H2+.12,whoosh(.8),-15,-.4,'날아감');put(H2+.2,cheer(2.4),-15,0,'함성');put(10.86,thud(80,.14),-10,-.3,'쿵 눕다');[put(11.5+.21*i,clap()*.5,-22,.2,'손 털기') for i in range(3)];put(12.55,pop(520),-20,-.3,'')
cue('a',0,3.0,'show',60,bpm=140,tail=.05);cue('b',4.0,9.4,'sneak',57,M.MIN,126,tail=.05);cue('c',10.9,DUR-.05,'funny',55,bpm=112,tail=.04)
bgm=np.zeros((N,2),np.float32)
for nm,s,z,q,c,tl in Q:
    x=c.render();n=int((z-s)*SR);k=max(1,int(tl*SR));x=x[:n+k].copy();x*=10**((-24.5+q)/20)/(np.sqrt((x[:n]**2).mean())+1e-9);x[-k:]*=np.linspace(1,0,k)[:,None];i=int(s*SR);x=x[:N-i];bgm[i:i+len(x)]+=x
on=(np.sqrt(np.convolve(voice[::48]**2,np.ones(60)/60,'same'))>.012).astype(float);dk=np.zeros(len(on));z=0
for i,o in enumerate(on): z+=(o-z)*(1/50 if o>z else 1/320);dk[i]=z
dk=np.interp(np.arange(N),np.arange(len(dk))*48,dk)[:,None];mix=np.stack([voice,voice],1)+bgm*10**(-8*dk/20)+fx*10**(-3.5*dk/20);mix[-4800:]*=np.linspace(1,0,4800)[:,None]
w=O/'mix.wav';subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',w],input=mix.astype(np.float32).tobytes(),check=True)
r=subprocess.run(['ffmpeg','-i',w,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;L=float(r[r.rindex('I:')+2:].split()[0])
subprocess.run(['ffmpeg','-y','-v','error','-i',O/(os.environ.get('OUT','소리없음')+'.mp4'),'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14.5-L:.2f}dB,alimiter=limit=0.79:level=false:attack=3:release=80','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',O/(os.environ.get('TO','팔씨름_새방식')+'.mp4')],check=True);print('크기',L,'효과음',len(LOG))
