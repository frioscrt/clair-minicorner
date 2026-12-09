# Sinh lưới điểm ảnh cho set "Port Lumi" (tờ 71: tham-khao/lo-trinh/71-set-port-lumi.png) -> do/set/port-lumi.js
# Chạy: python3 do/set/cong-cu/port-lumi.py  (từ games/fashionista). Sửa hình thì sửa file này rồi chạy lại.
# Toạ độ là khung Lina đứng thẳng 72 × 144 (giống do/pixel.js). Phần soi gương chỉ vẽ nửa trái (x <= 35).
import json, os

PAL = {
    "rib":   ["#8a2a55", "#c0407a", "#e0608f", "#ff8fab", "#ffc2d1", "#fff0f6"],   # ruy băng hộp bánh (hồng)
    "gold":  ["#7a5418", "#b07e24", "#d0a038", "#e9c46a", "#f6e09a", "#fff6d0"],
    "cream": ["#8a7a86", "#c8b8b4", "#e8dcd0", "#fff6ea", "#fffbf4", "#ffffff"],   # blouse
    "lace":  ["#8a6e4e", "#b8986a", "#d6bc8a", "#ecdab0", "#f8ecd0", "#fffaf0"],   # cổ ren ngà
    "pearl": ["#8a8494", "#bab4c4", "#dedae4", "#f4f2f6", "#ffffff", "#ffffff"],
    "sand":  ["#7a5a3a", "#b08a5c", "#d9bc8c", "#efd9b4", "#f8ead0", "#fff8ea"],   # chân váy lanh
    "navy":  ["#1e2650", "#2c3866", "#3a4a7a", "#4a5a8a", "#6a7ab0", "#9aa8d8"],   # áo khoác
    "boot":  ["#7c6e7a", "#b8a8a8", "#e0d0c2", "#f6ece0", "#fff8f0", "#ffffff"],
    "npink": ["#8a1a50", "#c02a70", "#e8408c", "#ff5fa8", "#ff9ccb", "#ffe0f0"],   # băng phản quang hồng
    "ncyan": ["#1a6a7a", "#1ea0b0", "#2cc8d4", "#3fe0e8", "#9af4f6", "#e0ffff"],   # băng phản quang xanh
    "seaL":  ["#2c4f8a", "#5288c8", "#62a0dc", "#78b4ea", "#a2ccf2", "#d6ecfe"],   # đầm: thân
    "seaM":  ["#1e3c74", "#2e62a4", "#3672b4", "#3f7fc0", "#5a96d4", "#8ab8ea"],   # đầm: chân váy trên
    "seaD":  ["#14264e", "#1c3a6c", "#22467e", "#2a528c", "#3664a4", "#5280c0"],   # đầm: gần gấu
    "beam":  ["#a88a3a", "#d8c070", "#f0dc90", "#fff0a8", "#fff8d0", "#ffffff"],   # tia hải đăng
    "silver":["#6a6e8a", "#9a9eb8", "#bcc0d4", "#d8dcea", "#eef0f8", "#ffffff"],   # ghim sao của Rose
    "foam":  ["#6a86b0", "#a8c0dc", "#cde0f2", "#e8f4ff", "#ffffff", "#ffffff"],   # sóng trắng gấu đầm
    "green": ["#2c5a34", "#3f7f46", "#5aa55c", "#7cc860", "#b0da99", "#e4f8d0"],
    "lav":   ["#5c4a8e", "#8270b8", "#a594d8", "#c9b6ff", "#e2d8ff", "#f6f2ff"],
    "butter":["#8a5a1a", "#c98e22", "#e8b42e", "#ffd86b", "#ffe7a6", "#fffbe0"],
    "aqua":  ["#1a6a7a", "#2a9aa8", "#4cc4cc", "#7fe3ef", "#b4f2f8", "#eaffff"],   # hoa của đêm sóng phát sáng
}
CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&*+-/:;<=>?@^_~"
KEY = {}          # "fam+tone" -> ký tự
def ch(f, t):
    k = f"{f}{t}"
    if k not in KEY: KEY[k] = CHARS[len(KEY)]
    return KEY[k]

