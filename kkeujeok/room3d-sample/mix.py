# 브루 mp3를 줄마다 잘라 장면 시간에 맞춰 놓고 영상에 붙인다: python3 mix.py [소리파일]  ->  out/속마음_전체_목소리.mp4
import json,subprocess,sys,pathlib,numpy as np
H=pathlib.Path(__file__).parent;M=H.parent/'sokmaeum-main';SR=48000;TEST='--test' in sys.argv;a=[x for x in sys.argv[1:] if x[0]!='-']
src=pathlib.Path(a[0]) if a else M/'audio/voice.mp3';SC=json.loads((M/'timeline.json').read_text(encoding='utf8'))
pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout,np.float32)
last=max(x['src'][1] for s in SC for x in s['lines'] if x['src']);L=len(pcm)/SR
print(f'소리 {L:.2f}초, 자막 끝 {last:.2f}초')
if abs(L-last)>1.5: sys.exit('소리와 자막의 길이가 다릅니다. 같은 프로젝트에서 받은 파일인지 확인이 필요합니다.')
nf=lambda f:int(subprocess.run(['ffprobe','-v','error','-show_entries','stream=nb_frames','-of','csv=p=0',f],capture_output=True,text=True,check=True).stdout)
fr=[nf(next((H/'out').glob(f"{s['no']:02}_*_음성맞춤.mp4"))) for s in SC];out=np.zeros(int(sum(fr)/30*SR)+1,np.float32);T=0;k=int(.008*SR);place=[]
for s,n in zip(SC,fr):  # 장면의 실제 장수로 시작 시각을 잡아 뒤로 갈수록 밀리지 않게 한다
    for x in s['lines']:
        if not x['src']: continue
        c=pcm[int(x['src'][0]*SR):int(x['src'][1]*SR)].copy();e=np.linspace(0,1,k);c[:k]*=e;c[-k:]*=e[::-1]
        i=int((T/30+x['t']-s['start'])*SR);c=c[:len(out)-i];out[i:i+len(c)]+=c;place.append((x['n'],i/SR))
    T+=n
w=H/'out/voice_track.wav';subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',w],input=out.tobytes(),check=True)
print('줄',len(place),'영상 길이',round(sum(fr)/30,2))
if not TEST:
    v=H/'out/속마음_전체_소리없음.mp4';o=H/'out/속마음_전체_목소리.mp4'
    subprocess.run(['ffmpeg','-y','-v','error','-i',v,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-ac','2','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',o],check=True);print(o)
