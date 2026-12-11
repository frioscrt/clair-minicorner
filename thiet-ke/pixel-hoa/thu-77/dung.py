#!/usr/bin/env python3
# Dựng 13 món thường tờ 77 (đồ Virtual + Gothic, 11/12/2026) cho Fashionista bằng dây chuyền pixel-hoa.
# Bước 1–2 (đã chạy, kết quả ở json/): cắt ô món rời trên tờ, don.py --vat <rộng> --cao <cao> (cỡ đo trên Lina), ép màu --vien:
#   python3 ../don.py <tờ 77> x.d.png --cat x0,y0,x1,y1 --vat W --cao H [--lo]
#   python3 ../ep-mau.py x.d.png ../bang-mau-minicorner.json json/x.json --ho ... --them bac=#e1e3e7 --them than=#4a4850 --them ruou=#b0324f --them dem=#3a3f6a --vien
#   Toạ độ cắt + cỡ: bảng CAT dưới đây. Túi hộp, túi dơi thêm --lo (lòng quai).
# Bước 5 (file này): đặt lên khung Lina, viền một họ màu cho cả món, tách tay áo sang mode "arm" (nắn từng hàng theo tay Lina), ghi do/do-77-px.js.
#   python3 dung.py
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '../../../games/fashionista/do/do-77-px.js')
CAT = {  # tên: (vùng cắt trên tờ, rộng, cao, họ màu)
 'top': ('160,648,340,790', 36, 12, 'hongnhat,oai,troi,bac'), 'skirt': ('370,668,552,790', 24, 22, 'bac,hongnhat,troi,oai'),
 'jacket': ('580,652,765,800', 40, 32, 'bac,hongnhat,troi,oai'), 'dress': ('790,642,980,808', 34, 50, 'hongnhat,oai,troi,bac,bacha,vang'),
 'thigh': ('1005,650,1195,800', 18, 34, 'dem,bacha'), 'shoes': ('160,895,345,995', 22, 12, 'bac,bacha'),
 'band': ('372,882,556,992', 42, 22, 'bac,bacha'), 'visor': ('580,912,762,968', 36, 10, 'oai,hongnhat,bac'),
 'ear': ('818,893,872,990', 5, 9, 'bac,oai,hongnhat,troi'), 'cube': ('1000,872,1190,1008', 12, 13, 'bac,hongnhat,troi,oai,vang'),
 'blouse': ('200,1082,480,1238', 40, 32, 'than,ruou,bac'), 'tiered': ('560,1080,800,1240', 36, 32, 'than,ruou'),
 'bat': ('870,1082,1180,1240', 22, 12, 'than,ruou'),
}
def load(n):
    d = json.load(open(f'{HERE}/json/{n}.json')); g = {}
    for y, r in enumerate(d['rows']):
        for x, c in enumerate(r):
            if c != ' ': k = d['key'][c]; g[(x, y)] = (k[:-1], int(k[-1]))
    return d['pal'], g
