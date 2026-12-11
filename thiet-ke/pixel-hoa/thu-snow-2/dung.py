#!/usr/bin/env python3
# Vẽ lại set Snow Princess từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/snow.png, đồ mặc sẵn trên người xám).
#   python3 cat-snow.py  -> cut/*.png
#   python3 dung.py        -> ghi games/fashionista/do/set/snow-princess.js (giữ mã món, tên, nhãn)
# Cách làm như thu-autumn-2/dung.py: ép màu về bảng set, viền theo màu vật, tách tay áo phồng sang "arm" qua to_old_arm(),
# rồi khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa). Đo trên Lina: node do.mjs
import os, re, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CUT = os.path.join(HERE, 'cut')
OUT = os.path.join(HERE, '../../../games/fashionista/do/set/snow-princess.js')
RAW = os.environ.get('RAW')
E = lambda k, d: int(os.environ.get(k, d))
PAL = {   # bảng màu set cũ
  'ice': ["#4a5a9a", "#6a84c4", "#8cacdf", "#b4d0f2", "#d8ecff", "#f4faff"],
  'fur': ["#8a8aa6", "#b4b6cc", "#d8dae8", "#f2f4fa", "#ffffff", "#ffffff"],
  'silver': ["#5a5a78", "#8a8aa8", "#b0b2c8", "#d4d6e4", "#eeeff6", "#ffffff"],
  'gem': ["#2a3a7a", "#3a5ab0", "#4a7ad8", "#6aa2f0", "#9ccaff", "#dff0ff"],
  'lilac': ["#5e4a8a", "#8a76b8", "#ad9ad6", "#cbbcec", "#e4dafa", "#f6f2ff"],   # tím nhạt tầng váy tờ mới
  'pink': ["#7a5a7a", "#a888a8", "#ccb0c8", "#ead4e2", "#f8ecf2", "#ffffff"],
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
        g[(x, y)] = ('silver', 3 if i % 3 else 4); g.setdefault((x, y + 1), ('silver', 0))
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




F = ['ice', 'fur', 'gem', 'silver', 'lilac']
def big(g, n=20): return {p: v for c in comps(g) if len(c) > n for p, v in c.items()}

# vương miện: tờ cài sát đỉnh đầu trọc -> thu về rộng như cũ (30), đáy hàng TI_Y (cũ 3–13) để không che tóc
ti = big(clean(quant(load('tiara'), ['silver', 'gem', 'ice', 'fur'], (0, 11, 71, 30)), 3), 10)
if not RAW: ti = shrink(ti, 'tiara', ['silver', 'gem', 'ice', 'fur'], E('TI_W', 30))
ti = edge(ti, 'silver')
ti = place(ti, x0=36 - E('TI_W', 30) // 2, y1=E('TI_Y', 13)); ti = {p: v for p, v in ti.items() if p[1] >= 0}
put('snowTiara', ('body', 'tiara', ti, {}))

# áo khoác cổ lông: tay áo (cột <= SL_X từ hàng 61) tách sang tay, chuyển về khung tay cũ
co = edge(big(clean(quant(load('coat'), F, (0, 48, 71, 100)), 4)))
b, a = split(co, E('SL_X', 28), 71 - E('SL_X', 28), 61)
if not RAW: b = edge(squash(b, span(b)[0], E('CO_HEM', 86)))
put('snowCoat', ('body', 'top', b, {}), ('arm', None, a if E('ARMRAW', 1) else to_old_arm(a), {}))

# chân váy voan tầng: cũ gấu 105
tu = big(clean(quant(load('tulle'), F, (0, 70, 71, 125)), 6))
tu = edge(tu if RAW else squash(tu, span(tu)[0], E('TU_HEM', 105)))
put('snowTulle', ('body', 'skirt', tu, {}))

# đầm tầng pha lê: cũ gấu 103
gw = big(clean(quant(load('gown'), F, (0, 50, 71, 125)), 6))
gw = edge(gw if RAW else squash(gw, span(gw)[0], E('GW_HEM', 103)))
put('snowGown', ('body', 'dress', gw, {}))

# áo choàng lông nơ: cũ 54–68, tờ vẽ dài tới khuỷu
ca = big(clean(quant(load('capelet'), F, (0, 48, 71, 100)), 4))
if not RAW: ca = squash(ca, span(ca)[0], E('CA_BOT', 72))
put('snowCapelet', ('body', 'cape', edge(ca), {}))

# găng tay dài: phần cẳng tay (tay trái màn hình) đi theo tay qua mode arm; bàn tay giữ lưới cũ, nhóm mitL/mitR để dáng tạo hình vẽ lại theo
gl = big(clean(quant(load('gloves'), F, (0, 60, 35, 100)), 4), 10)
gl = edge(gl)
if not RAW: gl = {p: v for p, v in gl.items() if p[1] <= E('GL_WRIST', 99)}   # bỏ bàn tay trên tờ, bàn tay vẽ riêng ở dưới
HAND = [
  "  AAAA   ",
  " AiISSA  ",
  "AiISSSsA ",
  "AiSSSSsAA",
  "AiSSSAAiA",
  "AiSSSAsSA",
  "AiSSSSssA",
  "AsSSSSsdA",
  " AssssdA ",
  "  AAAAA  ",
]
KM = {'A': ('ice', 0), 'a': ('ice', 1), 's': ('ice', 2), 'S': ('ice', 3), 'i': ('ice', 4), 'I': ('ice', 5), 'd': ('gem', 2)}
hL = {(17 + x, 88 + y): KM[c] for y, r in enumerate(HAND) for x, c in enumerate(r) if c != ' '}
hR = {(46 + 8 - x, 88 + y): KM[c] for y, r in enumerate(HAND) for x, c in enumerate(r) if c != ' '}
# 11/12 Clair: cắt thẳng từ tờ thì gập tay (chống hông, giơ tay, chạm má) găng lệch khỏi tay, vệt xanh dính lên má.
# pixel.js đọc phần "arm" dọc tay CŨ (ARM0) -> vẽ găng thẳng trong khung ARM0: ống găng ôm cẳng tay, viền lông ở khuỷu, màu lấy theo tờ.
def glove_arm(hw=E('GL_HW', 30) / 10, cuff=E("GL_CUFF", -22) / 100):
    g = {}
    for gy in range(60, 100):
        for gx in range(5, 36):
            p = unlina(gx + .5, gy + .5); a_, b_ = ARM0[1], ARM0[2]; vx, vy = b_[0] - a_[0], b_[1] - a_[1]; L = (vx * vx + vy * vy) ** .5
            t = ((p[0] - a_[0]) * vx + (p[1] - a_[1]) * vy) / L ** 2; off = ((p[0] - a_[0]) * -vy + (p[1] - a_[1]) * vx) / L
            if t < -E("GL_T0", 40) / 100 or t > E("GL_T1", 108) / 100: continue    # chỉ cẳng tay (part fore: pixel.js chỉ đọc theo cẳng tay)
            fur = t < cuff
            w = hw + (.7 if fur else 0)
            if abs(off) > w: continue
            edge_ = abs(off) > w - 1
            if fur: g[(gx, gy)] = ('fur', 0 if edge_ else (4 if off < 0 else 2))
            else: g[(gx, gy)] = ('ice', 0 if edge_ else (4 if off < -.8 else 3 if off < .8 else 2))
    return g
if E('GRAW', 0) == 0: gl = glove_arm()
if E('GHAND', 0): put('snowGloves', ('arm', None, gl if E('GARMRAW', 0) else to_old_arm(gl), {}),
    ('hand', 'mitL', hL, {'when': 'onHand', 'side': 'L'}), ('hand', 'mitR', hR, {'when': 'onHand', 'side': 'R'}))
else: put('snowGloves', ('arm', None, gl if (E('GARMRAW', 0) or E('GRAW', 0) == 0) else to_old_arm(gl), {'fore': True, 'when': 'onHand'} if E('GRAW', 0) == 0 else {}))

# vệt trắng khe giữa hai chân trên tờ dính vào tất / bốt -> bỏ cột 34–37 trước khi cắt
for _n in ('socks', 'boots'):
    _s = load(_n).copy(); _s[:, 34:38, 3] = 0; Image.fromarray(_s, 'RGBA').save(f'{CUT}/{_n}-x.png')
# tất bông tuyết: cũ 103–133
so = clean(quant(load('socks-x'), ['lilac', 'fur', 'ice', 'pink'], (0, 95, 71, 140)), 6)
so = edge(so if RAW else squash(so, E('SO_TOP', 103), E('SO_BOT', 132)))
put('snowTights', ('body', 'socks', so, {}))

# bốt lông pha lê: cũ 120–134, đế thò dưới gót như các set đã làm (137)
bo = clean(quant(load('boots-x'), F, (0, 105, 71, 140)), 4)
bo = edge(bo if RAW else fit('boots-x', F, (0, 105, 71, 140), E('BO_TOP', 120), E('BO_BOT', 137)))
put('snowBoots', ('body', 'shoes', bo, {}))

# túi lông nơ đeo chéo: dây bạc từ vai trái màn hình, đáy túi 93 (cũ cầm tay 80–93)
mu = clean(quant(load('muff'), F, (36, 80, 71, 115)), 3)
body_ = max([c for c in comps(mu) if len(c) > 30], key=len)
if not RAW: body_ = shrink(body_, 'muff', F, E('BAG_W', 16))
body_ = place(edge(body_), x0=E('BAG_X', 44), y1=E('BAG_BOT', 93))
ty = min(y for _, y in body_); hx_ = round(centre(body_)[0])
st = {}; n = max(abs(hx_ - 27), abs(ty - 57))
for i in range(n + 1):
    x = round(27 + (hx_ - 27) * i / n); y = round(57 + (ty - 57) * i / n)
    st[(x, y)] = ('silver', 3 if i % 3 else 4); st.setdefault((x + 1, y), ('silver', 0))
put('snowMuff', ('body', 'bag', {**st, **body_}, {}))

META = {   # giữ tên, độ hiếm, nhãn, thuộc tính từ file cũ
  'snowTiara': ('headband', 'Snowflake crystal tiara', 'super', ['elegant'], ['winter', 'party', 'wedding'], {}, []),
  'snowCoat': ('top', 'Frost fur-collar jacket', 'super', ['elegant', 'cute'], ['winter', 'holiday', 'date'], {'bellSleeve': True}, ['ice']),
  'snowTulle': ('skirt', 'Snowflake tulle tier skirt', 'super', ['elegant', 'cute'], ['winter', 'party', 'wedding'], {}, ['ice']),
  'snowGown': ('dress', 'Ice crystal tier gown', 'super', ['elegant'], ['winter', 'party', 'wedding'], {}, ['ice']),
  'snowCapelet': ('back', 'Fluffy bow capelet', 'super', ['cute', 'elegant'], ['winter', 'holiday', 'party'], {}, ['ice']),
  'snowGloves': ('other', 'Satin opera gloves', 'rare', ['elegant'], ['winter', 'party', 'wedding'], {'crop': [8, 72, 56, 32]}, ['ice']),
  'snowTights': ('socks', 'Snowflake knee socks', 'rare', ['cute'], ['winter', 'holiday', 'school'], {}, ['pink']),
  'snowBoots': ('shoes', 'Crystal fur boots', 'super', ['cute', 'elegant'], ['winter', 'holiday', 'party'], {}, ['ice']),
  'snowMuff': ('bag', 'Fur muff bow bag', 'super', ['cute', 'elegant'], ['winter', 'party', 'date'], {}, ['ice']),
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
    L = ['// Set giới hạn mùa đông "Snow Princess". Vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/snow.png (đồ mặc sẵn trên người xám).',
         '// Sinh bằng thiet-ke/pixel-hoa/thu-snow-2/dung.py; sửa ở đó rồi chạy lại, đừng sửa tay ở đây. Cách vẽ ở do/pixel.js.',
         'import { pixelItem } from "../pixel.js";', 'import { tag } from "../../the.js";', '',
         '// bảng màu: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'{json.dumps(KEY[f + str(s)])}: "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const T = (rarity, styles, themes) => tag(rarity, ["seasonal", "fantasy", ...styles], themes);', 'const SET = { set: "snow" };', '']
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
            extra = ''.join(f', {a}: {json.dumps(b)}' for a, b in e2.items())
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
        x0, y0, x1, y1 = bbox([p for p in parts if p[0] != 'arm'] or parts); print(f'  {k}: x {x0}–{x1}, y {y0}–{y1}')
write()
