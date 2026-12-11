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

- 10/12 · Gothic Rose: đầm liền lấy từ ảnh mặc cả set (ô Full Set), xoá tóc + tay áo bằng đa giác, nền xanh lá, `--rong 36 --cao 58`; nới thân áo cho khỏi lộ da dưới nách; `underArm`. Bản ghép áo + chân váy từ ô món rời bị Clair chê kì (bài học chung ở repo `tools`, ghi nhớ `do-lien-lay-tu-anh-mac-ca-bo`). Bộ dựng: `thu-gothic/dung.py`.
- 10/12 · Void Sentinel: ref ô Full Set nhoè, chi tiết nhỏ, chấm thẳng ra lốm đốm, nên chỉ đo tỉ lệ (`thu-void/lay.py`) rồi vẽ mọi món bằng hình khối trong `thu-void/dung.py`. Áo có cổ lông: tách cổ thành phần vẽ sau tay áo, tay áo cắt ở x 29 để vai không đè ngực.

- 11/12 · Tờ 77 (13 món thường Virtual + Gothic): lấy **ô món rời** (ảnh sạch hơn ô mặc), `don.py --vat W --cao H` với W × H là cỡ món đo trên Lina (ô món rời vẽ bè hơn lúc mặc nên ép lại đúng khung), ép màu `--vien`. Đặt lên Lina + viền một họ màu cho cả món + tách tay áo (nắn từng hàng theo tâm tay Lina) + nâng sắc đồ đen (ramp của than ra gần đen thuần) ở `thu-77/dung.py`; bảng cắt + cỡ ở đầu file đó. Ảnh so: `thu-77/1-so-voi-to-77.png`, `2-cac-dang.png`. Thử cắt từ ô mặc (ma-nơ-canh cỡ Lina, 3,4 điểm tờ = 1 điểm game) thì nhoè + lẫn da ma-nơ-canh, bỏ.

## Luật giữ chiều cao Lina (Clair chốt 11/12, set Midnight Candy)

Áp cho **mọi set vẽ lại và mọi món thiết kế mới** từ tờ ChatGPT. Ma-nơ-canh khớp người Lina từng điểm và máy cắt đặt đồ đúng như tờ, nhưng ChatGPT hay vẽ váy dài, giày cao tới mắt cá; Lina tóc dài phủ tới hông nên mặc vào trông lùn. Clair muốn Lina luôn đúng chiều cao như cũ:

1. Cắt thẳng từ tờ như thường (không vẽ tay thay).
2. Trước khi gửi Clair, đo mép trên áo/đầm, gấu váy, mép trên giày, đế giày của món mới; so với **món cũ cùng mã** (vẽ lại set) hoặc **món cũ cùng loại** (món mới). Lệch thì nén/dời điểm ảnh đã cắt cho bằng.
3. Mốc của bản cũ (set Candy): đầm/yếm 58–97, chân váy ngắn gấu ≈100, giày đế bục 130–139 (đế thò dưới gót 133, giày game luôn thò dưới gót), túi đeo ngang hông (≈76–95).
4. Gửi kèm ảnh cũ | mới có vạch ngang ở các mốc trên (`thu-candy-2/6-chieu-cao-cu-moi.png`).

Cách làm mẫu: `thu-candy-2/dung.py` (`SHORT`, `SOLE`, `squash`, `RAW=1` để xem bản cắt thẳng).

## Luật căn đồ lên Lina (Clair dặn 08/12, sau set Virtual Realm)

Bước 4–5 đọc mục này trước khi đặt `at`, để khỏi phải chỉnh nhiều vòng. Mốc trên khung 72 × 144 (Lina đứng thẳng):

| Mốc | y | x (nửa trái) |
|---|---|---|
| Đỉnh tóc | ≈8 | |
| Lông mày / mép mái | ≈30–32 | |
| Miệng | ≈47 | |
| Cằm | ≈52–53 | |
| Cổ | ≈53–58 | 33–35 (rộng 6, soi gương ra 33–38) |
| Vai | ≈59–60 | 25 |
| Cổ tay / bàn tay | ≈86 / 86–96 | 19–24 |
| Mép dưới giày | ≈136 | |

