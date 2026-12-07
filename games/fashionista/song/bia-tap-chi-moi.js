// Bản vẽ lại cảnh kết Fashion Week (bìa tạp chí LUMI + pháo hoa) theo tờ tham khảo 18, panel 3 (tham-khao/canh-2/18-fashion-week.png).
// Vẽ lại 07/12/2026. Bản cũ là drawCoverScene trong song/bia-tap-chi.js, giữ nguyên (chọn ở Menu > Hình cảnh, dòng "Fashion Week").
// Trái: bìa LUMI hồng, chữ LUMI kem to, khung vòm sau lưng Lina, PORT LUMI ICON / STYLE OF THE YEAR, sao lấp lánh.
// Phải: trời đêm, phố bên kia vịnh, hải đăng, lan can có dây hồng rủ, cột đèn, chậu hoa, toà sàn diễn sáng đèn; pháo hoa hồng–vàng–xanh
// nổ từng chùm điểm ảnh to, giấy kim tuyến rơi. Không toả mờ, không chuyển màu mượt (luật vẽ chung).
import { pixText, pixWidth } from "./pho.js";
import { R, P, E, ramp, box, put, heart, ball } from "./ve.js";

const W = 400, H = 200;
const PINK = "#ffc2d1", HOT = "#ff8fab", CREAM = "#fff6ea", GOLD = "#ffd86b", GOLDD = "#d9a441", PLUM = "#6a3a5a", LAV = "#c9b6ff", BLUE = "#8fc8ff";
const FIRE = [HOT, GOLD, BLUE, LAV];

function at(g, x, y, w, h, fn, o = {}) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }
function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function spark(g, cx, cy, s, c) { const r = ramp(c); R(g, cx, cy - s, 1, 2 * s + 1, r.b); R(g, cx - s, cy, 2 * s + 1, 1, r.b); R(g, cx - 1, cy - 1, 3, 3, r.b); P(g, cx, cy, r.h); }

