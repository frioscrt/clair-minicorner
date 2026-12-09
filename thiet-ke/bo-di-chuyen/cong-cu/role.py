import numpy as np, colorsys
def hsv(c):
    c=c/255.; mx=c.max(-1); mn=c.min(-1); d=mx-mn+1e-9
    r,g,b=c[...,0],c[...,1],c[...,2]
    h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60
    s=np.where(mx>0,d/(mx+1e-9),0); return h,s,mx
def roles(c):
    h,s,v=hsv(c)
    R=np.full(c.shape[:2],'o',dtype='<U1')
    hair=((h>8)&(h<32)&(s>0.38)&(v>0.45)&(v<0.99))
    R[hair]='h'
    skin=((h>5)&(h<32)&(s>0.12)&(s<=0.38)&(v>0.88))
    R[skin]='s'
    eye=((h>195)&(h<225)&(s>0.45)&(v<0.92)&~((s<0.45)))
    R[eye]='e'
    return R
from collections import deque
def roles2(c, m, thr=24.0):
    R=roles(c); h,s,v=hsv(c); H,W=R.shape
    cand=(R=='s')&m
    lab=np.zeros((H,W),int); n=0
    for y,x in zip(*np.nonzero(cand)):
        if lab[y,x]: continue
        n+=1; comp=[(y,x)]; lab[y,x]=n; q=deque([(y,x)])
        while q:
            a,b=q.popleft()
            for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
                Y,X=a+dy,b+dx
                if 0<=Y<H and 0<=X<W and cand[Y,X] and not lab[Y,X]: lab[Y,X]=n;q.append((Y,X));comp.append((Y,X))
        ys,xs=zip(*comp); mh=np.median(h[list(ys),list(xs)]); mv=np.median(v[list(ys),list(xs)])
        if mh>thr or mv<0.94:
            R[list(ys),list(xs)]='o'
    return R
