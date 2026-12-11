# Vẽ lại set Void Sentinel (11/12/2026)

- `python3 cat-void.py` cắt tờ `tham-khao/lo-trinh/ve-lai/void.png` ra `cut/`. Người xám tờ này sáng hơn các tờ trước (≈ 184,184,200) nên nới ngưỡng xám tới 212; bề ngang đầu chỉ đo 60 hàng đầu (cổ áo lông làm đo dính vai). Ô có đồ che đầu (Full Look, nơ, lưỡi hái, bông tai, ngọc) mượn số đo ô găng / ô áo, tâm đầu đo tay (`FULL_CX`). Chân váy, áo choàng, lưỡi hái cắt thêm khung rộng 144 (bài Gothic).
- `python3 cat-scythe.py` tách lưỡi hái ở cỡ tờ (cán trắng bạc có bóng gần màu người xám, cắt thường ra rỗng) → `cut/scythe-hd.png`.
- `python3 dung.py` thay món trong `games/fashionista/do/set/void-sentinel.js` (giữ mã, tên, nhãn, bảng màu, bản song song Gilded Night, tóc vsWaves).
- `sh anh.sh /tmp/p` 2 bộ × 10 dáng; `sh so.sh x.png && python3 so-anh.py ra.png` ảnh tờ | cũ | mới có vạch đỏ. `node do.mjs` đo từng món trên Lina.

Mốc khớp đồ cũ: áo 56–88, chân váy 79–111 (vừa khung 72, giữ đủ vạt xoè như tờ), áo choàng 57–126 (tờ rộng 76 → ép cả món vào khung), tất 101–132 rộng 10 mỗi chân, bốt 110–135 rộng 11 (x 24–47 như cũ), hộp đáy 98, bông tai 43–52, ngọc từ 55, găng y 84.
Tay áo: vẽ thẳng theo xương tay (`puff_arm`, như Gothic): tay xanh đêm, đai bạc khoá vuông ngang khuỷu, phồng trắng ở cẳng tay, cổ tay xanh ngọc viền lông. Áo tay dài nên dáng giơ tay đứng buông tay (luật 12/12).
Lưỡi hái: thu 75% (lưỡi trên tờ thò quá mép phải khung), tay phải cầm thấp hơn tờ một chút để lưỡi nằm cạnh tóc, không che mặt; `hold` giữ dáng cầm.
Hộp pha lê: dây xanh ngọc đeo chéo vai như các set trước (dây bạc lẫn với cán lưỡi hái).
Nơ sao: giữ bản vẽ tay cũ (`KEEP`): chấm từ tờ ra 22×32 thì nát, chuỗi ngọc thành khối xám.
