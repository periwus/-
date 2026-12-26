# 이전 컷(왼쪽)과 새 방식(오른쪽) 비교 그림: python3 compare.py <이전 그림 폴더>
import sys,subprocess,pathlib
from PIL import Image,ImageDraw,ImageFont
S=pathlib.Path(sys.argv[1]);tmp='/tmp/claude-0/s/260731527490/scratchpad/jua.ttf'
from fontTools.ttLib import TTFont
f=TTFont(next(pathlib.Path('../sokmaeum-sample/node_modules/@fontsource/jua/files').glob('jua-korean-400-normal.woff2')));f.flavor=None;f.save(tmp)
R=[('첫 상대, 정육점 사장님','9.9','01.80'),('새끼손가락으로 이겼어요','11.5','03.40'),('할머니가 손을 잡아요','77.3','07.90'),('쾅','80.95','10.60'),('졌어요, 힘으로요','83.0','12.60')]
W,H=1200,675;G=16;T=74;im=Image.new('RGB',(W*2+G*3,110+(H+T)*len(R)+G),'#1d1838');d=ImageDraw.Draw(im);F=lambda z:ImageFont.truetype(tmp,z)
d.text((G+W/2,58),'이전 영상',font=F(64),fill='#b9b3d6',anchor='mm');d.text((G*2+W*1.5,58),'새 방식 (관절 인형)',font=F(64),fill='#ffd23f',anchor='mm')
for i,(n,a,b) in enumerate(R):
    y=110+i*(H+T);d.text((W+G*1.5,y+T/2),n,font=F(44),fill='#fff',anchor='mm')
    im.paste(Image.open(S/f'k_{a}.png').convert('RGB').resize((W,H),3),(G,y+T));im.paste(Image.open(f'out/still/{b}.jpg').resize((W,H),3),(G*2+W,y+T))
im.save('out/비교_이전과_새방식.jpg',quality=92);print(im.size)
