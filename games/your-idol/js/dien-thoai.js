// Vẽ lại theo tờ tham khảo 1 (tham-khao/1-dien-thoai-man-chinh.png), luật vẽ chung thiet-ke/luat-ve-chung.md:
// vỏ điện thoại hồng tô khối, viền kem quanh màn, hình nền trời chia dải + mây + lấp lánh,
// đồng hồ to kem/tím oải hương viền tím, tim + tia sét nhỏ cho ô Hôm nay, khung 9 mảnh cho ô Hôm nay và dock.
// Viền theo màu từng vật, không đen. Đèn từ trên bên trái.

const R = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
const ctx2d = c => { const x = c.getContext("2d"); x.imageSmoothingEnabled = false; return x; };
// Ô bo góc bậc thang bán kính r.
function box(x, a, b, w, h, c, r = 2) {
  if (w <= 0 || h <= 0) return;
  R(x, a + r, b, w - 2 * r, h, c); R(x, a, b + r, w, h - 2 * r, c);
  for (let i = 1; i < r; i++) { const d = Math.round(r - Math.sqrt(r * r - (r - i) * (r - i))); R(x, a + d, b + i, w - 2 * d, h - 2 * i, c); }
}

// Hồng vỏ máy: viền · bóng đậm · bóng · gốc · sáng · lóa
const PK = { o: "#a85a7c", dd: "#e08aa3", d: "#f2a9bd", b: "#ffc2d1", l: "#ffd8e2", hi: "#fff3e6" };
const CR = { o: "#d9bfae", d: "#efe0d0", b: "#fff6ea", l: "#fffcf4" };

// Vỏ điện thoại: canvas rộng pw+6 (2 chấm nút bên trái, 2 bên phải, 2 bóng đổ), cao ph+2.
// Màn hình nằm trong cách mép thân 11 chấm (1 viền + 7 hồng + 3 kem) như CSS .shell.
export function drawShell(canvas, pw, ph) {
  canvas.width = pw + 6; canvas.height = ph + 2;
  const x = ctx2d(canvas), o = 2, r = 9;
  // bóng đổ dưới phải
  box(x, o + 2, 2, pw, ph, "#f3c9d8", r);
  // nút bên: trái 2 nút âm lượng, phải nút nguồn (nhô ra 2 chấm)
  const btn = (bx, by, h) => { R(x, bx, by, 3, h, PK.o); R(x, bx + 1, by + 1, 2, h - 2, PK.d); R(x, bx + 1, by + 1, 1, h - 2, PK.l); };
  btn(0, 58, 18); btn(0, 82, 18); btn(pw + 1, 70, 26);
  // thân
  box(x, o, 0, pw, ph, PK.o, r);
  box(x, o + 1, 1, pw - 2, ph - 2, PK.dd, r - 1);
  box(x, o + 1, 1, pw - 3, ph - 3, PK.d, r - 1);
  box(x, o + 1, 1, pw - 4, ph - 4, PK.l, r - 1);
  box(x, o + 3, 3, pw - 6, ph - 6, PK.b, r - 2);
  // lóa mép trên trái
  R(x, o + r + 1, 1, 26, 1, PK.hi); R(x, o + r + 30, 1, 4, 1, PK.hi);
  R(x, o + 1, r + 1, 1, 30, PK.hi); R(x, o + 1, r + 34, 1, 5, PK.hi);
  R(x, o + 4, 4, 1, 1, PK.hi); R(x, o + 3, 5, 1, 1, PK.hi); R(x, o + 5, 3, 1, 1, PK.hi);
  // loa + camera trong dải hồng trên
  const sx = o + Math.round(pw / 2) - 12;
  box(x, sx, 3, 24, 3, PK.o, 1); R(x, sx + 1, 4, 22, 1, PK.dd);
  box(x, sx + 28, 2, 4, 4, "#7d62a8", 1); R(x, sx + 29, 3, 2, 2, "#5b4a86"); R(x, sx + 29, 3, 1, 1, "#d9ccff");
  // viền kem quanh màn: lõm vào nên mép trên trái tối, dưới phải sáng
  box(x, o + 7, 7, pw - 14, ph - 14, PK.dd, 5);
  box(x, o + 8, 8, pw - 16, ph - 16, CR.d, 4);
  box(x, o + 9, 9, pw - 17, ph - 17, CR.l, 3);
  box(x, o + 9, 9, pw - 18, ph - 18, CR.b, 3);
  // lòng màn (bị màn che, chỉ lộ ở 4 góc khuyết)
  box(x, o + 10, 10, pw - 20, ph - 20, CR.o, 3);
}

