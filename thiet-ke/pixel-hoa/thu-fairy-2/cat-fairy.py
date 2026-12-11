#!/usr/bin/env python3
# Cắt tờ Fairy Garden (dùng ../thu-lunar-2/cat.py).
# Ô vương miện hoa: hoa che đỉnh đầu nên máy đo sai đầu -> lấy số đo người xám của ô vòng tay bọ rùa (cùng hàng, ô bên cạnh).
# Ô giày: đế thò dưới chân xám -> lấy số đo ô cánh (cùng hàng).
#   python3 cat-fairy.py   (đọc tờ ở tham-khao, ghi cut/)
import os, sys, numpy as np
from PIL import Image
import importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cat', os.path.join(HERE, '../thu-lunar-2/cat.py')); cat = importlib.util.module_from_spec(spec); spec.loader.exec_module(cat)
SHEET = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/fairy.png')
BOX = dict(full=(22, 92, 306, 485), dress=(324, 96, 606, 485), blouse=(628, 96, 906, 480), skirt=(926, 96, 1208, 485), socks=(1228, 96, 1514, 485),
           flats=(22, 562, 306, 945), wings=(324, 562, 606, 945), can=(628, 562, 906, 945), crown=(926, 558, 1208, 945), lady=(1228, 562, 1514, 945))
sheet = np.asarray(Image.open(SHEET).convert('RGB')).astype(int); os.makedirs(f'{HERE}/cut', exist_ok=True)
ms = {}
for name in ['full', 'dress', 'blouse', 'skirt', 'socks', 'wings', 'can', 'lady', 'flats', 'crown']:
    x0, y0, x1, y1 = BOX[name]
    a = sheet[y0:y1, x0:x1]; bg = cat.background(a); grey = cat.is_grey(a) & ~bg
    m = cat.measure(a, bg, grey)
    if name == 'crown':
        s = ms['lady']; d = BOX['lady'][1] - y0
        m = dict(top=s['top'] + d, foot=s['foot'] + d, cx=s['cx'], hw=s['hw'], neck=s['neck'] + d)
    if name == 'flats':
        s = ms['wings']; m = dict(m, top=s['top'], foot=s['foot'], neck=s['neck'], hw=s['hw'])
    ms[name] = m
    out, _, _ = cat.cut(a, m)
    Image.fromarray(out, 'RGBA').save(f'{HERE}/cut/{name}.png')
    print(name, {k: round(float(v), 1) for k, v in m.items()})
