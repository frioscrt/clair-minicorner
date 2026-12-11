#!/usr/bin/env python3
# Vẽ lại set Virtual Realm từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/virtual.png, đồ mặc sẵn trên người xám).
#   python3 cat-virtual.py -> cut/*.png
#   python3 dung.py        -> ghi games/fashionista/do/set/virtual-realm.js (giữ mã món, tên, nhãn, bảng màu, ALT, kiểu tóc riêng vrTwin)
# Hàm chung ở lib.py (chép từ thu-gala-2/dung.py). Khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa). Đo: node do.mjs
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
    """11/12 Clair: giày to, lệch chân -> lấy chiếc trái, ép về rộng w, đặt mép trái x0 (chân Lina), soi gương sang chân phải"""
    l = {p: v for p, v in g.items() if p[0] <= 35}
    xs = [x for x, _ in l]; l = scale_x(l, w / (max(xs) - min(xs) + 1))
    l = place(l, x0=x0); return {**l, **mirror_x(l)}
F = ['snow', 'oai', 'dusk', 'troi', 'hongnhat']

# ---- tai nghe tai mèo: tờ ôm đầu trọc (nhỏ hơn tóc Lina, chụp tai rơi xuống má) -> nén dọc về PH_TOP..PH_BOT để chụp tai nằm ngang mắt trở lên
ph = big(clean(quant(load('phones'), F, (0, 0, 71, 60)), 4), 30)
if not RAW: ph = squash(ph, E('PH_TOP', 1), E('PH_BOT', 37))
if E('PH_W', 0): ph = shrink(ph, 'phones', F, E('PH_W', 0))
xs = [x for x, _ in ph]; ph = shift(ph, round(35.5 - (min(xs) + max(xs)) / 2), 0)
put('vrCatPhones', ('body', 'hat', edge(ph), {}))

# ---- áo phao: thân giữ mép trên JK_TOP (không che cằm, cổ) và gấu như cũ 85; tay áo (x <= JK_X từ hàng 59) sang tay
jk = big(clean(quant(load('jacket'), F, (0, 40, 71, 100)), 4), 30)
if not RAW: jk = squash(jk, E('JK_TOP', 56), E('JK_HEM', 88))
jk = edge(jk)
b, a = split(jk, E('JK_X', 25), 71 - E('JK_X', 25), E('JK_Y0', 59))
# tay áo phao: tay người xám trên tờ dang rộng, tay phồng cắt thẳng thì gập tay (chống hông, ôm má) chỉ còn vệt (đã thử).
# Vẽ thẳng ống tay phồng theo xương tay trong khung tay cũ ARM0 (cách tay phồng Gala) + part real: true để bám đường cong tay thật mọi dáng.
# Màu như tờ: phao trắng ánh tím, đường chần ngang, mảng hologram hồng/xanh, bo tay tím sẫm.
def puffer_arm():
    sm = lambda u: u * u * (3 - 2 * u)
    L0 = math.dist(REST[0], REST[1]); L1 = math.dist(REST[1], REST[2]); LT = L0 + L1
    g = {}
    for si in range(-40, 1001):
        u = si / 1000 * LT                       # quãng dọc tay từ vai
        if u < 0: seg, t = 0, u / L0
        elif u < L0: seg, t = 0, u / L0
        else: seg, t = 1, (u - L0) / L1
        uu = max(0, u) / LT                      # 0 vai -> 1 cổ tay
        cuff = uu > E('JC_T', 86) / 100
        if uu > E('JE_T', 100) / 100: continue
        hw = (E('JW', 38) / 10 + .9 * math.sin(math.pi * min(1, uu / .86))) if not cuff else E('JCW', 30) / 10
        if uu < .06: hw *= .6 + uu / .06 * .4    # vai thu lại
        for oi in range(-70, 71):
            off = oi / 10
            if abs(off) > hw: continue
            if cuff: c = ('dusk', 4 if off < -.8 else 3)
            else:
                c = ('snow', 5 if off < -hw * .45 else 4 if off < hw * .15 else 3 if off < hw * .6 else 2)
                if (u % E('JQ', 45) / 10) < .6 and abs(off) < hw - .8: c = ('snow', 2)      # đường chần
                if .28 < uu < .42 and -.5 < off < hw - 1: c = ('hongnhat', 3 if off < 1.5 else 2)   # mảng hologram bắp tay
                if .62 < uu < .72 and -hw + 1 < off < .5: c = ('troi', 3)
            bb = (seg, t, off)
            o = from_bone(bb, ARM0); r = from_bone(bb, REST); w = sm(max(0, min(1, t))) if seg == 0 else 1
            X, Y = lina(r[0] + (o[0] - r[0]) * w, r[1] + (o[1] - r[1]) * w)
            g.setdefault((int(X), int(Y)), c)
    return edge(g)