PAL = {}
def lift(g, fam='than'):
    # đồ đen trên tờ bị ép xuống sắc 0–1 (gần đen): trong lòng món nâng một bậc, chỉ mép ngoài giữ sắc viền
    out = {}
    for (x, y), (f, s) in g.items():
        edge = any((x + a, y + b) not in g for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        out[(x, y)] = (f, s if edge or f != fam else min(5, max(s, 1) + 1))
    return out
def place(n, at, edge=None, drop=()):
    pal, g = load(n); PAL.update(pal); x0, y0 = at; out = {}
    for (x, y), (f, s) in g.items():
        if s == 0 and edge: f = edge
        out[(x + x0, y + y0)] = (f, s)
    for p in list(out):
        if any(fn(*p) for fn in drop): del out[p]
    # bỏ chấm lẻ (cụm < 4 điểm) do JPEG nhoè ở mép
    seen = set()
    for p in list(out):
        if p in seen: continue
        st, c = [p], [p]; seen.add(p)
        while st:
            x, y = st.pop()
            for q in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                if q in out and q not in seen: seen.add(q); st.append(q); c.append(q)
        if len(c) < 4:
            for q in c: del out[q]
    return out
def armc(y):  # tâm tay trái của Lina (đứng thẳng) theo hàng, đo từ drawLina 11/12
    return max(21.5, 26.5 - (y - 62) * 0.22)
def split_sleeve(g, xl, xr, y_from, warp_from=66):
    """tách tay áo: x <= xl (từ hàng y_from) thành tay trái; x >= xr bỏ (tay phải tự soi gương). Nắn hàng dưới warp_from cho tâm khớp tay Lina."""
    body, arm = {}, {}
    for (x, y), v in g.items():
        if y >= y_from and x <= xl: arm[(x, y)] = v
        elif y >= y_from and x >= xr: pass
        else: body[(x, y)] = v
    out = {}
    for y in sorted({y for _, y in arm}):
        xs = [x for x, yy in arm if yy == y]
        dx = round(armc(y) - (min(xs) + max(xs)) / 2) if y >= warp_from else 0
        for x in xs: out[(x + dx, y)] = arm[(x, y)]
    return body, out
def mirror(g):
    o = dict(g)
    for (x, y), (f, s) in g.items(): o[(71 - x, y)] = (f, [0, 1, 2, 3, 3, 4][s])
    return o

# đen than: ramp() của #4a4850 ra gần đen thuần (luật cấm đen thuần), chọn tay 6 sắc than ấm, viền tím xám
THAN = ["#2e2430", "#36333b", "#46434c", "#57545e", "#726e7a", "#99949f"]

ITEMS = {}
# áo crop tay phồng: tay phồng ngắn tách sang tay (đi, vẫy tay không rời ra)
# 11/12 Clair: bản cắt tự động bị ép dẹt (vật trên tờ cao ~2/3 bề ngang, khung cắt 36 × 12), tay phồng thành cánh, vai lòi hai gù.
# Vẽ lại tay theo tờ: cổ vuông, thân tới dưới ngực, viền trắng ở gấu, tay phồng tròn, ánh hologram hồng -> tím -> xanh, chấm lấp lánh.
HAND_KEY = {'Y': ('oai', 0), 'a': ('oai', 2), 'b': ('oai', 3), 'c': ('oai', 4), 'd': ('oai', 5), 'V': ('hongnhat', 3), 'W': ('hongnhat', 4),
            'X': ('hongnhat', 5), 't': ('troi', 3), 'u': ('troi', 4), 'v': ('troi', 5), 'C': ('bac', 2), 'D': ('bac', 3), 'E': ('bac', 4), 'F': ('bac', 5)}
def drawn(at, rows):
    x0, y0 = at
    return {(x0 + x, y0 + y): HAND_KEY[ch] for y, r in enumerate(rows) for x, ch in enumerate(r) if ch != ' '}
load('top')  # giữ bảng màu như cũ
holo_body = drawn((28, 56), [
    "YYYY        YYYY",
    "YWVY        YtuY",
    "YVWVYYYYYYYYttuY",
    "YVWWVVccbbcttutY",
    "YVWVVcbXcbbtvutY",
    "YcVVcXXXccbbtttY",
    "YcccbbXbbbbccttY",
    "YbbcbbbbbbbcctcY",
    "YbbbbbbbbbcctvtY",
    "YbcbbbbbbbbttttY",
    "YbbbbbbbbbbbaaaY",
    "YEEDEEEDEEEDEEEY",
    "YDDCDDDCDDDCDDDY",
    "YYYYYYYYYYYYYYYY",
])
holo_arm = drawn((17, 55), [
    "    YYYYY    ",
    "  YYcWWWcYY  ",
    " YcWWXWccbbY ",
    "YcWWWWcbbbbbY",
    "YcWWWcbbbtbbY",
    "YcWWcbbbttubY",
    "YbcbbbbttvtbY",
    "YbbbbbttttaY ",
    " YabbbtttaY  ",
    "  YEEDEEDY   ",
    "   YYYYYY    ",
])
ITEMS['holoCrop'] = ('top', ['oai'], [('body', 'top', holo_body, {}), ('arm', 'sleeve', holo_arm, {})])
ITEMS['silverPleat'] = ('skirt', ['bac'], [('body', 'skirt', place('skirt', (24, 74), 'bac'), {})])
b, a = split_sleeve(place('jacket', (16, 56), 'bac'), 26, 45, 59)
ITEMS['chromeZip'] = ('top', ['bac'], [('body', 'top', b, {}), ('arm', 'sleeve', a, {})])
ITEMS['holoDress'] = ('dress', ['oai'], [('body', 'dress', place('dress', (21, 57), 'oai'), {'underArm': True})])
ITEMS['circuitHighs'] = ('socks', ['dem'], [('body', 'socks', place('thigh', (27, 99)), {})])
ITEMS['glowSneakers'] = ('shoes', ['bacha'], [('body', 'shoes', place('shoes', (25, 126)), {})])
ITEMS['antennaBand'] = ('headband', ['bac'], [('body', 'headband', place('band', (15, 3)), {})])
ITEMS['ledVisor'] = ('glasses', ['oai'], [('body', 'glasses', place('visor', (18, 36), 'oai'), {})])
ITEMS['pixelDrops'] = ('earrings', ['oai'], [('body', 'earrings', mirror(place('ear', (16, 45))), {})])
ITEMS['cubeBag'] = ('bag', ['bac'], [('body', 'bag', place('cube', (37, 76), 'bac'), {})])
b, a = split_sleeve(lift(place('blouse', (16, 56), 'than', drop=[lambda x, y: y > 73 and 27 <= x <= 44])), 26, 45, 59)
ITEMS['laceBlouse'] = ('top', ['than', 'ruou'], [('body', 'top', b, {}), ('arm', 'sleeve', a, {})])
ITEMS['tieredGoth'] = ('skirt', ['than', 'ruou'], [('body', 'skirt', lift(place('tiered', (18, 72), 'than')), {})])
ITEMS['batBag'] = ('bag', ['than', 'ruou'], [('body', 'bag', lift(place('bat', (33, 80), 'than')), {})])

# ---------- xuất JS ----------
CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+=?!<>~^'
def js():
    fams = sorted(PAL); KEY = {}; i = 0
    for f in fams:
        for s in range(6): KEY[f + str(s)] = CHARS[i]; i += 1
    L = ['// 13 món thường tờ 77 (11/12/2026): 10 món Virtual + 3 món Gothic, bán ở tiệm như đồ thường (không phải set).',
         '// Tờ ref: tham-khao/lo-trinh/77-do-virtual-gothic.jpg. Sinh bằng dây chuyền thiet-ke/pixel-hoa/ (thu-77/dung.py); sửa ở đó rồi chạy lại, đừng sửa tay ở đây.',
         '// Cách vẽ ở do/pixel.js. Mỗi ô (ao.js, chan-vay.js…) lấy hình từ PX77, tên + nhãn ghi ở đó.',
         'import { pixelItem } from "./pixel.js";', '', '// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'"{KEY[f + str(s)]}": "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const px = (def) => pixelItem({ pal: PAL, key: KEY, ...def });', '', 'export const PX77 = {']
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
PAL['than'] = THAN
open(OUT, 'w').write(js()); print('ghi', os.path.relpath(OUT))
