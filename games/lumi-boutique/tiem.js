// Vẽ tiệm Lumi Boutique bằng canvas 2D, pixel, nhìn ngang. Khung cảnh rộng QW × QH, phóng to cho vừa màn hình.
// Trái: quầy có Madame Rose. Giữa: Lina và chỗ khách đứng thử đồ (thảm tròn, gương lớn phía sau).
// Phải: giá treo quần áo, kệ giày, cửa ra vào. Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật, đèn từ trên trái, 6 sắc.
// Hàm R, pixText, block, shape và bảng màu P chép từ Lumis Café (games/lumis-cafe/quan.js), sửa ở đó thì xem lại ở đây.

export const QW = 480, QH = 270;
export const FLOOR = 264;                 // chân người
export const WALL_B = 192;                // chân tường
export const LINA_X = 112;                // mép trái hình Lina 72 × 144
export const ROSE_X = 18;
export const SPOT_X = 196;                // chỗ khách đứng thử đồ
export const DOOR_X = 420;                // khách vào/ra ở đây
export const COUNTER = { x: 4, y: 178, w: 108, h: 86 };

export function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }

// ---------- chữ pixel 3 × 5 (chép từ Lumis Café) ----------
const FONT = {
  A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110", E: "111100110100111",
  F: "111100110100100", I: "111010010010111", L: "100100100100111", M: "1000111011101011000110001", N: "1000111001101011001110001",
  O: "010101101101010", P: "110101110100100", S: "011100010001110", T: "111010010010010", U: "101101101101111", H: "101101111101101",
  G: "011100101101011", W: "1000110001101011010101010", K: "101101110101101", V: "101101101101010", R: "110101110101101", Y: "101101010010010",
  Q: "010101101111011", " ": "000000000000000", "'": "010010000000000", "+": "000010111010000", "-": "000000111000000",
  0: "111101101101111", 1: "010110010010111", 2: "110001010100111", 3: "111001011001111", 4: "101101111001001",
  5: "111100111001111", 6: "111100111101111", 7: "111001010010010", 8: "111101111101111", 9: "111101111001111",
};
export function pixText(g, s, x, y, col, k = 1) {
  g.fillStyle = col;
  for (const ch of s) {
    const f = FONT[ch] || FONT[" "], w = f.length / 5;
    for (let i = 0; i < f.length; i++) if (f[i] === "1") g.fillRect(x + (i % w) * k, y + Math.floor(i / w) * k, k, k);
    x += (w + 1) * k;
  }
}
export const pixWidth = (s, k = 1) => [...s].reduce((n, ch) => n + ((FONT[ch] || FONT[" "]).length / 5 + 1) * k, 0) - k;

// ---------- bảng màu 6 sắc: viền · bóng đậm · bóng · gốc · sáng · lóa ----------
const P = {
  wood:  { o: "#5e3a3e", d: "#7a4b42", s: "#8f5f3c", b: "#b07a50", l: "#c98d5e", h: "#e6b483" },
  honey: { o: "#7a4b42", d: "#9a6444", s: "#b07a50", b: "#c98d5e", l: "#dca474", h: "#f2c995" },
  pink:  { o: "#a4506e", d: "#c9617f", s: "#e0708f", b: "#ff9fb8", l: "#ffc2d1", h: "#ffe6ee" },
  blush: { o: "#b0607a", d: "#e89aae", s: "#f6b6c6", b: "#ffd3de", l: "#ffe6ee", h: "#fff6f9" },
  cream: { o: "#9c7a7e", d: "#dcc6bc", s: "#efe0d0", b: "#fff6ea", l: "#fffbf4", h: "#ffffff" },
  butter:{ o: "#a8783a", d: "#cf9c42", s: "#ecbc4e", b: "#ffd86b", l: "#ffe7a6", h: "#fff6d6" },
  lav:   { o: "#6e5a9a", d: "#9a84d0", s: "#ad98e8", b: "#c9b6ff", l: "#ddd0ff", h: "#f2ecff" },
  teal:  { o: "#2a6574", d: "#2f8290", s: "#3aa3b0", b: "#4fb7c3", l: "#79cfd3", h: "#b4ecea" },
  sky:   { o: "#34508a", d: "#4a74b8", s: "#5f8fd8", b: "#7fb0f0", l: "#a8cdfa", h: "#dcefff" },
  brass: { o: "#8a5a2e", d: "#b07a30", s: "#d99a3a", b: "#ffcf5a", l: "#ffe08a", h: "#fff6c8" },
  leaf:  { o: "#2f6650", d: "#33805c", s: "#3f9a6a", b: "#5bbf7f", l: "#8fdc9a", h: "#c8f2b4" },
  glass: { o: "#6e8aa8", d: "#9cc6dc", s: "#b2d8ea", b: "#cdeaf6", l: "#e2f4fb", h: "#ffffff" },
  steel: { o: "#4e5274", d: "#6a7094", s: "#8a90b0", b: "#aab2ca", l: "#c8d0e2", h: "#eef2fa" },
  denim: { o: "#2c3a6a", d: "#3a4e8a", s: "#4a64a8", b: "#6a86c8", l: "#8ea8e0", h: "#c4d6f6" },
  mint:  { o: "#2f6a5a", d: "#5aa890", s: "#7cc8ac", b: "#a8e6cc", l: "#ccf4e2", h: "#effff8" },
};
function shade(g, x, y, w, h, a = 0.16) { g.globalAlpha = a; R(g, x, y, w, h, "#5a3a6a"); g.globalAlpha = 1; }
function block(g, x, y, w, h, p, line = true) {
  if (line) {
    R(g, x + 1, y, w - 2, 1, p.o); R(g, x + 1, y + h - 1, w - 2, 1, p.o); R(g, x, y + 1, 1, h - 2, p.o); R(g, x + w - 1, y + 1, 1, h - 2, p.o);
    x++; y++; w -= 2; h -= 2;
  }
  if (w <= 0 || h <= 0) return;
  R(g, x, y, w, h, p.b); R(g, x, y, w, 1, p.l); R(g, x, y, 1, h, p.l);
  R(g, x, y + h - 1, w, 1, p.s); R(g, x + w - 1, y, 1, h, p.s); R(g, x + w - 1, y + h - 1, 1, 1, p.d);
  if (w > 2 && h > 2) R(g, x, y, 1, 1, p.h);
}
// vẽ một vật theo hàng: rows[j] = [mép trái, mép phải) tính từ x; tự viền và tô khối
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
const span = (w, ins) => ins.map((k) => [k, w - k]);
function heartPx(g, x, y, c, o) {
  const rows = [".oo.oo.", "occocco", "occccco", ".occco.", "..oco..", "...o..."];
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === "o") R(g, x + i, y + j, 1, 1, o); else if (ch === "c") R(g, x + i, y + j, 1, 1, c); }));
  R(g, x + 1, y + 1, 1, 1, "#ffe6ee");
}
function sparkle(g, x, y, c) { R(g, x + 1, y, 1, 3, c); R(g, x, y + 1, 3, 1, c); }

