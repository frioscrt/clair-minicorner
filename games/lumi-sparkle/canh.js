// Vẽ các cảnh của Lumi Sparkle bằng canvas 2D, pixel, nhìn ngang, khung QW × QH (phóng to cho vừa màn hình).
//   drawShop(g, decor): trong tiệm (quầy trang sức kính có chị Juno, bảng trend bằng bần, tường kệ giày, cửa)
//   drawShelf: cận cảnh kệ trưng bày 4 ô có đèn rọi (quiz gom bộ sưu tập)
//   drawStudio: phòng chụp quảng cáo (phông giấy, hai đèn hộp, máy ảnh trên chân) cho màn lật hình
// Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật, đèn từ trên trái, 6 sắc.
// R, block, shape, pixText, heartPx và bảng màu P chép từ Lumi Boutique (games/lumi-boutique/tiem.js).

export const QW = 480, QH = 270, FLOOR = 264, WALL_B = 192;
export const JUNO_X = 22, LINA_X = 196;
// chỗ đặt HTML lên cảnh (toạ độ trong khung QW × QH)
export const BOARD = { x: 160, y: 30, w: 160, h: 112 };              // bảng trend
export const CUBBY = (i) => ({ x: 118 + i * 90, y: 82, w: 82, h: 100 }); // 4 ô kệ trưng bày
export const TABLE = { x: 96, y: 20, w: 288, h: 242 };                // vùng bày thẻ trong phòng chụp

export function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
const FONT = {
  A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110", E: "111100110100111",
  F: "111100110100100", I: "111010010010111", L: "100100100100111", M: "1000111011101011000110001", N: "1000111001101011001110001",
  O: "010101101101010", P: "110101110100100", S: "011100010001110", T: "111010010010010", U: "101101101101111", H: "101101111101101",
  G: "011100101101011", W: "1000110001101011010101010", K: "101101110101101", V: "101101101101010", R: "110101110101101", Y: "101101010010010",
  " ": "000000000000000",
};
export function pixText(g, s, x, y, col, k = 1) {
  g.fillStyle = col;
  for (const ch of s) {
    const f = FONT[ch] || FONT[" "], w = f.length / 5;
    for (let i = 0; i < f.length; i++) if (f[i] === "1") g.fillRect(x + (i % w) * k, y + Math.floor(i / w) * k, k, k);
    x += (w + 1) * k;
  }
}
const pixWidth = (s, k = 1) => [...s].reduce((n, ch) => n + ((FONT[ch] || FONT[" "]).length / 5 + 1) * k, 0) - k;

