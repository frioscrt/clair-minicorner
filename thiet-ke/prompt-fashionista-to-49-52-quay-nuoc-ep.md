# Prompt ChatGPT · Fashionista: nâng cấp ca quầy nước ép (tờ 49–52)

Viết 08/12/2026 cho việc nâng cấp ca ở quầy nước ép của Coral (Chapter 3 Đoạn 6, chế độ `lumis-cafe/index.html?shift=1&bar=juice`). Clair chọn gói B: pha có nghề (máy xay, chặt dừa) + thêm món theo cấp việc và đồ trang trí ly + việc nhỏ lúc quầy vắng (nhặt vỏ sò, lau quầy, xếp trái cây) + ca chạy theo nhịp biển (đợt sóng đẹp, nắng dần về trưa). Kế hoạch đầy đủ: `games/lumis-cafe/VIEC-TREO.md`. Đánh số tiếp sau tờ 48.

## Tờ nào đã nhận

- 08/12: tờ 49 (`games/fashionista/tham-khao/chapter-3/49-quay-nuoc-ep-do-nghe.jpg`) + 50 (`50-quay-nuoc-ep-mon.jpg`). Claude soát: đạt luật vẽ chung, chữ đúng, đủ món. Tờ 49 đặt khay trang trí trên mặt quầy, trong game để trên kệ sau lưng Lina (mặt quầy hết chỗ); nút HOLD có chữ tiếng Anh, trong game không dùng chữ. Đã vẽ lại bằng code trong `games/lumis-cafe/quay-nuoc-ep.js` (món mới, các bước pha, dừa/dứa lúc chặt, máy xay, thanh xay, đồ trang trí).
- 08/12: tờ 51 (`51-quay-nuoc-ep-khach.jpg`) + 52 (`52-quay-nuoc-ep-luc-vang.jpg`). Soát: đạt luật vẽ chung. Tờ 52 hàng "Good wave" vẽ Coral lệch tờ 45 (tóc đỏ, kính bơi): trong game vẽ Coral theo tờ 45. Đã vẽ lại: 6 khách nữ dựng từ kho đồ Fashionista (`BEACH` trong `quay-nuoc-ep.js`, gần nhất có thể: rash-guard = áo raglan, kính lặn = goggles, mũ lưỡi trai thể thao chưa có nên cô bóng chuyền không đội), 9 loại vỏ sò, cua bò lúc vắng, sóng dâng có bọt, lấp lánh mặt biển + hơi nóng buổi trưa. Hũ vỏ sò chưa dùng (chờ Clair chốt vỏ sò để làm gì).
- 08/12: 3 khách nam tờ 51 đã vẽ bằng thân hình nam (PR #170).

## Đã có, không cần vẽ thêm

Coral (tờ 45), quầy nước ép ngoài phố + cảnh nhìn gần (tờ 46), thực đơn và kiểu vẽ ly (tờ 27), Boho Beach (tờ 15).

## Còn thiếu

| Tờ | Cho việc gì | Thứ tự gửi |
|---|---|---|
| 49 · Đồ trên quầy | Máy xay + thanh xay, thớt, dừa lúc chặt, khay đồ trang trí ly, khăn lau | Gửi trước |
| 50 · Món mới + từng bước pha | 3 món mới, các bước pha, ly có đồ trang trí, hình nhỏ trong bong bóng khách | Ngay sau 49 |
| 51 · Khách đi biển | Đồ đi biển cho khách nữ + nam (khách đang mặc đồ đi phố của quán Mira) | Sau khi có tờ thân hình nam |
| 52 · Bãi lúc vắng + nhịp biển | Vỏ sò, cua, hũ vỏ sò, đợt sóng đẹp có Coral, trời 9:00 / 10:30 / 12:00 | Lúc nào cũng được |

## Cách gửi

- Mỗi tờ một tin nhắn, chép nguyên khung chữ tiếng Anh trong ô. Khối STYLE RULES cuối ô là luật vẽ chung, đừng xoá.
- Gửi trong cùng cuộc trò chuyện ChatGPT đã vẽ tờ 45–48 thì nét giống nhau nhất.
- **Đính kèm** (tớ chép sẵn vào thư mục dự án `fashionista/quay-nuoc-ep-goi-b/dinh-kem/`):
  - Tờ 49: `46-quay-nuoc-ep.jpg` + `1-quay-hien-tai.png` (ảnh chụp ca hiện giờ, để ChatGPT giữ đúng bố cục quầy).
  - Tờ 50: `27-thuc-don-buff.jpg` + `46-quay-nuoc-ep.jpg` + tờ 49 khi đã có.
  - Tờ 51: `lina-hien-tai.png` + `15-boho-beach.jpg` + tờ thân hình nam (đang làm ở thread "Thêm dáng nam và chiều cao NPC").
  - Tờ 52: `15-boho-beach.jpg` + `45-coral.jpg` + `46-quay-nuoc-ep.jpg`.
- Tờ 51 có 6 khách nữ (thân hình Lina) và 3 khách nam (thân hình nam). Thân hình nam đang làm ở thread riêng, nên gửi tờ 51 sau khi có tờ thân nam và đính kèm nó. Chưa có thì xoá hàng "Male customers" rồi gửi phần nữ trước.
- Món mới, tên món là tạm tớ đặt: Passion Fruit Cooler (chanh dây), Sunset Smoothie (xoài + dưa hấu hai lớp), Pineapple Boat (dứa nguyên trái). Cậu muốn món khác thì sửa dòng món trước khi gửi.

**Soát khi nhận ảnh:** viền có đen không, có chỗ mờ hay chuyển màu mịn không, chữ có sai không, đồ có lỡ to quá so với ly không, tờ 49, 50, 52 có lỡ vẽ người không (trừ Coral ở tờ 52). Lỗi thì nhắn ChatGPT sửa đúng chỗ đó, đừng vẽ lại cả tờ. Ảnh đạt thì gửi tớ trong thread. Ảnh AI không đưa thẳng vào game: tớ vẽ lại bằng code.

---

## Tờ 49 · Đồ trên quầy nước ép (máy xay, thớt, dừa, đồ trang trí ly)

```
Draw a reference sheet titled "Coral's Juice Bar — Counter Tools (Pixel)". Same style as the attached "Coral's Juice Bar" sheet. These are the props Lina uses while working a shift behind the juice bar in a cute cozy minigame: the player taps each prop to make a drink. No people, no hands, no animals anywhere.

Panel 1 "Counter layout" (wide, about 3.5:1, matching the attached in-game screenshot: thatched roof edge at the top, sea behind, wooden driftwood counter top across the lower third): along the counter, left to right, with an empty standing space at the far left behind the counter for the bar keeper: a small woven scrap basket · a stack of three tall clear glasses · a wooden crate of mangoes · a wooden cutting board with a half watermelon · a cream-and-mint blender (empty) · a mint ice cooler with ice cubes · a small wooden tray of drink decorations (paper umbrellas, lime slices, mint sprigs, straws). Under the counter front: a rattan basket of three green coconuts. Every prop stands on the counter top line, clearly separated with a small gap so each one is easy to tap. Keep the counter slightly less crowded than a real bar.

Row "Blender" (cards, same scale): Blender empty · Blender with mango chunks · Blender with watermelon chunks · Blender blending (contents swirling, 2 frames: swirl A and swirl B, small motion lines, the base wobbling 1 pixel) · Blender full of smooth mango smoothie · Blender full of smooth watermelon smoothie · Blender jar pouring into a tall glass (side view).

Row "Blend meter" (game UI, pixel, rounded, cream background with plum-brown outline): a horizontal meter bar with three color zones left to right: "chunky" (pale yellow with little cube dots), "smooth" (mint green, in the middle, with a tiny heart icon above it), "too runny" (pale blue with little drop dots); a small triangular pointer above the bar; show the same meter 3 times with the pointer in each zone. Also a round "HOLD" button (pink, pressed and unpressed states) with a small blender icon on it.

Row "Coconut" (cards): Green coconut whole · Coconut with the top sliced off after tap 1 (thin cut line) · after tap 2 (bigger cut) · after tap 3 (open top, white flesh and clear water visible) · Open coconut with a straw · Open coconut with a straw and a paper umbrella · Small wooden coconut opener tool (rounded, kid-friendly, not a sharp knife).

Row "Cutting board" (cards): Cutting board empty · Half watermelon on the board · Watermelon cut into cubes on the board · Mango whole · Mango cut into a hedgehog cube pattern · Passion fruit whole (purple) · Passion fruit cut in half (yellow pulp with dark seeds) · Pineapple whole.

Row "Decoration tray" (cards, drawn bigger so they read well): Paper umbrella pink · Paper umbrella mint · Paper umbrella butter yellow · Lime slice (wheel) · Mint sprig · Striped straw coral · Striped straw mint · Small wooden tray holding all of them.

Row "Cleaning" (cards): Folded mint cloth · Wet ring stain on the wooden counter (light water ring + a few drops) · Same spot after wiping with a small sparkle · Messy fruit crate (fruit tumbled, one rolled out) · Tidy fruit crate (neat pile).

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft beach pastels. Main colors: sand #f3dcb0, straw #e8c07a, driftwood #b89470 / #8f6a4a, coral #ff8f7a, mango #ffb84d, watermelon #ff7a8a, passion purple #9a6ac8, pineapple #ffd86b, lime #a8dc6a, mint #9fe0c0, sea teal #4fb7c3, sky blue #bfe8ff, warm cream #fff6ea, glass #e8f0fb. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (seeds, ice, drops, umbrella ribs) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-cream background, a rounded title bar at the top-left, the counter panel on top, then rows of rounded white-cream cards with a category label on the left of each row, one item per card, each with a short English label under it. Every item is centered, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 50 · Món mới + từng bước pha

```
Draw a reference sheet titled "Coral's Juice Bar — Drinks & Steps (Pixel)". Same style as the attached "Menu & Buffs" sheet (same way of drawing glasses, cups and straws) and the attached "Coral's Juice Bar" sheet. Drinks only, no people, no hands.

Row "Menu (final drinks)" (cards, same scale, each drink centered): Mango Smoothie (tall clear glass, thick yellow-orange smoothie, coral straw) · Watermelon Juice (tall clear glass, pink juice, small watermelon wedge on the rim) · Coconut Drink (green coconut, open top, straw) · Passion Fruit Cooler (tall clear glass, golden-yellow juice with dark seeds floating, ice cubes, lime wheel on the rim) · Sunset Smoothie (tall clear glass with two clean layers: mango yellow-orange at the bottom, watermelon pink on top, a coral straw) · Pineapple Boat (a whole pineapple with the top cut off as a cup, the green crown leaning beside it, yellow juice inside, a straw).

Row "Steps" (one small sequence per drink, left to right, with tiny arrows between steps, same scale as the menu row):
- Mango Smoothie: empty tall glass → glass with mango smoothie half poured → full glass.
- Watermelon Juice: empty tall glass → glass with watermelon juice half poured → full glass.
- Passion Fruit Cooler: empty tall glass → glass with passion fruit pulp at the bottom → plus ice → full glass.
- Sunset Smoothie: empty tall glass → bottom half mango → pink layer poured on top → full two-layer glass.
- Pineapple Boat: whole pineapple → top cut off (crown beside it) → filled with juice → with straw.

Row "Decorated versions" (the same final drinks wearing a decoration on top, cards): Mango Smoothie + pink paper umbrella · Watermelon Juice + mint sprig · Passion Fruit Cooler + mint umbrella · Sunset Smoothie + lime wheel · Coconut Drink + butter yellow umbrella · Pineapple Boat + pink umbrella.

Row "Order bubble icons" (tiny game icons, about 16 × 16 game pixels each, drawn big on the sheet so the pixels are clear): the 6 drinks as tiny icons · paper umbrella · lime wheel · mint sprig · a small "+" sign to join a drink and a decoration · a small sun icon (customer wants it extra cold, with ice).

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow. Layers in the Sunset Smoothie meet at a clean pixel line, never a smooth blend.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color. Clear glass uses a pale blue-grey outline. Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Glass has one or two thin white highlight lines on the left side.
- Palette: mango #ffb84d, watermelon #ff7a8a, passion fruit pulp #ffd23a with seeds #5a3a4a, passion purple #9a6ac8, pineapple #ffd86b, pineapple crown #5bbf7f, coconut green #7cc25a, coconut flesh #fff6ea, lime #a8dc6a, mint #9fe0c0, coral #ff8f7a, glass #e8f0fb, ice #d6ecfb, warm cream #fff6ea. Dark details use plum-brown #5a3a4a, not black.
- Sheet layout: soft pale-cream background, a rounded title bar at the top-left, rows of rounded white-cream cards with a category label on the left of each row, each with a short English label under it. Every item is centered, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 51 · Khách đi biển

```
Draw a reference sheet titled "Boho Beach — Beach Customers (Pixel)". Character outfit sheet for customers of a beach juice bar in a cute fashion life-sim game, same style as the earlier "Port Lumi Friends" sheets. Use the attached image of Lina as the exact base for the female customers, and the attached male body sheet as the exact base for the male customers: every female customer has the SAME body, height and half-chibi proportions as Lina (big round head, about 2.9 heads tall, short limbs), the same front-facing stance and the same face layout, so outfits can be swapped. Vary skin tones, hair styles and hair colors. Do not draw Lina herself. No background scenery.

Row "Customers" (6 cards, full body, front view, standing, same scale): 
1 "Surfer girl": damp hair in a low ponytail, mint rash-guard top, coral board shorts, barefoot, a towel over one shoulder.
2 "Sun hat lady": wide straw sun hat with a pink ribbon, big round sunglasses, butter-yellow sundress, woven beach tote, sandals.
3 "Snorkel girl": snorkel mask pushed up on her head, striped one-piece swimsuit in teal and cream with a short sarong tied at the hip, flip-flops.
4 "Beach walker": linen white shirt worn open over a coral tank top, rolled-up denim shorts, bucket hat, carrying her sandals in one hand.
5 "Volleyball girl": sporty visor, lavender sports top, navy shorts with a white stripe, sneakers, a volleyball under her arm.
6 "Boho tourist": flower crown, crochet cream top, flowy terracotta wrap skirt, shell anklet, a small camera on a strap.

Row "Male customers" (3 cards, full body, front view, same scale and same half-chibi head size as the male body sheet):
7 "Surfer guy": wet messy hair, sleeveless teal rash-guard, coral board shorts, barefoot, a short surfboard under one arm.
8 "Dad on holiday": straw fedora, pastel Hawaiian shirt with hibiscus print, khaki shorts, sandals, a cooler bag on his shoulder.
9 "Beach jogger": sweatband, white tank top, mint running shorts, sneakers, a water bottle.

Row "Beach pieces" (small cards, flat front view, so they can be mixed): Straw Sun Hat · Bucket Hat · Sport Visor · Snorkel Mask · Round Sunglasses · Rash-guard Top · Crochet Top · One-piece Swimsuit · Sarong · Board Shorts · Wrap Skirt · Beach Towel (over shoulder) · Woven Beach Tote · Flip-flops · Shell Anklet · Flower Crown.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream).
- Palette: soft beach pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, coral #ff8f7a, mint #9fe0c0, sand #f3dcb0, straw #e8c07a, butter yellow #ffd86b, lavender #c9b6ff, sea teal #4fb7c3, terracotta #d9825a, sky blue #bfe8ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (crochet holes, small prints, shells) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 52 · Bãi cát lúc vắng + nhịp biển

```
Draw a reference sheet titled "Boho Beach — Quiet Moments at the Juice Bar (Pixel)". Same style as the attached "Boho Beach — Street & Shop" and "Coral's Juice Bar" sheets, same sand, sea and sky. These are things that happen on the beach in front of the juice bar during a slow morning shift in a cozy minigame. No people except Coral in the "Good wave" row, drawn exactly as on the attached Coral sheet.

Row "Shells to collect" (cards, drawn big so they read well, each on a small patch of sand): Scallop shell (pink) · Spiral shell (cream) · Cowrie shell (speckled) · Sand dollar · Small starfish (orange) · Sea glass (mint, smooth) · Tiny conch (peach) · Rare: pearl in an open oyster (with a small sparkle) · Rare: rainbow shell (pastel stripes, with a small sparkle).

Row "On the sand" (cards): A shell half buried in sand with a tiny twinkle on top (2 frames: twinkle small, twinkle big) · Foam line washing a shell onto the shore (3 frames) · Tiny crab walking sideways (3 frames) · Tiny crab hiding in a hole (1 frame) · Footprints in wet sand.

Row "Shell jar" (game UI, cards): A small glass jar with a cork lid, empty · 1/4 full of shells · half full · full with a small heart sticker on the glass · A tiny shell counter badge (rounded cream pill with a shell icon and the number "3").

Row "Good wave" (wide cards, side view of the sea seen from the beach, same sea colors as the juice bar sheet): calm sea with small waves · a bigger wave set rising, foam on its top · Coral riding the big wave on her cream-and-coral surfboard, arms out, closer to the shore and bigger than when she is far away · Coral waving from the board after the wave, a few splashes.

Row "Morning sun" (three wide strips of the same sky + sea + sand, 3:1): "9:00" soft fresh morning, pale sky, cool light · "10:30" brighter, warmer sand, small sun glints on the sea · "12:00" high noon, strongest light, short shadows, a heat shimmer shown as two or three thin wavy pixel lines above the sand (no glow, no blur).

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow. Skies use horizontal bands of flat color with dithered pixel steps between them, never a smooth gradient. Sparkles are small plus-shaped pixel stars.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color. Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below objects on the sand.
- Palette: soft beach pastels. Main colors: sand #f3dcb0, wet sand #e2c592, foam #f4fbff, sea teal #4fb7c3, deep sea #3a8aa8, light sea #79cfd3, sky blue #bfe8ff, pink #ffc2d1, peach #ffd2a8, coral #ff8f7a, mint #9fe0c0, butter yellow #ffd86b, lavender #c9b6ff, warm cream #fff6ea. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (shell ridges, crab legs, foam) become flat areas or a few sparse pixels. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-cream background, a rounded title bar at the top-left, rows of rounded white-cream cards with a category label on the left of each row, each with a short English label under it. Keep label text short and spelled correctly.
```
