// Cửa hàng quần áo trên phố (Mốc 3 cuộc sống). Chỉ là phép tính, để kiểm bằng máy (song/kiem-gio.mjs).
// Clair chốt 06/12: mỗi ngày trong game kệ có 8 món theo một style (mỗi ngày một style khác), gồm
// 1 món hiếm hoặc rất hiếm, 1 món hiếm, 6 món thường. Món đã có vẫn có thể lên kệ (hiện "Đã có", không mua lại).
// Đồ giới hạn (fantasy, theo mùa, Halloween) KHÔNG bán ở tiệm: để dành cho sự kiện, thi đấu, cơ chế đặc biệt.
// Kệ của ngày lưu vào ván (shop: { day, style, codes }) ngay lần đầu mở tiệm trong ngày.
// Giá theo độ hiếm. Tiệm mở 9:00–21:00.

export const PRICE = { common: 40, rare: 120, super: 360 };
export const SHELF = 8;
export const SUPER_CHANCE = 0.3;                 // ô "hiếm hoặc rất hiếm" ra rất hiếm khoảng 30% số ngày (nếu style có)
export const OPEN = 8 * 60, CLOSE = 21 * 60;   // 07/12 Chapter 1: mở 8:00 (trước 9:00), số tạm Clair sửa được
export const SHOP_STYLES = ["casual", "cute", "vintage", "y2k", "office", "boho", "elegant", "sporty", "street", "gothic", "virtual"];   // 11/12 phong cách phiên 2: đủ đồ thường bán (gothic 8, virtual 10)
export const isLimited = (c) => (c.styles || []).some((s) => s === "fantasy" || s === "seasonal") || (c.themes || []).includes("halloween");

export const priceOf = (it) => PRICE[it && it.rarity] ?? PRICE.common;
export const isOpen = (min) => { const m = ((min % 1440) + 1440) % 1440; return m >= OPEN && m < CLOSE; };

// số ngẫu nhiên cố định theo ngày (khác quà Chủ nhật nhờ số riêng)
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle(list, r) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// style cả tuần (ngày 1 là thứ Hai): xáo các style, trong tuần không trùng, sang tuần mới không trùng ngày cuối tuần trước
function weekStyles(week) {
  const out = shuffle(SHOP_STYLES, rng(week * 104729 + 7)).slice(0, 7);
  if (week > 0) {
    const prev = weekStyles(week - 1)[6];
    if (out[0] === prev) [out[0], out[1]] = [out[1], out[0]];
  }
  return out;
}
export const styleFor = (day) => weekStyles(Math.floor((Math.max(1, day) - 1) / 7))[(Math.max(1, day) - 1) % 7];

// kệ của ngày `day`: { style, codes }. Thiếu món đúng độ hiếm trong style thì lấy độ hiếm khác trong style,
// style ít hơn 8 món thì lấy thêm món ngoài style. Không xét đồ đã có (Clair: kệ có cả đồ đã có).
export function stockFor(day, catalog) {
  const r = rng(day * 7919 + 101), style = styleFor(day), sell = catalog.filter((c) => !isLimited(c));
  const inStyle = shuffle(sell.filter((c) => (c.styles || []).includes(style)), r);
  const out = [];
  const take = (pool, rar) => { const c = pool.find((x) => (!rar || x.rarity === rar) && !out.includes(x.code)); if (c) out.push(c.code); return !!c; };
  const wantSuper = r() < SUPER_CHANCE;
  if (!(wantSuper && take(inStyle, "super"))) take(inStyle, "rare") || take(inStyle, "super");
  take(inStyle, "rare");
  while (out.length < SHELF && take(inStyle, "common"));
  while (out.length < SHELF && take(inStyle, null));
  const rest = shuffle(sell, r);
  while (out.length < SHELF && take(rest, "common"));
  while (out.length < SHELF && take(rest, null));
  // thứ tự trên kệ: thường trước, hiếm sau, rất hiếm cuối
  const rank = { common: 0, rare: 1, super: 2 }, rar = Object.fromEntries(catalog.map((c) => [c.code, c.rarity]));
  return { style, codes: out.sort((a, b) => (rank[rar[a]] ?? 0) - (rank[rar[b]] ?? 0)) };
}

// kệ hôm nay: dùng kệ đã lưu nếu cùng ngày, không thì xếp kệ mới
export function shelfToday(day, saved, catalog) {
  const ok = new Set(catalog.filter((c) => !isLimited(c)).map((c) => c.code));
  if (saved && saved.day === day && Array.isArray(saved.codes) && SHOP_STYLES.includes(saved.style)) return { day, style: saved.style, codes: saved.codes.filter((c) => ok.has(c)) };
  return { day, ...stockFor(day, catalog) };
}

// mua một món: trả về { ok, coins, owned, why }; why = "owned" | "coins" | "gone" khi không mua được
export function buy(code, coins, owned, catalog) {
  const it = catalog.find((c) => c.code === code);
  if (!it) return { ok: false, coins, owned, why: "gone" };
  if (owned.has(code)) return { ok: false, coins, owned, why: "owned" };
  const p = priceOf(it);
  if (coins < p) return { ok: false, coins, owned, why: "coins" };
  const o = new Set(owned); o.add(code);
  return { ok: true, coins: coins - p, owned: o };
}
