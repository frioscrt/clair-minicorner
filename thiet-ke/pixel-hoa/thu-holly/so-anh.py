#!/usr/bin/env python3
# Ảnh so: tờ (ô Full Look / ô đầm) | cũ | mới, vạch đỏ ở mốc chiều cao (luật giữ chiều cao Lina). Cần /tmp/old-*.png, /tmp/new-*.png (sh so.sh).
#   python3 so-anh.py <ra.png>
import sys
from PIL import Image, ImageDraw
S = 3
Y = lambda y: (55.85 + (y - 46.5) * .9) * S        # LINA() của pixel.js: hàng lưới -> hàng ảnh
sheet = Image.open('../../../games/fashionista/tham-khao/lo-trinh/ve-lai/holly.png').convert('RGB')
from PIL import ImageFont
FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
TOP, FOOT = 9, 388   # người xám ô hàng trên (đo bằng cat-holly.py, ô đầm). Ô Full Look: đầu bị mũ nồi che, ước đỉnh theo bề ngang đầu (119 so với 126)
def card(box, TOP=TOP, FOOT=FOOT):
    # nắn ô tờ theo người xám: cổ (tỉ lệ .359) -> cổ Lina 57.5, đáy chân -> 133.5, để vạch đỏ đọc chung được
    c = sheet.crop(box); nk = TOP + .359 * (FOOT - TOP)
    k = (Y(133.5) - Y(57.5)) / (FOOT - nk); im = c.resize((round(c.width * k), round(c.height * k)), Image.LANCZOS)
    o = Image.new('RGB', (im.width, 432), 'white'); o.paste(im, (0, round(Y(57.5) - nk * k))); return o
cols = [('Tờ', card((22, 96, 306, 485), 388 - 379 * 119 / 126, 388)), ('Cũ', Image.open('/tmp/old-A.png')), ('Mới', Image.open('/tmp/new-A.png')),
        ('Tờ', card((322, 96, 606, 485))), ('Cũ', Image.open('/tmp/old-B.png')), ('Mới', Image.open('/tmp/new-B.png'))]
Y = lambda y: (55.85 + (y - 46.5) * .9) * S        # LINA() của pixel.js: hàng lưới -> hàng ảnh
MARKS = [(54, 'cổ áo'), (91, 'đáy túi'), (96, 'gấu đầm'), (97, 'gấu váy'), (103, 'mép tất'), (122, 'mép bốt'), (138, 'đế')]
W = sum(i.width for _, i in cols) + 10 * len(cols) + 70
out = Image.new('RGB', (W, 432 + 24), 'white'); d = ImageDraw.Draw(out); x = 70
for t, im in cols:
    out.paste(im, (x, 24)); d.text((x + im.width // 2 - 10, 5), t, fill='black', font=FONT); x += im.width + 10
for y, t in MARKS:
    yy = 24 + Y(y); d.line([(70, yy), (W, yy)], fill=(230, 30, 30), width=1); d.text((2, yy - 6), t, fill=(200, 0, 0), font=FONT)
out = out.resize((out.width * 2, out.height * 2), Image.NEAREST); out.save(sys.argv[1])
