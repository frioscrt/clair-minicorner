# Mini Corner · việc treo chung

Việc đụng tới nhiều game cùng lúc (trang chính, icon, âm thanh, luật vẽ, cách lưu tham khảo). Việc riêng của từng game nằm trong `games/<game>/VIEC-TREO.md`. Đầu phiên làm việc chung đọc file này trước.

Nguồn: Clair đưa 5 đề xuất của ChatGPT, Claude đánh giá (trang https://claude.ai/artifact/W2Kn1CHCUWgqHT4u1mWzUN), Clair duyệt từng mục ngày 06/12/2026. Mỗi việc dưới đây làm ở một phiên riêng.

## Đang treo

- [ ] 06/12 · **Icon riêng + cài ra màn hình chính cho 6 game** (Fashionista, Lumis Café, Lumi Boutique, Lumi Sparkle, Lumi Curl, Your Idol). Ưu tiên cao. Clair chốt:
  - Máy dùng: laptop, iPhone, iPad, Android, nên phải đủ cả hai kiểu icon.
  - Trang chính Mini Corner **không** cần cài như app: giữ icon tab + icon iPhone hiện có, không thêm manifest.
  - Chơi có mạng, **không** cần offline: không thêm bộ nhớ đệm (service worker), không đụng `games/sunny-farm/sw.js`.
  - Mỗi game: `apple-touch-icon` 180 (iPhone/iPad chỉ đọc cái này), icon tab, `manifest.webmanifest` riêng trong thư mục game (icon 192 + 512, tên, tên ngắn, màu, `start_url`/`scope` = `./`, `display: standalone`). Mẫu: Sunny Farm.
  - Hình: một biểu tượng, không chữ, mỗi game một màu nền, theo `thiet-ke/luat-ve-chung.md` (không theo "4–6 màu" của ChatGPT). Gợi ý Claude, Clair chốt hình khi làm: Fashionista mặt Lina hoặc nơ (tránh trùng móc áo của Boutique), Lumis Café ly nước, Boutique móc áo/váy, Sparkle giày lấp lánh, Curl tóc xoăn hoặc kéo + lược, Your Idol điện thoại có tim. Android cắt tròn icon nên chừa lề.
  - Quy trình: ChatGPT vẽ một tờ 6 icon → Claude vẽ lại bằng code → xuất PNG.
  - **Ván lưu trên iPhone/iPad:** app thêm ra màn hình chính lưu riêng, tách khỏi Safari. Kèm hướng dẫn chuyển ván: sao lưu trong Safari → mở app → mở bản sao lưu (Fashionista và 4 tiệm đã có nút sao lưu; Your Idol cần kiểm). Đổi icon sau khi đã thêm thì phải xoá và thêm lại.
- [ ] 06/12 · **Bổ sung luật vẽ + bảng tờ tham khảo** (ưu tiên trung bình, chỉ sửa tài liệu). Clair duyệt:
  - `thiet-ke/luat-ve-chung.md`: điền mục 5 cỡ của Lumi Curl, Lumi Sparkle, Sunny Farm; ghi rõ ngoại lệ 514 icon kho đồ (`games/fashionista/icon/hinh/`) là ảnh ChatGPT cắt ra đang dùng thẳng trong game (Fashionista, Lumi Sparkle), trái với luật "ảnh AI không đưa thẳng vào game"; ghi luôn khối STYLE trong `fashionista/icon/PROMPT-ICON.md` lệch luật viền (dùng viền đậm).
  - Thêm một bảng "tờ tham khảo" trong `thiet-ke/`: tờ · game · lưu ở đâu · vẽ lại trong file nào · tình trạng (chờ vẽ / đã vẽ lại / đang là hình tạm). "Đã duyệt" = Clair gộp PR, không cần cột riêng.
  - Thêm vào bước bàn giao (skill `/ban-giao` ở repo `tools`) một dòng: có tờ tham khảo mới thì ghi vào bảng.
- [ ] 06/12 · **Sửa README** (theo đề xuất mục 6): README đang lỗi thời (chỉ kể 3 game, gọi trang chính là "trang tạm"). Kể đủ các game, các thư mục chung (`thiet-ke/`, `games/chung/`, `assets/`), trỏ tới file này; khi làm icon thì thêm vài dòng về icon/manifest vào README (không tạo file hướng dẫn riêng). Có thể làm chung phiên với việc trên.
- [ ] 06/12 · **Âm thanh cho 5 game Port Lumi** (Fashionista + 4 tiệm). Clair muốn **hay và phong phú, có cả tiếng Lina di chuyển** (bước chân). Hướng đã đánh giá: một bộ tiếng giao diện dùng chung `games/chung/am-thanh.js` (bấm, mở/đóng, mua, nhận xu, lên cấp, thông báo, công tắc Tiếng/Nhạc) + tiếng riêng từng game (máy pha, đá, rót nước; móc áo, vải; kéo, máy sấy, xịt nước; bước chân Lina) + nhạc nền riêng. Sunny Farm và Your Idol (Góc riêng) giữ tiếng của chúng. Chưa chốt: thời điểm (Claude đề xuất sau Fashionista 3.3c) và tiếng tự tạo bằng Web Audio hay file thu sẵn (phong phú hơn nhưng nặng hơn, phải tìm nguồn miễn phí). Hỏi Clair hai câu này khi mở phiên. Lưu ý: iPhone/iPad chỉ phát tiếng sau lần chạm đầu.
- [ ] 06/12 · Gom code dùng chung đang nằm trong thư mục game khác về `games/chung/` khi có phiên đụng tới (bảng màu `PAL` ở `lumi-curl/icon.js`, hàm vẽ ở `lumi-boutique/tiem.js`), chạy kiểm mọi game dùng nó. Ưu tiên thấp. (Claude đề xuất trong mục 1; Clair mới chốt phần 1A, mục này chưa chốt riêng.)

## Luật đã chốt

- 06/12 · **Không sắp xếp lại thư mục repo.** Dời file làm gãy import giữa các game, link đã lưu, bộ nhớ đệm Sunny Farm.
- 06/12 · **Tờ tham khảo ChatGPT mới lưu ở thư mục dự án** (project files, theo `<game>/<việc>/`), repo chỉ ghi đường dẫn (Clair chọn 1A). Lý do: repo đang công khai, mỗi tờ khoảng 2 MB. Tờ cũ đã nằm trong repo thì để nguyên.
- 06/12 · **Spin-off và Fashionista:** mỗi game nhỏ chơi độc lập, ván, tiền, cấp riêng; coi là bản thử, Fashionista chỉ lấy hệ thống hợp. Ca làm thêm trong Fashionista mở chính game nhỏ ở chế độ ca (đã chốt ở 3.3c). Khi đưa một hệ thống vào thế giới Fashionista: import phần luật chơi thuần (tính sao, lương, câu hỏi), giao diện và ván lưu Fashionista tự làm; sửa file lõi thì chạy kiểm của cả game nhỏ lẫn Fashionista.
- 06/12 · Không viết tài liệu riêng cho phong cách âm thanh, hướng dẫn repo, hướng dẫn icon: ghi gọn vào file sẵn có (đầu file âm thanh chung, README).

## Bàn giao gần nhất

- 06/12/2026: Tạo file này để ghi các mục Clair duyệt sau khi đánh giá đề xuất ChatGPT. Chưa làm việc nào. Phiên sau nên làm icon trước (ưu tiên cao).

## Đã bác

## Đã xong
