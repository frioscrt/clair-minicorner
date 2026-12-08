# Luật vẽ chung cho Mini Corner

Chuẩn lấy từ kho đồ Lina của Fashionista (cách tô trong `games/fashionista/hd.js`). Mọi game trong Mini Corner vẽ theo luật này, cả khi nhờ ChatGPT vẽ ảnh tham khảo lẫn khi Claude vẽ lại bằng code.

Cách làm thường dùng như Fashionista: ChatGPT vẽ tờ tham khảo → Claude nhìn và vẽ lại bằng code, mỗi phiên một tờ. Đây là cách cho đỡ tốn, **không phải luật** (Clair 08/12): khi cần, được dùng ảnh AI làm nền (thu nhỏ, chấm đè, đổi về màu game).

## 1. Viền

- Viền 1 điểm ảnh, **không bao giờ đen**. Viền là màu của chính vật đó, đậm hơn, ngả tím lạnh, bớt rực (áo hồng thì viền hồng mận đậm, gỗ thì viền nâu sẫm, tóc thì viền nâu đậm).
- Chỉ viền **mép ngoài** của vật. Chỗ hai phần trong cùng một vật giáp nhau (thân cốc với quai, nắp với ly) thì dùng màu bóng đậm, không kẻ viền.
- Đồ nhỏ không đủ chỗ cho viền theo màu thì dùng một màu mực chung: `#5a3a4a` (nâu mận).

## 2. Ánh sáng và tô khối

- Đèn chiếu **từ trên bên trái**. Mặt trên trái sáng, mép dưới phải tối.
- Vật tô như khối tròn: giữa sáng, tối dần ra mép, không tô phẳng một màu.
- Mỗi màu có 6 sắc: viền · bóng đậm · bóng · gốc · sáng · lóa.
  - Bóng ngả về tím xanh, sáng ngả về vàng ấm (không chỉ pha đen/pha trắng).
  - Phần lớn bề mặt là sắc gốc và sáng; bóng đậm chỉ ở mép; lóa chỉ vài điểm (vệt sáng trên ly, chấm sáng trên mắt).
- Vật nằm trên vật khác thì đổ bóng nhẹ xuống dưới bên phải, 1–2 điểm ảnh.
- Không dùng chuyển màu mịn (gradient), không làm mờ, không viền sáng quanh vật.

## 3. Màu

Pastel, kẹo ngọt, ấm. Bảng màu gốc (lấy từ Fashionista và Lumis Café):

| Vai trò | Màu |
|---|---|
| Hồng chủ đạo | `#ffc2d1` `#ff9fb8` `#ff8fab` `#e0708f` |
| Kem, trắng ấm | `#fff6ea` `#fdf6ee` `#efe0d0` |
| Gỗ | `#c98d5e` `#b07a50` `#8f5f3c` |
| Vàng bơ | `#ffe7a6` `#ffd86b` |
| Xanh bạc hà, xanh biển | `#4fb7c3` `#3aa3b0` `#bfe8ff` |
| Tím oải hương | `#c9b6ff` |
| Xanh lá (thêm 08/12, cho lá, cỏ, đồ thiên nhiên) | `#7cc860` `#b0da99` `#43aa43` |
| Mực | `#5a3a4a` |

Màu da theo `SKINS` của Fashionista: `#ffe1cf` `#f6cdb2` `#e3ad88` `#b97e5a` `#8a5a3c`.

## 4. Cỡ và nét

- Điểm ảnh to, rõ, đếm được. Họa tiết nhỏ (ren, chấm bi nhỏ, lưới) thành mảng trơn hoặc chấm thưa; sọc to, caro to giữ.
- Đồ quá nhỏ ngoài đời (khuyên tai, viên đá, hạt trân châu) thì vẽ to lên cho đọc được, không bỏ.
- Người: khung 72 × 144, nửa chibi (~2,9 đầu), mặt tròn, mắt bầu dục to có hai chấm sáng, má hồng, miệng nhỏ. Mọi người trong mọi game vẽ bằng `drawLina`.
- Cỡ đồ vật theo người: một cái cốc cao cỡ bàn tay Lina.

## 5. Cỡ từng game

| Game | Cỡ |
|---|---|
| Fashionista | người 72 × 144 |
| Lumis Café | cảnh quán rộng 480 điểm ảnh, ly/món 24 × 28, người 72 × 144 |
| Sunny Farm | điền khi làm |
| Your Idol | màn hình điện thoại 178 × 360, icon app 30 × 32, ảnh bài rộng 178 (cao 0,6–1,15 lần rộng), người 72 × 144 |
| Lumi Boutique | cảnh tiệm rộng 480 điểm ảnh, người 72 × 144 |

## 6. Chỗ đang lệch (06/12/2026)

- Màu viền mỗi game một kiểu: Fashionista viền theo màu từng vật; Lumis `#5a3a4a`; Sunny Farm `#5b3b2f`; Your Idol `#2d2a32` (gần đen). Khi vẽ lại thì theo mục 1.
- Lumis Café: các món (ly, cốc) đã gần chuẩn; tường, sàn, quầy, máy pha, cửa sổ còn là khối phẳng một màu, không viền, không tô khối. Đây là chỗ cần vẽ lại nhiều nhất.

## 7. Khuôn chữ ghép vào mọi prompt ChatGPT

Dán nguyên khối này vào cuối mọi prompt vẽ tham khảo, để các tờ ra cùng một nét:

```
STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```
