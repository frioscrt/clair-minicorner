// 5.4 NPC nhờ mua giùm (Clair chốt 08/12: nhịp A, kiểu A). Chỉ dữ liệu + phép tính, không vẽ (máy kiểm song/kiem-nho-mua.mjs).
//
// - Mở sau Chapter 1. Cách FAVOR_EVERY ngày có một lời nhờ (tính từ ngày lời nhờ trước), tách riêng khỏi 2 việc ngày.
// - Sáng hôm đó một người Lina đã quen nhắn tin nhờ mua một món bỏ túi được (đồ quán Mira; đồ quầy nước ép Coral khi đã mở).
//   Không ai nhờ mua đồ ở chính tiệm của mình (Mira không nhờ đồ quán, Coral không nhờ đồ quầy).
// - Hai kiểu: mua cho chính người nhờ, hoặc "mua rồi đưa cho người khác" (lấy từ cặp thân ghi sẵn ở song/doi-song-npc.js,
//   ví dụ Willow nhờ mua bánh mang cho Coral). Kiểu đưa người khác thì món là món người nhận thích.
// - Hạn: hôm nhận + hôm sau (FAVOR_DAYS). Bỏ qua không phạt, sáng hôm sau hết hạn người nhờ nhắn "thôi không sao".
// - Đưa đồ: chạm người nhận → "Đưa … cho … nha?". Thưởng: người nhận +60 điểm thân (món họ thích +80); kiểu đưa người khác thì
//   người nhờ cũng +60; người nhờ trả lại tiền món (giá gốc); +20 follower. Số TẠM chờ Clair duyệt.
//
// Ván lưu: favor = { ask: { from, to, item, day, ok, done, miss } | null, n } (chỉ ghi khi đã có lời nhờ đầu tiên).
//   ok = Lina đã nhắn nhận (chỉ để hiện tin, không bắt buộc mới đưa được) · done = ngày đưa xong (0 = chưa) · miss = đã nhắn "thôi không sao"
//   n = số lời nhờ đã làm xong.
import { MENU, JUICE_IDS } from "./mon-quan.js";
import { NPCS } from "./npc.js";
import { TASTE, SHOP_OWNER } from "./than.js";
import { RELATIONS } from "./doi-song-npc.js";
import { PEOPLE } from "./dien-thoai.js";

export const FAVOR_EVERY = 2;      // nhịp A: cách 2 ngày một lời nhờ
export const FAVOR_DAYS = 2;       // hạn tới hết ngày mai
export const FAVOR_PTS = 60, FAVOR_LOVE = 80, FAVOR_ASKER = 60, FAVOR_FANS = 20;   // TẠM
export const OTHER_ODDS = 0.4;     // tỉ lệ lời nhờ kiểu "đưa cho người khác" khi có cặp thân hợp

// người nhờ: NPC có trong danh bạ tin nhắn. Người nhận (kiểu đưa người khác): mọi NPC Lina đã gặp.
export const ASKERS = NPCS.map((n) => n.id).filter((id) => PEOPLE.includes(id) && id !== "bella");   // 10/12: Bella không nhờ mua giùm (chưa có câu)
// món nhờ được: đồ quán (bỏ món mùa vì hạn 2 ngày có thể qua mùa mới) + đồ quầy nước ép
const CAFE_IDS = Object.keys(MENU).filter((id) => MENU[id].group === "old" || MENU[id].group === "new");
export const barOf = (item) => (JUICE_IDS.includes(item) ? "juice" : "cafe");   // xoài: chỉ quầy nước ép bán quanh năm
// đồ ở tiệm của ai (để không nhờ đồ tiệm mình): quán = Mira, quầy = Coral
const ownBar = (id) => (SHOP_OWNER.cafe === id ? "cafe" : SHOP_OWNER.juice === id ? "juice" : null);
export function itemsFor(id, juice) {
  const all = [...CAFE_IDS, ...(juice ? JUICE_IDS : [])];
  return all.filter((it) => barOf(it) !== ownBar(id));
}

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const int = (v) => Math.max(0, Math.floor(+v || 0));
const isNpc = (id) => NPCS.some((n) => n.id === id);
const pickOf = (r, a) => a[Math.floor(r() * a.length) % a.length];

