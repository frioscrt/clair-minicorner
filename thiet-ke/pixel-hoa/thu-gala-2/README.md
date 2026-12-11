# Vẽ lại set Lantern Tide Gala (11/12/2026)

- `python3 cat-gala.py` cắt tờ `tham-khao/lo-trinh/ve-lai/gala.png` ra `cut/`.
- `python3 dung.py` thay 9 món trong `games/fashionista/do/set/lantern-tide-gala.js` (giữ mã, tên, nhãn, bảng màu, bản song song ALT, kiểu tóc riêng galaWaves).
- `sh anh.sh /tmp/p` 2 bộ × 10 dáng; `sh so.sh x.png && python3 so-anh.py ra.png` ảnh tờ | cũ | mới có vạch đỏ. `node do.mjs` đo từng món trên Lina.

Mốc khớp đồ cũ: đầm 58–127 (đầm có `drop: 4`, lưới 54–123), giày 127–135, túi đáy 92, vương miện phần vàng trên đỉnh tóc, vạt voan vẽ sau tóc (`when: back`) nên không che tóc.
Ô đầm trên tờ có cả giày sao + vệt khe chân: bỏ trước khi cắt (`gown-x.png`); chỗ xẻ trước khép lại thành chữ V ngược từ hàng 109 (Clair chọn 11/12 "xẻ ngắn, chỉ lộ cổ chân"; `SLIT=0` để xẻ như tờ), lót tím sẫm giữa hai chân.
Tay áo phồng: cắt thẳng thì tay người xám trên tờ dang rộng hơn tay Lina, giơ tay / ôm má bèo voan rơi xuống cổ tay hoặc mất. Vẽ thẳng theo xương bắp tay (`puff_arm`, khung REST→ARM0 như pixel.js) + part `real: true` (mới ở pixel.js: bám khuỷu thật của đường cong tay, như `fore` nhưng cả bắp tay).
Vòng tay nơ: vẽ quanh cổ tay trong khung ARM0 (`wrist_cuff`), part `fore: true, only: "L"` (mới ở pixel.js: chỉ tay trái màn hình). lina-hd.js: vòng tay vẽ lại cùng tay ở dáng tạo hình, tay sau lưng thì không vẽ vòng.
Túi đeo chéo dây vàng từ vai phải màn hình xuống hông trái (tay phải cầm gậy). Gậy sao cầm buông ở hông (hold như đũa kẹo Candy).
