// Việc làm thêm part-time của Lina (Đợt 3 phiên 3.3c, PR 2). Chỉ là phép tính, kiểm bằng máy (song/kiem-gio.mjs).
// Clair chốt 06/12 (cách A): vào ca là mở chính game nhỏ ở "chế độ ca"; cấp việc lưu riêng từng tiệm trong ván Fashionista,
// không đọc không ghi ván game nhỏ.
// Luật: tin tuyển trên Innex → nhắn chủ tiệm xin ca → ca là MỘT ngày, ngày hôm sau. Sáng hôm có ca điện thoại nhắc.
// Ca xong trước 21h. Trễ quá 15 phút thì cứ mỗi 30 phút muộn (tính từ giờ vào ca) trừ 5% xu của ca.
// Bỏ ca (hết giờ ca mà chưa vào) phạt khoảng nửa lương. Nhắn chủ tiệm xin nghỉ trước một ngày thì không phạt.
import { levelOf as cafeLevel } from "../../lumis-cafe/ca.js";
import { levelOf as boutiqueLevel } from "../../lumi-boutique/khach.js";
import { levelOf as sparkleLevel } from "../../lumi-sparkle/bo-suu-tap.js";
import { levelOf as curlLevel } from "../../lumi-curl/khach.js";
import { levelOf as juiceLevel } from "../../lumis-cafe/nuoc-ep.js";

// lv = cấp Lina (follower) để thấy tin tuyển; start/hours = khung ca; ready = đã có chế độ ca
// game = thư mục game nhỏ mở khi vào ca (gửi về tin "<game>:shift"); place = chỗ đứng trong Fashionista là bên trong tiệm đó
export const JOBS = [
  { id: "cafe", owner: "mira", lv: 1, start: 9 * 60, hours: 4, wage: [60, 75, 90, 105, 120], ready: true, game: "lumis-cafe" },
  { id: "boutique", owner: "rose", lv: 2, start: 12 * 60, hours: 4, wage: [80, 95, 110, 125, 140], ready: true, game: "lumi-boutique", place: "boutique" },
  // C3.3 phần 2 (08/12): quầy nước ép của Coral trên Boho Beach, ca sáng 9:00–12:00 (Coral đi lướt sóng). Mở sau khi Coral rủ
  // ở Đoạn 4 (index.html jobShown). Cùng game quán Mira ở chế độ ?bar=juice: khách chậm, ông Fisher. Lương thấp hơn ca Rose (số TẠM).
  { id: "juice", owner: "coral", lv: 3, start: 9 * 60, hours: 3, wage: [50, 60, 70, 80, 90], ready: true, game: "lumis-cafe", bar: "juice" },
  { id: "sparkle", owner: "juno", lv: 4, start: 13 * 60, hours: 4, wage: [100, 115, 130, 145, 160], ready: true, game: "lumi-sparkle", place: "shoeshop" },
  { id: "curl", owner: "suri", lv: 5, start: 14 * 60, hours: 4, wage: [120, 135, 150, 165, 180], ready: true, game: "lumi-curl", place: "salon" },
];
export const jobAtPlace = (place) => JOBS.find((j) => j.place === place) || null;
export const jobById = (id) => JOBS.find((j) => j.id === id) || null;
export const jobOfOwner = (who) => JOBS.find((j) => j.owner === who && j.ready) || null;
export const endOf = (job) => job.start + job.hours * 60;
export const GRACE = 15, LATE_STEP = 30, LATE_PCT = 5;
export const EARLY = 60;              // tới sớm nhất 1 tiếng trước giờ vào ca
export const NO_SHOW = 0.5;           // bỏ ca: phạt nửa lương cấp hiện tại
export const FANS_BASE = 5, FANS_LV = 3;

// tin tuyển Lina thấy được (theo cấp Lina, chỉ tiệm đã có chế độ ca)
export const openJobs = (linaLv) => JOBS.filter((j) => j.ready && linaLv >= j.lv);

// ---------- ván ----------
// work = { jobs: { [id]: { n: số ca đã làm, served: tổng khách, xp: điểm cấp việc, late: số ca đi muộn, miss: số ca bỏ, shells: vỏ sò nhặt ở quầy nước ép } }, shift: null | { job, day, asked } }
// xp: Lumi Boutique, Lumi Curl = tổng sao khách cho; Lumi Sparkle = số màn quảng cáo xong; quán cà phê không dùng (cấp theo khách)
export const defaultWork = () => ({ jobs: {}, shift: null });
const n0 = (x) => Math.max(0, Math.floor(+x || 0));
export function cleanWork(w) {
  const out = defaultWork();
  if (!w || typeof w !== "object") return out;
  if (w.jobs && typeof w.jobs === "object") for (const j of JOBS) {
    const s = w.jobs[j.id]; if (!s || typeof s !== "object") continue;
    out.jobs[j.id] = { n: n0(s.n), served: n0(s.served), xp: n0(s.xp), late: n0(s.late), miss: n0(s.miss), ...(n0(s.shells) ? { shells: n0(s.shells) } : {}) };
  }
  const sh = w.shift;
  if (sh && jobById(sh.job) && Number.isFinite(+sh.day) && +sh.day >= 1) out.shift = { job: sh.job, day: Math.floor(+sh.day), asked: n0(sh.asked) };
  return out;
}
export const statOf = (work, id) => ({ n: 0, served: 0, xp: 0, late: 0, miss: 0, ...work.jobs[id] });

