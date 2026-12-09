# Prompt ChatGPT tờ 73 · đồng phục mặc định của Lina, nhìn thẳng (09/12)

Cle muốn vẽ lại cả bộ đồng phục mặc định của Lina (áo thủy thủ, chân váy xếp ly, tất gối, bốt, băng đô) theo dây chuyền ảnh ref → pixel art (`thiet-ke/pixel-hoa/`). Giữ nguyên mã món (`top/sailor`, `skirt/pleated`, `socks/knee`, `shoes/boots`, `headband/plain`) nên ván lưu không đổi; hình đi nghiêng (PR 222) vẫn nhận ra đồng phục.

**Màu:** theo đúng tờ đi nghiêng ChatGPT đã vẽ (`games/fashionista/tham-khao/bo-di-chuyen/dong-phuc-di.jpg`), để Lina đứng và Lina đi cùng một bộ đồ.

**Gửi kèm 2 ảnh** (chép sẵn ở thư mục dự án `fashionista/dong-phuc-moi/`):
1. `lina-mac-dinh.png`: Lina mặc đồng phục trong game hiện tại, nhìn thẳng (để lấy dáng người, cỡ đầu).
2. `dong-phuc-di.jpg`: tờ đi nghiêng (để lấy màu và kiểu đồ).

**Soát khi nhận ảnh:** ma-nơ-canh có đầu to như Lina không (đầu nhỏ như người thật là trượt); mỗi món ở ô riêng có đúng cỡ, đúng dáng như trên ma-nơ-canh không; váy có dài tới giữa đùi không; tay áo dài tới cổ tay; cổ áo thủy thủ không che cổ; viền không đen; không có chỗ mờ. Lỗi thì nhắn ChatGPT sửa đúng ô đó. Ảnh đạt gửi tớ trong thread (PNG gốc tốt hơn); tớ lưu vào `thiet-ke/pixel-hoa/thu-dong-phuc/ref.jpg` (JPEG 90).

---

```
Draw a reference sheet titled "Lina's School Uniform (Pixel)". This is the default outfit of Lina, the heroine of a cute fashion life-sim game, redrawn as clean front-view pieces. Use the FIRST attached image of Lina ONLY for body size and proportions (half-chibi, big round head): every clothing piece must fit exactly that body, front view. Use the SECOND attached image (Lina walking in her uniform) for the exact colors and design of the uniform. Do not draw Lina or any person; show the full outfit worn by a plain cream dress-form mannequin with a smooth egg-shaped head and no face.

FIT TO LINA (very important, the pieces will be cut out and placed on Lina's game sprite):
- The mannequin must have EXACTLY Lina's silhouette from the first attached image: the same very big round head (about one third of the total height, as wide as about 1.7 times the shoulders), the same short neck, narrow shoulders, short arms hanging straight down beside the body, short legs, feet together. Trace her outline; do not use a smaller or more realistic head.
- Every piece card shows the piece at EXACTLY the same size, shape and angle as on the mannequin in the Full set card, simply cut out (no redrawing wider, flatter or more detailed). The skirt keeps its full length from waist to hem.
- Front view only, symmetric.
- The sailor collar lies flat on the shoulders and chest; it does NOT cover the neck or the chin. The sleeves reach the wrists.

Row "Full set" (one wide card): the mannequin wearing every piece together, plus the same mannequin bare next to it (same size) for comparison.
Rows "Pieces" (one piece per card, front view, flat, same scale as on the body):
- Sailor Blouse: a warm cream-white long-sleeve sailor blouse (like the walking image, soft cream with pale pink-beige shading), a navy sailor collar with a thin lighter-blue stripe along its edge, navy cuffs at the wrists, a small red ribbon bow at the center of the collar with two short tails. The blouse is tucked in, its hem hidden under the skirt waistband.
- Pleated Skirt: a navy-blue pleated skirt from the waist to mid-thigh, a plain navy waistband, evenly spaced knife pleats drawn as alternating lighter and darker navy stripes, the hem flares out a little.
- Knee Socks: a pair of cream-white knee-high socks, a thin darker band at the top, shown side by side as worn.
- Short Boots: a pair of brown ankle boots, rounded toes, a darker sole, shown side by side as worn.
- Headband: a thin sky-blue headband (as on Lina's head in the images), drawn as a curved arc at the size it sits on her head, with a lighter top edge.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Sau khi có ref

Áo và váy qua dây chuyền `thiet-ke/pixel-hoa/` (dọn → ép màu → đắp lên Lina → đưa vào `do/ao.js`, `do/chan-vay.js`), căn theo "Luật căn đồ lên Lina" trong README ở đó. Tất, bốt, băng đô nhỏ (dưới ~15 ô) thì vẽ tay theo ref. Kiểm bằng Playwright, ảnh trước / sau gửi Cle.
