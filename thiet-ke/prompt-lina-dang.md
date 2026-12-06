# Prompt ChatGPT vẽ tham khảo · Lina đi bộ và pose chụp ảnh

Hai tờ, mỗi tờ một tin nhắn, gửi cùng một cuộc trò chuyện để nét giống nhau. Prompt đã ghép sẵn khuôn luật vẽ chung (mục 7 trong `luat-ve-chung.md`), cậu chỉ cần chép cả khung.

**Đính kèm ảnh Lina hiện tại** (thư mục dự án `fashionista/dang-lina/lina-hien-tai.png`) cùng mỗi prompt. Ảnh này giúp ChatGPT giữ đúng mặt, tỉ lệ nửa chibi và bộ đồ thuỷ thủ, nên tớ chỉ cần học dáng tay chân.

**Vì sao vẫn nhìn thẳng khi đi:** Lina có 514 món đồ vẽ từ phía trước. Vẽ nghiêng thì phải vẽ lại cả 514 món. Nên Lina đi kiểu "mặt hướng ra, chân bước, tay đánh, mắt và đầu hơi ngó về hướng đi", đồ nào cũng tự đi theo.

Nhận ảnh về thì soát nhanh: viền có đen không, có chỗ mờ/chuyển màu mịn không, mặt có giữ giống Lina không, có lỡ vẽ Lina quay nghiêng hay quay lưng không, tay chân có thừa thiếu ngón/chân không. Lỗi thì nhắn ChatGPT sửa đúng chỗ đó, đừng vẽ lại cả tờ. Ảnh đạt thì gửi tớ trong project.

**Khi vẽ lại:** ảnh AI không đưa thẳng vào game. Tớ vẽ lại bằng code: đi bộ trước, pose sau, mỗi phần một phiên, có ảnh động để cậu duyệt.

---

## Tờ A · Chu kỳ đi bộ

```
Draw one 3:2 reference image titled "Lina — Walk Cycle (Pixel)". Use the attached image as the exact character: same face, same half-chibi proportions (big round head, about 2.9 heads tall, short limbs), same long brown hair with blue headband, same sailor top, navy pleated skirt, white knee socks and brown boots. Do not redesign her. No other people, no background scenery.

She is walking to the RIGHT in a side-scrolling game, but her body stays in FRONT VIEW (facing the viewer, like a cozy mobile dress-up game). Only her head turns very slightly toward the right and her eyes look right. Never draw her from the side or from the back.

Row 1, "Walk": 4 frames of a looping walk cycle, same scale, feet on the same ground line:
1. "Step R": right leg forward and slightly lifted (knee bent, boot toe a bit raised), left leg straight; left arm swings forward, right arm back; body 1 pixel lower.
2. "Pass": both legs together, arms relaxed at sides; body 1 pixel higher.
3. "Step L": mirror of frame 1 (left leg forward and lifted, right arm forward).
4. "Pass": same as frame 2.
Arm swing is small (hands move only a little forward/back), legs stay inside the skirt width, hair and skirt hem sway 1-2 pixels opposite to the step.

Row 2, "Idle": 2 frames of standing still and breathing (shoulders and head 1 pixel up/down, one blink frame with eyes closed).

Row 3, "Leg detail": the same 4 walk frames but only from the waist down and twice as big, so the leg and boot positions are easy to see.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```

---

## Tờ B · Sáu pose chụp ảnh

Sáu pose tớ chọn vì quần áo đi theo được dễ (chủ yếu đổi tay, chân chỉ đổi nhẹ). Cậu muốn đổi pose nào thì sửa trong prompt trước khi gửi.

```
Draw one 3:2 reference image titled "Lina — Photo Poses (Pixel)". Use the attached image as the exact character: same face, same half-chibi proportions (big round head, about 2.9 heads tall, short limbs), same long brown hair with blue headband, same sailor top, navy pleated skirt, white knee socks and brown boots. Do not redesign her. No other people, no props except what is listed, no background scenery.

All poses are FRONT VIEW, facing the viewer, full body, same scale, feet on the same ground line. Sleeves, skirt and hair follow each pose naturally. Two rows of 3 cards:

1. "Hand on Hip": left hand on her hip (elbow out), right arm relaxed, weight on one leg, small confident smile.
2. "Peace Sign": right hand making a V sign next to her right eye, left arm relaxed, a wink, head tilted slightly.
3. "Wave": right arm raised above the shoulder waving (open palm), left arm relaxed, big happy smile.
4. "Hands Behind": both hands hidden behind her back, leaning forward a little, one foot crossed behind the other, shy smile.
5. "Cheek Hands": both hands lightly touching her cheeks (cute surprised look), elbows close to her body, knees slightly together.
6. "Heel Pop": standing straight, one leg bent back at the knee so the boot lifts behind her, both hands holding together in front of her chest, cheerful closed-eye smile.

STYLE RULES (follow strictly):
- Cute pastel pixel art, kawaii, cozy. Chunky, clearly visible square pixels, like a 2D mobile game from the 16-bit era. No anti-aliasing, no gradients, no blur, no painterly texture, no glow.
- Outlines: 1 pixel thick, NEVER black. Each object's outline is a darker, slightly purple-shifted, less saturated version of its own color (pink item = deep plum-pink outline, wood = dark brown outline). Only the outer silhouette is outlined; inner part boundaries use a darker shade instead of a line.
- Light comes from the top-left. Shade every object as a rounded volume: lighter in the middle and top-left, darker toward the bottom-right edges. Use about 5 shades per color: darkest shadow, shadow, base, light, and a few single-pixel highlights. Shadows lean cool (purple-blue), highlights lean warm (yellow-cream). Small soft drop shadow (1-2 pixels) below-right of objects that sit on something.
- Palette: soft candy pastels. Main colors: pink #ffc2d1 / #ff8fab, warm cream #fff6ea, wood #c98d5e / #8f5f3c, butter yellow #ffd86b, mint-teal #4fb7c3, sky blue #bfe8ff, lavender #c9b6ff. Dark details use plum-brown #5a3a4a, not black.
- Tiny details (lace, small polka dots, fine patterns) become flat areas or a few sparse dots. Very small objects are drawn bigger so they stay readable.
- Sheet layout: soft pale-pink background, a rounded title bar at the top-left, a column of category labels on the left, and a neat grid of rounded white-pink cards, one item per card, each with a short English label under it. Every item is centered, front view, same scale within a row, nothing overlapping the card edges. Keep label text short and spelled correctly.
```
