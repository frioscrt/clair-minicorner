# Việc treo — Fashionista

Game phối đồ kiểu RPG của Clair. Mã nguồn ở thư mục này (`games/fashionista/`), làm trên nhánh `main` của repo Mini Corner. Kế hoạch cũ ở repo `game-phoi-do` đã chuyển hết sang đây (05/12/2026), repo đó bỏ, không sửa ở đó nữa.

Clair nói "ghi lại" hay "để sau" thì thêm một dòng `- [ ]` vào mục Đang treo (ngày, việc, ai đưa ra). Làm xong thì đổi thành `- [x]` và chuyển xuống Đã xong. Đầu mỗi phiên đọc file này trước.

## Đang treo

Thứ tự làm, **mỗi dòng một phiên**:

**Kế hoạch 10 phiên vẽ đồ đã xong (05/12, Phiên 10 = PR #26): kho đủ 514/514 món.** Việc tiếp theo, mỗi dòng một phiên:

- [ ] **Mốc 1 cuộc sống**: căn hộ + đồng hồ + ngủ + sao lưu, đổi cả game sang màn ngang (chi tiết ở "Cuộc sống" trong Phương án đã chốt). Mốc này Clair chốt làm chen trước Phiên 3 nhưng chưa làm, chưa có thư mục `song/`. Các mốc cuộc sống sau xen kẽ với nhiệm vụ.
- [ ] Đợt 1 nhiệm vụ (8–10 màn), rồi Đợt 2, Đợt 3 như "Phương án đã chốt"
- [ ] Kiểm lưu tiến độ trên máy thật của Clair (chưa kiểm lần nào)

Tấm nào quá 60 món thì được chia đôi thành hai phiên.

**Chen trước Phiên 3 (Clair chốt 05/12, chưa làm, nay là việc kế tiếp):** PR #7 (tóc) đã gộp, phiên kế tiếp làm **Mốc 1 cuộc sống**: căn hộ đầu tiên + đồng hồ + ngủ + sao lưu, kèm đổi cả game sang màn ngang. Chi tiết ở "Cuộc sống" trong Phương án đã chốt. Xong Mốc 1 thì quay lại Phiên 3, các mốc cuộc sống sau xen kẽ với phiên vẽ đồ.

### Cách thêm món khi vẽ (từ Phiên 1)

- Mỗi nhóm một file trong `do/`: `toc.js` (tóc), `ao.js`, `quan.js` (quần, ô bottom, tab Pants), `chan-vay.js` (chân váy, ô skirt, tab Skirts; mặc chân váy thì cởi quần và ngược lại), `vay-lien.js` (váy liền, yếm, jumpsuit), `tat.js`, `giay.js`, `dau.js` (mũ, băng đô, kẹp, nơ, dây buộc), `phu-kien.js` (khuyên tai, dây chuyền, vòng, kính, túi, khác, sau lưng). Thêm món vào đúng file là game và trang kho tự nhận.
- Mỗi món: `name` (tiếng Anh), `colors` (tối đa 3), `tags: tag(độ hiếm, [style], [đề], khởi đầu?)`, `draw()`; món có phần sau lưng thì thêm `back()`. Đồ liền mặc chồng ngoài áo (quần yếm) thì `overTop: true`. Chữ style/đề nằm ở `the.js`, gõ sai là báo lỗi.
- Danh sách 19 ô, số món mục tiêu, khung cắt ảnh nhỏ: `kho.js`. Thứ tự lớp khi mặc: `layerOf` trong `lina-hd.js` (chốt 05/12): tất 10 · boot cổ cao quá y118 15 (tự nhận: nằm dưới mọi quần váy, nên váy midi phủ lên boot, quần dài luôn phủ lên boot) · quần, chân váy, váy liền 20 · giày 30 · quần/váy dài chạm giày 35 (tự nhận, khỏi ghi) · áo 40 · yếm, quần yếm (`overTop`) 50, luôn ngoài cùng kể cả ngoài áo khoác vì Clair thấy xinh hơn. Món nào cần nằm khác thì ghi `layer: số` trong món.
- Giày (từ Phiên 7): khuôn ở đầu `do/giay.js`: `shape` (cổ giày `top`, ống theo chân, mũi `toe`, đế `sole`, độ vuông mũi `k`, mép trên giày thấp `vamp`), `shoe` / `boot` / `low` (giày thấp lộ mu chân) / `heel` (cao gót, gót ló ra mép ngoài), `bareFoot` (mu chân trần cho sandal, tô theo màu da), `strapM` (quai), `laces`, `heelPost`, `bowM`. Món nhận màu da qua `ctx.skin`.
- Tất (từ Phiên 8): khuôn ở đầu `do/tat.js`: `sock` (ống + bàn chân, ghi màu vào `ctx.foot`), `tights` (cả chân, hông, bàn chân; `a` < 1 là quần tất mỏng trộn màu da), `ringM` (vòng quanh chân: cổ tất, nịt đùi, dây đai), `bunchM` (ống phồng nhún, `rough` cho lông), `frillM` (bèo), `mix` (trộn màu). Tất có bàn chân thì giày thấp và sandal tô mu bàn chân theo màu tất (`bareFoot` trong `giay.js` đọc `ctx.foot`). Mọi món tất ở lớp 10.
- Đồ đội đầu đặc biệt (vương miện, khăn voan…) vào ô Mũ. Đồ nhỏ (khuyên, vòng) vẽ to.
- Đồ trên đầu (từ Phiên 9): khuôn ở đầu `do/dau.js`: `ARC`/`band` (dải vòng qua đầu, cắt theo tóc), `scallops` (bèo/ren dọc dải), `drawBow`/`bowM` (nơ), `flower`, `heart`, `down(dy, fn, sx)` (dời cả món xuống, nới ngang), `cover(dy, fn)` (mũ trùm đầu: nhích cao 4,5 để lộ tóc phồng), `hatParts` (tô mũ và giấu tóc nhô lên trên mũ bằng `capHair`), `veilBack`/`veilFront` (voan). Mũ đội trên chóp (vương miện, tiara) thì `paint` thẳng, không qua `hatParts`.
- Phụ kiện (từ Phiên 10): khuôn ở đầu `do/phu-kien.js`: `bead` (hạt nhỏ có viền), `gemM` (mảnh nhỏ tô thẳng có viền), `chain`, `beadsAlong`, `NECK(y)` (đường dây chuyền thấp nhất tới y), `frames` (gọng kính từ hình mắt kính), `glaze`/`darkLens` (tròng kính màu, kính râm), `drawBowTie`, `edgeBand` (dải mép để viền màu khác). Ngoài `draw()` và `back()`, món ô Túi/Khác có thể có `onHand()` (vẽ sau bàn tay: găng, quạt) và `afterHair()` (vẽ sau cùng, đè lên tóc: cán ô); kính có `overHair: true` thì đeo sau tóc mái (kính bảo hộ trên trán). Vòng, nhẫn đeo tay trái; túi cầm tay bên nào tuỳ món.
- Tóc (từ Phiên 2): `toc.js` có sẵn khuôn dựng: `mass` (khối tóc sau), `snug` (bó sát đầu cho tóc búi/tém), `hairFront` (mái: WISPY, MESSY, SWEPT, CURTAIN, SHORTF, mái bằng `blunt`, lọn mai cắt bằng `hime`), `braid`, `bun`, `tail`, `wave`. `ties` là chỗ dây buộc đeo vào; `deco` là món đi kèm kiểu tóc (nơ của Ribbon Updo, kẹp càng cua của Claw Clip Up), đeo dây buộc khác thì món đi kèm ẩn.

## Phương án đã chốt

### Cuộc sống: giờ giấc, nhà, NPC (chốt 05/12)

Clair đưa brief bàn với ChatGPT, bản phân tích đầy đủ (6 mục, 6 mốc) ở Claude Doc: https://claude.ai/artifact/8PT5jLa7RdvouQ6qZ2Bsbq

- **Giờ lai:** đồng hồ chạy khi đang chơi, 1 phút thật = 1 giờ trong game, ngày/đêm đủ. Dừng khi mở phòng thử đồ, kho, cửa hàng, menu, khi đổi tab hay khoá màn hình. Tắt game mở lại thì giờ y lúc tắt (không chạy khi vắng). Ngủ là sang sáng hôm sau.
- **Tự do hoàn toàn:** không lịch bắt buộc, không thanh năng lượng, không phạt khi bỏ việc. NPC có giờ giấc riêng (viết thành danh sách, không viết cứng), lỡ gặp thì hôm sau vẫn gặp được. Chỉ sự kiện đặc biệt mới có hạn.
- **Màn hình ngang cho cả game**, kể cả phòng thử đồ. Cầm máy dọc thì hiện lời nhắc xoay máy (bắt xoay, không tự xếp lại). Thay luật cũ "ưu tiên màn dọc".
- **Căn phòng nhìn ngang**, Lina to như trong phòng thử đồ, chạm sàn để đi qua lại, chạm đồ đạc để dùng.
- **Quà đăng nhập (cách nhận đồ số 7) tính theo ngày trong game:** mỗi sáng ngủ dậy một lần.
- **Nhà:** căn hộ có từ đầu (giường, tủ quần áo, bàn trang điểm, đồ trang trí). Nhà riêng (phòng ngủ, phòng thay đồ, phòng may, phòng trưng bày, vườn) mở sau, không bắt buộc. Mở bằng gì: tới mốc đó Claude đề xuất để Clair chọn.
- **Cách làm:** code cuộc sống nằm riêng ở `song/`, không đụng code vẽ đồ; chỉ gọi hình Lina theo bộ đang mặc. Phòng thử đồ hiện tại giữ nguyên, mở ra khi chạm tủ quần áo. Một ván lưu chung (đổi ván cũ v2 sang dạng mới, giữ look và tủ look), thêm sao lưu ra file / mở file như Sunny Farm. Phần tính giờ phải có phép kiểm bằng máy, kèm một ca cố ý sai.

**Các mốc (mỗi mốc một phiên, chơi được rồi mới sang mốc sau):**

1. Căn hộ + đồng hồ: đồng hồ góc màn hình, trời ngoài cửa sổ và ánh sáng phòng đổi theo giờ, chạm sàn Lina đi, chạm tủ mở phòng thử đồ (đồng hồ dừng, đóng lại Lina mặc đúng bộ vừa chọn), đổi tab thì dừng, tắt mở lại giữ giờ, lên giường ngủ sang 7 giờ sáng hôm sau, nút sao lưu ra file. Đổi cả game sang màn ngang và lời nhắc xoay máy.
2. Lịch: thứ, ngày tháng, 4 mùa, danh sách sự kiện; trời đổi theo mùa; quà mỗi sáng.
3. Ra phố: khu phố đầu tiên nhìn ngang, cửa căn hộ dẫn ra phố.
4. NPC có giờ giấc: 2–3 NPC đầu.
5. Trang trí căn hộ: đặt, dời, cất đồ nội thất, có lưu.
6. Nhà riêng (Claude đề xuất cách mở trước khi làm).

### Dáng Lina: nửa chibi (chốt 05/12)

- Clair xem mẫu 3 kiểu (`fashionista/mau-3-kieu-dang.png` trong thư mục dự án) và chọn **nửa chibi**: cao ~2,9 đầu, đầu to và tròn hơn, chân tay ngắn lại một chút.
- Mặt theo reference: mặt tròn, mắt bầu dục cao cách xa nhau, mi trên nâu đậm, hai chấm sáng, má hồng, miệng nhỏ.
- Cách làm: món đồ vẫn vẽ theo **toạ độ gốc** (dáng cũ 72×144, cao 3,5 đầu). `XF` trong `hd.js` tự đổi sang dáng nửa chibi, nên đồ cũ không phải vẽ lại và đồ mới cứ vẽ theo toạ độ gốc như cũ. Hệ số ở cuối `lina-hd.js` (`setStyle(1.17, 0.9, 0.98)`).

### Bộ biểu cảm (vẽ sẵn 05/12, chưa gắn vào game)

- Clair gửi bảng 48 biểu cảm (`tham-khao/bieu-cam.png`), muốn vẽ sẵn để dành, chưa chốt dùng vào đâu. Ảnh xem trước ở thư mục dự án `fashionista/bieu-cam/`.
- Code ở `bieu-cam.js`: mắt (18 kiểu), lông mày (6), miệng (18), phần phụ (32: má đỏ, nước mắt, mồ hôi, dấu ! ? tim, Zzz...) ghép tự do, kèm 48 biểu cảm có tên. Gọi bằng `drawLina({ ...look, expr: "happy" })`; không có `expr` thì mặt mặc định y như cũ (đã so 83 bộ đồ, giống từng điểm ảnh).
- Dấu hiệu trên đầu vẽ đè cả tóc và mũ qua `over()` trong `hd.js`.
- Chưa vẽ: tư thế tay (chống cằm, ôm má, che miệng như Thinking, Touched, Adorable, Sleepy, Bored trong bảng), góc nghiêng 3/4 và mặt nghiêng.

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
- **Nét vẽ:** pixel art kiểu anime, vẽ bằng code (`hd.js`, `lina-hd.js`), khung 72×144 (người cao ~134 điểm ảnh; dáng đổi sang nửa chibi 05/12, xem trên), tô khối theo ánh sáng trên trái, viền đậm mép ngoài. Đồ chia lớp, đổi màu được (tối đa 3 vùng màu mỗi món). Chữ tiêu đề Pixelify Sans, chữ thường Nunito. Hiệu ứng lấp lánh, confetti có thể lấy từ repo `pixelfx` (MIT).
- Giao diện ~~ưu tiên màn hình dọc điện thoại/iPad~~ màn hình ngang cho cả game (đổi 05/12, xem "Cuộc sống"). Tiến độ phải lưu qua các lần mở.
- **Lối chơi, 3 đợt**, mỗi đợt xong phải chơi được trọn vẹn, Clair thử rồi mới sang đợt sau:
  - Đợt 1: phòng phối tự do (đã có) + nhiệm vụ theo chủ đề (đi hẹn hò, phỏng vấn, đi biển…; phối xong chấm điểm theo độ hợp đề, được sao). 1 khu phố mở đầu, 8–10 nhiệm vụ.
  - Đợt 2: đấu với NPC đối thủ, ban giám khảo chấm.
  - Đợt 3: cốt truyện lên level (follower, tiền, cửa hàng mở dần đồ mới, mở thêm 3 khu phố).

## Bàn giao gần nhất

- 05/12 · **Phiên 10 xong, đã gộp vào main (PR #26). Hết kế hoạch 10 phiên vẽ đồ: kho đủ 514/514.** Vẽ 85 món theo `tham-khao/phu-kien.png` vào `do/phu-kien.js` (tấm ghi 90 nhưng ô "None" ở 5 hàng là nút bỏ có sẵn; hàng Khác có 15 món, Cape và Wings vào ô Sau lưng): 14 khuyên tai, 14 dây chuyền, 14 vòng/nhẫn, 14 kính, 14 túi, 13 món Khác (khăn len, khăn choàng, cổ áo rời, nơ cổ, cà vạt, đai lưng, thắt lưng, dây đeo, găng ngắn, găng dài, quạt, ô) + 2 món sau lưng. Giữ mã 8 món cũ (Hoop earrings, Heart necklace, Bangle, Round glasses, Crossbody bag, Striped scarf, Cape, Angel wings); Cape vẽ lại thành áo choàng ngắn tới hông có vạt trước phủ vai và nơ cổ, Angel wings vẽ lại thành cánh lông vũ liền khối, đầu cánh xanh nhạt. Thêm vào cách vẽ Lina: găng, quạt vẽ sau bàn tay; cán ô vẽ đè lên tóc; kính bảo hộ đeo trên trán sau tóc mái. Ba lô với tóc dài gần như chỉ thấy quai (thân ba lô nằm sau tóc). Clair xem xong: ba lô và nhẫn nhỏ để vậy; sửa Parasol (tán dời lên trên đầu, to hơn, cán thẳng; Clair chê cán cong) và cho Cat-eye glasses, Cat-eye sunglasses đeo đè lên tóc (`overHair`), góc vểnh rõ hơn. Mọi kính vẽ mắt kính to ra cho cầu nối giữa hai mắt ngắn lại (Clair thấy cầu dài nhìn kì). Ảnh nhỏ trong ô chọn vẫn giữ khung cũ nên vali, túi cầm tay, ô bị cắt bớt. Hình xem nhanh ở thư mục dự án `fashionista/phien-10/`. Chưa mở thử trong trình duyệt, chỉ dựng hình bằng node. Phiên sau: Mốc 1 cuộc sống.
- 05/12 · **Phiên 9 xong, đã gộp vào main (PR #22).** Vẽ đủ 69 món theo `tham-khao/mu-kep-toc.png` vào `do/dau.js` (tấm ghi 72 ô nhưng 3 ô là "No hat / No clip / No bow", tức nút bỏ có sẵn; tấm quá 60 món nhưng làm gọn một phiên): ô Mũ 23 (beret cũ + 10 mũ: newsboy, lưỡi trai, bucket, boater, vành rộng, floppy, phù thuỷ, mũ tiệc, mũ chóp cao, mũ mini có voan lưới; + 12 đặc biệt: tiara, vương miện, hào quang, dây chuyền đội đầu, vòng hoa, vòng lá, voan ngắn, voan dài, trâm cài lộng lẫy, kanzashi, trâm đũa, khoen bím tóc), băng đô 12 (trơn cũ + bản to, thắt nút, nơ, ren, bèo, maid, thuỷ thủ, tai mèo, tai thỏ, gạc nai, sừng), kẹp 11 (kẹp sao cũ + ghim, kẹp bấm, kẹp thanh trơn, kẹp thanh đính ngọc, kẹp nơ, kẹp hoa, kẹp tim, kẹp bướm, ghim chữ X, nhiều ghim), nơ 11, dây buộc 12 (trơn, scrunchie cũ + scrunchie bèo, nơ, hoa, hạt, pom-pom, ren, tết, xích, tua rua, đính đá). Nơ cũ `big` (đồ khởi đầu) chính là "Side bow (right)" của tấm tham khảo nên giữ mã, đổi tên; "Side bow (left)" là bản soi gương. Mũ có vành giờ đội sâu xuống trán, và **tự giấu tóc nhô lên trên mũ** (`capHair` trong `do/dau.js`): búi cao, búi đôi, kẹp càng cua, nút tóc ở búi nằm trọn trên mép dưới mũ thì ẩn cả mảnh; phần tóc còn ló phía trên mũ thì xoá theo cột. Áp cho cả beret cũ (sửa luôn lỗi "búi cao thò lên trên mũ nồi"). Mũ tiệc, vương miện, tiara, mũ mini không giấu tóc (đội trên chóp). Khung hình chỉ cao tới y≈-1 nên mũ phù thuỷ cong chóp sang phải, tai thỏ nghiêng ra hai bên. Voan có phần buông sau lưng (`back()`), với tóc dài thì phần sau gần như bị tóc che. Khoen bím và dây buộc đeo ở chỗ buộc của kiểu tóc. Clair xem xong bảo sửa 5 món Claude chưa ưng: Mini hat (lưới voan mắt cáo đều, gọn hơn), Head chain (một dây vắt trán + một dây ngắn xuống mặt dây), Leaf crown (từng lá to, tách viền), Long ribbon (dải ruy băng buông sau tóc, ló ra hai bên, không sát mặt), Ribbon Updo đội mũ (nơ đi kèm kiểu tóc bị mũ che thì tự cài lại ngay dưới vành mũ; kẹp càng cua của Claw Clip Up cũng vậy). Hình xem nhanh ở thư mục dự án `fashionista/phien-9/`. Chưa mở thử trong trình duyệt, chỉ dựng hình bằng node. Phiên sau: Phiên 10 (phụ kiện).
- 05/12 · **Phiên 8 xong, đã gộp vào main (PR #20).** Vẽ 59 món theo `tham-khao/tat.png` vào `do/tat.js` (ô "No socks" của tấm tham khảo là nút bỏ tất có sẵn, nên mục tiêu ô tất đổi 60 thành 59): 11 tất cơ bản (cổ ngắn, cổ thấp, crew, lửng bắp chân, đến gối, quá gối, đùi, slouch, scrunch, loose socks, gập cổ), 12 họa tiết (sọc, hai màu, gân, argyle, chấm bi, sao, tim, caro đen trắng, kẻ ô, nơ, bèo, ren), 12 nịt đùi (một vòng, hai vòng, nịt có dây, nịt có dây đai, khoen tròn, khoá, nơ ruy băng, ren, bèo, tim, xích, dây chéo), 12 quần tất (mỏng, nửa mỏng, dày, đen, xám, nâu, xanh navy, màu rượu vang, trám, chấm bi, ren, lưới), 12 đặc biệt (ống chân len mảnh, rộng, lông, len vặn thừng, bèo, nơ, ống bọc ren, ống bọc voan, giáp, dây đai, nơ bên, nhiều tầng bèo). Giữ mã 2 món cũ, đổi tên: `knee` thành **Knee-high socks** (cổ tất hạ xuống ngay dưới gối như tấm tham khảo), `thigh` thành **Thigh-high socks**. Sửa kèm: trước đây mang giày thấp/sandal thì mu bàn chân luôn tô màu da đè lên tất, giờ tô theo màu tất. Nịt đùi đặt ngay trên gối (y101) để váy ngắn không che; váy dài hơn thì che mất. Clair xem xong bảo sửa 6 món Claude chưa ưng: Fishnet tights (lưới thưa ra), Lace tights (nền đậm, hoa ren lộ màu da), Ring garter và Buckle garter (khoen, khoá to hơn), Ruffled leg warmers và Layered legwear (ít tầng bèo hơn, gọn hơn); Lace leg covers và Sheer leg covers giờ ở lớp 31, trùm lên mũi giày thấp, không đè lên váy và không trùm lên boot cao cổ (`overShoe` trong `do/tat.js`). Các ống chân len khác vẫn ở lớp 10, nằm dưới giày. Hình xem nhanh ở thư mục dự án `fashionista/phien-8/`. Chưa mở thử trong trình duyệt, chỉ dựng hình bằng node. Phiên sau: Phiên 9 (mũ, kẹp, nơ...).
- 05/12 · **Phiên 7 xong, đã gộp vào main (PR #18).** Vẽ đủ 60 đôi theo `tham-khao/giay.png` vào `do/giay.js`: 12 sneaker (canvas, low-top, high-top, đế bánh mì, chunky, dad, thể thao, chạy bộ, slip-on caro, quai dán, đế xuồng, phối màu), 12 boot (cổ ngắn, Chelsea, buộc dây, combat, leo núi, biker, cao bồi, cao gối, quá gối, boot nhún, boot tuyết lót lông, boot đế bánh mì), 12 giày bệt (búp bê, Mary Jane, loafer, penny, tua rua, Oxford, Derby, giày thuyền, moccasin, espadrille, mule, dép lông), 12 cao gót (kitten, gót vuông, pump, mũi nhọn, Mary Jane gót, quai chữ T, quai cổ chân, đế bục, đế xuồng, quai mảnh, buộc dây, quai ruy băng), 12 chủ đề (giày học sinh, gothic đế bục, Lolita, Victorian, steampunk, idol, phép thuật có cánh, sandal tiên, guốc geta, dép zori, cao gót cánh hoa, boot fantasy). Giữ mã 3 món cũ, đổi tên hiển thị: `boots` thành **Ankle boots** (vẽ lại thấp cổ hơn), `sneakers` thành **Canvas sneakers**, `maryjane` thành **Mary Jane flats** (đổi màu mặc định sang đỏ theo tấm tham khảo). Lớp: boot cổ cao (11 đôi) tự nằm dưới mọi quần váy. Chân Lina nhỏ (giày thấp chỉ ~5 điểm ảnh) nên chi tiết nhỏ chỉ còn vài chấm; các món dễ trùng nhau nhất: các loafer, các cao gót. Ảnh nhỏ trong ô chọn giữ khung cũ nên boot cao chỉ thấy phần dưới. Hình xem nhanh ở thư mục dự án `fashionista/phien-7/`. Sau khi gộp, Clair bảo sửa 3 đôi Claude chưa ưng: Magical girl boots (cánh to hình quạt, đầu cánh hồng), Fairy sandals (dây ruy băng xanh quấn chéo lên bắp chân, lá nhỏ, hoa hồng trên mu chân), Kimono geta (quai chữ V đỏ dày, ván gỗ dày, răng gỗ bên dưới). Chưa mở thử trong trình duyệt, chỉ dựng hình bằng node. Phiên sau: Phiên 8 (tất).
- 05/12 · **Phiên 6 xong, đã gộp vào main (PR #15).** Vẽ đủ 48 món theo `tham-khao/vay-lien.png`, thêm vào `do/vay-lien.js` (đứng sau Sundress, trước nhóm yếm/jumpsuit): 12 thường ngày (T-shirt, polo, sơ mi, váy quấn, chữ A, tầng, hoodie, len vặn thừng cổ lọ, len gân, váy bò, váy yếm dài, utility), 12 dễ thương (babydoll, Peter Pan, thuỷ thủ, nơ, bèo, ren, nhiều tầng bèo, angel, tay phồng, smock trễ vai, nhiều lớp, Lolita), 12 thanh lịch (sheath, bodycon, đuôi cá, xẻ tà, column, quấn dạ tiệc dài, trễ vai dài, lệch vai, cổ yếm, nơ to, dạ hội có vạt viền vàng, gown voan phủ), 12 chủ đề (kimono, sườn xám, hán phục, gothic, Classic Lolita, steampunk, quân đội, nữ tu, tiên, phù thuỷ, idol, fantasy). Sundress không có trong tấm tham khảo nên giữ là món thêm: ô đồ liền thành 55 (48 + Sundress + 6 yếm/jumpsuit). Denim dress và Overall dress mặc chồng ngoài áo (`overTop`) như tấm tham khảo (có áo trắng bên trong). Cánh của Fairy dress và mũ của Witch dress không vẽ vào váy: đeo bằng ô Sau lưng và ô Mũ. Khuôn dựng ở đầu `do/vay-lien.js`: `frock` (thân trên + chân váy liền một mảnh, có `cut` để xẻ tà, `add` để ghép dáng tự vẽ như đuôi cá), `shift` (váy suông), `SLEEVELESS`/`SWEET`/`TUBE` (thân không tay, cúp ngực tim, quây), `straps`, `sash` (dải lưng thắt nơ), `smock`. Các khuôn áo trong `do/ao.js` và chân váy trong `do/chan-vay.js` giờ được xuất ra để dùng chung (không đổi cách vẽ món cũ). Vẽ một hình Lina mặc váy liền ~120 ms trên máy chủ. Hình xem nhanh ở thư mục dự án `fashionista/phien-6/`. Chưa mở thử trong trình duyệt, chỉ dựng hình bằng node. Phiên sau: Phiên 7 (giày).
- 05/12 · **Phiên 5 xong, đã gộp vào main (PR #14).** Vẽ đủ 48 món theo `tham-khao/chan-vay.png`. Món Pleated skirt cũ (đồ khởi đầu) tính là một món, thêm 45 chân váy ở file mới `do/chan-vay.js`: 11 cơ bản (mini, chữ A, suông, bút chì, cạp cao, xoè, xếp ly hộp, caro đồng phục, tennis, trapeze, váy quấn), 12 tầng/bèo (bèo một tầng, nhiều tầng bèo, váy tầng, phối lớp, lệch, trước ngắn sau dài, cascade, cánh hoa, váy bóng, bubble, ren, bèo nhún), 12 dài (midi chữ A, midi xếp ly, midi xoè, midi tầng, maxi suông, maxi xoè, maxi xếp ly, váy tầng dài, boho, gypsy, maxi ren, voan phủ ngoài nhìn xuyên thấy), 10 kiểu riêng (cúc trước, thắt lưng, túi hộp cargo, utility, bò, chắp vá, kilt caro, khoá cài, xích, gấu răng cưa). 2 món có dây đeo/yếm vào ô đồ liền (`do/vay-lien.js`, mặc chồng ngoài áo như quần yếm): Suspender skirt, Overall skirt. Vì vậy số món mục tiêu đổi: ô quần, chân váy 90 (đã đủ 90/90), ô đồ liền 54. Tên tiếng Anh vài món đổi cho gọn: "Ruffled Skirt (1 Layer)" thành **Ruffle hem skirt**, "(Multi-layer)" thành **Multi-ruffle skirt**, "School Skirt (Uniform)" thành **School plaid skirt**, "Kilt Skirt (Tartan)" thành **Tartan kilt**, "Overall Skirt (Pinafore)" thành **Overall skirt**. Khuôn dựng chân váy ở đầu `do/chan-vay.js` (`shape` dáng váy theo gấu/độ xoè/độ phồng, `folds` nếp theo dáng, `tier` một tầng bèo, `lace` viền ren, `plaid` caro, `veil` vải voan, `bowAt` nơ). Mã món bị trùng với quần thì thêm "Skirt" (`straightSkirt`, `beltedSkirt`). Clair xem xong bảo sửa hai món Claude chưa ưng: Cascade vẽ lại thành lớp ngoài gấu cong chữ U, lớp lót hồng ló ở giữa; Petal vẽ lại thành 5 cánh tròn đầu chồng lên nhau. Hình xem nhanh ở thư mục dự án `fashionista/phien-5/`. Chưa mở thử trong trình duyệt, chỉ dựng hình bằng node. Phiên sau: Phiên 6 (váy liền).
- 05/12 · **Sau Phiên 5: tách quần và chân váy thành hai tab Pants / Skirts** (Clair chốt). Clair mở game không thấy chân váy (ở chung tab với 45 quần, nằm cuối), chưa rõ do máy giữ bản cũ hay lỗi khác vì Claude không mở được trang thật để kiểm. Giờ chân váy là ô riêng `skirt` (46 món, có Pleated skirt), quần 44 món; mặc cái này tự cởi cái kia, Surprise me chỉ chọn một trong hai. Look đã lưu từ trước tự chuyển chân váy sang ô mới (đã thử bằng look giả, có một ca cố ý hỏng). Đã gộp (PR #16), Clair mở game thấy ổn.
- 05/12 · **Phiên 4 xong, đã gộp vào main (PR #13).** Vẽ đủ 48 món theo `tham-khao/quan.png`. 44 món vào ô quần (`do/quan.js`): 12 short, 12 quần dài, 8 cạp cao/đặc biệt (cạp cao, paperbag, thắt lưng, ống côn, culottes, palazzo, harem, bloomers), 12 quần váy/phối lớp (skort, wrap skort, short hai lớp, xẻ bên, xẻ gấu, ống loe, bootcut, cargo ống rộng, quần dây đai, quần khoá cài, quần xích, quần vá). Giữ mã 2 món cũ, chỉ đổi tên hiển thị: `shorts` thành **Basic shorts**, `jeans` thành **Denim pants**. "Strap Pants" của tấm tham khảo thực ra là short kèm dây nịt đùi nên đặt tên **Strap shorts**. 4 món có yếm/dây đeo vào ô đồ liền (`do/vay-lien.js`, mặc chồng ngoài áo trừ jumpsuit): Overalls (yếm dài), Short overalls (vẽ lại món Overall shorts cũ, giữ mã `overalls`), Jumpsuit (có tay, cổ, thắt lưng, mặc thay áo), Suspender pants. Số món mục tiêu trong kho: ô quần 92 (44 + 48 chân váy), ô đồ liền 52 (48 váy + 4). Khuôn dựng quần ở đầu `do/quan.js` (`legs` ống theo mép ngoài/trong ở hông, gối, gấu; `slimLegs`, `cargo`, `belt`, `gather` gấu bo, `drawstring`, `sideStripe`, `ruffle`, lỗ rách, mảnh vá); `area`, `and`, `tint`, `hl`, `vl` của `do/ao.js` giờ được xuất ra để dùng chung. Vẽ một món tốn ngang món áo (~70 ms trên máy chủ). Hình xem nhanh ở thư mục dự án `fashionista/phien-4/`. Chưa mở thử trong trình duyệt, chỉ dựng hình bằng node. Phiên sau: Phiên 5 (chân váy).
- 05/12 · **Phiên 3 xong, đã gộp vào main (PR #11).** Vẽ đủ 60 áo theo `tham-khao/ao.png` (giữ 3 áo cũ Sailor blouse, T-shirt, Knit sweater; thêm 57): 12 cơ bản (crop, polo, henley, tay dài, sọc, raglan, ba lỗ, yếm cổ, trễ vai, quây, bandeau), 12 sơ mi/blouse (có cổ Peter Pan, nơ, bèo, ren, Victorian, sườn xám), 12 len (cổ lọ, cổ cao, vặn thừng, gân, oversized, gile len, gile trám, cardigan 3 kiểu), 12 hoodie/áo khoác mỏng (hoodie 4 kiểu, half-zip, gió, thể thao, bomber, varsity, bò, túi hộp), 12 áo ngoài (gile vest, blazer, vest công sở, trench, dạ, duffel, phao, parka, măng tô, capelet, áo choàng mũ trùm, poncho). Tên "Cape" của tấm tham khảo đổi thành **Capelet**, "Cloak" thành **Hooded cloak** để khỏi trùng món Cape ở ô sau lưng. Áo dài (măng tô, trench, cardigan dài, áo choàng) phủ qua chân váy, váy xoè vẫn ló hai bên. Khuôn dựng áo nằm đầu `do/ao.js` (`torso`, `arms`, `coatM`, cổ áo, mũ trùm, khoá kéo, ve áo, `tint` để phối màu/sọc giữ khối). Hình xem nhanh ở thư mục dự án `fashionista/phien-3/`. Chưa mở thử trong trình duyệt (máy kiểm bị chặn), chỉ dựng hình bằng node. Phiên sau: Phiên 4 (quần).
- 05/12 · **Phiên 2 xong, đã gộp vào main (PR #7).** Vẽ đủ 36 kiểu tóc theo `tham-khao/toc.png`: 9 ngắn, 9 ngang vai, 9 dài, 9 đặc biệt (bím, búi, vương miện bím, nơ). Giữ mã 3 kiểu cũ (`long`, `bob`, `twintail`) để ván lưu không hỏng, chỉ đổi tên hiển thị thành Straight Long / Short Bob / Twin Tails; 3 kiểu này vẫn là đồ khởi đầu, 33 kiểu mới để mở khoá sau (rare: Asymmetrical, Wolf Cut, Hime Cut, Curly Long, Hime Long, Side Braid, Twisted Half-Up; super rare: Crown Braid, Ribbon Updo). Đã thử đeo dây buộc, mũ, băng đô, kẹp, kính, khuyên với tóc mới. Hình xem nhanh ở thư mục dự án `fashionista/phien-2/`. Clair chê bím xấu và chỏm tóc u lên trên đầu ở các kiểu mái hất lệch: đã vẽ lại bím (thân thon, nếp chéo chữ V, chùm đuôi dưới chỗ buộc; Clair muốn bím buông sau lưng, ló ra hai bên vai, không che mặt) và chặn lọn mái to không nhô khỏi chỏm. Còn có thể chỉnh sau: kẹp càng cua trông như cái lược, búi cao thò lên trên mũ nồi. Phiên sau: Phiên 3 (áo).
- 05/12 · **Phiên 1 xong, đã gộp vào main (PR #4).** Ô "Extras" tách thành 13 ô riêng (mũ, băng đô, kẹp, nơ, dây buộc, khuyên tai, dây chuyền, vòng/nhẫn, kính, túi, khác, sau lưng), đeo chồng được. Tab trong game gom thành 6 nhóm (Hair, Clothes, Legs & feet, Head, Jewelry, Extras) + Face, mỗi nhóm có hàng ô nhỏ bên dưới. Ô sau lưng vẽ sau cả tóc. Ván lưu bản cũ tự đổi sang ô mới khi mở (đã thử bằng ván giả). Thêm trang **kho đồ** (`kho.html`, nút "All items" trên game): đếm tiến độ 30/~514, lọc theo nhóm, độ hiếm, style, đề, đồ khởi đầu, tìm tên/mã; bấm món xem to kèm nhãn. Dây buộc của kiểu Twin tails tách thành món riêng (Plain hair tie). Vẽ thêm 11 món thử ô: Star clip, Scrunchie, Hoop earrings, Heart necklace, Bangle, Round glasses, Crossbody bag, Striped scarf, Cape, Angel wings, Overall shorts. Các món này vẽ nhanh để thử lớp, phiên vẽ tấm tương ứng có thể vẽ lại cho đẹp (nhất là cánh). Sau đó Clair xem mẫu 3 kiểu dáng, chọn nửa chibi; đã đưa vào game cùng PR (mặt mới, đầu to, thân ngắn, mọi món tự khớp). Phiên sau: Phiên 2 (tóc).
- 05/12 · Phiên bàn hướng đi (chưa sửa code). Clair gửi 9 tấm hình tham khảo (~500 món), chốt vẽ hết vào kho đồ, chốt các cách nhận đồ, chuyển kế hoạch từ `game-phoi-do` sang đây. Game hiện là phòng thử đồ: 17 món (3 tóc, 3 áo, 3 quần/váy, 1 váy liền, 2 tất, 3 giày, 3 phụ kiện), đổi màu, Surprise me, Undo, lưu 24 look. 17 món này dùng làm đồ khởi đầu. Phiên sau: làm "Phiên 1" ở Đang treo.

## Đã bác

- 05/12 · Mũ đội thấp, ôm sát đầu, giấu hết tóc trên vành: Clair chê dễ sót, không đẹp; mũ đè nhiều tóc thì nhích lên cho lộ tóc phồng.
- 05/12 · Tô lại toàn bộ tóc cho mượt (gộp mái thành một khối, viền nhạt): Clair thấy tóc cũ ổn, chỉ bím và chỏm u là xấu. Bản thử nằm ở nhánh `claude/fashionista-toc-muot-…`, không dùng.
- 05/12 · Dáng chibi hẳn (~2,4 đầu) và giữ dáng cũ chỉ đổi mặt: Clair chọn nửa chibi.
- 05/12 · Cách nhận đồ số 4 "bán lại đồ không cần lấy tiền" và số 11 "đổi đồ với NPC": Clair không chọn.
- 05/12 · Chỉ vẽ 40–50 món cơ bản (cách A) hoặc chỉ vẽ món Clair khoanh (cách B): Clair chọn vẽ hết để lưu sẵn.
- 05/12 · Nhờ AI vẽ hình rồi đưa thẳng vào game: không làm. AI chỉ vẽ hình tham khảo.

## Đã xong
- [x] 05/12 · Mũ đội (Clair báo boater + Shaggy Medium trông buồn cười): 8 mũ trùm đầu (newsboy, lưỡi trai, bucket, boater, vành rộng, floppy, phù thuỷ, chóp cao) nhích cao hơn để lộ tóc phồng dưới vành (Clair thử nhiều mức, chọn mức D = cao hơn số gốc 4,5; beret giữ độ cao cũ; phù thuỷ, chóp cao chỉ nhích 3 vì chạm đỉnh khung); mẩu tóc lẻ dưới 6 điểm ảnh quanh mũ bị xoá; lọn tóc vểnh lạc cạnh vành; đuôi ngựa chui ra dưới vành mũ (Clair chọn), chỗ tóc bị cắt có viền đậm và tóc kẹt trong khe chóp mũ phù thuỷ được giấu. Tiara, vương miện, mũ tiệc, voan, mũ mini giữ nguyên. Chỉ sửa V1 (Clair chốt không áp sang V2).
- [x] 05/12 · Phiên 10: vẽ 85 món phụ kiện. Xong kế hoạch 10 phiên vẽ đồ (514 món).
- [x] 05/12 · Phiên 9: vẽ 69 món đồ đội đầu.
- [x] 05/12 · Phiên 8: vẽ 59 món tất.
- [x] 05/12 · Phiên 7: vẽ 60 đôi giày.
- [x] 05/12 · Áo quần đè nhau: xếp lớp theo từng món (quần/váy dài phủ lên giày, voan Sheer overlay dày hơn, yếm vẫn ngoài cùng).

- [x] 05/12 · Phiên 6: vẽ 48 váy liền.
- [x] 05/12 · Phiên 5: vẽ 48 chân váy.
- [x] 05/12 · Phiên 4: vẽ 48 quần.
- [x] 05/12 · Phiên 3: vẽ 60 áo.
- [x] 05/12 · Phiên 2: vẽ 36 kiểu tóc.
- [x] 05/12 · Phiên 1: tách ô tủ đồ (18 ô), lớp sau lưng, yếm mặc như váy liền chồng ngoài áo, kho đồ có nhãn, trang xem kho.
- [x] 05/12 · Phòng thử đồ chơi được (17 món, đổi màu, lưu look) — làm ở `game-phoi-do`, chép sang đây.
- [x] 05/12 · Chốt nét vẽ pixel anime bằng code, tên Port Lumi, Lina.
- [x] 04/12 · Chốt tên game Fashionista, tên trong game dùng tiếng Anh.
- [x] 23/11 · Bàn và chốt phương án game.
