// Lịch trong game (Mốc 2 cuộc sống): thứ, ngày tháng, 4 mùa, ngày lễ, giờ mặt trời mọc/lặn theo mùa.
// Chỉ là phép tính, không vẽ gì, để kiểm bằng máy (song/kiem-gio.mjs).
// Ngày 1 của ván là thứ Hai, ngày 1 mùa xuân, năm 1. "day" trong ván (life.day) chính là số ngày này,
// nên ván Mốc 1 không cần đổi gì: ngày 5 cũ tự thành thứ Sáu, Spring 5.
import { DAY } from "./dong-ho.js";

export const WEEK = 7;
export const SEASON_DAYS = 7;                 // một mùa dài bao nhiêu ngày (chờ Clair chốt, mặc định 7)
export const SEASONS = ["spring", "summer", "autumn", "winter"];
export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

// ngày thứ mấy của ván → { year, season (0..3), date (1..SEASON_DAYS), weekday (0 = thứ Hai) }
export function dateOf(day, len = SEASON_DAYS) {
  const d = Math.max(1, Math.floor(+day || 1)) - 1, yearLen = 4 * len, inYear = d % yearLen;
  return { year: Math.floor(d / yearLen) + 1, season: Math.floor(inYear / len), date: (inYear % len) + 1, weekday: d % WEEK };
}
export const seasonOf = (day, len = SEASON_DAYS) => SEASONS[dateOf(day, len).season];
// ngày cuối tuần (Chủ nhật) để quà to hơn
export const isWeekEnd = (day) => dateOf(day).weekday === WEEK - 1;

// ---------- ngày lễ: mỗi mùa một ngày, viết thành danh sách (thêm lễ = thêm một dòng) ----------
export const EVENTS = [
  { id: "newYear",   season: 0, date: 1 },   // Tết đầu xuân
  { id: "beachDay",  season: 1, date: 4 },
  { id: "halloween", season: 2, date: 7 },
  { id: "christmas", season: 3, date: 5 },
];
export function eventOn(day, len = SEASON_DAYS) {
  const d = dateOf(day, len);
  return EVENTS.find((e) => e.season === d.season && e.date === d.date) || null;
}
// ngày lễ gần nhất từ hôm nay trở đi: { event, inDays } (0 = hôm nay)
export function nextEvent(day, len = SEASON_DAYS) {
  for (let k = 0; k < 4 * len; k++) { const e = eventOn(day + k, len); if (e) return { event: e, inDays: k }; }
  return null;
}

// ---------- mặt trời theo mùa ----------
// [mọc, lặn] tính bằng phút trong ngày. Mùa xuân giữ đúng như Mốc 1 (6:00–19:00).
export const SUN = {
  spring: [6 * 60, 19 * 60],
  summer: [5 * 60, 20 * 60 + 30],
  autumn: [6 * 60 + 30, 18 * 60 + 30],
  winter: [7 * 60 + 15, 17 * 60 + 30],
};
const BASE = SUN.spring;
// Đổi phút thật trong ngày của một mùa sang "phút gốc" của bảng màu trời (vốn vẽ cho 6:00–19:00):
// mặt trời mọc của mùa → 6:00, lặn → 19:00, khoảng giữa kéo giãn đều. Nhờ vậy mùa đông 17:30 đã hoàng hôn.
export function sunMin(min, season = "spring") {
  const [r, s] = SUN[season] || BASE, m = ((min % DAY) + DAY) % DAY;
  const [br, bs] = BASE;
  if (m >= r && m <= s) return br + (m - r) / (s - r) * (bs - br);
  const k = ((m - s + DAY) % DAY) / (DAY - (s - r));
  return (bs + k * (DAY - (bs - br))) % DAY;
}

// sắc trời ban ngày theo mùa: trộn màu trời gốc về phía màu này (k = độ trộn lúc giữa trưa)
export const SEASON_TINT = {
  spring: { top: "#8cc8f4", bottom: "#ffe3ef", k: 0.35 },
  summer: { top: "#3f9ff0", bottom: "#bfeaff", k: 0.45 },
  autumn: { top: "#8ab4d8", bottom: "#ffe2b0", k: 0.45 },
  winter: { top: "#a8bccf", bottom: "#e8eef4", k: 0.6 },
};

// ---------- tháng (Clair chốt 08/12, cho máy gacha đặc biệt ở Glass Office) ----------
// 1 tháng = 14 ngày game = 2 mùa, năm 4 mùa = 2 tháng. Tháng 1 là ngày 1–14 của ván, tháng 2 là ngày 15–28…
export const MONTH_DAYS = 14;
export const monthOf = (day) => Math.floor((Math.max(1, Math.floor(+day || 1)) - 1) / MONTH_DAYS) + 1;
// Chủ nhật đầu tiên của tháng thứ m (ván bắt đầu thứ Hai nên là ngày 7, 21, 35…)
export function firstSunday(m) {
  const start = (Math.max(1, Math.floor(+m || 1)) - 1) * MONTH_DAYS + 1;
  for (let k = 0; k < WEEK; k++) if (dateOf(start + k).weekday === WEEK - 1) return start + k;
  return start;
}
export const isFirstSunday = (day) => firstSunday(monthOf(day)) === Math.floor(+day || 1);
// Chủ nhật đầu tháng gần nhất từ hôm nay trở đi (hôm nay đúng ngày thì trả hôm nay)
export function nextFirstSunday(day) {
  const d = Math.max(1, Math.floor(+day || 1)), m = monthOf(d), a = firstSunday(m);
  return a >= d ? a : firstSunday(m + 1);
}
