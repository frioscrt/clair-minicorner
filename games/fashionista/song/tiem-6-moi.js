// Bên trong PIXEL POP vẽ riêng theo tờ tham khảo 17 (tham-khao/canh-2/17-neon-y2k.png, nửa dưới). Vẽ lại 07/12/2026.
// Bản cũ là phòng Lumi Boutique đổi màu (drawBoutique + POP_THEME trong song/pho-6.js), giữ nguyên (Menu > Hình cảnh, dòng "neon").
// Vùng chạm, chỗ đặt món trên giá giữ y như Lumi Boutique (BT_SPOTS); ở đây chỉ đổi phần nhìn.
// Tường ô bàn cờ tím–hồng, ốp chân tường tím, sàn ô hồng–trắng; cửa kính đôi dán tim neon; đèn quả cầu hồng;
// giá crôm; gương khung tim; giá váy vòm crôm có tim; tủ kính phụ kiện; bục kính có sao; quầy ánh hologram, đèn dung nham, máy cassette, kệ đĩa CD.
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, glass, put, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { at, styleSign, garment, hanger, trinket, RARE_LV, BTW } from "./tiem.js";

const HOT = "#ff6fae", PINK = "#ff8fab", BUBBLE = "#ffc2d1", LILAC = "#c9b6ff", CHROME = "#d8dcea", CYAN = "#7fe8ff", BUTTER = "#ffd86b", PLUM = "#5a3a4a", WHITE = "#fdfdff";
const obj = (g, x, y, w, h, fn, o = {}) => at(g, x, y, () => put(g, w, h, fn, o));
function star5(g, cx, cy, r, c, hi) {
  g.fillStyle = c;
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const a = Math.atan2(x, -y), d = Math.hypot(x, y), k = Math.cos(Math.PI / 5) / Math.cos(((a % (2 * Math.PI / 5)) + 2 * Math.PI / 5) % (2 * Math.PI / 5) - Math.PI / 5);
    if (d <= r * (0.48 + 0.52 * Math.max(0, (k - 0.81) / 0.19)) + 0.2) g.fillRect(cx + x, cy + y, 1, 1);
  }
  if (hi) { g.fillStyle = hi; g.fillRect(cx - 1, cy - 1, 2, 1); }
}
// vệt ánh hologram chéo (hồng / xanh lơ / vàng nhạt) trên mặt kính, mặt quầy
function holo(t, x, y, w, h) {
  const cols = ["#ffd6f0", "#d6f0ff", "#fff2c8", "#e6d6ff"];
  for (let i = -h; i < w; i += 6) for (let k = 0; k < h; k++) { const xx = i + Math.round(k * 0.7); if (xx >= 0 && xx < w) R(t, x + xx, y + k, Math.min(3, w - xx), 1, cols[((i + h) / 6 | 0) % 4]); }
}

