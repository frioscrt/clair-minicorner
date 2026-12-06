# Lumi Boutique · việc treo

Game nhỏ thứ 5 của Mini Corner: Lina làm thêm ở tiệm quần áo Lumi Boutique của Madame Rose (Port Lumi), phối đồ cho khách. Đầu mỗi phiên đọc file này trước.

## Đang treo
- [ ] Các ý tớ đề xuất, Clair chưa chốt:
  - Cảnh tường kệ đã làm, chờ Clair nhận xét. Chỗ tớ thấy còn yếu: 6 kệ khoá nhìn gần giống nhau; đầm Thanh lịch hơi cứng. Kệ vẽ bằng code trong `ke.js`, ảnh tham khảo ở project files `lumi-boutique/mo-gia/tham-khao-ke.png`.
  - Vẽ kệ mới lên khung cảnh tiệm (mở giá nào thì thấy thêm giá đó trong tiệm). Hiện mới chỉ có trong bảng phối đồ.
  - Khách đòi thêm màu yêu thích, ngân sách (2B, Clair để bản sau).
  - Góc "Nâng cấp & trang trí": giá, cấp mở, danh sách món là số tạm tớ đặt (chỉnh ở `goc.js`), chờ Clair duyệt. Cảnh tường kệ (nút "Kệ đồ") vẫn vẽ tường hồng cũ, chưa theo đồ trang trí đã đặt.
  - Thêm salon làm tóc thành game riêng hoặc thành phòng trong tiệm (Clair 06/12: "làm tiệm quần áo trước").
- [ ] Kiểm trên máy thật của Clair (chưa kiểm lần nào).

