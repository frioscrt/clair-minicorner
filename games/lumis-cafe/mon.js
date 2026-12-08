// Món, khách, ca làm (Mốc 1 + Mốc 2). Chỉ dữ liệu và phép tính, không vẽ gì, để kiểm bằng máy (kiem.mjs).
// Thêm món = thêm một mục vào DRINKS: đồ đựng (hot = cốc sứ, iced = ly nhựa, plate = đĩa bánh), các thứ cho vào, giá.
// Thứ tự cho vào ly không quan trọng, chỉ cần đủ và không thừa.
// Bánh (plate) lấy thẳng từ tủ kính: chạm tủ là có ngay đĩa bánh, không pha gì thêm.

export const PARTS = ["shot", "milk", "ice", "tea", "cocoa", "mango", "melon", "passion"];
export const PASTRIES = ["croissant", "cake"];
export const DRINKS = {
  espresso: { cup: "hot", parts: ["shot"], price: 8 },
  latte: { cup: "hot", parts: ["shot", "milk"], price: 12 },
  iced: { cup: "iced", parts: ["ice", "shot"], price: 10 },
  // Mốc 2: mở bằng xu
  choco: { cup: "hot", parts: ["cocoa", "milk"], price: 13 },
  milktea: { cup: "iced", parts: ["tea", "milk", "ice"], price: 15 },
  croissant: { cup: "plate", parts: ["croissant"], price: 7 },
  cake: { cup: "plate", parts: ["cake"], price: 9 },
  // Fashionista C3.3 phần 2: quầy nước ép của Coral (chế độ ca ?bar=juice, xem nuoc-ep.js). Không bán ở quán Mira.
  // glass = ly cao trong · nut = trái dừa bổ sẵn (chạm giỏ dừa là có ngay, như đĩa bánh). Giá TẠM.
  mango: { cup: "glass", parts: ["mango", "ice"], price: 14 },
  melon: { cup: "glass", parts: ["melon"], price: 12 },
  coconut: { cup: "nut", parts: ["coconut"], price: 12 },
  // gói B (08/12): mở theo cấp việc ở quầy (nuoc-ep.js juiceMenuAt). pine = dứa nguyên trái, chặt 3 nhát như dừa. Giá TẠM.
  passion: { cup: "glass", parts: ["passion", "ice"], price: 13 },
  sunset: { cup: "glass", parts: ["mango", "melon"], price: 16 },
  pine: { cup: "pine", parts: ["pine"], price: 16 },
};
// đồ đựng không pha thêm gì được (lấy ra là xong món)
export const READY = ["plate", "nut", "pine"];
export const DRINK_IDS = Object.keys(DRINKS);
export const BASE_MENU = ["espresso", "latte", "iced"];
// món mở bằng xu (Mốc 2). Mở ở bảng "Mở món mới" trước giờ mở cửa.
export const UNLOCKS = {
  choco: { cost: 80, items: ["choco"] },
  milktea: { cost: 120, items: ["milktea"] },
  case: { cost: 160, items: ["croissant", "cake"] },
};
export const UNLOCK_IDS = Object.keys(UNLOCKS);
// các món quán đang bán, theo thứ tự trong DRINKS
export function menuOf(owned = []) {
  const on = new Set([...BASE_MENU, ...owned.filter((u) => UNLOCKS[u]).flatMap((u) => UNLOCKS[u].items)]);
  return DRINK_IDS.filter((id) => on.has(id));
}
// mua một món: trả { ok, save, why } (why: "owned" | "poor" | "bad")
export function buy(save, u) {
  if (!UNLOCKS[u]) return { ok: false, save, why: "bad" };
  if (save.owned.includes(u)) return { ok: false, save, why: "owned" };
  if (save.coins < UNLOCKS[u].cost) return { ok: false, save, why: "poor" };
  return { ok: true, save: { ...save, coins: save.coins - UNLOCKS[u].cost, owned: [...save.owned, u] } };
}

// ly đang pha: { cup: "hot" | "iced", parts: [...] }; trả về mã món nếu khớp đúng một món, không thì null
export function drinkOf(cup) {
  if (!cup) return null;
  const have = [...new Set(cup.parts)].sort().join("+");
  for (const id of DRINK_IDS) {
    const d = DRINKS[id];
    if (d.cup === cup.cup && [...d.parts].sort().join("+") === have) return id;
  }
  return null;
}

// thêm một thứ vào ly: trả { ok, cup, why } (why: "noCup" | "plate" | "twice" | "full")
export function addPart(cup, part) {
  if (!cup) return { ok: false, cup, why: "noCup" };
  if (READY.includes(cup.cup)) return { ok: false, cup, why: "plate" };
  if (cup.parts.includes(part)) return { ok: false, cup, why: "twice" };
  if (cup.parts.length >= 3) return { ok: false, cup, why: "full" };
  return { ok: true, cup: { ...cup, parts: [...cup.parts, part] } };
}

// tip theo số giây khách đã chờ (Clair chốt 06/12: chờ lâu chỉ bớt tip, khách không bỏ đi)
// khách gọi 2 món thì được chờ thêm 15 giây mỗi mốc (Mốc 2)
export const TIP_STEPS = [15, 30, 45];
export const EXTRA_PER_ITEM = 15;
export function tipFor(waited, n = 1, steps = TIP_STEPS) {   // steps: mốc riêng (quầy nước ép khách chịu chờ hơn)
  let t = 3;
  const extra = (Math.max(1, n) - 1) * EXTRA_PER_ITEM;
  for (const s of steps) if (waited > s + extra) t--;
  return Math.max(0, t);
}
export const heartsFor = tipFor;   // số tim trên bong bóng = số xu tip nếu giao ngay lúc này

// số ngẫu nhiên có hạt giống, để mỗi ngày gọi món khác nhau mà kiểm bằng máy được
export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
export const pickDrink = (r, menu = BASE_MENU) => menu[Math.floor(r() * menu.length)];
// món khách gọi: 1 món, hoặc 2 món khác nhau (từ ngày 2, khoảng 1/3 số khách, khi quán bán từ 4 món trở lên)
export const TWO_FROM_DAY = 2, TWO_CHANCE = 0.33, TWO_MIN_MENU = 4;
export function pickOrder(r, menu = BASE_MENU, day = 1) {
  const a = pickDrink(r, menu);
  if (day < TWO_FROM_DAY || menu.length < TWO_MIN_MENU || r() >= TWO_CHANCE) return [a];
  const rest = menu.filter((x) => x !== a);
  return [a, pickDrink(r, rest)];
}

// tổng kết một ca: list = [{ items: [mã món], tip }] (một mục = một khách); mục kiểu cũ { drink, tip } vẫn đọc được
export function summary(list) {
  const items = (x) => x.items || [x.drink];
  const sales = list.reduce((n, x) => n + items(x).reduce((m, id) => m + DRINKS[id].price, 0), 0), tips = list.reduce((n, x) => n + x.tip, 0);
  return { served: list.length, sales, tips, total: sales + tips };
}
