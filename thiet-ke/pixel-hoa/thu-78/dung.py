#!/usr/bin/env python3
# Dựng 4 món tờ 78 (đồ gothic thường, 11/12/2026) từ ảnh cắt của cat.py (png/<ô>.png, đã ở đúng toạ độ khung Lina 72 × 144).
# Ép màu: đồ đen chia sắc theo độ sáng trong chính món (đồ đen ép thẳng ra gần đen thuần), đỏ rượu / trắng ren / bạc theo bảng.
# Viền một họ màu theo phần bên trong; tay áo phồng tách sang mode "arm"; băng đô phóng ra cho vừa tóc Lina. Ghi do/do-78-px.js.
#   python3 cat.py && python3 dung.py
import os, sys, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..'))
from mau import ramp, hex_rgb, lab
OUT = os.path.join(HERE, '../../../games/fashionista/do/do-78-px.js')
THAN = ["#2e2430", "#36333b", "#46434c", "#57545e", "#726e7a", "#99949f"]   # như tờ 77
PAL = {'than': THAN, 'ruou': ramp('#b0324f'), 'kem': ramp('#f4ece6'), 'bac': ramp('#e1e3e7')}
REGION = {'band': (0, 44), 'dress': (54, 104), 'shoes': (120, 136), 'bag': (54, 104)}
def load(name):
    a = np.array(Image.open(f'{HERE}/png/{name}.png')).astype(int)
    y0, y1 = REGION[name]; m = a[..., 3] > 0; m[:y0] = False; m[y1:] = False
    m &= ~(abs(a[..., :3] - [0x9a, 0x9a, 0xa6]).sum(2) < 75)       # xám người còn sót
    # giữ cụm to (8 hướng), bỏ nét viền người lệch chỗ
    seen = np.zeros_like(m); comps = []
    for y0_ in range(144):
        for x0 in range(72):
            if m[y0_, x0] and not seen[y0_, x0]:
                st = [(y0_, x0)]; c = []; seen[y0_, x0] = 1
                while st:
                    y, x = st.pop(); c.append((y, x))
                    for b in (-1, 0, 1):
                        for d in (-1, 0, 1):
                            q = (y + b, x + d)
                            if 0 <= q[0] < 144 and 0 <= q[1] < 72 and m[q] and not seen[q]: seen[q] = 1; st.append(q)
                comps.append(c)
    comps.sort(key=len, reverse=True); keep = 2 if name == 'shoes' else 1
    g = {}
    for c in comps[:keep]:
        for y, x in c: g[(x, y)] = tuple(a[y, x, :3])
    return g
def classify(rgb):
    r, gg, b = rgb; L = lab(np.array([rgb]))[0]
    if L[0] > 80 and abs(L[1]) < 12: return 'kem' if L[2] > 2 or L[0] < 93 else 'kem'
    if r - b > 40 and r - gg > 50: return 'ruou'
    if L[0] > 70: return 'bac'
    return 'than'
