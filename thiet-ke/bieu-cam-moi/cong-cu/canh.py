# Canh mỗi ô mặt trên tờ ChatGPT về lưới mặt Lina trong game (52 × 62 ô, vùng x 10–61, y 4–65 của khung 72 × 144).
# Cách: tìm tỉ lệ + độ dời sao cho vùng tóc (nâu) trên tờ trùng nhiều nhất với tóc trong ảnh mặt hiện tại.
import sys, json, numpy as np
from PIL import Image
HERE = __file__.rsplit("/", 1)[0]
GAME = np.asarray(Image.open(f"{HERE}/../mat-lina-hien-tai.png").convert("RGB"))[5::10, 5::10].astype(int)   # 62 × 52

def hair_mask(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # tờ 3, 4 tóc sáng hơn tờ 1 (đỏ ~189): trần nới lên 235 / 175 / 135, ảnh game không đổi
    return (r > 120) & (r < 235) & (g > 70) & (g < 175) & (b > 40) & (b < 135) & (r - b > 60)

GH = hair_mask(GAME)

def cards(sheet):
    """các ô (thẻ) trên tờ: 4 cột × 3 hàng, dò theo nền kem trắng của thẻ"""
    a = np.asarray(sheet).astype(int)
    cream = (a[..., 0] > 245) & (a[..., 1] > 235) & (a[..., 2] > 220)
    cols = cream.mean(0) > 0.3; rows = cream.mean(1) > 0.3
    def runs(m, mn):
        out, s = [], None
        for i, v in enumerate(list(m) + [False]):
            if v and s is None: s = i
            if not v and s is not None:
                if i - s >= mn: out.append((s, i)); s = None
                else: s = None
        return out
    return runs(cols, 150), runs(rows, 150)

def fit(sheet, box):
    a = np.asarray(sheet.crop(box).convert("RGB")).astype(int)
    hm = hair_mask(a)
    best = None
    for sc in np.arange(3.3, 5.0, 0.05):
        H, W = 62, 52
        for oy in range(0, max(1, int(a.shape[0] - H * sc)), 2):
            for ox in range(0, max(1, int(a.shape[1] - W * sc)), 2):
                ys = (oy + (np.arange(H) + 0.5) * sc).astype(int); xs = (ox + (np.arange(W) + 0.5) * sc).astype(int)
                if ys[-1] >= a.shape[0] or xs[-1] >= a.shape[1]: continue
                m = hm[np.ix_(ys, xs)]
                s = (m & GH).sum() / max(1, (m | GH).sum())
                if not best or s > best[0]: best = (s, sc, ox, oy)
    s, sc, ox, oy = best
    # tinh chỉnh từng điểm ảnh
    for _ in range(2):
        for dsc in np.arange(-0.04, 0.05, 0.01):
            for dy in range(-2, 3):
                for dx in range(-2, 3):
                    S, X, Y = sc + dsc, ox + dx, oy + dy
                    ys = (Y + (np.arange(62) + 0.5) * S).astype(int); xs = (X + (np.arange(52) + 0.5) * S).astype(int)
                    if ys.min() < 0 or xs.min() < 0 or ys[-1] >= a.shape[0] or xs[-1] >= a.shape[1]: continue
                    m = hm[np.ix_(ys, xs)]; v = (m & GH).sum() / max(1, (m | GH).sum())
                    if v > s: s, sc, ox, oy = v, S, X, Y
    return dict(iou=round(float(s), 3), sc=round(float(sc), 3), x=int(box[0] + ox), y=int(box[1] + oy))

if __name__ == "__main__":
    sheet = Image.open(sys.argv[1]).convert("RGB")
    # tờ 1536 × 1024: 4 cột × 3 hàng thẻ (đo trên 4 tờ 09/12, giống nhau), lấy phần trên nhãn
    cx = [(190, 505), (522, 830), (848, 1153), (1172, 1510)]
    cy = [(78, 335), (385, 640), (690, 945)]
    print("cột", cx, "hàng", cy, file=sys.stderr)
    out = []
    for r in cy:
        for c in cx:
            f = fit(sheet, (c[0], r[0], c[1], r[1])); out.append(f)
            f["dat"] = f["iou"] >= 0.6 and 3.6 <= f["sc"] <= 4.4     # tóc khớp dưới 60% hoặc cỡ lạ: không phải mặt Lina
            print(("ĐẠT  " if f["dat"] else "TRƯỢT"), f, file=sys.stderr)
    bad = sum(not f["dat"] for f in out)
    print(f"{12 - bad}/12 ô canh được" + (f", {bad} ô TRƯỢT: đừng dùng tờ này" if bad else ""), file=sys.stderr)
    json.dump(out, open(sys.argv[2], "w"), indent=1)
