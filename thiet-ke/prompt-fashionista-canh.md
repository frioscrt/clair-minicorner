# Prompt ChatGPT vẽ tham khảo · Các cảnh của Fashionista

Mười tờ, mỗi tờ một tin nhắn, gửi cùng một cuộc trò chuyện để nét giống nhau. Mọi prompt đã ghép sẵn khuôn luật vẽ chung (mục 7 trong `luat-ve-chung.md`), cậu chỉ cần chép cả khung.

**Đính kèm ảnh cảnh hiện tại** (thư mục dự án `fashionista/canh-hien-tai/`) cùng prompt, kèm câu: *"Keep this layout and these objects, redraw it in the style below."* ChatGPT sẽ giữ đúng chỗ cửa, chỗ đồ, nên tớ vẽ lại không lệch vùng chạm trong game.

Thứ tự nên làm: Tờ 4 → 5 (căn hộ là cảnh cậu nhìn nhiều nhất) → 2 → 3 → 6 → 7 → 8 → 9 → 10. Tờ 1 (bản đồ) gửi lúc nào cũng được, nhưng bản đồ là tính năng mới, tớ chỉ vẽ sau khi cậu chốt chia khu.

Nhận ảnh về thì soát nhanh: viền có đen không, có chỗ mờ/chuyển màu mịn không, chữ trên bảng hiệu có sai không (LUMI BOUTIQUE, LUMIS CAFE, LUMI HOME, LUMI RUNWAY, MAPLE HOUSE), có lỡ vẽ người không. Lỗi thì nhắn ChatGPT sửa đúng chỗ đó, đừng vẽ lại cả tờ. Ảnh đạt thì gửi tớ trong project.

**Khi vẽ lại:** ảnh AI không đưa thẳng vào game. Tớ vẽ lại bằng code, mỗi phiên một tờ. Bản cũ giữ nguyên, không xoá; mỗi cảnh có ảnh trước / sau đặt cạnh nhau để cậu chọn giữ bản nào cho từng cảnh.

---

## Tờ 1 · Bản đồ Port Lumi nhìn từ trên (mới, cho tính năng bản đồ)

Tính năng mới cậu muốn: bản đồ nhìn từ trên chia khu, chạm khu nào thì vào khu đó, trong khu Lina vẫn đi ngang như bây giờ. Tờ này để tớ có hình mẫu vẽ bản đồ. Danh sách khu dưới đây tớ tạm đặt (2 khu đang có + 4 khu style đã bàn cho Đợt 3, khoá); cậu muốn đổi khu nào thì sửa trong prompt trước khi gửi.

```
Draw one 3:2 reference image titled "Port Lumi — Town Map (Pixel)". It is a cute top-down (bird's-eye, slightly tilted like a cozy mobile game world map) map of a small seaside town called Port Lumi. No people or animals anywhere (characters are drawn separately and walk in front).

The sea is along the bottom and right edges (soft blue water, a few white wave pixels, a small sailboat, a little wooden pier). Paths are cream paving-stone roads with green grass and round pastel trees between zones. Each zone is a clearly separated island-like block with its own little buildings seen from above (roofs visible), and a rounded wooden name plate.

Zones:
1. "Main Street" (center-left, open): a row of 4 buildings: a peach brick apartment house with a teal door, a mint boutique with a pink-white striped awning, a butter-yellow café with a navy sign, and a small seaside park with a white fence, a pink blossom tree and a bench facing the sea.
2. "Maple Lane" (upper center, open): a lilac house with a small garden and a swing, a cream furniture shop with a mint awning, and a lavender fashion show hall with a red carpet and light bulbs around its sign.
3. "Vintage Market" (upper left, locked): market stalls with brown-cream awnings, covered by a soft white cloud with a small padlock.
4. "Neon Y2K" (upper right, locked): small pink-purple shops with heart and star signs, covered by a cloud with a padlock.
5. "Glass Office" (left, locked): two small glass towers, covered by a cloud with a padlock.
6. "Boho Beach" (lower right by the sea, locked): beach huts, palm trees and rattan umbrellas, covered by a cloud with a padlock.

Open zones are bright and detailed; locked zones are slightly faded under their cloud. Add a small compass rose in a corner. Keep all name plates short and spelled exactly as above.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
(For this sheet only, ignore the card grid and front-view rules: it is one single top-down map filling the image, with just the title bar on top.)
```

---

## Tờ 2 · Phố chính Port Lumi: mặt tiền từng toà và đồ trên phố

Phố dài gấp 6 lần chiều cao, ChatGPT không vẽ nổi một dải dài như vậy cho rõ, nên tách mỗi toà một ô. Đính kèm ảnh `canh-hien-tai/pho-chinh.png` khi gửi để ChatGPT giữ đúng bố cục.

```
Draw a reference sheet titled "Port Lumi Main Street — Buildings & Street Props (Pixel)". It shows the ground floor of each building on a side-view 2D game street, seen straight from the front, daytime spring. Only the ground floor and a thin strip of the upper floor show. Shop doors are about 1.3 times the height of a standing person. No people or animals anywhere (characters are drawn separately and walk in front). Windows show plain light sky-blue glass (the real sky is drawn separately).

Row "Buildings" (wide cards, same scale, each building sits on a strip of beige square-tiled sidewalk):
- Lina's House No.12: peach-pink brick wall, a tall arched double door in teal-blue with an arched glass top and two small wall lamps, a white house-number plate "12", two white-framed windows with flower boxes (one yellow-framed, one lilac-framed), a red mailbox on a post, a potted plant, three upper windows with flower boxes peeking at the top edge.
- Lumi Boutique: mint-green vertical-plank wall, a cream sign "LUMI BOUTIQUE" with a small pink bow, a pink-white striped awning with a scalloped edge, a big display window with two dress mannequins (pink dress, lavender dress) and gift boxes, a glass double door with gold handles, a white planter with pink flowers.
- Lumis Café: butter-yellow clapboard wall, a navy sign "LUMIS CAFE" in cream letters, a teal-white striped awning, a big window with a pastry shelf (cakes with cherries, bread), a wooden door with a glass top, a small chalkboard menu stand.
- Seaside Park Corner: a white picket fence, the sea behind it, a big pink blossom tree, a wooden bench, a small tulip flower bed, green grass strip.

Row "Street props": Street Lamp (tall navy post, cream lantern) · Signpost "MAPLE LN" (wooden post, teal arrow sign pointing left) · Café Table & Two Chairs (teal chairs, small round table with a cup) · Mailbox · Potted Plant · Sidewalk Tile & Road Strip (beige tiles, grey road with white dashes)
Row "Big tree, 4 seasons": Spring Tree (pink blossoms) · Summer Tree (deep green) · Autumn Tree (orange-red) · Winter Tree (bare branches with snow)
Row "Roof snow & falling things": Snow Cap on an awning · Falling Petals · Falling Leaves · Snowflakes

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 3 · Maple Lane: mặt tiền từng toà

Đính kèm `canh-hien-tai/maple-lane.png` khi gửi.

```
Draw a reference sheet titled "Maple Lane — Buildings (Pixel)". Same style and scale as the "Port Lumi Main Street" sheet: ground floor of each building on a side-view 2D game street, front view, daytime spring, beige tiled sidewalk strip under each. Shop doors are about 1.3 times the height of a standing person. No people or animals anywhere (characters are drawn separately and walk in front). Windows show plain light sky-blue glass.

