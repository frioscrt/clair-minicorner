# Prompt ChatGPT · Fashionista: giao diện máy gacha đặc biệt Maison Pearl (tờ 58–62)

Viết 08/12/2026. Clair chê giao diện quay đang có (ảnh 3–6) nhìn xấu, muốn có tờ ref rồi mới vẽ lại bằng code. Luật máy giữ nguyên (`games/fashionista/song/gacha.js`), các tờ này chỉ để thay phần nhìn. Đánh số tiếp sau tờ 57 (55–57 là cảnh mở đầu Chương 4).

## Tờ nào đã nhận

Chưa nhận tờ nào.

## Cách gửi

- Mỗi tờ một tin nhắn, chép nguyên khung chữ tiếng Anh trong ô. Gửi cả 5 tờ trong **cùng một cuộc trò chuyện ChatGPT** cho cùng nét. Khối STYLE RULES ở cuối mỗi ô là luật vẽ chung, đừng xoá.
- **Đính kèm:** mọi ảnh để sẵn trong thư mục dự án `prompt/may-gacha-58-62/`. Tin đầu tiên (tờ 58) đính kèm cả bộ chung; các tờ sau chỉ cần thêm ảnh riêng của tờ đó (cùng cuộc trò chuyện nên ChatGPT vẫn nhớ bộ chung).

| Tờ | Ảnh đính kèm |
|---|---|
| 58 · Thân máy | bộ chung: `a-lina-hien-tai.png`, `b-to-39-lantern-tide-gala.jpg`, `c-to-40-virtual-realm.jpg`, `d-to-37-may-gacha-neon.jpg` · riêng: `58-may-sau-kinh-sanh.png`, `58-chua-mo-phu-vai.png` |
| 59 · Bảng máy | `59-bang-may-hien-tai.png`, `59-ngay-may-dong.png`, `e-gala-banner.jpg`, `f-virtual-banner.jpg` |
| 60 · Màn quay | (không cần thêm) |
| 61 · Kết quả ×1 / ×10 | `61-ket-qua-quay-10-hien-tai.png` |
| 62 · Xem set + đổi mảnh | `62-xem-set-hien-tai.png` |

Ảnh "hiện tại" là để ChatGPT biết có những nút, chữ gì; prompt đã dặn đừng chép cách bày của nó.

**Soát khi nhận ảnh:** viền có đen không, có chỗ mờ / phát sáng mịn không, chữ có sai không, thiếu nút nào không, khung có giữ dáng ngang 2:1 không, viên ngọc 4 độ hiếm có khác nhau rõ không. Lỗi thì nhắn ChatGPT sửa đúng chỗ đó, đừng vẽ lại cả tờ. Ảnh đạt thì gửi tớ trong thread.

**Tên trong prompt:** "Maison Pearl", "Pearl Ticket" là tên đang có trong game. Muốn đổi thì sửa chữ trong ô trước khi gửi.

---

## Tờ 58 · Thân máy ngọc trai ở sảnh Lumi Tower

