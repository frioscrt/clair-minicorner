#!/usr/bin/env python3
# Vẽ lại set Midnight Candy từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/candy.png, đồ mặc sẵn trên người xám).
#   python3 cat-candy.py  -> cut/*.png
#   python3 dung.py       -> ghi games/fashionista/do/set/midnight-candy.js (giữ mã món, tên, nhãn)
# Cách làm giống thu-lunar-2/dung.py: ép màu về bảng set (gần nhất theo Lab), viền theo màu vật, bỏ cụm lẻ, tách tay áo sang "arm".
import os, re, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CUT = os.path.join(HERE, 'cut')
OUT = os.path.join(HERE, '../../../games/fashionista/do/set/midnight-candy.js')

PAL = {   # giữ bảng màu set cũ
  'lav': ["#4e3a7e", "#7a62b0", "#9c86d4", "#bba8ee", "#dacdff", "#f4efff"],
  'plum': ["#1c1226", "#2c1e3e", "#3c2a54", "#4c3868", "#6a5488", "#8e7aae"],
  'orange': ["#7a3418", "#b8561e", "#e07a28", "#f8a040", "#ffc878", "#ffeac0"],
  'lemon': ["#8a5a1a", "#c98e22", "#e8b42e", "#ffd84a", "#fff08a", "#fffbe0"],
  'cream': ["#8a7a9a", "#bcb0c4", "#e0d8e2", "#f8f2f0", "#fffaf6", "#ffffff"],
  'pink': ["#8a2a55", "#c0407a", "#e0608f", "#f78bb0", "#ffc4d8", "#fff0f6"],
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

ITEMS = {}
# băng đô: cánh + nơ lấy từ tờ; vòng băng đô trên tờ ôm đầu trọc nhỏ hơn tóc Lina (cắt thẳng thì vòng đè lên mái, bài tờ 78)
# -> giữ vòng băng đô vẽ tay cũ (ôm tóc), cánh + nơ dời lên 7, ra ngoài 3 cho nằm ở mép tóc như vị trí cánh cũ
hb = quant(load('hb'), ['lav', 'lemon', 'orange'], (0, 0, 35, 26))
hb = edge(clean(hb, 6))
hb = shift(hb, -3, -7)
hb = {**hb, **mirror_x(hb)}
BAND = [(16, 8), [
      "                PPPP", "             PPPqqqq", "           PPqqrrQQ", "          PqrrQQ  ", "        PPqrQ    ", "       PqrQ      ",
      "      PqrQ       ", "     PqrQ        ", "    PqQP         ", "    PqQP         ", "   PqQP          ", "   PqQP          ",
      "  PqQP           ", "  PqQP           "]]
OK = {'P': ('plum', 0), 'q': ('plum', 2), 'r': ('plum', 4), 'Q': ('plum', 3)}
band = {}
for j, r in enumerate(BAND[1]):
    for i, c in enumerate(r):
        if c in OK: band[(BAND[0][0] + i, BAND[0][1] + j)] = OK[c]
band = {**band, **mirror_x(band)}
ITEMS['candyBat'] = [('body', 'headband', {**band, **hb}, {})]
# áo: tay bồng dài tới cổ tay, tách cả tay áo (cột <= 29 từ hàng 61) để tay áo đi theo tay (bài Lunar)
bl = edge(clean(quant(load('blouse'), ['lav', 'orange', 'cream', 'plum', 'lemon'], (0, 50, 71, 90)), 6))
b, a = split(bl, 29, 42, 61)
ITEMS['candyBlouse'] = [('body', 'top', b, {}), ('arm', None, to_old_arm(a), {})]
SHORT = int(os.environ.get('SHORT', 7))   # 11/12 Clair chọn: váy dài như tờ làm chân ngắn, rút ngắn chân váy / yếm SHORT hàng (nén dọc, giữ eo)
def shorten(g):
    if not SHORT: return g
    ys = [y for _, y in g]; return squash(g, min(ys), max(ys) - SHORT)
ITEMS['candyTutu'] = [('body', 'skirt', edge(shorten(clean(quant(load('tutu'), ['plum', 'orange', 'lav', 'lemon'], (0, 68, 71, 110)), 6))), {})]
# 11/12 Clair: yếm mặc cao (mép trên hàng 55, bản cũ 58) -> nén yếm về hàng 58–97 như bản cũ (gấu giữ chỗ cũ, chân không ngắn lại)
pf = clean(quant(load('pinafore'), ['orange', 'cream', 'plum', 'lemon'], (0, 50, 71, 110)), 6)
ITEMS['candyPinafore'] = [('body', 'dress', edge(pf if os.environ.get('RAW') else squash(pf, 58, max(y for _, y in pf) - SHORT)), {})]
def fill_holes(g):
    # lỗ thủng giữa món (đốm sáng trên tờ bị coi là nền): điểm trống một ô mà trái + phải cùng hàng đều có món -> lấy màu hàng đó
    from collections import Counter
    o = dict(g)
    for (x, y) in list(g):
        for dx in (1,):
            q = (x + dx, y)
            if q in g or q in o or 33 <= q[0] <= 38: continue   # khe giữa hai chân thì để trống
            if (x + 2, y) in g:
                row = Counter(v for (xx, yy), v in g.items() if yy == y and v[1] > 0)
                if row: o[q] = row.most_common(1)[0][0]
    return o
ITEMS['candyStripes'] = [('body', 'socks', edge(fill_holes(clean(quant(load('socks'), ['lav', 'plum'], (0, 95, 71, 143)), 6))), {})]
# giày đế bục: cắt thẳng thì đáy đế ở hàng 130, cao hơn gót Lina (133) -> chân hụt, Lina trông lùn. Đế bục phải thò dưới gót như bản cũ (đáy 139):
# dời giày xuống cho đáy đế ở hàng SOLE
SOLE = int(os.environ.get('SOLE', 139))
pl = clean(quant(load('plat'), ['plum', 'lav', 'lemon', 'pink'], (0, 112, 71, 143)), 6)
def flat_strays(g):
    # vệt ngang 1 hàng (mép khung tên món dưới chân) thì bỏ: cụm cao <= 1 hàng
    seen, out = set(), {}
    for p in g:
        if p in seen: continue
        st, c = [p], [p]; seen.add(p)
        while st:
            x, y = st.pop()
            for q in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                if q in g and q not in seen: seen.add(q); st.append(q); c.append(q)
        if max(y for _, y in c) - min(y for _, y in c) >= 2: out.update({q: g[q] for q in c})
    return out
pl = edge(flat_strays(pl))
pl = shift(pl, 0, SOLE - max(y for _, y in pl))
# 11/12 Clair: vẫn lùn hơn bản cũ -> giày tờ cao tới mắt cá (12 hàng) che mất 5 hàng tất; nén còn 10 hàng (130–139) như giày cũ, chân lộ dài bằng cũ
pl = pl if os.environ.get('RAW') else squash(pl, SOLE - 9, SOLE)
ITEMS['candyPlatform'] = [('body', 'shoes', pl, {})]
# khăn choàng: phần vai giữ ở thân, bèo cổ tay (dưới hàng 70, cột <= 29) tách sang tay
cp = edge(clean(quant(load('cape'), ['lav', 'cream', 'lemon'], (0, 50, 71, 95)), 8))
b, a = split(cp, 29, 42, 72)
ITEMS['candyCape'] = [('body', 'cape', b, {}), ('arm', None, to_old_arm(a), {})]
# túi ma: tờ vẽ ở tay trái người (phải màn hình), ô Full Look ở tay bên kia (tay này cầm đũa) -> soi gương sang trái màn hình.
# Ô Full Look có dây trắng đeo chéo vai (vai phải màn hình -> túi): vẽ dây kem, túi treo cố định, tay rảnh tạo dáng (như túi Lunar).
gh = quant(load('ghost'), ['cream', 'pink', 'plum', 'lemon', 'orange'], (36, 88, 71, 120))
bow = min(y for (x, y), (f, s) in gh.items() if f in ('lemon', 'orange'))
gh = {p: v for p, v in gh.items() if p[1] >= bow}            # bỏ quai xách (tay không cầm nữa)
gh = shift(mirror_x(edge(keep_big(clean(gh, 6)))), 0, -18)   # bỏ quai thì kéo túi lên ngang hông như túi cũ (hàng 76–94), 11/12 Clair muốn dáng như cũ
def strap_c(x0, y0, x1, y1):
    g = {}; n = max(abs(x1 - x0), abs(y1 - y0))
    for i in range(n + 1):
        x = round(x0 + (x1 - x0) * i / n); y = round(y0 + (y1 - y0) * i / n)
        g[(x, y)] = ('cream', 4 if i % 3 else 5); g.setdefault((x, y + 1), ('cream', 1))
    return g
top = min(y for _, y in gh); xs = [x for x, y in gh if y == top]; tx = round(sum(xs) / len(xs))
stp = strap_c(44, 59, tx, top - 1)
for p in list(stp):
    if p in gh: del stp[p]
ITEMS['candyGhost'] = [('body', 'bag', {**stp, **gh}, {})]
# đũa kẹo: cầm ở hông như tờ (tay buông, que dựng lên). Que trắng trên tờ lẫn nền nên vẽ lại: que kem sọc hồng từ nơ xuống bàn tay.
wd = quant(load('wand'), ['pink', 'cream', 'lemon', 'orange', 'plum'], (36, 50, 71, 82))
wd = edge(keep_big(clean(wd, 6)))
HAND_SHEET = (45, 85)     # bàn tay người xám ô đũa (đo trên tờ, quy ra khung game)
bys = [y for (x, y), (f, s) in wd.items() if f in ('lemon', 'orange')]
yb = max(bys); xb = round(np.mean([x for (x, y), (f, s) in wd.items() if f in ('lemon', 'orange') and y >= yb - 2]))
for y in range(yb - 1, HAND_SHEET[1] + 1):
    x = round(xb + (HAND_SHEET[0] - xb) * (y - yb + 1) / (HAND_SHEET[1] - yb + 1))
    for dx, v in ((-1, ('plum', 0)), (0, ('cream', 4 if y % 3 else 5)), (1, ('pink', 3 if y % 3 == 0 else 2)), (2, ('plum', 0))):
        if (x + dx, y) not in wd or dx in (0, 1): wd[(x + dx, y)] = v
# đồ cầm tay vẽ theo bàn tay cũ (HAND0 = 21, 90.5 soi gương -> 51, 90.5): dời sao cho chỗ cầm trên tờ trùng bàn tay đó
wd = shift(wd, 51 - HAND_SHEET[0], round(90.5 - HAND_SHEET[1]))
ITEMS['candyWand'] = [('hand', 'wand', wd, {'when': 'afterHair', 'side': 'R'})]

META = {   # giữ tên, độ hiếm, nhãn, thuộc tính từ file cũ
  'candyBat': ('headband', 'Bat wing headband', 'rare', ['cute'], ['halloween', 'party'], {}, ['lav']),
  'candyBlouse': ('top', 'Candy collar blouse', 'rare', ['cute', 'vintage'], ['halloween', 'party', 'school'], {'tuck': True}, ['lav', 'orange']),
  'candyTutu': ('skirt', 'Midnight star tutu', 'super', ['cute'], ['halloween', 'party', 'concert'], {}, ['plum', 'orange', 'lav']),
  'candyPinafore': ('dress', "Jack-o'-lantern pinafore", 'super', ['cute', 'vintage'], ['halloween', 'party', 'picnic'], {'overTop': True}, ['orange']),
  'candyStripes': ('socks', 'Striped over-knee socks', 'rare', ['cute', 'street'], ['halloween', 'concert', 'party'], {}, ['lav', 'plum']),
  'candyPlatform': ('shoes', 'Bat buckle platforms', 'rare', ['cute', 'street'], ['halloween', 'party', 'concert'], {}, ['lav']),
  'candyGhost': ('bag', 'Ghost plush bag', 'super', ['cute'], ['halloween', 'party', 'date'], {}, ['cream', 'lav']),
  'candyCape': ('back', 'Star clasp capelet', 'super', ['cute', 'elegant'], ['halloween', 'party', 'winter'], {}, ['lav']),
  'candyWand': ('other', 'Swirl candy wand', 'super', ['cute'], ['halloween', 'party'],
                {'hold': {'arm': [[28, 54], [26, 67.2], [24.7, 78.9]], 'hand': [24.7, 83.3]}}, ['pink']),
}

def bbox(parts):
    xs = [x for _, _, g, _ in parts for x, _ in g]; ys = [y for _, _, g, _ in parts for _, y in g]
    return min(xs), min(ys), max(xs), max(ys)

def js(v): return json.dumps(v).replace('{"', '{ ').replace('": ', ': ').replace(', "', ', ').replace('}', ' }') if isinstance(v, dict) else json.dumps(v)
CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
def write():
    fams = list(PAL); KEY = {}; i = 0
    for f in fams:
        for s in range(6): KEY[f + str(s)] = CH[i]; i += 1
    L = ['// Set giới hạn Halloween "Midnight Candy". Vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/candy.png (đồ mặc sẵn trên người xám).',
         '// Sinh bằng thiet-ke/pixel-hoa/thu-candy-2/dung.py; sửa ở đó rồi chạy lại, đừng sửa tay ở đây. Cách vẽ ở do/pixel.js.',
         'import { pixelItem } from "../pixel.js";', 'import { tag } from "../../the.js";', '',
         '// bảng màu: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'{KEY[f + str(s)]}: "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const T = (rarity, styles, themes) => tag(rarity, ["seasonal", "fantasy", ...styles], themes);', 'const SET = { set: "candy" };', '']
    for k, parts in ITEMS.items():
        slot, name, rar, sty, th, ex, rc = META[k]
        ex = dict(ex)
        if k in ('candyWand', 'candyGhost', 'candyBat'):   # khung ảnh nhỏ theo hình mới (vuông, đệm)
            x0, y0, x1, y1 = bbox(parts)
            if k == 'candyGhost': y0 = min(y for (x, y) in parts[0][2] if x < 36)   # bỏ dây, lấy thân túi
            s = max(x1 - x0, y1 - y0) + 5; cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
            if k == 'candyWand':   # đồ cầm tay: lúc đứng, bàn tay cầm ở (47.3, 83.3) chứ không phải bàn tay cũ (51, 90.5) -> ảnh nhỏ lấy ở chỗ hiện thật
                cx, cy = cx - 4, cy - 7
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
write()
