#!/usr/bin/env python3
# Dựng set Special Limited "Gothic Rose" (tờ 75) cho Fashionista, 10/12/2026.
# Chân váy, áo choàng, băng đô hoa: lấy lưới từ don.py + ep-mau.py (thư mục D), dọn, nửa trái + soi gương.
# Áo (thân + tay áo), tất, giày, găng, túi, dây chuyền, khuyên, ô, đồ cài tóc: vẽ tay ở dưới.
#   python3 dung.py <thư mục chứa skirt.json cape.json head.json>
# skirt.json, cape.json, head.json để sẵn cạnh file này. Chân váy: ảnh cắt kéo dài phần dưới cạp 1,3 lần rồi don.py --vat 44; áo choàng --vat 40; băng đô --vat 46; ép màu --vien --ho wine,noir,cream,gold,rose.
# Ghi thẳng games/fashionista/do/set/gothic-rose.js.
import json, sys, os
D = (sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))) + '/'
HERE = os.path.dirname(os.path.abspath(__file__))
PAL = json.load(open(HERE + '/bang.json'))
CH = {'noir': 'AabBcC', 'wine': 'WwxXyY', 'cream': 'KklLoO', 'gold': 'zugGjJ', 'rose': 'RrsStT', 'leaf': 'EefFiI'}
KEY = {c: f + str(i) for f, s in CH.items() for i, c in enumerate(s)}
REV = {v: k for k, v in KEY.items()}
# bản song song "trắng hồng" (Clair 10/12: khác hẳn Noir Rouge, gợi ý trắng hồng); vàng, lá giữ nguyên
ALT = {
  'noir':  ["#a46a86", "#c98aa6", "#e4b0c6", "#f6d4e2", "#fde8f0", "#fff6fa"],
  'wine':  ["#8e2c58", "#c2457a", "#e46a98", "#f592b4", "#ffb8cf", "#ffe0ea"],
  'cream': ["#a08a96", "#cdb8c2", "#ece0e6", "#fffafc", "#ffffff", "#ffffff"],
  'rose':  ["#7a1c48", "#b02c64", "#dc4c86", "#f070a2", "#ff9cc0", "#ffd6e6"],
}

def load(n):
    d = json.load(open(D + n + '.json')); H = len(d['rows']); W = max(map(len, d['rows']))
    g = [[None] * W for _ in range(H)]
    for y, r in enumerate(d['rows']):
        for x, c in enumerate(r):
            if c != ' ': k = d['key'][c]; g[y][x] = (k[:-1], int(k[-1]))
    return g
