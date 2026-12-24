# 실제 말소리 시각(timeline.json, voice.srt) <-> 장면을 만들 때 쓴 어림 시각을 짝지어 timing.js 로 저장: python3 match.py
import re,json,pathlib
H=pathlib.Path(__file__).parent;M=H.parent/'sokmaeum-main';han=lambda t:re.sub(r'[^가-힣0-9A-Za-z]','',t).replace('1분','일분')
A,B=[json.loads((M/f).read_text(encoding='utf8')) for f in('timeline_어림값.json','timeline.json')]
sec=lambda x:(lambda h,m,s:int(h)*3600+int(m)*60+float(s))(*x.replace(',','.').split(':'))
CL=[(sec(a),sec(b),han(t)) for a,b,t in re.findall(r'(\S+) --> (\S+)\n(.*?)(?=\n\s*\n|\Z)',(M/'audio/voice.srt').read_text(encoding='utf8'),re.S)]
out={}
EX={2:{'세상이멈춰요':13.45}}  # 글자로 못 찾는 곳은 직접
for s0,s1 in zip(A,B):
    no=s0['no']
    if no==1: continue  # 1장은 main.js 에서 따로 맞춤
    js=(H/f's{no:02}.js').read_text(encoding='utf8');con={k:float(v) for k,v in re.findall(r'\b([A-Z]{2,5})=(\d+\.?\d*)\b',js)}
    num=lambda v:con.get(v) if re.match('[A-Z]',v) else float(v)
    cue=[(num(a),han(t)) for a,t in re.findall(r"\[([\d.]+|[A-Z]+),'([^']+)'\]",js)]+[(num(a),han(t)) for a,t in re.findall(r"\{a:([\d.]+),b:[\d.]+,s:'([^']+)'",js)]+[(num(a),han(t)) for a,t in re.findall(r"think\(t,([\d.]+),[\d.]+,'([^']+)'",js)]
    cue=sorted(c for c in cue if c[0] is not None and c[1]);K=[(0,0)] if s1['lines'][0]['t']>s1['start'] else []
    for x,y in zip(s0['lines'],s1['lines']):
        a,b=x['t']-s0['start'],y['t']-s1['start'];full=han(x['say']);f=[q for q,z in cue if a-.05<=q<a+x['d']*.45 and full.startswith(z)] if full else []
        if f: a=max(a,f[0]) if K or f[0]-a<.8 else a
        if a or not K: K.append((round(b,3),round(a,3)))
        if not y['src']: continue
        inner=[c for c in CL if c[0]>=y['src'][0]-.002 and c[1]<=y['src'][1]+.002];pos=0
        for ca,_,t in inner:
            if pos:
                hit=[q for q,z in cue if a+.05<q<x['t']-s0['start']+x['d']-.05 and (full[pos:].startswith(z) or z.startswith(full[pos:pos+len(t)]) or (full.startswith(z) and z[pos:]==t and any(full[:pos].startswith(w) and v<q for v,w in cue)))]
                if t in EX.get(no,{}): hit=[EX[no][t]]
                if hit: K.append((round(b+ca-y['src'][0],3),round(hit[0],3)))
                else: print(f"  {no}장 {x['n']}번: 짝 없음 '{full[pos:pos+len(t)]}'")
            pos+=len(t)
    K.append((round(s1['end']-s1['start'],3),con['END'] if 'END' in con else float(re.search(r'END:([\d.]+)',js)[1])))
    sl=[(K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]) for i in range(len(K)-1)]
    print(no,'빠르기',' '.join(f'{v:.2f}' for v in sl),*['<<<' for v in sl if not .55<v<1.7]);out[f's{no:02}']=K
(H/'timing.js').write_text('// match.py 가 만든 파일. [실제 시각, 이야기 시각]\nexport const TIMING='+json.dumps(out)+';\n',encoding='utf8')
