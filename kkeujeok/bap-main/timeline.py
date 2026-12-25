# 대본 + 목소리(있으면) -> tl_ko.js, tl_ja.js (장면과 줄의 시각), glyph.js (입체 글자 윤곽)
import re,json,pathlib,subprocess,sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
D=pathlib.Path(__file__).parent;F=D.parent/'sokmaeum-sample/node_modules/@fontsource'
sys.path.insert(0,str(D))
S=[];n=0
for l in (D/'script.txt').read_text(encoding='utf8').split('\n'):
    if l.startswith('# '):
        a=l[2:].split('|');S.append(dict(no=int(a[0]),ko=a[1],ja=a[2],lines=[]))
    elif l:
        n+=1;w,k,j,_,p=l.split('|');S[-1]['lines'].append(dict(n=n,who=w,ko=k,ja=j,pop=p))
POP={'개꿀':'最高','ㄷㄷㄷ':'ガクガク','ㄷㄷ':'ガクガク','ㅋㅋㅋ':'www','ㅋㅋㅋㅋ':'wwww','헐':'えっ','쑥쑥':'にょきっ','쑥쑥쑥':'むくむく','뿅':'ポンッ','뿅뿅':'ポポンッ','악':'いてっ','둥둥':'ふわふわ','꼬르륵':'ぐう〜','ㅈㅈ':'終わった','ㅈㅈㅈ':'終わった','에취':'ハクション','헉':'あっ','ㅠㅠ':'泣','아놔':'なんだよ','탁':'パタン','수상함':'あやしい','냐옹':'ニャー','두근두근':'ドキドキ','아':'あ','풍덩':'バサッ','하필':'よりによって','뚝':'プツッ','삐익':'ピー','꿀꺽':'ゴクッ','펑펑':'ボッ','쾅':'バーン','쑤욱':'むくっ'}
LEAD={1:0,2:.55,10:.4,11:.5,14:.5,17:.2,18:.6,19:.2,21:.3,22:.4};TAIL={10:.4,11:.8,14:.5,18:1.0,20:.5,22:1.2}
# 말이 끝난 뒤 더 쉬는 시간: 몸개그가 보일 자리
GP={'이겼어요.':.5,'근데 연근':.6,'커피가, 많':.6,'커피 열 잔은':.4,'한 입씩 남기면':.7,'엄마는 앞치마':.5,'살려 준':.4,'긁지 마':.3,'엄마. 대체':.4,'헉, 헉.':.3,'어? 불이':.5,'콩나물. 머':.4,'메추리알. 한':.4,'오 초 뒤에 나':.4,'아. 알아도':.5,'멸치는 멸치':.5,'그럼 시금':6.4,'그냥 시금':.6,'한 번 먹으면':.4,'안 알려':.4,'에, 에':.6,'눈을 떠':.4,'눈이 마주':.7,'아. 비듬':.5,'저를 살려':.4,'나, 나':.4,'일은 누가':.6,'아무도 안':.4,'백 번을':.4,'하아. 맛':.4,'뭐 먹냐고':.35,'자네는 몰라도':.35,'나무에':.4,'하수구':.5,'안 내려와':.6,'네? 어':.6,'지붕을':.7,'예쁘다':.3,'네?':.6,'지금이다':.3,'꼬르르':.4,'하. 십 분':.7,'다행히':.6,'그래도 밀어요':.5,'이상하죠':.6,'시금치는, 있':.4,'적당히가 적당히지':.4,'짠. 숯':.6,'그래도 먹어':.4,'엄마는 이걸':.7,'이건 운명이죠':.35,'김 대리는':.6,'서연 씨는 접':.5,'에라':.5,'아.':.6,'처음엔 배':.3,'그다음에':.5,'다섯 명이 전부':.5,'머리카락은':.3,'천장 환':.4,'오.':.35,'사.':.35,'삼.':.35,'에잇':.3,'도시락에서':.4,'그리고 커':.8,'천장에 머리':.4,'폭.':.9,'헐. 부장':.4,'응. 마지막':.5,'우리 어머니가':.4,'뺏길까':.7,'그걸 왜':.5,'자네도 누구':.9,'아이고, 내가':.4,'엄마예요':.3,'다시 하나':.5,'부장님도 스':.4,'아. 그게':.6,'어머니 뵙':.6,'부장님이 안':.6,'어? 하나가':.3,'흠. 우리':.4,'근데, 맛있군':.5,'그리고 부장님이':.5,'아. 엄마한테는':.6,'당신은 엄마':.5,'잠깐. 엄마':.5,'어. 야, 내':1.6}
SLOW={11:.25,18:.3}
def build(lang):
    vf=D/f'audio/{lang}.json';V=json.loads(vf.read_text(encoding='utf8')) if vf.exists() else None;T=0;out=[]
    for s in S:
        t=LEAD.get(s['no'],.12);L=[]
        for x in s['lines']:
            tx=x[lang];sn=re.findall(r'[^.?!。？！…]+[.?!。？！…]*\s*',tx)
            if V: v=V[str(x['n'])];d=v['d'];c=[[round(t+a,3),b] for a,b in v['cap']]
            else:
                r=.128 if lang=='ko' else .125;w=[len(q)*r+(.22 if q.strip()[-1] in '.?!。？！…' else 0) for q in sn];d=sum(w);c=[];u=t
                for q,z in zip(sn,w):c.append([round(u,3),q.strip()]);u+=z
            m=[]  # 짧은 자막은 앞 것과 붙인다
            for a,b in c:
                if m and len(m[-1][1])+len(b)<(19 if lang=='ko' else 17):m[-1][1]+=(' ' if lang=='ko' else '')+b
                else:m.append([a,b])
            e=d+next((v for k,v in GP.items() if x['ko'].startswith(k)),0)+.06+SLOW.get(s['no'],0)
            L.append(dict(n=x['n'],who=x['who'],t=round(t,3),v=round(d,3),d=round(e,3),cap=m,pop=(x['pop'] if lang=='ko' else POP[x['pop']]) if x['pop'] else ''));t+=e
        t+=TAIL.get(s['no'],.1);fr=round(t*30);out.append(dict(no=s['no'],title=s[lang],start=round(T/30,4),dur=round(fr/30,4),lines=L));T+=fr
    (D/f'tl_{lang}.js').write_text('window.BAP='+json.dumps(out,ensure_ascii=False)+';',encoding='utf8');print(lang,'길이',round(T/30,1),[x['dur'] for x in out]);return out
