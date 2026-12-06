# Lumi Sparkle · việc treo

Game nhỏ thứ 6 của Mini Corner: Lina làm thêm ở tiệm giày, tất, phụ kiện, trang sức Lumi Sparkle của chị Juno (Port Lumi), việc chính là làm quảng cáo. Cố ý khác Lumi Boutique (Clair 06/12: clone tiệm quần áo sang thì chán). Đầu mỗi phiên đọc file này trước.

## Đang treo
- [ ] Kiểm trên máy thật của Clair (chưa kiểm lần nào).
- [ ] Các ý tớ đề xuất, Clair chưa chốt:
  - Số lượt sai và mốc cấp là tớ đặt tạm (xem dưới), Clair chơi thử rồi chỉnh.
  - Góc "Nâng cấp & trang trí": món, giá, cấp mở là số tạm tớ đặt (chỉnh ở `goc.js`), chờ Clair duyệt.
  - Mua thêm hàng bằng xu (như kệ bên Lumi Boutique), khách quen Mira/Kai ghé, Juno nhắn tin.
- [ ] Sau này Fashionista import `bo-suu-tap.js` + `lat-hinh.js` cho việc làm thêm ở tiệm giày của Lina (tin tuyển dụng).

## Bàn giao gần nhất
- 06/12/2026 (phiên 6, hướng dẫn chơi): Dùng bộ chung `games/chung/huong-dan.js` (không sửa file chung), kiểu "B kèm trang Cách chơi" như Café/Boutique/Curl.
  - Chị Juno dẫn, hai phần nhớ riêng (khoá `lumi-sparkle` và `lumi-sparkle-chup`): phần kệ (bảng trend → Bắt đầu ca → câu quiz đầu chỉ món đúng, chọn sai không tính → nhãn hồng, có nút Tiếp ngay trong khung → câu 2 "tự chọn nhé, đúng 3/4 là đạt") và phần phòng chụp (lần đầu vào: chỉ một thẻ hàng giữa, lật xong chỉ thẻ giống nó; lật sai không mất tim; được cặp đầu là xong). Bỏ qua tắt cả hai. Chế độ ca cũng chạy (không có câu "Menu → Cách chơi").
  - Menu thêm nút Cách chơi: 4 ô (bảng trend, chọn món, lật thẻ, nhận xu), nút "Chơi lại hướng dẫn" (ở màn mở cửa thì chạy lại ngay, giữa ca thì chạy từ ngày sau).
  - Thay emoji: 🎉 lên cấp trên hoá đơn → icon pixel "Tiệc", ✨ trong câu chụp xong bỏ đi, dấu ✓/✗ trên bảng trend cuối ca → icon đúng/sai. Còn mảng `emoji` trong code (không hiện ra màn).
  - Sửa luôn lỗi cũ: bong bóng chào ngày đầu dài quá, màn ngang thấp thì nút Bắt đầu ca lọt khỏi màn; giờ bong bóng tự đẩy lên.
  - Ảnh: thư mục dự án `huong-dan/lumi-sparkle/`. Kiểm bằng Playwright ở 844×390, 568×320 (điện thoại nhỏ), 1280×720, cả Anh/Việt và chế độ ca; chưa kiểm trên máy thật.
- 06/12/2026 (phiên 5, âm thanh PR 4): Thêm tiếng và nhạc, dùng bộ chung `games/chung/am-thanh.js` (không sửa file chung). Phần riêng ở `am-thanh.js` của tiệm.
  - Tiếng thu sẵn (Kenney Casino Audio, CC0) ở `games/chung/tieng/lumi-sparkle/`: lật thẻ, úp thẻ khi lật sai, xào thẻ đầu màn chụp.
  - Tiếng tự tạo ghép từ bộ chung: quiz đúng (chuông lấp lánh) / sai (trượt xuống nhẹ), bộ đạt / không đạt, ghép đúng cặp (chuông cao dần theo số cặp), chụp quảng cáo xong (màn trập + lấp lánh + chúc mừng), hoá đơn (xu), lên cấp, bảng trend, nút bấm "tách", mua đồ ở góc trang trí.
  - Hai bài nhạc: "sparkle" trong tiệm và kệ quiz (kalimba + piano điện, nhún kiểu street, nửa sau hộp nhạc), "chup" ở phòng chụp (hộp nhạc, nhanh hơn, vỗ tay). Chế độ ca (?shift=1) không phát nhạc riêng.
  - Menu thêm nút Tiếng / Nhạc (dùng chung công tắc với Fashionista và các tiệm).
  - File nghe thử ở thư mục dự án `am-thanh/nghe-thu-pr4-sparkle/`. Kiểm bằng Playwright, chưa kiểm trên máy thật.
