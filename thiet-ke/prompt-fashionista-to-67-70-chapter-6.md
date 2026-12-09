# Prompt ChatGPT · Fashionista Chapter 6: hình cho cảnh mở đầu + cảnh kết (tờ 67–70)

Viết 09/12/2026 cho việc C6.2 (cảnh mở đầu và cảnh kết "Signature"), theo truyện đã chốt `games/fashionista/cot-truyen/nhap-chapter-6.md` (mục "Cảnh mở đầu" và "Đoạn 9 · cảnh kết"). Cách làm giống Chương 4, 5: có tờ ChatGPT rồi mới vẽ. Đánh số tiếp sau tờ 66.

**Ảnh ChatGPT trả về (09/12, đạt):** `games/fashionista/tham-khao/chapter-6/67-mo-dau-khung-chinh.png`, `68-mo-dau-8-khoanh-khac.png`, `69-ket-khung-chinh.png`, `70-ket-8-khoanh-khac.png`. Claude soát: chữ đúng hết, người đúng tờ gốc (Vivi, Bella, Rose, Mira, Kai bản nam, Hazel, Willow, Coral, Fubuki, Roxy, Nova). Lệch nhỏ, sửa lúc vẽ code: bìa LUMI ở khung 3 tờ 70 chỉ thấy áo thuỷ thủ, vẽ code thì mặc đầm Hải Đăng theo thẻ đầm; Kai ngồi chưa cao hơn Lina rõ, vẽ code giữ thân nam.

## Đã có, không cần vẽ thêm

Quảng trường Fashion Week ngoài và trong (tờ 18: thảm hồng, cột dây, PHOTO WALL, đèn rọi, bàn giám khảo, hải đăng xa), phố chính + Lumi Boutique (tờ 2), căn hộ (tờ 4), Maple House (tờ 6), phòng may (tờ 7), Mira + Rose (tờ 19), Kai bản nam (tờ 53), Hazel + Willow + Fubuki (dáng Audrey) + Roxy (tờ 20), Vivi + Bella (tờ 23), Nova (tờ 24), Coral (tờ 45), Vintage Market (tờ 14), Boho Beach (tờ 15), Glass Office (tờ 16), Neon Y2K (tờ 17), bìa tạp chí LUMI (cảnh có sẵn `bia-tap-chi.js`), khung mở đầu Chương 5 (tờ 65, 66) để giữ cùng kiểu khung.

## Còn thiếu

| Tờ | Cho việc gì | Thứ tự gửi |
|---|---|---|
| 67 · Mở đầu, khung chính | Chốt màu bình minh ở quảng trường Fashion Week: hải đăng tắt đèn, cờ FW, chồng LUMI "WHO'S NEXT?" | Gửi trước |
| 68 · Mở đầu, 8 khoảnh khắc + bảng tên chapter | Hải đăng, công nhân kéo cờ, cắt dây chồng LUMI, Vivi gạch sổ, Bella ở PHOTO WALL, Rose lau áp phích cũ, người đưa thư nhét phong thư, đèn bàn may | Ngay sau 67 |
| 69 · Cảnh kết, khung chính | Chốt màu đêm pháo hoa: Lina, Mira, Kai ngồi bậc thềm quảng trường, hộp croissant | Sau 68 (hoặc song song, khác cuộc trò chuyện cũng được) |
| 70 · Cảnh kết, 8 khoảnh khắc + đầm Hải Đăng | Pháo hoa, hải đăng quét đèn, bìa LUMI "SIGNATURE", năm khu (Mira, Hazel, Willow + Coral, Fubuki, Roxy + Nova) | Ngay sau 69 |

## Cách gửi

