# trace2.py ref x0 y0 x1 y1 W H "c=#hex,..." out.png  -> lưới W×H, mỗi ô lấy màu bảng xuất hiện nhiều nhất (nền = ' ')
import sys
from PIL import Image
from collections import Counter
a=sys.argv; im=Image.open(a[1]).convert('RGB')
x0,y0,x1,y1,W,H=map(int,a[2:8])
pal=[(p.split('=')[0],tuple(int(p.split('=')[1][i:i+2],16) for i in (1,3,5))) for p in a[8].split(',')]
bg=Counter(im.getpixel((x,y)) for x in range(x0,x0+4) for y in range(y0,y1)).most_common(1)[0][0]
pal=[(' ',bg)]+pal
def near(c): return min(pal,key=lambda p: (c[0]-p[1][0])**2*0.3+(c[1]-p[1][1])**2*0.59+(c[2]-p[1][2])**2*0.11)[0]
cw=(x1-x0)/W; ch=(y1-y0)/H; rows=[]
for j in range(H):
  r=''
  for i in range(W):
    cnt=Counter()
    for yy in range(int(y0+j*ch+ch*0.15),int(y0+(j+1)*ch-ch*0.15)+1):
      for xx in range(int(x0+i*cw+cw*0.15),int(x0+(i+1)*cw-cw*0.15)+1):
        cnt[near(im.getpixel((xx,yy)))]+=1
    r+=cnt.most_common(1)[0][0]
  rows.append(r)
for r in rows: print('"'+r+'",')
if len(a)>9:
  d=dict(pal); s=12; o=Image.new('RGB',(W*s*2+10,H*s),(255,255,255))
  o.paste(im.crop((x0,y0,x1,y1)).resize((W*s,H*s)),(0,0))
  for j,r in enumerate(rows):
    for i,c in enumerate(r):
      for yy in range(s):
        for xx in range(s): o.putpixel((W*s+10+i*s+xx,j*s+yy),d[c])
  o.save(a[9])