export const defaultFavor = () => ({ ask: null, n: 0 });
export function cleanFavor(s) {
  const out = defaultFavor();
  if (!s || typeof s !== "object") return out;
  const a = s.ask;
  if (a && ASKERS.includes(a.from) && isNpc(a.to) && MENU[a.item] && int(a.day)) out.ask = { from: a.from, to: a.to, item: a.item, day: int(a.day), ok: !!a.ok, done: int(a.done), miss: !!a.miss };
  out.n = int(s.n);
  return out;
}
export const favorUsed = (s) => !!(s && (s.ask || s.n));

// lời nhờ còn hạn: chưa đưa, trong hôm nhận và hôm sau
export const favorOpen = (s, day) => !!s.ask && !s.ask.done && day >= s.ask.day && day < s.ask.day + FAVOR_DAYS;
// sáng nay tới lượt lời nhờ mới chưa (đủ nhịp và không còn lời nhờ đang mở)
export const favorDue = (s, day) => !favorOpen(s, day) && (!s.ask || day >= s.ask.day + FAVOR_EVERY);
// hết hạn mà chưa đưa, chưa nhắn "thôi không sao"
export const favorMissed = (s, day) => !!s.ask && !s.ask.done && !s.ask.miss && day >= s.ask.day + FAVOR_DAYS;

/** Lời nhờ của ngày `day`, cố định theo ngày. ctx = { met: [id đã gặp và khu đã mở], juice: quầy nước ép đã mở, prev: người nhờ lần trước }.
 *  Trả { from, to, item } hoặc null (chưa ai nhờ được). */
export function pickFavor(day, ctx) {
  const met = ctx.met || [], r = rng(day * 9973 + 271);
  let who = ASKERS.filter((id) => met.includes(id));
  if (who.length > 1 && ctx.prev) who = who.filter((id) => id !== ctx.prev);   // không nhờ hai lần liền cùng một người
  if (!who.length) return null;
  const from = pickOf(r, who), roll = r(), roll2 = r();
  // kiểu đưa người khác: bạn thân của người nhờ, đã gặp; món người nhận thích, người nhờ lẫn người nhận đều không bán món đó
  const pals = RELATIONS.filter((x) => x.kind === "friend" && (x.a === from || x.b === from)).map((x) => (x.a === from ? x.b : x.a)).filter((id) => met.includes(id));
  if (pals.length && roll < OTHER_ODDS) {
    const to = pickOf(r, pals), ok = itemsFor(from, ctx.juice).filter((it) => itemsFor(to, ctx.juice).includes(it));
    const love = (TASTE[to]?.love || []).filter((it) => ok.includes(it));
    if (love.length) return { from, to, item: pickOf(r, love) };
  }
  // kiểu mua cho chính người nhờ: 60% món họ thích (nếu nhờ được), còn lại món bất kỳ không phải món họ ghét
  const pool = itemsFor(from, ctx.juice).filter((it) => !(TASTE[from]?.hate || []).includes(it));
  const love = pool.filter((it) => (TASTE[from]?.love || []).includes(it));
  return { from, to: from, item: love.length && roll2 < 0.6 ? pickOf(r, love) : pickOf(r, pool) };
}
export function newFavor(s, day, ctx) {
  const f = pickFavor(day, { ...ctx, prev: s.ask?.from });
  return f ? { ...s, ask: { ...f, day, ok: false, done: 0, miss: false } } : s;
}
// Lina đang đứng nói chuyện với `id` và trong túi có món: có đưa được không (người nhận đúng, còn hạn)
export const canDeliver = (s, day, id, have) => favorOpen(s, day) && s.ask.to === id && have > 0;

/** Đưa đồ: trả { s, to: điểm người nhận, asker: điểm người nhờ (0 nếu cùng người), coins, fans }. Không đưa được thì null. */
export function deliver(s, day, id, have) {
  if (!canDeliver(s, day, id, have)) return null;
  const a = s.ask, love = (TASTE[a.to]?.love || []).includes(a.item);
  return { s: { ...s, ask: { ...a, done: day }, n: s.n + 1 }, to: love ? FAVOR_LOVE : FAVOR_PTS, asker: a.from !== a.to ? FAVOR_ASKER : 0, coins: MENU[a.item].price, fans: FAVOR_FANS, love };
}

// mã tin nhắn: n = số thứ tự món * 32 + số thứ tự người nhận trong NPCS (tin chỉ lưu loại + số)
const ITEM_IDS = Object.keys(MENU);
export const favorCode = (a) => ITEM_IDS.indexOf(a.item) * 32 + NPCS.findIndex((x) => x.id === a.to);
export const favorDecode = (n) => ({ item: ITEM_IDS[Math.floor(n / 32)] || "latte", to: NPCS[n % 32]?.id || "mira" });
