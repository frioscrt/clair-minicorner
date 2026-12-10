#!/usr/bin/env python3
# Dựng set Special Limited "Void Sentinel" (tờ 76, màu A xanh ngọc lam + bạc, tóc xanh đêm) cho Fashionista, 10/12/2026.
# Tỉ lệ lấy từ ảnh mặc cả set (ô Full Set của tờ): cổ áo y57, thắt lưng y77–79, vạt áo tới y87, chân váy trước tới y≈100,
# vạt hai bên tới y≈108, bốt tới gối, áo choàng dài chạm mắt cá (lộ dưới tóc). Ref nhoè, chi tiết nhỏ, nên mọi món vẽ bằng
# hình khối ở dưới (không chấm thẳng từ ảnh); lay.py chỉ để đo, so.
#   python3 dung.py      → ghi thẳng games/fashionista/do/set/void-sentinel.js
import json, os, math
HERE = os.path.dirname(os.path.abspath(__file__))
PAL = json.load(open(HERE + '/bang.json'))
# bản thử so cho Clair chọn (10/12): VS_A=1 sáng + lấp lánh hơn · VS_B=1 áo choàng đè tóc xoè sau vai · VS_TOC=1 tóc sáng + lọn xoăn to
VA, VB, VTOC = (os.environ.get(k) == '1' for k in ('VS_A', 'VS_B', 'VS_TOC'))
if VA: PAL['teal'] = ["#18404e", "#246072", "#2f8496", "#3aa2b0", "#6fd4dc", "#c4f4f6"]
CH = {'navy': 'AabBcC', 'teal': 'TtuUvV', 'silver': 'SsrRqQ', 'ice': 'KklLoO', 'aqua': 'GgjJhH'}
KEY = {c: f + str(i) for f, s in CH.items() for i, c in enumerate(s)}
REV = {v: k for k, v in KEY.items()}
# bản song song (Clair chốt 10/12): đen than + vàng kim, ngọc hổ phách, tóc vàng mật (mã màu theo phương án B trong prompt tờ 76)
ALT = {
  'teal':   ["#1a191b", "#2b2a2c", "#363538", "#3e3d40", "#545258", "#7a7880"],
  'navy':   ["#121113", "#1c1b1d", "#252426", "#2e2d30", "#3e3d42", "#5c5a60"],
  'silver': ["#7a5626", "#a87c36", "#c8a050", "#e9c27a", "#ffd86b", "#fff3c4"],
  'ice':    ["#a08a70", "#d2bfa4", "#efe2cc", "#fff6ea", "#fffaf2", "#ffffff"],
  'aqua':   ["#8a4a14", "#c46a20", "#e8842e", "#ff9f43", "#ffc88a", "#fff0d8"],
}

# ---------- khung vẽ: P[(x, y)] = (họ, sắc) ----------
def new(): return {}
def px(P, x, y, f, t): P[(int(x), int(y))] = (f, t)
def hline(P, y, x0, x1, f, t):
    for x in range(int(x0), int(x1) + 1): px(P, x, y, f, t)
def outline(P, mirror=True, skip=()):
    """mép ngoài thành sắc viền (0) của họ màu tại đó; mirror: cột 35 giáp cột 36 (soi gương) không phải mép"""
    out = dict(P)
    for (x, y), (f, t) in P.items():
        if f in skip: continue
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            q = (x + dx, y + dy)
            if mirror and q[0] == 36: q = (35, q[1])
            if q not in P: out[(x, y)] = (f, 0); break
    return out
def grid(P, at=None):
    xs = [x for x, _ in P]; ys = [y for _, y in P]
    x0, y0 = (at if at else (min(xs), min(ys)))
    rows = []
    for y in range(y0, max(ys) + 1):
        r = ''.join(REV[P[(x, y)][0] + str(P[(x, y)][1])] if (x, y) in P else ' ' for x in range(x0, max(xs) + 1))
        rows.append(r.rstrip())
    return (x0, y0, rows)
def from_rows(x0, y0, rows):
    P = {}
    for dy, r in enumerate(rows):
        for dx, c in enumerate(r):
            if c != ' ': P[(x0 + dx, y0 + dy)] = tuple((KEY[c][:-1], int(KEY[c][-1])))
    return P

