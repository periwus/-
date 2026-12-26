# 세 시간만 초능력 편. 대본 + 목소리(있으면) -> tl_ko.js, tl_ja.js (장면과 줄의 시각), glyph.js (입체 글자 윤곽)
import re,json,pathlib,subprocess,sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
D=pathlib.Path(__file__).parent;F=D.parent/'sokmaeum-sample/node_modules/@fontsource'
sys.path.insert(0,str(D))
S=[];n=0;J=[l for l in (D/'ja.txt').read_text(encoding='utf8').split('\n') if l and l[0]!='#'];JT=[l[2:] for l in (D/'ja.txt').read_text(encoding='utf8').split('\n') if l[:2]=='# '];AC=[l.split('|') for l in (D/'action.txt').read_text(encoding='utf8').split('\n') if l]
for l in (D/'script.txt').read_text(encoding='utf8').split('\n'):
    if l.startswith('# '):
        a=l[2:].split('|');S.append(dict(no=int(a[0]),ko=a[1],ja=JT[len(S)],lines=[]))
    elif l:
        n+=1;w,k,_,_,p=l.split('|');x=dict(n=n,who=w,ko=k,ja=J[n-1],pop=p);S[-1]['lines'].append(x)
        for q in AC:
            if int(q[0])==S[-1]['no'] and k.startswith(q[1]):x['act']=(int(q[3]),len(q[4].split(';')))
assert sum('act' in x for s in S for x in s['lines'])==len(AC)==18
POP={'ㅋㅋㅋ':'www','ㅋㅋ':'ww','어?':'えっ?','두둥':'ドーン','ㅠㅠ':'泣','헐':'ええっ','헉':'あっ','댕':'ゴーン','ㄷㄷㄷ':'ガクガク','ㄷㄷ':'ガクガク','아놔':'なんだよ','하필':'よりによって','쿵':'ドスン','수상함':'あやしい','뽕':'ポンッ','번쩍':'ひょいっ','훗':'フッ','척':'ピタッ','아':'あ','두근두근':'ドキドキ','ㅎㅎ':'ふふ','ㅈㅈ':'終わった','??':'??','휴':'ふう','푸드덕':'バサバサ','폴짝':'ぴょん','톡톡':'トントン','쩌적':'ピシッ','이야':'おお〜','우와':'うわあ','아까 그 장면':'さっきの場面','쌩':'ビューン','쌔앵':'ヒュー','뚝':'ポキッ','후루룩':'ズズッ','풉':'ぷっ','퍽':'ベチャッ','톡':'ポン','턱':'ドン','쿨쿨':'ぐうぐう','쾅':'バーン','철퍼덕':'ドサッ','철썩':'ペチャッ','찰칵':'カシャッ','찌익':'ビリッ','쩍':'バリッ','짝':'パチン','영차':'よいしょ','아차':'しまった','아무말':'てきとう','아깝':'もったいない','쓱':'スッ','싹':'ササッ','슝':'シュー','속닥':'ひそひそ','소름':'ゾクッ','삑':'ピッ','뽁':'ポコッ','불쑥':'ぬっ','벌떡':'ガバッ','발연기':'大根役者','딸깍':'カチャッ','딩동':'ピンポーン','드르륵':'ガラガラ','드르렁':'ぐおお','두근':'ドクン','되감기':'巻き戻し','귤':'みかん','구구':'クルック','개이득':'ラッキー','개꿀':'最高','ㅇㅈ':'たしかに'}
LEAD={1:0};TAIL={14:.5,28:.6,30:.5,31:13.2}  # 31: 마지막 대사 뒤 말 없는 마무리 (유튜브 끝 화면 자리)
# 말이 끝난 뒤 더 쉬는 시간: 웃기거나 뭉클한 자리
GP={'땡.':.35,'뽑혔어요.':.5,'아.':.6,'열 시.':.7,'댕.':.8,'삼 주를':.6,'설마.':.6,'처음으로 손':.8,'힘이 없어야':.7,'글쎄요.':.4,'근데 손을':.4,'버스가 기울':.3,'그건 그냥':.4,'졸음을':.5,'근데, 안 떨':.6,'어. 살살요':.5,'금 가요':.3,'말했잖아요':.4,'쾅.':.4,'집 앞이에':.3,'척.':.4}
def build(lang):
    vf=D/f'audio/{lang}.json';V=json.loads(vf.read_text(encoding='utf8')) if vf.exists() else None;T=0;out=[]
    for s in S:
        t=LEAD.get(s['no'],.1);L=[]
        for x in s['lines']:
            tx=x[lang];sn=re.findall(r'[^.?!。？！…]+[.?!。？！…]*\s*',tx)
            if V: v=V[str(x['n'])];d=v['d'];c=[[round(t+a,3),b] for a,b in v['cap']]
            else:
                r=.135 if lang=='ko' else .125;w=[len(q)*r+(.22 if q.strip()[-1] in '.?!。？！…' else 0) for q in sn];d=sum(w);c=[];u=t
                for q,z in zip(sn,w):c.append([round(u,3),q.strip()]);u+=z
            m=[]
            for a,b in c:
                if m and len(m[-1][1])+len(b)<(19 if lang=='ko' else 17):m[-1][1]+=(' ' if lang=='ko' else '')+b
                else:m.append([a,b])
            m=[[a,b.replace('じゅっぷん','十分')] for a,b in m] if lang=='ja' else m;e=d+next((v for k,v in GP.items() if x['ko'].startswith(k)),0)+.06
            y=dict(n=x['n'],who=x['who'],t=round(t,3),v=round(d,3),cap=m,pop=(x['pop'] if lang=='ko' else POP[x['pop']]) if x['pop'] else '')
            if 'act' in x:y['act']=[round(e,3),*x['act']];e+=x['act'][0]
            y['d']=round(e,3);L.append(y);t+=e
        t+=TAIL.get(s['no'],.08);fr=round(t*30);out.append(dict(no=s['no'],title=s[lang],start=round(T/30,4),dur=round(fr/30,4),lines=L));T+=fr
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
    a=outl('black-han-sans',ch(K));b=outl('mochiy-pop-one',sorted(set(ch(J))-set('지게차')))
    (D/'glyph.js').write_text('window.GLY='+json.dumps({'ko':a,'ja':b},ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
