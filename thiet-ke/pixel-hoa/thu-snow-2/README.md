# Vẽ lại set Snow Princess (11/12/2026)

- `python3 cat-snow.py` cắt tờ `tham-khao/lo-trinh/ve-lai/snow.png` ra `cut/`.
- `python3 dung.py` ghi `games/fashionista/do/set/snow-princess.js` (giữ mã, tên, nhãn).
- `sh anh.sh /tmp/p` 2 bộ × 10 dáng; `sh so.sh x.png && python3 so-anh.py ra.png` ảnh tờ | cũ | mới có vạch đỏ.

Mốc khớp đồ cũ: vương miện đáy 13 (không che tóc), áo khoác 51–86, chân váy gấu 105, đầm gấu 103, tất 103–132, bốt 120–137 (đế thò dưới gót như các set đã làm), túi đáy 93 đeo chéo dây bạc.
Áo khoác tay phồng cổ tay lông: `bellSleeve` (dáng đổi tay thì buông tay). Găng dài (sửa 11/12 sau khi Clair báo lỗi dáng): vẽ thẳng trong khung tay cũ ARM0 (`glove_arm`), part `fore: true` để pixel.js chỉ bám cẳng tay theo khuỷu thật của đường cong tay (dang.js `ARM_BEND`); vẽ sau bàn tay (`when: onHand`). Bàn tay để trần (`GHAND=1` bật bàn tay găng kiểu cũ).
