#!/usr/bin/env python3
# Bước 1 dây chuyền ảnh ref → pixel art: dọn ảnh "giả pixel" (ChatGPT vẽ, ảnh chụp màn hình, JPEG) về lưới pixel thật.
# Bản gốc: repo clair-minicorner, thiet-ke/pixel-hoa/. Bản chép: repo tools, pixel-hoa/. Sửa thì sửa cả hai.
#
#   python3 don.py anh.png ra.png [--cat x0,y0,x1,y1] [--rong N [--cao M] | --vat N] [--mau 20] [--nen tu|khong] [--lo] [--xem xem.png]
#
# Hai cách:
# - Tự dò lưới (mặc định): tìm cỡ ô theo nhịp các mép màu dọc và ngang. Ảnh không có lưới đều thì báo TRƯỢT, thoát mã 2.
#   Ảnh pixel art thật (kể cả bị phóng to lẻ, bị JPEG) thì qua. Tờ ChatGPT thường TRƯỢT: ô to nhỏ không đều.
# - --rong N: tự chọn lưới N ô bề ngang (cao theo tỉ lệ, hoặc --cao M). Dùng cho tờ ChatGPT, hoặc khi muốn ra đúng cỡ trong game.
# Cả hai cách: xoá nền liền mép (ở ảnh gốc), gom màu về --mau màu (bỏ nhoè JPEG), mỗi ô lấy màu chiếm nhiều nhất ở giữa ô.
import sys, argparse
import numpy as np
from PIL import Image

NGUONG_NHO = 3.0     # đỉnh nhịp phải nhô gấp bấy nhiêu lần vùng quanh nó
NGUONG_KHOP = 0.35   # sai lệch dựng lại / độ biến thiên của ảnh; trên mức này coi như lưới không khớp
NGUONG_SAC = 2.5     # chênh màu ở mép ô phải gấp bấy nhiêu lần ở giữa ô


def nhip(prof, lo=2.5, hi=40.0):
    """Tìm chu kỳ p của dãy mép. Trả về (p, pha, độ nhô đỉnh)."""
    prof = prof.astype(np.float64)
    prof = np.maximum(prof - np.convolve(prof, np.ones(9) / 9, "same"), 0)   # bỏ nét to (dáng vật), giữ mép ô
    i = np.arange(len(prof))
    tong = prof.sum() + 1e-9
    ps = np.arange(lo, min(hi, len(prof) / 4), 0.01)
    F = np.array([np.sum(prof * np.exp(-2j * np.pi * i / p)) for p in ps])
    sc = np.abs(F) / tong
    # độ nhô: đỉnh thật của lưới nhọn, cao hơn hẳn vùng quanh nó (0,8p–1,25p)
    nho = np.zeros_like(sc)
    for k, p in enumerate(ps):
        m = (ps > 0.8 * p) & (ps < 1.25 * p) & (np.abs(ps - p) > 0.06 * p)
        nho[k] = sc[k] / (np.median(sc[m]) + 1e-9) if m.any() else 0
    diem = sc * nho
    best = diem.max()
    # mép là dãy gai nên p/2, p/3 cũng cao: lấy p lớn nhất còn gần đỉnh, và phải là đỉnh cục bộ
    k = max(k for k in range(len(ps)) if diem[k] >= 0.8 * best
            and (k == 0 or diem[k] >= diem[k - 1]) and (k == len(ps) - 1 or diem[k] >= diem[k + 1]))
    p = ps[k]
    pha = ((-np.angle(F[k]) / (2 * np.pi)) * p + 1) % p   # mép ô ở vị trí i+1 (prof[i] là chênh giữa i và i+1)
    return p, pha, nho[k]


def mep(a, truc):
    d = np.abs(np.diff(a.astype(np.float32), axis=truc)).sum(axis=2)
    return d.sum(axis=0 if truc == 1 else 1)