# ================= ÁO KHOÁC (ô Áo) =================
# thân xanh đêm, hai vạt xanh ngọc hai bên, hai hàng khuy bạc, cổ lông trắng băng chữ V, ngọc xanh ở cổ,
# thắt lưng bạc có khoá ở eo, vạt dưới xoè tới hông có khoen bạc vuông.
def jacket():
    P = new()
    # thân y60–76: mép trái x29 (rộng hơn thân Lina một điểm)
    for y in range(60, 77):
        xl = 29 if y < 76 else 30
        for x in range(xl, 36):
            if x == xl + 1: t = ('teal', 4)
            elif x == xl + 2: t = ('teal', 2)
            elif x == xl + 3: t = ('navy', 4)
            elif x == 35: t = ('navy', 2)                 # đường giữa (nẹp) tối hơn
            else: t = ('navy', 3 if y > 62 else 4)
            px(P, x, y, *t)
    for y in (64, 67, 70, 73):                            # hai hàng khuy bạc (soi gương ra hàng kia)
        px(P, 33, y, 'silver', 4); px(P, 33, y + 1, 'silver', 1)
    return jacket_low(P)

def collar():
    # cổ lông trắng băng: ôm vai, chữ V ở giữa; vẽ sau tay áo để lông phủ lên đầu vai
    P = new()
    COL = {57: (29, 31), 58: (27, 32), 59: (25, 33), 60: (24, 32), 61: (24, 31), 62: (25, 30), 63: (26, 28)}
    for y, (a, b) in COL.items():
        for x in range(a, b + 1):
            t = 4 if (x + y) % 3 == 0 else 3
            if y >= 62 or x == b: t = 2
            if y == 57 or (y == 58 and x < 30): t = 5
            px(P, x, y, 'ice', t)
    P = outline(P)
    # ngọc hình thoi ở đáy chữ V (x34–37 sau soi gương)
    for (x, y, t) in [(35, 59, 0), (34, 60, 0), (35, 60, 4), (33, 61, 0), (34, 61, 3), (35, 61, 5), (34, 62, 0), (35, 62, 2), (35, 63, 0)]:
        px(P, x, y, 'aqua', t)
    return grid(P)

def jacket_low(P):
    # thắt lưng bạc y77–79 + khoá giữa
    for y in (77, 78, 79):
        for x in range(29, 36): px(P, x, y, 'silver', 3 if y == 77 else 2 if y == 79 else 3)
        px(P, 30, y, 'silver', 4)
    for (x, y) in [(31, 78), (31, 77)]: px(P, x, y, 'navy', 1)   # lỗ dây
    for y in range(76, 81):
        px(P, 33, y, 'silver', 4 if y < 78 else 3)
        px(P, 34, y, 'silver', 4 if y in (76, 80) else 1)
        px(P, 35, y, 'silver', 4 if y in (76, 80) else 1)
    px(P, 35, 78, 'aqua', 3)
    # vạt dưới y80–87 xoè ra hông, lót xanh ngọc ở gấu
    XL = {80: 28, 81: 28, 82: 27, 83: 27, 84: 26, 85: 26, 86: 25, 87: 25}
    for y, xl in XL.items():
        for x in range(xl, 36):
            if (x, y) in P: continue
            if y == 87: t = ('teal', 3 if x % 2 else 2)
            elif x == xl + 1: t = ('navy', 4)
            elif x == 35: t = ('navy', 2)
            else: t = ('navy', 3 if y < 85 else 2)
            px(P, x, y, *t)
    # khoen bạc vuông trên vạt
    for (x, y) in [(28, 82), (29, 82), (30, 82), (28, 83), (30, 83), (28, 84), (29, 84), (30, 84)]:
        px(P, x, y, 'silver', 4 if y == 82 else 3)
    px(P, 29, 83, 'navy', 1); px(P, 29, 85, 'silver', 1)
    P = outline(P)
    return grid(P)

