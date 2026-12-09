// Đợt 3 phiên 3.8: cảnh bìa tạp chí LUMI + pháo hoa (theo prompt tờ 18, panel 3). Hiện đầy màn hình sáng thứ Hai sau tuần Lina
// vô địch Fashion Week; chạm cúp trong sảnh sàn diễn để xem lại. Bên trái: bìa tạp chí LUMI, Lina đứng giữa bìa (hình vẽ bằng code
// của game), dòng chữ PORT LUMI ICON / STYLE OF THE YEAR. Bên phải: trời đêm trên bến cảng, mái vòm sàn diễn sáng đèn, pháo hoa
// pastel nổ từng chùm điểm ảnh to, giấy kim tuyến rơi. Không toả mờ, không chuyển màu mượt (luật vẽ chung).
import { pixText, pixWidth } from "./pho.js";
import { R, P, E, ramp, box, put, heart } from "./ve.js";
import { artOf } from "./ban-ve.js";
import { drawCoverSceneNew } from "./bia-tap-chi-moi.js";

export const CW = 400, CH = 200;
const PINK = "#ffc2d1", HOT = "#ff8fab", CREAM = "#fff6ea", GOLD = "#ffd86b", GOLDD = "#d9a441", PLUM = "#6a3a5a", LAV = "#c9b6ff", MINT = "#7fdcc8";
const FIRE = [HOT, GOLD, MINT, LAV];

function at(g, x, y, fn) { g.save(); g.translate(x, y); fn(); g.restore(); }
function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// nền đêm phía phải: trời 4 dải màu đặc, sao, biển, mái vòm sáng
function night(g, x0) {
  const bands = ["#2a2050", "#3a2a66", "#4e3478", "#6a4288"];
  bands.forEach((c, i) => R(g, x0, i * 30, CW - x0, 30, c));
  R(g, x0, 120, CW - x0, 40, "#2a3a6a");
  for (let i = 0; i < 18; i++) R(g, x0 + ((i * 53) % (CW - x0)), 124 + (i * 7) % 30, 6, 1, "#3a4a80");
  const r = rnd(9); for (let i = 0; i < 26; i++) P(g, x0 + Math.floor(r() * (CW - x0)), Math.floor(r() * 100), "#fff6d8");
  // mái vòm sàn diễn sáng đèn + bến
  const cx = 300;
  E(g, cx, 128, 58, 30, GOLDD); E(g, cx, 128, 55, 27, "#ffe2a0");
  for (const k of [-0.6, 0, 0.6]) R(g, Math.round(cx + k * 50), 104, 2, 24, GOLDD);
  R(g, cx - 64, 126, 128, 34, CREAM); R(g, cx - 64, 126, 128, 3, GOLD);
  for (let x = cx - 56; x < cx + 56; x += 14) R(g, x, 136, 8, 14, "#ffe2a0");
  R(g, x0, 160, CW - x0, 40, "#3a2a50"); R(g, x0, 160, CW - x0, 2, "#5a4a70");
}

// một chùm pháo hoa: tâm (x, y), tuổi k (0–1), màu c; tia là các khối 2×2, rơi nhẹ
function burst(g, x, y, k, c, n = 12, rad = 26) {
  const r = ramp(c);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, d = rad * Math.min(1, k * 1.6), fall = k * k * 10;
    const px = Math.round(x + Math.cos(a) * d), py = Math.round(y + Math.sin(a) * d + fall);
    if (k < 0.85) R(g, px, py, 2, 2, r.b);
    if (k > 0.25 && k < 0.95) { const d2 = d * 0.6; R(g, Math.round(x + Math.cos(a) * d2), Math.round(y + Math.sin(a) * d2 + fall), 1, 1, r.h); }
  }
  if (k < 0.15) R(g, x - 2, y - 2, 4, 4, "#fffbe8");
}

// bìa tạp chí trái: nền hồng, chữ LUMI to, Lina giữa bìa, dòng chữ bìa
function cover(g, img, week) {
  at(g, 14, 6, () => put(g, 170, 188, (t) => {
    box(t, 0, 0, 170, 188, ramp(PINK));
    for (let y = 30; y < 180; y += 14) for (let x = 8 + (y % 28 ? 7 : 0); x < 166; x += 14) P(t, x, y, "#ffd6e2");
    const w = pixWidth("LUMI", 5); pixText(t, "LUMI", 86 - (w >> 1), 9, ramp(HOT).dd, 5); pixText(t, "LUMI", 85 - (w >> 1), 8, PLUM, 5);
    if (img) t.drawImage(img, 85 - 36, 182 - 144);
    R(t, 4, 136, 66, 20, CREAM); pixText(t, "PORT LUMI", 8, 139, PLUM, 1); pixText(t, "ICON", 8, 147, HOT, 1);
    R(t, 108, 46, 58, 22, GOLD); pixText(t, "STYLE OF", 112, 49, PLUM, 1); pixText(t, "THE YEAR", 112, 57, PLUM, 1);
    R(t, 112, 150, 54, 10, PLUM); pixText(t, "WEEK " + week, 116, 152, GOLD, 1);
    heart(t, 150, 128, 3, HOT, CREAM);
  }, { M: 3, drop: true }));
}

