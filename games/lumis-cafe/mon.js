// Món, khách, ca làm (Mốc 1). Chỉ dữ liệu và phép tính, không vẽ gì, để kiểm bằng máy (kiem.mjs).
// Thêm món = thêm một mục vào DRINKS: ly (hot = cốc sứ, iced = ly nhựa), các thứ cho vào ly, giá.
// Thứ tự cho vào ly không quan trọng, chỉ cần đủ và không thừa.

export const PARTS = ["shot", "milk", "ice"];
export const DRINKS = {
  espresso: { cup: "hot", parts: ["shot"], price: 8 },
  latte: { cup: "hot", parts: ["shot", "milk"], price: 12 },
  iced: { cup: "iced", parts: ["ice", "shot"], price: 10 },
};
export const DRINK_IDS = Object.keys(DRINKS);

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

// thêm một thứ vào ly: trả { ok, cup, why } (why: "noCup" | "twice" | "full")
export function addPart(cup, part) {
  if (!cup) return { ok: false, cup, why: "noCup" };
  if (cup.parts.includes(part)) return { ok: false, cup, why: "twice" };
  if (cup.parts.length >= 3) return { ok: false, cup, why: "full" };
  return { ok: true, cup: { ...cup, parts: [...cup.parts, part] } };
}

// tip theo số giây khách đã chờ (Clair chốt 06/12: chờ lâu chỉ bớt tip, khách không bỏ đi)
export const TIP_STEPS = [15, 30, 45];
export function tipFor(waited) {
  let t = 3;
  for (const s of TIP_STEPS) if (waited > s) t--;
  return Math.max(0, t);
}
export const heartsFor = tipFor;   // số tim trên bong bóng = số xu tip nếu giao ngay lúc này

// ca làm: 8:00 → 14:00, 30 giây thật = 1 giờ trong quán (cả ca 3 phút)
export const OPEN = 8 * 60, CLOSE = 14 * 60, SEC_PER_HOUR = 30;
export const SHIFT_SEC = ((CLOSE - OPEN) / 60) * SEC_PER_HOUR;
export const MAX_QUEUE = 3;
export const clockAt = (sec) => OPEN + Math.min(SHIFT_SEC, Math.max(0, sec)) * (60 / SEC_PER_HOUR);
export function clockText(min) {
  const h = Math.floor(min / 60), m = Math.floor(min % 60);
  return `${h}:${String(m).padStart(2, "0")}`;
}

// số ngẫu nhiên có hạt giống, để mỗi ngày gọi món khác nhau mà kiểm bằng máy được
export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
// khoảng chờ tới khách kế tiếp (giây). Khách đầu tới sau 2 giây.
export const nextGap = (r) => 9 + r() * 7;
export const pickDrink = (r) => DRINK_IDS[Math.floor(r() * DRINK_IDS.length)];

// tổng kết một ca: list = [{ drink, tip }]
export function summary(list) {
  const sales = list.reduce((n, x) => n + DRINKS[x.drink].price, 0), tips = list.reduce((n, x) => n + x.tip, 0);
  return { served: list.length, sales, tips, total: sales + tips };
}
