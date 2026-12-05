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

- [ ] 05/12 · **Phiên 1b: làm lại giao diện toàn pixel, giả lập điện thoại có app** (Clair chốt 05/12, làm trước Phiên 2). Làm trên nhánh của PR #36, giữ nguyên phần luật chơi (`state.js`, `posts.js`, `trends.js`, `followers.js`, `feed.js`, `inbox.js`, `data/vi.js`), chỉ thay giao diện.
  - Kiểu **A · Kẹo ngọt** (mẫu: `thiet-ke/man-hinh-chinh-3-kieu.png`, mã vẽ mẫu `thiet-ke/mau-man-hinh-chinh.html`): vỏ điện thoại hồng viền đen, nền trời pastel chia dải có chấm chuyển màu + mây pixel, đồng hồ to (giờ trong game) + "Thứ … · Ngày X/60", lưới icon 4 cột có tên dưới, ô widget "Hôm nay" (follower, năng lượng, trend đang lên), thanh dưới 4 app (Innex, Tin nhắn, Ảnh, Đi ngủ), vạch home. Đã bác B (điện thoại gập Y2K) và C (đêm neon).
  - App Clair duyệt: **Innex** (bảng tin, đăng bài, trang cá nhân), **Tin nhắn** (thay Hộp thư: thư bạn bè, nhãn hàng, sự kiện), **Trend**, **Ví** (tiền), **Shop**, **Lịch** (ngày 1–60), **Ảnh** (album bài đã đăng, sau thành sổ sưu tập kết thúc), **Thống kê** (biểu đồ follower), **Cài đặt** (chơi lại, âm thanh sau này), nút **Đi ngủ**. App chưa có nội dung (Ví, Shop) mở ra màn "sắp có" dễ thương.
  - Mở app: bấm icon thì app phóng ra toàn màn, có nút về màn chính (vạch home / nút ←). Thanh trạng thái pixel trên cùng mọi màn.
  - **Toàn bộ là pixel**, kể cả chữ. Font: **Galmuri 9 cho chữ thường (10px), Galmuri 11 cho tiêu đề (12px)** (Clair chốt 05/12; file `fonts/Galmuri9.woff2`, `fonts/Galmuri11.woff2`, giấy phép OFL `fonts/OFL-Galmuri.md`, lấy từ gói npm `galmuri`), đủ mọi chữ có dấu tiếng Việt. Vẽ lên canvas độ phân giải thấp, cắt ngưỡng alpha cho nét sắc, rồi phóng nguyên lần (cách làm ở `thiet-ke/mau-man-hinh-chinh.html`: hàm `txt`, chú ý chừa chỗ phía trên cho dấu chồng). Chỗ cần đậm thì vẽ lệch 1 chấm (bản đậm của Galmuri thiếu dấu). Đồng hồ to và chữ số giữ Pixelify + số Jersey 15. Mẫu: `thiet-ke/kieu-a-font-galmuri.png`, so sánh font: `thiet-ke/so-sanh-font.png`. Đã bác: VT323, Handjet, giữ Pixelify (thiếu dấu, chữ nhỏ nhoè).
- [ ] 05/12 · Phiên 2: comment dân mạng, video ngắn, livestream, kỹ năng.
- [ ] 05/12 · Phiên 3: hộp thư + sự kiện lẻ + deal nhãn hàng (~20 sự kiện đầu, Clair duyệt chữ).
- [ ] 05/12 · Phiên 4: tiền, cửa hàng, cấp bậc, chương truyện 1–2.
- [ ] 05/12 · Phiên 5: chương 3–4, các kết thúc, mùa 60 ngày + chơi tiếp, trang sưu tập.
- [ ] 05/12 · Phiên 6: đánh bóng pixel art, âm thanh, đổi nhãn thành "Chơi được".
- [ ] Sau phiên 6 · Nối với Fashionista (khi Fashionista vẽ xong tủ đồ).

## Bàn giao gần nhất

- 05/12/2026 · Xong Phiên 1. Chơi được: tạo tài khoản (tên, ảnh đại diện 4 kiểu tóc, mảng chính), bảng trend mỗi sáng, đăng Tin 24h / Ảnh / Bài tâm sự (video + live hiện khoá "sắp có"), xem kết quả bài kèm lý do (đúng trend, giờ vàng, mảng chính...), bảng tin có bài dân mạng, hộp thư mẹo ngày 1–7, trang cá nhân (chỉ số, kỹ năng, lưới bài), đi chơi lấy cảm hứng, Đi ngủ + tổng kết ngày, tự lưu, chơi lại từ đầu. Thẻ Your Idol đã có trên trang Mini Corner (nhãn Đang làm).
- Code ở `js/`: `data/vi.js` (toàn bộ chữ + số liệu), `state.js` (ván, lưu, đi ngủ), `posts.js` (tính điểm bài), `trends.js`, `followers.js` (cấp bậc, tỉ lệ follow), `feed.js` (bài dân mạng), `inbox.js` (hộp thư, phiên 3 thêm sự kiện ở đây), `character.js` (ổ cắm nhân vật, cắm Lina sau này), `sprites.js` (hình pixel), `ui.js` (giao diện). Chữ pixel tự lưu như Sunny Farm, số dùng Jersey 15.
- Cân bằng (chạy thử 60 ngày bằng máy): chơi khéo ~430 follower ngày 7, ~2.5K ngày 14, ~24K ngày 30, ~270K ngày 60; chơi bừa ~18K ngày 60. Chưa tính video/live; phiên 2 thêm hai loại này thì chỉnh lại.
- Chưa làm (để đúng phiên): comment dân mạng, tiền + cửa hàng, sự kiện có lựa chọn, kết thúc mùa.
- Trang Mini Corner bản đang chạy vẫn là bản tạm; PR #23 (góc phòng pixel) chưa gộp, gộp sau thì cần chép thẻ Your Idol sang giao diện mới.
- Clair xem bản này thấy chưa đẹp: muốn toàn pixel + giả lập điện thoại có app. Đã chốt kiểu A, xem Phiên 1b ở Đang treo. Chưa gộp PR #36. Phiên sau: Phiên 1b.

## Đã bác

- 05/12 · Chơi theo ngày thật (mỗi ngày ngoài đời mở một ngày game) · Clair chọn nút "Đi ngủ".

## Đã xong

- [x] 05/12 · Phiên 1: khung điện thoại + một ngày chơi được, thẻ trên trang Mini Corner.

- [x] 05/12 · Bản thiết kế + chốt tên, ngôn ngữ, cách qua ngày, mùa 60 ngày.
