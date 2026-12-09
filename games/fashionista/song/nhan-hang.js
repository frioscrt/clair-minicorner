// Đợt 3 phiên 3.6b: hộp quà nhãn hàng ở tủ gửi đồ sảnh Glassway (phố Glass Office). Chỉ là phép tính, kiểm bằng máy (song/kiem-gio.mjs).
// Clair chọn 06/12 "nhãn hàng nhờ đăng bài": Fubuki (PR nhãn hàng) nhắn tin chuyển lời một nhãn hàng nhờ Lina đăng bài mặc
// ít nhất 2 món style của nhãn; đăng đạt thì sáng hôm sau có hộp quà ở tủ gửi đồ, chạm để mở ra món.
// Số liệu (số nhãn, tần suất, hạn, tỉ lệ quà) là số tạm của Claude, chờ Clair. Tên nhãn cũng là tên tạm.
// Ván lưu: brand = { ask: { b, day, done } | null, box: { b, day } | null, n } (chỉ ghi khi đã có lời nhờ đầu tiên).
//   ask.b = số thứ tự nhãn trong BRANDS, ask.day = ngày nhận lời nhờ, ask.done = ngày đăng đạt (0 = chưa)
//   box.day = ngày hộp có ở tủ (sáng hôm sau ngày đăng đạt), n = số hộp đã mở.
import { isLimited } from "./cua-hang.js";

export const BRAND_LV = 4;      // khu Glass Office mở ở cấp 4
export const ASK_NEED = 2;      // số món style của nhãn phải mặc khi đăng
export const ASK_DAYS = 2;      // lời nhờ còn hạn hôm nhận và hôm sau
export const ASK_EVERY = 3;     // lời nhờ mới cách lời nhờ trước 3 ngày (có một ngày nghỉ giữa hai lời nhờ)
// thêm ở cuối để lời nhờ của ván cũ không đổi nhãn
export const BRANDS = [
  { id: "linea", name: "Linea", style: "office" },
  { id: "sugarloop", name: "Sugar Pop", style: "cute" },
  { id: "pearl", name: "Maison Pearl", style: "elegant" },
  { id: "boltlab", name: "Spority", style: "sporty" },
  { id: "asphalt", name: "Ne.On", style: "street" },
];
// quà trong hộp (tổng 100): món thường, hiếm, rất hiếm của style nhãn, chưa có, không giới hạn, không tóc
export const BOX_ODDS = { common: 45, rare: 40, super: 15 };
export const BOX_FALLBACK = 150;   // đã có hết đồ style đó (cả ba độ hiếm) thì bù xu
const RAR = ["common", "rare", "super"];

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const int = (v) => Math.max(0, Math.floor(+v || 0));
const okB = (b) => Number.isInteger(+b) && +b >= 0 && +b < BRANDS.length;

export const defaultBrand = () => ({ ask: null, box: null, n: 0 });
export function cleanBrand(s) {
  const out = defaultBrand();
  if (!s || typeof s !== "object") return out;
  if (s.ask && okB(s.ask.b) && int(s.ask.day)) out.ask = { b: +s.ask.b, day: int(s.ask.day), done: int(s.ask.done) };
  if (s.box && okB(s.box.b) && int(s.box.day)) out.box = { b: +s.box.b, day: int(s.box.day) };
  out.n = int(s.n);
  return out;
}
export const brandUsed = (s) => !!(s && (s.ask || s.box || s.n));

// nhãn của lời nhờ ngày `day`: cố định theo ngày, không trùng nhãn lời nhờ trước
// skip: các nhãn không gửi lời nhờ nữa (C4.3 Đoạn 7 nhánh C: Maison Pearl, số 2)
export const PEARL = BRANDS.findIndex((b) => b.id === "pearl");
export const NEON_BRAND = BRANDS.findIndex((b) => b.id === "asphalt");   // Ne.On (id cũ asphalt): Chương 5 nhánh C thôi nhờ
export function brandFor(day, prev = -1, skip = []) {
  const r = rng(day * 7349 + 113);
  const pool = BRANDS.map((_, i) => i).filter((i) => i !== prev && !skip.includes(i));
  return pool[Math.floor(r() * pool.length)];
}
// sáng nay có lời nhờ mới không: tới cấp 4, đã có số Fubuki, hộp trước đã mở, cách lời nhờ trước đủ ASK_EVERY ngày
export const askDue = (s, day, lv, met) => lv >= BRAND_LV && !!met && !s.box && (!s.ask || day >= s.ask.day + ASK_EVERY);
export function newAsk(s, day, skip = []) { const b = brandFor(day, s.ask ? s.ask.b : -1, skip); return { ...s, ask: { b, day, done: 0 } }; }
// lời nhờ còn hạn (chưa đạt, chưa quá ngày)
export const askOpen = (s, day) => !!s.ask && !s.ask.done && day >= s.ask.day && day < s.ask.day + ASK_DAYS;
// số món đang mặc hợp style nhãn (items: món đang mặc theo kho, bỏ tóc)
export const brandHits = (b, items) => items.filter((it) => it.slot !== "hair" && it.styles.includes(BRANDS[b].style)).length;
// sau khi Lina đăng bài ngày `day`: đạt thì ghi done và hẹn hộp sáng mai. Trả { ok, s } (ok false thì s giữ nguyên)
export function afterPost(s, day, items) {
  if (!askOpen(s, day) || brandHits(s.ask.b, items) < ASK_NEED) return { ok: false, s };
  return { ok: true, s: { ...s, ask: { ...s.ask, done: day }, box: { b: s.ask.b, day: day + 1 } } };
}
export const boxReady = (s, day) => !!s.box && day >= s.box.day;

// quà trong hộp: { kind: "item", code, rarity } hoặc { kind: "coins", n }. Cố định theo ngày hộp, nhãn và đồ đang có.
export function boxLoot(box, owned, catalog) {
  const r = rng(box.day * 40961 + box.b * 977 + 5), x = r() * 100, { common, rare } = BOX_ODDS;
  const want = x < common ? 0 : x < common + rare ? 1 : 2, style = BRANDS[box.b].style, pick = r();
  // style ít đồ rất hiếm (office, cute, sporty chưa có món nào) thì hạ xuống hiếm, rồi thường
  for (let i = want; i >= 0; i--) {
    const rarity = RAR[i], pool = catalog.filter((c) => c.rarity === rarity && c.slot !== "hair" && c.styles.includes(style) && !isLimited(c) && !owned.has(c.code));
    if (pool.length) return { kind: "item", code: pool[Math.floor(pick * pool.length)].code, rarity };
  }
  return { kind: "coins", n: BOX_FALLBACK };
}
// mở hộp: trả { ok, why?, loot, s, coins, owned } mới (không sửa cái cũ)
export function openBox(s, day, coins, owned, catalog) {
  if (!boxReady(s, day)) return { ok: false, why: s.box ? "early" : "none" };
  const loot = boxLoot(s.box, owned, catalog), own = new Set(owned);
  if (loot.kind === "item") own.add(loot.code);
  return { ok: true, loot, b: s.box.b, s: { ...s, box: null, n: s.n + 1 }, coins: (coins || 0) + (loot.kind === "coins" ? loot.n : 0), owned: own };
}
