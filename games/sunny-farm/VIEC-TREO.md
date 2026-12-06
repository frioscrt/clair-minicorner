# Sunny Farm: việc treo

Game nông trại pixel cho các bé chơi trên iPad (để ngang). Chữ trong game bằng tiếng Anh. Mỗi file js lo một phần: `index.html` (luật chơi chính), `pixel.js` + `pixel2.js` + `pixel3.js` (hình pixel; `pixel3.js` là cây và thú sau cấp 10), `icons.js` (icon nút), `market.js` (chợ Beary), `orders.js` (bảng đơn hàng), `sound.js` (âm thanh), `sky.js` (trời), `kitchen.js` + `kitchen-art.js` (bếp nấu ăn), `sw.js` (bộ nhớ đệm offline).

## Đang treo

- [ ] 05/12 · **Tự đặt đồ trang trí**: mua đồ trang trí xong thì kéo thả đặt ở đâu tuỳ ý trên trại. Phải lưu vị trí và làm cho chạm trên iPad chạy ổn. Cần bàn chi tiết với Clair trước khi làm
- [ ] 05/12 · Sự kiện Giáng sinh: tuyết, cây thông, quà, đồ trang trí mùa đông · Claude đề xuất
- [ ] 05/12 · Bấm cây/con vật nghe đọc tên tiếng Anh, bảng đơn hàng đọc to · Claude đề xuất
- [ ] 05/12 · Lưu online (Firebase) để mỗi bạn chơi máy riêng mà vẫn thăm trại nhau; Clair phải tự tạo tài khoản Firebase · Claude đề xuất
- [ ] 05/12 · Kiểm trang đăng có phải bản mới không: nhánh mặc định trên GitHub đang là nhánh cũ `claude/project-thread-pky5gm`, việc thật nằm ở `main` · Clair kiểm

## Bàn giao gần nhất (06/12/2026)

**Sâu bọ và thuốc xịt** (PR chờ Clair gộp, nằm chồng lên PR bán thú). Clair chọn: sâu làm cây **lớn chậm một nửa**, xịt xong cây lớn lại bình thường (đã bác: cây đứng hẳn, sâu ăn bớt thu hoạch). Từ Lv 3, chỉ khi đang mở trại của mình (không xuất hiện lúc bé đi vắng), mỗi phút mỗi cây đang lớn có 1/45 khả năng bị sâu, tối đa 2 con cùng lúc. Cây có sâu hiện con sâu cam nhúc nhích và nhãn "Spray me". Thuốc xịt 8 xu một bình ở chợ Beary tab Tools; chạm cây có sâu là xịt (hết thuốc thì nhắc ra chợ mua). Ván lưu thêm `spray` (số bình) và `plot.bug` (lúc sâu tới). Bộ nhớ đệm lên `v19`. Đã kiểm bằng Playwright, chưa kiểm trên iPad thật.


**Bán thú, 8 chuồng** (PR chờ Clair gộp). Ở chợ Beary, tab Animals, chạm con thú mình đang nuôi thì có thêm nút **Sell 1** (giá bằng nửa giá mua: gà 30, bò 100, … kỳ lân 1250). Bấm xong Beary hỏi lại "Sell one … ? It will be happy on my farm!" với hai nút **Yes, sell** / **No, keep it**, để bé khỏi lỡ tay. Bán thì lấy con ở chuồng ít con nhất của loại đó, để chuồng trống sớm; nếu chuồng đang có sản phẩm chín thì tự cất vào kho trước. Chuồng tối đa lên **8** (thêm 2 chuồng giá 1300 và 1600) để đủ chỗ cho cả 8 loại thú; Clair chốt 8. Dòng nhắc dưới chuồng thêm "Need room? Sell an animal at Beary's Market." Bộ nhớ đệm lên `v18`. Đã kiểm bằng Playwright ở 1180×820, chưa kiểm trên iPad thật.


