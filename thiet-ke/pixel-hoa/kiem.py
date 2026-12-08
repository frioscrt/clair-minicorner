#!/usr/bin/env python3
# Kiểm máy dò lưới của don.py (luật: phép kiểm nào cũng cần một ca chắc chắn trượt).
#   python3 kiem.py         -> in từng ca, thoát mã 1 nếu có ca ra sai
# Ca phải ĐẠT: pixel art thật phóng to lẻ (4,37 lần, 6 lần) rồi lưu JPEG; phải đoán đúng cỡ ô và dựng lại đúng màu.
# Ca phải TRƯỢT: ảnh mịn (chuyển màu, vệt mờ) và ảnh nhiễu, không có lưới.
import os, sys, tempfile, subprocess
import numpy as np
from PIL import Image, ImageFilter

DAY = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(7)
MAU = np.array([[255, 194, 209], [255, 143, 171], [90, 58, 74], [255, 246, 234], [201, 141, 94], [79, 183, 195], [201, 182, 255]])


def pixel_that(w=36, h=28):
    a = np.zeros((h, w), int) + 3
    for _ in range(14):   # vài khối chữ nhật, tròn màu ngẫu nhiên
        x, y, rw, rh = rng.integers(0, w - 4), rng.integers(0, h - 4), rng.integers(3, 10), rng.integers(3, 9)
        a[y:y + rh, x:x + rw] = rng.integers(0, len(MAU))
    a[rng.random((h, w)) < 0.12] = 2   # chấm lẻ cho có mép dày
    return MAU[a].astype(np.uint8)


def ca(ten, im, phai_dat, rong=None, kiem_o=None):
    d = tempfile.mkdtemp()
    vao, ra = os.path.join(d, "vao.jpg"), os.path.join(d, "ra.png")
    im.save(vao, quality=85)
    r = subprocess.run([sys.executable, os.path.join(DAY, "don.py"), vao, ra, "--nen", "khong"] + (["--rong", str(rong)] if rong else []),
                       capture_output=True, text=True)
    dat = r.returncode == 0
    ok = dat == phai_dat
    ghi = ""
    if ok and dat and kiem_o is not None:   # đúng cỡ lưới và màu gần đúng
        out = np.asarray(Image.open(ra).convert("RGB")).astype(int)
        if out.shape[:2] != kiem_o.shape[:2]:
            ok, ghi = False, f"lưới ra {out.shape[1]}×{out.shape[0]}, đúng phải {kiem_o.shape[1]}×{kiem_o.shape[0]}"
        else:
            sai = (np.abs(out - kiem_o).sum(-1) > 60).mean()
            ghi = f"{sai * 100:.1f}% ô sai màu"
            ok = sai < 0.03
    print(("✓ " if ok else "✗ ") + ten + " — " + r.stdout.strip().split(" · ")[0][:60] + (" · " + ghi if ghi else ""))
    return ok


def main():
    tot = True
    goc = pixel_that()
    for s in (4.37, 6):
        im = Image.fromarray(goc).resize((round(goc.shape[1] * s), round(goc.shape[0] * s)), Image.NEAREST)
        tot &= ca(f"pixel art thật phóng {s} lần + JPEG (phải ĐẠT)", im, True, kiem_o=goc)
    y, x = np.mgrid[0:160, 0:200]
    min_ = np.dstack([128 + 100 * np.sin(x / 23.0), 128 + 90 * np.cos(y / 17.0), 128 + 80 * np.sin((x + y) / 31.0)]).astype(np.uint8)
    tot &= ca("ảnh mịn chuyển màu (phải TRƯỢT)", Image.fromarray(min_), False)
    mo = Image.fromarray(pixel_that()).resize((200, 160), Image.BICUBIC).filter(ImageFilter.GaussianBlur(4))
    tot &= ca("pixel art bị làm mờ (phải TRƯỢT)", mo, False)
    tot &= ca("ảnh nhiễu (phải TRƯỢT)", Image.fromarray(rng.integers(0, 255, (160, 200, 3)).astype(np.uint8)), False)
    tot &= ca("ảnh mịn nhưng tự chọn lưới --rong 20 (phải ĐẠT)", Image.fromarray(min_), True, rong=20)
    print("TẤT CẢ ĐÚNG" if tot else "CÓ CA SAI")
    sys.exit(0 if tot else 1)


if __name__ == "__main__":
    main()
