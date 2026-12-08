import json
p='/tmp/td/o/fan.json'; d=json.load(open(p)); K=d['key']; rev={v:k for k,v in K.items()}
def key(n):
    if n not in rev:
        ch=next(c for c in 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ' if c not in K); K[ch]=n; rev[n]=ch
    return rev[n]
R=[list(r.ljust(48)) for r in d['rows']]; H=len(R); W=48
fam=lambda y,x: K[R[y][x]][:-1] if 0<=y<H and 0<=x<W and R[y][x]!=' ' else None
seen=set(); comps=[]
for y in range(36,H):
    for x in range(W):
        if fam(y,x) in('gold','cream') and (y,x) not in seen:
            st=[(y,x)]; seen.add((y,x)); c=[]
            while st:
                a,b=st.pop(); c.append((a,b))
                for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
                    q=(a+dy,b+dx)
                    if q not in seen and fam(*q) in('gold','cream') : seen.add(q); st.append(q)
            comps.append(c)
cent=[]
for c in comps:
    nb=set()
    for a,b in c:
        for dy,dx in((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)):
            f=fam(a+dy,b+dx)
            if f and f not in ('gold','cream'): nb.add(f)
            elif f is None: nb.add('none')
    if not nb<= {'blue','ink'} or len(c)>30: continue
    for a,b in c: R[a][b]=key('blue4')
    if len(c)>=3: cent.append((round(sum(a for a,b in c)/len(c)),round(sum(b for a,b in c)/len(c))))
for y in range(30,H):
    for x in range(W):
        if R[y][x]!=' ' and K[R[y][x]]=='ink5': R[y][x]=key('blue2')
# xoá chấm kem lẻ trong vùng xanh
for y in range(30,H):
    for x in range(W):
        if fam(y,x)=='cream' and sum(fam(y+a,x+b)=='blue' for a,b in((1,0),(-1,0),(0,1),(0,-1)))>=3: R[y][x]=key('blue4')
for y,x in cent:
    if x>23: continue
    for dy,dx in((0,-1),(-1,0),(1,0),(0,1)):
        if fam(y+dy,x+dx) in('blue','ink'): R[y+dy][x+dx]=key('gold4')
    R[y][x]=key('gold2')
print('flowers',cent)
d['rows']=[''.join(r).rstrip() for r in R]; json.dump(d,open(p,'w'))
