# Việc treo — Fashionista

Game phối đồ kiểu RPG của Clair. Mã nguồn ở thư mục này (`games/fashionista/`), làm trên nhánh `main` của repo Mini Corner. Kế hoạch cũ ở repo `game-phoi-do` đã chuyển hết sang đây (05/12/2026), repo đó bỏ, không sửa ở đó nữa.

Clair nói "ghi lại" hay "để sau" thì thêm một dòng `- [ ]` vào mục Đang treo (ngày, việc, ai đưa ra). Làm xong thì đổi thành `- [x]` và chuyển xuống Đã xong. Đầu mỗi phiên đọc file này trước.

## Đang treo

Thứ tự làm, **mỗi dòng một phiên**:

- [ ] 05/12 · **Phiên 1: tách ô tủ đồ + dựng kho đồ.** Tách ô "Extras" thành nhiều ô riêng để đeo chồng được: mũ, băng đô, kẹp tóc, nơ, dây buộc tóc, khuyên tai, dây chuyền, vòng tay/nhẫn, kính, túi, khác (khăn, găng, cánh, ô…). Thêm ô lớp sau lưng (cánh, áo choàng, khăn voan, túi đeo). Quần yếm, jumpsuit mặc như váy liền. Dựng **kho đồ** (xem "Kho đồ" bên dưới) và một **trang xem kho** để Clair duyệt hết các món đã vẽ · Clair
- [ ] 05/12 · Phiên 2: vẽ tóc (`tham-khao/toc.png`, 36 kiểu; bỏ hàng "View Reference" nhìn nghiêng/sau) · Clair
- [ ] 05/12 · Phiên 3: vẽ áo (`ao.png`, 60 món) · Clair
- [ ] 05/12 · Phiên 4: vẽ quần (`quan.png`, 48 món) · Clair
- [ ] 05/12 · Phiên 5: vẽ chân váy (`chan-vay.png`, 48 món) · Clair
- [ ] 05/12 · Phiên 6: vẽ váy liền (`vay-lien.png`, 48 món) · Clair
- [ ] 05/12 · Phiên 7: vẽ giày (`giay.png`, 60 món) · Clair
- [ ] 05/12 · Phiên 8: vẽ tất (`tat.png`, 60 món) · Clair
- [ ] 05/12 · Phiên 9: vẽ mũ, băng đô, kẹp, nơ, dây buộc, đồ đội đầu đặc biệt (`mu-kep-toc.png`, 72 món) · Clair
- [ ] 05/12 · Phiên 10: vẽ phụ kiện: khuyên tai, dây chuyền, vòng/nhẫn, túi, kính, khác (`phu-kien.png`, 90 món) · Clair
- [ ] Sau khi vẽ xong: Đợt 1 nhiệm vụ (8–10 màn), rồi Đợt 2, Đợt 3 như "Phương án đã chốt"
- [ ] Kiểm lưu tiến độ trên máy thật của Clair (chưa kiểm lần nào)

Tấm nào quá 60 món thì được chia đôi thành hai phiên.

## Phương án đã chốt

### Kho đồ (chốt 05/12)

- **Vẽ hết khoảng 500 món** theo 9 tấm hình tham khảo Clair nhờ ChatGPT vẽ (lưu ở `tham-khao/`, bản gốc cỡ lớn ở thư mục dự án `fashionista/tham-khao/`). Claude nhìn hình rồi **tự vẽ lại bằng code** theo nét của Lina. Hình AI không đưa thẳng vào game.
- Mỗi món có: mã, tên tiếng Anh, nhóm, ô mặc, độ hiếm (thường / hiếm / rất hiếm), style (vintage, y2k, công sở, boho, dễ thương, sang trọng, theo chủ đề…), và hợp đề nào. Ghi đủ để sau gắn vào cơ chế nào cũng lấy ra dùng ngay, không phải vẽ lại.
- Món quá nhỏ (khuyên tai, nhẫn, vòng tay) thì **vẽ to hẳn lên**, không bỏ.
- Họa tiết nhỏ (ren, chấm bi nhỏ, lưới) sẽ thành mảng trơn hoặc chấm thưa; sọc to, caro to thì giữ.
- Không dùng đồ của nhân vật có sẵn hay logo hãng thật.

### Cách nhận đồ (chốt 05/12)

**Lina khởi đầu chỉ có vài món cơ bản.** Còn lại kiếm dần qua:

1. Làm nhiệm vụ được thưởng đồ
2. Phiêu lưu từng khu phố, nhặt rương đồ ẩn
3. Mua ở cửa hàng, mỗi khu phố một cửa hàng theo style riêng
5. Đấu giá: tranh mua món hiếm với NPC
6. Thắng đấu với NPC đối thủ được thưởng đồ
7. Quà đăng nhập mỗi ngày
8. Sự kiện theo mùa (Tết, Halloween, Giáng sinh…) có đồ giới hạn
9. Hộp quà bất ngờ, mở ra một món ngẫu nhiên
10. Tự may: gom vải, nguyên liệu để ghép ra đồ mới
12. Thành tựu: sưu tập đủ một bộ thì được thưởng

(Số giữ nguyên như lúc Clair chọn; số 4 và 11 bị bác, xem Đã bác.)

### Phương án gốc (23/11, chuyển từ `game-phoi-do`)

- Chỉ lấy cảm hứng **thể loại** từ Fashion Icon (Gameloft): RPG phối đồ của một blogger thời trang. Không chép tên, nhân vật, hình, cốt truyện, bối cảnh Paris của game đó.
- **Tên game Fashionista**, mọi tên trong game dùng tiếng Anh. Thành phố **Port Lumi** (ven biển, nắng, nhiều màu), nhân vật chính **Lina**, blogger mới tới thành phố, đi từ vô danh tới nổi tiếng.
- Bốn khu phố, mỗi khu một style: chợ vintage, y2k neon, công sở kính, biển boho.
- **Nét vẽ:** pixel art kiểu anime, vẽ bằng code (`hd.js`, `lina-hd.js`), khung 72×144 (người cao ~134 điểm ảnh), tô khối theo ánh sáng trên trái, viền đậm mép ngoài. Đồ chia lớp, đổi màu được (tối đa 3 vùng màu mỗi món). Chữ tiêu đề Pixelify Sans, chữ thường Nunito. Hiệu ứng lấp lánh, confetti có thể lấy từ repo `pixelfx` (MIT).
- Giao diện ưu tiên màn hình dọc điện thoại/iPad. Tiến độ phải lưu qua các lần mở.
- **Lối chơi, 3 đợt**, mỗi đợt xong phải chơi được trọn vẹn, Clair thử rồi mới sang đợt sau:
  - Đợt 1: phòng phối tự do (đã có) + nhiệm vụ theo chủ đề (đi hẹn hò, phỏng vấn, đi biển…; phối xong chấm điểm theo độ hợp đề, được sao). 1 khu phố mở đầu, 8–10 nhiệm vụ.
  - Đợt 2: đấu với NPC đối thủ, ban giám khảo chấm.
  - Đợt 3: cốt truyện lên level (follower, tiền, cửa hàng mở dần đồ mới, mở thêm 3 khu phố).

## Bàn giao gần nhất

- 05/12 · Phiên bàn hướng đi (chưa sửa code). Clair gửi 9 tấm hình tham khảo (~500 món), chốt vẽ hết vào kho đồ, chốt các cách nhận đồ, chuyển kế hoạch từ `game-phoi-do` sang đây. Game hiện là phòng thử đồ: 17 món (3 tóc, 3 áo, 3 quần/váy, 1 váy liền, 2 tất, 3 giày, 3 phụ kiện), đổi màu, Surprise me, Undo, lưu 24 look. 17 món này dùng làm đồ khởi đầu. Phiên sau: làm "Phiên 1" ở Đang treo.

## Đã bác

- 05/12 · Cách nhận đồ số 4 "bán lại đồ không cần lấy tiền" và số 11 "đổi đồ với NPC": Clair không chọn.
- 05/12 · Chỉ vẽ 40–50 món cơ bản (cách A) hoặc chỉ vẽ món Clair khoanh (cách B): Clair chọn vẽ hết để lưu sẵn.
- 05/12 · Nhờ AI vẽ hình rồi đưa thẳng vào game: không làm. AI chỉ vẽ hình tham khảo.

## Đã xong

- [x] 05/12 · Phòng thử đồ chơi được (17 món, đổi màu, lưu look) — làm ở `game-phoi-do`, chép sang đây.
- [x] 05/12 · Chốt nét vẽ pixel anime bằng code, tên Port Lumi, Lina.
- [x] 04/12 · Chốt tên game Fashionista, tên trong game dùng tiếng Anh.
- [x] 23/11 · Bàn và chốt phương án game.
