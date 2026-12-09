// Bản vẽ lại phố Neon Y2K theo tờ tham khảo 17 (tham-khao/canh-2/17-neon-y2k.png). Vẽ lại 07/12/2026.
// Bản cũ là drawNeon / drawNeonLight trong song/pho-6.js, giữ nguyên (chọn ở Menu > Hình cảnh, dòng "neon").
// Giữ đúng vùng chạm NY_SPOTS, cửa CURL_DOOR / POP_DOOR, mặt sân khấu STAGE_TOP, chỗ Roxy đứng.
// Ban đêm không phủ một lớp tối lên cả phố như bản cũ: vẽ sẵn một tấm "phố về đêm" (nhà phía sau tím đêm, cửa sổ sáng,
// mặt tiền tối đi một chút, ống neon bật, cửa kính tiệm sáng) rồi hoà dần lên tấm ban ngày theo độ tối của trời.
// Đồ của đêm diễn (bàn DJ, quả cầu disco, áp phích TONIGHT / SOLD OUT) vẽ ở drawShowProps, chỉ hiện vào đêm có diễn.
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { snowCap, pixText, pixWidth } from "./pho.js";
import { R, P, E, ramp, box, inset, ball, glass, heart, put } from "./ve.js";
import { NYW, CURL_DOOR, POP_DOOR, STAGE_TOP } from "./pho-6.js";

const INDIGO = "#3a2f5a", DPURPLE = "#5a4a8a", LILAC = "#c9b6ff", HOT = "#ff6fae", PINK = "#ff8fab", BUBBLE = "#ffc2d1", CHROME = "#d8dcea",
  CYAN = "#7fe8ff", LIME = "#c8f07a", BUTTER = "#ffd86b", PLUM = "#5a3a4a", WHITE = "#fdfdff", CREAM = "#fff6ea", MINT = "#9fdcc0", SKYB = "#bfe8ff";

function at(g, x, y, fn) { g.save(); g.translate(x, y); fn(); g.restore(); }
const obj = (g, x, y, w, h, fn, o = {}) => at(g, x, y, () => put(g, w, h, fn, o));
// sao 5 cánh pixel, bán kính r (tô kín), dùng cho sao trên cổng, đèn sao, phông sân khấu
function star5(g, cx, cy, r, c, hi) {
  g.fillStyle = c;
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const a = Math.atan2(x, -y), d = Math.hypot(x, y), k = Math.cos(Math.PI / 5) / Math.cos(((a % (2 * Math.PI / 5)) + 2 * Math.PI / 5) % (2 * Math.PI / 5) - Math.PI / 5);
    if (d <= r * (0.48 + 0.52 * Math.max(0, (k - 0.81) / 0.19)) + 0.2) g.fillRect(cx + x, cy + y, 1, 1);
  }
  if (hi) { g.fillStyle = hi; g.fillRect(cx - 1, cy - 1, 2, 1); }
}
// sao 5 cánh chỉ có đường viền (sao neon trên phông sân khấu)
function starLine(g, cx, cy, r, c) {
  const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
  g.fillStyle = c;
  for (let i = 0; i < 10; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % 10], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0));
    for (let j = 0; j <= n; j++) g.fillRect(Math.round(x0 + (x1 - x0) * j / n) - 1, Math.round(y0 + (y1 - y0) * j / n) - 1, 2, 2);
  }
}
function sparkle(g, x, y, c) { R(g, x, y - 2, 1, 5, c); R(g, x - 2, y, 5, 1, c); }

// ================= phía sau: nhà cao tầng + hàng cây (ngày / đêm) =================
const BLOCKS = [[0, 70, 30], [62, 60, 52], [118, 44, 18], [250, 54, 44], [300, 70, 60], [470, 64, 34], [520, 50, 56],
  [880, 70, 40], [948, 56, 24], [1000, 66, 50], [1062, 52, 30], [1110, 70, 14], [1176, 60, 44], [1232, 62, 26], [1290, 54, 54], [1380, 80, 20], [1458, 56, 40], [1506, 54, 12]];
