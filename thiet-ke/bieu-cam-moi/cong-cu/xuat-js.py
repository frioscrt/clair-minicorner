# Xuất nét mặt + dấu hiệu của một tờ ra file JS cho game.
#   python3 xuat-js.py to.jpg canh.json da.json dax.json dang.json ten1,ten2,... ra.json
# ra.json gộp dần: chạy cho tờ nào thì ghi đè các tên của tờ đó, giữ tên tờ khác.
import sys, json, os
from PIL import Image
from importlib import import_module
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
T = import_module("tach")
to, canh, da, dax, dang, ten, ra = sys.argv[1:8]
tay = json.load(open(sys.argv[8])) if len(sys.argv) > 8 else {}
# vùng xoá khi thay bằng mẫu vẽ tay (khung 72): mắt trái, mắt phải (soi gương x -> 71 - x), miệng
EYE_L = (19, 32, 31, 48); EYE_R = (71 - 32, 71 - 19, 31, 48); MOUTH = (30, 41, 45, 53)
sheet = Image.open(to); F = json.load(open(canh)); da = json.load(open(da)); dax = json.load(open(dax)); sil = json.load(open(dang))
CX = [(190, 505), (522, 830), (848, 1153), (1172, 1510)]; CY = [(78, 335), (385, 640), (690, 945)]
A = T.sheet_roles(sheet, F, da, dax)
out = json.load(open(ra)) if os.path.exists(ra) else {}
for n, k in enumerate(ten.split(",")):
    R = A[n]; t = tay.get(k, {})
    if t.get("cu"): out.pop(k, None); continue      # Clair chọn giữ bản cũ (vẽ bằng code)
    def clear(b):
        for y in range(b[2], b[3] + 1):
            for x in range(b[0], b[1] + 1): R[y][x] = "."
    if t.get("face") is False: clear((0, len(R[0]) - 1, 0, len(R) - 1))   # nét máy hỏng cả mặt (mặt tô màu): bỏ hết
    if t.get("eyes") or t.get("eyesL"): clear(EYE_L)
    if t.get("eyes") or t.get("eyesR"): clear(EYE_R)
    if t.get("mouth"): clear(MOUTH)
    for y in range(len(R)):
        for x in range(len(R[0])):
            if R[y][x] == "b": R[y][x] = "."      # mày: game vẽ
    pts = [(x, y) for y, r in enumerate(R) for x, ch in enumerate(r) if ch != "."]
    if pts:
        x0 = min(p[0] for p in pts); x1 = max(p[0] for p in pts); y0 = min(p[1] for p in pts); y1 = max(p[1] for p in pts)
        face = dict(x=x0, y=y0, rows=["".join(R[y][x0:x1 + 1]) for y in range(y0, y1 + 1)])
    else: face = dict(x=0, y=0, rows=[])      # cả mặt dùng mẫu vẽ tay
    c, r = CX[n % 4], CY[n // 4]
    sym = T.symbols(sheet, F[n], (c[0], r[0], c[1], r[1]), sil)
    if t.get("sym") is False: sym = None     # dấu hiệu máy lấy hỏng: bỏ, dùng "extras" vẽ bằng code
    out[k] = dict(face=face, sym=sym, **{a: b for a, b in t.items() if a in ("eyes", "eyesL", "eyesR", "mouth", "extras", "bo")})
json.dump(out, open(ra, "w"), indent=0, ensure_ascii=False)
print("đã ghi", len(out), "biểu cảm")
