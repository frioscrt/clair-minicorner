# Fashionista V2 — việc treo

Bản chép của Fashionista (05/12/2026). Khác bản gốc: bảng chọn đồ và trang kho dùng 514 icon vẽ bằng ChatGPT (màu mặc định), Lina trên sân khấu vẫn vẽ bằng code. Lưu dưới khoá `fashionista-v2` (và `save-v2` khi chạy trong Claude), không đụng ván của bản gốc.

- Icon ở `icon/<ô>/<mã>.webp` (144px, ~3,5 MB cả bộ) làm từ `../fashionista/icon/hinh/`. Vẽ lại icon nào ở bản gốc thì chạy lại bước thu nhỏ cho món đó.
- Code đồ (`do/`, `lina-hd.js`...) là bản chép riêng: sửa bản gốc không tự sang bản này.

## Đang treo
- Clair chơi thử, chốt có giữ cả hai bản hay gộp.
- Thử nghiệm "Drawn (test)" (05/12): nút dưới sân khấu cho Lina mặc thẳng icon vẽ (`mac-anh.js`). Chờ Clair xem: thích thì chỉnh từng món lệch (bảng `NUDGE`/`FIT_ITEM`), không thì bỏ. Giới hạn: ảnh luôn màu mặc định (chọn màu không đổi ảnh), tay áo trải phẳng không theo tay, tóc dài vẽ code bị áo che phần dưới vai, giày là cả đôi nghiêng.

## Bàn giao gần nhất
- 05/12: tạo V2, thêm thẻ trên trang Mini Corner.
- 05/12: thêm chế độ thử "Drawn (test)": đặt icon lên người Lina theo khung từng ô; quần, váy, tất, giày dài tới đâu thì theo món vẽ code cùng tên. Khung icon tính sẵn ở `icon/khung.json` (chạy lại `python3 tao-khung.py` khi đổi icon). "+ drawn hair" dùng cả tóc ảnh (đè lên tóc ngắn vẽ code, còn lọn tóc dựng lên).

## Đã bác

## Đã xong
