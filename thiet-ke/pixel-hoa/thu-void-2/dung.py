#!/usr/bin/env python3
# Vẽ lại set Void Sentinel từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/void.png, đồ mặc sẵn trên người xám).
#   python3 cat-void.py -> cut/*.png
#   python3 dung.py     -> ghi games/fashionista/do/set/void-sentinel.js (giữ mã món, tên, nhãn, bảng màu, ALT Gilded Night, kiểu tóc riêng vsWaves)
# Hàm chung ở lib.py. Khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa). Đo: node do.mjs
# Bài học Virtual (giày đúng cỡ cũ, đặt đúng dưới chân; váy không phình) + Gothic (đồ rộng hơn khung: thu cả món vào khung, không xén mép).
import sys, math
from lib import *
from collections import Counter
def scale_x(g, k, cx=None):
    xs = [x for x, _ in g]
    if cx is None: cx = (min(xs) + max(xs) + 1) / 2
    o = {}
    for x in range(math.floor(cx + (min(xs) - cx) * k) - 1, math.ceil(cx + (max(xs) + 1 - cx) * k) + 1):
        sx = math.floor(cx + (x + .5 - cx) / k)
        for (xx, y), v in g.items():
            if xx == sx: o[(x, y)] = v
    return o
def one_leg(g, w, x0):
    l = {p: v for p, v in g.items() if p[0] <= 35}
    xs = [x for x, _ in l]; l = scale_x(l, w / (max(xs) - min(xs) + 1))
    l = place(l, x0=x0); return {**l, **mirror_x(l)}
def fill_holes(g, maxhole=40):
    xs = [x for x, _ in g]; ys = [y for _, y in g]; X0, X1, Y0, Y1 = min(xs) - 1, max(xs) + 1, min(ys) - 1, max(ys) + 1
    seen = set(); o = dict(g)
    for y in range(Y0, Y1 + 1):
        for x in range(X0, X1 + 1):
            if (x, y) in g or (x, y) in seen: continue
            st, c, out = [(x, y)], [(x, y)], False; seen.add((x, y))
            while st:
                px, py = st.pop()
                if px in (X0, X1) or py in (Y0, Y1): out = True
                for q in ((px+1,py),(px-1,py),(px,py+1),(px,py-1)):
                    if X0 <= q[0] <= X1 and Y0 <= q[1] <= Y1 and q not in g and q not in seen: seen.add(q); st.append(q); c.append(q)
            if out or len(c) > maxhole: continue
            for _ in range(3):
                for p in c:
                    if p in o: continue
                    nb = [o[q] for q in ((p[0]+1,p[1]),(p[0]-1,p[1]),(p[0],p[1]+1),(p[0],p[1]-1)) if q in o and o[q][1] != 0]
                    if nb: o[p] = Counter(nb).most_common(1)[0][0]
    return o
def wide_fit(name, y0=40, y1=140):
    """bài Gothic (Clair 11/12 "sao cắt mất cái váy"): món trên tờ rộng hơn khung 72 -> cắt khung rộng (cat-void.py, cut/<món>-wide.png),
    món vừa khung thì lấy khung giữa, rộng hơn thì ép ngang CẢ món vào x 0–71 (giữ đủ mép, đủ tầng), không để máy xén."""
    w = load(f'{name}-wide'); xs = np.where((w[y0:y1, :, 3] > 0).sum(0) >= 3)[0]; hw = max(72 - xs.min(), xs.max() + 1 - 72)
    if 2 * hw <= 72: return w[:, 36:108].copy()
    return np.asarray(Image.fromarray(w[:, 72 - hw:72 + hw], 'RGBA').resize((72, 144), Image.NEAREST)).copy()
F = ['navy', 'teal', 'silver', 'ice', 'aqua']

# ---- nơ sao: cũ y 12–41, x 4–26 (bên trái đầu). Tờ ôm đầu trọc nhỏ hơn tóc Lina -> thu về cao RB_H, đặt mép trái RB_X
rb = big(clean(quant(load('ribbon'), F, (0, 0, 71, 70)), 4), 20)
print('nơ tờ', span(rb), min(x for x, _ in rb), max(x for x, _ in rb))
if not RAW: rb = shrink(rb, 'ribbon', F, None, E('RB_H', 32))
rb = place(edge(rb), x0=E('RB_X', 3), y0=E('RB_Y', 10))
put('vsStarBow', ('body', 'bow', rb, {}))

