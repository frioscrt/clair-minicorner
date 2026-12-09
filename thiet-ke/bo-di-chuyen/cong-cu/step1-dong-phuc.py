# cắt mọi khung, gom màu chung (kmeans), lưu cụm + nhãn từng khung
import sys, json, pickle; sys.path.insert(0,'/tmp/cm/py')
import numpy as np; from PIL import Image; from cut import fgmask
S2='/tmp/dp/src/walk.png'
F={}
cards=[(10,240),(247,477),(485,715),(722,952),(960,1190),(1198,1428),(1436,1666),(1673,1903)]
for i,(l,r) in enumerate(cards): F['walk%d'%i]=(S2,(l+8,125,r-8,690))
S3='/tmp/dp/src/run.png'
rcards=[(14,328),(332,640),(645,952),(957,1260),(1265,1572),(1577,1900)]
for i,(l,r) in enumerate(rcards): F['run%d'%i]=(S3,(l+8,125,r-8,690))
data={}
allpx=[]
for k,(f,b) in F.items():
    im=np.array(Image.open(f).convert('RGB')).astype(float)
    c=im[b[1]:b[3],b[0]:b[2]]; m=fgmask(c, 4 if k.startswith('run') else 10)   # áo trắng tờ chạy sát màu nền thẻ
    data[k]=(c,m,b); allpx.append(c[m][::7])
P=np.concatenate(allpx)
# kmeans trong Lab-ish (dùng RGB đơn giản)
rng=np.random.default_rng(1); K=int(sys.argv[1]) if len(sys.argv)>1 else 36
C=P[rng.choice(len(P),K,replace=False)]
for it in range(30):
    d=((P[:,None]-C[None])**2).sum(2); a=d.argmin(1)
    for k in range(K):
        if (a==k).any(): C[k]=P[a==k].mean(0)
order=np.argsort(C@np.array([.299,.587,.114])); C=C[order]
pickle.dump({'C':C,'data':data},open('/tmp/cm/step1.pkl','wb'))
# swatch
sw=Image.new('RGB',(K*40,60),'white')
from PIL import ImageDraw; d=ImageDraw.Draw(sw)
for i,c in enumerate(C):
    d.rectangle([i*40,0,i*40+38,38],fill=tuple(int(v) for v in c)); d.text((i*40+4,42),str(i),fill='black')
sw=sw.resize((sw.width,sw.height)); sw.save('/tmp/cm/swatch.png')
for i,c in enumerate(C): print(i,'#%02x%02x%02x'%tuple(int(v) for v in c))
