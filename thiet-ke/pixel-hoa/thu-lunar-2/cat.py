#!/usr/bin/env python3
# Cắt tờ vẽ lại set Limited (đồ mặc sẵn trên người xám, luật vẽ chung mục 7b) thành lưới 72 × 144 của Lina.
# Đo người xám TỪNG Ô (đỉnh đầu, bề ngang đầu, đáy chân), nắn về khung Lina, mỗi điểm game lấy màu chiếm nhiều nhất
# trong vùng tờ tương ứng (bỏ nền trắng, bỏ xám người). Ra ảnh RGBA 72×144 (chưa ép màu) để dung.py ép về bảng màu set.
#   python3 cat.py <tờ.png> <thư mục ra> name:x0,y0,x1,y1 ...
import sys, os, numpy as np
from PIL import Image
from collections import deque, Counter

# mốc khung Lina (đo từ thiet-ke/dang-lina-chinh/ma-no-canh.png): đỉnh đầu 15, đầu rộng 38 (x 17–54, tâm 35.5),
# cổ 57.5, đáy háng 93.5, đáy chân 133.5
LY = dict(top=15, neck=57.5, crotch=93.5, foot=133.5)

# GREEN_OK (set Starry Holly): vải kẻ xanh rêu xỉn trên tờ (≈ 100,112,96) bị coi là xám người -> chỉ coi là xám khi xanh dương >= xanh lá
# (người xám luôn ngả lam, vải xanh lá thì g > b). Mặc định tắt, các set cũ cắt y như trước.
GREEN_OK = False
# WARM_OK (set Autumn Forest): ô kẻ nâu tím sẫm (≈ 124,85,100) bị coi là "xám nhạt" khi gộp ô -> chỉ coi là xám khi xanh dương >= đỏ - 8
# (người xám và viền của nó luôn ngả lam). Mặc định tắt.
WARM_OK = False
def is_grey(p):
    r, g, b = p[..., 0], p[..., 1], p[..., 2]
    mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b)
    out = (mx - mn < 28) & (b >= r - 4) & (mx > 70) & (mx < 190)
    return out & (b >= g - 2) if GREEN_OK else out

def background(a):
    # nền ô: điểm gần trắng/hồng nhạt nối liền mép khung cắt
    H, W, _ = a.shape
    light = (a.min(2) > 225) & (a.max(2) - a.min(2) < 40)
    bg = np.zeros((H, W), bool); q = deque()
    for y in range(H):
        for x in (0, W - 1): q.append((y, x))
    for x in range(W):
        for y in (0, H - 1): q.append((y, x))
    while q:
        y, x = q.popleft()
        if 0 <= y < H and 0 <= x < W and not bg[y, x] and light[y, x]:
            bg[y, x] = True; q.extend(((y+1, x), (y-1, x), (y, x+1), (y, x-1)))
    # khe trắng kín giữa tay và thân người xám (flood từ mép không tới): vùng sáng mà viền quanh nó đa số là xám người -> nền
    gr = is_grey(a); rest = light & ~bg; seen = np.zeros_like(rest)
    for y0 in range(H):
        for x0 in range(W):
            if not rest[y0, x0] or seen[y0, x0]: continue
            comp, st = [], [(y0, x0)]; seen[y0, x0] = True
            while st:
                y, x = st.pop(); comp.append((y, x))
                for q in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
                    if 0 <= q[0] < H and 0 <= q[1] < W and rest[q] and not seen[q]: seen[q] = True; st.append(q)
            cs = set(comp); ring = set()
            for y, x in comp:
                for dy in (-2, -1, 0, 1, 2):
                    for dx in (-2, -1, 0, 1, 2):
                        q = (y + dy, x + dx)
                        if q not in cs and 0 <= q[0] < H and 0 <= q[1] < W: ring.add(q)
            if ring and np.mean([gr[q] for q in ring]) > 0.5:
                for q in comp: bg[q] = True
    return bg