def outl(font,chars):
    o={}
    for f in sorted((F/font/'files').glob('*-400-normal.woff2')):
        need=[c for c in chars if c not in o]
        if not need:break
        t=TTFont(f);cm=t.getBestCmap();gs=t.getGlyphSet();U=t['head'].unitsPerEm
        for c in need:
            if ord(c) not in cm:continue
            g=cm[ord(c)];p=DecomposingRecordingPen(gs);gs[g].draw(p);C=[];q=[]
            for op,a in p.value:
                if op=='moveTo':q=[a[0]]
                elif op=='lineTo':q.append(a[0])
                elif op=='qCurveTo':
                    P=list(a)
                    if P[-1] is None:P=P[:-1]
                    for i in range(len(P)-1):
                        e=P[i+1] if i==len(P)-2 else ((P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);b=q[-1]
                        for k in (1/3,2/3,1):q.append(tuple((1-k)**2*b[z]+2*k*(1-k)*P[i][z]+k*k*e[z] for z in (0,1)))
                elif op=='curveTo':
                    b=q[-1]
                    for k in (.25,.5,.75,1):q.append(tuple((1-k)**3*b[z]+3*k*(1-k)**2*a[0][z]+3*k*k*(1-k)*a[1][z]+k**3*a[2][z] for z in (0,1)))
                else:
                    r=[q[0]]
                    for v in q[1:]:
                        if abs(v[0]-r[-1][0])+abs(v[1]-r[-1][1])>U*.004:r.append(v)
                    if len(r)>1 and abs(r[0][0]-r[-1][0])+abs(r[0][1]-r[-1][1])<U*.006:r.pop()
                    if len(r)>2:C.append([[round(v[0]/U,3),round(v[1]/U,3)] for v in r])
            o[c]=[round(gs[g].width/U,3),C]
    miss=[c for c in chars if c not in o];print(font,len(o),'없는 글자',miss);return o
if __name__=='__main__':
    K=build('ko');J=build('ja');ch=lambda A:sorted(set(''.join(s['title']+''.join(x['pop'] for x in s['lines']) for s in A)+'지게차x100kgOX!?.')-{' '})
    a=outl('black-han-sans',ch(K));b=outl('mochiy-pop-one',sorted(set(ch(J)+list('フォークリフト'))-set('지게차')))
    (D/'glyph.js').write_text('window.GLY='+json.dumps({'ko':a,'ja':b},ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
