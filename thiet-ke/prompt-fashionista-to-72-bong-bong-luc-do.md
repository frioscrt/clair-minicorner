# Prompt ChatGPT tờ 72 · bong bóng đám mây "Lina lục đồ" (09/12)

Clair chốt 09/12: lúc lục giá/kệ trong tiệm, không vẽ dáng lên người Lina mà hiện một **bong bóng đám mây** trên đầu, bên trong là Lina chibi pixel nhỏ đang lục đồ (vài khung chuyển động). Bong bóng này thay cho bong bóng chấm tiến độ và mấy mẩu "đồ bay lên" đang đè lên mặt Lina.

**Gửi kèm:** ảnh Lina hiện tại (thư mục dự án `prompt/lina-hien-tai.png`) và ảnh cảnh tiệm `prompt/luc-do-72/canh-tiem-hien-tai.png` (để ChatGPT thấy cỡ bong bóng so với Lina).

**Cỡ trong game:** đám mây khoảng 56 × 44 ô pixel, Lina chibi trong đó cao khoảng 24 ô. Prompt bắt vẽ đúng lưới đó nhưng phóng to để cắt được.

Nhận ảnh về thì soát nhanh: viền có đen không, có chỗ mờ/chuyển màu mịn không, chibi có giữ tóc nâu dài + băng đô xanh + áo thủy thủ không, 4 khung có cùng cỡ cùng chỗ không, đám mây có giống nhau ở mọi khung không. Lỗi thì nhắn ChatGPT sửa đúng khung đó. Ảnh đạt thì gửi tớ trong project.

---

```
Draw one 3:2 reference image titled "Lina — Rummage Bubble (Pixel)". It is a small thought bubble for a cozy side-scrolling dress-up game: when Lina browses a clothes rack in a shop, a fluffy cloud-shaped thought bubble pops up above her head, and inside the cloud a TINY chibi Lina is rummaging. The attached image of Lina is the exact character: same long brown hair with blue headband, big blue eyes, cream sailor top with navy collar and red bow, navy pleated skirt. Do not redesign her. The second attached image shows the shop scene and how big Lina is on screen.

Size: the cloud is about 56 pixel-cells wide and 44 pixel-cells tall. The chibi Lina inside is about 24 pixel-cells tall, super-deformed (head as big as the body), seen from the FRONT or a slight 3/4 view so her happy face stays visible. Draw on that small pixel grid, then show it enlarged so each pixel-cell is a clear square block. The cloud shape, size and position are IDENTICAL in every frame; only the chibi and the clothes inside move.

Cloud: soft white-cream fill #fff6ea, 1-pixel plum-pink outline, 5-6 round puffy bumps on the edge, a tiny pink sparkle on the top-right bump. Under the cloud, two small round puffs (one medium, one tiny) trailing down toward the left, like a thought-bubble tail. Leave a clear empty strip about 6 pixel-cells tall at the bottom inside of the cloud (no drawing there; the game puts a progress bar there).

Row 1, "Clothes rack" (4 frames of a looping animation, same scale):
1. "Reach": a mini golden clothing rail with 3 pastel hangers (pink top, mint dress, yellow skirt); chibi Lina leans in, both hands reaching into the hangers, eyes focused, tiny smile.
2. "Push": she slides the hangers to the side with one hand, the hangers swing 1-2 pixels, a tiny motion line.
3. "Peek": she peeks between the hangers, eyes sparkling, small "!" beside her head.
4. "Found": she holds up one top in both hands above the rack, eyes closed in happy arcs (^ ^), open smile, 2 tiny sparkles.

Row 2, "Shoe shelf" (same 4 frames, same cloud): instead of the rail, a mini wooden shelf with 3 pairs of pastel shoes; she reaches, moves a shoe box, peeks, then holds up one shoe happily.

Row 3, "Parts": the empty cloud with its tail puffs alone (no chibi), drawn twice as big, so its outline is easy to copy pixel by pixel.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream).
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of row labels on the left, and a neat grid of rounded white-pink cards, one frame per card, each with a short English label under it. Every frame is centered, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```
