// Chữ của cảnh mở đầu Chapter 5 (C5.2, 09/12/2026), gộp vào bảng chữ chung (song/chu.js) lúc nạp.
// Lời kể lấy nguyên văn bản Chapter 5 Clair đã chốt (cot-truyen/nhap-chapter-5.md, mục "Cảnh mở đầu").
// "Chapter 5: Center Stage" để nguyên tiếng Anh ở cả hai ngôn ngữ (Clair chốt).
import { STRINGS } from "./chu.js";

const en = {
  intro5Lines: [
    "Lina learned what her name is worth.",
    "Now the whole town is voting on it.",
    "On the neon street, the lights never go out. They just change hands.",
    "Tonight, someone wants the brightest one.",
  ],
  intro5Ch: "Chapter 5", intro5Title: "Center Stage", intro5Menu: "Chapter 5 opening",
};
const vi = {
  intro5Lines: [
    "Lina đã học được cái tên của mình đáng giá bao nhiêu.",
    "Giờ cả thị trấn đang bình chọn cho nó.",
    "Ở phố neon, đèn không bao giờ tắt. Chỉ đổi người cầm.",
    "Đêm nay, có người muốn lấy cây đèn sáng nhất.",
  ],
  intro5Ch: "Chapter 5", intro5Title: "Center Stage", intro5Menu: "Xem lại mở đầu Chapter 5",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