```
Draw a reference sheet titled "Maison Pearl — Special Gacha Machine (Pixel)". Gacha art for a cute fashion life-sim game. This is a luxury limited-event machine that stands inside the glass lobby of an office tower, so it must look more elegant and precious than the attached pink Neon capsule machine (fourth image), but in EXACTLY the same chibi pixel style as the attached set sheets (second and third images). Use the attached image of Lina (first image) ONLY for scale: the machine is about as tall as Lina. No people anywhere except the single scale silhouette in Panel 1.

Panel 1 "Machine in the lobby" (a wide card): a side-view glass office lobby (white floor, tall glass doors, a small potted plant), the machine standing behind the glass, and a plain pale silhouette of Lina's outline next to it for height. Show the machine in 3 states side by side, same scale:
1. Covered: under a draped ivory cloth with gold tassels and a small hanging tag "MAISON PEARL · COMING SOON".
2. Closed: uncovered, lights off, a small "CLOSED" sign hanging on the crank.
3. Open: lights on, the small screen shows the current banner colors, the lantern on top lit.

Panel 2 "Machine close up" (one big card, front view, about 4 times bigger): a tall elegant machine shaped like an open pearl oyster shell on a pedestal: a big clear glass globe full of pearls of many pastel colors, the globe held by a pearl-white shell frame with gold trim, a small golden lantern on the very top, a midnight-navy body with gold edges, a small screen in the body for the banner, a big gold crank handle on the left, a pearl exit tray on the right with a little velvet cushion, a gold plate reading "MAISON PEARL", a small slot for tickets. Pearl sparkles drawn as single solid pixels.

Row "Pearls" (the capsules this machine drops, one per card, same size, 24 x 24, plus a large copy): Gift Pearl (plain cream pearl) · Common Pearl (mint pearl with a white shine) · Rare Pearl (lavender pearl with a small silver star) · Set Pearl (gold-and-pink pearl with a tiny crown and sparkle pixels, clearly the most precious)

Row "Small parts": Pearl Ticket (16 x 16 icon and a large copy: an ivory ticket with a pearl hole and a gold edge) · Shard (16 x 16: a small pearl fragment with a pink glint) · Lit Lantern (the top lantern on) · Unlit Lantern (the top lantern off)

COLORS FOR THIS SHEET (overrides the palette line below): midnight navy #3a4090, gold #f2c444, warm amber #ffc878, pearl white #e9ecff, ivory cloth #f4ead8, cream #fff6ea, pearl colors pink #ff9fc0, mint #6fd6d0, butter #ffe27a, lavender #a58cff. Even on navy the outline is never black: navy parts get a darker navy-violet outline.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-cream background, a rounded navy title bar at the top-left, a column of category labels on the left, and a neat grid of rounded cream cards with thin gold edges, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 59 · Bảng máy (màn chính khi chạm vào máy)

```
Draw a reference sheet titled "Maison Pearl — Machine Screen (Pixel UI)". Game UI mockups for the special gacha machine from the previous sheet, same style and colors. The game screen is landscape, 2 : 1 (about 430 x 210 game pixels), so every mockup is a wide 2 : 1 panel. Use the attached screenshots of the current screen ONLY to know which information and buttons exist; do not copy their layout, they look plain and crowded. Make it feel like opening a luxury jewelry box: a navy velvet frame with gold corners and pearl studs, a cream inner page, everything big, clear and tappable. No people anywhere.

Mockup A "Open day" (one big 2 : 1 panel), containing:
- A title ribbon at the top: "MAISON PEARL".
- The machine from the previous sheet on the left side, about half the panel height, lit.
- Two banner tabs above the banner, like jewelry box tabs with a small round set icon each: "Lantern Tide Gala" (selected, gold edge) · "Virtual Realm" (not selected).
- The selected event banner (use the attached Lantern Tide Gala banner art) in a gold frame, big, in the middle-right.
- A pity meter under the banner: a row of 10 pearl slots, 6 filled, with the text "Set piece in 12".
- A small status bar: Pearl Ticket icon "× 3" · coin icon "4750" · shard icon "10/30".
- Two big main buttons side by side: "SPIN ×1" (ivory pearl button, shows a ticket icon "1") and "SPIN ×10" (gold button with a small ribbon "SET PIECE CHANCE", shows a ticket icon "10").
- A smaller row of secondary buttons: "Buy 1 · 120" · "Buy 10 · 1200" · "Set & Shards" · a small round "?" button for the rules · a small "X" close button in the top-right corner.
Mockup B "Closed day" (a smaller 2 : 1 panel): the same screen, but the machine lights are off, the two spin buttons are greyed out with a small lock, and a hanging gold plaque over the banner reads "OPENS SUNDAY · AUTUMN 7".
Mockup C "Rules" (a smaller 2 : 1 panel): the "?" popup as a cream card with 4 colored pearl icons and their odds: "Set piece 4%" · "Rare 16%" · "Common 40%" · "Small gift 40%", plus two short lines "30 spins = 1 set piece guaranteed" and "Duplicate = 10 shards".

Row "Parts" (cut out, one per card): Frame corner (gold with pearl) · Banner tab selected · Banner tab normal · Spin ×1 button (normal, pressed, disabled) · Spin ×10 button (normal, pressed, disabled) · Small button (normal, disabled) · Close button · Pity meter (empty, half, full) · Status pill

