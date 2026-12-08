// L.7 Vườn hoa ở Maple House (Clair chốt 08/12: 9 loại hoa, quên tưới 2 ngày liền thì héo).
// Chỉ dữ liệu + phép tính, không vẽ, để kiểm bằng máy (song/kiem-vuon.mjs). Hình ở song/ve-vuon.js.
//
// - Hạt bán ở Lumi Home (giá xoay gói hạt): mỗi ngày SEEDS_PER_DAY loại hợp mùa. Hạt vào túi đồ (không hỏng), một gói một luống.
// - PLOTS luống trong vườn. Gieo → mỗi ngày tưới một lần → tưới đủ `grow` ngày thì sáng hôm sau nở → hái 2 bông vào túi.
//   Hoa trong túi tươi 3 ngày như món quán (song/tui.js). Hoa đã nở thì không cần tưới, không héo.
// - Quên tưới 2 ngày liền (tính từ lần tưới cuối, hoặc ngày gieo nếu chưa tưới lần nào) thì sáng thứ 3 luống héo, mất hạt; chạm để dọn.
// - Tặng: mỗi NPC thích một loại (FLOWER ở song/doi-song-npc.js). Bán ở giá hạt Lumi Home, mỗi bông ~0,75 giá hạt.
// Mọi số, mùa của hoa đều TẠM chờ Clair duyệt.
//
// Ván lưu: garden = { v: 1, plots: [null | { f, day, n, last }] × PLOTS, willow: đã nhận tin Willow lần đầu có hoa }
//   f = loại hoa, day = ngày gieo, n = số ngày đã tưới, last = ngày tưới gần nhất (0 = chưa tưới).

export const PLOTS = 6;
export const SEEDS_PER_DAY = 3;
export const PICK = 2;          // hái một luống được mấy bông
export const DRY_DAYS = 3;      // hôm nay − ngày chăm cuối ≥ 3 (bỏ 2 ngày liền) thì héo
export const SELL_RATE = 0.75;  // giá bán một bông = giá hạt × 0,75

// grow = số ngày tưới để nở · price = giá một gói hạt · seasons = mùa có bán hạt
export const FLOWERS = {
  tulip:      { grow: 2, price: 25, seasons: ["spring"] },
  rose:       { grow: 3, price: 40, seasons: ["spring", "summer", "autumn", "winter"] },
  sunflower:  { grow: 3, price: 30, seasons: ["summer"] },
  lavender:   { grow: 2, price: 30, seasons: ["summer", "autumn"] },
  cornflower: { grow: 2, price: 25, seasons: ["spring", "summer"] },
  daisy:      { grow: 2, price: 20, seasons: ["spring", "summer", "autumn", "winter"] },
  hibiscus:   { grow: 3, price: 35, seasons: ["summer", "autumn"] },
  lily:       { grow: 3, price: 35, seasons: ["spring", "summer"] },
  orchid:     { grow: 3, price: 40, seasons: ["autumn", "winter"] },
};
export const FLOWER_IDS = Object.keys(FLOWERS);

// mã món trong túi: hoa "fl_tulip", gói hạt "sd_tulip" (tách khỏi mã NPC "rose")
export const flowerItem = (f) => "fl_" + f;
export const seedItem = (f) => "sd_" + f;
export const FLOWER_ITEMS = FLOWER_IDS.map(flowerItem);
export const SEED_ITEMS = FLOWER_IDS.map(seedItem);
export const isFlower = (id) => typeof id === "string" && id.startsWith("fl_") && !!FLOWERS[id.slice(3)];
export const isSeed = (id) => typeof id === "string" && id.startsWith("sd_") && !!FLOWERS[id.slice(3)];
export const flowerOf = (id) => (isFlower(id) || isSeed(id) ? id.slice(3) : null);
export const seedPrice = (f) => FLOWERS[f]?.price ?? 0;
export const sellPrice = (f) => Math.max(1, Math.round(seedPrice(f) * SELL_RATE));

// ---------- ván ----------
export const defaultGarden = () => ({ v: 1, plots: Array(PLOTS).fill(null), willow: false });
const int = (v) => (Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : 0);
export function cleanGarden(x) {
  const out = defaultGarden();
  if (!x || typeof x !== "object") return out;
  out.willow = !!x.willow;
  if (Array.isArray(x.plots)) for (let i = 0; i < PLOTS; i++) {
    const p = x.plots[i];
    if (p && FLOWERS[p.f]) out.plots[i] = { f: p.f, day: int(p.day), n: int(p.n), last: int(p.last) };
  }
  return out;
}

