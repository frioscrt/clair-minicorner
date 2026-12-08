#!/usr/bin/env python3
import sys, json, re
# Bước 5 (nửa máy) cho set giới hạn Fashionista: lấy kết quả ep-mau.py, đặt lên khung Lina, tách tay áo, soi gương, thay parts của món trong do/set/<set>.js.
#   python3 dua-vao-set.py games/fashionista/do/set/<set>.js spec.json
# spec.json: {"dir": "thư mục chứa <src>.json", "items": [{"id": "mãMón", "recolor"?: [...], "parts": [{"src", "at": [x,y], "mode"?: "body|arm", "group"?, "mirror"?, "sleeve"?: [cột tối đa, hàng tối thiểu, hàng tối đa?], "swap"?: [[[họ,sắc],[họ,sắc]]], "dots"?: [[x,y,họ,sắc]], "min"?: 6} | {"rows": [...vẽ tay, ký tự KEY...], "at", "mode"?}]}]}
# Ví dụ: thu-mermaid/spec.json. Viết 08/12 (Mermaid Lagoon). Riêng Mini Corner, không chép sang repo tools.
from collections import Counter
D=''
def load(m):
    d=json.load(open(D+m+'.json')); H=len(d['rows']); W=max(map(len,d['rows']))
    g=[[None]*W for _ in range(H)]
    for y,r in enumerate(d['rows']):
        for x,c in enumerate(r):
            if c!=' ': k=d['key'][c]; g[y][x]=(k[:-1],int(k[-1]))
    return g
def comps(g):
    H,W=len(g),len(g[0]); seen=set(); out=[]
    for y in range(H):
        for x in range(W):
            if g[y][x] and (y,x) not in seen:
                st=[(y,x)]; seen.add((y,x)); c=[]
                while st:
                    a,b=st.pop(); c.append((a,b))
                    for dy in(-1,0,1):
                        for dx in(-1,0,1):
                            p=(a+dy,b+dx)
                            if 0<=p[0]<H and 0<=p[1]<W and g[p[0]][p[1]] and p not in seen: seen.add(p); st.append(p)
                out.append(c)
    return out
def clean(g,minsz=6):
    for c in comps(g):
        if len(c)<minsz:
            for y,x in c: g[y][x]=None
    return g
def nb(g,y,x):
    H,W=len(g),len(g[0]); return [g[y+a][x+b] for a in(-1,0,1) for b in(-1,0,1) if (a or b) and 0<=y+a<H and 0<=x+b<W and g[y+a][x+b]]
def fixgrey(g, leaf='lime'):
    # luật vẽ: viền theo màu vật; chấm xám (white0) nằm giữa lá thì đổi sang xanh lá
    H,W=len(g),len(g[0]); ch=[]
    for y in range(H):
        for x in range(W):
            if g[y][x]==('white',0):
                n=Counter(f for f,_ in nb(g,y,x))
                if n[leaf]>=n['white']+n['pink']: ch.append((y,x,(leaf,1 if n[leaf]>=4 else 0)))
    for y,x,v in ch: g[y][x]=v
    return g
def edge_out(g):
    # mép ngoài cùng của vật luôn là sắc viền của họ màu đó
    H,W=len(g),len(g[0])
    for y in range(H):
        for x in range(W):
            if g[y][x]:
                ext = any(not(0<=y+a<H and 0<=x+b<W) or not g[y+a][x+b] for a,b in((1,0),(-1,0),(0,1),(0,-1)))
                if ext: g[y][x]=(g[y][x][0],0)
    return g

POOL='DQSUVWYZiv0123456789@%&*+=?!<>~^'
def keymap(cells, KEY):
    rev={v:k for k,v in KEY.items()}; extra={}
    used=set(KEY)
    for f,t in cells:
        n=f+str(t)
        if n not in rev:
            c=next(ch for ch in POOL if ch not in used); used.add(c); rev[n]=c; extra[c]=n
    return rev, extra
def rows_of(px, rev):
    xs=[x for x,y in px]; ys=[y for x,y in px]; x0,y0=min(xs),min(ys)
    R=[[' ']*(max(xs)-x0+1) for _ in range(max(ys)-y0+1)]
    for (x,y),(f,t) in px.items(): R[y-y0][x-x0]=rev[f+str(t)]
    return [x0,y0],[''.join(r).rstrip() for r in R]
def place(g,X0,Y0):
    return {(X0+x,Y0+y):v for y,r in enumerate(g) for x,v in enumerate(r) if v}

f=sys.argv[1]; spec=json.load(open(sys.argv[2])); D=spec['dir']
s=open(f).read()
KEY=dict(re.findall(r'(\S): "(\w+\d)"', s[s.index('const KEY'):s.index('};',s.index('const KEY'))]))
parts_px=[]
for it in spec['items']:
    for p in it['parts']:
        if 'rows' in p: continue   # phần vẽ tay sẵn: rows dùng thẳng ký tự KEY của file
        g=clean(load(p['src']), p.get('min',6))
        for a,b in p.get('swap',[]):
            for r in g:
                for i,v in enumerate(r):
                    if v and list(v)==a: r[i]=tuple(b)
        px=place(g,*p['at'])
        for x,y,fam,t in p.get('dots',[]): px[(x,y)]=(fam,t)
        sx=p.get('sleeve')  # [cột tối đa (tính từ at), hàng tối thiểu, hàng tối đa nếu có]: phần tay áo
        if sx:
            isarm=lambda k: k[0]-p['at'][0]<=sx[0] and sx[1]<=k[1]-p['at'][1]<=(sx[2] if len(sx)>2 else 1e9)
            if p.get('mode')=='arm': px={k:v for k,v in px.items() if isarm(k)}
            else: px={k:v for k,v in px.items() if not isarm(k)}
        if p.get('mirror'): px={k:v for k,v in px.items() if k[0]<=35}
        p['px']=px; parts_px.append(px)
rev,extra=keymap(set(v for px in parts_px for v in px.values()),KEY)
def js(p):
    at,rows=(p['at'],p['rows']) if 'rows' in p else rows_of(p['px'],rev)
    g='{ at: [%d, %d]%s, rows: [\n%s\n    ] }'%(at[0],at[1],', mirror: true' if p.get('mirror') else '','\n'.join('      "%s",'%r for r in rows))
    extra_attr=''.join(', %s: %s'%(k,json.dumps(p[k])) for k in ('when','side','group','underArm') if k in p)
    return '    { mode: "%s"%s, grid: %s },'%(p.get('mode','body'),extra_attr,g)
for it in spec['items']:
    a=s.index('  %s: '%it['id']); pa=s.index('parts: [',a)+len('parts: [')
    b=pa+re.search(r'\n *\] \}\)', s[pa:]).start()
    s=s[:pa]+'\n'+'\n'.join(js(p) for p in it['parts'])+s[b:]
    if 'recolor' in it:
        seg=s[a:pa]; seg2=re.sub(r'recolor: \[[^\]]*\]','recolor: '+json.dumps(it['recolor']).replace('","','", "'),seg); s=s[:a]+seg2+s[pa:]
if extra:
    a=s.index('const KEY = {'); b=s.index('\n};',a)
    s=s[:b]+'\n  '+', '.join('%s: "%s"'%(k,v) for k,v in sorted(extra.items()))+',   // pixel-hoa'+s[b:]
open(f,'w').write(s); print('extra',extra)
