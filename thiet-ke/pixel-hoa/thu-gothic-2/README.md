# Vẽ lại set Gothic Rose (11/12/2026)

- `python3 cat-gothic.py` cắt tờ `tham-khao/lo-trinh/ve-lai/gothic.png` ra `cut/` (ô Full Look, ô băng đô, ô bông tai mượn số đo người xám ô cạnh; tâm đầu đo tay ở `FULL_CX`; ô giày mượn ô tất vì giày che chân).
- `python3 dung.py` thay 10 món trong `games/fashionista/do/set/gothic-rose.js` (giữ mã, tên, nhãn, bảng màu, bản song song ALT Blanc Rose, kiểu tóc riêng grWaves). Hàm chung ở `lib.py` (chép từ thu-virtual-2).
- `sh anh.sh /tmp/p` 2 bộ × 10 dáng; `sh so.sh x.png && python3 so-anh.py ra.png` ảnh tờ | cũ | mới có vạch đỏ. `node do.mjs` đo từng món trên Lina.

Mốc khớp đồ cũ: băng đô 5–38 (thu về rộng 46), đầm 56–113 (nén dọc từ tờ 51–117), áo choàng 57–80, tất mép trên 100, giày 123–135 rộng 10 mỗi chân (x 25–34 + soi gương, bài Virtual), túi đáy 95, bông tai 44–53, dây chuyền từ 55, găng chỗ cũ (y 86).
Đầm (Clair 11/12 "sao cắt mất cái váy"): đầm trên tờ rộng hơn khung 72, cắt thường mất hai mép tầng váy. `cat-gothic.py` cắt thêm khung rộng 144 (`cut/dress-wide.png`), `dung.py` ép cả đầm vào khung 72 (x 1–71 như cũ), không xén gấu ren. Áo choàng ép ngang 82% (`CA_K`).
Lỗ trắng: tờ có điểm lóa trắng trong đầm / áo choàng, máy cắt coi là nền nên thủng; `fill_holes` lấp lỗ kín nhỏ bằng màu kề.
Tay áo: phồng sẫm + bèo kem vẽ thẳng theo xương tay (`puff_arm`, part `real: true`, cách Gala/Virtual). Tay áo ngắn tới khuỷu nên dáng giơ tay vẫn giơ.
Ô: tờ vẽ ô gập cầm buông ở hông (bản cũ là ô mở che sau đầu) → cầm tay phải, `hold` giữ dáng cầm mọi dáng chụp như gậy Gala.
Túi tim: dây vàng đeo chéo từ vai phải màn hình xuống hông trái như Lunar/Candy/Virtual. Giày ép màu bỏ họ kem (tờ giày sẫm).
