# Lộ trình Fashionista (checklist)

Bản đồ đường dài của game: cái gì đã xong, cái gì đang dở, cái gì làm sau. Viết 07/12/2026 từ `VIEC-TREO.md` + ý mới Clair đưa cùng ngày.

- `VIEC-TREO.md` vẫn là chỗ ghi chi tiết (phương án đã chốt, bàn giao, đã bác). File này chỉ là danh sách việc theo thứ tự.
- Mỗi dòng `- [ ]` ở đợt mới là **một phiên** (to quá thì chia đôi). Làm xong đổi `- [x]`, ghi số PR.
- Dòng **Cần chốt** là chỗ Clair phải chọn trước khi làm. Đầu đợt, Claude đưa 2–3 phương án, Clair chọn, rồi ghi phương án vào "Phương án đã chốt" trong `VIEC-TREO.md`.
- **Từ 07/12 lộ trình xếp theo chapter** (Clair chọn cách A, xen kẽ): mỗi cấp là một chapter; làm chapter nào thì làm luôn hệ thống mà truyện chapter đó giới thiệu. Phương án đã chốt của từng hệ thống (Đợt 4–8) giữ nguyên ở Phần 4, số việc cũ (5.1, 8.1…) giữ nguyên để tra.
- Giữ cho mọi đợt mới: không thanh năng lượng, đồng hồ chạy khi chơi; hình mới thì nhờ ChatGPT vẽ tham khảo trước rồi Claude vẽ lại bằng code; không emoji hệ thống trong game. "Không phạt" **không phải luật cứng** (Clair 07/12): đợt nào hợp thì có phạt, có mất được.
- **Đời sống ở Port Lumi (Clair chốt 07/12, Phương án B):** nhà, vườn hoa, sạp vải, NPC có đời sống riêng, chuyện đời thường có lựa chọn. Việc mang số **L.1–L.10**, xếp vào chapter ở Phần 3; luật ở Phần 4 "Đời sống"; bảng mở khoá ở Phần 4 "Mở khoá". Bản tư vấn: thư mục dự án `fashionista/tu-van-life-sim/bao-cao-phase-1-vi.md`.

---

## Phần 1. Đã xong (nền của game)

