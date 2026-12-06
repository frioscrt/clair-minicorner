// Icon app vẽ lại theo tờ tham khảo 2 (tham-khao/2-icon-app.png), theo luật vẽ chung:
// viền theo màu từng icon (không dùng mực gần đen), ô kẹo bóng có gờ dưới, vệt sáng góc trái trên.
// Hình bên trong 20×20, "." trong suốt, "o" là viền (màu viền của ô).

// Bốn sắc của ô: L sáng (gờ trên), M thân, D gờ dưới, O viền.
const TILE = {
  innex:   { L: "#efe2ff", M: "#c4a8f5", D: "#a588e2", O: "#6c4ea6" },
  chat:    { L: "#dcf8ee", M: "#94dcc8", D: "#68c0aa", O: "#3a7c84" },
  trend:   { L: "#ffdcdc", M: "#ff9fa3", D: "#ec7a84", O: "#b04a62" },
  vi:      { L: "#fff4c8", M: "#ffd97c", D: "#f2ba55", O: "#ad7630" },
  shop:    { L: "#ffe3f0", M: "#ffb0d0", D: "#f08ab4", O: "#b4507c" },
  lich:    { L: "#e6f2ff", M: "#b6d6fb", D: "#8cb9ef", O: "#4c6ea6" },
  anh:     { L: "#d9f6fb", M: "#92d8e6", D: "#66bdd0", O: "#3a7c94" },
  thongke: { L: "#f7cfb0", M: "#dc9a70", D: "#bc7752", O: "#7a4831" },
  caidat:  { L: "#f3eefb", M: "#d8cfea", D: "#b8acd2", O: "#6a6186" },
  sleep:   { L: "#cdbff8", M: "#9f8ae6", D: "#7e6ac8", O: "#483c8c" },
};

// Màu hình bên trong (chung): c kem, C kem tối, y vàng sao, s bóng xám nhạt.
const COMMON = { c: "#fff4d8", C: "#efd9a6", y: "#ffd966", w: "#ffffff", s: "#e3e6ee" };

// Hình bên trong 20×20 (khoảng 70% ô 30 như tờ mẫu). Vẽ bằng khối rồi tự thêm viền "o" quanh hình.
const N = 20;
function grid() { return Array.from({ length: N }, () => Array(N).fill(".")); }
function rect(g, x, y, w, h, c) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (g[j] && i >= 0 && i < N) g[j][i] = c; }
function disc(g, cx, cy, r, c) { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (Math.hypot(i + 0.5 - cx, j + 0.5 - cy) <= r) g[j][i] = c; }
function cut(g, cx, cy, r) { disc(g, cx, cy, r, "."); }
function pix(g, list, c) { for (const [i, j] of list) g[j][i] = c; }
function art(rows, g, x, y, map) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== " ") g[y + j][x + i] = map ? map[r[i]] || r[i] : r[i]; }); }
function outline(g) {
  const at = (x, y) => g[y] && g[y][x] && g[y][x] !== "." && g[y][x] !== "o";
  return g.map((row, y) => row.map((v, x) => v !== "." ? v : (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1) ? "o" : ".")));
}
const sparkle = (g, x, y) => { pix(g, [[x, y - 2], [x, y - 1], [x - 1, y], [x - 2, y], [x + 1, y], [x + 2, y], [x, y + 1], [x, y + 2]], "y"); g[y][x] = "w"; };
const small = (g, x, y) => { pix(g, [[x, y - 1], [x - 1, y], [x + 1, y], [x, y + 1]], "y"); g[y][x] = "w"; };
const done = g => g.map(r => r.join(""));

