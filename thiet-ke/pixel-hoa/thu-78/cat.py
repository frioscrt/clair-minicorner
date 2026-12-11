#!/usr/bin/env python3
# Tờ 78 (11/12/2026): cắt đồ vẽ MẶC SẴN trên ma-nơ-canh xám (luật vẽ chung 7b) thẳng về khung Lina 72 × 144.
# Cách: ô 4 (Mary Janes) gần như trần → làm mốc người. Mỗi hàng game: đo bề ngang người trên tờ so với ma-nơ-canh game
# → hệ số ngang riêng hàng đó (người trên tờ mập hơn người game ở thân, nên nắn từng hàng). Mỗi ô dò lệch so với ô 4 bằng khớp đầu.
# Ô game nào màu giống ô mốc (người xám, viền người, nền trắng) thì bỏ; còn lại là đồ. Ra ảnh RGBA 72 × 144 mỗi món ở png/.
#   python3 cat.py
import os, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, '../../..')
SHEET = np.array(Image.open(f'{R}/games/fashionista/tham-khao/lo-trinh/78-them-do-gothic.png').convert('RGB')).astype(int)
M = np.array(Image.open(f'{R}/thiet-ke/dang-lina-chinh/ma-no-canh.png').convert('RGB')).astype(int)[4::8, 4::8]
BODY = (abs(M - [0x9a, 0x9a, 0xa6]).sum(2) < 30) | (abs(M - [0x5c, 0x5a, 0x6c]).sum(2) < 30)
GRAY = (abs(SHEET - [0x9a, 0x9a, 0xa6]).sum(2) < 40) | (abs(SHEET - [0x50, 0x48, 0x60]).sum(2) < 60)
CARDS = {'full': 140, 'band': 585, 'dress': 1005, 'shoes': 1420, 'bag': 1840}   # mép trái vùng ô
REF = 'shoes'; TOP = 120; SY = (622 - 120) / 119; CX = 1523
def prof():
    s = CARDS[REF]; sc = {}
    for gy in range(15, 134):
        y = int(TOP + (gy - 15 + .5) * SY); xs = np.where(GRAY[y, s:s + 210])[0]; gx = np.where(BODY[gy])[0]
        sc[gy] = (xs.max() - xs.min() + 1) / (gx.max() - gx.min() + 1) if len(xs) > 1 and len(gx) > 1 else 4.1
    v = [sc[g] for g in range(15, 134)]
    out = {}
    for i, g in enumerate(range(15, 134)):
        out[g] = float(np.median(v[max(0, i - 3):i + 4]))
    for g in range(0, 15): out[g] = out[15]
    for g in range(126, 144): out[g] = 4.3   # chân: giày che, lấy hệ số ống chân
    return out
SC = prof()
def align(name):
    if name == REF: return 0, 0
    a = GRAY[140:300, CARDS[REF]:CARDS[REF] + 210]; best = None
    for dy in range(-14, 15):
        for dx in range(-14, 15):
            b = GRAY[140 + dy:300 + dy, CARDS[name] + dx:CARDS[name] + 210 + dx]
            sc = (a & b).sum() - (a ^ b).sum()
            if best is None or sc > best[0]: best = (sc, dx, dy)
    return best[1] + CARDS[name] - CARDS[REF], best[2]
def sample(dx, dy):
    g = np.zeros((144, 72, 3), int)
    for gy in range(144):
        y = TOP + (gy - 15 + .5) * SY + dy
        for gx in range(72):
            x = CX + (gx + .5 - 36) * SC[gy] + dx
            blk = SHEET[int(y - 1):int(y + 2), int(x - 1):int(x + 2)].reshape(-1, 3)
            g[gy, gx] = np.median(blk, 0)
    return g
os.makedirs(f'{HERE}/png', exist_ok=True)
refg = sample(0, 0)
feet = sample(*align('bag')); refg[118:] = feet[118:]   # ô 4 có giày: chân lấy mốc ô túi (chân trần)
for name in CARDS:
    dx, dy = align(name); g = sample(dx, dy)
    item = (abs(g - refg).sum(2) > 45) & ~(abs(g - [0x9a, 0x9a, 0xa6]).sum(2) < 45)   # bỏ cả ô xám người lệch chỗ
    if name == 'bag': item[118:] = False
    # bỏ chấm lẻ
    keep = np.zeros_like(item); seen = np.zeros_like(item)
    for y0 in range(144):
        for x0 in range(72):
            if item[y0, x0] and not seen[y0, x0]:
                st = [(y0, x0)]; c = []; seen[y0, x0] = 1
                while st:
                    y, x = st.pop(); c.append((y, x))
                    for b, a in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        if 0 <= y + b < 144 and 0 <= x + a < 72 and item[y + b, x + a] and not seen[y + b, x + a]: seen[y + b, x + a] = 1; st.append((y + b, x + a))
                if len(c) >= 6:
                    for p in c: keep[p] = 1
    rgba = np.zeros((144, 72, 4), np.uint8); rgba[..., :3] = g; rgba[..., 3] = keep * 255
    Image.fromarray(rgba).save(f'{HERE}/png/{name}.png'); print(name, 'lệch', dx - (CARDS[name] - CARDS[REF]), dy, 'ô đồ', int(keep.sum()))
Image.fromarray(refg.astype(np.uint8)).save(f'{HERE}/png/_moc.png')
