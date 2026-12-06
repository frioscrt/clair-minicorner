# Việc treo — Your Idol

Game giả lập idol mạng xã hội trong Mini Corner, chơi cho Clair và bạn bè (không phải cho các bé). Clair nói "ghi lại" hay "để sau" thì Claude thêm một dòng `- [ ]` vào mục Đang treo. Làm xong thì đổi thành `- [x]` và chuyển xuống Đã xong (giữ 5 việc mới nhất, cũ hơn chuyển sang `VIEC-TREO-LICH-SU.md`). Phương án Clair đã gạt ghi ở Đã bác. Đầu mỗi phiên, Claude đọc file này trước.

Bản thiết kế đầy đủ (Clair đã chốt 05/12/2026): https://claude.ai/artifact/EYWuLy6pVoQZ9cgFKScFQZ

## Đã chốt (05/12/2026)

- Tên game: **Your Idol**. Mạng xã hội trong game: **Innex** (logo, giao diện tự vẽ, không giống app thật nào).
- Giao diện **tiếng Việt**, comment dân mạng giọng Gen Z Việt. Chữ để trong file dữ liệu riêng để sau thêm tiếng Anh được.
- Qua ngày bằng nút **"Đi ngủ"**, chơi liền bao nhiêu ngày cũng được.
- **Mùa 60 ngày** ra kết thúc theo chỉ số; sau đó chọn chơi tiếp tài khoản đó mãi, hoặc chơi lại có thưởng (giữ ít kỹ năng) + trang sưu tập kết thúc.
- Làm game riêng trước, code chia khúc: trạng thái + lưu, bài đăng, trend, follower + comment, tiền + cửa hàng, sự kiện, nhân vật (ổ cắm), giao diện điện thoại. Nhân vật là ổ cắm để sau cắm Lina + tủ đồ Fashionista (dùng chung bộ nhãn phong cách `games/fashionista/the.js`), hoặc bê các khúc vào Fashionista.
- Tên lưu bắt đầu bằng `minicorner-yourIdol` (cùng origin với các game khác).
- Pixel art cùng tông Mini Corner; cả game trong khung một chiếc điện thoại pixel, thanh dưới: Bảng tin, Trend, Đăng bài, Hộp thư, Trang cá nhân.

### Tóm tắt luật chơi (chi tiết ở bản thiết kế)

- Mỗi ngày 3 năng lượng. Sáng xem Bảng trend (2–3 trend, độ nóng 1–5, sống 2–4 ngày; bắt ngày đầu ×2). Đăng bài: chọn loại, chủ đề, khung giờ (sáng/trưa/tối/khuya), kiểu caption (thật lòng/hài/sang chảnh/câu view). Xem bài nổ + comment. Hộp thư: sự kiện có 2–3 lựa chọn. Tối tổng kết, "Đi ngủ". Không đăng thì "Đi chơi lấy cảm hứng".
- Chỉ số: Follower, Tiền, Năng lượng, Uy tín, Độ hot (nguội dần), Tâm trạng. Kỹ năng 1–10: Chụp ảnh, Dựng video, Ăn nói, Viết caption.
- Loại bài: Tin 24h (0, 1 lần/ngày), Ảnh (1), Bài tâm sự (1), Video ngắn (2, mở 500 follower), Livestream (3, mở 1K).
- Chủ đề: Thời trang, Ăn uống, Du lịch, Học tập, Hài, Làm đẹp, Thú cưng, Đời sống; tài khoản có "mảng chính".
- Điểm bài = chất lượng × hợp trend × hợp khung giờ × hợp mảng × độ hot; uy tín quyết định tỉ lệ follow.
- Cấp bậc: Vô danh 0 · Tân binh 500 · Nano 1K · Micro 10K · Macro 100K · Ngôi sao 1M. Chương truyện mở ở 1K/10K/100K/1M.
- Kết thúc: Idol quốc dân · Ngôi sao drama · Bị tẩy chay · Bà chủ · Bỏ mạng sống chill.

## Đang treo

