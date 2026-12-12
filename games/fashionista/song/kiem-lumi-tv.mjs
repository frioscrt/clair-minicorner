// Kiểm bằng máy app Lumi TV (song/lumi-tv.js): node games/fashionista/song/kiem-lumi-tv.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import { plan, titleIndex, ACTS } from "./lumi-tv.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const T = (h, m = 0, day = 3) => ({ day, min: h * 60 + m });
const none = { jobs: {}, shift: null };
const cafe = (day = 3) => ({ jobs: {}, shift: { job: "cafe", day } });   // ca Mira 9:00–13:00

// tua thường
eq("10:00 xem phim lẻ → 12:00", plan(T(10), "movie", none).to, { day: 3, min: 720 });
eq("10:00 lướt video → 10:30", plan(T(10), "clips", none).to, { day: 3, min: 630 });
eq("phút lẻ bị làm tròn xuống", plan({ day: 3, min: 600.7 }, "episode", none).to, { day: 3, min: 660 });
// nửa đêm
eq("22:30 phim lẻ: quá nửa đêm → không cho", plan(T(22, 30), "movie", none), { ok: false, why: "night" });
eq("22:59 tập phim → 23:59 vẫn được", plan(T(22, 59), "episode", none).to, { day: 3, min: 1439 });
eq("23:00 tập phim → 24:00 không cho", plan(T(23), "episode", none).ok, false);
// ca làm thêm
eq("7:30 phim lẻ, ca 9:00 → dừng ở 9:00", (({ to, cut, min }) => ({ to, cut, min }))(plan(T(7, 30), "movie", cafe())), { to: { day: 3, min: 540 }, cut: "shift", min: 90 });
eq("7:00 tập phim, ca 9:00 → tua đủ, không cắt", plan(T(7), "episode", cafe()).cut, null);
eq("9:10 đã tới giờ ca → không cho", plan(T(9, 10), "clips", cafe()).why, "shift");
eq("ca đã hết giờ (13:30, chưa xử bỏ ca) → tua thường", plan(T(13, 30), "clips", cafe()).ok, true);
eq("ca ngày mai không chặn hôm nay", plan(T(8, 50), "movie", cafe(4)).cut, null);
eq("hoạt động lạ", plan(T(10), "xx", none).ok, false);
// tên cố định, trong khoảng
const i1 = titleIndex(T(10), "movie"), i2 = titleIndex(T(10), "movie");
eq("cùng phút ra cùng tên", i1, i2);
eq("tên luôn trong khoảng", ACTS.every((a) => Array.from({ length: 200 }, (_, k) => titleIndex({ day: 1 + (k % 9), min: k * 7 }, a.id)).every((i) => i >= 0 && i < a.titles)), true);
eq("tên có đổi qua các giờ", new Set(Array.from({ length: 40 }, (_, k) => titleIndex(T(8 + (k % 14), k), "movie"))).size > 3, true);

// ca cố ý sai: 22:30 xem phim lẻ mà đòi được tua
eq("CỐ Ý SAI", plan(T(22, 30), "movie", none).ok, true, true);

console.log(`Lumi TV: ${ok} đạt, ${bad} sai` + (caught ? ", ca cố ý sai bị bắt (máy kiểm còn tốt)" : ", CA CỐ Ý SAI KHÔNG BỊ BẮT"));
if (bad || !caught) process.exit(1);
