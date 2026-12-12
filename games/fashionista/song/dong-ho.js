// Đồng hồ trong game (Mốc 1 cuộc sống). Chỉ là phép tính, không vẽ gì, để kiểm bằng máy (song/kiem-gio.mjs).
// Giờ lai: 1 phút thật = 1 giờ trong game, tức 1 giây thật = 1 phút game.
// Thời gian t = { day, min }: day là ngày thứ mấy (bắt đầu 1), min là phút trong ngày 0..1439.999 (có lẻ).
// Đồng hồ chỉ chạy khi gọi tick với paused = false; ai gọi thì tự quyết khi nào dừng (menu, phòng thử đồ, đổi tab...).

export const DAY = 24 * 60;
export const WAKE = 7 * 60;          // ngủ dậy lúc 7:00
export const GAME_MIN_PER_REAL_MS = 1 / 1000;
export const MAX_STEP_MS = 250;      // một lần tick không cộng quá 0,25 s thật (máy đứng hình lâu thì không nhảy giờ)

export const START = { day: 1, min: 8 * 60 };   // ván mới: 8:00 sáng ngày 1

export function norm(t) {
  let day = Math.max(1, Math.floor(+t?.day || 1)), min = +t?.min;
  if (!Number.isFinite(min)) min = START.min;
  while (min >= DAY) { min -= DAY; day++; }
  while (min < 0) { if (day === 1) { min = 0; break; } min += DAY; day--; }
  return { day, min };
}

// cộng thời gian thật (ms) vào đồng hồ
export function advance(t, realMs) {
  if (!(realMs > 0)) return norm(t);
  return norm({ day: t.day, min: t.min + Math.min(realMs, MAX_STEP_MS) * GAME_MIN_PER_REAL_MS });
}

// Ngủ: thức quá nửa đêm (0:00–6:59) thì dậy 7:00 cùng ngày đó (vẫn là "sáng hôm sau" của đêm ấy);
// ngủ từ 7:00 trở đi thì dậy 7:00 ngày kế.
export function sleep(t) {
  const n = norm(t);
  return n.min < WAKE ? { day: n.day, min: WAKE } : { day: n.day + 1, min: WAKE };
}

// Quà buổi sáng (Mốc 2 mới phát quà, Mốc 1 chỉ ghi nhận): mỗi ngày game một lần, sau khi ngủ dậy.
// lastMorning = ngày gần nhất đã nhận. Trả về true nếu sáng nay chưa nhận.
// Clair chốt 06/12 (phiên 3.3): ngày kết thúc lúc 12 giờ đêm. Từ 0:00 tới trước 7:00 mà Lina còn thức
// (chưa ngủ) thì game bắt về nhà ngủ: ngủ lúc này dậy 7:00 cùng ngày (sleep ở trên).
export const mustSleep = (t) => norm(t).min < WAKE;

export const morningDue = (t, lastMorning) => norm(t).day > (lastMorning || 0);

export function clockText(t) {
  const m = Math.floor(norm(t).min), h = Math.floor(m / 60), mm = String(m % 60).padStart(2, "0");
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mm} ${h < 12 ? "AM" : "PM"}`;
}

// Bộ máy đồng hồ có trạng thái, dùng trong game. Mọi lý do dừng gom vào một tập: còn lý do nào là dừng.
// 12/12 (Clair): lý do trong RUN_HOLDS vẫn nằm trong reasons (để chặn đi bộ, chặn cảnh chen ngang…) nhưng KHÔNG dừng giờ:
//   cầm điện thoại thì giờ trong game vẫn chạy.
export const RUN_HOLDS = new Set(["phone"]);
export function makeClock(t = START) {
  let now = norm(t);
  const holds = new Set();
  const stops = () => { for (const k of holds) if (!RUN_HOLDS.has(k)) return true; return false; };
  return {
    get t() { return now; },
    set(t2) { now = norm(t2); },
    hold(reason) { holds.add(reason); },
    release(reason) { holds.delete(reason); },
    get paused() { return stops(); },
    get reasons() { return [...holds]; },
    tick(realMs) { if (!stops()) now = advance(now, realMs); return now; },
  };
}

// ---------- trời và ánh sáng theo giờ ----------
// Các mốc màu trời (trên, dưới) và độ tối của phòng; giữa hai mốc thì trộn đều.
const SKY = [
  [0,    "#141a3a", "#232b57", 0.62],
  [5*60, "#1f2650", "#4a4a7a", 0.55],
  [6*60, "#6a6aa8", "#ffb38a", 0.30],
  [7*60, "#8fc4f0", "#ffe0b8", 0.08],
  [9*60, "#6fb8f2", "#cfeaff", 0],
  [16*60,"#78bdf0", "#d8eeff", 0],
  [18*60,"#ff9a7a", "#ffd39a", 0.12],
  [19*60,"#a35a8a", "#ff9f7a", 0.30],
  [20*60,"#2e2d63", "#5b4a86", 0.50],
  [22*60,"#161c40", "#262e5c", 0.60],
  [DAY,  "#141a3a", "#232b57", 0.62],
];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixHex = (a, b, k) => "#" + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k).toString(16).padStart(2, "0")).join("");

export function skyAt(min) {
  const m = ((min % DAY) + DAY) % DAY;
  let i = 0; while (i < SKY.length - 2 && SKY[i + 1][0] <= m) i++;
  const [m0, a0, b0, d0] = SKY[i], [m1, a1, b1, d1] = SKY[i + 1], k = (m - m0) / (m1 - m0);
  return { top: mixHex(a0, a1, k), bottom: mixHex(b0, b1, k), dark: d0 + (d1 - d0) * k };
}
export const isNight = (min) => { const m = ((min % DAY) + DAY) % DAY; return m < 6 * 60 || m >= 20 * 60; };
export const isSleepyTime = (min) => { const m = ((min % DAY) + DAY) % DAY; return m < 5 * 60 || m >= 23 * 60; };
