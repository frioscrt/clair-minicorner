# Dây chuyền ảnh ref → pixel art (pixel-hoa)

Biến món đồ trên tờ tham khảo ChatGPT thành lưới điểm ảnh game đọc được, đúng bảng màu luật vẽ. Clair chốt 08/12/2026 (xem `VIEC-TREO.md` chung). Bản gốc ở đây; phần chung (bước 1–3, không dính `drawLina`) chép một bản ở repo `tools`, thư mục `pixel-hoa/`. **Sửa thì sửa cả hai.**

## Các bước

| Bước | File | Làm gì |
|---|---|---|
| 1. Dọn | `don.py` | Xoá nền, gom màu bỏ nhoè JPEG, chia lưới, mỗi ô lấy màu chiếm nhiều nhất. Tự dò lưới được thì dùng; tờ ChatGPT ô to nhỏ không đều nên máy báo TRƯỢT, khi đó chọn cỡ bằng `--vat N` (vật rộng N ô). |
| 2. Ép màu | `ep-mau.py` | Đổi mọi màu về `bang-mau-minicorner.json` (luật vẽ mục 3, mỗi họ 6 sắc như `ramp()` của game, thêm 5 màu da). `--vien`: mép ngoài thành sắc viền theo màu vật. `--them la=#7cc860`: thêm họ màu ngoài bảng. |
| 3. Xuất | `xuat.py` | Lưới ký tự → `PAL`, `KEY`, `rows` dán vào `pixelItem()` (`games/fashionista/do/pixel.js`); `--kieu mang` ra mảng màu cho game vẽ thẳng lên canvas. |
| 4. Đắp lên người | `dat-len-lina.mjs` | Riêng Mini Corner. Người luôn vẽ bằng `drawLina`; đắp món lên khung 72 × 144 để xem vừa chưa, cạnh ảnh ref. |
| 5. Đưa vào set + chỉnh tay | `dua-vao-set.py` + Claude | Theo `luat-ve-chung.md`: viền không đen, đèn trên trái, tách tay áo sang `mode: "arm"`, soi gương nửa trái, sửa chi tiết mất khi thu nhỏ. |

`kiem.py`: kiểm máy dò lưới, có ca phải đạt (pixel art thật phóng lẻ + JPEG) và ca phải trượt (ảnh mịn, ảnh mờ, ảnh nhiễu). Sửa `don.py` thì chạy lại.

## Ví dụ (bản thử Fairy Garden, tờ 33)

```bash
python3 don.py top.png top_d.png --vat 30 --xem xem1.png
```

```bash
python3 ep-mau.py top_d.png bang-mau-minicorner.json top.json --vien --xem xem2.png
```

```bash
node dat-len-lina.mjs lina.png top.json:21,55 --look '{"top":null,"skirt":null}'
```

```bash
python3 xuat.py top.json --at 21,55 --group top
```

Kết quả thử ở `thu-fairy-garden/`.

**Mẹo ép màu (08/12):** luôn giới hạn họ màu bằng `--ho` theo đúng món (áo xanh kem: `--ho pink,lime,sage`). Để cả bảng thì màu kem dễ rơi vào họ vàng, lên game soi gương nửa phải thành vàng chóe. Món có màu bảng chưa có thì thêm họ màu vào bảng riêng của set (chọn tay 6 sắc), đừng ép về họ gần nhất.

## Đã đưa vào game

- 08/12 · Fairy Garden: vương miện hoa (`--vat 46`, đặt ở 13,4), áo lá (`--vat 34`, 19,52; cột 0–8 từ hàng 6 trở xuống tách thành tay áo `mode: "arm"`; khuy vàng chấm tay), váy cánh hoa (`--vat 36`, 18,74). Nửa trái + soi gương cho áo và váy; vương miện để nguyên vì hoa lệch. Ép về bảng riêng của set (`do/set/fairy-garden.js`, thêm họ `lime`, `sage`). Cần Python 3 có numpy, Pillow; Node cho bước 4.
- 08/12 · Mermaid Lagoon: áo (`--vat 36`, 18,54, tay áo cột 0–9 từ hàng 3), chân váy vảy (`--vat 38`, 17,74), đầm bèo (`--vat 40`, 16,54; ảnh cắt được kéo dài phần dưới đai 1,6 lần trước khi dọn vì Clair chê đầm ngắn). Đưa vào bằng `dua-vao-set.py`, spec ở `thu-mermaid/spec.json`.
- 08/12 · Autumn, Lunar, Sunny, Midnight, Snow: mỗi bộ 3 món to (áo, chân váy/quần, váy liền) qua dây chuyền; spec ở `thu-<bộ>/spec.json`. Váy liền và chân váy dài: kéo dài phần dưới eo 1,2–1,75 lần trước khi dọn (Clair muốn tới gần gối). Tay áo dài máy chấm ra ngắn thì giữ tay áo vẽ tay cũ (phần `rows` trong spec). Ô ca rô Autumn: đổi `cream0` xám thành `brown2`. Quần short Sunny giữ bản vẽ tay, nới rộng + dài thêm theo Clair.
- 08/12 · 6 món tủ đồ thường (tờ `thu-tu-do/ref.png`): 3 váy liền + chân váy voan chuyển từ vẽ bằng hình sang điểm ảnh (`games/fashionista/do/tu-do-px.js`, `vay-lien.js`/`chan-vay.js` lấy draw từ đó). Ref mặc trên ma-nơ-canh nên thêm `thu-tu-do/drive2.py`: tô nền tờ thành xanh lá thuần (để vải trắng không bị coi là nền), xoá tay/chân ma-nơ-canh bằng đa giác, kéo dãn từng đoạn dọc; sửa lưới sau ép màu bằng `fix.py`, `fixlol.py` (cổ áo, nơ), `fixfan.py` (hoa váy bị kéo dãn thì chấm lại hoa 5 ô). Tay áo đầm Fantasy vẽ tay (`fan-arm.json`). `dua-vao-set.py` nhận thêm `sleeve: [cột, hàng đầu, hàng cuối]`.
- 08/12 · Tóc Crown Braid, Ribbon Updo: `thu-tu-do/hair.py` cắt thẳng tờ ref theo cỡ đầu Lina (3 điểm ref = 1 điểm game, khớp cằm và tâm mặt), sắc tóc theo độ sáng (0 viền … 5 lóa, tô bằng màu tóc người chơi), tóc trên mặt tách thành lớp trước, nơ đỏ màu cố định. Búi Ribbon Updo bị nén ngang phía phải cho vừa khung 72 điểm.
