#!/usr/bin/env python3
# Vẽ lại set Gothic Rose từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/gothic.png, đồ mặc sẵn trên người xám).
#   python3 cat-gothic.py -> cut/*.png
#   python3 dung.py       -> ghi games/fashionista/do/set/gothic-rose.js (giữ mã món, tên, nhãn, bảng màu, ALT Blanc Rose, kiểu tóc riêng grWaves)
# Hàm chung ở lib.py. Khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa). Đo: node do.mjs
# Bài học Virtual Realm (Clair 11/12): giày đúng cỡ bản cũ, đặt đúng dưới chân; váy không phình.
import sys, math
from lib import *
def scale_x(g, k, cx=None):
    """ép ngang quanh cột cx (mặc định giữa cụm), k < 1 là hẹp lại; lấy cột gần nhất"""
    xs = [x for x, _ in g]
    if cx is None: cx = (min(xs) + max(xs) + 1) / 2
    o = {}
    for x in range(math.floor(cx + (min(xs) - cx) * k) - 1, math.ceil(cx + (max(xs) + 1 - cx) * k) + 1):
        sx = math.floor(cx + (x + .5 - cx) / k)
        for (xx, y), v in g.items():
            if xx == sx: o[(x, y)] = v
    return o
def one_leg(g, w, x0):
    """lấy chiếc trái, ép về rộng w, đặt mép trái x0 (chân Lina), soi gương sang chân phải (bài Virtual: giày đều, đúng chân)"""
    l = {p: v for p, v in g.items() if p[0] <= 35}
    xs = [x for x, _ in l]; l = scale_x(l, w / (max(xs) - min(xs) + 1))
    l = place(l, x0=x0); return {**l, **mirror_x(l)}
F = ['noir', 'wine', 'cream', 'gold', 'rose']
sm = lambda u: u * u * (3 - 2 * u)
from collections import Counter
def fill_holes(g, maxhole=40):
    """lỗ thủng bên trong món (tờ có điểm trắng lóa, máy cắt coi là nền) -> lấp bằng màu chiếm nhiều nhất của các điểm kề; lỗ to hơn maxhole giữ (khe thật)"""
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

# ---- băng đô hoa hồng: cũ 6–38, x 14–57. Tờ ôm đầu trọc (nhỏ hơn tóc Lina) -> thu về rộng HD_W, giữa đầu, mép trên HD_TOP
hd = big(clean(quant(load('head'), F, (0, 0, 71, 60)), 4), 30)
if not RAW: hd = shrink(hd, 'head', F, E('HD_W', 46))
xs = [x for x, _ in hd]; hd = place(hd, x0=round(36 - (max(xs) - min(xs) + 1) / 2), y0=E('HD_TOP', 5))
put('grRoseHeaddress', ('body', 'hat', edge(hd), {}))

# ---- đầm lolita: cũ 56–113. Cả đầm giữ tỉ lệ tờ, nén dọc về DR_TOP..DR_HEM (gấu như cũ, Lina giữ chiều cao)
# tay áo phồng (cột <= DR_X từ hàng DR_Y0) bỏ khỏi thân, vẽ thẳng theo xương tay (cách Gala/Virtual) -> bám tay mọi dáng
# 11/12 Clair "sao cắt mất cái váy": đầm trên tờ rộng hơn khung (cắt thường mất hai mép tầng váy, lại xén gấu ren ở hàng 118).
# Nay cắt khung rộng (cut/dress-wide.png, cat-gothic.py), ép ngang CẢ đầm vào khung 72 (giữ đủ tầng váy, tỉ lệ ngang như tờ), không xén gấu.
_w = load('dress-wide'); _xs = np.where((_w[50:125, :, 3] > 0).sum(0) >= 3)[0]; _hw = max(72 - _xs.min(), _xs.max() + 1 - 72)
_c = _w[:, 72 - _hw:72 + _hw]
_d = np.asarray(Image.fromarray(_c, 'RGBA').resize((72, 144), Image.NEAREST)).copy() if 2 * _hw > 72 else _w[:, 36:108].copy()
Image.fromarray(_d, 'RGBA').save(f'{CUT}/dress-x.png')
dr = fill_holes(big(clean(quant(load('dress-x'), F, (0, 50, 71, 130)), 6), 30))
print('đầm tờ', span(dr), min(x for x, _ in dr), max(x for x, _ in dr))
if not RAW: dr = squash(dr, E('DR_TOP', 56), E('DR_HEM', 113))
dr = edge(dr)
b, a = split(dr, E('DR_X', 24), 71 - E('DR_X', 24), E('DR_Y0', 58), E('DR_Y1', 81))
b = scale_x(b, E('DR_K', 100) / 100, 36)
def puff_arm():
    L0 = math.dist(REST[0], REST[1]); L1 = math.dist(REST[1], REST[2]); LT = L0 + L1
    g = {}
    for si in range(-40, 1001):
        u = si / 1000 * LT
        if u < L0: seg, t = 0, u / L0
        else: seg, t = 1, (u - L0) / L1
        uu = max(0, u) / LT
        P1, P2 = E('PF_P1', 44) / 100, E('PF_P2', 66) / 100      # hết phồng / hết bèo kem
        if uu > P2: continue
        if uu < P1:
            hw = E('PF_W0', 30) / 10 + E('PF_W1', 16) / 10 * math.sin(math.pi * min(1, uu / P1))
            if uu < .06: hw *= .6 + uu / .06 * .4
        else:
            hw = E('PF_W0', 30) / 10 + .4 + (uu - P1) / (P2 - P1) * E('PF_FL', 22) / 10
        for oi in range(-70, 71):
            off = oi / 10
            if abs(off) > hw: continue
            if uu < P1 - .05:
                c = ('noir', 4 if off < -hw * .4 else 3 if off < hw * .3 else 2)
                if abs(off - hw * .1) < .6 and .1 < uu < P1 - .1: c = ('wine', 3)   # sọc đỏ rượu dọc phồng
            elif uu < P1: c = ('wine', 3 if off < 0 else 2)                         # viền đỏ rượu
            else:
                c = ('cream', 4 if off < -1 else 3)
                if ((u * 10) % 18) < 3: c = ('cream', 2)                             # nếp bèo
            bb = (seg, t, off)
            o = from_bone(bb, ARM0); r = from_bone(bb, REST); w = sm(max(0, min(1, t))) if seg == 0 else 1
            X, Y = lina(r[0] + (o[0] - r[0]) * w, r[1] + (o[1] - r[1]) * w)
            g.setdefault((int(X), int(Y)), c)
    return edge(g)
