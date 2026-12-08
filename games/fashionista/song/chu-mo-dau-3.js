// Chữ của cảnh mở đầu Chapter 3 (C3.2, 08/12/2026), gộp vào bảng chữ chung (song/chu.js) lúc nạp.
// Lời kể lấy nguyên văn bản Chapter 3 Clair đã chốt (cot-truyen/nhap-chapter-3.md, mục "Cảnh mở đầu").
// "Chapter 3: Barefoot Days" để nguyên tiếng Anh ở cả hai ngôn ngữ (Clair chốt).
import { STRINGS } from "./chu.js";

const en = {
  intro3Lines: [
    "Lina has been running since she arrived.",
    "Morning shifts, afternoon shifts, late-night posts… and a house to save for.",
    "But at the far end of town, there's a beach where nobody runs.",
    "The waves come in, the waves go out. They're never late.",
  ],
  intro3Ch: "Chapter 3", intro3Title: "Barefoot Days", intro3Menu: "Chapter 3 opening",
};
const vi = {
  intro3Lines: [
    "Từ ngày tới Port Lumi, Lina chưa ngừng chạy.",
    "Ca sáng, ca chiều, bài đăng lúc nửa đêm… và một căn nhà phải để dành.",
    "Nhưng ở cuối thị trấn có một bãi biển nơi chẳng ai vội cả.",
    "Sóng vào rồi sóng ra. Chưa bao giờ trễ hẹn.",
  ],
  intro3Ch: "Chapter 3", intro3Title: "Barefoot Days", intro3Menu: "Xem lại mở đầu Chapter 3",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
