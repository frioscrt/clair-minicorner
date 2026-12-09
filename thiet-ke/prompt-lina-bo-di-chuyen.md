# Prompt ChatGPT vẽ tham khảo · Lina set Comfy Move (đi góc nghiêng, 09/12)

Set Comfy Move (`games/fashionista/bo-di-chuyen.js`) nằm sẵn đầu tab My closet, mô tả "Mặc để di chuyển thoải mái hơn". Mặc đúng cả bộ thì Lina đi bằng hình góc nghiêng riêng; mặc đồ khác vẫn đi như hiện tại. Bộ gồm: tóc mặc định của Lina (dài thẳng, băng đô xanh), áo raglan trắng tay hồng, quần short thể thao xanh navy sọc trắng, tất cổ ngắn trắng, giày chạy xanh nhạt. Màu da, mắt, tóc theo người chơi.

Clair chốt 09/12: không tự vẽ góc nghiêng bằng code, lấy ref ChatGPT rồi làm theo dây chuyền `thiet-ke/pixel-hoa/`.

Ba tờ, mỗi tờ một tin nhắn, gửi cả 3 trong cùng một cuộc trò chuyện để nét giống nhau.

**Gửi kèm mỗi tin:** ảnh `thiet-ke/bo-di-chuyen/lina-bo-di-chuyen-mat-truoc.png` (Lina mặc bộ này trong game, 72 × 144 ô, phóng 8 lần).

**Góc trái:** tờ 1 có cả góc trái để Clair duyệt dáng. Tờ đi, tờ chạy chỉ vẽ hướng phải; game soi gương ra hướng trái (tóc dài thẳng, băng đô đối xứng nên soi gương không lệch). Clair muốn trái vẽ riêng thì gửi thêm tờ 2, 3 với chữ "facing left" thay "facing right".

Nhận ảnh về thì soát nhanh: có đúng góc nghiêng thật không (chỉ thấy một mắt), quần áo, màu có đổi không, các khung có cùng cỡ đầu, cùng đường đất không, viền có đen không, tóc có bị cắt ngắn không. Lỗi thì nhắn ChatGPT sửa đúng ô đó. Ảnh đạt lưu vào `games/fashionista/tham-khao/bo-di-chuyen/` (JPEG chất lượng 90) hoặc gửi tớ trong phiên.

---

## Tờ 1 · Ba góc đứng (thẳng, phải, trái)

```
Draw one 16:9 reference image titled "Lina — Comfy Move 1/3: Turnaround (Pixel)". Use the attached image as the exact character and outfit: Lina, a chibi girl (big head, about 3.5 heads tall) with long straight brown hair to the hips, a thin light-blue headband, tall oval blue eyes with two white highlights, pink cheeks; white raglan T-shirt with pink long sleeves, navy sport shorts with white side stripes and a white drawstring, white crew socks, light-blue running shoes with white soles. Do not redesign her and do not change the outfit or colors. Same size as the attached image: about 72 pixel-cells wide and 144 pixel-cells tall per figure, on the same chunky pixel grid (one pixel of the attached image = one pixel here). Every figure stands on the same ground line, same height, feet at the bottom of its card, full body, no props, no background scenery, no shadows on the ground except a small soft oval.

Layout: 3 cards in one row, standing still, relaxed, arms down.

1. "Front": copy the attached image.
2. "Right": TRUE side profile facing right (we see only her right side): one eye, small nose bump, profile mouth and chin, ear hidden under the hair, the long hair falls down her back, headband seen from the side, one arm in front of the body, the other arm hidden behind, feet pointing right.
3. "Left": the same true side profile facing left (her left side). Same pose as "Right", mirrored.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, one neat row of rounded white-pink cards, one figure per card, each with a short English label under it exactly as written. Nothing overlaps the card edges.
```

---

## Tờ 2 · Đi bộ, nhìn sang phải (8 khung)

