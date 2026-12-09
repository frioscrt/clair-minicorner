import sys,pickle,json; sys.path.insert(0,'/tmp/cm/py'); sys.path.insert(0,'/home/user/clair-minicorner/thiet-ke/pixel-hoa')
import numpy as np; from PIL import Image
from mau import ramp, hex_rgb
import os; S=pickle.load(open(os.environ.get('S2PKL','/tmp/cm/step2.pkl'),'rb')); D=pickle.load(open('/tmp/cm/step1.pkl','rb'))['data']
pal=[hex_rgb(h) for h in S['pal']]
RAMP={'s':ramp('#ffe1cf','skin'),'h':ramp('#b9805a','hair'),'e':ramp('#4f8fd8')}
def col(v): return pal[v[1]] if v[0]=='c' else hex_rgb(RAMP[v[0]][v[1]])
def place(k, ground_px, faceX):
    f=S['frames'][k]; G=f['G']; s=f['s']; oy,ox=f['oy'],f['ox']
    # mặt trước: điểm da phải nhất ở 45% trên
    ny=len(G); front=max(i for j in range(int(ny*.42)) for i,v in enumerate(G[j]) if v and v[0]=='s')
    out={}
    for j,row in enumerate(G):
        for i,v in enumerate(row):
            if not v: continue
            Y=139-int(np.floor((ground_px-(oy+j*s+s/2))/s+1e-6)); X=faceX+(i-front)   # +1e-6: sai số số thực làm floor tụt 1, khung bị trùng/thủng hàng (sọc ngang)
            out[(X,Y)]=v
    return hairfix(clean(out))
def hairfix(px):
    from mau import lab
    ch={}
    for (X,Y),v in px.items():
        if v[0]!='c': continue
        nb=[px.get((X+a,Y+b)) for a in(-1,0,1) for b in(-1,0,1) if a or b]
        nh=sum(1 for n in nb if n and n[0]=='h'); no=sum(1 for n in nb if n and n[0] in 'se')
        L=lab(np.array([pal[v[1]]]))[0][0]
        r,g,b=pal[v[1]]
        warm = r>g>=b-10
        if no: continue
        if L<36 and nh>=3: ch[(X,Y)]=('h',0)
        elif warm and nh>=5: ch[(X,Y)]=('h',int(np.searchsorted([30,40,54,69,80],L)))
        elif L>62 and nh>=3 and Y<40: ch[(X,Y)]=('h',4)   # vệt sáng trên đỉnh tóc
    px.update(ch); return px
def clean(px, light=(16,6), y0=124):
    from collections import deque
    # bóng dưới chân: ô hồng nhạt nối ra khoảng trống ở hàng dưới
    seen=set(); q=deque()
    for X in range(-5,110):
        for Y in range(y0,146):
            if (X,Y) not in px: seen.add((X,Y)); q.append((X,Y))
    while q:
        X,Y=q.popleft()
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            p=(X+a,Y+b)
            if p in seen or not(y0<=p[1]<146 and -5<=p[0]<110): continue
            v=px.get(p)
            if v is None or (v[0]=='c' and v[1] in light):
                seen.add(p); q.append(p)
                if v is not None: del px[p]
    # mảnh lẻ < 4 ô
    left=set(px); 
    while left:
        st=[left.pop()]; comp=[st[0]]
        while st:
            X,Y=st.pop()
            for a in(-1,0,1):
                for b in(-1,0,1):
                    p=(X+a,Y+b)
                    if p in left: left.discard(p); st.append(p); comp.append(p)
        if len(comp)<10:
            for p in comp: del px[p]
    return px
def ground(ks):
    g=0
    for k in ks:
        G=S['frames'][k]['G']; f=S['frames'][k]
        for j in range(len(G)-1,-1,-1):
            if any(v and not (v[0]=='c' and is_shadow(v[1])) for v in G[j]): g=max(g,f['oy']+j*f['s']+f['s']/2); break
    return g
def is_shadow(ci):
    r,g,b=pal[ci]; return r>225 and g>170 and b>185 and g<215   # hồng nhạt của bóng
if __name__=='__main__':
    sets={'walk':[f'walk{i}' for i in range(8)],'run':[f'run{i}' for i in range(6)]}
    faceX={'walk':66,'run':66}
    tiles=[]; FW=96
    for sh,ks in sets.items():
        g=ground(ks)
        for k in ks:
            px=place(k,g,faceX[sh]); img=np.zeros((144,FW,4),np.uint8); lost=0
            for (X,Y),v in px.items():
                if 0<=X<FW and 0<=Y<144: img[Y,X,:3]=col(v); img[Y,X,3]=255
                else: lost+=1
            if lost: print(k,'mất',lost)
            ys,xs=np.nonzero(img[...,3]); print(k,'x',xs.min(),xs.max(),'y',ys.min(),ys.max())
            tiles.append(img)
    W=len(tiles)*100; o=Image.new('RGBA',(W,144),(255,255,255,255))
    for i,t in enumerate(tiles):
        im=Image.fromarray(t); o.paste(im,(i*100,0),im)
    o=o.resize((o.width*3,o.height*3),0); o.save('/tmp/cm/frames.png'); print(o.size)
