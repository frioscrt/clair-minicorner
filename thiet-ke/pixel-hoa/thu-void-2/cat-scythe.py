#!/usr/bin/env python3
# Lưỡi hái: cán trắng bạc có bóng xám gần màu người xám, cat.py coi là người nên cắt ra rỗng.
# Tách riêng ở cỡ tờ: bỏ nền trắng (nối mép), bỏ người xám (điểm xám mà 7×7 quanh nó gần hết là xám = mảng người, cán chỉ là vệt mỏng),
# bỏ viền đen của người (nét tối dính mảng người). Ra cut/scythe-hd.png (RGBA cỡ tờ) để dung.py thu nhỏ.
import os, numpy as np
from PIL import Image
from collections import deque
HERE = os.path.dirname(os.path.abspath(__file__))
S = np.asarray(Image.open(os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/void.png')).convert('RGB')).astype(int)
X0, Y0, X1, Y1 = 272, 577, 528, 929
a = S[Y0:Y1, X0:X1]; H, W, _ = a.shape
mx, mn = a.max(2), a.min(2)
grey = (mx - mn < 30) & (a[..., 2] >= a[..., 0] - 4) & (mx > 120) & (mx < 212)
from numpy.lib.stride_tricks import sliding_window_view as sw
k = 9; pad = np.pad(grey, k // 2); dense = sw(pad, (k, k)).mean((2, 3)) > .7
person = grey & dense
# nền trắng nối mép
bgc = (mn > 246); bg = np.zeros((H, W), bool); q = deque([(y, x) for y in range(H) for x in (0, W - 1)] + [(y, x) for x in range(W) for y in (0, H - 1)])
while q:
    y, x = q.popleft()
    if 0 <= y < H and 0 <= x < W and not bg[y, x] and bgc[y, x]: bg[y, x] = True; q.extend(((y+1, x), (y-1, x), (y, x+1), (y, x-1)))
# mảng trắng kín (khe giữa đầu, vai và lưỡi hái) cũng là nền
wb = (mn > 250) & ~bg; seen = np.zeros_like(wb)
for y0 in range(H):
    for x0 in range(W):
        if wb[y0, x0] and not seen[y0, x0]:
            st = [(y0, x0)]; seen[y0, x0] = True; comp = []
            while st:
                y, x = st.pop(); comp.append((y, x))
                for p in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
                    if 0 <= p[0] < H and 0 <= p[1] < W and wb[p] and not seen[p]: seen[p] = True; st.append(p)
            if len(comp) > 60:
                for p in comp: bg[p] = True
# viền đen người: điểm tối có mảng người trong 3 điểm quanh nó, và không có màu đồ (trắng/xanh) kề bên
dark = mx < 90
pp = np.pad(person, 3); near_p = sw(pp, (7, 7)).any((2, 3))
light = (mn > 215) & ~bg
teal = (a[..., 2] - a[..., 0] > 40)
item_col = light | teal
ip = np.pad(item_col & ~person, 2); near_i = sw(ip, (5, 5)).any((2, 3))
outline_p = dark & near_p & ~near_i
keep = ~bg & ~person & ~outline_p
# viền người dính vào lưỡi hái: chỉ giữ dải quanh đường cán (đáy (122,320) -> khớp sao (210,85), rộng 13) + vùng lưỡi (đo trên ảnh cắt)
yy, xx = np.mgrid[0:H, 0:W]
P0, P1 = np.array([122., 320.]), np.array([210., 85.]); v = P1 - P0; L = np.hypot(*v)
t = ((xx - P0[0]) * v[0] + (yy - P0[1]) * v[1]) / L**2; d = np.abs((xx - P0[0]) * v[1] - (yy - P0[1]) * v[0]) / L
band = (t > -.06) & (t < 1.05) & (d < 13)
blade = (yy <= 170) & ((xx >= 172) | ((yy <= 76) & (xx >= 132)))
keep &= band | blade
# giữ cụm to nhất (lưỡi hái là một khối liền)
lab = np.zeros((H, W), int); best = None; n = 0
for y in range(H):
    for x in range(W):
        if keep[y, x] and not lab[y, x]:
            n += 1; st = [(y, x)]; lab[y, x] = n; c = 0
            while st:
                yy, xx = st.pop(); c += 1
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        p = (yy + dy, xx + dx)
                        if 0 <= p[0] < H and 0 <= p[1] < W and keep[p] and not lab[p]: lab[p] = n; st.append(p)
            if c > 400: best = (best or []) + [n]
m = np.isin(lab, best)
out = np.zeros((H, W, 4), np.uint8); out[..., :3] = a; out[..., 3] = m * 255
os.makedirs(f'{HERE}/cut', exist_ok=True)
Image.fromarray(out, 'RGBA').save(f'{HERE}/cut/scythe-hd.png')
print('lưỡi hái:', m.sum(), 'điểm')