Row "Buildings" (wide cards):
- Maple House, for sale: a lilac clapboard house with windows boarded up with wooden planks, a small door, and a white "FOR SALE" sign on two posts with a gold coin and "1500".
- Maple House, bought: the same house repainted pink, windows with flower boxes, a wreath on the door, a mailbox reading "LINA".
- Lumi Home (furniture shop): cream timber-frame wall with wooden beams, a green sign "LUMI HOME" with a tiny house icon, a mint-white striped awning, a big display window showing a small model room (pink striped wall, a mint sofa with yellow and pink cushions, a floor lamp, a potted plant, a little white cabinet with a vase, a framed picture), a wooden double door with glass tops, a stool with a potted plant.
- Lumi Runway (fashion battle hall): lavender wall, a pink sign "LUMI RUNWAY" framed with small light bulbs and two gold sparkles, a lavender-white striped awning, a display window with a tiny dark stage, red curtains, a pink catwalk, a spotlight and a small model, a gold double door with stars, a red carpet with two gold posts and a velvet rope, a small "VS" poster with two fashion silhouettes.
Row "Props": Signpost "PORT LUMI" (arrow pointing right) · OPEN sign · CLOSED sign · Corner Tree with grass patch

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 4 · Căn hộ của Lina (một cảnh, đồ đạc kiểu Cozy)

Đính kèm `canh-hien-tai/can-ho.png`. Tờ này lo vỏ phòng (tường, sàn, cửa, cửa sổ) và cách xếp đồ; từng món đồ đạc vẽ kỹ ở Tờ 5.

```
Draw one wide 2:1 reference image titled "Lina's Apartment — Room Reference (Pixel)". It is a small cozy bedroom seen straight from the front, like a side-view 2D game room. No people or animals anywhere (characters are drawn separately and walk in front). Daytime.

From left to right:
- Walls: warm peach wallpaper with soft vertical stripes, a slightly darker peach band near the bottom, a cream baseboard, honey wood plank floor.
- Far left: the front door: wooden frame, teal-blue door with a round porthole window and a gold knob, a pink doormat; a small yellow bag hanging on a hook beside it.
- A wooden single bed with a pink polka-dot blanket and a white pillow; a small wooden nightstand with a pink lamp; a little shelf with tiny bottles; a framed sea picture and a round wall clock.
- Center: a white-framed window with pink curtains tied with gold bands (glass shows plain sky blue), a wide white sill.
- A white vanity table with an oval mirror and tiny bottles; a cactus in a terracotta pot; a small blue rug.
- Right: a tall two-door wooden wardrobe with gold handles and two hat boxes on top.

Leave the floor in front clear: a character about as tall as the wardrobe will walk there.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
(For this sheet only, ignore the grid layout rule: it is one single scene filling the image, with just the title bar on top.)
```

---

## Tờ 5 · Đồ đạc 4 bộ (Cozy, Pastel Princess, Mint Modern, Vintage)

40 món, đúng 10 chỗ x 4 bộ đang có trong game. Đính kèm `canh-hien-tai/noi-that-4-bo.png`.

```
Draw a reference sheet titled "Lina's Room — Furniture Sets (Pixel)". Every item is front view, as it would stand against the back wall of a side-view 2D game room. Same scale across the whole sheet: the wardrobe is the tallest item, about as tall as a standing person.

Columns (same in every row): Bed · Wardrobe · Vanity (mirror + table) · Nightstand with Lamp · Potted Plant · Wall Picture · Wall Shelf · Wall Clock · Rug · Window Curtains

Row "Cozy": honey wood bed with pink polka-dot blanket · two-door honey wood wardrobe with hat boxes on top · white vanity with oval mirror · wooden nightstand with pink lamp · cactus in terracotta pot · sea sunset picture in wooden frame · small wooden shelf with bottles · round wooden clock · blue striped rug · pink curtains with gold tie-backs
Row "Pastel Princess": white arched headboard with gold trim and a pink heart, pink heart blanket with lace edge, footboard with gold balls · white-pink wardrobe with gold crown on top and heart panels · arched gold mirror with a crown, pink table with a lace skirt to the floor · white nightstand with a pink lamp · rose bush in a gold pot on legs · gold rounded frame with a pink castle picture · white shelf with tiny perfume bottles · pink heart-shaped clock · pink rug with hearts · pale pink sheer curtains with gold rod
Row "Mint Modern": low platform bed with grey padded headboard, mint blanket, white and grey pillows · tall mint wardrobe with long silver handles, a small plant on top · round mirror on a stand, white table with mint drawers and thin metal legs · white cube nightstand with a white dome lamp · cactus in round white pot · thin black frame with a simple shapes artwork · white floating shelf · minimal white square clock · grey-mint striped rug · mint curtains
Row "Vintage": dark walnut bed with knobbed posts, carved headboard, burgundy blanket with cream pattern · dark walnut carved wardrobe with arched top and a burgundy hat box · dark wood arched mirror, curved-leg table with brass knobs · walnut nightstand with a green banker's lamp · fern in a copper pot · oval dark-gold frame with a flower vase painting · walnut shelf with old books · brass clock with a pendulum · burgundy patterned rug · burgundy velvet curtains with gold fringe

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 6 · Maple House bên trong: phòng thay đồ, phòng ngủ, vườn

Nhà rộng gấp 5,5 lần chiều cao nên chia 3 khung xếp chồng, mỗi khung một phòng. Đính kèm `canh-hien-tai/maple-house.png`.

```
Draw a reference sheet titled "Maple House — Inside (Pixel)". It has three wide horizontal panels stacked from top to bottom, each one a side-view 2D game room seen straight from the front, daytime. No people or animals anywhere (characters are drawn separately and walk in front). Leave the floor in front clear for a walking character.