// ---------- đồ trên giá: dáng áo, đầm, quần (rows đối xứng) ----------
const TEE = (w = 18) => { const h = w >> 1; const r = []; for (let j = 0; j < 22; j++) { if (j < 2) r.push([h - 3, h + 3]); else if (j < 8) r.push([0, w]); else r.push([3, w - 3]); } return r; };
const DRESS = () => { const r = []; for (let j = 0; j < 34; j++) { if (j < 2) r.push([6, 12]); else if (j < 10) r.push([3, 15]); else { const k = Math.max(0, 4 - Math.floor((j - 10) / 5)); r.push([k, 18 - k]); } } return r; };
function hanger(g, x, y) {      // móc treo 12 × 7, x = giữa
  R(g, x, y, 1, 3, P.steel.o); R(g, x - 1, y, 1, 1, P.steel.o);
  for (let i = 0; i < 6; i++) { R(g, x - i - 1, y + 3 + (i >> 1), 1, 1, P.steel.s); R(g, x + i + 1, y + 3 + (i >> 1), 1, 1, P.steel.s); }
}
function garment(g, kind, x, y, p) {    // x = giữa, y = đỉnh vai
  if (kind === "tee") { shape(g, x - 9, y, TEE(18), p); R(g, x - 2, y + 1, 4, 2, p.d); }
  else if (kind === "dress") { shape(g, x - 9, y, DRESS(), p); R(g, x - 5, y + 9, 10, 1, p.s); }
  else if (kind === "pants") {
    shape(g, x - 8, y, Array.from({ length: 7 }, () => [0, 16]), p, false);
    shape(g, x - 8, y + 6, Array.from({ length: 24 }, () => [0, 7]), p, false);
    shape(g, x + 1, y + 6, Array.from({ length: 24 }, () => [0, 7]), p, false);
    R(g, x - 8, y + 1, 16, 1, p.s);
  } else if (kind === "coat") { shape(g, x - 10, y, TEE(20).concat(Array.from({ length: 6 }, () => [3, 17])), p); R(g, x, y + 3, 1, 24, p.s); R(g, x - 2, y + 10, 1, 1, p.o); R(g, x - 2, y + 16, 1, 1, p.o); }
}

