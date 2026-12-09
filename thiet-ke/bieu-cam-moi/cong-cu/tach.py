# Tách nét mặt (mắt, mày, miệng, má) + dấu hiệu từ các ô đã canh, theo khung 72 × 72 trên cùng của Lina.
import sys, json, numpy as np
from PIL import Image
from importlib import import_module
sys.path.insert(0, __file__.rsplit("/", 1)[0])
grid = import_module("lay-o").grid
OX, OY = 10, 4          # ô (0,0) của lưới mặt = điểm (10, 4) trên khung

def frame_grid(sheet, f):
    """lưới 72 × 72 theo khung game (mở rộng ra ngoài vùng mặt để bắt cả dấu hiệu)"""
    g = dict(f); g["x"] = f["x"] - OX * f["sc"]; g["y"] = f["y"] - OY * f["sc"]
    return grid(sheet, g, W=72, H=72)

# ---------- phân vai màu ----------
# vai giống mẫu chữ trong bieu-cam.js: g mi · U D B k S L W mắt (đổi theo look.eye) · b mày (theo màu tóc)
# l o q w miệng · c má hồng (phủ mờ lên da) · t T nước mắt · . để nguyên (da/tóc của game)
EYE_Y0, EYE_Y1 = 33, 47          # dải mắt trên khung (mi trên tới mi dưới)
MOUTH_Y0 = 46                    # miệng từ đây trở xuống

def lum(c): return 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]

def role(c, x, y, pure, ext):
    r, g, b = (int(v) for v in c); L = lum(c); mx, mn = max(r, g, b), min(r, g, b)
    if not ext: return "."
    white = mn > 215 and mx - mn < 22 and b >= r - 6       # trắng hơi xanh: chấm sáng mắt, răng (da thì đỏ hơn xanh)
    skinlike = r > 235 and g > 190 and b > 175 and r - b < 70
    if skinlike and not white: return "."
    blue = b > r + 15 and b >= g
    if y < MOUTH_Y0 or not pure:
        if white and EYE_Y0 <= y <= EYE_Y1: return "W"
        if blue:
            if L < 45: return "D"
            if L < 75: return "U"
            if L < 110: return "B"
            if L < 150: return "k"
            if L < 200: return "S"
            return "L"
        if L < 95 and r >= b - 10:
            return "b" if y < EYE_Y0 + 1 and pure else "g"
        if pure and r > 225 and 120 < g < 205 and r - g > 40 and y >= EYE_Y1 - 3: return "c"
        return "."
    # vùng miệng
    if white: return "w"
    if blue and L > 120: return "t"
    if L < 95: return "l"
    if r > 225 and 120 < g < 205 and r - g > 40 and not (28 <= x <= 43 and y <= 53 and r - g > 80): return "c"
    if r - g > 90 and L < 150: return "o"
    if r - g > 60: return "q"
    return "."

def roles(G, da, dax):
    H, W = len(da), len(da[0])
    R = [[role(G[y][x], x, y, da[y][x], dax[y][x]) for x in range(W)] for y in range(H)]
    # bỏ điểm lẻ (không có hàng xóm cùng nhóm): nhiễu JPEG, lệch canh
    fam = lambda ch: "eye" if ch in "gUDBkSLW" else "mouth" if ch in "loqw" else ch
    out = [r[:] for r in R]
    for y in range(H):
        for x in range(W):
            ch = R[y][x]
            if ch == "." or ch == "W": continue
            n = sum(1 for a, b in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)) if 0 <= y+b < H and 0 <= x+a < W and fam(R[y+b][x+a]) == fam(ch))
            if n == 0 and not (ch == "l" and MOUTH_Y0 <= y <= 52): out[y][x] = "."   # miệng chấm 1 điểm thì giữ
    return out

MOUTH_X = (31, 41)
MOUTH_Y1 = 52
BROW_X = ((21, 32), (39, 50))

def sheet_roles(sheet, F, da, dax, keep=11):
    """vai màu cho cả tờ. Điểm nào giống nhau ở >= keep/12 ô thì là tóc/khung mặt cố định của ảnh, bỏ."""
    A = [roles(frame_grid(sheet, f).tolist(), da, dax) for f in F]
    H, W = len(da), len(da[0])
    for y in range(H):
        for x in range(W):
            vals = [R[y][x] for R in A]
            top = max(set(vals), key=vals.count)
            static = top != "." and vals.count(top) >= keep
            for R in A:
                ch = R[y][x]
                if ch == ".": continue
                if static and ch == top: R[y][x] = "."; continue
                if ch == "c": R[y][x] = "."; continue                    # má hồng: game tự vẽ
                if ch in "loqwt" and not (MOUTH_X[0] <= x <= MOUTH_X[1] and y <= MOUTH_Y1): R[y][x] = "."; continue
                if ch == "b" and not any(a <= x <= b for a, b in BROW_X): R[y][x] = "."; continue
                if ch in "gUDBkSLWb" and not dax[y][x]: R[y][x] = "."
                if ch in "gUDBkSLW" and not da[y][x] and y < EYE_Y0 + 1: R[y][x] = "."   # trên mi, ngoài da: tóc
    # nét dọc lẻ (sợi tóc, viền tóc): mày phải có hàng xóm ngang; mi ngoài vùng da phải có hàng xóm ngang
    for R in A:
        for _ in range(2):
            for y in range(H):
                for x in range(1, W - 1):
                    ch = R[y][x]
                    if ch == "b" and R[y][x - 1] != "b" and R[y][x + 1] != "b": R[y][x] = "."
                    if ch == "g" and not da[y][x] and R[y][x - 1] == "." and R[y][x + 1] == ".": R[y][x] = "."
    return A


