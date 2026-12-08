import json,sys
d=json.load(open(sys.argv[1])); P=json.load(open('/tmp/vr/bang.json'))
rows=d['rows'][int(sys.argv[6]) if len(sys.argv)>6 else 0:]; H=len(rows); W=max(map(len,rows)); key=d['key']
def lum(h): r,g,b=(int(h[i:i+2],16) for i in (1,3,5)); return .3*r+.59*g+.11*b
g=[[None]*W for _ in range(H)]
for y,r in enumerate(rows):
    for x,c in enumerate(r):
        if c!=' ': k=key[c]; g[y][x]=(k[:-1],int(k[-1]))
inner0,inner1=int(sys.argv[2]),int(sys.argv[3]); hem=int(sys.argv[4]); cx=W//2
out=[[None]*W for _ in range(H)]
for y in range(H):
    for x in range(W):
        v=g[y][x]
        if not v: continue
        L=lum(P[v[0]][v[1]])
        d_=abs(x-(W-1)/2)
        if d_<=inner1 and inner0<=y<hem:  # áo trong tối giữa ngực
            f='dusk'; t=4 if L>200 else 3 if L>150 else 2 if L>100 else 1
        elif y>=hem:
            f='dusk'; t=4 if L>220 else 3 if L>170 else 2 if L>110 else 1
        else:
            f='snow'; t=5 if L>244 else 4 if L>226 else 3 if L>200 else 2 if L>150 else 1
            if x in (13, W-14) and y>=12: t=1
        if v[1]==0: t=1 if f=="snow" else 0
        out[y][x]=(f,t)
# khoét cổ chữ V ở giữa cho lộ cổ (Clair 08/12: áo không che cổ)
V=int(sys.argv[7]) if len(sys.argv)>7 else 0
for y in range(V):
    for x in range(W):
        if abs(x-(W-1)/2) <= V-y-0.5: out[y][x]=None
# mép ngoài thành viền
for y in range(H):
    for x in range(W):
        if out[y][x] and any(not(0<=y+a<H and 0<=x+b<W) or not out[y+a][x+b] for a,b in((1,0),(-1,0),(0,1),(0,-1))): out[y][x]=(out[y][x][0],0)
fams=sorted(set(f for r in out for v in r if v for f in [v[0]]))
chars='ABCDEFGHIJKLMNOPQRSTU'; K={}; rev={}
for r in out:
    for v in r:
        if v and v not in rev: c=chars[len(rev)]; rev[v]=c; K[c]=v[0]+str(v[1])
json.dump({'pal':{f:P[f] for f in fams},'key':K,'rows':[''.join(rev[v] if v else ' ' for v in r).rstrip() for r in out]},open(sys.argv[5],'w'))
for r in out: print(''.join((('#' if v[1]==0 else str(v[1])) if v[0]=='snow' else ('@' if v[1]==0 else 'abcde'[v[1]])) if v else ' ' for v in r))
