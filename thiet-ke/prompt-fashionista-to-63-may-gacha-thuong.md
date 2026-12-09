# Prompt ChatGPT · Fashionista: bảng máy gacha thường Lumi Capsule (tờ 63)

Viết 09/12/2026 cho lộ trình 8.1 (máy gacha thường trên phố Neon Y2K). Thân máy, chuỗi quay, viên nang, khung độ hiếm, vé, mảnh đã có ở **tờ 37** (`games/fashionista/tham-khao/lo-trinh/37-may-gacha-neon.jpg`). Tờ 37 còn thiếu bảng máy (màn chính khi chạm máy) và màn kết quả, nên tờ 63 chỉ vẽ hai thứ đó, cùng nét tờ 37. Luật ở `games/fashionista/song/gacha-thuong.js`. Số trong ô là số tạm, Clair đổi thì sửa chữ trong ô trước khi gửi.

## Cách gửi

- Một tin nhắn, chép nguyên khung chữ tiếng Anh trong ô. Khối STYLE RULES ở cuối là luật vẽ chung, đừng xoá.
- **Đính kèm** (để sẵn ở thư mục dự án `prompt/may-gacha-thuong-63/`): `a-to-37-may-gacha-neon.jpg` (nét + màu phải theo tờ này), `b-to-59-bang-may-pearl.png` và `c-to-61-ket-qua-pearl.png` (chỉ để biết bảng máy Pearl bày thế nào, máy thường phải nhìn khác: đồ chơi nhựa hồng neon, không sang trọng).

**Soát khi nhận ảnh:** viền có đen không, có chỗ mờ / phát sáng mịn không, chữ có sai không, khung có giữ dáng ngang 2:1 không, ba viên nang thường / hiếm / rất hiếm có giống tờ 37 không, nút "FREE" có rõ không. Lỗi thì nhắn ChatGPT sửa đúng chỗ đó. Ảnh đạt thì gửi tớ trong thread.

---

## Tờ 63 · Bảng máy + kết quả

```
Draw a reference sheet titled "Lumi Capsule — Machine Screen & Results (Pixel UI)". Game UI mockups for the everyday capsule machine on the Neon Y2K street. Use EXACTLY the same machine, capsules, rarity frames, tickets and pixel style as the first attached sheet (Neon Y2K — Capsule Machine). The second and third attached sheets belong to a different, luxury machine: use them ONLY to know which information and buttons a machine screen needs; this machine must look different: a fun pink plastic toy machine with neon accents, playful, not elegant. The game screen is landscape, 2 : 1 (about 430 x 210 game pixels), so every mockup is a wide 2 : 1 panel.

Mockup A "Machine screen" (one big 2 : 1 panel), containing:
- A title sign at the top like a small neon shop sign: "LUMI CAPSULE".
- The capsule machine from the first sheet on the left, about two thirds of the panel height, lights on.
- On the right, a "Today" card: a sun icon with "Free spin ×1" and a small "every morning" line.
- A pity meter: a row of 10 small star slots, 7 filled, with the text "Rare in 3".
- A small status bar: Spin Ticket icon "× 4" · coin icon "1250".
- Two big main buttons side by side: "SPIN ×1" (pink button, shows a sun icon "FREE" when the free spin is ready, otherwise a ticket icon "1") and "SPIN ×10" (lavender button, shows a ticket icon "10").
- A smaller row of secondary buttons: "Buy 1 · 80" · "Bought today 1/2" (a small grey pill) · a small round "?" button for the rules · a small "X" close button in the top-right corner.
Mockup B "No spins left" (a smaller 2 : 1 panel): the same screen, the free spin card says "Come back tomorrow" with a moon icon, the spin buttons are greyed out, and "Buy 1 · 80" is the only bright button.
Mockup C "Rules" (a smaller 2 : 1 panel): the "?" popup as a cream card with the 3 capsules from the first sheet and their odds: "Very rare 5%" · "Rare 25%" · "Common 70%", plus two short lines "10 spins = 1 rare guaranteed" and "Only items you don't own yet".

Mockup D "×1 result" (one big 2 : 1 panel): night-street background darkened, the opened capsule halves at the bottom, one big Rare card (lavender frame with stars, from the first sheet) with a clean whole item icon centered (a pair of platform boots), the item name "Platform boots" on a lavender ribbon, a "NEW!" pink badge, and two buttons: "SPIN AGAIN" and "BACK".
Mockup E "×10 result" (one big 2 : 1 panel): a grid of 10 cards in 2 rows of 5, each card framed by its rarity (mint for common, lavender with stars for rare, gold with crown for very rare, exactly the frames of the first sheet), a clean whole item icon centered in each (simple fashion items: a T-shirt, jeans, sneakers, a beret, socks, a cardigan, a mini skirt, a cap, a kimono dress, a scarf), a short name under each, "NEW!" badges. One card shows coins instead of an item: "+60 coins" with a small coin pile. Buttons at the bottom: "SPIN ×10 AGAIN" and "BACK".

Row "Parts" (cut out, one per card): Spin ×1 button (normal, pressed, disabled, FREE version) · Spin ×10 button (normal, pressed, disabled) · Small button (normal, disabled) · Close button · Pity star meter (empty, half, full) · Status pill · Free spin card (ready, used) · "NEW!" badge · Coin card

COLORS FOR THIS SHEET (overrides the palette line below): use the colors of the first attached sheet: hot pink #ff6fae, candy pink #ffc2d1, lavender #b8a2ff, mint #8fe3cf, butter #ffd86b, neon night purple #3b2c6b for dark backgrounds. Even on dark purple the outline is never black: dark parts get a darker violet outline.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow. Neon lights and sparkles are solid pixel shapes.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color. Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume with about 5 shades per color. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Dark details use plum-brown #5a3a4a, not black.
- Text in the UI is a clean chunky pixel font, short and spelled correctly. Buttons are big enough to tap on a phone.
- Sheet layout: soft pale-pink background like the first sheet, a rounded pink title bar at the top-left, the mockups large at the top, the parts row below in rounded cream cards with short English labels. Nothing overlapping the card edges.
```