def bien(pha, p, n):
    """Mép các ô dọc một trục dài n; bỏ ô ở hai đầu nằm trong ảnh chưa tới nửa ô."""
    b = pha - p * np.ceil(pha / p)
    out = [b]
    while b < n:
        b += p
        out.append(b)
    while len(out) > 2 and min(out[1], n) - max(out[0], 0) < 0.5 * p:
        out.pop(0)
    while len(out) > 2 and min(out[-1], n) - max(out[-2], 0) < 0.5 * p:
        out.pop()
    return out


def sac(prof, bs):
    """Độ sắc của lưới: chênh màu ở mép ô so với ở giữa ô. Pixel art thật: mép gắt, giữa phẳng; ảnh mịn: như nhau."""
    n = len(prof)
    o_mep = [prof[int(round(b)) - 1] for b in bs if 1 <= round(b) <= n]
    o_giua = [prof[int((bs[k] + bs[k + 1]) / 2)] for k in range(len(bs) - 1) if 0 <= (bs[k] + bs[k + 1]) / 2 < n]
    return (np.mean(o_mep) + 1e-6) / (np.mean(o_giua) + 1e-6)


def gom_mau(a, k, lan=12, seed=1):
    """k-means đơn giản: trả về (bảng k màu, chỉ số màu của từng điểm ảnh)."""
    px = a.reshape(-1, 3).astype(np.float32)
    rng = np.random.default_rng(seed)
    mau = rng.choice(px, size=min(4000, len(px)), replace=False)
    tam = mau[rng.choice(len(mau), size=k, replace=False)]
    for _ in range(lan):
        g = ((mau[:, None] - tam[None]) ** 2).sum(-1).argmin(1)
        for j in range(k):
            if (g == j).any():
                tam[j] = mau[g == j].mean(0)
    nhan = np.empty(len(px), np.int32)
    for s in range(0, len(px), 50000):
        nhan[s:s + 50000] = ((px[s:s + 50000, None] - tam[None]) ** 2).sum(-1).argmin(1)
    return tam.round().clip(0, 255).astype(np.uint8), nhan.reshape(a.shape[:2])


def cham(a, bx, by, px, py, so_mau, nen=None):
    """Mỗi ô lấy màu chiếm nhiều nhất ở phần giữa ô (bỏ 1/4 mỗi mép cho khỏi dính mép nhoè)."""
    H, W, _ = a.shape
    bang, nhan = gom_mau(a, so_mau)
    out = np.zeros((len(by) - 1, len(bx) - 1, 4), np.uint8)
    dung = np.zeros(a.shape, np.float32)
    for j in range(len(by) - 1):
        y0, y1 = by[j], by[j + 1]
        yi0, yi1 = int(max(0, round(y0 + 0.25 * py))), int(min(H, round(y1 - 0.25 * py)))
        if yi1 <= yi0:
            yi0, yi1 = int(max(0, np.floor(y0))), int(min(H, np.ceil(y1)))
        for i in range(len(bx) - 1):
            x0, x1 = bx[i], bx[i + 1]
            xi0, xi1 = int(max(0, round(x0 + 0.25 * px))), int(min(W, round(x1 - 0.25 * px)))
            if xi1 <= xi0:
                xi0, xi1 = int(max(0, np.floor(x0))), int(min(W, np.ceil(x1)))
            o = nhan[yi0:yi1, xi0:xi1].ravel()
            if nen is not None:
                la_nen = nen[yi0:yi1, xi0:xi1].ravel()
                if la_nen.mean() > 0.5:
                    o = o[la_nen]   # ô nền: vẫn tô màu nền cho phép đo độ khớp, nhưng trong suốt
                    out[j, i, 3] = 0
                else:
                    o = o[~la_nen]
                    out[j, i, 3] = 255
            else:
                out[j, i, 3] = 255
            c = bang[np.bincount(o).argmax()] if len(o) else np.zeros(3, np.uint8)
            out[j, i, :3] = c
            dung[int(max(0, y0)):int(min(H, np.ceil(y1))), int(max(0, x0)):int(min(W, np.ceil(x1)))] = c
    # độ khớp: dựng lại ảnh từ các ô rồi so với ảnh gốc, chia cho độ biến thiên của chính ảnh
    sai = np.abs(dung - a).mean()
    bien_thien = np.abs(a.astype(np.float32) - a.reshape(-1, 3).mean(axis=0)).mean() + 1e-6
    return out, sai / bien_thien


