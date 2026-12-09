# Ép màu theo họ cho đồng phục (09/12): chọn họ bằng sắc màu gốc (đỏ / xanh navy / kem), rồi sắc gần nhất trong họ. Bảng xếp trong ép-màu chung làm lẫn kem với đỏ nên viết riêng.
#   python3 ep-theo-ho.py top_d.png top.json
# ép màu theo họ: chọn họ bằng sắc màu gốc, rồi sắc gần nhất trong họ
import sys,json
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGBA'); out=sys.argv[2]
hx=lambda h:tuple(int(h[i:i+2],16) for i in (1,3,5))
B=json.load(open('/home/user/clair-minicorner/thiet-ke/pixel-hoa/bang-mau-minicorner.json'))
PAL={'kem':['#5b363d','#cbb0ac','#dec8c0','#f8f1eb','#fcf7f2','#fffdfb'],
 'navy':['#262844','#2e3150','#3d4872','#49598a','#84a5d2','#b4cdee'],
 'do':['#6a1a34','#8e2c47','#b83a5a','#d85977','#f08aa0','#ffc0cc']}
def fam(r,g,b):
    if r>g+75: return "do"
    if b>r+12 and b>g: return "navy"
    return 'kem'
W,H=im.size; rows=[];key={};rev={}
ch=iter('abcdefghijklmnopqrstuvwxyzABCDEFGHIJ')
for y in range(H):
    s=''
    for x in range(W):
        r,g,b,a=im.getpixel((x,y))
        if a<128: s+=' ';continue
        f=fam(r,g,b); P=[hx(c) for c in PAL[f]]
        t=min(range(6),key=lambda i:sum((P[i][k]-(r,g,b)[k])**2 for k in range(3)))
        if f=='kem' and (r+g+b)<330: t=0
        n=f+str(t)
        if n not in rev: c=next(ch); rev[n]=c; key[c]=n
        s+=rev[n]
    rows.append(s.rstrip())
json.dump({'pal':PAL,'key':key,'rows':rows},open(out,'w'))
print('\n'.join(rows)); print(key)
