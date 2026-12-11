#!/usr/bin/env python3
# Vẽ lại set Autumn Forest từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/autumn.png, đồ mặc sẵn trên người xám).
#   python3 cat-autumn.py  -> cut/*.png
#   python3 dung.py        -> ghi games/fashionista/do/set/autumn-forest.js (giữ mã món, tên, nhãn)
# Cách làm như thu-fairy-2/dung.py: ép màu về bảng set, viền theo màu vật, tách tay áo phồng sang "arm" qua to_old_arm(),
# rồi khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa). Đo trên Lina: node do.mjs
import os, re, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CUT = os.path.join(HERE, 'cut')
OUT = os.path.join(HERE, '../../../games/fashionista/do/set/autumn-forest.js')
RAW = os.environ.get('RAW')
E = lambda k, d: int(os.environ.get(k, d))
PAL = {   # bảng màu set cũ + nâu tím sẫm cho ô kẻ, đỏ cho nơ
  'rust': ["#5e1e1a", "#8a3324", "#b4472e", "#d0643c", "#ea8a5a", "#ffb88a"],
  'mustard': ["#7a4a14", "#b3741e", "#d89a2a", "#f0be44", "#ffd978", "#fff0b8"],
  'cream': ["#8a7466", "#bba898", "#dfd0bc", "#f6ecdc", "#fff8ee", "#ffffff"],
  'brown': ["#3e2416", "#5e3820", "#7e4e2c", "#9a643a", "#c08a58", "#e2b484"],
  'maple': ["#7a2a12", "#b8481a", "#e06a22", "#f68c2e", "#ffb54a", "#ffe08a"],
  'plum': ["#3a2228", "#523038", "#6a4048", "#7e5460", "#9a6e78", "#b88e96"],
  'red': ["#6a1418", "#a02028", "#d03a3a", "#f06a5e", "#ff9a8a", "#ffd0c4"],
}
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


