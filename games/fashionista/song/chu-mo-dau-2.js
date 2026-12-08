// Chữ của cảnh mở đầu Chapter 2 (C2.2, 08/12/2026), gộp vào bảng chữ chung (song/chu.js) lúc nạp.
// Lời kể lấy nguyên văn bản Chapter 2 Clair đã chốt (cot-truyen/nhap-chapter-2.md, mục "Cảnh mở đầu").
// "Chapter 2: Old Things, New Eyes" để nguyên tiếng Anh ở cả hai ngôn ngữ (Clair chốt).
import { STRINGS } from "./chu.js";

const en = {
  intro2Lines: [
    "Port Lumi is starting to learn Lina's name.",
    "But across town, there's a street where everything already has a story.",
    "Old clocks, velvet coats, boots older than her grandma…",
    "…and someone who doesn't believe a diploma makes a designer.",
  ],
  intro2Ch: "Chapter 2", intro2Title: "Old Things, New Eyes", intro2Menu: "Chapter 2 opening",
};
const vi = {
  intro2Lines: [
    "Port Lumi bắt đầu nhớ tên Lina.",
    "Nhưng ở đầu kia thị trấn có một con phố nơi món đồ nào cũng đã có câu chuyện của riêng nó.",
    "Đồng hồ cũ, áo khoác nhung, những đôi bốt còn lớn tuổi hơn cả bà của Lina…",
    "…và một người không tin cứ có tấm bằng là thành nhà thiết kế.",
  ],
  intro2Ch: "Chapter 2", intro2Title: "Old Things, New Eyes", intro2Menu: "Xem lại mở đầu Chapter 2",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
