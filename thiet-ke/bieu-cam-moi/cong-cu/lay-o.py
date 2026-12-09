# Lấy lưới 52 × 62 ô từ một ô mặt đã canh (canh.py): mỗi ô lấy màu chiếm nhiều nhất trong phần lõi của ô.
import numpy as np
from PIL import Image

def grid(sheet, f, W=52, H=62, core=0.6):
    a = np.asarray(sheet.convert("RGB")).astype(int)
    out = np.zeros((H, W, 3), int)
    sc, X, Y = f["sc"], f["x"], f["y"]
    m = (1 - core) / 2
    for j in range(H):
        for i in range(W):
            x0, x1 = int(X + (i + m) * sc), int(X + (i + 1 - m) * sc + 0.999)
            y0, y1 = int(Y + (j + m) * sc), int(Y + (j + 1 - m) * sc + 0.999)
            blk = a[y0:y1, x0:x1].reshape(-1, 3)
            q = (blk // 24)
            keys, inv, cnt = np.unique(q, axis=0, return_inverse=True, return_counts=True)
            k = cnt.argmax(); out[j, i] = blk[inv.ravel() == k].mean(0)
    return out
