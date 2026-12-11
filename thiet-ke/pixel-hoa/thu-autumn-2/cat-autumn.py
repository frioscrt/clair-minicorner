#!/usr/bin/env python3
# Cắt tờ Autumn Forest (dùng ../thu-lunar-2/cat.py).
#   python3 cat-autumn.py   (đọc tờ ở tham-khao, ghi cut/)
import os, sys, numpy as np
from PIL import Image
import importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cat', os.path.join(HERE, '../thu-lunar-2/cat.py')); cat = importlib.util.module_from_spec(spec); spec.loader.exec_module(cat)
SHEET = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/autumn.png')
BOX = dict(full=(22, 92, 306, 485), dress=(322, 96, 606, 485), cardigan=(624, 96, 906, 485), pinafore=(924, 96, 1206, 485), socks=(1224, 96, 1514, 485),
           boots=(22, 562, 306, 945), acorn=(324, 562, 608, 945), scarf=(626, 562, 908, 945), hood=(926, 562, 1208, 945), pin=(1226, 562, 1514, 945))
cat.WARM_OK = True
sheet = np.asarray(Image.open(SHEET).convert('RGB')).astype(int); os.makedirs(f'{HERE}/cut', exist_ok=True)
ms = {}
BORROW = dict(full='dress', hood='scarf')   # đầu bị mũ che -> lấy số đo người xám ô cạnh
for name in ['dress','cardigan','pinafore','socks','boots','acorn','scarf','pin','full','hood']:
    x0, y0, x1, y1 = BOX[name]
    a = sheet[y0:y1, x0:x1]; bg = cat.background(a); grey = cat.is_grey(a) & ~bg
    m = cat.measure(a, bg, grey)
    if name in BORROW:
        s_ = ms[BORROW[name]]; d = BOX[BORROW[name]][1] - y0
        m = dict(top=s_['top'] + d, foot=s_['foot'] + d, cx=s_['cx'], hw=s_['hw'], neck=s_['neck'] + d)
    ms[name] = m
    print(name, {k: round(float(v), 1) for k, v in m.items()})
for name in BOX:
    x0, y0, x1, y1 = BOX[name]; a = sheet[y0:y1, x0:x1]; m = ms[name]
    out, _, _ = cat.cut(a, m)
    Image.fromarray(out, 'RGBA').save(f'{HERE}/cut/{name}.png')