function backdrop(g, season, night) {
  const winter = season === "winter";
  const lo = ramp(night ? "#352c66" : "#e2d8fa");
  R(g, 0, 96, NYW, 66, lo.b); for (let x = 4; x < NYW; x += 14) for (let y = 102; y < 140; y += 12) R(g, x, y, 5, 5, night ? ((x + y) % 3 ? "#e8c070" : "#2c2458") : lo.d);
  BLOCKS.forEach(([x, w, top], i) => {
    const c = night ? ["#41367a", "#4a3d88", "#3a3170"][i % 3] : ["#d9ccff", "#e8ddff", "#cfc2f6"][i % 3], r = ramp(c);
    R(g, x - 1, top - 1, w + 2, 162 - top, r.o); R(g, x, top, w, 161 - top, r.b); R(g, x, top, w, 2, r.l); R(g, x + w - 3, top, 3, 161 - top, r.d);
    if (winter) R(g, x, top - 2, w, 2, "#ffffff");
    for (let y = top + 8, row = 0; y < 150; y += 12, row++) for (let xx = x + 6, col = 0; xx < x + w - 9; xx += 12, col++) {
      const lit = night && ((i * 7 + row * 3 + col * 5) % 4 !== 0);
      R(g, xx, y, 6, 6, night ? (lit ? ((row + col + i) % 5 ? "#ffd98a" : "#ffb8d8") : "#2c2458") : r.d);
      R(g, xx + 1, y + 1, 4, 4, night ? (lit ? ((row + col + i) % 5 ? "#ffe9b8" : "#ffd6ea") : "#352c66") : "#eef6ff");
    }
  });
  // toà kính cao phía sau PIXEL POP (khung ô kính xanh, đêm sáng vài ô)
  const gx = 604, gw = 262, gl = ramp(night ? "#4e5aa8" : "#bcd0ff"), fr = ramp(night ? "#6a74b8" : "#e6ecff");
  R(g, gx - 1, -1, gw + 2, 60, gl.o); R(g, gx, 0, gw, 58, gl.b);
  for (let x = gx; x < gx + gw; x += 22) { R(g, x, 0, 2, 58, fr.b); }
  for (let y = 10; y < 58; y += 16) R(g, gx, y, gw, 2, fr.b);
  for (let i = 0; i < 12; i++) { const x = gx + 6 + i * 22; for (let k = 0; k < 8; k++) P(g, x + k, 26 - k, night ? "#7a86c8" : "#e8f2ff"); }
  if (night) for (const [x, y] of [[626, 12], [692, 28], [758, 12], [824, 28], [648, 44]]) R(g, x, y, 18, 12, "#ffe2a8");
  // hàng cây tròn phía sau, che kín chân trời
  const lf = ramp(night ? "#2f5c62" : winter ? "#9ab8a8" : season === "autumn" ? "#e0a860" : "#86cfa0");
  for (let x = -10, i = 0; x < NYW + 20; x += 26, i++) {
    const cy = 128 + (i % 3) * 5, rr = 16 + (i % 2) * 3;
    E(g, x + 1, cy + 1, rr, rr, lf.d); E(g, x, cy, rr, rr, lf.b); E(g, x - 4, cy - 5, rr * 0.55, rr * 0.5, lf.l);
    if (winter) R(g, x - 8, cy - rr + 1, 16, 2, "#ffffff");
  }
  R(g, 0, 140, NYW, 22, lf.d);
}

// ================= vỉa hè + đường =================
function pavement(g, winter) {
  const tl = ramp("#e6ddf8"), tl2 = ramp("#d8ccf2");
  R(g, 0, 158, NYW, 32, tl.b);
  for (let row = 0; row < 2; row++) for (let x = row ? -14 : 0, i = 0; x < NYW; x += 28, i++) {
    const y0 = 159 + row * 15, c = (i + row) % 2 ? tl : tl2;
    R(g, x, y0, 28, 15, c.b); R(g, x, y0, 28, 1, c.h); R(g, x, y0, 1, 15, c.l); R(g, x + 27, y0, 1, 15, c.d); R(g, x, y0 + 14, 28, 1, c.d);
  }
  R(g, 0, 158, NYW, 2, ramp(LILAC).d);
  const cb = ramp("#b8a8e0"); R(g, 0, 189, NYW, 4, cb.b); R(g, 0, 189, NYW, 1, cb.h); R(g, 0, 192, NYW, 1, cb.dd);
  const rd = ramp("#5e5680"); R(g, 0, 193, NYW, RH - 193, rd.b); R(g, 0, 193, NYW, 1, rd.dd);
  for (let x = 10; x < NYW; x += 44) R(g, x, 197, 20, 2, "#e8e4f6");
  if (winter) for (let x = 0; x < NYW; x += 9) { R(g, x, 187, 7 + (x % 4), 2, "#ffffff"); R(g, x + 2, 186, 3, 1, "#ffffff"); }
}
// chậu vuông crôm có bụi cây tròn
function planter(g, x, season) {
  const winter = season === "winter";
  obj(g, x, 128, 30, 34, (t) => {
    const lf = ramp(winter ? "#8fae9a" : "#7cc46a"), pt = ramp("#eef0fa");
    ball(t, 15, 12, 13, 11, lf); for (const [a, b] of [[8, 8], [20, 6], [14, 16]]) R(t, a, b, 2, 2, lf.h);
    if (winter) R(t, 6, 1, 18, 2, "#ffffff");
    box(t, 3, 20, 24, 14, pt); R(t, 3, 23, 24, 1, pt.d); R(t, 5, 25, 1, 7, pt.h);
  }, { floor: [3, 27] });
}

// ================= biển MAP: tấm hồng hình mũi tên trên cột crôm =================
function mapSign(g) {
  const m = ramp(CHROME), x = 22;
  box(g, x - 2, 132, 4, B - 132, m); box(g, x - 6, B - 4, 13, 4, ramp(LILAC));
  obj(g, 4, 116, 46, 20, (t) => {
    const s = ramp(BUBBLE);
    t.fillStyle = s.b; t.beginPath(); t.moveTo(0, 0); t.lineTo(36, 0); t.lineTo(46, 10); t.lineTo(36, 20); t.lineTo(0, 20); t.fill();
    R(t, 2, 2, 34, 1, s.h); R(t, 0, 17, 36, 3, s.d);
    pixText(t, "MAP", 9, 6, PLUM, 2);
  }, { M: 2, drop: true });
}

