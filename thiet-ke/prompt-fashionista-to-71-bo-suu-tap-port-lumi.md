# Prompt ChatGPT · Fashionista Chapter 6: bộ sưu tập "Port Lumi" 6 món (tờ 71)

Viết 09/12/2026 cho việc C6.3 bước 1, theo truyện đã chốt `games/fashionista/cot-truyen/nhap-chapter-6.md` (Đoạn 3, 4, 5, 6, 8). Cách viết như tờ set 29–40 (ma-nơ-canh dáng Lina, khối FIT TO LINA), đánh số tiếp sau tờ 70. Có tờ rồi mới vẽ code.

**Ảnh ChatGPT trả về (09/12, đạt):** `games/fashionista/tham-khao/lo-trinh/71-set-port-lumi.png`. Claude soát: chữ đúng hết; đủ 6 món, hai bộ Five Streets và Signature; đầu ma-nơ-canh to gần đúng dáng Lina; cổ ren lộ ra khi mặc áo khoác; áo khoác không cổ, hai hàng ba khuy vàng; bốt viền hồng ở cổ, xanh neon ở đế; đầm có ghim sao ở ngực, dải sáng bắt đầu từ ghim, ba dải xanh đậm dần, gấu sóng trắng. Lệch nhỏ, sửa lúc vẽ code: (1) viền ma-nơ-canh màu đen (không sao, chỉ lấy đồ); (2) món trên thẻ riêng vẽ to hơn và hơi khác dáng so với trên ma-nơ-canh, nên **lấy dáng và cỡ theo hai thẻ Full set**, thẻ riêng chỉ để xem chi tiết; (3) dải sáng trên đầm chạy dọc sườn nhiều hơn là chéo qua thân, vẽ code cho chéo rõ hơn từ ghim xuống hông; (4) hoa xanh ngọc trên chân váy gần như không thấy, vẽ code thêm 3–4 bông.

**Clair đã chốt:** set mới "Port Lumi", 6 món, **chỉ may mới có** (bản vẽ xin từ năm khu + món thứ sáu Lina tự vẽ). **Đầm Hải Đăng làm lại theo tờ này**: bản trong `song/ket-6.js` (mượn dáng `sundress`) và thẻ đầm ở tờ 70 chỉ là TẠM. Tờ này giữ đúng ba ý đã có trong truyện và cảnh kết (xanh biển, một dải sáng chạy chéo từ vai, ghim sao bạc của Rose ở ngực) để cảnh kết, bìa SIGNATURE không lệch truyện.

## Sáu món (tên tiếng Anh trong game là TẠM, Clair sửa chữ trong ô trước khi gửi nếu muốn)

| # | Khu · người cho | Món | Ô trong tủ (gợi ý cho lúc vẽ code) | Ý trong truyện |
|---|---|---|---|---|
| 1 | Main Street · Mira | **Pastry Ribbon Bow** (nơ ruy băng hộp bánh): nơ to hồng, viền vàng, đuôi dài cắt hình chữ V | `bow` | "Ruy băng hộp bánh của quán. Hồng, viền vàng." |
| 2 | Vintage Market · Hazel + Wren | **Lace Collar Blouse** (áo blouse cổ ren): blouse kem tay phồng ngắn, cổ ren cổ màu ngà to tròn | `top` | "Đừng cắt ren. May vòng quanh nó." |
| 3 | Boho Beach · Willow | **Wildflower Skirt** (chân váy thêu hoa dại): chân váy midi vải lanh màu cát, hoa dại thêu rải ở gấu, vài bông xanh ngọc của đêm sóng phát sáng | `skirt` | "Hoa dại ép từ đêm sóng phát sáng. Thêu lên, đừng dán." |
| 4 | Glass Office · cô Ivy | **Tailored Crop Jacket** (áo khoác cắt gọn): áo khoác lửng xanh hải quân, không cổ, vai đứng, eo gọn, gấu thẳng, mở phía trước, hai hàng khuy vàng nhỏ | `other` (mặc **chồng lên** áo, xem ghi chú) | "Vai, eo, gấu. Ba đường." / "Áo giáp." |
| 5 | Neon Y2K · Momo + Roxy | **Neon Trim Boots** (bốt viền neon): bốt cổ ngắn màu kem, đế vững, viền băng phản quang hồng neon ở cổ bốt và xanh neon ở mép đế | `shoes` | "Gắn lên cái gì đi được ấy. Cậu sẽ phải đi nhanh." |
| 6 | Lina (ghim của Rose) | **Lighthouse Dress** (đầm Hải Đăng): đầm xanh biển dài quá gối, thân ôm, chân xoè chữ A, ba dải xanh đậm dần xuống gấu như biển đêm, một luồng sáng vàng nhạt chạy chéo **bắt đầu từ cây ghim sao bạc ở ngực trái** loe dần xuống hông phải như tia đèn hải đăng, gấu có một hàng sóng trắng nhỏ | `dress` | "Màu xanh, với một đốm sáng ở cuối. Ngọn hải đăng." Ghim là ngọn đèn, dải sáng là tia đèn. |

