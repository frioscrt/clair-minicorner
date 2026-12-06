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
- [ ] 06/12 · Clair duyệt chữ Phiên 5 (bản in: thư mục dự án `your-idol/phien-5/chu-de-duyet.md`), 3 câu lóng mới, và kết thúc thứ sáu "Ngôi sao đang lên" tớ thêm vào.
- [ ] 05/12 · Phiên 6: đánh bóng pixel art, âm thanh, đổi nhãn thành "Chơi được".
- [ ] Sau phiên 6 · Nối với Fashionista (khi Fashionista vẽ xong tủ đồ).
  - 06/12 Clair nhắc: sự kiện Your Idol không bê thẳng sang được. Lúc nối thì máy chạy sự kiện (`js/events.js`) dùng lại nguyên, còn danh sách sự kiện phải lọc lại: giữ / sửa cho hợp chuyện thời trang / bỏ, rồi viết thêm sự kiện thời trang (bị chê đồ, tuần lễ thời trang, nhãn hàng gửi đồ).

## Bàn giao gần nhất

- 06/12/2026 · Xong Phiên 5 (chương 3–4, kết thúc mùa, chơi tiếp / chơi lại có thưởng, bộ sưu tập, cân lại độ khó). Ảnh chụp: thư mục dự án `your-idol/phien-5/`. Phiên 4 đã gộp vào main (PR #47).
- **Chương 3 · Thương hiệu riêng** (mở ở 100K): bạn thân rủ ra hàng riêng tên "Tiệm nhà {tên}", món theo mảng chính (áo thun, sốt chấm, son kem...). Chọn xưởng rẻ 40 triệu / xưởng xịn 120 triệu / chưa làm → mở bán (live, đăng bài, hoặc nhờ đối thủ nếu Chương 1 đã quay chung) → xưởng rẻ thì lô hàng lỗi (nhận lỗi hoàn tiền / đổ cho xưởng / im lặng xoá bình luận), xưởng xịn thì bị làm nhái → tổng kết tuần đầu: mở rộng (×1,5 doanh thu) / giữ nhỏ / bán thương hiệu. Tiệm có doanh thu mỗi 7 ngày, hiện trong Ví.
- **Chương 4 · Idol của năm** (mở ở 1M, Clair chọn 06/12): được đề cử, tuần bình chọn 7 ngày (thẻ "dẫn đầu / bám đuổi" trong app Trend). Trong tuần đối thủ Chương 1, Sao Mai (Chương 2), khách của Tiệm (Chương 3) lần lượt quay lại, bản tin nhắn theo lựa chọn cũ. Đêm trao giải thắng hay thua theo điểm, rồi lời phát biểu chọn kết thúc: kể thật (theo chỉ số) / cà khịa (drama) / cảm ơn khách của Tiệm (Bà chủ) / tuyên bố nghỉ (sống chill).
- **Kết thúc** (`js/season.js`, chữ ở `js/data/ket-thuc-vi.js`): uy tín về 0 → Bị tẩy chay ngay. Tâm trạng tối chạm đáy (≤15) → sáng sau bạn thân nhắn "cậu ổn không", chọn nghỉ hẳn → Bỏ mạng sống chill. Hết ngày 60: 1M + uy tín ≥60 → Idol quốc dân; có tiệm + ≥1 tỷ → Bà chủ; ≥100K mà uy tín <30 → Ngôi sao drama; còn lại → **Ngôi sao đang lên** (kết thúc thứ sáu, tớ thêm vì phần lớn ván không khớp 5 cái trong thiết kế, chờ Clair duyệt). Đang tuần bình chọn ở ngày 60 thì chờ đêm trao giải. Mỗi kết thúc tính một lần mỗi tài khoản.
- **Màn kết thúc** kiểu bản tin: hình pixel, tít, số liệu, chương đã qua. Nút **Chơi tiếp** (mùa khép, chơi mãi; tẩy chay thì uy tín về 15, chill thì tâm trạng về 70), **Chơi lại có thưởng** (tài khoản mới giữ nửa phần cấp kỹ năng: cấp 7 → 4), **Bộ sưu tập** (6 ô, ô chưa gặp ghi gợi ý cách gặp; lưu riêng ở `minicorner-yourIdol-endings`, chơi lại không mất). Bộ sưu tập cũng mở từ Cài đặt.
- **Cày liên tục:** từ ngày thứ 5 liền dùng hết năng lượng mà không đi chơi, mỗi tối tâm trạng tụt thêm; màn Đi ngủ cảnh báo từ ngày thứ 4.
- **Cân lại** (máy chạy thử `kiem-thu/can-bang.mjs`, 8 ván mỗi kiểu, tới ngày 60): đồ nghề cộng còn 60%, khoá học đắt dần ×2,4 mỗi cấp (trước ×2), tiền quảng cáo 10đ/lượt xem (trước 15đ), người lạ khám phá bài tăng nhẹ. Kết quả: chơi bừa 100–340K (giữa 214K), chơi khéo không mua 245–465K, chơi khéo + mua sắm 800K–2,2M (giữa 1,2M, chạm 1M khoảng ngày 52–58). Kiểm luật kết thúc: `kiem-thu/ket-thuc.mjs` (12 ca, có ca cố ý sai).
- **Chữ mới chờ duyệt:** 3 câu lóng: "Tòa không chơi, tòa không hiểu được đâu" (cậu đổ lỗi cho xưởng), "Thua Phật mỗi cái áo cà sa" (bạn thân khi cậu tặng hàng thật cho khách mua nhầm), "Ra đường tớ nể mỗi cậu" (cậu khen đối thủ đã đổi phong cách). Các câu lóng Phiên 1b–3 vẫn chờ như cũ.
- Phiên sau: Phiên 6 (đánh bóng pixel art, âm thanh, đổi nhãn "Chơi được"). Lúc chơi thử nhớ để ý: bot chơi luôn được uy tín 100, nên Ngôi sao drama và Bị tẩy chay chỉ gặp khi chơi kiểu câu view, đá xéo; nếu thấy khó gặp quá thì cân lại uy tín.

## Đã bác

- 06/12 · Chương 4 kiểu show thực tế 5 ngày, hoặc chuyện kiệt sức sau 1 triệu · Clair chọn Lễ trao giải Idol của năm.
- 06/12 · Livestream tự chạy (xem chat, quà rồi ra kết quả, không phải chọn) · Clair chọn live có tình huống.
- 05/12 · Chơi theo ngày thật (mỗi ngày ngoài đời mở một ngày game) · Clair chọn nút "Đi ngủ".

## Đã xong

- [x] 06/12 · Phiên 5: chương 3 (thương hiệu riêng), chương 4 (Idol của năm), 6 kết thúc, chơi tiếp / chơi lại có thưởng, bộ sưu tập, cân lại độ khó.
- [x] 06/12 · Clair duyệt chữ Phiên 4 (2 chương, Shop, 3 câu lóng).
- [x] 06/12 · Phiên 4: tiền, Ví, Shop, cấp bậc, tiền quảng cáo, Chương 1 (đối thủ) + Chương 2 (công ty quản lý).
- [x] 06/12 · Phiên 3: sự kiện trong Tin nhắn (31 sự kiện, có nối tiếp) + deal nhãn hàng.
- [x] 06/12 · Phiên 2: comment dân mạng, video ngắn, livestream có tình huống, kỹ năng.
