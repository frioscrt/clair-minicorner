import json
from PIL import Image, ImageDraw, ImageFont
d=json.load(open('/tmp/lt/grids.json')); G=d['grids']; KEY=d['key']; PAL=d['pal']
ref=Image.open('/mnt/user-data/uploads/0c37777a-image.png').convert('RGB')
# 1) ref | mới
c=Image.open('/tmp/lt/c3.png'); w=c.width//8; one=c.crop((0,0,w,c.height)); one=one.resize((one.width*2,one.height*2),Image.NEAREST)
r=ref.crop((440,80,820,400)); r=r.resize((int(r.width*one.height/r.height),one.height),Image.LANCZOS)
o=Image.new('RGB',(r.width+one.width+20,one.height),'white'); o.paste(r,(0,0)); o.paste(one,(r.width+20,0)); o.save('/tmp/lt/out1.png')
# 3) từng món: ref | lưới
def render(k,s=8):
    x0,y0,rows=G[k]; mir=k in('gown','cape','head','neck','ear','shoes')
    px={}
    for y,row in enumerate(rows):
        for x,ch in enumerate(row):
            if ch==' ': continue
            f,t=KEY[ch][:-1],int(KEY[ch][-1]); X=x0+x; px[(X,y)]=(f,t)
            if mir and X<=35: px[(71-X,y)]=(f,[0,1,2,3,3,4][t])
    xs=[a for a,b in px]; ys=[b for a,b in px]; W=max(xs)-min(xs)+1; H=max(ys)+1
    im=Image.new('RGB',(W*s,H*s),(255,240,245))
    for (X,y),(f,t) in px.items():
        h=PAL[f][t]; im.paste(tuple(int(h[i:i+2],16) for i in(1,3,5)),((X-min(xs))*s,y*s,(X-min(xs))*s+s,y*s+s))
    return im
BOX={'head':(165,642,350,782),'gown':(378,642,568,782),'cape':(602,650,772,782),'neck':(805,642,982,782),'ear':(1000,655,1190,782),
'brace':(165,832,400,948),'shoes':(430,832,660,948),'bag':(690,832,920,948),'hand':(1010,832,1130,948)}
NAME={'head':'Vương miện + voan','gown':'Đầm','cape':'Áo choàng','neck':'Dây chuyền','ear':'Khuyên tai','brace':'Vòng tay','shoes':'Giày','bag':'Túi','hand':'Gậy đèn lồng'}
cards=[]
for k,b in BOX.items():
    g=render(k, 4 if k in('gown','cape','head') else 8)
    rr=ref.crop(b); sc=g.height/rr.height; rr=rr.resize((max(1,int(rr.width*sc)),g.height),Image.LANCZOS)
    card=Image.new('RGB',(rr.width+g.width+30,g.height+30),'white'); card.paste(rr,(5,25)); card.paste(g,(rr.width+20,25))
    ImageDraw.Draw(card).text((6,3),NAME[k],fill=(90,58,74),font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',16))
    cards.append(card)
# xếp 3 cột
cols=3; rows=[cards[i:i+cols] for i in range(0,len(cards),cols)]
W=max(sum(c.width for c in r)+10*cols for r in rows); H=sum(max(c.height for c in r)+10 for r in rows)
o=Image.new('RGB',(W,H),(255,236,242)); y=0
for r in rows:
    x=0
    for c in r: o.paste(c,(x,y)); x+=c.width+10
    y+=max(c.height for c in r)+10
o.save('/tmp/lt/out3.png')