if E('PUFF', 1): a = puffer_arm()
else: a = edge(a)
put('vrJacket', ('body', 'top', b, {}), ('arm', 'sleeve', a, {'real': True} if E('PUFF', 1) else {}))

# ---- chân váy: cũ 74–106
sk = big(clean(quant(load('skirt'), F, (0, 60, 71, 120)), 4), 30)
# 11/12 Clair: "váy chưa giống mẫu" -> nén 73–112 về 74–106 làm dẹp thắt lưng có khoá và vạt hologram xoè ngang. Nay giữ nguyên tỉ lệ tờ
# (SK_HEM = đáy vạt hologram; thân váy xếp ly giữa tự ra gấu ≈ 101, vẫn trên gấu cũ 106), chỉ dời mép trên về 74.
if not RAW: sk = squash(sk, E('SK_TOP', 74), E('SK_HEM', 113))
# 11/12 Clair: "váy to quá, nhìn bị béo" -> ép ngang nhẹ quanh giữa người (SK_K %)
sk = scale_x(sk, E('SK_K', 82) / 100, 36)
put('vrSkirt', ('body', 'skirt', edge(sk), {}))

# ---- cánh: sau người, đè lên tóc sau (overHairBack) như cũ, mép trên WI_TOP
wi = big(clean(quant(load('wings'), F, (0, 20, 71, 100)), 4), 30)
wi = place(wi, y0=E('WI_TOP', 32))
put('vrWings', ('body', 'wings', edge(wi), {'when': 'overHairBack'}))

# vệt trắng khe giữa hai chân trên tờ dính vào tất / giày -> bỏ cột 34–37
for _n in ('warmers', 'sneakers'):
    _s = load(_n).copy(); _s[:, 34:38, 3] = 0; Image.fromarray(_s, 'RGBA').save(f'{CUT}/{_n}-x.png')
# ---- tất ống: mép trên tờ đã gần cũ (cũ 104–121) -> cắt thẳng không nén, chỉ dời mép trên về WA_TOP, bỏ phần dưới giày (WA_BOT)
wa = big(clean(quant(load('warmers-x'), F, (0, 95, 71, 140)), 4), 10)
wa = place(wa, y0=E('WA_TOP', 104))
wa = {p: v for p, v in wa.items() if p[1] <= E('WA_BOT', 127)}
# 11/12 Clair: "giày lệch" -> chiếc phải trên tờ có khoá + bùa nhô ra mé ngoài, chiếc trái không -> lấy chiếc trái soi gương sang phải
def sym(g): l = {p: v for p, v in g.items() if p[0] <= 35}; return {**l, **mirror_x(l)}
if E('SYM', 1): wa = place(one_leg(wa, E('WA_W', 9), E('LEG_X', 25)), y0=E('WA_TOP', 104))
put('vrWarmers', ('body', 'socks', edge(wa), {}))
# ---- giày: cũ 121–135
sn = fit('sneakers-x', F, (0, 100, 71, 140), E('SN_TOP', 121), E('SN_BOT', 135)) if not RAW else clean(quant(load('sneakers-x'), F, (0, 100, 71, 140)), 4)
sn = big(sn, 10)
if E('SYM', 1): sn = one_leg(sn, E('SN_W', 10), E('LEG_X', 25))
put('vrSneakers', ('body', 'shoes', edge(sn), {}))

