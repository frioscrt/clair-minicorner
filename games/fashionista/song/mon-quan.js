// 5.1 Lumis Café khi Lina là khách: thực đơn gọi món ở bảng phấn trước quán (Clair chốt 07/12: 7 món quen + 3 món mới + 1 món theo mùa).
// Chỉ dữ liệu + phép tính, không vẽ (hình ở song/ve-mon.js, chữ ở song/chu-mon-quan.js).
// Giá là số TẠM chờ Clair chốt (đồ thường ở tiệm 40 xu). Buff của từng món làm ở 5.2.
// Gọi món khi Mira đứng quầy trước quán (giờ của Mira ở song/npc.js, 7:00–15:00). Mua xong món vào túi đồ (song/tui.js).
export const MENU = {
  // món quen (có sẵn trong game Lumis Café)
  espresso: { group: "old", price: 15 }, latte: { group: "old", price: 20 }, iced: { group: "old", price: 20 },
  choco: { group: "old", price: 25 }, milktea: { group: "old", price: 25 }, croissant: { group: "old", price: 15 }, cake: { group: "old", price: 25 },
  // 3 món mới (tên theo tờ 27)
  matcha: { group: "new", price: 35 }, peach: { group: "new", price: 30 }, macaron: { group: "new", price: 40 },
  // món mùa: chỉ bán trong mùa đó
  sakura: { group: "season", season: "spring", price: 35 }, mango: { group: "season", season: "summer", price: 35 },
  pumpkin: { group: "season", season: "autumn", price: 35 }, ginger: { group: "season", season: "winter", price: 35 },
  // C3.3 (08/12, phần quầy Boho của 5.5): quầy nước ép của Coral ở Boho Beach, tên theo tờ 46. Giá TẠM.
  coconut: { group: "juice", price: 25 }, melon: { group: "juice", price: 25 },
};
// quầy nước ép bán cả năm: sinh tố xoài (cùng món với món mùa hè của quán Mira, nên cùng buff) + nước dừa + nước ép dưa hấu
export const JUICE_IDS = ["mango", "coconut", "melon"];
export const juiceMenu = () => JUICE_IDS.map((id) => ({ id, ...MENU[id], group: "juice" }));
export const MENU_IDS = Object.keys(MENU);
// món bán hôm nay theo mùa: [{ id, group, price }] theo thứ tự bảng
export const menuToday = (season) => MENU_IDS.filter((id) => MENU[id].group !== "juice" && (!MENU[id].season || MENU[id].season === season)).map((id) => ({ id, ...MENU[id] }));
export const priceOf = (id) => MENU[id]?.price ?? 0;
// đồ uống hay đồ ăn (để Lina nói "uống" hay "ăn")
const EATS = ["croissant", "cake", "macaron"];
export const isFood = (id) => EATS.includes(id);
