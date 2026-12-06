// Lumi Boutique: vẽ 6 kệ mở thêm (Boho, Street, Y2K, Thanh lịch, đồ hiếm, đồ rất hiếm) và bản đang khoá.
// Vẽ lại bằng code theo tờ tham khảo Clair gửi 06/12 (ChatGPT vẽ, prompt ở thiet-ke/prompt-lumi-boutique-ke.md),
// theo thiet-ke/luat-ve-chung.md: viền theo màu vật, đèn từ trên trái, 6 sắc, không viền đen.
// Mỗi kệ là một khung KW × KH, chân kệ chạm đáy khung.
import { R, P, block, shape, heartPx, sparkle, ellipse, shade } from "./tiem.js";

export const KW = 88, KH = 96;

// ---------- bảng màu thêm (6 sắc: viền · bóng đậm · bóng · gốc · sáng · lóa) ----------
const C = {
  peach:  { o: "#a8584a", d: "#d77a62", s: "#ee9a7e", b: "#ffb89c", l: "#ffd2bc", h: "#ffeee2" },
  terra:  { o: "#7a3e34", d: "#a4523e", s: "#c0664a", b: "#d8805e", l: "#eaa07a", h: "#f6c8a4" },
  navy:   { o: "#26305a", d: "#34427a", s: "#41539a", b: "#5468b4", l: "#7488cc", h: "#a8b8ec" },
  char:   { o: "#3a3a4e", d: "#4c4c62", s: "#5e5e76", b: "#74748c", l: "#9090a6", h: "#b8b8cc" },
  dusk:   { o: "#5a4e74", d: "#76689a", s: "#8a7cae", b: "#a094c4", l: "#bcb2da", h: "#ddd6f0" },
  champ:  { o: "#9a6a5a", d: "#d0a08a", s: "#e6bca4", b: "#f4d2bc", l: "#fbe4d4", h: "#fff4ea" },
  trench: { o: "#7a5a3a", d: "#b08a5a", s: "#c8a06c", b: "#dcb886", l: "#ecd0a4", h: "#f8e8cc" },
  lilac:  { o: "#7a62b0", d: "#a08ad8", s: "#b6a2ea", b: "#cdbcf8", l: "#e0d4ff", h: "#f6f0ff" },
  baby:   { o: "#4a6aa8", d: "#6e94d0", s: "#8cb0e4", b: "#acccf4", l: "#cce2fc", h: "#eef6ff" },
  rose:   { o: "#a4506e", d: "#d0708e", s: "#e88aa6", b: "#ffa8c0", l: "#ffc8d8", h: "#ffeaf0" },
  white:  { o: "#9a8aa8", d: "#d4cce0", s: "#e6e0f0", b: "#f6f2fc", l: "#fdfbff", h: "#ffffff" },
  sun:    { o: "#a8783a", d: "#d89a30", s: "#f0b83a", b: "#ffd04a", l: "#ffe27a", h: "#fff2b8" },
};

