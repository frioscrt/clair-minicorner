// Chữ của cảnh mở đầu Chapter 6 (C6.2 phiên A, 09/12/2026), gộp vào bảng chữ chung (song/chu.js) lúc nạp.
// Lời kể lấy nguyên văn bản Chapter 6 Clair đã chốt (cot-truyen/nhap-chapter-6.md, mục "Cảnh mở đầu").
// "Chapter 6: Signature" để nguyên tiếng Anh ở cả hai ngôn ngữ (như các chapter trước).
import { STRINGS } from "./chu.js";

const en = {
  intro6Lines: [
    "Lina has worn every street in Port Lumi.",
    "Vintage, beach, glass, neon. Other people's clothes, other people's names.",
    "Once a year, the whole town comes to one stage to see who's next.",
    "This year, the letter has her name on it.",
  ],
  intro6Ch: "Chapter 6", intro6Title: "Signature", intro6Menu: "Chapter 6 opening",
};
const vi = {
  intro6Lines: [
    "Lina đã mặc lên người từng con phố của Port Lumi.",
    "Vintage, biển, kính, neon. Đồ của người khác, tên của người khác.",
    "Mỗi năm một lần, cả thị trấn kéo về một sân khấu để xem ai là người tiếp theo.",
    "Năm nay, lá thư ghi tên cô.",
  ],
  intro6Ch: "Chapter 6", intro6Title: "Signature", intro6Menu: "Xem lại mở đầu Chapter 6",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
