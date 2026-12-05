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
- [ ] 05/12 · Phiên 4: tiền, cửa hàng, cấp bậc, chương truyện 1–2.
- [ ] 05/12 · Phiên 5: chương 3–4, các kết thúc, mùa 60 ngày + chơi tiếp, trang sưu tập.
- [ ] 05/12 · Phiên 6: đánh bóng pixel art, âm thanh, đổi nhãn thành "Chơi được".
- [ ] Sau phiên 6 · Nối với Fashionista (khi Fashionista vẽ xong tủ đồ).
  - 06/12 Clair nhắc: sự kiện Your Idol không bê thẳng sang được. Lúc nối thì máy chạy sự kiện (`js/events.js`) dùng lại nguyên, còn danh sách sự kiện phải lọc lại: giữ / sửa cho hợp chuyện thời trang / bỏ, rồi viết thêm sự kiện thời trang (bị chê đồ, tuần lễ thời trang, nhãn hàng gửi đồ).

## Bàn giao gần nhất

- 06/12/2026 · Xong Phiên 3 (sự kiện trong Tin nhắn + deal nhãn hàng). Ảnh chụp: thư mục dự án `your-idol/phien-3/`.
- **Cách chơi:** từ ngày 2, mỗi sáng ~75% có một tin nhắn sự kiện trong app Tin nhắn (icon có số đỏ, danh sách ghi "Cần trả lời"). Mở ra là các tin người kia nhắn thành từng bong bóng, dưới có 2–3 nút trả lời. Bấm là tin của cậu hiện bên phải (bong bóng tím), người kia nhắn lại, rồi dòng kết quả: tiền, follower, uy tín, tâm trạng, độ hot, điểm luyện kỹ năng. Nút ghi "Ăn nói N" / "Viết caption N" là liều (kỹ năng càng cao càng dễ thành), "Hên xui" là tỉ lệ cố định, "−1 năng lượng" là tốn năng lượng (không đủ thì nút mờ).
- **Hết hạn:** trả lời trước khi đi ngủ tối hôm sau; quá hạn thì tin đóng lại, vài tin bị trừ điểm vì làm ngơ (fan nhờ, bị bóc phốt...). Màn Đi ngủ nhắc nếu còn tin chưa trả lời.
- **22 sự kiện:** 14 lẻ (anti-fan chửi, bị lấy ảnh, KOL rủ quay chung, fan buồn nhờ động viên, bị đào ảnh cũ, tin đồn hẹn hò, clip lỡ lời trên live, bạn thân hỏi khi tâm trạng thấp, bị copy ý tưởng, fan xin địa chỉ, bạn mở quán nhờ đăng, được đề cử bài của tuần...) + 8 deal (kem trộn, trà sữa, app vay tiền, deadline gắt, máy ảnh mini, giày chạy bộ dài hạn...). Có sự kiện **nối tiếp**: khen kem trộn → 30% bị bóc phốt 2–4 ngày sau; nhận quảng cáo app vay → 60% fan bị đòi nợ nhắn trách; cho fan địa chỉ nhà → 50% có người tới chụp trước cổng; úp mở tin đồn → 50% người bị đồn nhắn.
- **Thêm 9 sự kiện nối tiếp** (Clair nhờ 06/12, tổng 31): bóc shop lấy ảnh → shop mời chụp mẫu thật · quay chung với KOL → fan ghép đôi · động viên fan → fan đăng lại, xin gắn tên cảm ơn · cày khi tâm trạng thấp → bị sốt · bóc kênh copy thành công → kênh đó xin lỗi, rủ làm chung · đăng giùm quán bạn → quán đông, mời ghé món mang tên mình · kêu gọi bình chọn → bị nghi mua bình chọn · review trà sữa thật → mời làm gương mặt tiệm · nhận deal deadline gắt → agency quay lại với deal mới.
- **Chữ:** toàn bộ ở `js/data/su-kien-vi.js` (đầu file có hướng dẫn thêm/sửa sự kiện), cách chạy ở `js/events.js`. Ván chỉ lưu id + lựa chọn, sửa chữ thì ván cũ cũng thấy chữ mới. Ván cũ của Phiên 2 mở bình thường.
- **Tiền deal** tính theo follower (gốc ở 1K, nhân căn bậc hai, tối đa ×30), tiền tạm, Phiên 4 cân lại cùng cửa hàng. Chạy thử 60 ngày (Node, 6 ván, chỉ đăng ảnh/video): khoảng 40–48 tin sự kiện mỗi mùa, deal cộng 100–450 triệu nếu nhận hết.
- **Câu lóng mới chờ Clair duyệt** (đánh 🟡 trong bản in): "Bái bai con nai" (anti-fan bỏ đi) · "Đại đại đi, nghĩ chi nhiều" (KOL rủ) · "Cho tớ bùng kèo bữa nay nha" (KOL huỷ) · "Thua Phật mỗi cái áo cà sa" (fan được động viên) · "Thấy ảnh xong chị đơ cái mặt chị ra luôn" (ảnh cũ) · "Tòa không chơi, tòa không hiểu được đâu" (kêu oan clip live) · "Ô kê con dê" (bạn mở quán) · "Hơn cả khu tự trị" (từ chối deadline gắt; đùa đen, chuyện vặt nên tớ nghĩ hợp, cậu xem lại) · "Hết hồn con chồn" (bạn thân nghe tin mình sốt).
- Câu lóng Phiên 1b và Phiên 2 vẫn chờ duyệt: "Chưa đủ wow", "Đủ wow rồi đó", "Ra đường tớ nể mỗi cậu", "Vừa mở app là gặp bài này. Mới niệm Phật cái phước tới liền", "Câu view vượt mức pickleball rồi đó", "Đăng đồ ăn giờ này? Anh nhắc em", "Tào lao bí đao mà tớ cười quá trời", "Màu mè ba lá hẹ", "Xịt keo luôn", "Đỉnh nóc kịch trần", "Slay quá trời", "Bốc trúng secret!", "+1 máy hối hận trong em", "Cạn phước thật rồi", "nạn nhân của mua sắm".
- Phiên sau: Phiên 4 (tiền, cửa hàng, cấp bậc, chương truyện 1–2). Ví vẫn khoá: tiền deal đã cộng vào ván, Phiên 4 mở Ví để xem.

## Đã bác

- 06/12 · Livestream tự chạy (xem chat, quà rồi ra kết quả, không phải chọn) · Clair chọn live có tình huống.
- 05/12 · Chơi theo ngày thật (mỗi ngày ngoài đời mở một ngày game) · Clair chọn nút "Đi ngủ".

## Đã xong

- [x] 06/12 · Phiên 3: sự kiện trong Tin nhắn (31 sự kiện, có nối tiếp) + deal nhãn hàng.
- [x] 06/12 · Phiên 2: comment dân mạng, video ngắn, livestream có tình huống, kỹ năng.
- [x] 05/12 · Phiên 1b: giao diện toàn pixel, giả lập điện thoại có 9 app + Đi ngủ.
- [x] 05/12 · Phiên 1: khung điện thoại + một ngày chơi được, thẻ trên trang Mini Corner.

- [x] 05/12 · Bản thiết kế + chốt tên, ngôn ngữ, cách qua ngày, mùa 60 ngày.