// ---------- dáng đồ nhỏ (rows: [mép trái, mép phải) theo từng hàng) ----------
const rowsOf = (fn, h) => Array.from({ length: h }, (_, j) => fn(j));
function hook(g, x, y, c = P.steel) { R(g, x, y, 1, 2, c.o); R(g, x - 4, y + 2, 9, 1, c.s); R(g, x - 4, y + 2, 1, 1, c.o); R(g, x + 4, y + 2, 1, 1, c.o); }
function tee(g, x, y, p, w = 24, h = 20, sleeve = 8) {   // x = giữa, y = vai; tay áo chéo xuống
  const k = w >> 1;
  shape(g, x - k, y, rowsOf((j) => (j < 1 ? [k - 4, k + 4] : j < 2 ? [3, w - 3] : j < sleeve ? [Math.max(0, 2 - j), w - Math.max(0, 2 - j)] : [5, w - 5]), h), p);
  R(g, x - 3, y + 1, 6, 1, p.d); R(g, x - 2, y + 2, 4, 1, p.s);
  R(g, x - k + 5, y + sleeve, 1, 1, p.s); R(g, x + k - 6, y + sleeve, 1, 1, p.s);
}
function jacket(g, x, y, body, sleeve, trim) {          // áo bomber 26 × 24: tay khác màu, bo gấu, bo tay
  shape(g, x - 13, y + 1, rowsOf((j) => (j < 2 ? [3, 23] : [0, 26]), 22), sleeve, false);
  shape(g, x - 8, y, rowsOf((j) => (j < 1 ? [3, 13] : [0, 16]), 23), body);
  R(g, x - 8, y + 20, 16, 3, trim.b); R(g, x - 8, y + 21, 16, 1, trim.s);
  R(g, x - 13, y + 20, 5, 3, trim.b); R(g, x + 8, y + 20, 5, 3, trim.b);
  R(g, x, y + 2, 1, 18, body.o); R(g, x - 3, y, 6, 2, trim.b);
  R(g, x - 8, y + 2, 1, 18, sleeve.s); R(g, x + 7, y + 2, 1, 18, sleeve.s);
}
function skirtTiered(g, x, y, p, h = 26) {
  const w = (j) => Math.max(0, 6 - Math.floor(j / 4));
  shape(g, x - 12, y, rowsOf((j) => [w(j), 24 - w(j)], h), p);
  for (const t of [8, 16]) R(g, x - 11 + w(t), y + t, 22 - 2 * w(t), 1, p.s);
  for (let i = -10; i <= 10; i += 3) R(g, x + i, y + h - 2, 1, 1, p.s);
  R(g, x - 5, y + 1, 10, 1, p.d);
}
function pants(g, x, y, p, h = 36, pockets = false) {
  shape(g, x - 10, y, rowsOf(() => [0, 20], 8), p, false);
  shape(g, x - 10, y + 7, rowsOf((j) => [0, 9 + (j > 20 ? 1 : 0)], h - 7), p, false);
  shape(g, x + 1, y + 7, rowsOf((j) => [-(j > 20 ? 1 : 0), 9], h - 7), p, false);
  R(g, x - 10, y + 1, 20, 2, p.s); R(g, x - 1, y + 3, 2, 2, P.brass.b);
  if (pockets) { block(g, x - 11, y + 14, 7, 8, p); block(g, x + 4, y + 14, 7, 8, p); R(g, x - 10, y + 15, 5, 1, p.s); R(g, x + 5, y + 15, 5, 1, p.s); }
}
function miniSkirt(g, x, y, p) {
  shape(g, x - 11, y, rowsOf((j) => [Math.max(0, 3 - (j >> 2)), 22 - Math.max(0, 3 - (j >> 2))], 15), p);
  R(g, x - 8, y + 2, 16, 1, p.s); block(g, x - 2, y + 1, 4, 3, P.brass);
  R(g, x - 4, y + 4, 1, 10, p.s); R(g, x + 4, y + 4, 1, 10, p.s);
}
function dress(g, x, y, p, h = 40, flare = 6) {          // dây vai, ngực tim, eo thắt, rồi xoè
  R(g, x - 4, y, 1, 3, p.o); R(g, x + 3, y, 1, 3, p.o);
  shape(g, x - 13, y + 3, rowsOf((j) => {
    if (j < 1) return [7, 19];
    if (j < 6) return [7, 19];
    if (j < 10) return [8, 18];
    const k = Math.max(0, 8 - Math.floor(((j - 9) * flare) / 10));
    return [k, 26 - k];
  }, h - 3), p);
  R(g, x - 1, y + 3, 2, 1, p.o);                                       // khe ngực tim
  R(g, x - 5, y + 12, 10, 1, p.d); R(g, x - 5, y + 13, 10, 1, p.l);    // đường eo
  R(g, x - 4, y + 5, 2, 4, p.l); R(g, x - 2, y + 4, 1, 1, p.h);
  for (const i of [-5, 0, 5]) for (let j = 16; j < h - 2; j += 1) if (((j >> 2) + i) % 3 === 0) R(g, x + i + Math.round((i * (j - 16)) / (h * 1.2)), y + j, 1, 1, p.s);
}
function gown(g, x, y, p) {                              // đầm dạ hội xoè to, có tầng
  shape(g, x - 15, y, rowsOf((j) => {
    if (j < 2) return [10, 20];
    if (j < 11) return [11, 19];
    const k = Math.max(0, 11 - Math.floor((j - 11) * 0.5));
    return [k, 30 - k];
  }, 44), p);
  for (const t of [24, 34]) { const k = Math.max(0, 11 - Math.floor((t - 11) * 0.5)); for (let i = k + 1; i < 29 - k; i += 2) R(g, x - 15 + i, y + t + (i % 4 ? 0 : 1), 1, 1, p.s); }
  bow(g, x, y + 9, P.blush);
}
function coat(g, x, y, p) {                              // áo trench dài, có thắt lưng
  shape(g, x - 12, y, rowsOf((j) => (j < 1 ? [7, 17] : j < 2 ? [3, 21] : j < 18 ? [0, 24] : [3 - (j > 30 ? 1 : 0), 21 + (j > 30 ? 1 : 0)]), 38), p);
  R(g, x - 9, y + 16, 18, 3, p.s); block(g, x - 2, y + 15, 5, 5, P.brass);
  R(g, x, y + 2, 1, 36, p.d); R(g, x - 4, y + 1, 3, 6, p.l); R(g, x + 2, y + 1, 3, 6, p.l);
  for (const yy of [6, 11, 24]) { R(g, x - 3, y + yy, 1, 1, p.o); R(g, x + 3, y + yy, 1, 1, p.o); }
  R(g, x - 12, y + 2, 1, 15, p.s);
}
function kimono(g, x, y, p, belt, w = 28, h = 42) {
  const k = w >> 1;
  shape(g, x - k, y, rowsOf((j) => (j < 1 ? [k - 5, k + 5] : j < 16 ? [0, w] : [k - 8, k + 8]), h), p);
  R(g, x - 8, y + 15, 16, 6, belt.b); R(g, x - 8, y + 15, 16, 1, belt.l); R(g, x - 8, y + 20, 16, 1, belt.s); R(g, x - 1, y + 16, 3, 4, belt.d);
  R(g, x - 2, y + 1, 1, 14, p.o); R(g, x + 2, y + 1, 1, 14, p.d);
  for (const [a, b] of [[-11, 5], [8, 8], [-5, 26], [3, 31], [-6, 34], [4, 24], [-11, 11], [9, 3]]) { R(g, x + a, y + b, 3, 1, P.pink.b); R(g, x + a + 1, y + b - 1, 1, 3, P.pink.b); R(g, x + a + 1, y + b, 1, 1, P.butter.b); }
}
function shoe(g, x, y, p, sole) {                        // một chiếc giày thể thao 12 × 8, mũi sang phải
  shape(g, x, y, [[1, 6], [0, 7], [0, 7], [0, 9], [0, 11], [0, 12]], p, false);
  R(g, x, y + 6, 12, 2, sole.o); R(g, x + 1, y + 6, 11, 1, sole.b);
  R(g, x + 2, y + 1, 3, 1, p.l); R(g, x + 6, y + 3, 1, 2, sole.b); R(g, x + 8, y + 4, 1, 1, sole.b);
}
function heel(g, x, y, p) {                              // giày cao gót 12 × 9
  shape(g, x, y, [[0, 3], [0, 4], [0, 5], [0, 7], [1, 9], [2, 11], [3, 12], [9, 12]], p, false);
  R(g, x, y + 7, 2, 2, p.o); R(g, x + 1, y + 3, 1, 5, p.o);
}
function flat(g, x, y, p, sole = P.honey) { shape(g, x, y, [[2, 9], [1, 11], [0, 12], [0, 12]], p, false); R(g, x, y + 4, 12, 2, sole.s); R(g, x, y + 5, 12, 1, sole.o); R(g, x + 3, y + 1, 5, 1, p.s); }
const pair = (fn, g, x, y, ...a) => { fn(g, x, y, ...a); fn(g, x + 13, y, ...a); };

