# Prompt ChatGPT vẽ tham khảo · bộ biểu cảm Lina (vẽ lại 48 cái, 09/12)

Bốn tờ, mỗi tờ 12 mặt, theo đúng 4 nhóm của bảng cũ (`games/fashionista/tham-khao/bieu-cam.png`). Mỗi tờ gửi một tin nhắn, cả 4 tin gửi trong cùng một cuộc trò chuyện để nét giống nhau.

**Gửi kèm mỗi tin:** ảnh `thiet-ke/bieu-cam-moi/mat-lina-hien-tai.png` (mặt Lina đang có trong game, tớ đã xuất sẵn, phóng 10 lần). Ảnh này để ChatGPT vẽ đúng mặt, đúng cỡ ô pixel.

**Vì sao chỉ 12 mặt/tờ, mặt to:** bảng cũ 48 mặt một tờ nên mỗi mắt chỉ vài ô, dây chuyền không đọc được. Mặt to thì mỗi ô pixel của game là một khối rõ trong ảnh.

**Không vẽ tay:** dây chuyền lấy mắt, mày, miệng, má và dấu hiệu từ ảnh; tóc, khung mặt vẫn vẽ bằng code. Mấy biểu cảm có tay (chống cằm, ôm má…) để riêng, Clair chốt cách làm sau.

Nhận ảnh về thì soát nhanh: mặt có giữ giống Lina không, tóc/băng đô có đổi giữa các ô không, có lỡ vẽ tay không, dấu hiệu có đè lên mắt không, viền có đen không. Lỗi thì nhắn ChatGPT sửa đúng ô đó. Ảnh đạt thì lưu vào `games/fashionista/tham-khao/bieu-cam-moi/` (JPEG chất lượng 90) hoặc gửi tớ trong phiên.

---

## Tờ 1 · Basic (Cơ bản)

```
Draw one 3:2 reference image titled "Lina — Expressions 1/4: Basic (Pixel)". Use the attached image as the exact face: same head shape, same long brown hair with blue headband, same tall oval blue eyes set far apart with two white highlights, same small mouth, same skin and pink cheeks. Do not redesign her. Head and shoulders only (bust, cut at the collar), FRONT VIEW, no hands, no arms, no props, no background scenery. Every face is exactly the same size and position inside its card as the others, and the same size as the attached image (about 52 pixel-cells wide, 62 pixel-cells tall); draw on that same pixel grid so one pixel of the attached image is one pixel here. Only eyes, eyebrows, mouth, cheeks and small symbols change. Hair, headband and collar stay identical in every card. Symbols (!, ?, hearts, sweat drops, Zzz...) sit inside the card, near the head, never covering the eyes.

Layout: 4 columns x 3 rows of cards, 12 faces, labels exactly as written.

1. "Neutral": calm, mouth a small flat line.
2. "Smile": soft small closed smile.
3. "Happy": open happy mouth, eyebrows raised.
4. "Laugh": eyes closed in upward arcs (^ ^), big open laughing mouth, blush.
5. "Closed Smile": eyes closed in upward arcs, wide closed smile.
6. "Wink": left eye open with a sparkle, right eye closed in an arc, open smile.
7. "Surprised": round wide eyes (O O), open round mouth, eyebrows high, a small "!" above the head.
8. "Curious": eyes looking up, small "o" mouth, a small "?" above the head.
9. "Thinking": eyes looking up, pouting mouth, slightly worried brows, three dots "..." beside the head.
10. "Nod": eyes closed, gentle smile, two small motion lines above the head.
11. "Shake": eyes squeezed shut (> <), worried mouth, short motion lines on both sides of the head.
12. "Blink": eyes closed in flat lines, neutral mouth.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 2 · Positive (Tích cực)

```
Draw one 3:2 reference image titled "Lina — Expressions 2/4: Positive (Pixel)". Use the attached image as the exact face: same head shape, same long brown hair with blue headband, same tall oval blue eyes set far apart with two white highlights, same small mouth, same skin and pink cheeks. Do not redesign her. Head and shoulders only (bust, cut at the collar), FRONT VIEW, no hands, no arms, no props, no background scenery. Every face is exactly the same size and position inside its card as the others, and the same size as the attached image (about 52 pixel-cells wide, 62 pixel-cells tall); draw on that same pixel grid so one pixel of the attached image is one pixel here. Only eyes, eyebrows, mouth, cheeks and small symbols change. Hair, headband and collar stay identical in every card. Symbols (!, ?, hearts, sweat drops, Zzz...) sit inside the card, near the head, never covering the eyes.

Layout: 4 columns x 3 rows of cards, 12 faces, labels exactly as written.

