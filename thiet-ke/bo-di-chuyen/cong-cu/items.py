import sys,json; sys.path.insert(0,'/tmp/cm/py')
import step3 as S3, numpy as np
from PIL import Image
G=S3.S['frames']['front']['G']; pal=S3.pal
BAGC={21,17,18,14,15,2,23,24,20,22,4,10,11,12,19,8}
def line_d(p,a,b):
    p,a,b=map(np.array,(p,a,b)); t=np.clip(np.dot(p-a,b-a)/np.dot(b-a,b-a),0,1); return np.linalg.norm(p-(a+t*(b-a)))
def items():
    I={'top':{},'top_arm':{},'bottom':{},'shoes':{},'bag':{}}
    for j,r in enumerate(G):
        for i,v in enumerate(r):
            if not v: continue
            if v[0]!='c':
                # quần bị nhận nhầm là da
                if j>=78 and 37<=i<=63 and v[0]=='s': v=('c',25 if v[1]>=3 else 3)
                else: continue
            c=v[1]
            inbag=(49<=i<=66 and 78<=j<=94 and c in BAGC) or (line_d((i,j),(42,50),(51,80))<1.2 and c in BAGC and 49<=j<=80)
            if inbag: I['bag'][(i,j)]=c; continue
            if 47<=j<=79:
                if not 30<=i<=69: continue
                if 55<=j<=70 and (i<39 or i>59): I['top_arm'][(i,j)]=c
                elif 37<=i<=61: I['top'][(i,j)]=c
            elif 79<j<=127: I['bottom'][(i,j)]=c
            elif j>127 and c!=16 and 30<=i<=68: I['shoes'][(i,j)]=c
    return I
OFF={'top':(-13,4),'top_arm':(-13,4),'bottom':(-13,-1),'shoes':(-13,-1),'bag':(-13,2)}
if __name__=='__main__':
    I=items(); b=np.array(Image.open('/tmp/cm/bare.png').convert('RGBA'))
    o=b.copy()
    for k in ['bottom','shoes','top','top_arm','bag']:
        dx,dy=OFF[k]
        for (i,j),c in I[k].items():
            X,Y=i+dx,j+dy
            if 0<=X<72 and 0<=Y<144: o[Y,X,:3]=pal[c]; o[Y,X,3]=255
    out=np.full((144,72*2+6,4),255,np.uint8); out[:,:72]=b; out[:,78:]=o
    a=Image.fromarray(out); bgw=Image.new('RGBA',a.size,'white'); bgw.alpha_composite(a); bgw.resize((a.width*5,a.height*5),0).save('/tmp/cm/items.png')
    json.dump({k:[[i,j,c] for (i,j),c in v.items()] for k,v in I.items()},open('/tmp/cm/items.json','w'))