Hai bộ mặc trên tờ (hai thẻ "Full set"):
- **Look "Five Streets"** (buổi chụp lookbook với Kai, Đoạn 5: "mặc đủ năm món"): nơ + blouse + chân váy + áo khoác + bốt.
- **Look "Signature"** (vòng cuối với Bella, Đoạn 8: "Đèn rọi chạm vào viền neon. Cây ghim bạc bắt lấy ánh sáng."): đầm Hải Đăng + nơ + bốt. Đúng luật vòng truyện ≥ 3 món bộ sưu tập.

## Ghi chú cho lúc vẽ code (C6.3 bước sau, không gửi ChatGPT)

- **Áo khoác ở ô `other`, không ở ô `top`:** blouse và áo khoác cùng là áo; nếu cả hai ở ô `top` thì Lina không mặc được "đủ năm món" như Kai dặn. Ô `other` vẽ sau áo (`lina-hd.js` dòng ~226: `wear("necklace"); wear("other")`), nên áo khoác đè lên blouse đúng thứ tự. Áo khoác vẽ **không cổ, mở trước** để cổ ren của blouse vẫn lộ ra. Clair muốn khác thì nói.
- **Phòng may hiện chỉ may 5 ô** (`SEW_SLOTS` trong `song/may.js`: áo, quần, chân váy, đồ liền, tất). Bộ này có nơ, áo khoác (ô `other`), bốt, nên C6.3 phải cho may thêm 3 ô đó **chỉ với món của set Port Lumi** (cờ kiểu `sewOnly` trên món, hoặc mã vào `SEW_LIMITED`), không mở may nơ, giày cho cả kho.
- Thay đầm TẠM trong `song/ket-6.js` (`linaDress`/`dressify`) và Lina trên bìa SIGNATURE bằng đầm thật của tờ này.
- Nhánh C (Đoạn 8): Bella giữ blouse cổ ren; may lại được bằng bản vẽ mới.
- Bảng ghim 6 ô (MAIN STREET · VINTAGE MARKET · BOHO BEACH · GLASS OFFICE · NEON Y2K · "?" → LINA) và hình bản vẽ: vẽ bằng code từ bảng ghim có sẵn trong phòng may (tờ 7), không cần tờ riêng.

## Cách gửi

- Một tin nhắn, chép nguyên khung chữ tiếng Anh trong ô. Khối FIT TO LINA và STYLE RULES là luật chung, đừng xoá.
- Gửi trong cuộc trò chuyện ChatGPT đã vẽ tờ set 39–40 thì nét giống nhất (cuộc trò chuyện tờ 67–70 cũng được).
- **Đính kèm** (trong repo, thư mục `games/fashionista/tham-khao/`): `dang/lina-hien-tai.png` (dáng Lina, bắt buộc) + `lo-trinh/40-set-virtual-realm.jpg` (kiểu tờ set gần nhất). **Đừng** đính tờ 70: thẻ đầm ở đó là bản TẠM, ChatGPT dễ chép lại.

**Soát khi nhận ảnh:** đầu ma-nơ-canh có to đúng như Lina không (khoảng một phần ba chiều cao), món riêng có cùng cỡ, cùng dáng với món trên ma-nơ-canh không (không vẽ lại to hơn, dẹt hơn), viền có đen không, có chuyển màu mịn hoặc phát sáng không (nhất là dải sáng trên đầm, viền neon của bốt: phải là màu phẳng), ghim sao có nằm ở ngực trái và dải sáng có bắt đầu từ ghim không, cổ ren có lộ ra khi mặc áo khoác không, chữ có sai không (PORT LUMI, tên 6 món, Five Streets, Signature). Lỗi thì nhắn ChatGPT sửa đúng chỗ đó, đừng vẽ lại cả tờ. Ảnh đạt thì lưu `games/fashionista/tham-khao/lo-trinh/71-set-port-lumi.png` hoặc gửi tớ trong thread.

---

## Tờ 71 · Bộ sưu tập "Port Lumi" (6 món, chỉ may mới có)