// bảng màu 6 sắc: viền · bóng đậm · bóng · gốc · sáng · lóa
export const P = {
  wood:  { o: "#5e3a3e", d: "#7a4b42", s: "#8f5f3c", b: "#b07a50", l: "#c98d5e", h: "#e6b483" },
  honey: { o: "#7a4b42", d: "#9a6444", s: "#b07a50", b: "#c98d5e", l: "#dca474", h: "#f2c995" },
  pink:  { o: "#a4506e", d: "#c9617f", s: "#e0708f", b: "#ff9fb8", l: "#ffc2d1", h: "#ffe6ee" },
  cream: { o: "#9c7a7e", d: "#dcc6bc", s: "#efe0d0", b: "#fff6ea", l: "#fffbf4", h: "#ffffff" },
  butter:{ o: "#a8783a", d: "#cf9c42", s: "#ecbc4e", b: "#ffd86b", l: "#ffe7a6", h: "#fff6d6" },
  lav:   { o: "#6e5a9a", d: "#9a84d0", s: "#ad98e8", b: "#c9b6ff", l: "#ddd0ff", h: "#f2ecff" },
  teal:  { o: "#2a6574", d: "#2f8290", s: "#3aa3b0", b: "#4fb7c3", l: "#79cfd3", h: "#b4ecea" },
  brass: { o: "#8a5a2e", d: "#b07a30", s: "#d99a3a", b: "#ffcf5a", l: "#ffe08a", h: "#fff6c8" },
  glass: { o: "#6e8aa8", d: "#9cc6dc", s: "#b2d8ea", b: "#cdeaf6", l: "#e2f4fb", h: "#ffffff" },
  steel: { o: "#4e5274", d: "#6a7094", s: "#8a90b0", b: "#aab2ca", l: "#c8d0e2", h: "#eef2fa" },
  cork:  { o: "#7a4b42", d: "#a8743e", s: "#c48f52", b: "#d9a868", l: "#e8c48a", h: "#f6dcae" },
  mint:  { o: "#2f6a5a", d: "#5aa890", s: "#7cc8ac", b: "#a8e6cc", l: "#ccf4e2", h: "#effff8" },
  ink:   { o: "#3a2a3a", d: "#4a3a4e", s: "#5a4a60", b: "#6e5e76", l: "#8a7a92", h: "#b0a2b8" },
};
function shade(g, x, y, w, h, a = 0.16) { g.globalAlpha = a; R(g, x, y, w, h, "#5a3a6a"); g.globalAlpha = 1; }
export function block(g, x, y, w, h, p, line = true) {
  if (line) {
    R(g, x + 1, y, w - 2, 1, p.o); R(g, x + 1, y + h - 1, w - 2, 1, p.o); R(g, x, y + 1, 1, h - 2, p.o); R(g, x + w - 1, y + 1, 1, h - 2, p.o);
    x++; y++; w -= 2; h -= 2;
  }
  if (w <= 0 || h <= 0) return;
  R(g, x, y, w, h, p.b); R(g, x, y, w, 1, p.l); R(g, x, y, 1, h, p.l);
  R(g, x, y + h - 1, w, 1, p.s); R(g, x + w - 1, y, 1, h, p.s); R(g, x + w - 1, y + h - 1, 1, 1, p.d);
  if (w > 2 && h > 2) R(g, x, y, 1, 1, p.h);
}
function shape(g, x, y, rows, p, glint = true) {
  const inside = (i, j) => j >= 0 && j < rows.length && i >= rows[j][0] && i < rows[j][1];
  rows.forEach(([a, b], j) => {
    for (let i = a; i < b; i++) {
      let c;
      if (!inside(i - 1, j) || !inside(i + 1, j) || !inside(i, j - 1) || !inside(i, j + 1)) c = p.o;
      else if (!inside(i, j + 2)) c = !inside(i + 2, j) ? p.d : p.s;
      else if (!inside(i + 2, j)) c = p.s;
      else if (!inside(i, j - 2) || !inside(i - 2, j)) c = p.l;
      else if (glint && !inside(i - 3, j) && inside(i, j - 3) && inside(i, j + 4)) c = p.h;
      else c = p.b;
      R(g, x + i, y + j, 1, 1, c);
    }
  });
}
export function heartPx(g, x, y, c, o) {
  const rows = [".oo.oo.", "occocco", "occccco", ".occco.", "..oco..", "...o..."];
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === "o") R(g, x + i, y + j, 1, 1, o); else if (ch === "c") R(g, x + i, y + j, 1, 1, c); }));
}
export function sparkle(g, x, y, c, big = false) {
  R(g, x, y - 1, 1, 3, c); R(g, x - 1, y, 3, 1, c);
  if (big) { R(g, x, y - 3, 1, 2, c); R(g, x, y + 2, 1, 2, c); R(g, x - 3, y, 2, 1, c); R(g, x + 2, y, 2, 1, c); }
}
function ellipse(g, cx, cy, rx, ry, c) {
  g.fillStyle = c;
  for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(1 - (j * j) / (ry * ry || 1))); g.fillRect(cx - w, cy + j, w * 2, 1); }
}
// giày nhỏ 14 × 7 trên kệ tường
function shoe(g, x, y, p) {
  shape(g, x, y, [[0, 5], [0, 6], [0, 10], [0, 13], [0, 14], [0, 14], [0, 14]], p, false);
  R(g, x + 1, y + 6, 13, 1, p.o);
}
function boot(g, x, y, p) {
  shape(g, x, y, [[0, 6], [0, 6], [0, 6], [0, 6], [0, 6], [0, 6], [0, 9], [0, 12], [0, 12], [0, 12]], p, false);
}

