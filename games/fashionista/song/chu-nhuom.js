// Chữ PR 2 nhuộm đồ (10/12/2026): quầy nhuộm ở Wren's Dye House, chọn cái trong phòng thay đồ, tiệm bán lại món đã có.
// Câu ghi "TẠM" là Claude viết, chờ Clair duyệt. Nạp SAU chu-sap-vai.js (ghi đè lời gợi ý trong sạp cho có nhắc thùng nhuộm).
import { STRINGS } from "./chu.js";

const en = {
  wrLabel: "Wren's Dye House. Tap the fabric shelf or the counter for fabric, the dye tubs to dye clothes, the easel for today's pattern.",   // TẠM
  hintWren: "Bolts or counter: fabric · Dye tubs: dye clothes · Easel: today's pattern.",   // TẠM
  dyT: "Dye clothes",
  dyP: "Pick a piece from your closet. Wren dyes it a new main colour; the colour changes its stats.",   // TẠM
  dyNone: "Nothing Wren can dye yet. Limited sets and hair aren't dyed here.",   // TẠM
  dyWhich: "Which one?",
  dyMain: "Main colour",
  dyOrig: "Original",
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
};
const vi = {
  wrLabel: "Wren's Dye House. Chạm kệ vải hoặc quầy để mua vải, thùng nhuộm để nhuộm đồ, giá vẽ để xem bản vẽ hôm nay.",   // TẠM
  hintWren: "Kệ vải, quầy: mua vải · Thùng nhuộm: nhuộm đồ · Giá vẽ: bản vẽ hôm nay.",   // TẠM
  dyT: "Nhuộm đồ",
  dyP: "Chọn một món trong tủ. Wren nhuộm màu chính mới; màu đổi thì chỉ số đổi theo.",   // TẠM
  dyNone: "Chưa có món nào Wren nhuộm được. Set Limited và tóc không nhuộm ở đây.",   // TẠM
  dyWhich: "Nhuộm cái nào?",
  dyMain: "Màu chính",
  dyOrig: "Màu gốc",
  dySubNote: "(chọn thoải mái, không đổi chỉ số)",
  dyPay: "Nhuộm · {p} xu",
  dySame: "Chọn màu mới đã",
  dyBack: "Món khác",
  dyDone: "Xong! {name}",
  dyCopies: "Trong tủ ({n} cái)",
  dyHint: "Muốn màu khác? Mang qua sạp Wren ở Vintage Market nhuộm nha.",   // TẠM
  dyHintLater: "Sau này sẽ nhuộm được đồ sang màu mới…",   // TẠM
  dyHave: "Đang có {n}",
  dyBuyMore: "Mua thêm · {p}",
};

for (const [L, add] of [["en", en], ["vi", vi]]) Object.assign(STRINGS[L], add);
