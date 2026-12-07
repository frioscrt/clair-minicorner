// Đợt 3 phiên 3.7b: sự kiện đêm ở sân khấu TONIGHT trên phố Neon Y2K. Chỉ là phép tính, kiểm bằng máy (song/kiem-gio.mjs).
// Clair chọn 07/12 "diễn đêm theo chủ đề": vài đêm mỗi tuần sân khấu mở 20–23h với một chủ đề; Lina mặc đủ SHOW_NEED món
// hợp chủ đề rồi chạm sân khấu để lên diễn, nhận 1 món đồ giới hạn. Mỗi đêm diễn được một lần.
// Số liệu (đêm nào, giờ, chủ đề, số món, follower) là số tạm của Claude, chờ Clair.
// Ván lưu: night = { day: đêm diễn gần nhất } (chỉ ghi khi đã từng diễn).
import { isLimited } from "./cua-hang.js";
import { dateOf } from "./lich.js";

export const SHOW_LV = 5;                         // phố Neon mở ở cấp 5
export const SHOW_DAYS = [2, 4, 5];               // thứ Tư, thứ Sáu, thứ Bảy (weekday 0 = thứ Hai)
export const SHOW_FROM = 20 * 60, SHOW_TO = 23 * 60;
export const SHOW_THEMES = ["party", "concert", "date", "holiday"];   // chủ đề hợp ban đêm (đề có sẵn trong the.js)
export const SHOW_NEED = 2;                       // số món đang mặc hợp chủ đề (không tính tóc)
export const SHOW_FANS = 150;
export const SHOW_FALLBACK = 150;                 // có hết đồ giới hạn rồi thì bù xu

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const defaultNight = () => ({ day: 0 });
export const cleanNight = (n) => ({ day: Math.max(0, Math.floor(+(n && n.day) || 0)) });
export const isShowDay = (day) => SHOW_DAYS.includes(dateOf(day).weekday);
// chủ đề đêm diễn `day` (null nếu không phải đêm diễn). Hai đêm diễn liền nhau không trùng chủ đề.
export function showTheme(day) {
  if (!isShowDay(day)) return null;
  let prev = day - 1; while (prev > 0 && !isShowDay(prev)) prev--;
  const pick = (d) => SHOW_THEMES[Math.floor(rng(d * 7349 + 811)() * SHOW_THEMES.length)];
  let th = pick(day);
  if (prev > 0 && th === showTheme(prev)) th = SHOW_THEMES[(SHOW_THEMES.indexOf(th) + 1) % SHOW_THEMES.length];
  return th;
}
// đêm diễn sắp tới (kể cả hôm nay), để Lina báo khi chạm sân khấu ngày thường
export function nextShow(day) { let d = day; while (!isShowDay(d)) d++; return d; }
export const showLive = (day, min) => isShowDay(day) && min >= SHOW_FROM && min < SHOW_TO;
export const doneTonight = (night, day) => !!night && night.day === day;

// số món đang mặc hợp chủ đề (look: { slot: { id } }); không tính tóc
export function matchCount(look, theme, catalog) {
  let n = 0;
  for (const [slot, v] of Object.entries(look || {})) {
    if (slot === "hair" || !v || !v.id) continue;
    const c = catalog.find((x) => x.slot === slot && x.id === v.id);
    if (c && (c.themes || []).includes(theme)) n++;
  }
  return n;
}

// quà: món giới hạn chưa có (không tóc), ưu tiên món hợp chủ đề đêm đó; cố định theo ngày. Hết thì bù xu.
export function showPrize(day, theme, owned, catalog) {
  const all = catalog.filter((c) => isLimited(c) && c.slot !== "hair" && !owned.has(c.code));
  if (!all.length) return { kind: "coins", n: SHOW_FALLBACK };
  const fit = all.filter((c) => (c.themes || []).includes(theme)), from = fit.length ? fit : all;
  return { kind: "item", code: from[Math.floor(rng(day * 2459 + 97)() * from.length)].code };
}

// chạm sân khấu: { ok, why?, n (số món hợp), theme, night, prize, coins, owned }
// why: "lv" (chưa cấp 5) · "noShow" (hôm nay không có đêm diễn) · "early"/"late" (ngoài giờ) · "done" (đêm nay diễn rồi) · "few" (chưa đủ món)
export function perform(night, day, min, linaLv, look, coins, owned, catalog) {
  const theme = showTheme(day), n = theme ? matchCount(look, theme, catalog) : 0;
  const no = (why) => ({ ok: false, why, theme, n });
  if (linaLv < SHOW_LV) return no("lv");
  if (!theme) return no("noShow");
  if (min < SHOW_FROM) return no("early");
  if (min >= SHOW_TO) return no("late");
  if (doneTonight(night, day)) return no("done");
  if (n < SHOW_NEED) return no("few");
  const prize = showPrize(day, theme, owned, catalog);
  const own2 = new Set(owned); if (prize.kind === "item") own2.add(prize.code);
  return { ok: true, theme, n, night: { day }, prize, coins: coins + (prize.kind === "coins" ? prize.n : 0), owned: own2 };
}
