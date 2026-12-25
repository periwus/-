# 우리 마크(달걀 모양 노란 판 + 세 가닥 + 숫자 3)를 망토에 얹기: python3 badge9.py 들어온.png 나갈.png x y 크기 기울기
import sys,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
im=cv2.imread(sys.argv[1]).astype(np.float32);H,W=im.shape[:2];x,y,sz,an=map(float,sys.argv[3:7])
N=800;b=Image.new('RGBA',(N,N),(0,0,0,0));d=ImageDraw.Draw(b);K=(38,30,44,255);Y=(255,206,40,255);R=(214,32,40,255)
t=np.linspace(0,2*np.pi,200);egg=lambda r:[(400+r*.86*np.cos(a)*(1-.13*-np.sin(a)*1.0),470+r*np.sin(a)) for a in t]
for p in([(330,215),(285,130),(215,95)],[(400,200),(400,110),(430,40)],[(470,215),(520,130),(590,105)]):
    d.line(p,fill=K,width=40,joint='curve')
    for q in p:d.ellipse([q[0]-20,q[1]-20,q[0]+20,q[1]+20],fill=K)
d.polygon(egg(310),fill=K);d.polygon(egg(280),fill=R);d.polygon(egg(238),fill=Y)
f=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Black.otf',430);d.text((400,478),'3',font=f,fill=R,anchor='mm',stroke_width=12,stroke_fill=R)
if len(sys.argv)>7:b.save(sys.argv[7])
if len(sys.argv)>8:b=Image.open(sys.argv[8]).convert('RGBA').resize((N,N),Image.LANCZOS)
a=np.array(b).astype(np.float32);A=a[...,3:]/255;c=a[...,:3][...,::-1]*A
# 천의 물결에 맞춰 살짝 휘고 기울인다
c4=np.cos(np.radians(an));s4=np.sin(np.radians(an));src=np.float32([[0,0],[N,0],[N,N],[0,N]]);q=np.float32([[-.46,-.52],[.40,-.44],[.46,.50],[-.42,.46]])*sz;q=np.float32([[x+u*c4-v*s4,y+u*s4+v*c4]for u,v in q])
M=cv2.getPerspectiveTransform(src,q);w=lambda z:cv2.warpPerspective(cv2.GaussianBlur(z,(0,0),N/sz/2.2),M,(W,H),flags=cv2.INTER_LINEAR)
A2=w(A)[...,None];C=w(c)
red=np.array([52,45,218],np.float32);sh=np.clip(cv2.GaussianBlur(im,(0,0),.7).max(2)/222,.45,1.03)[...,None]
im=im*(1-A2)+C*sh;cv2.imwrite(sys.argv[2],np.clip(im,0,255).astype(np.uint8))
