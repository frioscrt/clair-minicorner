# Fashionista: Soát game và tư vấn ý "cuộc sống" (Phase 1, chỉ đọc)

Tớ soát repo `clair-minicorner`, nhánh `main` (commit `8b42e41`, 07/12/2026). Không sửa file nào trong repo. Đường dẫn tính từ `games/fashionista/`.

---

## Tóm tắt

- **Phát hiện lớn nhất:** ý A, B và một nửa ý C **đã có trong game** từ 05–06/12: Maple House (mua 1.500 xu ở Maple Lane, mua lúc nào cũng được, không khoá theo chapter), phòng may (vải, bản vẽ, may đồ), phòng trưng bày ảnh, 3 ma-nơ-canh, khu vườn (chỉ để ngắm). Mua nhà là mở luôn phòng may và phòng trưng bày, đúng kiểu cậu muốn.
- Nên **không làm lại** mà **nối thêm**: truyện gợi ý mua nhà, vườn trồng hoa nhỏ theo ngày trong game, kệ kỷ niệm trong phòng trưng bày.
- NPC "sống" và drama: làm bản nhẹ, chạy bằng dữ liệu (cờ nhớ chuyện, lời thoại theo điều kiện, thẻ "chuyện đời thường" có 2–3 lựa chọn), dựng trên khung nhiệm vụ đã có. Không mô phỏng cả thị trấn.
- Game còn thiếu hai thứ nền mà nhiều ý cần: **túi đồ** (đựng hoa, món cà phê, quà tặng) và **cờ nhớ chuyện + điều kiện** (để có lựa chọn). Mỗi thứ làm một lần, dùng chung.
- Tớ nghiêng về **Phương án B (Cân bằng)**. Có 7 câu cần cậu chốt ở Phần 6.

---

## Phần 1. Game đang có gì

### Cách game được dựng (đã kiểm trong code)

- Trang web tĩnh, JavaScript thường, hình pixel vẽ bằng code, không cần máy chủ. Một trang game `index.html` (3.788 dòng, chủ yếu là giao diện) + khoảng 80 file logic và hình trong `song/` + 514 món đồ trong `do/`.
- **Lưu game:** một ô lưu trên máy (`song/luu.js`, bản 12). Hệ thống mới chỉ cần thêm một trường, ván cũ vẫn chạy, không phải đổi bản lưu. Có sao lưu ra file. **Chưa kiểm trên máy thật của cậu lần nào.**
- **Giờ:** đồng hồ trong game, 1 phút thật = 1 giờ game, chỉ chạy khi đang chơi. Mùa 7 ngày, năm 28 ngày. Vì vậy cái gì tính theo thời gian (như vườn) phải tính theo **ngày trong game**, không theo giờ thật.
- Phần logic tách riêng, kiểm được bằng máy. Cái tốn công nhất của mỗi hệ thống mới là giao diện và hình (mỗi cảnh mới cần một tờ ChatGPT trước).
- Luật đang giữ: không thanh năng lượng, không emoji hệ thống, hình mới nhờ ChatGPT vẽ tham khảo rồi Claude vẽ lại, "không phạt" không còn là luật cứng (cậu chốt 07/12).

### Tình trạng từng hệ thống