// nền tĩnh (vẽ một lần, giữ lại)
let bg = null;
function background() {
  if (bg) return bg;
  bg = document.createElement("canvas"); bg.width = W; bg.height = H; const g = bg.getContext("2d");
  ["#241f52", "#2c2862", "#353272", "#3f3a80"].forEach((c, i) => R(g, 0, i * 28, W, 28, c));
  R(g, 0, 112, W, 6, "#4a4288");
  const r = rnd(5); for (let i = 0; i < 40; i++) P(g, Math.floor(r() * W), Math.floor(r() * 104), i % 4 ? "#e8e0ff" : "#fff6d8");
  // phố bên kia vịnh
  let x = 0, i = 0;
  while (x < W) {
    const w = 10 + (i * 7) % 12, h = 6 + (i * 11) % 16; i++;
    R(g, x, 126 - h, w, h, i % 3 ? "#4a3f86" : "#544896");
    for (let yy = 126 - h + 3; yy < 124; yy += 4) for (let xx = x + 2; xx < x + w - 1; xx += 3) if ((xx + yy + i) % 3) P(g, xx, yy, "#ffd98a");
    x += w + (i % 4 === 0 ? 8 : 1);
  }
  // hải đăng
  const lx = 238;
  E(g, lx, 128, 12, 4, "#4a4078");
  for (let j = 0; j < 22; j++) { const w = 6 - Math.floor(j / 8); R(g, lx - (w >> 1), 104 + j, w, 1, Math.floor(j / 5) % 2 ? "#e0708f" : "#f4f0ff"); }
  R(g, lx - 3, 99, 6, 5, "#fff1a8"); R(g, lx - 4, 97, 8, 2, "#a04a6a");
  // biển
  R(g, 0, 128, W, 24, "#2b3474"); R(g, 0, 128, W, 1, "#4a5aa0");
  for (let k = 0; k < 30; k++) R(g, (k * 53) % W, 132 + (k * 7) % 18, 5 + k % 4, 1, k % 3 ? "#3e4c94" : "#ffd98a");
  // toà sàn diễn bên phải, sáng đèn
  venue(g, 334);
  // bến: nền đá tím sẫm, lan can trắng, dây hồng rủ, chậu hoa, cột đèn
  R(g, 0, 166, W, H - 166, "#4e3f7a");
  for (let y = 170; y < H; y += 8) R(g, 0, y, W, 1, "#45366e");
  for (let x0 = 0; x0 < W; x0 += 20) for (let y = 166; y < H; y += 8) R(g, x0 + ((y / 8) % 2 ? 10 : 0), y + 1, 1, 7, "#45366e");
  R(g, 0, 166, W, 1, "#6a5a96");
  const cr = ramp("#e8e0f4");
  for (let x0 = 0; x0 < W; x0 += 6) { R(g, x0 + 1, 153, 3, 12, cr.d); R(g, x0 + 1, 153, 1, 12, cr.b); }
  box(g, 0, 150, W, 4, cr); R(g, 0, 164, W, 2, cr.dd);
  const posts = [];
  for (let x0 = 4; x0 < W; x0 += 44) { posts.push(x0); box(g, x0, 144, 7, 22, ramp(CREAM)); ball(g, x0 + 3, 143, 3, 2, ramp(GOLD)); }
  const rope = ramp(HOT);
  for (let p = 0; p < posts.length - 1; p++) for (let k = 0; k <= 37; k++) R(g, posts[p] + 7 + k, 148 + Math.round(Math.sin(k / 37 * Math.PI) * 7), 1, 2, k % 5 ? rope.b : rope.l);
  for (const px of [214, 296]) planter(g, px);
  for (const px of [190, 392]) lamp(g, px);
  return bg;
}
function planter(g, x) {
  const lf = ramp("#4f9a62");
  ball(g, x + 9, 160, 10, 7, lf, false);
  for (const [dx, dy, c] of [[3, -3, HOT], [9, -6, PINK], [14, -2, HOT], [7, 1, PINK]]) ball(g, x + dx + 1, 160 + dy, 2, 2, ramp(c), false);
  box(g, x, 164, 18, 12, ramp("#efe4f4"));
}
function lamp(g, x) {
  const k = ramp("#3a3260");
  box(g, x - 1, 112, 3, 66, k); box(g, x - 4, 176, 9, 4, k);
  R(g, x - 5, 100, 11, 2, k.b); R(g, x - 3, 98, 7, 2, k.b);
  box(g, x - 4, 102, 9, 11, ramp("#ffe7a6")); R(g, x - 2, 104, 1, 7, "#ffffff");
  R(g, x - 5, 113, 11, 2, k.b);
}
function venue(g, cx) {
  const cr = ramp("#f4e6d6"), gd = ramp(GOLD), lit = "#ffe2a0";
  // mái vòm kính sáng
  E(g, cx, 112, 50, 32, GOLDD); E(g, cx, 112, 48, 30, "#9fb8e8"); E(g, cx - 8, 98, 26, 10, "#bcd0f4");
  for (const k of [-0.7, -0.35, 0, 0.35, 0.7]) for (let y = 84; y < 112; y++) { const hw = 48 * Math.sqrt(Math.max(0, 1 - ((112 - y) / 30) ** 2)); P(g, Math.round(cx + k * hw), y, "#fdf0e0"); }
  R(g, cx - 2, 76, 4, 6, gd.b);
  box(g, cx - 58, 110, 116, 56, cr); R(g, cx - 60, 108, 120, 4, gd.b);
  for (const x of [cx - 52, cx - 36, cx + 26, cx + 42]) { R(g, x, 126, 10, 22, lit); E(g, x + 5, 126, 5, 4, lit); R(g, x + 4, 122, 2, 26, GOLDD); }
  E(g, cx, 136, 13, 8, GOLDD); R(g, cx - 13, 136, 26, 30, GOLDD); E(g, cx, 137, 11, 7, lit); R(g, cx - 11, 137, 22, 29, lit); R(g, cx - 1, 130, 2, 36, GOLDD);
  for (const x of [cx - 22, cx + 18]) { R(g, x, 116, 6, 18, HOT); for (let j = 0; j < 3; j++) R(g, x + j, 134 + j, 6 - 2 * j, 1, HOT); P(g, x + 2, 122, GOLD); }
  // bảng tên 2 dòng
  const a = "PORT LUMI", b = "FASHION WEEK", bw = pixWidth(b, 1) + 10;
  box(g, cx - (bw >> 1), 112, bw, 16, ramp(GOLD)); box(g, cx - (bw >> 1) + 1, 113, bw - 2, 14, ramp(PLUM));
  pixText(g, a, cx - (pixWidth(a, 1) >> 1), 114, CREAM, 1); pixText(g, b, cx - (pixWidth(b, 1) >> 1), 120, CREAM, 1);
  // cây cắt tỉa hai bên cửa
  for (const x of [cx - 30, cx + 30]) { ball(g, x, 154, 6, 6, ramp("#4f9a62"), false); box(g, x - 4, 158, 9, 8, ramp(GOLD)); }
}