1. "Excited": sparkling eyes, open smile, raised brows, blush, small sparkles around.
2. "Proud": eyes closed, confident smile, raised brows, a small yellow star above.
3. "Confident": half-lidded eyes, small smirk, slightly sharp brows.
4. "Cheerful": eyes closed in arcs, big laugh, a small music note above.
5. "Grateful": eyes closed, small smile, soft brows, blush.
6. "Relieved": eyes closed, small smile, soft brows, a little puff of breath beside the mouth.
7. "Touched": teary shining eyes, trembling wavy mouth, blush, one tear drop.
8. "In Love": heart-shaped pink eyes, smile, blush, two small hearts above.
9. "Adorable": sparkling eyes, cat-like "w" mouth, blush, tiny hearts.
10. "Pleased": eyes closed, content smile, blush.
11. "Motivated": sparkling determined eyes, wide grin, sharp brows, small effort lines beside the head.
12. "Idea": wide eyes, open mouth, raised brows, a small yellow light bulb above.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 3 · Negative (Tiêu cực)

```
Draw one 3:2 reference image titled "Lina — Expressions 3/4: Negative (Pixel)". Use the attached image as the exact face: same head shape, same long brown hair with blue headband, same tall oval blue eyes set far apart with two white highlights, same small mouth, same skin and pink cheeks. Do not redesign her. Head and shoulders only (bust, cut at the collar), FRONT VIEW, no hands, no arms, no props, no background scenery. Every face is exactly the same size and position inside its card as the others, and the same size as the attached image (about 52 pixel-cells wide, 62 pixel-cells tall); draw on that same pixel grid so one pixel of the attached image is one pixel here. Only eyes, eyebrows, mouth, cheeks and small symbols change. Hair, headband and collar stay identical in every card. Symbols (!, ?, hearts, sweat drops, Zzz...) sit inside the card, near the head, never covering the eyes.

Layout: 4 columns x 3 rows of cards, 12 faces, labels exactly as written.

1. "Sad": droopy upper lids, worried mouth, worried brows.
2. "Crying": eyes closed downward, wide open crying mouth, two streams of tears.
3. "About to Cry": teary shining eyes, trembling wavy mouth, one tear drop.
4. "Disappointed": half-lidded eyes, worried mouth, flat brows, a few gloom lines on the forehead.
5. "Hurt": droopy eyes, trembling mouth, one tear, small sweat drops.
6. "Angry": slanted angry eyes, shouting mouth, angry brows, red face, a red anger mark above.
7. "Irritated": eyes glancing sideways, flat mouth, angry brows, a small anger mark.
8. "Jealous": eyes glancing sideways, pout, angry brows, gloom lines on the forehead.
9. "Embarrassed": droopy eyes, trembling mouth, strong blush, one sweat drop.
10. "Flustered": round wide eyes, wavy mouth, blush, small sweat drops.
11. "Anxious": stressed eyes with shadowed lids, worried mouth, one sweat drop.
12. "Scared": round wide eyes, trembling mouth, pale face, gloom lines, sweat drops.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 4 · Situational (Tình huống)

```
Draw one 3:2 reference image titled "Lina — Expressions 4/4: Situational (Pixel)". Use the attached image as the exact face: same head shape, same long brown hair with blue headband, same tall oval blue eyes set far apart with two white highlights, same small mouth, same skin and pink cheeks. Do not redesign her. Head and shoulders only (bust, cut at the collar), FRONT VIEW, no hands, no arms, no props, no background scenery. Every face is exactly the same size and position inside its card as the others, and the same size as the attached image (about 52 pixel-cells wide, 62 pixel-cells tall); draw on that same pixel grid so one pixel of the attached image is one pixel here. Only eyes, eyebrows, mouth, cheeks and small symbols change. Hair, headband and collar stay identical in every card. Symbols (!, ?, hearts, sweat drops, Zzz...) sit inside the card, near the head, never covering the eyes.

Layout: 4 columns x 3 rows of cards, 12 faces, labels exactly as written.

1. "Shocked": tiny dot pupils in white eyes, square open mouth, pale face, gloom lines.
2. "Confused": normal eyes, wavy mouth, worried brows, a "?" and small sweat drops.
3. "Dizzy": swirl eyes, wavy mouth, a small swirl above the head.
4. "Sick": half-lidded eyes, wavy mouth, slightly green-pale face, sweat drops, no blush.
5. "Sleepy": half-lidded eyes, small smile, "Zzz" above.
6. "Tired": half-lidded eyes, flat mouth, bags under the eyes, a puff of breath.
7. "Hungry": eyes looking up, drooling mouth, a small thought bubble.
8. "Full": eyes closed in arcs, cat-like "w" mouth, blush.
9. "Cold": eyes squeezed shut, trembling mouth, pale face, short shiver lines around, no blush.
10. "Hot": half-lidded eyes, panting open mouth, red face, sweat drop, a small flame.
11. "Bored": half-lidded eyes, flat mouth, flat brows, a puff of breath.
12. "Speechless": dot eyes, flat mouth, flat brows, "..." beside the head, one sweat drop.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```