def rows(g): return [''.join(REV[v[0] + str(v[1])] if v else ' ' for v in r).rstrip() for r in g]
def half(g, at_x): return [r[:36 - at_x] for r in g]
def edge(g):
    H = len(g); out = [r[:] for r in g]
    for y in range(H):
        for x in range(len(g[y])):
            if g[y][x] and any(not (0 <= y + a < H and 0 <= x + b < len(g[y + a])) or not g[y + a][x + b] for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                if x == len(g[y]) - 1 and all(0 <= y + a < H and x - 1 < len(g[y + a]) and g[y + a][x - 1] for a in (0,)):   # cột giữa (soi gương) không coi là mép
                    if (0 <= y - 1 and g[y - 1][x]) and (y + 1 < H and x < len(g[y + 1]) and g[y + 1][x]): continue
                out[y][x] = (g[y][x][0], 0)
    return out
def drop_small(g, minsz=6):
    H = len(g); seen = set()
    for y in range(H):
        for x in range(len(g[y])):
            if g[y][x] and (y, x) not in seen:
                st = [(y, x)]; seen.add((y, x)); c = []
                while st:
                    a, b = st.pop(); c.append((a, b))
                    for dy in (-1, 0, 1):
                        for dx in (-1, 0, 1):
                            p = (a + dy, b + dx)
                            if 0 <= p[0] < H and 0 <= p[1] < len(g[p[0]]) and g[p[0]][p[1]] and p not in seen: seen.add(p); st.append(p)
                if len(c) < minsz:
                    for a, b in c: g[a][b] = None
    return g
def pad(g, w):
    for r in g: r += [None] * (w - len(r))
    return g
def put(g, x, y, v):
    while len(g) <= y: g.append([])
    pad([g[y]], x + 1); g[y][x] = v

G = {}
# ---------- chân váy (gộp váy lót: thêm một tầng bèo kem dưới gấu) ----------
SX, SY = 14, 72
sk = half(load('skirt'), SX)
sk = drop_small(sk)
W0 = 36 - SX
pad(sk, W0)
# bỏ hàng trống cuối
while sk and not any(sk[-1]): sk.pop()
# đầm liền (Clair 10/12): bỏ cạp váy 4 hàng đầu để thân áo chảy liền xuống chân váy; bỏ hàng gấu lưa thưa cuối (tạo khe hở trên tầng bèo)
sk = sk[4:]; SY += 4
while sk and sum(1 for v in sk[-1] if v) < 8: sk.pop()
# chữ thập vàng giữa thân váy (cột 34-35, soi gương ra 36-37)
cx = 35 - SX
for dy, dx in [(9, 0), (10, 0), (11, -1), (11, 0), (12, 0), (13, 0), (14, 0)]:
    put(sk, cx + dx, dy, ('gold', 3 if dx == 0 else 4))
put(sk, cx - 1, 11, ('gold', 4)); put(sk, cx - 2, 11, ('gold', 2))
sk = edge(sk)
# hàng đầu chân váy nối thẳng vào thân áo: không kẻ viền ngang ở eo
xs = [x for x, v in enumerate(sk[0]) if v]
for x in xs[1:]: sk[0][x] = sk[1][x] if x < len(sk[1]) and sk[1][x] else ('noir', 2)
# tầng váy lót (gộp từ món Petticoat của tờ): 2 hàng bèo kem nhô dưới gấu, hàng cuối răng cưa
for k in range(2):
    row = [None] * W0
    for x in range(1 + k, W0):
        if k == 0: row[x] = ('cream', 0) if x == 1 else ('cream', 3 if x % 3 else 2)
        else: row[x] = None if x % 3 == 1 else ('cream', 1 if x % 3 == 2 else 0)
    sk.append(row)

# ---------- đầm liền: lấy thẳng từ ảnh mặc cả set (ô Full Set của tờ 75), Clair 10/12 ----------
# dress_src.png: nửa trái đầm trên ma-nơ-canh (x 488–636, y 203–398 của tờ), tóc + tay áo xoá bằng đa giác, nền xanh lá;
# don.py --rong 36 --cao 58 --mau 16; ep-mau.py --ho wine,noir,cream,gold,rose (không --vien, viền làm ở đây để cột giữa không thành vạch).
DX, DY = 0, 56
dr = drop_small(load('dress'))
pad(dr, 36)
# thân áo trên ma-nơ-canh hẹp hơn ngực Lina (lộ da dưới nách): nới mép trái thân tới x 25 từ vai xuống eo, tô đen mận
for r in range(3, 26):
    xs = [x for x in range(36) if dr[r][x]]
    if not xs: continue
    for x in range(25, xs[0]): dr[r][x] = ('noir', 4 if x == 26 else 3)
dr = edge(dr)
G['dress'] = (DX, DY, rows(dr))
# ---------- áo choàng ngắn (đè trước vai, nơ ở cổ) ----------
CX, CY = 17, 57
cp = half(load('cape'), CX)
cp = drop_small(cp)
# bỏ phần cổ áo nhô lên trên vai (không che cổ, cằm)
for y in range(0, 3):
    for x in range(len(cp[y])):
        if CX + x >= 30: cp[y][x] = None
cp = edge(cp)

# ---------- băng đô hoa hồng ----------
HX, HY = 13, 5
hd = half(load('head'), HX)
hd = drop_small(hd, 8)
hd = edge(hd)

G.update({
 'skirt': (SX, SY, rows(sk)),
 'cape': (CX, CY, rows(cp)),
 'head': (HX, HY, rows(hd)),
})

# ---------- vẽ tay ----------
# áo: thân (nửa trái, soi gương) — áo nền đen mận, cổ bèo kem, nẹp giữa đỏ rượu, nơ đỏ to ở ngực
TOP = (25, 56, [
  "        KKK",
  "      KKlLo",
  "    aKklLLO",
  "  aabKkLLoS",
  " abBBaKLLsR",
  "abBBBbaKkWw",
  "abBBBBbaWyX",
  " aBBBBWWyXX",
  " abBBWyYXXw",
  " abBBWyXXwR",
  "  abBWxXXwR",
  "  abBbWxwXw",
  "   abBbWwxX",
  "  aabBbbaWx",
  "  aabBBbaWx",
  "  aabBBbaWX",
  "  aabBBbaWx",
  "  aabbBbaWX",
  "  aabbbbaWx",
  "  aabbbbaWx",
])
# tay áo: vai phồng đen mận, ống bó, bèo kem loe ở cổ tay có viền đỏ (dựng theo xương tay ARM0: vai 28,54 · khuỷu 22.5,71 · cổ tay 21,86)
def sleeve():
    AX, AY = 12, 57
    pts = [(28, 54), (22.5, 71), (21, 86)]
    def cx(y):
        if y <= 71: t = (y - 54) / 17; return 28 + (22.5 - 28) * t
        t = (y - 71) / 15; return 22.5 + (21 - 22.5) * t
    out = []
    for y in range(57, 88):
        c = cx(min(y, 86))
        if y < 68: hw, fam = 4.6 + (1.2 if 59 <= y <= 65 else 0), 'noir'
        elif y < 77: hw, fam = 3.6, 'noir'
        else: hw, fam = 3.6 + (y - 77) * 0.25, 'cream'
        if y >= 86: hw = 3.6 + (86 - 77) * 0.25
        xl, xr = int(round(c - hw)), int(round(c + hw))
        row = {}
        for x in range(xl, xr + 1):
            if x == xl or x == xr: t = 0
            elif x == xl + 1: t = 4
            elif x >= xr - 1: t = 1
            elif x >= xr - 2: t = 2
            else: t = 3
            row[x] = (fam, t)
        if fam == 'noir' and y in (61, 62):            # nếp phồng vai
            for x in range(xl + 2, xr - 1, 3): row[x] = ('noir', 2)
        if y == 77:                                    # viền đỏ trên bèo
            row = {x: ('wine', 0 if x in (xl, xr) else 2) for x in range(xl, xr + 1)}
        if y == 78:
            row = {x: ('wine', 0 if x in (xl, xr) else (4 if x == xl + 1 else 3)) for x in range(xl, xr + 1)}
        if y in (81, 84):                              # nếp bèo
            for x in range(xl + 2, xr - 1, 3): row[x] = ('cream', 2)
        if y == 87:
            row = {x: ('cream', 0) for x in range(xl, xr + 1) if (x - xl) % 3 != 2}
        if y < 59:                                     # đầu vai bo tròn
            row = {x: v for x, v in row.items() if abs(x - c) <= hw - (59 - y) * 1.5}
            if row: k = sorted(row); row[k[0]] = ('noir', 0); row[k[-1]] = ('noir', 0)
        out.append(row)
    W = max(max(r) for r in out if r) - AX + 1
    rs = []
    for r in out:
        s = [' '] * W
        for x, v in r.items():
            if x - AX >= 0: s[x - AX] = REV[v[0] + str(v[1])]
        rs.append(''.join(s).rstrip())
    return (AX, 57, rs)
SLEEVE = sleeve()

NECK = (32, 55, [   # dây chuyền hạt vàng nằm trên cổ, mặt thánh giá nhỏ có hồng ngọc
  "z",
  " u",
  "  u",
  "   z",
  "  zj",
  "   S",
  "   g",
  "   z",
])
EAR = (13, 44, [    # khuyên thánh giá vàng + giọt hồng đỏ
  " zz",
  "zjGz",
  " zz",
  " zg",
  "zjGgz",
  " zgz",
  " zgz",
  " rSr",
  " rsr",
  "  r",
])
GLOVE = [           # găng ngắn đen mận, bèo kem cổ găng, nơ đỏ có thánh giá (ô Vòng tay)
  " KoLKLoK",
  "KoLlLLlK",
  "WyXwWXyW",
  "WXwRSwXW",
  "aWwzjWwa",
  "abBzGBba",
  "abBBBBba",
  " abBBba",
  " abbbba",
  "  aaaa",
]
SOCKS = (26, 100, [ # tất dài kem họa tiết ren, bèo kem + nơ đỏ dưới gối
  " KoLLLkK ",
  "KoLlLlLkK",
  "WyXWWXwW ",
  " WXRSXW  ",
  "  WwWw   ",
  " KoLLlkK ",
  " KLlLLlK ",
  " KLLlLkK ",
  " KlLLLlK ",
  " KLLLLkK ",
  " KLlLLlK ",
  " KlLLLkK ",
  " KLLlLlK ",
  " KLlLLkK ",
  " KLLLLlK ",
  " KlLlLkK ",
  " KLLLLlK ",
  " KLlLLkK ",
  " KlLLLlK ",
  " KLLlLkK ",
  " KLLLLlK ",
  " KlLlLkK ",
])
SHOES = (25, 123, [ # giày đế xuồng đen mận, quai ngang, nơ đỏ + thánh giá vàng
  "  abBBba  ",
  " aBcBBBba ",
  " aWyXXwWa ",
  "aBcBBBBbba",
  "aBWXzwXWba",
  "aBcWzjWBba",
  "aBBBzGBbba",
  "aBBBBBBbba",
  "abbbbbbbba",
  "aWWWWWWWWa",
  "aAAAAAAAAa",
  "aAbbbbbbAa",
  " aaaaaaaa ",
])
BAG = (5, 80, [     # túi trái tim đen mận, hoa hồng đỏ, viền vàng, quai hạt
  "    zjz zjz",
  "   z       z",
  "  j         j",
  "  z         z",
  "  j  aa aa  j",
  " zgabBBaBBbagz",
  " zabBBRRrBBbaz",
  "  aBBRtSSrBba",
  "  aBBSsRSrBba",
  "  aBgRSSrrgba",
  "  abBgrrrgBba",
  "   abBgggBba",
  "    abBgBba",
  "     abgba",
  "      aba",
  "       a",
])
# ô ren đen mận: tán sau đầu phía bên phải màn hình (vẽ sau tóc), cán thẳng từ tay phải lên + nơ đỏ, vẽ trước tóc
PARA_CANOPY = (40, 0, [
  "                  zz",
  "            aaaaaaaaaaaa",
  "        aaaBBBBBBBBBBbbbaa",
  "     aaaBBcBBBBBWBBBBBbbbbba",
  "   aaBcBBBBBBBBBWBBBBBBbbbbba",
  "  aBcBBBBBWBBBBBWBBBBBWBbbbba",
  " aBcBBBBBBWBBBBBWBBBBBWBBbbbba",
  "aWWWWWWWWWWWWWWWWWWWWWWWWWWWWa",
  "KoLKoLKoLKoLKoLKoLKoLKoLKoLKoL",
  " K  K  K  K  K  K  K  K  K  K",
])
def shaft():
    x0, y0, x1, y1 = 51, 91, 58, 9
    r = {}
    for y in range(y1, y0 + 1):
        x = round(x0 + (x1 - x0) * (y0 - y) / (y0 - y1))
        r[y] = {x: 'u' if y % 2 else 'z'}
    for y, xs in ((80, "WyX"), (81, "WXw"), (82, "W W")):   # nơ đỏ trên cán, gần tay
        x = min(r[y]) - 1
        r[y] = {x + i: c for i, c in enumerate(xs) if c != ' '}
    X0 = min(min(v) for v in r.values()); Y0 = min(r)
    rows = []
    for y in range(Y0, y0 + 1):
        s = [' '] * 8
        for x, c in r[y].items(): s[x - X0] = c
        rows.append(''.join(s).rstrip())
    return (X0, Y0, rows)
PARA_SHAFT = shaft()
# đồ cài tóc: nơ đỏ rượu hai bên đầu, đuôi nơ rủ dọc tóc, cuối đuôi treo thánh giá vàng
DECO = (5, 22, [
  " WW     WW",
  "WyxW   WxXW",
  "WyXxW WxXwW",
  "WyXXwRwXXwW",
  "WxXXrSrXXwW",
  "WxXwWrWwXwW",
  " WWW WxW WW",
  "     WxW",
  "     WXw",
  "     WxW",
  "    WXw",
  "    WxW",
  "    WXw",
  "    WxW",
  "     u",
  "    zjz",
  "   zjGgz",
  "    zGz",
  "    zgz",
  "     z",
])

def grid_js(g, mirror=True, rows_override=None):
    x, y, r = g
    body = '\n'.join('      "%s",' % row for row in r)
    return '{ at: [%d, %d]%s, rows: [\n%s\n    ] }' % (x, y, ', mirror: true' if mirror else '', body)

used = set(c for g in list(G.values()) + [TOP, SLEEVE, NECK, EAR, SOCKS, SHOES, BAG, PARA_CANOPY, PARA_SHAFT, DECO] for row in g[2] for c in row if c != ' ')
used |= set(c for row in GLOVE for c in row if c != ' ')
for c in used:
    if c not in KEY: raise SystemExit('ký tự lạ: ' + c)
fams = [f for f in CH if any(KEY[c].startswith(f) for c in used)]

o = ['// Set gacha ĐẶC BIỆT "Gothic Rose" (tờ 75: tham-khao/lo-trinh/75-set-gothic-rose.jpg). Không phải 8 set thường niên.',
'// Chân váy, áo choàng, băng đô hoa qua dây chuyền thiet-ke/pixel-hoa/ rồi chỉnh tay; còn lại vẽ tay từng điểm ảnh (do/pixel.js).',
'// Dựng lại bằng thiet-ke/pixel-hoa/thu-gothic/dung.py (file này do máy ghi, sửa tay thì sửa cả ở đó).',
'// Clair chốt 10/12: bỏ váy lót (gộp thành tầng bèo dưới chân váy) → áo + chân váy gộp thành đầm liền (Clair 10/12) → 10 món + tóc; găng ngắn nằm ở ô Vòng tay (ô Khác đã có ô che); tóc bạc.',
'import { pixelItem } from "../pixel.js";', 'import { tag } from "../../the.js";',
'import { hair as HAIR, wavyFront } from "../toc.js";', '',
'// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
for f in fams: o.append('  %s: [%s],' % (f, ', '.join('"%s"' % h for h in PAL[f])))
o += ['};', 'const KEY = {']
for f in fams: o.append('  ' + ', '.join('%s: "%s"' % (c, v) for c, v in KEY.items() if v[:-1] == f) + ',')
o += ['};',
'// bản song song "trắng hồng" (Clair 10/12: khác hẳn Noir Rouge): thay các họ màu dưới đây, vàng và lá giữ nguyên. Wren đổi một cái sang bản này.',
'const ALT = {']
for f, v in ALT.items(): o.append('  %s: [%s],' % (f, ', '.join('"%s"' % h for h in v)))
o += ['};',
'const ALT_COLS = (p) => Object.assign([], { alt: !!p });',
'const T = (rarity, styles, themes) => tag(rarity, ["fantasy", "vintage", ...styles], themes);',
'const SET = { set: "gothic" };',
'const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: T(rarity, styles, themes), ...pixelItem({ pal: PAL, alt: ALT, key: KEY, ...def }) });',
'',
'// Kiểu tóc riêng của set: dáng Wavy Long, mái thưa rủ thẳng; đồ cài là nơ đỏ rượu hai bên đầu có đuôi treo thánh giá vàng.',
'const GR_BANGS = [',
'  [[[36, 10], [33.5, 18], [32.5, 29]], 4.6, 0.7], [[[36, 10], [38.5, 18], [39.5, 29]], 4.6, 0.7],',
'  [[[31, 11], [27.5, 19], [26.5, 30]], 4.8, 0.7], [[[41, 11], [44.5, 19], [45.5, 30]], 4.8, 0.7],',
'  [[[26, 13], [22.5, 22], [21.5, 33]], 4.2, 0.6], [[[46, 13], [49.5, 22], [50.5, 33]], 4.2, 0.6],',
'];',
'const grDeco = pixelItem({ pal: PAL, alt: ALT, key: KEY, parts: [',
'  { mode: "body", group: "deco", grid: %s },' % grid_js(DECO),
'] });',
'export const hair = {',
'  // tóc Limited luôn vẽ màu riêng của set (Clair 10/12: bạc), không theo màu tóc Lina, không nhuộm ở Lumi Curl',
'  grWaves: { name: "Gothic rose waves", ...SET, hairColor: "#c9cdd8", hairAlt: "#f2d6a8", tags: tag("super", ["fantasy", "elegant", "vintage"], ["party", "halloween"]),',
'    ties: HAIR.wavyLong.ties, back: HAIR.wavyLong.back, front: wavyFront(GR_BANGS), deco: (cv, p) => grDeco.draw(cv, ALT_COLS(p)) },',
'};', '']

def part(mode, grp, g, mirror=True, when=None, side=None):
    return '    { mode: "%s"%s%s, group: "%s", grid: %s },' % (mode, ', when: "%s"' % when if when else '', ', side: "%s"' % side if side else '', grp, grid_js(g, mirror))
def itm(slot, id, name, rar, st, th, extra, parts, recolor=None):
    s = '  %s: item("%s", "%s", %s, %s, %s, { %sparts: [' % (id, name, rar, json.dumps(st).replace('","', '", "'), json.dumps(th).replace('","', '", "'), extra, ('recolor: %s, ' % json.dumps(recolor).replace('","', '", "')) if recolor else '')
    return [s] + parts + ['  ] }),']
SL = []
def slot(name, lines): SL.append(('export const %s = {' % name, lines))
slot('headband', itm('headband', 'grRoseHeaddress', 'Gothic rose headdress', 'super', ['elegant'], ['party', 'halloween'], '{}', [part('body', 'hat', G['head'])]))
# Clair 10/12: áo + chân váy rời nhìn kì, gộp thành một đầm liền (ô Váy liền): thân áo, tay áo, chân váy chung một món
# Clair 10/12: đầm liền dựng lại từ ảnh mặc cả set (bản ghép áo + chân váy từ hai ô món rời nhìn kì); tay áo vẽ theo xương tay để đi, vẫy không rời
slot('dress', itm('dress', 'grDress', 'Gothic rose lolita dress', 'super', ['elegant', 'cute'], ['party', 'halloween'], '{}', ['    { mode: "body", group: "dress", underArm: true, grid: %s },' % grid_js(G['dress']), part('arm', 'sleeve', SLEEVE, False)]))
slot('back', itm('back', 'grCapelet', 'Rose lace capelet', 'super', ['elegant'], ['party', 'halloween'], '{}', [part('body', 'cape', G['cape'])]))
slot('necklace', itm('necklace', 'grCross', 'Ruby cross necklace', 'rare', ['elegant'], ['party', 'date'], '{}', [part('body', 'necklace', NECK)]))
slot('earrings', itm('earrings', 'grCrossDrops', 'Gold cross drops', 'rare', ['elegant'], ['party', 'date'], '{}', [part('body', 'earrings', EAR)]))
glove_r = (47, 86, [''.join(reversed(r.ljust(8))).rstrip() for r in GLOVE])
slot('bracelet', itm('bracelet', 'grGloves', 'Rose bow gloves', 'rare', ['elegant', 'cute'], ['party', 'halloween'], '{ crop: [8, 72, 56, 32] }',
     ['    { mode: "hand", side: "L", group: "gloL", grid: %s },' % grid_js((17, 86, GLOVE), False),
      '    { mode: "hand", side: "R", group: "gloR", grid: %s },' % grid_js(glove_r, False)]))
slot('socks', itm('socks', 'grLaceSocks', 'Rose lace stockings', 'rare', ['cute', 'elegant'], ['party', 'date'], '{}', [part('body', 'socks', SOCKS)]))
slot('shoes', itm('shoes', 'grPlatforms', 'Cross bow platforms', 'super', ['cute', 'elegant'], ['party', 'halloween'], '{}', [part('body', 'shoes', SHOES)]))
slot('bag', itm('bag', 'grHeartBag', 'Rose heart bag', 'super', ['cute', 'elegant'], ['party', 'date'], '{ crop: [0, 68, 32, 32] }', [part('body', 'bag', BAG, False)]))
slot('other', itm('other', 'grParasol', 'Black lace parasol', 'super', ['elegant'], ['party', 'halloween'], '{ crop: [34, 0, 38, 44] }',
     [part('hand', 'para', PARA_CANOPY, False, 'back', 'R'), part('hand', 'paraH', PARA_SHAFT, False, 'afterHair', 'R')]))
for head, lines in SL: o += [head] + lines + ['};', '']
out = os.path.join(HERE, '../../../games/fashionista/do/set/gothic-rose.js')
open(out, 'w').write('\n'.join(o))
print('ghi', os.path.normpath(out))
