// Ô icon app trong điện thoại của Lina (phiên 3.3c), vẽ lại theo tờ ChatGPT tham-khao/icon-app.png.
// Ô kẹo bo góc kiểu Your Idol (games/your-idol/js/icon-app.js): viền theo màu ô, gờ sáng trên trái, gờ tối dưới, vệt bóng góc.
// Hình bên trong 20 × 20 vẽ bằng khối rồi tự viền "o" (màu viền của ô). Không dùng màu gần đen.

const TILE = {
  profile: { L: "#ffd6cc", M: "#ff9f8f", D: "#e97c72", O: "#a84a5a" },
  job:     { L: "#fff0b8", M: "#ffd36b", D: "#f0b048", O: "#a8702a" },
  innex:   { L: "#efe2ff", M: "#c4a8f5", D: "#a588e2", O: "#6c4ea6" },
  post:    { L: "#d9f2ff", M: "#8fcdf2", D: "#66aedc", O: "#3a6e9c" },
  msg:     { L: "#dcf8ee", M: "#8fdcc0", D: "#62c0a2", O: "#357c6c" },
  gift:    { L: "#ffe0ec", M: "#ffadc8", D: "#f088ab", O: "#a8486e" },   // 07/12: app Mã quà
  tv:      { L: "#e8e6ff", M: "#aab2f2", D: "#8890dc", O: "#4e559e" },   // 12/12: app Lumi TV (giết thời gian)
  quest:   { L: "#fff0c8", M: "#ffc8a0", D: "#f0a07a", O: "#a8586a" },   // Đợt 4 (4.1): app Nhiệm vụ, sổ hồng có sao (tờ 26)
};
// màu chung bên trong: c kem, C kem tối, w trắng, s bóng xám, y vàng sao, Y vàng tối, p hồng tim, P hồng tối
const COMMON = { c: "#fff6ea", C: "#efdcc4", w: "#ffffff", s: "#e6e0ea", y: "#ffd86b", Y: "#f0a838", p: "#ff8fab", P: "#e0607e" };

const N = 20;
const grid = () => Array.from({ length: N }, () => Array(N).fill("."));
function rect(g, x, y, w, h, c) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (g[j] && i >= 0 && i < N) g[j][i] = c; }
function disc(g, cx, cy, r, c) { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (Math.hypot(i + 0.5 - cx, j + 0.5 - cy) <= r) g[j][i] = c; }
function pix(g, list, c) { for (const [i, j] of list) if (g[j] && i >= 0 && i < N) g[j][i] = c; }
function outline(g) {
  const at = (x, y) => g[y] && g[y][x] && g[y][x] !== "." && g[y][x] !== "o";
  return g.map((row, y) => row.map((v, x) => v !== "." ? v : (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1) ? "o" : ".")));
}
// sao 4 cánh vàng có tâm trắng (lấp lánh góc trên phải như tờ mẫu)
const sparkle = (g, x, y) => { pix(g, [[x, y - 2], [x, y - 1], [x - 1, y], [x - 2, y], [x + 1, y], [x + 2, y], [x, y + 1], [x, y + 2]], "y"); g[y][x] = "w"; };
// trái tim 5 × 4
const heart = (g, x, y, c = "p") => { pix(g, [[x, y], [x + 1, y], [x + 3, y], [x + 4, y]], c); rect(g, x, y + 1, 5, 1, c); rect(g, x + 1, y + 2, 3, 1, c); pix(g, [[x + 2, y + 3]], c); };
// trái tim to 7 × 6 có bóng dưới và chấm sáng
function bigHeart(g, x, y) {
  [".pp.pp.", "ppppppp", "ppppppP", ".pppPP.", "..pPP..", "...P..."].forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") g[y + j][x + i] = c; }));
  pix(g, [[x + 1, y + 1]], "w");
}
// bong bóng thoại bo góc có đuôi dưới trái
function bubble(g, x, y, w, h) {
  rect(g, x + 1, y, w - 2, h, "c"); rect(g, x, y + 1, w, h - 2, "c");
  rect(g, x + 1, y + h - 1, w - 2, 1, "C");
  pix(g, [[x + 3, y + h], [x + 4, y + h], [x + 3, y + h + 1]], "c");
}