// ---------- tường + sàn chung (đổi theo đồ trang trí, xem goc.js) ----------
// decor = { wall, floor, lamp, sign, plant, rug }: chỗ nào thiếu thì vẽ như tiệm bản đầu
const WALLS = {
  wallMint:  { bg: "#e6f7f1", st: "#d8f1e8", dot: "#b4e2d2", line: "#c4e4d8", mark: "spark" },   // bản đầu: sọc bạc hà, sao nhỏ
  wallPink:  { bg: "#ffeef3", st: "#ffe2ea", dot: "#ffc2d1", line: "#f6d0dc", mark: "heart" },
  wallLav:   { bg: "#f2ecff", st: "#e9e0fd", dot: "#cdbdf5", line: "#dcd0f6", mark: "dot" },
  wallNight: { bg: "#3a3560", st: "#423c6c", dot: "#fff6c8", line: "#2e2a50", mark: "star" },
};
function wall(g, decor = {}, w = QW, wb = WALL_B) {
  const W = WALLS[decor.wall] || WALLS.wallMint;
  R(g, 0, 0, w, wb, W.bg);
  for (let x = 0; x < w; x += 18) R(g, x, 0, 9, wb, W.st);
  for (let y = 24, k = 0; y < wb - 50; y += 24) for (let x = (y / 24) % 2 ? 4 : 13; x < w; x += 18, k++) {
    if (W.mark === "spark") sparkle(g, x, y, W.dot);
    else if (W.mark === "heart") { if (k % 2 === 0) heartPx(g, x - 3, y - 3, W.dot, "#f4a8bc"); }
    else if (W.mark === "dot") R(g, x - 1, y - 1, 2, 2, W.dot);
    else sparkle(g, x, y, k % 5 === 0 ? "#ffcf5a" : W.dot, k % 7 === 0);
  }
  block(g, -2, 0, w + 4, 10, P.cream); R(g, 0, 10, w, 2, W.line);
  block(g, -2, wb - 46, w + 4, 6, P.cream);
  R(g, 0, wb - 40, w, 40, P.lav.l);
  for (let x = 4; x < w; x += 40) { block(g, x, wb - 36, 34, 32, P.lav, true); R(g, x + 3, wb - 33, 28, 1, P.lav.h); }
  R(g, 0, wb - 3, w, 3, P.lav.d);
  floor(g, decor.floor, w, wb);
  shade(g, 0, wb, w, 3, 0.18);
}
function floor(g, id, w, wb) {
  if (id === "floorCheck") {
    // gạch caro tím kem
    for (let y = wb, r = 0; y < QH; y += 13, r++) for (let x = 0, c = 0; x < w; x += 16, c++) R(g, x, y, 16, 13, (r + c) % 2 ? P.lav.l : P.cream.b);
    for (let y = wb; y < QH; y += 13) R(g, 0, y, w, 1, P.lav.b);
    return;
  }
  if (id === "floorTerrazzo") {
    // đá mài kem có hạt màu, ô vuông lớn
    R(g, 0, wb, w, QH - wb, "#f6ede4");
    const fl = ["#ff9fb8", "#79cfd3", "#ffd86b", "#c9b6ff", "#dcc6bc"];
    for (let i = 0; i < 520; i++) { const x = (i * 97) % w, y = wb + ((i * 61) % (QH - wb)); R(g, x, y, i % 3 ? 1 : 2, 1, fl[i % fl.length]); }
    for (let x = 0; x < w; x += 48) R(g, x, wb, 1, QH - wb, "#e3d4c8");
    for (let y = wb + 26; y < QH; y += 26) R(g, 0, y, w, 1, "#e3d4c8");
    return;
  }
  // bản đầu: sàn gỗ mật ong, ván dài so le
  R(g, 0, wb, w, QH - wb, P.honey.b);
  let y = wb;
  for (let row = 0, h = 8; y < QH; row++, h += 2) {
    R(g, 0, y, w, 1, P.honey.l);
    for (let x = (row % 2) * 30; x < w; x += 60) R(g, x, y, 1, h, P.honey.s);
    R(g, 0, y + h - 1, w, 1, P.honey.s);
    y += h;
  }
}