Panel 1 "Dressing Room": lavender striped wallpaper, light herringbone wood floor, two pink pendant lamps and a lavender spotlight rail. Left to right: a mint front door with a round porthole window and a gold knob; a pink door with a small "SEWING" sign above and a spool of thread and scissors on it; a butter-yellow door with a small "GALLERY" sign above and a tiny framed picture on it; a gold full-length oval mirror on a stand; a big open white wardrobe with a rail of colorful clothes, a purple handbag, a pink hat box, a yellow box, and two shelves of shoes; three small round white platforms on the floor with number plates 1, 2, 3 (for mannequins drawn separately); a white archway at the right edge.
Panel 2 "Bedroom": cream wall with small pink dots, same floor, a white-framed window with pink curtains (glass plain sky blue). The furniture is empty here (drawn separately): just show the empty room shell, the window, and a glass garden door on the right.
Panel 3 "Garden": open blue sky with two small clouds, a white picket fence with round green bushes behind it, green grass, a stepping-stone path, a long wooden flower bed with pink and yellow tulips, a white stone bird bath, a wooden swing frame with a pink seat and a string of tiny lights, a big pink blossom tree on the right, a small green name plate "MAPLE HOUSE" on the fence.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
(For this sheet only, ignore the card grid: use the panels described above, each with a short English label under it, plus the title bar on top.)
```

---

## Tờ 7 · Phòng may

Đính kèm `canh-hien-tai/phong-may.png`.

```
Draw one wide 2:1 reference image titled "Maple House — Sewing Room (Pixel)". A cozy sewing room seen straight from the front, side-view 2D game room, daytime. No people or animals anywhere (characters are drawn separately and walk in front).

- Walls: pale pink wallpaper with small dots, a pink ceiling trim with a string of pastel bunting flags, cream baseboard, light herringbone wood floor with a round pink rug.
- Far left: a pink door with a small "SEWING" sign above it.
- A wooden fabric shelf with 3 shelves holding 6 fabric rolls lying sideways, each with a visible pattern: cream cotton with pink dots, blue denim, pink lace, lavender silk, brown wool, pale blue tulle with dots; a small "FABRIC" sign and a yellow price tag "20".
- A wooden wall board holding 12 spools of colored thread.
- A white sewing table with a pastel pink sewing machine labeled "LUMI", a small lavender clamp lamp, a red pincushion, a yellow stool, a basket of fabric scraps under it.
- A dress form wearing a half-finished pink dress with pins and a yellow measuring tape.
- A cork board with pinned dress sketches and one blue blueprint, a small "PATTERN" sign.
- A long wooden cutting table with an open pattern book labeled "PATTERNS", a ruler, scissors, and three fabric boxes underneath (blue, pink, tan).
- An ironing board with a mint iron and a little steam; a potted plant at the far right.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
(For this sheet only, ignore the grid layout rule: it is one single scene filling the image, with just the title bar on top.)
```

---

## Tờ 8 · Phòng trưng bày ảnh

Đính kèm `canh-hien-tai/phong-trung-bay.png`. Ảnh trong khung do game tự vẽ nên ChatGPT chỉ cần vẽ khung.

```
Draw a reference sheet titled "Maple House — Photo Gallery (Pixel)". A small museum-like hallway seen straight from the front, side-view 2D game room. No people or animals anywhere (characters are drawn separately and walk in front).

Top panel (wide, the room): warm cream wall with a thin wooden picture rail, a soft pink wainscot with framed panels at the bottom, a pastel pink-and-lavender checkered floor, a lavender spotlight track on the ceiling with small spotlights. A row of 10 empty picture frames on the wall, each with a small brass plate under it, red velvet ropes on gold posts in front. A butter-yellow door with a "GALLERY" sign on the far left. At the far right: a white pedestal with a pink camera on it and a plate "KAI", a small plaque with a gold star, a tall plant in a pink pot.

Bottom row of cards "Frames" (portrait frames, 4:5, empty inside): Wooden Frame (1 star) · Silver Frame (2 stars) · Gold Frame with a pink bow (3 stars) · Empty Frame with a small pink camera in the middle · Locked Frame (grey with a "?") · Brass Plate with 3 small stars

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
(For this sheet only, ignore the card grid: use the panels described above, each with a short English label under it, plus the title bar on top.)
```

---

## Tờ 9 · Ba phông nhỏ sau lưng Lina: phòng thử đồ, trong Lumi Boutique, sân khấu Lumi Runway

Ba cảnh này nhỏ, Lina đứng giữa che gần hết, nên chỉ cần phông.

```
Draw a reference sheet titled "Fashionista — Small Backdrops (Pixel)". Three panels side by side, each a backdrop that a character will stand in the middle of. No people or animals anywhere (characters are drawn separately and walk in front). Keep the center of each panel simple; put the details around the edges.

Panel 1 "Fitting Room" (portrait, about 2:3): cream wall with soft pink vertical stripes, a tall arched mirror with a gold frame and a small pink bow on top in the center, pink stage curtains on both sides tied with gold bands, a pink scalloped valance at the top, a pink-and-cream checkered floor, a round lavender platform with a gold rim in front.
Panel 2 "Lumi Boutique Inside" (portrait, about 2:3): pale mint wall with soft stripes and a teal top trim, a small gold chandelier, a wooden clothing rack on each side with colorful hanging tops and folded clothes, an oval gold mirror in the center, a honey wood floor, an oval pink rug.
Panel 3 "Runway Stage" (landscape, about 4:3): a dark plum stage with a darker striped back wall, deep pink curtains on both sides, a pink scalloped valance, a row of small warm light bulbs, a pale pink catwalk floor with light bulbs along the front edge, two soft spotlight cones, a pink round "VS" badge in the middle.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
(For this sheet only, ignore the card grid: use the panels described above, each with a short English label under it, plus the title bar on top.)
```

---

## Tờ 10 · Sáu phông ảnh chụp với Kai

Đính kèm `canh-hien-tai/phong-anh-chup.png`.

```
Draw a reference sheet titled "Photo Shoot Backdrops (Pixel)". Six portrait cards (4:5), each a photo backdrop that a standing character will be placed in the center of, feet near the bottom. No people or animals anywhere (characters are drawn separately and walk in front). Keep the center calm and readable; details go to the sides and top.