# tay áo: vai phồng xanh đêm, đai bạc có ngọc trên khuỷu, từ khuỷu loe thành bèo trắng băng rủ quá cổ tay, lót xanh đêm ở mép
def sleeve():
    AX = 11
    def cx(y):
        if y <= 71: t = (y - 54) / 17; return 28 + (22.5 - 28) * t
        t = (y - 71) / 15; return 22.5 + (21 - 22.5) * t
    out = []
    for y in range(57, 91):
        c = cx(min(y, 86))
        if y < 69: hw, fam = 3.4 + (0.8 if 59 <= y <= 64 else 0), 'navy'
        else: hw, fam = 3.0 + (y - 69) * 0.14 + (0.9 if y >= 79 else 0), 'ice'
        xl, xr = int(round(c - hw)), min(int(round(c + hw)), 29)
        row = {}
        for x in range(xl, xr + 1):
            if x == xl or x == xr: t = 0
            elif x == xl + 1: t = 4
            elif x >= xr - 1: t = 2
            else: t = 3
            row[x] = (fam, t)
        if fam == 'navy' and y in (61, 62):                 # nếp phồng vai, ánh xanh ngọc
            for x in range(xl + 2, xr - 1, 3): row[x] = ('teal', 3)
        if y in (66, 67):                                   # đai bạc trên khuỷu, ngọc giữa
            row = {x: ('silver', 0 if x in (xl, xr) else (4 if y == 66 else 2)) for x in range(xl, xr + 1)}
            if y == 66: row[int(round(c))] = ('aqua', 4)
            if y == 67: row[int(round(c))] = ('aqua', 2)
        if fam == 'ice' and y > 69:                         # nếp bèo dọc xanh băng nhạt
            for x in range(xl + 3, xr - 1, 3): row[x] = ('ice', 2)
        if y == 78:                                         # mép tầng bèo trên
            row = {x: ('ice', 0 if x in (xl, xr) else 1) for x in range(xl, xr + 1)}
        if y == 69:                                         # mép bèo dưới đai
            row = {x: ('ice', 0 if x in (xl, xr) else 4) for x in range(xl, xr + 1)}
        if y == 88: row = {x: ('navy', 0 if x in (xl, xr) else 2) for x in range(xl, xr + 1)}   # lót xanh đêm
        if VA and y == 87: row = {x: ('aqua', 0 if x in (xl, xr) else 3) for x in range(xl, xr + 1)}   # viền ngọc mép bèo
        if VA and fam == 'ice' and y in (72, 80) : row[xl + 2] = ('aqua', 4)
        if y == 89: row = {x: ('ice', 0) for x in range(xl, xr + 1) if (x - xl) % 3 != 2}
        if y == 90: row = {x: ('ice', 0) for x in range(xl, xr + 1) if (x - xl) % 3 == 0}
        if y < 59:                                          # đầu vai bo tròn
            row = {x: v for x, v in row.items() if abs(x - c) <= hw - (59 - y) * 1.5}
            if row: k = sorted(row); row[k[0]] = ('navy', 0); row[k[-1]] = ('navy', 0)
        out.append(row)
    W = max(max(r) for r in out if r) - AX + 1
    rs = []
    for r in out:
        s = [' '] * W
        for x, v in r.items():
            if x - AX >= 0: s[x - AX] = REV[v[0] + str(v[1])]
        rs.append(''.join(s).rstrip())
    return (AX, 57, rs)

