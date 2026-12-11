#!/usr/bin/env python3
# Vẽ lại set Mermaid Lagoon từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/mermaid.png, đồ mặc sẵn trên người xám).
#   python3 cat-fairy.py   -> cut/*.png
#   python3 dung.py        -> ghi games/fashionista/do/set/mermaid-lagoon.js (giữ mã món, tên, nhãn)
# Cách làm như thu-fairy-2/dung.py: ép màu về bảng set, viền theo màu vật, tách tay áo phồng sang "arm" qua to_old_arm(),
# rồi khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa). Đo trên Lina: node do.mjs
import os, re, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CUT = os.path.join(HERE, 'cut')
OUT = os.path.join(HERE, '../../../games/fashionista/do/set/mermaid-lagoon.js')
RAW = os.environ.get('RAW')
E = lambda k, d: int(os.environ.get(k, d))
PAL = {   # bảng màu set cũ
  'teal': ["#1e5a66", "#2e7e8a", "#45a2aa", "#6cc4c4", "#a2e4dc", "#e0fff8"],
  'mint': ["#2e6a5a", "#4a9a80", "#78c8a8", "#a8e8cc", "#d4f8e8", "#f4fffa"],
  'lav': ["#5c4a8e", "#8270b8", "#a594d8", "#c6b8f0", "#e2d8ff", "#f6f2ff"],
  'shell': ["#9a4a5a", "#d07a84", "#f0a0a0", "#ffc4bc", "#ffe0d8", "#fff6f2"],
  'pearl': ["#8a7c9a", "#b8aec8", "#dcd6e8", "#f4f0fa", "#ffffff", "#ffffff"],
  'gold': ["#8a5228", "#b9782c", "#d99a32", "#f2c444", "#ffe27a", "#fff6c8"],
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
    if hh: w = max(1, round(m_.shape[1] * hh / m_.shape[0]))
    h = round(m_.shape[0] * w / m_.shape[1]); r = np.asarray(Image.fromarray(m_, 'RGBA').resize((w, h), Image.BOX)).copy()
    r[..., 3] = np.where(r[..., 3] > 110, 255, 0); a2 = np.zeros((144, 72, 4), np.uint8); a2[y0:y0 + h, x0:x0 + w] = r
    return quant(a2, fams)
def to(g, cx, cy): c = centre(g); return shift(g, round(cx - c[0]), round(cy - c[1]))
def place(g, x1=None, y1=None, x0=None, y0=None):
    xs = [x for x, _ in g]; ys = [y for _, y in g]
    dx = (x1 - max(xs)) if x1 is not None else (x0 - min(xs)) if x0 is not None else 0
    dy = (y1 - max(ys)) if y1 is not None else (y0 - min(ys)) if y0 is not None else 0
    return shift(g, dx, dy)

# kẹp vỏ sò ngọc trai: tờ kẹp trên đầu trọc (nhỏ hơn tóc Lina) -> đặt lên đỉnh tóc bên phải như kẹp cũ (x 44–58, đáy 23), không che tóc
cl = keep_big(clean(quant(load('clip'), ['shell', 'pearl', 'gold'], (20, 12, 71, 40)), 4))
if not RAW: cl = shrink(cl, 'clip', ['shell', 'pearl', 'gold'], E('CL_W', 15))   # tờ vẽ kẹp 21×25, kẹp cũ 15×18
cl = edge(cl)
put('mermaidShell', ('body', 'clip', place(cl, x0=E('CL_X', 44), y1=E('CL_Y', 23)), {}))

# áo vỏ sò + khoác voan tay loe: tay voan (cột <= 28 từ hàng 61) tách sang tay, chuyển về khung tay cũ
fams = ['teal', 'mint', 'lav', 'pearl', 'shell', 'gold']
sh = edge(clean(quant(load('shrug'), fams, (0, 50, 71, 90)), 4))
b, a = split(sh, E('SL_X', 28), 71 - E('SL_X', 28), 61)
put('mermaidShrug', ('body', 'top', b, {}), ('arm', None, a if E('ARMRAW', 1) else to_old_arm(a), {}))

# chân váy vảy: cũ gấu 104 -> nén về mép trên .. 104
sk = clean(quant(load('skirt'), ['teal', 'mint', 'lav', 'pearl'], (0, 72, 71, 120)), 6)
sk = edge(sk if RAW else squash(sk, span(sk)[0], E('SK_HEM', 104)))
put('mermaidScales', ('body', 'skirt', sk, {}))

# đầm bèo bọt biển: cũ gấu 101
dr = clean(quant(load('dress'), ['mint', 'teal', 'pearl', 'shell'], (0, 50, 71, 120)), 6)
dr = edge(dr if RAW else squash(dr, span(dr)[0], E('DR_HEM', 101)))
put('mermaidRuffle', ('body', 'dress', dr, {}))

_s = load('sandals').copy(); _s[:, 34:38, 3] = 0; Image.fromarray(_s, 'RGBA').save(f'{CUT}/sandals-x.png')   # bỏ vệt trắng khe giữa hai chân trên tờ (dính vào giày)
def keep2(g):   # bỏ hàng trên cùng chỉ có chấm lẻ
    while True:
        t = min(y for _, y in g); row = [p for p in g if p[1] == t]
        if len(row) >= 3: return g
        for p in row: del g[p]
# sandal sao biển: cũ 126–137
sa = clean(quant(load('sandals'), ['lav', 'pearl', 'gold', 'shell'], (0, 110, 71, 134)), 4)
sa = edge(sa if RAW else keep2(fit('sandals-x', ['lav', 'pearl', 'gold', 'shell'], (0, 110, 71, 134), E('SH_TOP', 127), E('SH_BOT', 137))))
put('mermaidStar', ('body', 'shoes', sa, {}))

# vòng cổ ngọc trai vỏ sò: giữ chỗ như tờ
pe = clean(quant(load('pearls'), ['pearl', 'shell', 'gold'], (26, 55, 46, 75)), 2)
put('mermaidPearls', ('body', 'necklace', edge(pe), {}))

# hoa tai sao: tờ đeo ở tai đầu trọc -> dời ra mép tóc như cũ (x 13 / 58, hàng 43–51); lấy chiếc trái, soi gương
dp = [c for c in comps(clean(quant(load('drops'), ['gold', 'pearl', 'shell'], (0, 20, 71, 60)), 3)) if len(c) > 8]
left = min(dp, key=lambda c: centre(c)[0])
left = place(edge(left), x0=E('ER_X', 13), y0=E('ER_Y', 43))
put('mermaidStars', ('body', 'earrings', {**left, **mirror_x(left)}, {}))

# túi vỏ sò: bỏ dây ngọc tờ (cắt ra đứt quãng), vẽ dây ngọc trai đeo chéo từ vai trái màn hình; đáy túi 93
pu = keep_big(clean(quant(load('purse'), ['shell', 'pearl', 'gold'], (34, 83, 64, 104)), 3))
if not RAW: pu = shrink(pu, 'purse', ['shell', 'pearl', 'gold'], E('BAG_W', 16))
pu = edge(pu)
pu = place(pu, x0=E('BAG_X', 6), y1=E('BAG_BOT', 93))
ys = [y for _, y in pu]; ty = min(ys); hx_ = round(centre(pu)[0])
st = {}
n = max(abs(hx_ - 27), abs(ty - 57))
for i in range(n + 1):
    x = round(27 + (hx_ - 27) * i / n); y = round(57 + (ty - 57) * i / n)
    st[(x, y)] = ('pearl', 4 if i % 2 else 2); st.setdefault((x + 1, y), ('pearl', 0))
put('mermaidClam', ('body', 'bag', {**st, **pu}, {}))

# đinh ba ngọc trai: cầm buông bên hông như tờ (hold tay buông như đũa phép Candy: dáng chụp nào cũng giữ ở hông, khỏi che mặt, khỏi kéo tay áo voan lên vỡ hình) (cán ở cột 48, nắm ở hàng ~86); tờ vẽ to hơn -> thu về cao 24
tr = keep_big(clean(quant(load('trident'), ['gold', 'lav', 'pearl', 'shell'], (30, 40, 71, 100)), 3))
if not RAW: tr = shrink(tr, 'trident', ['gold', 'lav', 'pearl', 'shell'], 0, E('TR_H', 24))   # cao như đinh ba cũ (23 hàng)
tr = edge(tr)
put('mermaidTrident', ('hand', 'wand', place(to(tr, E('TR_X', 48), 0), y1=E('TR_BOT', 92)), {'when': 'afterHair', 'side': 'R'}))

META = {   # giữ tên, độ hiếm, nhãn, thuộc tính từ file cũ
  'mermaidShell': ('clip', 'Pearl seashell clip', 'super', ['cute', 'elegant'], ['beach', 'party', 'wedding'], {}, ['shell']),
  'mermaidShrug': ('top', 'Seashell top & sheer shrug', 'super', ['cute', 'elegant'], ['beach', 'party'], {'bellSleeve': True}, ['teal', 'lav']),
  'mermaidScales': ('skirt', 'Shimmer scale skirt', 'super', ['elegant', 'cute'], ['beach', 'party', 'wedding'], {}, ['teal', 'mint', 'lav']),
  'mermaidRuffle': ('dress', 'Sea foam ruffle dress', 'super', ['cute', 'elegant'], ['beach', 'party', 'wedding'], {}, ['mint']),
  'mermaidStar': ('shoes', 'Starfish pearl sandals', 'rare', ['cute'], ['beach', 'party'], {}, ['lav']),
  'mermaidPearls': ('necklace', 'Pearl shell necklace', 'rare', ['elegant', 'cute'], ['beach', 'wedding', 'party'], {}, []),
  'mermaidStars': ('earrings', 'Starfish pearl drops', 'rare', ['cute'], ['beach', 'party'], {}, []),
  'mermaidClam': ('bag', 'Seashell pearl purse', 'super', ['cute', 'elegant'], ['beach', 'party', 'date'], {}, ['shell']),
  'mermaidTrident': ('other', 'Pearl trident wand', 'super', ['elegant'], ['beach', 'party'], {'hold': {'arm': [[28, 54], [26, 67.2], [24.7, 78.9]], 'hand': [24.7, 83.3]}}, []),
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
    L = ['// Set giới hạn mùa hè "Mermaid Lagoon". Vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/fairy.png (đồ mặc sẵn trên người xám).',
         '// Sinh bằng thiet-ke/pixel-hoa/thu-mermaid-2/dung.py; sửa ở đó rồi chạy lại, đừng sửa tay ở đây. Cách vẽ ở do/pixel.js.',
         'import { pixelItem } from "../pixel.js";', 'import { tag } from "../../the.js";', '',
         '// bảng màu: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'{json.dumps(KEY[f + str(s)])}: "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const T = (rarity, styles, themes) => tag(rarity, ["seasonal", "fantasy", ...styles], themes);', 'const SET = { set: "mermaid" };', '']
    for k, parts in ITEMS.items():
        slot, name, rar, sty, th, ex, rc = META[k]
        ex = dict(ex)
        if slot in ('bracelet', 'glasses', 'hat', 'bag', 'necklace', 'clip', 'earrings', 'other') and 'crop' not in ex:   # khung ảnh nhỏ theo hình mới (vuông, đệm)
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