// phụ kiện
function sunhat(g, x, y) {
  ellipse(g, x, y + 6, 12, 2, P.honey.o); ellipse(g, x, y + 6, 11, 1, P.honey.b);
  shape(g, x - 6, y, [[3, 9], [1, 11], [0, 12], [0, 12], [0, 12], [0, 12]], P.honey);
  R(g, x - 6, y + 4, 12, 2, C.rose.b); R(g, x + 5, y + 4, 3, 3, C.rose.s);
}
function bucket(g, x, y, p) {
  shape(g, x - 8, y, [[4, 12], [3, 13], [3, 13], [2, 14], [2, 14], [0, 16], [0, 16]], p);
  R(g, x - 6, y + 5, 12, 1, p.d); block(g, x - 2, y + 2, 4, 3, C.rose);
}
function handbag(g, x, y, p) {
  R(g, x - 3, y, 6, 1, p.o); R(g, x - 4, y + 1, 1, 3, p.o); R(g, x + 3, y + 1, 1, 3, p.o);
  block(g, x - 6, y + 4, 12, 9, p); R(g, x - 6, y + 7, 12, 1, p.s); block(g, x - 1, y + 6, 3, 3, P.brass);
}
function pearls(g, x, y, n = 7, r = 6) {
  for (let i = 0; i < n; i++) { const a = Math.PI * (0.1 + (0.8 * i) / (n - 1)); const px = Math.round(x + Math.cos(a) * r), py = Math.round(y + Math.sin(a) * r * 0.8);
    R(g, px - 1, py - 1, 3, 3, C.white.o); R(g, px, py, 1, 1, C.white.h); R(g, px - 1, py, 1, 1, C.white.b); }
}
function cd(g, x, y) {
  shape(g, x - 6, y - 6, rowsOf((j) => { const dy = j - 5.5, k = Math.round(6 - Math.sqrt(Math.max(0, 36 - dy * dy))); return [k, 12 - k]; }, 12), P.steel, false);
  R(g, x - 4, y - 3, 2, 1, "#ffc2d1"); R(g, x - 3, y - 4, 2, 1, "#ffe7a6"); R(g, x + 1, y + 2, 2, 1, "#bfe8ff"); R(g, x + 2, y + 1, 1, 1, "#c9b6ff");
  R(g, x - 1, y - 1, 2, 2, P.steel.o); R(g, x - 4, y - 2, 1, 1, "#ffffff");
}
function butterfly(g, x, y, p) {  // 13 × 9
  const L = [[0, 4], [0, 5], [0, 6], [1, 6], [2, 6], [1, 6], [0, 5], [0, 4], [1, 3]];
  shape(g, x, y, L, p, false); shape(g, x + 7, y, L.map(([a, b]) => [6 - b, 6 - a]), p, false);
  R(g, x + 6, y + 1, 1, 7, "#5a3a4a"); R(g, x + 5, y, 1, 1, "#5a3a4a"); R(g, x + 7, y, 1, 1, "#5a3a4a");
  R(g, x + 2, y + 2, 1, 1, p.h); R(g, x + 9, y + 2, 1, 1, p.h);
}
function sunflower(g, x, y) {     // chậu + hoa, x = giữa chậu, y = đỉnh hoa
  for (const [a, b] of [[0, -4], [0, 4], [-4, 0], [4, 0], [-3, -3], [3, -3], [-3, 3], [3, 3]]) R(g, x + a - 1, y + 5 + b - 1, 3, 3, C.sun.b);
  for (const [a, b] of [[0, -4], [-4, 0], [-3, -3]]) R(g, x + a - 1, y + 5 + b - 1, 2, 2, C.sun.l);
  block(g, x - 2, y + 3, 5, 5, P.wood, false); R(g, x - 1, y + 4, 1, 1, P.wood.h);
  R(g, x, y + 10, 1, 6, P.leaf.s); R(g, x + 1, y + 11, 3, 2, P.leaf.b); R(g, x - 3, y + 13, 3, 2, P.leaf.b);
  shape(g, x - 5, y + 16, [[0, 11], [0, 11], [1, 10], [1, 10], [2, 9], [2, 9]], C.terra);
}
function crown(g, x, y, p = P.brass) {   // vương miện 13 × 8
  const M = ["o.....o.....o", "oo...olo...oo", "olo.olbbo.obo", "olbobbbbbobbo", "olbbbbbbbbbso", "olbbbrrbbbbso", "obbbbbbbbbsso", "ooooooooooooo"];
  const col = { o: p.o, b: p.b, l: p.l, s: p.s, r: C.rose.b };
  M.forEach((r, j) => [...r].forEach((ch, i) => { if (col[ch]) R(g, x + i, y + j, 1, 1, col[ch]); }));
  R(g, x + 3, y + 5, 1, 1, P.teal.b); R(g, x + 9, y + 5, 1, 1, P.teal.b);
}
function smiley(g, x, y) {
  shape(g, x - 4, y - 4, [[2, 7], [1, 8], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [1, 8], [2, 7]], C.sun, false);
  R(g, x - 2, y - 2, 1, 2, "#5a3a4a"); R(g, x + 2, y - 2, 1, 2, "#5a3a4a"); R(g, x - 2, y + 2, 5, 1, "#5a3a4a"); R(g, x - 3, y + 1, 1, 1, "#5a3a4a"); R(g, x + 3, y + 1, 1, 1, "#5a3a4a");
}
function bow(g, x, y, p) {        // nơ 13 × 7, x = giữa
  shape(g, x - 6, y, [[0, 3], [0, 5], [0, 6], [0, 5], [0, 3]], p, false);
  shape(g, x + 1, y, [[3, 6], [1, 6], [0, 6], [1, 6], [3, 6]], p, false);
  block(g, x - 1, y + 1, 3, 3, p, false); R(g, x - 1, y + 5, 1, 3, p.s); R(g, x + 1, y + 5, 1, 3, p.s);
}
function twinkle(g, x, y, c = "#fff6c8") { sparkle(g, x, y, c); }

