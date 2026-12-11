#!/usr/bin/env python3
# Cắt tờ Starry Holly (dùng ../thu-lunar-2/cat.py).
# Ô mũ nồi: mũ che đỉnh đầu nên máy đo sai đầu -> lấy số đo người xám của ô mặt dây sao (cùng hàng, ô bên cạnh; người xám đứng giữa ô như nhau).
#   python3 cat-splash.py   (đọc tờ ở tham-khao, ghi cut/)
import os, sys, numpy as np
from PIL import Image
import importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cat', os.path.join(HERE, '../thu-lunar-2/cat.py')); cat = importlib.util.module_from_spec(spec); spec.loader.exec_module(cat)
cat.GREEN_OK = True   # vải kẻ xanh rêu xỉn, xem cat.py
SHEET = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/holly.png')
BOX = dict(full=(22, 96, 306, 485), dress=(322, 96, 606, 485), knit=(624, 96, 906, 485), skirt=(925, 96, 1200, 485), socks=(1219, 96, 1514, 485),
           boots=(22, 562, 306, 948), bag=(324, 562, 608, 948), mitt=(626, 562, 908, 948), beret=(926, 558, 1208, 948), star=(1228, 562, 1514, 948))
sheet = np.asarray(Image.open(SHEET).convert('RGB')).astype(int); os.makedirs(f'{HERE}/cut', exist_ok=True)
ms = {}
for name in ['full', 'dress', 'knit', 'skirt', 'socks', 'bag', 'boots', 'mitt', 'star', 'beret']:
    x0, y0, x1, y1 = BOX[name]
    a = sheet[y0:y1, x0:x1]; bg = cat.background(a); grey = cat.is_grey(a) & ~bg
    m = cat.measure(a, bg, grey)
    if name == 'beret':
        s = ms['star']; d = BOX['star'][1] - y0
        m = dict(top=s['top'] + d, foot=s['foot'] + d, cx=s['cx'], hw=s['hw'], neck=s['neck'] + d)
    if name == 'boots':   # đế giày thò dưới chân xám -> máy đo chân thấp hơn; lấy số đo của ô túi (cùng hàng)
        s = ms['bag']; m = dict(m, top=s['top'], foot=s['foot'], neck=s['neck'], hw=s['hw'])
    ms[name] = m
    out, _, _ = cat.cut(a, m)
    Image.fromarray(out, 'RGBA').save(f'{HERE}/cut/{name}.png')
    print(name, {k: round(float(v), 1) for k, v in m.items()})
