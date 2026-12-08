# so.py ref.jpg x0,y0,x1,y1 game.png gx0,gy0,gx1,gy1 out.png : ảnh ref cắt (trái) cạnh ảnh game cắt (phải), cùng chiều cao
import sys
from PIL import Image
a=sys.argv; r=Image.open(a[1]).convert('RGB').crop(tuple(map(int,a[2].split(','))))
g=Image.open(a[3]).convert('RGB').crop(tuple(map(int,a[4].split(','))))
h=max(r.height,g.height,360); r=r.resize((round(r.width*h/r.height),h)); g=g.resize((round(g.width*h/g.height),h),Image.NEAREST)
o=Image.new('RGB',(r.width+g.width+12,h),(255,255,255)); o.paste(r,(0,0)); o.paste(g,(r.width+12,0)); o.save(a[5])