// ---------- 6 kệ ----------
function shelfBoho(g, x, y) {
  // khung mây tre: hai cột, mái vòm thấp, nền nâu ấm, tấm lưới mây
  const frame = P.honey, back = { o: "#6a4034", b: "#9a6450", s: "#865444", l: "#ad7860" };
  R(g, x + 6, y + 16, 76, 70, back.b);
  for (let j = 0; j < 70; j += 4) for (let i = (j / 4) % 2 ? 2 : 0; i < 76; i += 4) R(g, x + 6 + i, y + 16 + j, 2, 2, back.l);
  shade(g, x + 6, y + 16, 76, 6, 0.25);
  shape(g, x + 2, y + 8, rowsOf((j) => { const dy = 8 - j, k = j < 8 ? Math.round(10 - Math.sqrt(Math.max(0, 100 - dy * dy * 1.6))) : 0; return [k, 84 - k]; }, 10), frame, false);
  block(g, x + 2, y + 14, 6, 80, frame); block(g, x + 80, y + 14, 6, 80, frame);
  for (let j = 18; j < 92; j += 4) { R(g, x + 3, y + j, 4, 1, frame.s); R(g, x + 81, y + j, 4, 1, frame.s); }
  block(g, x + 6, y + 50, 76, 5, P.wood); block(g, x + 4, y + 86, 80, 6, P.wood);
  block(g, x + 4, y + 92, 6, 4, P.wood); block(g, x + 78, y + 92, 6, 4, P.wood);
  // dây macramé bên trái
  R(g, x + 10, y + 19, 22, 2, P.wood.s);
  for (let i = 0; i < 10; i++) { const sx = x + 11 + i * 2, len = 16 + (i % 3) * 2 - Math.abs(i - 4.5); for (let j = 0; j < len; j++) R(g, sx + (((j >> 2) + i) % 2), y + 21 + j, 1, 1, j % 4 === 3 ? P.cream.s : P.cream.b); R(g, sx, y + 21, 1, 1, P.cream.o); }
  for (let i = 0; i < 4; i++) R(g, x + 13 + i * 5, y + 26, 3, 2, P.cream.d);
  // dây lá trên góc phải
  for (const [a, b] of [[70, 8], [76, 12], [80, 18], [83, 25], [82, 33]]) { shape(g, x + a - 3, y + b - 2, [[1, 4], [0, 5], [0, 5], [1, 4]], P.leaf, false); }
  // thanh treo, chân váy tầng + áo trễ vai
  R(g, x + 34, y + 21, 46, 1, P.brass.o);
  hook(g, x + 46, y + 19); skirtTiered(g, x + 46, y + 23, P.cream, 26);
  hook(g, x + 70, y + 19); tee(g, x + 70, y + 24, C.peach, 20, 18, 7); R(g, x + 61, y + 25, 18, 2, C.peach.l); R(g, x + 61, y + 27, 18, 1, C.peach.d);
  // tầng dưới: hướng dương, mũ cói, giày cói
  sunflower(g, x + 18, y + 59);
  sunhat(g, x + 40, y + 73);
  pair(flat, g, x + 55, y + 80, P.cream);
}
function shelfStreet(g, x, y) {
  const t = P.teal;
  R(g, x + 6, y + 14, 76, 74, "#e4f2f0");
  for (let i = 6; i < 82; i += 7) R(g, x + i, y + 14, 1, 74, t.l);
  for (let j = 14; j < 88; j += 7) R(g, x + 6, y + j, 76, 1, t.l);
  shape(g, x + 2, y + 10, rowsOf((j) => (j < 3 ? [2, 82] : [0, 84]), 6), t, false);
  block(g, x + 2, y + 12, 5, 84, t); block(g, x + 81, y + 12, 5, 84, t);
  block(g, x + 4, y + 86, 80, 5, t);
  R(g, x + 4, y + 94, 6, 2, t.o); R(g, x + 78, y + 94, 6, 2, t.o);
  // mũ bucket trên nóc, xích bên trái, sticker mặt cười
  bucket(g, x + 40, y + 2, C.dusk);
  for (let j = 0; j < 7; j++) { const cx = x + 9 + (j % 2), cy = y + 24 + j * 4; R(g, cx, cy, 3, 1, P.brass.o); R(g, cx, cy + 3, 3, 1, P.brass.o); R(g, cx, cy, 1, 4, P.brass.o); R(g, cx + 2, cy, 1, 4, P.brass.o); R(g, cx + 1, cy + 1, 1, 2, P.brass.b); }
  smiley(g, x + 44, y + 64);
  // áo bomber + quần túi hộp
  R(g, x + 14, y + 19, 62, 1, t.o);
  hook(g, x + 31, y + 17); jacket(g, x + 31, y + 22, C.navy, P.cream, P.butter);
  sparkle(g, x + 34, y + 29, "#ffd86b");
  hook(g, x + 62, y + 17); pants(g, x + 62, y + 22, C.char, 38, true);
  // giày cổ cao viền vàng
  pair(shoe, g, x + 15, y + 76, P.butter, C.char);
}
function shelfY2K(g, x, y) {
  const a = C.lilac;
  shape(g, x + 4, y + 6, rowsOf((j) => { const dy = 10 - j, k = j < 10 ? Math.round(12 - Math.sqrt(Math.max(0, 144 - dy * dy * 1.4))) : 0; return [k, 80 - k]; }, 88), a, false);
  R(g, x + 10, y + 16, 68, 70, "#f4eeff");
  R(g, x + 12, y + 18, 2, 60, "#ffffff"); R(g, x + 16, y + 18, 1, 40, "#ffffff");
  for (const yy of [36, 62]) { block(g, x + 8, y + yy, 72, 4, C.baby); }
  block(g, x + 6, y + 86, 76, 6, a);
  R(g, x + 10, y + 92, 8, 4, a.o); R(g, x + 70, y + 92, 8, 4, a.o); R(g, x + 11, y + 92, 6, 3, a.s); R(g, x + 71, y + 92, 6, 3, a.s);
  // tầng trên: kẹp bướm, đĩa CD
  butterfly(g, x + 16, y + 24, C.rose); butterfly(g, x + 33, y + 24, C.baby); cd(g, x + 62, y + 28);
  // tầng giữa: áo crop hồng tim, chân váy jean
  tee(g, x + 28, y + 44, C.rose, 24, 15, 6); heartPx(g, x + 25, y + 49, "#ffffff", C.rose.o);
  miniSkirt(g, x + 60, y + 45, P.denim);
  // tầng dưới: giày bánh mì hồng và xanh
  for (const [sx, p] of [[x + 12, C.rose], [x + 50, C.baby]]) for (const dx of [0, 13]) { shoe(g, sx + dx, y + 74, p, P.cream); R(g, sx + dx, y + 82, 12, 3, P.cream.o); R(g, sx + dx + 1, y + 82, 11, 2, P.cream.b); }
}
function shelfElegant(g, x, y) {
  const f = P.cream, gold = P.brass;
  shape(g, x + 4, y + 8, rowsOf((j) => { const dy = 18 - j, k = j < 18 ? Math.round(40 - Math.sqrt(Math.max(0, 1600 - dy * dy * 4.6))) : 0; return [k, 80 - k]; }, 82), f, false);
  shape(g, x + 10, y + 14, rowsOf((j) => { const dy = 14 - j, k = j < 14 ? Math.round(34 - Math.sqrt(Math.max(0, 1156 - dy * dy * 5.2))) : 0; return [k, 68 - k]; }, 72), { o: "#d8b0b8", d: "#e8c4c8", s: "#f0d0d4", b: "#f8e0e2", l: "#fcecee", h: "#fff6f8" }, false);
  block(g, x + 2, y + 86, 84, 6, f); R(g, x + 4, y + 88, 80, 1, gold.b);
  block(g, x + 4, y + 26, 5, 62, f); block(g, x + 79, y + 26, 5, 62, f);
  R(g, x + 5, y + 30, 3, 1, gold.b); R(g, x + 80, y + 30, 3, 1, gold.b);
  R(g, x + 6, y + 92, 6, 4, f.o); R(g, x + 76, y + 92, 6, 4, f.o);
  // hoa vàng trên đỉnh vòm
  for (const [a, b] of [[0, -3], [0, 3], [-3, 0], [3, 0]]) R(g, x + 43 + a, y + 6 + b, 3, 3, gold.b);
  R(g, x + 44, y + 7, 2, 2, gold.d); R(g, x + 43, y + 3, 2, 1, gold.h);
  // thanh treo, đầm suông champagne
  R(g, x + 14, y + 24, 36, 1, gold.o);
  hook(g, x + 28, y + 22, P.brass); dress(g, x + 28, y + 26, C.champ, 58, 3);
  // ma-nơ-canh với chuỗi ngọc, túi xách, giày cao gót
  shape(g, x + 56, y + 26, [[3, 11], [1, 13], [0, 14], [0, 14], [0, 14], [1, 13], [3, 11], [5, 9], [5, 9], [5, 9]], P.cream);
  R(g, x + 60, y + 36, 6, 2, P.cream.d); R(g, x + 62, y + 38, 2, 8, f.s); pearls(g, x + 63, y + 28);
  handbag(g, x + 63, y + 50, C.rose);
  pair(heel, g, x + 52, y + 77, C.champ);
}
function shelfRare(g, x, y) {
  const fr = C.lilac;
  block(g, x + 4, y + 14, 80, 6, fr); block(g, x + 4, y + 84, 80, 6, fr);
  block(g, x + 4, y + 18, 6, 68, fr); block(g, x + 78, y + 18, 6, 68, fr);
  R(g, x + 10, y + 20, 68, 64, "#eee8fc");
  R(g, x + 8, y + 90, 6, 6, fr.o); R(g, x + 74, y + 90, 6, 6, fr.o); R(g, x + 9, y + 90, 4, 5, fr.s); R(g, x + 75, y + 90, 4, 5, fr.s);
  shape(g, x + 30, y + 8, [[2, 26], [0, 28], [0, 28]], fr, false);
  bow(g, x + 44, y + 4, C.lilac);
  // đầm ren trắng, áo trench, giày nơ
  R(g, x + 14, y + 24, 60, 1, P.steel.o);
  hook(g, x + 28, y + 22); dress(g, x + 28, y + 26, C.white, 48, 7);
  bow(g, x + 28, y + 33, C.baby);
  for (let i = 0; i < 24; i += 3) { R(g, x + 17 + i, y + 66, 2, 1, C.white.s); R(g, x + 18 + i, y + 58, 1, 1, C.white.s); }
  hook(g, x + 60, y + 22); coat(g, x + 60, y + 26, C.trench);
  pair(heel, g, x + 49, y + 73, C.rose); bow(g, x + 52, y + 71, C.rose);
  // kính: vệt sáng chéo và lấp lánh
  for (let j = 0; j < 22; j++) R(g, x + 14 + (j >> 1), y + 24 + j, 1, 1, "rgba(255,255,255,.75)");
  for (let j = 0; j < 12; j++) R(g, x + 20 + (j >> 1), y + 26 + j, 1, 1, "rgba(255,255,255,.6)");
  twinkle(g, x + 1, y + 30, "#ffe08a"); twinkle(g, x + 84, y + 60, "#ffe08a"); twinkle(g, x + 70, y + 46, "#ffffff");
}
function shelfSuper(g, x, y) {
  const gold = P.brass;
  shape(g, x + 2, y + 12, rowsOf((j) => (j < 2 ? [8, 76] : j < 4 ? [3, 81] : [0, 84]), 8), gold, false);
  R(g, x + 6, y + 16, 72, 2, gold.d);
  block(g, x + 2, y + 18, 6, 70, gold); block(g, x + 80, y + 18, 6, 70, gold);
  block(g, x + 2, y + 84, 84, 6, gold);
  R(g, x + 6, y + 90, 6, 6, gold.o); R(g, x + 76, y + 90, 6, 6, gold.o); R(g, x + 7, y + 90, 4, 5, gold.s); R(g, x + 77, y + 90, 4, 5, gold.s);
  R(g, x + 8, y + 20, 72, 64, "#fbe6ee");
  crown(g, x + 38, y + 4);
  // rèm nhung hồng bên phải, buộc dây vàng
  shape(g, x + 66, y + 20, rowsOf((j) => (j < 30 ? [0, 14] : j < 36 ? [6 + (j - 30), 14] : [12 - Math.min(8, j - 36), 14]), 64), C.rose, false);
  for (const i of [3, 7, 11]) R(g, x + 66 + i, y + 21, 1, 28, C.rose.s);
  R(g, x + 72, y + 50, 6, 2, gold.b); R(g, x + 74, y + 52, 2, 6, gold.s); R(g, x + 73, y + 58, 4, 3, gold.b);
  // đầm dạ hội hồng, kimono, vương miện trên gối
  R(g, x + 10, y + 24, 52, 1, gold.o);
  hook(g, x + 23, y + 22, P.brass); gown(g, x + 23, y + 26, P.pink);
  hook(g, x + 52, y + 22, P.brass); kimono(g, x + 52, y + 26, P.blush, C.baby, 26, 38);
  shape(g, x + 42, y + 76, [[2, 20], [0, 22], [0, 22], [0, 22], [1, 21], [2, 20]], C.rose);
  crown(g, x + 46, y + 69);
  // lấp lánh vàng
  twinkle(g, x - 1, y + 26, "#ffe08a"); twinkle(g, x + 85, y + 30, "#ffe08a"); twinkle(g, x - 1, y + 60, "#fff6c8"); twinkle(g, x + 85, y + 70, "#fff6c8");
}
const SHELVES = { boho: shelfBoho, street: shelfStreet, y2k: shelfY2K, elegant: shelfElegant, rare: shelfRare, super: shelfSuper };
// màu khung từng kệ (cho bản khoá: chân kệ thò ra dưới khăn)
const FRAME = { boho: P.honey, street: P.teal, y2k: C.lilac, elegant: P.cream, rare: C.lilac, super: P.brass };

