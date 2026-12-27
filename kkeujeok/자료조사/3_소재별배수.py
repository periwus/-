import json,re,statistics as st,sys
from collections import defaultdict
R=json.load(open('c.json'));V=json.load(open('w.json'));N={v['cid']:v['ch'] for v in V};G={}
for v in V: G.setdefault(v['cid'],v['g'])
def days(a):
    m=re.search(r'(\d+)\s*(분|시간|일|주|개월|년)',a or '');
    return int(m[1])*{'분':0,'시간':1/24,'일':1,'주':7,'개월':30,'년':365}[m[2]] if m else 999
W=re.compile(r"et si|what if|if you|만약|もし|dans cette|in this c|도시|이라면|라면\?|다면|ils |tout le monde|secret|초능력|crush|pov|사실|된다면|했는데",re.I)
T=[('숨긴 강함(약한 줄 알았는데 최강)',r"약하|최강|제일 센|가장 센|힘숨|faible|plus fort|weak|strongest|最弱|最強|実は|いじめ|왕따|harcel|bull(y|ied)|괴롭|일진|싸움"),
('마피아·조직·암살자 정체 숨김',r"마피아|보스|조직|mafia|マフィア|ボス|암살|assassin|暗殺|갱|agent secret|스파이|spy|スパイ"),
('가족이 몰래 훈련',r"훈련|entra[iî]n|train(ed|ing)|鍛え|訓練|수련|weights|무게|중력|gravity|重り|poids"),
('금지된 도시·이상한 규칙 도시',r"도시|dans cette ville|in this city|금지|interdit|illegal|forbidden|街|禁止"),
('짝사랑·연애',r"짝사랑|짝녀|짝남|crush|好きな人|여자친구|남자친구|girlfriend|告白|연인|수갑|handcuff|恋|好意"),
('돈·부자·숨은 재산',r"돈|부자|억|재벌|riche|argent|€|rich|money|million|billion|お金|金持ち|億|로또|loto|宝くじ|fortune|대부호"),
('다시 태어남·기억 회귀',r"태어난|환생|기억|rena|reborn|souvenirs|memories|born|転生|生まれ|回帰|記憶|past life"),
('시간 되돌리기·미래',r"시간|과거|미래|되돌|temps|secondes|rewind|time|future|過去|時間|未来|타임"),
('초능력·신기한 능력',r"능력|초능력|pouvoir|power|투명|투시|마음|읽|날 수|염력|能力|透明|心|ability|동물|언어|animaux|langue|animals|language|숨|respir|breathe|jump|saut|speed|vitesse|점프|속도"),
('생존·좀비·갇힘',r"좀비|zombie|갇|생존|surviv|bunker|벙커|시ェ|ゾンビ|閉じ|サバイバル|coinc|stuck|외딴"),
('천재·지능',r"천재|IQ|지능|g[ée]nie|genius|天才|discipline")]
rows=[]
for c,r in R.items():
    vs=[(i,t,v,days(a),d) for i,t,v,a,d in r['vids']]
    old=[v for i,t,v,a,d in vs if a>=3]
    if len(old)<6: continue
    md=st.median(old)
    if md<300: continue
    wi=sum(bool(W.search(t)) for i,t,*_ in vs)
    if wi<max(4,len(vs)*.4): continue
    for i,t,v,a,d in vs:
        if a>=1.5 and a<=45: rows.append(dict(c=c,ch=N.get(c,''),g=G.get(c),t=t,v=v,a=a,x=v/md,md=md,sub=r['sub'],id=i,th=next((n for n,p in T if re.search(p,t,re.I)),'기타')))
json.dump(rows,open('rows.json','w'),ensure_ascii=False)
print('채널',len({r['c'] for r in rows}),'영상',len(rows))
D=defaultdict(list)
for r in rows: D[r['th']].append(r)
print('소재 | 편수 | 채널수 | 가운데 배수 | 3배이상% | 10만이상% | 최근7일비중%')
for n,l in sorted(D.items(),key=lambda x:-st.median(r['x'] for r in x[1])):
    print(n,'|',len(l),'|',len({r['c'] for r in l}),'|%.2f|%.0f|%.0f|%.0f'%(st.median(r['x'] for r in l),100*sum(r['x']>=3 for r in l)/len(l),100*sum(r['v']>=1e5 for r in l)/len(l),100*sum(r['a']<=7 for r in l)/len(l)))
print('\n작은 채널에서 크게 터진 것 (구독 10만 미만, 5배 이상, 5만회 이상)')
for r in sorted([r for r in rows if r['sub']<1e5 and r['x']>=5 and r['v']>=5e4],key=lambda r:-r['x'])[:45]: print('%.0f배'%r['x'],r['v'],'구독',r['sub'],'%.0f일'%r['a'],r['g'],r['ch'],'|',r['th'][:8],'|',r['t'][:70])