function profile() {
  const g = grid();
  disc(g, 9.5, 9.5, 9.2, "w");          // khung tròn trắng
  disc(g, 9.5, 9.5, 7.8, "B");          // nền hồng nhạt trong khung
  disc(g, 9.5, 8.2, 5.6, "h");          // tóc nâu
  rect(g, 4, 9, 2, 6, "h"); rect(g, 14, 9, 2, 6, "h");   // tóc dài hai bên
  disc(g, 9.5, 9.4, 3.9, "k");          // mặt
  rect(g, 6, 5, 8, 2, "h"); pix(g, [[6, 7], [13, 7], [9, 7]], "h");   // mái
  pix(g, [[8, 9], [11, 9]], "e");       // mắt
  pix(g, [[7, 10], [12, 10]], "r");     // má hồng
  rect(g, 6, 14, 8, 3, "t"); rect(g, 5, 15, 10, 2, "t");   // áo hồng
  rect(g, 9, 13, 2, 1, "k");
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (g[j][i] !== "." && g[j][i] !== "w" && Math.hypot(i + 0.5 - 9.5, j + 0.5 - 9.5) > 7.8) g[j][i] = "w";
  const o = outline(g);
  // sao vàng góc dưới phải (viền vàng tối)
  ["...Y...", "..YyY..", "YYyyyYY", ".YywyY.", "..yyy..", ".yY.Yy.", ".Y...Y."].forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") o[12 + j][13 + i] = c; }));
  return o;
}
function job() {
  const g = grid();
  // quai cổ
  rect(g, 7, 1, 6, 1, "c"); rect(g, 7, 2, 1, 3, "c"); rect(g, 12, 2, 1, 3, "c");
  // thân tạp dề: ngực hẹp, váy loe
  rect(g, 6, 5, 8, 4, "c");
  for (let y = 9; y <= 17; y++) { const k = Math.min(3, Math.floor((y - 8) / 2)); rect(g, 6 - k, y, 8 + 2 * k, 1, "c"); }
  rect(g, 4, 17, 12, 1, "C"); pix(g, [[3, 17], [16, 17]], "C");
  // dây buộc hai bên eo
  pix(g, [[4, 9], [3, 9], [2, 10], [3, 10]], "c"); pix(g, [[15, 9], [16, 9], [17, 10], [16, 10]], "c");
  // túi trước có tim
  rect(g, 7, 12, 6, 4, "q"); rect(g, 7, 12, 6, 1, "Q");
  heart(g, 8, 12, "p"); g[13][9] = "w";
  // bảng tên ghim trên ngực
  rect(g, 10, 6, 4, 2, "w"); rect(g, 10, 8, 4, 1, "s");
  return outline(g);
}
function innex() {
  const g = grid();
  bubble(g, 1, 4, 15, 10);
  bigHeart(g, 5, 6);
  const o = outline(g); sparkle(o, 16, 3); return o;
}
function post() {
  const g = grid();
  rect(g, 1, 6, 17, 11, "c"); pix(g, [[1, 6], [17, 6], [1, 16], [17, 16]], ".");
  rect(g, 2, 15, 15, 1, "C");
  rect(g, 3, 4, 4, 2, "c");              // nút chụp
  rect(g, 3, 8, 3, 2, "b");              // kính ngắm xanh
  disc(g, 10.5, 11.5, 4.3, "s"); disc(g, 10.5, 11.5, 3.3, "n"); disc(g, 10.5, 11.5, 2, "N");
  pix(g, [[9, 10]], "w");
  const o = outline(g); sparkle(o, 16, 3); return o;
}
// hộp quà kem, ruy băng xanh, nơ trên nắp, lấp lánh góc
function gift() {
  const g = grid();
  rect(g, 2, 8, 15, 3, "c"); rect(g, 2, 10, 15, 1, "C");    // nắp
  rect(g, 3, 11, 13, 7, "c"); rect(g, 3, 17, 13, 1, "C");   // thân
  rect(g, 8, 8, 3, 10, "b"); rect(g, 8, 10, 3, 1, "B"); rect(g, 10, 11, 1, 7, "B");   // ruy băng dọc
  // nơ hai vòng trên nắp
  pix(g, [[5, 5], [6, 4], [7, 5], [8, 6], [6, 6], [5, 6], [7, 6], [6, 5]], "b");
  pix(g, [[13, 5], [12, 4], [11, 5], [10, 6], [12, 6], [13, 6], [11, 6], [12, 5]], "b");
  rect(g, 8, 6, 3, 2, "B"); pix(g, [[6, 5], [12, 5]], "w");
  const o = outline(g); sparkle(o, 16, 3); return o;
}
// sổ nhiệm vụ: bìa hồng, gáy lò xo trái, ô sao vàng giữa bìa, dải ruy băng đánh dấu dưới (tờ 26 "Quest App Icon")
function quest() {
  const g = grid();
  rect(g, 4, 2, 13, 16, "p"); rect(g, 16, 3, 1, 15, "P"); rect(g, 4, 17, 13, 1, "P");   // bìa
  rect(g, 5, 3, 1, 14, "q");                                                       // mép sáng
  rect(g, 7, 5, 8, 8, "c"); rect(g, 7, 12, 8, 1, "C");                             // ô dán trên bìa
  for (const y of [4, 7, 10, 13, 16]) { rect(g, 2, y, 4, 1, "s"); pix(g, [[2, y], [5, y]], "S"); }   // vòng lò xo
  pix(g, [[11, 6], [10, 7], [11, 7], [12, 7], [8, 8], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8], [9, 9], [10, 9], [11, 9], [12, 9], [13, 9], [10, 10], [11, 10], [12, 10], [9, 11], [10, 11], [12, 11], [13, 11]], "y");
  pix(g, [[11, 7], [10, 8]], "w"); pix(g, [[13, 9], [12, 10], [13, 11]], "Y");
  rect(g, 12, 16, 3, 3, "y"); pix(g, [[13, 18]], ".");                             // ruy băng đánh dấu
  return outline(g);
}
// TV kem có hai râu, màn xanh có nút play hồng, hộp bỏng ngô sọc đỏ trắng đứng trước góc phải (12/12, app Lumi TV)
function tv() {
  const g = grid();
  pix(g, [[5, 1], [6, 2], [7, 3], [14, 1], [13, 2], [12, 3]], "C");          // râu
  rect(g, 1, 4, 16, 11, "c"); pix(g, [[1, 4], [16, 4], [1, 14], [16, 14]], ".");   // thân
  rect(g, 2, 14, 14, 1, "C");
  rect(g, 3, 6, 10, 7, "b"); rect(g, 3, 12, 10, 1, "B");                    // màn
  pix(g, [[4, 7], [5, 7], [4, 8]], "w");                                     // vệt sáng
  pix(g, [[7, 7], [7, 8], [8, 8], [7, 9], [8, 9], [9, 9], [7, 10], [8, 10], [7, 11]], "p");   // nút play
  pix(g, [[14, 7], [14, 9]], "C");                                           // núm vặn
  pix(g, [[3, 15], [4, 16], [12, 15], [11, 16]], "C");                       // chân
  const o = outline(g);
  // hộp bỏng ngô: bỏng trên, hộp sọc đỏ trắng loe nhẹ, viền màu ô
  ["..ywy..", ".ywcwy.", "ooooooo", "orwrwro", "orwrwro", ".orwro.", ".orwro.", ".ooooo."].forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") o[12 + j][13 + i] = c; }));
  pix(o, [[14, 11], [16, 11], [18, 12], [12, 12]], "o");
  return o;
}
function msg() {
  const g = grid();
  bubble(g, 1, 3, 18, 12);
  for (const x of [5, 9, 13]) rect(g, x, 8, 2, 2, "d");
  return outline(g);
}