# ---- túi màn hình mèo: đeo chéo (tay rảnh để tạo dáng), dây từ vai phải màn hình xuống hông trái, đáy như cũ 93
bg_ = clean(quant(load('bag'), F, (30, 70, 71, 120)), 3)
bg_ = max([c for c in comps(bg_) if len(c) > 30], key=len)
if not RAW: bg_ = shrink(bg_, 'bag', F, E('BAG_W', 15))
bg_ = place(edge(bg_), x1=E('BAG_X1', 19), y1=E('BAG_BOT', 93))
ty = min(y for _, y in bg_); hx_ = round(centre(bg_)[0])
st = {}; n = max(abs(hx_ - 44), abs(ty - 57))
for i in range(n + 1):
    x = round(44 + (hx_ - 44) * i / n); y = round(57 + (ty - 57) * i / n)
    st[(x, y)] = ('troi', 3 if i % 3 else 4); st.setdefault((x - 1, y), ('troi', 0))
put('vrCatTV', ('body', 'bag', {**st, **bg_}, {}))

# ---- găng hở ngón: cổ găng phồng vẽ quanh cổ tay trong khung tay cũ ARM0 (part fore: bám cẳng tay mọi dáng, bài găng Snow),
# bàn găng (mu tay) theo bàn tay (mode hand) như cũ
def mitt_cuff():
    g = {}
    a_, b_ = ARM0[1], ARM0[2]; vx, vy = b_[0] - a_[0], b_[1] - a_[1]; L = (vx * vx + vy * vy) ** .5
    T0, T1, HW = E('MI_T0', 70) / 100, E('MI_T1', 100) / 100, E('MI_HW', 33) / 10
    for gy in range(66, 100):
        for gx in range(5, 36):
            p = unlina(gx + .5, gy + .5)
            t = ((p[0] - a_[0]) * vx + (p[1] - a_[1]) * vy) / L ** 2; off = ((p[0] - a_[0]) * -vy + (p[1] - a_[1]) * vx) / L
            if not (T0 <= t <= T1): continue
            hw = HW + .6 * math.sin(math.pi * (t - T0) / (T1 - T0))   # phồng giữa
            if abs(off) > hw: continue
            du = (t - T0) * L
            c = ('snow', 5 if off < -1 else 4 if off < 1 else 2)
            if du < 1.2: c = ('troi', 3 if off < 0 else 2)          # viền xanh mép trên
            if (t - T1) * L > -1.2: c = ('hongnhat', 3 if off < 0 else 2)   # viền hồng phát sáng ở cổ tay
            g[(gx, gy)] = c
    return edge(g, 'snow')
cu = mitt_cuff()
HAND = [
  " NNNNNN  ",
  "NwWMMMmN ",
  "NwMMMMmNN",
  "NwMMMNnMN",
  "NwMMMNmMN",
  "NqoQqQmN ",
  "NPQPQPpN ",
  " NMMMMN  ",
  "  NNNN   ",
]
inv = {c: (f, i) for f, s in KEYCH.items() for i, c in enumerate(s)}
hL = {(17 + x, 89 + y): inv[c] for y, r in enumerate(HAND) for x, c in enumerate(r) if c != ' '}
hR = {(46 + 8 - x, 89 + y): v for (x0, y), v in [((x - 17, y - 89), v) for (x, y), v in hL.items()] for x in [x0]}
parts = [('arm', None, cu, {'fore': True, 'when': 'onHand'})]
if E('MHAND', 1): parts += [('hand', 'gloL', hL, {'when': 'onHand', 'side': 'L'}), ('hand', 'gloR', hR, {'when': 'onHand', 'side': 'R'})]
put('vrGloves', *parts)

