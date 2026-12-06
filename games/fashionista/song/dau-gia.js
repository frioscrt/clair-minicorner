// Phiên 3.4b: nhà đấu giá AUCTION ở Vintage Market. Chỉ là dữ liệu và phép tính, không vẽ gì, để kiểm bằng máy (song/kiem-gio.mjs).
// Luật (Clair chọn kiểu "1 món mỗi phiên" 06/12; số liệu Claude đặt tạm):
// · Nhà mở 14:00–18:00; phiên đấu 15:00–17:00, mỗi ngày một phiên, một món. Lina tới bục là vào phiên (mỗi ngày một lần).
// · Món của ngày: đồ hiếm hoặc rất hiếm Lina chưa có, không phải đồ giới hạn, không phải tóc; ưu tiên đồ vintage.
//   Rất hiếm có từ cấp 2 (sớm hơn tủ kính tiệm, cấp 3), khoảng 1 ngày trong 3. Món cố định theo ngày (mở lại ván không đổi).
// · Giá khởi điểm khoảng nửa giá tiệm (hiếm 60, rất hiếm 180). Hai khách NPC, mỗi người một trần giá ẩn (cố định theo ngày),
//   trần nằm quanh giá tiệm: hiếm 75–150, rất hiếm 220–420.
// · Mở màn: người điều khiển hô giá khởi điểm, khách thứ nhất giơ bảng. Tới lượt Lina: +10% / +25% (làm tròn lên bội 5) / Bỏ.
//   Lina trả giá thì từng khách còn lại lần lượt: trần của khách ≥ giá kế tiếp (+10%) thì trả theo, không thì lắc đầu, rời phiên.
//   Không ai trả theo thì Lina thắng ở giá của mình. Lina bỏ thì khách trần cao hơn mua được. Thua không mất gì.
//   Lina chỉ trả được giá không quá số xu đang có.
// · Thắng: trừ xu, món vào tủ đồ. Ván: auction = { day: ngày đã đấu gần nhất, won: [mã món đã mua ở đấu giá], hazel: đã đi cùng Hazel lần đầu }.
import { isLimited } from "./cua-hang.js";

export const AU_OPEN = 14 * 60, AU_CLOSE = 18 * 60, AU_START = 15 * 60, AU_END = 17 * 60;
const dm = (min) => ((min % 1440) + 1440) % 1440;
export const isOpenAU = (min) => { const m = dm(min); return m >= AU_OPEN && m < AU_CLOSE; };
export const isSessionAU = (min) => { const m = dm(min); return m >= AU_START && m < AU_END; };
export const START = { rare: 60, super: 180 };
export const CEIL = { rare: [75, 150], super: [220, 420] };
export const SUPER_LV = 2, SUPER_ODDS = 1 / 3;
// hai khách quen của nhà đấu giá (tên Claude đặt tạm, Clair đổi được)
export const BIDDERS = [
  { id: "finch", name: "Miss Finch" },
  { id: "plum", name: "Lady Plum" },
];
export const defaultAuction = () => ({ day: 0, won: [], hazel: false });
export function cleanAuction(a) {
  const out = defaultAuction();
  if (!a || typeof a !== "object") return out;
  out.day = Math.max(0, Math.floor(+a.day || 0));
  out.won = Array.isArray(a.won) ? [...new Set(a.won.filter((c) => typeof c === "string"))] : [];
  out.hazel = !!a.hazel;
  return out;
}
export const auctionToday = (a, t) => a.day === t.day;

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// món của ngày: { code, rarity, start, ceil: [trần khách 1, trần khách 2] } hoặc null (hết món để bán)
export function lotFor(day, owned, catalog, linaLv = 1) {
  const r = rng(day * 48271 + 977);
  const wantSuper = linaLv >= SUPER_LV && r() < SUPER_ODDS;
  const ok = (c) => !isLimited(c) && c.slot !== "hair" && !owned.has(c.code) && (c.rarity === "rare" || c.rarity === "super");
  const all = catalog.filter(ok), rar = wantSuper ? "super" : "rare";
  let pool = all.filter((c) => c.rarity === rar && c.styles.includes("vintage"));
  if (!pool.length) pool = all.filter((c) => c.rarity === rar);
  if (!pool.length) pool = all.filter((c) => c.styles.includes("vintage"));
  if (!pool.length) pool = all;
  if (!pool.length) return null;
  pool.sort((a, b) => (a.code < b.code ? -1 : 1));
  const it = pool[Math.floor(r() * pool.length)], [lo, hi] = CEIL[it.rarity];
  const ceil = BIDDERS.map(() => Math.round((lo + r() * (hi - lo)) / 5) * 5);
  return { code: it.code, rarity: it.rarity, start: START[it.rarity], ceil };
}