## Bàn giao gần nhất
- 06/12/2026 (phiên 6, hướng dẫn chơi): Lắp bộ chung `../chung/huong-dan.js`. Lần chơi đầu Madame Rose nói ở khung dưới, ngón tay chỉ: cửa (khách vào) → bong bóng khách → kệ còn thiếu (Áo/Đầm, Quần/Chân váy, Giày) → món hợp nhất trên kệ đó (tự cuộn tới) → nút Xong → lời khen, bấm "Hiểu rồi" mới có khách tiếp. Có Bỏ qua; xong thì nhớ (khoá `lumi-boutique:huong-dan`). Tiệm không tính giờ nên không có gì phải tạm ngưng. Menu thêm nút tím "Cách chơi": 4 ô có hình + "Chơi lại hướng dẫn" (chế độ ca không có nút chơi lại). Chế độ ca bên Fashionista cũng hiện hướng dẫn nếu máy chưa xem. Kiểm Playwright Anh/Việt, máy tính 1280×720 và iPhone SE ngang 667×375; ảnh ở project files `huong-dan/lumi-boutique/`. Chưa thử máy thật.
- 06/12/2026 (phiên 6, cùng PR): Clair dặn bỏ emoji dịp/kiểu. Dùng lại 18 icon pixel 16 × 16 Lumi Sparkle đã vẽ theo tờ ChatGPT (`../lumi-sparkle/icon-trend.js`, chỉ đọc), hiện dưới mỗi món, trong bong bóng khách, ô "Khách muốn", lời hướng dẫn. Chip "Mua n/m món" dùng icon túi giấy của tiệm, dòng lên cấp dùng icon tiệc. Game không còn emoji nào hiện ra màn (mảng `EMOJI` trong khach.js còn để đó, không dùng).
- 06/12/2026 (phiên 5, âm thanh PR 3): Thêm tiếng + nhạc (`am-thanh.js`, dùng bộ chung `../chung/am-thanh.js`). Chuông cửa khi khách vào, bước chân khách trên thảm, đổi kệ = lướt dãy móc áo, chọn áo/quần/váy = móc + vải, giày = tiếng da, phụ kiện = leng keng, đủ bộ = lấp lánh, trả tiền = sao từng cái + két, mua kệ = gỡ khăn, tan ca/lên cấp có nhạc mừng; nút nào cũng kêu "tách". Nhạc tiệm "boutique" (đàn gảy + hộp nhạc, nhún kiểu bossa). Menu thêm Tiếng/Nhạc (chung mọi game). Chế độ ca không phát nhạc riêng. File thu sẵn ở `../chung/tieng/lumi-boutique/` (Kenney CC0, nguồn trong NGUON.md ở đó). Kiểm Playwright, chưa thử máy thật.
- 06/12/2026 (phiên 4): Thêm "chế độ ca" cho việc làm thêm của Lina bên Fashionista (3.3c PR 3). Mở `index.html?shift=1&xp=..&n=..&lang=..&lina=..` (phần chung `../chung/ca-lam.js`): Lina mang mặt, tóc Fashionista, vẫn nơ + bảng tên; kệ mở theo cấp việc (`SHIFT_RACKS`), không mua kệ, không Menu, không góc trang trí, không đọc/ghi ván; tiền đồ của tiệm, ô xu chỉ đếm tip; xong khách cuối gửi { served, xp (sao), tips } về. Chơi riêng vẫn như cũ. Thử nhanh có `window.__auto()` (chỉ khi `?speed=`).
- 06/12/2026 (phiên 3): Thêm góc "Nâng cấp & trang trí" (Clair duyệt: mỗi game làm thêm một góc, làm theo mẫu Lumi Curl, dùng chung `games/chung/goc-tiem*.js`).
  - Nút tím "Nâng cấp & trang trí" trên màn mở cửa, cạnh nút "Kệ đồ". Màn toàn cảnh: trái là chính tiệm có Madame Rose và Lina, chọn món là thấy ngay (ướm thử trước khi mua), chạm chỗ nào trong tiệm là chọn chỗ đó; phải là sổ hai trang Trang trí / Nâng cấp.
  - Trang trí 7 chỗ, mỗi chỗ 3 món mới + đồ cũ: tường (bạc hà 120, chấm bi tím 150, hoa văn vàng 250 cấp 2), sàn (gỗ 180, đá cẩm thạch 300 cấp 2), đèn (cầu kính 120, dây đèn ngôi sao 180, đèn chùm 400 cấp 3), bảng hiệu (bạc hà 80, tím 100, bảng đêm chữ vàng 300 cấp 2), tranh tường (poster Port Lumi 60, đồng hồ 90, tim neon 220 cấp 2), cây (xương rồng 80, hoa hồng 120, cây tròn tỉa 200 cấp 2), thảm (chấm tím 90, ngôi sao 140, thảm đỏ tới cửa 300 cấp 2). Đồ mặc định vẽ y hệt tiệm cũ (đã so từng điểm ảnh).
  - Nâng cấp: túi giấy in tim 150 (khách 2–3★ tip +5), gương viền đèn 250 (3★ tip +10), máy hát nhỏ 400 cấp 2 (1★ cũng tip 5), thẻ khách quen 600 cấp 3 (+2 xu mỗi món khách mua). Túi, gương đèn, máy hát hiện hình trong tiệm. Icon 16 × 16 ở `icon.js`.
  - Ván thêm trường `corner`, đi theo file sao lưu; ván cũ mở vẫn chạy. Máy kiểm: 76 đạt (thêm 14 ca góc tiệm, có ca cố ý sai).
- 06/12/2026 (phiên 2): Mở thêm kệ đồ bằng xu. Clair chốt phương án A. Clair dặn: trong game gọi là **kệ**, không gọi "giá" (dễ lẫn với giá tiền).
  - Nút "Kệ đồ" trên màn mở cửa (chỉ mua giữa hai ca). 6 kệ, tự chọn thứ tự (`SHOP` trong khach.js): Boho, Street, Y2K, Thanh lịch 300 xu mỗi giá (12–15 món thường mang đúng style đó); giá đồ hiếm 900 xu từ cấp 2 (33 món); giá đồ rất hiếm 2.500 xu từ cấp 4 (11 món). Mua xong ghi ván ngay.
  - Mở giá style thì khách bắt đầu đòi style đó (khách chọn style trước rồi mới chọn dịp, nên style mới hay được đòi, khoảng 1/6 khách). Hai dịp mới Tiệc, Concert chỉ có sau khi mở giá Street (Concert), Y2K (cả hai), Thanh lịch (Tiệc), hiếm (cả hai), rất hiếm (Tiệc). Ngày đầu giữ y như bản đầu.
  - Mở kệ là một cảnh tường kệ toàn màn hình, không khung hộp thoại (Clair không thích kiểu menu khung, 06/12): Madame Rose đứng bên trái nói "Cưng muốn mở kệ nào?", 6 kệ đứng cạnh nhau, kệ chưa mở phủ khăn hồng có ổ khoá tim. Chạm kệ thì có tim chỉ vào và bong bóng nhỏ ngay trên kệ: tên, đồ gì, nút "Mở · xu". Nút "Về tiệm" góc trái, xu góc phải.
  - Trên bảng phối đồ, món hiếm có nền tím + nhãn "Hiếm", món rất hiếm nền vàng + nhãn "Rất hiếm".
  - Ván thêm `racks`; ván cũ, file sao lưu cũ vẫn mở được. Sửa luôn lỗi bảng phối đồ: giá có trên một hàng món thì các ô chồng lên nhau, giờ cuộn được.
  - Máy kiểm: 62 đạt (có ca cố ý sai).
