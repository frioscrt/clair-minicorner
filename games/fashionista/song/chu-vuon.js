// Chữ L.7 vườn hoa Maple House (08/12/2026). Mọi câu đều TẠM, chờ Clair duyệt. Nạp sau chu-chapter-3.js: trộn vào bảng chữ đã có.
import { STRINGS } from "./chu.js";

const FN_EN = { tulip: "Tulip", rose: "Rose", sunflower: "Sunflower", lavender: "Lavender", cornflower: "Cornflower", daisy: "Daisy", hibiscus: "Hibiscus", lily: "Lily", orchid: "Orchid" };
const FN_VI = { tulip: "Tulip", rose: "Hoa hồng", sunflower: "Hướng dương", lavender: "Oải hương", cornflower: "Thanh cúc", daisy: "Cúc dại", hibiscus: "Dâm bụt", lily: "Hoa ly", orchid: "Hoa lan" };
const names = (fn, seed) => Object.fromEntries(Object.entries(fn).flatMap(([k, v]) => [["fl_" + k, v], ["sd_" + k, seed(v)]]));

const en = {
  flowerN: FN_EN,
  foodN: names(FN_EN, (v) => v + " seeds"),
  seedsT: "Seeds",
  seedsP: "Three kinds in season today. One packet fills one flower bed at Maple House.",
  seedGrow: "Blooms after {n} days of watering",
  seedNoHouse: "No garden yet? Seeds keep. Plant them once you have Maple House.",
  sellT: "Sell flowers",
  sellP: "Lumi Home buys fresh flowers for its vases.",
  sellBtn: "Sell · {p}",
  sellNone: "No fresh flowers to sell. Pick some in the Maple House garden.",
  sold: "Sold one {name} for {p} coins.",
  plantT: "Plant seeds",
  plantP: "Pick a seed packet for this bed.",
  plantBtn: "Plant",
  gNoSeed: "An empty bed. Lumi Home sells seeds.",
  gPlanted: "Planted the {name} seeds! Water them every day.",
  gWatered: "All watered! {n} more days of watering and it blooms.",
  gWateredLast: "All watered! It'll bloom tomorrow morning.",
  gDone: "Already watered this bed today.",
  gPicked: "Picked {n} stems of {name}!",
  gDead: "The {name} wilted… Lina clears the bed so she can plant again.",
  gDryWarn: "This bed is thirsty. Skip today and it wilts!",
  gDryMorning: "A flower bed hasn't been watered for two days. Water it today or it wilts!",
  gBagSeed: "Tap an empty bed in the Maple House garden to plant.",
  gBagFlower: "Talk to a friend and tap Give a gift to give flowers.",
  bagSow: "Plant",
  gWillowMsg: "Heard you've got a garden now! Flowers you grew yourself are the sweetest gift. Remember the wreath? ♥",
  fFlower: "Favourite flower",
};
const vi = {
  flowerN: FN_VI,
  foodN: names(FN_VI, (v) => "Hạt " + v.toLowerCase()),
  seedsT: "Hạt giống",
  seedsP: "Hôm nay có 3 loại hợp mùa. Một gói gieo được một luống ở vườn Maple House.",
  seedGrow: "Tưới {n} ngày là nở",
  seedNoHouse: "Chưa có vườn thì mua để dành, hạt không hư. Có Maple House là gieo được.",
  sellT: "Bán hoa",
  sellP: "Lumi Home mua hoa tươi về cắm bình.",
  sellBtn: "Bán · {p}",
  sellNone: "Chưa có bông nào để bán. Hoa hái ở vườn Maple House.",
  sold: "Bán một bông {name} được {p} xu.",
  plantT: "Gieo hạt",
  plantP: "Chọn một gói hạt cho luống này.",
  plantBtn: "Gieo",
  gNoSeed: "Luống còn trống. Lumi Home có bán hạt giống.",
  gPlanted: "Gieo {name} rồi! Nhớ tưới mỗi ngày nha.",
  gWatered: "Tưới xong! Thêm {n} ngày tưới nữa là nở.",
  gWateredLast: "Tưới xong! Sáng mai là nở.",
  gDone: "Hôm nay tưới luống này rồi.",
  gPicked: "Hái được {n} bông {name}!",
  gDead: "Luống {name} héo mất rồi… Lina dọn sạch để gieo lại.",
  gDryWarn: "Luống này khát nước lắm. Hôm nay không tưới là héo đó!",
  gDryMorning: "Có luống hoa hai ngày rồi chưa tưới. Hôm nay không tưới là héo đó!",
  gBagSeed: "Về vườn Maple House, chạm một luống trống để gieo.",
  gBagFlower: "Nói chuyện với một người bạn rồi bấm Tặng quà để tặng hoa.",
  bagSow: "Gieo",
  gWillowMsg: "Nghe nói cậu có vườn rồi hả? Hoa tự tay trồng là món quà dễ thương nhất đó. Nhớ vòng hoa hôm trước không? ♥",
  fFlower: "Hoa thích",
};
// nhiệm vụ ngày "Tưới vườn" (song/nhiem-vu.js dWater)
const qEn = { dWater: { name: "Water the garden", think: ["My flower beds are waiting for me."], steps: ["Water a bed in the Maple House garden"], done: "Damp soil. A little taller tomorrow." } };
const qVi = { dWater: { name: "Tưới vườn", think: ["Mấy luống hoa đang chờ mình."], steps: ["Tưới một luống ở vườn Maple House"], done: "Đất ẩm rồi, mai lớn thêm chút nữa." } };

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
