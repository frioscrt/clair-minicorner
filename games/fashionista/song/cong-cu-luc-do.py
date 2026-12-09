# Cắt bong bóng đám mây "Lina lục đồ" từ tờ ref 72 (tham-khao/luc-do/72-bong-bong-luc-do.png) ra icon/luc-do/.
# Chạy: python3 games/fashionista/song/cong-cu-luc-do.py [rộng]
# Cách làm như máy gacha thường: thu nhỏ mượt (LANCZOS + làm nét) rồi ép ít màu, lọc hạt lẻ, viền lại mép; không chấm theo ô.
import sys, os
from collections import deque
from PIL import Image, ImageFilter, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
S = Image.open(os.path.join(ROOT, "tham-khao/luc-do/72-bong-bong-luc-do.png")).convert("RGB")
O = os.path.join(ROOT, "icon/luc-do/"); os.makedirs(O, exist_ok=True)
W = int(sys.argv[1]) if len(sys.argv) > 1 else 84
COLS = [185, 518, 850, 1180]; ROWS = {"ao": 100, "giay": 416}; NAMES = ["reach", "push", "peek", "found"]
CW, CH = 330, 290

def light(c): return sum(c) > 630                                     # nền thẻ / ruột mây: sáng (viền mây mận đậm chặn lại)
def mask_of(card):
    w, h = card.size; P = card.load(); out = [[False] * h for _ in range(w)]; q = deque()
    for x in range(w): q += [(x, 0), (x, h - 1)]
    for y in range(h): q += [(0, y), (w - 1, y)]
    while q:
        x, y = q.popleft()
        if not (0 <= x < w and 0 <= y < h) or out[x][y] or not light(P[x, y]): continue
        out[x][y] = True; q += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    m = Image.new("L", (w, h)); M = m.load()
    for y in range(h):
        for x in range(w): M[x, y] = 0 if out[x][y] else 255
    return m

def card(x0, y0):
    c = S.crop((x0 + 8, y0 + 8, x0 + CW - 8, y0 + CH - 8)).copy()
    ImageDraw.Draw(c).rectangle((107, 237, 222, 290), fill=(255, 243, 248))   # xoá chữ nhãn dưới thẻ
    return c

def shrink(src, m, w, h, colors=96, sharp=90):
    rgb = src.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1, percent=sharp, threshold=2))
    a = m.resize((w, h), Image.LANCZOS).point(lambda v: 255 if v > 110 else 0)
    q = rgb.quantize(colors=colors, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).convert("RGB"); P = q.load(); A = a.load()
    for _ in range(2):   # ô lẻ khác hẳn 4 ô quanh mà 3/4 ô quanh cùng màu thì theo màu đó
        R = q.copy().load()
        for y in range(1, h - 1):
            for x in range(1, w - 1):
                nb = [R[x + 1, y], R[x - 1, y], R[x, y + 1], R[x, y - 1]]
                if R[x, y] not in nb:
                    c = max(set(nb), key=nb.count)
                    if nb.count(c) >= 3: P[x, y] = c
    edge_c = (110, 43, 72)   # viền mận như viền mây trong tờ
    o = Image.new("RGBA", (w, h)); OP = o.load()
    for y in range(h):
        for x in range(w):
            if not A[x, y]: continue
            edge = any(not (0 <= X < w and 0 <= Y < h) or not A[X, Y] for X, Y in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
            OP[x, y] = (edge_c if edge else P[x, y]) + (255,)
    return o

for kind, y0 in ROWS.items():
    cards = [card(x0, y0) for x0 in COLS]; masks = [mask_of(c) for c in cards]
    bb = None
    for m in masks:
        b = m.getbbox(); bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
    h = round(W * (bb[3] - bb[1]) / (bb[2] - bb[0]))
    for n, c, m in zip(NAMES, cards, masks):
        shrink(c.crop(bb), m.crop(bb), W, h).save(O + f"{kind}-{n}.png")
    print(kind, bb, (W, h))
