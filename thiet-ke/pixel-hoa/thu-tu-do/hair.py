# hair.py ten : tóc trên tờ ref -> lưới tone cho pxHair (sau/trước) + nơ màu cố định
import json,sys
from PIL import Image, ImageDraw
ref=Image.open('/home/user/clair-minicorner/thiet-ke/pixel-hoa/thu-tu-do/ref.png').convert('RGB')
bald=Image.open('/tmp/td/bald.png').convert('RGB'); BG0=bald.getpixel((0,0))
CFG={
 'crown':{'nored':1,'box':(428,98,642,304),'cx':535,'chin':262,'s':3.0,'erase':[[(496,262),(574,262),(600,304),(470,304)]]},
 'ribbon':{'box':(1040,98,1292,304),'cx':1145,'sqx':[50,4.6],'redbox':(1150,100,1262,250),'chin':262,'s':3.0,'erase':[[(1100,262),(1180,262),(1200,304),(1080,304)]]},
}
n=sys.argv[1]; c=CFG[n]; s=c['s']
im=ref.copy(); d=ImageDraw.Draw(im)
for p in c['erase']: d.polygon(p,fill=(0,255,0))
x0,y0,x1,y1=c['box']; t=im.crop(c['box'])
for x in range(0,t.width,2):
    for y in (0,t.height-1):
        if sum(abs(a-b) for a,b in zip(t.getpixel((x,y)),(250,233,234)))<40: ImageDraw.floodfill(t,(x,y),(0,255,0),thresh=16)
for y in range(0,t.height,2):
    for x in (0,t.width-1):
        if sum(abs(a-b) for a,b in zip(t.getpixel((x,y)),(250,233,234)))<40: ImageDraw.floodfill(t,(x,y),(0,255,0),thresh=16)
im.paste(t,(x0,y0))
def cls(p):
    r,g,b=p
    if (r,g,b)==(0,255,0): return 'bg'
    if not c.get('nored') and r>150 and g<0.45*r and b<0.5*r: return 'red'
    if r>232 and g>195 and b>175: return 'skin'
    if abs(r-250)+abs(g-233)+abs(b-234)<30: return 'bg'
    return 'hair'
lum=lambda p:0.3*p[0]+0.59*p[1]+0.11*p[2]
# lưới màn hình 72 x 144; ref (X,Y) = cx + (x+0.5-36)*s , chin + (y+0.5-55.5)*s
cells={}
for y in range(0,80):
    for x in range(72):
        X=c['cx']+(x-36)*s; Y=c['chin']+(y-55.5)*s
        if 'sqx' in c and x>c['sqx'][0]: X=c['cx']+(c['sqx'][0]-36)*s+(x-c['sqx'][0])*c['sqx'][1]
        if not (x0<=X<x1-s and y0<=Y<y1-s): continue
        px=[im.getpixel((int(X+i),int(Y+j))) for i in range(3) for j in range(3)]
        from collections import Counter
        k=Counter(cls(p) for p in px).most_common(1)[0][0]
        if k=='red' and 'redbox' in c and not (c['redbox'][0]<=X<=c['redbox'][2] and c['redbox'][1]<=Y<=c['redbox'][3]): k='hair'
        if k in('hair','red'):
            sel=[p for p in px if cls(p)==k] or [p for p in px if cls(p)=='red']
            cells[(x,y)]=(k,sum(lum(p) for p in sel)/len(sel), min(lum(p) for p in sel))
H=[v for v in cells.values() if v[0]=='hair']; Ls=sorted(v[1] for v in H)
q=lambda f: Ls[int(f*(len(Ls)-1))]
th=[q(0.10),q(0.25),q(0.50),q(0.88),q(0.985)]
def tone(L):
    for i,t in enumerate(th):
        if L<=t: return i
    return 5
RED=["#6a1a2c","#9a2236","#c4303e","#e04848","#f27a6e","#ffb0a0"]
R2=[v for v in cells.values() if v[0]=='red']; Lr=sorted(v[1] for v in R2) or [0]
qr=lambda f: Lr[int(f*(len(Lr)-1))]; thr=[qr(.12),qr(.35),qr(.7),qr(.95)]
def rtone(L):
    for i,t in enumerate(thr):
        if L<=t: return i
    return 4
# đầu Lina (để tách lớp trước)
head=lambda x,y: y<=55 and bald.getpixel((x,y))!=BG0
TOP=2; X0=9
back=[['.']*60 for _ in range(80)]; front=[['.']*60 for _ in range(80)]; rib=[['.']*60 for _ in range(80)]
for (x,y),(k,L,mn) in cells.items():
    gx,gy=x-X0,y-TOP
    if not(0<=gx<60 and 0<=gy<80): continue
    if k=='hair':
        t=str(tone(L)); back[gy][gx]=t
        if (head(x,y) or y<=21) and not (y>=c.get('fy',40) and c.get('fx0',21)<=x<=c.get('fx1',50)): front[gy][gx]=t
    else: rib[gy][gx]=str(rtone(L))
def clean(g,mn=4):
    Hh,Ww=len(g),len(g[0]); seen=set()
    for y in range(Hh):
        for x in range(Ww):
            if g[y][x]!='.' and (y,x) not in seen:
                st=[(y,x)]; seen.add((y,x)); comp=[]
                while st:
                    a,b=st.pop(); comp.append((a,b))
                    for dy in(-1,0,1):
                        for dx in(-1,0,1):
                            q=(a+dy,b+dx)
                            if 0<=q[0]<Hh and 0<=q[1]<Ww and g[q[0]][q[1]]!='.' and q not in seen: seen.add(q); st.append(q)
                if len(comp)<mn:
                    for a,b in comp: g[a][b]='.'
# viền nơ: ô tóc tối sát nơ thành viền đỏ đậm
add=[]
for gy in range(80):
    for gx in range(60):
        if rib[gy][gx]=='.' and back[gy][gx] in '01':
            if any(0<=gy+a<80 and 0<=gx+b<60 and rib[gy+a][gx+b] not in '.' for a,b in((1,0),(-1,0),(0,1),(0,-1))): add.append((gy,gx))
for gy,gx in add: rib[gy][gx]='0'; back[gy][gx]='.'; front[gy][gx]='.'
# lấp khe sáng giữa bím và mái (ô ref sáng như da) trên vùng đầu
for _ in range(3):
    add=[]
    for y in range(TOP,30):
        for x in range(72):
            gx,gy=x-X0,y-TOP
            if not(0<=gx<60) or front[gy][gx]!='.' or not head(x,y) or rib[gy][gx]!='.': continue
            nb=[front[gy+a][gx+b] for a in(-1,0,1) for b in(-1,0,1) if (a or b) and 0<=gy+a<80 and 0<=gx+b<60 and front[gy+a][gx+b]!='.']
            if len(nb)>=4: add.append((gy,gx,'4' if len(nb)<7 else max(nb)))
    for gy,gx,t in add: front[gy][gx]=t; back[gy][gx]=t
for g in (back,front,rib): clean(g)
def trim(g):
    rows=[''.join(r).rstrip('.') for r in g]
    while rows and not rows[-1]: rows.pop()
    return [r.ljust(1,'.') if r else '.' for r in rows]
out={'back':trim(back),'front':trim(front),'rib':trim(rib),'th':th}
json.dump(out,open('/tmp/td/hair-%s.json'%n,'w'))
print('\n'.join(out['back'])); print('---'); print('\n'.join(out['front']))