// ---------- giày nhỏ trên kệ ----------
function shoe(g, x, y, p) {     // 14 × 7
  shape(g, x, y, [[0, 5], [0, 6], [0, 10], [0, 13], [0, 14], [0, 14], [0, 14]], p, false);
  R(g, x + 1, y + 6, 13, 1, p.o);
}
// ---------- căn phòng (vẽ lại khi đổi đồ trang trí) ----------
// decor = đồ trang trí đang đặt { wall, floor, lamp, frame, sign, plant, rug } (danh mục ở goc.js); thiếu chỗ nào thì vẽ đồ mặc định (y như bản đầu).
// ups = nâng cấp đã mua; gương viền đèn hiện hình trong phòng, túi giấy + máy hát hiện trên quầy (drawCounter).
export function drawRoom(g, decor = {}, ups = []) {
  wallpaper(g, decor.wall);
  // phào trần gỗ kem
  block(g, -2, 0, QW + 4, 10, P.cream); R(g, 0, 10, QW, 2, decor.wall === "wallMint" ? "#bfe4d6" : decor.wall === "wallLav" ? "#ddd0ff" : decor.wall === "wallDamask" ? "#f2d49a" : "#f0c8d4");
  // ốp chân tường kem có ô vuông
  block(g, -2, 146, QW + 4, 6, P.cream);
  R(g, 0, 152, QW, WALL_B - 152, P.cream.s);
  for (let x = 4; x < QW; x += 40) { block(g, x, 156, 34, 32, P.cream, true); R(g, x + 3, 159, 28, 1, P.cream.h); }
  R(g, 0, WALL_B - 3, QW, 3, P.cream.d);
  floor(g, decor.floor);
  shade(g, 0, WALL_B, QW, 3, 0.18);

  sign(g, decor.sign);
  lamp(g, decor.lamp);

  // gương lớn khung vàng sau chỗ khách thử đồ
  const mx = SPOT_X + 8, my = 34, mw = 56, mh = 122;
  shape(g, mx, my, archRows(mw, mh, 22), P.brass, false);
  shape(g, mx + 4, my + 4, archRows(mw - 8, mh - 8, 18), P.glass, false);
  for (let j = 0; j < 30; j++) { R(g, mx + 14 + (j >> 1), my + 30 + j, 2, 1, "#ffffff"); }
  for (let j = 0; j < 14; j++) R(g, mx + 12 + (j >> 1), my + 62 + j, 1, 1, "#ffffff");
  heartPx(g, mx + (mw >> 1) - 3, my - 3, "#ff8fab", P.pink.o);
  if (ups.includes("mirrorLights")) mirrorBulbs(g, mx, my, mw, mh);
  rug(g, decor.rug);

  // giá treo quần áo: thanh đồng, chân gỗ
  const rx = 288, rw = 112, ry = 58;
  block(g, rx, ry, rw, 4, P.brass);
  block(g, rx + 2, ry + 2, 4, WALL_B + 12 - ry, P.brass); block(g, rx + rw - 6, ry + 2, 4, WALL_B + 12 - ry, P.brass);
  block(g, rx - 4, WALL_B + 10, 14, 4, P.wood); block(g, rx + rw - 10, WALL_B + 10, 14, 4, P.wood);
  const hang = [["tee", P.pink], ["dress", P.lav], ["tee", P.butter], ["coat", P.teal], ["dress", P.blush], ["pants", P.denim], ["tee", P.mint], ["dress", P.sky]];
  hang.forEach(([k, p], i) => { const cx = rx + 14 + i * 12; hanger(g, cx, ry - 3); });
  hang.forEach(([k, p], i) => { const cx = rx + 14 + i * 12; garment(g, k, cx, ry + 5, p); });
  // kệ giày gỗ dưới giá
  block(g, rx + 10, 156, rw - 20, 34, P.honey);
  R(g, rx + 13, 172, rw - 26, 2, P.honey.s); R(g, rx + 13, 174, rw - 26, 1, P.honey.h);
  const shoesP = [P.pink, P.cream, P.wood, P.lav, P.teal, P.butter];
  shoesP.forEach((p, i) => shoe(g, rx + 14 + (i % 3) * 30, i < 3 ? 163 : 180, p));
  // chồng áo gấp trên kệ treo tường
  block(g, 302, 40, 84, 5, P.wood);
  for (let i = 0; i < 4; i++) { const p = [P.pink, P.cream, P.lav, P.mint][i]; block(g, 308 + i * 19, 33, 16, 7, p); R(g, 309 + i * 19, 36, 14, 1, p.s); }

  // cửa vòm có kính, chuông, biển OPEN
  const dx = DOOR_X + 4, dw = 52, dh = WALL_B - 40;
  shape(g, dx - 4, 36, archRows(dw + 8, dh + 8, 24), P.wood, false);
  shape(g, dx, 40, archRows(dw, dh + 4, 22), P.pink, false);
  shape(g, dx + 6, 48, archRows(dw - 12, 64, 16), P.glass, false);
  // ngoài kính: trời xanh, mái hiên đối diện
  R(g, dx + 9, 66, dw - 18, 40, "#bfe8ff"); R(g, dx + 9, 92, dw - 18, 14, "#a8d8b0");
  for (let i = 0; i < dw - 18; i += 6) R(g, dx + 9 + i, 66, 3, 5, "#ffffff");
  R(g, dx + 6, 80, dw - 12, 1, P.pink.o); R(g, dx + (dw >> 1), 48, 1, 64, P.pink.o);
  for (let j = 0; j < 8; j++) R(g, dx + 12 + j, 56 + j * 2, 1, 2, "#ffffff");
  block(g, dx + 6, 122, dw - 12, 50, P.pink); R(g, dx + 10, 126, dw - 20, 1, P.pink.h);
  block(g, dx + 10, 128, dw - 20, 18, P.blush); block(g, dx + 10, 150, dw - 20, 18, P.blush);
  block(g, dx + dw - 12, 116, 4, 10, P.brass);
  // biển OPEN treo trên kính
  R(g, dx + 18, 84, 1, 6, P.wood.o); R(g, dx + dw - 19, 84, 1, 6, P.wood.o);
  block(g, dx + 12, 90, dw - 24, 12, P.cream);
  const O = "OPEN", ow = pixWidth(O);
  pixText(g, O, dx + (dw >> 1) - (ow >> 1), 93, P.pink.s);
  // chuông đồng
  shape(g, dx + dw + 2, 42, [[3, 5], [2, 6], [1, 7], [1, 7], [0, 8], [0, 8]], P.brass, false);

  plant(g, 396, decor.plant);
  frame(g, decor.frame);
}