// ---------- Hình nền ----------
function dither(x, a, b, w, h, c, off = 0) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i + j + off) % 2 === 0) R(x, a + i, b + j, 1, 1, c); }

// Mây trắng tô khối: đáy tím nhạt, viền dưới tím lạnh, đỉnh lóa kem. s = 1 (to) | 0 (nhỏ)
function cloud(x, a, b, big, pal = { o: "#cfc7ee", d: "#e7e2fa", b: "#ffffff", hi: "#fffbea" }) {
  const humps = big ? [[0, 6, 10, 6], [6, 2, 12, 10], [15, 0, 13, 12], [25, 4, 11, 8], [33, 7, 8, 5]] : [[0, 3, 8, 5], [5, 0, 10, 8], [13, 2, 8, 6]];
  const H = big ? 12 : 8, W = big ? 41 : 21;
  // viền: vẽ cả cụm lệch 1 chấm 4 hướng
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) for (const [hx, hy, hw, hh] of humps) box(x, a + hx + dx, b + hy + dy, hw, hh, pal.o, 3);
  for (const [hx, hy, hw, hh] of humps) box(x, a + hx, b + hy, hw, hh, pal.b, 3);
  R(x, a + 1, b + H - 3, W - 2, 2, pal.d);
  // lóa đỉnh
  const top = humps[big ? 2 : 1]; R(x, a + top[0] + 3, b + top[1] + 1, 4, 1, pal.hi); R(x, a + top[0] + 2, b + top[1] + 2, 1, 1, pal.hi);
}

// Lấp lánh 4 cánh (5×5) hoặc chấm nhỏ.
function sparkle(x, a, b, big, c = "#ffffff", core = "#fff3c4") {
  if (!big) { R(x, a, b - 1, 1, 3, c); R(x, a - 1, b, 3, 1, c); return; }
  R(x, a, b - 3, 1, 7, c); R(x, a - 3, b, 7, 1, c); R(x, a - 1, b - 1, 3, 3, c); R(x, a, b, 1, 1, core);
}

// Trời pastel chia dải: xanh trời → tím oải hương → hồng, chấm chuyển dải, mây, lấp lánh, dải mây hồng phía dưới.
export function drawWallpaper(canvas, W, H) {
  canvas.width = W; canvas.height = H;
  const x = ctx2d(canvas);
  const bands = ["#bfe1ff", "#cadcff", "#d6d6ff", "#e2d3fb", "#eed3f3", "#f8d4ea", "#ffd8e6"];
  const bh = Math.ceil(H / bands.length);
  bands.forEach((c, i) => R(x, 0, i * bh, W, bh + 1, c));
  for (let i = 1; i < bands.length; i++) { dither(x, 0, i * bh - 2, W, 2, bands[i]); dither(x, 0, i * bh - 4, W, 1, bands[i]); }
  // mây trời
  cloud(x, Math.round(W * 0.06), 13, false);
  cloud(x, Math.round(W * 0.7), 9, true);
  // dải mây hồng sau dock
  const pinkC = { o: "#ecbcd2", d: "#fbe0ea", b: "#fff3f7", hi: "#ffffff" };
  const y0 = Math.round(H * 0.74);
  cloud(x, -8, y0, true, pinkC); cloud(x, Math.round(W * 0.42), y0 + 4, true, pinkC); cloud(x, Math.round(W * 0.2), y0 + 9, false, pinkC); cloud(x, W - 22, y0 + 2, false, pinkC);
  R(x, 0, y0 + 14, W, H - y0 - 14, "#fbe3ee"); dither(x, 0, y0 + 13, W, 1, "#fbe3ee");
  // lấp lánh
  sparkle(x, Math.round(W * 0.55), Math.round(H * 0.07), true);
  sparkle(x, Math.round(W * 0.9), Math.round(H * 0.17), false);
  sparkle(x, Math.round(W * 0.08), Math.round(H * 0.22), true);
  sparkle(x, Math.round(W * 0.16), Math.round(H * 0.25), false);
  sparkle(x, Math.round(W * 0.92), Math.round(H * 0.37), false);
}

