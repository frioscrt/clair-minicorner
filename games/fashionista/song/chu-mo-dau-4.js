// Chữ của cảnh mở đầu Chapter 4 (C4.2, 08/12/2026), gộp vào bảng chữ chung (song/chu.js) lúc nạp.
// Lời kể lấy nguyên văn bản Chapter 4 Clair đã chốt (cot-truyen/nhap-chapter-4.md, mục "Cảnh mở đầu").
// "Chapter 4: Fine Print" để nguyên tiếng Anh ở cả hai ngôn ngữ (Clair chốt).
import { STRINGS } from "./chu.js";

const en = {
  intro4Lines: [
    "Lina learned how to stop.",
    "Now she has to learn what she's worth.",
    "In the glass district, everyone has a price, a deadline, and a reflection.",
    "Some reflections get polished a little too much.",
  ],
  intro4Ch: "Chapter 4", intro4Title: "Fine Print", intro4Menu: "Chapter 4 opening",
};
const vi = {
  intro4Lines: [
    "Lina đã học được cách dừng lại.",
    "Giờ tới lúc học xem mình đáng giá bao nhiêu.",
    "Ở khu phố kính, ai cũng có một cái giá, một hạn chót, và một hình phản chiếu.",
    "Có những hình phản chiếu bị đánh bóng hơi quá tay.",
  ],
  intro4Ch: "Chapter 4", intro4Title: "Fine Print", intro4Menu: "Xem lại mở đầu Chapter 4",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