- 06/12/2026: Bản đầu chơi được. Clair chốt 1A 2A 3A 4A 5A, tên Lumi Boutique.
  - Mỗi ngày một ca, khách lần lượt bước vào từ cửa phải, bong bóng nói dịp sắp đi + style (vd "Đi biển · Casual"). Chạm khách hoặc bong bóng mở bảng phối đồ: trái là khách mặc thử ngay, phải là 6 giá (Áo, Quần, Chân váy, Đầm, Giày, Phụ kiện). Món trên giá có emoji đề/style để người chơi dò. Đủ áo + quần/chân váy (hoặc đầm) + giày thì bấm Xong.
  - Chấm sao (khach.js `score`): mỗi món chính hợp đề +1, hợp style +1; phụ kiện là điểm cộng. 3 sao khi đạt ≥ 3/4 điểm tối đa phần chính và có cả món hợp đề lẫn món hợp style; 2 sao ≥ 40%; còn lại 1 sao (không có 0 sao).
  - Tiền: Lina ăn 1/4 giá món khách mua (thường 10, hiếm 30, rất hiếm 90 xu mỗi món) + tip 0/8/20 theo 1/2/3 sao. Clair chốt 06/12: khách mua nhiều hay ít tuỳ sao, làm ẩu thì ít tiền. 3 sao mua cả bộ; 2 sao chỉ mua món hợp đề hoặc hợp style (ít nhất 1 món); 1 sao mua đúng 1 món hợp nhất (`bought` trong khach.js). Bong bóng khách hiện "Mua n/m món".
  - Cấp theo tổng sao: cấp 1 = 0 sao 4 khách, cấp 2 = 12 sao 5 khách, cấp 3 = 30 sao 6 khách, cấp 4 = 55 sao 7 khách, cấp 5 = 90 sao 8 khách. Số mốc là tớ đặt tạm, Clair chỉnh ở `LEVELS`.
  - Giá đầu 40 món thường của 5 style (casual, cute, office, sporty, vintage), danh sách ở `START_STOCK`. Khách chỉ đòi cặp đề + style hợp lẽ (trên giá có ≥ 2 món mang cả hai) và làm được 3 sao.
  - Từ ngày 2 thỉnh thoảng Mira (đòi cute/casual) hoặc Kai (đòi sporty) ghé. Madame Rose đứng quầy.
  - Lưu ván riêng `lumi-boutique` (chỉ ghi khi xong ca), sao lưu ra file / mở file, Anh/Việt, chỉ chơi màn ngang. Thử nhanh: `index.html?speed=5`. Kiểm: `node games/lumi-boutique/kiem.mjs` (bản đầu 39 đạt, giờ 62).
  - Người vẽ bằng `drawLina`, đồ lấy từ kho Fashionista (chỉ đọc, không sửa file Fashionista). Fashionista đổi tên/xoá món trong `START_STOCK` thì máy kiểm báo trượt.

## Đã bác

## Đã xong
- Bản đầu (06/12/2026).
- Mở thêm kệ đồ bằng xu (06/12/2026).
- Góc Nâng cấp & trang trí (06/12/2026, chờ Clair duyệt giá).
- Hướng dẫn chơi lần đầu + trang Cách chơi (06/12/2026).