// ================= cổng NEON Y2K: vòm crôm, bảng tên cong trên đỉnh, lối đi vào công viên =================
function gate(g, season, night) {
  const winter = season === "winter", m = ramp(CHROME);
  // lối đi lát ô vào sâu bên trong (phối cảnh), hai hàng rào cây thấp
  const pv = ramp(night ? "#6a5c9e" : "#dcd0f6");
  for (let y = 118; y < 160; y++) { const k = (y - 118) / 42, hw = Math.round(22 + k * 66); R(g, 155 - hw, y, hw * 2, 1, (y % 6) ? pv.b : pv.d); }
  const hd = ramp(night ? "#2f5c62" : winter ? "#a8c4b4" : "#7cc46a");
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const y = 120 + i * 7, x = 155 + s * (26 + i * 11); ball(g, x, y, 6 + i, 4 + i * 0.6, hd, false); }
  // hai trụ crôm có rãnh sáng
  for (const px of [64, 236]) { box(g, px, 34, 12, B - 34, m); R(g, px + 3, 40, 2, B - 50, m.h); R(g, px + 8, 40, 1, B - 50, m.d); box(g, px - 3, B - 8, 18, 8, ramp(LILAC)); box(g, px - 2, 30, 16, 6, m); }
  // vòm cong
  for (let i = 0; i <= 92; i++) { const x = 64 + i * 2, y = 34 - Math.round(Math.sin(i / 92 * Math.PI) * 14); R(g, x, y, 2, 6, i % 2 ? m.b : m.l); R(g, x, y, 2, 1, m.h); R(g, x, y + 6, 2, 1, m.dd); }
  // bảng tên cong hồng đậm (chữ neon vẽ ở lights)
  const bw = 132, bx = 155 - bw / 2;
  obj(g, bx, 22, bw, 26, (t) => {
    const r = ramp("#c2367a");
    for (let i = 0; i < bw; i++) { const dy = Math.round(Math.sin(i / (bw - 1) * Math.PI) * 6); R(t, i, 6 - dy, 1, 20, i < 2 || i > bw - 3 ? r.d : r.b); R(t, i, 6 - dy, 1, 1, r.l); R(t, i, 24 - dy, 1, 2, r.dd); }
  }, { M: 2, drop: true });
  if (winter) { for (let i = 0; i <= 92; i += 2) { const x = 64 + i * 2, y = 34 - Math.round(Math.sin(i / 92 * Math.PI) * 14); R(g, x, y - 2, 4, 2, "#ffffff"); } }
}

// ================= LUMI CURL (284–524): mặt tiền trắng, băng tên hồng, mái hiên sọc, cửa sổ bàn trang điểm + gương bóng đèn + ghế salon =================
function curl(g, season) {
  const winter = season === "winter", pk = ramp(BUBBLE), hot = ramp(PINK), wt = ramp("#fbf6ff");
  box(g, 288, 42, 232, 118, wt);
  for (let y = 46; y < 158; y += 10) R(g, 290, y, 228, 1, wt.d);   // ván ốp ngang
  box(g, 282, 36, 244, 10, pk); R(g, 282, 44, 244, 2, hot.d); if (winter) snowCap(g, 282, 36, 244);
  // băng tên hồng (chữ + tim neon ở lights)
  const bn = ramp("#e0508f"); obj(g, 302, 50, 204, 22, (t) => { box(t, 0, 0, 204, 22, bn); R(t, 3, 3, 198, 1, bn.l); }, { M: 2, drop: true });
  // mái hiên sọc hồng–trắng có mép vỏ sò, chỉ trên cửa sổ
  obj(g, 294, 78, 150, 18, (t) => {
    for (let i = 0; i < 150; i += 10) { const c = (i / 10) % 2 ? ramp("#fff6fa") : hot; R(t, i, 0, 10, 12, c.b); R(t, i, 0, 10, 1, c.h); E(t, i + 5, 12, 5, 4, c.b); R(t, i + 9, 1, 1, 11, c.d); }
  }, { M: 2, drop: true });
  if (winter) R(g, 294, 76, 150, 2, "#ffffff");
  // cửa sổ: tường hồng nhạt, bàn trang điểm có chai, gương tròn viền bóng đèn, ghế salon hồng
  R(g, 298, 98, 142, 60, hot.o); R(g, 300, 100, 138, 56, "#fbe2f0");
  for (let x = 304; x < 436; x += 12) R(g, x, 100, 6, 56, "#f6d6ea");
  // bàn + chai
  box(g, 304, 128, 40, 5, ramp("#fff6fa")); R(g, 307, 133, 2, 22, wt.d); R(g, 338, 133, 2, 22, wt.d);
  for (const [cx, c, h] of [[310, LILAC, 10], [318, PINK, 8], [326, CYAN, 11]]) { box(g, cx, 128 - h, 6, h, ramp(c)); R(g, cx + 2, 126 - h, 2, 2, ramp(c).d); }
  // gương tròn với vòng bóng đèn
  ball(g, 372, 118, 17, 17, ramp(BUTTER)); E(g, 372, 118, 13, 13, "#e4f4ff");
  for (let i = 0; i < 8; i++) P(g, 364 + i, 116 - i, "#ffffff");
  for (let a = 0; a < 12; a++) { const x = Math.round(372 + Math.cos(a / 12 * 6.283) * 16), y = Math.round(118 + Math.sin(a / 12 * 6.283) * 16); R(g, x - 1, y - 1, 3, 3, "#fff6d0"); }
  // ghế salon
  const ch = ramp(PINK);
  box(g, 398, 110, 22, 24, ch); R(g, 400, 112, 18, 2, ch.l); box(g, 394, 130, 30, 8, ch); box(g, 392, 124, 6, 12, ch); box(g, 420, 124, 6, 12, ch);
  R(g, 408, 138, 3, 10, ramp(CHROME).d); box(g, 400, 147, 19, 3, ramp(CHROME));
  R(g, 298, 156, 142, 3, ramp("#fff6fa").d);
  // cửa hồng, kính ô 2×3
  const dx = CURL_DOOR;
  R(g, dx - 24, 94, 48, 66, wt.b); R(g, dx - 23, 95, 46, 1, wt.d);
  box(g, dx - 20, 98, 40, 62, hot); inset(g, dx - 15, 103, 30, 34, ramp("#fff0f6"));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) glass(g, dx - 13 + c * 14, 105 + r * 11, 12, 9, "#d8eeff");
  inset(g, dx - 15, 141, 30, 14, ramp(hot.l)); R(g, dx + 13, 140, 3, 5, BUTTER);
  // bậc + hai chậu nhỏ
  box(g, 286, 157, 236, 4, ramp("#ece6f6"));
}

