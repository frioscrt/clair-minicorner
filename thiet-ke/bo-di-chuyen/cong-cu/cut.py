# cắt hình người khỏi ô thẻ: trả mask fg + ảnh
import numpy as np
from PIL import Image
from collections import deque
TB,TS=36,30
def fgmask(c, hole=10):
    H,W,_=c.shape
    bg0=np.median(np.concatenate([c[:6].reshape(-1,3),c[-6:].reshape(-1,3)]),axis=0)
    # màu bóng dưới chân: điểm hồng nhạt nhiều nhất ở 1/8 dưới
    lo=c[int(H*.8):].reshape(-1,3); d0=np.abs(lo-bg0).sum(1); cand=lo[(d0>25)&(d0<140)&(lo.min(1)>150)]
    sh=np.median(cand,axis=0) if len(cand) else bg0
    dark=~((np.abs(c-bg0).sum(2)<TB)|(np.abs(c-sh).sum(2)<TS))
    # flood từ viền qua điểm không tối
    bgr=np.zeros((H,W),bool); q=deque()
    for y in range(H):
        for x in (0,W-1):
            if not dark[y,x]: bgr[y,x]=1;q.append((y,x))
    for x in range(W):
        for y in (0,H-1):
            if not dark[y,x] and not bgr[y,x]: bgr[y,x]=1;q.append((y,x))
    while q:
        y,x=q.popleft()
        for a,b in((1,0),(-1,0),(0,1),(0,-1)):
            Y,X=y+a,x+b
            if 0<=Y<H and 0<=X<W and not bgr[Y,X] and not dark[Y,X]: bgr[Y,X]=1;q.append((Y,X))
    fg=~bgr
    # bỏ lỗ nền kín (khe tay-người): vùng gần màu nền
    bg=np.median(c[bgr].reshape(-1,3),axis=0)
    near=(np.abs(c-bg).sum(2)<hole)&fg
    # thành phần liên thông của near, lớn > 30 px thì bỏ
    lab=np.zeros((H,W),int); n=0
    for y,x in zip(*np.nonzero(near)):
        if lab[y,x]: continue
        n+=1; comp=[(y,x)]; lab[y,x]=n; q=deque([(y,x)])
        while q:
            a,b=q.popleft()
            for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
                Y,X=a+dy,b+dx
                if 0<=Y<H and 0<=X<W and near[Y,X] and not lab[Y,X]: lab[Y,X]=n;q.append((Y,X));comp.append((Y,X))
        if len(comp)>40:
            for a,b in comp: fg[a,b]=False
    # giữ thành phần fg lớn nhất (bỏ viền thẻ, chữ)
    lab=np.zeros((H,W),int); best=None;n=0
    for y,x in zip(*np.nonzero(fg)):
        if lab[y,x]: continue
        n+=1; comp=[(y,x)]; lab[y,x]=n; q=deque([(y,x)])
        while q:
            a,b=q.popleft()
            for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
                Y,X=a+dy,b+dx
                if 0<=Y<H and 0<=X<W and fg[Y,X] and not lab[Y,X]: lab[Y,X]=n;q.append((Y,X));comp.append((Y,X))
        if best is None or len(comp)>best[1]: best=(n,len(comp))
    return lab==best[0]