// đèn thả: ba cái ở x 178, 300, 410
function lamp(g, lx, id) {
  // đèn mới treo cao hơn đèn bản đầu cho khỏi bị bảng trend (y 30) che
  if (id === "lampGlobe") {
    R(g, lx, 10, 1, 6, P.steel.o);
    block(g, lx - 2, 14, 5, 3, P.brass);
    ellipse(g, lx, 23, 6, 6, P.glass.o); ellipse(g, lx, 23, 5, 5, "#eaf8ff");
    ellipse(g, lx, 24, 2, 2, "#fff6c8"); R(g, lx - 3, 19, 2, 2, "#ffffff");
    return;
  }
  if (id === "lampMoon") {
    R(g, lx, 10, 1, 5, P.steel.o);
    shape(g, lx - 6, 14, [[3, 8], [1, 6], [0, 4], [0, 4], [0, 4], [0, 4], [1, 6], [3, 10], [5, 9]], P.butter, false);
    R(g, lx - 5, 17, 1, 3, "#fff6d6");
    sparkle(g, lx + 6, 19, "#fff6c8");
    return;
  }
  if (id === "lampDisco") {
    R(g, lx, 10, 1, 4, P.steel.o);
    ellipse(g, lx, 21, 7, 7, P.steel.o); ellipse(g, lx, 21, 6, 6, P.steel.l);
    for (let j = -6; j <= 6; j += 3) for (let i = -6; i <= 6; i += 3) if (i * i + j * j < 34) R(g, lx + i, 21 + j, 2, 2, (i + j) % 2 ? P.glass.b : P.steel.b);
    R(g, lx - 3, 17, 2, 2, "#ffffff");
    // đốm sáng hắt lên tường
    const sp = ["#ff8fab", "#79cfd3", "#ffd86b", "#c9b6ff"];
    for (let k = 0; k < 8; k++) R(g, lx - 30 + ((k * 23) % 60), 40 + ((k * 17) % 46), 2, 2, sp[k % 4]);
    return;
  }
  // bản đầu: đèn ngôi sao
  R(g, lx, 10, 1, 14, P.steel.o);
  shape(g, lx - 6, 24, [[5, 8], [4, 9], [0, 13], [1, 12], [2, 11], [2, 11], [1, 5], [0, 3]].map(([a, b], j) => (j >= 6 ? [a, b] : [a, b])), P.butter, false);
  R(g, lx - 1, 34, 3, 2, "#fff6c8");
}

// bảng hiệu LUMI SPARKLE trên quầy
const SIGNS = { signLav: P.lav, signPink: P.pink, signMint: P.mint };
function sign(g, id) {
  const SY = 54, T = "LUMI SPARKLE", tw = pixWidth(T, 2);
  if (id === "signNeon") {
    block(g, 6, SY, 140, 30, P.ink);
    R(g, 9, SY + 3, 134, 24, "#2a2238");
    pixText(g, T, 76 - (tw >> 1) - 1, SY + 8, "#c9617f", 2); pixText(g, T, 76 - (tw >> 1) + 1, SY + 8, "#c9617f", 2);
    pixText(g, T, 76 - (tw >> 1), SY + 7, "#e0708f", 2); pixText(g, T, 76 - (tw >> 1), SY + 9, "#e0708f", 2);
    pixText(g, T, 76 - (tw >> 1), SY + 8, "#ffe6ee", 2);
    sparkle(g, 15, SY + 13, "#79cfd3", true); sparkle(g, 137, SY + 13, "#79cfd3", true);
  } else {
    const p = SIGNS[id] || P.lav;
    block(g, 6, SY, 140, 30, P.wood);
    block(g, 9, SY + 3, 134, 24, p);
    pixText(g, T, 76 - (tw >> 1) + 1, SY + 9, p.o, 2);
    pixText(g, T, 76 - (tw >> 1), SY + 8, "#fff6ea", 2);
    sparkle(g, 15, SY + 13, "#fff6c8", true); sparkle(g, 137, SY + 13, "#fff6c8", true);
  }
  R(g, 26, 10, 1, SY - 10, P.brass.o); R(g, 126, 10, 1, SY - 10, P.brass.o);
}