// ================= đèn sao: cột crôm cao, ngôi sao vàng to trên đỉnh =================
const LAMP_X = [546, 1500];
function starLamp(g, x, winter) {
  const m = ramp(CHROME);
  box(g, x - 2, 42, 5, B - 42, m); R(g, x - 1, 46, 1, B - 52, m.h); box(g, x - 7, B - 5, 15, 5, ramp(LILAC)); box(g, x - 4, 40, 9, 4, m);
  obj(g, x - 11, 18, 23, 22, (t) => { star5(t, 11, 11, 11, BUTTER, "#fff6d0"); }, { M: 2 });
  if (winter) R(g, x - 4, 18, 9, 2, "#ffffff");
}

// ================= PIXEL POP (566–894): khối hồng tím, bảng tên khung tối, mái hiên sọc pastel, cửa kính ma-nơ-canh, cửa đôi tim neon =================
function dressForm(g, mx, top, bot, pants, starTee) {
  const t = ramp(top), b = ramp(bot);
  R(g, mx - 1, 140, 3, 9, "#8a8aa0"); R(g, mx - 7, 148, 15, 3, "#8a8aa0");
  E(g, mx, 101, 3, 2, "#efe0cc"); R(g, mx - 2, 102, 5, 3, "#d8c4a8");
  box(g, mx - 9, 105, 19, 12, t); R(g, mx - 12, 106, 4, 6, t.b); R(g, mx + 9, 106, 4, 6, t.d);
  if (starTee) star5(g, mx, 110, 3, PINK);
  if (pants) {
    box(g, mx - 9, 117, 9, 24, b); box(g, mx + 1, 117, 9, 24, b); R(g, mx - 10, 116, 21, 2, b.d);
    box(g, mx - 11, 124, 4, 6, b); box(g, mx + 8, 124, 4, 6, b);   // túi hộp quần cargo
  } else { box(g, mx - 10, 117, 21, 23, b); R(g, mx, 106, 1, 34, t.d); }
}
function pixelPop(g, season) {
  const winter = season === "winter", m = ramp(CHROME), pk = ramp("#f6c6e6"), wt = ramp(WHITE);
  box(g, 570, 50, 320, 110, pk);
  for (let y = 60; y < 156; y += 12) R(g, 572, y, 316, 1, pk.d);
  box(g, 564, 44, 332, 8, m); if (winter) snowCap(g, 564, 44, 332);
  for (const px of [570, 882]) box(g, px, 52, 8, 108, m);
  // bảng tên: khung bo tím đêm viền hồng (chữ + bướm neon vẽ ở lights)
  obj(g, 618, 52, 224, 26, (t) => { const f = ramp("#2e2450"); box(t, 0, 0, 224, 26, ramp(PINK)); box(t, 3, 3, 218, 20, f); E(t, 3, 13, 3, 10, ramp(PINK).b); E(t, 221, 13, 3, 10, ramp(PINK).b); }, { M: 3, drop: true });
  // mái hiên sọc hồng / trắng / xanh lơ
  obj(g, 580, 80, 302, 16, (t) => {
    const cols = [PINK, "#fff6fa", "#a8e6ff", "#fff6fa"];
    for (let i = 0; i < 302; i += 10) { const c = ramp(cols[(i / 10) % 4]); R(t, i, 0, 10, 10, c.b); R(t, i, 0, 10, 1, c.h); E(t, i + 5, 10, 5, 3, c.b); R(t, i + 9, 1, 1, 9, c.d); }
  }, { M: 2, drop: true });
  if (winter) R(g, 580, 78, 302, 2, "#ffffff");
  // cửa kính lớn: nền ánh hologram, áo baby-tee sao + quần cargo tím, bộ nỉ hồng
  R(g, 584, 100, 216, 58, m.o); R(g, 586, 102, 212, 54, m.b);
  R(g, 588, 104, 208, 50, "#ece6ff");
  for (let i = 0; i < 9; i++) for (let k = 0; k < 26; k++) R(g, 588 + i * 26 + k, 104 + Math.round(k * 1.9), 1, Math.max(0, 50 - Math.round(k * 1.9)) > 0 ? 2 : 0, ["#f6dcff", "#dcecff", "#ffe0f0"][i % 3]);
  dressForm(g, 650, WHITE, "#8a86d0", true, true); dressForm(g, 724, PINK, "#ff9fc6", true, false);
  R(g, 724, 106, 1, 34, ramp(PINK).d);   // khoá kéo áo nỉ
  for (const [sx, sy] of [[616, 112], [688, 122], [766, 110], [604, 140], [780, 138]]) sparkle(g, sx, sy, "#ffffff");
  R(g, 584, 154, 216, 4, m.b); R(g, 584, 154, 216, 1, m.h);
  // cửa đôi kính (tim neon dán kính vẽ ở lights)
  const dx = POP_DOOR;
  R(g, dx - 29, 98, 58, 62, m.o); box(g, dx - 27, 100, 54, 60, m);
  glass(g, dx - 24, 103, 23, 56, "#d6e4ff"); glass(g, dx + 1, 103, 23, 56, "#d6e4ff");
  R(g, dx - 1, 103, 2, 56, m.d); R(g, dx - 5, 126, 2, 8, m.dd); R(g, dx + 3, 126, 2, 8, m.dd);
  R(g, 572, 157, 316, 3, ramp("#ece6f6").b);
}

