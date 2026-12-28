# 완성된 본편에서 세로 쇼츠 한 편을 만든다: python3 쇼츠.py  -> 완성/공룡알_쇼츠_한국_완성.mp4
# 그림은 세로로 새로 뽑고(그림/세로.js), 소리는 본편에 쓴 완성/소리_ko.wav 를 그 자리만 잘라 잇는다
import json,subprocess,pathlib,os,re,numpy as np
from concurrent.futures import ThreadPoolExecutor as TP
B=pathlib.Path(__file__).resolve().parent;O=B/'완성';D=O/'쇼츠';D.mkdir(exist_ok=True);SR=48000;F=24
E={s['no']:s for s in json.loads((B/'그림/시간표_ko.js').read_text(encoding='utf8').split('=',1)[1].strip().rstrip(';'))}
L={l['n']:(s['no'],l) for s in E.values() for l in s['lines']};t=lambda n,x=0:L[n][1]['t']+x
# (장면, 부터, 까지)
SEG=[(1,0,t(2)),(5,t(52),t(59)),(8,t(84),t(85)),(8,t(87),t(95)),(8,t(95)+L[95][1]['act'][0],t(97))]
SEG=[(s,a,a+round((b-a)*F)/F) for s,a,b in SEG]
def go(j):
    i,(s,a,b)=j;f=D/f'{i}.mp4'
    if not f.exists():
        subprocess.run(['node','그리기.js','편',str(f)+'.tmp.mp4'],cwd=B/'그림',env={**os.environ,'N':'1','F':str(F),'T':f'{a},{b}','Q':f'?s={s}&v=1'},check=True);os.rename(str(f)+'.tmp.mp4',f)
# 긴 토막은 나눠서 한꺼번에 뽑는다
PART=[]
for s,a,b in SEG:
    n=round((b-a)*F);k=max(1,round(n/130))
    c=[round(n*i/k) for i in range(k+1)];PART+=[(s,a+c[i]/F,a+c[i+1]/F) for i in range(k)]
with TP(4) as p:list(p.map(go,enumerate(PART)))
(D/'차례.txt').write_text(''.join(f"file '{D}/{i}.mp4'\n" for i in range(len(PART))))
pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',O/'소리_ko.wav','-ac','2','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32).reshape(-1,2)
out=[];h=int(.012*SR)
for i,(s,a,b) in enumerate(SEG):
    x=pcm[round((E[s]['start']+a)*SR):][:round((b-a)*SR)].copy();r=np.linspace(0,1,h)[:,None]
    if i:x[:h]*=r
    q=int(.3*SR) if i==len(SEG)-1 else h;x[-q:]*=np.linspace(1,0,q)[:,None];out.append(x)
x=np.concatenate(out);(D/'소리.f32').write_bytes(x.astype(np.float32).tobytes())
raw=['-f','f32le','-ar',str(SR),'-ac','2','-i',str(D/'소리.f32')]
I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-hide_banner',*raw,'-af','ebur128=framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr)[-1])
o=O/'공룡알_쇼츠_한국_완성.mp4'
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',D/'차례.txt',*raw,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14.5-I:.2f}dB,alimiter=limit=0.79:level=false:attack=3:release=80','-c:a','aac','-b:a','224k','-ar','48000','-movflags','+faststart',o],check=True)
t0=0
for s,a,b in SEG:print(f'{t0:6.2f}초부터 장면 {s} {a:.2f}~{b:.2f}');t0+=b-a
print('길이',round(t0,3),'소리',round(len(x)/SR,3),'원래 크기',I,'그림',sum(round((b-a)*F) for _,a,b in PART))
