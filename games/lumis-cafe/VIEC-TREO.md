# Lumis Café · việc treo

## Đang treo
- **Vẽ lại quán theo luật vẽ chung** (Clair đồng ý 06/12, đủ 3 tờ tham khảo trong `tham-khao/`). Luật: `thiet-ke/luat-ve-chung.md`; ghi chú từng tờ: cuối `thiet-ke/prompt-lumis-cafe.md`. Mỗi dòng một phiên:
  - [x] Tờ 1 `1-canh-quan.png` (xong 06/12): tường sọc, ốp chân tường, sàn gỗ, kệ hũ cà phê + cây, khung bảng menu, đèn thả, cửa sổ, cửa + chuông + biển OPEN, quầy sọc hồng + tủ kính (`drawRoom`, `drawCounter` trong quan.js). Bảng menu vẫn vẽ món và giá xu thật, không lấy chữ "50k".
  - [x] Tờ 2 `2-do-pha-che.png` (xong 06/12): máy pha (cả lúc rót), bình sữa, xô đá, hộp trà, hộp cacao, cốc sứ trống, chồng ly nhựa, thùng rác, khay (`drawStations`). Bánh trong tủ vẫn là croissant + bánh kem dâu, vẽ lại ở tờ 3 cùng các món.
  - [x] Tờ 3 `3-mon.png` (xong 06/12): 7 món đang bán + các bước pha (ve-mon.js, khung 24 × 28 giữ nguyên).
  - Giữ nguyên bố cục, chỗ chạm (`SPOTS`) và cỡ khung; chỉ đổi hình. Món dư trong ảnh (máy xay, lọ tip, chuông quầy, biển CLOSED, Iced Latte, cookie, muffin) chưa đưa vào game, Clair chốt sau.
