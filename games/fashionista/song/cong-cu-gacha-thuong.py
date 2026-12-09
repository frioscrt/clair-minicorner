# Cắt hình máy gacha thường Lumi Capsule (phố Neon Y2K) từ tờ ref 37 (tham-khao/lo-trinh/37-may-gacha-neon.jpg), chấm về lưới điểm ảnh, xoá nền.
# Chạy: python3 song/cong-cu-gacha-thuong.py   (trong games/fashionista) -> icon/gacha/thuong/*.png
# Dùng chung hàm chấm lưới / xoá nền với máy Maison Pearl (song/cong-cu-gacha-ui.py).
import importlib.util, os, sys
from PIL import Image, ImageFilter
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
TRIM = [(0, 45 / 74, 5 / 52, 1), (50 / 52, 46 / 74, 1, 63 / 74)]   # mẩu lan can / cột đèn dính mép máy (tính theo phần của khung máy)
def mask(cell):
    n = unbg(grid(S.crop(BOX), cell), tol=14, nb=4, keep=0, fringe=False)
    d = unbg(grid(S.crop((BOX[0] + DX, BOX[1], BOX[2] + DX, BOX[3])), cell), tol=24, nb=4, keep=0, fringe=False)
    N, D = n.load(), d.load(); W, H = n.size
    for j in range(H):
        for i in range(W):
            if not D[i, j][3]: N[i, j] = (0, 0, 0, 0)
    big = set(max(comps(N, W, H), key=len))
    out = set(); st = [(i, j) for i in range(W) for j in (0, H - 1)] + [(i, j) for j in range(H) for i in (0, W - 1)]
    while st:
        i, j = st.pop()
        if (i, j) in out or not (0 <= i < W and 0 <= j < H) or (i, j) in big: continue
        out.add((i, j)); st += [(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)]
    m = Image.new("L", (W, H), 0); M = m.load()
    for j in range(H):
        for i in range(W):
            if (i, j) not in out: M[i, j] = 255
    x0, y0, x1, y1 = m.getbbox(); bw, bh = x1 - x0, y1 - y0
    for (a, b, c, e) in TRIM:
        for y in range(y0 + int(b * bh), y0 + int(e * bh)):
            for x in range(x0 + int(a * bw), x0 + int(c * bw)): M[x, y] = 0
    return m
# 09/12 (Clair: máy nhìn thô): tờ không theo lưới đều nên chấm theo ô ra lốm đốm. Giờ: lấy nền ra ở độ phân giải cao (ô 1,5),
# thu nhỏ ảnh gốc mượt (LANCZOS) về đúng cỡ, ép về ít màu (không rải hạt), làm sạch hạt lẻ, rồi viền lại mép ngoài bằng màu tối nhất.
def machine(w, colors, sharp=0):
    cell = 1.5; m = mask(cell); src = grid(S.crop(BOX), 1.0).convert("RGB").resize(m.size, Image.LANCZOS)
    bb = m.getbbox(); m = m.crop(bb); src = src.crop(bb)
    h = round(w * m.height / m.width)
    rgb = src.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1, percent=sharp, threshold=2)); a = m.resize((w, h), Image.LANCZOS).point(lambda v: 255 if v > 120 else 0)
    q = rgb.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB"); P = q.load(); A = a.load()
    for _ in range(2):   # ô lẻ khác hẳn cả 4 ô quanh mà 3/4 ô quanh cùng một màu thì theo màu đó
        Q = q.copy(); R = Q.load()
        for y in range(1, h - 1):
            for x in range(1, w - 1):
                nb = [R[x + 1, y], R[x - 1, y], R[x, y + 1], R[x, y - 1]]
                if R[x, y] not in nb:
                    c = max(set(nb), key=nb.count)
                    if nb.count(c) >= 3: P[x, y] = c
    dark = min({P[x, y] for y in range(h) for x in range(w) if A[x, y]}, key=lambda c: sum(c))
    o = Image.new("RGBA", (w, h)); O_ = o.load()
    for y in range(h):
        for x in range(w):
            if not A[x, y]: continue
            edge = any(not (0 <= X < w and 0 <= Y < h) or not A[X, Y] for X, Y in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
            O_[x, y] = (dark if edge else P[x, y]) + (255,)
    return o
m = machine(104, 40); m.save(O + "may.png"); print("may", m.size)          # bảng máy (to gấp đôi ngoài phố)
mp = machine(72, 40, 120); mp.save(O + "may-pho.png"); print("may-pho", mp.size)  # ngoài phố (cao gần 3/4 Lina, như máy gacha thật)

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
