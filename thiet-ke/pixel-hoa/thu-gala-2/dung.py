#!/usr/bin/env python3
# Vẽ lại set Lantern Tide Gala từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/gala.png, đồ mặc sẵn trên người xám).
#   python3 cat-gala.py  -> cut/*.png
#   python3 dung.py        -> ghi games/fashionista/do/set/lantern-tide-gala.js (giữ mã món, tên, nhãn)
# Cách làm như thu-autumn-2/dung.py: ép màu về bảng set, viền theo màu vật, tách tay áo phồng sang "arm" qua to_old_arm(),
# rồi khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa). Đo trên Lina: node do.mjs
import os, re, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CUT = os.path.join(HERE, 'cut')
OUT = os.path.join(HERE, '../../../games/fashionista/do/set/lantern-tide-gala.js')
RAW = os.environ.get('RAW')
E = lambda k, d: int(os.environ.get(k, d))
PAL = {   # bảng màu set cũ (giữ nguyên để bản song song ALT Ngọc lục bảo vẫn đổi được)
  'navy': ["#25235e", "#2e3274", "#3a4090", "#4b54ac", "#6a76cc", "#a4acec"],
  'plum': ["#3a1f5a", "#4e2c76", "#66408e", "#8058aa", "#a27ccc", "#cfb2ec"],
  'gold': ["#8a5228", "#b9782c", "#d99a32", "#f2c444", "#ffe27a", "#fff6c8"],
  'amber': ["#8a4422", "#c4662a", "#f2a65a", "#ffc878", "#ffe2a0", "#fff4d0"],
  'teal': ["#1f4a5e", "#2e7486", "#3e98a8", "#4fb7c3", "#8ed6d6", "#d6f2f0"],
  'veil': ["#4a54a8", "#6e7cc8", "#94a2e0", "#b8c4f2", "#d6defc", "#f2f6ff"],
}
KEYCH = {'navy': 'AabBcC', 'plum': 'PpqQrR', 'gold': 'zugGjJ', 'amber': 'EefFhH', 'teal': 'TtsSkK', 'veil': 'VvwWxX'}   # chữ của KEY trong file set
def hx(h): n = int(h[1:], 16); return ((n >> 16) & 255, (n >> 8) & 255, n & 255)
def lab(c):
    c = np.asarray(c, float) / 255; c = np.where(c > .04045, ((c + .055) / 1.055) ** 2.4, c / 12.92)
    M = np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]])
    xyz = c @ M.T / np.array([.9505, 1, 1.089])
    f = np.where(xyz > .008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)

def load(name):
    return np.asarray(Image.open(f'{CUT}/{name}.png').convert('RGBA'))

def quant(a, fams, box=None, drop=None):
    """a: RGBA 144×72 -> {(x,y): (họ, sắc)}; box=(x0,y0,x1,y1) chỉ lấy trong vùng; drop(x,y)->True bỏ"""
    cands = [(f, s) for f in fams for s in range(6)]
    L = lab([hx(PAL[f][s]) for f, s in cands])
    g = {}
    for y in range(144):
        for x in range(72):
            if a[y, x, 3] == 0: continue
            if box and not (box[0] <= x <= box[2] and box[1] <= y <= box[3]): continue
            if drop and drop(x, y): continue
            d = ((L - lab(a[y, x, :3])) ** 2).sum(1)
            g[(x, y)] = cands[int(d.argmin())]
    return g

def clean(g, minsz=4):
    seen = set()
    for p in list(g):
        if p in seen: continue
        st, c = [p], [p]; seen.add(p)
        while st:
            x, y = st.pop()
            for q in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                if q in g and q not in seen: seen.add(q); st.append(q); c.append(q)
        if len(c) < minsz:
            for q in c: del g[q]
    return g

def edge(g, fam=None):
    """mép ngoài thành sắc 0 (viền theo màu vật; fam: ép một họ viền cho cả món)"""
    o = dict(g)
    for (x, y), (f, s) in g.items():
        if any((x + a, y + b) not in g for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): o[(x, y)] = (fam or f, 0)
    return o

def split(g, xl, xr, y0, y1=999):
    """tay áo: x <= xl từ hàng y0 thành phần arm (tay trái màn hình); x >= xr bỏ (tay phải tự soi gương)"""
    body, arm = {}, {}
    for (x, y), v in g.items():
        if y0 <= y <= y1 and x <= xl: arm[(x, y)] = v
        elif y0 <= y <= y1 and x >= xr: pass
        else: body[(x, y)] = v
    return body, arm

