# Lumi Curl · việc treo

Game nhỏ thứ 7 của Mini Corner: Lina làm thêm ở tiệm tóc Lumi Curl của Suri (Port Lumi), làm tóc cho khách giống tấm ảnh khách mang tới. Đầu mỗi phiên đọc file này trước.

## Đang treo
- [ ] Các mặc định tớ đặt, Clair chưa nói gì thêm (chốt cách chơi A ngày 06/12, phần còn lại theo đề xuất): tên Lumi Curl, chủ tiệm Suri (tóc hồng; "Coco" trùng đối thủ Runway bên Fashionista nên đổi), mở dịch vụ theo cấp, tiền công, số khách mỗi ngày.
- [ ] Ý để sau, chưa bàn:
  - Gội ở bồn gội (khách nằm ngả) thay vì gội ngay trước gương.
  - Khách quen (Mira, Kai) ghé như bên Boutique.
  - Mua thêm màu nhuộm, phụ kiện bằng xu (kệ dụng cụ), như kệ đồ bên Boutique.
- [ ] Góc "Nâng cấp & trang trí": giá, cấp mở, danh sách món là số tạm tớ đặt (chỉnh ở `goc.js`), chờ Clair duyệt. Sau Lumi Curl, hỏi Clair có gắn tiếp cho Lumi Boutique, Lumi Sparkle, Lumis Café không (mỗi game một PR, dùng lại `games/chung/goc-tiem*.js`).
  - Fashionista 3.3b import `dich-vu.js` để làm phòng salon trong game chính.
- [ ] Kiểm trên máy thật của Clair (chưa kiểm lần nào).

## Bàn giao gần nhất
- 06/12/2026 (hướng dẫn chơi): Lần chơi đầu Suri dẫn khách đầu tiên bằng bộ chung `../chung/huong-dan.js`: cửa → bong bóng → giới thiệu ảnh mẫu (bấm Hiểu rồi) → chỉ dụng cụ kế tiếp rồi đúng ô trên khay theo ảnh (gội/ủ hấp → cắt → uốn → nhuộm → sấy → búi → kẹp, tự cuộn tới ô đó) → khung xoa khi gội/sấy → Xong → lời khen, bấm Hiểu rồi mới có khách tiếp. Trong lúc hướng dẫn chỉ cho cắt đúng kiểu được chỉ (cắt rồi không sửa được); Suri nhắc lỗi thì lời nhắc hiện trong khung nói. Menu có nút Cách chơi (4 ô + Chơi lại hướng dẫn; chế độ ca không có nút chơi lại). Dòng lên cấp bỏ emoji, dùng icon tiệc của Lumi Sparkle. Kiểm bằng Playwright cấp 1 và cấp 5, Anh/Việt, 1280×720 và 667×375; chưa thử trên máy thật.
- 06/12/2026 (âm thanh): Thêm tiếng và nhạc salon (`am-thanh.js`). Kéo xoẹt xoẹt, bình xịt khi gội/uốn/nhuộm, bọt lụp bụp khi xoa, nước xả khi gội xong, máy sấy ù suốt lúc sấy (kéo nhanh thì to), uốn "boing", duỗi xèo, búi/tết hất tóc, kẹp "ting", chuông cửa khi khách vào, sao + xu khi xong khách, lên cấp ở bảng cuối ngày, mua ở góc tiệm. Menu có nút Tiếng/Nhạc (chung với Fashionista). Chế độ ca: không phát nhạc salon, tiếng lẻ vẫn kêu. Kiểm bằng Playwright, chưa nghe trên máy thật của Clair.
- 06/12/2026: Thêm "chế độ ca" cho việc làm thêm của Lina bên Fashionista (3.3c PR 3). Mở `index.html?shift=1&xp=..&n=..&lang=..&lina=..` (phần chung `../chung/ca-lam.js`): Lina lấy da, mắt, màu tóc Fashionista, tóc vẫn buộc đuôi ngựa cao; dịch vụ mở theo cấp việc; không Menu, không góc trang trí, không đọc/ghi ván; tiền công của tiệm, ô xu chỉ đếm tip; xong khách cuối gửi { served, xp (sao), tips } về. Chơi riêng vẫn như cũ. Thử nhanh có `window.__auto()` (chỉ khi `?speed=`).
- 06/12/2026: Thêm góc "Nâng cấp & trang trí" (Clair duyệt hướng: mỗi game làm thêm có một góc như vậy để tiêu xu).
  - Vào từ màn mở cửa (nút vàng). Màn toàn cảnh: trái là chính tiệm, chọn món là thấy ngay trên cảnh (ướm thử trước khi mua), chạm vào chỗ nào trong tiệm là chọn chỗ đó; phải là sổ đặt hàng hai trang Trang trí / Dụng cụ.
  - Trang trí 7 chỗ: tường (4 kiểu), sàn (3), đèn (3), tranh tường (4), cây (3), rèm cửa (3), thảm (3). Đồ đã mua đổi qua lại thoải mái, đổi về đồ cũ được.
  - Dụng cụ: vòi gội tạo bọt 150 (gội nhanh gấp đôi), máy sấy xịn 150 (sấy nhanh gấp đôi), ghế nệm êm 300 từ cấp 2 (khách 2–3★ tip +5), trà mời khách 500 từ cấp 3 (khách 3★ tip +10). Ghế, vòi, ấm trà hiện hình trong tiệm.
  - Luật dùng chung ở `games/chung/goc-tiem.js` (không vẽ, game khác và Fashionista import được), màn chung ở `games/chung/goc-tiem-ui.js`. Ván vẫn riêng: góc tiệm lưu trong ván `lumi-curl` (trường `corner`), đi theo file sao lưu; ván cũ mở ra vẫn chạy.
  - Máy kiểm: 69 đạt (thêm 15 ca góc tiệm + 1 ca cố ý sai).
