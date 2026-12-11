#!/usr/bin/env python3
# Cắt tờ Virtual Realm (dùng ../thu-lunar-2/cat.py).
#   python3 cat-virtual.py   (đọc tờ ở tham-khao, ghi cut/)
import os, sys, numpy as np
from PIL import Image
import importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cat', os.path.join(HERE, '../thu-lunar-2/cat.py')); cat = importlib.util.module_from_spec(spec); spec.loader.exec_module(cat)
SHEET = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/virtual.png')
BOX = dict(full=(20, 100, 308, 482), jacket=(328, 100, 552, 482), skirt=(571, 100, 792, 482), warmers=(812, 100, 1032, 482), sneakers=(1051, 100, 1270, 482), wings=(1290, 100, 1517, 482),
           bag=(20, 580, 289, 929), mitts=(311, 580, 590, 929), phones=(611, 580, 902, 929), drops=(924, 580, 1206, 929), choker=(1227, 580, 1517, 929))
sheet = np.asarray(Image.open(SHEET).convert('RGB')).astype(int); os.makedirs(f'{HERE}/cut', exist_ok=True)
cat.WARM_OK = getattr(cat, 'WARM_OK', False)
ms = {}
BORROW = dict(full='jacket', phones='drops')   # đồ trên đầu / váy phủ chân -> lấy số đo người xám ô cạnh
for name in ['jacket','skirt','warmers','sneakers','wings','bag','mitts','drops','choker','full','phones']:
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