// cây cạnh quầy (bản đầu chưa có)
function plant(g, id) {
  const x = 147;
  if (!id || id === "plantNone") return;
  shade(g, x - 9, 191, 20, 3, 0.2);
  if (id === "plantMonstera") {
    for (const [dx, dy, rx, ry] of [[-6, -26, 7, 6], [5, -34, 7, 6], [-2, -44, 6, 6], [8, -20, 6, 5], [-9, -14, 5, 4]]) {
      ellipse(g, x + dx, 180 + dy, rx + 1, ry + 1, "#2f6a5a"); ellipse(g, x + dx, 180 + dy, rx, ry, "#5bbf7f");
      R(g, x + dx - 1, 180 + dy - ry + 1, 1, ry * 2 - 2, "#3d9a60"); R(g, x + dx - 3, 180 + dy - 2, 2, 1, "#a8e6cc");
    }
    block(g, x - 8, 178, 17, 15, P.teal);
    R(g, x - 6, 181, 13, 1, P.teal.h);
  } else if (id === "plantCactus") {
    shape(g, x - 4, 150, [[2, 7], [1, 8], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9]], P.mint, false);
    shape(g, x - 11, 160, [[1, 5], [0, 6], [0, 6], [0, 6], [0, 6], [0, 6], [0, 8], [0, 8]], P.mint, false);
    shape(g, x + 5, 156, [[1, 5], [0, 6], [0, 6], [0, 6], [0, 6], [0, 6], [-2, 6], [-2, 6]], P.mint, false);
    heartPx(g, x - 3, 146, "#ff9fb8", P.pink.o);
    for (let j = 0; j < 5; j++) R(g, x - 1 + (j % 2) * 3, 156 + j * 5, 1, 1, P.mint.h);
    block(g, x - 8, 178, 17, 15, P.pink);
    R(g, x - 6, 181, 13, 1, P.pink.h);
  } else if (id === "plantPalm") {
    for (let j = 0; j < 40; j++) R(g, x - 1 + Math.round(Math.sin(j / 9) * 2), 140 + j, 3, 1, j % 4 ? P.honey.s : P.honey.d);
    for (const [dx, s] of [[-16, 1], [-10, 0], [0, -1], [10, 0], [16, 1]]) {
      for (let i = 0; i < 12; i++) {
        const fx = x + Math.round((dx * i) / 12), fy = 140 + Math.round((i * i) / 18) * (s >= 0 ? 1 : 0) - (s < 0 ? Math.round(i * 0.6) : 0);
        R(g, fx - 1, fy, 3, 2, i % 3 ? "#5bbf7f" : "#3d9a60");
      }
    }
    block(g, x - 9, 176, 19, 17, P.cream);
    R(g, x - 7, 182, 15, 3, P.lav.b);
  }
}

// thảm trước tủ giày (bản đầu chưa có)
function rug(g, id) {
  if (!id || id === "rugNone") return;
  const cx = 254, cy = 250;
  if (id === "rugLav") {
    ellipse(g, cx, cy, 66, 12, P.lav.o); ellipse(g, cx, cy, 64, 11, P.lav.b);
    ellipse(g, cx, cy, 54, 8, P.lav.l);
    for (let i = -48; i <= 48; i += 12) { R(g, cx + i, cy - 3, 2, 2, "#ffffff"); R(g, cx + i + 6, cy + 2, 2, 2, P.lav.s); }
  } else if (id === "rugStar") {
    ellipse(g, cx, cy, 66, 12, P.butter.o); ellipse(g, cx, cy, 64, 11, P.butter.b);
    ellipse(g, cx, cy, 56, 8, P.butter.l);
    shape(g, cx - 10, cy - 6, [[9, 12], [7, 14], [0, 21], [3, 18], [5, 16], [4, 17], [3, 8], [13, 18]], P.pink, false);
    for (const d of [-40, 40]) sparkle(g, cx + d, cy, "#ffffff", true);
  } else if (id === "rugCheck") {
    const x0 = cx - 66, y0 = cy - 13, w = 132, h = 26;
    R(g, x0, y0, w, h, P.ink.o);
    for (let y = 0, r = 0; y < h - 4; y += 6, r++) for (let x = 0, c = 0; x < w - 4; x += 8, c++) R(g, x0 + 2 + x, y0 + 2 + y, Math.min(8, w - 4 - x), Math.min(6, h - 4 - y), (r + c) % 2 ? "#3a2a3a" : "#ffe6ee");
    for (let x = x0 + 2; x < x0 + w - 2; x += 4) { R(g, x, y0 - 2, 1, 2, P.pink.b); R(g, x, y0 + h, 1, 2, P.pink.b); }
  }
}