def shade(g):
    fam = {p: classify(c) for p, c in g.items()}; out = {}
    for f in set(fam.values()):
        ps = [p for p in g if fam[p] == f]; Ls = np.array([lab(np.array([g[p]]))[0][0] for p in ps])
        if f == 'than' or f == 'ruou':
            qs = np.quantile(Ls, [.2, .55, .85]) if len(ps) > 3 else [0, 0, 0]
            for p, l in zip(ps, Ls): out[p] = (f, 1 + int((l > qs[0])) + int(l > qs[1]) + int(l > qs[2]))
        else:
            for p, l in zip(ps, Ls): out[p] = (f, 5 if l > 93 else 4 if l > 85 else 3)
    # viền: mép ngoài thành sắc 0 của họ bên trong gần nhất
    for (x, y) in list(out):
        if any((x + a, y + b) not in out for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            near = [out[(x + a, y + b)][0] for a in (-2, -1, 0, 1, 2) for b in (-2, -1, 0, 1, 2) if (x + a, y + b) in out]
            f = max(set(near), key=near.count); out[(x, y)] = ('than' if f == 'kem' else f, 0)
    return out
def scale(g, k, cx, cy, dy=0):
    o = {}
    xs = [p[0] for p in g]; ys = [p[1] for p in g]
    for X in range(72):
        for Y in range(0, 60):
            sx = cx + (X + .5 - cx) / k; sy = cy + (Y - dy + .5 - cy) / k
            p = (int(np.floor(sx)), int(np.floor(sy)))
            if p in g: o[(X, Y)] = g[p]
    return o
def armc(y): return max(21.5, 26.5 - (y - 62) * 0.22)   # tâm tay trái Lina (thu-77)
def split_sleeve(g, xl, xr, y_from, y_to):
    body, arm = {}, {}
    for (x, y), v in g.items():
        if y_from <= y <= y_to and x <= xl: arm[(x, y)] = v
        elif y_from <= y <= y_to and x >= xr: pass
        else: body[(x, y)] = v
    return body, arm
ITEMS = {}
# Cắt tự động từ ô mặc sẵn ra đúng cỡ + chỗ nhưng nét bẩn (người xám trên tờ mập hơn, tay dang hơn người game,
# viền người lệch chỗ thành vệt). Túi dơi dùng bản cắt (bỏ vệt); băng đô, váy, giày vẽ lại sạch theo cỡ đo được ở bản cắt.
K = {'Y': ('than', 0), '1': ('than', 1), '2': ('than', 2), '3': ('than', 3), '4': ('than', 4), '5': ('than', 5),
     'R': ('ruou', 0), 'a': ('ruou', 1), 'b': ('ruou', 3), 'c': ('ruou', 4), 'e': ('ruou', 5),
     'v': ('kem', 3), 'w': ('kem', 4), 'x': ('kem', 5), 'S': ('bac', 2), 's': ('bac', 4)}
def drawn(at, rows):
    x0, y0 = at
    return {(x0 + x, y0 + y): K[ch] for y, r in enumerate(rows) for x, ch in enumerate(r) if ch != ' '}
def mir(g):
    o = dict(g)
    for (x, y), (f, s) in g.items():
        if x <= 35: o[(71 - x, y)] = (f, [0, 1, 2, 3, 3, 4][s])
    return o

# --- băng đô: cung dải lấy theo cung băng đô ăng-ten tờ 77 (vừa tóc Lina), nơ ren đen viền đỏ rượu bên trái ---
ARC = [  # hàng y 12..24 của antennaBand, x từ 15
 "        ABEAAAACFFFFFFFFFFBAAAAEBA", "        AAACDFFFFFFFFFFFFFFFFFBBAA", "       ACFFFDFFCAAAAAAAAABCEFFFFFCAA",
 "     AAFFFFCAAAA         AAAAACFDFFBA", "    AFFEDCAA                  AADFFFCA", "  AACFFCAA                      ACCDFBA",
 "  ABFFFA                         AADFFAA", " AAFFCA                            ADFFBA", " AADCA                              ADEBA",
 "ABDBA                                AEFBA", "AFBA                                  AFBA", "ABBA                                  ADBA",
 "AAA                                    AAA"]
band = {}
for y, r in enumerate(ARC):
    for x, ch in enumerate(r):
        if ch == ' ': continue
        band[(15 + x, 12 + y)] = ('than', 0) if ch in 'AG' else ('than', {'B': 2, 'C': 2, 'D': 3, 'E': 3, 'F': 4}.get(ch, 3))
band.update(drawn((13, 8), [   # nơ hình nơ bướm (hai cánh loe ra ngoài), viền đỏ rượu, chấm ren trắng
 "YY             YY",
 "Y4YY         YY4Y",
 "Yb44YY     YY44bY",
 "Yb4543YYYYY3454bY",
 "Yb44332Y5Y23344bY",
 "Yb43321Y4Y12334bY",
 "Yb33211Y3Y11233bY",
 "Yw3221YY3YY1223wY",
 "YwbY   Y2Y   YbwY",
 "YYY   Yb1bY   YYY",
 "     Yb1Y1bY     ",
 "    Yb1Y Y1bY    ",
 "    YbY   YbY    ",
 "    YY     YY    "]))
ITEMS['laceBowBand'] = ('headband', ['than', 'ruou'], [('body', 'headband', band, {})])

# --- váy liền đen chữ A tới giữa đùi: cổ ren trắng, nơ đỏ rượu ở eo, viền ren trắng gấu, tay phồng ngắn ---
L = {}   # mép trái thân váy theo hàng (nửa trái, soi gương)
for y in range(59, 100):
    L[y] = 29 if y == 59 else 26 if y == 60 else 25 if y <= 72 else 29 if y <= 75 else round(29 - (y - 75) * 10 / 24)
body = {}
for y in range(59, 100):
    for x in range(L[y], 36):
        edge = x == L[y] or y == 99 or (y > 59 and x < L[y - 1])
        if edge: body[(x, y)] = ('than', 0); continue
        s = 3
        if y < 73 and x <= L[y] + 2: s = 4                       # đèn trên trái
        if y >= 78 and (x - L[y]) % 4 == 2: s = 2                 # nếp xếp
        if y >= 78 and (x - L[y]) % 4 == 3: s = 4
        if y >= 92 and s == 3: s = 2                              # gấu tối dần
        body[(x, y)] = ('than', s)
for y in range(96, 100):   # ren trắng gấu: dải + vỏ sò
    for x in range(L[y] + (0 if y < 99 else 0), 36):
        if y == 96: body[(x, y)] = ('than', 1)
        elif y == 97: body[(x, y)] = ('kem', 4 if x % 2 else 5)
        elif y == 98: body[(x, y)] = ('kem', 3 if x % 3 == 0 else 4)
        else: body[(x, y)] = ('kem', 3) if x % 3 != 0 else ('than', 0)
body.update(drawn((29, 58), [   # cổ ren trắng (Peter Pan)
 "    Yxw ",
 " YYwxxwv",
 "Y3vwxxwY",
 "Y3Yvwwv3",
 " 33YvvY3"]))
body.update(drawn((27, 72), [   # dải nơ eo + nơ
 "YYYYYYYY Y",
 "bcccbbbYYRa",
 "abbbbaYcbYb",
 "YYYYRYbbbYa",
 "      Ycb1Y",
 "     Ybb Yb",
 "     YaY  Y",
 "      Y    "]))
body = mir(body)
for x in range(34, 38):   # chỗ trống cổ (da cổ lộ ra)
    body.pop((x, 58), None)
# 11/12 Clair: tay phồng trông rời thân áo. Thân váy nay phủ hết vai tới x 25 (nằm dưới tay phồng), mép trong tay phồng
# bỏ nét viền, tô liền màu thân, để tay phồng mọc ra từ vai thay vì một cục dán bên cạnh.
sleeve = drawn((17, 58), [   # tay phồng ngắn, viền ren trắng (theo khuôn tay phồng tờ 77)
 "    YYYYYYYYY",
 "  YY355433333",
 " Y34554333333",
 "Y345543333333",
 "Y345433333333",
 "Y344333322333",
 "Y233333222223",
 "Y22222222112Y",
 " YwxwxwxwxwY ",
 "  YvwvwvwvY  ",
 "   YYYYYYY   "])
ITEMS['laceTrimMini'] = ('dress', ['than', 'ruou'], [('body', 'dress', body, {'underArm': True}), ('arm', 'sleeve', sleeve, {})])

# --- giày Mary Jane mũi tròn đế dày, quai ngang khoá bạc (chân trái, soi gương) ---
shoes = mir(drawn((26, 127), [
 " YYYYYY ",
 "Y5sS33Y ",
 "YYYYYYYY",
 "Y4433321Y",
 "Y4333221Y",
 "Y3332211Y",
 "YY11111YY",
 "Y2222222Y",
 " YYYYYYY "]))
ITEMS['strapMaryJanes'] = ('shoes', ['than'], [('body', 'shoes', shoes, {})])

# --- túi dơi: bản cắt tự động (đủ quai qua vai), bỏ vệt viền người bên trái quai ---
bag = {p: v for p, v in shade(load('bag')).items() if not (p[1] < 84 and p[0] < 34)}
ITEMS['batBag'] = ('bag', ['than', 'ruou'], [('body', 'bag', bag, {})])

CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+=?!<>~^'
def js():
    fams = sorted(PAL); KEY = {}; i = 0
    for f in fams:
        for s in range(6): KEY[f + str(s)] = CHARS[i]; i += 1
    L = ['// 4 món thường tờ 78 (11/12/2026): đồ gothic thường bán ở tiệm (băng đô nơ ren, váy liền viền ren, giày Mary Jane, túi dơi vẽ lại).',
         '// Tờ ref: tham-khao/lo-trinh/78-them-do-gothic.png (vẽ mặc sẵn trên ma-nơ-canh). Sinh bằng thiet-ke/pixel-hoa/thu-78/ (cat.py rồi dung.py); sửa ở đó rồi chạy lại, đừng sửa tay ở đây.',
         'import { pixelItem } from "./pixel.js";', '', '// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'"{KEY[f + str(s)]}": "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const px = (def) => pixelItem({ pal: PAL, key: KEY, ...def });', '', 'export const PX78 = {']
    for k, (slot, rc, parts) in ITEMS.items():
        L.append(f'  {k}: px({{ recolor: {json.dumps(rc)}, parts: [   // ô {slot}')
        for mode, grp, g, ex in parts:
            xs = [p[0] for p in g]; ys = [p[1] for p in g]; x0, y0 = min(xs), min(ys)
            exs = ''.join(f', {a}: {str(b).lower()}' for a, b in ex.items())
            L.append(f'    {{ mode: "{mode}", group: "{grp}"{exs}, grid: {{ at: [{x0}, {y0}], rows: [')
            for y in range(y0, max(ys) + 1):
                r = ''.join(KEY[g[(x, y)][0] + str(g[(x, y)][1])] if (x, y) in g else ' ' for x in range(x0, max(xs) + 1)).rstrip()
                L.append('      ' + json.dumps(r) + ',')
            L.append('    ] } },')
        L.append('  ] }),')
    L.append('};')
    return '\n'.join(L) + '\n'
open(OUT, 'w').write(js()); print('ghi', os.path.relpath(OUT))
# ảnh soát lưới từng món (phóng 8)
if '--xem' in sys.argv:
    for k, (_, _, parts) in ITEMS.items():
        g = {}
        for *_, gg, _ in parts: g.update(gg)
        xs = [p[0] for p in g]; ys = [p[1] for p in g]; x0, y0, x1, y1 = min(xs), min(ys), max(xs), max(ys)
        im = Image.new('RGB', ((x1 - x0 + 3) * 8, (y1 - y0 + 3) * 8), (190, 225, 190))
        px = im.load()
        for (x, y), (f, s) in g.items():
            c = hex_rgb(PAL[f][s])
            for a in range(8):
                for b in range(8): px[(x - x0 + 1) * 8 + a, (y - y0 + 1) * 8 + b] = tuple(int(v) for v in c)
        im.save(f'/tmp/ref/x78-{k}.png')