Row 1: Park (blue sky, soft clouds, two round blossom trees, green lawn with tiny flowers, a pink-white checkered picnic blanket and a wicker basket) · City Street (pastel buildings in peach, mint and lilac with many windows, a shop with a pink striped awning, a street lamp, grey pavement) · Café (cream striped wall, a wooden window with sky, a dark chalkboard menu, a string of warm bulbs, a wooden wainscot, a small round table with a pink cup)
Row 2: Beach (blue sky, a sun, calm sea with white wave pixels, sand, a pink-white beach umbrella, a seashell) · Night Stage (dark purple, three spotlight cones, colorful bunting lights, sparkles, a striped stage floor) · Wedding Garden (sky, green hedge, a white arch covered in pink roses, a cream aisle path on grass)

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ 11 · Sảnh Lumi Runway (mới, Clair dặn 06/12: toà nào vào được cũng có sảnh)

Bây giờ chạm Lumi Runway là hiện thẳng bảng chọn đối thủ, chưa có bên trong. Tờ này là sảnh nhìn ngang để Lina đi vào như phòng may. Tớ định chỗ chạm: bảng áp phích đối thủ (xem danh sách đối thủ), cửa sân khấu có rèm (vào thi), tủ cúp (các trận đã thắng), quầy lễ tân, cửa ra phố bên trái. Không cần đính kèm ảnh, chỉ cần gửi kèm ảnh mặt tiền Runway ở tờ 3 nếu còn trong cuộc trò chuyện.

```
Draw a reference sheet titled "Lumi Runway — Lobby (Pixel)". The entrance lobby of a small, glamorous fashion show hall, seen straight from the front, side-view 2D game room (like a cozy side-scrolling game interior, the floor is a strip along the bottom). No people or animals anywhere (characters are drawn separately and walk in front).

Top panel (wide, about 3:1, the room, left to right): a lavender exit door with a small "EXIT" plate on the far left · a curved reception desk in cream and gold with a pink "LUMI RUNWAY" sign on its front and a small bell and flower vase on top · a big poster board on the wall with 5 portrait poster frames in a row (empty inside, each with a small name plate) and a pink "VS" badge above them · a glass trophy cabinet with gold cups, a crown and small medals · a plush pink velvet sofa with two round cushions · at the far right, a tall stage doorway with deep pink curtains tied back, light bulbs around the frame, a sign "STAGE" above it, and a red carpet running from the doorway toward the center, with velvet ropes on gold posts along it. Walls are soft lavender with thin gold vertical trim and a darker plum wainscot; floor is a pale pink and cream checkered tile; small warm wall lamps; a gold chandelier in the middle of the ceiling.

Bottom row of cards "Lobby props": Poster Frame (empty) · Trophy Cabinet · Gold Cup · Velvet Sofa · Reception Bell · Stage Door (curtains closed) · Stage Door (curtains open)

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
(For this sheet only, ignore the card grid: use the panel described above plus the row of cards below it, each with a short English label under it, plus the title bar on top.)
```

---

## Tờ 12 · Bên trong Lumi Boutique và Lumi Home (phiên 3.3, 06/12)

Phiên 3.3 đã vẽ tạm hai phòng này bằng code (ảnh ở thư mục dự án `fashionista/dot-3-3/`) để chơi được ngay; tờ này để vẽ lại cho đẹp như các cảnh khác. Gửi kèm ảnh `lumi-boutique/mo-gia/tham-khao-ke.png` (các giá theo style, tủ đồ hiếm) cho ChatGPT giữ cùng nét. Phải giữ đúng thứ tự đồ từ trái sang phải vì đó là chỗ chạm trong game.

```
Draw a reference sheet titled "Lumi Boutique & Lumi Home — Interiors (Pixel)". Two shop interiors, each seen straight from the front as a side-view 2D game room (like a cozy side-scrolling game interior, the floor is a strip along the bottom, about 3.5:1 wide). No people or animals anywhere (characters are drawn separately and stand in front of the counter and racks).

Panel 1 "Lumi Boutique" (a small clothing boutique; mint-and-white striped wallpaper, pink ceiling trim, cream wainscot, light herringbone wood floor, small warm pendant lamps), left to right: a mint-teal entrance door · a long wooden clothing rail with tops on hangers · a lavender metal rail with pants and skirts on hangers · a tall oval standing mirror with a gold frame and a small "TODAY'S STYLE" sign on the wall above it · an arched cream-and-gold dress rack with long dresses hanging · a pink glass display cabinet with handbags on the top shelf and jewelry, glasses and scarves on the lower shelf · a small potted plant · a gold-framed glass treasure case with a little crown on top holding one special outfit · a pink checkout counter with a heart on the front, a pastel cash register, a vase of pink roses, and a wall shelf of gift boxes behind it. A pink "LUMI BOUTIQUE" sign on the upper wall.

Panel 2 "Lumi Home" (a cozy furniture showroom; butter-cream striped wallpaper, mint ceiling trim, cream wainscot, wood floor), left to right: a pink entrance door · a model bedroom display: bed with headboard, nightstand with lamp, potted plant, wall picture and wall clock, a window with curtains, a vanity table with mirror, a tall wardrobe, a rug · a standing swatch board titled "SETS" with four sample cards (pink princess, lavender, mint modern, warm vintage wood) · a mint checkout counter with a vase of flowers and a small brass bell. A mint "LUMI HOME" sign on the upper wall.

Bottom row of cards "Shop props": Tops Rail · Pants & Skirts Rail · Dress Arch Rack · Accessory Cabinet · Treasure Case (open) · Treasure Case (locked: covered with a pink cloth and a gold heart padlock) · Boutique Counter · Swatch Board · Home Counter

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
(For this sheet only, ignore the card grid for the top: use the two panels described above plus the row of cards below them, each with a short English label under it, plus the title bar on top.)
```

---

## Tờ 13 · Bên trong tiệm giày Lumi Sparkle và salon Lumi Curl (phiên 3.3b, 06/12)