# ---- áo khoác lông: cũ y 57–87. Tay áo phồng trắng (cột <= JK_X từ hàng JK_Y0) tách sang phần arm qua to_old_arm (bám tay mọi dáng)
jk = fill_holes(big(clean(quant(load('jacket'), F, (0, 48, 71, 100)), 4), 30))
print('áo tờ', span(jk), min(x for x, _ in jk), max(x for x, _ in jk))
if not RAW: jk = squash(jk, E('JK_TOP', 56), E('JK_BOT', 88))
jk = edge(jk)
b, a = split(jk, E('JK_X', 26), 71 - E('JK_X', 26), E('JK_Y0', 60), E('JK_Y1', 99))
sm = lambda u: u * u * (3 - 2 * u)
def puff_arm():
    """tay áo như tờ: dưới cổ lông là tay xanh đêm, đai bạc khoá vuông ngang khuỷu, phồng trắng to ở cẳng tay, cổ tay xanh ngọc viền lông trắng.
    Vẽ thẳng theo xương tay (cách Gala/Virtual/Gothic) nên bám tay mọi dáng; cắt từ tờ thì to_old_arm làm tay phồng vỡ (rộng quá bán kính 9)."""
    L0 = math.dist(REST[0], REST[1]); L1 = math.dist(REST[1], REST[2]); LT = L0 + L1
    g = {}
    for si in range(-40, 1031):
        u = si / 1000 * LT
        if u < L0: seg, t = 0, u / L0
        else: seg, t = 1, (u - L0) / L1
        uu = max(0, u) / LT
        if uu < .40: hw = 3.0 + .3 * sm(min(1, uu / .2))
        elif uu < .48: hw = 3.6
        elif uu < .88:
            k = (uu - .48) / .40; hw = 3.4 + E('PF_W', 22) / 10 * math.sin(math.pi * min(1, k * 1.15) ** .8)
        elif uu < .96: hw = 3.5
        else: hw = 3.9
        if uu < .1: hw *= .6 + uu / .1 * .4
        for oi in range(-70, 71):
            off = oi / 10
            if abs(off) > hw: continue
            if uu < .40:
                c = ('navy', 2 if off < -hw * .35 else 3 if off < hw * .3 else 4)
                if off > hw * .55 and uu > .12: c = ('teal', 3)                        # mép sáng xanh ngọc như tờ
            elif uu < .48:
                c = ('silver', 2 if off < -1.5 else 3)
                if abs(off) < 1.6 and .415 < uu < .465: c = ('navy', 2)                # lõi khoá vuông
                if abs(off) < 2.4 and (abs(off) > 1.6 or not .415 < uu < .465): c = ('silver', 4) if off > 0 else c
            elif uu < .88:
                c = ('ice', 1 if off < -hw * .45 else 2 if off < 0 else 3 if off < hw * .6 else 4)
                if ((u * 10) % 23) < 3 and abs(off) < hw - 1: c = ('ice', 2)         # nếp phồng
            elif uu < .96: c = ('teal', 2 if off < 0 else 3)
            else: c = ('ice', 3 if (int(off * 2) + si // 8) % 3 else 2)                # viền lông
            bb = (seg, t, off)
            o = from_bone(bb, ARM0); r = from_bone(bb, REST); w = sm(max(0, min(1, t))) if seg == 0 else 1
            X, Y = lina(r[0] + (o[0] - r[0]) * w, r[1] + (o[1] - r[1]) * w)
            g.setdefault((int(X), int(Y)), c)
    return edge(g)
put('vsJacket', ('body', 'top', b, {}), ('arm', 'sleeve', puff_arm(), {'real': True}))

# ---- chân váy khoá: cũ 79–111
sk = fill_holes(big(clean(quant(wide_fit('skirt'), F, (0, 70, 71, 125)), 4), 30))
print('váy tờ', span(sk), min(x for x, _ in sk), max(x for x, _ in sk))
if not RAW: sk = squash(sk, E('SK_TOP', 79), E('SK_BOT', 111))
sk = scale_x(sk, E('SK_K', 100) / 100, 36)
put('vsSkirt', ('body', 'skirt', edge(sk), {}))

# ---- áo choàng (ô Sau lưng): cũ 58–132, x 4–67
ca = fill_holes(big(clean(quant(wide_fit('cape'), F, (0, 40, 71, 140)), 4), 30))
print('áo choàng tờ', span(ca), min(x for x, _ in ca), max(x for x, _ in ca))
if not RAW: ca = squash(ca, E('CA_TOP', 57), E('CA_BOT', 126))
put('vsCape', ('body', 'cape', edge(ca), {'when': 'back'}))

# ---- tất đùi: cũ 101–132 (x 25–46). Rộng SO_W mỗi chân, đặt đúng chân (bài Virtual)
for _n in ('socks', 'boots'):
    _s = load(_n).copy(); _s[:, 35:37, 3] = 0; Image.fromarray(_s, 'RGBA').save(f'{CUT}/{_n}-x.png')
so = big(clean(quant(load('socks-x'), F, (0, 90, 71, 140)), 4), 10)
print('tất tờ', span(so))
so = place(one_leg(so, E('SO_W', 10), E('LEG_X', 25)), y0=E('SO_TOP', 101))
so = {p: v for p, v in so.items() if p[1] <= E('SO_BOT', 132)}
put('vsHighSocks', ('body', 'socks', edge(so), {}))
# ---- bốt khoá: cũ 110–135, x 24–47
bo = fit('boots-x', F, (0, 100, 71, 140), E('BO_TOP', 110), E('BO_BOT', 135))
bo = big(bo, 10)
bo = one_leg(bo, E('BO_W', 11), E('BO_X', 24))
put('vsBoots', ('body', 'shoes', edge(bo), {}))

# ---- hộp pha lê: đeo chéo dây xanh ngọc (dây bạc lẫn với cán lưỡi hái) từ vai phải màn hình xuống hông trái (như các set trước), đáy như cũ 98
cs = clean(quant(load('case'), F, (25, 70, 71, 120)), 3)
cs = max([c for c in comps(cs) if len(c) > 30], key=len)
print('hộp tờ', span(cs))
if not RAW: cs = shrink(cs, 'case', F, E('CS_W', 17))
cs = place(edge(cs), x0=E('CS_X', 2), y1=E('CS_BOT', 98))
ty = min(y for _, y in cs); hx_ = round(centre(cs)[0])
st = {}; n = max(abs(hx_ - 44), abs(ty - 57))
for i in range(n + 1):
    x = round(44 + (hx_ - 44) * i / n); y = round(57 + (ty - 57) * i / n)
    st[(x, y)] = ('teal', 3 if i % 3 else 4); st.setdefault((x - 1, y), ('teal', 0))
put('vsCase', ('body', 'bag', {**st, **cs}, {}))

# ---- lưỡi hái: cán trắng bạc lẫn màu người xám nên tách riêng ở cỡ tờ (cat-scythe.py -> cut/scythe-hd.png), thu nhỏ ở đây.
# Tờ: 2.68 điểm tờ = 1 điểm game; lưỡi thò quá mép phải khung 72 nên thu cả món thêm SC_K% (bài Gothic: thu cả món, không xén).
# Tay cầm thấp hơn trên tờ (tờ cầm giữa cán ở (170, 203)) để lưỡi nằm cạnh tóc, không che mặt; chỗ cầm đặt vào bàn tay phải Lina (SC_HX, SC_HY). Cầm tay phải, hold giữ dáng cầm mọi dáng chụp (như ô Gothic).
_h = Image.open(f'{CUT}/scythe-hd.png'); _s = E('SC_K', 75) / 100 / 2.68
GX, GY = E('SC_GX', 150), E('SC_GY', 250)   # chỗ tay cầm trên cán (toạ độ ảnh cắt)
if E('SC_ROT', 0): _h = _h.rotate(E('SC_ROT', 0), resample=Image.NEAREST, center=(GX, GY))
_r = np.asarray(_h.resize((round(_h.width * _s), round(_h.height * _s)), Image.BOX)).copy(); _r[..., 3] = np.where(_r[..., 3] > 100, 255, 0)
_c = np.zeros((144, 72, 4), np.uint8); ox, oy = E('SC_HX', 47) - round(GX * _s), E('SC_HY', 88) - round(GY * _s)
for y in range(_r.shape[0]):
    for x in range(_r.shape[1]):
        if 0 <= y + oy < 144 and 0 <= x + ox < 72 and _r[y, x, 3]: _c[y + oy, x + ox] = _r[y, x]
Image.fromarray(_c, 'RGBA').save(f'{CUT}/scythe-x.png')
sc = big(clean(quant(load('scythe-x'), F), 2), 20)
print('lưỡi hái', span(sc), min(x for x, _ in sc), max(x for x, _ in sc))
put('vsScythe', ('hand', 'scythe', edge(sc), {'when': 'afterHair', 'side': 'R'}))

# ---- bông tai pha lê: chỗ cũ (x 13 / 58, y 43–52)
ea = big(clean(quant(load('drops'), F, (0, 35, 35, 75)), 2), 4)
ea = edge(shrink(ea, 'drops', F, None, E('EA_H', 10)))
ea = place(ea, x0=E('EA_X', 12), y0=E('EA_Y', 43))
put('vsCrystalDrops', ('body', 'earrings', {**ea, **mirror_x(ea)}, {}))

# ---- chuỗi ngọc: cũ 55–61 (x 31–40)
ch = big(clean(quant(load('pearls'), F, (15, 50, 57, 80)), 2), 3)
print('ngọc tờ', span(ch), min(x for x, _ in ch), max(x for x, _ in ch))
ch = edge(shrink(ch, 'pearls', F, E('CH_W', 14)))
ch = place(ch, x0=round(36 - (max(x for x, _ in ch) - min(x for x, _ in ch) + 1) / 2), y0=E('CH_Y', 55))
put('vsStarPearls', ('body', 'necklace', ch, {}))

# ---- găng nửa ngón: lấy chiếc trái màn hình, thu về cỡ găng cũ, theo bàn tay chỗ cũ, soi gương cho tay phải
gl = clean(quant(load('gloves'), F, (0, 70, 35, 120)), 3)
gl = max(comps(gl), key=len)
if not RAW: gl = shrink(gl, 'gloves', F, E('GL_W', 9))
gl = edge(gl)
gL = place(gl, x0=E('GL_XL', 16), y0=E('GL_Y', 84))
gR = place(mirror_x(gl), x1=71 - E('GL_XL', 16), y0=E('GL_Y', 84))
put('vsGloves', ('hand', 'gloL', gL, {'side': 'L'}), ('hand', 'gloR', gR, {'side': 'R'}))

META = {
  'vsStarBow': ('bow', 'item("Void star ribbon", "super", [], ["party", "concert"], { crop: CROP }, {'),
  'vsJacket': ('top', 'item("Sentinel fur jacket", "super", [], ["party", "concert"], {}, {'),
  'vsSkirt': ('skirt', 'item("Void buckle skirt", "super", [], ["party", "concert"], {}, {'),
  'vsCape': ('back', 'item("Eclipse cape", "super", [], ["party", "concert"], {}, {'),
  'vsStarPearls': ('necklace', 'item("Star crystal pearls", "rare", [], ["party", "date"], {}, {'),
  'vsCrystalDrops': ('earrings', 'item("Void crystal drops", "rare", [], ["party", "date"], {}, {'),
  'vsGloves': ('bracelet', 'item("Sentinel half gloves", "rare", ["street"], ["party", "concert"], { crop: [8, 72, 56, 32] }, {'),
  'vsHighSocks': ('socks', 'item("Frost thigh-highs", "rare", ["cute"], ["party", "date"], {}, {'),
  'vsBoots': ('shoes', 'item("Sentinel buckle boots", "super", ["street"], ["party", "concert"], {}, {'),
  'vsCase': ('bag', 'item("Star crystal case", "super", [], ["party", "date"], { crop: CROP }, {'),
  'vsScythe': ('other', 'item("Void star scythe", "super", ["street"], ["party", "halloween"], { hold: { arm: [[28, 54], [26, 67.2], [24.7, 78.9]], hand: [24.7, 83.3] }, crop: CROP }, {'),
}
ORDER = ['vsStarBow', 'vsJacket', 'vsSkirt', 'vsCape', 'vsStarPearls', 'vsCrystalDrops', 'vsGloves', 'vsHighSocks', 'vsBoots', 'vsCase', 'vsScythe']
def bbox(parts):
    xs = [x for _, _, g, _ in parts for x, _ in g]; ys = [y for _, _, g, _ in parts for _, y in g]
    return min(xs), min(ys), max(xs), max(ys)
KEEP = ['vsStarBow']   # nơ sao: tờ chấm ra 22×32 thì nát (chuỗi ngọc thành khối xám), giữ bản vẽ tay cũ (đúng thiết kế: nơ, sao, hai đuôi, chuỗi ngọc)
import subprocess
OLDMAIN = subprocess.run(['git', 'show', 'origin/main:games/fashionista/do/set/void-sentinel.js'], capture_output=True, text=True, cwd=HERE).stdout
def old_block(k):
    i = OLDMAIN.index(f'  {k}: item('); a = OLDMAIN.rindex('export const', 0, i); b = OLDMAIN.index('\n};\n', i) + 4
    return OLDMAIN[a:b].rstrip('\n') + '\n'
def write():
    old = open(OUT).read(); head = old[:old.index('export const bow = {')]
    head = re.sub(r"// Tỉ lệ lấy từ ảnh mặc cả set.*?\n// Dựng lại bằng thiet-ke/pixel-hoa/thu-void/dung.py[^\n]*\n",
        '// 11 món vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/void.png (đồ mặc sẵn trên người xám), sinh bằng thiet-ke/pixel-hoa/thu-void-2/dung.py:\n// sửa ở đó rồi chạy lại, đừng sửa tay phần món. Kiểu tóc riêng (vsWaves, đồ cài ngọc trai) vẽ tay, dung.py giữ nguyên.\n', head, flags=re.S)
    L = []
    for k in ORDER:
        if k in KEEP: L.append(old_block(k)); continue
        parts = ITEMS[k]; slot, decl = META[k]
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
    for k in ORDER:
        if k in KEEP: print(f'  {k}: giữ bản cũ'); continue
        parts = ITEMS[k]; x0, y0, x1, y1 = bbox([p for p in parts if p[0] != 'arm'] or parts); print(f'  {k}: x {x0}–{x1}, y {y0}–{y1}')
write()
