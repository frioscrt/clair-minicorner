# Cắt hình máy gacha thường Lumi Capsule (phố Neon Y2K) từ tờ ref 37 (tham-khao/lo-trinh/37-may-gacha-neon.jpg), chấm về lưới điểm ảnh, xoá nền.
# Chạy: python3 song/cong-cu-gacha-thuong.py   (trong games/fashionista) -> icon/gacha/thuong/*.png
# Dùng chung hàm chấm lưới / xoá nền với máy Maison Pearl (song/cong-cu-gacha-ui.py).
import importlib.util, os, sys
from PIL import Image
spec = importlib.util.spec_from_file_location("ui", os.path.join(os.path.dirname(__file__), "cong-cu-gacha-ui.py"))
src = open(spec.origin, encoding="utf-8").read().split("# --- tờ 58")[0]   # chỉ lấy phần hàm, không chạy lại phần cắt máy Pearl
ui = {}; exec(compile(src, spec.origin, "exec"), ui)
grid, unbg, comps, shrink = ui["grid"], ui["unbg"], ui["comps"], ui["shrink"]
S = Image.open("tham-khao/lo-trinh/37-may-gacha-neon.jpg").convert("RGB")
O = "icon/gacha/thuong/"; os.makedirs(O, exist_ok=True)
CELL = 4.5

def cut(box, name, cell=CELL, bg=True, **kw):
    o = grid(S.crop(box), cell)
    if bg: o = unbg(o, **kw)
    bb = o.getbbox()
    if bg and bb: o = o.crop(bb)
    o.save(O + name + ".png"); print(name, o.size); return o

# máy (bản đêm, thân hồng). Nền phố đêm lẫn màu quả cầu kính, nên lấy nền ra hai lần: ở bản đêm và ở bản ngày cùng tờ
# (lệch 511 điểm sang phải), chỉ giữ ô cả hai bản đều là máy, rồi giữ mảng lớn nhất và lấp lỗ bên trong.
BOX = (338, 78, 578, 416); DX = 511
TRIM = [(0, 45, 5, 74), (50, 46, 53, 63)]
def machine():
    n = unbg(grid(S.crop(BOX), CELL), tol=14, nb=4, keep=0, fringe=False)
    d = unbg(grid(S.crop((BOX[0] + DX, BOX[1], BOX[2] + DX, BOX[3])), CELL), tol=24, nb=4, keep=0, fringe=False)
    N, D, raw = n.load(), d.load(), grid(S.crop(BOX), CELL).load(); W, H = n.size
    for j in range(H):
        for i in range(W):
            if not D[i, j][3]: N[i, j] = (0, 0, 0, 0)
    big = set(max(comps(N, W, H), key=len))
    for j in range(H):
        for i in range(W):
            if (i, j) not in big: N[i, j] = (0, 0, 0, 0)
    # lấp lỗ: ô trong suốt không loang ra được tới mép thì lấy lại màu gốc
    out = set(); st = [(i, j) for i in range(W) for j in (0, H - 1)] + [(i, j) for j in range(H) for i in (0, W - 1)]
    while st:
        i, j = st.pop()
        if (i, j) in out or not (0 <= i < W and 0 <= j < H) or N[i, j][3]: continue
        out.add((i, j)); st += [(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)]
    for j in range(H):
        for i in range(W):
            if not N[i, j][3] and (i, j) not in out: N[i, j] = raw[i, j]
    n = n.crop(n.getbbox()); P = n.load()
    for (x0, y0, x1, y1) in TRIM:   # mẩu lan can / cột đèn dính vào mép máy
        for y in range(y0, y1):
            for x in range(x0, x1): P[x, y] = (0, 0, 0, 0)
    n = n.crop(n.getbbox()); n.save(O + "may.png"); print("may", n.size); return n
m = machine()
shrink(m, 42, 60).save(O + "may-pho.png"); print("may-pho", (42, 60))

# chuỗi quay (5 ô, giữ nền hồng của ô)
for n, box in enumerate([(156, 474, 332, 636), (373, 474, 546, 636), (588, 474, 762, 636), (803, 474, 978, 636), (1020, 474, 1197, 636)], 1):
    cut(box, f"quay-{n}", bg=False)
# viên nang theo độ hiếm (thường / hiếm / rất hiếm / sự kiện)
for k, box in {"common": (212, 708, 348, 832), "rare": (482, 708, 616, 832), "super": (712, 700, 910, 832), "event": (1002, 708, 1148, 832)}.items():
    cut(box, "vien-" + k, tol=8, keep=30)
# khung thẻ theo độ hiếm
for k, box in {"common": (246, 900, 408, 1048), "rare": (592, 890, 768, 1048), "super": (930, 878, 1130, 1048)}.items():
    cut(box, "khung-" + k, tol=14, keep=0, fringe=False)
# vé, lượt miễn phí, vé sự kiện, mảnh, thước bảo hiểm
for k, box in {"ve": (214, 1132, 304, 1200), "ve-free": (394, 1132, 474, 1200), "ve-event": (564, 1132, 658, 1200),
               "manh": (730, 1130, 786, 1202), "thuoc": (982, 1146, 1208, 1196)}.items():
    cut(box, k, tol=18, keep=8)

# viên nang trắng (×10: rơi xuống trước, lộ màu sau) = viên thường tô xám
g = Image.open(O + "vien-common.png").convert("RGBA"); px = g.load()
for y in range(g.height):
    for x in range(g.width):
        c = px[x, y]
        if c[3]: l = sum(c[:3]) // 3; px[x, y] = (min(255, l + 22), min(255, l + 18), min(255, l + 30), 255)
g.save(O + "vien-trang.png")

# --- tờ 63: hình nhỏ của bảng máy (nút, chữ, khung bảng dựng bằng HTML theo màu tờ 63) ---
S = Image.open("tham-khao/lo-trinh/63-bang-may-thuong.png").convert("RGB")
for k, box in {"sao-day": (584, 930, 607, 956), "sao-rong": (584, 843, 607, 869), "mat-troi": (1048, 848, 1082, 882),
               "trang": (1052, 908, 1084, 944), "xu": (1428, 858, 1496, 902)}.items():
    cut(box, k, cell=1.7, tol=14, keep=6)   # chữ NEW! đặt bằng HTML (chấm từ tờ ra chữ nhoè)
