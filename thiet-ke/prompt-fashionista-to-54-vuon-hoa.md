# Prompt ChatGPT · Fashionista: vườn hoa Maple House (tờ 54)

Viết 08/12/2026 cho L.7 vườn hoa (Clair chốt: 9 loại hoa, quên tưới 2 ngày liền thì héo). Game đã có bản vẽ tạm bằng code (`games/fashionista/song/ve-vuon.js`); có tờ này thì Claude vẽ lại theo ảnh. Đánh số tiếp sau tờ 53.

## Tờ nào đã nhận

- 08/12: tờ 54 (`games/fashionista/tham-khao/lo-trinh/54-vuon-hoa.png`). Soát: đạt luật vẽ chung, đủ 9 hàng, chữ đúng. Đã vẽ lại bằng code trong `song/ve-vuon.js` (luống, 9 hoa 3 giai đoạn, bó hoa, gói hạt, giá xoay). Bình tưới và hàng rào góc dưới chưa dùng.

## Cách gửi

- Chép nguyên khung chữ tiếng Anh trong ô, một tin nhắn. Khối STYLE RULES là luật vẽ chung, đừng xoá.
- **Đính kèm** (có sẵn trong thư mục dự án): `prompt/lina-hien-tai.png` (để đồ vật đúng cỡ so với Lina) + `fashionista/vuon-hoa/2-sau-loai-no.png` (vườn hiện tại, để giữ bố cục 6 luống).
- Tên hoa và màu là tạm, khớp với hoa thích của 9 NPC. Muốn đổi hoa nào thì sửa dòng đó trước khi gửi.

**Soát khi nhận ảnh:** viền có đen không, có chỗ mờ hay chuyển màu mịn không, chữ có sai không, mỗi hàng đủ 4 giai đoạn không, hoa có lỡ to quá so với luống không. Lỗi thì nhắn ChatGPT sửa đúng chỗ đó. Ảnh đạt thì gửi tớ trong thread.

---

## Tờ 54 · Vườn hoa: luống, 9 loại hoa, gói hạt, giá hạt

```
Create one reference sheet for a cozy pixel-art life-sim game: "Flower garden".

TOP PANEL — one wooden flower bed (planter box ~36 x 12 px, warm wood, soil on top) shown in 6 states side by side, same scale:
1. Empty (dry soil, a few furrow dots)
2. Just planted (small soil mounds + a tiny wooden plant marker with a colored tag)
3. Sprout (three small 2-leaf sprouts)
4. Bud (three stems with closed buds)
5. Bloom (three stems with open flowers)
6. Wilted (three drooping dry brown stems)
Also show the soil "watered" version of state 4 (darker wet soil with 2-3 light blue sparkle dots).

FLOWER ROWS — 9 rows, one per flower. Each row: Sprout · Bud · Bloom (3 stems in the planter) · Bouquet item (3 stems wrapped in kraft paper cone with a pink ribbon, inventory icon 24 x 28 px) · Seed packet (paper packet with the flower picture and a color band, 24 x 28 px). Label each row:
- Tulip (pink-red cup)
- Rose (deep red)
- Sunflower (tall, yellow petals, brown center)
- Lavender (purple spikes)
- Cornflower (bright blue, fringed)
- Daisy (white petals, yellow center)
- Hibiscus (coral-red, 5 big petals, yellow stamen)
- Lily (white-pink trumpet with pink stripes)
- Orchid (magenta, wide petals, yellow lip)

BOTTOM — a seed spinner rack for a home-goods shop (~44 x 112 px): mint metal pole, 3 tiers of seed packets, small sign with colored squares on top. And a small watering can icon (pastel mint, 16 x 16 px).

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft garden pastels. Leaf green #5cbf6a / #3f9e55, soil #7a4e30 (wet #4a2e1e), wood #b07a50, kraft paper #e0b07a, cream #fff6ea, mint #6cc4b8. Flower colors: tulip #ff6f9a, rose #e0485e, sunflower #ffcf3a, lavender #a98ae6, cornflower #5a8cff, daisy #fffaf2, hibiscus #ff5a6a, lily #fff0f4 with #ff8fb8, orchid #d070e0. Dark details use plum-brown #5a3a4a, not black.
- Tiny details become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-cream background, a rounded title bar at the top-left "FLOWER GARDEN", then rows of rounded white-cream cards with the flower name on the left of each row, one item per card. Every item centered, same scale within a row, nothing overlapping card edges. No people. Keep label text short and spelled correctly.
```
