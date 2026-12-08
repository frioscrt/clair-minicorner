# Dựng set Lantern Tide Gala: lấy lưới từ ep-mau.py (gown, cape, head), dọn, ghép với món vẽ tay, xuất file set.
import json, sys
D='/tmp/lt/'
PAL=json.load(open(D+'bang.json'))
CH={'navy':'AabBcC','plum':'PpqQrR','gold':'zugGjJ','amber':'EefFhH','teal':'TtsSkK','veil':'VvwWxX','cream':'MmnNoO'}
KEY={c:f+str(i) for f,s in CH.items() for i,c in enumerate(s)}
REV={v:k for k,v in KEY.items()}
def load(n):
    d=json.load(open(D+n+'.json')); H=len(d['rows']); W=max(map(len,d['rows']))
    g=[[None]*W for _ in range(H)]
    for y,r in enumerate(d['rows']):
        for x,c in enumerate(r):
            if c!=' ': k=d['key'][c]; g[y][x]=(k[:-1],int(k[-1]))
    return g
def rows(g):
    return [''.join(REV[v[0]+str(v[1])] if v else ' ' for v in r).rstrip() for r in g]
def half(g, at_x):   # giữ cột <= 35 (soi gương)
    return [r[:36-at_x] for r in g]
def edge(g):
    H,W=len(g),len(g[0])
    out=[r[:] for r in g]
    for y in range(H):
        for x in range(W):
            if g[y][x] and any(not(0<=y+a<H and 0<=x+b<W) or not g[y+a][x+b] for a,b in((1,0),(-1,0),(0,1),(0,-1))):
                out[y][x]=(g[y][x][0],0)
    return out
def drop_small(g,minsz=6):
    H,W=len(g),len(g[0]); seen=set()
    for y in range(H):
        for x in range(W):
            if g[y][x] and (y,x) not in seen:
                st=[(y,x)]; seen.add((y,x)); c=[]
                while st:
                    a,b=st.pop(); c.append((a,b))
                    for dy in(-1,0,1):
                        for dx in(-1,0,1):
                            p=(a+dy,b+dx)
                            if 0<=p[0]<H and 0<=p[1]<W and g[p[0]][p[1]] and p not in seen: seen.add(p); st.append(p)
                if len(c)<minsz:
                    for a,b in c: g[a][b]=None
    return g

# ---- đầm ----
gown=load('gown'); GX,GY=0,54
gown=half(gown,GX)
for y in range(6):
    for x in range(len(gown[y])):
        if gown[y][x] and gown[y][x][0]=='cream': gown[y][x]=None
for y in range(22):
    lim=23 if y<14 else 23-(y-13)*2
    for x in range(min(lim,len(gown[y]))): gown[y][x]=None
gown=edge(drop_small(gown))
H=len(gown)
def inner(g,y,x): return all(0<=y+a<len(g) and 0<=x+b<len(g[y+a]) and g[y+a][x+b] for a,b in((1,0),(-1,0),(0,1),(0,-1)))
for y in range(H):
    for x in range(len(gown[y])):
        v=gown[y][x]
        if not v: continue
        if v[0]=='cream': gown[y][x]=('plum',5) if y>40 else ('gold',4)
        elif v==('gold',0) and inner(gown,y,x): gown[y][x]=('gold',2)
# sao pháo hoa giữa thân váy (cột 34-35 soi gương thành 36-37)
cx=35-GX
STAR=[(0,0,('gold',3)),(-1,0,('gold',4)),(-2,0,('gold',3)),(-3,0,('gold',2)),(1,0,('gold',4)),(2,0,('gold',3)),(3,0,('gold',2)),
      (0,-1,('gold',4)),(0,-2,('gold',3)),(0,-3,('gold',2)),(-1,-1,('gold',3)),(1,-1,('gold',3)),(-2,-2,('gold',2)),(2,-2,('gold',2)),(0,0,('gold',5))]
for dy,dx,v in STAR: gown[34+dy][cx+dx]=v
# ---- áo choàng (sau lưng) ----
cape=load('cape'); cape=cape[1:]   # bỏ hàng viền thẻ
CX,CY=2,56; cape=edge(drop_small(half(cape,CX)))
# ---- vương miện + voan ----
head=load('head'); HX,HY=14,0; head=half(head,HX)
cut=int(sys.argv[1]) if len(sys.argv)>1 else 20
for y,r in enumerate(head):
    for x in range(len(r)):
        X=HX+x
        if y>=cut and X>=HX+7: r[x]=None   # voan chỉ giữ hai dải bên má, bỏ phần che mặt
head=edge(drop_small(head))
SMALL=json.load(open(D+'gen/small.json'))
out={**{k:tuple(v) for k,v in SMALL.items()},'gown':(GX,GY,rows(gown)),'cape':(CX,CY,rows(cape)),'head':(HX,HY,rows(head))}
json.dump({'pal':PAL,'key':KEY,'grids':out},open(D+'grids.json','w'))
print('ok')
