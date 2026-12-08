# Cắt hình giao diện máy gacha Maison Pearl từ tờ ref 58–62 (tham-khao/lo-trinh/), chấm về lưới điểm ảnh, xoá nền.
# Chạy: python3 song/cong-cu-gacha-ui.py   (trong games/fashionista) -> icon/gacha/ui/*.png
# Mỗi ô lưới lấy màu xuất hiện nhiều nhất (sau khi gom còn 48 màu), nền loang từ mép rồi xoá; mảng rời nhỏ (sao lấp lánh) bỏ.
from PIL import Image, ImageOps
from collections import Counter
import os
T = "tham-khao/lo-trinh/"; O = "icon/gacha/ui/"
os.makedirs(O, exist_ok=True)
SH = {k: Image.open(T + f).convert("RGB") for k, f in {58: "58-may-maison-pearl.png", 60: "60-man-quay.png", 61: "61-ket-qua.png", 62: "62-xem-set-doi-manh.png"}.items()}

def grid(im, cell):
    W, H = max(1, round(im.width / cell)), max(1, round(im.height / cell))
    q = im.quantize(colors=48, method=Image.Quantize.MEDIANCUT).convert("RGB"); px = q.load(); o = Image.new("RGBA", (W, H))
    for j in range(H):
        for i in range(W):
            cnt = Counter(px[x, y] for y in range(int(j * cell + cell * .2), int((j + 1) * cell - cell * .2) + 1)
                          for x in range(int(i * cell + cell * .2), int((i + 1) * cell - cell * .2) + 1) if x < im.width and y < im.height)
            o.putpixel((i, j), (cnt.most_common(1)[0][0] if cnt else px[min(int(i * cell), im.width - 1), min(int(j * cell), im.height - 1)]) + (255,))
    return o

def comps(P, W, H):
    seen = set(); out = []
    for j in range(H):
        for i in range(W):
            if P[i, j][3] and (i, j) not in seen:
                st = [(i, j)]; c = []; seen.add((i, j))
                while st:
                    x, y = st.pop(); c.append((x, y))
                    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if 0 <= nx < W and 0 <= ny < H and P[nx, ny][3] and (nx, ny) not in seen: seen.add((nx, ny)); st.append((nx, ny))
                out.append(c)
    return out

def unbg(o, tol=20, keep=30, nb=3, fringe=True):
    P = o.load(); W, H = o.size
    edge = Counter([P[i, 0][:3] for i in range(W)] + [P[i, H - 1][:3] for i in range(W)] + [P[0, j][:3] for j in range(H)] + [P[W - 1, j][:3] for j in range(H)])
    bgs = [k for k, _ in edge.most_common(nb)]
    near = lambda p: min(sum((p[k] - b[k]) ** 2 for k in range(3)) for b in bgs) <= tol * tol
    st = [(i, 0) for i in range(W)] + [(i, H - 1) for i in range(W)] + [(0, j) for j in range(H)] + [(W - 1, j) for j in range(H)]; seen = set()
    while st:
        i, j = st.pop()
        if (i, j) in seen or not (0 <= i < W and 0 <= j < H): continue
        seen.add((i, j))
        if P[i, j][3] == 0 or near(P[i, j]): P[i, j] = (0, 0, 0, 0); st += [(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)]
    if keep:
        for c in comps(P, W, H):
            if len(c) < keep:
                for x, y in c: P[x, y] = (0, 0, 0, 0)
    if fringe:
        for _ in range(2):
            rm = [(i, j) for j in range(H) for i in range(W) if P[i, j][3] and min(P[i, j][:3]) > 205 and max(P[i, j][:3]) - min(P[i, j][:3]) < 40
                  and any(not (0 <= x < W and 0 <= y < H) or P[x, y][3] == 0 for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)))]
            for i, j in rm: P[i, j] = (0, 0, 0, 0)
    return o

def cut(sh, box, cell, name, bg=True, **kw):
    o = grid(SH[sh].crop(box), cell)
    if bg: o = unbg(o, **kw)
    o.save(O + name + ".png"); print(name, o.size); return o

def shrink(im, w, h):
    r = im.resize((w, h), Image.LANCZOS); p = r.load()
    for y in range(h):
        for x in range(w):
            c = p[x, y]; p[x, y] = c[:3] + (255,) if c[3] > 110 else (0, 0, 0, 0)
    return r

# --- tờ 58: máy, ngọc, vé, mảnh ---
big = cut(58, (1065, 130, 1515, 955), 4.3, "may", tol=40, keep=200)
shrink(Image.open(O + "may.png"), 32, 58).save(O + "may-pho.png")
cl = grid(SH[58].crop((338, 198, 545, 432)), 4.4); P = cl.load()
for j in range(cl.height):
    for i in range(cl.width):
        c = P[i, j]
        if not c[0] > c[2] + 6: P[i, j] = (0, 0, 0, 0)
best = max(comps(P, *cl.size), key=len); keepset = set(best)
for j in range(cl.height):
    for i in range(cl.width):
        if (i, j) not in keepset: P[i, j] = (0, 0, 0, 0)
cl.save(O + "may-phu.png"); shrink(cl, 39, 44).save(O + "may-phu-pho.png")
for k, box in {"gift": (172, 555, 312, 692), "common": (400, 555, 540, 692), "rare": (630, 555, 770, 692)}.items():
    cut(58, box, 3.5, "ngoc-" + k, tol=18, keep=30)
