# Hướng dẫn tự tạo mã quà (Fashionista)

Một mã tặng được một gói nhiều thứ cùng lúc: xu, người theo dõi, vé máy đặc biệt (Maison Pearl), vé máy thường (Lumi Capsule), mảnh set, trang phục (kể cả đồ giới hạn), bản vẽ, vải, hạt giống, hoa, món quán, quà tặng.

## Tạo mã mới (3 bước)

1. Mở trang **Tạo mã quà**: `games/chung/tao-ma-qua.html` (trên web của game: `…/clair-minicorner/games/chung/tao-ma-qua.html`).
2. Gõ mã người chơi sẽ nhập (VD `NOEL2026`), ghi chú để nhớ dịp, chọn quà, chọn hạn dùng nếu cần, bấm **Tạo dòng**. Ô tóm tắt hiện mã đó tặng gì để cậu soát lại. Bấm **Chép dòng**.
3. Mở file `games/fashionista/song/ma-qua.js`, tìm `export const CODES = [`, dán dòng vừa chép vào một dòng mới ngay dưới (trước dấu `];`). Lưu, commit. Hoặc gửi dòng đó cho Claude nhờ dán.

Trang báo đỏ "Mã này đã có" thì đổi mã khác.

## Luật của mã

- Mỗi mã dùng được **một lần trong mỗi ván**. Xoá ván chơi lại thì nhập lại được.
- **Hạn dùng** theo ngày thật trên máy người chơi (tính cả ngày đầu và ngày cuối). Bỏ trống là dùng ngay, không hết hạn.
- Món đồ hay bản vẽ người chơi **đã có** thì đổi thành 100 xu.
- Vé máy thường chỉ quay được từ cấp 5, vé máy đặc biệt chỉ quay khi máy mở; vé tặng trước thì vẫn giữ để dành.
- Hoa và món quán để quá 3 ngày trong game thì hỏng; hạt giống không hỏng.

## Hạn chế cần biết

Game chạy tĩnh, không có máy chủ, nên:
- Danh sách mã nằm trong file game. Mã thật **không** đọc ra được (chỉ lưu dạng băm), nhưng ai soi file vẫn thấy được có những gói quà nào.
- Không chặn được kiểu "cả thế giới chỉ một người dùng"; chỉ chặn được mỗi ván một lần.
- Mã mới chỉ chạy sau khi file `ma-qua.js` được đẩy lên web.

## Xoá / sửa mã

Xoá dòng của mã đó trong `CODES`. Muốn đổi quà của mã cũ: tạo lại bằng đúng mã đó, thay dòng cũ bằng dòng mới.
