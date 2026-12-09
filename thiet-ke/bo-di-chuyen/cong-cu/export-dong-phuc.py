import sys,pickle,json; sys.path.insert(0,'/tmp/cm/py'); sys.path.insert(0,'/home/user/clair-minicorner/thiet-ke/pixel-hoa'); import numpy as np
import step3 as S3
S=S3.S
CH="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=?!<>~^"
key={}; inv={}
def ch(v):
    v=tuple(v)
    if v not in inv: c=CH[len(inv)]; inv[v]=c; key[c]=list(v)
    return inv[v]
import colorsys
from mau import ramp as mramp, lab as mlab, hex_rgb
PAL=list(S['pal'])
def addc(rgb):
    h='#%02x%02x%02x'%tuple(int(round(v)) for v in rgb)
    if h in PAL: return ('c',PAL.index(h))
    L0=mlab(np.array([hex_rgb(h)]))[0]; d=[((mlab(np.array([hex_rgb(p)]))[0]-L0)**2).sum() for p in PAL]
    if min(d)<36: return ('c',int(np.argmin(d)))   # gần màu sẵn có thì dùng lại, đỡ phình bảng màu
    PAL.append(h); return ('c',len(PAL)-1)
def rgbof(v): return hex_rgb(PAL[v[1]]) if v[0]=='c' else None
def L(v): return mlab(np.array([rgbof(v)]))[0][0]
LINE={i for i,h in enumerate(S['pal']) if mlab(np.array([hex_rgb(h)]))[0][0]<25} | {20}
def ramp0(rgb):   # sắc viền như ramp() của hd.js: ngả lạnh, l*0.34
    r,g,b=[x/255 for x in rgb]; h,l,s_=colorsys.rgb_to_hls(r,g,b); H=h*360
    d=((265-H+540)%360)-180; H=(H+d*0.2)%360
    R=colorsys.hls_to_rgb(H/360,max(0.1,l*0.34),min(1,s_*0.5+0.08)); return [x*255 for x in R]
BROWN=[hex_rgb(c) for c in mramp('#b9805a','hair')]
def soft(px):
    # 1) tóc lấn xuống giày (bốt nâu bị nhận nhầm là tóc): dưới y 112 trả về màu cố định
    hp={p for p,v in px.items() if v[0]=='h'}; comps=[]
    while hp:
        st=[hp.pop()]; comp=[st[0]]
        while st:
            X,Y=st.pop()
            for q in((X+1,Y),(X-1,Y),(X,Y+1),(X,Y-1)):
                if q in hp: hp.discard(q); st.append(q); comp.append(q)
        comps.append(comp)
    comps.sort(key=len)
    for comp in comps[:-1]:   # mảng tóc rời khỏi mái tóc chính mà nằm thấp = giày
        if max(p[1] for p in comp)>=100:
            for p in comp: px[p]=addc(BROWN[px[p][1]])
    for p,v in list(px.items()):
        if v[0]=='h' and p[1]>=112: px[p]=addc(BROWN[v[1]])
    # 2) đốm cam trên đỉnh đầu: màu ấm giữa tóc thành sắc sáng của tóc
    for _ in range(6):   # lặp để ăn dần mảng nâu nằm trong tóc (tay xa bị tóc che, vẽ nâu)
     for (X,Y),v in list(px.items()):
        if v[0]!='c' or Y>=100 or v[1] in LINE: continue
        r,g,b=rgbof(v); nb=[px.get((X+a,Y+b)) for a in(-1,0,1) for b in(-1,0,1) if a or b]
        if any(n and n[0] in 'se' for n in nb): continue
        if r>g>=b-5 and r-b>30 and (Y<45 or L(v)<60) and sum(1 for n in nb if n and n[0]=='h')>=(3 if Y<45 else 4):
            px[(X,Y)]=('h',int(np.searchsorted([30,40,54,69,80],L(v))))   # màu nâu/cam lẫn trong tóc thành sắc tóc
    # 2a) mảng nâu đậm sau lưng (tay xa / bóng tóc vẽ nâu): phía sau người (X<60), chạm tóc thì thành tóc
    for _ in range(8):
        ch={}
        for (X,Y),v in px.items():
            if v[0]!='c' or Y>=100 or X>=60: continue
            r,g,b=rgbof(v)
            if not (r>g and r-b>25 and L(v)<50): continue
            nb=[px.get((X+a,Y+b)) for a,b in((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1))]
            if sum(1 for n in nb if n and n[0]=='h')>=2: ch[(X,Y)]=('h',int(np.searchsorted([30,40,54,69,80],L(v))))
        if not ch: break
        px.update(ch)
    # 2b) vệt sáng hồng cam trên đỉnh tóc bị nhận là da: thành sắc sáng của tóc
    top=min(p[1] for p in px)
    for (X,Y),v in list(px.items()):
        if v[0]=='s' and Y<top+22: px[(X,Y)]=('h',4)
    # 3) viền quá đậm (Cle 09/12: đi/chạy viền đen hơn lúc đứng): màu viền gần đen đổi theo màu bên trong, như viền drawLina
    for _ in range(3):
        ch={}
        for (X,Y),v in px.items():
            if v[0]!='c' or v[1] not in LINE: continue
            nb=[px.get((X+a,Y+b)) for a,b in((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1))]
            nb=[n for n in nb if n and not (n[0]=='c' and n[1] in LINE)]
            if not nb: continue
            from collections import Counter
            t=Counter(nb).most_common(1)[0][0]
            ch[(X,Y)]=(t[0],0) if t[0] in 'hse' else addc(ramp0(rgbof(t)))
        if not ch: break
        px.update(ch)
    return px