const G = {
  profile: { pal: { B: "#ffe3ec", h: "#b46a50", k: "#ffe1cf", e: "#6a3a3a", r: "#ffaab8", t: "#ffc2d1" }, rows: profile() },
  job: { pal: { q: "#ffe3ec", Q: "#f6c0cf" }, rows: job() },
  innex: { pal: {}, rows: innex() },
  post: { pal: { b: "#9fd8ff", n: "#7a7a92", N: "#4e4e66" }, rows: post() },
  msg: { pal: { d: "#4f9c8c" }, rows: msg() },
  gift: { pal: { b: "#8fd3ee", B: "#5fb2d6" }, rows: gift() },
  tv: { pal: { b: "#9fd8ff", B: "#6fb4e6", r: "#ff6f7f" }, rows: tv() },
  quest: { pal: { p: "#ff8fb8", P: "#e0608e", q: "#ffc2d6", s: "#e6e0ea", S: "#a8a0b8" }, rows: quest() },
};
export const APP_ICON_IDS = Object.keys(G);

const R = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
function box(x, a, b, w, h, c, r) {
  R(x, a + r, b, w - 2 * r, h, c); R(x, a, b + r, w, h - 2 * r, c);
  for (let i = 1; i < r; i++) { const d = Math.round(r - Math.sqrt(r * r - (r - i) * (r - i))); R(x, a + d, b + i, w - 2 * d, h - 2 * i, c); }
}
// Vẽ ô icon vào canvas cỡ sz × (sz + 2) (cỡ chuẩn 30). Ô nhỏ hơn 26 thì co hình.
export function drawAppTile(canvas, id, sz = 30) {
  canvas.width = sz; canvas.height = sz + 2;
  const x = canvas.getContext("2d"); x.imageSmoothingEnabled = false; x.clearRect(0, 0, sz, sz + 2);
  const t = TILE[id], g = G[id]; if (!t || !g) return;
  const r = sz >= 26 ? 5 : 4, bev = sz >= 26 ? 2 : 1;
  box(x, 1, 2, sz - 1, sz, t.O + "40", r);
  box(x, 0, 0, sz, sz, t.O, r);
  box(x, 1, 1, sz - 2, sz - 2, t.D, r - 1);
  box(x, 1, 1, sz - 2, sz - 2 - bev, t.M, r - 1);
  R(x, r, 1, sz - 2 * r, 1, t.L); R(x, 1, r, 1, sz - 2 * r - bev, t.L);
  R(x, r, 2, 3, 1, "#ffffffcc"); R(x, 2, r, 1, 2, "#ffffffcc");
  const pal = { ...COMMON, ...g.pal, o: t.O };
  const rows = sz >= 26 ? g.rows : shrink(g.rows, sz - 6);
  const n = rows.length, ox = Math.floor((sz - n) / 2), oy = Math.floor((sz - bev - n) / 2);
  rows.forEach((row, j) => row.forEach((ch, i) => { const c = pal[ch]; if (c) R(x, ox + i, oy + j, 1, 1, c); }));
}
function shrink(rows, k) {
  const n = rows.length, out = [];
  for (let j = 0; j < k; j++) {
    const row = [];
    for (let i = 0; i < k; i++) {
      const cells = [];
      for (let y = Math.floor(j * n / k); y < Math.max(Math.floor((j + 1) * n / k), Math.floor(j * n / k) + 1); y++)
        for (let xx = Math.floor(i * n / k); xx < Math.max(Math.floor((i + 1) * n / k), Math.floor(i * n / k) + 1); xx++) cells.push(rows[y][xx]);
      const solid = cells.filter((c) => c !== ".");
      if (solid.length * 2 < cells.length) { row.push("."); continue; }
      const cnt = {}; solid.forEach((c) => cnt[c] = (cnt[c] || 0) + 1);
      row.push(Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0]);
    }
    out.push(row);
  }
  return out;
}
