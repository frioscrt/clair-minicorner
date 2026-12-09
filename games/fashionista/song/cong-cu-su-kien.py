# Cắt banner + icon sự kiện lễ từ tờ ref set (tham-khao/lo-trinh/29–32-set-*.jpg), Clair chốt 09/12 (5A: chưa cần tờ ChatGPT riêng).
# Chạy: python3 song/cong-cu-su-kien.py   (trong games/fashionista) -> icon/su-kien/<lễ>-banner.jpg, <lễ>-icon.png
# Thêm lễ = thêm một dòng CUT: ô "Event Banner" (bỏ dòng chữ dưới khung) và ô "Set Icon" (khung tròn) đo trên tờ.
from PIL import Image, ImageDraw
import os
T = "tham-khao/lo-trinh/"; O = "icon/su-kien/"
os.makedirs(O, exist_ok=True)
CUT = {
    "halloween": ("31-set-midnight-candy.jpg", (180, 996, 928, 1192), (1000, 1013, 1167, 1180)),
}
for ev, (f, bn, ic) in CUT.items():
    im = Image.open(T + f).convert("RGB")
    im.crop(bn).save(O + ev + "-banner.jpg", quality=90)
    c = im.crop(ic).resize((96, 96), Image.LANCZOS).convert("RGBA")
    m = Image.new("L", (96, 96), 0); ImageDraw.Draw(m).ellipse((1, 1, 94, 94), fill=255)
    c.putalpha(m); c.save(O + ev + "-icon.png")
    print(ev, "ok")