// cấp việc từng tiệm: dùng đúng bậc của từng game nhỏ (mốc nằm bên game nhỏ, chỉnh một chỗ là cả hai theo)
// Café theo tổng khách đã phục vụ; Boutique, Curl theo tổng sao; Sparkle theo số màn quảng cáo. guests: số khách mỗi ca; pairs: số cặp thẻ (Sparkle)
export function jobLevel(work, id) {
  const s = statOf(work, id);
  if (id === "cafe") return cafeLevel(s.served);
  if (id === "juice") return juiceLevel(s.served);
  if (id === "boutique") return boutiqueLevel(s.xp);
  if (id === "sparkle") return sparkleLevel(s.xp);
  if (id === "curl") return curlLevel(s.xp);
  return { level: 1, guests: 0, from: 0, to: null };
}
// điểm đưa sang game nhỏ khi vào ca (?served= cho quán cà phê và quầy nước ép, ?xp= cho ba tiệm sau)
export const byServed = (id) => id === "cafe" || id === "juice";
export const jobPoints = (work, id) => (byServed(id) ? statOf(work, id).served : statOf(work, id).xp);
export const wageOf = (job, lv) => job.wage[Math.max(1, Math.min(job.wage.length, lv)) - 1];

// ---------- nhận ca, xin nghỉ ----------
// Xin ca cho ngày mai. why: "locked" (chưa tới cấp) | "busy" (đã có ca chưa làm) | "bad"
export function canBook(work, t, id, linaLv) {
  const job = jobById(id);
  if (!job || !job.ready) return { ok: false, why: "bad" };
  if (linaLv < job.lv) return { ok: false, why: "locked" };
  if (work.shift) return { ok: false, why: "busy" };
  return { ok: true };
}
export function book(work, t, id, linaLv) {
  const c = canBook(work, t, id, linaLv);
  if (!c.ok) return { ...c, work };
  return { ok: true, work: { ...work, shift: { job: id, day: t.day + 1, asked: t.day } } };
}
// xin nghỉ: chỉ được khi ca còn ở ngày mai trở đi (báo trước một ngày) → không phạt
export function canCancel(work, t) { return !!work.shift && t.day < work.shift.day; }
export function cancel(work, t) {
  if (!canCancel(work, t)) return { ok: false, work };
  return { ok: true, work: { ...work, shift: null } };
}

// ---------- vào ca ----------
// hôm nay có ca không, và lúc này vào được không. state: "none" | "early" | "open" | "over"
export function shiftNow(work, t) {
  const sh = work.shift;
  if (!sh || sh.day !== t.day) return { state: "none" };
  const job = jobById(sh.job), late = Math.floor(t.min - job.start);
  if (t.min < job.start - EARLY) return { state: "early", job, late };
  if (t.min >= endOf(job)) return { state: "over", job, late };
  return { state: "open", job, late: Math.max(0, late), pct: latePct(late) };
}
// % bị trừ khi đi muộn: trong 15 phút thì 0; quá thì cứ mỗi 30 phút muộn (tính từ giờ vào ca) 5%
export function latePct(lateMin) {
  if (!(lateMin > GRACE)) return 0;
  return Math.ceil(lateMin / LATE_STEP) * LATE_PCT;
}
// tính lương khi xong ca. res = kết quả game nhỏ { served, tips, sales }
export function payFor(work, id, res, lateMin) {
  const job = jobById(id), lv = jobLevel(work, id).level, wage = wageOf(job, lv), tips = n0(res.tips);
  const pct = latePct(lateMin), gross = wage + tips, cut = Math.round(gross * pct / 100);
  return { wage, tips, pct, cut, total: gross - cut, fans: FANS_BASE + FANS_LV * lv };
}
// ghi ca đã làm: cộng số ca, khách, xoá ca đang giữ. Trả { work, up: cấp mới nếu vừa lên }
// extra = ca thêm của buff Ca đôi (song/buff.js): không đụng ca đang hẹn
export function finishShift(work, id, res, lateMin, extra = false) {
  const before = jobLevel(work, id).level, s = statOf(work, id);
  const jobs = { ...work.jobs, [id]: { ...s, n: s.n + 1, served: s.served + n0(res.served), xp: s.xp + n0(res.xp), late: s.late + (latePct(lateMin) ? 1 : 0), ...((s.shells || 0) + n0(res.shells) ? { shells: (s.shells || 0) + n0(res.shells) } : {}) } };   // vỏ sò: quầy nước ép gói B (08/12), dùng vào việc gì chốt sau
  const w2 = { ...work, jobs, shift: extra ? work.shift : null }, after = jobLevel(w2, id).level;
  return { work: w2, up: after > before ? after : 0 };
}
// giờ đồng hồ sau ca: nhảy tới giờ hết ca (đi muộn vẫn tan ca đúng giờ)
export const afterShift = (t, job) => ({ day: t.day, min: Math.max(t.min, endOf(job)) });

// ---------- bỏ ca ----------
// quá giờ hết ca (hoặc đã sang ngày sau) mà chưa vào → phạt. Trả { work, penalty, job } hoặc null nếu không có gì.
export function settle(work, t) {
  const sh = work.shift; if (!sh) return null;
  const job = jobById(sh.job);
  if (t.day < sh.day || (t.day === sh.day && t.min < endOf(job))) return null;
  const s = statOf(work, sh.job), penalty = Math.round(wageOf(job, jobLevel(work, sh.job).level) * NO_SHOW);
  return { work: { ...work, jobs: { ...work.jobs, [sh.job]: { ...s, miss: s.miss + 1 } }, shift: null }, penalty, job, day: sh.day };
}
// xu không âm
// phạt không đẩy xu xuống âm; đang nợ (xu âm, 10/12) thì không phạt thêm và không xoá nợ
export const charge = (coins, n) => coins - Math.min(n, Math.max(0, coins));
