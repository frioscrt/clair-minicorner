// Chữ của cảnh mở đầu Chapter 1 (07/12/2026), gộp vào bảng chữ chung (song/chu.js) lúc nạp.
// Lời kể lấy nguyên văn bản Chapter 1 Clair đã chốt. "Chapter 1: Hello, Port Lumi" để nguyên tiếng Anh ở cả hai ngôn ngữ (Clair chốt).
import { STRINGS } from "./chu.js";

const en = {
  introLines: [
    "Four years of sketches, fabric scraps and sleepless nights.",
    "Today, Lina has a diploma in fashion design… and a truck full of boxes.",
    "Next stop: Port Lumi, the little seaside town where every street feels like a runway.",
    "A new place, a new goal, and a whole journey to make her name, waiting just ahead.",
  ],
  introCh: "Chapter 1", introTitle: "Hello, Port Lumi",
  introStart: "Tap to start", introNext: "Tap to continue", introSkip: "Skip", introMenu: "Opening scene",
};
const vi = {
  introLines: [
    "Bốn năm sống chung với những bản phác thảo, vụn vải cùng những đêm thức trắng.",
    "Hôm nay Lina có tấm bằng thiết kế thời trang… và một xe tải đầy thùng đồ.",
    "Điểm đến: Port Lumi, thị trấn nhỏ bên biển nơi con phố nào cũng như một sàn diễn.",
    "Một nơi mới, một mục tiêu mới, và một hành trình gây dựng danh tiếng đang đợi.",
  ],
  introCh: "Chapter 1", introTitle: "Hello, Port Lumi",
  introStart: "Chạm để bắt đầu", introNext: "Chạm để tiếp tục", introSkip: "Bỏ qua", introMenu: "Xem lại mở đầu",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