// ================= buồng chụp ảnh PHOTO (904–976) =================
function photoBooth(g, season) {
  const m = ramp(CHROME), lv = ramp("#e6defa");
  box(g, 906, 64, 68, 96, lv); R(g, 952, 66, 1, 92, lv.d);
  obj(g, 902, 50, 76, 18, (t) => { box(t, 0, 0, 76, 18, ramp(PINK)); box(t, 3, 3, 70, 12, ramp("#2e2450")); }, { M: 2, drop: true });
  const cu = ramp(HOT); R(g, 910, 74, 40, 2, m.d);
  for (let x = 910; x < 950; x += 5) { R(g, x, 76, 5, 76, cu.b); R(g, x, 76, 1, 76, cu.l); R(g, x + 4, 76, 1, 76, cu.d); }
  star5(g, 930, 116, 4, BUTTER, "#fff6d0");
  inset(g, 956, 80, 14, 16, m); R(g, 959, 83, 8, 10, "#2e2450");
  inset(g, 956, 104, 14, 30, m); R(g, 959, 112, 8, 20, WHITE); for (let i = 0; i < 3; i++) R(g, 960, 113 + i * 6, 6, 5, [BUBBLE, CYAN, BUTTER][i]);
  box(g, 904, 156, 72, 4, m);
  if (season === "winter") R(g, 902, 48, 76, 3, "#ffffff");
}

// ================= máy bán nước hồng (984–1036) =================
function vending(g, season) {
  const pk = ramp("#ffd0e4"), m = ramp(CHROME);
  box(g, 986, 74, 48, 86, pk); R(g, 988, 76, 44, 2, pk.h);
  R(g, 989, 80, 30, 50, pk.o); glass(g, 990, 81, 28, 48, "#e8f6ff");
  for (let r = 0; r < 4; r++) { R(g, 990, 92 + r * 12, 28, 1, pk.d); for (let c = 0; c < 4; c++) { const cr = ramp([HOT, LIME, BUTTER, LILAC, CYAN, MINT][(r * 4 + c) % 6]); box(g, 992 + c * 6, 83 + r * 12, 5, 9, cr); R(g, 993 + c * 6, 82 + r * 12, 3, 1, cr.d); } }
  for (let i = 0; i < 5; i++) { box(g, 1022, 84 + i * 8, 8, 5, i % 2 ? ramp(LIME) : ramp(CYAN)); }
  inset(g, 1022, 126, 8, 4, ramp(PLUM));
  inset(g, 992, 138, 26, 12, ramp("#e0b0c8"));
  box(g, 984, 156, 52, 4, m);
  if (season === "winter") R(g, 986, 72, 48, 3, "#ffffff");
}

// ================= sân khấu dựng tạm (1050–1262): hai tháp giàn crôm, vòm giàn, phông tối có sao neon, loa, bục có đèn, dây chắn =================
function truss(g, x, y0, y1) {
  const m = ramp("#c8cce0");
  R(g, x, y0, 2, y1 - y0, m.b); R(g, x + 8, y0, 2, y1 - y0, m.d);
  for (let y = y0; y < y1 - 8; y += 8) { for (let k = 0; k < 8; k++) { P(g, x + 1 + k, y + k, m.l); P(g, x + 8 - k, y + k, m.d); } R(g, x, y, 10, 1, m.b); }
}
function ropePost(g, x) { const m = ramp(CHROME); box(g, x - 2, 158, 4, 26, m); ball(g, x, 157, 3, 3, m); box(g, x - 5, 183, 11, 3, m); }
function rope(g, x0, x1) { for (let x = x0; x <= x1; x++) { const k = (x - x0) / (x1 - x0), y = Math.round(160 + Math.sin(k * Math.PI) * 6); R(g, x, y, 1, 2, "#e0508f"); P(g, x, y, "#ff8fbf"); } }
function stage(g, season) {
  const winter = season === "winter", lv = ramp("#d8ccf6"), pk = ramp(BUBBLE);
  // phông tối
  box(g, 1074, 64, 164, 70, ramp("#2e2a5e"));
  for (const [sx, sy] of [[1084, 74], [1228, 76], [1098, 122], [1216, 118], [1090, 98], [1222, 98]]) sparkle(g, sx, sy, "#8a86d0");
  // tháp giàn + vòm giàn
  truss(g, 1056, 38, 160); truss(g, 1246, 38, 160);
  for (let i = 0; i <= 95; i++) { const x = 1058 + i * 2, y = 34 - Math.round(Math.sin(i / 95 * Math.PI) * 10); R(g, x, y, 2, 2, "#c8cce0"); R(g, x, y + 7, 2, 1, "#a8acc8"); if (i % 4 === 0) { R(g, x, y + 2, 1, 5, "#b8bcd4"); } }
  // bảng TONIGHT khung hồng (chữ neon ở lights)
  obj(g, 1106, 44, 100, 22, (t) => { box(t, 0, 0, 100, 22, ramp(PINK)); box(t, 3, 3, 94, 16, ramp("#2e2450")); }, { M: 2, drop: true });
  // bục hai tầng
  box(g, 1068, STAGE_TOP, 176, 10, lv); R(g, 1070, STAGE_TOP + 2, 172, 1, lv.h);
  box(g, 1072, STAGE_TOP + 10, 168, 20, pk);
  for (let x = 1090; x < 1240; x += 30) R(g, x, STAGE_TOP + 12, 1, 16, pk.d);
  // hai loa trên bục
  for (const px of [1074, 1214]) { box(g, px, 96, 24, 34, ramp("#3a335e")); ball(g, px + 12, 106, 5, 5, ramp("#6a62a0")); ball(g, px + 12, 120, 7, 7, ramp("#6a62a0")); P(g, px + 12, 120, CYAN); }
  // dây chắn nhung hồng hai bên
  ropePost(g, 1044); ropePost(g, 1066); rope(g, 1044, 1066);
  ropePost(g, 1248); ropePost(g, 1270); rope(g, 1248, 1270);
  if (winter) { R(g, 1068, STAGE_TOP - 2, 176, 2, "#ffffff"); R(g, 1058, 30, 192, 2, "#ffffff"); }
}
// toạ độ bóng đèn dây (vắt giữa hai tháp) và đèn trên mép bục: tắt nhạt ban ngày, sáng ban đêm
const BULBS = [];
for (const [x0, x1] of [[1062, 1156], [1156, 1250]]) for (let i = 0; i <= 6; i++) { const k = i / 6, x = Math.round(x0 + (x1 - x0) * k), y = Math.round(40 + Math.sin(k * Math.PI) * 10); if (!BULBS.some(([a]) => a === x)) BULBS.push([x, y]); }
const STAGE_BULBS = () => [1092, 1124, 1156, 1188, 1220].map((x) => [x, STAGE_TOP + 20]);   // hàm: pho-6.js và file này nạp vòng nhau