sp = cut(58, (820, 515, 1030, 695), 3.5, "ngoc-set-vm", tol=18, keep=60)
bb = sp.getbbox(); sp = sp.crop(bb); sp.save(O + "ngoc-set-vm.png")
# ngọc set không vương miện: phần dưới 39 hàng
w, h = sp.size; ps = sp.crop((0, h - 40, w, h)); pp = ps.load(); cx = (ps.width - 1) / 2; cy = 21
for y in range(ps.height):
    for x in range(ps.width):
        if (x - cx) ** 2 + (y - cy) ** 2 > 19.3 ** 2: pp[x, y] = (0, 0, 0, 0)
ps.crop(ps.getbbox()).save(O + "ngoc-set.png")
sp.crop((0, 0, w, h - 35)).save(O + "vuong-mien.png")
g = Image.open(O + "ngoc-gift.png"); px = g.load()
for y in range(g.height):
    for x in range(g.width):
        c = px[x, y]
        if c[3]: l = sum(c[:3]) // 3; px[x, y] = (min(255, l + 22), min(255, l + 20), min(255, l + 34), 255)
g.save(O + "ngoc-trang.png")
cut(58, (155, 800, 345, 915), 3.5, "ve", tol=18, keep=30)
cut(58, (420, 830, 520, 915), 3.5, "manh", tol=18, keep=20)

# --- tờ 60: các khung quay, tia theo độ hiếm, khay ×10 ---
for n, box in enumerate([(154, 98, 420, 302), (458, 98, 714, 302), (751, 98, 972, 302), (1010, 98, 1232, 302), (1268, 98, 1492, 302)], 1):
    cut(60, box, 3.5, f"quay-{n}", bg=False)
for k, box in {"gift": (156, 402, 518, 552), "common": (564, 402, 916, 552), "rare": (962, 402, 1318, 552), "set": (1364, 402, 1746, 552)}.items():
    cut(60, box, 3.5, "no-" + k, bg=False)
tray = SH[60].crop((152, 636, 1756, 862)).copy(); tp = tray.load()
# xoá 11 viên ngọc có sẵn trên khay (và tia sáng quanh viên vàng): mỗi hàng nội suy giữa mép trái và mép phải của vùng ngọc
blobs = [(597, 680, 50), (752, 680, 50), (905, 680, 50), (1058, 680, 50), (1210, 680, 50), (553, 782, 50), (705, 782, 50), (862, 770, 96), (1015, 782, 50), (1158, 782, 50), (1290, 782, 50)]
for cx, cy, r in blobs:
    cx -= 152; cy -= 636
    for y in range(max(0, cy - r), min(tray.height, cy + r)):
        dy = abs(y - cy); half = int((r * r - dy * dy) ** .5) if dy < r else 0
        if not half: continue
        a, b = max(0, cx - half - 2), min(tray.width - 1, cx + half + 2); ca, cb = tp[a, y], tp[b, y]
        for x in range(a + 1, b):
            t = (x - a) / (b - a); tp[x, y] = tuple(round(ca[k] + (cb[k] - ca[k]) * t) for k in range(3))
tray.paste(ImageOps.mirror(tray.crop((0, 0, 260, tray.height))), (tray.width - 260, 0))   # rèm phải = rèm trái lật (bỏ nút SKIP có sẵn)
o = grid(tray, 3.5); o.save(O + "khay.png"); print("khay", o.size)
lc = grid(SH[60].crop((152, 636, 330, 862)), 3.5); lc.save(O + "rem.png"); print("rem", lc.size)

# --- tờ 61: khung thẻ theo độ hiếm (bỏ đồ trang trí ở giữa mép trên, trang trí cắt riêng) ---
def frame(box, name, top):
    o = cut(61, box, 3.5, name, tol=14, keep=0, fringe=False); P = o.load(); W, H = o.size
    src = W // 4
    for y in range(0, top):
        for x in range(src + 1, W - src):
            P[x, y] = P[src, y]
    o.save(O + name + ".png")
frame((60, 686, 196, 822), "khung-gift", 6)
frame((276, 686, 414, 822), "khung-common", 6)
frame((494, 686, 630, 822), "khung-rare", 6)
frame((706, 698, 848, 822), "khung-set", 3)
cut(61, (112, 686, 142, 712), 3.5, "dinh-gift", tol=14, keep=4, fringe=False)
cut(61, (330, 686, 362, 712), 3.5, "dinh-common", tol=14, keep=4, fringe=False)
cut(61, (544, 668, 582, 702), 3.5, "sao-rare", tol=14, keep=6, fringe=False)
cut(61, (742, 668, 812, 712), 3.5, "vm-the", tol=14, keep=8, fringe=False)

# --- tờ 62: dấu tích, huy hiệu đủ set (xoá chữ in sẵn, chữ đặt bằng HTML) ---
cut(62, (1152, 832, 1232, 894), 3.5, "tich", tol=16, keep=10)
ro = SH[62].crop((1298, 790, 1488, 936)).copy(); rp = ro.load()
fill = Counter(rp[x, y] for x in range(42, 60) for y in range(70, 80)).most_common(1)[0][0]
for y in range(34, 92):
    for x in range(36, 156):
        if ((x - 96) / 58) ** 2 + ((y - 62) / 29) ** 2 <= 1: rp[x, y] = fill
o = unbg(grid(ro, 3.5), tol=16, keep=20); o.save(O + "huy-hieu.png"); print("huy-hieu", o.size)