def don(a, rong=None, cao=None, so_mau=20, bo_nen=True, xoa_lo=False):
    H, W, _ = a.shape
    nen = nen_goc(a, xoa_lo=xoa_lo) if bo_nen else None
    if rong:
        px = W / rong
        py = H / cao if cao else px
        out, khop = cham(a, bien(0, px, W), bien(0, py, H), px, py, so_mau, nen)
        return out, dict(o_x=px, o_y=py, nho=None, khop=khop, tu_do=False)
    px, fx, nx = nhip(mep(a, 1))
    py, fy, ny = nhip(mep(a, 0))
    if abs(px - py) / max(px, py) < 0.08:   # ô gần vuông: lấy trung bình cho đỡ lệch
        px = py = (px + py) / 2
    bx, by = bien(fx, px, W), bien(fy, py, H)
    out, khop = cham(a, bx, by, px, py, so_mau, nen)
    return out, dict(o_x=px, o_y=py, nho=min(nx, ny), khop=khop, sac=min(sac(mep(a, 1), bx), sac(mep(a, 0), by)), tu_do=True)


def _loang(gan, hat):
    H, W = gan.shape
    da = np.zeros((H, W), bool)
    st = list(hat)
    while st:
        y, x = st.pop()
        if 0 <= y < H and 0 <= x < W and gan[y, x] and not da[y, x]:
            da[y, x] = True
            st += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    return da