export const raise = (p, pct) => Math.ceil((p * (100 + pct)) / 500) * 5;   // tính bằng số nguyên cho khỏi lệch (200 × 1.1)
// trạng thái một phiên: { lot, price, lead ("lina" | id khách), last (khách vừa trả gần nhất, lượt sau tới người kia trước), in: [id khách còn trong phiên], done, winner, log: [{ who, act, price }] }
// act: "open" (hô giá) | "bid" | "out" (bỏ) | "sold"
export function startAuction(lot) {
  const first = BIDDERS[0].id;
  return { lot, price: lot.start, lead: first, last: first, in: BIDDERS.map((b) => b.id), done: false, winner: null,
    log: [{ who: "host", act: "open", price: lot.start }, { who: first, act: "bid", price: lot.start }] };
}
const ceilOf = (s, id) => s.lot.ceil[BIDDERS.findIndex((b) => b.id === id)];
// khách còn lại tự đấu với nhau khi Lina đã bỏ: người trần cao hơn mua ở giá vừa đủ vượt trần người kia
function settleBidders(s, log) {
  let price = s.price, lead = s.lead, ins = s.in.filter((id) => ceilOf(s, id) >= price || id === lead);
  for (;;) {
    const next = raise(price, 10), rivals = ins.filter((id) => id !== lead && ceilOf(s, id) >= next);
    if (!rivals.length) break;
    lead = rivals[0]; price = next; log.push({ who: lead, act: "bid", price });
  }
  for (const id of ins) if (id !== lead) log.push({ who: id, act: "out", price });
  log.push({ who: "host", act: "sold", price, to: lead });
  return { ...s, price, lead, in: [lead], done: true, winner: lead, log };
}
// Lina ra giá: pct = 10 | 25, hoặc 0 = bỏ. coins: số xu Lina có. Trả về { ok, why?, state }
export function linaBid(s, pct, coins) {
  if (s.done) return { ok: false, why: "done", state: s };
  if (s.lead === "lina") return { ok: false, why: "leading", state: s };
  const log = [...s.log];
  if (!pct) { log.push({ who: "lina", act: "out", price: s.price }); return { ok: true, state: settleBidders({ ...s, in: s.in.filter((x) => x !== "lina") }, log) }; }
  const price = raise(s.price, pct);
  if (price > coins) return { ok: false, why: "coins", state: s };
  log.push({ who: "lina", act: "bid", price });
  let st = { ...s, price, lead: "lina" };
  // khách còn lại lần lượt: đủ trần thì trả +10%, không thì rời phiên
  const ins = [], order = [...s.in].sort((a, b) => (a === s.last) - (b === s.last));
  for (const id of order) {
    if (st.lead !== "lina") { ins.push(id); continue; }      // đã có khách trả theo: người sau chờ lượt tới
    const next = raise(st.price, 10);
    if (ceilOf(s, id) >= next) { st = { ...st, price: next, lead: id, last: id }; log.push({ who: id, act: "bid", price: next }); ins.push(id); }
    else log.push({ who: id, act: "out", price: st.price });
  }
  st = { ...st, in: ins, log };
  if (st.lead === "lina") { log.push({ who: "host", act: "sold", price: st.price, to: "lina" }); st = { ...st, done: true, winner: "lina" }; }
  return { ok: true, state: st };
}
// giá Lina sẽ trả nếu bấm +pct (để hiện trên bảng số)
export const nextPrice = (s, pct) => raise(s.price, pct);
// phiên xong: trả { auction, coins, owned, won (bool) }
export function finishAuction(auction, s, t, coins, owned) {
  const won = s.winner === "lina", a = { ...auction, day: t.day, won: won ? [...auction.won, s.lot.code] : auction.won };
  if (!won) return { auction: a, coins, owned, won };
  const o = new Set(owned); o.add(s.lot.code);
  return { auction: a, coins: coins - s.price, owned: o, won };
}