Phiên 3.3b đã vẽ tạm hai phòng bằng code (ảnh ở thư mục dự án `fashionista/dot-3-3b/`) để chơi được ngay. Gửi tờ này ngay sau tờ 12 trong cùng cuộc trò chuyện (hoặc đính kèm ảnh tờ 12) để hai tiệm cùng nét với Lumi Boutique. Phải giữ đúng thứ tự đồ từ trái sang phải vì đó là chỗ chạm trong game. Tên tiệm cậu định đổi sau thì sửa chữ trên bảng hiệu trong prompt trước khi gửi.

```
Draw a reference sheet titled "Lumi Sparkle & Lumi Curl — Interiors (Pixel)". Two shop interiors in the same style as the Lumi Boutique interior, each seen straight from the front as a side-view 2D game room (like a cozy side-scrolling game interior, the floor is a strip along the bottom, about 3.5:1 wide). No people or animals anywhere (characters are drawn separately and stand in front of the counter and shelves).

Panel 1 "Lumi Sparkle" (a small shoe and sock shop with a playful street / Y2K touch; lilac-and-white striped wallpaper, purple ceiling trim, pale lavender wainscot, light herringbone wood floor, small warm pendant lamps), left to right: a purple entrance door · a tall pink wall shelf with 3 tiers of sneakers and flat shoes · a tall lavender wall shelf with 3 tiers of boots · a round lilac velvet try-on pouf with a small gold-framed floor mirror for feet · a white stepped display stand (3 steps) with high heels on each step · a gold sock tree (a pole with arms) with colorful socks and tights hanging · a gold-framed glass treasure case with a little crown on top holding one special pair · a lavender glass jewelry-style checkout counter with a pastel cash register, and a cork board behind it with 3 pinned trend cards (hearts on top). A purple "LUMI SPARKLE" sign with two small gold stars on the upper wall.

Panel 2 "Lumi Curl" (a cute hair salon; pink-and-white striped wallpaper, pink ceiling trim, butter-yellow wainscot, wood floor), left to right: a pink entrance door · a two-tier wooden wall shelf of mannequin heads wearing different hairstyles (bob, long, buns, twin tails) · a styling station: a tall gold arched mirror, a pink salon chair on a chrome base, a small lavender tool cart with bottles · a pink pegboard with hair clips and bows pinned in rows · a gold stand with headbands and scrunchies hanging · a wall rail with three hats on pegs (beret, sun hat, bucket hat) and hat boxes on the floor below · a shampoo basin with a small shelf of colorful bottles · a pink striped checkout counter with a big pair of scissors pictured on the front panel and a pastel cash register. A pink "LUMI CURL" sign with a small heart on the upper wall.

Bottom row of cards "Shop props": Sneaker Shelf · Boot Shelf · Heel Stand · Sock Tree · Try-on Pouf · Sparkle Counter · Hairstyle Heads Shelf · Styling Chair & Mirror · Clip Pegboard · Headband Stand · Hat Rail · Shampoo Basin · Salon Counter

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
(For this sheet only, ignore the card grid for the top: use the two panels described above plus the row of cards below them, each with a short English label under it, plus the title bar on top.)
```

## Tờ 14 · Phố Vintage Market + bên trong Velvet Attic và Tick Tock Shoes (phiên 3.4, 06/12)

Phiên 3.4 đã vẽ tạm phố và hai tiệm bằng code (ảnh ở thư mục dự án `fashionista/dot-3-4/`) để chơi được ngay. Gửi tờ này sau tờ 13 trong cùng cuộc trò chuyện (hoặc đính kèm ảnh tờ 3 và tờ 12) cho cùng nét. Phải giữ đúng thứ tự từ trái sang phải vì đó là chỗ chạm trong game. Tên tiệm cậu muốn đổi thì sửa chữ trên bảng hiệu trong prompt trước khi gửi.

```
Draw a reference sheet titled "Vintage Market — Street & Shops (Pixel)". Same style as the Port Lumi street and Lumi Boutique interior sheets. No people or animals anywhere (characters are drawn separately and stand in front).

Panel 1 "Vintage Market street" (a side-view 2D game street, about 6:1 wide, cobblestone sidewalk in warm beige along the bottom, a road strip below it, soft sky and a far sea line behind; cozy old-town flea market mood, warm browns, burgundy, sage green, cream, brass), left to right: a small wooden signpost with an arrow saying "MAP" · a big wooden market gate arch with a cream sign "VINTAGE MARKET" and a string of round warm bulbs hanging under it · under the gate, an antique stall with a brown-and-cream striped awning and a wooden table with a lace cloth, holding a gramophone with a brass horn, a small table clock, a vase of flowers, a stack of old books, a straw hat and an old camera · a dark blue street lamp · "VELVET ATTIC", a red-brick clothes shop with a burgundy sign framed in brass, a burgundy-and-cream scalloped awning, a big bay window with velvet curtains and two dress forms wearing a sage dress and a dusty pink dress, a hat box, a flower box under the window, and a burgundy wooden door with an arched glass pane · a small stone fountain with a round basin and an iron park bench · "TICK TOCK SHOES", a walnut-plank shoe shop with a sage green gabled roof and a big round clock in the gable, a dark green sign with brass corners, a sage-and-cream awning, a shop window with three shelves of boots, oxfords and Mary Janes, a dark green door, and a small chalkboard stand on the sidewalk · a second street lamp · "AUCTION", a cream stone auction house with a triangular pediment, four columns, a burgundy sign, a tall arched wooden double door with a small brass gavel shape on it, two clipped topiary trees in pots and a wide front step.

Panel 2 "Velvet Attic" interior (side-view room about 3.5:1 wide; cream-and-tan striped wallpaper, burgundy ceiling trim, warm tan wainscot, herringbone wood floor, small brass pendant lamps), left to right: a brown entrance door with arched glass · a dark wood clothes rail with blouses and cardigans on hangers and folded sweaters below · a second dark wood rail with trousers and long skirts · a tall oval standing mirror in a brass frame · an arched brass dress rack with dresses hanging · a walnut glass case with bags, scarves, brooches and round glasses · a walnut treasure cabinet with a brass crown on top for one special piece · a wooden checkout counter with an old brass cash register and a vase of dried flowers. A burgundy "VELVET ATTIC" sign on the upper wall.

Panel 3 "Tick Tock Shoes" interior (side-view room about 3.5:1 wide; pale sage-and-cream striped wallpaper, dark green ceiling trim, sage wainscot, wood floor), left to right: a dark green entrance door · a tall wooden wall shelf with 3 tiers of loafers, oxfords and Mary Janes · a tall wooden wall shelf with 3 tiers of boots · a burgundy leather try-on bench with a small brass floor mirror · a cream stepped display stand with heeled shoes · a brass sock tree with argyle and lace socks · a walnut treasure case with a brass crown on top · a wooden counter with an old cash register and a cuckoo clock on the wall behind it. A dark green "TICK TOCK SHOES" sign on the upper wall.

Bottom row of cards "Market props": Market Gate · Antique Stall · Gramophone · Table Clock · Fountain · Iron Bench · Chalkboard Stand · Auction Door · Dress Form · Brass Mirror · Cash Register · Cuckoo Clock

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft vintage pastels for this district. Main colors: burgundy #8a3a4a, walnut #7a4e30, wood #c98d5e, warm cream #fff3e0, sage #7f9a6a, brass #d9a441, dusty pink #c9a0b0, sky blue #bfe8ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-cream background, a rounded title bar at the top-left, the three panels stacked, then a row of rounded white-cream cards, one item per card, each with a short English label under it. Keep label text short and spelled correctly.
```