# ---- bông tai pha lê: chỗ cũ (x 12, y 40–51)
dr = big(clean(quant(load('drops'), F, (0, 35, 35, 75)), 2), 4)
dr = edge(shrink(dr, 'drops', F, None, E('DR_H', 12)))
dr = place(dr, x0=E('DR_X', 12), y0=E('DR_Y', 40))
put('vrCrystals', ('body', 'earrings', {**dr, **mirror_x(dr)}, {}))

# ---- vòng cổ: dây trên cổ (55–58), mặt pha lê nhỏ
ch = big(clean(quant(load('choker'), F, (20, 45, 52, 75)), 2), 3)
ch = edge(shrink(ch, 'choker', F, None, E('CH_H', 8)))
ch = place(ch, x0=round(36 - (max(x for x, _ in ch) - min(x for x, _ in ch) + 1) / 2), y0=E('CH_Y', 55))
put('vrChoker', ('body', 'necklace', ch, {}))

META = {
  'vrCatPhones': ('hat', 'item("Neon cat-ear headphones", "super", ["cute"], ["concert", "party"], {}, {'),
  'vrJacket': ('top', 'item("Holo puffer jacket", "super", ["street"], ["concert", "party"], {}, {'),
  'vrSkirt': ('skirt', 'item("Glitch ribbon skirt", "super", ["cute"], ["concert", "party"], {}, {'),
  'vrWings': ('back', 'item("Hologram wings", "super", ["cute"], ["concert", "party"], {}, {'),
  'vrChoker': ('necklace', 'item("Crystal byte choker", "rare", ["street", "cute"], ["concert", "party"], {}, {'),
  'vrCrystals': ('earrings', 'item("Pixel crystal drops", "rare", ["cute"], ["concert", "party"], {}, {'),
  'vrGloves': ('other', 'item("Glow-tip mitts", "rare", ["cute"], ["concert", "party"], { crop: [8, 72, 56, 32] }, {'),
  'vrWarmers': ('socks', 'item("Circuit leg warmers", "rare", ["cute"], ["concert", "party"], {}, {'),
  'vrSneakers': ('shoes', 'item("Pixel plus sneakers", "super", ["cute", "street"], ["concert", "party"], {}, {'),
  'vrCatTV': ('bag', 'item("Cat screen handbag", "super", ["cute"], ["concert", "party"], { crop: CROP }, {'),
}
def bbox(parts):
    xs = [x for _, _, g, _ in parts for x, _ in g]; ys = [y for _, _, g, _ in parts for _, y in g]
    return min(xs), min(ys), max(xs), max(ys)
def write():
    old = open(OUT).read(); head = old[:old.index('export const hat = {')]
    head = head.replace('// Áo khoác, chân váy, cánh, tai nghe tai mèo qua dây chuyền thiet-ke/pixel-hoa/ rồi chỉnh tay; món nhỏ vẽ tay từng điểm ảnh (do/pixel.js).\n',
        '// 10 món vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/virtual.png (đồ mặc sẵn trên người xám), sinh bằng thiet-ke/pixel-hoa/thu-virtual-2/dung.py:\n// sửa ở đó rồi chạy lại, đừng sửa tay phần món. Kiểu tóc riêng (vrTwin, đồ cài, vệt tóc) vẽ tay, dung.py giữ nguyên.\n')
    L = []
    for k, parts in ITEMS.items():
        slot, decl = META[k]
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
    for k, parts in ITEMS.items():
        x0, y0, x1, y1 = bbox([p for p in parts if p[0] != 'arm'] or parts); print(f'  {k}: x {x0}–{x1}, y {y0}–{y1}')
write()
