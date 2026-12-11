#!/usr/bin/env python3
# Vẽ lại set Fairy Garden từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/fairy.png, đồ mặc sẵn trên người xám).
#   python3 cat-fairy.py   -> cut/*.png
#   python3 dung.py        -> ghi games/fashionista/do/set/fairy-garden.js (giữ mã món, tên, nhãn)
# Cách làm như thu-holly/dung.py: ép màu về bảng set, viền theo màu vật, tách tay áo phồng sang "arm" qua to_old_arm(),
# rồi khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa). Đo trên Lina: node do.mjs
import os, re, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CUT = os.path.join(HERE, 'cut')
OUT = os.path.join(HERE, '../../../games/fashionista/do/set/fairy-garden.js')
RAW = os.environ.get('RAW')
E = lambda k, d: int(os.environ.get(k, d))
PAL = {   # bảng màu set cũ + sky (cánh ánh xanh lam như tờ)
  'mint': ["#2e6a50", "#4a9070", "#6fb88f", "#9adcb0", "#c8f0d0", "#f0fff4"],
  'leaf': ["#2c5a28", "#3f7f36", "#5aa548", "#7cc860", "#aee488", "#e0f8c0"],
  'pink': ["#9a3a5a", "#d0607e", "#f08aa0", "#ffb0c0", "#ffd4dc", "#fff2f4"],
  'peach': ["#9a5a3a", "#d0845a", "#f0a878", "#ffc89a", "#ffe2c4", "#fff6ea"],
  'lemon': ["#8a5a1a", "#c98e22", "#e8b42e", "#ffd84a", "#fff08a", "#fffbe0"],
  'white': ["#8a849a", "#bab4c4", "#dedae4", "#f8f6f6", "#ffffff", "#ffffff"],
  'lav': ["#5c4a8e", "#8270b8", "#a594d8", "#c6b8f0", "#e2d8ff", "#f6f2ff"],
  'lime': ["#3f6a2c", "#6a9a3a", "#98c050", "#c4dc70", "#e0ee9e", "#f6fbd8"],
  'sage': ["#5e7a5a", "#93ad86", "#c2d4a8", "#e4ecc8", "#f2f6e0", "#fbfdf4"],
  'red': ["#6a1a2c", "#9a2236", "#c4303e", "#e04848", "#f27a6e", "#ffb0a0"],
  'sky': ["#4a5a9a", "#7086c8", "#98aee6", "#c0d2f6", "#e0eaff", "#f6f9ff"],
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

# vương miện hoa: tờ đặt trên đầu trọc (nhỏ hơn tóc Lina) -> nhấc lên (bài mũ Sunny/Holly), không để che tóc
cr = edge(keep_big(clean(quant(load('crown'), ['pink', 'white', 'lemon', 'leaf', 'lime'], (0, 5, 71, 45)), 4)))
put('fairyCrown', ('body', 'hat', shift(cr, 0, E('HAT_DY', -9)), {}))

# áo cánh hoa cổ lá: tay áo phồng tách sang tay (cột <= 28, hàng 61–72), chuyển về khung tay cũ.
# Bèo cổ tay trên tờ (hàng 73–82) cắt ra lấm tấm vụn, gập tay thì thành chấm trắng quanh mặt -> bỏ, tay áo phồng ngắn như áo cũ
bl = edge(clean(quant(load('blouse'), ['white', 'sage', 'lime', 'leaf', 'lemon', 'peach'], (0, 50, 71, 90)), 4))
b, a = {}, {}
for (x, y), v in bl.items():
    if 61 <= y <= 72 and x <= 28: a[(x, y)] = v
    elif 61 <= y <= 72 and x >= 43 or 73 <= y <= 82 and (x <= 25 or x >= 46): pass
    else: b[(x, y)] = v
put('fairyBlouse', ('body', 'top', b, {}), ('arm', None, to_old_arm(a), {}))

# chân váy cánh hoa: cũ gấu 98, tờ dài hơn -> nén về mép trên .. 98
sk = clean(quant(load('skirt'), ['pink', 'peach', 'lemon'], (0, 72, 71, 112)), 6)
sk = edge(sk if RAW else squash(sk, span(sk)[0], E('SK_HEM', 98)))
put('fairyPetal', ('body', 'skirt', sk, {}))

# đầm tulip: tay áo phồng tách sang tay (hàng 61–72), thân nén gấu về 98 như cũ
dr = clean(quant(load('dress'), ['lime', 'leaf', 'sage', 'pink', 'lemon', 'white'], (0, 50, 71, 112)), 6)
b, a = split(dr, 28, 43, 61, 72)
b = b if RAW else squash(b, span(b)[0], E('DR_HEM', 98))
put('fairyTulip', ('body', 'dress', edge(b), {}), ('arm', None, to_old_arm(edge(a)), {}))

# cánh: sau lưng, giữ chỗ như tờ
wg = clean(quant(load('wings'), ['lav', 'sky', 'mint', 'white', 'pink'], (0, 40, 71, 90)), 6)
wg = edge({p: v for c in comps(wg)[:2] for p, v in c.items()})
put('fairyWings', ('body', 'wings', wg, {'when': 'back'}))

# tất bèo dâu: cũ 120–133 (dưới giày), tờ cao tới giữa ống chân -> nén mép trên về 120
so = clean(quant(load('socks'), ['white', 'red', 'leaf', 'pink'], (0, 100, 71, 134)), 4)
so = edge(so if RAW else fit('socks', ['white', 'red', 'leaf', 'pink'], (0, 100, 71, 134), E('SO_TOP', 120), span(so)[1]), 'white')   # viền đỏ sậm của tờ nén lại thành khung đậm -> viền xám trắng như tất cũ
def lone_dark(g):   # viền đỏ sậm của tờ dọc mép ống tất (không sát quả dâu) -> trắng bóng
    near = lambda x, y: any(g.get((x + a, y + b), ('', 0))[0] in ('pink', 'leaf') or g.get((x + a, y + b)) in (('red', 2), ('red', 3), ('red', 4)) for a in (-1, 0, 1) for b in (-1, 0, 1))
    return {p: (('white', 2) if v[0] == 'red' and v[1] <= 1 and not near(*p) else v) for p, v in g.items()}
so = so if RAW else edge(lone_dark(so), 'white')
put('fairyBerry', ('body', 'socks', so, {}))

# giày lá hoa cúc: tờ cao tới mắt cá -> như giày cũ 133–138 (đế thò dưới gót, giữ chân dài)
fl = clean(quant(load('flats'), ['leaf', 'lime', 'white', 'lemon'], (0, 110, 71, 134)), 4)
fl = edge(fl if RAW else fit('flats', ['leaf', 'lime', 'white', 'lemon'], (0, 110, 71, 134), 133, 138))
put('fairyFlats', ('body', 'shoes', fl, {}))

# túi bình tưới đeo chéo: quai từ vai trái màn hình xuống quai bình (tay rảnh tạo dáng), đáy bình như cũ 93
cn = keep_big(clean(quant(load('can'), ['white', 'pink', 'leaf', 'lemon', 'peach'], (20, 80, 64, 115)), 3))
CW = E('CAN_W', 24)   # tờ vẽ bình rộng 33 điểm (túi cũ 20), đè lên tay phải -> thu về 24
if CW and not RAW:   # thu nhỏ bình (tờ vẽ to hơn túi cũ)
    ca = load('can'); xs = [x for x, _ in cn]; ys = [y for _, y in cn]; x0, y0 = min(xs), min(ys)
    m_ = np.zeros((max(ys) - y0 + 1, max(xs) - x0 + 1, 4), np.uint8)
    for (x, y) in cn: m_[y - y0, x - x0] = ca[y, x]
    h = round(m_.shape[0] * CW / m_.shape[1]); r = np.asarray(Image.fromarray(m_, 'RGBA').resize((CW, h), Image.BOX)).copy()
    r[..., 3] = np.where(r[..., 3] > 110, 255, 0); a2 = np.zeros((144, 72, 4), np.uint8); a2[y0:y0 + h, x0:x0 + CW] = r
    cn = quant(a2, ['white', 'pink', 'leaf', 'lemon', 'peach'])
d = 0 if RAW else E('CAN_BOT', 93) - span(cn)[1]
cn = shift(cn, E('CAN_DX', 0), d)
ys = [y for _, y in cn]; ty = min(ys); hx_ = min(x for x, y in cn if y <= ty + 1)
st = {}
if not RAW:
    n = max(abs(hx_ - 27), abs(ty - 58))
    for i in range(n + 1):
        x = round(27 + (hx_ - 27) * i / n); y = round(58 + (ty - 58) * i / n)
        st[(x, y)] = ('lemon', 3 if i % 3 else 4); st.setdefault((x, y + 1), ('lemon', 1))
put('fairyCan', ('body', 'bag', edge({**st, **cn}), {}))

# vòng tay bọ rùa: theo bàn tay trái màn hình (mode hand), ở cổ tay; tờ đeo tay bên kia -> soi gương cho bọ rùa quay ra ngoài
la = keep_big(clean(quant(load('lady'), ['red', 'lemon', 'white', 'pink'], (36, 78, 64, 100)), 3))
BW = E('BR_W', 9)   # tờ vẽ cả dây lẫn bọ rùa to 14×13, đeo vào thành cục đỏ bên hông -> thu về BW
if not RAW:
    lz = load('lady'); xs = [x for x, _ in la]; ys = [y for _, y in la]; x0, y0 = min(xs), min(ys)
    m_ = np.zeros((max(ys) - y0 + 1, max(xs) - x0 + 1, 4), np.uint8)
    for (x, y) in la: m_[y - y0, x - x0] = lz[y, x]
    h = round(m_.shape[0] * BW / m_.shape[1]); r = np.asarray(Image.fromarray(m_, 'RGBA').resize((BW, h), Image.BOX)).copy()
    r[..., 3] = np.where(r[..., 3] > 110, 255, 0); a2 = np.zeros((144, 72, 4), np.uint8); a2[:h, :BW] = r
    la = quant(a2, ['red', 'lemon', 'white', 'pink'])
la = edge(mirror_x(la))
def to(g, cx, cy): c = centre(g); return shift(g, round(cx - c[0]), round(cy - c[1]))
put('fairyLadybug', ('hand', 'bracelet', to(la, E('BR_X', 21), E('BR_Y', 92)), {'side': 'L'}))

META = {   # giữ tên, độ hiếm, nhãn, thuộc tính từ file cũ
  'fairyCrown': ('hat', 'Daisy blossom crown', 'super', ['cute', 'boho'], ['picnic', 'wedding', 'date'], {}, ['pink']),
  'fairyBlouse': ('top', 'Leaf collar petal blouse', 'rare', ['cute'], ['picnic', 'date', 'school'], {'tuck': True}, ['sage', 'lime']),
  'fairyPetal': ('skirt', 'Layered petal skirt', 'super', ['cute'], ['picnic', 'party', 'date'], {}, ['pink', 'peach']),
  'fairyTulip': ('dress', 'Tulip fairy dress', 'super', ['cute', 'elegant'], ['picnic', 'wedding', 'party'], {}, ['lime', 'pink']),
  'fairyWings': ('back', 'Petal fairy wings', 'super', ['cute', 'elegant'], ['party', 'wedding', 'picnic'], {}, ['lav', 'sky']),
  'fairyBerry': ('socks', 'Strawberry frill socks', 'rare', ['cute'], ['picnic', 'school', 'date'], {}, ['white']),
  'fairyFlats': ('shoes', 'Daisy leaf flats', 'rare', ['cute'], ['picnic', 'date', 'school'], {}, ['leaf']),
  'fairyCan': ('bag', 'Watering can purse', 'super', ['cute'], ['picnic', 'date'], {}, ['white', 'pink']),
  'fairyLadybug': ('bracelet', 'Ladybug charm bracelet', 'rare', ['cute'], ['picnic', 'school'], {}, []),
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
    L = ['// Set giới hạn mùa xuân "Fairy Garden". Vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/fairy.png (đồ mặc sẵn trên người xám).',
         '// Sinh bằng thiet-ke/pixel-hoa/thu-fairy-2/dung.py; sửa ở đó rồi chạy lại, đừng sửa tay ở đây. Cách vẽ ở do/pixel.js.',
         'import { pixelItem } from "../pixel.js";', 'import { tag } from "../../the.js";', '',
         '// bảng màu: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'{json.dumps(KEY[f + str(s)])}: "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const T = (rarity, styles, themes) => tag(rarity, ["seasonal", "fantasy", ...styles], themes);', 'const SET = { set: "fairy" };', '']
    for k, parts in ITEMS.items():
        slot, name, rar, sty, th, ex, rc = META[k]
        ex = dict(ex)
        if slot in ('bracelet', 'glasses', 'hat', 'bag', 'necklace') and 'crop' not in ex:   # khung ảnh nhỏ theo hình mới (vuông, đệm)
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
