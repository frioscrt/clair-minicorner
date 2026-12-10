// Chữ PR 2 nhuộm đồ (10/12/2026): quầy nhuộm ở Wren's Dye House, chọn cái trong phòng thay đồ, tiệm bán lại món đã có.
// Câu ghi "TẠM" là Claude viết, chờ Clair duyệt. Nạp SAU chu-sap-vai.js (ghi đè lời gợi ý trong sạp cho có nhắc thùng nhuộm).
import { STRINGS } from "./chu.js";

const en = {
  wrLabel: "Wren's Dye House. Tap the fabric shelf or the counter for fabric, the dye tubs to dye clothes, the easel for today's pattern.",   // TẠM
  hintWren: "Bolts or counter: fabric · Dye tubs: dye clothes · Easel: today's pattern.",   // TẠM
  dyT: "Dye clothes",
  dyP: "Pick a piece from your closet. Wren dyes it a new main colour; the colour changes its stats. Special Limited sets get their special colour with a set gem.",   // TẠM
  dyNone: "Nothing Wren can dye yet. Hair is dyed at Lumi Curl.",   // TẠM
  dyWhich: "Which one?",
  dyMain: "Main colour",
  dyOrig: "Original",
  dyGemHave: "{set} gems: {n}", dyGemNeed: "uses 1 gem", dyGemNo: "Need 1 set gem", dyPayGem: "Dye · 1 gem + {p} coins",
  dySubNote: "(free pick, no stat change)",
  dyPay: "Dye · {p} coins",
  dySame: "Pick a new colour",
  dyBack: "Other pieces",
  dyDone: "Done! {name}",
  dyCopies: "In your closet ({n})",
  dyHint: "Want another colour? Wren dyes clothes at her stall in Vintage Market.",   // TẠM
  dyHintLater: "One day you'll be able to dye clothes in new colours…",   // TẠM
  dyHave: "Have {n}",
  dyBuyMore: "Buy another · {p}",
  // nhuộm tóc ở Lumi Curl (10/12)
  hdT: "Lumi Curl · Hair colour",
  hdP: ["Suri: \"Sit down, sweetie. What colour are we feeling today?\"", "Suri: \"New colour, new main character. Pick one.\""],
  hdNow: "Your hair now",
  hdPick: "New colour",
  hdPay: "Dye · {p} coins",
  hdSetNote: "Your Limited hairstyle keeps its own colour. The new colour shows on your other hairstyles.",
  hdShift: "On shift! Customers first, your hair later.",
  hdHint: "Want a new hair colour? Suri dyes hair at Lumi Curl (tap the styling chair).",
  hdSetHair: "This Limited hairstyle has its own colour.",
  hdDoneT: "New hair colour!",
};
const vi = {
  wrLabel: "Wren's Dye House. Chạm kệ vải hoặc quầy để mua vải, thùng nhuộm để nhuộm đồ, giá vẽ để xem bản vẽ hôm nay.",
  hintWren: "Kệ vải, quầy: mua vải · Thùng nhuộm: nhuộm đồ · Giá vẽ: bản vẽ hôm nay.",
  dyT: "Nhuộm đồ",
  dyP: "Chọn một món trong tủ. Wren nhuộm màu chính mới; màu đổi thì chỉ số đổi theo. Set Special Limited đổi sang bản màu đặc biệt bằng viên ngọc của set.",
  dyNone: "Chưa có món nào Wren nhuộm được. Tóc thì nhuộm ở Lumi Curl.",
  dyWhich: "Nhuộm cái nào?",
  dyMain: "Màu chính",
  dyOrig: "Màu gốc",
  dyGemHave: "Viên ngọc {set}: {n}", dyGemNeed: "tốn 1 viên", dyGemNo: "Cần 1 viên ngọc của set", dyPayGem: "Đổi · 1 viên ngọc + {p} xu",
  dySubNote: "(chọn thoải mái, không đổi chỉ số)",
  dyPay: "Nhuộm · {p} xu",
  dySame: "Chọn màu mới đã",
  dyBack: "Món khác",
  dyDone: "Xong! {name}",
  dyCopies: "Trong tủ ({n} cái)",
  dyHint: "Muốn màu khác? Mang qua sạp Wren ở Vintage Market nhuộm nha.",
  dyHintLater: "Sau này sẽ nhuộm được đồ sang màu mới…",
  dyHave: "Đang có {n}",
  dyBuyMore: "Mua thêm · {p}",
  // nhuộm tóc ở Lumi Curl (10/12)
  hdT: "Lumi Curl · Nhuộm tóc",
  hdP: ["Chị Suri: \"Ngồi đi em. Hôm nay mình lên màu gì nè?\"", "Chị Suri: \"Đổi màu tóc là đổi vận. Chọn đi em.\""],
  hdNow: "Màu tóc bây giờ",
  hdPick: "Màu mới",
  hdPay: "Nhuộm · {p} xu",
  hdSetNote: "Tóc Limited giữ màu riêng của set. Màu mới hiện ở các kiểu tóc khác.",
  hdShift: "Đang làm ca! Khách trước, tóc mình tính sau.",
  hdHint: "Muốn đổi màu tóc? Ghé Lumi Curl, chạm ghế làm tóc để chị Suri nhuộm nha.",
  hdSetHair: "Tóc Limited này có màu riêng của set.",
  hdDoneT: "Tóc mới lên màu rồi!",
};

// cảnh xong nhuộm tóc: chị Suri một câu, Lina một câu (chọn ngẫu nhiên một trong ba). Clair duyệt 10/12.
const sceneEn = {
  hdDone0: [["suri", "Done! Look in the mirror. Tell me that's not a whole new girl."], ["lina", "Who is she?? Oh wait, it's me."]],
  hdDone1: [["suri", "Colour's set. Don't wash it for two days, promise?"], ["lina", "Promise! I'm not touching it. Not even the wind can touch it."]],
  hdDone2: [["suri", "Perfect. This colour suits you way more than I expected."], ["lina", "The camera is going to love this. Kai better be ready."]],
};
const sceneVi = {
  hdDone0: [["suri", "Xong! Soi gương đi em. Nói chị nghe đây có phải người mới không."], ["lina", "Ai đây ta?? À, mình nè."]],
  hdDone1: [["suri", "Lên màu rồi. Hai ngày đừng gội nha, hứa với chị."], ["lina", "Hứa! Gió cũng không được đụng vô tóc em."]],
  hdDone2: [["suri", "Đẹp. Màu này hợp em hơn chị tưởng nhiều."], ["lina", "Máy ảnh sẽ mê cái này. Kai liệu hồn."]],
};
for (const [L, add, sc] of [["en", en, sceneEn], ["vi", vi, sceneVi]]) { Object.assign(STRINGS[L], add); STRINGS[L].scene = { ...STRINGS[L].scene, ...sc }; }
