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
- [ ] 06/12 · Clair duyệt chữ Phiên 4: 2 chương truyện + tên/giá món Shop (bản in: thư mục dự án `your-idol/phien-4/chu-de-duyet.md`), 3 câu lóng 🟡.
- [ ] 05/12 · Phiên 5: chương 3–4, các kết thúc, mùa 60 ngày + chơi tiếp, trang sưu tập.
- [ ] 05/12 · Phiên 6: đánh bóng pixel art, âm thanh, đổi nhãn thành "Chơi được".
- [ ] Sau phiên 6 · Nối với Fashionista (khi Fashionista vẽ xong tủ đồ).
  - 06/12 Clair nhắc: sự kiện Your Idol không bê thẳng sang được. Lúc nối thì máy chạy sự kiện (`js/events.js`) dùng lại nguyên, còn danh sách sự kiện phải lọc lại: giữ / sửa cho hợp chuyện thời trang / bỏ, rồi viết thêm sự kiện thời trang (bị chê đồ, tuần lễ thời trang, nhãn hàng gửi đồ).

## Bàn giao gần nhất

- 06/12/2026 · Xong Phiên 4 (tiền, Ví, Shop, cấp bậc, Chương 1–2). Ảnh chụp: thư mục dự án `your-idol/phien-4/`. Phiên 3 đã gộp vào main (PR #44).
- **Ví:** số dư, thu chi hôm nay, lịch sử giao dịch theo ngày (tiền tiết kiệm 300 nghìn lúc tạo tài khoản, quà live, deal, mua sắm, tiền quảng cáo, lương công ty). Nút nhanh: Đi Shop, Cấp bậc, Thống kê. Ván cũ giữ số dư, lịch sử bắt đầu từ giờ.
- **Shop** (kiểu app mua sắm, 3 tab): **Đồ nghề** 8 món mua một lần dùng mãi, cộng % chất lượng bài theo loại (đèn ring 450 nghìn → laptop dựng video 40 triệu; vài món mở theo follower). **Khoá học** mỗi kỹ năng một khoá, lên 1 cấp ngay, 300 nghìn ở cấp 1 và gấp đôi mỗi cấp, mỗi ngày một khoá. **Chăm bản thân** 4 món dùng liền, mỗi món mỗi ngày một lần (nước tăng lực +1 năng lượng, cà phê, spa, du lịch cuối tuần). Món trên 1 triệu có bước "Chốt đơn".
- **Cấp bậc:** bấm chữ hạng ở trang cá nhân hoặc nút Cấp bậc trong Ví ra bảng 6 hạng + quyền lợi. Lên hạng thì màn kết quả bài báo; từ Micro trở lên Innex nhắn thư. **Tiền quảng cáo** từ 10K: mỗi tối = lượt xem hôm đó × 15đ × (0,5 + uy tín/100), màn Đi ngủ báo số tiền.
- **Chương 1 · Đối thủ cùng mảng** (Clair chọn 06/12, mở ở 1K): bạn báo có acc nhái (kệ / xem / đá xéo) → Innex mở **cuộc đua Gương mặt mới 7 ngày**, app Trend hiện thanh đua (đối thủ tăng bằng trung bình 5 ngày gần nhất của cậu ×1,15) → giữa tuần đối thủ nhắn (bản hiền hoặc bản giận nếu cậu đá xéo): rủ quay chung / chơi đẹp / bóc đạo nhái → kết quả thắng, thua hoặc "cả hai cùng được chọn" nếu đã quay chung.
- **Chương 2 · Công ty quản lý** (mở ở 10K): Sao Mai Entertainment mời ký (ký luôn / đọc kỹ / từ chối). Đọc kỹ thì bạn thân chỉ ra **điều 7** (công ty giữ 50% deal, phạt huỷ): đòi bỏ (dựa Ăn nói: thành thì hợp đồng sạch, giữ 15%) / kệ ký / thôi. Có hợp đồng: lương mỗi 7 ngày, lượt xem +15%, tâm trạng −2 mỗi tối, công ty giữ phần deal. 5 ngày sau công ty bắt dựng drama giả; vài ngày sau nữa: hợp đồng sạch thì mời gia hạn hoặc ra riêng, dính điều 7 thì doạ phạt (ở lại / trả phạt / đăng bài kể hết).
- Tin chương truyện **không hết hạn**. Ván cũ đã quá 1K/10K thì sáng hôm sau mở chương luôn (mỗi sáng một chương).
- **Chữ:** chương ở `js/data/chuong-vi.js`, tiền/Shop/cấp bậc ở `js/data/tien-vi.js` (đầu mỗi file có hướng dẫn). Máy chạy: `js/chapters.js`, `js/money.js`.
- **Cân tiền** (chạy thử 60 ngày bằng máy, 6 ván, chỉ đăng ảnh/video): không mua gì thì cuối mùa 95K–620K follower, 0,4–0,9 tỷ; mua hết đồ nghề + khoá học sớm thì 330K–2M follower (mua sắm đẩy mạnh, Phiên 5 xem lại khi làm kết thúc). Quà live vẫn theo công thức Phiên 2, chưa đổi.
- **Câu lóng mới chờ duyệt** (🟡 trong bản in): "Anh nhắc em" (bạn thân khi cậu đòi đăng bài đá xéo) · "Đại đại đi, nghĩ chi nhiều" (đối thủ đồng ý quay chung, câu này đã chờ duyệt từ Phiên 3) · "Đọc tới đó chị đơ cái mặt chị ra luôn" (bạn thân đọc điều 7). Bỏ câu "nạn nhân của mua sắm" vì màn Shop đang khoá đã thay bằng Shop thật. Các câu lóng Phiên 1b–3 vẫn chờ duyệt như ghi ở bản Phiên 3 (xem lịch sử git file này).
- Phiên sau: Phiên 5 (chương 3–4, các kết thúc, mùa 60 ngày + chơi tiếp, trang sưu tập). Hạng Macro ghi "thương hiệu riêng" là chỗ nối Chương 3.

## Đã bác

- 06/12 · Livestream tự chạy (xem chat, quà rồi ra kết quả, không phải chọn) · Clair chọn live có tình huống.
- 05/12 · Chơi theo ngày thật (mỗi ngày ngoài đời mở một ngày game) · Clair chọn nút "Đi ngủ".

## Đã xong

- [x] 06/12 · Phiên 4: tiền, Ví, Shop, cấp bậc, tiền quảng cáo, Chương 1 (đối thủ) + Chương 2 (công ty quản lý).
- [x] 06/12 · Phiên 3: sự kiện trong Tin nhắn (31 sự kiện, có nối tiếp) + deal nhãn hàng.
- [x] 06/12 · Phiên 2: comment dân mạng, video ngắn, livestream có tình huống, kỹ năng.
- [x] 05/12 · Phiên 1b: giao diện toàn pixel, giả lập điện thoại có 9 app + Đi ngủ.
- [x] 05/12 · Phiên 1: khung điện thoại + một ngày chơi được, thẻ trên trang Mini Corner.
