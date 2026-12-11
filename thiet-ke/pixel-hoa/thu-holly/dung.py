#!/usr/bin/env python3
# Vẽ lại set Starry Holly từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/holly.png, đồ mặc sẵn trên người xám).
#   python3 cat-holly.py   -> cut/*.png
#   python3 dung.py        -> ghi games/fashionista/do/set/starry-holly.js (giữ mã món, tên, nhãn)
# Cách làm như thu-candy-2/dung.py (bản mẫu): ép màu về bảng set, viền theo màu vật, tách tay áo sang "arm" qua to_old_arm(),
# rồi khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa).
import os, re, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CUT = os.path.join(HERE, 'cut')
OUT = os.path.join(HERE, '../../../games/fashionista/do/set/starry-holly.js')
RAW = os.environ.get('RAW')
PAL = {   # giữ bảng màu set cũ
  'red': ["#6a1a2c", "#9a2236", "#c4303e", "#e04848", "#f27a6e", "#ffb0a0"],
  'green': ["#1e4a32", "#2e6a42", "#3f8a52", "#5aa865", "#8cc887", "#c8ecb8"],
  'fur': ["#8a7a8e", "#bab0bc", "#ddd6dc", "#f6f1f0", "#fffaf8", "#ffffff"],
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
def greenify(g, a):
    """vải kẻ xanh rêu xỉn (≈ 100,112,96) gần xám lông hơn xanh lá -> điểm nào trên tờ ngả xanh lá (g > r, g >= b) thì ép về họ green"""
    L = lab([hx(c) for c in PAL['green']])
    for (x, y) in list(g):
        r_, g_, b_ = (int(v) for v in a[y, x, :3])
        dark_neutral = g[(x, y)][0] == 'fur' and max(r_, g_, b_) < 150   # xám tối trong ô kẻ (lông trắng thì sáng hơn nhiều)
        if (g_ > r_ + 3 and g_ >= b_) or dark_neutral: g[(x, y)] = ('green', int(((L - lab((r_, g_, b_))) ** 2).sum(1).argmin()))
    return g
ITEMS = {}
def put(k, *parts): ITEMS[k] = list(parts)
HOLLY = ['red', 'green', 'fur', 'gold']

# mũ nồi: tờ đặt trên đầu trọc (nhỏ hơn tóc Lina) -> nhấc lên như mũ Sunny (bài băng đô Candy); xem ảnh so
bt = edge(clean(greenify(quant(load('beret'), HOLLY, (0, 11, 71, 60)), load('beret')), 6))   # hàng 10 là viền ô
HAT_DY = int(os.environ.get('HAT_DY', -11))   # 11/12 Clair: mũ thấp che tóc -> nhấc thêm 5 (cao nhất trước khi quả bông chạm mép khung)
put('hollyBeret', ('body', 'hat', shift(bt, 0, HAT_DY), {'cap': 'capHair'}))
# áo len lửng tay dài: tách tay áo (cột <= 29 từ hàng 61) sang tay, chuyển về khung tay cũ (to_old_arm, bài Candy)
kn = edge(clean(quant(load('knit'), HOLLY, (0, 50, 71, 96)), 6))
b, a = split(kn, 29, 42, 61)
put('hollyKnit', ('body', 'top', b, {}), ('arm', None, to_old_arm(a), {}))
# chân váy kẻ viền lông: cũ 76–97, tờ dài tới 106 -> nén về mép trên .. 97
sk = clean(greenify(quant(load('skirt'), HOLLY, (0, 72, 71, 112)), load('skirt')), 6)
sk = edge(sk if RAW else squash(sk, span(sk)[0], 97))
put('hollyTartan', ('body', 'skirt', sk, {}))
# đầm nhung chuông: tay áo dài liền tà áo choàng (không tách được) -> vẽ chung thân, cờ bellSleeve (như áo Lunar: dáng đổi tay thì đứng tay buông)
# cũ 54–96, tờ tới 106 -> nén về mép trên .. 96
dr = clean(quant(load('dress'), HOLLY, (0, 50, 71, 112)), 6)
dr = edge(dr if RAW else squash(dr, span(dr)[0], 96))
put('hollyVelvet', ('body', 'dress', dr, {}))
# tất kẹo gậy: cũ 103–133, tờ 107–133 -> kéo mép trên lên 103 (đáy dưới giày)
so = clean(quant(load('socks'), HOLLY, (0, 100, 71, 136)), 6)
so = edge(so if RAW else squash(so, 103, span(so)[1]))
put('hollyCane', ('body', 'socks', so, {}))
# bốt viền lông: tờ cao tới bắp chân -> như bốt cũ 122–138 (đế thò dưới gót 133, giữ chân dài như cũ)
bo = clean(quant(load('boots'), HOLLY, (0, 105, 71, 134)), 6)   # hàng 135 là viền khung tên
bo = edge(bo if RAW else squash(bo, 122, 138))
put('hollyBoots', ('body', 'shoes', bo, {}))
# găng: hai cụm, mỗi cụm theo bàn tay của nó (mode hand); tâm găng ngay dưới tâm bàn tay cũ HAND0 (21, 90.5) 1.5 điểm (găng cũ 94 thì tạo dáng găng tụt dưới nắm tay)
# tờ vẽ găng to (15×19, cả cổ lông) so với găng cũ 9×11 -> thu nhỏ về MW×MH (luật giữ tỉ lệ Lina), rồi ép màu
MW, MH = int(os.environ.get('MW', 11)), int(os.environ.get('MH', 13))
ma = load('mitt').copy(); ma[:80] = 0; ma[105:] = 0
mt = comps(clean(quant(ma, HOLLY), 6))[:2]
def small(g):
    xs = [x for x, _ in g]; ys = [y for _, y in g]; x0, y0 = min(xs), min(ys)
    im = Image.fromarray(ma[y0:max(ys) + 1, x0:max(xs) + 1].copy(), 'RGBA')
    m_ = np.zeros((im.height, im.width, 4), np.uint8)
    for (x, y) in g: m_[y - y0, x - x0] = ma[y, x]
    im = Image.fromarray(m_, 'RGBA').resize((MW, MH), Image.BOX); a = np.zeros((144, 72, 4), np.uint8); r = np.asarray(im).copy()
    r[..., 3] = np.where(r[..., 3] > 110, 255, 0); a[:MH, :MW] = r
    return edge(quant(a, HOLLY))
mL, mR = sorted(mt, key=lambda g: centre(g)[0])
mL, mR = (mL, mR) if RAW else (small(mL), small(mR))
def to(g, cx, cy): c = centre(g); return shift(g, round(cx - c[0]), round(cy - c[1]))
put('hollyMittens', ('hand', 'mitL', to(mL, 21.5, 92), {'when': 'onHand', 'side': 'L'}), ('hand', 'mitR', to(mR, 50.5, 92), {'when': 'onHand', 'side': 'R'}))
# túi hộp quà đeo chéo (quai vàng qua vai, tay rảnh): đáy túi cũ 91, tờ ~102 -> nhấc hộp lên, quai nén cho vẫn bắt từ vai
bg = keep_big(clean(quant(load('bag'), HOLLY, (14, 50, 64, 110)), 3))
BOXTOP = min(y for y in range(144) if sum(1 for p in bg if p[1] == y) >= 10)   # hàng đầu hộp (quai chỉ 4–6 điểm)
box = {p: v for p, v in bg.items() if p[1] >= BOXTOP}; st = {p: v for p, v in bg.items() if p[1] < BOXTOP}
d = 0 if RAW else 91 - span(box)[1]
if st and d: st = squash(st, span(st)[0], BOXTOP - 1 + d) if BOXTOP - 1 + d > span(st)[0] else {}
bg = {**st, **shift(box, 0, d)}
put('hollyGift', ('body', 'bag', edge(bg), {}))
# mặt dây sao
sr = edge(clean(quant(load('star'), ['gold', 'red'], (16, 50, 56, 80)), 3))
put('hollyStar', ('body', 'necklace', sr, {}))

META = {   # giữ tên, độ hiếm, nhãn, thuộc tính từ file cũ
  'hollyBeret': ('hat', 'Holly velvet beret', 'super', ['cute', 'vintage'], ['holiday', 'winter', 'party'], {}, ['red']),
  'hollyKnit': ('top', 'Snowflake crop knit', 'rare', ['cute', 'casual'], ['holiday', 'winter', 'date'], {}, ['red']),
  'hollyTartan': ('skirt', 'Tartan fur-hem skirt', 'rare', ['cute', 'vintage'], ['holiday', 'winter', 'school'], {}, ['red', 'green']),
  'hollyVelvet': ('dress', 'Bell velvet dress', 'super', ['elegant', 'cute'], ['holiday', 'party', 'winter'], {'bellSleeve': True}, ['red']),
  'hollyCane': ('socks', 'Candy cane knee socks', 'rare', ['cute'], ['holiday', 'winter', 'school'], {}, ['red']),
  'hollyBoots': ('shoes', 'Fur trim ankle boots', 'rare', ['cute', 'vintage'], ['holiday', 'winter', 'travel'], {}, ['red']),
  'hollyMittens': ('other', 'Snowflake mittens', 'rare', ['cute'], ['holiday', 'winter'], {'crop': [8, 72, 56, 32]}, ['red']),
  'hollyGift': ('bag', 'Gift box bag', 'super', ['cute'], ['holiday', 'party', 'date'], {}, ['red']),
  'hollyStar': ('necklace', 'Gold star pendant', 'rare', ['elegant', 'cute'], ['holiday', 'party', 'date'], {}, []),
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
    L = ['// Set giới hạn Giáng sinh "Starry Holly". Vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/holly.png (đồ mặc sẵn trên người xám).',
         '// Sinh bằng thiet-ke/pixel-hoa/thu-holly/dung.py; sửa ở đó rồi chạy lại, đừng sửa tay ở đây. Cách vẽ ở do/pixel.js.',
         'import { pixelItem } from "../pixel.js";', 'import { capHair } from "../dau.js";', 'import { tag } from "../../the.js";', '',
         '// bảng màu: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'{json.dumps(KEY[f + str(s)])}: "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const T = (rarity, styles, themes) => tag(rarity, ["seasonal", ...styles], themes);', 'const SET = { set: "holly" };', '']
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