- Mốc 2 đã gộp (PR #60). Giá mở món (80 / 120 / 160 xu) và giá bán là tớ tự đặt, Clair chỉnh được.
- Góc "Nâng cấp & trang trí": món, giá, cấp mở là số tạm tớ đặt (chỉnh ở `goc.js`), chờ Clair duyệt. Icon nâng cấp 16 × 16 tớ tự vẽ (`icon.js`), Clair muốn vẽ lại theo tờ ChatGPT thì nói.
- Các mốc sau (tớ đề xuất, Clair chưa chốt):
  - Mốc 4: khách quen có tên và tim (Lina, Kai, Madame Rose ghé quán).

## Bàn giao gần nhất
- 06/12/2026: Thêm "chế độ ca" cho ca làm thêm của Lina bên Fashionista (3.3c PR 2). Mở `index.html?shift=1&served=..&n=..&lang=..&lina=..`: Lina đứng quầy thay Mira (mặc đồng phục + tạp dề), món theo cấp việc Lina (`shiftOwned` ở ca.js), không đọc/ghi ván quán, ẩn Menu/mở món/góc trang trí, xong khách cuối thì `postMessage` kết quả { served, sales, tips } về Fashionista. Chơi riêng vẫn như cũ. Máy kiểm 61 đạt. Thử nhanh có thêm `window.__auto()` (chỉ khi `?speed=`) giao món đúng cho khách đầu hàng.
- 06/12/2026: Thêm góc "Nâng cấp & trang trí" (Clair duyệt: mỗi game làm thêm một góc, theo mẫu Lumi Curl/Boutique/Sparkle, dùng chung `games/chung/goc-tiem*.js`). Thay cho "Mốc 3: trang trí quán".
  - Nút xanh "Nâng cấp & trang trí" ở màn mở cửa, cạnh "Mở món mới". Màn toàn cảnh: trái là quán có Mira, chọn món thấy ngay; phải là sổ Trang trí / Nâng cấp. Cấp ở đây là cấp quán (`ca.js`).
  - Trang trí 6 chỗ: tường (sọc hồng 120, tim bạc hà 150, sao tím 250 cấp 2), sàn (caro hồng 180, gạch bông 300 cấp 2), đèn (cầu kính 120, tách sứ 180, dây đèn nhỏ 400 cấp 3), mặt quầy (sọc bạc hà 120, sọc tím 150, ốp gỗ 250 cấp 2), hoa cửa sổ (hướng dương 60, tulip 90, dâu tây 200 cấp 2), thảm chỗ khách xếp hàng (tim hồng 90, sọc vàng 140, bầu dục bạc hà 220 cấp 2). Đồ mặc định vẽ y hệt quán cũ (đã so từng điểm ảnh).
  - Nâng cấp (có tác dụng thật): máy pha mới 200 (rót nhanh gấp đôi, máy có thanh đồng), hũ tip to 250 (tip gấp đôi, hũ đặt trên quầy), ghế chờ êm 400 cấp 2 (khách chờ thêm 10 giây mỗi mốc mới bớt tip, ghế dưới cửa sổ), cốc in logo 600 cấp 3 (+3 xu mỗi món, có dòng riêng ở tổng kết). Phép tính ở `goc.js`, không đụng `ca.js` (Fashionista sẽ dùng ca.js cho ca làm thêm).
  - Ván thêm trường `corner` (vẫn v2), đi theo file sao lưu; ván cũ vẫn chạy. Máy kiểm 57 đạt (thêm 14 ca, có ca cố ý sai). Chơi thử một ca cấp 3 đủ 4 nâng cấp: 10 khách, 223 xu. Ảnh: thư mục dự án `lumis-cafe/goc-tiem/`.
  - Vẽ đồ trang trí ở `quan.js` (`BASE_DECOR`, `wallPaint`, `floorPaint`, `rugPaint`, `lamps`, `windowFlowers`, `bench`, `tipJar`); `drawRoom(g, menu, decor, ups)`, `drawCounter(g, owned, decor)`, `drawStations(..., owned, ups)`.
- 06/12/2026: Bỏ ca tính giờ, đổi sang số khách mỗi ngày như Lumi Boutique (Clair chốt: cấp 1 = 6 khách, +2 mỗi cấp, tối đa 14 ở cấp 5). Cấp tính theo tổng khách đã phục vụ, mốc tạm 0 / 20 / 50 / 90 / 140 (`LEVELS` trong ca.js), nên ván cũ vào là có cấp ngay, không lên ván. Góc trên bỏ đồng hồ, hiện "Ngày n · Khách a/b"; màn mở cửa nói cấp và số khách hôm nay; tổng kết báo lên cấp; Menu thêm cấp. Tip vẫn bớt theo giây khách chờ. Khách tới cách 9–16 giây, hàng tối đa 3, quầy trống thì khách kế tới trong 3 giây. Phần ca làm (cấp, khách tới) nằm riêng ở `ca.js`, không vẽ, không đọc ván, để Fashionista dùng lại cho ca làm thêm của Lina. Máy kiểm 43 đạt (2 ca cố ý sai). Ảnh: thư mục dự án `lumis-cafe/khach-moi-ngay/`.
- 06/12/2026: Vẽ lại tờ 3 xong, đủ cả 3 tờ. Cốc sứ dải hồng có tim, quai tròn có lỗ, đĩa lót; nhìn thấy mặt nước trong cốc: espresso có vành crema vàng, latte có tim sữa, socola nóng có kem tươi xoáy và cốm hồng; khói hai sợi lượn màu hồng xám (thấy được cả trên bảng menu xanh lẫn bong bóng trắng). Ly đá: thân nhựa trong viền xanh tím, nắp vòm, ống hút hồng nghiêng, đá viên trắng nổi trên mặt (chưa có nước thì đá chất dưới đáy), trân châu to dưới đáy trà sữa, tim hồng trên ly có cà phê, giọt nước bên ngoài khi có đá. Bánh: croissant múi cong hai đầu, lát bánh kem dâu có lớp kem + dâu cắt và quả dâu trên chóp, đĩa kem vành hồng. Món cũng hiện đúng ở bảng menu, bong bóng khách, tủ kính. Vị trí, `SPOTS`, cỡ khung không đổi; máy kiểm 38 đạt. Ảnh trước/sau: thư mục dự án `lumis-cafe/to-3/`.
- 06/12/2026: Vẽ lại tờ 2 xong (đồ trên quầy trong quan.js). Máy espresso hồng có nóc thép, mặt kem hai đồng hồ + đèn tim, hốc đặt cốc, đầu pha thép tay cầm gỗ, khay hứng có lưới; lúc rót có hai dòng cà phê và hơi nước lượn. Cốc sứ dải hồng có tim trên đĩa, chồng 3 ly nhựa trong, bình sữa thủy tinh nắp xanh nhãn mặt bò, xô đá thép có bông tuyết, hộp thiếc trà (xanh lá, hình lá) và cacao (nâu, hình hạt) trên kệ gỗ có giá đỡ, thùng rác nắp lật, khay gỗ có thành. Hàm `shape` (vẽ theo hàng, tự viền và tô khối) và `spr` (vẽ bằng chữ) dùng lại được cho tờ 3. Vị trí, `SPOTS` không đổi. Ảnh: thư mục dự án `lumis-cafe/to-2/`.
- 06/12/2026: Vẽ lại tờ 1 xong (`drawRoom`, `drawCounter`, tủ kính trong quan.js). Tường sọc dọc kem/vàng bơ, dầm trần gỗ, ốp chân tường bạc hà có ván dọc, sàn gỗ mật ong so le có vân, kệ 3 hũ (hạt cà phê, lá trà, đường viên) + chậu cây dây leo, bảng phấn khung gỗ (tim, gạch chân lượn sóng, giá có đồng xu nhỏ), đèn thả hồng, cửa sổ nhìn ra phố (mái hiên sọc, cột đèn, hộp hoa), cửa vòm có kính, chuông đồng, biển OPEN treo dây, quầy sọc hồng kem + mặt gỗ, tủ kính khung bo. Bảng màu 6 sắc `P` và hàm `block`/`archBlock`/`shade` ở đầu phần căn quán, tờ 2 dùng lại được. Bố cục, `SPOTS`, cỡ khung không đổi. Đồ trên quầy (máy pha, bình sữa, kệ hộp trà/cacao…) vẫn nét cũ, chờ tờ 2. Ảnh: thư mục dự án `lumis-cafe/to-1/`.
- 06/12/2026: Mốc 2 xong. Nút "Mở món mới" ở màn trước giờ mở cửa: Socola nóng (cốc + cacao + sữa, 80 xu), Trà sữa (ly đá + trà + sữa + đá, có trân châu, 120 xu), Tủ bánh (croissant + bánh kem dâu, chạm tủ ở mặt trước quầy là có đĩa bánh, 160 xu). Hộp trà/cacao nằm trên kệ nhỏ trên bình sữa, chỉ hiện khi đã mở. Từ ngày 2, khi menu có từ 4 món, khoảng 1/3 khách gọi 2 món khác nhau: giao từng món, món đã giao có tích xanh, khách 2 món được chờ thêm 15 giây mỗi mốc tip. Ván lên v2 (thêm `owned`), ván Mốc 1 tự lên. Một ca chơi đều tay được khoảng 230 xu.
- Thêm món mới: thêm vào `DRINKS` (+ `UNLOCKS` nếu mở bằng xu) ở mon.js, vẽ ở ve-mon.js, chỗ chạm ở `SPOTS` (quan.js), chữ ở chu.js.
- 06/12/2026: Mốc 1 xong. Quán của Mira, ca 8:00–14:00 (3 phút thật), 3 món (Espresso, Latte, Cà phê đá), khách chờ lâu chỉ bớt tip, tổng kết cuối ca, lưu ván `lumis-cafe` (chỉ ghi khi xong ca), sao lưu file, Anh/Việt. Kiểm: `node kiem.mjs`; thử nhanh: mở `index.html?speed=10`.
- Người vẽ bằng `drawLina` của Fashionista (chỉ mượn cách vẽ, không đọc ván Fashionista).

## Đã bác
- Đọc ván chéo / quà chéo giữa game café và Fashionista (Clair 06/12: game nhỏ ghi phần của nó; phần quán bên Fashionista làm thẳng trong Fashionista).
- Đồng hồ chạy liên tục như Fashionista (chọn mỗi ngày một ca).
- Ca tính giờ 8:00–14:00 (Clair 06/12: đổi sang số khách mỗi ngày như Lumi Boutique).

## Đã xong
- Mốc 1 (06/12/2026).
- Mốc 2 (06/12/2026): mở món bằng xu, khách gọi 2 món.
- Vẽ lại quán theo luật vẽ chung, đủ 3 tờ (06/12/2026).
- Ca theo số khách mỗi ngày, có cấp (06/12/2026).
- Góc Nâng cấp & trang trí (06/12/2026, chờ Clair duyệt giá).