- [ ] 06/12 · Thêm câu NPC: vòng 1 (329 câu) đã gộp; vòng 2 (44 câu từ kho tiếng lóng đợt 2) chờ Clair xem. Danh sách: project files `your-idol/them-cau-npc/cau-moi-de-duyet.md`. Chưa dùng: "Gan m chắc làm 10 hộp pate", "Kính thưa hội đồng xét xử", "Đi làm công ty không t xin cho" (cần cảnh trả lời qua lại). Chưa làm: trả lời nhau dưới bình luận, chờ Clair chọn.
- [ ] Vẽ lại theo luật vẽ chung (`thiet-ke/luat-ve-chung.md`), mỗi phiên một tờ. Prompt ở `thiet-ke/prompt-your-idol.md`. 06/12: đủ 6 ảnh tham khảo, đã soát đạt, lưu ở `games/your-idol/tham-khao/` (1-dien-thoai-man-chinh, 2-icon-app, 3-manh-giao-dien, 4-anh-bai-a, 5-anh-bai-b, 6-do-bay-them) + project files `your-idol/tham-khao/`.
  - 06/12 tờ 2 icon app: đã vẽ lại (`js/icon-app.js`, PR chờ Clair xem). Clair chọn vẽ hình to gần bằng tham khảo: hình trong ô 20×20 chấm (~70% ô 30). Trang xem nhanh `thiet-ke/ve-lai/xem-icon.html`, ảnh trước/sau project files `your-idol/ve-lai-icon/`. Biểu tượng "Cấp bậc" trong Ví vẫn kiểu cũ (không phải icon app).
  - 06/12 tờ 1 màn hình chính: đã vẽ lại (`js/dien-thoai.js`, PR chờ Clair xem). Vỏ máy hồng tô khối + nút bên + loa/camera, viền kem quanh màn (chỉ hiện khi chơi trên máy to/máy tính; điện thoại thì game phủ kín màn, không có vỏ). Hình nền trời xanh → tím → hồng chia dải, mây có bóng, lấp lánh, dải mây hồng sau dock. Đồng hồ to kem/tím oải hương viền tím. Ô Hôm nay cạnh Cài đặt, chỉ tim + follower + 3 tia sét (Clair chọn như tham khảo; bỏ dòng trend đang lên, chấm đỏ trên app Trend vẫn báo). Dock hồng mờ. Ảnh trước/sau project files `your-idol/ve-lai-man-chinh/`.
  - Thứ tự đề xuất: tờ 2 icon app → tờ 1 vỏ điện thoại, hình nền, đồng hồ, ô Hôm nay, dock → tờ 4 + 5 cảnh ảnh bài (`js/canh.js`) → tờ 3 nút nhỏ → tờ 6 đồ bày thêm (xoay vòng trong cảnh).
  - Viền đổi từ `#2d2a32` (gần đen) sang viền theo màu từng vật. Giữ màu dịu (Clair gạt hồng rực).
  - Ghi chú khi vẽ: Trend là ngọn lửa, Innex là chữ "i" kèm sao (tờ 1 vẽ khác, theo tờ 2). Ô app lúc bấm: tự làm bằng code (lún 1 chấm, tối hơn), tờ 2 vẽ chưa ra. Cảnh có người (thời trang, làm đẹp, du lịch, hài, đời sống) giữ trống giữa khung. Đồ ChatGPT vẽ thêm ngoài prompt (ghế nằm, túi, sao biển, kệ cây…) là để dành.
- [ ] Sau phiên 6 · Nối với Fashionista (khi Fashionista vẽ xong tủ đồ).
  - 06/12 Clair nhắc: sự kiện Your Idol không bê thẳng sang được. Lúc nối thì máy chạy sự kiện (`js/events.js`) dùng lại nguyên, còn danh sách sự kiện phải lọc lại: giữ / sửa cho hợp chuyện thời trang / bỏ, rồi viết thêm sự kiện thời trang (bị chê đồ, tuần lễ thời trang, nhãn hàng gửi đồ).

## Bàn giao gần nhất

- 06/12/2026 · Thêm câu NPC (Clair: "thêm nhiều câu của npc cho sinh động"). Kho bình luận từ 120 lên 349 câu, caption dân mạng 27 lên 75, chat live 13 lên 39, tên fan 26 lên 46, anti 4 lên 10. Có thêm bình luận riêng cho ảnh và bài tâm sự (trước đây hai loại này không có). Tất cả nằm trong `js/data/vi.js`. Game chỉ có tiếng Việt, chưa có nút đổi ngôn ngữ. Chưa làm: trả lời qua lại dưới bình luận (fan bênh, anti cãi), chờ Clair chọn.

