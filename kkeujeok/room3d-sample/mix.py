# 브루 목소리를 줄마다 잘라 장면 시간에 맞춰 놓고 영상에 붙인다: python3 mix.py [소리파일]  ->  out/속마음_전체_목소리.mp4
import json,os,subprocess,sys,pathlib,numpy as np
H=pathlib.Path(__file__).parent;JA=bool(os.environ.get('JA'));M=H.parent/('sokmaeum-ja' if JA else 'sokmaeum-main');O=H/('out/ja' if JA else 'out');SR=48000;TEST='--test' in sys.argv;a=[x for x in sys.argv[1:] if x[0]!='-']
src=pathlib.Path(a[0]) if a else M/('audio/tight.flac' if JA else 'audio/voice.flac');SC=json.loads((M/'timeline.json').read_text(encoding='utf8'))
pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32)
LN=[x for s in SC for x in s['lines'] if x['src']];last=max(x['src'][1] for x in LN);L=len(pcm)/SR
print(f'소리 {L:.2f}초, 자막 끝 {last:.2f}초')
if abs(L-last)>1.5: sys.exit('소리와 자막의 길이가 다릅니다. 같은 프로젝트에서 받은 파일인지 확인이 필요합니다.')
h=SR//100;db=20*np.log10(np.sqrt((pcm[:len(pcm)//h*h].reshape(-1,h)**2).mean(1))+1e-7)  # 0.01초마다 소리 크기

def snap(t):  # 자막 경계가 말 한가운데면 0.35초 안의 가장 가까운 조용한 곳으로 옮긴다
    c=round(t*100);quiet=lambda i:i-2<0 or i+2>len(db) or db[i-2:i+2].max()<-45
    return next((i/100 for d in range(36) for i in (c-d,c+d) if quiet(i)),t)

def speech(c):  # 말하는 부분만 잰 크기
    e=np.sqrt((c[:len(c)//h*h].reshape(-1,h)**2).mean(1));e=e[e>.01];return 20*np.log10(np.sqrt((e**2).mean())) if len(e) else None

cut=[(snap(x['src'][0]),snap(x['src'][1])) for x in LN]
for x,(p,q) in zip(LN,cut):
    if max(abs(p-x['src'][0]),abs(q-x['src'][1]))>.04: print('경계 옮김',x['n'],x['src'],'->',(p,q),x['say'])
lv=[speech(pcm[int(p*SR):int(q*SR)]) for p,q in cut];mid=np.median([v for v in lv if v is not None])
nf=lambda f:int(subprocess.run(['ffprobe','-v','error','-show_entries','stream=nb_frames','-of','csv=p=0',f],capture_output=True,text=True,check=True).stdout)
fr=[round((s['end']-s['start'])*30) if JA else nf(next(O.glob(f"{s['no']:02}_*_음성맞춤.mp4"))) for s in SC];out=np.zeros(int(sum(fr)/30*SR)+1,np.float32);T=0;k=int(.008*SR);place=[];j=0
for s,n in zip(SC,fr):  # 장면의 실제 장수로 시작 시각을 잡아 뒤로 갈수록 밀리지 않게 한다
    for x in s['lines']:
        if not x['src']: continue
        (p,q),v=cut[j],lv[j];j+=1
        c=pcm[int(p*SR):int(q*SR)].copy();e=np.linspace(0,1,k);c[:k]*=e;c[-k:]*=e[::-1]
        if v is not None: c*=10**(np.clip((mid-v)*.7,-5,5)/20)  # 목소리마다 다른 크기를 7할만 고르게
        i=int((T/30+x['t']-s['start']+p-x['src'][0])*SR);c=c[:len(out)-i];out[i:i+len(c)]+=c;place.append({'n':x['n'],'t':i/SR,'d':len(c)/SR,'say':x['say']})
    T+=n
(O/'voice_place.json').write_text(json.dumps(place,ensure_ascii=False),encoding='utf8')
w=O/'voice_track.wav';subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_f32le',w],input=out.tobytes(),check=True)
print('줄',len(place),'영상 길이',round(sum(fr)/30,2),'줄 크기 범위',round(min(x for x in lv if x is not None),1),round(max(x for x in lv if x is not None),1))
print('겹치는 줄',[(p['n'],round(p['t']+p['d']-q['t'],3)) for p,q in zip(place,place[1:]) if p['t']+p['d']>q['t']+.002])
if not TEST:
    r=subprocess.run(['ffmpeg','-i',w,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;I=float(r[r.rindex('I:')+2:].split()[0])
    af=f'volume={-15-I:.2f}dB,alimiter=limit=0.8:level=false:attack=3:release=60'
    v=O/'속마음_전체_소리없음.mp4';o=O/'속마음_전체_목소리.mp4'
    subprocess.run(['ffmpeg','-y','-v','error','-i',v,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af',af,'-ar','48000','-ac','2','-c:a','aac','-b:a','192k','-movflags','+faststart',o],check=True);print('원래 크기',I,o)
