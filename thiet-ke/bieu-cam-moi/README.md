# Vẽ lại biểu cảm Lina từ tờ ChatGPT (09/12)

Tờ gốc: `games/fashionista/tham-khao/bieu-cam-moi/` (4 tờ, 12 mặt/tờ). Prompt: `thiet-ke/prompt-lina-bieu-cam-moi.md`.

Công cụ (`cong-cu/`), chạy theo thứ tự:

1. `node mat-da.mjs da.json dax.json dang.json`: mặt nạ da mặt, da + hộp mắt, dáng Lina (để biết chỗ nào lấy từ ảnh).
2. `python3 canh.py to.jpg canh.json`: báo ĐẠT/TRƯỢT từng ô (tóc khớp dưới 60% là trượt; thử tờ váy: 0/12, đúng). Canh từng ô mặt về lưới 52 × 62 của game theo vùng tóc (tờ 1: khớp 74–78%, tỉ lệ ~3,96 điểm ảnh/ô). Kết quả tờ 1: `canh-to-1.json`.
3. `python3 xuat-js.py to.jpg canh.json da.json dax.json dang.json ten1,...,ten12 anh.json tay-to-N.json`: tách mắt, mày, miệng theo vai màu (mắt đổi theo `look.eye`, mày theo màu tóc) + dấu hiệu quanh đầu (màu cố định).
4. `python3 ghi-js.py anh.json ../../games/fashionista/bieu-cam-anh.js`, rồi `node so-sanh.mjs` + `python3 so-sanh.py` để ra bảng so cũ | mới | ảnh.

**Chỉnh tay (Clair chốt A, 09/12):** máy giữ dấu hiệu quanh đầu và mắt nhắm; mắt mở và miệng thay bằng mẫu vẽ tay theo ảnh (`EYES_ANH`, `MOUTH_ANH` trong `games/fashionista/bieu-cam.js`); mày luôn dùng mày của game. Mặt nào dùng mẫu nào ghi ở `tay-to-N.json`.

`xem-dang.mjs`: xem mặt mới trong 6 dáng chụp, lúc đi, với da/mắt/tóc khác.

Tờ 1 đã gắn vào game: bảng so `so-to-1.jpg` (cũ | mới | ảnh).
