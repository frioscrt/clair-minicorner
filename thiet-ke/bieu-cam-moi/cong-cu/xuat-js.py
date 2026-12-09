# Xuất nét mặt + dấu hiệu của một tờ ra file JS cho game.
#   python3 xuat-js.py to.jpg canh.json da.json dax.json dang.json ten1,ten2,... ra.json
# ra.json gộp dần: chạy cho tờ nào thì ghi đè các tên của tờ đó, giữ tên tờ khác.
import sys, json, os
from PIL import Image
from importlib import import_module
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
T = import_module("tach")
to, canh, da, dax, dang, ten, ra = sys.argv[1:8]
sheet = Image.open(to); F = json.load(open(canh)); da = json.load(open(da)); dax = json.load(open(dax)); sil = json.load(open(dang))
CX = [(190, 505), (522, 830), (848, 1153), (1172, 1510)]; CY = [(78, 335), (385, 640), (690, 945)]
A = T.sheet_roles(sheet, F, da, dax)
out = json.load(open(ra)) if os.path.exists(ra) else {}
for n, k in enumerate(ten.split(",")):
    R = A[n]; pts = [(x, y) for y, r in enumerate(R) for x, ch in enumerate(r) if ch != "."]
    x0 = min(p[0] for p in pts); x1 = max(p[0] for p in pts); y0 = min(p[1] for p in pts); y1 = max(p[1] for p in pts)
    face = dict(x=x0, y=y0, rows=["".join(R[y][x0:x1 + 1]) for y in range(y0, y1 + 1)])
    c, r = CX[n % 4], CY[n // 4]
    sym = T.symbols(sheet, F[n], (c[0], r[0], c[1], r[1]), sil)
    out[k] = dict(face=face, sym=sym)
json.dump(out, open(ra, "w"), indent=0, ensure_ascii=False)
print("đã ghi", len(out), "biểu cảm")