- 06/12/2026 · Làm mới phần nhìn (Clair chê chữ nhỏ, mờ; hình chán). Ảnh chụp: thư mục dự án `your-idol/lam-moi/`.
- **Chữ:** chữ thường đổi từ Galmuri 9 sang Galmuri 11 (to hơn khoảng 20%), màu chữ phụ đậm hơn. Galmuri 14 và Galmuri 11 Bold thiếu dấu tiếng Việt nên không dùng được; Galmuri 9 chỉ còn ở nhãn dưới icon, nhãn số trang cá nhân, ô nhập.
- **Màu "kẹo ngọt dịu"** (Clair chọn A rồi chê hồng đậm chói, muốn dịu): thanh app hồng phấn, nền hồng rất nhạt, bài là thẻ trắng viền mận nhạt có bóng. Các app khác lấy màu app pha trắng 35%, chữ trên thanh dùng màu đậm của app thay chữ trắng. CSS ở cuối `style.css` (mục "Làm mới 06/12").
- **Avatar từ kho Fashionista** (`js/lina-ava.js`): mỗi tài khoản một bộ ngẫu nhiên cố định theo tên (tóc, màu da, mắt, áo, quần/váy, giày, phụ kiện), vẽ Lina rồi cắt đầu. Người bình luận dùng chung 32 bộ. Người chơi bấm "Đổi kiểu khác" lúc tạo tài khoản; ván cũ tự có bộ mới theo mã cũ. Kho tải sau khi game hiện, vẽ lần lượt, lưu ảnh ở `minicorner-yourIdol-lina2`.
- **Ảnh bài "trộn theo chủ đề"** (Clair chọn): thời trang, làm đẹp, du lịch, đời sống, hài có người đăng đứng trong cảnh; ăn uống, học tập, thú cưng bày thêm đồ (lọ hoa, bánh, bảng thực đơn; giấy nhớ, đồng hồ, cốc bút; cửa sổ, cây, ổ nằm, bóng). Trang xem nhanh: `thiet-ke/lam-moi/xem-anh.html`.
- Chưa kiểm trên máy thật của Clair (chỉ giả lập iPhone 13). Chưa rõ Clair chơi trên máy nào; nếu chữ vẫn mờ thì hỏi máy để soi tiếp.

## Đã bác

- 06/12 · Màu hồng đậm rực (bản A gốc), kiểu sticker caro (B), chỉ sửa chữ giữ màu cũ (C) · Clair chọn A nhưng màu dịu.

- 06/12 · Chương 4 kiểu show thực tế 5 ngày, hoặc chuyện kiệt sức sau 1 triệu · Clair chọn Lễ trao giải Idol của năm.
- 06/12 · Livestream tự chạy (xem chat, quà rồi ra kết quả, không phải chọn) · Clair chọn live có tình huống.
- 05/12 · Chơi theo ngày thật (mỗi ngày ngoài đời mở một ngày game) · Clair chọn nút "Đi ngủ".

## Đã xong

- [x] 06/12 · Làm mới phần nhìn: chữ to, màu kẹo ngọt dịu, avatar từ kho Fashionista, ảnh bài có nhân vật.
- [x] 06/12 · Clair duyệt hết câu lóng Phiên 1b–3 và chữ 31 sự kiện; giữ kết thúc thứ sáu "Ngôi sao đang lên".

- [x] 06/12 · Phiên 6: cảnh pixel cho ảnh bài 8 chủ đề, số chạy + tim bay, âm thanh + nhạc nền, thẻ "Chơi được".
- [x] 06/12 · Clair duyệt chữ Phiên 5, kết thúc "Ngôi sao đang lên", 3 câu lóng.
- [x] 06/12 · Phiên 5: chương 3 (thương hiệu riêng), chương 4 (Idol của năm), 6 kết thúc, chơi tiếp / chơi lại có thưởng, bộ sưu tập, cân lại độ khó.
- [x] 06/12 · Clair duyệt chữ Phiên 4 (2 chương, Shop, 3 câu lóng).
- [x] 06/12 · Phiên 4: tiền, Ví, Shop, cấp bậc, tiền quảng cáo, Chương 1 (đối thủ) + Chương 2 (công ty quản lý).