1. **Áo không được che miệng, cằm, cổ.** Mép trên áo khoác, áo có mũ, cổ cao đặt từ y ≈56 (sát vai) trở xuống. Lina gần như không có cổ, nên áo mở trước thì khoét cổ chữ V ở giữa (`thu-virtual/clean_top.py`, tham số cuối) cho thấy cổ và một chút da ngực như ref. Mũ trùm sau gáy trên tờ ref cắt bỏ phần nhô cao hơn vai.
2. **Vòng cổ nằm trên cổ, y 55–58**, rộng không quá x 33–38; mặt dây nhỏ (2–3 ô), không to quá che cổ.
3. **Tay áo phải phủ tới cổ tay (y ≈85)**, tách phần tay áo sang `mode: "arm"` để đi, vẫy tay không rời ra.
4. **Tai nghe, đồ đội hai bên đầu:** chụp tai nằm ngang mắt trở lên (y ≈20–34), ở mép tóc hai bên, không đè lên má.
5. **Cánh, áo choàng to:** khung chỉ rộng 72, không nới ngang được. Kiểu tóc dài, hai bím che mất thì cho cánh cao hơn và dùng `when: "overHairBack"` (đè lên tóc sau, vẫn nằm sau người).
6. **Tờ ref vẽ quá nhiều chi tiết** (áo khoác có túi, khoá, sọc): máy chấm ra lốm đốm. Dọn với `--mau 12` rồi ép lại theo độ sáng về 1–2 họ màu chính (`clean_top.py`), xong chấm tay vài điểm nhấn (`dots` trong spec).
7. **Trước khi gửi Clair:** chụp phóng to vùng mặt–cổ–vai (Lina trần cạnh Lina mặc đồ) và xem đủ các dáng (`do/set/cong-cu/chk.mjs`), không chỉ ảnh cả người thu nhỏ.
- 11/12 · **Từ tờ sau: đồ vẽ mặc sẵn trên ma-nơ-canh xám** (`luat-ve-chung.md` mục 7b, ảnh `dang-lina-chinh/ma-no-canh.png`). Lần trước cắt từ ô mặc bị lẫn da ma-nơ-canh (tờ 77); nay ma-nơ-canh xám phẳng #9a9aa6 / viền #5c5a6c nên xoá màu đó là tách được món. Lớp sau (gấu sau váy, lót) đã khuất sau chân ngay trên tờ. Nếu ChatGPT không giữ đúng lưới thì vẫn qua `don.py` để chấm lại lưới. Chưa thử trên tờ thật.
- 11/12 · **Tờ 78 (4 món gothic thường), tờ đầu tiên vẽ mặc sẵn trên ma-nơ-canh.** `thu-78/cat.py` cắt thẳng về khung 72 × 144: lấy ô gần trần nhất làm mốc người, mỗi hàng game đo bề ngang người trên tờ ÷ bề ngang ma-nơ-canh game = hệ số ngang riêng hàng đó (người trên tờ mập hơn ở thân, đầu to hơn), dò lệch từng ô bằng khớp đầu, ô nào màu giống ô mốc thì bỏ. **Kết quả:** ra đúng cỡ + chỗ, nhưng nét bẩn (tay người trên tờ dang xa thân hơn tay game, viền người lệch thành vệt, đồ đen lẫn viền người), băng đô lọt vào đầu trọc nhỏ hơn tóc Lina. Nên: túi dùng bản cắt (bỏ vệt), còn băng đô (cung lấy theo băng đô ăng-ten tờ 77 cho vừa tóc), váy (thân dựng theo mép từng hàng + cổ ren, nơ, ren gấu vẽ tay, tay phồng theo khuôn tay phồng tờ 77, mode "arm"), giày vẽ lại sạch trong `thu-78/dung.py` theo cỡ đo ở bản cắt. Ảnh so `thu-78/anh/`. **Bài cho 12 set:** dùng bản cắt để đo cỡ/chỗ và lấy món nhiều chi tiết màu sáng; món đen hoặc món sát tay thì vẽ lại theo cỡ đo, đừng mong cắt thẳng là gắn được.
- 11/12 · **Lunar Blossom (12 set vẽ lại, set 1).** `thu-lunar-2/cat.py` cắt cả tờ một lượt (đo người xám từng ô, cổ + háng theo tỉ lệ, xoá khe trắng kín giữa tay và thân), `dung.py` ép màu + tách tay áo + ghi lại cả file set; `ve.mjs` dựng ảnh Lina mặc đồ nhiều dáng. Đồ màu sáng, nhiều hoa văn: cắt thẳng ra sạch, gắn được luôn. Ô giày hay vẽ cao hơn ô Full Look (che tất) thì nén theo Full Look.