a = puff_arm() if E('PUFF', 1) else edge(a)
put('grDress', ('body', 'dress', b, {'underArm': True}), ('arm', 'sleeve', a, {'real': True} if E('PUFF', 1) else {}))

# ---- áo choàng ren: cũ 60–85, ôm vai trước người
ca = fill_holes(big(clean(quant(load('cape'), F, (0, 45, 71, 100)), 4), 30))
print('áo choàng tờ', span(ca))
if not RAW: ca = squash(ca, E('CA_TOP', 57), E('CA_BOT', 80))
ca = scale_x(ca, E('CA_K', 82) / 100, 36)
put('grCapelet', ('body', 'cape', edge(ca), {}))

# vệt trắng khe giữa hai chân trên tờ dính vào tất / giày -> bỏ cột 34–37
for _n in ('socks', 'shoes'):
    _s = load(_n).copy(); _s[:, 34:38, 3] = 0; Image.fromarray(_s, 'RGBA').save(f'{CUT}/{_n}-x.png')
# ---- tất ren: cũ 100–121, rộng 10 mỗi chân (x 25–46)
so = big(clean(quant(load('socks-x'), F, (0, 95, 71, 140)), 4), 10)
print('tất tờ', span(so))
so = place(so, y0=E('SO_TOP', 100))
so = {p: v for p, v in so.items() if p[1] <= E('SO_BOT', 125)}
so = place(one_leg(so, E('SO_W', 10), E('LEG_X', 25)), y0=E('SO_TOP', 100))
put('grLaceSocks', ('body', 'socks', edge(so), {}))
# ---- giày đế bục: cũ 123–135, rộng 10 mỗi chân (x 25–46)
SF = ['noir', 'wine', 'gold', 'rose']   # bỏ kem: giày trên tờ sẫm, ép kem vào thì mép sáng loè
sh = fit('shoes-x', SF, (0, 110, 71, 140), E('SH_TOP', 123), E('SH_BOT', 135))
sh = big(sh, 10)
sh = one_leg(sh, E('SH_W', 10), E('LEG_X', 25))
put('grPlatforms', ('body', 'shoes', edge(sh), {}))

# ---- túi trái tim: đeo chéo dây vàng từ vai phải màn hình xuống hông trái như tờ (tay rảnh tạo dáng), đáy như cũ 95
bg_ = clean(quant(load('bag'), F, (25, E('BAG_CUT', 84), 71, 120)), 3)
bg_ = max([c for c in comps(bg_) if len(c) > 30], key=len)
if not RAW: bg_ = shrink(bg_, 'bag', F, E('BAG_W', 16))
bg_ = place(edge(bg_), x1=E('BAG_X1', 18), y1=E('BAG_BOT', 95))
ty = min(y for _, y in bg_); hx_ = round(centre(bg_)[0])
st = {}; n = max(abs(hx_ - 44), abs(ty - 57))
for i in range(n + 1):
    x = round(44 + (hx_ - 44) * i / n); y = round(57 + (ty - 57) * i / n)
    st[(x, y)] = ('gold', 3 if i % 3 else 4); st.setdefault((x - 1, y), ('gold', 0))
put('grHeartBag', ('body', 'bag', {**st, **bg_}, {}))

