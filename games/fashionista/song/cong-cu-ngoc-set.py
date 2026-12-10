# Viên ngọc của set Special Limited (nhuộm đồ PR 4, Clair chốt 10/12): cắt ô "Set Icon" trên tờ ref của set,
# đặt vào khung viên ngọc cắt mài (mặt trên phẳng, đáy nhọn), viền theo màu set, vạch mặt cắt + chấm lóa.
# Chạy: python3 games/fashionista/song/cong-cu-ngoc-set.py  → icon/gacha/ngoc-<set>.png (36 × 40)
from PIL import Image, ImageDraw
import os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SETS = {
  # set: (tờ ref, ô Set Icon trên tờ (trái, trên, phải, dưới), viền đậm, viền sáng)
  "gala": ("tham-khao/lo-trinh/39-set-lantern-tide-gala.jpg", (996, 1034, 1176, 1206), (138, 82, 40), (255, 226, 122)),
  "virtual": ("tham-khao/lo-trinh/40-set-virtual-realm.jpg", (994, 1032, 1178, 1210), (90, 40, 140), (200, 182, 255)),
}
W, H = 36, 40
# viên ngọc: mặt bàn trên (y 2), vai (y 12), đáy nhọn (y 38)
OUT = [(9, 2), (26, 2), (34, 12), (17.5, 38), (1, 12)]
def inside(poly, x, y):
  c = False; n = len(poly)
  for i in range(n):
    (x1, y1), (x2, y2) = poly[i], poly[(i + 1) % n]
    if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
  return c
for sid, (ref, box, dark, light) in SETS.items():
  src = Image.open(os.path.join(ROOT, ref)).convert("RGB").crop(box)
  # chỉ lấy phần tròn bên trong (bỏ viền tròn của icon), phóng vừa thân ngọc
  s = src.size[0]; inner = src.crop((int(s * .14), int(s * .12), int(s * .86), int(s * .84))).resize((30, 30), Image.LANCZOS)
  im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); px = im.load(); ip = inner.load()
  for y in range(H):
    for x in range(W):
      if inside(OUT, x + .5, y + .5): px[x, y] = ip[min(29, max(0, x - 3)), min(29, max(0, y - 1))] + (255,)
  # mặt cắt: vạch vai + hai vạch xuống đáy, pha sáng nhẹ
  d = ImageDraw.Draw(im)
  sh = tuple(min(255, int(c * .5 + 255 * .5)) for c in light)
  for a, b in [((2, 12), (33, 12)), ((9, 2), (12, 12)), ((26, 2), (23, 12)), ((12, 12), (17, 36)), ((23, 12), (18, 36))]:
    for t in range(0, 41):
      x = round(a[0] + (b[0] - a[0]) * t / 40); y = round(a[1] + (b[1] - a[1]) * t / 40)
      if px[x, y][3]: r, g, bl, _ = px[x, y]; px[x, y] = (int(r * .55 + sh[0] * .45), int(g * .55 + sh[1] * .45), int(bl * .55 + sh[2] * .45), 255)
  # viền: điểm có màu giáp chỗ trống → viền đậm; mép trên trái sáng (đèn trên trái)
  edge = []
  for y in range(H):
    for x in range(W):
      if not px[x, y][3]: continue
      nb = [(x + dx, y + dy) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))]
      if any(not (0 <= X < W and 0 <= Y < H) or not px[X, Y][3] for X, Y in nb): edge.append((x, y))
  for x, y in edge: px[x, y] = (dark if (x > 17 or y > 12) else light) + (255,)
  # chấm lóa trên trái
  for x, y in [(8, 5), (9, 5), (8, 6), (6, 9)]: px[x, y] = (255, 255, 255, 255)
  out = os.path.join(ROOT, "icon/gacha", f"ngoc-{sid}.png"); im.save(out); print(out)
