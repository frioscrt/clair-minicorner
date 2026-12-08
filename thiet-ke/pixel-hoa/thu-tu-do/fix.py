# fix.py fix.json : sửa lưới sau ép màu (xoá họ màu theo hàng, đổi sắc, bỏ hàng)
import json,sys
F=json.load(open(sys.argv[1]))
for src,ops in F.items():
    p='/tmp/td/o/%s.json'%src; d=json.load(open(p)); K=d['key']; rev={v:k for k,v in K.items()}
    R=[list(r) for r in d['rows']]
    def fam(c): return K[c][:-1] if c!=' ' else None
    for op in ops:
        t=op[0]
        if t=='del':      # ['del', họ, hàng đầu, hàng cuối, cột đầu?, cột cuối?]
            _,f,a,b,*cc=op; c0,c1=(cc+[0,999])[:2] if cc else (0,999)
            for y in range(a,min(b,len(R)-1)+1):
                for x in range(len(R[y])):
                    if c0<=x<=c1 and (f=='*' or fam(R[y][x])==f): R[y][x]=' '
        if t=='swap':     # ['swap', 'họ+sắc', 'họ+sắc', hàng đầu, hàng cuối]
            _,a,b,r0,r1=op
            if b not in rev:
                ch=next(ch for ch in 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ' if ch not in K); K[ch]=b; rev[b]=ch
            for y in range(r0,min(r1,len(R)-1)+1):
                for x in range(len(R[y])):
                    if R[y][x]!=' ' and K[R[y][x]]==a: R[y][x]=rev[b]
        if t=='drop':     # ['drop', hàng đầu, hàng cuối]
            R=R[:op[1]]+R[op[2]+1:]
    d['rows']=[''.join(r).rstrip() for r in R]; d['key']=K
    json.dump(d,open(p,'w'))
    print(src,'ok')