**Bếp nấu ăn** (PR chờ Clair gộp). Clair chọn: nút **Kitchen** trên thanh trên cùng (mở ở Lv 8, trước đó nút mờ có ổ khoá), màn bếp kiểu **quầy bếp gỗ ấm** (tường gạch caro xanh, cuốn sổ công thức mở ở giữa, bếp lò có nồi bên dưới). 13 món từ Lv 8 tới Lv 20, mỗi món 2–3 loại nguyên liệu, nấu 2–15 phút, bán khoảng 1,5 lần tiền nguyên liệu. 2 nồi sẵn, nồi thứ 3 mua 300 xu. Món nấu lần đầu được dán sao trong sổ và +20 xu. Món nấu vào kho, bán ở chợ Beary như nông sản. Từ khi có bếp, mỗi ngày 1–2 trong 5 đơn hàng xin một món nấu (chỉ món bé nấu được với cây/thú đang có). Ván lưu thêm `kitchen` (pots, cooked). Bộ nhớ đệm lên `v17`. Đã kiểm bằng Playwright ở 1180×820 và 1024×700, chưa kiểm trên iPad thật.


**Phân bón, thu hoạch nhanh, đào cây, chuồng 3 con** (PR chờ Clair gộp). Trên sân, góc phải có 3 nút: **Fertilizer** (phân bón, mua ở chợ Beary tab Tools, 10 xu một bao; chọn nút rồi chạm cây đang lớn thì cây lớn gấp đôi tốc độ, mỗi cây một bao), **Dig up** (chạm cây chưa từng được tưới thì đào lên, trả lại hạt và bao phân nếu đã bón; đào xong nút tự tắt), **Harvest all** (Clair chọn kiểu này: một nút gom hết cây chín và sản phẩm thú). Mỗi chuồng nuôi tối đa 3 con cùng loại: mua thú thì vào chuồng cùng loại còn chỗ trước, rồi mới tới chuồng trống; cho ăn tốn 1 bắp mỗi con (thiếu bắp thì 3 xu mỗi con), thu được bằng số con. Ván cũ giữ nguyên (chuồng cũ tính là 1 con). Bộ nhớ đệm lên `v14`.


**Đồ trang trí có buff nhẹ** (PR chờ Clair gộp, Clair chọn "mỗi món một buff"): Tulips, Oak tree cây lớn nhanh 3%; Pine thú nhanh 3%; Roses bán thêm 3% xu; Dog giữ như cũ (bắt trộm); Cat 10% thu hoạch được thêm 1; Lantern +5% XP; Tractor cây nhanh 5%; Fountain thú nhanh 5%; Rainbow +5% xu và +5% XP. Mua trùng không cộng thêm; xu thêm chỉ tính khi bán ở chợ, không tính đơn hàng/hộp quà. Chạm đồ trang trí trên trại hiện dòng nhắc buff; chợ ghi buff từng món. Bộ nhớ đệm lên `v13`.


**PR #8** (chờ Clair gộp): nội dung sau cấp 10, Clair chọn hướng "món lạ cho vui" (đã bác hướng từ vựng Cambridge YLE). Thêm cây Cherry (11), Blueberry (12), Dragon fruit (14), Rainbow corn (16), Golden pumpkin (18); thú Llama cho Yarn (12), Peacock cho Feather (15), Unicorn cho Stardust (20). Có hình pixel, dáng cây non, Llama và Unicorn chớp mắt, ba con mới có tiếng kêu. Đã kiểm bằng Playwright trên trại thử cấp 20, chưa kiểm trên iPad thật. Lưu ý khi thêm món: chữ `N` trong bảng màu đã bị `sky.js` dùng; emoji của món phải không trùng emoji nào khác vì `icons.js` đổi emoji trong chữ thành hình.

