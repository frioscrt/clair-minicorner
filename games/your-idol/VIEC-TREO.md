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

- [ ] 05/12 · Phiên 3: hộp thư + sự kiện lẻ + deal nhãn hàng (~20 sự kiện đầu, Clair duyệt chữ).
- [ ] 05/12 · Phiên 4: tiền, cửa hàng, cấp bậc, chương truyện 1–2.
- [ ] 05/12 · Phiên 5: chương 3–4, các kết thúc, mùa 60 ngày + chơi tiếp, trang sưu tập.
- [ ] 05/12 · Phiên 6: đánh bóng pixel art, âm thanh, đổi nhãn thành "Chơi được".
- [ ] Sau phiên 6 · Nối với Fashionista (khi Fashionista vẽ xong tủ đồ).

## Bàn giao gần nhất

- 06/12/2026 · Xong Phiên 2 (comment dân mạng, video ngắn, livestream, kỹ năng). Ảnh chụp: thư mục dự án `your-idol/phien-2/`.
- **Bình luận:** bấm icon bình luận hoặc "Xem cả N bình luận" ở bài nào cũng mở bảng bình luận kiểu app thật (ảnh đại diện, tên, mấy phút trước, tim, "Trả lời", ô "Thêm bình luận..." chưa gõ được). Bình luận hợp với bài: theo độ nổ (Flop → Bùng nổ), chủ đề, kiểu caption, câu view thì bị bóc, gắn trend lạc đề bị chê spam, bắt trend sớm được khen, trend cũ bị "Trend cũ rồi bà ơi", kỹ năng thấp/cao, có fan cứng khi trên 1K, anti-fan khi uy tín dưới 30 hoặc câu view. Tối đa 8 bình luận hiện ra. Màn kết quả đăng bài có ô "Dân mạng nói gì" (2 bình luận đầu). Chữ ở `COMMENTS` cuối `js/data/vi.js`, cách chọn ở `js/comments.js` (sinh lại từ bài nên không phải lưu chữ vào ván).
- **Video ngắn** (mở 500 follower, 2 năng lượng, kỹ năng Dựng video): điểm lên xuống mạnh (×0,55–1,6), dễ viral hơn. Trong bảng tin là khung dọc có nút ▶ và số lượt xem; bấm vào xem toàn màn kiểu lướt dọc: thanh chạy trên cùng, cột tim / bình luận / chia sẻ bên phải, tên + caption + "Âm thanh gốc" dưới. Dân mạng cũng đăng video (~30% bài).
- **Livestream** (mở 1K, cả 3 năng lượng, kỹ năng Ăn nói), kiểu "có tình huống" (Clair chốt 06/12; đã gạt kiểu live tự chạy không phải chọn gì): màn live tối, nhân vật giữa, số người xem, chat chạy (người vào xem, tặng quà), 3 tình huống ngẫu nhiên trong 8 cái (fan hỏi, anti-fan chọc, lỡ miệng chê quán, xin hát, mạng lag, hỏi người yêu, bị nói đạo nội dung, bạn KOL rủ thử thách). Lựa chọn có ghi "Ăn nói N" là liều: Ăn nói càng cao càng dễ đáp khéo. Bấm × để kết thúc sớm (tình huống chưa xử lý làm buổi live kém đi). Hết live ra kết quả kèm tiền quà + người xem cao nhất; tiền vào Ví. Tiền quà hiện ~400 triệu đ cả mùa nếu live đều; Phiên 4 cân lại cùng giá cửa hàng.
- **Kỹ năng:** bước 1 của Đăng bài ghi loại bài đó dựa vào kỹ năng nào, cấp mấy. Lên 500 / 1K follower thì Innex nhắn báo mở video / livestream (ván cũ đã qua mốc sẽ nhận tin ở bài kế tiếp).
- Chạy thử cân bằng 60 ngày (Node, 6 ván): trộn video + live ra khoảng 0,9–1,6M follower cuối mùa, chỉ đăng ảnh ra 0,7–1,6M. Chưa chỉnh luật follower.
- **Câu lóng mới chờ Clair duyệt** (từ kho ở repo `tools`, cùng với 5 câu của Phiên 1b ở dưới): "Chưa đủ wow", "Đủ wow rồi đó" (bài flop / ổn) · "Ra đường tớ nể mỗi cậu" (bài hot) · "Vừa mở app là gặp bài này. Mới niệm Phật cái phước tới liền" (bài bùng nổ) · "Câu view vượt mức pickleball rồi đó" (câu view) · "Đăng đồ ăn giờ này? Anh nhắc em" (bài ăn uống) · "Tào lao bí đao mà tớ cười quá trời" (caption hài) · "Màu mè ba lá hẹ" (caption sang chảnh) · "Xịt keo luôn" (live, thử thách với bạn KOL hỏng). Thêm "Đỉnh nóc kịch trần", "Slay quá trời" (lấy từ bản thiết kế, không có trong kho).
- Câu lóng Phiên 1b vẫn chờ duyệt: "Bốc trúng secret!" (bài bùng nổ), "+1 máy hối hận trong em", "Xịt keo luôn", "Cạn phước thật rồi" (bài dân mạng), "nạn nhân của mua sắm" (Shop sắp có).
- Phiên sau: Phiên 3 (hộp thư + sự kiện lẻ + deal nhãn hàng, ~20 sự kiện, Clair duyệt chữ).

## Đã bác

- 06/12 · Livestream tự chạy (xem chat, quà rồi ra kết quả, không phải chọn) · Clair chọn live có tình huống.
- 05/12 · Chơi theo ngày thật (mỗi ngày ngoài đời mở một ngày game) · Clair chọn nút "Đi ngủ".

## Đã xong

- [x] 06/12 · Phiên 2: comment dân mạng, video ngắn, livestream có tình huống, kỹ năng.
- [x] 05/12 · Phiên 1b: giao diện toàn pixel, giả lập điện thoại có 9 app + Đi ngủ.
- [x] 05/12 · Phiên 1: khung điện thoại + một ngày chơi được, thẻ trên trang Mini Corner.

- [x] 05/12 · Bản thiết kế + chốt tên, ngôn ngữ, cách qua ngày, mùa 60 ngày.
