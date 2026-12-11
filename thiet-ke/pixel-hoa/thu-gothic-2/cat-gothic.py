#!/usr/bin/env python3
# Cắt tờ Gothic Rose (dùng ../thu-lunar-2/cat.py).
#   python3 cat-gothic.py   (đọc tờ ở tham-khao, ghi cut/)
import os, sys, numpy as np
from PIL import Image
import importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cat', os.path.join(HERE, '../thu-lunar-2/cat.py')); cat = importlib.util.module_from_spec(spec); spec.loader.exec_module(cat)
SHEET = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/gothic.png')
BOX = dict(full=(20, 96, 312, 482), dress=(333, 96, 615, 482), cape=(637, 96, 918, 482), socks=(940, 96, 1212, 482), shoes=(1233, 96, 1514, 482),
           bag=(21, 577, 271, 929), parasol=(289, 577, 528, 929), head=(546, 577, 770, 929), drops=(789, 577, 1019, 929), neck=(1038, 577, 1267, 929), gloves=(1285, 577, 1513, 929))
sheet = np.asarray(Image.open(SHEET).convert('RGB')).astype(int); os.makedirs(f'{HERE}/cut', exist_ok=True)
ms = {}
FULL_CX = dict(full=149.5, head=111, drops=117)   # tâm đầu đo tay (đồ trên đầu che, đo máy lệch)
BORROW = dict(full='cape', head='neck', shoes='socks', drops='neck')   # đồ trên đầu -> lấy số đo người xám ô cạnh
for name in ['dress', 'cape', 'socks', 'shoes', 'bag', 'parasol', 'neck', 'drops', 'gloves', 'full', 'head']:
    x0, y0, x1, y1 = BOX[name]
    a = sheet[y0:y1, x0:x1]; bg = cat.background(a); grey = cat.is_grey(a) & ~bg
    m = cat.measure(a, bg, grey)
    if name in BORROW:
        s_ = ms[BORROW[name]]; d = BOX[BORROW[name]][1] - y0
        m = dict(top=s_['top'] + d, foot=s_['foot'] + d, cx=s_['cx'], hw=s_['hw'], neck=s_['neck'] + d)
        if name in ('full', 'head', 'drops'): m['cx'] = FULL_CX.get(name, m['cx'])
    ms[name] = m
    print(name, {k: round(float(v), 1) for k, v in m.items()})
for name in BOX:
    x0, y0, x1, y1 = BOX[name]; a = sheet[y0:y1, x0:x1]; m = ms[name]
    out, _, _ = cat.cut(a, m)
    Image.fromarray(out, 'RGBA').save(f'{HERE}/cut/{name}.png')
# 11/12 Clair "sao cắt mất cái váy": đầm trên tờ rộng hơn khung 72 của Lina, cắt thường thì mất hai mép tầng váy.
# Cắt thêm hai bên (dời tâm ±36 ô) rồi ghép thành khung rộng 144 (cột 36–107 là khung Lina), dung.py ép ngang cả đầm vào khung.
for name in ('dress',):
    x0, y0, x1, y1 = BOX[name]; a = sheet[y0:y1, x0:x1]; m = dict(ms[name]); sx = m['hw'] / 38.0
    P = 120; a = np.pad(a, ((0, 0), (P, P), (0, 0)), constant_values=255); m['cx'] += P   # chừa nền trắng hai bên
    wide = np.zeros((144, 144, 4), np.uint8)
    for k, dx in ((0, -36), (2, 36), (1, 0)):
        mm = dict(m); mm['cx'] = m['cx'] + dx * sx
        o, _, _ = cat.cut(a, mm); sl = wide[:, k * 36:k * 36 + 72]; sl[o[..., 3] > 0] = o[o[..., 3] > 0]
    Image.fromarray(wide, 'RGBA').save(f'{HERE}/cut/{name}-wide.png')
