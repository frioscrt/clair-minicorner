# Lumis Café · việc treo

## Đang treo
- Mốc 2 = PR (nhánh `claude/project-thread-5l5b45`), chờ Clair chơi thử và nói "gộp". Giá mở món (80 / 120 / 160 xu) và giá bán là tớ tự đặt, Clair chỉnh được.
- Các mốc sau (tớ đề xuất, Clair chưa chốt):
  - Mốc 3: trang trí quán (bàn ghế, đèn, cây) như Decorate bên Fashionista.
  - Mốc 4: khách quen có tên và tim (Lina, Kai, Madame Rose ghé quán).

## Bàn giao gần nhất
- 06/12/2026: Mốc 2 xong. Nút "Mở món mới" ở màn trước giờ mở cửa: Socola nóng (cốc + cacao + sữa, 80 xu), Trà sữa (ly đá + trà + sữa + đá, có trân châu, 120 xu), Tủ bánh (croissant + bánh kem dâu, chạm tủ ở mặt trước quầy là có đĩa bánh, 160 xu). Hộp trà/cacao nằm trên kệ nhỏ trên bình sữa, chỉ hiện khi đã mở. Từ ngày 2, khi menu có từ 4 món, khoảng 1/3 khách gọi 2 món khác nhau: giao từng món, món đã giao có tích xanh, khách 2 món được chờ thêm 15 giây mỗi mốc tip. Ván lên v2 (thêm `owned`), ván Mốc 1 tự lên. Một ca chơi đều tay được khoảng 230 xu.
- Thêm món mới: thêm vào `DRINKS` (+ `UNLOCKS` nếu mở bằng xu) ở mon.js, vẽ ở ve-mon.js, chỗ chạm ở `SPOTS` (quan.js), chữ ở chu.js.
- 06/12/2026: Mốc 1 xong. Quán của Mira, ca 8:00–14:00 (3 phút thật), 3 món (Espresso, Latte, Cà phê đá), khách chờ lâu chỉ bớt tip, tổng kết cuối ca, lưu ván `lumis-cafe` (chỉ ghi khi xong ca), sao lưu file, Anh/Việt. Kiểm: `node kiem.mjs`; thử nhanh: mở `index.html?speed=10`.
- Người vẽ bằng `drawLina` của Fashionista (chỉ mượn cách vẽ, không đọc ván Fashionista).

## Đã bác
- Đọc ván chéo / quà chéo giữa game café và Fashionista (Clair 06/12: game nhỏ ghi phần của nó; phần quán bên Fashionista làm thẳng trong Fashionista).
- Đồng hồ chạy liên tục như Fashionista (chọn mỗi ngày một ca).

## Đã xong
- Mốc 1 (06/12/2026).
- Mốc 2 (06/12/2026): mở món bằng xu, khách gọi 2 món.