- Mỗi tờ một tin nhắn, chép nguyên khung chữ tiếng Anh trong ô. Khối STYLE RULES cuối ô là luật vẽ chung, đừng xoá.
- Gửi trong cùng cuộc trò chuyện ChatGPT đã vẽ tờ 64–66 thì nét giống nhau nhất.
- **Đính kèm** (đều nằm trong repo, thư mục `games/fashionista/tham-khao/`):
  - Tờ 67: `canh-2/18-fashion-week.png` + `chapter-5/65-mo-dau-khung-chinh.jpg` (kiểu khung) + `dang/lina-hien-tai.png` (để giữ tỉ lệ người).
  - Tờ 68: `canh-2/18-fashion-week.png` + `canh-2/2-pho-chinh.jpg` + `canh-2/4-can-ho.jpg` + `canh-2/7-phong-may.jpg` + `chapter-5/66-mo-dau-8-khoanh-khac.jpg` + `npc/23-doi-thu-runway.jpg` (Vivi, Bella) + `npc/19-mira-rose-kai.jpg` (Rose) + tờ 67 vừa nhận.
  - Tờ 69: `canh-2/18-fashion-week.png` + tờ 67 + `dang/lina-hien-tai.png` + `npc/19-mira-rose-kai.jpg` (Mira) + `npc/53-nam-kai-fisher-toc.jpg` (Kai bản nam).
  - Tờ 70: `canh-2/14-vintage-market.jpg` + `canh-2/15-boho-beach.jpg` + `canh-2/16-glass-office.png` + `canh-2/17-neon-y2k.png` + `npc/19-mira-rose-kai.jpg` + `npc/20-hazel-willow-audrey-roxy.jpg` (Hazel, Willow, Fubuki = Audrey, Roxy) + `chapter-3/45-coral.jpg` + `npc/24-doi-thu-khu.jpg` (Nova) + `dang/lina-hien-tai.png` + tờ 69 vừa nhận.
- Fubuki trên tờ 20 còn mang tên cũ Audrey: prompt đã nói rõ, tên dưới hình không quan trọng.
- **Đầm Hải Đăng** (Lighthouse dress) vẽ ở tờ 70 theo mô tả TẠM trong bản nháp (đầm xanh biển, dải sáng chạy chéo từ vai, ghim sao bạc của Rose ở ngực). Lúc làm tờ bộ sưu tập "Port Lumi" 6 món (cho C6.3) nếu Clair đổi kiểu thì tớ vẽ lại bìa theo bản mới.
- Cảnh mở đầu: tớ vẽ cửa **căn hộ**; ván nào đã có Maple House thì code tự đổi sang cửa Maple House (cửa đã có ở tờ 6), không cần ChatGPT vẽ hai bản.

