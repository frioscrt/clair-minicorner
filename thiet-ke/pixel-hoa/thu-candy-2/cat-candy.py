#!/usr/bin/env python3
# Cắt tờ Midnight Candy (dùng ../thu-lunar-2/cat.py). Ô băng đô: cánh dơi nhô lên sát mép ô và vòng băng đô tối bị máy đo nhầm là đầu,
# nên lấy số đo người xám của ô tất cùng cột (cùng chỗ trên tờ), dời theo mép trên ô.
#   python3 cat-candy.py   (đọc tờ ở tham-khao, ghi cut/)
import os, sys, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../thu-lunar-2'))
import importlib.util
spec = importlib.util.spec_from_file_location('cat', os.path.join(HERE, '../thu-lunar-2/cat.py')); cat = importlib.util.module_from_spec(spec); spec.loader.exec_module(cat)
SHEET = os.path.join(HERE, '../../../games/fashionista/tham-khao/lo-trinh/ve-lai/candy.png')
BOX = dict(full=(28, 96, 302, 485), pinafore=(332, 96, 602, 485), blouse=(634, 96, 902, 485), tutu=(934, 96, 1202, 485), socks=(1234, 96, 1502, 485),
           plat=(28, 562, 302, 948), cape=(332, 562, 602, 948), ghost=(634, 562, 902, 948), wand=(934, 562, 1202, 948), hb=(1234, 556, 1502, 948))
sheet = np.asarray(Image.open(SHEET).convert('RGB')).astype(int); os.makedirs(f'{HERE}/cut', exist_ok=True)
ms = {}
for name, (x0, y0, x1, y1) in BOX.items():
    a = sheet[y0:y1, x0:x1]; bg = cat.background(a); grey = cat.is_grey(a) & ~bg
    m = cat.measure(a, bg, grey)
    if name == 'hb':
        s = ms['socks']; d = 562 - 556 - 0   # ô tất cắt từ 562, ô này từ 556
        m = dict(top=s['top'] + d, foot=s['foot'] + d, cx=s['cx'] + (BOX['socks'][0] - x0), hw=s['hw'], neck=s['neck'] + d)
    ms[name] = m
    out, _, _ = cat.cut(a, m)
    Image.fromarray(out, 'RGBA').save(f'{HERE}/cut/{name}.png')
    print(name, {k: round(float(v), 1) for k, v in m.items()})
