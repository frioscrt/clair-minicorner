# Prompt ChatGPT · Fashionista tờ 44: bên trong Lumis Café (việc 5.1b)

Viết 08/12/2026. Clair chọn: giờ gọi món ở bảng phấn trước quán, sau này thêm cảnh Lina bước vào trong quán, Mira đứng quầy, chạm quầy để gọi món (`LO-TRINH.md` dòng 5.1b).

## Đã nhận (08/12/2026)

Lưu ở `games/fashionista/tham-khao/chapter-2/44-trong-quan-cafe.jpg`. Claude soát: đúng thứ tự 5 chỗ, đủ bản ngày + tối, đạt luật vẽ chung. Lưu ý khi vẽ lại: bản tối cửa vẫn treo bảng OPEN (đổi thành CLOSED); mặt quầy bày kín đồ, khi vẽ chừa một khoảng trống giữa máy pha và lọ TIP cho Mira đứng sau quầy. Chưa vẽ lại (việc 5.1b, một phiên riêng).

## Cách gửi

- Chép nguyên khung chữ tiếng Anh trong ô. Khối STYLE RULES cuối ô là luật vẽ chung, đừng xoá.
- Gửi trong cùng cuộc trò chuyện ChatGPT đã vẽ bộ cảnh `canh-2` (tờ 2–15) thì nét giống nhau nhất.
- **Đính kèm:**
  - `games/fashionista/tham-khao/canh-2/2-pho-chinh.jpg` (mặt tiền quán ngoài phố: mái hiên xanh ngọc sọc kem, tường vàng bơ, bảng hiệu xanh mực).
  - `games/fashionista/tham-khao/lo-trinh/27-thuc-don-buff.jpg` (món trên quầy và bảng thực đơn).
  - `games/lumis-cafe/tham-khao/1-canh-quan.png` (quán trong game Lumis Café, để trong quán của hai game nhìn như cùng một quán).
- Tờ không vẽ người: Mira, Lina vẽ riêng bằng code rồi đứng trước. Chỗ Mira đứng là khoảng trống sau quầy.
- Thứ tự từ trái sang phải là chỗ chạm trong game, nên giữ đúng thứ tự.

## Prompt

```
Draw a reference sheet titled "Lumis Café — Inside (Pixel)". It is the inside of the same café as the attached Main Street sheet (teal-and-cream striped awning, butter-yellow walls, navy "LUMIS CAFE" sign) and the attached café menu sheet. A cozy seaside café in a cute fashion life-sim game. No people or animals anywhere (characters are drawn separately and stand in front of the scene).

Panel 1 "Café inside, daytime" (side-view 2D game room, about 3.5:1 wide, like the shop interiors on the attached sheets; the floor line is near the bottom and characters walk on it; wall at the back, nothing in the front blocking the floor). Walls: butter-yellow with thin cream vertical stripes, a mint-teal wainscot with vertical boards, a warm honey wood plank floor, a wooden ceiling beam with three small pink pendant lamps. Left to right:
1. The wooden café door with a small glass window and a little brass bell above it (the way out to the street), a round doormat in front.
2. A big front window showing the blue sea and sky, with a small round table with a cream tablecloth and two teal bistro chairs with pink seat cushions in front of it; a cup and a cake slice on the table.
3. A tall wooden shelf of take-away things: kraft paper take-away bags with a star logo, stacked cups with sky-blue lids, a jar of straws, a small potted plant on top.
4. The main counter (the most important part, wide): a wooden counter front with pink-and-cream vertical stripes; on the counter top from left to right: a pastry glass case with croissants, strawberry cake slices and a macaron box, a cute mint espresso machine, a tip jar, a small bell to ring for service. Behind the counter there is an EMPTY standing space for the barista (leave a clear gap, no objects in front of it at character height). On the back wall above the counter: a big dark chalkboard menu in a wooden frame, with three chalk-drawn sections "CLASSICS", "NEW!", "SEASON" and tiny drink doodles (no long text), and a small floating shelf with three jars (pink, yellow, lilac lids) and a trailing plant.
5. A cozy corner: a small sofa bench with pink cushions, a round side table with a vase of flowers, a framed picture of a coffee cup, and a cork board with two pinned notes and a small poster that says "NEW MENU".

Panel 2 "Same room, evening": the same room at night: the window shows a dark blue sky with stars and a lit lighthouse far away, the pendant lamps glow warm yellow (light shown only as flat lighter pixel areas, no glow effect), the chalkboard and counter keep their colors, a small sign on the counter flipped to "CLOSED".

Bottom row of cards "Café props": Café Door · Window Table & Chairs · Take-away Shelf · Counter (front) · Pastry Case · Espresso Machine · Chalkboard Menu · Jar Shelf · Pendant Lamp · Service Bell · Sofa Corner · Cork Board · "CLOSED" Sign

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3 / #3aa3b0, sky blue #bfe8ff, lavender #c9b6ff, navy #3d4f86, chalkboard slate #4a4458. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, the two panels stacked, then a row of rounded white-pink cards, one item per card, each with a short English label under it. Keep label text short and spelled correctly.
```