FW=128; faceX=82   # tóc bay khi chạy dài ~80 ô sau mặt: khung 128, giữa x 64 trùng giữa người đứng
out={}
for sh,n in (('walk',8),('run',6)):
    ks=[f'{sh}{i}' for i in range(n)]; g=S3.ground(ks); fr=[]
    for k in ks:
        # mỗi khung tự chạm đất (khung Up trên tờ nhấc cả người); khung Float nhấc 5 ô (tờ nhấc ~20 ô, quá cao)
        px=S3.place(k,S3.ground([k])+(5*S['frames'][k]['s'] if k in ('run2','run5') else 0),faceX)
        px={p:v for p,v in px.items() if 0<=p[0]<FW and 0<=p[1]<144}
        px=soft(px)
        ys=[p[1] for p in px]; y0,y1=min(ys),max(ys)
        rows=[''.join(ch(px[(x,y)]) if (x,y) in px else ' ' for x in range(FW)).rstrip() for y in range(y0,y1+1)]
        fr.append({'y':y0,'rows':rows})
    out[sh]=fr
pal=PAL
js=["// Hình đi / chạy góc nghiêng của Lina mặc đồng phục (09/12). TỰ SINH, đừng sửa tay.",
"// Nguồn: tham-khao/bo-di-chuyen/dong-phuc-di.jpg (8 khung đi), nhìn sang phải. dong-phuc-chay.jpg (6 khung chạy).",
"// Cách làm: cắt người khỏi thẻ, chấm theo lưới (mỗi ô lấy màu nhiều nhất), da / tóc / mắt lưu theo vai màu",
"// (s, h, e + sắc 0–5 như ramp() của hd.js) để đổi theo người chơi; màu đồ giữ màu tờ ref (PAL). Dụng cụ: thiet-ke/bo-di-chuyen/.",
"// Khung rộng FW = 128 (tóc bay khi chạy không vừa 72), giữa khung x = 64 trùng giữa người đứng; chân chạm y = 139.",
f"export const FW = {FW};",
"export const PAL = "+json.dumps(pal)+";",
"export const KEY = "+json.dumps(key)+";",
"export const WALK = "+json.dumps(out['walk'],ensure_ascii=False).replace('{"y"','\n  {"y"')+";",
"export const RUN = "+json.dumps(out['run'],ensure_ascii=False).replace('{"y"','\n  {"y"')+";",""]
open(sys.argv[1],'w').write('\n'.join(js))
print(len(key),'ký tự')
