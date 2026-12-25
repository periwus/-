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
POP={'ㄷㄷㄷ':'ガクガク','ㄷㄷ':'ガクガク','ㅋㅋㅋ':'www','헐':'えっ','x100':'x100','꼬르륵':'ぐう〜','냠':'ぱくっ','ㅈㅅㅈㅅ':'すみません','ㅃㅇ':'バイバイ','탁':'パタン','수상함':'あやしい','ㅋㅋㅋㅋ':'wwww','아놔':'なんだよ','아깝':'もったいない','헉':'あっ','ㅠㅠ':'泣','1초':'1秒','0.5초':'0.5秒','쿵':'ドン','냐옹':'ニャー','지게차':'フォークリフト','두근두근':'ドキドキ','톡':'ちょん','ㅌㅌ':'逃げろ','끼이익':'ギイイ','개꿀':'最高','뚝':'プツッ','슝':'びゅーん','앗뜨':'あちっ','털썩':'バタッ','쌩':'ビューン'}
LEAD={1:0,2:.55,11:.4,12:.5,19:.2,20:.6,21:.3,22:.4,23:.15};TAIL={12:.8,20:1.0,21:.3,22:.5,24:1.2}
# 말이 끝난 뒤 더 쉬는 시간: 몸개그가 보일 자리
GP={'콩나물은':.4,'멸치는':.4,'김치는':.3,'그럼 시금':.7,'팔굽':.5,'달리기도':.4,'졌어요.':.7,'엄마. 대체':.4,'어머님은 한':.25,'어? 냉장고 문':.35,'힘이 딱 백':.35,'배가 꺼지니까':.5,'아뇨. 집밥':.35,'엔터 한 번':.5,'괜찮아요오오':.35,'뻥. 뚜껑':.8,'안 되는데.':.3,'끝이에요.':.35,'뭐 먹냐고':.35,'자네는 몰라도':.35,'어? 어어?':.45,'트럭을 들고':.7,'그냥 거기가':.4,'에이, 살짝':.4,'기계가 날아':.4,'점수는':.4,'저거… 물어':.6,'덜컹.':.4,'하나, 둘. 끼':.6,'꼬르르르륵':.4,'풉. 밥':.5,'그래도 밀어요':.5,'힘이 하나도':.6,'지게차.':.7,'오십만 원이요':.4,'구. 팔.':.4,'아.':.5,'피아노가요':.9,'게임기도 안녕':.4,'적당히가 적당히지':.4,'짠. 숯':.6,'그래도 먹어':.4,'엄마는 이걸':.7,'엄마가 토요일':.3,'이건 운명이죠':.35,'헬스장':.3,'택배 기사님.':.3,'죄송해요. 톡':.4,'살살 했어요':.3,'부장님?':.55,'어. 안 넘어':.6,'다시 한번':.3,'우리 어머니 감자':.5,'헐. 부장님도':.4,'그때. 꼬':.35,'그리고 부장님도':.35,'둘 다 그대로':.6,'우리 어머니는':.4,'오늘 먹은':.6,'뺏길까':.7,'엄마?':.3,'장바구니':.6,'둘 다 이리':.5,'툭.':1.1,'새끼손가락':.7,'아. 삼십':.5,'아이고, 너도':.6,'어? 하나가':.3,'흠. 우리':.4,'근데, 맛있군':.5,'그리고 부장님 의자':.5,'아. 엄마한테는':.6,'당신은 어떤':.5,'잠깐. 그럼':.5,'어. 야, 내려':1.4}
SLOW={12:.25,20:.3}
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