// tường: sọc hồng có tim (mặc định), sọc bạc hà, chấm bi tím, hoa văn vàng
function wallpaper(g, id = "wallPink") {
  if (id === "wallLav") {
    R(g, 0, 0, QW, WALL_B, "#fbf6ff");
    for (let y = 18; y < 146; y += 14) for (let x = (y / 14) % 2 ? 2 : 9; x < QW; x += 14) { R(g, x, y, 3, 3, "#c9b6ff"); R(g, x, y, 1, 1, "#f2ecff"); }
    return;
  }
  if (id === "wallDamask") {
    R(g, 0, 0, QW, WALL_B, "#fff6ea");
    for (let y = 14; y < 150; y += 20) for (let x = (y / 20) % 2 ? 0 : 10; x < QW; x += 20) {
      R(g, x + 4, y, 1, 1, "#f2d49a"); R(g, x + 3, y + 1, 3, 1, "#f2d49a"); R(g, x + 2, y + 2, 5, 1, "#ecc47a"); R(g, x + 3, y + 3, 3, 1, "#f2d49a"); R(g, x + 4, y + 4, 1, 1, "#f2d49a");
      R(g, x + 4, y + 2, 1, 1, "#fff6d6");
    }
    for (let y = 24; y < 150; y += 20) for (let x = (y / 20) % 2 ? 4 : 14; x < QW; x += 20) R(g, x, y, 1, 1, "#ecc47a");
    return;
  }
  const C = id === "wallMint" ? ["#e4f7f0", "#d6f1e8", "#ffc2d1"] : ["#ffe6ee", "#ffd9e4", "#ffc2d1"];
  R(g, 0, 0, QW, WALL_B, C[0]);
  for (let x = 0; x < QW; x += 16) R(g, x, 0, 8, WALL_B, C[1]);
  for (let y = 26; y < 150; y += 22) for (let x = (y / 22) % 2 ? 4 : 12; x < QW; x += 16) { R(g, x + 1, y, 1, 1, C[2]); R(g, x, y + 1, 3, 1, C[2]); R(g, x + 1, y + 2, 1, 1, C[2]); }
}
// sàn: caro kem / hồng (mặc định), gỗ mật ong, đá cẩm thạch viền vàng; ô xa nhỏ hơn
function floor(g, id = "floorCheck") {
  let y = WALL_B;
  if (id === "floorWood") {
    for (let row = 0, h = 10; y < QH; row++, h += 2) {
      R(g, 0, y, QW, h, row % 2 ? P.honey.l : P.honey.h);
      for (let x = (row % 3) * 22; x < QW; x += 66) R(g, x, y, 1, h, P.honey.s);
      R(g, 0, y + h - 1, QW, 1, P.honey.b);
      y += h;
    }
    return;
  }
  if (id === "floorMarble") {
    for (let row = 0, h = 10; y < QH; row++, h += 2) {
      const tw = h * 3;
      for (let x = -((row % 2) * (tw >> 1)), i = 0; x < QW; x += tw, i++) {
        R(g, x, y, tw, h, (i + row) % 2 ? "#fbf8fa" : "#f1eaf0");
        for (let k = 0; k < h - 2; k++) R(g, x + 4 + ((k * 3 + i * 5) % (tw - 8)), y + 1 + k, 2, 1, "#ddd2dc");
        R(g, x + tw - 1, y, 1, h, "#e0b860");
      }
      R(g, 0, y + h - 1, QW, 1, "#e0b860");
      y += h;
    }
    return;
  }
  R(g, 0, WALL_B, QW, QH - WALL_B, "#f6dfe0");
  for (let row = 0, h = 10; y < QH; row++, h += 2) {
    for (let x = -((row % 2) * 12), i = 0; x < QW; x += 24, i++) {
      R(g, x, y, 24, h, i % 2 ? "#fff6ea" : "#ffd3de");
      R(g, x, y, 24, 1, i % 2 ? "#ffffff" : "#ffe6ee");
      R(g, x + 23, y, 1, h, "#e8c0c8");
    }
    R(g, 0, y + h - 1, QW, 1, "#e8c0c8");
    y += h;
  }
}
// bảng hiệu LUMI BOUTIQUE trên quầy: khung gỗ, nền hồng, chữ kem, hai tim (mặc định); đổi màu nền hoặc bảng đêm chữ vàng
const NIGHT = { o: "#2a1830", d: "#3a2240", s: "#4a2e50", b: "#5a3a5a", l: "#6e4a6e", h: "#8a6a8a" };
function sign(g, id = "signPink") {
  const SY = 62;
  const inner = { signMint: P.mint, signLav: P.lav, signGold: NIGHT }[id] || P.pink;
  const ink = id === "signGold" ? "#ffd86b" : "#fff6ea", shadow = id === "signGold" ? "#a8783a" : inner.o;
  block(g, 10, SY, 132, 30, id === "signGold" ? P.brass : P.wood);
  block(g, 13, SY + 3, 126, 24, inner);
  const T = "LUMI BOUTIQUE", tw = pixWidth(T, 2);
  pixText(g, T, 76 - (tw >> 1) + 1, SY + 9, shadow, 2);
  pixText(g, T, 76 - (tw >> 1), SY + 8, ink, 2);
  heartPx(g, 16, SY + 9, ink, shadow); heartPx(g, 129, SY + 9, ink, shadow);
  R(g, 30, 10, 1, SY - 10, P.brass.o); R(g, 122, 10, 1, SY - 10, P.brass.o);
  if (id === "signGold") { sparkle(g, 26, SY + 4, "#fff6d6"); sparkle(g, 118, SY + 20, "#fff6d6"); sparkle(g, 70, SY + 2, "#ffe08a"); }
}
// đèn: ba đèn thả hồng (mặc định), ba đèn cầu kính, dây đèn ngôi sao, đèn chùm
function lamp(g, id = "lampPink") {
  if (id === "lampStars") {
    const y0 = 18;
    for (let x = 150; x < 404; x += 2) R(g, x, y0 + Math.round(Math.sin((x - 150) / 21) * 5), 2, 1, P.wood.o);
    for (let x = 156; x < 400; x += 21) {
      const yy = y0 + Math.round(Math.sin((x - 150) / 21) * 5) + 1;
      R(g, x, yy, 1, 2, P.wood.o);
      const c = ((x - 156) / 21) % 2 ? "#ffd86b" : "#ffc2d1";
      R(g, x - 1, yy + 2, 3, 3, c); R(g, x, yy + 1, 1, 5, c); R(g, x - 2, yy + 3, 5, 1, c); R(g, x, yy + 3, 1, 1, "#ffffff");
      g.globalAlpha = 0.18; ellipse(g, x, yy + 4, 5, 4, "#fff6c8"); g.globalAlpha = 1;
    }
    return;
  }
  if (id === "lampChand") {
    const cx = 176;
    R(g, cx - 1, 10, 2, 12, P.brass.o);
    block(g, cx - 6, 20, 12, 8, P.brass);
    R(g, cx - 20, 32, 40, 2, P.brass.s); R(g, cx - 20, 34, 40, 1, P.brass.o);
    for (const x of [cx - 22, cx - 11, cx, cx + 11, cx + 22]) { R(g, x - 1, 26, 2, 6, P.brass.b); block(g, x - 3, 22, 6, 5, P.brass); R(g, x - 1, 17, 2, 4, "#fff6c8"); R(g, x, 16, 1, 1, "#ffffff"); }
    R(g, cx - 1, 28, 2, 4, P.brass.d);
    for (const [x, y] of [[cx - 16, 38], [cx - 8, 42], [cx, 44], [cx + 8, 42], [cx + 16, 38]]) { R(g, x, y - 3, 1, 3, P.glass.d); R(g, x - 1, y, 3, 3, P.glass.h); R(g, x, y + 3, 1, 1, P.glass.d); }
    sparkle(g, cx + 6, 12, "#ffffff");
    g.globalAlpha = 0.16; ellipse(g, cx, 40, 30, 12, "#fff6c8"); g.globalAlpha = 1;
    return;
  }
  for (const lx of [176, 262, 372]) {
    R(g, lx, 10, 1, 16, P.steel.o);
    if (id === "lampGlobe") {
      ellipse(g, lx, 32, 7, 7, P.glass.o); ellipse(g, lx, 32, 6, 6, P.glass.l);
      ellipse(g, lx, 33, 3, 3, "#ffe08a"); R(g, lx - 1, 32, 2, 2, "#ffffff"); R(g, lx - 4, 28, 2, 2, "#ffffff");
      block(g, lx - 2, 24, 5, 3, P.brass);
      g.globalAlpha = 0.18; ellipse(g, lx, 44, 14, 8, "#fff6c8"); g.globalAlpha = 1;
    } else {
      shape(g, lx - 8, 26, [[6, 11], [4, 13], [2, 15], [1, 16], [0, 17], [0, 17]], P.pink, false);
      R(g, lx - 2, 32, 5, 2, "#fff6c8"); R(g, lx - 1, 34, 3, 1, "#ffe08a");
    }
  }
}
// bóng đèn quanh gương (nâng cấp "Gương viền đèn")
function mirrorBulbs(g, mx, my, mw, mh) {
  const bulb = (x, y) => { R(g, x - 1, y - 1, 3, 3, "#a8783a"); R(g, x - 1, y - 1, 2, 2, "#fff6c8"); R(g, x, y, 1, 1, "#ffffff"); g.globalAlpha = 0.22; ellipse(g, x, y, 4, 4, "#fff6c8"); g.globalAlpha = 1; };
  for (let y = my + 30; y < my + mh - 6; y += 12) { bulb(mx + 1, y); bulb(mx + mw - 2, y); }
  for (const a of [0.35, 0.8, 1.25, 1.9, 2.35, 2.8]) bulb(Math.round(mx + mw / 2 - Math.cos(a) * (mw / 2 - 3)), Math.round(my + 24 - Math.sin(a) * 21));
}
// thảm trước gương: tròn hồng (mặc định), tròn tím chấm bi, ngôi sao, thảm đỏ dài tới cửa
function rug(g, id = "rugRound") {
  const cx = SPOT_X + 36, cy = FLOOR - 1;
  if (id === "rugRed") {
    R(g, cx - 50, cy - 6, QW - cx + 50, 13, "#a8783a");
    R(g, cx - 49, cy - 5, QW - cx + 49, 11, "#c94060"); R(g, cx - 49, cy - 5, QW - cx + 49, 1, "#e0708f");
    R(g, cx - 47, cy - 3, QW - cx + 47, 1, "#ffd86b"); R(g, cx - 47, cy + 3, QW - cx + 47, 1, "#ffd86b");
    for (let x = cx - 44; x < QW; x += 14) R(g, x, cy, 2, 1, "#e0708f");
    return;
  }
  if (id === "rugLav") {
    ellipse(g, cx, cy, 46, 7, P.lav.o); ellipse(g, cx, cy, 45, 6, P.lav.b); ellipse(g, cx - 2, cy - 1, 38, 4, P.lav.l);
    for (let i = -38; i <= 38; i += 8) R(g, cx + i, cy - ((i / 8) % 2 ? 2 : -1), 2, 1, "#ffffff");
    return;
  }
  if (id === "rugStar") {
    ellipse(g, cx, cy, 46, 7, P.butter.o); ellipse(g, cx, cy, 45, 6, "#fff6ea"); ellipse(g, cx - 2, cy - 1, 38, 4, "#fffbf4");
    for (let i = -36; i <= 36; i += 12) { const x = cx + i, y = cy - 1; R(g, x, y - 2, 1, 5, P.butter.s); R(g, x - 2, y, 5, 1, P.butter.s); R(g, x, y, 1, 1, "#ffffff"); }
    return;
  }
  ellipse(g, cx, cy, 46, 7, P.pink.o);
  ellipse(g, cx, cy, 45, 6, P.pink.b);
  ellipse(g, cx - 2, cy - 1, 38, 4, P.pink.l);
  for (let i = -40; i <= 40; i += 8) R(g, cx + i, cy, 2, 1, P.pink.h);
}
// chậu cây cạnh cửa: lá to (mặc định), xương rồng, hoa hồng, cây tròn tỉa
function plant(g, px, id = "plantLeaf") {
  if (id === "plantCactus") {
    shape(g, px + 1, 128, [[2, 6], [1, 7], ...Array.from({ length: 40 }, () => [0, 8])], P.leaf);
    shape(g, px - 6, 142, [[1, 4], ...Array.from({ length: 10 }, () => [0, 5]), [0, 9], [0, 9]], P.leaf);
    shape(g, px + 11, 136, [[1, 4], ...Array.from({ length: 12 }, () => [0, 5]), [-3, 5], [-3, 5]], P.leaf);
    for (let j = 132; j < 166; j += 6) { R(g, px + 3, j, 1, 1, P.leaf.h); R(g, px + 6, j + 3, 1, 1, P.leaf.h); }
    heartPx(g, px + 2, 123, "#ff8fab", P.pink.o);
  } else if (id === "plantRose") {
    for (const [ox, oy, flip] of [[-4, 4, 0], [10, 2, 1], [2, -6, 0]]) bigLeaf(g, px + ox, 150 + oy, flip);
    for (const [ox, oy] of [[-2, 134], [8, 128], [16, 138], [4, 144], [-6, 146], [14, 150]]) {
      ellipse(g, px + ox, oy, 4, 4, P.pink.o); ellipse(g, px + ox, oy, 3, 3, "#e0506e"); R(g, px + ox - 1, oy - 1, 2, 1, "#ff9fb8"); R(g, px + ox, oy, 1, 1, P.pink.o);
    }
  } else if (id === "plantTopiary") {
    R(g, px + 4, 140, 2, 30, P.wood.o); R(g, px + 5, 140, 1, 30, P.wood.b);
    ellipse(g, px + 5, 130, 15, 15, P.leaf.o); ellipse(g, px + 5, 130, 14, 14, P.leaf.b);
    ellipse(g, px + 1, 125, 7, 6, P.leaf.l); R(g, px - 3, 122, 3, 2, P.leaf.h);
    for (const [ox, oy] of [[6, 136], [12, 128], [0, 132], [9, 121]]) R(g, px + ox, oy, 2, 1, P.leaf.d);
    for (const [ox, oy] of [[-4, 128], [10, 124], [2, 138], [13, 136]]) { R(g, px + ox, oy, 2, 2, "#ff8fab"); R(g, px + ox, oy, 1, 1, "#ffe6ee"); }
    R(g, px + 1, 156, 8, 3, P.pink.b); R(g, px + 1, 156, 8, 1, P.pink.o); R(g, px + 4, 157, 2, 2, P.pink.o);
  } else {
    for (const [ox, oy, flip] of [[0, 0, 0], [8, -8, 1], [-6, -14, 0], [10, -22, 1], [2, -30, 0], [-4, -4, 1]]) bigLeaf(g, px + ox, 150 + oy, flip);
  }
  shape(g, px - 6, 170, [[0, 22], [0, 22], [1, 21], [1, 21], [2, 20], [2, 20], [2, 20], [3, 19], [3, 19], [3, 19], [4, 18], [4, 18], [4, 18], [4, 18], [5, 17], [5, 17], [5, 17], [5, 17], [6, 16], [6, 16]], P.pink);
  R(g, px - 5, 172, 20, 2, P.pink.h); R(g, px - 6, 170, 22, 1, P.pink.o);
  shade(g, px - 2, 190, 22, 2);
}
// khung trên tường sau quầy: tranh váy (mặc định), poster Port Lumi, đồng hồ, biển neon
function frame(g, id = "frameDress") {
  if (id === "framePoster") {
    block(g, 148, 54, 42, 52, P.wood); R(g, 151, 57, 36, 46, "#bfe8ff");
    ellipse(g, 176, 66, 5, 5, "#ffd86b"); R(g, 151, 82, 36, 21, "#4fb7c3"); for (let x = 152; x < 186; x += 6) R(g, x, 84, 3, 1, "#b4ecea");
    shape(g, 158, 70, [[4, 5], [3, 6], [2, 7], [1, 8], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9], [0, 9]], P.cream, false);
    R(g, 161, 78, 3, 4, P.pink.d);
    pixText(g, "LUMI", 160, 95, "#fff6ea");
  } else if (id === "frameClock") {
    ellipse(g, 169, 80, 19, 19, P.brass.o); ellipse(g, 169, 80, 17, 17, P.brass.b); ellipse(g, 169, 80, 13, 13, "#fff6ea");
    for (const [dx, dy] of [[0, -11], [11, 0], [0, 11], [-11, 0]]) R(g, 168 + dx, 79 + dy, 2, 2, P.pink.o);
    R(g, 168, 71, 2, 9, "#5a3a4a"); R(g, 169, 79, 7, 2, "#5a3a4a"); R(g, 168, 79, 2, 2, P.pink.d);
    heartPx(g, 166, 57, P.pink.b, P.pink.o);
  } else if (id === "frameNeon") {
    R(g, 146, 58, 46, 46, "#5a3a5a"); R(g, 147, 59, 44, 44, "#3a2240");
    g.globalAlpha = 0.35; pixText(g, "LUMI", 155, 65, "#ff9fb8", 2); g.globalAlpha = 1;
    pixText(g, "LUMI", 154, 64, "#ffd3de", 2);
    const hx = 163, hy = 80;
    const rows = [".oo.oo.", "ooooooo", "ooooooo", ".ooooo.", "..ooo..", "...o..."];
    g.globalAlpha = 0.35; rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === "o") R(g, hx + i * 2 + 1, hy + j * 2 + 1, 2, 2, "#ff6f9a"); })); g.globalAlpha = 1;
    rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === "o") R(g, hx + i * 2, hy + j * 2, 2, 2, (i + j) % 3 ? "#ff8fab" : "#ffd3de"); }));
    R(g, 154, 55, 1, 3, P.steel.o); R(g, 183, 55, 1, 3, P.steel.o);
  } else {
    block(g, 150, 56, 38, 48, P.brass); block(g, 154, 60, 30, 40, P.cream);
    garment(g, "dress", 169, 64, P.pink);
  }
}
function archRows(w, h, r) {      // hàng của khối có đỉnh vòm bán kính r
  const rows = [];
  for (let j = 0; j < h; j++) {
    if (j < r) { const dy = r - j - 0.5, k = Math.round(r - Math.sqrt(Math.max(0, r * r - dy * dy))); rows.push([Math.min(k, (w >> 1) - 1), Math.max(w - k, (w >> 1) + 1)]); }
    else rows.push([0, w]);
  }
  return rows;
}
function ellipse(g, cx, cy, rx, ry, c) {
  for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(1 - (j * j) / (ry * ry + 0.5))); R(g, cx - w, cy + j, w * 2 + 1, 1, c); }
}
function bigLeaf(g, x, y, flip) {
  const rows = [[6, 9], [4, 11], [2, 13], [1, 14], [0, 14], [1, 13], [2, 12], [4, 10], [6, 8]];
  shape(g, x, y, flip ? rows.map(([a, b]) => [15 - b, 15 - a]) : rows, P.leaf, false);
  for (let i = 2; i < 12; i++) R(g, x + i, y + 4 - ((i - 2) >> 2) + (flip ? 0 : 0), 1, 1, P.leaf.d);
}