// ---------- tường, ốp, sàn ----------
function shell(g, w) {
  const a = "#eadcff", b = "#f6d6ee";
  R(g, 0, 0, w, 124, a);
  for (let y = 10; y < 124; y += 16) for (let x = ((y - 10) / 16) % 2 ? 16 : 0; x < w; x += 32) R(g, x, y, 16, Math.min(16, 124 - y), b);
  const m = ramp(CHROME);
  R(g, 0, 0, w, 8, m.b); R(g, 0, 0, w, 1, m.h); R(g, 0, 7, w, 2, m.d); R(g, 0, 9, w, 1, ramp(a).d);
  // ốp chân tường tím: tấm dọc, gờ crôm trên
  const wn = ramp("#cdbcf2");
  R(g, 0, 124, w, 3, m.b); R(g, 0, 124, w, 1, m.h);
  R(g, 0, 127, w, 31, wn.b);
  for (let x = 4; x < w; x += 20) { R(g, x, 130, 16, 25, wn.l); R(g, x, 130, 16, 1, wn.d); R(g, x, 130, 1, 25, wn.d); R(g, x + 15, 130, 1, 25, wn.h); }
  R(g, 0, 158, w, 5, m.b); R(g, 0, 158, w, 1, m.h); R(g, 0, 162, w, 1, m.dd);
  // sàn ô hồng–trắng
  R(g, 0, 163, w, RH - 163, "#fbeef6");
  for (let y = 163, row = 0; y < RH; y += 9, row++) for (let x = row % 2 ? -12 : 0; x < w; x += 24) { R(g, x, y, 12, Math.min(9, RH - y), "#f6c8e0"); R(g, x, y, 12, 1, "#fad8ea"); }
  R(g, 0, 163, w, 1, "#e0b0cc");
}
// cửa kính đôi khung crôm, tim neon dán kính
function popDoor(g) {
  put(g, 46, 130, (t) => {
    const m = ramp(CHROME);
    box(t, 0, 0, 46, 130, m); box(t, 0, 0, 46, 6, ramp("#eef0fa"));
    for (const x of [4, 24]) { R(t, x, 8, 18, 118, "#a8a4e0"); holo(t, x, 8, 18, 118); R(t, x, 8, 18, 1, "#8a86c8"); }
    R(t, 22, 8, 2, 118, m.d);
    for (const x of [6, 26]) heart(t, x + 1, 50, 6, HOT, "#ffd6ea");
    R(t, 19, 66, 2, 10, m.dd); R(t, 25, 66, 2, 10, m.dd);
  }, { floor: [0, 46] });
}
// đèn quả cầu hồng thả trần
function globeLamp(g, x) {
  const m = ramp(CHROME);
  R(g, x - 3, 8, 7, 3, m.b); R(g, x, 11, 1, 12, "#a8a4c0"); R(g, x - 2, 22, 5, 3, m.d);
  obj(g, x - 10, 24, 20, 20, (t) => { ball(t, 10, 10, 10, 10, ramp("#ffd0ec")); E(t, 7, 7, 4, 3, "#fff0fa"); R(t, 5, 5, 2, 1, "#ffffff"); }, { M: 2 });
}
// bảng neon PIXEL POP + bướm
function neonSign(g, cx, y) {
  const s = "PIXEL POP", tw = pixWidth(s, 3), w = tw + 52, x = Math.round(cx - w / 2);
  obj(g, x, y, w, 30, (t) => {
    const f = ramp("#2e2450"), p = ramp(PINK);
    box(t, 0, 0, w, 30, p); box(t, 3, 3, w - 6, 24, f); E(t, 2, 15, 3, 12, p.b); E(t, w - 2, 15, 3, 12, p.b);
    pixText(t, s, 13, 9, ramp(HOT).dd, 3); pixText(t, s, 12, 8, HOT, 3);
    const bx = w - 20, by = 15;
    for (const sd of [-1, 1]) { E(t, bx + sd * 6, by - 3, 5, 5, HOT); E(t, bx + sd * 5, by + 5, 3, 4, HOT); E(t, bx + sd * 6, by - 3, 2.5, 2.5, "#ffd6ea"); }
    R(t, bx, by - 5, 1, 13, "#ffd6ea");
  }, { M: 3, drop: true });
}