# ---------- dấu hiệu quanh đầu (!, ?, ..., nét gật) ----------
def symbols(sheet, f, box, sil, k=4):
    """điểm khác nền thẻ, nằm ngoài dáng Lina (sil: 1 = có Lina, đã nới 1 điểm), trong lòng thẻ"""
    G = frame_grid(sheet, f); H, W = len(sil), len(sil[0])
    sc, X0, Y0 = f["sc"], f["x"] - OX * f["sc"], f["y"] - OY * f["sc"]
    pts = []
    for y in range(H):
        for x in range(W):
            if sil[y][x]: continue
            px, py = X0 + (x + 0.5) * sc, Y0 + (y + 0.5) * sc
            if not (box[0] + 10 < px < box[2] - 10 and box[1] + 12 < py < box[3] - 4): continue
            r, g, b = (int(v) for v in G[y][x])
            if r > 238 and g > 222 and b > 210 and abs(r - b) < 50: continue
            if r > 225 and g > 160 and b > 150 and r - b < 70: continue       # hồng nhạt: viền thẻ, quầng mờ
            pts.append((x, y, (r, g, b)))
    if not pts: return None
    # bỏ cụm nhỏ < 3 điểm
    S = {(x, y) for x, y, _ in pts}; keep = set(); seen = set()
    for p in S:
        if p in seen: continue
        st, comp = [p], []; seen.add(p)
        while st:
            q = st.pop(); comp.append(q)
            for a in (-1, 0, 1):
                for b in (-1, 0, 1):
                    n = (q[0] + a, q[1] + b)
                    if n in S and n not in seen: seen.add(n); st.append(n)
        xs_ = [q[0] for q in comp]; ys_ = [q[1] for q in comp]
        # bỏ: cụm nhỏ, nét 1 điểm dọc (viền tóc ảnh rộng hơn tóc game), cụm dưới ngang mắt (nhãn, viền thẻ)
        if len(comp) >= 4 and max(xs_) > min(xs_) and min(ys_) < 30: keep |= set(comp)
    pts = [p for p in pts if (p[0], p[1]) in keep]
    if not pts: return None
    # lấp ruột: điểm bị nét dấu hiệu bao kín (ruột tim hồng nhạt bị lọc lẫn với viền thẻ) thì lấy lại màu ảnh
    xs_, ys_ = [p[0] for p in pts], [p[1] for p in pts]
    bx0, bx1, by0, by1 = min(xs_) - 1, max(xs_) + 1, min(ys_) - 1, max(ys_) + 1
    out, st = set(), [(bx0, by0)]
    while st:
        q = st.pop()
        if q in out or q in keep or not (bx0 <= q[0] <= bx1 and by0 <= q[1] <= by1): continue
        out.add(q); st += [(q[0] + 1, q[1]), (q[0] - 1, q[1]), (q[0], q[1] + 1), (q[0], q[1] - 1)]
    for y in range(by0, by1 + 1):
        for x in range(bx0, bx1 + 1):
            if (x, y) not in out and (x, y) not in keep and 0 <= y < H and 0 <= x < W and not sil[y][x]:
                pts.append((x, y, tuple(int(v) for v in G[y][x])))
    C = np.array([c for _, _, c in pts], float)
    k = min(k, len(C)); cen = C[np.linspace(0, len(C) - 1, k).astype(int)]
    for _ in range(20):
        lab = ((C[:, None] - cen[None]) ** 2).sum(-1).argmin(1)
        cen = np.array([C[lab == i].mean(0) if (lab == i).any() else cen[i] for i in range(k)])
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    x0, y0 = min(xs), min(ys)
    rows = [["."] * (max(xs) - x0 + 1) for _ in range(max(ys) - y0 + 1)]
    for (x, y, _), l in zip(pts, lab): rows[y - y0][x - x0] = "abcdefgh"[l]
    pal = {"abcdefgh"[i]: "#%02x%02x%02x" % tuple(int(v) for v in cen[i]) for i in range(k) if (lab == i).any()}
    return dict(x=x0, y=y0, pal=pal, rows=["".join(r) for r in rows])