- 06/12/2026 (phiên 4): Thêm "chế độ ca" cho việc làm thêm của Lina bên Fashionista (3.3c PR 3). Mở `index.html?shift=1&xp=..&n=..&lang=..&lina=..` (phần chung `../chung/ca-lam.js`): Lina mang mặt, tóc Fashionista, vẫn kẹp sao; cấp việc theo số màn quảng cáo; không Menu, không góc trang trí, không đọc/ghi ván; hoá đơn chỉ có thưởng quảng cáo (`shiftBonus`: 20/màn, đủ 3 màn +10, tạm), "Tan ca" gửi { ads, xp, tips } về. Chơi riêng vẫn như cũ.
- 06/12/2026 (phiên 3): Thêm góc "Nâng cấp & trang trí" (Clair duyệt: mỗi game làm thêm một góc, theo mẫu Lumi Curl/Boutique, dùng chung `games/chung/goc-tiem*.js`).
  - Nút tím "Nâng cấp & trang trí" trong bong bóng chào của Juno, cạnh "Bắt đầu ca". Màn toàn cảnh: trái là tiệm có Juno và Lina, chọn món thấy ngay; phải là sổ Trang trí / Nâng cấp.
  - Trang trí 6 chỗ: tường (tim hồng 120, chấm bi tím 150, trời sao 250 cấp 2), sàn (caro tím 180, đá mài 300 cấp 2), đèn (cầu kính 120, mặt trăng 180, bóng disco 400 cấp 3), bảng hiệu (hồng 80, bạc hà 100, neon 300 cấp 2), cây mới (trầu bà 80, xương rồng tim 100, cọ nhỏ 200 cấp 2), thảm mới (chấm tím 90, ngôi sao 140, caro Y2K 220 cấp 2). Đồ mặc định vẽ y hệt tiệm cũ (đã so từng điểm ảnh). Tường và sàn đổi theo cả ở cảnh kệ quiz.
  - Nâng cấp: máy ảnh mới 200 (chụp quảng cáo sai thêm 2 lần), sổ tay trend 250 (mỗi câu quiz gạch sẵn 1 món sai), đèn studio 400 cấp 2 (đầu màn chụp mọi thẻ lộ mặt 1,5 giây), màn LED 600 cấp 3 (+10 xu mỗi màn quảng cáo, có dòng riêng trên hoá đơn). Icon 16 × 16 ở `icon.js`.
  - Clair dặn bỏ emoji: 18 nhãn trend + tim lượt sai + dấu đúng/sai vẽ lại thành icon pixel 16 × 16 theo tờ tham khảo ChatGPT (project files `lumi-sparkle/icon-trend/`), ở `icon-trend.js`. Còn emoji 🎉 lúc lên cấp trên hoá đơn và mảng `emoji` của `CATS` (không hiện ra màn).
  - Ván thêm trường `corner`, đi theo file sao lưu; ván cũ vẫn chạy. Máy kiểm: 58 đạt (thêm 14 ca, có ca cố ý sai).