// một chùm pháo hoa: tâm (x, y), tuổi k (0–1); tia là chuỗi khối 2×2 dài dần, rơi nhẹ, đuôi nhạt dần bằng sắc đậm hơn
function burst(g, x, y, k, c, n = 14, rad = 28) {
  const r = ramp(c);
  if (k < 0.12) { const h = Math.round((1 - k / 0.12) * 40); R(g, x, y + 2, 1, h, r.l); return; }   // pháo bay lên
  const kk = (k - 0.12) / 0.88, d = rad * Math.min(1, kk * 1.8), fall = kk * kk * 12;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    for (let s = 0; s < 4; s++) {
      const dd = d - s * 4; if (dd <= 2) continue;
      const px = Math.round(x + Math.cos(a) * dd), py = Math.round(y + Math.sin(a) * dd + fall);
      if (kk > 0.8 && s === 0 && (i + Math.floor(kk * 20)) % 2) continue;
      R(g, px, py, s === 0 ? 2 : 1, s === 0 ? 2 : 1, s === 0 ? r.h : s === 1 ? r.b : r.d);
    }
  }
  if (kk < 0.2) R(g, x - 2, y - 2, 4, 4, "#fffbe8");
}

// bìa tạp chí trái
function cover(g, img, week) {
  at(g, 12, 6, 160, 186, (t) => {
    box(t, 0, 0, 160, 186, ramp("#ff9fb8")); box(t, 4, 4, 152, 178, ramp(PINK));
    for (let y = 40; y < 178; y += 12) for (let x = 10 + (y % 24 ? 6 : 0); x < 150; x += 12) P(t, x, y, "#ffd6e2");
    const w = pixWidth("LUMI", 6);
    pixText(t, "LUMI", 81 - (w >> 1), 10, ramp(HOT).dd, 6); pixText(t, "LUMI", 80 - (w >> 1), 9, CREAM, 6);
    // khung vòm oải hương sau lưng Lina
    E(t, 80, 74, 34, 24, "#f4eaff"); R(t, 46, 74, 68, 104, "#f4eaff"); E(t, 80, 74, 31, 21, "#ece0ff"); R(t, 49, 74, 62, 104, "#ece0ff");
    if (img) t.drawImage(img, 80 - 36, 178 - 144);
    spark(t, 22, 58, 4, CREAM); spark(t, 138, 52, 3, GOLD); spark(t, 140, 96, 2, CREAM); spark(t, 18, 104, 2, GOLD);
    // dòng chữ bìa
    box(t, 6, 140, 46, 32, ramp(CREAM)); pixText(t, "PORT", 10, 143, PLUM, 1); pixText(t, "LUMI", 10, 151, PLUM, 1); pixText(t, "ICON", 10, 159, ramp(HOT).d, 2);
    box(t, 110, 140, 44, 24, ramp(GOLD)); pixText(t, "STYLE", 114, 143, PLUM, 1); pixText(t, "OF THE", 114, 150, PLUM, 1); pixText(t, "YEAR", 114, 157, PLUM, 1);
    box(t, 110, 166, 44, 10, ramp(PLUM)); pixText(t, "WEEK " + week, 114, 168, GOLD, 1);
    heart(t, 132, 120, 3, HOT, CREAM);
  }, { M: 3, drop: true });
}

export function drawCoverSceneNew(g, img, week, t) {
  t = Math.max(0, t);
  g.imageSmoothingEnabled = false;
  g.drawImage(background(), 0, 0);
  // sao lấp lánh nháy
  for (let i = 0; i < 8; i++) if (Math.floor(t / 400 + i * 1.7) % 3) spark(g, 190 + (i * 47) % 206, 8 + (i * 29) % 70, 1, "#fff6d8");
  // pháo hoa: mỗi chùm sống 1,8 s, lệch pha; ba chùm chính như tờ (hồng, vàng, xanh) + chùm phụ ngẫu nhiên
  const MAIN = [[214, 40, HOT, 30], [268, 30, GOLD, 26], [322, 42, BLUE, 28]];
  MAIN.forEach(([x, y, c, rad], i) => { const life = 1800, k = ((t + i * 600) % life) / life; burst(g, x, y, k, c, 16, rad); });
  for (let i = 0; i < 3; i++) {
    const life = 2200, off = i * 730, k = ((t + off) % life) / life, round = Math.floor((t + off) / life), r = rnd(round * 31 + i * 7);
    burst(g, 200 + Math.floor(r() * 180), 18 + Math.floor(r() * 50), k, FIRE[(i + round) % 4], 10, 14 + Math.floor(r() * 8));
  }
  cover(g, img, week);
  // giấy kim tuyến rơi khắp màn
  for (let i = 0; i < 40; i++) {
    const sp = 18 + (i % 5) * 6, y = ((i * 37 + t / 1000 * sp) % (H + 10)) - 5, x = (i * 71 + Math.sin(t / 700 + i) * 6) % W;
    R(g, Math.round(x), Math.round(y), i % 3 ? 2 : 3, i % 2 ? 1 : 2, [HOT, GOLD, BLUE, LAV, CREAM][i % 5]);
  }
}