// ---------- kệ hạt ----------
function dayRng(day) { let a = (day * 2246822519 + 97) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// 3 loại hạt hôm nay (cố định theo ngày), chỉ loại có mùa này
export function seedsToday(day, season) {
  const pool = FLOWER_IDS.filter((f) => FLOWERS[f].seasons.includes(season));
  const R = dayRng(day), out = [];
  while (out.length < SEEDS_PER_DAY && pool.length) out.push(pool.splice(Math.floor(R() * pool.length), 1)[0]);
  return out;
}

// ---------- một luống ----------
// ngày tưới đã "ngấm" (không tính lần tưới hôm nay: hoa lớn qua đêm)
const grown = (p, today) => p.n - (p.last === today ? 1 : 0);
export const bloomed = (p, today) => !!p && grown(p, today) >= FLOWERS[p.f].grow;
export const wateredToday = (p, today) => !!p && p.last === today;
// héo: chưa nở, bỏ DRY_DAYS − 1 ngày liền không tưới
export const dead = (p, today) => !!p && !bloomed(p, today) && today - Math.max(p.last, p.day) >= DRY_DAYS;
// trạng thái để vẽ + để chạm: empty | seed | sprout | bud | bloom | dead
export function stageOf(p, today) {
  if (!p) return "empty";
  if (dead(p, today)) return "dead";
  const g = grown(p, today), need = FLOWERS[p.f].grow;
  return g >= need ? "bloom" : g <= 0 ? "seed" : g === need - 1 ? "bud" : "sprout";
}
// còn mấy lần tưới nữa thì nở (tính cả hôm nay nếu chưa tưới)
export const waterLeft = (p, today) => (p ? Math.max(0, FLOWERS[p.f].grow - p.n) : 0);
// ngày cuối còn kịp tưới trước khi héo (để Lina nhắc)
export const dryOn = (p) => Math.max(p.last, p.day) + DRY_DAYS - 1;

const setPlot = (g, i, p) => ({ ...g, plots: g.plots.map((q, k) => (k === i ? p : q)) });

// Gieo hạt f vào luống i (trống). Trả { ok, garden, why } — why = "busy" | "seed"
export function plant(g, i, f, today) {
  if (g.plots[i]) return { ok: false, garden: g, why: "busy" };
  if (!FLOWERS[f]) return { ok: false, garden: g, why: "seed" };
  return { ok: true, garden: setPlot(g, i, { f, day: today, n: 0, last: 0 }) };
}
// Tưới luống i. why = "empty" | "dead" | "bloom" | "done" (hôm nay tưới rồi). bloomNext: sáng mai nở
export function water(g, i, today) {
  const p = g.plots[i];
  if (!p) return { ok: false, garden: g, why: "empty" };
  if (dead(p, today)) return { ok: false, garden: g, why: "dead" };
  if (bloomed(p, today)) return { ok: false, garden: g, why: "bloom" };
  if (p.last === today) return { ok: false, garden: g, why: "done" };
  const q = { ...p, n: p.n + 1, last: today };
  return { ok: true, garden: setPlot(g, i, q), bloomNext: q.n >= FLOWERS[q.f].grow, left: waterLeft(q, today) };
}
// Hái luống đã nở: luống trống lại. Trả { ok, garden, f, n }
export function harvest(g, i, today) {
  const p = g.plots[i];
  if (!bloomed(p, today) || dead(p, today)) return { ok: false, garden: g };
  return { ok: true, garden: setPlot(g, i, null), f: p.f, n: PICK };
}
// Dọn luống héo
export function clear(g, i, today) {
  const p = g.plots[i];
  if (!dead(p, today)) return { ok: false, garden: g };
  return { ok: true, garden: setPlot(g, i, null), f: p.f };
}
// luống còn đang lớn (đã gieo, chưa nở, chưa héo): để bốc nhiệm vụ ngày "Tưới vườn"
export const growing = (g, today) => g.plots.filter((p) => p && !bloomed(p, today) && !dead(p, today)).length;
// luống cần tưới hôm nay
export const thirsty = (g, today) => g.plots.filter((p) => p && !bloomed(p, today) && !dead(p, today) && p.last !== today).length;
// luống hôm nay là ngày cuối còn kịp tưới (mai héo): để sáng nhắc
export const dryingToday = (g, today) => g.plots.filter((p) => p && !bloomed(p, today) && !dead(p, today) && p.last !== today && dryOn(p) === today).length;