def mirror_x(g): return {(71 - x, y): v for (x, y), v in g.items()}

def squash(g, y0, y1):
    """nén dọc món về hàng y0..y1 (lấy hàng gần nhất), giữ đáy"""
    ys = [y for _, y in g]; a, b = min(ys), max(ys); o = {}
    for y in range(y0, y1 + 1):
        sy = round(a + (y - y0) * (b - a) / (y1 - y0))
        for (x, yy), v in g.items():
            if yy == sy: o[(x, y)] = v
    return o
def strap(x0, y0, x1, y1):
    g = {}; n = max(abs(x1 - x0), abs(y1 - y0))
    for i in range(n + 1):
        x = round(x0 + (x1 - x0) * i / n); y = round(y0 + (y1 - y0) * i / n)
        g[(x, y)] = ('gold', 3 if i % 3 else 4); g.setdefault((x, y + 1), ('gold', 0))
    return g
def shift(g, dx, dy): return {(x + dx, y + dy): v for (x, y), v in g.items()}
def keep_big(g):
    """chỉ giữ cụm to nhất (bỏ vệt lẻ của viền người xám)"""
    seen, best = set(), []
    for p in g:
        if p in seen: continue
        st, c = [p], [p]; seen.add(p)
        while st:
            x, y = st.pop()
            for q in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                if q in g and q not in seen: seen.add(q); st.append(q); c.append(q)
        if len(c) > len(best): best = c
    return {p: g[p] for p in best}


# tay áo: do/pixel.js vẽ phần "arm" theo tay CŨ (ARM0, tay chĩa ra ngoài) rồi bẻ sang tay hiện tại. Tờ vẽ tay khép (tay mới REST),
# nên cắt thẳng thì đứng yên vẫn ổn nhưng gập tay (chống hông, chạy) cẳng tay chỉ còn vệt viền trắng. Chuyển lưới tay áo sang khung tay cũ:
# mỗi điểm quanh tay REST lấy chỗ pixel.js sẽ đọc (cùng công thức) và đặt màu cắt được vào đó.
REST = [[28, 54], [26, 67.2], [24.7, 78.9]]; ARM0 = [[28, 54], [22.5, 71], [21, 86]]
def on_bone(p, bone):
    best = None
    for s_ in range(2):
        a, b = bone[s_], bone[s_ + 1]; vx, vy = b[0] - a[0], b[1] - a[1]; L2 = vx * vx + vy * vy; L = L2 ** .5
        t = ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L2
        if (t > 1 if s_ == 0 else t < 0): continue
        off = ((p[0] - a[0]) * -vy + (p[1] - a[1]) * vx) / L
        if best is None or abs(off) < abs(best[2]): best = (s_, t, off)
    return best
def from_bone(bb, bone):
    s_, t, off = bb; a, b = bone[s_], bone[s_ + 1]; vx, vy = b[0] - a[0], b[1] - a[1]; L = (vx * vx + vy * vy) ** .5
    return a[0] + vx * t + (-vy / L) * off, a[1] + vy * t + (vx / L) * off
def lina(x, y): return 36 + (x - 36) * .98, 55.85 + (y - 46.5) * .9      # LINA() của pixel.js ở vùng dưới cằm
def unlina(X, Y): return 36 + (X - 36) / .98, 46.5 + (Y - 55.85) / .9
def to_old_arm(arm):
    out = {}
    for iy in range(50 * 4, 100 * 4):
        for ix in range(0, 36 * 4):
            X, Y = ix / 4 + .125, iy / 4 + .125
            q = unlina(X, Y); bb = on_bone(q, REST)
            if bb is None or bb[2] ** 2 > 81: continue
            o = from_bone(bb, ARM0); r = from_bone(bb, REST)
            w = (lambda u: u * u * (3 - 2 * u))(max(0, min(1, bb[1]))) if bb[0] == 0 else 1
            sx, sy = lina(r[0] + (o[0] - r[0]) * w, r[1] + (o[1] - r[1]) * w)
            v = arm.get((int(X), int(Y)))
            if v: out.setdefault((int(sx), int(sy)), v)
    return out