// ---------- cảnh trong tiệm ----------
export function drawShop(g, decor = {}) {
  wall(g, decor);
  sign(g, decor.sign);
  // đèn thả (bản đầu: hình ngôi sao)
  for (const lx of [178, 300, 410]) lamp(g, lx, decor.lamp);

  // bảng trend: khung gỗ, mặt bần, ba ghim tim (chữ HTML đặt lên trên)
  const B = BOARD;
  block(g, B.x, B.y, B.w, B.h, P.wood);
  block(g, B.x + 4, B.y + 4, B.w - 8, B.h - 8, P.cork, false);
  for (let i = 0; i < 90; i++) { const x = B.x + 6 + ((i * 37) % (B.w - 12)), y = B.y + 6 + ((i * 53) % (B.h - 12)); R(g, x, y, 1, 1, i % 2 ? P.cork.s : P.cork.l); }
  for (let i = 0; i < 3; i++) heartPx(g, B.x + 26 + i * 50, B.y + 6, "#ff8fab", P.pink.o);
  shade(g, B.x + 2, B.y + B.h, B.w, 2, 0.2);

  // tường kệ giày bên phải
  const kx = 340, kw = 104;
  block(g, kx, 40, kw, 150, P.wood);
  R(g, kx + 3, 43, kw - 6, 144, P.wood.d);
  const cols = [P.pink, P.lav, P.teal, P.butter, P.cream, P.ink, P.brass, P.mint];
  for (let r = 0; r < 4; r++) {
    const y = 48 + r * 36;
    block(g, kx + 2, y + 26, kw - 4, 5, P.honey);
    for (let i = 0; i < 4; i++) {
      const p = cols[(r * 3 + i) % cols.length], x = kx + 8 + i * 24;
      if ((r + i) % 3 === 0) boot(g, x + 2, y + 16, p); else shoe(g, x, y + 19, p);
    }
  }
  // giá treo tất cạnh kệ
  block(g, 450, 60, 24, 3, P.brass); R(g, 461, 63, 1, 129, P.brass.o); block(g, 455, 188, 14, 4, P.wood);
  [P.pink, P.mint, P.lav].forEach((p, i) => { const x = 452 + i * 7; shape(g, x, 64, [[0, 4], [0, 4], [0, 4], [0, 4], [0, 4], [0, 4], [0, 4], [0, 4], [0, 6], [0, 6]], p, false); });

  plant(g, decor.plant);
  rug(g, decor.rug);
  // quầy kính trang sức (vẽ sau Juno bằng drawCounter)
}
export function drawCounter(g) {
  const x = 4, y = 186, w = 126, h = 78;
  block(g, x, y + 22, w, h - 22, P.lav);
  R(g, x + 4, y + 30, w - 8, 1, P.lav.s);
  for (let i = 0; i < 4; i++) block(g, x + 8 + i * 30, y + 36, 24, 32, P.lav, true);
  // mặt kính có đồ trang sức bên trong
  block(g, x - 2, y, w + 4, 24, P.glass);
  R(g, x + 2, y + 4, w - 4, 16, "#dff2fa");
  const jw = [P.butter, P.pink, P.teal, P.lav, P.brass];
  for (let i = 0; i < 10; i++) { const jx = x + 8 + i * 12, jy = y + 10 + (i % 2) * 4; ellipse(g, jx, jy, 3, 2, jw[i % jw.length].o); R(g, jx - 1, jy - 1, 2, 1, jw[i % jw.length].h); }
  for (let i = 0; i < 6; i++) R(g, x + 6 + i * 22, y + 3, 6, 1, "#ffffff");
  block(g, x - 4, y + 20, w + 8, 4, P.cream);
  sparkle(g, x + 30, y + 8, "#ffffff"); sparkle(g, x + 96, y + 13, "#ffffff");
}