COLORS FOR THIS SHEET (overrides the palette line below): midnight navy #3a4090, gold #f2c444, warm amber #ffc878, pearl white #e9ecff, cream #fff6ea, pearl colors pink #ff9fc0, mint #6fd6d0, butter #ffe27a, lavender #a58cff. Even on navy the outline is never black: navy parts get a darker navy-violet outline.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Text in the UI is a clean chunky pixel font, short and spelled correctly. Buttons are big enough to tap on a phone.
- Sheet layout: soft pale-cream background, a rounded navy title bar at the top-left, the mockups large at the top, the parts row below in rounded cream cards with short English labels. Nothing overlapping the card edges.
```

---

## Tờ 60 · Màn quay (viên ngọc mở ra)

```
Draw a reference sheet titled "Maison Pearl — Spin Animation (Pixel)". Animation key frames for the special gacha machine, same style and colors as the previous two sheets. No people anywhere.

Row "Spin" (6 frames in a row, each a 2 : 1 game screen panel, dark navy velvet background with a soft spotlight drawn as a flat lighter circle, no blur):
1. Ticket In: a Pearl Ticket sliding into the machine slot.
2. Crank Turning: the gold crank turned, pearls in the globe tumbling.
3. Pearl Drop: one pearl falls onto the velvet cushion in the middle of the screen, small bounce lines.
4. Pearl Shaking: the pearl wobbles, 4-6 sparkle pixels around it.
5. Pearl Opening: the pearl splits into two halves like a tiny oyster, a burst of solid pixel rays and stars.
6. Reveal: an empty rarity card frame floats up out of the open pearl, ready for the item (leave the inside empty).

Row "Rarity bursts" (frame 5 redrawn for each rarity, so the player can feel the rarity before the reveal, same size):
Gift (cream pearl, a few small white stars) · Common (mint pearl, mint rays) · Rare (lavender pearl, lavender rays and silver stars) · Set Piece (gold-pink pearl, big gold rays, pink petals and a small crown, the most dramatic)

Row "×10 Spin" (one wide 2 : 1 panel): ten pearls dropping in a neat row of 5 + 5 on a long velvet tray, each a different rarity color, one gold pearl glowing more (with solid pixel rays), and a small "SKIP" button in the corner.

COLORS FOR THIS SHEET (overrides the palette line below): midnight navy #3a4090, gold #f2c444, warm amber #ffc878, pearl white #e9ecff, cream #fff6ea, pearl colors pink #ff9fc0, mint #6fd6d0, butter #ffe27a, lavender #a58cff. Even on navy the outline is never black: navy parts get a darker navy-violet outline.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow. Light rays and sparkles are solid pixel shapes.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color. Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume with about 5 shades per color. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream).
- Palette: soft candy pastels. Dark details use plum-brown #5a3a4a, not black.
- Sheet layout: soft pale-cream background, a rounded navy title bar at the top-left, a column of row labels on the left, frames in rounded cream cards with thin gold edges, each with a short English label under it. Keep label text short and spelled correctly.
```

---

## Tờ 61 · Kết quả ×1 và ×10

```
Draw a reference sheet titled "Maison Pearl — Spin Results (Pixel UI)". Game UI mockups for the results after a spin, same style and colors as the previous sheets. The game screen is landscape 2 : 1. Use the attached screenshot of the current ×10 result ONLY to know what is shown; do not copy its layout (the item pictures there are cropped from a character and look messy). Here every item is shown as a clean, whole item icon on its own, centered in its card, like an inventory icon. Use simple fashion items as placeholders (a gown, a tiara, heels, a clutch, a sweater, socks, a hat, sneakers, a hoodie, a collar) and a folded fabric roll for the small gift. No people anywhere.

Mockup A "×1 result" (one big 2 : 1 panel): navy velvet background with solid pixel rays, one big Set Piece card in the middle (gold frame, crown on top) with a ball gown icon, the item name "Firework Night Ball Gown" on a gold ribbon, a "NEW!" pink badge on the corner, a small line "Lantern Tide Gala · Set piece", and two buttons: "SPIN AGAIN" and "BACK".
Mockup B "×10 result" (one big 2 : 1 panel): a grid of 10 cards in 2 rows of 5, each card framed by its rarity (cream for gift, mint for common, lavender with silver stars for rare, gold with crown for set piece), item icon centered, short name under it, a "NEW!" badge on new items. One card is a duplicate: its icon is a little faded with a "+10 shards" pearl-fragment badge. One card is a small gift with a fabric roll "Lace fabric ×1". A top bar shows Pearl Ticket "× 0" and shards "20/30". Buttons at the bottom: "SPIN ×10 AGAIN" and "BACK".

