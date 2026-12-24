# 자막마다 한 장씩 뽑아 보기: python3 stills.py [장 번호...]  -> room3d-sample/out/ja/sheet_*.jpg
import json,re,subprocess,sys,os,pathlib,shutil
from concurrent.futures import ThreadPoolExecutor
H=pathlib.Path(__file__).parent;R=H.parent/'room3d-sample';TM=json.loads(re.search(r'TIMING=(.*);',(H/'timing.js').read_text(encoding='utf8'))[1]);S1=json.loads((H/'data.js').read_text(encoding='utf8').split('JAD=',1)[1].rstrip().rstrip(';'))['S1']
ps=[f's{int(a):02}' if int(a)>1 else 'index' for a in sys.argv[1:]] or ['index',*TM]
def job(a):
    p,ts=a;return subprocess.run(['node','render.js',*map(str,ts)],cwd=R,env={**os.environ,'JA':'1','PAGE':p},capture_output=True,text=True).stderr
jobs=[]
for p in ps:
    K=S1['KEY'] if p=='index' else TM[p];shutil.rmtree(R/f'out/ja/stills_{p}',ignore_errors=True)
    ts=[round(a[0]+(b[0]-a[0])*.62,2) for a,b in zip(K,K[1:]) if b[0]-a[0]>.3];jobs+=[(p,ts[i::2]) for i in range(2)]
with ThreadPoolExecutor(4) as x: r=list(x.map(job,sorted(jobs,key=lambda j:-len(j[1]))))
print('\n'.join(sorted({l for e in r for l in e.splitlines()})) or '오류 없음')
for p in ps: subprocess.run(f"ffmpeg -y -loglevel error -pattern_type glob -i 'out/ja/stills_{p}/*.jpg' -vf 'scale=640:-1,tile=3x7:padding=4' -frames:v 1 out/ja/sheet_{p}.jpg",shell=True,cwd=R)
