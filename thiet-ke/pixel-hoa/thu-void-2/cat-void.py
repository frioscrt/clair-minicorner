#!/usr/bin/env python3
# Cắt tờ Void Sentinel (dùng ../thu-lunar-2/cat.py), khuôn như thu-gothic-2/cat-gothic.py.
#   python3 cat-void.py   (đọc tờ ở tham-khao, ghi cut/)
import os, sys, numpy as np
from PIL import Image
import importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cat', os.path.join(HERE, '../thu-lunar-2/cat.py')); cat = importlib.util.module_from_spec(spec); spec.loader.exec_module(cat)
SHEET = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/void.png')
BOX = dict(full=(17, 96, 311, 486), jacket=(325, 96, 552, 486), skirt=(567, 96, 792, 486), socks=(807, 96, 1033, 486), boots=(1047, 96, 1271, 486), cape=(1286, 96, 1519, 486),
           case=(17, 577, 257, 929), scythe=(272, 577, 528, 929), ribbon=(543, 577, 768, 929), drops=(783, 577, 1014, 929), pearls=(1028, 577, 1264, 929), gloves=(1278, 577, 1518, 929))
# Tờ Void: người xám sáng hơn các tờ trước (≈ 184,184,200; cat.py cũ chỉ nhận xám tới 190) -> nới tới 212.
def is_grey(p):
    r, g, b = p[..., 0], p[..., 1], p[..., 2]
    mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b)
    return (mx - mn < 30) & (b >= r - 4) & (b >= g) & (mx > 120) & (mx < 212)
cat.is_grey = is_grey
sheet = np.asarray(Image.open(SHEET).convert('RGB')).astype(int); os.makedirs(f'{HERE}/cut', exist_ok=True)
ms = {}
# đồ che đầu (nơ, lưỡi hái, Full Look) làm máy đo lệch -> mượn số đo người xám ô cạnh, tâm đầu đo tay (mép đầu bên không bị che)
FULL_CX = dict(full=148, scythe=120.5, ribbon=123, drops=116, pearls=116)
BORROW = dict(full='jacket', scythe='gloves', ribbon='gloves', drops='gloves', pearls='gloves')
if len(sys.argv) > 1: BORROW = dict(a.split('=') for a in sys.argv[1].split(','))
for name in ['jacket', 'skirt', 'socks', 'boots', 'cape', 'case', 'gloves', 'pearls', 'scythe', 'drops', 'full', 'ribbon']:
    x0, y0, x1, y1 = BOX[name]
    a = sheet[y0:y1, x0:x1]; bg = cat.background(a); grey = cat.is_grey(a) & ~bg
    m = cat.measure(a, bg, grey)
    # bề ngang đầu chỉ đo trong 60 hàng đầu (cat.py đo tới 130 hàng, ô có cổ áo lông thì dính cả vai: 111 thay vì 102)
    t_ = int(m['top']); m['hw'] = max(((lambda xs: xs.max() - xs.min() + 1 if len(xs) else 0)(np.nonzero(grey[y])[0]) for y in range(t_, t_ + 60)))
    if name in BORROW:
        s_ = ms[BORROW[name]]; d = BOX[BORROW[name]][1] - y0
        m = dict(top=s_['top'] + d, foot=s_['foot'] + d, cx=FULL_CX.get(name, m['cx']), hw=s_['hw'], neck=s_['neck'] + d)
    ms[name] = m
    print(name, {k: round(float(v), 1) for k, v in m.items()})
for name in BOX:
    x0, y0, x1, y1 = BOX[name]; a = sheet[y0:y1, x0:x1]; m = ms[name]
    out, _, _ = cat.cut(a, m)
    Image.fromarray(out, 'RGBA').save(f'{HERE}/cut/{name}.png')
# Bài Gothic (Clair 11/12 "sao cắt mất cái váy"): món rộng hơn khung 72 của Lina thì cắt thường mất mép.
# Cắt thêm hai bên (dời tâm ±36 ô) rồi ghép khung rộng 144 (cột 36–107 là khung Lina); dung.py ép cả món vào khung.
for name in ('skirt', 'cape', 'scythe'):
    x0, y0, x1, y1 = BOX[name]; a = sheet[y0:y1, x0:x1]; m = dict(ms[name]); sx = m['hw'] / 38.0
    P = 120; a = np.pad(a, ((0, 0), (P, P), (0, 0)), constant_values=255); m['cx'] += P
    wide = np.zeros((144, 144, 4), np.uint8)
    for k, dx in ((0, -36), (2, 36), (1, 0)):
        mm = dict(m); mm['cx'] = m['cx'] + dx * sx
        o, _, _ = cat.cut(a, mm); sl = wide[:, k * 36:k * 36 + 72]; sl[o[..., 3] > 0] = o[o[..., 3] > 0]
    Image.fromarray(wide, 'RGBA').save(f'{HERE}/cut/{name}-wide.png')