Row "Cards" (cut out, empty inside, same size, about 40 x 52): Gift card · Common card · Rare card · Set Piece card · Duplicate overlay · "NEW!" badge · "+10 shards" badge · Card back (navy with a gold pearl, for flipping)

COLORS FOR THIS SHEET (overrides the palette line below): midnight navy #3a4090, gold #f2c444, warm amber #ffc878, pearl white #e9ecff, cream #fff6ea, pearl colors pink #ff9fc0, mint #6fd6d0, butter #ffe27a, lavender #a58cff. Even on navy the outline is never black.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color. Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume with about 5 shades per color. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream).
- Palette: soft candy pastels. Dark details use plum-brown #5a3a4a, not black.
- Text in the UI is a clean chunky pixel font, short and spelled correctly. Buttons are big enough to tap on a phone.
- Sheet layout: soft pale-cream background, a rounded navy title bar at the top-left, the mockups large at the top, the cards row below in rounded cream cards with short English labels. Nothing overlapping the card edges.
```

---

## Tờ 62 · Xem set + đổi mảnh

Màn này có ma-nơ-canh mặc cả set, nên dán thêm khối FIT TO LINA (luật từ 08/12) để ma-nơ-canh đúng dáng Lina.

```
Draw a reference sheet titled "Maison Pearl — Set & Shard Exchange (Pixel UI)". Game UI mockup for the screen where the player sees the whole limited set and trades shards for missing pieces, same style and colors as the previous sheets. The game screen is landscape 2 : 1. Use the attached screenshot of the current screen ONLY to know what is shown; do not copy its layout (the item pictures there are cropped from a character and look messy). Use the attached image of Lina (first image of this chat) ONLY for body size and proportions (half-chibi, about 2.9 heads tall). Do not draw Lina or any person; the set is shown on a plain cream dress-form mannequin with a smooth egg-shaped head and no face.

FIT TO LINA (very important, the mannequin will be replaced by Lina's game sprite):
- The mannequin must have EXACTLY Lina's silhouette from the attached image: the same very big round head (about one third of the total height, as wide as about 1.7 times the shoulders), the same short neck, narrow shoulders, short arms hanging straight down beside the body, short legs, feet together. Trace her outline; do not use a smaller or more realistic head.
- Front view only, symmetric.

Mockup A "Set page" (one big 2 : 1 panel, like a page in a luxury lookbook): on the left, the mannequin on a small round gold pedestal wearing the whole Lantern Tide Gala set (use the attached set sheet), pieces the player does not own yet shown as a pale lavender silhouette with a dotted outline; above it the set name "Lantern Tide Gala" on a gold ribbon and a progress bar of 9 pearls "6/9". On the right, a 3 x 3 grid of item slots: owned items as clean whole item icons on cream with a small gold check; missing items as a dotted silhouette with a "?" and a small "Trade · 30" button. A shard counter at the top-right: shard icon "20/30" with a small bar. A "BACK" button at the bottom.
Mockup B "Trade confirm" (a smaller 2 : 1 panel): a small cream popup over the set page: the missing item icon (gold lantern clutch) in a Set Piece frame, the text "Trade 30 shards?", buttons "TRADE" (gold) and "CANCEL".
Mockup C "Set complete" (a smaller 2 : 1 panel): the mannequin fully dressed, a gold ribbon rosette "SET COMPLETE!", pearl sparkles as solid pixels.

Row "Parts" (cut out, one per card): Owned slot · Missing slot · Trade button (normal, not enough shards) · Progress pearls (empty, filled) · Shard counter · Gold check mark · Set Complete rosette

COLORS FOR THIS SHEET (overrides the palette line below): midnight navy #3a4090, gold #f2c444, warm amber #ffc878, pearl white #e9ecff, cream #fff6ea, pearl colors pink #ff9fc0, mint #6fd6d0, butter #ffe27a, lavender #a58cff. Even on navy the outline is never black.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color. Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume with about 5 shades per color. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Dark details use plum-brown #5a3a4a, not black.
- Text in the UI is a clean chunky pixel font, short and spelled correctly. Buttons are big enough to tap on a phone.
- Sheet layout: soft pale-cream background, a rounded navy title bar at the top-left, the mockups large at the top, the parts row below in rounded cream cards with short English labels. Nothing overlapping the card edges.
```

Nếu ChatGPT vẽ người thật / anime ở tờ 62: nhắn thêm "Redraw in the exact same chibi pixel style and mannequin as the attached set sheet. No anime character, no realistic proportions."
