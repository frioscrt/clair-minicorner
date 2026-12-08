// Chữ quầy gọi món Lumis Café (5.1) + túi đồ (L.3). Nạp SAU chu-nhiem-vu.js và chu-chapter-2.js: trộn vào các bảng chữ đã có.
// Câu nào cũng là câu TẠM Claude viết (08/12), chờ Clair duyệt. Tên món theo tờ 27; tên tiếng Việt Claude đặt tạm.
import { STRINGS } from "./chu.js";

const en = {
  foodN: { espresso: "Espresso", latte: "Latte", iced: "Iced Coffee", choco: "Hot Chocolate", milktea: "Milk Tea", croissant: "Croissant", cake: "Strawberry Cake",
    matcha: "Matcha Strawberry Latte", peach: "Honey Peach Tea", macaron: "Macaron Box",
    sakura: "Sakura Latte", mango: "Mango Smoothie", pumpkin: "Pumpkin Spice Latte", ginger: "Gingerbread Cocoa" },
  cafeMenuT: "Lumis Café", cafeMenuP: "Mira bags everything to go. Treats keep for 3 days.",
  cafeGroup: { old: "Classics", new: "New!", season: "This season" },
  cafeGot: "+1 {name} in the bag!", cafeGotFirst: "My very first take-away bag! Tap the bag up top to open it.",
  cafeClosed: "Mira's counter is open {s}–{e}. Come back then!",
  bagBtn: "Bag", bagT: "My bag", bagEmpty: "Nothing in here yet. Lumis Café has treats to go!",
  bagLeft: "{n} days left", bagLast: "Last day!", bagBad: "Spoiled",
  bagDrink: "Drink", bagEat: "Eat", bagToss: "Throw away",
  usedDrink: ["Mmm, {name}! So good.", "Ahh… {name} hits the spot.", "{name}, my favourite!"],
  usedEat: ["Yum, {name}!", "Mmm, this {name} is perfect.", "{name}… one more bite!"],
  tossT: "Oops, it went bad. Into the bin!",
  bagWarn: "Something in my bag goes bad after today…",
  qItem: "{name} ×{n}",
};
const vi = {
  foodN: { espresso: "Espresso", latte: "Latte", iced: "Cà phê đá", choco: "Sô-cô-la nóng", milktea: "Trà sữa", croissant: "Bánh sừng bò", cake: "Bánh kem dâu",
    matcha: "Latte matcha dâu", peach: "Trà đào mật ong", macaron: "Hộp macaron",
    sakura: "Latte hoa anh đào", mango: "Sinh tố xoài", pumpkin: "Latte bí ngô", ginger: "Ca cao bánh gừng" },
  cafeMenuT: "Lumis Café", cafeMenuP: "Món nào Mira cũng gói mang về. Để được 3 ngày.",
  cafeGroup: { old: "Món quen", new: "Món mới!", season: "Món mùa này" },
  cafeGot: "+1 {name} vào túi!", cafeGotFirst: "Túi đồ đầu tiên của mình! Chạm cái túi ở trên để mở.",
  cafeClosed: "Quầy của Mira mở từ {s} tới {e}. Lúc đó quay lại nha!",
  bagBtn: "Túi", bagT: "Túi đồ", bagEmpty: "Túi trống trơn. Lumis Café có bán đồ mang về đó!",
  bagLeft: "còn {n} ngày", bagLast: "Hôm nay là hạn cuối!", bagBad: "Hư rồi",
  bagDrink: "Uống", bagEat: "Ăn", bagToss: "Bỏ đi",
  usedDrink: ["Ui, {name} ngon ghê!", "Làm ly {name} là tỉnh cả người.", "{name}, món ruột của mình!"],
  usedEat: ["{name} ngon quá trời!", "Ưm, {name} này đúng chuẩn luôn.", "{name}… thêm miếng nữa thôi!"],
  tossT: "Hư mất rồi. Bỏ thùng rác thôi!",
  bagWarn: "Trong túi có món qua hôm nay là hư đó…",
  qItem: "{name} ×{n}",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