// ---------- giá treo crôm có kệ thấp (áo, quần / chân váy) ----------
function chromeRail(g, w, items, kind) {
  const m = ramp(CHROME), sh = ramp(kind === "bottoms" ? LILAC : BUBBLE);
  put(g, w, 112, (t) => {
    box(t, 0, 14, w, 4, m); R(t, 2, 14, w - 4, 1, m.h);
    for (const x of [3, w - 7]) { box(t, x, 18, 4, 88, m); R(t, x + 1, 20, 1, 84, m.h); }
    ball(t, 5, 14, 3, 3, m); ball(t, w - 5, 14, 3, 3, m);
    box(t, 0, 98, w, 6, sh); R(t, 0, 98, w, 1, sh.h);
    box(t, 1, 104, 10, 6, m); box(t, w - 11, 104, 10, 6, m);
    // hộp nhỏ dưới giá
    for (const [bx, c] of kind === "bottoms" ? [[20, "#bfe8ff"], [70, BUBBLE]] : [[16, LILAC], [64, "#bfe8ff"]]) { box(t, bx, 86, 26, 12, ramp(c)); R(t, bx + 3, 89, 20, 2, "#ffffff"); }
  }, { floor: [0, w] });
  const n = Math.max(1, items.length), step = Math.min(28, Math.floor((w - 30) / Math.max(1, n - 1))), x0 = Math.round((w - step * (n - 1)) / 2);
  items.forEach((it, i) => { const hx = x0 + i * step; chromeHanger(g, hx - 1, 18); garment(g, it, hx - 14, 26); });
}
function chromeHanger(g, x, y) { const m = ramp("#c8cce0"); R(g, x, y, 2, 4, m.d); R(g, x - 9, y + 4, 20, 2, m.b); R(g, x - 11, y + 6, 4, 2, m.b); R(g, x + 9, y + 6, 4, 2, m.b); }
// tim cao (kéo dài theo chiều dọc), tô kín trong khung w × h
function tallHeart(t, x, y, w, h, c) {
  t.fillStyle = c;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = ((i + 0.5) / w - 0.5) * 2.4, Y = 1.25 - ((j + 0.5) / h) * 2.5;
    const q = X * X + Y * Y - 1; if (q * q * q - X * X * Y * Y * Y <= 0) t.fillRect(x + i, y + j, 1, 1);
  }
}
// gương đứng hình tim cao, khung hồng, chân hồng
function heartMirror(g) {
  put(g, 50, 128, (t) => {
    const p = ramp(PINK);
    tallHeart(t, 1, 1, 48, 124, p.d); tallHeart(t, 0, 0, 48, 122, p.b); tallHeart(t, 3, 2, 42, 112, p.l);
    tallHeart(t, 7, 7, 34, 100, "#d8eeff");
    for (let i = 0; i < 30; i++) { P(t, 12 + Math.round(i * 0.6), 30 + i * 2, "#ffffff"); P(t, 13 + Math.round(i * 0.6), 30 + i * 2, "#f0f8ff"); P(t, 20 + Math.round(i * 0.5), 24 + i * 2, "#eef8ff"); }
    box(t, 12, 122, 9, 6, p); box(t, 29, 122, 9, 6, p);
  }, { floor: [6, 44] });
}
// giá váy vòm crôm có tim trên đỉnh
function archRack(g) {
  const m = ramp(CHROME), p = ramp(PINK);
  put(g, 126, 150, (t) => {
    box(t, 2, 34, 7, 110, m); box(t, 117, 34, 7, 110, m);
    for (let i = 0; i < 63; i++) { const y = 34 - Math.round(Math.sin(i / 62 * Math.PI) * 22); R(t, 2 + i * 2, y, 2, 6, i % 8 ? m.b : m.h); R(t, 2 + i * 2, y + 6, 2, 1, m.d); }
    heart(t, 54, 0, 8, p.b, "#ffd6ea");
    for (const fx of [26, 100]) star5(t, fx, 20, 3, BUTTER);
    box(t, 9, 42, 108, 3, m); box(t, 0, 140, 126, 6, ramp(LILAC)); box(t, 2, 146, 10, 4, m); box(t, 114, 146, 10, 4, m);
  }, { floor: [0, 126] });
}
// tủ kính phụ kiện khung crôm: hai ngăn kính (túi trên, trang sức + kính dưới), hai ngăn kéo hồng; trang trí kẹp bướm, điện thoại nắp gập
function accCase(g) {
  const m = ramp(CHROME), p = ramp(BUBBLE);
  put(g, 88, 118, (t) => {
    box(t, 0, 0, 88, 112, m); R(t, 2, 2, 84, 1, m.h);
    for (const [y, h] of [[5, 42], [51, 30]]) { R(t, 4, y, 80, h, "#e6f2ff"); holo(t, 4, y, 80, h); R(t, 4, y, 80, 1, "#b8c8e8"); }
    box(t, 2, 47, 84, 4, m); box(t, 2, 81, 84, 4, m);
    for (const dx of [5, 46]) { box(t, dx, 87, 37, 20, p); R(t, dx + 16, 96, 6, 2, m.d); }
    box(t, 0, 112, 88, 6, m);
    // trang trí ở góc: kẹp bướm, điện thoại nắp gập
    for (const [bx, c] of [[76, CYAN], [8, PINK]]) { E(t, bx - 2, 9, 2, 2, c); E(t, bx + 2, 9, 2, 2, c); R(t, bx, 8, 1, 4, PLUM); }
    box(t, 76, 60, 6, 12, ramp(LILAC)); R(t, 77, 62, 4, 4, "#e6f2ff");
  }, { floor: [0, 88] });
}
// bục kính trưng đồ rất hiếm: hộp kính trên bục crôm, sao vàng trên đỉnh; khoá thì phủ rèm hồng + ổ khoá tim
function rareCase(g, open) {
  const m = ramp(CHROME), gd = ramp(BUTTER);
  put(g, 62, 108, (t) => {
    star5(t, 31, 8, 8, gd.b, "#fff6d0");
    box(t, 2, 16, 58, 70, m);
    if (open) { R(t, 5, 19, 52, 64, "#eef4ff"); holo(t, 5, 19, 52, 64); }
    else {
      const pk = ramp(BUBBLE);
      for (let y = 19; y < 83; y++) for (let x = 5; x < 57; x += 6) R(t, x, y, 6, 1, ((x - 5) / 6) % 2 ? pk.b : pk.l);
      heart(t, 24, 42, 6, gd.b, gd.h); R(t, 26, 38, 10, 2, gd.d); R(t, 25, 40, 2, 3, gd.d); R(t, 35, 40, 2, 3, gd.d); R(t, 30, 49, 2, 4, gd.o);
    }
    box(t, 0, 86, 62, 8, m); box(t, 4, 94, 54, 8, ramp(LILAC)); box(t, 2, 102, 8, 6, m); box(t, 52, 102, 8, 6, m);
  }, { floor: [0, 62] });
}
// kệ đĩa CD treo tường sau quầy: hai tầng, đĩa ánh bạc, khung sao
function cdShelf(g) {
  put(g, 126, 70, (t) => {
    const m = ramp(CHROME);
    for (const [x, y] of [[6, 4], [30, 2], [58, 6]]) { box(t, x, y, 22, 22, ramp("#e6e2f6")); ball(t, x + 11, y + 11, 8, 8, ramp("#dcdcf0")); E(t, x + 11, y + 11, 2, 2, "#b8b4d8"); for (let i = 0; i < 4; i++) P(t, x + 6 + i, y + 8 - i, ["#ffd6f0", "#d6f0ff", "#fff2c8", "#ffffff"][i]); }
    box(t, 86, 0, 26, 26, ramp(LILAC)); star5(t, 99, 13, 7, BUTTER, "#fff6d0");
    box(t, 0, 26, 120, 4, m);
    for (const [x, y] of [[40, 38], [66, 40], [92, 36]]) { box(t, x, y, 20, 20, ramp(["#fff2c8", "#e6e2f6", "#d6f0ff"][(x / 26 | 0) % 3])); ball(t, x + 10, y + 10, 7, 7, ramp("#dcdcf0")); E(t, x + 10, y + 10, 2, 2, "#b8b4d8"); }
    box(t, 30, 58, 90, 4, m);
  }, { drop: true });
}
// quầy ánh hologram (lớp trước: che chân Momo đứng sau quầy)
function holoCounter(g) {
  put(g, 164, 62, (t) => {
    const m = ramp(CHROME);
    box(t, 0, 0, 164, 8, ramp("#eef0fa"));
    box(t, 4, 8, 156, 48, m); R(t, 7, 11, 150, 42, "#eee8ff"); holo(t, 7, 11, 150, 42);
    for (let i = 0; i < 6; i++) { P(t, 20 + i * 24, 16, "#ffffff"); P(t, 30 + i * 24, 40, "#ffffff"); }
    box(t, 4, 56, 156, 6, ramp(LILAC));
  }, { floor: [0, 164] });
}
// máy tính tiền màn hình vuông kiểu cũ
function register(g) {
  put(g, 34, 28, (t) => { const m = ramp("#e6e2f6"); box(t, 0, 18, 34, 10, m); for (let i = 0; i < 4; i++) R(t, 4 + i * 7, 21, 5, 2, m.d); box(t, 6, 0, 24, 18, m); R(t, 9, 3, 18, 12, "#bfe8ff"); R(t, 10, 4, 5, 1, "#ffffff"); }, {});
}
// đèn dung nham: thân bạc, bình hồng có giọt vàng
function lavaLamp(g) {
  put(g, 16, 36, (t) => {
    const m = ramp("#c8cce0");
    box(t, 3, 0, 10, 4, m);
    for (let y = 4; y < 26; y++) { const hw = Math.round(3 + (y - 4) * 0.12); R(t, 8 - hw, y, hw * 2, 1, y < 6 ? "#ff9fd0" : "#ff7fc0"); }
    ball(t, 8, 10, 2.5, 2.5, ramp(BUTTER), false); ball(t, 7, 19, 3, 2.5, ramp(BUTTER), false); P(t, 6, 6, "#ffffff");
    for (let y = 26; y < 36; y++) { const hw = Math.round(6 - (y - 26) * 0.3 + (y > 31 ? (y - 31) * 0.8 : 0)); R(t, 8 - hw, y, hw * 2, 1, y % 3 ? m.b : m.l); }
  }, {});
}
// máy cassette hồng
function boombox(g) {
  put(g, 30, 18, (t) => {
    const p = ramp(PINK); R(t, 8, 0, 14, 2, p.d); R(t, 7, 1, 1, 3, p.d); R(t, 22, 1, 1, 3, p.d);
    box(t, 0, 3, 30, 15, p); ball(t, 6, 11, 4, 4, ramp("#5a4a78")); ball(t, 24, 11, 4, 4, ramp("#5a4a78")); inset(t, 11, 7, 8, 7, ramp("#2e2450")); R(t, 12, 9, 6, 1, CYAN);
  }, {});
}

