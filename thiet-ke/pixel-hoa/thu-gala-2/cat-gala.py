#!/usr/bin/env python3
# Cắt tờ Lantern Tide Gala (dùng ../thu-lunar-2/cat.py).
#   python3 cat-gala.py   (đọc tờ ở tham-khao, ghi cut/)
import os, sys, numpy as np
from PIL import Image
import importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cat', os.path.join(HERE, '../thu-lunar-2/cat.py')); cat = importlib.util.module_from_spec(spec); spec.loader.exec_module(cat)
SHEET = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/gala.png')
BOX = dict(full=(22, 92, 306, 485), gown=(322, 96, 606, 485), cape=(624, 96, 914, 485), heels=(932, 96, 1210, 485), clutch=(1228, 96, 1514, 485),
           wand=(22, 562, 306, 945), tiara=(324, 562, 608, 945), earrings=(626, 562, 908, 945), choker=(926, 562, 1208, 945), cuff=(1226, 562, 1514, 945))
sheet = np.asarray(Image.open(SHEET).convert('RGB')).astype(int); os.makedirs(f'{HERE}/cut', exist_ok=True)
cat.WARM_OK = getattr(cat, 'WARM_OK', False)
ms = {}
BORROW = dict(full='gown', tiara='choker', earrings='choker', wand='choker', cuff='choker')   # đồ trên đầu / váy phủ chân -> lấy số đo người xám ô cạnh
for name in ['gown','cape','heels','clutch','choker','wand','cuff','full','tiara','earrings']:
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
