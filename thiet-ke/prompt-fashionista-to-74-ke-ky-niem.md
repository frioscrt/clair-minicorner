# Prompt ChatGPT tờ 74 · kệ kỷ niệm trong phòng trưng bày (10/12)

Clair chốt 10/12 ("1A 2A 3A"): kệ kỷ niệm (L.10) nằm **nối dài hành lang phòng trưng bày ảnh**, đi qua 10 khung ảnh là tới khu kệ. Làm đủ trong một lần: cúp từng đối thủ, cúp vô địch Fashion Week, bìa LUMI, bảng thành tựu, 4 món kỷ niệm. Món chưa có thì game tự vẽ bóng xám + dấu "?" (không cần ChatGPT vẽ). Ma-nơ-canh dùng hình có sẵn, không vẽ ở tờ này.

**Gửi kèm** (trong repo, thư mục `games/fashionista/tham-khao/`): `canh-2/8-trung-bay.jpg` (tờ phòng trưng bày cũ, để kệ cùng nét, cùng màu tường/sàn) và `dang/lina-hien-tai.png` (để ChatGPT thấy cỡ Lina so với đồ).

**Cỡ trong game:** phòng cao 200 ô, sàn ở 190. Kệ cao khoảng 120 ô, rộng khoảng 260 ô (3 khoang). Cúp nhỏ khoảng 16 × 20 ô, cúp Fashion Week khoảng 28 × 36, bìa LUMI khoảng 30 × 40, 3 món kỷ niệm mỗi món khoảng 24 × 24 (món kỷ niệm thứ tư, cúp Fashion Week, dùng chung hình cúp lớn).

Nhận ảnh về thì soát nhanh: viền có đen không, có chỗ mờ/chuyển màu mịn không, 9 cúp đối thủ có **cùng dáng cùng cỡ** không (chỉ khác màu nơ và hình nhỏ trên đế), chữ có sai chính tả không, kệ có trống đủ chỗ đặt đồ không. Lỗi thì nhắn ChatGPT sửa đúng ô đó. Ảnh đạt thì gửi tớ trong project.

---

```
Draw one 3:2 reference image titled "Memory Shelf (Pixel)". It is a set of props for the photo gallery hallway inside Lina's house in a cozy side-scrolling dress-up game. The first attached image is the existing gallery hallway: match its wall color, wood tones, lighting and pixel style exactly so the new shelf looks like part of the same room. The second attached image shows Lina, the player character, for scale only (do not draw her).

Size: the room is 200 pixel-cells tall with the floor at 190. Draw every prop on that small pixel grid, then show it enlarged so each pixel-cell is a clear square block. Props in the same row use the same scale.

Row 1, "Shelf":
1. "Shelf (empty)": a wide wooden display cabinet standing on the floor, about 260 cells wide and 120 cells tall, warm honey wood with a cream inner back panel, 3 open bays side by side, each bay with 2 shelves, a small brass spotlight above each bay, and a pink velvet rope on short brass posts in front (same rope as the gallery). Shelves are EMPTY so objects can be placed on them later.
2. "Achievement board": a framed cork-and-velvet board for the wall, about 60 x 44 cells, title plate "ACHIEVEMENTS" at the top, 3 rows of small round medal slots (bronze, silver, gold medals pinned in some, empty round dents in others).
3. "Plaque": a small brass name plate, about 30 x 8 cells, blank (the game writes the text).

Row 2, "Rival trophies" (9 small trophies, about 16 x 20 cells each, IDENTICAL cup shape and size, only the ribbon color and the tiny emblem on the base change):
1. "Coco": pink ribbon, tiny bow emblem.
2. "Nina": yellow ribbon, tiny sun emblem.
3. "Vivi": navy ribbon, tiny pearl emblem.
4. "Jade": jade-green ribbon, tiny leaf emblem.
5. "Bella": red ribbon, tiny rose emblem.
6. "Margaret": brown ribbon, tiny vintage brooch emblem.
7. "Sienna": turquoise ribbon, tiny seashell emblem.
8. "Shika": silver-grey ribbon, tiny briefcase emblem.
9. "Nova": neon purple ribbon, tiny star emblem.
The cup itself: small gold cup with two round handles, short stem, dark wooden square base.

Row 3, "Big prizes":
1. "Fashion Week trophy": a tall golden trophy, about 28 x 36 cells: a cup topped with a small gold dress form (mannequin torso), pink satin bow, marble base with a tiny "FW" plate, 2 single-pixel sparkles.
2. "LUMI cover": a framed magazine cover on a small easel, about 30 x 40 cells; big pink "LUMI" logo at the top, a simple pastel silhouette of a girl with long brown hair in the middle (no face details), 3 short grey text lines at the bottom, gold frame.

Row 4, "Keepsakes" (3 items, about 24 x 24 cells each):
1. "Golden flower pot": a small shiny gold flower pot with 3 pastel flowers (pink, yellow, lavender) and green leaves.
2. "Mini coffee bar": a tiny toy-like café counter: cream counter with pink striped awning, a mini espresso machine, 2 tiny cups, a small "CAFE" sign.
3. "Port Lumi frame": a small standing photo frame, light-blue frame with a gold anchor in one corner, inside a tiny seaside town view (pastel houses, sea, a lighthouse).

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (gold = deep amber-brown outline, wood = dark brown outline, pink = plum-pink outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Gold has 1-2 bright cream highlight pixels.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, gold #ffd86b / #e0a93a, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of row labels on the left, and a neat grid of rounded white-pink cards, one prop per card, each with a short English label under it. Every prop is centered, nothing overlapping the card edges. Keep label text short and spelled correctly.
```
