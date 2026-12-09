# chấm lưới từng khung: vai màu (da/tóc/mắt) + màu đồ (bảng chung)
import sys,pickle,json; sys.path.insert(0,'/tmp/cm/py'); sys.path.insert(0,'/home/user/clair-minicorner/thiet-ke/pixel-hoa')
import numpy as np; from PIL import Image
from role import roles2
from mau import ramp, lab, hex_rgb
D=pickle.load(open('/tmp/cm/step1.pkl','rb'))['data']
TARGET=133
TH={'h':[30,40,54,69,80],'s':[60,70,84,94,97],'e':[22,36,47,61,75]}  # cao người (đỉnh tóc -> đế giày) như Lina đứng
RAMP={'s':ramp('#ffe1cf','skin'),'h':ramp('#b9805a','hair'),'e':ramp('#4f8fd8')}
RL={k:lab(np.array([hex_rgb(c) for c in v]))[:,0] for k,v in RAMP.items()}
sheets={'walk':[f'walk{i}' for i in range(8)],'run':[f'run{i}' for i in range(6)],'front':['front']}
# chiều cao người mỗi tờ: trung vị (đỉnh tóc -> đáy chân) của các khung đứng đất
def bbox(m):
    ys,xs=np.nonzero(m); return xs.min(),ys.min(),xs.max(),ys.max()
# bỏ bóng: hàng dưới chân mà chỉ có màu bóng hồng nhạt thì không tính
info={}
for k,(c,m,b) in D.items():
    R=roles2(c,m); info[k]=R
# bảng màu đồ: kmeans trên điểm 'o'
P=np.concatenate([D[k][0][(info[k]=='o')&D[k][1]][::5] for k in D])
rng=np.random.default_rng(2); K=int(sys.argv[1]) if len(sys.argv)>1 else 26
PL=lab(P); C=PL[rng.choice(len(PL),K,replace=False)]
for it in range(40):
    a=((PL[:,None]-C[None])**2).sum(2).argmin(1)
    for k in range(K):
        if (a==k).any(): C[k]=PL[a==k].mean(0)
CR=np.array([P[a==k].mean(0) if (a==k).any() else [0,0,0] for k in range(K)])
def grid(k,s):
    c,m,b=D[k]; R=info[k]; H,W=m.shape
    cl=lab(c.reshape(-1,3)).reshape(H,W,3)
    ci=((cl[:,:,None,:]-C[None,None])**2).sum(-1).argmin(-1)
    best=None
    for oy in np.arange(0,s,s/4):
        for ox in np.arange(0,s,s/4):
            ny=int((H-oy)/s); nx=int((W-ox)/s); pur=0
            for j in range(ny):
                y0=int(oy+j*s+s*.2); y1=int(oy+j*s+s*.8)+1
                for i in range(nx):
                    x0=int(ox+i*s+s*.2); x1=int(ox+i*s+s*.8)+1
                    mm=m[y0:y1,x0:x1]
                    if mm.mean()<.5: continue
                    v=ci[y0:y1,x0:x1][mm]; pur+=np.bincount(v).max()/len(v)
            if best is None or pur>best[0]: best=(pur,oy,ox)
    _,oy,ox=best; ny=int((H-oy)/s); nx=int((W-ox)/s)
    G=[[None]*nx for _ in range(ny)]
    for j in range(ny):
        y0=int(oy+j*s+s*.15); y1=int(oy+j*s+s*.85)+1
        for i in range(nx):
            x0=int(ox+i*s+s*.15); x1=int(ox+i*s+s*.85)+1
            mm=m[y0:y1,x0:x1]
            if mm.mean()<.5: continue
            rr=R[y0:y1,x0:x1][mm]; vals,cnt=np.unique(rr,return_counts=True); r=vals[cnt.argmax()]
            if r=='o':
                v=ci[y0:y1,x0:x1][mm&(R[y0:y1,x0:x1]=='o')]; G[j][i]=('c',int(np.bincount(v).argmax()))
            else:
                L=cl[y0:y1,x0:x1,0][mm&(R[y0:y1,x0:x1]==r)]
                sh=np.searchsorted(TH[r],L)
                G[j][i]=(r,int(np.bincount(sh).argmax()))
    return {'G':G,'oy':float(oy),'ox':float(ox),'s':float(s)}
out={'pal':['#%02x%02x%02x'%tuple(int(v) for v in x) for x in CR],'frames':{}}
for sh,ks in sheets.items():
    hs=[]
    for k in ks:
        x0,y0,x1,y1=bbox(D[k][1]); hs.append(y1-y0)
    s=float(np.median(hs))/TARGET if sh!='run' else None
    if sh=='run': s=out['_walk_s']   # cùng cỡ với tờ đi
    if sh=='walk': out['_walk_s']=s
    if sh=='front': s=4.84
    print(sh,'s=%.3f'%s)
    for k in ks: out['frames'][k]=grid(k,s)
pickle.dump(out,open('/tmp/cm/step2.pkl','wb'))