# ---- ô ren: tờ vẽ ô gập cầm buông ở hông (bản cũ là ô mở che sau đầu). Cầm tay phải, đi theo bàn tay, hold giữ dáng cầm mọi dáng chụp (như gậy Gala)
pa = big(clean(quant(load('parasol'), F, (30, 70, 71, 140)), 3), 6)
if not RAW: pa = shrink(pa, 'parasol', F, None, E('PA_H', 40))
pa = place(edge(pa), x0=E('PA_X', 42), y1=E('PA_BOT', 116))
put('grParasol', ('hand', 'para', pa, {'when': 'afterHair', 'side': 'R'}))

# ---- bông tai thánh giá: chỗ cũ (x 13 / 58, y 44–53)
ea = big(clean(quant(load('drops'), F, (0, 35, 35, 75)), 2), 4)
ea = edge(shrink(ea, 'drops', F, None, E('EA_H', 10)))
ea = place(ea, x0=E('EA_X', 12), y0=E('EA_Y', 44))
put('grCrossDrops', ('body', 'earrings', {**ea, **mirror_x(ea)}, {}))

# ---- dây chuyền thánh giá: cũ 55–62 (x 32–39)
ch = big(clean(quant(load('neck'), F, (18, 45, 54, 80)), 2), 3)
ch = edge(shrink(ch, 'neck', F, None, E('CH_H', 10)))
ch = place(ch, x0=round(36 - (max(x for x, _ in ch) - min(x for x, _ in ch) + 1) / 2), y0=E('CH_Y', 55))
put('grCross', ('body', 'necklace', ch, {}))

# ---- găng nơ hồng: lấy chiếc trái màn hình, thu về cỡ găng cũ (8 × 10), theo bàn tay (mode hand) chỗ cũ, soi gương cho tay phải
gl = clean(quant(load('gloves'), F, (0, 70, 35, 120)), 3)
gl = max(comps(gl), key=len)
if not RAW: gl = shrink(gl, 'gloves', F, E('GL_W', 9))
gl = edge(gl)
gL = place(gl, x0=E('GL_XL', 16), y0=E('GL_Y', 86))
gR = place(mirror_x(gl), x1=71 - E('GL_XL', 16), y0=E('GL_Y', 86))
put('grGloves', ('hand', 'gloL', gL, {'side': 'L'}), ('hand', 'gloR', gR, {'side': 'R'}))

META = {
  'grRoseHeaddress': ('headband', 'item("Gothic rose headdress", "super", ["elegant"], ["party", "halloween"], {}, {'),
  'grDress': ('dress', 'item("Gothic rose lolita dress", "super", ["elegant", "cute"], ["party", "halloween"], {}, {'),
  'grCapelet': ('back', 'item("Rose lace capelet", "super", ["elegant"], ["party", "halloween"], {}, {'),
  'grCross': ('necklace', 'item("Ruby cross necklace", "rare", ["elegant"], ["party", "date"], {}, {'),
  'grCrossDrops': ('earrings', 'item("Gold cross drops", "rare", ["elegant"], ["party", "date"], {}, {'),
  'grGloves': ('bracelet', 'item("Rose bow gloves", "rare", ["elegant", "cute"], ["party", "halloween"], { crop: [8, 72, 56, 32] }, {'),
  'grLaceSocks': ('socks', 'item("Rose lace stockings", "rare", ["cute", "elegant"], ["party", "date"], {}, {'),
  'grPlatforms': ('shoes', 'item("Cross bow platforms", "super", ["cute", "elegant"], ["party", "halloween"], {}, {'),
  'grHeartBag': ('bag', 'item("Rose heart bag", "super", ["cute", "elegant"], ["party", "date"], { crop: CROP }, {'),
  'grParasol': ('other', 'item("Black lace parasol", "super", ["elegant"], ["party", "halloween"], { hold: { arm: [[28, 54], [26, 67.2], [24.7, 78.9]], hand: [24.7, 83.3] }, crop: CROP }, {'),
}
ORDER = ['grRoseHeaddress', 'grDress', 'grCapelet', 'grCross', 'grCrossDrops', 'grGloves', 'grLaceSocks', 'grPlatforms', 'grHeartBag', 'grParasol']
def bbox(parts):
    xs = [x for _, _, g, _ in parts for x, _ in g]; ys = [y for _, _, g, _ in parts for _, y in g]
    return min(xs), min(ys), max(xs), max(ys)
def write():
    old = open(OUT).read(); head = old[:old.index('export const headband = {')]
    head = re.sub(r"// Chân váy, áo choàng, băng đô hoa qua.*?\n// Dựng lại bằng thiet-ke/pixel-hoa/thu-gothic/dung.py[^\n]*\n",
        '// 10 món vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/gothic.png (đồ mặc sẵn trên người xám), sinh bằng thiet-ke/pixel-hoa/thu-gothic-2/dung.py:\n// sửa ở đó rồi chạy lại, đừng sửa tay phần món. Kiểu tóc riêng (grWaves, đồ cài nơ) vẽ tay, dung.py giữ nguyên.\n', head, flags=re.S)
    L = []
    for k in ORDER:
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
        parts = ITEMS[k]; x0, y0, x1, y1 = bbox([p for p in parts if p[0] != 'arm'] or parts); print(f'  {k}: x {x0}–{x1}, y {y0}–{y1}')
write()
