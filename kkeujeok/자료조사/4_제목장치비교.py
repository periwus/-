import json,re,statistics as st,math
rows=json.load(open('rows.json'))
F={'나만/유일한':r"only (one|guy|boy|girl|human|person)|the ONLY|only you|seul (gar|hum|à)|LE SEUL|나만|당신만|너만|유일|자신만|自分だけ|あなただけ|俺だけ",
'몰래/비밀/정체 숨김':r"secret|hid(den|ing)|pretend|faisant semblant|caché|몰래|비밀|사실|숨기|척|実は|隠し|装う|秘密",
'기간·숫자(몇 년/며칠/몇 시간)':r"\d+\s*(year|ans|jours|days|hours|heures|h\b|년|일 |일동|시간|年|日|時間)",
'가족 등장(엄마·할머니·아빠)':r"grand|mom|mère|dad|père|엄마|할머니|할아버지|아빠|母|父|おばあ|おじい",
'학교':r"school|école|lycée|class|학교|학생|전교|교실|学校|学生|クラス",
'회사·직장':r"company|boss at|job|work|entreprise|bureau|회사|직장|사장|알바|会社|社長|バイト",
'짝사랑':r"crush|짝사랑|짝녀|好きな人",
'다시 태어남':r"reborn|born|renai|태어난|환생|転生|生まれ|記憶を持った",
'괴롭히던 상대 뒤집기':r"bully|bullies|harcel|왕따|괴롭|いじめ|faible|약하|weak",
'감정·눈물·감각':r"cry|tear|pleur|larme|눈물|울|泣|涙|feel|ressent|느끼",
'돈':r"rich|money|million|riche|argent|€|부자|돈|억|재산|お金|億|cent|푼돈",
'금지·규칙':r"illegal|forbid|interdit|금지|안 되는|must|obligé|해야|禁止|had to"}
def q(l): return st.median(l)
base=[r['x'] for r in rows];print('전체 %d편 가운데 %.2f 3배이상 %.0f%%'%(len(base),q(base),100*sum(x>=3 for x in base)/len(base)))
for n,p in F.items():
    l=[r for r in rows if re.search(p,r['t'],re.I)];s=[r for r in l if r['sub']<1e5]
    # 채널별로 한 번씩만 세기
    by={}
    for r in l: by.setdefault(r['c'],[]).append(r['x'])
    print(n,len(l),'채널',len(by),'| 가운데 %.2f | 채널 고르게 %.2f | 3배+ %.0f%% | 작은채널 3배+ %.0f%%(%d)'%(q([r['x'] for r in l]),q([q(v) for v in by.values()]),100*sum(r['x']>=3 for r in l)/len(l),100*sum(r['x']>=3 for r in s)/max(1,len(s)),len(s)))
def show(n,p,k=22):
    l=sorted([r for r in rows if re.search(p,r['t'],re.I)],key=lambda r:-r['a']);print('\n###',n,len(l),'편, 채널',len({r['c'] for r in l}))
    for r in sorted(l,key=lambda r:-r['x'])[:k]: print('%.1f배'%r['x'],r['v'],'구독',r['sub'],'%.0f일전'%r['a'],r['ch'],'|',r['t'][:85])
    for lo,hi in((1,4),(4,8),(8,20),(20,46)):
        z=[r['x'] for r in l if lo<=r['a']<hi]
        if z: print('  %d~%d일 전: %d편, 가운데 %.2f배, 1배 못 넘김 %.0f%%'%(lo,hi,len(z),q(z),100*sum(x<1 for x in z)/len(z)))
show('마피아/조직',r"mafia|마피아|マフィア|조직 보스",20)
show('약한 줄 알았는데 최강',r"weak|faible|약하|약한|最弱|strongest|plus fort|최강",16)
show('몰래 훈련',r"(secret|몰래|비밀|秘密|내색).*(train|entra|훈련|단련|鍛)|(train|entra|훈련|단련|鍛).*(secret|몰래|비밀|秘密)",14)
show('짝녀 + 강제로 붙음',r"(crush|짝녀|짝사랑|好きな人).*(stuck|handcuff|갇|수갑|閉じ|enferm|coinc|menott)",10)
