# cắt mọi khung, gom màu chung (kmeans), lưu cụm + nhãn từng khung
import sys, json, pickle; sys.path.insert(0,'/tmp/cm/py')
import numpy as np; from PIL import Image; from cut import fgmask
S1='/mnt/user-data/uploads/b08b4219-image.png'; S2='/mnt/user-data/uploads/17a41ade-image.png'; S3='/mnt/user-data/uploads/2c53956b-image.png'
F={}
F['front']=(S1,(65,130,535,830)); F['right']=(S1,(600,130,1070,830)); F['left']=(S1,(1135,130,1605,830))
wx=[25,262,499,736,973,1211,1448,1686]
for i,x in enumerate(wx): F['walk%d'%i]=(S2,(x,140,x+213,690))
rx=[35,348,660,973,1286,1598]
for i,x in enumerate(rx): F['run%d'%i]=(S3,(rx[i],140,rx[i]+285,690))
data={}
allpx=[]
for k,(f,b) in F.items():
    im=np.array(Image.open(f).convert('RGB')).astype(float)
    c=im[b[1]:b[3],b[0]:b[2]]; m=fgmask(c)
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
