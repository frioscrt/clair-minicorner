# Mini Corner · việc treo chung

Việc đụng tới nhiều game cùng lúc (trang chính, icon, âm thanh, luật vẽ, cách lưu tham khảo). Việc riêng của từng game nằm trong `games/<game>/VIEC-TREO.md`. Đầu phiên làm việc chung đọc file này trước.

Nguồn: Clair đưa 5 đề xuất của ChatGPT, Claude đánh giá (trang https://claude.ai/artifact/W2Kn1CHCUWgqHT4u1mWzUN), Clair duyệt từng mục ngày 06/12/2026. Mỗi việc dưới đây làm ở một phiên riêng.

## Đang treo

- [ ] 11/12 · **Chỉnh nhẹ dáng Lina cho dễ mặc đồ** (Clair chốt "1 xong rồi 3"; dáng chốt cuối: B). Lý do: đồ trên tờ ChatGPT vẽ lên ma-nơ-canh thân tròn, tay khép sát; Lina thân thẳng đuột, tay dài mảnh dang xa, chân hơi dài nên đồ mặc lên trông kì (ảnh `thiet-ke/pixel-hoa/thu-77/1-so-voi-to-77.png`).
  - Cách 1 (đang làm): prompt `thiet-ke/prompt-lina-chinh-dang.md` phần 1, gửi kèm `thiet-ke/dang-lina-chinh/lina-gui-kem.png`. ChatGPT vẽ 3 cột: hiện tại / B chỉnh nhẹ / C búp bê hơn, hàng dưới mặc đồng phục. Clair chọn B hoặc C. **11/12 Clair gửi tờ (`thiet-ke/dang-lina-chinh/to-chinh-dang.jpg`) và chọn C** (tay chạm hẳn thân, hông và đùi rõ hơn). Lưu ý: cột A trên tờ không giống Lina thật (ChatGPT vẽ chân, tay ngắn hơn), nên lấy dáng cột C làm đích, đo trên tờ rồi quy về khung 72 × 144; đừng lấy độ chênh A → C. Rủi ro của C: quần short, tất, quần bó cũ dễ hở/lệch; dáng đi, vẫy tay dễ dính tay vào thân, soát kỹ.
  - Phiên sau (khi có tờ): sửa người Lina trong `games/fashionista/lina-hd.js` (tay khép, tay ngắn hơn chút, hông nới, chân ngắn hơn chút; đầu và mặt giữ). Đồ vẽ qua `XF` tự theo dáng; **đồ điểm ảnh** (`pixelItem`, set Limited, tờ 77, tủ đồ px, đồng phục, tóc px) đặt toạ độ cứng nên phải soát từng món. Soát đủ 8 dáng bằng `do/set/cong-cu/chk.mjs`, cả NPC mượn `drawLina` (Lumis Café, Your Idol, dáng nam). Ảnh trước/sau cho Clair duyệt. Việc lớn, có thể chia 2 phiên (người + đồ vẽ hình / đồ điểm ảnh).
  - **11/12 phiên 1 (nhánh `claude/elegant-hawking-odfpjf`, chưa gộp):** đã sửa người. Đo lại tờ thì chân Lina thật đã gần bằng cột C, nên **giữ chiều dài chân và chiều cao**, chỉ làm: hông + đùi + bắp chân nở ra (bảng `CURVE` trong `lina-hd.js`, phình trong vòng 10 điểm quanh giữa người, phần ngoài như tay chỉ dời ra chứ không phình), tay khép sát thân và ngắn hơn chút (`ARM`, `HAND` trong `dang.js`, dáng cũ ghi ở đó), tay vẽ đè lên quần/váy thay vì bị váy che (`armsOver`). Đồ vẽ hình và đồ điểm ảnh đều tự theo. Ảnh so cũ/mới: `thiet-ke/dang-lina-chinh/truoc-sau-1.png`. Đã soát nhanh: áo, váy liền, quần, chân váy (sửa hanfu bị trắng), các dáng đi/chạy/vẫy/chống hông/tay sau lưng, NPC nam, NPC cao. **Chưa soát:** tất, giày, túi, vòng tay, đồ cầm tay (`phu-kien.js` có vài toạ độ cổ tay cứng: dòng 306, 467, 635, 645), cánh/áo choàng, tạp dề Lumis Café (`rowFor`), Your Idol. 11/12 Clair xem ảnh, chê hông C to quá kì, **đổi sang B**: giảm độ nở hông/đùi còn khoảng một nửa (`CURVE`), tay giữ khép. Ảnh so: `truoc-sau-2.png`. Clair chê dáng tay kì (khuỷu gập ra ngoài, bàn tay to đè váy): đổi tay buông gần thẳng từ vai, hơi chếch theo hông, bàn tay thon nhỏ hơn khi buông thường (dáng tạo pose giữ cỡ cũ). Ảnh so: `truoc-sau-3.png`. Clair vẫn chê dáng cánh tay: làm tay thon hơn (bán kính 2.9/2.3), ngắn hơn (bàn tay tới giữa hông như tờ B), vẽ tay sau thân để có nét viền tách khỏi người. Ảnh so: `truoc-sau-4.png`. **Chờ Clair duyệt** rồi mới soát nốt và gộp.
  - Cách 3 (sau cách 1): xuất ảnh ma-nơ-canh dáng mới, ghép khối BODY (phần 2 của file prompt) vào khuôn `luat-ve-chung.md` mục 7, ghi vào bước dây chuyền `pixel-hoa/README.md`.

- [ ] 08/12 · **Dây chuyền ảnh ref → pixel art bằng code** (Clair chốt 08/12). Lý do: Claude nhìn ảnh ChatGPT vẽ lại bằng code thì ra không giống và xấu. Cách đã chốt: dùng công cụ dọn ảnh có sẵn rồi Claude chỉnh, **giữ khung người `drawLina`**:
  - Bước 1, dọn ảnh: ảnh ChatGPT → đưa về lưới pixel thật, gom màu. Thử `proper-pixel-art` (PyPI, KennethJAllen, làm riêng cho ảnh GPT-4o) trước; trượt thì thử Pixel Snapper (`Hugo-Dz/spritefusion-pixel-snapper`) hoặc `harjeb/perfectPixel`. Kiểm giấy phép trước khi dùng.
  - Bước 2, ép màu: đổi mọi màu về bảng màu `thiet-ke/luat-ve-chung.md` mục 3 (màu da theo `SKINS`).
  - Bước 3, xuất ra code: mỗi món thành mảng màu/lệnh vẽ mà game đọc được.
  - Bước 4, người: thân, mặt, dáng **luôn vẽ bằng `drawLina`**, từ ảnh ref chỉ lấy tóc, quần áo, phụ kiện, nắn cho vừa khung 72 × 144 rồi đắp lên. Đồ vật không phải người thì dùng thẳng kết quả bước 3.
  - Bước 5, Claude chỉnh tay theo luật vẽ: viền không đen (mục 1), đèn trên trái, mắt hai chấm sáng, má hồng.
  - Dùng lại được ở dự án khác: phần chung (bước 1–3, không dính `drawLina`) chép một bản vào repo `tools` (theo luật số 9 của bộ chung), ghi rõ bản gốc ở đâu; sửa thì sửa cả hai.
  - Thử đầu tiên trên một tờ tham khảo có sẵn, đặt ảnh gốc, ảnh dọn xong và bản code cạnh nhau cho Clair so. Có một ca cố ý sai (ảnh không phải pixel art) để chắc máy dò lưới biết báo trượt.
  - **08/12 đã dựng bước 1–4** ở `thiet-ke/pixel-hoa/` (hướng dẫn trong `README.md` ở đó), phần chung chép sang repo `tools/pixel-hoa/`. `proper-pixel-art` (MIT) cài được nhưng máy phiên chặn chạy thư viện tải về, nên Claude tự viết bước dọn. Phát hiện: tờ ChatGPT **không có lưới pixel đều** (ô to nhỏ lệch, JPEG nhoè), máy dò báo trượt; nên chọn cỡ bằng tay (`--vat N`: vật rộng N ô theo cỡ trên người Lina). Máy kiểm `kiem.py` qua 6/6 ca, có 3 ca phải trượt. Thử trên tờ 33 Fairy Garden (áo, váy, vương miện, túi): ảnh ở `thiet-ke/pixel-hoa/thu-fairy-garden/`, chưa qua bước 5 chỉnh tay, chưa đưa vào game.
  - 08/12 Clair chốt: (1) thêm họ xanh lá vào bảng chung (luật vẽ mục 3 + `bang-mau-minicorner.json`, họ `la`), (2) bản thử đủ gần, làm tiếp bước 5, (3) làm trọn 3 món Fairy Garden trước, bình tưới vẽ tay sau.
  - **08/12 xong 3 món Fairy Garden** (vương miện, áo lá, váy cánh hoa) qua cả 5 bước, đã thay hình trong Fashionista (giữ mã món, ván lưu không đổi). Thông số ở `thiet-ke/pixel-hoa/README.md` mục "Đã đưa vào game". Ảnh so cũ / mới / ref chờ Clair duyệt (PR nhánh `claude/lucid-curie-64q8jl`). Còn treo: 6 món còn lại của Fairy Garden (váy liền, cánh, tất, giày, bình tưới, vòng tay) và 3 set Mermaid, Autumn, Snow (việc treo bên Fashionista) có thể làm bằng dây chuyền này.

- [ ] 06/12 · **Icon riêng + cài ra màn hình chính cho 6 game** (Fashionista, Lumis Café, Lumi Boutique, Lumi Sparkle, Lumi Curl, Your Idol). Ưu tiên cao. Clair chốt:
  - Máy dùng: laptop, iPhone, iPad, Android, nên phải đủ cả hai kiểu icon.
  - Trang chính Mini Corner **không** cần cài như app: giữ icon tab + icon iPhone hiện có, không thêm manifest.
  - Chơi có mạng, **không** cần offline: không thêm bộ nhớ đệm (service worker), không đụng `games/sunny-farm/sw.js`.
  - Mỗi game: `apple-touch-icon` 180 (iPhone/iPad chỉ đọc cái này), icon tab, `manifest.webmanifest` riêng trong thư mục game (icon 192 + 512, tên, tên ngắn, màu, `start_url`/`scope` = `./`, `display: standalone`). Mẫu: Sunny Farm.
  - Hình: một biểu tượng, không chữ, mỗi game một màu nền, theo `thiet-ke/luat-ve-chung.md` (không theo "4–6 màu" của ChatGPT). Gợi ý Claude, Clair chốt hình khi làm: Fashionista mặt Lina hoặc nơ (tránh trùng móc áo của Boutique), Lumis Café ly nước, Boutique móc áo/váy, Sparkle giày lấp lánh, Curl tóc xoăn hoặc kéo + lược, Your Idol điện thoại có tim. Android cắt tròn icon nên chừa lề.
  - Quy trình: ChatGPT vẽ một tờ 6 icon → Claude vẽ lại bằng code → xuất PNG.
  - 07/12: Clair đổi ý, **tận dụng hình có sẵn, không vẽ lại** (bỏ bước ChatGPT vẽ tờ) và muốn Android cài được. Đã làm ở PR "icon + cài app": mỗi game icon 512/192/180/32 + manifest, bản đầu Claude chọn hình ; Clair chốt hình 07/12: Fashionista mặt Lina, Your Idol tim đôi, Café ly latte, Boutique túi mua sắm, Sparkle máy ảnh, Curl máy sấy. Không thêm service worker (Chrome không còn bắt buộc; đã thử: Chrome hiện lời mời cài cho cả 6 game, trang chính thì không). Còn treo: Your Idol chưa có nút sao lưu; lời nhắc chuyển ván iPhone mới ghi ở README, chưa có trong game.
  - **Ván lưu trên iPhone/iPad:** app thêm ra màn hình chính lưu riêng, tách khỏi Safari. Kèm hướng dẫn chuyển ván: sao lưu trong Safari → mở app → mở bản sao lưu (Fashionista và 4 tiệm đã có nút sao lưu; Your Idol cần kiểm). Đổi icon sau khi đã thêm thì phải xoá và thêm lại.
- [ ] 06/12 · **Bổ sung luật vẽ + bảng tờ tham khảo** (ưu tiên trung bình, chỉ sửa tài liệu). Clair duyệt:
  - `thiet-ke/luat-ve-chung.md`: điền mục 5 cỡ của Lumi Curl, Lumi Sparkle, Sunny Farm; ghi khối STYLE trong `fashionista/icon/PROMPT-ICON.md` lệch luật viền (dùng viền đậm).
  - Thêm một bảng "tờ tham khảo" trong `thiet-ke/`: tờ · game · lưu ở đâu · vẽ lại trong file nào · tình trạng (chờ vẽ / đã vẽ lại / đang là hình tạm). "Đã duyệt" = Clair gộp PR, không cần cột riêng.
  - Thêm vào bước bàn giao (skill `/ban-giao` ở repo `tools`) một dòng: có tờ tham khảo mới thì ghi vào bảng.
- [ ] 06/12 · **Sửa README** (theo đề xuất mục 6): README đang lỗi thời (chỉ kể 3 game, gọi trang chính là "trang tạm"). Kể đủ các game, các thư mục chung (`thiet-ke/`, `games/chung/`, `assets/`), trỏ tới file này; khi làm icon thì thêm vài dòng về icon/manifest vào README (không tạo file hướng dẫn riêng). Có thể làm chung phiên với việc trên.
- [ ] 06/12 · **Hướng dẫn chơi từng bước cho 7 game.** Bạn Clair chơi thử thấy vào chơi luôn khó hiểu. Clair chọn kiểu **"B kèm trang Cách chơi"** (ảnh mẫu: thư mục dự án `huong-dan/`):
  - Lần chơi đầu: một nhân vật của game nói ở khung dưới (mặt + tên + lời), ngón tay pixel chỉ đúng chỗ cần chạm, viền vàng quanh chỗ đó. Người chơi bấm thật từng bước, có nút Bỏ qua, xong thì không hiện lại. Trong lúc hướng dẫn game không phạt (khách không mất tim, không tính giờ…).
  - Menu có nút **Cách chơi**: trang 3–4 ô có hình, có nút "Chơi lại hướng dẫn".
  - Lời: tiếng Việt đơn giản cho người chơi, câu ngắn, có bản tiếng Anh nếu game có hai thứ tiếng.
  - Bộ chung: `games/chung/huong-dan.js` (`guide.say`, `howTo`, `seen/markSeen/forget`, `sceneRect`; cách dùng ở đầu file). Game tự quyết bước nào nói gì theo việc người chơi đang làm. Mẫu lắp: Lumis Café (`runGuide`, `showHowTo` trong `index.html`).
  - Mỗi game một phiên:
    - [x] Lumis Café (Mira dẫn khách đầu tiên).
    - [ ] Sunny Farm (gợi ý: Beary hoặc nhân vật nông trại dẫn: gieo hạt → tưới → thu hoạch → bán; có màn chọn người chơi trước).
    - [x] Lumi Boutique (Madame Rose dẫn khách đầu tiên: cửa → bong bóng → kệ còn thiếu → món hợp nhất → Xong).
    - [x] Lumi Curl (Suri dẫn khách đầu tiên: cửa → bong bóng → ảnh mẫu → từng dụng cụ và đúng lựa chọn trên khay theo ảnh → Sấy → Xong; trong lúc hướng dẫn chỉ cho cắt đúng kiểu được chỉ).
    - [x] Lumi Sparkle (chị Juno dẫn: bảng trend → Bắt đầu ca → chỉ món đúng ở câu quiz đầu, chọn sai được chọn lại → nhãn hồng → câu sau tự chọn; lần đầu vào phòng chụp chỉ thẻ để lật rồi chỉ thẻ giống nó, lật sai không mất tim. Hai phần nhớ riêng vì có ngày chưa vào phòng chụp).
    - [ ] Your Idol (dẫn tạo tài khoản → đăng bài → đi ngủ; điện thoại nhiều app nên chỉ dẫn những bước đầu).
    - [ ] Fashionista (game lớn nhất: chỉ dẫn những việc đầu tiên như đi lại, mở tủ đồ, thay đồ; phần sau để trang Cách chơi).
- [x] 06/12 · **Âm thanh cho 5 game Port Lumi** (Fashionista + 4 tiệm). Clair muốn **hay và phong phú, có cả tiếng Lina di chuyển**. Clair chốt 06/12: **trộn hai cách**: tiếng giao diện + nhạc nền tự tạo bằng Web Audio; tiếng đời thường (bước chân, cửa, vải, xu, máy pha, kéo, máy sấy…) dùng file thu sẵn CC0 (đổi sang .mp3 cho iPhone), ghi nguồn ở `games/chung/tieng/NGUON.md`. Sunny Farm và Your Idol giữ tiếng của chúng. Chia 5 PR, mỗi PR một phiên:
  - [x] PR 1 bộ chung `games/chung/am-thanh.js` + Fashionista (PR #100, gộp 06/12): tiếng bấm, mở/đóng, xu, mua, lên cấp, thông báo, điện thoại, chụp ảnh + sao, thắng/thua Runway, cửa khi ra/vào nhà, vải khi thay đồ/lục kệ, lật lịch; bước chân Lina theo mặt đường (gỗ trong nhà, thảm ở Boutique và sảnh Runway, đá ngoài phố, tuyết ngoài phố mùa đông; cỏ để dành cho Boho Beach); 3 bài nhạc `song/am-nhac.js` (nhà, phố, tiệm; 19:00–6:00 chậm và êm hơn); công tắc Tiếng/Nhạc ở Menu, dùng chung mọi game. File nghe thử ở thư mục dự án `am-thanh/nghe-thu-pr1-v2/` (bản đầu 8-bit ở `nghe-thu-pr1/`, Clair chê: muốn vui tươi, nhộn, dễ thương, không 8-bit; nhạc cụ giờ là kalimba, chuông, piano điện, đàn gảy, huýt sáo, trống nhẹ + vang phòng, mỗi bài 16 ô A+B). Đã bác: nhạc Suno (gói miễn phí chỉ dùng cá nhân, repo công khai).
  - [x] PR 2 Lumis Café: máy pha, đá, rót nước + nhạc quán (PR #104, gộp 06/12).
  - [x] PR 3 Lumi Boutique: móc áo, vải + nhạc tiệm (PR #101, gộp 06/12).
  - [x] PR 4 Lumi Sparkle: lật thẻ, đúng/sai câu đố + nhạc tiệm (PR #103, gộp 06/12).
  - [x] PR 5 Lumi Curl: xịt nước, kéo, máy sấy + nhạc salon (PR #102, gộp 06/12).
  - Cách gắn cho tiệm: `import * as SND from "../chung/am-thanh.js"`, khai tiếng riêng bằng `registerSounds`, bài riêng bằng `registerSongs`, gọi `SND.music("ten")`. Ở chế độ ca (`?shift=1`) module tự không phát nhạc (nhạc Fashionista vẫn chạy), tiếng lẻ vẫn kêu. Tiếng thu sẵn tìm được qua bản sao Kenney trong repo GitHub `series-ai/jam-ready-assets` (tải file thật ở `media.githubusercontent.com/media/series-ai/jam-ready-assets/main/kenney-<gói>/audio/Audio/<tên>.ogg`; kenney.nl, freesound, opengameart bị chặn mạng ở đây). Gói Kenney có sẵn: impact-sounds, rpg-audio, interface-sounds, casino-audio (lật bài cho Sparkle).
  - iPhone: gạt nút im lặng thì Web Audio cũng im, đó là bình thường.

## Luật đã chốt

- 06/12 · **Không sắp xếp lại thư mục repo.** Dời file làm gãy import giữa các game, link đã lưu, bộ nhớ đệm Sunny Farm.
- 06/12 · ~~Tờ tham khảo ChatGPT mới lưu ở thư mục dự án, repo chỉ ghi đường dẫn (1A).~~ **08/12 Clair đổi:** Clair chuyển sang tài khoản Claude khác, thư mục dự án không đi theo, nên tờ tham khảo, prompt và bản nháp truyện **lưu thẳng vào repo**. Tờ mới lưu JPEG chất lượng 90 (khoảng 0,4–0,7 MB/tờ thay vì 2 MB). Bảng tra đường dẫn cũ → mới: `thiet-ke/tham-khao-da-chuyen.md`.
- 06/12 · **Spin-off và Fashionista:** mỗi game nhỏ chơi độc lập, ván, tiền, cấp riêng; coi là bản thử, Fashionista chỉ lấy hệ thống hợp. Ca làm thêm chơi ngay bên trong Fashionista (đã chốt ở 3.3c): trò chơi của tiệm hiện trong game mẹ ở chế độ ca, cấp và kết quả theo ván Fashionista, không đụng ván của bản game nhỏ chơi riêng. Khi đưa một hệ thống vào thế giới Fashionista: import phần luật chơi thuần (tính sao, lương, câu hỏi), giao diện và ván lưu Fashionista tự làm; sửa file lõi thì chạy kiểm của cả game nhỏ lẫn Fashionista.
- 06/12 · Không viết tài liệu riêng cho phong cách âm thanh, hướng dẫn repo, hướng dẫn icon: ghi gọn vào file sẵn có (đầu file âm thanh chung, README).

## Bàn giao gần nhất

- 07/12/2026 (icon): làm xong icon + manifest cho 6 game từ hình có sẵn, công cụ tạo lại ở `thiet-ke/icon-game/tao-icon.mjs`. Kiểm bằng Chromium giả lập Pixel 7 (có cửa sổ, qua xvfb): 6 game hiện lời mời cài, trang chính báo không có manifest. Chưa thử trên máy thật. Clair đã chốt hình (A/B/A/B/C/B).
- 06/12/2026 (âm thanh PR 1): xong bộ tiếng chung + Fashionista, xem mục Âm thanh ở trên. Kiểm bằng Playwright: chưa chạm thì im, chạm rồi có bước chân gỗ + nhạc, ra phố đổi sang bước chân đá, tắt Nhạc thì im hẳn. Chưa kiểm trên máy thật của Clair. Phiên sau: PR 2 Lumis Café.
- 06/12/2026: Tạo file này để ghi các mục Clair duyệt sau khi đánh giá đề xuất ChatGPT. Chưa làm việc nào. Phiên sau nên làm icon trước (ưu tiên cao).

## Đã bác

## Đã xong
