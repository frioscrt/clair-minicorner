#!/usr/bin/env python3
# Bước 2 dây chuyền ảnh ref → pixel art: ép mọi màu về bảng màu của game (mỗi họ màu 6 sắc), xuất lưới ký tự.
# Bản gốc: repo clair-minicorner, thiet-ke/pixel-hoa/. Bản chép: repo tools, pixel-hoa/. Sửa thì sửa cả hai.
#
#   python3 ep-mau.py don.png bang-mau.json ra.json [--ho hong,go] [--them la=#7cc860] [--vien] [--xem xem.png]
#
# bang-mau.json: { "họ màu": ["#viền", "#bóng đậm", "#bóng", "#gốc", "#sáng", "#lóa"], ... } (khoá bắt đầu bằng _ là ghi chú).
# --them ten=#hex[:kieu]  thêm họ màu tạo từ một màu gốc (kieu: skin, hair), cho món cần màu ngoài bảng (lá xanh...).
# --vien  mép ngoài của vật đổi thành sắc viền (0) của họ màu bên trong nó (luật vẽ: viền không đen, theo màu vật).
# ra.json: { "pal": {họ: [6 màu]}, "key": {"ký tự": "họ + sắc"}, "rows": ["..."] }, đúng kiểu pixelItem() của Fashionista
# (games/fashionista/do/pixel.js); dấu cách = trống.
import sys, os, json, argparse
import numpy as np
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mau import ramp, hex_rgb, lab
from don import phong, ghep

KY_TU = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@%&*+=?!"


def doc_bang(duong, chi=None, them=()):
    b = {k: v for k, v in json.load(open(duong)).items() if not k.startswith("_")}
    for t in them:
        ten, goc = t.split("=")
        goc, _, kieu = goc.partition(":")
        b[ten] = ramp(goc, kieu or None)
    if chi:
        b = {k: b[k] for k in chi}
    return b


def ep(rgba, bang, vien=False):
    H, W, _ = rgba.shape
    dac = rgba[..., 3] > 127
    o_mau = [(ho, s) for ho in bang for s in range(6)]
    L = lab(np.array([hex_rgb(bang[ho][s]) for ho, s in o_mau]))
    px = lab(rgba[..., :3].reshape(-1, 3)).reshape(H, W, 3)
    d = np.sqrt(((px[:, :, None, :] - L[None, None]) ** 2).sum(-1))
    chon = d.argmin(-1)
    lech = d.min(-1)
    ho = np.array([o_mau[i][0] for i in chon.ravel()], object).reshape(H, W)
    sac = np.array([o_mau[i][1] for i in chon.ravel()]).reshape(H, W)
    if vien:
        trong = np.pad(~dac, 1, constant_values=True)
        mep = dac & (trong[:-2, 1:-1] | trong[2:, 1:-1] | trong[1:-1, :-2] | trong[1:-1, 2:])
        for y, x in zip(*np.where(mep)):
            # họ màu của vật: họ gặp nhiều nhất ở các điểm bên trong (không phải mép) quanh đó, bán kính 2
            dem = {}
            for yy in range(max(0, y - 2), min(H, y + 3)):
                for xx in range(max(0, x - 2), min(W, x + 3)):
                    if dac[yy, xx] and not mep[yy, xx]:
                        dem[ho[yy, xx]] = dem.get(ho[yy, xx], 0) + 1
            if dem:
                ho[y, x] = max(dem, key=dem.get)
            sac[y, x] = 0
    return dac, ho, sac, lech


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("vao")
    ap.add_argument("bang")
    ap.add_argument("ra")
    ap.add_argument("--ho", help="chỉ dùng mấy họ màu này, cách nhau bằng dấu phẩy")
    ap.add_argument("--them", action="append", default=[], help="ten=#hex[:skin|hair] thêm họ màu")
    ap.add_argument("--vien", action="store_true", help="tự đổi mép ngoài thành sắc viền theo màu vật")
    ap.add_argument("--xem", help="lưu ảnh so: bản dọn | bản ép màu")
    a = ap.parse_args()
    bang = doc_bang(a.bang, a.ho.split(",") if a.ho else None, a.them)
    im = Image.open(a.vao).convert("RGBA")
    rgba = np.asarray(im)
    dac, ho, sac, lech = ep(rgba, bang, a.vien)
    dung = sorted({(ho[y, x], int(sac[y, x])) for y, x in zip(*np.where(dac))})
    if len(dung) > len(KY_TU):
        sys.exit(f"quá nhiều màu ({len(dung)}), bớt họ màu bằng --ho")
    key = {KY_TU[i]: f"{h}{s}" for i, (h, s) in enumerate(dung)}
    nguoc = {v: k for k, v in key.items()}
    rows = ["".join(nguoc[f"{ho[y, x]}{sac[y, x]}"] if dac[y, x] else " " for x in range(rgba.shape[1])).rstrip() for y in range(rgba.shape[0])]
    pal = {h: bang[h] for h in sorted({h for h, _ in dung})}
    json.dump({"pal": pal, "key": key, "rows": rows}, open(a.ra, "w"), ensure_ascii=False, indent=1)
    l = lech[dac]
    xa = (l > 20).mean() * 100
    print(f"ĐÃ ÉP: {rgba.shape[1]} × {rgba.shape[0]} · {len(pal)} họ màu ({', '.join(pal)}) · {len(key)} ký tự · "
          f"độ lệch màu trung bình {l.mean():.1f} · {xa:.0f}% điểm ảnh lệch xa bảng (>20)")
    if xa > 15:
        print("  Nhiều màu nằm ngoài bảng: xem ảnh so; cần màu riêng thì thêm --them ten=#hex (Clair chốt có thêm màu ngoài bảng không).")
    if a.xem:
        ra = np.zeros_like(rgba)
        for y, x in zip(*np.where(dac)):
            ra[y, x] = (*hex_rgb(bang[ho[y, x]][sac[y, x]]), 255)
        cao = max(240, rgba.shape[0] * 4)
        ghep(phong(rgba, cao), phong(ra, cao)).save(a.xem)


if __name__ == "__main__":
    main()
