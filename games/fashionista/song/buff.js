// 5.2 Buff trong ngày (08/12): ăn / uống món quán trong túi đồ thì Lina có buff tới lúc đi ngủ.
// Clair chốt 07/12: 4 loại buff (đi nhanh · lục kệ ít tốn giờ · đăng bài thêm follower · nhận được 2 ca làm thêm trong ngày),
// tối đa 2 buff KHÁC loại cùng lúc, hết lúc đi ngủ. Icon theo tờ 27 (song/icon-hud.js: bwalk, bbrowse, bfans, bshift).
// Chỉ dữ liệu + phép tính, không vẽ, để kiểm bằng máy (song/kiem-buff.mjs).
// MỌI con số dưới đây là số TẠM chờ Clair chốt (món nào buff gì, mạnh bao nhiêu).
//
// Ván lưu: buffs = { day: ngày game của các buff, list: ["walk", …], extra: ngày đã làm ca thêm (0 = chưa) }.
// Buff chỉ tính khi day = hôm nay; đi ngủ thì xoá list (song/index.html goSleep).
import { jobById, EARLY } from "./lam-them.js";

export const BUFFS = {
  walk: { walk: 1.4 },     // Lina đi / chạy nhanh hơn 40%
  browse: { dig: 0.5 },    // lục một kệ chỉ mất nửa thời gian (đồng hồ game chạy ít hơn)
  fans: { fans: 1.3 },     // đăng bài được thêm 30% follower
  shift: { shifts: 2 },    // hôm đó làm được 2 ca làm thêm (ca hẹn + 1 ca thêm không cần hẹn)
};
export const BUFF_IDS = Object.keys(BUFFS);
export const MAX_BUFFS = 2;
// món nào buff gì (mỗi mùa món mùa một loại buff khác)
export const FOOD_BUFF = {
  espresso: "walk", iced: "walk", mango: "walk",
  latte: "browse", milktea: "browse", peach: "browse", sakura: "browse",
  cake: "fans", matcha: "fans", macaron: "fans", pumpkin: "fans",
  croissant: "shift", choco: "shift", ginger: "shift",
  coconut: "browse", melon: "fans",   // C3.3: quầy nước ép Boho (TẠM)
};
export const buffOf = (food) => FOOD_BUFF[food] || null;

export const defaultBuffs = () => ({ day: 0, list: [], extra: 0 });
const int = (v) => (Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : 0);
export function cleanBuffs(x) {
  const out = defaultBuffs();
  if (!x || typeof x !== "object") return out;
  out.day = int(x.day); out.extra = int(x.extra);
  if (Array.isArray(x.list)) out.list = [...new Set(x.list.filter((k) => BUFFS[k]))].slice(0, MAX_BUFFS);
  return out;
}
// có gì đáng lưu không (ván chưa ăn món nào thì không ghi trường này)
export const buffsUsed = (b) => b.list.length > 0 || b.extra > 0;

export const activeBuffs = (b, day) => (b.day === day ? b.list : []);
export const hasBuff = (b, day, id) => activeBuffs(b, day).includes(id);

// ăn / uống được không. why: "same" (đã có buff này hôm nay) | "full" (đủ 2 buff khác loại rồi). Món không có buff thì luôn được.
export function canEat(b, day, food) {
  const buff = buffOf(food);
  if (!buff) return { ok: true, buff: null };
  const now = activeBuffs(b, day);
  if (now.includes(buff)) return { ok: false, why: "same", buff };
  if (now.length >= MAX_BUFFS) return { ok: false, why: "full", buff };
  return { ok: true, buff };
}
export function eat(b, day, food) {
  const c = canEat(b, day, food);
  if (!c.ok || !c.buff) return { ...c, b };
  return { ...c, b: { ...b, day, list: [...activeBuffs(b, day), c.buff] } };
}
// đi ngủ: hết buff
export const sleepBuffs = (b) => ({ ...b, list: [] });

// con số dùng trong game
export const walkMult = (b, day) => (hasBuff(b, day, "walk") ? BUFFS.walk.walk : 1);
export const digMult = (b, day) => (hasBuff(b, day, "browse") ? BUFFS.browse.dig : 1);
export const fansMult = (b, day) => (hasBuff(b, day, "fans") ? BUFFS.fans.fans : 1);

// ---------- Ca đôi: ca thêm không cần hẹn ----------
// Hôm có buff "shift": tới quầy một tiệm có việc làm thêm (đủ cấp) thì làm thêm được MỘT ca ngay, không cần hẹn trước.
// Ca thêm: từ giờ vào ca của tiệm trở đi, làm đủ số tiếng của ca tính từ lúc vào, phải xong trước LAST; không trừ đi muộn.
// Còn ca hẹn hôm nay chưa làm thì làm ca hẹn trước (khỏi lỡ ca hẹn). Ca hẹn ngày mai vẫn giữ nguyên.
export const LAST = 21 * 60;
// why: "nobuff" | "used" | "booked" | "locked" | "early" | "late" | "bad"
export function canExtra(b, work, t, id, linaLv) {
  const job = jobById(id);
  if (!job || !job.ready) return { ok: false, why: "bad" };
  if (!hasBuff(b, t.day, "shift")) return { ok: false, why: "nobuff" };
  if (b.extra === t.day) return { ok: false, why: "used" };
  if (linaLv < job.lv) return { ok: false, why: "locked" };
  if (work.shift && work.shift.day === t.day) return { ok: false, why: "booked" };
  if (t.min < job.start - EARLY) return { ok: false, why: "early", job };
  const end = Math.ceil(t.min) + job.hours * 60;
  if (end > LAST) return { ok: false, why: "late", job };
  return { ok: true, job, end };
}
export const useExtra = (b, day) => ({ ...b, extra: day });