```
Draw a reference sheet titled "Collection — Port Lumi (Pixel)". This is the first fashion collection the heroine Lina designs and sews herself in a cute fashion life-sim game set in the seaside town of Port Lumi: six pieces, each one inspired by a different street of the town, and a sixth piece that is only hers. It should look homemade with love but polished, like a young designer's debut: soft pastels with a sea-blue heart. Use the attached image of Lina ONLY for body size and proportions (half-chibi, about 2.9 heads tall): every clothing piece must fit exactly that body, front view. Do not draw Lina or any person; show the pieces worn by a plain cream dress-form mannequin with a smooth egg-shaped head and no face. Use the attached "Virtual Realm" set sheet only as an example of the sheet layout and pixel style, not for the clothes.

FIT TO LINA (very important, the pieces will be cut out and placed on Lina's game sprite):
- The mannequin must have EXACTLY Lina's silhouette from the attached image: the same very big round head (about one third of the total height, as wide as about 1.7 times the shoulders), the same short neck, narrow shoulders, short arms hanging straight down beside the body, short legs, feet together. Trace her outline; do not use a smaller or more realistic head.
- Hair pieces are drawn on that same big head, framing a big oval face area (the face area stays empty), at exactly the size they would be on Lina. Bangs end above the eyes line, side hair falls in front of the shoulders.
- Every piece card shows the piece at EXACTLY the same size, shape and angle as on the mannequin in the Full set card, simply cut out (no redrawing wider, flatter or more detailed). Skirts and gowns keep their full length from waist to hem.
- Front view only, symmetric unless the item itself is one-sided.

Row "Full set" (two wide cards side by side, the same mannequin, the same scale):
- Look "Five Streets": the mannequin wearing pieces 1 to 5 together: the Pastry Ribbon Bow on the head, the Lace Collar Blouse, the Wildflower Skirt, the Tailored Crop Jacket worn open on top of the blouse (the lace collar and the front of the blouse stay visible between the jacket fronts), and the Neon Trim Boots.
- Look "Signature": the mannequin wearing the Lighthouse Dress with the Pastry Ribbon Bow and the Neon Trim Boots (no jacket).

Row "Pieces" (six cards, one piece per card, front view, same scale as on the body; under each label a tiny second line with the street it comes from):
1 Pastry Ribbon Bow (Main Street): a big hair bow made from a cake-shop pastry box ribbon, sitting on the top-right of the head: soft pink satin (#ffc2d1 / #ff8fab) with a thin gold edge line (#e9c46a) along every edge, two round loops, a small knot in the middle, two long tails cut in a V shape.
2 Lace Collar Blouse (Vintage Market): a cream blouse (#fff6ea / #efe0d0) with short puffed sleeves and a few small pearl buttons down the front, and a big round antique lace collar in warm ivory (#f3e6c8) lying flat over the shoulders, its scalloped edge shown as a simple row of bumps with a few sparse dots, no fine lace detail.
3 Wildflower Skirt (Boho Beach): a soft A-line midi skirt in sandy linen (#efd9b4 / #d9bc8c) that ends just below the knee, with a small wrap tie at the left hip; embroidered wildflowers scattered along the hem and thinning toward the waist: tiny daisies, lilac (#c9b6ff), pink (#ff8fab) and butter (#ffd86b) flowers with mint-green stems (#7cc860), and three or four small flowers in glowing-wave aqua (#7fe3ef), each flower only a few pixels.
4 Tailored Crop Jacket (Glass Office): a short, sharp, collarless jacket in harbor navy (#3a4a7a / #4a5a8a / #6a7ab0) that ends at the waist: clean straight shoulders, a fitted waist, a perfectly straight hem, long straight sleeves, open at the front, two neat rows of three small gold buttons (#e9c46a); simple and crisp, no lapels.
5 Neon Trim Boots (Neon Y2K): sturdy cream ankle boots (#fff6ea / #e8d8c8) with a low chunky heel, a band of hot-pink reflective tape (#ff5fa8) around the top of each boot and a band of electric-cyan tape (#3fe0e8) along the edge of the sole, each band one flat bright color with a single row of lighter pixels, no glow.
6 Lighthouse Dress (Lina's own): a sea-blue dress with thin straps, a fitted bodice and a soft A-line skirt that falls to just below the knee. The blue gets deeper from top to hem in three flat bands, like the sea at night: light sea blue (#6aa6e0) on the bodice, sea blue (#3f7fc0) on the upper skirt, deep sea blue (#2c5a9a) near the hem, with a dithered pixel step between bands, never a smooth gradient. A small silver star brooch (#d8dcea, with one tiny scratch line) is pinned on the left side of the chest, and a single band of pale-yellow light (#fff0a8) starts right at the brooch and runs diagonally down across the bodice and skirt to the right hip, getting a little wider as it goes, like a lighthouse beam: the brooch is the lamp, the band is its beam. A thin row of small white wave scallops (#e8f4ff) runs along the hem.

Row "Set art" (small cards): Set Icon (a small round icon, 24 x 24: a tiny white-and-red lighthouse with a silver star as its lamp, on sea blue) · Collection Tag (a small cream hang tag with a pink ribbon reading "PORT LUMI" and a tiny star)

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```
