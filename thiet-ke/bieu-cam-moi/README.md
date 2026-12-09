# Vẽ lại biểu cảm Lina từ tờ ChatGPT (09/12)

Tờ gốc: `games/fashionista/tham-khao/bieu-cam-moi/` (4 tờ, 12 mặt/tờ). Prompt: `thiet-ke/prompt-lina-bieu-cam-moi.md`.

Công cụ (`cong-cu/`), chạy theo thứ tự:

1. `node mat-da.mjs da.json dax.json dang.json`: mặt nạ da mặt, da + hộp mắt, dáng Lina (để biết chỗ nào lấy từ ảnh).
2. `python3 canh.py to.jpg canh.json`: canh từng ô mặt về lưới 52 × 62 của game theo vùng tóc (tờ 1: khớp 74–78%, tỉ lệ ~3,96 điểm ảnh/ô). Kết quả tờ 1: `canh-to-1.json`.
3. `python3 xuat-js.py to.jpg canh.json da.json dax.json dang.json ten1,...,ten12 anh.json`: tách mắt, mày, miệng theo vai màu (mắt đổi theo `look.eye`, mày theo màu tóc) + dấu hiệu quanh đầu (màu cố định).
4. `python3 ghi-js.py anh.json ra.js`, rồi `node so-sanh.mjs` + `python3 so-sanh.py` để ra bảng so cũ | mới | ảnh.

Bản thử tờ 1 (chưa gắn vào game): `bieu-cam-anh-thu.js`, bảng so `so-to-1-ban-may.jpg`.