// ================= xe đồ ăn quay đầu sang trái, quả cầu disco trên nóc, biển quảng cáo phía sau, bảng menu (1276–1470) =================
function billboard(g) {
  const m = ramp(CHROME), bx = 1318, by = 6;
  for (const px of [bx + 20, bx + 88]) box(g, px, by + 44, 4, 30, m);
  box(g, bx, by, 112, 46, m); R(g, bx + 3, by + 3, 106, 40, "#ffd6ea");
  for (let y = 0; y < 40; y += 8) for (let x = (y / 8) % 2 ? 8 : 0; x < 106; x += 16) R(g, bx + 3 + x, by + 3 + y, Math.min(8, 106 - x), 8, "#ffc2e0");
  obj(g, bx + 40, by + 10, 32, 28, (t) => { const s = ramp(WHITE); box(t, 8, 0, 16, 28, s); box(t, 0, 2, 9, 10, s); box(t, 23, 2, 9, 10, s); R(t, 13, 0, 6, 2, s.d); star5(t, 16, 14, 5, PINK); }, { M: 2 });
  for (const [sx, sy] of [[bx + 16, by + 14], [bx + 92, by + 30], [bx + 86, by + 12]]) sparkle(g, sx, sy, "#ffffff");
}
function truck(g, season) {
  const winter = season === "winter", wt = ramp("#fff4fa"), pk = ramp(BUBBLE), m = ramp(CHROME);
  // thân hộp
  box(g, 1322, 66, 120, 86, wt); R(g, 1322, 126, 120, 6, pk.b); R(g, 1322, 132, 120, 1, pk.d);
  // đầu xe bên trái: kính chắn gió, cửa
  obj(g, 1280, 90, 46, 62, (t) => {
    t.fillStyle = wt.b; t.beginPath(); t.moveTo(14, 0); t.lineTo(46, 0); t.lineTo(46, 62); t.lineTo(0, 62); t.lineTo(0, 26); t.fill();
    R(t, 15, 1, 30, 1, wt.h); R(t, 0, 36, 46, 6, pk.b);
    t.fillStyle = "#cfe6ff"; t.beginPath(); t.moveTo(16, 6); t.lineTo(40, 6); t.lineTo(40, 26); t.lineTo(6, 26); t.fill();
    for (let i = 0; i < 6; i++) P(t, 22 + i, 22 - i * 2, "#ffffff");
    R(t, 34, 30, 6, 2, wt.d); R(t, 1, 50, 6, 4, BUTTER);
  }, { M: 2 });
  // ô bán + mái hiên sọc + đồ trên quầy
  R(g, 1338, 84, 90, 32, wt.o); R(g, 1340, 86, 86, 28, "#ffe8c8");
  for (const [cx, c, h] of [[1346, BUTTER, 12], [1356, HOT, 10], [1366, LILAC, 12], [1400, CYAN, 9]]) { box(g, cx, 112 - h, 7, h, ramp(c)); E(g, cx + 3.5, 112 - h, 3, 2, wt.h); }
  box(g, 1378, 100, 16, 12, ramp("#e8a868")); R(g, 1378, 104, 16, 2, "#a8d878");   // bánh mì kẹp
  box(g, 1336, 112, 94, 5, ramp("#fff6ea"));
  obj(g, 1334, 72, 98, 14, (t) => { for (let i = 0; i < 98; i += 7) { const c = (i / 7) % 2 ? ramp("#fff6fa") : ramp(PINK); R(t, i, 0, 7, 9, c.b); R(t, i, 0, 7, 1, c.h); E(t, i + 3.5, 9, 3.5, 3, c.b); } }, { M: 2, drop: true });
  heart(g, 1376, 134, 4, "#ffffff", null); heart(g, 1377, 135, 3, PINK, "#ffd6e6");
  // bánh xe
  for (const wx of [1306, 1412]) { E(g, wx, 152, 11, 11, "#3a335e"); E(g, wx, 152, 5, 5, m.b); P(g, wx - 2, 149, m.h); }
  // quả cầu disco trên nóc
  R(g, 1358, 58, 2, 8, m.d); ball(g, 1359, 50, 9, 9, ramp("#d8dcf0"));
  for (let y = 42; y < 59; y += 3) for (let x = 1351; x < 1368; x += 3) if ((x + y) % 2) R(g, x, y, 2, 2, "#f4f6ff");
  if (winter) { R(g, 1322, 64, 120, 3, "#ffffff"); R(g, 1294, 88, 32, 2, "#ffffff"); }
  // bảng menu chữ A có bánh mì kẹp
  obj(g, 1448, 132, 26, 44, (t) => {
    const wd = ramp("#e0b070"); box(t, 2, 0, 22, 32, wd); inset(t, 5, 3, 16, 26, ramp("#fff6ea"));
    E(t, 13, 10, 6, 3, "#e8a868"); R(t, 7, 12, 12, 2, "#a8d878"); R(t, 7, 14, 12, 2, "#c86a4a"); E(t, 13, 17, 6, 2, "#e8a868");
    for (let y = 21; y < 27; y += 3) R(t, 8, y, 10, 1, PLUM);
    R(t, 2, 32, 3, 12, wd.d); R(t, 21, 32, 3, 12, wd.d);
  }, { floor: [0, 26] });
}

