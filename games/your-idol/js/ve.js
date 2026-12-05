// Vẽ pixel cho điện thoại: hình nền, icon app, chữ to (đồng hồ) cắt ngưỡng cho nét sắc.
// Mọi canvas vẽ ở đúng độ phân giải "chấm" của game; CSS zoom phóng nguyên lần nên không nhoè.
import { check, INK } from "./sprites.js";

// Hình trong icon app (10×10). w trắng, k mực, y vàng, r đỏ, g xanh lá.
export const APP_GLYPHS = {
  innex:   ["..........", "....ww....", "....ww....", "..........", "...www....", "....ww....", "....ww....", "....ww....", "...wwww...", ".........."],
  chat:    ["..........", ".wwwwwwww.", "wwwwwwwwww", "wwwwwwwwww", "ww.ww.ww.w", "wwwwwwwwww", ".wwwwwwww.", "..ww......", ".ww.......", ".........."],
  trend:   ["....w.....", "....ww....", "...www....", "...wwww.w.", "..wwwwwww.", ".wwwywwww.", ".wwyyywww.", ".wwyyyyww.", "..wyyyyw..", "...wwww..."],
  vi:      ["..........", "..........", ".wwwwwwww.", "wwwwwwwwww", "wwwwwwwkkk", "wwwwwwwkyk", "wwwwwwwkkk", "wwwwwwwwww", ".wwwwwwww.", ".........."],
  shop:    ["..........", "...wwww...", "..w....w..", "..w....w..", "wwwwwwwwww", "wwwwwwwwww", "wwwkwwkwww", "wwwwwwwwww", "wwwwwwwwww", ".wwwwwwww."],
  lich:    ["..k....k..", "wwkwwwwkww", "rrrrrrrrrr", "wwwwwwwwww", "wkwkwkwkww", "wwwwwwwwww", "wkwkwkwkww", "wwwwwwwwww", "wkwkwkwwww", "wwwwwwwwww"],
  anh:     ["wwwwwwwwww", "w........w", "w.....yy.w", "w.....yy.w", "w..g.....w", "w.ggg..g.w", "wggggggggw", "wggggggggw", "wwwwwwwwww", ".........."],
  thongke: ["..........", "........w.", "......w.w.", "......w.w.", "...w..w.w.", "...w..w.w.", "w..w..w.w.", "w..w..w.w.", "wwwwwwwwww", ".........."],
  caidat:  ["....ww....", ".w.wwww.w.", "..wwwwww..", ".wwwkkwww.", "wwwk..kwww", "wwwk..kwww", ".wwwkkwww.", "..wwwwww..", ".w.wwww.w.", "....ww...."],
  sleep:   ["...wwww...", "..ww......", ".ww.......", ".ww.......", ".ww.......", ".www......", "..wwww..w.", "...wwwww..", "..........", ".........."],
};
for (const [k, v] of Object.entries(APP_GLYPHS)) check(k, v);

const R = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
// Ô bo góc bậc thang (r chấm).
export function box(x, a, b, w, h, c, r = 2) {
  R(x, a + r, b, w - 2 * r, h, c); R(x, a, b + r, w, h - 2 * r, c);
  for (let i = 1; i < r; i++) { const d = Math.round(r - Math.sqrt(r * r - (r - i) * (r - i))); R(x, a + d, b + i, w - 2 * d, h - 2 * i, c); }
}

function ctx2d(canvas) { const x = canvas.getContext("2d"); x.imageSmoothingEnabled = false; return x; }

// Icon app: ô màu bo góc + bóng dưới + vệt sáng + hình 10×10 phóng nguyên lần. Canvas sz × (sz+2).
export function drawAppIcon(canvas, glyphId, color, sz = 30) {
  canvas.width = sz; canvas.height = sz + 2;
  const x = ctx2d(canvas);
  x.clearRect(0, 0, sz, sz + 2);
  box(x, 0, 2, sz, sz, "#00000030", 4);
  box(x, 0, 0, sz, sz, color, 4);
  R(x, 3, 2, sz - 6, 1, "#ffffff66");
  const g = APP_GLYPHS[glyphId], s = Math.max(1, Math.floor((sz - 8) / 10)), o = Math.floor((sz - 10 * s) / 2);
  const pal = { w: "#fff", k: INK, y: "#ffd25a", r: "#e0435c", g: "#7cc35a" };
  g.forEach((row, j) => { for (let i = 0; i < 10; i++) { const c = pal[row[i]]; if (c) R(x, o + i * s, o + j * s, s, s, c); } });
}