export function drawPopNew(byRack, lv, style = "") {
  const back = document.createElement("canvas"); back.width = BTW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, BTW);
  at(g, 2, B - 128, () => popDoor(g));
  for (const x of [150, 300, 600, 870]) globeLamp(g, x);
  neonSign(g, 530, 14);
  if (style) styleSign(g, 326, 40, style);
  at(g, 62, B - 112, () => chromeRail(g, 120, byRack.tops || [], "tops"));
  at(g, 196, B - 112, () => chromeRail(g, 120, byRack.bottoms || [], "bottoms"));
  at(g, 336, B - 128, () => heartMirror(g));
  at(g, 404, B - 150, () => archRack(g));
  (byRack.dresses || []).forEach((it, i, a) => { const n = a.length, step = Math.min(30, Math.floor(84 / Math.max(1, n - 1))), hx = 467 - Math.round(step * (n - 1) / 2) + i * step; chromeHanger(g, hx - 1, B - 110); garment(g, it, hx - 14, B - 102); });
  at(g, 546, B - 118, () => accCase(g));
  const accs = byRack.acc || [], bigs = accs.filter((it) => ["bag", "other", "back"].includes(it.slot)), smalls = accs.filter((it) => !bigs.includes(it));
  bigs.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 90));
  smalls.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 46));
  const open = lv >= RARE_LV;
  at(g, 646, B - 108, () => rareCase(g, open));
  if (open) (byRack.rare || []).slice(0, 2).forEach((it, i, a) => { const hx = a.length > 1 ? 666 + i * 22 : 677; chromeHanger(g, hx - 1, B - 88); garment(g, it, hx - 14, B - 80); });
  at(g, 750, 40, () => cdShelf(g));
  const front = document.createElement("canvas"); front.width = BTW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => holoCounter(f));
  at(f, 822, B - 90, () => register(f));
  at(f, 724, B - 98, () => lavaLamp(f));
  at(f, 748, B - 80, () => boombox(f));
  return { back, front };
}
void hanger; void glass;
