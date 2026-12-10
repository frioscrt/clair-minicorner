#!/usr/bin/env python3
# Lấy lưới điểm ảnh từ ô Full Set của tờ 76 (Void Sentinel): mỗi ô game gom các điểm ảnh ref nằm trong ô,
# ép từng điểm về bảng màu set (chỉ các họ cho phép), lấy sắc gặp nhiều nhất. Vùng ngoài đa giác (tóc, tay, cán lưỡi hái) bỏ.
#   from lay import lay; g = lay(xs=(ox0, ox1, gx0, gx1), ys=[(oy, gy), ...], fams=[...], poly=[(ox, oy), ...])
# xs: cột ref ox0..ox1 ứng với cột game gx0..gx1 (nửa trái, gx1 = 36 là đường giữa); ys: các mốc dọc ref → game (nội suy từng đoạn).
# Trả về lưới [[(họ, sắc) | None]] cùng gốc (gx0, gy0).
import json, os
import numpy as np
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/76-set-void-sentinel.jpg')
PAL = json.load(open(os.path.join(HERE, 'bang.json')))
IM = np.asarray(Image.open(REF).convert('RGB')).astype(float)

def lab(c):
    c = c / 255.0
    c = np.where(c > 0.04045, ((c + 0.055) / 1.055) ** 2.4, c / 12.92)
    M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])
    xyz = c @ M.T / np.array([0.9505, 1, 1.089])
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)

def hexrgb(h): return [int(h[i:i + 2], 16) for i in (1, 3, 5)]

def interp(knots, g):   # game y -> ref y
    for (o0, g0), (o1, g1) in zip(knots, knots[1:]):
        if g0 <= g <= g1: return o0 + (o1 - o0) * (g - g0) / (g1 - g0)
    (o0, g0), (o1, g1) = (knots[0], knots[1]) if g < knots[0][1] else (knots[-2], knots[-1])
    return o0 + (o1 - o0) * (g - g0) / (g1 - g0)

def lay(xs, ys, fams, poly=None, bg=None, minfill=0.5):
    ox0, ox1, gx0, gx1 = xs
    gy0, gy1 = ys[0][1], ys[-1][1]
    opts = [(f, s) for f in fams for s in range(6)]
    L = lab(np.array([hexrgb(PAL[f][s]) for f, s in opts], float))
    H, W = IM.shape[:2]
    mask = Image.new('L', (W, H), 0)
    if poly: ImageDraw.Draw(mask).polygon(poly, fill=1)
    else: mask.paste(1, (0, 0, W, H))
    mask = np.asarray(mask).astype(bool)
    out = []
    for gy in range(int(gy0), int(gy1)):
        a, b = interp(ys, gy), interp(ys, gy + 1)
        row = []
        for gx in range(gx0, gx1):
            c0 = ox0 + (ox1 - ox0) * (gx - gx0) / (gx1 - gx0); c1 = ox0 + (ox1 - ox0) * (gx + 1 - gx0) / (gx1 - gx0)
            # lấy phần giữa ô (bỏ 20% mép) cho đỡ nhoè
            ya, yb = int(round(a + (b - a) * .2)), max(int(round(a + (b - a) * .8)), int(round(a + (b - a) * .2)) + 1)
            xa, xb = int(round(c0 + (c1 - c0) * .2)), max(int(round(c0 + (c1 - c0) * .8)), int(round(c0 + (c1 - c0) * .2)) + 1)
            m = mask[ya:yb, xa:xb]
            if m.mean() < minfill: row.append(None); continue
            px = IM[ya:yb, xa:xb][m]
            d = ((lab(px)[:, None, :] - L[None]) ** 2).sum(-1)
            k = np.bincount(d.argmin(1), minlength=len(opts)).argmax()
            row.append(opts[k])
        out.append(row)
    return (gx0, int(gy0), out)

CH = {}
def show(grid, path, scale=12):
    gx0, gy0, g = grid
    h = len(g); w = max(len(r) for r in g)
    im = Image.new('RGB', (w * scale, h * scale), (255, 238, 243)); d = ImageDraw.Draw(im)
    for y, r in enumerate(g):
        for x, v in enumerate(r):
            if v: d.rectangle([x * scale, y * scale, x * scale + scale - 1, y * scale + scale - 1], fill=tuple(hexrgb(PAL[v[0]][v[1]])))
    im.save(path)
