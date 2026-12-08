# Dây chuyền ảnh ref → pixel art (pixel-hoa)

Biến món đồ trên tờ tham khảo ChatGPT thành lưới điểm ảnh game đọc được, đúng bảng màu luật vẽ. Clair chốt 08/12/2026 (xem `VIEC-TREO.md` chung). Bản gốc ở đây; phần chung (bước 1–3, không dính `drawLina`) chép một bản ở repo `tools`, thư mục `pixel-hoa/`. **Sửa thì sửa cả hai.**

## Các bước

| Bước | File | Làm gì |
|---|---|---|
| 1. Dọn | `don.py` | Xoá nền, gom màu bỏ nhoè JPEG, chia lưới, mỗi ô lấy màu chiếm nhiều nhất. Tự dò lưới được thì dùng; tờ ChatGPT ô to nhỏ không đều nên máy báo TRƯỢT, khi đó chọn cỡ bằng `--vat N` (vật rộng N ô). |
| 2. Ép màu | `ep-mau.py` | Đổi mọi màu về `bang-mau-minicorner.json` (luật vẽ mục 3, mỗi họ 6 sắc như `ramp()` của game, thêm 5 màu da). `--vien`: mép ngoài thành sắc viền theo màu vật. `--them la=#7cc860`: thêm họ màu ngoài bảng. |
| 3. Xuất | `xuat.py` | Lưới ký tự → `PAL`, `KEY`, `rows` dán vào `pixelItem()` (`games/fashionista/do/pixel.js`); `--kieu mang` ra mảng màu cho game vẽ thẳng lên canvas. |
| 4. Đắp lên người | `dat-len-lina.mjs` | Riêng Mini Corner. Người luôn vẽ bằng `drawLina`; đắp món lên khung 72 × 144 để xem vừa chưa, cạnh ảnh ref. |
| 5. Chỉnh tay | (Claude) | Theo `luat-ve-chung.md`: viền không đen, đèn trên trái, tách tay áo sang `mode: "arm"`, soi gương nửa trái, sửa chi tiết mất khi thu nhỏ. |

`kiem.py`: kiểm máy dò lưới, có ca phải đạt (pixel art thật phóng lẻ + JPEG) và ca phải trượt (ảnh mịn, ảnh mờ, ảnh nhiễu). Sửa `don.py` thì chạy lại.

## Ví dụ (bản thử Fairy Garden, tờ 33)

```bash
python3 don.py top.png top_d.png --vat 30 --xem xem1.png
```

```bash
python3 ep-mau.py top_d.png bang-mau-minicorner.json top.json --vien --xem xem2.png
```

```bash
node dat-len-lina.mjs lina.png top.json:21,55 --look '{"top":null,"skirt":null}'
```

```bash
python3 xuat.py top.json --at 21,55 --group top
```

Kết quả thử ở `thu-fairy-garden/`. Cần Python 3 có numpy, Pillow; Node cho bước 4.