- [x] Chốt game: tên Fashionista, thành phố Port Lumi, Lina, nét pixel anime vẽ bằng code (23/11–05/12)
- [x] Phòng thử đồ, đổi màu, lưu look (05/12)
- [x] Dáng nửa chibi + bộ 48 biểu cảm vẽ sẵn (05/12)
- [x] Kho đồ đủ 514/514 món, 10 phiên vẽ (05/12, xong ở PR #26)
- [x] Cuộc sống Mốc 1–6: màn ngang, đồng hồ, ngủ, sao lưu · lịch 4 mùa, lễ, quà mỗi sáng · ra phố, tiệm · NPC Mira, Rose, Kai có giờ giấc + tim · trang trí căn hộ, Maple Lane, Lumi Home · mua Maple House (05–06/12)
- [x] Đợt 1: 10 buổi chụp với Kai (06/12)
- [x] Đợt 2: đấu 5 đối thủ ở Lumi Runway (PR #55)
- [x] Phòng trưng bày ảnh (PR #52) · Phòng may + bản vẽ (PR #57)
- [x] Bản đồ Port Lumi (PR #71)
- [x] Lina đi bộ + 6 pose, chọn dáng và biểu cảm sau khi chụp (PR #64)
- [x] Vẽ lại căn hộ + nội thất (PR #66), phố chính (PR #73)
- [x] Icon thanh trên (PR #90) · sửa lag đi bộ + ảnh Innex mờ (PR #105)
- [x] Đợt 3, 3.1 follower + cấp + Đăng bài + bảng trend
- [x] Đợt 3, 3.2 chỉ số đồ Sweet/Chic/Cool + Dreamy, Runway có Sức hút
- [x] Đợt 3, 3.3 vào trong tiệm, lục giá · 3.3a sảnh Lumi Runway · 3.3b Lumi Sparkle + Lumi Curl (PR #90)
- [x] Đợt 3, 3.3c điện thoại mới (PR #94) + làm thêm Lumis Café (PR #97) + Boutique, Sparkle, Curl (PR #99)
- [x] Đợt 3, 3.4 Vintage Market: phố, Velvet Attic, Tick Tock Shoes, Hazel · Margaret · nhà đấu giá (PR #117)
- [x] Đợt 3, 3.5a Boho Beach: phố, Sunny Driftwood, Sandy Toes, Willow (PR #122)
- [x] Đợt 3, 3.5b đối thủ khu Sienna + dò rương trên bãi (PR #125)
- [x] Đợt 3, 3.6 Glass Office: phố, The Tailored, Audrey · Celeste + hộp quà nhãn hàng (PR #126, #127)
- [x] Đợt 3, 3.7 Neon Y2K: phố, Pixel Pop, Roxy · Nova + đêm diễn theo chủ đề (PR #128)
- [x] Đợt 3, 3.8 Port Lumi Fashion Week: mỗi Chủ nhật 3 vòng, thắng thì lên tin tức + tạp chí, pháo hoa (PR #133)
- [x] Đợt 4, 4.1 khung nhiệm vụ (PR #142) + 4.2 chuỗi hướng dẫn cấp 1 với Mira, Rose, Kai (PR #143); Chapter 1 sẽ viết lại chuỗi này

## Phần 2. Còn dở của Đợt 3 và việc treo cũ

- [ ] Clair duyệt các tên và số tạm Claude đặt: Sienna, Celeste, Nova, Roxy, Momo, Pixel Pop, 5 nhãn hàng; tỉ lệ rương, hộp quà, quà đêm diễn.
- [ ] Vẽ lại cảnh theo bộ ảnh mới `tham-khao/canh-2/`, mỗi tờ một phiên. Đã vẽ: 2–10, 14, 15 + 15b, 1 bản đồ, 16 Glass Office (PR #139), 17 Neon Y2K (PR #140), 18 Fashion Week (đều 07/12). Còn: 13 chỉnh nhẹ. Giữ bản cũ, Clair chọn ở Hình cảnh.
- [x] Hộp quà, sân khấu đêm diễn vẽ lại theo ảnh tờ 16–17 (07/12, cùng PR #139, #140; rương theo tờ 15).
- [ ] Bản đồ có ban đêm.
- [ ] NPC trông khác Lina: Clair nhờ ChatGPT vẽ từng NPC, Claude vẽ lại bằng code.
- [ ] Thay nốt emoji còn trong vài câu chữ.
- [ ] Biểu cảm còn thiếu tư thế tay (chống cằm, che miệng…) và góc nghiêng.
- [ ] Kiểm lưu tiến độ trên máy thật của Clair (chưa kiểm lần nào).

---

## Phần 3. Thứ tự làm theo chapter

Mỗi chapter có ba việc chung: **viết nháp** truyện và thoại (Claude viết, Clair duyệt) → **cảnh mở đầu** pixel động cả màn hình + bảng "Chapter N: …" → **dựng chuỗi main quest** trong game. Kèm theo là hệ thống mà truyện chapter đó giới thiệu. Tên chapter 2–6 đang để tạm theo tên khu, đặt lại lúc viết nháp.

- **Lên cấp cần đủ hai điều kiện: xong chapter của cấp đang ở + đủ follower** (Clair chốt 07/12). Đủ follower mà chưa xong chapter thì chặn lại, follower vẫn cộng dồn bình thường; xong chapter thì lên cấp ngay (nếu đã đủ follower). Cần sửa code cấp (`levelOf` ở `song/mang.js`) khi làm C1.3, và dòng nhắc nên cho người chơi biết đang chờ xong chapter.

### Chapter 1 · Hello, Port Lumi (cấp 1, phố chính + Maple Lane)

Truyện 3 ngày: Mira (bạn Innex, lần đầu gặp ngoài đời), ăn sáng ở Lumis Café, Madame Rose, Kai, bài đăng đầu, Coco thách đấu ở Lumi Runway (thua thì hôm sau đấu lại tới khi thắng), về nhà ngủ; ngày 2 Mira nhắn, mở làm thêm qua Innex; ngày 3 ca đầu ở quán Mira, lấy lương mua đồ, đăng bài, bảng "Hết Chapter 1". Bản nháp: project files `fashionista/chapter-1/nhap-chapter-1.md`.

- [x] C1.1 Viết nháp Chapter 1 (Clair duyệt hết 07/12)
- [x] C1.2 Cảnh mở đầu (PR #148, vẽ lại PR #150): xe tải chạy trên đường ven biển chở Lina tới Port Lumi
- [x] C1.3 (07/12, cùng PR với L.1) Dựng Chapter 1 trên khung 4.2 (PR #143): viết lại thoại, thêm bước ăn sáng ở Lumis Café, Runway với Coco, về nhà ngủ, khoá làm thêm tới ngày 2, ca đầu, bảng hết chapter; dời giờ mở cửa sớm hơn (tạm: tiệm 8:00, Runway 9:00, Kai ra biển 8:00)
- [x] L.1 (07/12, `song/chuyen.js`, máy kiểm `song/kiem-chuyen.mjs`) **Cờ nhớ chuyện + lời thoại theo điều kiện** (làm trước hoặc cùng C1.3, vì Chapter 1 cần Lina có câu đáp và nhánh thắng/thua): trường lưu `flags` (của cả game và từng NPC), câu thoại NPC có điều kiện (cấp, chapter, cờ, mức thân, thứ, mùa). Kèm NPC nhắc chuyện Lina vừa làm (thắng Runway, đăng bài hot, mua nhà).
- [ ] L.2 **Bộ máy chuyện đời thường** (sau Chapter 1) + 5 thẻ đầu: thẻ dữ liệu có điều kiện, hiện qua tin nhắn / Innex / lời NPC / khoảnh khắc trên phố, 2–3 lựa chọn **không có cách an toàn**. Dùng chung bộ điều kiện với 7.1, không làm hai lần.
- [x] 4.3 Nhiệm vụ ngày, mở từ sau Chapter 1: 1–2 việc mỗi sáng lấy từ các việc đã có (đăng bài bắt trend, chụp với Kai, thắng một trận Runway, lục một kệ, nói chuyện NPC, mặc bộ hợp gu ai đó, may một món…). Bỏ qua không bị phạt. (07/12, PR chờ Clair gộp: mỗi ngày 2 việc khác loại bốc từ kho 14 việc: bắt trend, chụp với Kai, thắng Runway, lục kệ, mua đồ, may một món khi có Maple House, đào rương Boho khi tới cấp 3, nói chuyện với một người đã quen. Chỉ bốc việc làm được hôm đó, tránh lặp việc hôm qua. Thưởng số tạm 30–80 xu + 15–40 fl, vài việc thêm 1 vải; quà 7 ngày 500 xu + 300 fl + 2 lụa. Chưa có món cà phê vì túi đồ L.3 chưa làm. Chưa có "mặc bộ hợp gu ai đó" vì game chưa có việc này để đếm.)

### Chapter 2 · Old Things, New Eyes (cấp 2, Vintage Market)

Gặp Hazel, Yena (Velvet Attic), Daizy (Tick Tock Shoes), áp phích Margaret, thử nhà đấu giá; Madame Rose nhận Lina làm ca ở Lumi Boutique. Bản đồ rộng ra nên Mira giới thiệu thực đơn mới có buff (đi nhanh hơn…). **Madame Rose nhắc căn nhà đang rao bán ở Maple Lane**, Lina tự nghĩ thành mục tiêu để dành (Clair 07/12); nhà vẫn mua lúc nào cũng được, không khoá theo chapter. Bản nháp đã chốt: project files `fashionista/chapter-2/nhap-chapter-2.md` (cuối file có danh sách chỗ cần sửa code cho C2.3).

- [x] C2.1 Viết nháp Chapter 2 (Clair duyệt hết 08/12): tên "Old Things, New Eyes"; thua Margaret thì hôm sau đấu lại tới khi thắng; ngày ca đầu ở Lumi Boutique có lựa chọn sạp Hazel / ca Rose / nhờ Mira (cách nào cũng mất); cảnh mở đầu chiếu sáng hôm sau khi lên cấp 2
- [x] C2.2 Cảnh mở đầu Chapter 2 (08/12, PR chờ Clair gộp): `song/mo-dau-2.js` vẽ lại từ tờ 39 + 40, chữ ở `song/chu-mo-dau-2.js`, bài nhạc `cho` + tiếng kim máy hát trong `song/am-nhac.js`. ~32 giây, 7 cảnh: kim máy hát → Hazel giật khăn, đèn cổng bật → Daizy lật CLOSED/OPEN, đồng hồ quả lắc → Yena chỉnh váy nhung → áp phích AUCTION 3 PM → Margaret cầm tách trà liếc sang → Lina tới cổng chợ; rồi tấm bảng "Chapter 2: Old Things, New Eyes". Chiếu một lần vào sáng hôm sau khi lên cấp 2 (cờ `op2`; ván đã xong Chapter 2 thì không chiếu), xem lại ở Menu. Bảng "Hết Chapter 2" giờ dùng khung cuối cảnh này làm nền. Margaret đứng chứ không ngồi ghế như tờ 40 (chưa có thân hình ngồi).
- [ ] C2.3 Dựng chuỗi main quest Chapter 2. **Phần 1 xong (07/12, Clair chọn làm trước C2.2):** Đoạn 2–8 (Hazel, Yena/Daizy, Margaret + đấu lại, phiên đấu giá đầu, Rose nhận làm ca, lựa chọn sạp Hazel / ca Rose / nhờ Mira, ca đầu + căn nhà 4.500) và L.4 (giá nhà 4.500 + dòng để dành trong app Nhiệm vụ). Tạm hết chapter sau Đoạn 8. Đoạn 9 xong cùng L.5 (08/12). **Đoạn 1 xong 08/12 (PR chờ Clair gộp), Chapter 2 đủ 9 đoạn:** việc `c2Menu` đứng đầu chuỗi cấp 2. Lên cấp 2 (sau bảng "Lên cấp!") Lina nghĩ "Cấp 2 rồi!" → Mira nhắn 3 tin, Lina chạm "Tớ tới liền!" → gặp Mira ở quầy trong quán (7:00–15:00; gặp Mira chỗ khác không tính) nói 4 câu → gọi một món → cảnh Mira đưa croissant, croissant vào túi → ăn/uống một món trong túi (bước thêm cho icon buff hiện, TẠM) → Lina "Chân sạc đầy pin rồi. Thẳng tiến Vintage Market!". Thưởng TẠM 40 xu + 20 fl. Ván đang dở Chapter 2 tự tính Đoạn 1 là xong.
- [x] 5.1 Quầy gọi món ở Lumis Café khi Lina là khách (khác lúc đi làm ca). Mua xong món vào túi đồ. (08/12, PR chờ Clair gộp.) Chạm tấm bảng phấn trước quán, hoặc cửa quán khi không phải giờ ca: hiện bảng thực đơn kiểu bảng phấn, 7 món quen + 3 món mới (Matcha Strawberry Latte, Honey Peach Tea, Macaron Box) + 1 món mùa (Sakura Latte / Mango Smoothie / Pumpkin Spice Latte / Gingerbread Cocoa), tên theo tờ 27. Chỉ gọi được khi Mira đứng quầy (7:00–15:00). Giá TẠM 15–40 xu. Dữ liệu `song/mon-quan.js`, hình `song/ve-mon.js` (7 món quen lấy hình game Lumis Café, 7 món mới vẽ lại từ tờ 27), chữ `song/chu-mon-quan.js` (câu TẠM). Thêm nhiệm vụ ngày "Ghé quán Mira" (`dCafe`, từ cấp 2). Clair chọn 08/12: bảng phấn trước, cảnh trong quán làm sau.
- [x] 5.1b (Clair chọn 08/12) **Vẽ cảnh bên trong Lumis Café** cho Lina làm khách (08/12, PR chờ Clair gộp; làm trên nhánh của PR 5.1). Tờ 44: `tham-khao/chapter-2/44-trong-quan-cafe.jpg`, prompt ở `thiet-ke/prompt-fashionista-to-44-trong-quan-cafe.md`. Vẽ ở `song/trong-quan.js`, chữ `song/chu-trong-quan.js` (câu TẠM). Chạm cửa quán ngoài phố (không phải giờ ca) thì Lina vào trong; Mira đứng sau quầy giữa máy pha và hũ tip; chạm quầy, bảng phấn hoặc Mira để gọi món (cùng bảng thực đơn 5.1). Bảng phấn trước quán ngoài phố vẫn gọi món được. Cửa quán mở 7:00–21:00 (TẠM), ngoài giờ Mira đứng quầy thì quầy dựng biển CLOSED, biển cửa đổi OPEN/CLOSED theo Mira; trời tối thì cửa sổ ra trời sao + hải đăng, đèn thả bật. Tới 21:00 Lina tự ra phố. Ván nhớ chỗ "cafein".
- [x] 5.2 Buff trong ngày, icon buff hiện ở thanh trên. (08/12, PR chờ Clair gộp; làm trên nhánh PR 5.1.) `song/buff.js` (máy kiểm `song/kiem-buff.mjs`), chữ `song/chu-buff.js`, 4 icon 16 × 16 vẽ lại từ hàng "Buff icons" tờ 27 trong `song/icon-hud.js` (`bwalk`, `bbrowse`, `bfans`, `bshift`). Bấm Uống/Ăn trong túi thì có buff tới lúc đi ngủ; icon hiện dưới ô follower trên thanh trên, chạm để xem buff làm gì; ô món ở thực đơn và túi ghi buff của món. Đủ 2 buff hoặc đã có buff đó thì Lina để dành món, không bớt. **Số TẠM chờ Clair chốt:** Đi nhanh (espresso, cà phê đá, sinh tố xoài) +40% · Lục nhanh (latte, trà sữa, trà đào, latte hoa anh đào) lục kệ nửa thời gian · Thêm follower (bánh kem, latte matcha dâu, macaron, latte bí ngô) +30% · Ca đôi (bánh sừng bò, sô-cô-la nóng, ca cao bánh gừng): tới quầy tiệm có việc thì làm thêm 1 ca ngay không cần hẹn, xong trước 21:00, còn ca hẹn hôm nay thì làm ca hẹn trước, ca hẹn ngày mai giữ nguyên. Ván lưu thêm trường `buffs` (vẫn v12).
- [x] L.3 **Túi đồ chung**, làm cùng 5.1: một túi cho món cà phê, hoa, hạt, quà tặng (sau này món nào dùng được cũng vào đây). Thiết kế để vườn và tặng quà dùng lại, không làm túi thứ hai. (08/12, cùng PR với 5.1.) `song/tui.js` (máy kiểm `song/kiem-tui.mjs`): mỗi món nhớ ngày nhận, món quán dùng được 3 ngày (nhận ngày d thì sang ngày d+3 hư), hư thì chỉ bỏ đi được; dùng món sắp hư trước. Nút túi giấy (tờ 27) trên thanh trên, hiện từ món đầu tiên. Sáng nào có món hết hạn hôm đó thì Lina nhắc. Ván lưu thêm trường `bag` (vẫn v12). Thưởng nhiệm vụ ngày có món: chụp với Kai +1 bánh sừng bò, lục kệ +1 latte, quà 7 ngày +1 hộp macaron (số tạm). Bấm Uống/Ăn hiện chỉ có câu nói, buff gắn ở 5.2. Vườn hoa, tặng quà dùng lại túi này: thêm loại món vào `KINDS` + `kindOf`.
- [x] L.4 (07/12, cùng C2.3 phần 1) **Mục tiêu mua nhà**: đoạn Madame Rose trong chuỗi Chapter 2 + dòng "Để dành mua nhà: x / 4.500" trong app Nhiệm vụ (mua xong thì mất). **Giá nhà đổi 1.500 → 4.500 xu** (Clair 07/12; `HOUSE_PRICE` ở `song/nha.js`, bảng FOR SALE tự theo). Ván đã mua nhà giữ nguyên.
- [x] L.5 **Sạp vải ở Vintage Market** (Clair 07/12; làm 08/12, PR chờ Clair gộp): vẽ lại từ tờ 41 (Wren) + 42 (sạp). Phố Vintage Market nới thêm 200 điểm ảnh sau cổng chợ cho sạp nằm sát sạp Hazel (`VM_DX` ở `song/pho-3.js`, mọi toạ độ từ đèn đường trở đi dời theo, cảnh mở đầu C2.2 dời theo). Bên trong sạp: `song/sap-vai.js`; Wren trong `NPCS` (`song/npc.js`), đứng quầy 9:00–18:00, thứ Hai nghỉ. **Clair chọn 08/12 cách A:** bán 6 loại vải có sẵn của phòng may, mỗi ngày 3 loại × 2 tấm, 30 xu/tấm, hết là hết (không tính vào 6 tấm/ngày của kệ phòng may); 1 bản vẽ món rất hiếm/ngày 800 xu, khác bản bảng ghim (số tạm). Chưa có nhà vẫn mua để dành. Kèm Đoạn 9 (việc `c2Wren`): sạp chỉ hiện sau ca đầu ở Lumi Boutique; xong Đoạn 9 mới "Hết Chapter 2". Chữ ở `song/chu-sap-vai.js` (câu TẠM chờ duyệt). (Đã gạt: thêm 5 loại vải nhuộm mới; vải nhuộm để may ra màu riêng.)

### Chapter 3 · Barefoot Days (cấp 3, Boho Beach)

Gặp Willow, vào Sunny Driftwood + Sandy Toes, dò rương trên bãi, áp phích Sienna. Truyện giới thiệu thân thiết kiểu mới: tặng món, giúp NPC, quầy nước ép Boho.

- [x] C3.1 Viết nháp Chapter 3 (Clair duyệt hết 08/12): tên "Barefoot Days", NPC mới Coral, giữ tên Marisol, Kiki. Bản đã chốt: `cot-truyen/nhap-chapter-3.md`. Clair chốt hướng 08/12: Lina làm cật lực nên mệt, Willow dạy sống chậm; ca làm thêm mới ở quầy nước ép; quầy do NPC mới đứng (tạm tên Coral); có lựa chọn cách nào cũng mất (sân khấu Sienna hay đêm sóng phát sáng với Willow); thua Sienna thì hôm sau đấu lại; Willow kết vòng hoa dại cho Lina mang tặng, vườn chỉ nhắc nhẹ.
- [x] C3.2 Cảnh mở đầu Chapter 3 (08/12, PR chờ Clair gộp): `song/mo-dau-3.js` vẽ theo tờ 45–48 (`tham-khao/chapter-3/`, prompt ở `thiet-ke/prompt-fashionista-to-45-48-chapter-3.md`). 7 cảnh bình minh: Willow treo dreamcatcher · Coral vác ván chạy mép sóng · quầy nước ép, Coral lật bảng OPEN · Marisol cuộn mành Driftwood · Kiki xếp dép · Sienna gảy guitar cạnh lửa tàn · dấu chân trần tới Lina xách giày nhìn biển; tấm bảng "Chapter 3: Barefoot Days"; nhạc riêng `bien`. Menu có nút xem lại khi đã tới cấp 3. Tự chiếu sáng hôm sau lên cấp 3 nhưng chỉ khi chuỗi Chapter 3 đã có (C3.3), trước đó chỉ xem ở Menu. Quầy nước ép và Coral mới có trong cảnh phim, chưa có ngoài phố (C3.3 / 5.5).
- [x] C3.3 Dựng chuỗi main quest Chapter 3, chia 3 phần (mỗi phần một phiên):
  - [x] **Phần 1 (08/12, PR chờ Clair gộp): Đoạn 1–5.** Cảnh mở đầu tự chiếu sáng hôm sau lên cấp 3 → Lina thức dậy mệt → 9:00 Lina tự nhắn nhầm "chúc mira ngủ ngon", Mira nhắn, Lina chạm "…thôi chết." → tới Boho Beach → Willow (lời Đoạn 2) → chạm Willow để ngồi nghe sóng (màn mờ + dòng kể, đồng hồ +30 phút) → đào rương → Driftwood (Marisol) → Sandy Toes (Kiki) → mua một món ở một trong hai tiệm → Coral ở quầy nước ép → gọi một món → Coral rủ đứng quầy buổi sáng → Sienna đứng cạnh lửa trại (chỉ trong lúc làm bước này) → Lumi Runway đề Concert, thua thì hôm sau đấu lại. Dữ liệu ở `song/nhiem-vu.js` (c3Tired…c3Rematch), chữ `song/chu-chapter-3.js`. **Quầy nước ép của Coral** đặt trên phố Boho sau ghế cứu hộ (phố nới 1320 → 1620, toạ độ cũ giữ nguyên), vẽ cùng hình cảnh phim (`juiceBack`/`juiceFront` ở `song/mo-dau-3.js`), mở 9:00–18:00 khi Coral đứng quầy, ngoài giờ bảng CLOSED + khăn phủ. **Coral** thành NPC (`song/npc.js`, có tạp dề, lời TẠM, nhắn số khi gặp lần đầu, có việc ngày "Ghé Coral"). Thực đơn quầy (phần Boho của 5.5): sinh tố xoài (cùng món mùa hè của Mira), nước dừa, nước ép dưa hấu; giá + buff TẠM. Chapter 3 chỉ xong khi có Đoạn 9 (phần 3), nên tới lúc đó Lina ở cấp 3. Kèm sửa lỗi: tải lại ván đang dở một chapter mà follower đã đủ cấp sau thì cả chapter tự xong (giờ tính theo cấp đã hiện bảng "Lên cấp!").
  - [x] **Phần 2 (08/12, PR chờ Clair gộp): ca ở quầy nước ép.** Uống xong, Coral rủ → bước "Nhắn Coral nhận ca sáng mai" (tin tuyển + nút xin ca của Coral chỉ có từ bước này) → việc phụ "Buổi sáng ở quầy" chạy song song với Sienna, nên ca sáng hôm sau tính dù đang dở bước nào → ca đầu: Coral đưa tạp dề + luật quầy (cảnh), vào ca → tan ca Coral về, ông Fisher, lương + trái dừa quầy mời vào túi, Lina nghĩ "ít tiền hơn ca Madame Rose… mà không thấy mệt". Ca 9:00–12:00, lương 50/60/70/80/90 theo cấp việc (thấp hơn ca Rose ở mọi cấp, số TẠM). Cách chơi: chính game Lumis Café ở chế độ `?shift=1&bar=juice` (`lumis-cafe/nuoc-ep.js` luật + số, `lumis-cafe/quay-nuoc-ep.js` cảnh): quầy mái lá trên bãi, sau lưng là biển có Coral lướt sóng ngoài xa; 3 món sinh tố xoài (ly cao + xoài + đá), nước ép dưa hấu (ly cao + dưa hấu), nước dừa (lấy trong giỏ dừa); khách đi dọc bãi tới, thưa hơn quán Mira (4–8 khách, hàng tối đa 2), chịu chờ lâu hơn; mỗi ca có ông Fisher: tới quầy thì bong bóng "…", chạm ông để nghe kể chuyện chiếc thuyền Marigold (mọi thứ dừng lại lúc nghe), xong ông mới gọi đúng một ly và luôn tip đủ. Lần đầu có hướng dẫn riêng do Coral dẫn. Lina đứng quầy mặc áo thun + quần short, đeo tạp dề bạc hà lát chanh của Coral.
  - [x] **Phần 3 (08/12, chưa đẩy, chờ Clair duyệt ảnh): Đoạn 7–9.** Đoạn 7 (việc `c3Glow`): chiều từ 15:00, ít nhất một hôm sau ca đầu ở quầy và đã thắng Sienna, Willow + Sienna cùng nhắn (Sienna thành người nhắn tin được); Lina nghĩ "8 giờ… cả hai luôn." rồi chọn một câu trong khung chat Willow: A nhắn Willow (lên sân khấu), B nhắn Sienna (ở với Willow), C nhắn cả hai. Tới 20:00 tự diễn: màn mờ + dòng kể, đồng hồ nhảy 22:00 (C: 23:00), A về phố chính, B/C ở bãi. Số TẠM ở `C3_NIGHT` (`song/chuyen.js`): A +300 follower, Willow −1 tim · B −100 follower (không tụt dưới mốc cấp đang ở), Willow +1 tim, bài Innex Sienna "Có người sợ sân khấu lớn." ghim tối đó + hôm sau, những tối sau Sienna ngồi lửa trại (19–22h) một lần, chạm vào thì "Vẫn còn sợ sân khấu lớn hả?" · C +100 follower, Willow −1 tim, Sienna + Willow mỗi người một câu, sáng hôm sau dậy trễ 2 tiếng. Đoạn 8 (`c3Wreath`, `c3Bread`): hôm sau gặp Willow (lời theo nhánh: A thêm câu ảnh không giống thật, B "trong lúc hai đứa ngồi ngắm sóng") → vòng hoa dại vào túi (loại món mới "quà tặng", không hỏng, nút Tặng) → chạm người nào thì hỏi "Tặng món này cho … nha?" (Willow không nhận), người nhận nói một câu (Mira theo bản chốt, Rose/Kai/Hazel/Coral/Wren TẠM), +1 tim → Willow nhắn nhờ mua croissant → mua ở quán Mira → chạm Coral để đưa → Coral hẹn mai ngồi quầy. Đoạn 9 (`c3Sunset`): sáng hôm sau Lina nghĩ "Hôm nay không đi ca…" → từ 16:00 Mira, Willow đứng cạnh hai ghế quầy nước ép → chạm quầy hoặc một trong ba người: 4 câu → chạm lần nữa: màn mờ, đồng hồ 18:30 → Lina nghĩ 2 câu → bảng "Hết Chapter 3". L.6 bản đầu: dòng giờ có điều kiện (`need` + `setWorld` ở `song/npc.js`), sau Chapter 3 thứ Bảy 16:00–18:00 Mira + Willow ngồi quầy (giờ TẠM). Áp phích Sienna dán trên ghế cứu hộ từ cấp 3, chạm đọc (câu TẠM). Máy kiểm thêm 14 ca phần 3 ở `song/kiem-chuyen.mjs`. Ảnh: thư mục dự án `fashionista/chapter-3-phan-3/`.
- [x] 5.3 **Độ thân thiết NPC kiểu mới** (Clair 07/12, thay cơ chế tim cũ): thân lên nhờ tương tác với NPC: tặng quà, làm việc giúp (nhiệm vụ NPC nhờ), tới tiệm của họ mua đồ, tới tiệm của họ làm thêm… (08/12, chưa đẩy, chờ Clair duyệt ảnh; Clair chốt phương án 08/12, chi tiết ở "Phương án đã chốt" của `VIEC-TREO.md`.) `song/than.js` (máy kiểm `song/kiem-than.mjs`). Vẫn 10 tim, mỗi tim 100 điểm thân; mỗi cách 1 lần/ngày/người: nói chuyện +10, mặc đúng gu +10, tặng món thích +50 / thường +20 / ghét −20, mua ở tiệm họ +15 (Mira quán, Coral quầy nước ép, Rose Boutique, Wren sạp vải, Hazel = ngồi một phiên đấu giá), làm ca +30, chụp với Kai +20. Không tụt khi lâu không gặp (Clair chọn A). Mốc: 3 tim hiện quà thích ở Bạn bè · 5 tim +50 follower + giảm 10% ở tiệm họ · 8 tim tặng Lina một món đồ hợp gu · 10 tim +150 follower. Tặng quà: nút "Tặng quà" trong hộp thoại khi trong túi có món, chọn món trong túi. Ván cũ: tim × 100 điểm; truyện cộng/trừ tim = ±100 điểm. Số, bảng quà thích/ghét, món quà 8 tim đều TẠM.
- [x] 5.4 Tặng món cho NPC + **NPC nhờ mua giùm** một món (Clair 07/12), làm thành loại nhiệm vụ của Đợt 4. (08/12, chưa đẩy, chờ Clair duyệt ảnh.) Tặng món đã có từ 5.3, giữ nguyên. Nhờ mua: `song/nho-mua.js` (máy kiểm `song/kiem-nho-mua.mjs`), chữ `song/chu-nho-mua.js` (câu TẠM). **Clair chốt 08/12: nhịp A** (cách 2 ngày một lời nhờ, tách riêng khỏi 2 việc ngày; đã gạt: nằm chung kho việc ngày, ngày nào cũng có) **+ kiểu A** (có cả "mua rồi đưa cho người khác"; đã gạt: chỉ mua cho chính người nhờ). Mở sau Chapter 1. Sáng tới lượt thì một người đã quen, có số điện thoại (Mira, Rose, Kai, Hazel, Willow, Coral, Audrey, Roxy; Coral mới thêm vào danh bạ 08/12) nhắn nhờ mua một món quán Mira (bỏ món mùa) hoặc quầy nước ép Coral (khi đã mở); không nhờ đồ tiệm mình, không ai nhờ hai lần liền. 40% là kiểu đưa cho bạn thân (cặp thân ở `RELATIONS`), món là món người nhận thích; kiểu tự mua thì 60% món người nhờ thích, không bao giờ món họ ghét. Chat có nút "Ok để tớ!" (không bắt buộc). Lời nhờ hiện ở app Nhiệm vụ (dòng tim) + dòng nhắc góc trái khi không còn việc nào khác, mũi tên chỉ chỗ mua rồi chỉ người nhận. Chạm người nhận khi có món: "Đưa … cho … nha?". Thưởng TẠM: người nhận +60 điểm thân (món thích +80), kiểu đưa người khác thì người nhờ +60 và nhắn cảm ơn; trả lại giá gốc món; +20 follower. Hạn hôm nhận + hôm sau, hết hạn thì sáng hôm sau người nhờ nhắn "thôi không sao", không phạt. Ván lưu thêm `favor` (vẫn v12). Ảnh: thư mục dự án `fashionista/nho-mua/`.
- [ ] 5.5 Quầy nhỏ ở các khu (quầy nước ép Boho, quầy cà phê Glass Office, xe đồ ăn Neon) mỗi chỗ 1–2 món đặc trưng.
- [x] L.6 **NPC có đời sống riêng**, làm cùng 5.3 (08/12, cùng nhánh 5.3; `song/doi-song-npc.js`, chữ `song/chu-doi-song.js`, lịch `SPECIAL` ở `song/npc.js`; mọi ngày, cặp, câu đều TẠM): sinh nhật mỗi người một ngày (quà nhân đôi điểm, câu riêng, sáng Lina nhắc nếu đã 3 tim, hiện ở Bạn bè); 5 cặp quan hệ (Mira–Willow, Coral–Willow, Hazel–Wren, Kai–Mira thân; Audrey–Roxy kình) chỉ để thỉnh thoảng nhắc nhau khi nói chuyện; 7 lịch riêng mở sau Chapter 3 (Kai CN sáng ở biển Boho, Rose CN sáng dạo biển, Hazel T2 sáng ở quán Mira, Wren T2 chiều ở chòi Willow, Coral tối T6 bên lửa trại, Audrey CN sáng trước Lumi Boutique, Roxy T7 sáng ở chợ Vintage); hoa thích ghi sẵn cho L.7. Kèm sửa: màn Bạn bè ghi đúng thứ (trước ghi T2–T7 cho mọi lịch 6 ngày) và tên chỗ đứng ở các khu mới (trước hiện "undefined"). Ý gốc: quan hệ giữa các NPC ghi sẵn (ai thân ai, ai kình ai), ngày đặc biệt của NPC (thêm dòng giờ giấc có điều kiện, ví dụ thứ Bảy Mira với Willow ngồi quầy nước ép), NPC thích loại hoa riêng. Không mô phỏng NPC tự quyết.
- [x] L.7 **Vườn hoa ở Maple House** (08/12, chưa đẩy, chờ Clair duyệt ảnh; Clair chốt A (a) 9 loại hoa, B (b) quên tưới 2 ngày liền thì héo; chi tiết ở "Phương án đã chốt" của `VIEC-TREO.md`). Luật `song/vuon.js` (máy kiểm `song/kiem-vuon.mjs`, 45 ca), hình `song/ve-vuon.js` vẽ lại theo tờ 54 (`tham-khao/lo-trinh/54-vuon-hoa.png`), chữ `song/chu-vuon.js` (câu TẠM). Vườn nới thêm 120 điểm ảnh (`GS` ở `song/nha.js`), 6 luống thay luống hoa trang trí cũ; bồn tắm chim, xích đu, cây dời phải. Lumi Home có giá xoay hạt giống cạnh tủ (3 loại hợp mùa/ngày, 20–40 xu, mua được khi chưa có nhà) + bán hoa (mỗi bông 0,75 giá hạt). Chạm luống: trống thì chọn hạt để gieo · đang lớn thì tưới (1 lần/ngày) · nở thì hái 2 bông vào túi (tươi 3 ngày) · héo thì dọn. Nở sáng hôm sau ngày tưới đủ 2–3 lần; hoa đã nở không cần tưới. Tặng đúng hoa thích +50, hoa khác +20, Bạn bè hiện hoa thích từ 3 tim. Willow nhắn lần đầu Lina hái hoa (nếu đã quen). Nhiệm vụ ngày "Tưới vườn" (`dWater`). Sáng có luống sắp héo thì Lina nhắc. Ván lưu thêm trường `garden` (vẫn v12). Prompt tờ 54: `thiet-ke/prompt-fashionista-to-54-vuon-hoa.md`. Bình tưới trên tờ chưa dùng. Ảnh: thư mục dự án `fashionista/vuon-hoa/`. Lời nhờ mua hoa để 5.4. Ý gốc: 4–6 luống, hạt ở Lumi Home, trồng ngay khi có nhà, không phân bón, sâu, nâng cấp luống.

### Chapter 4 · Fine Print (cấp 4, Glass Office)

Hợp đồng nhãn hàng đầu tiên: Fubuki (đổi tên từ Audrey) mời Lina làm gương mặt cho bộ Special Limited Lantern Tide Gala của Maison Pearl; ghé Crisp & Co. (cô Ivy), lời nhờ Linea + hộp quà ở tủ sảnh Glassway, ca ở Lumi Sparkle (chị Juno), đấu Shika (đổi tên từ Celeste), Kai chụp ở đài phun nước, ảnh bị sửa → lựa chọn A đăng / B từ chối / C đăng kèm "ảnh có chỉnh", đêm ra mắt máy gacha đặc biệt (Fubuki tặng 1 vé), bài Innex của Ne.On móc sang Chương 5. Bản đã chốt: `cot-truyen/nhap-chapter-4.md`. **Tên mới (Clair 08/12):** The Tailored → Crisp & Co., Lumi Tower → Glassway, nhãn Sugar Loop → Sugar Pop, Bolt Lab → Spority, Asphalt → Ne.On (nhãn thống trị Neon Y2K, đối thủ Maison Pearl, ra mắt Virtual Realm); giữ Ivy, Linea, Maison Pearl. **Quầy cà phê Glass Office tạm không làm** (Clair 08/12, để dành cho tính năng sau).

- [x] C4.1 Viết nháp Chapter 4 (Clair duyệt hết 08/12). Gacha: vé riêng máy đặc biệt, bảo hiểm 30 lượt chắc 1 món set, trùng thành mảnh, mảnh đổi món tự chọn, banner + icon cắt từ tờ 39/40; tỉ lệ 4% món set / 16% hiếm / 40% thường / 40% quà nhỏ, trùng 10 mảnh, lượt trượt +1 mảnh, 30 mảnh đổi 1 món, vé 120 xu tối đa 10 vé/ngày máy mở (Clair đồng ý 08/12, số tạm). L.2 kéo vào chương này, mở sau khi hết Chương 4.
- [x] L.2 (dời vào đây, Clair 08/12) Bộ máy chuyện đời thường + 5 thẻ đầu, mở sau Chương 4, thẻ đầu là thẻ công việc (L.8). (08/12, chưa đẩy, chờ Clair duyệt ảnh; Clair "ok" nháp 5 thẻ.) Luật `song/doi-thuong.js` (máy kiểm `song/kiem-doi-thuong.mjs`), chữ TẠM `song/chu-doi-thuong.js`, nối ở `index.html` (khối "L.2 chuyện đời thường"). Mở khi cờ `ch4` bật từ hôm trước (cờ này do C4.3 dựng; giờ chưa có nên thẻ chưa hiện trong game thật). 1 thẻ mỗi 3 ngày, không chen lúc làm ca. Ba cách hiện: tin nhắn (chọn câu trong khung chat, tin kiểu "life" đánh số riêng ở `LIFE_MSGS`), chạm NPC (cảnh thoại + bảng chọn), khoảnh khắc trên phố (cảnh thoại + bảng chọn, chạm nền không đóng). **Bỏ lơ thẻ tin nhắn tới hết ngày thì sáng hôm sau tính như một lựa chọn, cũng mất** (Clair chốt 08/12). Không thêm trường lưu: cờ `dt_<thẻ>` (ngày bắt đầu), `dt_<thẻ>_<A|B|C|skip>`; câu nhắc lại hôm sau ở `SAY_IF` (`song/chuyen.js`). 5 thẻ: Spority cần người mẫu thay gấp (Fubuki, công việc) · Linea đòi gỡ bài (công việc) · Mira và Kai cùng rủ một tối (quan hệ) · áo hiếm ở sạp Hazel, trả giá may rủi (tiền bạc) · chú cún lạc của Coral (thị trấn). Nháp + ảnh: thư mục dự án `fashionista/chuyen-doi-thuong/`. Thêm thẻ: thêm một dòng vào `CARDS` (cuối danh sách) + chữ; tin nhắn mới thêm vào cuối `LIFE_MSGS`.
- [x] Máy gacha đặc biệt ở sảnh Glassway (việc ở `VIEC-TREO.md`), làm trước hoặc cùng C4.3. 08/12: đã dựng máy + móc `gachaLaunch()` cho truyện, chờ Clair duyệt ảnh rồi mới đẩy. Chương 5 thêm banner Virtual Realm: giới thiệu ở Neon Y2K rồi dẫn qua Glass Office quay thử. **09/12 Clair: xong.**
- [x] C4.2 Cảnh mở đầu Chapter 4 (08/12, Clair duyệt): `song/mo-dau-4.js` vẽ theo tờ 55–57 (`tham-khao/chapter-4/`, prompt ở `thiet-ke/prompt-fashionista-to-55-57-chapter-4.md`), chữ `song/chu-mo-dau-4.js`, nhạc riêng `kinh` (city-pop buổi sáng). ~32 giây, 7 cảnh bình minh: toà Glassway nắng leo, ô kính loé · Fubuki đi vội hai ly cà phê, điện thoại kẹp vai · cô Ivy (tờ 55, tóc bạc, thước dây) kéo rèm Crisp & Co. rồi chỉnh cổ áo vest trên ma-nơ-canh · chị Juno lau kính Lumi Sparkle, giày cao gót xoay trên bục · sảnh Glassway: LED chạy chữ MAISON PEARL · LANTERN TIDE GALA · COMING SOON, máy phủ vải satin · Shika ở trạm xe buýt, vali bạc · Lina ngẩng nhìn toà kính, hình phản chiếu bóng loáng; rồi bảng "Chapter 4: Fine Print". Bảng tên trong cảnh đã đổi sang CRISP & CO. / GLASSWAY (phố ngoài game đổi ở C4.3). `IVY_LOOK` để trong `mo-dau-4.js`, C4.3 chuyển sang pho-5.js. Menu có nút xem lại khi tới cấp 4. Tự chiếu sáng hôm sau lên cấp 4 (`op4Due`) nhưng chỉ khi chuỗi Chapter 4 đã có (C4.3); giờ chưa có việc chính nên game coi Chapter 4 đã xong, cảnh chỉ xem ở Menu. Thêm `lina-hd.js`: dáng cảnh phim đi kèm bước chân (Fubuki ôm ly mà vẫn bước).
- [x] C4.3 Dựng chuỗi main quest Chapter 4, chia 3 phần như Chapter 3 (Clair chọn 08/12), mỗi phần một phiên:
  - [x] **Phần 1 (08/12, PR 193 đã gộp): đổi tên + Đoạn 1–3.** Đổi tên hiện ra, **giữ id cũ** để ván không lệch (Fubuki = `audrey`, Shika = `celeste`, Crisp & Co. = `gclothes`): Audrey → Fubuki, Celeste → Shika, The Tailored → Crisp & Co., Lumi Tower → Glassway (bảng tên ngoài phố cả bản cũ lẫn bản vẽ lại, bảng trong tiệm, chữ), nhãn Sugar Loop → Sugar Pop, Bolt Lab → Spority, Asphalt → Ne.On. Bộ chữ phố thêm "&" và "."; cảnh mở đầu C4.2 giờ vẽ thẳng phố trong game (không đè bảng tên nữa). Cô Ivy đứng quầy Crisp & Co. tóc bạc như cảnh mở đầu (`IVY_LOOK` dời sang `pho-5.js`), câu ở quầy viết lại giọng cô (TẠM). Chuỗi: sáng hôm sau cảnh mở đầu Lina nghĩ "Cấp 4. Bốn luôn!…" → Fubuki nhắn 4 tin như người lạ, Lina chạm "Tớ tới liền!" → tới Glass Office, Lina nghĩ 2 câu → Fubuki chờ ở quầy cà phê suốt bước này (7:00–21:00), nói lời gặp lần đầu (đang mang dép đi biển `slides`/`zori` thì câu dép + "Lina nhìn xuống chân", không thì câu "đồ cuối tuần") → vào Crisp & Co., cô Ivy nói 4 câu → mua một món, Lina nghĩ → Fubuki nhắn 3 tin lời nhờ Linea → đăng bài mặc ≥ 2 món công sở (chạy trên hộp quà nhãn hàng có sẵn; hết hạn chưa đăng thì sáng nào Fubuki cũng nhắc lại) → sáng hôm sau mở tủ gửi đồ sảnh Glassway, Lina nghĩ 2 câu. Trước khi gặp Fubuki ở Đoạn 2, Fubuki không đi lại ngoài phố (lịch thường cần cờ đã quen); lời nhờ nhãn ngẫu nhiên chỉ chạy sau lời nhờ Linea. Việc giữ chỗ `c4Wip` đứng cuối nên Chapter 4 chưa xong, Lina ở cấp 4 tới phần 2; ván đã cấp 5 thì Chapter 4 tự xong. Dữ liệu `song/nhiem-vu.js` (c4Hi…c4Linea), chữ `song/chu-chapter-4.js` (tên việc, từng bước, câu Lina nghĩ lúc nhận việc là TẠM). Thưởng TẠM 30/50/60/60 xu. Máy kiểm thêm 11 ca ở `song/kiem-chuyen.mjs`, sửa ca Fubuki ở `kiem-gio.mjs`, `kiem-than.mjs`. Ảnh: thư mục dự án `fashionista/chapter-4-phan-1/`.
  - [x] **Phần 2 (08/12, nhánh `claude/project-thread-tqvr35`, chờ Clair duyệt ảnh): Đoạn 4–6.** Chuỗi nối sau lời nhờ Linea: vào Lumi Sparkle, chị Juno nói lần đầu (mặt Juno trong hộp thoại) → nhắn chị Juno xin ca (tin tuyển có sẵn) → ca đầu 13:00–17:00 là việc phụ, chạy song song với Shika; vào ca lần đầu chị Juno nói luật "quảng cáo là kể chuyện", tan ca Lina nghĩ "Sự thật được trang điểm". Shika đứng cạnh trạm xe buýt Glass Office kéo vali bạc trong lúc làm bước đó (như Sienna), áp phích Shika dán ở trạm từ cấp 4 (cả hai bản vẽ phố); chạm trạm/Shika thì Shika nói 4 câu → Lumi Runway đấu Shika (đề Du lịch có sẵn); thắng/thua có câu mới sau trận ("Skill issue"), thua thì hôm sau đấu lại. Đã đấu Shika + xong ca đầu thì ban ngày (8:00–18:00) Fubuki nhắn "Maison Pearl gật rồi" → câu Lina rủ Kai chờ sẵn trong khung chat Kai → tối 19:00–21:00 Kai chờ ở đài phun nước Glass Office (tối nào cũng chờ tới khi chụp) → chạm Kai hoặc đài phun nước: Lina mặc nguyên bộ Lantern Tide Gala **mượn** (giữ màu tóc), bảng ảnh riêng phông đêm + đèn lồng + đài phun nước, chọn dáng/biểu cảm như buổi chụp thường → Kai nói, Lina nghĩ (Lina vẫn mặc Gala ngoài phố) → trả bộ Gala, không vào kho (ván lưu lúc đang mượn vẫn ghi bộ cũ). Dữ liệu `song/nhiem-vu.js` (c4Juno…c4Pearl), chữ `song/chu-chapter-4.js` (tên việc, từng bước, câu Lina nghĩ lúc nhận việc, chữ quanh buổi chụp là TẠM), phông + bộ mượn `song/chup-pearl.js`. Thưởng TẠM 40/0+30/30/60/50/0+60 xu+follower. Máy kiểm thêm 19 ca ở `kiem-chuyen.mjs`, 1 ca ở `kiem-than.mjs`. Việc giữ chỗ `c4Wip` dời xuống sau Đoạn 6 (chờ phần 3). Ảnh: thư mục dự án `fashionista/chapter-4-phan-2/`.
  - [x] **Phần 3 (09/12, nhánh `claude/project-thread-dmx632`, chờ Clair duyệt ảnh): Đoạn 7–9, hết Chương 4.** Sáng hôm sau buổi chụp (từ 8:00) Fubuki gửi ảnh bản cuối (ảnh đã sửa kể bằng lời "[Ảnh] eo nhỏ lại…", chưa vẽ) → Lina chạm "…đây là tớ hả?" → Kai nhắn chen ở khung chat Kai (có thông báo) → Fubuki nhắn "chữ nhỏ" → Lina chọn A đăng / B từ chối / C đăng kèm "ảnh có chỉnh", người kia đáp như nháp. Được/mất TẠM (`C4_PICK` ở `song/chuyen.js`): A +600 xu +400 follower Kai −1 tim · B +100 xu Kai +1 Fubuki −1 · C +600 xu +100 follower, Maison Pearl không gửi lời nhờ nhãn hàng nữa (`brandFor` bỏ nhãn Pearl). Cờ `c4A`/`c4B`/`c4C`: lần tới nói chuyện thường Kai (A) / Fubuki (B) nói câu nhắc; nhánh C có bài người lạ ghim Innex hôm chọn + hôm sau. Tối hôm sau 19:00–22:00 (lỡ thì tối nào cũng được) Fubuki đứng ở sảnh Glassway → chạm sảnh hoặc Fubuki: Fubuki nói (câu thứ hai theo nhánh), vải rơi, máy mở riêng hôm nay + 1 Vé Ngọc Trai (`gachaLaunch`), bảng máy tự mở → quay 1 lượt banner Gala (lỡ quay tới 22:00 thì tối sau máy vẫn mở riêng cho lượt đầu) → đóng bảng thì Fubuki nói về mảnh + bảo hiểm, điện thoại cả sảnh rung, bài Ne.On (khung thoại tên Ne.On, ô logo N.O) ghim Innex tối đó + hôm sau → cùng tối Fubuki ngồi đài phun nước (19:00–24:00) → chạm Fubuki/đài: câu đầu theo nhánh + đoạn chung + Lina nghĩ "cái tên" → bảng "Hết Chapter 4" (nền khung cuối cảnh mở đầu C4) → đủ follower thì lên cấp 5 → sáng hôm sau thẻ chuyện đời thường đầu tiên (Spority). Chapter 4 cần thắng Shika (`CHAPTERS` n 4). Việc giữ chỗ `c4Wip` bỏ. Chưa làm: máy "chỉ đường từng bước" lúc quay lượt đầu (giờ Fubuki nói luật, dòng nhắc chỉ bước); Fubuki chưa có dáng ngồi/cởi giày ở đài phun nước. Câu TẠM: tên việc, câu Lina nghĩ, dòng báo được/mất, câu kể vải rơi, câu đầu bài người lạ. Máy kiểm thêm ca ở `kiem-chuyen.mjs` (cả 3 nhánh, từ tin nhắn tới hết chapter) và 1 ca ở `kiem-gio.mjs` (nhánh C bỏ Maison Pearl). Ảnh: thư mục dự án `fashionista/chapter-4-phan-3/`.
  - [x] ~~Phần 3: Đoạn 7–9 (ảnh bị sửa + lựa chọn A/B/C, đêm ra mắt máy gacha `gachaLaunch()` + bài Innex Ne.On, đài phun nước, bảng "Hết Chapter 4", thêm Chapter 4 vào `CHAPTERS`).~~ (trùng dòng trên; Clair ok 09/12)
- [ ] L.8 Thẻ chuyện đời thường nhóm **công việc** (nhãn hàng chê thiết kế, khách phàn nàn lúc làm ca, cơ hội việc bất ngờ). Claude nháp, Clair duyệt.

### Chapter 5 · Neon Y2K (cấp 5)

Gặp Roxy, vào Pixel Pop + Lumi Curl, xem đêm diễn theo chủ đề, áp phích Nova; Suri nhận Lina làm ca ở Lumi Curl; lần quay gacha đầu tiên.

- [x] C5.1 Viết nháp Chapter 5 (Clair duyệt hết 09/12): tên "Center Stage". Ne.On muốn lấy sân khấu TONIGHT làm nơi trình diễn Virtual Realm; cao trào Gala đấu Virtual Realm trên bảng xếp hạng, đêm đối đầu cả phố bình chọn, Lina chọn ai đứng giữa (A Lina / B nhường Nova / C kéo Roxy ra, cách nào cũng mất). Lookbook Virtual Realm dẫn Lina tới Lumi Curl học làm tóc. Người Ne.On: Vex. Bản đã chốt: `cot-truyen/nhap-chapter-5.md` (cuối file có chỗ cần sửa cho C5.3; cần 8.1 máy thường trước).
- [x] C5.2 Cảnh mở đầu Chapter 5 (09/12, Clair duyệt, đã gộp): `song/mo-dau-5.js` vẽ theo tờ 64–66 (`tham-khao/chapter-5/`, prompt ở `thiet-ke/prompt-fashionista-to-64-66-chapter-5.md`), chữ `song/chu-mo-dau-5.js`, nhạc riêng `dem` (pop Y2K về đêm). ~36 giây, 9 cảnh đêm: chữ NEON Y2K bật từng chữ rồi cả phố sáng · Roxy sau bàn DJ gõ micro · Momo đứng ghế treo dây kẹp bướm · chị Suri xoay ghế rồi tắt đèn Lumi Curl · Nova lướt patin dưới quả cầu disco · máy viên nang nhả viên · thợ dán áp phích Ne.On đè áp phích TONIGHT · Vex trên mái nhà với bảng Style Chart · xe buýt đêm dừng, Lina bước xuống, neon hắt hồng xanh. Tự chiếu sáng hôm sau lên cấp 5 (cờ `op5`), xem lại ở Menu. Dáng Vex `VEX_LOOK` ở `song/mo-dau-5.js` (C5.3 phần 2 đã dời sang `song/npc.js`). Phố có thêm áp phích Ne.On chỉ trong cảnh này. 09/12 Clair thấy Roxy, Suri lệch cỡ với nhà ngoài phố: khung Roxy, Momo, Suri, Nova vẽ cận theo cỡ người (Suri ở phòng trong Lumi Curl của game). Sửa kèm `hd.js`: áo hai màu (tint) giơ tay không còn lỗi.
- [ ] C5.3 Dựng chuỗi main quest Chapter 5, chia 3 phần như Chương 4, mỗi phần một phiên:
  - [x] **Phần 1 (09/12, Clair duyệt, đã gộp): Đoạn 1–3.** Sáng hôm sau cảnh mở đầu (cờ `op5`) Lina nghĩ "Cấp 5. Style Star…" → Innex ghim bảng Port Lumi Style Chart (#1 Virtual Realm, #2 Lantern Tide Gala, cách 86 phiếu; ghim tới hết Chương 5, số cố định) → Fubuki nhắn 4 tin (tin thứ tư theo nhánh Chương 4: B "người mẫu khác", còn lại "mặt cậu trên banner") → Roxy nhắn như người lạ ngay sau, Lina chạm "Còn là của cậu?" → tới Neon Y2K, Lina nghĩ 2 câu → gặp Roxy ở chỗ lịch có sẵn (chiều buồng chụp, chạng vạng xe đồ ăn, tối sân khấu), lời gặp lần đầu thay lời chào; Roxy không gửi tin chào số nữa → **màn LED chiếu lookbook Virtual Realm** (`song/lookbook-5.js`: người mẫu đội kính là Nova, mặc đủ set + tóc `vrTwin`, máy quay lại gần hai bím, vệt sáng tím chạy dọc; hiện thành một khung riêng vì sân khấu chưa có màn LED) → Lina nghĩ 3 câu, Roxy bảo qua Pixel Pop (mặc ≥ 2 món y2k thì câu khác) → vào Pixel Pop Momo nói 5 câu → mua một món, Momo nhắc máy viên nang → quay một lượt máy viên nang → Lina nghĩ "Tất. Momo nói đúng thiệt." hoặc "Bốc trúng secret." (có viên hiếm/rất hiếm) + "Lumi Curl nằm ngay phố này…". Việc giữ chỗ `c5Wip` đứng cuối nên Chương 5 chưa xong, Lina ở cấp 5 tới phần 2; ván đã cấp 6 thì tự xong. Dữ liệu `song/nhiem-vu.js` (c5Chart…c5Capsule), chữ `song/chu-chapter-5.js` (tên việc, từng bước, câu Lina nghĩ lúc nhận việc, chữ màn LED, dòng meta bảng xếp hạng là TẠM). Thưởng TẠM 30/50/60/50 xu. Máy kiểm thêm 19 ca + 1 ca cố ý sai ở `song/kiem-chuyen.mjs`. Chưa làm: máy chỉ đường từng bước lúc quay lượt đầu; ván đã quen Roxy trước Chương 5 vẫn nhận tin "người lạ".
  - [x] **Phần 2 (09/12, commit ở máy, chờ Clair duyệt): Đoạn 4–6.** Vào Lumi Curl chị Suri nói 5 câu (lần đầu có lời riêng; mặt Suri trong hộp thoại) → nhắn chị Suri xin ca (tin tuyển có sẵn từ cấp 5) → ca đầu 14:00–18:00 là việc phụ chạy song song: đầu ca chị Suri nói luật "khách là ngôi sao" (một lần), tan ca chị Suri nói + Lina nghĩ "bắt đầu từ cái tóc" → Nova: giờ Runway mở (9–20h) đứng ở sảnh dưới áp phích của mình, tối có đêm diễn (thứ Tư, Sáu, Bảy 20–23h) lướt patin trước máy bán nước cạnh sân khấu Neon; kim cương chỉ đường theo giờ; chạm Nova thì Nova thách đấu → Lumi Runway đấu Nova (đề Ngày hội thể thao, như đang có) → thắng: câu có sẵn + Nova kể mình là gương mặt Virtual Realm, Lina nghĩ "(Nova lướt đi…)"; thua: "Váy không biết đua" + Lina nghĩ, việc vẫn qua, hôm sau có việc phụ đấu lại tới khi thắng → thắng Nova + xong ca đầu thì Roxy nhắn 4 tin (Lina không cần đáp) → từ tối hôm sau 20:00–23:00 (lỡ thì tối nào cũng được) Vex đứng giữa sân khấu, Fubuki đứng dưới mé trái, Roxy ở bàn DJ theo lịch; chạm sân khấu hoặc Roxy là cảnh thử âm thanh (15 câu, có "Chưa đủ wow"); chạm sân khấu tối hôm nhận tin thì Lina nhắc "tối mai". `VEX_LOOK` + lọn tóc xanh (`vexStreak`) dời sang `song/npc.js` (cảnh mở đầu dùng chung, hình y như cũ); Vex có mặt trong hộp thoại, chưa có tim, lịch. `c5Wip` dời xuống cuối nên Lina vẫn ở cấp 5 tới phần 3. Dữ liệu `song/nhiem-vu.js` (c5Curl, c5Shift, c5Nova, c5Duel, c5Rematch, c5Sound), tin Roxy `c5Sound` ở `song/chuyen.js`, chữ `song/chu-chapter-5.js` (tên việc, từng bước, câu nghĩ lúc nhận việc, 2 câu báo giờ thử âm thanh, câu kể "Fubuki tới…" là TẠM). Thưởng TẠM 40/0/30/60/50/60 xu. Máy kiểm thêm 25 ca + 1 ca cố ý sai ở `song/kiem-chuyen.mjs`. Chưa làm: Nova trong danh bạ (để Đoạn 7 như bản nháp); ván thắng Nova trước Chương 5 mà thua trận trong truyện thì Roxy vẫn nhắn "cậu gặp Nova rồi"; khi Lina đứng sát sân khấu, đầu Vex có lúc nằm dưới dòng nhắc việc góc trái (như Lina lúc diễn).
  - [ ] Phần 3: Đoạn 7–9 (ba việc chuẩn bị, banner Virtual Realm, Lina tự làm tóc, đêm đối đầu A/B/C, xe đồ ăn, tin Fashion Week, bảng Hết Chapter 5, thêm Chapter 5 vào `CHAPTERS`).
- [ ] L.9 Thẻ chuyện đời thường nhóm **Innex**: tin đồn quanh Nova / Roxy, lựa chọn "đứng về phía ai" lớn đầu tiên (lên tiếng, im lặng, đính chính). Claude nháp, Clair duyệt.
- [x] 8.1 Máy gacha trên phố Neon Y2K: máy quay thường quanh năm, ra đồ trong kho 514 món theo tỉ lệ thường / hiếm / rất hiếm; hiệu ứng viên nang mở ra. **(09/12, PR 200 đã gộp; chi tiết ở `VIEC-TREO.md`. Clair chốt: máy thường sẽ có banner mùa của 4 set theo mùa.)**

### Chapter 6 · Fashion Week (cấp 6)

Dẫn vào Port Lumi Fashion Week (đã có, PR #133): trận cuối với 5 người mạnh nhất, cảnh kết, rồi chơi tiếp mãi (Phần 5, cày dài). **Chapter 6 không phải hết game:** khép một chặng (cả Port Lumi biết tên Lina) và kết mở, có một "móc" (lời mời từ ngoài Port Lumi hoặc hé lộ khu mới) để Chapter 7 nối tiếp.

- [x] C6.1 Viết nháp Chapter 6 (Clair duyệt hết 09/12): tên "Signature". Suất nhà thiết kế mới ở Fashion Week, Lina diễn bằng set mới "Port Lumi" 6 món chỉ may mới có (bản vẽ xin từ năm khu + đầm Hải Đăng; cần tờ ChatGPT + phiên vẽ tay), Rose là người bảo lãnh, vòng truyện Sienna → Shika → Bella, váy Bella rách (A khâu / B mặc kệ / C đưa cổ ren), móc Chương 7 thư bên kia biển + vé phà. Bản đã chốt: `cot-truyen/nhap-chapter-6.md`.
- [ ] C6.2 Cảnh mở đầu + cảnh kết Chapter 6
- [ ] C6.3 Dựng chuỗi main quest Chapter 6

### Hệ thống chung (không gắn chapter, mở sau Chapter 1)

Làm xen vào lúc nào cũng được sau Chapter 1. Banner gacha set đi cùng sự kiện, nên 8.2 cần 8.1 (Chapter 5) và 7.1 xong trước.

- [ ] 6.1 Tab Thành tựu trong Trang cá nhân, khoảng 40 thành tựu chia 5 nhóm: Sưu tập (đủ bộ, đủ style, đủ ô), Thời trang (thắng đối thủ, sao chụp ảnh, đêm diễn), Cuộc sống (Maple House, thử hết thực đơn, trang trí), Bạn bè (thân thiết NPC), Làm thêm (cấp việc từng tiệm).
- [ ] 6.2 Thưởng + danh hiệu: chọn một danh hiệu hiện dưới tên Lina ở Trang cá nhân và trên bài Innex.
- [ ] 7.1 Khung sự kiện theo lịch trong game: sự kiện kéo dài 3–4 ngày, banner trên Innex, nhiệm vụ sự kiện riêng.
- [ ] 7.2 Sự kiện đầu tiên gắn vào một lễ đã có trên lịch (ví dụ Halloween: Runway đề hoá trang, đòi món Dreamy).
- [x] 7.3 Set giới hạn mới: mỗi set một tờ ChatGPT → Claude vẽ lại bằng code, mỗi set một phiên. (08/12, PR chờ Clair gộp) Cả 8 set vẽ tay từng điểm ảnh trong một PR: Lunar Blossom, Sunny Splash, Midnight Candy, Starry Holly, Fairy Garden, Mermaid Lagoon, Autumn Forest, Snow Princess (tờ 29–36), mỗi set 9 món, nằm cuối mỗi ô trong tủ, mỗi món có trường `set`. Cách vẽ: lưới chữ trên dáng Lina (`do/pixel.js`), tự giãn theo NPC cao thấp, đi bộ, tư thế; món cầm tay có dáng tay giơ lên ngực khi đứng yên. File: `do/set/<tên-set>.js`, danh sách ở `do/set/index.js`. Chưa làm: banner sự kiện + icon set trên tờ (để 8.2), hình món cho rương/đấu giá/gacha (`icon/hinh/<ô>/<mã>.png`), chưa gắn món vào sự kiện/cách nhận (7.1, 7.2, 8.2).
- [ ] 7.4 Sự kiện quay lại năm sau, kèm vài món mới.
- [ ] 8.2 Banner set sự kiện (Đợt 7) trên cùng máy, chỉ mở khi có sự kiện.
- [ ] 8.3 Mảnh từ món trùng + bảng đổi mảnh.
- [ ] 5.6 Gắn món vào thành tựu (Đợt 6, ví dụ "thử hết thực đơn").
- [ ] L.10 **Kệ kỷ niệm trong phòng trưng bày** (sau 6.1): cúp mỗi đối thủ đã thắng, cúp vô địch Fashion Week, bìa LUMI khi Lina thắng, bảng thành tựu; 3 ma-nơ-canh chọn được look bất kỳ trong tủ look (thay vì 3 look đầu). Cần một tờ ChatGPT. Không kéo thả đồ.
- [ ] Thêm thẻ chuyện đời thường các nhóm quan hệ, tiền bạc, thị trấn (tiệm nghỉ một ngày, lễ hội nhỏ…), rải theo chapter, mỗi lần vài thẻ. Claude nháp, Clair duyệt.
- [ ] 7.3 kèm: 1–2 trong 8 set giới hạn là **set chỉ may mới có** (cần bản vẽ từ sự kiện hoặc thành tựu, thêm mã vào `SEW_LIMITED`).

---

## Phần 4. Phương án đã chốt của từng hệ thống

Chỉ để tra khi làm; việc cần làm nằm ở Phần 3.

### Đợt 4. Nhiệm vụ thay hướng dẫn

Ý Clair (07/12): bỏ kiểu hướng dẫn khô khan. NPC nói chuyện rồi giao nhiệm vụ. Mỗi ngày 1–2 nhiệm vụ ngày (daily quest). Lên cấp thì có vài nhiệm vụ chính (main quest) của cấp đó, thay cho đoạn giới thiệu: khu mới mở thì main quest dẫn Lina tới khu đó, vào tiệm này tiệm kia, gặp NPC này NPC kia, thay vì ghi chữ "chỗ này để làm gì, có gì". Fashionista chưa có hướng dẫn chơi lần đầu, nên main quest cấp 1 chính là phần hướng dẫn của game.

- Đã làm 4.1 Khung nhiệm vụ: sổ nhiệm vụ (trong điện thoại hoặc Menu), thoại NPC giao việc, dấu chỉ đường trên phố và bản đồ, báo xong + nhận thưởng; ván cũ không bị mất gì. (PR #142, 07/12: app Nhiệm vụ, dòng nhắc góc trên trái, Lina tự nghĩ trong mây suy nghĩ, kim cương chỉ chỗ + mũi tên mép màn + ghim bản đồ, tờ giấy đóng dấu khi xong. Có một chuỗi mẫu "Chào Port Lumi" để thử, 4.2 thay bằng chuỗi thật.)
- Đã làm 4.2 Main quest cấp 1, làm phần hướng dẫn: Mira đón Lina, dẫn qua tủ đồ, phố chính, Lumi Boutique, gặp Rose và Kai, buổi chụp đầu, đăng bài đầu. (PR #143, 07/12: thay chuỗi mẫu "Chào Port Lumi" bằng 4 việc nối nhau: Ngày đầu ở Port Lumi (Mira gõ cửa đứng trong căn hộ, chào, dặn chọn đồ trong tủ, ra phố) → Lumi Boutique (chào Madame Rose, lục một kệ) → Cười lên nào! (chào Kai, buổi chụp đầu) → Bài đăng đầu tiên. Ván mới thì Lina tự nghĩ luôn việc đầu, xong việc nào Lina nghĩ tiếp việc sau. Rose, Kai nói lời riêng ở bước gặp. Thưởng số tạm: 50 xu + 20 fl · 100 + 30 · 100 + 40 · 200 + 60, cả chuỗi chưa đủ lên cấp 2.)
- **Đã chốt (Clair 07/12):**
  - **Người giao việc là chính Lina**, không phải NPC: nút Nhiệm vụ, Lina tự nói suy nghĩ của mình rồi việc hiện ra. Ví dụ: "Hmm, chuyển đến Port Lumi rồi, ở đây đẹp thật, mình nên đi dạo chút nhỉ", "Mình muốn làm quen với ai đó ở đây". Dùng cho cả nhiệm vụ ngày lẫn main quest.
  - **Sổ nhiệm vụ:** app Nhiệm vụ trong điện thoại + một dòng nhỏ ở góc màn hình nhắc bước main quest đang làm, có mũi tên chỉ đường.
  - **Thưởng nhiệm vụ ngày:** xu + follower, thỉnh thoảng thêm vải hoặc một món của quán cà phê (Đợt 5). Điểm đổi vé gacha để Đợt 8 tính.
  - **Chuỗi:** đếm tổng, cứ đủ 7 ngày làm xong nhiệm vụ ngày (không cần liền nhau) thì nhận một quà lớn.
  - **Chapter theo cấp (Clair 07/12):** mỗi cấp là một chapter, main quest của cấp đó là các đoạn truyện của chapter. Làm cấp mới thì viết chapter mới.
    - Cốt truyện chung: Lina vừa tốt nghiệp ngành thời trang, tới Port Lumi (giữ tên Port Lumi) để dùng những gì đã học, gây dựng tên tuổi và tận hưởng cuộc sống đẹp ở đây.
    - Mở đầu mỗi chapter là **cảnh pixel động chiếm cả màn hình** (Clair chọn cách A, đã gạt cách B tranh tĩnh). Chapter 1: xe tải chạy trên đường ven biển chở Lina tới Port Lumi, cảnh trôi qua, vài dòng chữ kể chuyện, rồi tấm bảng "Chapter 1: …". Mỗi cảnh mở đầu một phiên vẽ.
    - **Claude viết nháp** cốt truyện và thoại từng chapter, Clair duyệt hoặc sửa ít hay sửa hết, chốt rồi mới đưa vào game.
    - Bản tiếng Anh nói bình thường. Bản tiếng Việt cho nhân vật nói lóng cho sinh động, lấy từ `kho-tieng-long.md` (repo `tools`) và theo luật ở đó: mỗi cảnh một hai câu, chỉ nhân vật hợp mới nói (Mira, Kai được; Madame Rose gần như không), không đưa lóng vào lời kể.
    - Chapter 1 dựng trên 4 việc của 4.2 (PR #143): giữ phần chạy, thêm cảnh mở đầu, viết lại thoại theo cốt truyện. Việc từng chapter: Phần 3.
  - **Ván cũ:** ván của Clair chỉ để thử, sau này chơi lại từ đầu nên không cần tính. Cho người khác đã chơi trước khi có tính năng: main quest các cấp đã qua tự xong + quà bù gộp một lần (**Clair chọn 07/12**; đã làm ở 4.1).

### Đợt 5. Lina làm khách ở quán cà phê: món ăn uống + buff

Ý Clair (07/12): quán bán cà phê, trà sữa, bánh. Món mua về dùng để làm nhiệm vụ, tặng NPC cho thân hơn, hoàn thành thành tựu, hoặc có buff trong ngày, ví dụ Lina đi nhanh hơn (hiện Lina đi bộ khá chậm; đồng hồ vẫn chạy như cũ, chỉ hôm nào uống món đó thì Lina đi nhanh hơn chút tới hết ngày).

- **Đã chốt (Clair 07/12):**
  - **Thực đơn:** 7 món có sẵn của Lumis Café (espresso, latte, cà phê đá, sô-cô-la nóng, trà sữa, croissant, bánh kem) + 3 món mới = 10 món. Mỗi mùa thêm 1 món riêng.
  - **Buff:** đi nhanh hơn · lục giá ít tốn giờ hơn · đăng bài thêm follower · nhận được 2 ca làm thêm trong ngày thay vì 1 (tối đa 2 ca; Clair xác nhận 07/12). Tối đa 2 buff khác loại cùng lúc, hết lúc đi ngủ. Bỏ buff tim NPC (thân thiết đổi cơ chế, xem 5.3) và buff may.
  - **Để dành:** mang về túi, dùng lúc nào cũng được, nhưng để quá 3 ngày trong game thì hỏng (Clair xác nhận 07/12).
  - **Quầy ở khu khác:** có (5.5), mỗi quầy buff riêng.
  - **Tặng NPC:** mỗi NPC thích 2–3 món; tặng đúng món được nhiều thân thiết, món khác được ít; mỗi ngày tặng mỗi người 1 lần.
  - Còn để lúc làm: tên 3 món mới, món theo mùa, món nào buff gì, giá; cụ thể độ thân thiết mới tính ra sao, mốc thân thiết mở gì.

### Đợt 6. Thành tựu

- **Đã chốt (Clair 07/12):**
  - Chỗ xem: tab trong Trang cá nhân.
  - Thưởng: thành tựu thường cho xu + follower; thành tựu lớn cho bản vẽ món rất hiếm, đồ hiếm, hoặc món nội thất chỉ thành tựu mới có.
  - Danh hiệu: thành tựu lớn mở danh hiệu (ví dụ "Coffee Addict", "Runway Queen"), chỉ để khoe, không cộng chỉ số.
  - Bậc đồng / bạc / vàng (ví dụ mua 10 / 50 / 200 món).
  - Đợt đầu khoảng 40 thành tựu, 5 nhóm như 6.1.
  - Có vài thành tựu ẩn (hiện "???" tới khi đạt), ví dụ ngủ quên lỡ ca, mặc toàn đồ một màu, uống 3 ly cà phê trong một ngày.
  - Còn để lúc làm: danh sách 40 thành tựu và tên danh hiệu (Claude soạn, Clair duyệt).

### Đợt 7. Hệ thống sự kiện + set đồ giới hạn theo chủ đề

Ý Clair (07/12): game có sự kiện đều đặn, kèm vài set đồ giới hạn theo chủ đề để dành cho sự kiện. Đã có sẵn: 4 lễ trên lịch (Tết, Beach Day, Halloween, Giáng sinh) mới chỉ có lời chào; 85 món giới hạn (fantasy, theo mùa, Halloween); tag Dreamy để sự kiện đòi "ít nhất x món Dreamy".

- **Đã chốt (Clair 07/12):**
  - Chạy theo **ngày trong game**, mỗi sự kiện 3–4 ngày quanh lễ trên lịch.
  - **8 sự kiện mỗi năm game** (28 ngày): 4 lễ (Tết, Beach Day, Halloween, Giáng sinh) + mỗi mùa thêm 1 sự kiện nhỏ.
  - **Không có điểm sự kiện, thay bằng vé quay**: làm nhiệm vụ sự kiện, làm việc thường (đăng bài, Runway, chụp ảnh) mà mặc đồ hợp chủ đề hoặc đồ Dreamy thì được vé quay. Vé dùng để quay **banner gacha của set sự kiện**, ra món theo tỉ lệ hiếm (nối thẳng sang Đợt 8).
  - Lỡ sự kiện: năm sau trong game quay lại, set cũ vẫn kiếm được, có thêm vài món mới.
  - Set đầu: 4 set theo lễ + 4 set theo mùa (gợi ý Fairy Garden xuân, Mermaid hè, Autumn Forest thu, Snow Princess đông; tên và chủ đề cụ thể chốt lúc vẽ).
  - Mỗi set 8–10 món đủ một bộ từ đầu tới chân; món đã có trong 85 món giới hạn thì gom vào set.

### Đợt 8. Gacha đồ

- **Đã chốt (Clair 07/12):**
  - Có **máy quay thường quanh năm** + banner set khi có sự kiện.
  - **Giá vé đắt hơn giá đồ thường ở tiệm** (đồ thường 40 xu): quay ra hiếm / rất hiếm thì lời, ra đồ thường thì thấy lỗ, cho vui. Claude đề xuất 80 xu/vé.
  - Vé có từ nhiệm vụ ngày, quà chuỗi 7 ngày, thành tựu, việc trong sự kiện, và **mua bằng xu, tối đa 2 vé mỗi ngày**.
  - Bảo hiểm: quay 10 lần chắc ra ít nhất 1 món hiếm; trên một banner, 40 lần chắc ra món đỉnh của set.
  - Món trùng đổi thành **mảnh**, gom đủ đổi món còn thiếu trong set.
  - **Mỗi sáng 1 lượt miễn phí** ở máy thường.
  - **Máy đặt trên phố Neon Y2K** (vẽ thêm vào phố, chạm để quay).
  - Còn để lúc làm: tỉ lệ cụ thể, số mảnh đổi một món.
  - Máy **chỉ có ở Neon Y2K** (Clair 07/12): trước cấp 5 chưa quay được, kể cả lượt miễn phí; vé kiếm trước đó cứ để dành.

### Đời sống: nhà, vườn, sạp vải, NPC, chuyện đời thường (Clair chốt 07/12, Phương án B)

Ý Clair (07/12): Fashionista là game "đời sống + sự nghiệp" (Fashion Life Drama), Port Lumi phải như một thị trấn sống, có lúc căng thẳng và bất ngờ, không chỉ sưu tập đồ và đấu. Claude soát repo trước khi chốt: Maple House, phòng may, phòng trưng bày ảnh, 3 ma-nơ-canh, khu vườn để ngắm **đã có** từ 05–06/12 (Mốc 6, PR #46, #52, #57), nên chỉ nối thêm, không làm lại.

- **Đã chốt (Clair 07/12):**
  - **Phạm vi:** Phương án B (Cân bằng). Hai nền làm một lần, dùng chung: **túi đồ** (L.3) và **cờ + điều kiện** (L.1).
  - **Nhà:** giá **4.500 xu** (trước là 1.500). Mua lúc nào cũng được, không khoá theo chapter. **Madame Rose** là người nhắc chuyện mua nhà trong truyện (Chapter 2). Có dòng để dành trong app Nhiệm vụ.
  - **Vườn hoa:** hạt bán ở **Lumi Home**; có nhà là trồng được. **Bỏ nông trại** (vườn hoa thay chỗ đó).
  - **Sạp vải** ở Vintage Market, bán vải màu hiếm + bản vẽ.
  - **Chuyện đời thường được phép làm mất gì đó** (follower, thân thiết, xu…), **không có cách an toàn**, không có đáp án luôn đúng.
  - Kèm phương án B (Clair chọn cả gói): lựa chọn chỉ đổi số và bật cờ, mỗi cờ chỉ được nhắc lại ở 1–2 câu hoặc chuyện sau; **truyện chính không tách nhánh**. Tối đa một chuyện mỗi 2–3 ngày game, không chen lúc đang làm ca hay đang đấu. Đầu tiên khoảng 15–20 thẻ, 5 nhóm: quan hệ, tiền bạc, công việc, thị trấn, Innex.
  - NPC: dữ liệu ghi sẵn (cờ, câu theo điều kiện, ngày đặc biệt, quan hệ giữa NPC ghi sẵn). Không làm NPC tự quyết, không có điểm quan hệ giữa NPC tự đổi.
  - Phòng may không làm lại; nét riêng của nó là set chỉ may mới có (7.3).
  - Chưa làm, ghi vào ý cho các bản cập nhật (Phần 6): thời tiết, chuỗi drama nhiều bước có nhánh lâu dài.
  - Còn để lúc làm: ai đứng sạp vải, giá hạt và hoa, loại hoa, danh sách thẻ, tên cờ.

### Mở khoá: truyện giới thiệu, hành động hoặc cấp thì mở (Clair chốt 07/12)

- Đã mở thì không khoá lại. Không việc đời sống nào bắt buộc để xong chapter: main quest được gợi ý mua nhà, trồng hoa, nhưng không được đòi.
- **Mở theo cấp (= chapter):** khu phố, tiệm trong khu, việc làm thêm, đối thủ khu, máy gacha (cấp 5), Fashion Week (cấp 6). Lên cấp cần xong chapter + đủ follower.
- **Mở theo hành động:** Maple House (đủ 4.500 xu) → phòng may, phòng trưng bày, vườn hoa (cần hạt ở Lumi Home). Túi đồ mở khi mua món đầu tiên.
- **Mở sau Chapter 1, rồi luôn có:** nhiệm vụ ngày, chuyện đời thường (thẻ từng nhóm có thể đòi cấp), thành tựu, sự kiện theo lịch.
- **Sau Chapter 6:** mọi thứ vẫn chơi tiếp; Phần 5 (cày dài) và Phần 6 (chapter 7, 8… theo khu mới) nối vào.

---

## Phần 5. Cày dài hạn sau Chapter 6 (Đợt 9)

Ý Clair (07/12): muốn game chơi dài, cày cuốc được.

- [ ] 9.1 Mùa giải: mỗi năm game làm lại bảng xếp hạng Runway.
- [ ] 9.2 Đối thủ lên cấp tiếp sau cảnh kết; năm nào trong game cũng có Fashion Week, đối thủ mạnh hơn, quà mới.
- [ ] 9.3 Sổ sưu tập theo style và theo set, đủ nhóm có quà; phần trăm kho hiện ở Trang cá nhân.
- [ ] 9.4 Cho máy chạy thử 60–90 ngày game, chỉnh lại xu, follower, giá để lúc nào cũng còn mục tiêu.
- **Đã chốt (Clair 07/12):** mùa giải Runway · đối thủ lên cấp + Fashion Week hằng năm · sổ sưu tập · cân số bằng chạy thử máy. ~~Nông trại dời sang Đợt 10~~ (07/12 Clair bỏ nông trại, thay bằng vườn hoa L.7). Cách tính mùa giải, quà mùa: chốt lúc làm.

## Phần 6. Các bản cập nhật (Đợt 10 trở đi), mỗi khu mới là Chapter 7, 8…

Clair 07/12: game cập nhật dần như game phát hành thật, mỗi bản thêm đồ, thêm tính năng, thêm sự kiện limited. Danh sách ý để chọn cho từng bản (Clair nghĩ thêm thì ghi vào đây):

- ~~Nông trại (lấy từ Sunny Farm), làm cùng một khu ngoại ô mới trên bản đồ~~ (Clair bỏ 07/12, có vườn hoa L.7 thay)
- [ ] Thời tiết (ngày mưa đổi giờ giấc NPC và trend) (ý từ buổi bàn đời sống 07/12, chưa chốt)
- [ ] Chuỗi drama nhiều bước, có nhánh nhớ lâu (ý từ buổi bàn đời sống 07/12, chưa chốt)
- [ ] Bán bánh kem
- [ ] Nấu ăn
- [ ] Nhảy
- [ ] Mở đảo mới
- [ ] Thành phố mới
- [ ] Thêm đồ vào kho, set limited mới theo sự kiện Clair nghĩ ra
- Mỗi bản: bàn và chốt lúc làm, theo khuôn khu mới của Đợt 3 (phố, tiệm, NPC, đối thủ, trò riêng). Bản nào mở khu mới thì thêm một cấp và một chapter mới (nháp → cảnh mở đầu → chuỗi main quest).

---

## Ghi lại để sau (chưa xếp đợt)

- Đồ giới hạn bộ nào may được (Clair quyết từng bộ, thêm vào `SEW_LIMITED`).
