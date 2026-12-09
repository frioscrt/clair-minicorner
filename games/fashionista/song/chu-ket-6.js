// Chữ của cảnh kết Chapter 6 (C6.2 phiên B, 09/12/2026), gộp vào bảng chữ chung (song/chu.js) lúc nạp.
// Lời kể lấy nguyên văn bản Chapter 6 Clair đã chốt (cot-truyen/nhap-chapter-6.md, mục "Đoạn 9 · cảnh kết").
import { STRINGS } from "./chu.js";

const en = {
  end6Lines: [
    "Five streets taught her how to dress.",
    "One night, she taught them her name.",
    "Port Lumi knows it now.",
  ],
};
const vi = {
  end6Lines: [
    "Năm con phố đã dạy cô cách mặc đồ.",
    "Một đêm, cô dạy lại họ tên mình.",
    "Giờ Port Lumi đã biết cái tên đó.",
  ],
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
