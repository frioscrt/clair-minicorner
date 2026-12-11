#!/usr/bin/env python3
# Cắt tờ Sunny Splash (dùng ../thu-lunar-2/cat.py).
# Ô mũ: vành mũ che đỉnh đầu nên máy đo sai đầu -> lấy số đo người xám của ô lắc chân (cùng hàng, ô bên cạnh; người xám đứng giữa ô như nhau).
#   python3 cat-splash.py   (đọc tờ ở tham-khao, ghi cut/)
import os, sys, numpy as np
from PIL import Image
import importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cat', os.path.join(HERE, '../thu-lunar-2/cat.py')); cat = importlib.util.module_from_spec(spec); spec.loader.exec_module(cat)
SHEET = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/splash.png')
BOX = dict(full=(22, 96, 306, 485), swim=(330, 96, 604, 485), sailor=(628, 96, 906, 485), shorts=(930, 96, 1207, 485), jelly=(1231, 96, 1514, 485),
           melon=(22, 560, 306, 948), float=(330, 560, 604, 948), hat=(628, 558, 906, 948), anklet=(930, 560, 1207, 948), hearts=(1231, 560, 1514, 948))
sheet = np.asarray(Image.open(SHEET).convert('RGB')).astype(int); os.makedirs(f'{HERE}/cut', exist_ok=True)
ms = {}
for name in ['full', 'swim', 'sailor', 'shorts', 'jelly', 'melon', 'float', 'anklet', 'hat', 'hearts']:
    x0, y0, x1, y1 = BOX[name]
    a = sheet[y0:y1, x0:x1]; bg = cat.background(a); grey = cat.is_grey(a) & ~bg
    m = cat.measure(a, bg, grey)
    if name == 'hat':
        s = ms['anklet']; d = BOX['anklet'][1] - y0
        m = dict(top=s['top'] + d, foot=s['foot'] + d, cx=s['cx'], hw=s['hw'], neck=s['neck'] + d)
    ms[name] = m
    out, _, _ = cat.cut(a, m)
    Image.fromarray(out, 'RGBA').save(f'{HERE}/cut/{name}.png')
    print(name, {k: round(float(v), 1) for k, v in m.items()})
