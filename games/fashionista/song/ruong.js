// Đợt 3 phiên 3.5b: rương ẩn trên bãi Boho Beach. Chỉ là phép tính, để kiểm bằng máy (song/kiem-gio.mjs); hình ở song/ruong-ve.js.
// Clair chọn 06/12 "dò rương trên bãi": mỗi ngày một rương vùi ở một chỗ ngẫu nhiên trên bãi (cố định theo ngày),
// cát lấp lánh gợi ý chỗ, chạm vào để Lina đào. Mỗi ngày đào được một lần.
// Số liệu (tỉ lệ, số xu) là số tạm của Claude, chờ Clair.
// Ván lưu: chest = { day: ngày đào gần nhất } (chỉ ghi khi đã từng đào).
import { isLimited } from "./cua-hang.js";

export const CHEST_LV = 3;                  // bãi mở ở cấp 3 (cùng lúc khu Boho Beach)
export const CHEST_X0 = 130, CHEST_X1 = 1290;   // khoảng bãi có thể vùi rương (bỏ đoạn đầu phố ngay chỗ đi bản đồ sang)
export const CHEST_REACH = 18;               // chạm cách chỗ vùi tối đa bấy nhiêu điểm thì tính là trúng
export const NEAR = 130;                     // Lina đứng gần hơn thế thì cát lấp lánh mạnh hơn (gợi ý "nóng")
// tỉ lệ (tổng 100): xu, món boho thường, món boho hiếm, món boho rất hiếm
export const CHEST_ODDS = { coins: 45, common: 35, rare: 15, super: 5 };
export const CHEST_COINS = [40, 100];        // xu: từ 40 tới 100, bội 10
export const CHEST_FALLBACK = 120;           // ra món mà đã có hết món boho loại đó thì bù xu

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// chỗ vùi rương của ngày `day` (x trên phố Boho Beach)
export const chestX = (day) => Math.round(CHEST_X0 + rng(day * 69069 + 4241)() * (CHEST_X1 - CHEST_X0));
export const defaultChest = () => ({ day: 0 });
export const cleanChest = (c) => ({ day: Math.max(0, Math.floor(+(c && c.day) || 0)) });
export const dugToday = (chest, day) => !!chest && chest.day === day;
export const chestOpen = (linaLv) => linaLv >= CHEST_LV;
// chạm (x thế giới) có trúng chỗ vùi không
export const hitsChest = (x, day) => Math.abs(x - chestX(day)) <= CHEST_REACH;

// món boho chưa có, không phải đồ giới hạn, không phải tóc
const pool = (owned, catalog, rarity) => catalog.filter((c) => c.rarity === rarity && c.slot !== "hair" && c.styles.includes("boho") && !isLimited(c) && !owned.has(c.code));

// quà trong rương ngày `day`: { kind: "coins", n } hoặc { kind: "item", code, rarity }. Cố định theo ngày và đồ đang có.
export function chestLoot(day, owned, catalog) {
  const r = rng(day * 40503 + 2711), x = r() * 100;
  const { coins, common, rare } = CHEST_ODDS;
  const kind = x < coins ? "coins" : x < coins + common ? "common" : x < coins + common + rare ? "rare" : "super";
  if (kind === "coins") { const [a, b] = CHEST_COINS; return { kind: "coins", n: a + 10 * Math.floor(r() * ((b - a) / 10 + 1)) }; }
  const p = pool(owned, catalog, kind);
  if (!p.length) return { kind: "coins", n: CHEST_FALLBACK };
  return { kind: "item", code: p[Math.floor(r() * p.length)].code, rarity: kind };
}

// đào rương: trả về { ok, why?, loot, chest, coins, owned } mới (không sửa cái cũ)
export function digChest(chest, day, linaLv, coins, owned, catalog) {
  if (!chestOpen(linaLv)) return { ok: false, why: "locked" };
  if (dugToday(chest, day)) return { ok: false, why: "dug" };
  const loot = chestLoot(day, owned, catalog), own = new Set(owned);
  if (loot.kind === "item") own.add(loot.code);
  return { ok: true, loot, chest: { day }, coins: (coins || 0) + (loot.kind === "coins" ? loot.n : 0), owned: own };
}
