# Clair's Mini Corner

Góc game nhỏ của Clair: trang chính liệt kê các game, mỗi game một thư mục trong `games/`.

- `index.html` — trang Mini Corner (trang tạm).
- `games/fashionista/` — Fashionista, chép nguyên từ artifact bên acc Claude khác (05/12/2026). Kế hoạch và bàn giao: `games/fashionista/VIEC-TREO.md`; hình tham khảo trong `games/fashionista/tham-khao/`.
- `games/sunny-farm/` — Sunny Farm, chép từ `Teaching-tools/farm` (05/12/2026). Chỗ lưu đổi tên thành `minicorner-sunnyfarm:*` để không đụng ván thật của bản ở msclair (cùng địa chỉ frioscrt.github.io).
- `games/lumi-boutique/` — Lumi Boutique (06/12/2026): Lina làm thêm ở tiệm quần áo của Madame Rose, phối đồ cho khách. Mượn cách vẽ người và kho đồ của Fashionista (chỉ đọc), lưu ván riêng. Việc treo: `games/lumi-boutique/VIEC-TREO.md`.

## Icon và cài game ra màn hình chính

- 6 game (Fashionista, Your Idol, Lumis Café, Lumi Boutique, Lumi Sparkle, Lumi Curl) mỗi game có trong thư mục của mình: `icon-512.png`, `icon-192.png` (Android), `icon-180.png` (iPhone/iPad), `icon-32.png` (tab), `manifest.webmanifest` (tên, màu, `start_url`/`scope` = `./`, mở toàn màn hình). Sunny Farm giữ icon cũ. Trang chính không cài được như app (cố ý).
- Icon lấy từ hình có sẵn trong game, không vẽ mới. Đổi hình hoặc màu nền: sửa bảng `GAMES` trong `thiet-ke/icon-game/tao-icon.mjs` rồi chạy `node thiet-ke/icon-game/tao-icon.mjs` (cần Playwright); bảng xem trước ở `thiet-ke/icon-game/xem-truoc.png`.
- Chỉ chơi có mạng: không có service worker (Chrome Android không còn bắt buộc). Android: mở game bằng Chrome → menu ⋮ → "Cài đặt ứng dụng" / "Thêm vào màn hình chính". iPhone/iPad: Safari → nút Chia sẻ → "Thêm vào MH chính".
- **Ván lưu trên iPhone/iPad:** app thêm ra màn hình chính lưu ván riêng, không thấy ván đang chơi trong Safari. Muốn mang ván sang: trong Safari bấm Sao lưu → mở app → mở bản sao lưu. Your Idol chưa có nút sao lưu. Đổi icon sau khi đã thêm thì phải xoá app và thêm lại mới thấy icon mới. Android (Chrome) dùng chung ván với trình duyệt.