A = ['rust', 'cream', 'maple', 'mustard', 'brown']
# mũ len tai cáo: tờ ôm đầu trọc (hẹp hơn tóc Lina) -> phóng về rộng như mũ cũ (57), mép trên hàng 1 (luật mũ không che tóc)
_h = load('hood').copy(); _w = _h[50:61, 26:47]; _w[(_w[..., :3].min(2) > 215), 3] = 0; _w = _h[49:56, 21:51]; _w[(_w[..., :3].min(2) > 215), 3] = 0   # mảng trắng nền kẹt giữa dây mũ và cổ người xám
Image.fromarray(_h, 'RGBA').save(f'{CUT}/hood-x.png')
ho = clean(quant(load('hood-x'), ['rust', 'cream', 'maple', 'red'], (0, 0, 71, 66)), 4)
ho = {p: v for c in comps(ho) if len(c) > 20 for p, v in c.items()}   # mũ + hai quả bông, bỏ vệt lẻ
if not RAW: ho = shrink(ho, 'hood-x', ['rust', 'cream', 'maple', 'red'], E('HO_W', 55), E('HO_H', 0) or None)
ho = edge(ho)
ho = place(ho, x0=36 - E('HO_W', 55) // 2, y0=E('HO_Y', 1))
put('autumnFox', ('body', 'hat', ho, {} if E('CAP', 0) == 0 else {'cap': 'capHair'}))

# áo len cardigan tay dài: tay áo (cột <= SL_X từ hàng 61) tách sang tay, chuyển về khung tay cũ
cd = edge(clean(quant(load('cardigan'), ['mustard', 'cream', 'maple', 'brown'], (0, 50, 71, 92)), 4))
b, a = split(cd, E('SL_X', 28), 71 - E('SL_X', 28), 61)
if not RAW: b = edge(squash(b, span(b)[0], E('CD_HEM', 86)))   # cũ 56–86: tờ vẽ áo dài tới hông, che gần hết váy yếm
put('autumnCable', ('body', 'top', b, {}), ('arm', None, a if E('ARMRAW', 0) else to_old_arm(a), {}))

# yếm váy nấm: cũ gấu 101
pf = clean(quant(load('pinafore'), ['rust', 'cream', 'mustard', 'brown'], (0, 50, 71, 110)), 6)
pf = edge(pf if RAW else squash(pf, span(pf)[0], E('PF_HEM', 101)))
put('autumnPinafore', ('body', 'skirt', pf, {}))

# đầm kẻ cổ bèo: cũ gấu 102. Tay phồng (hàng 62–74, cột <= 27) tách sang tay, cắt thẳng (qua to_old_arm ra vệt viền lạc ngoài tay khi chạy / chống hông)
dr = clean(quant(load('dress'), ['plum', 'mustard', 'brown', 'cream', 'rust'], (0, 50, 71, 110)), 6)
bw = quant(load('dress'), ['red', 'plum', 'cream', 'mustard'], (28, 58, 44, 70))   # nơ đỏ: chỉ cho họ đỏ trong vùng nơ (ngoài vùng, ô cam nâu dễ bị đọc thành đỏ hồng)
dr.update({p: v for p, v in bw.items() if v[0] == 'red' and p in dr})
dr = edge(dr)
db, da = split(dr, E('DSL_X', 27), 71 - E('DSL_X', 27), 62, 74)
dr = db if RAW else squash(db, span(db)[0], E('DR_HEM', 102))
put('autumnPlaid', ('body', 'dress', dr, {}), ('arm', None, da if E('DARMRAW', 1) else to_old_arm(da), {}))

# vệt trắng khe giữa hai chân trên tờ dính vào tất / bốt -> bỏ cột 34–37 trước khi cắt
for _n in ('socks', 'boots'):
    _s = load(_n).copy(); _s[:, 34:38, 3] = 0; Image.fromarray(_s, 'RGBA').save(f'{CUT}/{_n}-x.png')
# tất len kem: cũ 103–133
so = clean(quant(load('socks-x'), ['cream', 'brown'], (0, 95, 71, 140)), 6)
so = edge(so if RAW else squash(so, E('SO_TOP', 103), E('SO_BOT', 132)))
put('autumnKnit', ('body', 'socks', so, {}))

# bốt buộc dây lá phong: cũ 122–137
bo = clean(quant(load('boots-x'), ['brown', 'mustard', 'maple', 'cream', 'rust'], (0, 105, 71, 140)), 4)
bo = edge(bo if RAW else fit('boots-x', ['brown', 'mustard', 'maple', 'cream', 'rust'], (0, 105, 71, 140), E('BO_TOP', 122), E('BO_BOT', 137)))
put('autumnBoots', ('body', 'shoes', bo, {}))

# khăn sọc lá phong: giữ chỗ như tờ
sc = keep_big(clean(quant(load('scarf'), ['maple', 'mustard', 'rust'], (0, 40, 71, 100)), 4))
if not RAW: sc = squash(sc, span(sc)[0], E('SC_BOT', 76))   # cũ 52–76 (tờ vẽ đuôi khăn dài tới eo, che hết áo)
put('autumnScarf', ('body', 'scarf', edge(sc), {}))

# túi quả sồi đeo chéo: dây nâu từ vai trái màn hình, đáy túi 92
ac = clean(quant(load('acorn'), ['brown', 'mustard', 'cream'], (0, 50, 71, 115)), 3)
bagc = [c for c in comps(ac) if len(c) > 30]
body_ = max(bagc, key=lambda c: centre(c)[1])
if not RAW: body_ = shrink(body_, 'acorn', ['brown', 'mustard', 'cream'], E('BAG_W', 15))
body_ = place(edge(body_), x0=E('BAG_X', 45), y1=E('BAG_BOT', 92))
ty = min(y for _, y in body_); hx_ = round(centre(body_)[0])
st = {}; n = max(abs(hx_ - 27), abs(ty - 57))
for i in range(n + 1):
    x = round(27 + (hx_ - 27) * i / n); y = round(57 + (ty - 57) * i / n)
    st[(x, y)] = ('brown', 3 if i % 3 else 4); st.setdefault((x + 1, y), ('brown', 0))
put('autumnAcorn', ('body', 'bag', {**st, **body_}, {}))

# ghim lá phong: tờ cài trên đầu trọc -> thu nhỏ, đặt lên tóc bên phải như cũ (x 44, đáy 18)
pi = keep_big(clean(quant(load('pin'), ['maple', 'mustard', 'rust'], (30, 10, 71, 40)), 4))
if not RAW: pi = shrink(pi, 'pin', ['maple', 'mustard', 'rust'], E('PI_W', 12))   # tờ vẽ lá 15×17, ghim cũ 11 rộng
pi = edge(pi)
put('autumnMaple', ('body', 'clip', place(pi, x0=E('PI_X', 44), y1=E('PI_Y', 18)), {}))

META = {   # giữ tên, độ hiếm, nhãn, thuộc tính từ file cũ
  'autumnFox': ('hat', 'Fox ear knit hood', 'super', ['cute'], ['picnic', 'winter', 'travel'], {}, ['rust']),
  'autumnCable': ('top', 'Maple cable cardigan', 'rare', ['cute', 'casual'], ['picnic', 'school', 'date'], {'bellSleeve': True}, ['mustard']),
  'autumnPinafore': ('skirt', 'Mushroom pinafore skirt', 'rare', ['cute', 'vintage'], ['picnic', 'school', 'date'], {}, ['rust']),
  'autumnPlaid': ('dress', 'Plaid collar dress', 'super', ['vintage', 'cute'], ['picnic', 'date', 'school'], {}, ['plum', 'mustard']),
  'autumnKnit': ('socks', 'Cream cable knee socks', 'rare', ['cute', 'casual'], ['picnic', 'winter', 'school'], {}, []),
  'autumnBoots': ('shoes', 'Maple lace-up boots', 'rare', ['vintage', 'casual'], ['picnic', 'travel', 'winter'], {}, ['brown']),
  'autumnScarf': ('other', 'Maple stripe scarf', 'rare', ['cute', 'casual'], ['picnic', 'winter', 'travel'], {}, ['maple', 'mustard']),
  'autumnAcorn': ('bag', 'Acorn crossbody', 'super', ['cute'], ['picnic', 'travel', 'date'], {}, ['brown']),
  'autumnMaple': ('clip', 'Maple leaf pin', 'rare', ['cute'], ['picnic', 'date', 'school'], {}, ['maple']),
}
def bbox(parts):
    xs = [x for _, _, g, _ in parts for x, _ in g]; ys = [y for _, _, g, _ in parts for _, y in g]
    return min(xs), min(ys), max(xs), max(ys)
def js(v): return json.dumps(v).replace('{"', '{ ').replace('": ', ': ').replace(', "', ', ').replace('}', ' }') if isinstance(v, dict) else json.dumps(v)
CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&*+=?@'
def write():
    fams = list(PAL); KEY = {}; i = 0
    for f in fams:
        for s in range(6): KEY[f + str(s)] = CH[i]; i += 1
    L = ['// Set giới hạn mùa thu "Autumn Forest". Vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/autumn.png (đồ mặc sẵn trên người xám).',
         '// Sinh bằng thiet-ke/pixel-hoa/thu-autumn-2/dung.py; sửa ở đó rồi chạy lại, đừng sửa tay ở đây. Cách vẽ ở do/pixel.js.',
         'import { pixelItem } from "../pixel.js";', 'import { capHair } from "../dau.js";', 'import { tag } from "../../the.js";', '',
         '// bảng màu: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'{json.dumps(KEY[f + str(s)])}: "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const T = (rarity, styles, themes) => tag(rarity, ["seasonal", ...styles], themes);', 'const SET = { set: "autumn" };', '']
    for k, parts in ITEMS.items():
        slot, name, rar, sty, th, ex, rc = META[k]
        ex = dict(ex)
        if slot in ('bracelet', 'glasses', 'hat', 'bag', 'necklace', 'clip', 'earrings') and 'crop' not in ex:   # khung ảnh nhỏ theo hình mới (vuông, đệm)
            x0, y0, x1, y1 = bbox(parts)
            s = max(x1 - x0, y1 - y0) + 5; cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
            ex['crop'] = [max(0, cx - s // 2), max(0, cy - s // 2), s, s]
        exs = ''.join(f'{a}: {js(b)}, ' for a, b in ex.items())
        L.append(f'export const {slot} = {{')
        L.append(f'  {k}: {{ name: {json.dumps(name)}, ...SET, {exs}tags: T("{rar}", {json.dumps(sty)}, {json.dumps(th)}),')
        L.append(f'    ...pixelItem({{ pal: PAL, key: KEY, recolor: {json.dumps(rc)}, parts: [')
        for mode, grp, g, e2 in parts:
            xs = [p[0] for p in g]; ys = [p[1] for p in g]; x0, y0 = min(xs), min(ys)
            extra = ''.join(f', {a}: {b}' if b == 'capHair' else f', {a}: {json.dumps(b)}' for a, b in e2.items())
            gp = f', group: "{grp}"' if grp else ''
            L.append(f'    {{ mode: "{mode}"{gp}{extra}, grid: {{ at: [{x0}, {y0}], rows: [')
            for y in range(y0, max(ys) + 1):
                r = ''.join(KEY[g[(x, y)][0] + str(g[(x, y)][1])] if (x, y) in g else ' ' for x in range(x0, max(xs) + 1)).rstrip()
                L.append('      ' + json.dumps(r) + ',')
            L.append('    ] } },')
        L += ['    ] }) },', '};', '']
    open(OUT, 'w').write('\n'.join(L))
    print('ghi', os.path.relpath(OUT))
    for k, parts in ITEMS.items():
        x0, y0, x1, y1 = bbox([p for p in parts if p[0] != 'arm']); print(f'  {k}: x {x0}–{x1}, y {y0}–{y1}')
write()