// ---------- Đồng hồ to ----------
// Chữ Pixelify cắt ngưỡng → nửa trên kem, nửa dưới tím oải hương (2 sắc), viền tím, bóng đổ tím nhạt dưới phải.
export function drawClock(canvas, text, font) {
  const m = document.createElement("canvas").getContext("2d");
  m.font = font;
  const w = Math.ceil(m.measureText(text).width) + 2, size = parseInt(font.match(/(\d+)px/)[1], 10), h = Math.ceil(size * 1.3);
  const o = document.createElement("canvas"); o.width = w; o.height = h;
  const q = o.getContext("2d"); q.font = font; q.textBaseline = "top"; q.fillStyle = "#000"; q.fillText(text, 0, 1);
  const d = q.getImageData(0, 0, w, h).data;
  let top = h, bot = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 110) { top = Math.min(top, j); bot = Math.max(bot, j); }
  if (top > bot) { top = 0; bot = h - 1; }
  const gh = bot - top + 1, CW = w + 3, CH = gh + 4;
  const on = (i, j) => i >= 0 && i < w && j >= 0 && j < gh && d[((j + top) * w + i) * 4 + 3] > 110;
  canvas.width = CW; canvas.height = CH;
  const x = ctx2d(canvas);
  const ring = (i, j) => !on(i, j) && (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1) || on(i - 1, j - 1) || on(i + 1, j + 1) || on(i - 1, j + 1) || on(i + 1, j - 1));
  const solid = (i, j) => on(i, j) || ring(i, j);
  // bóng đổ
  for (let j = -1; j <= gh; j++) for (let i = -1; i <= w; i++) if (solid(i, j) && !solid(i + 1, j + 1)) R(x, i + 2, j + 2, 1, 1, "#c8b3e6");
  for (let j = -1; j <= gh; j++) for (let i = -1; i <= w; i++) {
    if (ring(i, j)) R(x, i + 1, j + 1, 1, 1, "#7d5fae");
    else if (on(i, j)) {
      const f = j / gh;
      let c = f < 0.5 ? "#fff6ea" : f < 0.78 ? "#e4d9ff" : "#c9b6ff";
      if (f < 0.5 && !on(i - 1, j) && on(i + 1, j)) c = "#fffdf6"; // mép trái sáng
      if (!on(i + 1, j) || !on(i, j + 1)) c = f < 0.5 ? "#efe0d0" : "#b39fec"; // mép dưới phải tối
      R(x, i + 1, j + 1, 1, 1, c);
    }
  }
}

// ---------- Hình nhỏ cho ô Hôm nay ----------
const MINI = {
  heart: { rows: ["..ooo.ooo..", ".ohhlobbbo.", "ohlbbbbbbdo", "olbbbbbbbdo", "obbbbbbbbdo", ".obbbbbbdo.", "..obbbbdo..", "...obbdo...", "....odo....", ".....o....."],
    pal: { o: "#b0486c", d: "#e0708f", b: "#ff8fab", l: "#ffb8ca", h: "#fff1e8" } },
  bolt: { rows: ["....ooo", "...ohlo", "..olbo.", ".olbbo.", "obbbbbo", "ooobdo.", "..obo..", ".obo...", ".oo....", "o......"],
    pal: { o: "#c27a2e", b: "#ffd86b", l: "#ffe7a6", h: "#fffbe6", d: "#f2b33d" } },
  boltOff: { rows: ["....ooo", "...obbo", "..obbo.", ".obbbo.", "obbbbbo", "ooobbo.", "..obo..", ".obo...", ".oo....", "o......"],
    pal: { o: "#b3a6c0", b: "#e6def0" } },
};
export function drawMini(canvas, id) {
  const s = MINI[id]; canvas.width = s.rows[0].length; canvas.height = s.rows.length;
  const x = ctx2d(canvas);
  s.rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") R(x, i, j, 1, 1, s.pal[ch]); }));
}

// ---------- Khung 9 mảnh (border-image) ----------
// 11×12: góc bo 3, viền theo màu, mép trên trái sáng, mép dưới phải tối, bóng đổ 1 chấm dưới. slice 4 4 5.
export function panel({ o, b, l, d, drop }) {
  const c = document.createElement("canvas"); c.width = 11; c.height = 12;
  const x = ctx2d(c);
  if (drop) box(x, 0, 1, 11, 11, drop, 3);
  box(x, 0, 0, 11, 11, o, 3);
  box(x, 1, 1, 9, 9, d, 2);
  box(x, 1, 1, 8, 8, l, 2);
  box(x, 2, 2, 7, 7, b, 1);
  return `url(${c.toDataURL()})`;
}
export const PANELS = {
  "--p-widget": { o: "#b07a92", b: "#fff6ea", l: "#fffcf4", d: "#efe0d0", drop: "#e7b6c9" },
  "--p-dock": { o: "#e7aec4", b: "#ffeaf1", l: "#fff8fb", d: "#f8d3e0", drop: null },
};
