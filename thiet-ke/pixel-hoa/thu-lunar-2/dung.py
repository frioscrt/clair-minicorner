#!/usr/bin/env python3
# Vẽ lại set Lunar Blossom từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/lunar.png, đồ mặc sẵn trên người xám).
#   python3 cat.py <lunar.png> cut/ full:28,96,302,485 qipao:332,96,602,485 jacket:634,96,902,485 skirt:934,96,1202,485 \
#      socks:1234,96,1502,485 flats:28,562,302,948 pouch:332,562,602,948 fan:634,562,902,948 pin:934,562,1202,948 earr:1234,562,1502,948
#   python3 dung.py      -> ghi games/fashionista/do/set/lunar-blossom.js (giữ mã món, tên, nhãn)
# Mỗi ô: ép màu về bảng set (gần nhất theo Lab), mép ngoài thành sắc viền của họ màu đó, bỏ cụm lẻ, tách tay áo sang "arm".
import os, re, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CUT = os.path.join(HERE, 'cut')
OUT = os.path.join(HERE, '../../../games/fashionista/do/set/lunar-blossom.js')

PAL = {
  'red': ["#6e1f3a", "#9c2443", "#bd3148", "#d9434f", "#ee6b67", "#ff9c8a"],
  'gold': ["#8a5228", "#b9782c", "#d99a32", "#f2c444", "#ffe27a", "#fff6c8"],
  'cream': ["#94677a", "#bf98a0", "#e0c7c4", "#f6ebe2", "#fff8f0", "#ffffff"],
  'pink': ["#a2456a", "#cf6f8f", "#eb8faa", "#ffb4c8", "#ffd6e0", "#fff2f5"],
  'wood': ["#5c3a28", "#8f5f3c", "#b07a50", "#c98d5e", "#e0ab7a", "#f5d0a8"],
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
def squash_part(g, y0, y1):
    """giữ nguyên các hàng trên y0, nén phần từ y0 tới đáy về y0..y1"""
    top = {p: v for p, v in g.items() if p[1] < y0}
    return {**top, **squash({p: v for p, v in g.items() if p[1] >= y0}, y0, y1)}
def shift(g, dx, dy): return {(x + dx, y + dy): v for (x, y), v in g.items()}

ITEMS = {}   # mã: [(mode, group, grid, thêm)]
# áo khoác lụa: tay loe tới cổ tay, tách tay áo (cột <= 29 từ hàng 61 = hết chỗ tay Lina, cột 30 trở vào là thân; 11/12 Clair: tách tới cột 25 thì phần tay áo phủ trên tay ở lại thân, chống hông lộ cẳng tay)
jk = edge(clean(quant(load('jacket'), ['red', 'gold', 'cream', 'pink'], (0, 50, 71, 95))))
b, a = split(jk, 29, 42, 61)
ITEMS['lunarJacket'] = [('body', 'top', b, {}), ('arm', None, a, {})]
ITEMS['lunarSkirt'] = [('body', 'skirt', edge(clean(quant(load('skirt'), ['cream', 'red', 'gold'], (0, 66, 71, 104)))), {})]
# sườn xám: tay ngắn tách sang tay để giơ tay, vẫy tay kéo theo
qp = clean(quant(load('qipao'), ['red', 'gold', 'pink', 'cream', 'wood'], (0, 50, 71, 104)))
# 11/12 luật giữ chiều cao Lina: gấu sườn xám cắt ra 104, bản cũ 101 -> nén thân từ cổ xuống cho gấu về 101
qp = edge(squash_part(qp, 70, 101))
b, a = split(qp, 29, 42, 61, 71)
ITEMS['lunarQipao'] = [('body', 'dress', b, {}), ('arm', None, a, {})]
# tất: mép trên cắt ra 116, bản cũ 118 -> dời xuống 2 (đáy khuất trong giày)
ITEMS['lunarSocks'] = [('body', 'socks', shift(edge(clean(quant(load('socks'), ['cream', 'red'], (0, 100, 71, 143)))), 0, 2), {})]
# giày: ô giày vẽ cao tới mắt cá (che hết nơ tất); ô Full Look giày thấp, lộ tất + nơ -> nén giày thấp như Full Look.
# 11/12 luật giữ chiều cao Lina: giày cũ mép trên 133, đế 138 (giày game thò dưới gót) -> nén về SHOE (bản cắt đế ở 133 làm Lina lùn)
SHOE = (int(os.environ.get('SHOE_TOP', 133)), 138)
ITEMS['lunarFlats'] = [('body', 'shoes', edge(squash(clean(quant(load('flats'), ['red', 'gold', 'cream'], (0, 116, 71, 143))), *SHOE)), {})]
# túi: tờ vẽ ở tay phải, ô Full Look ở tay trái (tay phải cầm quạt) -> soi gương sang tay trái, cầm tay
# 11/12 Clair chọn: thêm dây vàng đeo chéo vai (vai phải màn hình -> móc túi ở hông trái), túi treo cố định (body), tay rảnh tạo dáng
# 11/12 luật giữ chiều cao Lina: túi cắt ra đáy 107, túi cũ đáy 102 -> nhấc lên 5 cho ngang hông như cũ
pouch = shift(mirror_x(edge(clean(quant(load('pouch'), ['red', 'gold', 'cream'], (38, 70, 71, 110))))), 0, -5)
def strap(x0, y0, x1, y1):
    g = {}; n = max(abs(x1 - x0), abs(y1 - y0))
    for i in range(n + 1):
        x = round(x0 + (x1 - x0) * i / n); y = round(y0 + (y1 - y0) * i / n)
        g[(x, y)] = ('gold', 3 if i % 3 else 4); g.setdefault((x, y + 1), ('gold', 0))
    return g
top = min(y for _, y in pouch); tx = round(sum(x for x, y in pouch if y == top) / sum(1 for x, y in pouch if y == top))
st = strap(44, 59, tx, top - 1)
for p in list(st):
    if p in pouch: del st[p]
ITEMS['lunarPouch'] = [('body', 'bag', {**st, **pouch}, {})]
ITEMS['lunarCoins'] = [('body', 'earrings', edge(clean(quant(load('earr'), ['gold'], (0, 38, 71, 62)), 3)), {})]
ITEMS['lunarPin'] = [('body', 'clip', edge(clean(quant(load('pin'), ['red', 'gold', 'pink'], (0, 0, 36, 52)))), {})]
ITEMS['lunarFan'] = [('hand', 'fan', edge(clean(quant(load('fan'), ['pink', 'wood', 'red', 'cream'], (0, 58, 71, 100)))), {'side': 'R'})]

def bbox(parts):
    xs = [x for _, _, g, _ in parts for x, _ in g]; ys = [y for _, _, g, _ in parts for _, y in g]
    return min(xs), min(ys), max(xs), max(ys)

CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
def write():
    src = open(OUT).read()
    head = {}   # mã -> dòng khai báo cũ (tên, nhãn, crop, hold)
    for k in ITEMS:
        m = re.search(r'^  ' + k + r': \{.*$', src, re.M); head[k] = m.group(0)
    fams = list(PAL); KEY = {}; i = 0
    for f in fams:
        for s in range(6): KEY[f + str(s)] = CH[i]; i += 1
    L = ['// Set giới hạn Tết "Lunar Blossom". Vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/lunar.png (đồ mặc sẵn trên người xám).',
         '// Sinh bằng thiet-ke/pixel-hoa/thu-lunar-2/dung.py; sửa ở đó rồi chạy lại, đừng sửa tay ở đây. Cách vẽ ở do/pixel.js.',
         'import { pixelItem } from "../pixel.js";', 'import { tag } from "../../the.js";', '',
         '// bảng màu: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'{KEY[f + str(s)]}: "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const T = (rarity, styles, themes) => tag(rarity, ["seasonal", ...styles], themes);', 'const SET = { set: "lunar" };', '']
    slot = {'lunarJacket': 'top', 'lunarSkirt': 'skirt', 'lunarQipao': 'dress', 'lunarSocks': 'socks', 'lunarFlats': 'shoes',
            'lunarPouch': 'bag', 'lunarCoins': 'earrings', 'lunarPin': 'clip', 'lunarFan': 'other'}
    for k, parts in ITEMS.items():
        h = head[k]
        if k in ('lunarPin', 'lunarFan', 'lunarPouch'):   # khung ảnh nhỏ theo hình mới (vuông, đệm 2)
            x0, y0, x1, y1 = bbox(parts)
            if k != 'lunarPin':   # đồ cầm tay: ảnh nhỏ lấy ở chỗ vẽ trên tờ
                pass
            s = max(x1 - x0, y1 - y0) + 5; cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
            crop = f'crop: [{max(0, cx - s // 2)}, {max(0, cy - s // 2)}, {s}, {s}], '
            h = re.sub(r'crop: \[[^\]]*\], ', '', h).replace('...SET, ', '...SET, ' + crop)
        if k == 'lunarJacket' and 'bellSleeve' not in h:   # 11/12 Clair: tay loe gập vào là vỡ -> dáng đổi tay thì đứng buông tay (lina-hd.js)
            h = h.replace('...SET, ', '...SET, bellSleeve: true, ')
        if k == 'lunarFan':   # tờ vẽ quạt cầm ở hông (ô Full Look cũng vậy): tay cầm quạt giữ buông ở hông mọi dáng đứng (dáng tay đưa lên mặt thì quạt che mặt)
            h = re.sub(r'hold: \{.*?\] \}, ', '', h).replace('...SET, ', '...SET, hold: { arm: [[28, 54], [26, 67.2], [24.7, 78.9]], hand: [24.7, 83.3] }, ')
        rc = sorted({f for _, _, g, _ in parts for f, _ in g.values()} & {'red', 'pink', 'cream'}, key=['red', 'pink', 'cream'].index)[:2]
        L.append(f'export const {slot[k]} = {{')
        L.append(h)
        L.append(f'    ...pixelItem({{ pal: PAL, key: KEY, recolor: {json.dumps(rc)}, parts: [')
        for mode, grp, g, ex in parts:
            xs = [p[0] for p in g]; ys = [p[1] for p in g]; x0, y0 = min(xs), min(ys)
            extra = ''.join(f', {a}: {json.dumps(b)}' for a, b in ex.items())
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
