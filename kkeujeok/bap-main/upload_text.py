# 시간표에서 장면 시각을 읽어 올릴 글을 완성한다: python3 upload_text.py
import subprocess,json
r=json.loads(subprocess.check_output(['node','-e','const fs=require("fs");global.window={};const o={};for(const l of["ko","ja"]){eval(fs.readFileSync("tl_"+l+".js","utf8"));o[l]=window.BAP.map(s=>[s.start,s.title])}console.log(JSON.stringify(o))']))
t=open('업로드정보_틀.md',encoding='utf8').read()
for l,q in r.items():
    s=[(int(a),n) for a,n in q];s=[x for i,x in enumerate(s) if i==len(s)-1 or s[i+1][0]-x[0]>=10]  # 10초보다 짧은 장은 앞 구간에 합친다
    assert s[0][0]==0 and all(b[0]-a[0]>=10 for a,b in zip(s,s[1:])),'장면 사이는 10초가 넘어야 한다'
    t=t.replace('{%s}'%l,'\n'.join(f'{a//60}:{a%60:02d} {n}' for a,n in s))
open('유튜브_업로드정보.md','w',encoding='utf8').write(t)
