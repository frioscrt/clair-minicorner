# Vẽ lại biểu cảm Lina từ tờ ChatGPT (09/12)

Tờ gốc: `games/fashionista/tham-khao/bieu-cam-moi/` (4 tờ, 12 mặt/tờ). Prompt: `thiet-ke/prompt-lina-bieu-cam-moi.md`.

Công cụ (`cong-cu/`), chạy theo thứ tự:

1. `node mat-da.mjs da.json dax.json dang.json`: mặt nạ da mặt, da + hộp mắt, dáng Lina (để biết chỗ nào lấy từ ảnh).
2. `python3 canh.py to.jpg canh.json`: báo ĐẠT/TRƯỢT từng ô (tóc khớp dưới 60% là trượt; thử tờ váy: 0/12, đúng). Canh từng ô mặt về lưới 52 × 62 của game theo vùng tóc (tờ 1: khớp 74–78%, tỉ lệ ~3,96 điểm ảnh/ô). Kết quả tờ 1: `canh-to-1.json`.
3. `python3 xuat-js.py to.jpg canh.json da.json dax.json dang.json ten1,...,ten12 anh.json tay-to-N.json`: tách mắt, mày, miệng theo vai màu (mắt đổi theo `look.eye`, mày theo màu tóc) + dấu hiệu quanh đầu (màu cố định).
4. `python3 ghi-js.py anh.json ../../games/fashionista/bieu-cam-anh.js`, rồi `node so-sanh.mjs` + `python3 so-sanh.py` để ra bảng so cũ | mới | ảnh.

**Chỉnh tay (Clair chốt A, 09/12):** máy giữ dấu hiệu quanh đầu và mắt nhắm; mắt mở và miệng thay bằng mẫu vẽ tay theo ảnh (`EYES_ANH`, `MOUTH_ANH` trong `games/fashionista/bieu-cam.js`); mày luôn dùng mày của game. Mặt nào dùng mẫu nào ghi ở `tay-to-N.json`.

`xem-dang.mjs`: xem mặt mới trong 6 dáng chụp, lúc đi, với da/mắt/tóc khác.

Khoá trong `tay-to-N.json` (thêm từ tờ 2): `eyes`/`eyesL`/`eyesR`, `mouth` (mẫu vẽ tay); `face: false` bỏ hết nét máy (mặt tô màu tím/trắng, máy đọc nhầm ra mắt); `extras` dấu hiệu vẽ bằng code (tên trong `EXTRAS`) khi máy không lấy được (nằm thấp, đè tóc); `bo` bỏ màu mặt game mà ảnh không có (vd `gloom`); `sym: false` bỏ dấu hiệu máy; `cu: true` không dùng ảnh, giữ bản cũ vẽ bằng code (Clair chọn).

Ghi chú 09/12 (phiên 2): tờ 3, 4 tóc sáng hơn tờ 1 nên `canh.py` nới trần màu tóc (tờ 1 giữ `canh-to-1.json` cũ đã duyệt, chạy lại vẫn ra y file game). `tach.py` lấp ruột dấu hiệu bị viền bao kín (ruột tim hồng nhạt).

Đã gắn vào game cả 4 tờ: bảng so `so-to-1.jpg` (Clair duyệt), `so-to-2.jpg`, `so-to-3.jpg`, `so-to-4.jpg` (cũ | mới | ảnh).