// quầy tính tiền vẽ đè lên Madame Rose (che nửa dưới người); ups = nâng cấp đã mua (túi giấy, máy hát hiện trên quầy)
export function drawCounter(g, ups = []) {
  const { x, y, w, h } = COUNTER;
  block(g, x, y, w, 8, P.wood);
  R(g, x + 1, y + 1, w - 2, 1, P.wood.h);
  block(g, x + 2, y + 8, w - 4, h - 8, P.pink);
  for (let i = x + 8; i < x + w - 6; i += 10) R(g, i, y + 12, 5, h - 18, P.pink.l);
  R(g, x + 2, y + 8, w - 4, 2, P.pink.s);
  block(g, x + 2, y + h - 6, w - 4, 6, P.wood);
  // máy tính tiền + túi giấy
  block(g, x + 66, y - 18, 30, 18, P.mint); block(g, x + 70, y - 24, 20, 7, P.cream); R(g, x + 72, y - 22, 16, 3, "#a8e6cc");
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) R(g, x + 70 + i * 7, y - 13 + j * 5, 4, 3, P.mint.h);
  block(g, x + 6, y - 22, 20, 22, P.blush); R(g, x + 10, y - 26, 2, 5, P.pink.o); R(g, x + 19, y - 26, 2, 5, P.pink.o); R(g, x + 10, y - 26, 11, 1, P.pink.o);
  heartPx(g, x + 12, y - 15, "#ff8fab", P.pink.o);
  shade(g, x + 2, y + 1, w - 4, 2, 0.12);
  // túi giấy in tim treo trước quầy (nâng cấp)
  if (ups.includes("prettyBags")) [[x + 14, P.pink], [x + 42, P.lav], [x + 70, P.butter]].forEach(([bx, p]) => {
    R(g, bx + 3, y + 14, 1, 6, p.o); R(g, bx + 10, y + 14, 1, 6, p.o); R(g, bx + 3, y + 14, 8, 1, p.o);
    block(g, bx, y + 19, 14, 16, p); R(g, bx + 1, y + 20, 12, 2, p.l);
    heartPx(g, bx + 3, y + 25, "#fff6ea", p.o);
  });
  // máy hát nhỏ trên quầy (nâng cấp)
  if (ups.includes("radio")) {
    const rx = x + 34, ry = y - 15;
    block(g, rx, ry, 26, 15, P.mint); R(g, rx + 2, ry + 2, 22, 1, P.mint.h);
    ellipse(g, rx + 8, ry + 8, 4, 4, P.mint.o); ellipse(g, rx + 8, ry + 8, 3, 3, P.cream.b);
    for (let i = 0; i < 3; i++) R(g, rx + 6 + i * 2, ry + 6 + i, 1, 1, P.mint.o);
    block(g, rx + 15, ry + 4, 8, 4, P.cream); R(g, rx + 16, ry + 10, 2, 2, P.pink.s); R(g, rx + 20, ry + 10, 2, 2, P.butter.s);
    R(g, rx + 22, ry - 8, 1, 8, P.steel.o); R(g, rx + 21, ry - 9, 3, 1, P.steel.o);
    // nốt nhạc bay
    R(g, rx - 4, ry - 6, 1, 5, "#a4506e"); R(g, rx - 6, ry - 2, 2, 2, "#a4506e"); R(g, rx - 3, ry - 6, 2, 1, "#a4506e");
  }
}

// ---------- hiệu ứng: chữ bay, sao ----------
export function drawFloat(g, s, x, y, col) { const w = pixWidth(s, 2); pixText(g, s, x - (w >> 1) + 1, y + 1, "#5a3a4a", 2); pixText(g, s, x - (w >> 1), y, col, 2); }
export function starPx(g, x, y, on) {    // sao 9 × 9
  const rows = ["....o....", "...oco...", "...oco...", "ooocccooo", "occcccco", ".occccco.", ".occocco.", "occo.occo", "oo.....oo"];
  const c = on ? "#ffd86b" : "#efe0d0", o = on ? "#a8783a" : "#c8b0b8";
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === "o") R(g, x + i, y + j, 1, 1, o); else if (ch === "c") R(g, x + i, y + j, 1, 1, c); }));
  if (on) sparkle(g, x + 3, y + 3, "#fff6d6");
}

// dùng lại cho kệ đồ (ke.js)
export { P, block, shape, heartPx, sparkle, ellipse, shade };
