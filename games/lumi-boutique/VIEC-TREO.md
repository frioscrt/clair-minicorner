# Lumi Boutique · việc treo

Game nhỏ thứ 5 của Mini Corner: Lina làm thêm ở tiệm quần áo Lumi Boutique của Madame Rose (Port Lumi), phối đồ cho khách. Đầu mỗi phiên đọc file này trước.

## Đang treo
- [ ] **Mở thêm giá đồ bằng xu** (Clair chốt 4A 06/12, để phiên sau): giá hiếm, giá rất hiếm, giá style mới (boho, street, y2k, elegant). Mở giá style mới thì thêm style đó vào `STYLES` trong khach.js để khách bắt đầu đòi. Giá tiền mở là tớ đề xuất khi làm, Clair chốt.
- [ ] Các ý tớ đề xuất, Clair chưa chốt:
  - Khách đòi thêm màu yêu thích, ngân sách (2B, Clair để bản sau).
  - Trang trí tiệm như Decorate bên Fashionista.
  - Thêm salon làm tóc thành game riêng hoặc thành phòng trong tiệm (Clair 06/12: "làm tiệm quần áo trước").
- [ ] Kiểm trên máy thật của Clair (chưa kiểm lần nào).

## Bàn giao gần nhất
- 06/12/2026: Bản đầu chơi được. Clair chốt 1A 2A 3A 4A 5A, tên Lumi Boutique.
  - Mỗi ngày một ca, khách lần lượt bước vào từ cửa phải, bong bóng nói dịp sắp đi + style (vd "Đi biển · Casual"). Chạm khách hoặc bong bóng mở bảng phối đồ: trái là khách mặc thử ngay, phải là 6 giá (Áo, Quần, Chân váy, Đầm, Giày, Phụ kiện). Món trên giá có emoji đề/style để người chơi dò. Đủ áo + quần/chân váy (hoặc đầm) + giày thì bấm Xong.
  - Chấm sao (khach.js `score`): mỗi món chính hợp đề +1, hợp style +1; phụ kiện là điểm cộng. 3 sao khi đạt ≥ 3/4 điểm tối đa phần chính và có cả món hợp đề lẫn món hợp style; 2 sao ≥ 40%; còn lại 1 sao (không có 0 sao).
  - Tiền: Lina ăn 1/4 giá món khách mua (thường 10, hiếm 30, rất hiếm 90 xu mỗi món) + tip 0/8/20 theo 1/2/3 sao. Clair chốt 06/12: khách mua nhiều hay ít tuỳ sao, làm ẩu thì ít tiền. 3 sao mua cả bộ; 2 sao chỉ mua món hợp đề hoặc hợp style (ít nhất 1 món); 1 sao mua đúng 1 món hợp nhất (`bought` trong khach.js). Bong bóng khách hiện "Mua n/m món".
  - Cấp theo tổng sao: cấp 1 = 0 sao 4 khách, cấp 2 = 12 sao 5 khách, cấp 3 = 30 sao 6 khách, cấp 4 = 55 sao 7 khách, cấp 5 = 90 sao 8 khách. Số mốc là tớ đặt tạm, Clair chỉnh ở `LEVELS`.
  - Giá đầu 40 món thường của 5 style (casual, cute, office, sporty, vintage), danh sách ở `START_STOCK`. Khách chỉ đòi cặp đề + style hợp lẽ (trên giá có ≥ 2 món mang cả hai) và làm được 3 sao.
  - Từ ngày 2 thỉnh thoảng Mira (đòi cute/casual) hoặc Kai (đòi sporty) ghé. Madame Rose đứng quầy.
  - Lưu ván riêng `lumi-boutique` (chỉ ghi khi xong ca), sao lưu ra file / mở file, Anh/Việt, chỉ chơi màn ngang. Thử nhanh: `index.html?speed=5`. Kiểm: `node games/lumi-boutique/kiem.mjs` (39 đạt, có ca cố ý sai).
  - Người vẽ bằng `drawLina`, đồ lấy từ kho Fashionista (chỉ đọc, không sửa file Fashionista). Fashionista đổi tên/xoá món trong `START_STOCK` thì máy kiểm báo trượt.

## Đã bác

## Đã xong
- Bản đầu (06/12/2026).