- 06/12/2026 (phiên 2): Clair thấy ảnh pixel cắt từ người mẫu khó chọn, bảo dùng bản kho đồ vẽ. Giờ mọi ảnh món (kệ quiz, thẻ lật, ảnh quảng cáo) lấy icon vẽ sẵn của Fashionista `games/fashionista/icon/hinh/<ô>/<tên>.png` (đủ cả 170 món tiệm dùng). Icon nào thiếu hoặc tải hỏng thì tự lùi về ảnh cắt cũ (đã thử chặn icon giày: lùi đúng). Hàm `iconUrl` trong `nguoi.js`.
- 06/12/2026: Bản đầu chơi được. Clair chốt 1A 2A 3A 4A, mục 5 ok.
  - Tên tiệm **Lumi Sparkle**, chủ là NPC mới **chị Juno** (gu street/y2k: tóc bob tím, hoodie lửng, khuyên vòng). Juno vẽ trong `nguoi.js`, chưa thêm vào danh sách NPC của Fashionista.
  - Một ngày: vào tiệm thấy **bảng trend** ghim trên tường (3 nhãn, vd #Đi biển #Concert #Cute, cố cho có cả style lẫn dịp) → mỗi nhãn một **bộ sưu tập** 4 câu → các bộ đạt mở **màn chụp quảng cáo** (lật hình) → về tiệm nhận hoá đơn.
  - Quiz (2A): cận cảnh kệ trưng bày 4 ô có đèn rọi, Lina hỏi "Đôi giày nào hợp #Đi biển?". Mỗi bộ 4 ô trong: giày, tất, trang sức (khuyên tai, dây chuyền, vòng), túi, đồ cài tóc (mũ, kẹp, băng đô, nơ), kính; có giày nếu được. Mỗi câu đúng 1 món hợp + 3 món nhử. Cấp thấp món nhử "xa" (không chung style/dịp với món đúng) cho dễ nhận; trend hai nhãn thì nhử "gần" (hợp một nhãn). Trả lời xong mỗi ô hiện nhãn của món (nhãn trùng trend tô hồng) để người chơi hiểu vì sao. Đúng ≥ 3/4 là bộ đạt.
  - Lật hình (3A): thẻ là 4 món đúng của bộ + món hợp trend khác cho đủ cặp. Giới hạn lượt sai, hết lượt là màn hỏng. Thắng thì đèn flash + tấm ảnh quảng cáo in 4 món.
  - Tiền (4A, `payFor`): 50 xu lương ngày luôn có, +50 mỗi màn quảng cáo xong, xong đủ 3 màn thêm 30 (tối đa 230). Không bộ nào đạt thì chỉ 50 xu.
  - Cấp (5, `LEVELS`, mốc tạm): theo tổng màn quảng cáo xong 0/6/15/30/50. Cấp 1: đồ thường, 6 cặp, 10 lượt sai. Cấp 2: thêm đồ hiếm, 9 lượt sai. Cấp 3: trend hai nhãn (style + dịp), 8 cặp, 11 lượt sai. Cấp 4: 9 lượt sai. Cấp 5: đồ rất hiếm, 10 cặp, 12 lượt sai. Bỏ cặp nhãn trùng nghĩa (Thể thao + Hội thao, Công sở + Phỏng vấn).
  - Không dùng khung hộp thoại cho phần chơi: lời nói là bong bóng, bảng trend là bảng bần, tổng kết là tờ hoá đơn. Chỉ Menu (sao lưu, ngôn ngữ) là hộp nhỏ.
  - Đồ lấy từ kho Fashionista (chỉ đọc), bỏ đồ fantasy, theo mùa, Halloween, lễ, cưới. Cùng ngày cùng cấp luôn ra cùng câu hỏi (tắt giữa ca chơi lại y vậy). Ván riêng `lumi-sparkle`, chỉ ghi khi xong ca; sao lưu ra file; Anh/Việt; màn ngang.
  - Code: `bo-suu-tap.js` (trend, quiz, tiền, cấp), `lat-hinh.js` (lật hình), không vẽ gì, chạy được trong node để Fashionista import. `canh.js` vẽ 3 cảnh, `nguoi.js` Lina/Juno/ảnh món, `index.html` ghép màn. Thử nhanh: `index.html?fast`. Kiểm: `node games/lumi-sparkle/kiem.mjs` (43 đạt, có ca cố ý sai).

## Đã bác
- Clone cách chơi phối đồ của Lumi Boutique sang tiệm giày (Clair 06/12: chơi sẽ chán, chả khác tiệm quần áo).
- Đồng hồ đếm ngược cho màn lật hình (3C; Clair vừa bỏ đồng hồ bên Café).

## Đã xong
- Bản đầu (06/12/2026, PR #84).
- Ảnh món dùng icon kho đồ vẽ (06/12/2026).
- Góc Nâng cấp & trang trí (06/12/2026, chờ Clair duyệt giá).
- Âm thanh (06/12/2026, âm thanh PR 4).
- Hướng dẫn chơi lần đầu + trang Cách chơi (06/12/2026).
