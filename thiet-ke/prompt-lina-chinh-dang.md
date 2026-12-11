# Prompt ChatGPT · chỉnh nhẹ dáng Lina cho dễ mặc đồ

Clair chốt 11/12/2026: làm cách 1 (chỉnh nhẹ dáng, giữ khung xương) rồi cách 3 (từ đó mọi tờ đồ vẽ lên đúng dáng Lina).

**Vì sao chỉnh:** đồ trên tờ ChatGPT vẽ lên ma-nơ-canh thân tròn, có hông, tay khép sát. Lina thì thân thẳng đuột, tay dài mảnh dang xa người, chân hơi dài, nên đồ mặc lên trông dẹt, tay áo tách khỏi thân, váy ngắn đi.

**Gửi kèm:** `thiet-ke/dang-lina-chinh/lina-gui-kem.png` (trái: Lina mặc đồng phục như trong game; phải: Lina tóc ngắn, áo ba lỗ + quần short để lộ dáng người). Tớ xuất thẳng từ game.

Nhận ảnh về thì soát nhanh: mặt và đầu có giữ y như cũ không, ba cột có cùng chiều cao không, có lỡ vẽ nghiêng hay đổi tóc không. Ổn thì gửi tớ, kèm câu chọn cột B hay C.

---

## Phần 1 · Tờ chỉnh dáng (gửi ngay)

```
Draw one 3:2 reference image titled "Lina — Body Tweak (Pixel)". Use the attached image as the exact character: same face, same big round head, same eyes, same short brown hair, same pixel style. Do not redesign her face or head. Front view only, standing straight, arms down, full body, feet on the same ground line, all figures the SAME total height and the SAME head size. No background scenery.

Three columns:
A. "Now": copy the right-hand figure of the attached image exactly (plain white tank top, light blue shorts, bare legs, barefoot).
B. "Soft tweak": the same girl with a gently softer, cuter half-chibi body:
   - arms hang closer to the body: the inner edge of each arm almost touches the torso (gap of 1 pixel at most), elbows relaxed, hands resting beside the thighs;
   - arms a little shorter and very slightly thicker (fingertips reach the top of the thigh, not mid-thigh);
   - torso a little rounder: slight soft waist, hips 1-2 pixels wider on each side than the waist, like a doll body;
   - shoulders small and rounded, sloping softly from the neck;
   - legs slightly shorter (about 5% of total height) and a little softer at the thigh, so the torso looks a bit longer; total height stays the same because the body moves down, not the head.
C. "More doll-like": the same changes as B but a little stronger (hips 2-3 pixels wider, legs about 10% shorter, arms fully touching the torso).

Row 2: the same three bodies (A, B, C) wearing her sailor uniform from the left-hand figure of the attached image (sailor top with long sleeves to the wrist, navy pleated skirt, white knee socks, brown boots, blue headband), so we can see how clothes sit on each body. Sleeves stay attached to the body, no gap between sleeve and torso.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

Lỗi nhỏ thì nhắn ChatGPT sửa đúng chỗ đó (vd "column B: arms still too far from the body, move them 1 pixel closer"), đừng vẽ lại cả tờ.

---

## Phần 2 · Khối ma-nơ-canh cho mọi tờ đồ sau này (cách 3)

**11/12: thay bằng khối WORN ON LINA ở `luat-ve-chung.md` mục 7b** (vẽ đồ mặc sẵn trên ma-nơ-canh xám, đúng lớp). Khối dưới đây giữ lại để tham khảo.

**Chưa dùng ngay.** Đợi tớ sửa xong người Lina theo cột Clair chọn, tớ xuất ảnh ma-nơ-canh mới (`thiet-ke/dang-lina-chinh/ma-no-canh.png`: dáng mới, tóc búi gọn, áo ba lỗ + quần short trơn) rồi ghép khối này vào khuôn prompt (`luat-ve-chung.md` mục 7). Từ đó mỗi prompt tờ đồ gửi kèm ảnh ma-nơ-canh và dán thêm khối này ngay trên STYLE RULES:

```
BODY (follow strictly): Every "worn" / "full set" card shows the clothes on the EXACT body in the attached mannequin image: same head size, same half-chibi proportions, same arm length and arm position (arms close to the body), same hips and leg length. Do not use a taller, slimmer or different mannequin. Single-item cards show each item at the same scale it has on that body (a top is as wide as her torso plus sleeves, a skirt as wide as her hips), not wider. Sleeves reach the wrist and stay attached to the torso; collars sit below the chin.
```