// ---------- bản đang khoá: khăn hồng phủ kín, dây xích vàng, ổ khoá tim ----------
function locked(g, id, x, y) {
  const f = FRAME[id];
  // chân kệ thò ra
  block(g, x + 4, y + 82, 80, 8, f);
  R(g, x + 6, y + 90, 6, 6, f.o); R(g, x + 76, y + 90, 6, 6, f.o); R(g, x + 7, y + 90, 4, 5, f.s); R(g, x + 77, y + 90, 4, 5, f.s);
  // đỉnh kệ dưới khăn: vòm (boho, y2k, elegant) hoặc phẳng
  const arch = id === "boho" || id === "y2k" || id === "elegant";
  shape(g, x + 2, y + 10, rowsOf((j) => {
    let k = 0;
    if (arch && j < 12) { const dy = 12 - j; k = Math.round(20 - Math.sqrt(Math.max(0, 400 - dy * dy * 2.6))); }
    else if (!arch && j < 3) k = 3 - j;
    const wave = j > 70 ? ((Math.floor((j - 70) / 2) + 0) % 2) : 0;
    return [Math.max(0, k - (j > 60 ? 2 : 0)), 84 - Math.max(0, k - (j > 60 ? 2 : 0))];
  }, 76), P.pink, false);
  // mép khăn gợn sóng
  for (let i = 0; i < 88; i += 8) { ellipse(g, x + i + 2, y + 85, 4, 2, P.pink.o); ellipse(g, x + i + 2, y + 84, 3, 1, P.pink.b); }
  // nếp khăn
  for (const i of [14, 30, 56, 72]) for (let j = 30; j < 82; j++) R(g, x + i + ((j >> 4) % 2), y + j, 1, 1, P.pink.s);
  for (const i of [16, 58]) for (let j = 24; j < 60; j++) R(g, x + i + ((j >> 4) % 2), y + j, 1, 1, P.pink.l);
  R(g, x + 8, y + 16, 30, 1, P.pink.h);
  // khung kệ in nhẹ dưới khăn (street: lưới; khác: cột hai bên)
  if (id === "street") { g.globalAlpha = 0.22; for (let i = 10; i < 80; i += 8) R(g, x + i, y + 16, 1, 50, P.teal.o); for (let j = 18; j < 66; j += 8) R(g, x + 8, y + j, 72, 1, P.teal.o); g.globalAlpha = 1; }
  // dây xích vàng võng giữa
  for (let i = 0; i <= 76; i += 2) { const yy = Math.round(y + 40 + Math.sin((i / 76) * Math.PI) * 10); R(g, x + 6 + i, yy, 2, 1, i % 4 ? P.brass.b : P.brass.o); }
  // ổ khoá tim
  R(g, x + 40, y + 46, 8, 1, P.brass.o); R(g, x + 39, y + 47, 1, 5, P.brass.o); R(g, x + 48, y + 47, 1, 5, P.brass.o); R(g, x + 40, y + 47, 1, 4, P.brass.l); R(g, x + 47, y + 47, 1, 4, P.brass.s);
  const H = [".oo..oo.", "obbooblo".replace("l", "b"), "obbbbbbo", "obbbbbbo", ".obbbbo.", "..obbo..", "...oo..."];
  H.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === "o") R(g, x + 36 + i * 2, y + 50 + j * 2, 2, 2, P.brass.o); else if (ch === "b") R(g, x + 36 + i * 2, y + 50 + j * 2, 2, 2, P.brass.b); }));
  R(g, x + 39, y + 53, 2, 2, P.brass.h); R(g, x + 43, y + 55, 2, 3, P.brass.o); R(g, x + 42, y + 55, 4, 1, P.brass.o);
  if (id === "super") crown(g, x + 38, y + 1);
  if (id === "rare") bow(g, x + 44, y + 4, C.lilac);
}

// vẽ một kệ vào (x, y): mở thì có đồ, khoá thì phủ khăn
export function drawShelf(g, id, x, y, isLocked) {
  if (isLocked) locked(g, id, x, y);
  else SHELVES[id](g, x, y);
}