Trước đó, làm xong và đã gộp vào `main` 6 PR trong repo này:
- **#1** Mang trại cũ sang, thêm sao lưu bằng file, sửa lỗi iPad, đổi sang font Pixelify, mở quầy chợ của **Beary** (gấu đeo tạp dề xanh, nói trong bong bóng, không gọi là "Mr."). Nút Shop và Barn đều mở chợ. Có thể mua hạt để dành.
- **#2** Thêm icon pixel và khung pixel, dồn trại về một cảnh có hàng rào, chuồng lót rơm, con vật đi qua đi lại.
- **#3** Bảng đơn hàng mỗi ngày: 5 đơn từ các bạn thú, trả giá gấp 1,5 lần giá bán, xong cả 5 đơn thì được hộp quà, mỗi ngày đổi được 1 đơn, không đếm giờ. Màn đơn hàng là bảng gỗ bần có giấy màu pastel ghim lên.
- **#4** Thuộc game Fashionista, không liên quan Sunny Farm.
- **#5** Âm thanh: 2 nút Sound và Music trên thanh trên cùng, nhạc nền kiểu hộp nhạc, chạm vào con vật thì nó kêu. Tất cả âm thanh tạo bằng Web Audio, không dùng file.
- **#6** Trời: ngày/đêm theo giờ thật (bình minh 5–7h, hoàng hôn 17–19h, đêm có sao và trăng), thỉnh thoảng có mưa (cứ 40 phút thì có 30% khả năng mưa 7 phút; cây khát trên trại mình được tưới miễn phí, có tiếng mưa), thú chớp mắt (trừ ong).

Bộ nhớ đệm offline hiện là `minicorner-sunnyfarm-v19`. Đổi hay thêm file nào thì tăng số này và thêm tên file vào danh sách trong `sw.js`.

## Luật phải giữ

- Font: chữ là Pixelify Sans, riêng số 0–9 lấy từ Jersey 15 (`fonts/jersey15-latin.woff2`) vì số 2 và 5 của Pixelify khó phân biệt (Clair báo 05/12).

- `sw.js` luôn hỏi GitHub bản mới (`cache: "no-cache"`), vì trước đó trình duyệt giữ bản cũ tới 10 phút sau khi gộp (05/12: Clair không thấy tab Tools).

- **Tên chỗ lưu luôn bắt đầu bằng `minicorner-sunnyfarm`** (ván chơi, người đang chơi, công tắc âm thanh `minicorner-sunnyfarm:sound`, bộ nhớ đệm). Trang GitHub Pages dùng chung tên miền frioscrt.github.io với bản Sunny Farm cũ, nơi ván thật của các bé nằm dưới khoá `sunnyfarm:v1`, nên tuyệt đối không ghi vào khoá đó.
- Mỗi PR làm trên một nhánh mới tên `claude/<chủ-đề>-<số>`, vì nhánh claude/ cũ không đẩy đè được. Clair nói "gộp" thì mới gộp (squash) vào `main`.
- Không chạy được máy chủ nền trong máy đám mây: kiểm bằng Playwright mở thẳng `file:///…/games/sunny-farm/index.html`.
- Muốn xem trời mà không phải chờ thì thêm vào địa chỉ: `?hour=21` (giờ bất kỳ), `?rain=1` (mưa ngay) hoặc `?rain=0` (tắt mưa).
- Trong lúc kiểm, chọn người chơi bằng `[data-pick]`, sửa ván bằng `mine()`, rồi gọi `save(); render();`.

## Đã bác

- 06/12 · Sâu làm cây đứng hẳn, hoặc sâu ăn bớt thu hoạch · Clair chọn sâu làm cây lớn chậm một nửa

- 05/12 · Đặt bếp thành căn nhà nhỏ ngoài sân · Clair chọn nút Kitchen trên thanh trên cùng để có màn bếp riêng
- 05/12 · Màn bếp có đầu bếp thú nói bong bóng, màn bếp kiểu thẻ ghim tường · Clair chọn quầy bếp gỗ ấm

- 05/12 · Món sau cấp 10 theo từ vựng Cambridge YLE (Onion, Bean, Lemon…) · Clair chọn món lạ cho vui

## Đã xong

Xem mục Bàn giao gần nhất (PR #1–#6).
