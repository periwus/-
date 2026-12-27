# 시간표에서 장면 시각을 읽어 올릴 글을 완성한다: python3 업로드글.py -> 유튜브_업로드정보.md (목소리로 시간이 바뀌면 다시 돌린다)
import json,pathlib
D=pathlib.Path(__file__).parent;t=(D/'업로드정보_틀.md').read_text(encoding='utf8')
for l in('ko','ja'):
    e=json.loads((D/f'그림/시간표_{l}.js').read_text(encoding='utf8').split('=',1)[1].strip().rstrip(';'));s=[(int(x['start']),x['title']) for x in e]
    assert s[0][0]==0 and all(b[0]-a[0]>=10 for a,b in zip(s,s[1:])),'장면 사이는 10초가 넘어야 한다'
    t=t.replace('{%s}'%l,'\n'.join(f'{a//60}:{a%60:02d} {n}' for a,n in s))
(D/'유튜브_업로드정보.md').write_text(t,encoding='utf8')