def measure(a, bg, grey):
    fig = ~bg
    ys = np.nonzero(fig.any(1))[0]
    # đỉnh đầu: hàng đầu có xám (đồ cài tóc có thể nằm trên đầu nên lấy theo xám)
    gys = np.nonzero(grey.sum(1) > 3)[0]; top = gys.min()
    # đầu: 40% chiều cao đầu tính từ đỉnh, hàng xám rộng nhất
    best = (0, 0, 0)
    for y in range(top, top + 130):
        xs = np.nonzero(grey[y])[0]
        if len(xs) and xs.max() - xs.min() > best[0]: best = (xs.max() - xs.min() + 1, xs.min(), xs.max())
    hw, hl, hr = best
    cx = (hl + hr) / 2
    foot = ys.max()
    # 11/12 (set Candy): hàng ô dưới, mép trên khung tên món lọt vào khung cắt và bị tính là chân (đáy chân sai 5–7 điểm tờ, đồ dưới háng
    # bị đẩy lên ~2 điểm game, giày hụt khỏi gót). Bỏ dải hàng ở đáy khung cắt nếu tách khỏi người bằng hàng trống.
    c = fig.sum(1); y = fig.shape[0] - 1
    if c[y] > 0:
        while y > 0 and c[y] > 0: y -= 1
        if c[y] == 0:
            while y > 0 and c[y] == 0: y -= 1
            foot = y
    # cổ: hàng hẹp nhất của khối giữa dưới đầu (trong vùng 0.33–0.42 chiều cao)
    Hh = foot - top
    # cổ: cổ áo hay che nên không đo, lấy theo tỉ lệ người xám ô trần (tờ Lunar ô khuyên tai: 0.359)
    nk = top + .359 * Hh
    return dict(top=top, foot=foot, cx=cx, hw=hw, neck=nk)

def ymap(m):
    # điểm game y -> y tờ, nối đoạn qua các mốc; háng ước theo tỉ lệ ma-nơ-canh
    H = m['foot'] - m['top']
    src = [m['top'], m['neck'], m['top'] + .652 * H, m['foot']]
    dst = [LY['top'], LY['neck'], LY['crotch'], LY['foot']]
    return lambda gy: float(np.interp(gy, dst, src, left=None, right=None)) if dst[0] <= gy <= dst[-1] else \
        (src[0] + (gy - dst[0]) * (src[1] - src[0]) / (dst[1] - dst[0]) if gy < dst[0] else src[-1] + (gy - dst[-1]) * (src[-1] - src[-2]) / (dst[-1] - dst[-2]))

def cut(a, m, xscale=None):
    bg = background(a); grey = is_grey(a)
    sx = xscale or m['hw'] / 38.0
    Y = ymap(m)
    out = np.zeros((144, 72, 4), np.uint8)
    for gy in range(144):
        y0, y1 = Y(gy), Y(gy + 1)
        if y1 < 0 or y0 >= a.shape[0]: continue
        for gx in range(72):
            x0 = m['cx'] + (gx - 36) * sx; x1 = x0 + sx
            ya, yb, xa, xb = int(round(y0)), max(int(round(y1)), int(round(y0)) + 1), int(round(x0)), max(int(round(x1)), int(round(x0)) + 1)
            ya, xa = max(ya, 0), max(xa, 0)
            reg = a[ya:yb, xa:xb]; rb = bg[ya:yb, xa:xb]; rg = grey[ya:yb, xa:xb]
            if reg.size == 0: continue
            item = ~rb & ~rg
            n = reg.shape[0] * reg.shape[1]
            if item.sum() < 0.45 * n: continue
            px = reg[item]
            # chấm viền người xám pha nền (xám nhạt ngả tím) không phải đồ: bỏ nếu đa số điểm trong ô là xám nhạt
            mx, mn = px.max(1), px.min(1)
            greyish = (mx - mn < 46) & (mx < 205)
            if GREEN_OK: greyish &= px[:, 2] >= px[:, 1] - 2
            if WARM_OK: greyish &= px[:, 2] >= px[:, 0] - 8
            if greyish.mean() > 0.5: continue
            px = px[~greyish] if (~greyish).sum() else px
            q = (px // 24) * 24 + 12
            k = Counter(map(tuple, q)).most_common(1)[0][0]
            sel = px[(q == k).all(1)]
            out[gy, gx, :3] = sel.mean(0).astype(np.uint8); out[gy, gx, 3] = 255
    return out, bg, grey

if __name__ == '__main__':
    sheet = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int); od = sys.argv[2]; os.makedirs(od, exist_ok=True)
    for arg in sys.argv[3:]:
        name, box = arg.split(':'); x0, y0, x1, y1 = map(int, box.split(','))
        a = sheet[y0:y1, x0:x1]
        bg = background(a); grey = is_grey(a) & ~bg
        m = measure(a, bg, grey)
        out, _, _ = cut(a, m)
        Image.fromarray(out, 'RGBA').save(f'{od}/{name}.png')
        print(name, {k: round(float(v), 1) for k, v in m.items()})