function innex() {
  const g = grid();
  disc(g, 7, 4.5, 2.4, "c");
  rect(g, 3, 8, 6, 2, "c"); rect(g, 5, 8, 4, 9, "c"); rect(g, 3, 15, 8, 2, "c"); rect(g, 3, 16, 8, 1, "C"); rect(g, 7, 9, 1, 6, "C");
  const o = outline(g); sparkle(o, 15, 5); return done(o);
}
function chat() {
  const g = grid();
  rect(g, 2, 3, 16, 11, "w"); pix(g, [[2, 3], [17, 3], [2, 13], [17, 13]], ".");
  rect(g, 3, 13, 14, 1, "s"); pix(g, [[4, 14], [5, 14], [4, 15]], "w");
  for (const x of [5, 9, 13]) rect(g, x, 7, 2, 2, "d");
  return done(outline(g));
}
function trend() {
  const g = grid();
  for (let y = 1; y <= 13; y++) { const w = (y - 1) * 0.5; for (let x = 0; x < N; x++) if (Math.abs(x + 0.5 - 9.5 - (13 - y) * 0.12) <= w) g[y][x] = "c"; }
  disc(g, 10, 12.6, 6, "c");
  for (let y = 5; y <= 11; y++) { const w = (y - 5) * 0.45; for (let x = 0; x < N; x++) if (Math.abs(x + 0.5 - 14.6) <= w) g[y][x] = "c"; }
  for (let y = 8; y <= 15; y++) { const w = (y - 8) * 0.5; for (let x = 0; x < N; x++) if (Math.abs(x + 0.5 - 10) <= w) g[y][x] = "p"; }
  disc(g, 10, 14.3, 3.2, "p"); disc(g, 10, 15, 1.7, "r");
  return done(outline(g));
}
function vi() {
  const g = grid();
  rect(g, 1, 4, 17, 13, "M"); pix(g, [[1, 4], [17, 4], [1, 16], [17, 16]], ".");
  rect(g, 2, 4, 15, 1, "L"); rect(g, 2, 16, 15, 1, "D"); rect(g, 2, 7, 9, 1, "D");
  rect(g, 11, 8, 8, 6, "o"); rect(g, 12, 9, 6, 4, "L"); rect(g, 12, 12, 6, 1, "D");
  rect(g, 14, 10, 2, 2, "y"); g[11][15] = "Y";
  return done(outline(g));
}
function shop() {
  const g = grid();
  rect(g, 7, 1, 6, 1, "o"); rect(g, 6, 2, 1, 4, "o"); rect(g, 13, 2, 1, 4, "o");
  rect(g, 3, 6, 14, 12, "M"); rect(g, 3, 6, 14, 1, "L"); rect(g, 3, 17, 14, 1, "D");
  art([" hhh  hhh ", "hccchhccch", "hcccccccch", " hcccccch ", "  hcccch  ", "   hcch   ", "    hh    "], g, 5, 8);
  return done(outline(g));
}
function thongke() {
  const g = grid();
  for (const [x, top] of [[1, 11], [8, 7], [15, 2]]) { rect(g, x, top, 4, 17 - top, "c"); rect(g, x, 16, 4, 1, "C"); rect(g, x + 3, top, 1, 16 - top, "C"); }
  return done(outline(g));
}
function lich() {
  const g = grid();
  rect(g, 1, 3, 18, 15, "w"); rect(g, 1, 3, 18, 4, "P"); rect(g, 1, 7, 18, 1, "Q"); rect(g, 1, 16, 18, 1, "s");
  for (const y of [9, 13]) for (const x of [3, 7, 11, 15]) rect(g, x, y, 2, 2, "p");
  const o = outline(g);
  for (const x of [5, 13]) { rect(o, x, 1, 2, 4, "o"); o[2][x] = "w"; }
  return done(o);
}
function anh() {
  const g = grid();
  rect(g, 1, 3, 18, 15, "w"); rect(g, 1, 16, 18, 1, "s");
  rect(g, 3, 5, 14, 10, "B"); disc(g, 13.5, 7.6, 1.7, "y");
  for (let x = 3; x < 17; x++) for (let y = 5; y < 15; y++) {
    const m1 = y >= 8 + Math.abs(x - 7), m2 = y >= 10 + Math.abs(x - 13);
    if (m1 || m2) g[y][x] = y >= 13 ? "G" : "g";
  }
  return done(outline(g));
}
function caidat() {
  const g = grid(), step = Math.PI * 2 / 8;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const dx = i + 0.5 - 10, dy = j + 0.5 - 10, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + step / 2;
    const f = ((a / step) % 1 + 1) % 1, tooth = Math.abs(f - 0.5) < 0.24;
    if (r > 2.7 && (r <= 6.4 || (r <= 8.6 && tooth))) g[j][i] = dy > 3 ? "C" : "c";
  }
  return done(outline(g));
}
function sleep() {
  const g = grid();
  disc(g, 8.6, 10.6, 7.6, "c"); cut(g, 12.8, 7.6, 6.2);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (g[j][i] === "c" && i + j > 21) g[j][i] = "C";
  const o = outline(g); sparkle(o, 16, 4); small(o, 16, 16); return done(o);
}