// C6.2 phiên B (09/12): bìa LUMI số "SIGNATURE" cho cảnh kết Chapter 6 (song/ket-6.js), cùng khuôn bìa trên (nền hồng, chữ LUMI to,
// Lina giữa bìa) theo tờ 70 khung 3: vòm oải hương sau lưng, hải đăng nhỏ bên trái, dải chữ SIGNATURE to ngang chân bìa.
// img: hình Lina 72×144 (mặc đầm Hải Đăng). Bìa 160 × 186, vẽ ở (x, y) có bóng đổ.
export const SIG_W = 160, SIG_H = 186;
export function drawSignatureCover(g, x, y, img) {
  at(g, x, y, () => put(g, SIG_W, SIG_H, (t) => {
    box(t, 0, 0, SIG_W, SIG_H, ramp("#ff9fb8")); box(t, 4, 4, SIG_W - 8, SIG_H - 8, ramp(PINK));
    for (let yy = 40; yy < 176; yy += 12) for (let xx = 10 + (yy % 24 ? 6 : 0); xx < 150; xx += 12) P(t, xx, yy, "#ffd6e2");
    const w = pixWidth("LUMI", 6); pixText(t, "LUMI", 81 - (w >> 1), 10, ramp(HOT).dd, 6); pixText(t, "LUMI", 80 - (w >> 1), 9, CREAM, 6);
    // vòm oải hương sau lưng Lina
    E(t, 80, 76, 36, 24, "#f4eaff"); R(t, 44, 76, 72, 70, "#f4eaff"); E(t, 80, 76, 33, 21, "#ece0ff"); R(t, 47, 76, 66, 70, "#ece0ff");
    // hải đăng nhỏ bên trái vòm: thân sọc trắng đỏ, đèn vàng, tia nêm sáng đặc
    const lx = 26; for (let j = 0; j < 40; j++) { const ww = 6 + Math.round(j / 40 * 4); R(t, lx - (ww >> 1), 74 + j, ww, 1, Math.floor(j / 8) % 2 ? "#e8706a" : "#fdfaff"); }
    R(t, lx - 4, 68, 8, 6, "#fff1a8"); R(t, lx - 5, 66, 10, 2, "#a04a6a"); P(t, lx, 64, "#a04a6a");
    for (let i = 0; i < 12; i += 2) R(t, lx + 5 + i, 70 - (i >> 2), 2, 2 + (i >> 1), "#fff6c8");
    if (img) t.drawImage(img, 80 - 36, 178 - 144);   // như bìa cũ: chân Lina khuất sau dải chữ
    for (const [sx, sy, s, c] of [[22, 50, 3, CREAM], [138, 52, 3, GOLD], [140, 96, 2, CREAM], [122, 126, 2, GOLD]]) { R(t, sx, sy - s, 1, 2 * s + 1, c); R(t, sx - s, sy, 2 * s + 1, 1, c); P(t, sx, sy, "#ffffff"); }
    // dải chữ SIGNATURE ngang chân bìa
    box(t, 6, 150, SIG_W - 12, 30, ramp(HOT));
    const sw = pixWidth("SIGNATURE", 3); pixText(t, "SIGNATURE", 81 - (sw >> 1), 159, ramp(HOT).dd, 3); pixText(t, "SIGNATURE", 80 - (sw >> 1), 158, CREAM, 3);
    heart(t, 136, 136, 3, HOT, CREAM);
  }, { M: 3, drop: true }));
}

// vẽ một khung hình của cảnh; img: hình Lina 72×144; t: mili giây từ lúc mở cảnh
// ver: "new" = bản vẽ lại theo tờ 18 (song/bia-tap-chi-moi.js), "old" = bản cũ bên dưới (chọn ở Menu > Hình cảnh)
export function drawCoverScene(g, img, week, t, ver = artOf("fw")) {
  if (ver === "new") return drawCoverSceneNew(g, img, week, t);
  t = Math.max(0, t);
  g.imageSmoothingEnabled = false;
  R(g, 0, 0, CW, CH, "#2a2050");
  night(g, 190);
  // pháo hoa: mỗi chùm sống 1,6 s, lệch pha nhau
  for (let i = 0; i < 6; i++) {
    const life = 1600, off = i * 430, k = ((t + off) % life) / life, round = Math.floor((t + off) / life);
    const r = rnd(round * 31 + i * 7);
    burst(g, 214 + Math.floor(r() * 170), 20 + Math.floor(r() * 60), k, FIRE[(i + round) % 4], 10 + (i % 3) * 2, 18 + Math.floor(r() * 14));
  }
  cover(g, img, week);
  // giấy kim tuyến rơi khắp màn
  for (let i = 0; i < 40; i++) {
    const sp = 18 + (i % 5) * 6, y = ((i * 37 + t / 1000 * sp) % (CH + 10)) - 5, x = (i * 71 + Math.sin(t / 700 + i) * 6) % CW;
    R(g, Math.round(x), Math.round(y), i % 3 ? 2 : 3, i % 2 ? 1 : 2, [HOT, GOLD, MINT, LAV, CREAM][i % 5]);
  }
}