class Grid:
    def __init__(s): s.p = {}
    def set(s, x, y, f, t): s.p[(x, y)] = (f, t)
    def get(s, x, y): return s.p.get((x, y))
    def out(s, mirror=False):
        xs = [x for x, _ in s.p]; ys = [y for _, y in s.p]
        x0, y0, x1, y1 = min(xs), min(ys), max(xs), max(ys)
        rows = []
        for y in range(y0, y1 + 1):
            r = "".join(ch(*s.p[(x, y)]) if (x, y) in s.p else " " for x in range(x0, x1 + 1))
            rows.append(r.rstrip())
        g = {"at": [x0, y0], "rows": rows}
        if mirror: g["mirror"] = True
        return g

def outline(g, fam_of=None):
    """mép ngoài của mảng -> sắc 0 (viền theo màu chính vật đó)"""
    pts = set(g.p)
    for (x, y) in list(pts):
        if any((x + dx, y + dy) not in pts for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            f, _ = g.p[(x, y)]
            g.p[(x, y)] = (f, 0)

def half_outline(g):
    """như outline nhưng bỏ cột giữa 35 (nửa phải soi gương sẽ nối vào)"""
    pts = set(g.p)
    for (x, y) in list(pts):
        nb = [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
        out = [q for q in nb if q not in pts and not (q[0] == 36)]
        if out:
            f, _ = g.p[(x, y)]
            g.p[(x, y)] = (f, 0)

# cánh tay trái màn hình (kit.py): hàng -> (x trái, x phải)
ARM = {59:(27,28),60:(25,26),61:(25,27),62:(24,27),63:(24,28),64:(24,28),65:(24,28),66:(23,29),67:(23,29),68:(23,29),
       69:(22,28),70:(22,28),71:(22,28),72:(22,27),73:(21,27),74:(21,27),75:(21,27),76:(21,26),77:(21,26),78:(20,26),
       79:(20,25),80:(20,25),81:(20,25),82:(20,25),**{y:(19,24) for y in range(83,89)},**{y:(19,23) for y in range(89,94)}}

# ---------------------------------------------------------------- 1. nơ ruy băng hộp bánh (ô bow)
def bow():
    g = Grid()
    left = [   # nửa trái + cột giữa; nửa phải soi gương ngay tại đây (nơ không nằm giữa người nên không dùng mirror của pixel.js)
        " ggggg      ",
        "gRRRRrgg    ",
        "gRwRRrrrgg  ",
        "gRRRrrrrrrgg",
        "gRRrrrrrrrdk",
        "grrrrrrrrdkK",
        "grrrrrrrrdkK",
        "gdrrrrrrrdkk",
        "gddrrrrdddkk",
        " ggddddggdkk",
        "   gggg grrr",
        "       grrdg",
        "      grrdg ",
        "     grrdg  ",
        "    grrrdg  ",
        "    grgrrg  ",
        "    gg  gg  ",
    ]
    x0, y0, C = 39, 4, 11
    m = {"g": ("gold", 3), "R": ("rib", 4), "r": ("rib", 3), "d": ("rib", 2), "k": ("rib", 2), "K": ("rib", 4), "w": ("rib", 5)}
    for dy, r in enumerate(left):
        r = r.ljust(C + 1)
        for dx, c in enumerate(r):
            if c == " ": continue
            f, t = m[c]
            g.set(x0 + dx, y0 + dy, f, t)
            if dx < C:                                  # nửa phải: tối hơn một bậc (đèn từ trái)
                g.set(x0 + 2 * C - dx, y0 + dy, f, {5: 4, 4: 3, 3: 3 if f == "gold" else 2, 2: 1}.get(t, t))
    pts = set(g.p)
    for (x, y) in list(pts):
        if any((x + dx, y + dy) not in pts for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            f, t = g.p[(x, y)]
            g.p[(x, y)] = ("gold", 1) if f == "gold" else ("rib", 0)
    return {"mode": "body", "group": "bow", "grid": g.out()}

# ---------------------------------------------------------------- 2. blouse cổ ren (ô top)
def blouse():
    g = Grid()
    def L(y):
        if y < 59: return None
        if y == 59: return 27
        if y <= 68: return 27
        return 29
    for y in range(59, 83):
        l = L(y)
        for x in range(l, 36):
            t = 3
            if x == l + 1: t = 4
            if y >= 79: t = 2 if x < 33 else 3
            if x in (31,) and y > 64: t = 2      # nếp áo nhẹ
            g.set(x, y, "cream", t)
    half_outline(g)
    # nẹp áo giữa + khuy ngọc trai
    for y in range(63, 82): g.set(35, y, "cream", 2)
    for y in (66, 70, 74, 78):
        g.set(35, y, "pearl", 4); g.set(35, y + 1, "pearl", 1)
    # cổ ren to tròn phủ vai: hàng 55..64
    collar = {55: (32, 35), 56: (31, 35), 57: (29, 35), 58: (27, 35), 59: (25, 35), 60: (25, 35), 61: (25, 35),
              62: (26, 34), 63: (27, 33), 64: (29, 32)}
    for y, (a, b) in collar.items():
        for x in range(a, b + 1):
            t = 3
            if y <= 57 or x == a + 1: t = 4
            if y >= 62: t = 2
            g.set(x, y, "lace", t)
        g.set(a, y, "lace", 0)
    # mép vỏ sò: chấm sáng thưa và răng cưa ở mép dưới
    for x in (26, 28, 30, 32):
        g.set(x, 62 if x < 30 else 63, "lace", 5)
    for x, y in ((25, 62), (27, 63), (28, 64), (33, 64), (34, 63)):
        g.set(x, y, "lace", 0)
    g.set(35, 62, "lace", 1); g.set(35, 63, "cream", 2); g.set(35, 64, "cream", 2)
    # nơ nhỏ ở cổ: không, để trơn cho đúng tờ
    body = {"mode": "body", "group": "top", "grid": g.out(mirror=True)}
    # tay phồng ngắn
    a = Grid()
    for y in range(57, 70):
        if y < 59: lo, hi = 27, 29
        else:
            lo, hi = ARM[y]
            grow = 3 if 61 <= y <= 66 else 2
            lo -= grow; hi += 1
        for x in range(lo, hi + 1):
            t = 3
            if x == lo + 1: t = 4
            if x >= hi - 1: t = 2
            if y >= 67: t = 2
            a.set(x, y, "cream", t)
    outline(a)
    for y in (67, 68):          # viền ren nhỏ ở gấu tay
        lo, hi = ARM[y]; lo -= 2
        for x in range(lo + 1, hi + 1): a.set(x, y, "lace", 3 if y == 67 else 0)
    for x, y in ((25, 62), (24, 64)): a.set(x, y, "cream", 5)
    arm = {"mode": "arm", "grid": a.out()}
    return [body, arm]

# ---------------------------------------------------------------- 3. chân váy thêu hoa dại (ô skirt)
def skirt():
    g = Grid()
    y0, y1 = 79, 113
    def L(y): return round(28 - (y - y0) * 8.5 / (y1 - y0))
    for y in range(y0, y1 + 1):
        l = L(y)
        for x in range(l, 36):
            t = 3
            if x == l + 1: t = 4
            if y <= 81: t = 2 if y == 81 else 3           # cạp
            elif (x - l) % 5 == 3 and y > 86: t = 2       # nếp xoè
            elif (x - l) % 5 == 4 and y > 92: t = 4
            if y >= y1 - 1: t = 2
            g.set(x, y, "sand", t)
    half_outline(g)
    for x in range(L(81), 36): g.set(x, 81, "sand", 1)     # đường cạp
    body = {"mode": "body", "group": "skirt", "underArm": True, "grid": g.out(mirror=True)}
    # hoa thêu, không soi gương: dày ở gấu, thưa dần lên eo
    f = Grid()
    flowers = [  # (x, y, màu cánh)
        (22, 108, "lav"), (26, 109, "rib"), (30, 107, "butter"), (34, 109, "aqua"), (38, 108, "lav"),
        (42, 109, "butter"), (46, 107, "rib"), (50, 108, "aqua"), (24, 102, "butter"), (29, 101, "aqua"),
        (36, 102, "rib"), (43, 101, "lav"), (48, 102, "butter"), (27, 95, "rib"), (40, 95, "butter"),
        (33, 96, "lav"), (45, 94, "rib"), (31, 88, "butter"), (41, 88, "aqua"),
    ]
    for x, y, c in flowers:
        if c == "butter":   # cúc dại: cánh trắng kem, nhuỵ vàng
            for dx, dy in ((0, -1), (-1, 0), (1, 0)): f.set(x + dx, y + dy, "pearl", 4)
            f.set(x, y, "butter", 3)
        else:
            for dx, dy in ((0, -1), (-1, 0), (1, 0)): f.set(x + dx, y + dy, c, 3)
            f.set(x - 1, y - 1, c, 4)
            f.set(x, y, "butter", 4)
        f.set(x, y + 1, "green", 2); f.set(x, y + 2, "green", 3)
        if y > 100: f.set(x + 1, y + 2, "green", 4)
    flw = {"mode": "body", "group": "skirt", "underArm": True, "grid": f.out()}
    # dây buộc vạt bên hông phải màn hình
    t = Grid()
    tie = [
        "oo oo",
        "oSoSo",
        " oSo ",
        "oSoSo",
        "oSooSo",
        "oS  oSo",
        "oo   oo",
    ]
    for dy, r in enumerate(tie):
        for dx, c in enumerate(r):
            if c == "o": t.set(39 + dx, 82 + dy, "sand", 0)
            elif c == "S": t.set(39 + dx, 82 + dy, "sand", 4)
    tieP = {"mode": "body", "group": "skirt", "underArm": True, "grid": t.out()}
    return [body, flw, tieP]

# ---------------------------------------------------------------- 4. áo khoác lửng cắt gọn (ô other, mặc chồng lên áo)
def jacket():
    g = Grid()
    # thân áo: từ vai xuống eo (hàng 80), vạt trước mở: mép trong chéo dần ra giữa
    def inner(y):
        if y <= 60: return 28
        if y <= 63: return 29 + (y - 61) // 2
        return 31
    for y in range(59, 81):
        l = 27 if y <= 68 else 28
        r = inner(y)
        for x in range(l, r + 1):
            t = 3
            if x == l + 1: t = 4
            if x == r: t = 2                 # mép vạt hơi tối, lộ độ dày vải
            if y >= 79: t = 2
            g.set(x, y, "navy", t)
    outline(g)
    # vai thẳng: hàng 58 ngang vai
    for x in range(26, 29): g.set(x, 58, "navy", 0)
    # hai hàng ba khuy vàng
    for y in (66, 71, 76):
        g.set(29, y, "gold", 4); g.set(29, y + 1, "gold", 1)
    for y in range(62, 80): g.set(31, y, "navy", 0)        # mép vạt trong rõ nét
    body = {"mode": "body", "group": "jacket", "grid": g.out(mirror=True)}
    # tay dài, vai đứng
    a = Grid()
    for y in range(57, 92):
        if y < 59: lo, hi = 26, 29
        else:
            lo, hi = ARM[y]
            gl = 2 if y <= 66 else 1
            lo -= gl; hi += 1
        for x in range(lo, hi + 1):
            t = 3
            if x == lo + 1: t = 4
            if x >= hi - 1: t = 2
            a.set(x, y, "navy", t)
    outline(a)
    for y in (88, 89):          # cổ tay áo
        lo, hi = ARM[y]; lo -= 1
        for x in range(lo + 1, hi + 1): a.set(x, y, "navy", 1 if y == 89 else 2)
    a.set(21, 90, "gold", 4)
    arm = {"mode": "arm", "grid": a.out()}
    return [body, arm]

# ---------------------------------------------------------------- 5. bốt viền neon (ô shoes)
def boots():
    rows = [   # nửa trái: chân trái x 25..34, hàng 121..135
        " PPPPPPPPP",
        "PpppppppppP",
        "PpPPpPPpppP",
        " BbbbbbbbB",
        " BbWbbbbbB",
        " BbWbbbbbB",
        " BbWbbbbcB",
        " BbbbbbbcB",
        "BbWbbbbbcB",
        "BbWbbbbbcB",
        "BbbbbbbccB",
        "CcCCCCCCCC",
        "CCCcCCCCcC",
        " BBBB BBBB",
        "  hh   hh",
    ]
    g = Grid()
    for dy, r in enumerate(rows):
        for dx, c in enumerate(r):
            if c == " ": continue
            x, y = 25 + dx, 121 + dy
            if x > 35: continue
            m = {"P": ("npink", 0), "p": ("npink", 3), "B": ("boot", 0), "b": ("boot", 3), "W": ("boot", 4),
                 "c": ("boot", 2), "C": ("ncyan", 3), "h": ("boot", 1)}[c]
            g.set(x, y, *m)
    for x in (26, 29, 32): g.set(x, 122, "npink", 4)          # một hàng sáng hơn trên băng
    for x in (27, 31): g.set(x, 132, "ncyan", 4)
    g.set(25, 132, "ncyan", 0); g.set(34, 132, "ncyan", 0); g.set(25, 133, "ncyan", 0); g.set(34, 133, "ncyan", 0)
    return {"mode": "body", "group": "shoes", "grid": g.out(mirror=True)}

# ---------------------------------------------------------------- 6. đầm Hải Đăng (ô dress)
def dress():
    g = Grid()
    y0, ys, y1 = 61, 81, 113          # thân ôm 61..80, chân váy chữ A 81..117
    def L(y):
        if y < ys: return 28 if y < 70 else 29
        return round(29 - (y - ys) * 9.5 / (y1 - ys))
    def fam(y):
        if y < ys: return "seaL"
        if y < 97: return "seaM"
        return "seaD"
    for y in range(y0, y1 + 1):
        l = L(y)
        for x in range(l, 36):
            f = fam(y); t = 3
            if x == l + 1: t = 4
            elif y >= ys and (x - l) % 6 == 4 and y > 86: t = 2   # nếp xoè
            # bậc chuyển dải: một hàng lấm tấm (dither) thay chuyển màu mịn
            if y == ys and (x % 2 == 0): f = "seaL"
            if y == 97 and (x % 2 == 1): f = "seaM"
            g.set(x, y, f, t)
    half_outline(g)
    # đường eo
    for x in range(L(ys), 36): g.set(x, ys, "seaM", 1)
    # sóng trắng gấu váy: vỏ sò nhỏ
    for x in range(L(y1) + 1, 36):
        k = (x - L(y1)) % 4
        g.set(x, y1 - 1, "foam", 3 if k else 2)
        if k in (1, 2): g.set(x, y1 - 2, "foam", 4)
        if k == 0: g.set(x, y1, "foam", 0)
    # dây áo mảnh
    for y in range(56, 61):
        g.set(30, y, "seaL", 0); g.set(31, y, "seaL", 4)
    # cổ thân trên thẳng ngang
    for x in range(28, 36): g.set(x, 61, "seaL", 0)
    body = {"mode": "body", "group": "dress", "underArm": True, "grid": g.out(mirror=True)}
    # tia hải đăng: từ ghim (ngực trái nhân vật = phải màn hình) chéo xuống hông bên kia, loe dần
    b = Grid()
    sx, sy, ex, ey = 41, 66, 27, 98
    n = ey - sy
    for i in range(n + 1):
        y = sy + i
        cx = sx + (ex - sx) * i / n
        w = 1.2 + 2.6 * i / n
        for x in range(round(cx - w), round(cx + w) + 1):
            if g.get(x if x <= 35 else 71 - x, y) is None: continue
            t = 4 if x < cx else 3
            b.set(x, y, "beam", t)
    # lóa dọc mép trên của tia
    for i in range(0, n, 5):
        y = sy + i; cx = sx + (ex - sx) * i / n
        b.set(round(cx - 1), y, "beam", 5)
    beam = {"mode": "body", "group": "dress", "underArm": True, "grid": b.out()}
    # ghim sao bạc (có một vết xước)
    s = Grid()
    star = [
        "   o   ",
        "  oSo  ",
        "ooSWSoo",
        "oSSWSso",
        " oSSso ",
        " oSosso",
        "oso oso",
        "oo   oo",
    ]
    for dy, r in enumerate(star):
        for dx, c in enumerate(r):
            if c == " ": continue
            m = {"o": ("silver", 0), "S": ("silver", 3), "W": ("silver", 5), "s": ("silver", 1)}[c]
            s.set(38 + dx, 61 + dy, *m)
    pin = {"mode": "body", "group": "dress", "grid": s.out()}
    return [body, beam, pin]

ITEMS = {
    "bow":   ("plBow",    "Pastry ribbon bow",   "rare",  ["cute"],            ["date", "picnic", "party"], {}, [bow()]),
    "top":   ("plBlouse", "Lace collar blouse",  "rare",  ["vintage", "cute"], ["date", "school", "picnic"], {"tuck": True}, blouse()),
    "skirt": ("plSkirt",  "Wildflower skirt",    "rare",  ["boho", "cute"],    ["picnic", "beach", "date"], {}, skirt()),
    "other": ("plJacket", "Tailored crop jacket","rare",  ["office", "elegant"],["interview", "date", "travel"], {"crop": [16, 52, 40, 44]}, jacket()),
    "shoes": ("plBoots",  "Neon trim boots",     "rare",  ["street", "y2k"],   ["concert", "party", "travel"], {}, [boots()]),
    "dress": ("plLighthouse", "Lighthouse dress", "super", ["elegant", "cute"], ["party", "date", "concert"], {}, dress()),
}

def js():
    out = []
    out.append('// Bộ sưu tập "Port Lumi" (Chapter 6, C6.3): 6 món chỉ may mới có, bản vẽ xin từ năm khu + đầm Hải Đăng.')
    out.append("// Tờ tham khảo: tham-khao/lo-trinh/71-set-port-lumi.png. FILE SINH TỰ ĐỘNG từ do/set/cong-cu/port-lumi.py: sửa ở đó rồi chạy lại.")
    out.append("// Áo khoác ở ô other để mặc chồng lên blouse (Kai dặn mặc đủ năm món). sewOnly: chỉ có được bằng cách may (C6.3).")
    out.append('import { pixelItem } from "../pixel.js";')
    out.append('import { tag } from "../../the.js";')
    out.append("")
    out.append("// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa")
    out.append("const PAL = {")
    for k, v in PAL.items(): out.append(f"  {k}: {json.dumps(v)},")
    out.append("};")
    # KEY đã điền trong lúc out()
    return out

if __name__ == "__main__":
    parts_js = {}
    for slot, (code, name, rar, styles, themes, extra, parts) in ITEMS.items():
        parts_js[slot] = parts
    head = js()
    keyline = "const KEY = { " + ", ".join(f'{json.dumps(c)}: "{k}"' for k, c in KEY.items()) + " };"
    lines = head + [keyline,
        '// hidden: không vào CATALOG (tiệm, gacha, rương, quà… không bốc trúng); sewOnly: Fashionista tra qua SEW_ONLY (kho.js), chỉ may từ bản vẽ C6.3 mới có.',
        'const SET = { set: "portLumi", sewOnly: true, hidden: true };',
        'const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: tag(rarity, styles, themes), ...pixelItem({ pal: PAL, key: KEY, ...def }) });',
        ""]
    for slot, (code, name, rar, styles, themes, extra, parts) in ITEMS.items():
        lines.append(f"export const {slot} = {{")
        lines.append(f"  {code}: item({json.dumps(name)}, {json.dumps(rar)}, {json.dumps(styles)}, {json.dumps(themes)}, {json.dumps(extra)}, {{ parts: [")
        for p in parts:
            g = p["grid"]
            meta = {k: v for k, v in p.items() if k != "grid"}
            lines.append("    { " + ", ".join(f"{k}: {json.dumps(v)}" for k, v in meta.items()) + ", grid: { at: " + json.dumps(g["at"]) + (", mirror: true" if g.get("mirror") else "") + ", rows: [")
            for r in g["rows"]: lines.append("      " + json.dumps(r) + ",")
            lines.append("    ] } },")
        lines.append("  ] }),")
        lines.append("};")
        lines.append("")
    here = os.path.dirname(os.path.abspath(__file__))
    open(os.path.join(here, "..", "port-lumi.js"), "w", encoding="utf-8").write("\n".join(lines))
    print("ok", len(KEY), "màu")