```
Draw one 16:9 reference image titled "Lina — Comfy Move 2/3: Walk cycle, facing right (Pixel)". Use the attached image as the exact character and outfit: Lina, a chibi girl (big head, about 3.5 heads tall) with long straight brown hair to the hips, a thin light-blue headband, tall oval blue eyes with two white highlights, pink cheeks; white raglan T-shirt with pink long sleeves, navy sport shorts with white side stripes and a white drawstring, white crew socks, light-blue running shoes with white soles. Do not redesign her and do not change the outfit or colors. Same size as the attached image: about 72 pixel-cells wide and 144 pixel-cells tall per figure, on the same chunky pixel grid (one pixel of the attached image = one pixel here). Every figure stands on the same ground line, same height, feet at the bottom of its card, full body, no props, no background scenery, no shadows on the ground except a small soft oval.

Layout: 8 cards in one row, a smooth looping walk cycle in TRUE side profile facing right (same profile as a turnaround side view), relaxed natural walk, frames in this order:

1. "Contact": front heel just touching the ground, back leg straight behind on its toes, arms swinging opposite to legs.
2. "Down": front foot flat, front knee slightly bent, body at its lowest.
3. "Pass": the back leg swings forward past the standing leg, knee bent, body rising.
4. "Up": standing leg straight, body at its highest, swinging foot ahead.
5. "Contact 2": same as 1 with the other leg in front.
6. "Down 2": same as 2 with legs swapped.
7. "Pass 2": same as 3 with legs swapped.
8. "Up 2": same as 4 with legs swapped.

The leg and arm closer to the viewer are drawn a bit lighter, the far leg and far arm a bit darker so they read as behind. The long hair sways gently behind her, a little later than the body. The head stays the same size; only arms, legs, hair and a 1-2 pixel up-down bob change.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, one neat row of rounded white-pink cards, one figure per card, each with a short English label under it exactly as written. Nothing overlaps the card edges.
```

---

## Tờ 3 · Chạy, nhìn sang phải (6 khung)

```
Draw one 16:9 reference image titled "Lina — Comfy Move 3/3: Run cycle, facing right (Pixel)". Use the attached image as the exact character and outfit: Lina, a chibi girl (big head, about 3.5 heads tall) with long straight brown hair to the hips, a thin light-blue headband, tall oval blue eyes with two white highlights, pink cheeks; white raglan T-shirt with pink long sleeves, navy sport shorts with white side stripes and a white drawstring, white crew socks, light-blue running shoes with white soles. Do not redesign her and do not change the outfit or colors. Same size as the attached image: about 72 pixel-cells wide and 144 pixel-cells tall per figure, on the same chunky pixel grid (one pixel of the attached image = one pixel here). Every figure stands on the same ground line, same height, feet at the bottom of its card, full body, no props, no background scenery, no shadows on the ground except a small soft oval.

Layout: 6 cards in one row, a smooth looping light jog in TRUE side profile facing right, body leaning slightly forward, elbows bent about 90 degrees, frames in this order:

1. "Contact": front foot lands under the body, back leg pushing off.
2. "Push": back leg pushes off the ground, front knee bending.
3. "Float": both feet off the ground, knees bent, hair lifted behind.
4. "Contact 2": same as 1 with the other leg in front.
5. "Push 2": same as 2 with legs swapped.
6. "Float 2": same as 3 with legs swapped.

Near leg and arm lighter, far leg and arm darker. The long hair streams behind her and bounces. Head the same size in every frame.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, one neat row of rounded white-pink cards, one figure per card, each with a short English label under it exactly as written. Nothing overlaps the card edges.
```

---

## Sau khi có ref (Claude làm)

1. Cắt từng khung, dọn bằng `don.py` (`--vat 72` theo bề ngang khung), ép màu `ep-mau.py`, da/mắt/tóc lưu theo vai màu để đổi theo người chơi.
2. Đặt vào khung 72 × 144, chân chạm y ≈ 138 như `drawLina`, đầu cùng cỡ đầu Lina.
3. Điền `MOVE_ART` trong `bo-di-chuyen.js` (8 khung đi, 6 khung chạy; trái soi gương hoặc vẽ riêng). Nhún lên xuống vẽ sẵn trong khung thì bỏ `WALK_BOB` khi mặc bộ này.
4. Góc thẳng (đứng yên) vẫn dùng `drawLina` như hiện tại, đã khớp ảnh gửi kèm.