## Tờ 15 · Phố Boho Beach + bên trong Driftwood và Sandy Toes (phiên 3.5a, 06/12)

Phiên 3.5a đã vẽ tạm phố và hai tiệm bằng code (ảnh ở thư mục dự án `fashionista/dot-3-5/`) để chơi được ngay. Gửi tờ này sau tờ 14 trong cùng cuộc trò chuyện (hoặc đính kèm ảnh tờ 3 và tờ 14) cho cùng nét. Phải giữ đúng thứ tự từ trái sang phải vì đó là chỗ chạm trong game. Tên tiệm cậu muốn đổi thì sửa chữ trên bảng hiệu trong prompt trước khi gửi.

```
Draw a reference sheet titled "Boho Beach — Street & Shops (Pixel)". Same style as the Port Lumi street and Vintage Market sheets. No people or animals anywhere (characters are drawn separately and stand in front).

Panel 1 "Boho Beach street" (a side-view 2D game street, about 6:1 wide, a weathered wooden boardwalk along the bottom with a thin sand strip below it, dune grass, a wide turquoise sea and soft sky behind; sunny relaxed bohemian beach mood, sand, driftwood, straw, teal, coral, terracotta, sage, cream), left to right: a small driftwood signpost with an arrow saying "MAP" · a tall gate of two driftwood poles with a cream surfboard-shaped sign "BOHO BEACH" and a string of pastel pennant flags · under the gate, a small open beach hut with a straw thatched roof and a wooden counter, macramé wall hangings, two dreamcatchers, woven baskets, hanging plants and a bundle of pampas grass in a terracotta pot · a bamboo tiki torch · "DRIFTWOOD", a white-washed wooden clothes shop with a thick straw thatched roof and a small round window, a driftwood plank sign with teal letters, fringed macramé trim under the eaves, a wide shop window with two dress forms in a sage tiered dress and a terracotta dress, a straw hat, flower pots, and a teal arched door with a round window · two leaning palm trees with a striped rope hammock between them and a string of small paper lanterns · "SANDY TOES", a coral-and-white striped wooden shoe shop with a teal tin roof, a white sign with coral letters, a coral-and-white scalloped awning, a shop window with crate shelves of sandals, espadrilles and woven slides, shell wind chimes, and a teal door · a third tiki torch and one more palm · a ring of stones with a small bonfire of crossed driftwood logs and two driftwood log benches · a white wooden lifeguard tower with a red-and-white striped rail, a teal roof and a life ring.

Panel 2 "Driftwood" interior (side-view room about 3.5:1 wide; white-washed vertical plank walls, a woven rattan wainscot, pale wood floor, round rattan pendant lamps), left to right: a teal arched entrance door · a bamboo clothes rail with tops on hangers and folded linen shirts on a shelf below · a second rail made of a driftwood branch hanging from ropes, with skirts and wide trousers · a tall rattan-framed oval standing mirror · a driftwood dress rack with flowy dresses · a rattan wall cabinet with bags, scarves, shell necklaces and sunglasses · a bamboo-framed glass case with one special piece and a row of seashells on top · a driftwood checkout counter with a small cash register and a straw hat on a wall shelf. A large macramé wall hanging and a driftwood "DRIFTWOOD" sign on the upper wall.

Panel 3 "Sandy Toes" interior (side-view room about 3.5:1 wide; pale aqua-and-white striped walls, a woven rattan wainscot, pale wood floor, rattan pendant lamp), left to right: a teal entrance door · a stack of wooden fruit-crate shelves with sandals and espadrilles · a second crate shelf with boots and woven slides · a low rattan try-on chair with a small floor mirror · a cream stepped display stand with wedge sandals · a driftwood sock tree with ankle socks and lace socks · a bamboo-framed treasure case with seashells on top · a driftwood counter with a cash register. A driftwood "SANDY TOES" sign with coral letters on the upper wall.

Bottom row of cards "Beach props": Beach Gate · Thatched Hut · Dreamcatcher · Macramé Hanging · Tiki Torch · Palm Tree · Rope Hammock · Paper Lanterns · Bonfire · Log Bench · Lifeguard Tower · Crate Shelf

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (coral item = deep plum-red outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: warm boho beach pastels for this district. Main colors: sand #f1dcae, driftwood #b9a388, straw #d9b06a, teal #3fa3a0, coral #f08a7a, terracotta #c9734a, sage #8fae7a, cream #fff3e0, sky blue #bfe8ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (macramé knots, shells, fine weave) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-cream background, a rounded title bar at the top-left, the three panels stacked, then a row of rounded white-cream cards, one item per card, each with a short English label under it. Keep label text short and spelled correctly.
```

## Tờ 15b · Sandy Toes: mặt tiền + bên trong (bù cho tờ 15, 06/12)

Tờ 15 ChatGPT vẽ ngày 06/12 (`games/fashionista/tham-khao/canh-2/15-boho-beach.jpg`) chỉ có một tiệm quần áo và thiếu hẳn tiệm giày Sandy Toes. Gửi tờ này **trong cùng cuộc trò chuyện** đã vẽ tờ 15 (hoặc đính kèm ảnh tờ 15) để cùng nét.

