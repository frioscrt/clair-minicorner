# Prompt ChatGPT vẽ tham khảo · Lina set Comfy Move (bộ đi phiêu lưu hằng ngày, đi góc nghiêng, 09/12)

Set Comfy Move (`games/fashionista/bo-di-chuyen.js`) để sẵn đầu tab My closet, mô tả "Mặc để di chuyển thoải mái hơn". Mặc đúng cả bộ thì Lina đi bằng hình góc nghiêng riêng (thẳng, phải, trái); mặc đồ khác vẫn đi như hiện tại.

Clair chốt 09/12:
- Không tự vẽ góc nghiêng bằng code, lấy ref ChatGPT rồi làm theo dây chuyền `thiet-ke/pixel-hoa/`.
- Tóc là tóc mặc định của Lina (dài thẳng, băng đô xanh).
- Đồ **không lấy món có sẵn trong kho**, để ChatGPT tự thiết kế: Y2K hoặc casual, mặc đi làm, đi phiêu lưu hằng ngày (đồng phục đẹp nhưng không hợp tình huống).

Tất cả các tờ gửi trong **cùng một cuộc trò chuyện** để nét và bộ đồ giống nhau. **Gửi kèm mỗi tin:** ảnh `thiet-ke/bo-di-chuyen/lina-mac-dinh.png` (Lina trong game, 72 × 144 ô, phóng 8 lần).

**Thứ tự:** gửi Tờ 0 → Clair chọn 1 trong 4 bộ (muốn sửa thì nhắn ChatGPT sửa đúng bộ đó) → điền tên bộ vào chỗ `<<TÊN BỘ CLAIR CHỌN>>` của Tờ 1, 2, 3 rồi gửi lần lượt.

**Góc trái:** tờ 1 có cả góc trái để Clair duyệt dáng. Tờ đi, tờ chạy chỉ vẽ hướng phải; game soi gương ra hướng trái. Bộ đồ lệch một bên (túi đeo chéo, hình in một bên) mà Clair muốn trái vẽ riêng thì gửi thêm tờ 2, 3 với chữ "facing left" thay "facing right".

Nhận ảnh về thì soát nhanh: mặt, tóc, băng đô có giữ đúng Lina không; tờ 1–3 có đúng bộ đã chọn, đúng màu không; có đúng góc nghiêng thật không (chỉ thấy một mắt); các khung có cùng cỡ đầu, cùng đường đất không; viền có đen không. Lỗi thì nhắn ChatGPT sửa đúng ô đó. Ảnh đạt lưu vào `games/fashionista/tham-khao/bo-di-chuyen/` (JPEG chất lượng 90) hoặc gửi tớ trong phiên.

---

## Tờ 0 · Thiết kế bộ đồ (4 bộ, Clair chọn 1)

```
Draw one 16:9 reference image titled "Lina — Comfy Move outfit ideas (Pixel)". Lina is a chibi girl (big head, about 3.5 heads tall) with long straight brown hair to the hips, a thin light-blue headband, tall oval blue eyes with two white highlights and pink cheeks. Use the attached image as her exact face, hair, body shape and size; do not redesign her face or hair. Each figure is the same size as the attached image: about 72 pixel-cells wide and 144 pixel-cells tall, on the same chunky pixel grid (one pixel of the attached image = one pixel here). Every figure stands on the same ground line, feet at the bottom of its card, full body, no background scenery, only a small soft oval shadow under the feet.

The attached image shows Lina in her school uniform. Design 4 NEW everyday outfits for her (do not reuse the uniform). She wears it every day to work at shops and cafés and to go on small adventures around a seaside town: comfortable, easy to walk and run in, cute. Mix of Y2K and casual street style: think cropped or zip jacket, baby tee, cargo or denim shorts / skort / wide pants, chunky sneakers, slouch socks, a small backpack or crossbody bag, a few small accents (stars, hearts, color-blocking). Pastel candy colors with one or two bolder accents. Simple shapes and big color areas, not too many tiny details, so the outfit stays readable when small and is easy to draw from the side. Keep her hair and headband exactly as in the attached image (no hats, nothing covering the hair top).

Layout: 4 cards in one row, FRONT VIEW, standing relaxed, arms down, labels:
1. "Y2K Sporty"
2. "Casual Explorer"
3. "Café Shift"
4. "Street Pastel"

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, one neat row of rounded white-pink cards, one figure per card, each with a short English label under it exactly as written. Nothing overlaps the card edges.
```

---

## Tờ 1 · Ba góc đứng (thẳng, phải, trái)

