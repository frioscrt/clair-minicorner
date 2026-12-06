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

- [ ] 06/12 · Clair duyệt chữ 31 sự kiện Phiên 3 (bản in dễ đọc: thư mục dự án `your-idol/phien-3/su-kien-de-duyet.md`) và 9 câu lóng mới.
- [ ] Sau phiên 6 · Nối với Fashionista (khi Fashionista vẽ xong tủ đồ).
  - 06/12 Clair nhắc: sự kiện Your Idol không bê thẳng sang được. Lúc nối thì máy chạy sự kiện (`js/events.js`) dùng lại nguyên, còn danh sách sự kiện phải lọc lại: giữ / sửa cho hợp chuyện thời trang / bỏ, rồi viết thêm sự kiện thời trang (bị chê đồ, tuần lễ thời trang, nhãn hàng gửi đồ).

## Bàn giao gần nhất

- 06/12/2026 · Xong Phiên 6 (Clair chọn 06/12: "vẽ cảnh cho ảnh bài đăng" + "nhạc nền chill 8-bit"). Ảnh chụp: thư mục dự án `your-idol/phien-6/`.
- **Cảnh ảnh bài** (`js/canh.js`): mỗi chủ đề một khung cảnh pixel thay hình nhỏ giữa khung trống. Thời trang = góc thử đồ (tường sọc, giá treo, gương), Ăn uống = bàn khăn caro + đèn thả, Du lịch = biển núi (sáng / hoàng hôn / đêm), Học tập = bàn học + cửa sổ (ngày/đêm), Hài = sân khấu tia sáng + rèm, Làm đẹp = bàn trang điểm gương đèn, Thú cưng = phòng khách + thảm tròn, Đời sống = cửa sổ có rèm (sáng / trưa / mưa). Mỗi bài đổi nhẹ màu tường, giờ, đồ bày theo số bài nên bảng tin không lặp. Dùng cho mọi chỗ có ảnh: bảng tin, trang cá nhân, Ảnh, video, live.
- **Chuyển động:** màn kết quả bài có số chạy lên, bài "Khá hot" trở lên có tim bay (máy bật giảm chuyển động thì tắt).
- **Âm thanh** (`js/sound.js`, tạo ngay trong trình duyệt, không cần file): tiếng bấm, mở/đóng app, chọn, đăng bài, kết quả theo mức (flop / ổn / hot / bùng nổ), lên cấp kỹ năng, lên hạng, mua đồ (tiếng xu), đi ngủ + chuông sáng, tin nhắn mới, quà và tình huống khi live, màn kết thúc. Nhạc nền lo-fi 8-bit lặp, giai điệu đổi nhẹ mỗi vòng, bắt đầu từ lần chạm đầu tiên, tắt khi chuyển tab. Cài đặt có 2 công tắc riêng (lưu ở `minicorner-yourIdol-sound`).
- **Thẻ trên Mini Corner** đổi thành "Chơi được".
- Sửa phép kiểm `kiem-thu/ket-thuc.mjs`: dòng bộ sưu tập còn đòi 5 kết thúc từ trước khi có kết thúc thứ sáu, nay là 6.
- Chưa nghe thử trên điện thoại thật (máy chạy thử không có loa): Clair chơi thử nhớ nghe xem nhạc có to quá hay lệch tông không.
- Phiên sau: hết 6 phiên theo kế hoạch. Còn treo: duyệt câu lóng Phiên 1b–3, nối với Fashionista.

## Đã bác

- 06/12 · Chương 4 kiểu show thực tế 5 ngày, hoặc chuyện kiệt sức sau 1 triệu · Clair chọn Lễ trao giải Idol của năm.
- 06/12 · Livestream tự chạy (xem chat, quà rồi ra kết quả, không phải chọn) · Clair chọn live có tình huống.
- 05/12 · Chơi theo ngày thật (mỗi ngày ngoài đời mở một ngày game) · Clair chọn nút "Đi ngủ".

## Đã xong

- [x] 06/12 · Phiên 6: cảnh pixel cho ảnh bài 8 chủ đề, số chạy + tim bay, âm thanh + nhạc nền, thẻ "Chơi được".
- [x] 06/12 · Clair duyệt chữ Phiên 5, kết thúc "Ngôi sao đang lên", 3 câu lóng.
- [x] 06/12 · Phiên 5: chương 3 (thương hiệu riêng), chương 4 (Idol của năm), 6 kết thúc, chơi tiếp / chơi lại có thưởng, bộ sưu tập, cân lại độ khó.
- [x] 06/12 · Clair duyệt chữ Phiên 4 (2 chương, Shop, 3 câu lóng).
- [x] 06/12 · Phiên 4: tiền, Ví, Shop, cấp bậc, tiền quảng cáo, Chương 1 (đối thủ) + Chương 2 (công ty quản lý).