# ================= CHÂN VÁY (ô Chân váy) =================
# cạp bạc có khoá ngọc, vạt xanh ngọc mở giữa lộ váy lót trắng băng, vạt hai bên dài và nhọn, viền trắng băng, dây bạc treo giọt ngọc
def skirt():
    P = new()
    # váy lót trắng băng (vẽ trước, vạt đè lên)
    for y in range(83, 100):
        xl = max(21, int(28 - (y - 83) * 0.4))
        for x in range(xl, 36):
            t = 4 if x == xl + 1 else 3
            if (x + y // 3) % 4 == 0: t = 2               # nếp bèo
            if y >= 98: t = 2 if (x % 3) else 1
            px(P, x, y, 'ice', t)
    for x in range(21, 36):                                # gấu bèo răng cưa
        if x % 3 != 1: px(P, x, 100, 'ice', 1)
    # vạt xanh ngọc: mép ngoài xoè, gấu thấp dần ra hai bên, mũi nhọn ở mép
    def hem(x): return 96 + (30 - x) * 0.6 + (2 if x in (17, 18, 22, 23) else 0)
    for y in range(83, 112):
        xl = int(round(26 - (y - 83) * 0.42))
        xr = 35 if y < 87 else 30
        for x in range(xl, xr + 1):
            if y > hem(x): continue
            if x == xl + 1: t = 4
            elif x == xr and y >= 87: t = 4                # mép trong viền sáng (bên dưới là đường viền trắng)
            elif (x - xl) % 5 == 3: t = 2                  # nếp gấp
            else: t = 3
            px(P, x, y, 'teal', t)
        if y >= 87 and xr + 1 <= 35: px(P, xr + 1, y, 'ice', 3)   # viền trắng mép trong
    for x in range(14, 31):                                # viền trắng gấu
        h = int(hem(x))
        if (x, h) in P and P[(x, h)][0] == 'teal': px(P, x, h, 'ice', 3)
    for (x, y) in [(21, 92), (25, 97), (18, 101), (27, 90)] + ([(23, 88), (19, 96), (16, 104), (26, 94), (22, 100)] if VA else []):   # sao lấp lánh
        if (x, y) in P and P[(x, y)][0] == 'teal': px(P, x, y, 'teal', 5)
    # cạp bạc y80–82 + khoá ngọc giữa
    for y in (80, 81, 82):
        for x in range(26 if y > 80 else 27, 36): px(P, x, y, 'silver', 4 if y == 80 else 3 if y == 81 else 2)
    for x in (28, 31): px(P, x, 81, 'navy', 1)            # đinh tối trên cạp
    for y in range(79, 84):
        px(P, 33, y, 'silver', 4); px(P, 34, y, 'silver', 1 if 80 <= y <= 82 else 4); px(P, 35, y, 'silver', 1 if 80 <= y <= 82 else 4)
    px(P, 34, 81, 'aqua', 4); px(P, 35, 81, 'aqua', 3)
    # dây bạc treo giọt ngọc ở mép vạt
    for y in range(83, 90, 2): px(P, 30, y, 'silver', 4)
    for (x, y, t) in [(30, 90, 0), (29, 91, 0), (30, 91, 4), (31, 91, 0), (29, 92, 0), (30, 92, 3), (31, 92, 0), (30, 93, 0)]:
        px(P, x, y, 'aqua', t)
    P = outline(P, skip=('aqua',))
    return grid(P)

# ================= ÁO CHOÀNG (ô Sau lưng) =================
# sau lưng: hai vạt dài xoè chạm mắt cá, ngoài xanh ngọc có sọc trắng băng, trong xanh đêm, gấu răng nhọn, sao lấp lánh.
# trước ngực: nơ xanh ngọc nhỏ ở cổ, khuy bạc + giọt ngọc.
def cape_back():
    P = new()
    for y in range(58, 133):
        xl = int(round(22 - (y - 60) * 0.27)) if y >= 60 else 22 + (60 - y)
        if VB: xl = int(round(20 - (y - 58) * 0.62)) if y < 80 else int(round(6.4 - (y - 80) * 0.1))   # xoè rộng ngay từ vai
        for x in range(max(1, xl), 36):
            d = x - xl
            # gấu: răng nhọn (2 mũi mỗi bên), lòng giữa xanh đêm ngắn hơn
            if y > 120:
                k = (x - 1) % 9
                if y > 132 - abs(k - 4) * 2.2: continue
            if d <= 6: f, t = 'teal', (4 if d == 1 else 3)
            elif d == 7 or d == 8: f, t = 'ice', (4 if d == 7 else 2)   # sọc trắng băng
            elif d <= 12: f, t = 'teal', 2
            else: f, t = 'navy', (2 if d < 16 else 1)
            px(P, x, y, f, t)
    STARS = [(5, 118), (9, 109), (3, 126), (12, 124), (14, 104)]
    if VA or VB: STARS += [(8, 84), (4, 96), (13, 92), (7, 72), (16, 78), (10, 100), (2, 110)]
    for (x, y) in STARS:   # sao lấp lánh
        if (x, y) in P and P[(x, y)][0] == 'teal':
            px(P, x, y, 'silver', 5)
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                if (x + dx, y + dy) in P: px(P, x + dx, y + dy, 'silver', 3)
    if VA:
        for (x, y) in P:
            if P[(x, y)][0] == 'teal' and (x * 7 + y * 3) % 23 == 0: P[(x, y)] = ('aqua', 4)   # chấm sáng rải
    return grid(outline(P))
CAPE_BOW = (30, 55, [
  "TT   ",
  "TvUT  ",
  "TvUuTSQ",
  "TUuuTSq",
  " TT  Gh",
  "      G",
])

# ================= TẤT DÀI (ô Tất) =================
def socks():
    P = new()
    for y in range(101, 133):
        xl, xr = 26, 34
        if y >= 129: xl, xr = 26, 33
        for x in range(xl, xr + 1):
            if y <= 103: f, t = 'teal', (4 if x == xl + 1 else 3 if y < 103 else 2)
            else: f, t = 'ice', (4 if x == xl + 1 else 2 if x >= xr - 1 else 3)
            px(P, x, y, f, t)
    for x in range(27, 34, 2): px(P, x, 102, 'teal', 5)   # chấm sáng trên dải cổ tất
    return grid(outline(P, mirror=False))

# ================= BỐT CAO CỔ (ô Giày) =================
def boots():
    P = new()
    for y in range(110, 136):
        xl, xr = 25, 34
        if y >= 131: xl, xr = 24, 34                      # mũi bốt
        for x in range(xl, xr + 1):
            if y <= 112: f, t = 'teal', (4 if x == xl + 1 else 3 if y < 112 else 2)   # cổ bốt xanh ngọc
            elif y >= 131: f, t = 'ice', (4 if x == xl + 1 else 3 if y < 134 else 2)    # mũi + đế trắng băng
            else:
                f = 'navy'
                t = 4 if x == xl + 1 else 2 if x >= xr - 1 else 3
                if x in (xl + 2, xr - 2): f = 'teal'; t = 3   # sọc xanh ngọc dọc hai bên
            px(P, x, y, f, t)
    for x in range(26, 34): px(P, x, 110, 'silver', 4 if x < 30 else 3)   # viền bạc cổ bốt
    for y0 in (118, 126):                                  # hai đai bạc có khoá
        for x in range(25, 35):
            px(P, x, y0, 'silver', 4); px(P, x, y0 + 1, 'silver', 2)
        for (x, y, f, t) in [(29, y0 - 1, 'silver', 4), (30, y0 - 1, 'silver', 4), (31, y0 - 1, 'silver', 4),
                             (29, y0 + 2, 'silver', 1), (30, y0 + 2, 'silver', 1), (31, y0 + 2, 'silver', 1),
                             (30, y0, 'navy', 1), (30, y0 + 1, 'aqua', 3)]:
            px(P, x, y, f, t)
    for (x, y, t) in [(30, 113, 0), (29, 114, 0), (30, 114, 4), (31, 114, 0), (30, 115, 3), (30, 116, 0)]:   # ngọc dưới gối
        px(P, x, y, 'aqua', t)
    for x in range(24, 35): px(P, x, 135, 'ice', 0)
    return grid(outline(P, mirror=False, skip=('aqua',)))

# ================= GĂNG (ô Vòng tay, như Gothic) =================
GLOVE = [           # găng hở ngón xanh đêm, cổ găng xanh ngọc, đai bạc
  " TvUUuT",
  "TvUUUUuT",
  "SqRRrRsS",
  "AcBBGhbA",
  "AcBBBBbA",
  "AcBBBBbA",
  " AcBBbA",
  " A A A A",
]

# ================= TÚI HỘP (ô Túi) =================
BAG = (4, 84, [
  "        SSSSS",
  "       SqRRRrS",
  "       S     S",
  "    SSSSSSSSSSSS",
  "   SqRRRRRRRRRrS",
  "  TSTvUUUUUUUuTsS",
  "  TSvUUUuGUUUuTsS",
  "  TSvUUUGhGUUuTsS",
  " TtSvUuGhHhGUuTsS",
  "TvtSvUUUGhGUUuTsS",
  "TvtSvUVUUGUUVuTsS",
  "TvtSvUUUUUUUUuTsS",
  "TvtSqRRRRRRRRRrsS",
  " TT SSSSSSSSSSSSS",
  "  T",
])

# ================= LƯỠI HÁI (ô Khác, cầm tay phải màn hình) =================
def scythe():
    P = new()
    x0, y0, x1, y1 = 51, 100, 61, 20                       # cán bạc thẳng từ dưới tay lên
    for y in range(y1, y0 + 1):
        x = round(x0 + (x1 - x0) * (y0 - y) / (y0 - y1))
        px(P, x, y, 'silver', 3 if y % 3 else 4)
        px(P, x + 1, y, 'silver', 1)
    for yj in (34, 62):                                    # khớp tròn
        x = round(x0 + (x1 - x0) * (y0 - yj) / (y0 - y1))
        for dx in (-1, 0, 1, 2): px(P, x + dx, yj, 'silver', 4 if dx < 1 else 2)
        px(P, x, yj - 1, 'silver', 4); px(P, x + 1, yj - 1, 'silver', 3); px(P, x, yj + 1, 'silver', 2); px(P, x + 1, yj + 1, 'silver', 1)
    for (dx, dy, t) in [(0, 1, 4), (1, 1, 2), (0, 2, 3), (1, 2, 1), (0, 3, 2)]:   # mũi nhọn đuôi cán
        px(P, x0 + dx, y0 + dy, 'silver', t)
    # lưỡi cong: trăng khuyết từ đỉnh cán vòng sang phải rồi rủ xuống mũi nhọn (mép ngoài bạc sáng, lòng xanh ngọc)
    for y in range(5, 42):
        for x in range(56, 72):
            o = math.hypot(x - 59.0, (y - 22.0) * 0.95)
            i = math.hypot(x - 55.0, (y - 24.5) * 0.95)
            if o <= 13 and i > 11.5 and x >= 59 and y <= 40:
                t = ('silver', 4) if o > 11.8 else ('silver', 2) if o > 10.8 else ('teal', 4 if y < 18 else 3 if i > 13 else 2)
                px(P, x, y, *t)
    # ngôi sao ngọc 4 cánh ở đỉnh cán
    S = [(0, -4), (0, -3), (-1, -2), (0, -2), (1, -2), (-4, 0), (-3, 0), (-2, -1), (-2, 0), (-2, 1), (-1, -1), (0, -1), (1, -1), (-1, 0), (0, 0), (1, 0),
         (-1, 1), (0, 1), (1, 1), (2, -1), (2, 0), (2, 1), (3, 0), (4, 0), (-1, 2), (0, 2), (1, 2), (0, 3), (0, 4)]
    sx, sy = 61, 19
    for dx, dy in S:
        t = 5 if (dx, dy) in ((0, 0), (-1, -1)) else 4 if dx <= 0 and dy <= 0 else 3
        px(P, sx + dx, sy + dy, 'aqua', t)
    P = outline(P, mirror=False, skip=('silver', 'aqua'))
    for k in [k for k in P if k[0] > 71]: del P[k]
    return grid(P)

# ================= NƠ CÀI ĐẦU (ô Nơ) =================
# nơ xanh ngọc to bên trái đầu, ngôi sao ngọc giữa nơ, hai đuôi ruy băng rủ dọc tóc, chuỗi ngọc trai bạc vắt vòng
def bow():
    P = new()
    kx, ky = 15, 18                                        # nút nơ
    for y in range(9, 26):
        for x in range(2, 28):
            for sgn in (-1, 1):                            # hai cánh nơ (elip hơi chếch lên)
                ex, ey = (x - kx - sgn * 6.0), (y - ky + 1.0 + abs(x - kx) * 0.12)
                if (ex / 6.0) ** 2 + (ey / 4.6) ** 2 <= 1:
                    t = 4 if ey < -1.5 and ex * sgn < 1 else 2 if ey > 2.2 or ex * sgn > 3.5 else 3
                    if abs(ex) < 1.2 and -2 < ey < 2: t = 2      # lòng nơ
                    px(P, x, y, 'teal', t)
    P = outline(P, mirror=False)
    for (bx, sl) in ((11, -0.22), (16, 0.06)):            # hai đuôi ruy băng rủ dọc tóc (viền tay, không viền đậm)
        for y in range(22, 42):
            x = round(bx + (y - 22) * sl)
            for d in range(4):
                if y == 41 and d in (1, 2): continue       # đuôi cắt chữ V
                if (x + d, y) in P and y < 25: continue
                px(P, x + d, y, 'teal', 0 if d in (0, 3) else 4 if d == 1 else 3)
            if y in (29, 35): px(P, x + 1, y, 'ice', 4); px(P, x + 2, y, 'ice', 3)   # vạch trắng trên ruy băng
    # ngôi sao ngọc 4 cánh giữa nơ
    for dx, dy in [(0, -4), (0, -3), (-1, -2), (0, -2), (1, -2), (-4, 0), (-3, 0), (-2, -1), (-2, 0), (-2, 1), (-1, -1), (0, -1), (1, -1),
                   (-1, 0), (0, 0), (1, 0), (-1, 1), (0, 1), (1, 1), (2, -1), (2, 0), (2, 1), (3, 0), (4, 0), (-1, 2), (0, 2), (1, 2), (0, 3), (0, 4)]:
        edge = abs(dx) + abs(dy) >= 4 or (abs(dx) == 2 and abs(dy) == 1) or (abs(dx) == 1 and abs(dy) == 2)
        t = 0 if edge else 5 if (dx, dy) in ((0, 0), (-1, -1)) else 4 if dx <= 0 and dy <= 0 else 3
        px(P, kx + dx, ky - 1 + dy, 'aqua', t)
    # chuỗi ngọc trai vắt từ nút nơ vòng xuống bên trái, đầu chuỗi treo hạt to
    pts = []
    for k in range(18):
        a = k / 17
        pts.append((round(11 - 7 * math.sin(a * math.pi * 0.85)), round(20 + a * 15)))
    for i, (x, y) in enumerate(pts):
        if i % 2 == 0: px(P, x, y, 'silver', 4)
        elif (x, y) not in P: px(P, x, y, 'silver', 1)
    return grid(P)

# ================= DÂY CHUYỀN, KHUYÊN =================
NECK = (31, 55, [   # chuỗi ngọc trai bạc, mặt sao ngọc nhỏ
  "Q",
  "sq",
  " sQ",
  "  sqS",
  "    G",
  "   GJ",
  "    G",
])
EAR = (13, 43, [    # khuyên tròn bạc + giọt ngọc thoi
  " SS",
  "SqQS",
  " Ss",
  " Sr",
  " GG",
  "GhJG",
  "GHjG",
  "GhjG",
  " Gj",
  " G",
])
# đồ cài tóc: chuỗi ngọc trai nhỏ + nơ xanh ngọc nhỏ phía bên phải đầu (như ô Hair Detail)
DECO = (52, 12, [
  "TT TT",
  "TvSuT",
  " TQT",
  "  Q",
  "  r",
  "  Q",
  "  r",
  "  Q",
  " Gh",
  " GJ",
  "  G",
])

def grid_js(g, mirror=True):
    x, y, r = g
    body = '\n'.join('      "%s",' % row for row in r)
    return '{ at: [%d, %d]%s, rows: [\n%s\n    ] }' % (x, y, ', mirror: true' if mirror else '', body)

TOP, COLLAR, SLEEVE, SKIRT, CAPE, SOCKS, SHOES, SCY, BOW = jacket(), collar(), sleeve(), skirt(), cape_back(), socks(), boots(), scythe(), bow()
ALLG = [TOP, COLLAR, SLEEVE, SKIRT, CAPE, CAPE_BOW, SOCKS, SHOES, BAG, SCY, BOW, NECK, EAR, DECO, (0, 0, GLOVE)]
used = set(c for g in ALLG for row in g[2] for c in row if c != ' ')
for c in used:
    if c not in KEY: raise SystemExit('ký tự lạ: ' + c)
fams = [f for f in CH if any(KEY[c].startswith(f) for c in used)]

o = ['// Set gacha ĐẶC BIỆT "Void Sentinel" (tờ 76 màu A: tham-khao/lo-trinh/76-set-void-sentinel.jpg). Không phải 8 set thường niên.',
'// Tỉ lệ lấy từ ảnh mặc cả set (ô Full Set); mọi món vẽ bằng hình khối từng điểm ảnh (do/pixel.js).',
'// Dựng lại bằng thiet-ke/pixel-hoa/thu-void/dung.py (file này do máy ghi, sửa tay thì sửa cả ở đó).',
'// Clair chốt 10/12: bỏ Belt (thành cạp chân váy) → 11 món + tóc; găng ở ô Vòng tay (ô Khác đã có lưỡi hái); tóc xanh đêm;',
'// bản song song đen than + vàng kim, ngọc hổ phách, tóc vàng mật.',
'import { pixelItem } from "../pixel.js";', 'import { tag } from "../../the.js";',
'import { hair as HAIR, wavyFront } from "../toc.js";', '',
'// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
for f in fams: o.append('  %s: [%s],' % (f, ', '.join('"%s"' % h for h in PAL[f])))
o += ['};', 'const KEY = {']
for f in fams: o.append('  ' + ', '.join('%s: "%s"' % (c, v) for c, v in KEY.items() if v[:-1] == f) + ',')
o += ['};',
'// bản song song "đen than + vàng kim" (Clair chốt 10/12): thay mọi họ màu. Wren đổi một cái sang bản này.',
'const ALT = {']
for f, v in ALT.items(): o.append('  %s: [%s],' % (f, ', '.join('"%s"' % h for h in v)))
o += ['};',
'const ALT_COLS = (p) => Object.assign([], { alt: !!p });',
'const T = (rarity, styles, themes) => tag(rarity, ["fantasy", "elegant", ...styles], themes);',
'const SET = { set: "void" };',
'const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: T(rarity, styles, themes), ...pixelItem({ pal: PAL, alt: ALT, key: KEY, ...def }) });',
'',
'// Kiểu tóc riêng của set: dáng Wavy Long, mái rẽ lệch; đồ cài là chuỗi ngọc trai + nơ nhỏ bên phải đầu.',
'// mái rẽ lệch như ô Hairstyle tờ 76 (Clair 10/12): lọn to vắt ngang trán từ ngôi bên phải màn hình sang trái, hai lọn dài ôm mặt',
'const VS_BANGS = [',
'  [[[47, 10], [34, 12], [24, 28]], 6.5, 0.8], [[[44, 12], [32, 18], [28, 32]], 5, 0.6], [[[49, 12], [41, 17], [36, 28]], 5, 0.7],',
'  [[[50, 13], [52, 22], [51, 31]], 4.2, 0.6],',
'  [[[23.5, 15], [20.5, 27], [21, 41]], 4.4, 0.6], [[[51, 16], [53, 28], [52, 41]], 4, 0.6],',
'];',
'const vsDeco = pixelItem({ pal: PAL, alt: ALT, key: KEY, parts: [',
'  { mode: "body", group: "deco", grid: %s },' % grid_js(DECO, False),
'] });',
'export const hair = {',
'  // tóc Limited luôn vẽ màu riêng của set (Clair 10/12: xanh đêm; bản song song vàng mật), không theo màu tóc Lina, không nhuộm ở Lumi Curl',
'  vsWaves: { name: "Void sentinel waves", ...SET, hairColor: "%s"' % ("#4a5a94" if VTOC else "#34427a") + ', hairAlt: "#e9c27a", tags: tag("super", ["fantasy", "elegant", "street"], ["party", "concert"]),',
'    ties: HAIR.%s.ties, back: HAIR.%s.back,' % ((('curlyLong',) * 2) if VTOC else (('wavyLong',) * 2)) + ' front: wavyFront(VS_BANGS), deco: (cv, p) => vsDeco.draw(cv, ALT_COLS(p)) },',
'};', '']

def part(mode, grp, g, mirror=True, when=None, side=None):
    return '    { mode: "%s"%s%s, group: "%s", grid: %s },' % (mode, ', when: "%s"' % when if when else '', ', side: "%s"' % side if side else '', grp, grid_js(g, mirror))
def itm(id, name, rar, st, th, extra, parts):
    s = '  %s: item("%s", "%s", %s, %s, %s, { parts: [' % (id, name, rar, json.dumps(st).replace('","', '", "'), json.dumps(th).replace('","', '", "'), extra)
    return [s] + parts + ['  ] }),']
SL = []
def slot(name, lines): SL.append(('export const %s = {' % name, lines))
slot('bow', itm('vsStarBow', 'Void star ribbon', 'super', [], ['party', 'concert'], '{ crop: [0, 4, 34, 40] }', [part('body', 'bow', BOW, False)]))
slot('top', itm('vsJacket', 'Sentinel fur jacket', 'super', [], ['party', 'concert'], '{}', [part('body', 'top', TOP), part('arm', 'sleeve', SLEEVE, False), part('body', 'collar', COLLAR)]))
slot('skirt', itm('vsSkirt', 'Void buckle skirt', 'super', [], ['party', 'concert'], '{}', [part('body', 'skirt', SKIRT)]))
slot('back', itm('vsCape', 'Eclipse cape', 'super', [], ['party', 'concert'], '{}',
     [part('body', 'cape', CAPE, True, 'overHairBack' if VB else 'back')]))
slot('necklace', itm('vsStarPearls', 'Star crystal pearls', 'rare', [], ['party', 'date'], '{}', [part('body', 'necklace', NECK)]))
slot('earrings', itm('vsCrystalDrops', 'Void crystal drops', 'rare', [], ['party', 'date'], '{}', [part('body', 'earrings', EAR)]))
glove_r = (47, 86, [''.join(reversed(r.ljust(8))).rstrip() for r in GLOVE])
slot('bracelet', itm('vsGloves', 'Sentinel half gloves', 'rare', ["street"], ['party', 'concert'], '{ crop: [8, 72, 56, 32] }',
     ['    { mode: "hand", side: "L", group: "gloL", grid: %s },' % grid_js((17, 86, GLOVE), False),
      '    { mode: "hand", side: "R", group: "gloR", grid: %s },' % grid_js(glove_r, False)]))
slot('socks', itm('vsHighSocks', 'Frost thigh-highs', 'rare', ['cute'], ['party', 'date'], '{}', [part('body', 'socks', SOCKS)]))
slot('shoes', itm('vsBoots', 'Sentinel buckle boots', 'super', ["street"], ['party', 'concert'], '{}', [part('body', 'shoes', SHOES)]))
slot('bag', itm('vsCase', 'Star crystal case', 'super', [], ['party', 'date'], '{ crop: [0, 76, 32, 32] }', [part('body', 'bag', BAG, False)]))
slot('other', itm('vsScythe', 'Void star scythe', 'super', ["street"], ['party', 'halloween'], '{ crop: [34, 0, 38, 60] }',
     [part('hand', 'scythe', SCY, False, 'afterHair', 'R')]))
for head, lines in SL: o += [head] + lines + ['};', '']
out = os.path.join(HERE, '../../../games/fashionista/do/set/void-sentinel.js')
open(out, 'w').write('\n'.join(o))
print('ghi', os.path.normpath(out))
