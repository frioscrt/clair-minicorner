// Máy gacha thường "Lumi Capsule" trên phố Neon Y2K (lộ trình 8.1, Đợt 8 Clair chốt 07/12). Số là số TẠM chờ Phong chốt (09/12).
// Chỉ là dữ liệu + phép tính, không vẽ, để kiểm bằng máy (song/kiem-gacha-thuong.mjs). Máy đặc biệt Maison Pearl ở song/gacha.js.
//
// Luật:
//   - Máy mở từ cấp CAPSULE_LV (khu Neon Y2K mở ở cấp 5), cả ngày lẫn đêm. Trước đó vé kiếm được cứ để dành.
//   - Vé Viên Nang: TICKET_PRICE xu/vé, mua ở máy, tối đa TICKET_MAX_DAY vé mỗi ngày. Vé tặng (nhiệm vụ, quà 7 ngày, thành tựu) không tính.
//   - Mỗi ngày 1 lượt miễn phí (không cộng dồn qua ngày). Quay thì dùng lượt miễn phí trước, rồi mới tới vé.
//   - Mỗi lượt: món thường ODDS.common% · hiếm ODDS.rare% · rất hiếm ODDS.super%. Bốc từ mọi món trong kho, kể cả món Lina đã có
//     (không lấy đồ giới hạn, kể cả món set; không lấy tóc). Trùng thì số cái món đó +1 (loot.dup, game thêm cái vào tủ). Không bù xu (PR 3 nhuộm đồ, Clair chốt 10/12).
//   - Bảo hiểm: PITY lượt liền không ra hiếm / rất hiếm thì lượt thứ PITY chắc ra (rất hiếm vẫn theo tỉ lệ, còn lại là hiếm).
//
// Ván lưu: capsule = { v: 1, tickets, buyDay, buyN, freeDay, pity, pulls }
import { isLimited } from "./cua-hang.js";

export const TICKET_PRICE = 80, TICKET_MAX_DAY = 2;
export const PITY = 10;
export const ODDS = { common: 70, rare: 25, super: 5 };       // tổng 100
export const CAPSULE_LV = 5;

export const defaultCapsule = () => ({ v: 1, tickets: 0, buyDay: 0, buyN: 0, freeDay: 0, pity: 0, pulls: 0 });
const int = (v, max = 1e9) => (Number.isFinite(+v) ? Math.max(0, Math.min(max, Math.floor(+v))) : 0);
export function cleanCapsule(x) {
  const g = defaultCapsule();
  if (!x || typeof x !== "object") return g;
  g.tickets = int(x.tickets, 999); g.buyDay = int(x.buyDay); g.buyN = int(x.buyN, TICKET_MAX_DAY);
  g.freeDay = int(x.freeDay); g.pity = int(x.pity, PITY - 1); g.pulls = int(x.pulls);
  return g;
}
export const capsuleUsed = (g) => !!g && (g.tickets > 0 || g.pulls > 0 || g.freeDay > 0 || g.buyDay > 0);

// tặng vé (nhiệm vụ ngày, quà chuỗi 7 ngày, thành tựu, truyện Chương 5)
export const giveTickets = (g, n = 1) => ({ ...g, tickets: Math.min(999, g.tickets + int(n)) });

// ---------- mở máy ----------
export const isOpen = (lv) => lv >= CAPSULE_LV;
export const freeLeft = (g, day, lv) => (isOpen(lv) && g.freeDay !== day ? 1 : 0);
// số lượt quay được ngay lúc này (lượt miễn phí + vé)
export const spinsLeft = (g, day, lv) => (isOpen(lv) ? freeLeft(g, day, lv) + g.tickets : 0);

// ---------- vé ----------
export const boughtToday = (g, day) => (g.buyDay === day ? g.buyN : 0);
export const canBuy = (g, day) => TICKET_MAX_DAY - boughtToday(g, day);
// mua n vé: { ok, g, coins, why: "closed" | "limit" | "coins" }
export function buyTickets(g, day, lv, n, coins) {
  n = int(n); if (n < 1) return { ok: false, g, coins, why: "limit" };
  if (!isOpen(lv)) return { ok: false, g, coins, why: "closed" };
  if (canBuy(g, day) < n) return { ok: false, g, coins, why: "limit" };
  if (coins < n * TICKET_PRICE) return { ok: false, g, coins, why: "coins" };
  return { ok: true, g: { ...g, tickets: g.tickets + n, buyDay: day, buyN: boughtToday(g, day) + n }, coins: coins - n * TICKET_PRICE };
}

// ---------- quay ----------
// món trong kho máy thường có thể ra (rarity: "common" | "rare" | "super"), kể cả món đã có
export const allPool = (catalog, rarity) => catalog.filter((c) => c.rarity === rarity && c.slot !== "hair" && !isLimited(c));
// trong đó, món Lina chưa có (máy chạy thử dùng để biết khi nào gom đủ)
export const pool = (owned, catalog, rarity) => allPool(catalog, rarity).filter((c) => !owned.has(c.code));
export const pityLeft = (g) => PITY - g.pity;   // còn bao nhiêu lượt nữa thì chắc ra hiếm (1 = lượt tới chắc ra)
// một lượt (rnd: hàm số ngẫu nhiên 0..1, để máy kiểm thay được).
// Trả { ok, why?, g, owned, coins, loot }  · why: "closed" | "ticket"
// loot: { rarity, code, free, pity, dup } · dup = món đã có (game thêm 1 cái vào tủ, song/nhuom.js addCopy)
export function pull(g, t, lv, owned, coins, catalog, rnd = Math.random) {
  if (!isOpen(lv)) return { ok: false, why: "closed", g, owned, coins };
  const free = freeLeft(g, t.day, lv) > 0;
  if (!free && g.tickets < 1) return { ok: false, why: "ticket", g, owned, coins };
  const sure = g.pity + 1 >= PITY, x = rnd() * 100;
  let rarity = x < ODDS.super ? "super" : x < ODDS.super + ODDS.rare ? "rare" : "common";
  const pity = sure && rarity === "common";
  if (pity) rarity = "rare";
  const ng = { ...g, pulls: g.pulls + 1, pity: rarity === "common" ? g.pity + 1 : 0 };
  if (free) ng.freeDay = t.day; else ng.tickets = g.tickets - 1;
  const own = new Set(owned), p = allPool(catalog, rarity), it = p[Math.floor(rnd() * p.length)];
  const loot = { rarity, code: it.code, free, pity, dup: own.has(it.code) };
  own.add(it.code);
  return { ok: true, g: ng, owned: own, coins, loot };
}
// quay n lượt liền (dừng khi hết lượt): { g, owned, coins, loots, why? }
export function pullMany(g, t, lv, owned, coins, catalog, n, rnd = Math.random) {
  const loots = []; let why;
  for (let i = 0; i < n; i++) {
    const r = pull(g, t, lv, owned, coins, catalog, rnd);
    if (!r.ok) { why = r.why; break; }
    ({ g, owned, coins } = r); loots.push(r.loot);
  }
  return { g, owned, coins, loots, why };
}