// ---------- cận cảnh kệ trưng bày (quiz) ----------
export function drawShelf(g, decor = {}) {
  wall(g, decor);
  // băng rôn treo trên cùng (chữ HTML đặt lên trên)
  R(g, 140, 10, 1, 28, P.steel.o); R(g, 440, 10, 1, 28, P.steel.o);
  block(g, 112, 36, 356, 26, P.pink);
  for (let x = 116; x < 464; x += 12) heartPx(g, x, 63, x % 24 ? "#ffc2d1" : "#c9b6ff", P.pink.o);
  // tủ trưng bày gỗ, 4 ô có đèn rọi
  const x0 = 110, w = 364;
  block(g, x0, 74, w, 126, P.wood);
  for (let i = 0; i < 4; i++) {
    const c = CUBBY(i);
    R(g, c.x, c.y, c.w, c.h, "#fff2e0");
    R(g, c.x, c.y, c.w, 2, P.wood.d); R(g, c.x, c.y, 2, c.h, P.wood.d);
    // nón sáng đèn rọi
    g.globalAlpha = 0.35; g.fillStyle = "#fff6c8";
    for (let j = 0; j < c.h - 22; j++) { const hw = 8 + Math.round(j * 0.36); g.fillRect(c.x + c.w / 2 - hw, c.y + 6 + j, hw * 2, 1); }
    g.globalAlpha = 1;
    block(g, c.x + c.w / 2 - 6, c.y + 1, 12, 5, P.brass);
    // bục trưng nhỏ
    block(g, c.x + 12, c.y + c.h - 18, c.w - 24, 18, P.cream);
    R(g, c.x + 14, c.y + c.h - 16, c.w - 28, 1, P.cream.h);
  }
  block(g, x0 - 4, 196, w + 8, 8, P.honey);
  shade(g, x0, 204, w, 3, 0.2);
  // chậu cây nhỏ cạnh tủ
  block(g, 92, 168, 14, 22, P.pink);
  for (const [dx, dy] of [[-2, -10], [4, -16], [9, -9], [2, -5]]) ellipse(g, 98 + dx, 166 + dy, 4, 6, "#5bbf7f");
}

// ---------- phòng chụp quảng cáo ----------
export function drawStudio(g) {
  R(g, 0, 0, QW, QH, "#4a3a52");
  for (let x = 0; x < QW; x += 20) R(g, x, 0, 10, QH, "#52425a");
  // phông giấy hồng cuộn từ trên xuống, cong ra sàn
  block(g, 78, 2, 324, 8, P.steel);
  R(g, 84, 10, 312, 200, P.pink.l);
  R(g, 84, 10, 2, 200, P.pink.h); R(g, 394, 10, 2, 200, P.pink.b);
  for (let j = 0; j < 30; j++) R(g, 84 - j, 210 + j, 312 + j * 2, 1, j < 10 ? P.pink.l : "#ffd2dd");
  R(g, 54, 240, 372, QH - 240, "#ffd2dd");
  // hai đèn hộp
  for (const [x, flip] of [[18, 1], [418, -1]]) {
    R(g, x + 21, 96, 2, 168, P.steel.o);
    R(g, x + 6, 262, 32, 2, P.steel.o);
    block(g, x, 62, 44, 40, P.cream);
    R(g, x + 4, 66, 36, 32, "#fffbe0");
    sparkle(g, x + 22, 82, "#ffffff", true);
  }
  // máy ảnh trên chân, góc phải dưới
  const cx = 432, cy = 160;
  for (const d of [-14, 0, 14]) for (let j = 0; j < 90; j++) R(g, cx + 10 + Math.round((d * j) / 90), cy + 18 + j, 1, 1, P.steel.o);
  block(g, cx - 4, cy, 30, 20, P.ink);
  block(g, cx + 2, cy - 5, 10, 6, P.ink);
  ellipse(g, cx + 10, cy + 10, 6, 6, P.steel.o); ellipse(g, cx + 10, cy + 10, 4, 4, "#6a86c8"); R(g, cx + 8, cy + 8, 2, 2, "#ffffff");
  R(g, cx + 20, cy + 3, 3, 2, "#ff5a6e");
}
// đèn flash: phủ trắng mờ cả cảnh
export function flash(g, a) { g.globalAlpha = a; R(g, 0, 0, QW, QH, "#ffffff"); g.globalAlpha = 1; }
