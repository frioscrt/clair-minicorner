# cách 2 (Clair chê chấm ô thô, 09/12): thu nhỏ mượt (LANCZOS) + làm nét, ép màu theo vai, lọc hạt lẻ, gọt mép, viền lại 1 điểm
import sys,pickle; sys.path.insert(0,'/tmp/cm/py'); sys.path.insert(0,'/home/user/clair-minicorner/thiet-ke/pixel-hoa')
import numpy as np; from PIL import Image, ImageFilter
from role import roles2; from mau import lab
from collections import Counter
D=pickle.load(open('/tmp/cm/step1.pkl','rb'))['data']; S2=pickle.load(open('/tmp/cm/step2.pkl','rb'))
pal=np.array([[int(h[i:i+2],16) for i in (1,3,5)] for h in S2['pal']]); PL=lab(pal)
TH={'h':[30,40,54,69,80],'s':[60,70,84,94,97],'e':[22,36,47,61,75]}
OUT=20   # màu viền mận
SHARP=float(sys.argv[1]) if len(sys.argv)>1 else 1.0
def frame(k,s):
    c,m,b=D[k]; H,W=m.shape; R=roles2(c,m)
    w,h=int(round(W/s)),int(round(H/s)); global SEFF; SEFF=H/h
    rgb=Image.fromarray(np.where(m[...,None],c,0).astype(np.uint8))
    a=Image.fromarray((m*255).astype(np.uint8))
    # premultiplied: chia lại cho alpha
    rs=np.array(rgb.resize((w,h),Image.LANCZOS)).astype(float); al=np.array(a.resize((w,h),Image.BOX)).astype(float)/255
    # màu thật = trung bình trên điểm fg: dùng BOX cho rgb*mask / mask
    num=np.array(Image.fromarray(np.where(m[...,None],c,0).astype(np.uint8)).resize((w,h),Image.BOX)).astype(float)
    col=num/np.maximum(al[...,None],1e-3)
    if SHARP>0:
        im=Image.fromarray(np.clip(col,0,255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(radius=1,percent=int(80*SHARP),threshold=2)); col=np.array(im).astype(float)
    fg=al>0.5
    # vai: tỉ lệ từng vai trong ô
    roleimg={}
    for r in 'hse':
        roleimg[r]=np.array(Image.fromarray(((R==r)&m).astype(np.uint8)*255).resize((w,h),Image.BOX)).astype(float)/255
    G=[[None]*w for _ in range(h)]
    L=lab(col.reshape(-1,3)).reshape(h,w,3)
    for y in range(h):
        for x in range(w):
            if not fg[y,x]: continue
            fr={r:roleimg[r][y,x] for r in 'hse'}; rr=max(fr,key=fr.get)
            if fr[rr]/max(al[y,x],1e-3)>0.5:
                G[y][x]=(rr,int(np.searchsorted(TH[rr],L[y,x,0])))
            else:
                G[y][x]=('c',int(((PL-L[y,x])**2).sum(1).argmin()))
    return G
def tidy(G):
    h=len(G); w=len(G[0])
    get=lambda x,y: G[y][x] if 0<=x<w and 0<=y<h else None
    # bóng hồng dưới chân: loang từ ô trống qua màu bóng ở 1/6 dưới
    from collections import deque
    y0=int(h*5/6); q=deque((x,y) for y in range(y0,h) for x in range(w) if not G[y][x]); seen=set(q)
    while q:
        x,y=q.popleft()
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+a,y+b
            if not(0<=X<w and y0<=Y<h) or (X,Y) in seen: continue
            v=G[Y][X]
            if v is None or (v[0]=='c' and v[1] in (16,6)):
                seen.add((X,Y)); q.append((X,Y)); G[Y][X]=None
    # gọt mép: ô nhô 1 điểm bỏ, khe 1 điểm lấp
    for _ in range(2):
        ch=[]
        for y in range(h):
            for x in range(w):
                n4=[get(x+1,y),get(x-1,y),get(x,y+1),get(x,y-1)]
                k=sum(1 for v in n4 if v)
                if G[y][x] and k<=1: ch.append((x,y,None))
                elif not G[y][x] and k>=3:
                    vs=[v for v in n4 if v]; ch.append((x,y,Counter(vs).most_common(1)[0][0]))
        for x,y,v in ch: G[y][x]=v
    # hạt lẻ: khác cả 4 bên, mà 8 bên có màu chiếm >= 5 thì theo màu đó
    for _ in range(2):
        ch=[]
        for y in range(h):
            for x in range(w):
                v=G[y][x]
                if not v: continue
                n4=[get(x+1,y),get(x-1,y),get(x,y+1),get(x,y-1)]
                if any(n==v for n in n4): continue
                n8=[get(x+a,y+b) for a in(-1,0,1) for b in(-1,0,1) if a or b]
                n8=[n for n in n8 if n]
                if not n8: continue
                top,cnt=Counter(n8).most_common(1)[0]
                if cnt>=4: ch.append((x,y,top))
        for x,y,v in ch: G[y][x]=v
    # tóc mượt: sắc tóc theo số đông 3×3 (chỉ trong tóc), bỏ lốm đốm
    ch=[]
    for y in range(h):
        for x in range(w):
            v=G[y][x]
            if not v or v[0]!='h': continue
            n=[get(x+a,y+b) for a in(-1,0,1) for b in(-1,0,1)]
            n=[t for t in n if t and t[0]=='h']
            top,cnt=Counter(n).most_common(1)[0]
            if top!=v and cnt>=5: ch.append((x,y,top))
    for x,y,v in ch: G[y][x]=v
    # viền: mép ngoài 1 điểm thành màu viền (tóc: sắc 0 của tóc)
    ch=[]
    for y in range(h):
        for x in range(w):
            v=G[y][x]
            if not v: continue
            if any(get(x+a,y+b) is None for a,b in((1,0),(-1,0),(0,1),(0,-1))):
                ch.append((x,y,('h',0) if v[0]=='h' else ('c',OUT)))
    for x,y,v in ch: G[y][x]=v
    return G
out=dict(S2); out['frames']={}
for sh,n in (('walk',8),('run',6)):
    s=S2['frames'][f'{sh}0']['s']
    for i in range(n):
        k=f'{sh}{i}'; G=frame(k,s); out['frames'][k]={'G':tidy(G),'oy':0.0,'ox':0.0,'s':SEFF}
pickle.dump(out,open('/tmp/cm/step2b.pkl','wb'))