```
Draw one 16:9 reference image titled "Lina — Comfy Move 1/3: Turnaround (Pixel)". Lina is a chibi girl (big head, about 3.5 heads tall) with long straight brown hair to the hips, a thin light-blue headband, tall oval blue eyes with two white highlights and pink cheeks. Use the attached image as her exact face, hair, body shape and size; do not redesign her face or hair. Each figure is the same size as the attached image: about 72 pixel-cells wide and 144 pixel-cells tall, on the same chunky pixel grid (one pixel of the attached image = one pixel here). Every figure stands on the same ground line, feet at the bottom of its card, full body, no background scenery, only a small soft oval shadow under the feet.

Use outfit "<<TÊN BỘ CLAIR CHỌN>>" from the previous image exactly (same pieces, same colors, same bag). Do not change the outfit.

Layout: 3 cards in one row, standing still, relaxed, arms down.

1. "Front": front view, same as the chosen outfit card.
2. "Right": TRUE side profile facing right (we see only her right side): one eye, small nose bump, profile mouth and chin, ear hidden under the hair, the long hair falls down her back, headband seen from the side, bag seen from the side, one arm in front of the body, the other arm hidden behind, feet pointing right.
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
Draw one 21:9 reference image titled "Lina — Comfy Move 2/3: Walk cycle, facing right (Pixel)". Lina is a chibi girl (big head, about 3.5 heads tall) with long straight brown hair to the hips, a thin light-blue headband, tall oval blue eyes with two white highlights and pink cheeks. Use the attached image as her exact face, hair, body shape and size; do not redesign her face or hair. Each figure is the same size as the attached image: about 72 pixel-cells wide and 144 pixel-cells tall, on the same chunky pixel grid (one pixel of the attached image = one pixel here). Every figure stands on the same ground line, feet at the bottom of its card, full body, no background scenery, only a small soft oval shadow under the feet.

Use outfit "<<TÊN BỘ CLAIR CHỌN>>" from the previous image exactly (same pieces, same colors, same bag). Do not change the outfit.

Layout: 8 cards in one row, a smooth looping walk cycle in TRUE side profile facing right (same profile as the turnaround side view), relaxed natural walk, frames in this order:

1. "Contact": front heel just touching the ground, back leg straight behind on its toes, arms swinging opposite to legs.
2. "Down": front foot flat, front knee slightly bent, body at its lowest.
3. "Pass": the back leg swings forward past the standing leg, knee bent, body rising.
4. "Up": standing leg straight, body at its highest, swinging foot ahead.
5. "Contact 2": same as 1 with the other leg in front.
6. "Down 2": same as 2 with legs swapped.
7. "Pass 2": same as 3 with legs swapped.
8. "Up 2": same as 4 with legs swapped.

The leg and arm closer to the viewer are drawn a bit lighter, the far leg and far arm a bit darker so they read as behind. The long hair and the bag sway gently, a little later than the body. The head stays the same size; only arms, legs, hair, bag and a 1-2 pixel up-down bob change.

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
Draw one 21:9 reference image titled "Lina — Comfy Move 3/3: Run cycle, facing right (Pixel)". Lina is a chibi girl (big head, about 3.5 heads tall) with long straight brown hair to the hips, a thin light-blue headband, tall oval blue eyes with two white highlights and pink cheeks. Use the attached image as her exact face, hair, body shape and size; do not redesign her face or hair. Each figure is the same size as the attached image: about 72 pixel-cells wide and 144 pixel-cells tall, on the same chunky pixel grid (one pixel of the attached image = one pixel here). Every figure stands on the same ground line, feet at the bottom of its card, full body, no background scenery, only a small soft oval shadow under the feet.

Use outfit "<<TÊN BỘ CLAIR CHỌN>>" from the previous image exactly (same pieces, same colors, same bag). Do not change the outfit.

Layout: 6 cards in one row, a smooth looping light jog in TRUE side profile facing right, body leaning slightly forward, elbows bent about 90 degrees, frames in this order:

1. "Contact": front foot lands under the body, back leg pushing off.
2. "Push": back leg pushes off the ground, front knee bending.
3. "Float": both feet off the ground, knees bent, hair lifted behind.
4. "Contact 2": same as 1 with the other leg in front.
5. "Push 2": same as 2 with legs swapped.
6. "Float 2": same as 3 with legs swapped.

Near leg and arm lighter, far leg and arm darker. The long hair streams behind her and bounces, the bag bounces. Head the same size in every frame.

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

1. **Góc thẳng:** từng món của bộ đã chọn (áo, quần/váy, tất, giày, túi) qua dây chuyền như các set khác (`don.py` → `ep-mau.py` → `dua-vao-set.py`), thành món mới của set (file riêng trong `do/set/`, `kind: "move"`), để đứng yên, chụp ảnh, chấm điểm vẫn dùng `drawLina`. Điền các món đó vào `MOVE_SET.parts`.
2. **Góc nghiêng:** cắt từng khung tờ 2, 3, dọn (`--vat 72` theo bề ngang khung), ép màu; da, mắt, tóc lưu theo vai màu để đổi theo người chơi. Đặt vào khung 72 × 144, chân chạm y ≈ 138, đầu cùng cỡ đầu Lina.
3. Điền `MOVE_ART` trong `bo-di-chuyen.js` (8 khung đi, 6 khung chạy; trái soi gương hoặc vẽ riêng), bật `MOVE_READY` để thẻ set hiện trong tủ. Nhún lên xuống đã vẽ sẵn trong khung thì bỏ `WALK_BOB` khi mặc bộ này.