def span(g): ys = [y for _, y in g]; return min(ys), max(ys)
def comps(g):
    """các cụm liền nhau, to trước"""
    seen, out = set(), []
    for p in g:
        if p in seen: continue
        st, c = [p], [p]; seen.add(p)
        while st:
            x, y = st.pop()
            for q in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                if q in g and q not in seen: seen.add(q); st.append(q); c.append(q)
        out.append({q: g[q] for q in c})
    return sorted(out, key=len, reverse=True)
def centre(g): xs = [x for x, _ in g]; ys = [y for _, y in g]; return (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
def _unused_greenify(g, a):
    """vải kẻ xanh rêu xỉn (≈ 100,112,96) gần xám lông hơn xanh lá -> điểm nào trên tờ ngả xanh lá (g > r, g >= b) thì ép về họ green"""
    L = lab([hx(c) for c in PAL['green']])
    for (x, y) in list(g):
        r_, g_, b_ = (int(v) for v in a[y, x, :3])
        dark_neutral = g[(x, y)][0] == 'fur' and max(r_, g_, b_) < 150   # xám tối trong ô kẻ (lông trắng thì sáng hơn nhiều)
        if (g_ > r_ + 3 and g_ >= b_) or dark_neutral: g[(x, y)] = ('green', int(((L - lab((r_, g_, b_))) ** 2).sum(1).argmin()))
    return g
def fit(name, fams, box, y0, y1, minsz=4):
    """nén dọc bằng thu ảnh (lọc hộp) rồi mới ép màu: món nén mạnh (giày 13 hàng -> 6) giữ được màu thân, khỏi chỉ còn hàng hoa và hàng đế"""
    a = load(name).copy(); g = clean(quant(a, fams, box), minsz)
    m_ = np.zeros_like(a)
    for (x, y) in g: m_[y, x] = a[y, x]
    ys = [y for _, y in g]; t, b = min(ys), max(ys)
    r = np.asarray(Image.fromarray(m_[t:b + 1], 'RGBA').resize((72, y1 - y0 + 1), Image.BOX)).copy()
    r[..., 3] = np.where(r[..., 3] > 100, 255, 0); o = np.zeros_like(a); o[y0:y1 + 1] = r
    return quant(o, fams)
ITEMS = {}
def put(k, *parts): ITEMS[k] = list(parts)
def shrink(g, name, fams, w, hh=None):
    """thu nhỏ cụm g (lấy màu gốc từ ô cắt) về rộng w (hoặc cao hh), giữ góc trên trái"""
    a = load(name); xs = [x for x, _ in g]; ys = [y for _, y in g]; x0, y0 = min(xs), min(ys)
    m_ = np.zeros((max(ys) - y0 + 1, max(xs) - x0 + 1, 4), np.uint8)
    for (x, y) in g: m_[y - y0, x - x0] = a[y, x]
    if hh and not w: w = max(1, round(m_.shape[1] * hh / m_.shape[0]))
    h = hh if (hh and w) else round(m_.shape[0] * w / m_.shape[1]); x0 = min(x0, 72 - w); y0 = min(y0, 144 - h)
    r = np.asarray(Image.fromarray(m_, 'RGBA').resize((w, h), Image.BOX)).copy()
    r[..., 3] = np.where(r[..., 3] > 110, 255, 0); a2 = np.zeros((144, 72, 4), np.uint8); a2[y0:y0 + h, x0:x0 + w] = r
    return quant(a2, fams)
def to(g, cx, cy): c = centre(g); return shift(g, round(cx - c[0]), round(cy - c[1]))
def place(g, x1=None, y1=None, x0=None, y0=None):
    xs = [x for x, _ in g]; ys = [y for _, y in g]
    dx = (x1 - max(xs)) if x1 is not None else (x0 - min(xs)) if x0 is not None else 0
    dy = (y1 - max(ys)) if y1 is not None else (y0 - min(ys)) if y0 is not None else 0
    return shift(g, dx, dy)





def big(g, n=20): return {p: v for c in comps(g) if len(c) > n for p, v in c.items()}
def fill_gap(g, y0, y1, fam, s):
    """lấp khe giữa hai vạt (áo choàng sau lưng): mỗi hàng nối mép trong hai bên bằng màu voan"""
    o = dict(g)
    for y in range(y0, y1 + 1):
        xs = sorted(x for x, yy in g if yy == y)
        if len(xs) < 2: continue
        for x in range(xs[0], xs[-1] + 1): o.setdefault((x, y), (fam, s))
    return o

G = ['navy', 'plum', 'gold', 'veil', 'teal']

# ---- vương miện lồng đèn: phần vương miện (lồng đèn, vòng vàng) vẽ trên tóc, đáy TI_Y; hai vạt voan vẽ SAU tóc (when back) để không che tóc
TF = ['gold', 'amber', 'teal', 'veil']
ti = big(clean(quant(load('tiara'), TF, (0, 5, 71, 60)), 3), 6)
if not RAW: ti = shrink(ti, 'tiara', TF, E('TI_W', 60))
xs = [x for x, _ in ti]; cx = (min(xs) + max(xs)) / 2
ti = place(ti, x0=round(36 - (max(xs) - min(xs) + 1) / 2), y0=E('TI_TOP', 0))
ys = [y for _, y in ti]; ty0 = min(ys)
band = {p: v for p, v in ti.items() if p[1] <= ty0 + E('TI_BAND', 14)}
veil = {p: v for p, v in ti.items() if p[1] > ty0 + E('TI_BAND', 14)}
band = edge(band); veil = edge(veil)
band = shift(band, 0, E('TI_DY', 0)); veil = shift(veil, 0, E('TI_DY', 0) + E('VE_DY', 0))
band = {p: v for p, v in band.items() if p[1] >= 0}
put('galaTiara', ('body', 'hat', band, {}), ('body', 'hatVeil', veil, {'when': 'back'}))

# ---- đầm dạ hội: giữ dài như cũ (gấu 127), tay phồng voan (cột <= SL_X, hàng 59–SL_Y1) sang tay
# ô đầm trên tờ có cả giày sao (x 26–47 từ hàng 116) và vệt khe hai chân (x 34–37) -> bỏ trước khi cắt, giày là món riêng
_g = load('gown').copy(); _g[116:, 26:48, 3] = 0; _g[96:, 34:38, 3] = 0; Image.fromarray(_g, 'RGBA').save(f'{CUT}/gown-x.png')
gw = big(clean(quant(load('gown-x'), G, (0, 52, 71, 134)), 6), 30)
gt, gb = span(gw)
if not RAW: gw = squash(gw, E('GW_TOP', 54), E('GW_HEM', 123))
gw = big(gw, 30)
# chỗ xẻ trước: tờ xẻ từ dưới ngôi sao, Lina chân to hơn người xám nên lộ nhiều chân (Clair 11/12 "sao lộ chân nhiều dữ z").
# SLIT=1: khép lại, chỉ xẻ chữ V ngược từ hàng SL_TOP (lưới) xuống gấu, mép viền vàng; trong khe lót tím sẫm ở giữa hai chân.
SLIT = E('SLIT', 1)
for y in range(80, E('GW_HEM', 123) + 1):
    if not any((xx, y) in gw for xx in range(0, 30)): continue
    gap = [x for x in range(24, 48) if (x, y) not in gw]
    if not gap: continue
    hw = (y - E('SL_TOP', 109)) * E('SL_K', 45) / 100 if SLIT else 99   # nửa bề ngang khe ở hàng y
    for x in gap:
        d = abs(x + .5 - 36)
        if d > hw + 1: gw[(x, y)] = ('plum', 2 if x < 36 else 1)
        elif d > hw: gw[(x, y)] = ('gold', 3)
        elif 34 <= x <= 37: gw[(x, y)] = ('plum', 1)
if SLIT:   # vải vá vào chỗ khép: rắc vài sao nhỏ như thân váy
    for (x, y) in ((29, 99), (42, 101), (31, 106), (40, 108), (28, 113), (44, 115), (33, 118), (39, 120)):
        if gw.get((x, y), ('', 0))[0] == 'plum': gw[(x, y)] = ('gold', 4)
gw = edge(gw)
b, a = split(gw, E('SL_X', 25), 71 - E('SL_X', 25), E('SL_Y0', 55), E('SL_Y1', 80))
a = edge({p: v for p, v in a.items() if p[1] <= E('SL_CUT', 72)})
# 11/12: tay áo cắt thẳng từ tờ lệch khỏi tay Lina (tay người xám trên tờ dang rộng hơn) -> chạy, ôm má, vẫy tay thì bèo voan rơi vào cổ tay
# hoặc mất hẳn. Vẽ tay phồng thẳng theo xương bắp tay (như găng Snow): phồng tím (màu tờ) + viền vàng + bèo voan ngắn, part real: true
# để pixel.js bám đường cong tay thật ở mọi dáng.
import math
def puff_arm(drop=4):
    sm = lambda u: u * u * (3 - 2 * u)
    g = {}
    for ti in range(-12, 90):
        t = ti / 100
        for oi in range(-80, 81):
            off = oi / 10
            if t < E('PF_T1', 52) / 100:
                hw = E('PF_W0', 30) / 10 + E('PF_W1', 22) / 10 * math.sin(math.pi * min(1, max(0, (t + .12) / .64)))
                if abs(off) > hw: continue
                c = ('plum', 4 if off < -hw * .35 else 3 if off < hw * .3 else 2)
                if t < .02: c = ('navy', 3)            # mép vai sẫm như tờ
                if -.6 < off + (t - .2) * 4 < .6 and .1 < t < .45: c = ('plum', 5)   # vệt sáng
            elif t < E('PF_T2', 60) / 100:
                hw = E('PF_W0', 30) / 10 + .6
                if abs(off) > hw: continue
                c = ('gold', 4 if off < 0 else 3)
            elif t < E('PF_T3', 84) / 100:
                hw = E('PF_W0', 30) / 10 + 1.2 + (t - .6) * 6
                bottom = E('PF_T3', 84) / 100 - .05 * (1 + math.cos(off * 2.2))   # mép dưới bèo lượn sóng
                if abs(off) > hw or t > bottom: continue
                c = ('veil', 5 if off < -1 else 4)
            else: continue
            p = (REST[0][0] + (REST[1][0] - REST[0][0]) * t, 0)   # dùng on_bone/from_bone khung REST, ARM0
            bb = (0, t, off) if t <= 1 else None
            o = from_bone(bb, ARM0); r = from_bone(bb, REST); w = sm(max(0, min(1, t)))
            X, Y = lina(r[0] + (o[0] - r[0]) * w, r[1] + (o[1] - r[1]) * w)
            g[(int(X), int(Y - drop))] = c
    return edge(g)
if E('PUFF', 1): a = puff_arm()
   # bèo voan rủ dưới khuỷu bỏ: theo cẳng tay thành cục voan ở cổ tay
put('galaGown', ('body', 'dress', b, {}), ('arm', None, a if (E('ARMRAW', 0) or E('PUFF', 1)) else shift(to_old_arm(shift(a, 0, 4)), 0, -4), {'real': True} if E('REAL', 1) else {}))   # drop 4: pixel.js đọc tay áo lệch 4 hàng

# ---- áo choàng voan sao: vẽ sau lưng (when back), lấp khe giữa hai vạt (bị người che), đáy như cũ 141
ca = big(clean(quant(load('cape'), ['veil', 'gold'], (0, 50, 71, 134)), 4), 20)
if not RAW: ca = squash(ca, E('CA_TOP', 57), E('CA_BOT', 141))
ca = fill_gap(ca, E('CA_TOP', 57) + 6, E('CA_BOT', 141) - 1, 'veil', 3)
put('galaCape', ('body', 'cape', edge(ca), {'when': 'back'}))

# ---- giày sao thuỷ tinh: cũ 127–135
for _n in ('heels',):
    _s = load(_n).copy(); _s[:, 34:38, 3] = 0; Image.fromarray(_s, 'RGBA').save(f'{CUT}/{_n}-x.png')
he = edge(fit('heels-x', ['veil', 'gold'], (0, 110, 71, 134), E('HE_TOP', 127), E('HE_BOT', 135)) if not RAW else clean(quant(load('heels-x'), ['veil', 'gold'], (0, 110, 71, 134)), 4))
put('galaHeels', ('body', 'shoes', he, {}))

# ---- túi lồng đèn: đeo chéo dây vàng từ vai phải màn hình xuống hông trái (tay phải cầm gậy), đáy như cũ 92
BF = ['gold', 'amber', 'veil', 'plum']
cl = clean(quant(load('clutch'), BF, (36, 70, 71, 112)), 3)
cl = big(cl, 4)
if not RAW: cl = shrink(cl, 'clutch', BF, E('BAG_W', 15))
cl = place(edge(cl), x1=E('BAG_X1', 27), y1=E('BAG_BOT', 92))
ty = min(y for _, y in cl); hx_ = round(centre(cl)[0])
st = {}; n = max(abs(hx_ - 44), abs(ty - 57))
for i in range(n + 1):
    x = round(44 + (hx_ - 44) * i / n); y = round(57 + (ty - 57) * i / n)
    st[(x, y)] = ('gold', 3 if i % 3 else 4); st.setdefault((x - 1, y), ('gold', 0))
put('galaClutch', ('body', 'bag', {**st, **cl}, {}))

# ---- gậy sao lồng đèn: cầm tay phải, buông ở hông (hold như gậy kẹo Candy), đi theo bàn tay
WF = ['gold', 'amber', 'veil']
wd = big(clean(quant(load('wand'), WF, (36, 30, 71, 100)), 3), 6)
if not RAW: wd = shrink(wd, 'wand', WF, None, E('WD_H', 34))
wd = edge(wd)
# bàn tay R (buông) ở quanh (47, 88): gậy đứng dọc, đầu sao lên trên, cán dưới bàn tay
wd = place(wd, x0=E('WD_X', 41), y1=E('WD_BOT', 100))
put('galaWand', ('hand', 'wand', wd, {'when': 'afterHair', 'side': 'R'}))

# ---- bông tai lồng đèn nhỏ: chỗ cũ (x 13 / 58, y 44–51)
ea = big(clean(quant(load('earrings'), ['gold', 'amber'], (0, 30, 35, 70)), 3), 4)
ea = edge(shrink(ea, 'earrings', ['gold', 'amber'], None, E('EA_H', 9)))
ea = place(ea, x0=E('EA_X', 13), y0=E('EA_Y', 43))
ea = {**ea, **mirror_x(ea)}
put('galaLanterns', ('body', 'earrings', ea, {}))

# ---- vòng cổ giọt ngọc: chỗ cũ (55–63)
ch = big(clean(quant(load('choker'), ['gold', 'teal'], (20, 40, 52, 70)), 2), 3)
ch = edge(ch)
ch = place(ch, x0=round(36 - (max(x for x, _ in ch) - min(x for x, _ in ch) + 1) / 2), y0=E('CH_Y', 55))
put('galaChoker', ('body', 'necklace', ch, {}))

# ---- vòng tay nơ vàng: vẽ thẳng quanh cổ tay trong khung tay cũ ARM0 (part fore + only L): theo cẳng tay ở mọi dáng, chỉ tay trái màn hình như tờ
# (11/12: để mode hand thì giơ tay vòng nằm đè lên lòng bàn tay)
def wrist_cuff():
    g = {}
    a_, b_ = ARM0[1], ARM0[2]; vx, vy = b_[0] - a_[0], b_[1] - a_[1]; L = (vx * vx + vy * vy) ** .5
    T0, T1, HW = E('CU_T0', 72) / 100, E('CU_T1', 97) / 100, E('CU_HW', 30) / 10
    tm = (T0 + T1) / 2
    for gy in range(70, 100):
        for gx in range(5, 36):
            p = unlina(gx + .5, gy + .5)
            t = ((p[0] - a_[0]) * vx + (p[1] - a_[1]) * vy) / L ** 2; off = ((p[0] - a_[0]) * -vy + (p[1] - a_[1]) * vx) / L
            du = (t - tm) * L
            if T0 <= t <= T1 and abs(off) <= HW:
                g[(gx, gy)] = ('gold', 5 if (off > 0 and abs(du) < .8) else 4 if off > 0 else 3)
            if HW - .5 <= off <= HW + E('CU_BOW', 45) / 10 and abs(du) <= .9 + (off - HW) * .7:   # nơ: hai cánh loe ra mé ngoài tay
                g[(gx, gy)] = ('gold', 4 if du < 0 else 2)
    return edge(g)
cu = wrist_cuff()
put('galaCuff', ('arm', None, cu, {'fore': True, 'only': 'L'}))

# ---------- ghi file: giữ đầu file (bảng màu, ALT, kiểu tóc riêng), thay các món từ "export const hat"
META = {   # mã: (ô, đầu khai báo item(...) giữ y như cũ)
  'galaTiara': ('hat', 'item("Floating lantern tiara", "super", ["elegant"], ["party", "wedding"], {}, {'),
  'galaGown': ('dress', 'item("Firework night ball gown", "super", ["elegant"], ["party", "wedding"], {}, { drop: 4, recolor: ["navy", "plum"],'),
  'galaCape': ('back', 'item("Starlit sheer cape", "super", ["elegant"], ["party", "wedding"], {}, { recolor: ["veil"],'),
  'galaChoker': ('necklace', 'item("Sea-glass drop choker", "rare", ["elegant"], ["party", "date"], {}, {'),
  'galaLanterns': ('earrings', 'item("Tiny lantern earrings", "rare", ["cute", "elegant"], ["party", "date"], {}, {'),
  'galaCuff': ('bracelet', 'item("Gold ribbon cuff", "rare", ["elegant"], ["party", "wedding"], {}, {'),
  'galaHeels': ('shoes', 'item("Glass star heels", "super", ["elegant", "cute"], ["party", "wedding"], {}, {'),
  'galaClutch': ('bag', 'item("Lantern glow clutch", "super", ["cute", "elegant"], ["party", "date"], { crop: CROP }, {'),
  'galaWand': ('other', 'item("Lantern star wand", "super", ["elegant"], ["party", "wedding"], { hold: { arm: [[28, 54], [26, 67.2], [24.7, 78.9]], hand: [24.7, 83.3] }, crop: CROP }, {'),
}
def bbox(parts):
    xs = [x for _, _, g, _ in parts for x, _ in g]; ys = [y for _, _, g, _ in parts for _, y in g]
    return min(xs), min(ys), max(xs), max(ys)
def write():
    old = open(OUT).read(); head = old[:old.index('export const hat = {')]
    head = head.replace('// Set gacha ĐẶC BIỆT "Lantern Tide Gala" (tờ 39: tham-khao/lo-trinh/39-set-lantern-tide-gala.jpg). Không phải 8 set thường niên.\n// Đầm, áo choàng, vương miện qua dây chuyền thiet-ke/pixel-hoa/ rồi chỉnh tay; 6 món nhỏ vẽ tay từng điểm ảnh (do/pixel.js).',
        '// Set gacha ĐẶC BIỆT "Lantern Tide Gala". Không phải 8 set thường niên.\n// 9 món vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/gala.png (đồ mặc sẵn trên người xám), sinh bằng thiet-ke/pixel-hoa/thu-gala-2/dung.py:\n// sửa ở đó rồi chạy lại, đừng sửa tay phần món. Kiểu tóc riêng (galaWaves) vẽ tay, dung.py giữ nguyên.')
    L = []
    for k, parts in ITEMS.items():
        slot, decl = META[k]
        if 'CROP' in decl:
            x0, y0, x1, y1 = bbox(parts); s = max(x1 - x0, y1 - y0) + 5; cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
            decl = decl.replace('CROP', json.dumps([max(0, cx - s // 2), max(0, cy - s // 2), s, s]).replace(',', ', '))
        L.append(f'export const {slot} = {{')
        L.append(f'  {k}: {decl} parts: [')
        for mode, grp, g, e2 in parts:
            xs = [p[0] for p in g]; ys = [p[1] for p in g]; x0, y0 = min(xs), min(ys)
            extra = ''.join(f', {a}: {json.dumps(b)}' for a, b in e2.items())
            gp = f', group: "{grp}"' if grp else ''
            L.append(f'    {{ mode: "{mode}"{extra}{gp}, grid: {{ at: [{x0}, {y0}], rows: [')
            for y in range(y0, max(ys) + 1):
                r = ''.join(KEYCH[g[(x, y)][0]][g[(x, y)][1]] if (x, y) in g else ' ' for x in range(x0, max(xs) + 1)).rstrip()
                L.append('      ' + json.dumps(r) + ',')
            L.append('    ] } },')
        L += ['  ] }),', '};', '']
    open(OUT, 'w').write(head + '\n'.join(L))
    print('ghi', os.path.relpath(OUT))
    for k, parts in ITEMS.items():
        x0, y0, x1, y1 = bbox([p for p in parts if p[0] != 'arm'] or parts); print(f'  {k}: x {x0}–{x1}, y {y0}–{y1}')
write()