def nen_goc(a, tol=22.0, xoa_lo=False, tol_lo=10.0):
    """Mặt nạ nền ở ảnh gốc: các điểm gần màu mép ảnh và liền ra tới mép (loang từ mép, ở độ phân giải đầy đủ
    nên viền vật còn kín, không lọt vào thân vật màu nhạt)."""
    H, W, _ = a.shape
    vien = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]).astype(np.int32)
    q = [tuple(v // 8) for v in vien]
    nen = np.array(max(set(q), key=q.count)) * 8 + 4
    kc = np.sqrt(((a.astype(np.float32) - nen) ** 2).sum(axis=2))
    trong = _loang(kc < tol, [(y, x) for y in range(H) for x in (0, W - 1)] + [(y, x) for x in range(W) for y in (0, H - 1)])
    if not xoa_lo:
        return trong
    # lỗ nền bị vật bao quanh (lòng quai túi, khe giữa hai chiếc giày): rất sát màu nền và đủ to thì cũng là nền.
    # Tắt sẵn: vật màu trắng/kem gần màu nền cũng bị khoét (thân bình tưới Fairy Garden lệch màu nền chỉ 8/255).
    lo = (kc < tol_lo) & ~trong
    xet = np.zeros_like(lo)
    for y, x in zip(*np.where(lo)):
        if not xet[y, x]:
            vung = _loang(lo, [(y, x)])
            xet |= vung
            if vung.sum() > 0.002 * H * W:
                trong |= _loang(kc < tol, list(zip(*np.where(vung))))
    return trong


def cat_sat(rgba):
    """Bỏ hàng/cột trống quanh vật."""
    ys, xs = np.where(rgba[..., 3] > 0)
    return rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1] if len(ys) else rgba


def ca_ro(w, h, o=8):
    nen = Image.new("RGB", (w, h), (255, 255, 255))
    for y in range(0, h, o):
        for x in range(0, w, o):
            if (x // o + y // o) % 2:
                nen.paste((232, 232, 232), (x, y, x + o, y + o))
    return nen


def phong(nho, cao):
    """Phóng to ảnh nhỏ (RGB hoặc RGBA) lên khoảng chiều cao cao, nền ca rô ở chỗ trong."""
    im = Image.fromarray(nho, "RGBA" if nho.shape[2] == 4 else "RGB").convert("RGBA")
    s = max(1, round(cao / im.height))
    im = im.resize((im.width * s, im.height * s), Image.NEAREST)
    nen = ca_ro(im.width, im.height)
    nen.paste(im, (0, 0), im)
    return nen


def ghep(*anh, khe=12):
    w = sum(a.width for a in anh) + khe * (len(anh) - 1)
    o = Image.new("RGB", (w, max(a.height for a in anh)), (255, 255, 255))
    x = 0
    for a in anh:
        o.paste(a, (x, 0))
        x += a.width + khe
    return o


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("vao")
    ap.add_argument("ra")
    ap.add_argument("--cat", help="x0,y0,x1,y1: chỉ lấy vùng này của ảnh")
    ap.add_argument("--rong", type=int, help="tự chọn lưới: số ô bề ngang (bỏ qua dò lưới)")
    ap.add_argument("--vat", type=int, help="như --rong nhưng tính trên chính vật (cắt sát vật trước): vật rộng đúng N ô")
    ap.add_argument("--cao", type=int, help="đi với --rong: số ô bề dọc (mặc định theo tỉ lệ, ô vuông)")
    ap.add_argument("--mau", type=int, default=20, help="gom ảnh về bấy nhiêu màu trước khi chấm (mặc định 20)")
    ap.add_argument("--nen", default="tu", choices=["tu", "khong"], help="tu = xoá nền liền mép; khong = giữ nền")
    ap.add_argument("--lo", action="store_true", help="xoá cả lỗ nền bị vật bao quanh (lòng quai); coi chừng khoét vật màu trắng")
    ap.add_argument("--xem", help="lưu ảnh so: gốc | bản dọn phóng to")
    a = ap.parse_args()
    im = Image.open(a.vao).convert("RGB")
    if a.cat:
        im = im.crop(tuple(int(v) for v in a.cat.split(",")))
    arr = np.asarray(im)
    if a.vat:   # cắt sát vật (bỏ nền quanh) rồi chia đúng N ô bề ngang
        ys, xs = np.where(~nen_goc(arr))
        im = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
        arr = np.asarray(im)
        a.rong = a.vat
    c, tin = don(arr, a.rong, a.cao, a.mau, a.nen == "tu", a.lo)
    bao = f"cỡ ô {tin['o_x']:.2f} × {tin['o_y']:.2f} · lưới {c.shape[1]} × {c.shape[0]} · lệch {tin['khop']:.2f}"
    if tin["tu_do"]:
        bao += f" (cần ≤ {NGUONG_KHOP}) · đỉnh nhô {tin['nho']:.1f} (cần ≥ {NGUONG_NHO}) · mép sắc {tin['sac']:.1f} (cần ≥ {NGUONG_SAC})"
        if tin["nho"] < NGUONG_NHO or tin["khop"] > NGUONG_KHOP or tin["sac"] < NGUONG_SAC:
            print("TRƯỢT: không thấy lưới pixel đều (ảnh không phải pixel art thật, hoặc ô to nhỏ lệch nhau như tờ ChatGPT). "
                  "Dùng --rong N để tự chọn lưới. " + bao)
            sys.exit(2)
    if a.nen == "tu":
        c = cat_sat(c)
    Image.fromarray(c, "RGBA").save(a.ra)
    if a.xem:
        ghep(im, phong(c, im.height)).save(a.xem)
    print("ĐẠT: " + bao + (f" · bỏ nền còn {c.shape[1]} × {c.shape[0]}" if a.nen == "tu" else ""))


if __name__ == "__main__":
    main()
