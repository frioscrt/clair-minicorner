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

// ---------- Khung pixel bo tròn cho thẻ, nút, ô chọn (Phiên 1b, vòng 2) ----------
// Trả về url(data:svg) dùng làm border-image 9 mảnh. Hình vẽ bằng ô vuông nên phóng nguyên lần vẫn sắc.
export function mix(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

function svgURI(w, h, px) {
  const r = px.map(([x, y, c]) => `<rect x="${x}" y="${y}" width="1" height="1" fill="${c}"/>`).join("");
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${r}</svg>`)}")`;
}

// Khung lớn 10×11: viền bo 2 bậc, vệt sáng trên, vệt tối dưới, bóng dưới. border-image-slice 4 4 5.
export function frameLg({ fill, border, hi = fill, shade = fill, drop = null }) {
  const px = [];
  for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) {
    const edge = (y === 0 || y === 9) ? x >= 2 && x <= 7 : (y === 1 || y === 8) ? x === 1 || x === 8 : x === 0 || x === 9;
    const inside = (y === 1 || y === 8) ? x >= 2 && x <= 7 : (y >= 2 && y <= 7) ? x >= 1 && x <= 8 : false;
    if (edge) px.push([x, y, border]);
    else if (inside) px.push([x, y, y === 1 ? hi : y === 8 ? shade : fill]);
  }
  px.push([1, 1, border], [8, 1, border], [1, 8, border], [8, 8, border]);
  if (drop) { for (let x = 2; x <= 7; x++) px.push([x, 10, drop]); px.push([1, 9, drop], [8, 9, drop]); }
  return svgURI(10, 11, px);
}

// Khung nhỏ 6×7: viền khuyết góc 1 chấm, bóng dưới. border-image-slice 2 2 3.
export function frameSm({ fill, border, drop = null }) {
  const px = [];
  for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) {
    const corner = (x === 0 || x === 5) && (y === 0 || y === 5);
    if (corner) continue;
    px.push([x, y, x === 0 || x === 5 || y === 0 || y === 5 ? border : fill]);
  }
  if (drop) for (let x = 1; x <= 4; x++) px.push([x, 6, drop]);
  return svgURI(6, 7, px);
}

// Hoạ tiết nền chấm 6×6.
export function dotPattern(bg, dot) { return svgURI(6, 6, [[0, 0, bg], [1, 0, bg], [2, 0, bg], [3, 0, bg], [4, 0, bg], [5, 0, bg], ...[1, 2, 3, 4, 5].flatMap(y => [0, 1, 2, 3, 4, 5].map(x => [x, y, (x === 1 && y === 1) || (x === 4 && y === 4) ? dot : bg]))]); }
// Dải chấm chuyển màu 2×2 (mép dưới thanh app).
export function checker(c) { return svgURI(2, 2, [[0, 0, c], [1, 1, c]]); }

// Bộ biến CSS cho một màu app.
export function theme(color) {
  const ink = "#4a3f6b", dark = mix(color, "#2d2a32", 0.45), light = mix(color, "#ffffff", 0.82), pale = mix(color, "#ffffff", 0.92);
  return {
    "--app": color, "--app-d": dark, "--app-l": light, "--app-p": pale,
    "--f-card": frameLg({ fill: "#ffffff", border: ink, shade: "#fbf3f7", drop: mix(color, "#ffffff", 0.6) }),
    "--f-mine": frameLg({ fill: "#ffffff", border: dark, shade: pale, drop: mix(color, "#ffffff", 0.45) }),
    "--f-btn": frameLg({ fill: color, border: dark, hi: mix(color, "#ffffff", 0.4), shade: mix(color, "#2d2a32", 0.18), drop: mix(color, "#2d2a32", 0.6) }),
    "--f-pink": frameLg({ fill: "#ff7aa0", border: "#a8365c", hi: "#ffb6c9", shade: "#e05a84", drop: "#7a2a46" }),
    "--f-alt": frameLg({ fill: "#ffffff", border: ink, hi: "#ffffff", shade: "#f1e6ee", drop: mix(color, "#ffffff", 0.55) }),
    "--f-off": frameLg({ fill: "#eee4ea", border: "#b9a9b5", hi: "#f6eff3", shade: "#e2d6de", drop: "#d6c8d1" }),
    "--f-opt": frameSm({ fill: "#ffffff", border: mix(color, "#ffffff", 0.55), drop: mix(color, "#ffffff", 0.75) }),
    "--f-opt-on": frameSm({ fill: light, border: dark, drop: mix(color, "#ffffff", 0.45) }),
    "--f-cell": frameSm({ fill: "#ffffff", border: mix(color, "#ffffff", 0.6) }),
    "--f-g1": frameSm({ fill: "#e7f7ef", border: "#a9dcc0" }),
    "--f-g2": frameSm({ fill: "#bfead3", border: "#6fc597" }),
    "--f-g3": frameSm({ fill: "#7fd3a6", border: "#3f9a6a" }),
    "--bg-pat": dotPattern(pale, mix(color, "#ffffff", 0.75)),
    "--edge": checker(color),
  };
}

// Ảnh đại diện tròn pixel, có vòng tin 24h (hồng → cam → tím) hoặc vòng xám khi đã xem.
// opts: { draw(ctx, d) vẽ ruột d×d, fill, ring: "new" | "seen" | null }
export function drawRoundAva(canvas, size, opts) {
  canvas.width = size; canvas.height = size;
  const x = ctx2d(canvas);
  const ringW = opts.ring ? (size >= 30 ? 2 : 1) : 0, gap = opts.ring ? 1 : 0;
  const d = size - 2 * (ringW + gap), o = ringW + gap;
  const t = document.createElement("canvas"); t.width = d; t.height = d;
  const tx = ctx2d(t);
  tx.fillStyle = opts.fill || "#ffe3ec"; tx.fillRect(0, 0, d, d);
  if (opts.draw) opts.draw(tx, d);
  const img = tx.getImageData(0, 0, d, d), r = d / 2;
  for (let j = 0; j < d; j++) for (let i = 0; i < d; i++) if ((i + 0.5 - r) ** 2 + (j + 0.5 - r) ** 2 > r * r) img.data[(j * d + i) * 4 + 3] = 0;
  tx.putImageData(img, 0, 0);
  if (opts.ring) {
    const R = size / 2, cols = ["#ff7aa0", "#ff9a4a", "#ffc93c", "#b26bff", "#7b61ff"];
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      const dd = (i + 0.5 - R) ** 2 + (j + 0.5 - R) ** 2;
      if (dd <= R * R && dd > (R - ringW) ** 2) {
        let c = "#d9cfd6";
        if (opts.ring === "new") { const a = (Math.atan2(R - (j + 0.5), (i + 0.5) - R) / Math.PI + 1) / 2; c = cols[Math.min(cols.length - 1, Math.floor(a * cols.length))]; }
        R_(x, i, j, c);
      }
    }
  }
  x.drawImage(t, o, o);
}
const R_ = (x, i, j, c) => { x.fillStyle = c; x.fillRect(i, j, 1, 1); };
