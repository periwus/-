import urllib.request,urllib.parse,re,json
from concurrent.futures import ThreadPoolExecutor
Q={'fr':['et si tu animation toi','et si tu étais mafia lycée','tu es secrètement le plus fort de l école','tout le monde te croit faible','chef de la mafia caché au lycée','dans cette ville il est interdit','et si tu pouvais histoire animée','ta crush et toi 24h','ta mère t a entraîné en secret','et si tu devenais riche','et si tu avais un pouvoir','tu es harcelé mais tu sais te battre','et si tu gagnais au loto animation','et si tu renaissais'],
'ko':['만약에 당신이 애니메이션','만약 네가 사실 마피아라면','사실 학교에서 제일 센 당신','왕따인데 사실 싸움을 잘한다면','만약 조직 보스인데 고등학생이라면','만약 초능력이 생긴다면','이 도시에서는 금지','만약 엄마가 몰래 훈련시켰다면','만약 네가 부자라면 만약에','짝사랑과 갇힌다면 만약에','만약 시간을 되돌릴 수 있다면 만약에','힘숨찐 만약 당신이','만약에 당신이 다시 태어난다면','만약 상상 애니'],
'ja':['もしも アニメ あなた','もしもあなたがマフィアのボスだったら 学校','いじめられっ子 実は最強 もしも','もしも超能力が使えたら 思考実験アニメ','この街では禁止 もしも','もしも大金持ちになったら','好きな人と閉じ込められたら もしも','もしも時間を戻せたら','母が秘密で鍛えていた もしも','もしもシリーズ アニメ 思考実験','実は学校で一番強い あなた','もしも生まれ変わったら アニメ'],
'en':['what if you animation story you','what if you were secretly a mafia boss in high school','everyone thinks you are weak but you are the strongest','bullied kid secretly a fighter what if','in this city it is forbidden to','what if your mom secretly trained you','what if you were secretly rich','what if you had a superpower animated','stuck with your crush 24 hours what if','what if you could rewind time','what if you were reborn with memories','pov you are the strongest animated']}
SP=['EgIIBA%3D%3D','CAMSBAgEEAE%3D']
H={'User-Agent':'Mozilla/5.0','Accept-Language':'ko'}
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=25).read().decode('utf8','ignore')
def num(s):
    s=(s or '').replace(',','');m=re.search(r'([\d.]+)\s*(만|천|억)?',s)
    return int(float(m[1])*{'만':1e4,'천':1e3,'억':1e8,None:1}[m[2]]) if m else 0
def job(a):
    g,q,sp=a;o=[]
    try:
        s=get('https://www.youtube.com/results?search_query='+urllib.parse.quote(q)+'&sp='+sp);j=json.loads(re.search(r'var ytInitialData = (\{.*?\});</script>',s)[1])
        def w(x):
            if isinstance(x,dict):
                if 'videoRenderer' in x:
                    v=x['videoRenderer'];
                    try:o.append(dict(id=v['videoId'],t=v['title']['runs'][0]['text'],ch=v['ownerText']['runs'][0]['text'],cid=v['ownerText']['runs'][0]['navigationEndpoint']['browseEndpoint']['browseId'],v=num(v.get('viewCountText',{}).get('simpleText','')),age=v.get('publishedTimeText',{}).get('simpleText',''),len=v.get('lengthText',{}).get('simpleText',''),g=g,q=q))
                    except KeyError:pass
                for y in x.values(): w(y)
            elif isinstance(x,list):
                for y in x: w(y)
        w(j)
    except Exception as e: print('실패',q,sp,str(e)[:60])
    return o
J=[(g,q,sp) for g in Q for q in Q[g] for sp in SP]
D={}
with ThreadPoolExecutor(8) as ex:
    for o in ex.map(job,J):
        for v in o: D.setdefault(v['id'],v)
def sec(l):
    p=[int(x) for x in l.split(':')] if re.match(r'^[\d:]+$',l or '') else [0];r=0
    for x in p:r=r*60+x
    return r
V=[v for v in D.values() if 180<=sec(v['len'])<=3600]
json.dump(V,open('v.json','w'),ensure_ascii=False)
print(len(D),len(V))
for g in Q:
    print('##',g)
    for v in sorted([x for x in V if x['g']==g],key=lambda x:-x['v'])[:28]: print(v['v'],v['age'],v['len'],v['ch'],'|',v['t'][:80])
