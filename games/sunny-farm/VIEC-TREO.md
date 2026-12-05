# Sunny Farm: việc treo

Game nông trại pixel cho các bé chơi trên iPad (để ngang). Chữ trong game bằng tiếng Anh. Mỗi file js lo một phần: `index.html` (luật chơi chính), `pixel.js` + `pixel2.js` (hình pixel), `icons.js` (icon nút), `market.js` (chợ Beary), `orders.js` (bảng đơn hàng), `sound.js` (âm thanh), `sky.js` (trời), `sw.js` (bộ nhớ đệm offline).

## Đang treo

Clair chưa chọn làm cái nào trước. Còn 2 ý lớn, cả hai cần bàn chi tiết với Clair trước khi làm:
1. **Nội dung sau cấp 10**: thêm cây, thú và đơn hàng mới để chơi lâu không chán. Hiện tại thứ cuối cùng mở khoá là Ong ở cấp 10.
2. **Tự đặt đồ trang trí**: mua đồ trang trí xong thì kéo thả đặt ở đâu tuỳ ý trên trại. Phải lưu vị trí và làm cho chạm trên iPad chạy ổn.

## Bàn giao gần nhất (05/12/2026)

Làm xong và đã gộp vào `main` 6 PR trong repo này:
- **#1** Mang trại cũ sang, thêm sao lưu bằng file, sửa lỗi iPad, đổi sang font Pixelify, mở quầy chợ của **Beary** (gấu đeo tạp dề xanh, nói trong bong bóng, không gọi là "Mr."). Nút Shop và Barn đều mở chợ. Có thể mua hạt để dành.
- **#2** Thêm icon pixel và khung pixel, dồn trại về một cảnh có hàng rào, chuồng lót rơm, con vật đi qua đi lại.
- **#3** Bảng đơn hàng mỗi ngày: 5 đơn từ các bạn thú, trả giá gấp 1,5 lần giá bán, xong cả 5 đơn thì được hộp quà, mỗi ngày đổi được 1 đơn, không đếm giờ. Màn đơn hàng là bảng gỗ bần có giấy màu pastel ghim lên.
- **#4** Thuộc game Fashionista, không liên quan Sunny Farm.
- **#5** Âm thanh: 2 nút Sound và Music trên thanh trên cùng, nhạc nền kiểu hộp nhạc, chạm vào con vật thì nó kêu. Tất cả âm thanh tạo bằng Web Audio, không dùng file.
- **#6** Trời: ngày/đêm theo giờ thật (bình minh 5–7h, hoàng hôn 17–19h, đêm có sao và trăng), thỉnh thoảng có mưa (cứ 40 phút thì có 30% khả năng mưa 7 phút; cây khát trên trại mình được tưới miễn phí, có tiếng mưa), thú chớp mắt (trừ ong).

Bộ nhớ đệm offline hiện là `minicorner-sunnyfarm-v11`. Đổi hay thêm file nào thì tăng số này và thêm tên file vào danh sách trong `sw.js`.

## Luật phải giữ

- **Tên chỗ lưu luôn bắt đầu bằng `minicorner-sunnyfarm`** (ván chơi, người đang chơi, công tắc âm thanh `minicorner-sunnyfarm:sound`, bộ nhớ đệm). Trang GitHub Pages dùng chung tên miền frioscrt.github.io với bản Sunny Farm cũ, nơi ván thật của các bé nằm dưới khoá `sunnyfarm:v1`, nên tuyệt đối không ghi vào khoá đó.
- Mỗi PR làm trên một nhánh mới tên `claude/<chủ-đề>-<số>`, vì nhánh claude/ cũ không đẩy đè được. Clair nói "gộp" thì mới gộp (squash) vào `main`.
- Không chạy được máy chủ nền trong máy đám mây: kiểm bằng Playwright mở thẳng `file:///…/games/sunny-farm/index.html`.
- Muốn xem trời mà không phải chờ thì thêm vào địa chỉ: `?hour=21` (giờ bất kỳ), `?rain=1` (mưa ngay) hoặc `?rain=0` (tắt mưa).
- Trong lúc kiểm, chọn người chơi bằng `[data-pick]`, sửa ván bằng `mine()`, rồi gọi `save(); render();`.

## Đã bác

(chưa có)

## Đã xong

Xem mục Bàn giao gần nhất (PR #1–#6).