function dither(x, a, b, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i + j) % 2 === 0) R(x, a + i, b + j, 1, 1, c); }
function cloud(x, a, b) { R(x, a + 4, b, 10, 3, "#fff"); R(x, a, b + 3, 22, 4, "#fff"); R(x, a + 2, b + 7, 18, 2, "#fff"); R(x, a + 12, b - 2, 6, 2, "#fff"); }

// Hình nền kiểu Kẹo ngọt: trời pastel chia dải, chấm chuyển màu giữa các dải, mây pixel.
export function drawWallpaper(canvas, W, H) {
  canvas.width = W; canvas.height = H;
  const x = ctx2d(canvas);
  const bands = ["#bfe3ff", "#cfe9ff", "#dff0ff", "#ffe3ef", "#ffd3e4"], bh = Math.ceil(H / bands.length);
  bands.forEach((c, i) => R(x, 0, i * bh, W, bh + 1, c));
  for (let i = 1; i < bands.length; i++) dither(x, 0, i * bh - 2, W, 2, bands[i]);
  cloud(x, Math.round(W * 0.1), Math.round(H * 0.26));
  cloud(x, Math.round(W * 0.68), Math.round(H * 0.19));
  cloud(x, Math.round(W * 0.4), Math.round(H * 0.7));
}

// Chữ to sắc nét: vẽ chữ ra canvas phụ, giữ chấm nào đủ đậm (cắt ngưỡng alpha), có bóng lệch 1 chấm.
export function drawBigText(canvas, text, font, color, shadow) {
  const m = document.createElement("canvas").getContext("2d");
  m.font = font;
  const w = Math.ceil(m.measureText(text).width) + 2, size = parseInt(font.match(/(\d+)px/)[1], 10), h = Math.ceil(size * 1.3);
  const o = document.createElement("canvas"); o.width = w; o.height = h;
  const q = o.getContext("2d"); q.font = font; q.textBaseline = "top"; q.fillStyle = "#000"; q.fillText(text, 0, 1);
  const d = q.getImageData(0, 0, w, h).data;
  let top = h, bot = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 110) { top = Math.min(top, j); bot = Math.max(bot, j); }
  if (top > bot) { top = 0; bot = h - 1; }
  canvas.width = w + 1; canvas.height = bot - top + 2;
  const x = ctx2d(canvas);
  const plot = (dx, dy, c) => { x.fillStyle = c; for (let j = top; j <= bot; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 110) x.fillRect(i + dx, j - top + dy, 1, 1); };
  if (shadow) plot(1, 1, shadow);
  plot(0, 0, color);
}

// Biểu đồ cột follower theo ngày (cột cuối = hôm nay).
export function drawChart(canvas, W, H, values) {
  canvas.width = W; canvas.height = H;
  const x = ctx2d(canvas);
  R(x, 0, 0, W, H, "#fff");
  for (let y = H - 1; y > 0; y -= 6) for (let i = 0; i < W; i += 2) R(x, i, y, 1, 1, "#eadff0");
  R(x, 0, H - 1, W, 1, INK);
  const vals = values.slice(-Math.floor(W / 3));
  const max = Math.max(1, ...vals), bw = Math.max(1, Math.floor(W / Math.max(vals.length, 1)) - 1);
  vals.forEach((v, i) => {
    const h = Math.max(v > 0 ? 1 : 0, Math.round((v / max) * (H - 4)));
    const last = i === vals.length - 1;
    R(x, i * (bw + 1), H - 1 - h, bw, h, last ? "#ff7aa0" : "#7b61ff");
    if (h > 1) R(x, i * (bw + 1), H - 1 - h, bw, 1, last ? "#ffb6c9" : "#a897ff");
  });
}