**Soát khi nhận ảnh:** viền có đen không, có chỗ mờ, phát sáng (glow) hay chuyển màu mịn không (nhất là trời bình minh, pháo hoa, đèn hải đăng, đèn flash), chữ có sai không (LUMI, WHO'S NEXT?, SIGNATURE, FASHION WEEK, PHOTO WALL, LINA, STYLE CHART, TONIGHT, Chapter 6: Signature), người có lỡ to hay nhỏ hơn Lina không, Kai có đúng bản nam (cao hơn Lina, vai rộng) không. Lỗi thì nhắn ChatGPT sửa đúng chỗ đó, đừng vẽ lại cả tờ. Ảnh đạt thì lưu vào `games/fashionista/tham-khao/chapter-6/` (tên `67-mo-dau-khung-chinh`, `68-mo-dau-8-khoanh-khac`, `69-ket-khung-chinh`, `70-ket-8-khoanh-khac`) hoặc gửi tớ trong thread, tớ vẽ lại bằng code.

---

## Tờ 67 · Cảnh mở đầu Chapter 6: khung chính (bình minh ở quảng trường Fashion Week)

Giống tờ 65: một khung màn hình 16:9, dùng để chốt màu bình minh cho cả cảnh mở đầu.

```
Draw ONE full game screen, 16:9, no sheet layout: the opening cutscene of "Chapter 6" of a cute fashion life-sim game, same style and same framing as the attached Chapter 5 opening screen, and the same place as the attached "Fashion Week" sheet (pale stone plaza, pink carpet with rope stands, PHOTO WALL, ticket booth, the harbour and the sea behind with a lighthouse far away).

Scene: dawn, just before sunrise, at the Port Lumi Fashion Week plaza. Side view, 2D game street. Sky in flat horizontal bands: soft lavender (#b8a8e0) high up, then peach (#ffc9a8), then a thin warm gold band (#ffd98a) just above the sea where the sun is about to rise; the last two or three tiny stars still visible high up on the left. The sea is calm, flat pale blue-lilac bands with a few short gold sparkle stripes. On the right, far away on a small rocky point, the white-and-red lighthouse: its lamp is still on, a flat pale-yellow beam drawn as a long wedge of lighter pixels pointing over the sea (no blur, no glow).

Composition: the pink carpet runs across the lower middle of the screen between gold rope stands, not yet finished: a long string of small triangle flags in pink, cream and gold, each with a tiny "FW", is being hung across the top of the plaza from a lamp post on the left, half of it still loose and hanging down. In the left third, a small wooden newsstand with a striped pink-cream awning: on the counter, a tall stack of LUMI magazines with the string just cut (two loose string ends), the top cover is almost empty, pale cream with only the logo "LUMI" at the top and the big words "WHO'S NEXT?" in the middle. In the right third, the PHOTO WALL (pale pink panel with small repeating "FW" marks) and the ticket booth with its shutter still half down. Long, soft lavender shadows fall to the left. The plaza is empty: no people in this frame.

Overlay UI, same look as the Chapter 5 screen: a rounded dark plum-grey narration box across the bottom center with two tiny pixel flower decorations, containing the text "Mỗi năm một lần, cả thị trấn kéo về một sân khấu để xem ai là người tiếp theo." in a pixel font, and a small rounded cream button "Bỏ qua" in the top right corner.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, NO GLOW. The sky may use horizontal bands of flat color with dithered pixel steps between them, never a smooth gradient. The lighthouse beam is a flat wedge of lighter pixels, never a soft halo.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink carpet = plum-rose outline, stone = grey-violet outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the low sun on the right (dawn): shade every object as a rounded volume, lighter on the right side, darker on the left, long soft shadows to the left. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (lavender-blue), highlights lean warm (peach-gold).
- Palette: soft dawn pastels. Main colors: lavender #b8a8e0 / #9a8ac8, peach #ffc9a8, dawn gold #ffd98a, sea #a8c4e8 / #8aa6d8, stone #e8e0ea / #cfc4d6, carpet pink #ff9fbf / #f27aa6, rope gold #e9c46a, cream #fff6ea, lighthouse red #e8706a. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (flags, far windows, stars, sparkles) become flat areas or a few sparse pixels. Very small objects are drawn bigger so they stay readable.
```

---

## Tờ 68 · Cảnh mở đầu Chapter 6: 8 khoảnh khắc + tấm bảng tên chapter

Đoạn phim từ hải đăng lúc rạng sáng, qua quảng trường, qua phố chính, tới cửa nhà Lina. Tờ này để tớ vẽ đúng dáng từng người và món đồ chuyển động.

```
Draw a storyboard sheet titled "Chapter 6 Opening — The Morning Before (Pixel)". Same style as the attached Fashion Week sheet and the Chapter 5 opening storyboard, same dawn light as the new "Chapter 6 opening" screen (lavender, peach and gold sky in flat bands, low sun from the right, long soft lavender shadows to the left). Characters keep the SAME half-chibi body and proportions as Lina, and the faces, hair and outfits of the attached character sheets: Vivi and Bella (Runway Rivals sheet), Madame Rose (Friends sheet). Extras (workers, mail carrier) are simple, faces mostly hidden by caps, clearly not main characters.

Eight numbered frames, each 16:9 with a rounded frame border, in a 4 × 2 grid, a short English caption under each:

1 "Last turn": the white-and-red lighthouse on its rocky point at dawn, close up: show three small steps side by side: the lamp on with a flat pale-yellow beam pointing left, the beam pointing right, then the lamp off (glass dull pale blue) as the sun's top edge appears over the sea.
2 "Flags up": two workers in plain grey caps and overalls on short ladders on both sides of the plaza, pulling a long string of small pink, cream and gold triangle flags with "FW" tight across the top of the frame, the pink carpet below.
3 "Who's next?": at the newsstand counter, a hand with small scissors snipping the string around a tall stack of LUMI magazines; the top cover is pale cream with only "LUMI" at the top and the big words "WHO'S NEXT?"; two cut string ends spring loose (small motion marks).
4 "Checklist": Vivi standing next to the ticket booth, holding a clipboard, pen in hand, crossing out one line on the list (show the clipboard as a bigger inset: four short lines, the third one crossed out), serious face, glasses catching a tiny flat gold highlight.
5 "Flash": Bella in front of the PHOTO WALL doing one slow twirl in her white lace dress, the skirt flaring out; flat white star-shaped camera flash marks around her from the left (from photographers outside the frame); show a second tiny pose of her finishing the twirl with a calm, bored smile.
6 "Old poster": Madame Rose opening the glass door of Lumi Boutique on the main street in the morning; inside the corner of the shop window, an old faded Fashion Week poster (yellowed cream, faded pink "FASHION WEEK" letters, a small runway silhouette); Rose wiping the dust off it with a folded handkerchief, quiet, eyes soft, saying nothing.
7 "Gold seal": a mail carrier in a plain navy cap with a small satchel (an extra, face mostly hidden by the cap) bending to slide a cream envelope with a round gold wax seal under the door of Lina's apartment (the door from the attached apartment sheet); show the envelope as a bigger inset with the gold wax seal stamped with a tiny star.
8 "Still on": inside Lina's apartment, the sewing table from the attached sewing room sheet in the soft blue early light, the small desk lamp still switched on (a flat warm cream cone of lighter pixels on the table), a half-finished sketch, pins and a fabric roll on the table, a chair pushed back; the envelope can just be seen on the floor by the door in the background.

Bottom row of cards "Title & props" (rounded white-cream cards, short English label under each): Title Card (an elegant cream-and-gold ribbon banner with tiny star corners reading "Chapter 6" on one line and "Signature" below in a slightly handwritten pixel script, on a dawn lavender-and-peach pixel background with a tiny lighthouse silhouette) · Lighthouse lamp (on / off) · FW Flag String (loose / tight) · LUMI "WHO'S NEXT?" cover (front view, big) · Magazine Stack with string · Small Scissors · Clipboard with list · Camera Flash mark (3 sizes) · Old Fashion Week Poster (faded) · Folded Handkerchief · Envelope with gold wax seal (front / back) · Desk Lamp (on / off)

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, NO GLOW. The lighthouse beam, the camera flash and the desk lamp light are drawn as flat lighter pixels, never a soft halo.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (cream envelope = warm grey-violet outline, gold seal = deep ochre outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the low dawn sun on the right outdoors (long soft shadows to the left) and from the windows indoors. Shade every object as a rounded volume. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (lavender-blue), highlights lean warm (peach-gold).
- Palette: soft dawn pastels. Main colors: lavender #b8a8e0 / #9a8ac8, peach #ffc9a8, dawn gold #ffd98a, sea #a8c4e8, stone #e8e0ea, carpet pink #ff9fbf, rope and seal gold #e9c46a, cream #fff6ea, old paper #efe2c0, lighthouse red #e8706a, navy #4a5a8a. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (flag letters, list lines, pins, stars) become flat areas or a few sparse pixels. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-cream background, a rounded title bar at the top-left, the eight frames in a neat 4 × 2 grid, then the row of cards. Keep all text short and spelled correctly.
```

---

## Tờ 69 · Cảnh kết Chapter 6: khung chính (bậc thềm quảng trường, pháo hoa)

Một khung 16:9, là cảnh cuối của cảnh kết, chốt màu đêm pháo hoa.

```
Draw ONE full game screen, 16:9, no sheet layout: the ending cutscene of "Chapter 6" of a cute fashion life-sim game, same style and framing as the attached Chapter 6 opening screen (the same Fashion Week plaza, now at night), with the same characters as the attached sheets.

Scene: late night after the Fashion Week show, the plaza is empty, everyone has gone home. Sky in flat horizontal bands: deep navy-violet (#2a2a5e) high up, then indigo (#3e3f80), then a soft blue (#5a6aa8) low over the sea. Fireworks over the harbour: three or four bursts drawn as flat pixel stars and dotted rays in pink, gold, cyan and lilac, one burst fading (sparse dots), no glow, no smoke blur. The far lighthouse on the right sweeps its beam across the sky: a long flat wedge of pale-yellow pixels. The sea reflects the fireworks as short flat colored stripes.

Composition: in the center foreground, the wide stone steps at the edge of the plaza. Lina (exactly as in the attached Lina image, same face, hair and outfit, same half-chibi proportions) sits on the middle step in the center, Mira (Friends sheet) sits on her left leaning toward her and laughing, Kai (the male version on the attached male sheet: taller than Lina, broader shoulders, his camera on a strap around his neck) sits on her right, one knee up. Lina holds an open cream pastry box with a pink ribbon on her lap, with a few golden croissants inside; Mira is holding one croissant, half eaten. All three are looking up at the fireworks, seen from the front, faces lit with small flat tint patches from the fireworks (pink on one cheek, gold on the other). Behind them: the pink carpet now a bit messy, a few fallen flower petals, the FW flag string still up, the PHOTO WALL and a switched-off spotlight. No other people.

Overlay UI, same look as the Chapter 6 opening screen: a rounded dark plum-grey narration box across the bottom center with two tiny pixel flower decorations, containing the text "Giờ Port Lumi đã biết cái tên đó." in a pixel font, and a small rounded cream button "Bỏ qua" in the top right corner.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, NO GLOW. The sky may use horizontal bands of flat color with dithered pixel steps between them, never a smooth gradient. Fireworks and the lighthouse beam are flat bright pixels only, never a soft halo.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (stone step = slate-violet outline, cream box = warm grey-violet outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- At night the fireworks and the lighthouse are the light: shade every object as a rounded volume, lighter on the side facing the sky. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (navy-violet), highlights take the firework colors (pink or gold).
- Palette: soft festival night. Main colors: navy-violet #2a2a5e, indigo #3e3f80, night blue #5a6aa8, stone #8a86b0 / #a8a4c8, carpet pink #e88aae, firework pink #ff8fc8, firework gold #ffd86b, firework cyan #7fe3ef, lilac #c9b6ff, croissant gold #e9b45a, cream #fff6ea, lighthouse beam #fff0a8. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (petals, sparks, far windows) become flat areas or a few sparse pixels. Very small objects are drawn bigger so they stay readable.
```

---

## Tờ 70 · Cảnh kết Chapter 6: 8 khoảnh khắc + đầm Hải Đăng

Cảnh kết lướt qua cả Port Lumi trong đêm đó: mỗi khu một người biết tin. Tờ này để tớ vẽ đúng dáng từng người và đồ chuyển động. Đầm Hải Đăng là món TẠM theo bản nháp.

```
Draw a storyboard sheet titled "Chapter 6 Ending — Port Lumi Knows Her Name (Pixel)". Same style as the attached Chapter 6 ending screen (night, flat fireworks colors) and the attached district sheets (Vintage Market, Boho Beach, Glass Office, Neon Y2K). Characters keep the SAME half-chibi body and proportions as Lina, and the faces, hair and outfits of the attached character sheets: Mira (Friends sheet), Hazel, Willow, Roxy and Fubuki (the second Friends sheet; Fubuki is the office girl labeled "Audrey" there, the name on that sheet does not matter), Coral (Coral sheet), Nova (Zone Rivals sheet).

Eight numbered frames, each 16:9 with a rounded frame border, in a 4 × 2 grid, a short English caption under each:

1 "Fireworks": the harbour at night seen from the plaza, three firework bursts opening one after another (show three small steps side by side: a rising spark trail, a pink star burst, a gold burst with falling dots), flat pixels only.
2 "Sweep": the lighthouse beam sweeping across the Fashion Week plaza from right to left: show two small steps side by side, the flat pale-yellow wedge lighting the PHOTO WALL, then the pink carpet.
3 "New issue": at the newsstand, a fresh stack of LUMI magazines; the top cover shows Lina (exactly as in the attached Lina image, same face and hair) wearing the Lighthouse Dress (see card below), posing, with "LUMI" at the top and the big word "SIGNATURE" across the bottom.
4 "Café window": Mira outside the café at night taping the new LUMI cover (small, same cover as frame 3) onto the glass window with two pieces of tape, grinning proudly, the café's warm cream window light behind her.
5 "Market": Hazel at her stall in Vintage Market under string lights, standing on tiptoe and holding the LUMI magazine up high over her head for the whole market to see, two or three simple stall-keeper extras looking up.
6 "On the sand": Willow and Coral sitting side by side on the sand at Boho Beach at night, knees up, a small campfire nearby, one phone between them showing a tiny post with Lina's photo and a pink heart, both smiling at the screen; the sea behind them.
7 "Chart off": Fubuki at her desk in the Glass Office lobby at night, the tall screen behind her showing "STYLE CHART" being switched off (show it half dark), and on her phone in her hand a photo of Lina; a small, satisfied smile.
8 "Her name": the TONIGHT stage in Neon Y2K, Roxy behind the DJ table with one hand raised, the big LED screen behind her showing the word "LINA" in pink pixel letters; Nova below the stage gliding by on pastel roller skates, looking up and pointing at the screen, small speed lines.

Bottom row of cards "Props" (rounded white-lilac cards, short English label under each): Lighthouse Dress (front view, big, on a simple dress form: a sea-blue dress (#3f7fc0 with #6aa6e0 light and #2c5a9a shadow) falling to just below the knee, a soft A-line skirt, a single diagonal band of pale-yellow light (#fff0a8) running from the left shoulder down across the bodice to the right hip like a lighthouse beam, a small silver star brooch (#d8dcea) on the chest, thin straps) · Lighthouse Dress (back view) · LUMI "SIGNATURE" cover (front view, big) · Firework burst (3 frames: open, full, fading dots) · Tape pieces · LED screen letters "LINA" (unlit / lit) · Phone with Lina's post · Pastry Box with croissants (closed / open)

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, NO GLOW. Fireworks, string lights, screens, campfire and the lighthouse beam are drawn as flat brighter pixels, never a soft halo.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (sea-blue dress = deep slate-blue outline, LED screen = plum outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- At night the nearest light (fireworks, shop window, campfire, neon, screen) lights each scene: shade every object as a rounded volume, lighter on the side facing that light. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (navy-violet), highlights take the light's color.
- Palette: soft festival night, each district keeps its own colors from its sheet. Shared colors: navy-violet #2a2a5e, indigo #3e3f80, firework pink #ff8fc8, firework gold #ffd86b, firework cyan #7fe3ef, lilac #c9b6ff, warm window cream #ffe7b0, cream #fff6ea, sea blue #3f7fc0, silver #d8dcea. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (sparks, string lights, phone screen, stars) become flat areas or a few sparse pixels. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-lilac background, a rounded title bar at the top-left, the eight frames in a neat 4 × 2 grid, then the row of cards. Keep all text short and spelled correctly.
```
