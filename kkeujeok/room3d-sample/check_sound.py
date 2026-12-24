# 목소리가 음악·효과음에 묻히는 줄이 있는지 잰다
import json,os,numpy as np
from scipy.signal import butter,sosfilt
JA=bool(os.environ.get('JA'));O='out/ja' if JA else 'out'
z=np.load(O+'/stems.npz');r=12000;v,b,f=z['v'],z['b'],z['f'];bp=butter(2,[300,4000],'band',fs=r,output='sos');v,b,f=[sosfilt(bp,x) for x in(v,b,f)]
d=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-7);bad=[];A=[];B=[]
for p in json.load(open(O+'/voice_place.json')):
    i,j=int(p['t']*r),int((p['t']+p['d'])*r);V=v[i:j];n=len(V)//600;fr=lambda x:np.sqrt((x[i:j][:n*600].reshape(n,600)**2).mean(1));m=fr(v)>.012
    s=lambda x:20*np.log10(np.sqrt((fr(x)[m]**2).mean())+1e-7);q=(s(v)-s(b),s(v)-s(f));A.append(q[0]);B.append(q[1])
    if q[0]<11 or q[1]<8: bad.append((p['n'],round(p['t'],1),'음악보다',round(q[0]),'효과음보다',round(q[1]),p['say'][:18]))
print('목소리가 음악보다 (작은 쪽/가운데)',round(min(A),1),round(np.median(A),1),'효과음보다',round(min(B),1),round(np.median(B),1));print(*bad,sep='\n')
S=[0,15.37,49.7,61.83,82.9,104.03,128.57,148.67,177.07,190.67,227.03,245.4,252.57,307.3,314.17,334.1]
if JA: import itertools;S=[0,*itertools.accumulate(round((s['end']-s['start'])*30)/30 for s in json.load(open('../sokmaeum-ja/timeline.json')))]
for k in range(15): i,j=int(S[k]*r),int(S[k+1]*r);print(k+1,'목소리',round(d(v[i:j])),'음악',round(d(b[i:j])),'효과음',round(d(f[i:j])),'효과음 최대',round(20*np.log10(abs(f[i:j]).max()+1e-9)))