const G = {
  innex:   { pal: {}, rows: innex() },
  chat:    { pal: { d: "#4aa3ac" }, rows: chat() },
  trend:   { pal: { p: "#ffb38c", r: "#ff8a7a" }, rows: trend() },
  vi:      { pal: { L: "#ffb4a4", M: "#f4927f", D: "#d8746a", y: "#ffd24d", Y: "#e0a93a" }, rows: vi() },
  shop:    { pal: { L: "#ffd6e8", M: "#ffbfda", D: "#f39cc0", h: "#e0709c" }, rows: shop() },
  lich:    { pal: { P: "#ff9dba", Q: "#ef7fa2", p: "#ffa8c2" }, rows: lich() },
  anh:     { pal: { B: "#c4ecff", g: "#86cf86", G: "#5fae6c", y: "#ffd25a" }, rows: anh() },
  thongke: { pal: {}, rows: thongke() },
  caidat:  { pal: { c: "#fbf8ff", C: "#e6ddf5" }, rows: caidat() },
  sleep:   { pal: {}, rows: sleep() },
};

for (const [k, g] of Object.entries(G)) g.rows.forEach((r, i) => {
  if (r.length !== N || g.rows.length !== N) throw new Error(`icon ${k} dòng ${i} dài ${r.length}`);
});

export const ICON_IDS = Object.keys(G);

const R = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
function box(x, a, b, w, h, c, r) {
  R(x, a + r, b, w - 2 * r, h, c); R(x, a, b + r, w, h - 2 * r, c);
  for (let i = 1; i < r; i++) { const d = Math.round(r - Math.sqrt(r * r - (r - i) * (r - i))); R(x, a + d, b + i, w - 2 * d, h - 2 * i, c); }
}

// Vẽ icon vào canvas cỡ sz × (sz+2). color chỉ dùng khi id lạ (icon chưa vẽ lại).
export function drawIconTile(canvas, id, color, sz = 30) {
  canvas.width = sz; canvas.height = sz + 2;
  const x = canvas.getContext("2d"); x.imageSmoothingEnabled = false;
  x.clearRect(0, 0, sz, sz + 2);
  const t = TILE[id] || { L: "#ffffff88", M: color, D: color, O: "#00000066" };
  const r = sz >= 26 ? 5 : 4, bev = sz >= 26 ? 2 : 1;
  box(x, 1, 2, sz - 1, sz, t.O + "40", r);          // bóng đổ mềm cùng sắc viền
  box(x, 0, 0, sz, sz, t.O, r);                       // viền
  box(x, 1, 1, sz - 2, sz - 2, t.D, r - 1);           // gờ dưới
  box(x, 1, 1, sz - 2, sz - 2 - bev, t.M, r - 1);     // thân
  R(x, r, 1, sz - 2 * r, 1, t.L); R(x, 1, r, 1, sz - 2 * r - bev, t.L); // gờ sáng trên + trái
  R(x, r, 2, 3, 1, "#ffffffcc"); R(x, 2, r, 1, 2, "#ffffffcc");          // vệt bóng góc
  const g = G[id]; if (!g) return;
  const pal = { ...COMMON, ...g.pal, o: t.O };
  // Ô to: hình 20×20 giữa mặt ô (nhích lên vì gờ dưới). Ô nhỏ (<26): co hình lại cho vừa.
  const rows = sz >= 26 ? g.rows : shrink(g.rows, sz - 6);
  const n = rows.length, ox = Math.floor((sz - n) / 2), oy = Math.floor((sz - bev - n) / 2);
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const c = pal[row[i]]; if (c) R(x, ox + i, oy + j, 1, 1, c); } });
}

// Co hình vuông về cỡ k: lấy mẫu gần nhất nhưng ưu tiên giữ ô viền để nét không đứt.
function shrink(rows, k) {
  const N = rows.length, out = [];
  for (let j = 0; j < k; j++) {
    let s = "";
    for (let i = 0; i < k; i++) {
      const y0 = Math.floor(j * N / k), y1 = Math.floor((j + 1) * N / k), x0 = Math.floor(i * N / k), x1 = Math.floor((i + 1) * N / k);
      const cells = [];
      for (let y = y0; y < Math.max(y1, y0 + 1); y++) for (let xx = x0; xx < Math.max(x1, x0 + 1); xx++) cells.push(rows[y][xx]);
      const solid = cells.filter(c => c !== ".");
      if (solid.length * 2 < cells.length) { s += "."; continue; }
      const cnt = {}; solid.forEach(c => cnt[c] = (cnt[c] || 0) + 1);
      s += Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0];
    }
    out.push(s);
  }
  return out;
}
