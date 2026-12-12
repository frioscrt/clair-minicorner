// App Lumi TV trên điện thoại của Lina (12/12, Clair chọn kiểu B: chọn hoạt động). Chỉ là phép tính, kiểm bằng máy (song/kiem-lumi-tv.mjs).
// Lina giết thời gian: chọn một hoạt động thì màn mờ, đồng hồ nhảy đúng số phút của hoạt động đó. Không mất xu.
// Giới hạn: không tua qua 12 giờ đêm (hoạt động nào vượt quá thì mờ đi);
//   hôm có ca làm thêm thì tua chỉ tới đúng giờ vào ca rồi dừng (khỏi bị phạt bỏ ca); đã tới giờ ca thì không tua.
import { DAY } from "./dong-ho.js";
import { jobById, endOf } from "./lam-them.js";

// min = số phút game tua; titles = số tên (chữ ở chu.js: tvTitles[id][i])
export const ACTS = [
  { id: "clips", min: 30, titles: 6 },     // lướt video ngắn
  { id: "music", min: 30, titles: 6 },     // nghe nhạc
  { id: "episode", min: 60, titles: 6 },   // xem một tập phim bộ
  { id: "movie", min: 120, titles: 6 },    // xem phim lẻ
];
export const LAST_MIN = DAY - 1;   // 23:59: tua tới muộn nhất là đây
export const actById = (id) => ACTS.find((a) => a.id === id) || null;

// ca hôm nay còn chưa xong (chưa vào): trả { job } hoặc null
function shiftToday(work, t) {
  const sh = work && work.shift;
  if (!sh || sh.day !== t.day) return null;
  const job = jobById(sh.job);
  return job && t.min < endOf(job) ? job : null;
}

// Tua được không, và tới mấy giờ.
// Trả { ok: true, to: { day, min }, min: số phút thật sự tua, cut: "shift" | null, job }
//   hoặc { ok: false, why: "night" | "shift", job }.
export function plan(t, id, work) {
  const a = actById(id); if (!a) return { ok: false, why: "none" };
  const now = Math.floor(t.min), job = shiftToday(work, t);
  if (job && now >= job.start) return { ok: false, why: "shift", job };
  let end = now + a.min, cut = null;
  if (job && end > job.start) { end = job.start; cut = "shift"; }
  if (end > LAST_MIN) return { ok: false, why: "night" };
  return { ok: true, to: { day: t.day, min: end }, min: end - now, cut, job: cut ? job : null };
}

// tên phim / bài hát / kênh của lần này: cố định theo ngày + giờ + hoạt động (bấm lại cùng phút ra cùng tên)
export function titleIndex(t, id) {
  const a = actById(id); if (!a) return 0;
  let s = (t.day * 1440 + Math.floor(t.min)) * 31 + ACTS.indexOf(a) * 7 + 11;
  s = Math.imul(s ^ (s >>> 13), 0x5bd1e995) >>> 0;
  return s % a.titles;
}