```
Draw a small companion reference sheet titled "Sandy Toes — Shoe Shop (Pixel)", in exactly the same style, palette and frame layout as the "Boho Beach — Street & Shop" sheet you just drew. No people or animals anywhere.

Panel 1 "Sandy Toes outside" (one building on the same weathered boardwalk with sand, dune grass and turquoise sea behind, about 2:1 wide): a coral-and-white striped wooden shoe shop with a teal tin roof, a white sign with coral letters "SANDY TOES", a coral-and-white scalloped awning, a shop window with wooden crate shelves of sandals, espadrilles and woven slides, shell wind chimes hanging by the window, and a teal door with a small round window. A bamboo tiki torch on each side.

Panel 2 "Sandy Toes inside" (side-view 2D game room about 3.5:1 wide; pale aqua-and-white striped walls, a woven rattan wainscot, pale wood floor, round rattan pendant lamps), left to right: a teal entrance door · a stack of wooden fruit-crate shelves with sandals and espadrilles · a second crate shelf with boots and woven slides · a low rattan try-on chair with a small rattan-framed floor mirror · a cream stepped display stand (3 steps) with wedge sandals · a driftwood sock tree with ankle socks and lace socks · a bamboo-framed glass treasure case with seashells on top holding one special pair · a driftwood checkout counter with a small cash register. A driftwood "SANDY TOES" sign with coral letters on the upper wall.

Bottom row of cards: Crate Shelf · Rattan Chair · Wedge Stand · Driftwood Sock Tree · Shell Treasure Case · Shoe Counter · Tiki Torch · Shell Wind Chime

STYLE RULES: same as the previous sheet (chunky pixels, no black outlines, top-left light, warm boho beach pastels, dark details plum-brown #5a3a4a). Keep label text short and spelled correctly.
```

---

## Tờ 16 · Phố Glass Office + tiệm công sở + hộp quà nhãn hàng (phiên 3.6, cấp 4)

Phố có luôn toà Lumi Sparkle (khi làm 3.6 thì tiệm giày dời lên phố này, theo kế hoạch cũ). Hàng đồ lẻ có hộp quà nhãn hàng đủ trạng thái (để trước cửa, đang mở, mở xong) và vài kiểu hộp của các nhãn khác nhau. Tên tiệm "THE TAILORED" và tên nhãn hàng tớ đặt tạm, cậu đổi thì sửa trong prompt.

```
Draw a reference sheet titled "Glass Office — Street & Shop (Pixel)". Same style as the Port Lumi street, Vintage Market and Lumi Sparkle interior sheets. No people or animals anywhere (characters are drawn separately and stand in front).

Panel 1 "Glass Office street" (a side-view 2D game street, about 6:1 wide; a clean light-grey paved sidewalk along the bottom, a road strip below it, tall glass towers in soft sky-blue and lavender reflections behind; modern, tidy, elegant business district but still cute and pastel), left to right: a small metal signpost with an arrow saying "MAP" · a sleek white gate frame with a sky-blue sign "GLASS OFFICE" · a slim modern street lamp · "LUMI SPARKLE", the existing shoe shop as a small building: lilac front, purple sign with two gold stars, a window with a stepped stand of shoes, a purple door · a row of square planters with trimmed hedges and a modern bench · "THE TAILORED", an office-wear boutique on the ground floor of a glass tower, a navy-and-cream sign, a cream awning, a big glass window with two dress forms wearing a lavender blazer with pencil skirt and a cream blouse with wide trousers, and a glass revolving-style door · a small coffee kiosk with a sky-blue umbrella · a lobby entrance of a tall glass building with sliding doors and a parcel locker wall beside it (a pink gift box with a ribbon waiting on the step) · a round fountain with a modern sculpture of a ribbon loop · a bus stop with a glass shelter and a fashion poster.

Panel 2 "The Tailored" interior (side-view room about 3.5:1 wide; pale sky-blue and white striped wallpaper, white ceiling trim, soft grey wainscot, light oak floor, round white pendant lamps), left to right: a glass entrance door · a white metal rail with blouses and shirts on hangers · a white metal rail with blazers and suit jackets · a slim rectangle standing mirror with a silver frame · a rail with pencil skirts, trousers and shift dresses · a white glass cabinet with laptop bags, totes, watches, pearl earrings and glasses · a silver treasure case with a little crown on top for one special piece · a white checkout counter with a pastel cash register, a small orchid in a pot, and a shelf of branded gift boxes behind it. A navy "THE TAILORED" sign on the upper wall.

Bottom row of cards "Gift box props": Brand Box (pink with white ribbon) · Brand Box (lavender with gold seal) · Brand Box (mint with bow) · Brand Box (black-plum luxury with gold trim) · Box on Doorstep · Box Opening (lid up, sparkles) · Box Open (tissue paper and a folded item) · Thank-you Card · Parcel Locker · Coffee Kiosk · Modern Bench · Bus Stop

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft clean office pastels for this district. Main colors: white #fdfdff, cream #fff6ea, sky blue #bfe8ff, glass blue #8fc6e8, lavender #c9b6ff, soft grey #c8c8d8, navy #4a5a8a, silver #d8dcea, pink #ffc2d1, gold #ffd86b. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale background, a rounded title bar at the top-left, the panels stacked, then a row of rounded white cards, one item per card, each with a short English label under it. Keep label text short and spelled correctly.
```

---

## Tờ 17 · Phố Neon Y2K ban đêm + tiệm Y2K + sự kiện đêm (phiên 3.7, cấp 5)

Phố vẽ lúc tối vì trò của khu là sự kiện đêm; tớ sẽ tự pha màu ban ngày từ bản đêm. Phố có luôn toà Lumi Curl. Hàng đồ lẻ có đồ dựng sự kiện (sân khấu nhỏ, bàn DJ, sạp đồ giới hạn, bảng báo sự kiện). Luật vẽ chung cấm "glow", nên prompt dặn đèn neon chỉ là mảng màu sáng, không toả mờ. Tên tiệm "PIXEL POP" tớ đặt tạm.

