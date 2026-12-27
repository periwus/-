import json,re,statistics as st
from concurrent.futures import ThreadPoolExecutor
exec(open('1_영상모으기.py').read().split("SP=[")[0].split("Q={")[0]); H={'User-Agent':'Mozilla/5.0','Accept-Language':'ko'}
src=open('1_영상모으기.py').read(); exec(src[src.index("def get(u)"):src.index("def job(a)")])
V=json.load(open('v.json'))
W=re.compile(r"et si|what if|if you|만약|もし|dans cette|in this c|이 도시|この街|everyone thinks|ils (le|me|pens)|tout le monde te|secret|초능력|crush|pov|사실",re.I)
X=re.compile(r"peppa|bluey|elf|역사|history|jesus|드라마|몰아보기|short film|nightfall|ceo",re.I)
V=[v for v in V if W.search(v['t']) and not X.search(v['t']+v['ch'])]
C={}
for v in V: C[v['cid']]=max(C.get(v['cid'],0),v['v'])
ids=[c for c,_ in sorted(C.items(),key=lambda x:-x[1]) if C[c]>=1500][:230]
def ch(c):
    try:
        s=get(f'https://www.youtube.com/channel/{c}/videos');j=json.loads(re.search(r'var ytInitialData = (\{.*?\});</script>',s)[1]);r=[]
        def w(x):
            if isinstance(x,dict):
                if 'lockupViewModel' in x:
                    q=x['lockupViewModel'];m=json.dumps(q,ensure_ascii=False);vv=re.search(r'조회수 ([\d.,]+[만천억]?)회',m);a=re.search(r'"content": "([^"]*전)"',m);t=q.get('metadata',{}).get('lockupMetadataViewModel',{}).get('title',{}).get('content','');d=re.search(r'"text": "([\d:]+)"',m)
                    r.append((q.get('contentId'),t,num(vv[1]) if vv else 0,a[1] if a else '',d[1] if d else ''))
                if 'videoRenderer' in x:
                    q=x['videoRenderer'];r.append((q.get('videoId'),q['title']['runs'][0]['text'],num(q.get('viewCountText',{}).get('simpleText','')),q.get('publishedTimeText',{}).get('simpleText',''),q.get('lengthText',{}).get('simpleText','')))
                for y in x.values(): w(y)
            elif isinstance(x,list):
                for y in x:w(y)
        w(j);sub=re.search(r'구독자 ([\d.,]+[만천억]?)명',s)
        return c,dict(sub=num(sub[1]) if sub else 0,vids=r[:30])
    except Exception as e: return c,dict(err=str(e)[:50],vids=[],sub=0)
with ThreadPoolExecutor(10) as ex: R=dict(ex.map(ch,ids))
json.dump(R,open('c.json','w'),ensure_ascii=False);json.dump(V,open('w.json','w'),ensure_ascii=False)
print(len(V),len(ids),'읽음',sum(1 for r in R.values() if len(r['vids'])>=5),'오류',[r.get('err') for r in R.values() if r.get('err')][:3])
print(list(R.items())[0][1]['sub'],list(R.values())[0]['vids'][:4])
