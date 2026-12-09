# Dụng cụ set Comfy Move (09/12)

Biến 3 tờ ref ChatGPT (`games/fashionista/tham-khao/bo-di-chuyen/`) thành hình trong game. Đường dẫn trong script đang cứng (`/tmp/cm/`, ảnh gốc ở `/mnt/user-data/uploads/…`): sửa lại trước khi chạy ở máy khác. Ảnh gốc PNG tốt hơn bản JPEG trong repo.

| Bước | File | Làm gì |
|---|---|---|
| 1 | `step1.py` (+ `cut.py`) | Cắt người khỏi từng thẻ (nền + bóng hồng dưới chân loang từ mép), lưu ảnh + mặt nạ. |
| 2 | `step2.py` (+ `role.py`) | Phân vai từng điểm: tóc / da / mắt (theo màu, da tách khỏi quần be theo từng mảng liền), còn lại gom 26 màu chung (kmeans). Chấm lưới: tờ đi + chạy 3,74 điểm ảnh / ô (người cao 133 ô như Lina đứng), tờ 1 ô Front 4,84. Sắc tóc / da / mắt theo ngưỡng độ sáng `TH`. |
| 2b | `step2b.py` | **Cách đang dùng (09/12, Clair chê chấm ô thô):** thu nhỏ mượt (trung bình ô) + làm nét nhẹ, ép màu theo vai, gọt mép nhô/khe 1 điểm, lọc hạt lẻ, tóc lấy sắc số đông 3×3, viền lại mép ngoài 1 điểm (tóc: sắc 0 tóc, còn lại màu mận). Xuất: `S2PKL=/tmp/cm/step2b.pkl python3 export.py …`. |
| 3 | `step3.py` | Đặt khung: chân chạm y 139 (đất chung cả tờ), mép mặt ở x 66 trên khung rộng 96; xoá bóng, mảnh lẻ; ô màu nâu giữa tóc đổi thành vai tóc. |
| 4 | `export.py` | Ghi `games/fashionista/bo-di-chuyen-hinh.js`. |
| 5 | `items.py` → `mkset.py` | Cắt áo / tay áo / quần / giày / túi + dây từ ô Front theo vùng, đặt theo mốc Lina (áo dời xuống 4 cho cằm khớp, quần/giày lên 1), ghi `games/fashionista/do/set/comfy-move.js`. |
| Kiểm | `chk.mjs`, `pw.mjs` | Ảnh đứng / đi / chạy (cả màu da tóc khác); Playwright: tủ → thẻ set → đi phải, trái, chạy. |

## Đồng phục (09/12, thay set Comfy Move)

Tờ `games/fashionista/tham-khao/bo-di-chuyen/dong-phuc-di.jpg` + `dong-phuc-chay.jpg` (prompt `thiet-ke/prompt-lina-di-dong-phuc.md`). Chạy: `step1-dong-phuc.py 36` → `step2.py` + `step2b.py` + `step3.py`  → `S2PKL=/tmp/cm/step2b.pkl python3 export-dong-phuc.py games/fashionista/bo-di-chuyen-hinh.js`. Khác bản cũ: thẻ cắt theo mép thẻ, **mỗi khung tự chạm đất** (khung Up trên tờ nhấc cả người lên ~7 ô, đặt chung đường đất thì Lina nhảy cóc). Khung rộng 128 (tóc bay khi chạy dài ~80 ô sau mặt), mặt ở x 82. Khung Float nhấc 5 ô (tờ nhấc ~20 ô). Tờ chạy: áo trắng sát màu nền thẻ nên `fgmask(c, hole=4)` (bản cũ 10 đục lỗ trên áo, viền thành đốm).

Sửa 09/12 (Cle báo chạy bị sọc ngang, viền đi/chạy đậm hơn lúc đứng): `step3.py` thêm `+1e-6` trước `floor` (sai số số thực làm khung trùng/thủng hàng → sọc). `export-dong-phuc.py` hàm `soft`: giày bị nhận là tóc thì trả màu nâu cố định; đốm cam/nâu lẫn trong tóc thành sắc tóc; viền gần đen đổi theo màu bên trong (sắc tối như `ramp()`), như viền `drawLina`. Kiểm bằng màu tóc khác nâu (tím, vàng) mới thấy lỗi vai màu.