// ================= ống neon, bóng đèn: on = sáng (đêm), tắt = màu nhạt (ngày) =================
const OFF = { [HOT]: "#f4a8cc", [CYAN]: "#c8eef8", [LIME]: "#e2f2c8", [BUTTER]: "#f0d890", [LILAC]: "#e2d8f8", [WHITE]: "#f6e8f2", [PINK]: "#f8c6d8" };
const tube = (c, on) => on ? c : OFF[c] || c;
function neonText(g, s, x, y, c, on, k = 2) { if (on) pixText(g, s, x + 1, y + 1, ramp(c).dd, k); pixText(g, s, x, y, tube(c, on), k); }
function butterfly(g, x, y, c1, c2) {
  for (const s of [-1, 1]) { E(g, x + s * 6, y - 3, 5, 5, c1); E(g, x + s * 5, y + 5, 3, 4, c1); E(g, x + s * 6, y - 3, 2.5, 2.5, c2); }
  R(g, x, y - 5, 1, 13, c2); P(g, x - 2, y - 8, c2); P(g, x + 2, y - 8, c2);
}
function bulb(g, x, y, c, on) { R(g, x - 1, y - 2, 3, 1, "#8a86a8"); ball(g, x, y + 1, 2.5, 2.5, ramp(on ? c : "#ece6f6"), on); }
function lights(g, on) {
  // cổng: chữ NEON Y2K trắng trên bảng hồng, năm sao vàng
  const s = "NEON Y2K", sw = pixWidth(s, 2);
  neonText(g, s, Math.round(155 - sw / 2), 34, WHITE, on);
  for (const [x, y] of [[103, 14], [129, 8], [155, 6], [181, 8], [207, 14]]) star5(g, x, y, 5, tube(BUTTER, on), on ? "#fff6d0" : null);
  // LUMI CURL: chữ trắng + hai tim
  const c = "LUMI CURL", cw = pixWidth(c, 2);   // băng tên hồng đậm để chữ trắng đọc được cả ban ngày
  neonText(g, c, Math.round(404 - cw / 2), 57, WHITE, on);
  heart(g, 316, 56, 4, tube(WHITE, on)); heart(g, 482, 56, 4, tube(WHITE, on));
  for (const x of LAMP_X) if (on) star5(g, x, 29, 11, "#ffe48a", "#ffffff");
  // PIXEL POP + bướm
  const p = "PIXEL POP", pw = pixWidth(p, 3);
  neonText(g, p, Math.round(718 - pw / 2), 58, HOT, on, 3);
  butterfly(g, 818, 65, tube(HOT, on), tube(WHITE, on));
  for (const [hx, hy] of [[POP_DOOR - 18, 118], [POP_DOOR + 6, 118]]) heart(g, hx, hy, 5, tube(HOT, on));
  // PHOTO
  neonText(g, "PHOTO", 940 - Math.round(pixWidth("PHOTO", 2) / 2), 54, WHITE, on);
  // sân khấu: TONIGHT, sao lớn trên phông, dây đèn, đèn mép bục
  neonText(g, "TONIGHT", 1156 - Math.round(pixWidth("TONIGHT", 2) / 2), 50, WHITE, on);
  starLine(g, 1156, 103, 22, tube(BUTTER, on));
  BULBS.forEach(([x, y], i) => bulb(g, x, y, i % 2 ? "#ffe48a" : "#fff0c0", on));
  for (const [x, y] of STAGE_BULBS()) bulb(g, x, y, "#fff0c0", on);
  // xe đồ ăn: SNACKS
  neonText(g, "SNACKS", 1383 - Math.round(pixWidth("SNACKS", 1) / 2), 90, PINK, on, 1);
}

