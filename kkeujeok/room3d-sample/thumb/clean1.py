# 첫 편 새 썸네일 그림에서 눈 속 얼룩 지우기
import sys
from PIL import Image,ImageDraw,ImageFilter
a=Image.open(sys.argv[1]).convert('RGB');m=Image.new('L',a.size,0);d=ImageDraw.Draw(m)
z=lambda x,y:(1190+x/2,130+y/2)
d.polygon([z(*p) for p in[(214,187),(312,183),(320,212),(312,238),(294,256),(266,264),(240,254),(214,228)]],fill=255)
x,y=z(553,161);d.ellipse((x-11,y-11,x+11,y+12),fill=255)
d.ellipse((428,515,453,540),fill=255)
m=m.filter(ImageFilter.GaussianBlur(1));a.paste(Image.new('RGB',a.size,(253,252,255)),(0,0),m);a.save(sys.argv[2],quality=96)
