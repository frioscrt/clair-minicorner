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

- [ ] 05/12 · Phiên 2: comment dân mạng, video ngắn, livestream, kỹ năng.
- [ ] 05/12 · Phiên 3: hộp thư + sự kiện lẻ + deal nhãn hàng (~20 sự kiện đầu, Clair duyệt chữ).
- [ ] 05/12 · Phiên 4: tiền, cửa hàng, cấp bậc, chương truyện 1–2.
- [ ] 05/12 · Phiên 5: chương 3–4, các kết thúc, mùa 60 ngày + chơi tiếp, trang sưu tập.
- [ ] 05/12 · Phiên 6: đánh bóng pixel art, âm thanh, đổi nhãn thành "Chơi được".
- [ ] Sau phiên 6 · Nối với Fashionista (khi Fashionista vẽ xong tủ đồ).

## Bàn giao gần nhất

- 05/12/2026 · Xong Phiên 1b (giao diện điện thoại pixel kiểu A · Kẹo ngọt). Luật chơi không đổi.
- Màn hình chính: đồng hồ to giờ trong game (07:00 → 11:30 → 16:00 → 21:30 theo năng lượng còn lại), "Thứ … · Ngày X/60", lưới 9 app, ô "Hôm nay" (follower, năng lượng, trend đang lên; bấm vào mở Trend), dock Innex · Tin nhắn · Ảnh · Đi ngủ (nút ngủ nhún khi hết năng lượng). Thanh trạng thái: giờ trong game + **pin = năng lượng** (3 vạch, còn 1 thì cam). Chấm đỏ trên Trend khi có trend MỚI, số trên Tin nhắn khi có tin chưa đọc.
- App: Innex (3 tab Bảng tin / Đăng bài / Cá nhân), Tin nhắn (danh sách người gửi → bong bóng chat, thay Hộp thư), Trend (nút Bắt trend mở thẳng Đăng bài), Lịch (60 ô, tô xanh theo follower tăng mỗi ngày, bấm ô xem ngày đó, ★ ngày cuối mùa), Ảnh (album, bấm xem bài), Thống kê (biểu đồ follower theo ngày, chỉ số, kỹ năng, bài nhiều tim nhất), Cài đặt (tài khoản, chơi lại), Ví + Shop màn "sắp có". Về màn chính: nút ← hoặc vạch home.
- Cách làm pixel: mọi thứ trong điện thoại tính bằng "chấm", JS đặt CSS `zoom` nguyên lần (2, máy to thì 3) nên chữ Galmuri vẽ thẳng bằng chữ web mà vẫn sắc (đã chụp kiểm). Chỉ đồng hồ to và logo "innex" vẽ canvas cắt ngưỡng (`js/ve.js`). Chữ "đậm" = lệch 1 chấm, chỉ dùng cho tiêu đề Galmuri 11; chữ 10px không đậm (thử rồi, bị nhoè cục). Số to dùng Pixelify + Jersey; nhãn kết quả bài ("Nổ to!") phải dùng Galmuri vì Pixelify thiếu dấu.
- Vòng 2 (Clair: "bo tròn, màu, nút cho dễ thương"): thẻ, nút, ô chọn, ô lịch đều có khung pixel bo 2 bậc + vệt sáng/tối + bóng dưới, vẽ theo màu từng app (`theme()` trong `js/ve.js`, dùng làm border-image). Nền app là màu nhạt của app có chấm, thanh app có mép chấm chuyển màu. Chữ trên nút không đậm (10px đậm bị nhoè).
- Vòng 3 (Clair chọn "trộn theo loại bài", đồ hoạ pixel giữ nguyên, chỉ đổi bố cục theo app thật): Innex, Trend, Tin nhắn dùng khung trắng kiểu app mạng xã hội. Bảng tin có hàng tin 24h tròn (ô của mình có dấu +, bấm vào tin dân mạng xem được), bài ảnh tràn màn với hàng tim / bình luận / chia sẻ / lưu (tim bấm được, chỉ cho vui, không lưu), bài tâm sự hiện như bài chữ có dây nối. Trang cá nhân kiểu hồ sơ: số liệu, tiểu sử, nút Đăng bài + Thống kê, tab lưới ảnh / tab tâm sự. Trend là danh sách thịnh hành có nút Bắt trend; Tin nhắn là hộp thư riêng có ô tìm kiếm, bong bóng xám, ô "Nhắn tin..." (chưa gõ được). Không dùng tên, logo hay icon của app thật.
- Màn thấp (Safari iPhone còn ~330 chấm cao) tự gọn khoảng cách; dưới 322 chấm thì ẩn ô "Hôm nay".
- Ván cũ vẫn mở được; thêm `history` (mỗi đêm một dòng) cho Lịch + Thống kê, ván cũ bắt đầu ghi từ đêm đầu tiên sau khi cập nhật.
- Câu lóng (kho ở repo `tools`) đã thêm, chờ Clair duyệt: "Bốc trúng secret!" (bài bùng nổ), "+1 máy hối hận trong em", "Xịt keo luôn", "Cạn phước thật rồi" (bài dân mạng), "nạn nhân của mua sắm" (Shop sắp có).
- Code: `js/ui.js` (màn chính + mọi app), `js/ve.js` (hình nền, icon app, chữ to, biểu đồ), chữ mới ở cuối `js/data/vi.js` (APPS, GAME_CLOCK, SOON...). Ảnh chụp: thư mục dự án `your-idol/phien-1b/`.
- Phiên sau: Phiên 2 (comment dân mạng, video ngắn, livestream, kỹ năng). Comment dân mạng nên dùng kho tiếng lóng.

## Đã bác

- 05/12 · Chơi theo ngày thật (mỗi ngày ngoài đời mở một ngày game) · Clair chọn nút "Đi ngủ".

## Đã xong

- [x] 05/12 · Phiên 1b: giao diện toàn pixel, giả lập điện thoại có 9 app + Đi ngủ.
- [x] 05/12 · Phiên 1: khung điện thoại + một ngày chơi được, thẻ trên trang Mini Corner.

- [x] 05/12 · Bản thiết kế + chốt tên, ngôn ngữ, cách qua ngày, mùa 60 ngày.