```
Draw a reference sheet titled "Neon Y2K — Night Street & Shop (Pixel)". Same style as the Port Lumi street, Vintage Market and Lumi Curl interior sheets. No people or animals anywhere (characters are drawn separately and stand in front).

Panel 1 "Neon Y2K street at night" (a side-view 2D game street, about 6:1 wide; a dark lavender paved sidewalk along the bottom, a road strip below it, a deep indigo-purple night sky with a few pixel stars and a crescent moon behind, city blocks with lit windows; playful Y2K pop mood, neon signs drawn as bright solid pixel tubes with NO glow or blur), left to right: a small chrome signpost with an arrow saying "MAP" · a chrome gate arch with a hot-pink neon sign "NEON Y2K" and a row of star-shaped bulbs · "LUMI CURL", the existing hair salon as a small building: pink-and-white front, pink sign with a heart, a window showing a salon chair and mirror, a pink door · a street lamp shaped like a big star · "PIXEL POP", a Y2K clothes shop with a chrome-and-pink front, a sign with bubble letters and a butterfly, a holographic striped awning, a big window with two dress forms wearing a baby-tee with low-rise cargo pants and a pink velour tracksuit, and a sliding door with heart decals · a photo booth with a curtain and a "PHOTO" sign · a vending machine of colorful drinks · a small open plaza with a pop-up event stage: a low platform with a star backdrop, two speakers, string lights and a "TONIGHT" banner · a food truck with a lit menu board and a disco ball on the roof · a rooftop billboard with a fashion ad.

Panel 2 "Pixel Pop" interior (side-view room about 3.5:1 wide; bubblegum pink and lilac checker wallpaper, chrome ceiling trim, lavender wainscot, glossy white-and-pink checker floor, round bubble pendant lamps), left to right: a sliding door with heart decals · a chrome rail with baby-tees, crop tops and mini cardigans · a chrome rail with cargo pants, mini skirts and denim · a heart-shaped standing mirror with a pink frame · an inflatable-style clear chair next to a shelf with platform sneakers and chunky boots · a pink glass case with butterfly clips, tinted sunglasses, flip phones, mini bags and chain belts · a chrome treasure case with a little star crown on top for one special piece · a holographic checkout counter with a pastel cash register, a lava lamp and a CD player, and a wall of CDs and stickers behind it. A hot-pink neon "PIXEL POP" sign on the upper wall.

Bottom row of cards "Night event props": Pop-up Stage · DJ Table · Speakers · Disco Ball · String Lights · Limited Stall (a small booth with a star sign and one special outfit) · Event Poster "TONIGHT" · Event Poster "SOLD OUT" · Photo Booth · Vending Machine · Food Truck · Star Street Lamp

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: Y2K pastels on a night background. Main colors: night indigo #3a2f5a, deep purple #5a4a8a, lilac #c9b6ff, hot pink #ff6fae, bubblegum pink #ffc2d1, chrome silver #d8dcea, cyan #7fe8ff, lime #c8f07a, butter yellow #ffd86b. Neon tubes are solid bright pixels, no halo. Dark details use plum-brown #5a3a4a or night indigo, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale background, a rounded title bar at the top-left, the panels stacked, then a row of rounded white cards, one item per card, each with a short English label under it. Keep label text short and spelled correctly.
```

---

## Tờ 18 · Port Lumi Fashion Week + cảnh kết (phiên 3.8, cấp 6)

Ba cảnh: mặt tiền toà Fashion Week, bên trong sàn diễn lớn (3 vòng mỗi Chủ nhật), và cảnh kết (bìa tạp chí + pháo hoa, chừa trống chỗ Lina vì tớ vẽ Lina bằng code). Vẽ lại bản đồ (tờ 1) để sau 3.8 như đã định, prompt tờ 1 có sẵn trong file này.

```
Draw a reference sheet titled "Port Lumi Fashion Week — Venue & Ending (Pixel)". Same style as all the earlier Port Lumi sheets. No people or animals anywhere (characters are drawn separately and stand in front; leave the marked empty spots empty).

Panel 1 "Fashion Week venue, outside" (a side-view 2D game street, about 6:1 wide; a pale stone plaza along the bottom, the harbour and sea behind with a lighthouse far away, a soft evening sky in peach and lavender), left to right: a small signpost with an arrow saying "MAP" · a row of pink and gold flag banners on poles saying "FW" · a long pink carpet leading to the entrance, with gold rope stands on both sides and a "PHOTO WALL" step-and-repeat board covered in small star and heart logos · the grand venue: a big cream-and-gold pavilion with a curved glass dome, a large sign "PORT LUMI FASHION WEEK", tall arched glass doors, two topiary trees in gold pots · a ticket booth with a striped canopy · a big "WINNER" poster frame with one empty silhouette outline (the champion is drawn in later) · a newsstand with a stack of "LUMI" magazines · a flower arch made of pink roses.

Panel 2 "Main runway hall" (side-view interior about 3.5:1 wide; deep plum velvet curtains, gold trim, a long glossy white runway in the middle with pink edge lights drawn as solid pixels, rows of empty chairs on both sides, two spotlights on stands, a huge backdrop with "FASHION WEEK" and a star; on the far left the backstage door with a star, a "THIS SUNDAY" board on the wall with three empty portrait frames in a row (for the three rivals of the week), on the far right a judges' table with three empty chairs, score cards and a small golden trophy).

Panel 3 "Ending scene" (a single wide frame): a giant magazine cover frame on the left titled "LUMI" with a big empty space in the middle where the character will stand, and cover lines "PORT LUMI ICON" and "STYLE OF THE YEAR"; on the right the night sky over the harbour with pastel fireworks (pink, gold, mint, lavender, drawn as chunky pixel bursts), confetti falling, and the venue dome lit up.

Bottom row of cards "Fashion Week props": Pink Carpet · Rope Stand · Photo Wall · Spotlight · Runway Chair · Judges' Table · Score Card · Golden Trophy · Crown Sash · Bouquet · Magazine Cover Frame · Firework (pink) · Firework (gold) · Confetti

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft festive pastels. Main colors: pink #ffc2d1 / #ff8fab, cream #fff6ea, gold #ffd86b / #d9a441, plum velvet #6a3a5a, lavender #c9b6ff, mint #4fb7c3, peach #ffcfb0, sky blue #bfe8ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale background, a rounded title bar at the top-left, the panels stacked, then a row of rounded white cards, one item per card, each with a short English label under it. Keep label text short and spelled correctly.
```