| Hệ thống | Tình trạng | Ở đâu |
|---|---|---|
| Tủ đồ, phòng thử đồ, đổi màu, lưu look | Có đủ | `do/*.js` (514 món) |
| Xu | Có đủ | giá đồ 40/120/360, quà sáng 30–60, lương ca 60–180, thắng Runway 80–160 |
| Tiệm (8 tiệm quần áo/giày + salon, kệ mỗi ngày, lục kệ) | Có đủ | `song/tiem*.js` |
| Trang trí căn hộ (10 chỗ cố định, 4 bộ) + tiệm Lumi Home | Có đủ | `song/noi-that.js` |
| **Mua Maple House** (1.500 xu, lúc nào cũng mua được) | Có đủ | `song/nha.js` |
| Phòng thay đồ trong nhà + 3 ma-nơ-canh (mặc 3 look đầu trong tủ look) | Có đủ | `song/nha.js`, `index.html` |
| **Phòng may** (6 loại vải, kệ vải 20 xu, bản vẽ cho món rất hiếm, công thức tự tính, may tốn giờ game) | Có đủ | `song/may.js` (PR #57) |
| **Phòng trưng bày ảnh** (10 khung, ảnh đẹp nhất mỗi buổi chụp với Kai, mặc lại bộ đó) | Có đủ (chỉ có ảnh) | `song/trung-bay.js` (PR #52) |
| Vườn trong Maple House | Chỉ để ngắm: luống hoa đổi theo mùa, bồn tắm chim, xích đu; chạm vào chỉ hiện một câu | `song/nha.js` |
| Cúp, giải thưởng trong nhà | Chưa có (tủ cúp chỉ có ở sảnh Runway) | |
| Túi đồ dùng được (đồ ăn, hoa, quà) | **Chưa có.** Mới có vải và bản vẽ của phòng may | |
| NPC: 7 người trên phố + chủ tiệm | Có: giờ giấc ghi thành danh sách, 4 bộ đồ theo mùa, nhận xét bộ Lina mặc | `song/npc.js` |
| Thân thiết | Có (tim 0–10, mốc 5 và 10). Lộ trình 5.3 định thay cơ chế này | `song/npc.js` |
| NPC có quan hệ với nhau, NPC phản ứng với việc Lina làm | Chưa có | |
| Khung nhiệm vụ | Có, nhưng **chỉ chạy một đường thẳng**: một main quest một lúc, xong bước này sang bước sau. Danh sách nhiệm vụ ngày còn trống | `song/nhiem-vu.js` (PR #142/143) |
| Lựa chọn, rẽ nhánh | Chưa có trong nhiệm vụ. Tin nhắn trong điện thoại có nút trả lời soạn sẵn (dùng cho ca làm, lời nhờ của nhãn hàng) | `song/dien-thoai-ui.js` |
| Lễ trên lịch | Có một phần: 4 lễ mới chỉ có lời chào | `song/lich.js` |
| Sự kiện lặp lại | Có: Fashion Week mỗi Chủ nhật, đêm diễn Neon, nhãn hàng nhờ đăng bài, rương trên bãi, đấu giá | |
| Thời tiết | Chưa có (chỉ có cảnh đổi theo mùa) | |
| Innex | Có: đăng bài, trend, follower, bài của NPC theo ngày, bình luận ngẫu nhiên, tin nhắn | `song/mang.js`, `song/dien-thoai.js` |
| Cấp và khu | Có, lên cấp chỉ theo follower | `song/mang.js` |
| Lên cấp cần xong chapter + đủ follower | **Đã chốt, chưa làm** (làm ở C1.3) | |
| Chapter 1 | Truyện đã chốt, cảnh mở đầu xong (PR #148), chuỗi nhiệm vụ chưa viết lại (C1.3) | |
| Chapter 2–6 | Mới có kế hoạch, mỗi chapter một đoạn trong LO-TRINH | |
| Chơi tiếp sau Chapter 6 | Có kế hoạch (LO-TRINH Phần 5 và 6) | |

### Thứ có sẵn dùng lại được

- Khu vườn trong Maple House đã vẽ, đã có chỗ chạm.
- Phòng may: công thức, vải, bản vẽ, và sẵn chỗ để chọn set giới hạn nào may được (`SEW_LIMITED`, đang trống).
- Khung nhiệm vụ: việc mới nào (trồng, hái, tặng) chỉ cần báo cho khung là nhiệm vụ đếm được.
- Giờ giấc NPC ghi thành dòng: thêm dòng có điều kiện là có ngày NPC làm chuyện riêng.
- Nút trả lời tin nhắn và bảng tin Innex: dùng để đưa drama tới người chơi.
- **Sunny Farm:** cây lớn theo giờ thật (lớn cả khi tắt game), giao diện emoji, nằm gọn trong một file. Chỉ nên **học cách chơi** (tưới, khát nước, thu hoạch), không chép code, vì ngược với đồng hồ game và luật không emoji của Fashionista.

---

## Phần 2. Đánh giá từng ý

Mức xếp: **GIỮ** · **GIỮ NHƯNG THU NHỎ** · **ĐỂ SAU** · **TUỲ CHỌN** · **BỎ**.

### 1. Mua nhà: GIỮ NHƯNG THU NHỎ (gần như đã có)

- **Đã có:** mua Maple House 1.500 xu lúc nào cũng được, vào ở luôn, căn hộ cũ vẫn giữ.
- **Còn thiếu:** câu chuyện dẫn vào, và cảm giác đây là mục tiêu dài hạn. Với lương 60–180 mỗi ca cộng quà sáng, 1.500 xu chỉ mất khoảng 6–8 ngày game, tầm cấp 2, nên chưa ra "giấc mơ lớn".
- **Đề xuất:** (a) một đoạn truyện có người nhắc chuyện mua nhà, rồi Lina tự nghĩ thành mục tiêu của mình (hợp luật "Lina tự giao việc cho mình"); (b) một dòng mục tiêu trong app Nhiệm vụ "Để dành mua nhà: 420 / 1.500", mua xong thì mất; (c) cậu chọn có tăng giá nhà không (câu 2).
- Độ khó: **Thấp**. Đưa vào lộ trình lần này: **có**.

### 2. Phòng trưng bày: GIỮ NHƯNG THU NHỎ (có một phần)

- **Đã có:** hành lang 10 khung ảnh chụp với Kai; 3 ma-nơ-canh ở phòng thay đồ.
- **Còn thiếu:** cúp, danh hiệu Fashion Week, bìa tạp chí, đồ thành tựu.
- **Đề xuất:** thêm một "kệ kỷ niệm" ở cuối phòng trưng bày: cúp mỗi đối thủ đã thắng, cúp vô địch Fashion Week, bìa LUMI khi Lina thắng, bảng thành tựu (sau Đợt 6). Ma-nơ-canh cho chọn look bất kỳ thay vì 3 look đầu. Không cho kéo thả đồ tự do (cậu đã bác 06/12).
- Độ khó: **Thấp–Vừa** (cần một tờ hình). Cần Đợt 6 thành tựu cho phần bảng; cúp làm trước được. Lộ trình: **có, làm sau Đợt 6**.

### 3. Phòng may: GIỮ (đã có đủ, không làm lại)

- **Đã có đủ:** vải, công thức, bản vẽ cho món rất hiếm, thời gian may, vải thưởng từ buổi chụp và trận đấu.
- **Nói thật:** phòng may chỉ may ra món có sẵn trong kho mà Lina chưa có, tức là trùng với đồ tiệm bán. "Bộ đồ độc quyền" chưa có. Chỗ để làm nó thì có sẵn rồi: danh sách set giới hạn được phép may (đang trống).
- **Đề xuất:** không làm hệ thống chế đồ mới. Cho phòng may có nét riêng bằng cách rẻ: (a) 1–2 trong 8 set giới hạn của Đợt 7 là **set chỉ may mới có**, cần bản vẽ từ sự kiện hoặc thành tựu; (b) sau này tuỳ chọn: đồ tự may có thêm một ô màu hoặc nhãn "handmade", vài lời nhờ của NPC đòi đồ handmade.
- **Bỏ:** tự thiết kế đồ mới từ các mảnh. Mỗi món là hình vẽ tay bằng code, làm trình thiết kế tự do là cả một game khác, rất lớn.
- Độ khó: **Thấp**. Lộ trình: **có, ghi chú vào Đợt 7**.

### 4. Tiệm nguyên liệu: TUỲ CHỌN / ĐỂ SAU

- **Trên thực tế đã có:** kệ vải (20 xu, 6 tấm/ngày) và bảng bản vẽ (1 bản/ngày, 1.000 xu) ngay trong phòng may, đóng vai cửa hàng rồi.
- Làm toà riêng thì cần tờ hình cảnh mới, chủ tiệm mới, giao diện mua, mà phần lớn trùng với kệ vải.
- **Nếu cậu vẫn muốn:** một sạp vải nhỏ ở Vintage Market (hợp style chợ), bán vải màu hiếm và 1 bản vẽ, dùng lại kiểu phòng tiệm có sẵn. Riêng "rập may" thành món riêng thì **bỏ**: công thức đã tự tính, rập sẽ trùng với bản vẽ.
- Độ khó: **Vừa** (vì hình). Lộ trình: **chỉ ghi vào danh sách ý để sau**.

### 5. Làm vườn: GIỮ NHƯNG THU NHỎ

- **Đã có:** khu vườn vẽ sẵn, hoa đổi theo mùa, chỉ để ngắm.
- **Đề xuất (việc nhỏ mỗi ngày):** 4–6 luống trong khu vườn có sẵn. Hạt mua ở Lumi Home hoặc một sạp. Gieo → tưới mỗi ngày game một lần → 2–3 ngày game thì nở → hái vào túi đồ. Khoảng 6 loại hoa, vài loại theo mùa. Dùng để: tặng NPC (mỗi NPC thích loại riêng), làm lời nhờ của NPC, bán lấy ít xu, tuỳ chọn 1–2 công thức nhuộm vải. Quên tưới thì cây chỉ đứng yên, không héo (trừ khi cậu muốn có phạt).
- **Không nên:** phân bón, sâu, nâng cấp luống, cây lớn theo giờ thật kiểu Sunny Farm. Sunny Farm đã có mấy cái đó rồi; vườn trong Fashionista nên là việc 1 phút mỗi sáng.
- **Chỗ trùng cần chốt:** LO-TRINH Phần 6 đã ghi "Nông trại (lấy từ Sunny Farm)" cho bản cập nhật sau. Vườn hoa + nông trại là hai hệ trồng cây. Xem câu 4.
- Độ khó: **Vừa**. Cần có túi đồ trước, và cơ chế thân thiết mới (5.3) để tặng hoa có ý nghĩa. Lộ trình: **có, sau khi có túi đồ**.

### 6. NPC sống thật: GIỮ NHƯNG THU NHỎ (chỉ bản nhẹ)

- **Đã có:** giờ giấc ghi thành dữ liệu, đồ theo mùa, nhận xét bộ đồ, tim, bài Innex của NPC, tin nhắn.
- **Không làm:** NPC tự có nhu cầu, tự quyết định, điểm quan hệ giữa các NPC tự thay đổi. Tốn công, khó kiểm, người chơi cũng ít thấy.
- **Làm thay (tất cả bằng dữ liệu):**
  1. **Cờ nhớ chuyện** cho từng NPC và cho cả game: "đã giúp Hazel", "đứng về phía Mira".
  2. **Lời thoại theo điều kiện:** câu chỉ hiện khi đủ điều kiện (cấp, chapter, cờ, mức thân, thứ trong tuần, mùa).
  3. **Ngày đặc biệt của NPC:** thêm dòng giờ giấc có điều kiện, ví dụ "từ sau Chapter 3, thứ Bảy Mira với Willow ngồi quầy nước ép". Gần như không tốn code mà NPC trông như có đời sống riêng.
  4. **Quan hệ giữa NPC ghi sẵn** (ai thân ai, ai ghét ai), chỉ dùng để chọn câu thoại và sự kiện.
  5. **Phản ứng:** NPC nhắc chuyện Lina vừa thắng, vừa đăng bài, vừa mua nhà (đọc từ ván lưu có sẵn).
- Độ khó: **Vừa**. Nên làm chung với 5.3 (thân thiết mới). Lộ trình: **có**.

### 7. Sự kiện và drama: GIỮ NHƯNG THU NHỎ (một khung dùng chung)

- **Đã có:** nhiệm vụ một đường, nút trả lời tin nhắn, bình luận Innex ngẫu nhiên, sự kiện lặp lại. **Chưa chỗ nào có lựa chọn kèm hậu quả.** Mà Chapter 1 cũng đã cần "Lina có câu đáp" và nhánh thắng/thua với Coco, nên đằng nào cũng phải làm phần lựa chọn nhỏ.
- **Đề xuất: "chuyện đời thường" là các thẻ dữ liệu**, một bộ máy, nhiều thẻ:
  - **Khi nào xảy ra:** khoảng ngày, thứ, cấp/chapter, chỗ Lina đứng, cờ, mức thân, số xu, xác suất.
  - **Hiện ra ở đâu:** dùng chỗ có sẵn: tin nhắn, bình luận/bài Innex, lời NPC, một khoảnh khắc trên phố.
  - **Lựa chọn:** 2–3 cách, mỗi cách có kết quả nhỏ: xu ±, follower ±, thân thiết ±, bật cờ, mở một nhiệm vụ ngắn. Không có cách nào luôn đúng (ví dụ bênh bạn công khai trên Innex = mất follower, bạn thân hơn).
  - **Luật rẽ nhánh:** kết quả chỉ đổi số và bật cờ; mỗi cờ chỉ được nhắc lại ở 1–2 câu hoặc sự kiện sau. Truyện chính không bao giờ tách nhánh. Như vậy viết không bị phình.
  - **Nhịp:** tối đa một chuyện mỗi 2–3 ngày game, không chen vào lúc đang làm ca hay đang đấu.
- Bắt đầu với khoảng 15–20 thẻ, chia 5 nhóm: quan hệ, tiền bạc, công việc, thị trấn, Innex. Thời tiết: **để sau**. Tiệm đóng cửa tạm: làm được dưới dạng một thẻ bật cờ "nghỉ một ngày".
- Gộp với 7.1 trong lộ trình (khung sự kiện theo lịch): dùng chung một bộ điều kiện, không làm hai lần.
- Độ khó: **Vừa–Cao** cho bộ máy (làm một lần), sau đó mỗi thẻ **Thấp**. Cần có cờ (ý 6). Lộ trình: **có**.

### 8. Thế giới mở + chapter: GIỮ (khung gần như đúng rồi, chỉ cần bảng mở khoá rõ ràng)

- **Hiện tại:** mỗi cấp là một chapter; lên cấp cần follower + xong chapter (đã chốt, chưa làm); khu, việc làm thêm, đối thủ, gacha, Fashion Week mở theo cấp. Nhà không khoá. Việc hằng ngày không bao giờ bị khoá vì nhiệm vụ. Như vậy đã khớp hướng thế giới mở.
- **Rủi ro:** (a) người chơi bỏ qua truyện sẽ đứng mãi ở một cấp. Ổn, nhưng màn hình phải nói rõ "xong Chapter N để lên cấp" (đã ghi cho C1.3). (b) Chapter 6 = Fashion Week = cấp 6 là cấp cao nhất. Nếu phần chơi dài (Phần 5) chưa sẵn thì game sẽ có cảm giác hết.
- **Đề xuất:** thêm bảng mở khoá rõ ràng vào LO-TRINH (Phần 4 dưới đây): truyện *giới thiệu*, hành động hoặc cấp *mở khoá*, đã mở thì không khoá lại. Chapter 6 kết bằng một "móc" (lời mời từ ngoài Port Lumi, hoặc hé lộ khu mới) để Chapter 7 nối tiếp. Bảng cấp và bảng khu thêm dòng là mở rộng được.
- Độ khó: **Thấp** (chỉ sửa tài liệu). Lộ trình: **có**.

---

## Phần 3. Cái gì cần cái gì

| Tính năng | Cần (✓ có rồi / ✗ chưa có) |
|---|---|
| Truyện gợi ý mua nhà | Maple House ✓, app Nhiệm vụ ✓, truyện Chapter 1/2 |
| Kệ kỷ niệm | Phòng trưng bày ✓, kết quả đấu và Fashion Week ✓, thành tựu ✗ (Đợt 6) cho phần bảng |
| Set chỉ may mới có | Phòng may ✓, danh sách set được may ✓, set giới hạn ✗ (Đợt 7) |
| Làm vườn | Khu vườn ✓, đồng hồ game ✓, **túi đồ ✗**, chỗ bán hạt ✗, thân thiết mới ✗ (5.3) |
| Tặng quà / NPC nhờ (5.4) | **túi đồ ✗**, nhiệm vụ ✓, thân thiết mới ✗ |
| Món cà phê + buff (Đợt 5) | **túi đồ ✗** |
| Cờ + lời thoại theo điều kiện | trường lưu ✗ (dễ), lời thoại NPC ✓ |
| Chuyện đời thường | cờ ✗, giao diện lựa chọn ✗ (dùng lại nút trả lời tin nhắn ✓), nhiệm vụ ✓, Innex ✓ |
| Sự kiện theo lịch (7.1) | dùng chung bộ điều kiện với chuyện đời thường |
| Lên cấp cần xong chapter | sửa phần tính cấp ✗ (C1.3) |

```
túi đồ ──┬── món cà phê + buff (Đợt 5)
         ├── làm vườn ──┐
         └── tặng quà ──┼── thân thiết mới (5.3) ── NPC nhờ (5.4)
                        │
cờ + câu theo điều kiện ┴── chuyện đời thường ── sự kiện theo lịch (7.1) ── set giới hạn (7.3) ── set chỉ may mới có
                                                                         └── thành tựu (Đợt 6) ── kệ kỷ niệm
```

Điểm chính: **túi đồ** và **cờ + điều kiện** là hai nền còn thiếu. Mỗi cái làm một lần, dùng chung cho nhiều hệ thống.

---

## Phần 4. Đặt ý mới vào chapter nào (đề xuất, chưa sửa kế hoạch)

| Chapter | Truyện giới thiệu | Mở khoá |
|---|---|---|
| 1 Hello, Port Lumi | Đêm đầu ở căn hộ nhỏ: một câu "một ngày nào đó mình sẽ có nhà riêng". Giữ nguyên truyện đã chốt, chỉ thêm một câu nếu cậu muốn | Không có gì mới |
| 2 Vintage Market | Madame Rose hoặc Hazel nhắc căn nhà đang rao bán ở Maple Lane; Lina nghĩ "để dành mua". App Nhiệm vụ hiện mục tiêu để dành. Thực đơn mới của Mira (đã định) mở túi đồ | Nhà vẫn mua lúc nào cũng được (như hiện nay). Túi đồ mở cùng thực đơn |
| 3 Boho Beach | Willow tặng hạt hoa biển, dạy Lina tặng quà; thân thiết kiểu mới bắt đầu ở đây (đã định 5.3/5.4) | Làm vườn mở **khi Lina có nhà** và có hạt (câu 3) |
| 4 Glass Office | Chuyện đời thường về công việc: nhãn hàng chê thiết kế, khách phàn nàn lúc làm ca | Bộ máy chuyện đời thường chạy từ sau Chapter 1; thẻ công việc mở ở đây |
| 5 Neon Y2K | Tin đồn trên Innex (Nova / Roxy), lựa chọn "đứng về phía ai" lớn đầu tiên | — |
| 6 Fashion Week | Khép một chặng: cả Port Lumi biết tên Lina. Kệ kỷ niệm kể lại hành trình. Cuối có móc: lời mời từ ngoài thị trấn hoặc hé lộ khu mới | Phần chơi dài (LO-TRINH Phần 5) |
| 7 trở đi | Khu mới = cấp mới + chapter mới (đúng kế hoạch đang có) | Thêm dòng vào bảng cấp và bảng khu |

Nguyên tắc: truyện giới thiệu, có nhà hoặc lên cấp thì mở, đã mở thì không khoá lại. Không việc "đời sống" nào là bắt buộc để xong chapter: main quest có thể *gợi ý* mua nhà hay trồng hoa, nhưng không được *bắt buộc*.

---

## Phần 5. Ba phương án

### Phương án A: Tối thiểu
- **Có:** truyện gợi ý mua nhà + dòng để dành; kệ kỷ niệm (cúp, Fashion Week, bìa tạp chí); cờ + lời thoại theo điều kiện; ma-nơ-canh chọn look bất kỳ.
- **Không làm:** làm vườn, chuyện đời thường, tiệm nguyên liệu.
- **Được:** 2–3 phiên, ít rủi ro, chỉ dùng thứ có sẵn. **Mất:** chưa có drama, chưa có lựa chọn; vườn vẫn chỉ để ngắm.
- Độ khó: Thấp. Thứ tự: cờ → truyện mua nhà (cùng Chapter 2) → kệ kỷ niệm.

### Phương án B: Cân bằng (tớ khuyên)
- **Có:** mọi thứ của A, thêm: túi đồ chung (làm cùng món cà phê Đợt 5), vườn hoa nhỏ, bộ máy chuyện đời thường với 15–20 thẻ, ngày đặc biệt của NPC, set chỉ may mới có.
- **Để sau:** tiệm nguyên liệu riêng, thời tiết, quan hệ tự đổi giữa các NPC, nông trại (chốt cùng vườn).
- **Được:** thị trấn có sức sống và có lựa chọn; mọi phần dùng lại nhiệm vụ, tin nhắn, Innex có sẵn; hai nền mới phục vụ luôn Đợt 5–7 cậu đã duyệt. **Mất:** khoảng 8–10 phiên rải theo các chapter; viết thẻ là việc lâu dài (Claude nháp, cậu duyệt, như chapter).
- Độ khó: Vừa. Thứ tự: (1) cờ + câu theo điều kiện (giúp luôn câu đáp ở C1.3) → (2) bộ máy chuyện đời thường + 5 thẻ đầu → (3) túi đồ cùng 5.1 quầy cà phê → (4) thân thiết mới 5.3 + tặng quà 5.4 → (5) vườn → (6) thêm thẻ theo từng chapter → (7) kệ kỷ niệm sau Đợt 6 → (8) set chỉ may cùng Đợt 7.

### Phương án C: Tham vọng
- **Có:** mọi thứ của B, thêm: toà tiệm nguyên liệu + NPC chủ tiệm, thời tiết (ngày mưa đổi giờ giấc NPC và trend), điểm quan hệ giữa NPC tự thay đổi, chuỗi drama nhiều bước có nhánh lâu dài, khu nông trại.
- **Được:** gần một game sống thật nhất. **Mất:** nhiều tờ hình mới, chữ rẽ nhánh phình nhanh, cân số và kiểm tốn công; dễ làm chậm các chapter, mà chapter đang là ưu tiên.
- Độ khó: Cao. Thứ tự: làm B trước, rồi thời tiết → tiệm nguyên liệu → điểm quan hệ → chuỗi drama.

**Tớ khuyên B.** Phần lớn ý A–C của cậu đã có trong game rồi. Chỗ hổng thật là lựa chọn/drama và một lý do để về nhà mỗi ngày. B thêm đúng hai thứ đó, mỗi thứ làm một lần và dùng lại cho các hệ thống cậu đã duyệt (cà phê, thân thiết, sự kiện), nên không đẻ thêm một nhánh việc song song trong lộ trình.

---

## Phần 6. Câu cần cậu chốt

1. **Phạm vi:** A, B (tớ khuyên) hay C?
2. **Giá nhà:** giữ 1.500 xu (khoảng ngày 6–8 là mua được), hay tăng (ví dụ 5.000–8.000) cho ra mục tiêu dài hạn thật?
3. **Vườn mở khi nào:** mua nhà xong là trồng được luôn (hạt bán ở Lumi Home), hay hạt đầu tiên do Willow tặng ở Chapter 3 (mua nhà sớm thì luống để trống tới lúc đó)?
4. **Vườn hay nông trại:** vườn hoa ở nhà thay cho nông trại đã ghi trong LO-TRINH Phần 6, hay có cả hai (vườn = hoa để tặng, nông trại sau = rau củ để nấu ăn)?
5. **Giọng drama:** lựa chọn được phép làm mất thứ gì đó (follower, thân thiết, xu) và không có cách "an toàn", hay cách nào cũng được một chút, chỉ khác là ai vui hơn?
6. **Ai nhắc chuyện mua nhà trong truyện:** Madame Rose (Chapter 2, lời khuyên thực tế), Hazel (Chapter 2, cô ấy rành nhà cũ), hay chính Lina tự nghĩ sau một đêm ở căn hộ nhỏ (cuối Chapter 1)?
7. **Tiệm nguyên liệu:** bỏ (kệ vải + bảng bản vẽ là đủ), hay giữ làm ý để sau (sạp vải ở Vintage Market)?

Phase 1 dừng ở đây. Repo không đổi gì. Cậu chốt xong tớ mới sang Phase 2 (chỉ sửa tài liệu lộ trình).
