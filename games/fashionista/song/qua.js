// Quà mỗi sáng và đồ đã có (Mốc 2 cuộc sống). Chỉ là phép tính, để kiểm bằng máy (song/kiem-gio.mjs).
// Clair chốt 05/12 (kiểu C): sáng thứ Hai tới thứ Bảy được xu, sáng Chủ nhật được 1 món chưa có (không phải đồ giới hạn).
// Quà tính theo ngày trong game, mỗi sáng ngủ dậy một lần (lastMorning trong ván).
// Đồ đã có = đồ khởi đầu + đồ nhận được + đồ đang mặc/nằm trong My closet lúc đổi ván cũ sang.
import { dateOf, WEEK } from "./lich.js";
import { isLimited } from "./cua-hang.js";

export const COINS = [30, 30, 40, 40, 50, 60];      // thứ Hai .. thứ Bảy
export const ALL_OWNED_COINS = 150;                 // Chủ nhật mà đã có đủ đồ thì bù bằng xu
export const RARITY_WEIGHT = { common: 75, rare: 22, super: 3 };

// mã món "ô/tên" có trong một look (bỏ màu, bỏ ô trống)
export function codesInLook(look) {
  const out = [];
  if (!look || typeof look !== "object") return out;
  for (const k in look) { const v = look[k]; if (v && typeof v === "object" && typeof v.id === "string" && v.id) out.push(`${k}/${v.id}`); }
  return out;
}
// đồ đã có lúc bắt đầu: đồ khởi đầu + mọi món trong các look truyền vào (chỉ giữ mã có thật trong kho)
export function startOwned(catalog, looks = []) {
  const real = new Set(catalog.map((c) => c.code)), own = new Set(catalog.filter((c) => c.starter).map((c) => c.code));
  for (const l of looks) for (const code of codesInLook(l)) if (real.has(code)) own.add(code);
  return own;
}

// số ngẫu nhiên cố định theo ngày: cùng một ngày luôn ra cùng một quà (mở lại bản sao lưu không đổi quà)
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// quà của sáng ngày `day`: { kind: "coins", n } hoặc { kind: "item", code }
export function giftFor(day, owned, catalog) {
  const d = dateOf(day);
  if (d.weekday < WEEK - 1) return { kind: "coins", n: COINS[d.weekday] };
  // Clair chốt 06/12: đồ giới hạn (fantasy, theo mùa, Halloween) không ra trong quà, chỉ có qua sự kiện, thi đấu
  const left = catalog.filter((c) => !owned.has(c.code) && !isLimited(c));
  if (!left.length) return { kind: "coins", n: ALL_OWNED_COINS };
  const r = rng(day * 2654435761), byRar = {};
  for (const c of left) (byRar[c.rarity] ||= []).push(c);
  const rars = Object.keys(byRar), total = rars.reduce((s, k) => s + (RARITY_WEIGHT[k] || 1), 0);
  let x = r() * total, rar = rars[rars.length - 1];
  for (const k of rars) { x -= RARITY_WEIGHT[k] || 1; if (x < 0) { rar = k; break; } }
  const pool = byRar[rar];
  return { kind: "item", code: pool[Math.floor(r() * pool.length)].code };
}

// nhận quà: trả về { coins, owned } mới (không sửa cái cũ)
export function takeGift(gift, coins, owned) {
  const own = new Set(owned);
  if (gift.kind === "item") own.add(gift.code);
  return { coins: (coins || 0) + (gift.kind === "coins" ? gift.n : 0), owned: own };
}

// lịch quà cả tuần để hiện trên tấm quà: [{ weekday, kind, n? }]
export const weekPlan = () => [...COINS.map((n, i) => ({ weekday: i, kind: "coins", n })), { weekday: WEEK - 1, kind: "item" }];
