# Vẽ lại set Virtual Realm (11/12/2026)

- `python3 cat-virtual.py` cắt tờ `tham-khao/lo-trinh/ve-lai/virtual.png` ra `cut/` (ô hàng dưới cắt tới 929 để chừa một hàng trống trên khung tên món, không thì máy đo chân sai).
- `python3 dung.py` thay 10 món trong `games/fashionista/do/set/virtual-realm.js` (giữ mã, tên, nhãn, bảng màu, bản song song ALT Noir Rouge, kiểu tóc riêng vrTwin). Hàm chung ở `lib.py` (chép từ thu-gala-2).
- `sh anh.sh /tmp/p` 2 bộ × 10 dáng; `sh so.sh x.png && python3 so-anh.py ra.png` ảnh tờ | cũ | mới có vạch đỏ. `node do.mjs` đo từng món trên Lina.

Mốc khớp đồ cũ: tai nghe 1–37 (nén dọc để chụp tai nằm ngang mắt trở lên, tờ ôm đầu trọc nên chụp tai rơi xuống má), áo 56–84, váy 74–106, tất mép trên 104 (cắt thẳng, tờ đã gần cũ; bỏ phần dưới giày), giày đế 135, túi đáy 93.
Tay áo phao: tay người xám trên tờ dang rộng, cắt thẳng thì gập tay chỉ còn vệt. Vẽ thẳng ống tay phồng theo xương tay khung ARM0 (`puffer_arm`) + part `real: true` như tay phồng Gala. Áo tay dài nên dáng giơ tay (peace, wave, cheek, heel) game tự để tay buông (luật áo tay dài ở lina-hd.js).
Găng hở ngón: cổ găng phồng vẽ quanh cổ tay khung ARM0, part `fore: true, when: onHand` (bám cẳng tay như găng Snow); mu găng giữ kiểu cũ theo bàn tay (mode hand).
Túi đeo chéo dây xanh từ vai phải màn hình xuống hông trái, tay rảnh để tạo dáng.