- 06/12/2026 (cùng phiên): Clair chê emoji xấu, đưa tờ icon ChatGPT vẽ (project files `lumi-curl/icon/tham-khao-icon.png`). Tớ vẽ lại 11 icon 16 × 16 bằng code trong `icon.js` (dụng cụ, gỡ ra, dầu gội, hũ ủ hấp, ổ khoá), thay hết emoji trong game.
- 06/12/2026: Bản đầu chơi được. Clair chọn cách chơi A "làm theo ảnh mẫu".
  - Khách bước vào, bong bóng có lời nói + ảnh nhỏ kiểu tóc muốn làm (có thể xin thêm "Ủ hấp"). Chạm khách mở bàn làm tóc toàn màn hình: trái là gương to có khách, ảnh mẫu ghim góc gương; phải là xe đẩy 7 dụng cụ, khay lựa chọn có ảnh xem trước trên chính đầu khách; dưới là Suri nhắc.
  - Luật (`dich-vu.js`, không vẽ, không DOM, Fashionista import được): gội trước mới cắt/uốn/nhuộm; tóc chỉ cắt ngắn đi; tóc ngắn không uốn, uốn xoăn cần tóc dài; uốn và nhuộm làm tóc ướt lại; sấy khô rồi mới búi/tết, gắn kẹp; chun buộc cần buộc tóc trước; đang búi thì không cắt. Phải gội và sấy khô mới bấm Xong.
  - Gội và sấy là xoa ngón tay trên tóc cho đầy thanh (bọt trắng / hơi nóng).
  - Chấm sao: dáng tóc 3 điểm (đúng hình) / 1 (cùng nhóm dài-ngang vai-ngắn) / 0; đúng màu 1; đúng phụ kiện 1; ủ hấp 1 nếu khách xin. Đủ điểm 3 sao, ≥ 50% 2 sao, còn lại 1 sao.
  - Tiền: 20 xu + 10 mỗi dịch vụ thêm ngoài gội/sấy (tối đa 60); 2 sao lấy 75%, 1 sao 50%; tip 0/10/25 theo 1/2/3 sao.
  - Cấp theo tổng sao 0/9/24/45/72, khách mỗi ngày 3/4/5/6/7 (số tạm, chỉnh ở `LEVELS` trong khach.js). Cấp 1 gội, cắt, sấy (+ ủ hấp); cấp 2 uốn/duỗi; cấp 3 nhuộm; cấp 4 búi/tết + kẹp nơ; cấp 5 màu pastel.
  - Kiểu tóc: 16 kiểu cắt xoã + 16 kiểu búi/tết + 3 kiểu uốn, 10 màu, 14 phụ kiện, tất cả lấy từ kho Fashionista (chỉ đọc). Fashionista đổi tên/xoá kiểu nào thì máy kiểm báo trượt.
  - Lưu ván riêng `lumi-curl` (ghi khi xong ngày), sao lưu ra file / mở file, Anh/Việt, chỉ chơi màn ngang. Thử nhanh: `index.html?speed=5`. Kiểm: `node games/lumi-curl/kiem.mjs` (53 đạt, có ca cố ý sai).
  - Mượn bảng màu, hàm vẽ khối từ `lumi-boutique/tiem.js` (chỉ đọc).

## Đã bác
- Cách chơi B "gội đầu dưỡng sinh" (nhịp massage) và C "salon nhiều ghế, tính giờ" (06/12, Clair chọn A).

## Đã xong
- Bản đầu (06/12/2026).
