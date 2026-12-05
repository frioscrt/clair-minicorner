# Tính khung bao của từng icon (bỏ phần trong suốt) cho chế độ "mặc ảnh vẽ".
# Chạy lại khi thêm/sửa icon: python3 tao-khung.py  -> ghi icon/khung.json
# Mỗi món: [x, y, rộng, cao, cột tách đôi] (cột tách = chỗ hở giữa đôi tất/giày/khuyên, tính theo ảnh 144px).
import json, os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, "icon"); out = {}
for slot in sorted(os.listdir(root)):
    d = os.path.join(root, slot)
    if not os.path.isdir(d): continue
    for f in sorted(os.listdir(d)):
        if not f.endswith(".webp"): continue
        a = Image.open(os.path.join(d, f)).convert("RGBA").getchannel("A")
        x0, y0, x1, y1 = a.getbbox(); w, h = x1 - x0, y1 - y0
        px = a.load(); col = [sum(px[x, y] > 40 for y in range(y0, y1)) for x in range(x0, x1)]
        lo, hi = int(w * 0.3), int(w * 0.7)
        split = x0 + min(range(lo, hi), key=lambda i: (col[i], abs(i - w / 2)))
        out[f"{slot}/{f[:-5]}"] = [x0, y0, w, h, split]
json.dump(out, open(os.path.join(root, "khung.json"), "w"), separators=(",", ":"))
print(len(out), "món")