// ================= ghép =================
function front(g, season) {
  const winter = season === "winter";
  pavement(g, winter);
  mapSign(g);
  // 8.1: chỗ chậu cây sau cổng giờ là máy gacha thường (vẽ riêng ở song/gacha-thuong-ve.js)
  curl(g, season);
  planter(g, 524, season);
  pixelPop(g, season);
  photoBooth(g, season);
  vending(g, season);
  billboard(g);
  stage(g, season);
  truck(g, season);
  for (const x of LAMP_X) starLamp(g, x, winter);
  planter(g, 1474, season);
}
export function drawNeonNew(season = "spring") {
  const c = document.createElement("canvas"); c.width = NYW; c.height = RH;
  const g = c.getContext("2d");
  backdrop(g, season, false);
  gate(g, season, false);
  front(g, season);
  lights(g, false);
  return c;
}

// tấm phố về đêm (giữ một bản cho mỗi mùa × mở/đóng cửa)
const LIT = () => [[300, 100, 138, 56], [588, 104, 208, 50], [990, 81, 28, 48], [1340, 86, 86, 28], [POP_DOOR - 24, 103, 47, 56]];
const nightCache = new Map();
function nightLayer(season, open, on = true) {
  const key = season + "|" + open + "|" + on;
  if (nightCache.has(key)) return nightCache.get(key);
  const c = document.createElement("canvas"); c.width = NYW; c.height = RH;
  const g = c.getContext("2d");
  backdrop(g, season, true);
  gate(g, season, true);
  // mặt tiền vẽ như ban ngày rồi phủ tím đêm (chỉ trên mặt vật, không phủ trời)
  const f = document.createElement("canvas"); f.width = NYW; f.height = RH;
  const fg = f.getContext("2d"); front(fg, season);
  fg.globalCompositeOperation = "source-atop"; fg.fillStyle = "rgba(40,26,90,.5)"; fg.fillRect(0, 0, NYW, RH);
  g.drawImage(f, 0, 0);
  // cửa kính sáng (mở cửa sáng hơn), máy bán nước luôn sáng
  LIT().forEach(([x, y, w, h], i) => { g.fillStyle = `rgba(255,222,240,${i === 2 ? 0.45 : open ? 0.45 : 0.14})`; g.fillRect(x, y, w, h); });
  lights(g, on);
  nightCache.set(key, c);
  return c;
}
// C5.2 (09/12): cảnh mở đầu Chapter 5 dùng thẳng tấm phố đêm; on = false: ống neon chưa bật (chữ NEON Y2K bật từng chữ)
export const neonNight = (season = "spring", open = true, on = true) => nightLayer(season, open, on);
// ban đêm: hoà tấm phố về đêm lên phố ban ngày theo độ tối của trời
export function drawNeonLightNew(g, cam, vw, min, season, open) {
  const d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return;
  g.save(); g.globalAlpha = Math.min(1, d * 1.15); g.drawImage(nightLayer(season, !!open), -cam, 0); g.restore();
}

// ================= đồ đêm diễn (vẽ trước người, sau bảng chủ đề): s = { show: hôm nay có diễn, live: đang trong giờ, done: Lina diễn rồi } =================
export function drawShowProps(g, cam, now, s) {
  if (!s.show || 1300 - cam < -40 || 1020 - cam > g.canvas.width + 40) return;
  g.save(); g.translate(-cam, 0);
  // áp phích treo ở tháp giàn trái: TONIGHT có sao; Lina diễn xong thì đóng dấu SOLD OUT
  obj(g, 1022, 92, 32, 36, (t) => {
    box(t, 0, 0, 33, 36, ramp("#6a4ab8")); R(t, 2, 2, 29, 32, "#7a5ac8");
    star5(t, 16, 11, 6, BUTTER, "#fff6d0"); for (const [x, y] of [[5, 5], [27, 7], [6, 30], [26, 31]]) P(t, x, y, "#ffffff");
    R(t, 2, 20, 28, 9, PINK); pixText(t, "TONIGHT", 2, 22, "#ffffff", 1);
    if (s.done) { box(t, -2, 9, 36, 17, ramp(BUTTER)); pixText(t, "SOLD", 8, 11, PLUM, 1); pixText(t, "OUT", 10, 18, PLUM, 1); }
  }, { M: 4, drop: true });
  if (s.live) {
    // bàn DJ bên trái bục: hai mâm đĩa quay, đèn nháy theo nhạc
    const beat = Math.floor(now / 250);
    obj(g, 1102, STAGE_TOP - 18, 34, 18, (t) => {
      box(t, 0, 4, 34, 14, ramp("#4a4078")); box(t, 0, 0, 34, 5, ramp(LILAC));
      for (const cx of [8, 26]) { E(t, cx, 2, 5, 2, "#2e2450"); P(t, cx + Math.round(Math.cos(now / 120) * 3), 2, "#ffffff"); }
      for (let i = 0; i < 6; i++) R(t, 5 + i * 4, 9 + ((beat + i) % 3), 2, 6 - ((beat + i) % 3), [HOT, CYAN, LIME][i % 3]);
    }, { M: 2 });
    // hai quả cầu disco treo vòm giàn, chấm sáng chạy vòng
    for (const [bx, ph] of [[1092, 0], [1220, 3]]) {
      R(g, bx, 40, 1, 12, "#a8acc8"); ball(g, bx, 58, 6, 6, ramp("#d8dcf0"));
      for (let k = 0; k < 4; k++) { const a = now / 300 + ph + k * 1.57; P(g, Math.round(bx + Math.cos(a) * 4), Math.round(58 + Math.sin(a * 0.7) * 4), ["#ffffff", CYAN, HOT, BUTTER][k]); }
    }
  }
  g.restore();
}
