// Vẽ quán Lumis Café bằng canvas 2D, pixel, nhìn ngang (Mốc 1).
// Khung cảnh rộng QW × QH điểm ảnh, phóng to cho vừa màn hình (giữ nét pixel).
// Trái: Mira đứng sau quầy, trên quầy là đồ pha chế. Phải: khách đứng xếp hàng, cửa ra vào ở góc phải.
// Người (Mira, khách) vẽ bằng drawLina của Fashionista, khung 72 × 144.

export const QW = 480, QH = 270;
export const COUNTER_Y = 172;                       // mặt quầy
export const FLOOR = 266;                           // chân khách
export const MIRA = { x: 34, y: 76 };
export const SLOTS_X = [304, 356, 408];             // chỗ đứng xếp hàng (mép trái hình 72 × 144), 0 = sát quầy
export const DOOR_X = 430;
export const CUP_SPOT = { x: 58, y: 144 };          // ly đang pha đặt trên khay trước mặt Mira (vẽ to gấp đôi)

// vùng chạm trên quầy [x, y, rộng, cao]; rộng rãi hơn hình để dễ chạm trên điện thoại
export const SPOTS = {
  bin: [0, 140, 30, 50],
  mug: [126, 136, 28, 54],
  icedCup: [154, 136, 26, 54],
  shot: [182, 108, 56, 82],
  milk: [238, 136, 28, 54],
  ice: [266, 140, 34, 50],
  // Mốc 2: hộp trà và hộp cacao trên kệ nhỏ phía trên bình sữa, tủ bánh ở mặt trước quầy
  tea: [236, 96, 32, 40],
  cocoa: [268, 96, 32, 40],
  croissant: [98, 186, 54, 54],
  cake: [152, 186, 54, 54],
};
// món đã mở → đồ cần bày (mã trong UNLOCKS của mon.js)
const SHOWS = { tea: "milktea", cocoa: "choco", croissant: "case", cake: "case" };
export const shown = (k, owned = []) => !SHOWS[k] || owned.includes(SHOWS[k]);
export const hit = (r, x, y) => x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3];

export function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }

// ---------- chữ pixel 3 × 5 (chép từ Fashionista song/pho.js, thêm vài chữ) ----------
const FONT = {
  A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110", E: "111100110100111",
  F: "111100110100100", I: "111010010010111", L: "100100100100111", M: "1000111011101011000110001", N: "1000111001101011001110001",
  O: "010101101101010", P: "110101110100100", S: "011100010001110", T: "111010010010010", U: "101101101101111", H: "101101111101101",
  G: "011100101101011", W: "1000110001101011010101010", K: "101101110101101", V: "101101101101010", R: "110101110101101", Y: "101101010010010",
  " ": "000000000000000", "'": "010010000000000", "+": "000010111010000",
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

// món vẽ ở ve-mon.js (khung 24 × 28)
import { drinkIcon, drawDrink, pastryIcon, DW, DH } from "./ve-mon.js";
import { DRINKS } from "./mon.js";
export { drinkIcon };

// ---------- bảng màu 6 sắc theo luật vẽ chung: viền · bóng đậm · bóng · gốc · sáng · lóa ----------
// đèn chiếu từ trên bên trái; viền là màu của chính vật, đậm và ngả tím, không bao giờ đen
const P = {
  wood:  { o: "#5e3a3e", d: "#7a4b42", s: "#8f5f3c", b: "#b07a50", l: "#c98d5e", h: "#e6b483" },
  honey: { o: "#7a4b42", d: "#9a6444", s: "#b07a50", b: "#c98d5e", l: "#dca474", h: "#f2c995" },
  top:   { o: "#7a4b42", d: "#b88a66", s: "#d7aa80", b: "#e9c8a0", l: "#f6dcb8", h: "#fff0dc" },
  pink:  { o: "#a4506e", d: "#c9617f", s: "#e0708f", b: "#ff9fb8", l: "#ffc2d1", h: "#ffe6ee" },
  cream: { o: "#9c7a7e", d: "#dcc6bc", s: "#efe0d0", b: "#fff6ea", l: "#fffbf4", h: "#ffffff" },
  butter:{ o: "#a8783a", d: "#cf9c42", s: "#ecbc4e", b: "#ffd86b", l: "#ffe7a6", h: "#fff6d6" },
  lav:   { o: "#6e5a9a", d: "#9a84d0", s: "#ad98e8", b: "#c9b6ff", l: "#ddd0ff", h: "#f2ecff" },
  teal:  { o: "#2a6574", d: "#2f8290", s: "#3aa3b0", b: "#4fb7c3", l: "#79cfd3", h: "#b4ecea" },
  navy:  { o: "#262c4c", d: "#2c365c", s: "#33416c", b: "#3b4b80", l: "#4b5d94", h: "#6a7db2" },
  brass: { o: "#8a5a2e", d: "#b07a30", s: "#d99a3a", b: "#ffcf5a", l: "#ffe08a", h: "#fff6c8" },
  leaf:  { o: "#2f6650", d: "#33805c", s: "#3f9a6a", b: "#5bbf7f", l: "#8fdc9a", h: "#c8f2b4" },
  glass: { o: "#6e8aa8", d: "#9cc6dc", s: "#b2d8ea", b: "#cdeaf6", l: "#e2f4fb", h: "#ffffff" },
};
// bóng đổ phẳng ngả tím (không làm mờ)
function shade(g, x, y, w, h, a = 0.16) { g.globalAlpha = a; R(g, x, y, w, h, "#5a3a6a"); g.globalAlpha = 1; }
// khối chữ nhật tô khối: viền (bo 1 điểm ở góc), mép trên trái sáng, mép dưới phải tối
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
// khối bo tròn mép trên (cửa, tủ kính): ins = độ thụt từng hàng trên cùng
function archBlock(g, x, y, w, h, p, ins) {
  for (let j = 0; j < h; j++) {
    const k = j < ins.length ? ins[j] : 0, prev = j > 0 && j - 1 < ins.length ? ins[j - 1] : k;
    if (j === 0 || j === h - 1) { R(g, x + k, y + j, w - 2 * k, 1, p.o); continue; }
    R(g, x + k, y + j, w - 2 * k, 1, p.b);
    if (prev > k) { R(g, x + k, y + j, prev - k, 1, p.o); R(g, x + w - prev, y + j, prev - k, 1, p.o); }   // viền chéo của cung
    R(g, x + k, y + j, 1, 1, p.o); R(g, x + w - k - 1, y + j, 1, 1, p.o);
    if (j === 1 || (j < ins.length + 1 && prev > k)) R(g, x + Math.max(k, prev) , y + j, w - 2 * Math.max(k, prev), 1, j === 1 ? p.l : p.b);
    R(g, x + k + 1, y + j, 1, 1, p.l); R(g, x + w - k - 2, y + j, 1, 1, p.s);
  }
  R(g, x + 1, y + h - 2, w - 2, 1, p.s);
}
// đồng xu nhỏ cạnh giá trên bảng menu (giá trong game là xu)
function coin(g, x, y) {      // 6 × 6
  const p = P.brass;
  R(g, x + 1, y, 4, 6, p.o); R(g, x, y + 1, 6, 4, p.o);
  R(g, x + 1, y + 1, 4, 4, p.b); R(g, x + 1, y + 1, 2, 1, p.l); R(g, x + 1, y + 2, 1, 1, p.l); R(g, x + 4, y + 3, 1, 2, p.s); R(g, x + 3, y + 4, 1, 1, p.s);
  R(g, x + 1, y + 1, 1, 1, p.h);
}
function heartPx(g, x, y, c, o) {    // tim 7 × 6 có viền
  const rows = [".oo.oo.", "occocco", "occccco", ".occco.", "..oco..", "...o..."];
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === "o") R(g, x + i, y + j, 1, 1, o); else if (ch === "c") R(g, x + i, y + j, 1, 1, c); }));
  R(g, x + 1, y + 1, 1, 1, "#ffe6ee");
}
function sparkle(g, x, y, c) { R(g, x + 1, y, 1, 3, c); R(g, x, y + 1, 3, 1, c); }
// lá cây 6 × 5, nhọn đầu, xen hai chiều cho đỡ đều; lá phía sau tô tối hơn
const LEAF = ["..ooo.", ".olbbo", "olbbso", "obbso.", ".oo..."];
function leaf(g, x, y, back = false) {
  const p = P.leaf, flip = (x + y) % 2 === 1;
  const pal = back ? { o: p.o, l: p.b, b: p.s, s: p.d } : { o: p.o, l: p.l, b: p.b, s: p.s };
  LEAF.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) R(g, x + (flip ? 5 - i : i), y + j, 1, 1, pal[ch]); }));
}
function flower(g, x, y, c) {          // hoa 5 × 5: bốn cánh và nhụy vàng
  R(g, x + 1, y, 3, 5, c.o); R(g, x, y + 1, 5, 3, c.o);
  R(g, x + 1, y + 1, 3, 3, c.b); R(g, x + 2, y, 1, 5, c.b); R(g, x, y + 2, 5, 1, c.b);
  R(g, x + 1, y + 1, 1, 1, c.l); R(g, x + 2, y + 2, 1, 1, "#ffd86b");
}
// hũ cà phê trên kệ: nắp màu, thân thủy tinh ánh màu nắp, nhãn kem có hình
function jar(g, x, y, p, mark) {
  shade(g, x + 2, y + 15, 14, 2);
  block(g, x, y + 4, 14, 13, { o: p.o, d: p.s, s: p.b, b: p.l, l: p.h, h: "#ffffff" });     // thân
  block(g, x + 1, y, 12, 5, p);                                                           // nắp
  R(g, x + 2, y + 4, 10, 1, p.d);                                                         // bóng dưới nắp
  R(g, x + 3, y + 8, 8, 6, P.cream.b); R(g, x + 3, y + 13, 8, 1, P.cream.s); R(g, x + 10, y + 8, 1, 6, P.cream.s);
  R(g, x + 2, y + 7, 1, 3, "#ffffff");                                                    // lóa thủy tinh
  if (mark === "bean") { R(g, x + 5, y + 9, 4, 4, "#8a5a3c"); R(g, x + 5, y + 9, 1, 1, P.cream.b); R(g, x + 8, y + 12, 1, 1, P.cream.b); R(g, x + 6, y + 10, 1, 2, "#5a3428"); R(g, x + 7, y + 11, 1, 1, "#5a3428"); }
  if (mark === "leaf") { R(g, x + 6, y + 9, 3, 1, "#8f6a3a"); R(g, x + 5, y + 10, 4, 2, "#b08a4a"); R(g, x + 5, y + 12, 1, 1, "#8f6a3a"); R(g, x + 6, y + 10, 1, 1, "#d6b06a"); }
  if (mark === "cube") { for (const [i, j] of [[4, 11], [7, 11], [5, 9]]) { R(g, x + i, y + j, 3, 2, "#ffffff"); R(g, x + i, y + j + 1, 3, 1, P.lav.l); R(g, x + i + 2, y + j, 1, 2, P.lav.s); } }
}

// ---------- góc "Nâng cấp & trang trí": đồ đổi được (danh mục ở goc.js) ----------
// Đồ mặc định vẽ y như quán trước khi có góc tiệm (đã so từng điểm ảnh).
export const BASE_DECOR = { wall: "wallButter", floor: "floorHoney", lamp: "lampPink", counter: "counterPink", flowers: "flowersMix", rug: "rugNone" };
const MINT = { o: "#2f6a5a", d: "#5aa890", s: "#7cc8ad", b: "#a8e6cf", l: "#ccf4e2", h: "#effcf6" };

// tường: nền, sọc, mép tối, mép sáng
const WALLS = {
  wallButter: ["#fff3dc", "#ffe7a6", "#f9db8e", "#fffaee"],
  wallPink: ["#fff0f4", "#ffd6e1", "#f4bccb", "#fff8fa"],
  wallMint: ["#f0fbf5", "#d2f1e2", "#b6e2cc", "#fbfffd"],
};
function wallPaint(g, id) {
  if (id === "wallLav") {                                   // giấy tím nhạt rắc sao vàng và chấm trắng
    R(g, 0, 0, QW, 140, "#f1ebff");
    for (let y = 14, r = 0; y < 132; y += 20, r++) for (let x = (r % 2) * 16 + 6; x < QW; x += 32) {
      R(g, x + 2, y, 1, 5, "#ecbc4e"); R(g, x, y + 2, 5, 1, "#ecbc4e"); R(g, x + 1, y + 1, 3, 3, "#ffd86b"); R(g, x + 2, y + 2, 1, 1, "#fff6d6");
      R(g, x + 16, y + 10, 2, 2, "#ffffff"); R(g, x + 17, y + 11, 1, 1, "#ddd0ff");
    }
    return;
  }
  const [bg, st, e1, e2] = WALLS[id] || WALLS.wallButter;
  R(g, 0, 0, QW, 140, bg);
  for (let x = 0; x < QW; x += 24) { R(g, x, 8, 12, 132, st); R(g, x + 11, 8, 1, 132, e1); R(g, x + 12, 8, 1, 132, e2); }
  if (id === "wallMint") for (let y = 16, r = 0; y < 124; y += 26, r++) for (let x = 14 + (r % 2) * 24; x < QW; x += 48) heartPx(g, x + 1, y, "#ffc2d1", "#e7a9bb");
}

// sàn: ván gỗ (mặc định), caro hồng kem, gạch bông
const TILE = ["ttt....n", "tt....nn", "t....nn.", "....nn..", "...nn..r", "..nn..rr", ".nn..rrp", "nn..rrpp"];
const TILE_PAL = { t: "#4fb7c3", n: "#3b4b80", r: "#e0708f", p: "#ffd86b" };
function floorPaint(g, id) {
  if (id === "floorCheck") {
    for (let y = 158, r = 0; y < QH; y += 12, r++) for (let x = 0, c = 0; x < QW; x += 12, c++) {
      const p = (r + c) % 2 ? P.pink : P.cream;
      R(g, x, y, 12, 12, p.b); R(g, x, y, 12, 1, p.l); R(g, x, y, 1, 12, p.l); R(g, x, y + 11, 12, 1, p.s); R(g, x + 11, y, 1, 12, p.s);
    }
  } else if (id === "floorTile") {
    R(g, 0, 158, QW, QH - 158, "#fbf1df");
    for (let y = 158; y < QH; y += 16) for (let x = 0; x < QW; x += 16) {
      TILE.forEach((row, j) => [...row].forEach((ch, i) => {
        const c = TILE_PAL[ch]; if (!c) return;
        for (const [a, b] of [[i, j], [15 - i, j], [i, 15 - j], [15 - i, 15 - j]]) if (y + b < QH) R(g, x + a, y + b, 1, 1, c);
      }));
      R(g, x, y, 16, 1, "#e6d6bc"); R(g, x, y, 1, 16, "#e6d6bc");
    }
  } else {
    R(g, 0, 158, QW, QH - 158, P.honey.b);
    for (let y = 158, r = 0; y < QH; y += 12, r++) {
      R(g, 0, y, QW, 1, P.honey.l); R(g, 0, y + 10, QW, 1, P.honey.s); R(g, 0, y + 11, QW, 1, P.honey.d);
      for (let x = (r % 2) * 34 + 14; x < QW; x += 68) { R(g, x, y, 1, 11, P.honey.d); R(g, x + 1, y, 1, 10, P.honey.l); }
      for (let x = (r * 23) % 40 + 6; x < QW; x += 44 + (r % 3) * 6) R(g, x, y + 4 + (x + r) % 4, 5 + (x % 3) * 2, 1, P.honey.s);
    }
  }
  shade(g, 0, 158, QW, 2, 0.2);
}

// thảm chỗ khách xếp hàng (khách đứng lên trên)
function rugPaint(g, id) {
  if (!id || id === "rugNone") return;
  const x = 310, y = 244, w = 162, h = 22;
  if (id === "rugMint") {                                   // thảm bầu dục bạc hà, viền kem
    const ins = (j) => [14, 8, 5, 3, 2, 1, 1, 0][Math.min(j, h - 1 - j)] ?? 0;
    shade(g, x + 4, y + 3, w, h);
    for (let j = 0; j < h; j++) {
      const k = ins(j); R(g, x + k, y + j, w - 2 * k, 1, MINT.o);
      if (j > 0 && j < h - 1) { R(g, x + k + 1, y + j, w - 2 * k - 2, 1, P.cream.b); const k2 = k + 4; if (j > 1 && j < h - 2) R(g, x + k2, y + j, w - 2 * k2, 1, MINT.b); }
    }
    for (let i = x + 24; i < x + w - 26; i += 14) { heartPx(g, i, y + 8, P.cream.b, MINT.d); }
    R(g, x + 20, y + 3, w - 40, 1, MINT.l);
    return;
  }
  const p = id === "rugHeart" ? P.pink : P.butter;
  shade(g, x + 4, y + 3, w, h);
  block(g, x, y, w, h, p);
  R(g, x + 3, y + 3, w - 6, h - 6, id === "rugHeart" ? P.pink.l : P.cream.b);
  if (id === "rugHeart") for (let i = x + 10; i < x + w - 12; i += 16) heartPx(g, i, y + 8, "#ff8fab", "#c9617f");
  else for (let i = x + 4; i < x + w - 4; i += 8) R(g, i, y + 3, 4, h - 6, P.butter.l);
  for (const fx of [x - 3, x + w]) for (let j = y + 2; j < y + h - 2; j += 2) R(g, fx, j, 3, 1, P.cream.s);   // tua hai đầu
}

// đèn: hai ngọn treo ở x 137 và 306, hoặc dây đèn nhỏ chạy dọc dầm trần
function lampShade(g, lx, p) {
  R(g, lx, 8, 1, 7, "#7a5a6a");
  R(g, lx - 2, 14, 5, 2, p.o); R(g, lx - 1, 14, 3, 1, p.s);
  const hw = [3, 5, 6, 7, 7, 8];
  hw.forEach((h, j) => {
    const y = 16 + j;
    R(g, lx - h, y, 2 * h + 1, 1, p.o);
    if (j > 0) { R(g, lx - h + 1, y, 2 * h - 1, 1, p.b); R(g, lx - h + 1, y, 2, 1, p.l); R(g, lx + h - 2, y, 2, 1, p.s); }
  });
  R(g, lx - 3, 18, 2, 1, p.h); R(g, lx - 4, 19, 1, 1, p.h);
  R(g, lx - 8, 22, 17, 1, p.d);
  R(g, lx - 3, 23, 7, 2, "#fff4b0"); R(g, lx - 2, 25, 5, 1, "#ffe07a"); R(g, lx - 2, 23, 2, 1, "#ffffff");
}
function lamps(g, id) {
  if (id === "lampFairy") {
    const cols = [P.pink, P.butter, MINT, P.lav];
    for (let x = 0; x < QW; x++) R(g, x, 9 + Math.round(5 * Math.sin((Math.PI * (x % 80)) / 80)), 1, 1, "#7a5a6a");
    for (let x = 6, i = 0; x < QW; x += 10, i++) {
      const y = 10 + Math.round(5 * Math.sin((Math.PI * (x % 80)) / 80)), c = cols[i % 4];
      g.globalAlpha = 0.35; R(g, x - 2, y, 7, 7, "#fff4b0"); g.globalAlpha = 1;
      R(g, x, y, 3, 1, "#5a6a8a"); R(g, x, y + 1, 3, 4, c.o); R(g, x + 1, y + 1, 1, 4, c.b); R(g, x + 1, y + 2, 1, 2, c.h); R(g, x + 1, y + 5, 1, 1, c.o);
    }
    return;
  }
  for (const lx of [137, 306]) {
    if (id === "lampGlobe") {                               // cầu kính có bóng đèn vàng bên trong
      R(g, lx, 8, 1, 6, "#7a5a6a");
      R(g, lx - 2, 13, 5, 2, P.brass.o); R(g, lx - 1, 13, 3, 1, P.brass.l);
      const ins = [4, 2, 1, 0, 0, 0, 0, 0, 1, 2, 4];
      ins.forEach((k, j) => {
        const y = 15 + j, w = 13 - 2 * k;
        R(g, lx - 6 + k, y, w, 1, P.glass.o);
        if (j > 0 && j < ins.length - 1) { R(g, lx - 5 + k, y, w - 2, 1, P.glass.l); R(g, lx + 6 - k - 1 - 1, y, 1, 1, P.glass.s); }
      });
      R(g, lx - 2, 18, 5, 5, "#fff4b0"); R(g, lx - 1, 19, 3, 3, "#ffe07a"); R(g, lx - 1, 19, 1, 1, "#ffffff");
      R(g, lx - 4, 17, 1, 3, "#ffffff");
    } else if (id === "lampCup") {                          // tách sứ úp ngược làm chao đèn, có quai và dải hồng
      lampShade(g, lx, P.cream);
      R(g, lx - 6, 19, 13, 2, P.pink.b); R(g, lx - 6, 20, 13, 1, P.pink.s);
      heartPx(g, lx - 3, 18, "#ff8fab", "#a4506e");
      R(g, lx + 8, 16, 3, 1, P.cream.o); R(g, lx + 10, 17, 1, 3, P.cream.o); R(g, lx + 8, 19, 3, 1, P.cream.o);   // quai
    } else lampShade(g, lx, P.pink);
  }
}

// hoa trong hộp gỗ trên bậu cửa sổ
function windowFlowers(g, id) {
  for (const [x, y] of [[330, 89], [342, 87], [356, 89], [368, 87], [378, 89]]) leaf(g, x, y, true);
  for (const [x, y] of [[326, 92], [338, 91], [350, 92], [362, 91], [374, 92], [380, 92]]) leaf(g, x, y);
  if (id === "flowersSun") {                                // hướng dương: cánh vàng, nhụy nâu
    for (const [x, y] of [[330, 82], [348, 79], [366, 82]]) {
      R(g, x + 2, y + 8, 1, 6, P.leaf.s);
      spr(g, x - 1, y, ["..yyy..", ".yYYYy.", "yYbbbYy", "yYbBbYy", "yYbbbYy", ".yYYYy.", "..yyy.."], { y: P.butter.s, Y: P.butter.b, b: "#8a5a3c", B: "#5a3428" });
    }
    flower(g, 380, 87, P.cream); flower(g, 340, 91, P.cream);
  } else if (id === "flowersTulip") {                       // tulip tím và hồng
    for (const [x, y, c] of [[328, 82, P.lav], [338, 80, P.pink], [348, 83, P.lav], [358, 80, P.pink], [368, 82, P.lav], [378, 81, P.pink]]) {
      R(g, x + 2, y + 5, 1, 9, P.leaf.s);
      spr(g, x, y, ["o.o.o", "obobo", "obbbo", "olbbo", ".ooo."], { o: c.o, b: c.b, l: c.l });
    }
  } else if (id === "flowersBerry") {                       // dâu tây: quả đỏ có hạt, hoa trắng nhỏ
    for (const [x, y] of [[330, 92], [346, 90], [360, 93], [374, 91]]) spr(g, x, y, [".gg.", "orro", "rhrr", "rrhr", ".rr."], { g: P.leaf.b, o: "#a83a4a", r: "#e0485e", h: "#ffd86b" });
    for (const [x, y] of [[338, 86], [354, 85], [368, 86], [380, 88]]) flower(g, x, y, P.cream);
  } else {
    for (const [x, y, c] of [[330, 87, P.pink], [344, 85, P.pink], [356, 88, P.cream], [366, 85, P.pink], [378, 87, P.lav], [338, 92, P.cream]]) flower(g, x, y, c);
  }
}

// ghế chờ êm dưới cửa sổ (nâng cấp "bench"): ghế gỗ, nệm hồng, hai gối
function bench(g) {
  shade(g, 322, 158, 76, 4, 0.2);
  for (const lx of [322, 388]) { block(g, lx, 146, 5, 14, P.wood); }
  block(g, 318, 143, 78, 5, P.wood);
  block(g, 320, 137, 74, 7, P.pink); for (let x = 330; x < 390; x += 12) R(g, x, 139, 1, 4, P.pink.s);
  block(g, 324, 128, 14, 11, P.cream); R(g, 327, 132, 8, 1, P.pink.b);
  block(g, 374, 129, 14, 10, P.butter); heartPx(g, 377, 131, "#ff8fab", "#c9617f");
}
// hũ tip thủy tinh trên quầy (nâng cấp "tipJar")
function tipJar(g, x, Y) {   // 14 × 18
  const y = Y - 18;
  shade(g, x + 2, Y - 2, 14, 3);
  block(g, x, y + 3, 14, 15, { o: P.glass.o, d: P.glass.s, s: P.glass.s, b: P.glass.l, l: "#ffffff", h: "#ffffff" });
  for (const [cx, cy] of [[2, 11], [6, 12], [4, 9], [8, 10], [7, 7]]) coin(g, x + cx - 1, y + cy);
  block(g, x + 1, y, 12, 4, P.wood);
  block(g, x + 2, y + 5, 10, 5, P.cream); pixText(g, "TIP", x + 3, y + 5, "#e0485e", 1);
  R(g, x + 2, y + 11, 1, 4, "#ffffff");
}

// ---------- căn quán (phần đứng yên, vẽ một lần) ----------
// vẽ lại theo tờ tham khảo 1 (tham-khao/1-canh-quan.png) và luật vẽ chung; bố cục, cỡ và chỗ chạm giữ như cũ
// menu = các món quán đang bán; bảng phấn chỉ ghi đồ uống, bánh có giá dán ở tủ kính
export function drawRoom(g, menu = ["espresso", "latte", "iced"], decor = BASE_DECOR, ups = []) {
  decor = { ...BASE_DECOR, ...decor };
  wallPaint(g, decor.wall);
  // dầm gỗ trần, đổ bóng xuống tường
  R(g, 0, 0, QW, 7, P.wood.b); R(g, 0, 1, QW, 1, P.wood.l); R(g, 0, 5, QW, 1, P.wood.s); R(g, 0, 6, QW, 1, P.wood.d); R(g, 0, 7, QW, 1, P.wood.o);
  for (let x = 20; x < QW; x += 56) R(g, x, 2, 6, 1, P.wood.s);
  shade(g, 0, 8, QW, 2, 0.12);
  if (decor.lamp === "lampFairy") lamps(g, decor.lamp);   // dây đèn nằm sau kệ và bảng menu

  // ốp chân tường xanh bạc hà: nẹp trên, ván dọc, len chân
  R(g, 0, 135, QW, 1, P.teal.o); R(g, 0, 136, QW, 1, P.teal.h); R(g, 0, 137, QW, 2, P.teal.l); R(g, 0, 139, QW, 1, P.teal.s); R(g, 0, 140, QW, 1, P.teal.d);
  R(g, 0, 141, QW, 14, P.teal.b);
  for (let x = 0; x < QW; x += 12) { R(g, x, 141, 1, 14, P.teal.d); R(g, x + 1, 141, 1, 14, P.teal.l); R(g, x + 10, 141, 1, 14, P.teal.s); }
  shade(g, 0, 141, QW, 1, 0.18);
  R(g, 0, 155, QW, 1, P.teal.l); R(g, 0, 156, QW, 1, P.teal.s); R(g, 0, 157, QW, 1, P.teal.o);

  floorPaint(g, decor.floor);
  rugPaint(g, decor.rug);

  // kệ sau lưng Mira: ba hũ (nắp hồng, vàng, tím), chậu cây có dây leo rủ xuống
  shade(g, 10, 37, 124, 2);
  block(g, 8, 32, 124, 6, P.wood);
  for (const bx of [18, 114]) { block(g, bx, 37, 6, 9, P.wood); shade(g, bx + 6, 38, 2, 8); }
  jar(g, 12, 15, P.pink, "bean"); jar(g, 30, 15, P.butter, "leaf"); jar(g, 48, 15, P.lav, "cube");
  // chậu cây
  for (const [x, y] of [[64, 13], [70, 7], [77, 5], [84, 10], [62, 18], [86, 16], [74, 11]]) leaf(g, x, y, true);
  for (const [x, y] of [[67, 10], [73, 6], [80, 8], [83, 14], [66, 16], [72, 13], [78, 15], [62, 21]]) leaf(g, x, y);
  shade(g, 70, 31, 14, 1);
  block(g, 68, 21, 14, 11, P.cream); R(g, 69, 24, 12, 2, P.pink.b); R(g, 69, 25, 12, 1, P.pink.s);
  R(g, 86, 20, 1, 28, P.leaf.s);                                      // dây leo rủ qua mép kệ
  for (const [x, y] of [[87, 22], [82, 29], [87, 36], [82, 43]]) leaf(g, x, y);
  // cốc sứ nhỏ cuối kệ
  shade(g, 104, 30, 12, 2);
  block(g, 100, 21, 12, 11, P.cream); R(g, 101, 25, 10, 2, P.pink.b); R(g, 112, 24, 3, 1, P.cream.o); R(g, 114, 25, 1, 3, P.cream.o); R(g, 112, 28, 3, 1, P.cream.o);
  R(g, 101, 22, 10, 1, "#8a5a3c");

  // bảng menu phấn trong khung gỗ: chỉ lấy khung từ tờ tham khảo, món và giá xu là món thật của quán
  const bx = 150, by = 14, bw = 140, bh = 72;
  shade(g, bx - 2, by - 2, bw + 9, bh + 9);
  block(g, bx - 5, by - 5, bw + 10, bh + 10, P.wood);
  R(g, bx - 1, by - 1, bw + 2, bh + 2, P.wood.d);
  R(g, bx, by, bw, bh, P.navy.b); R(g, bx, by, bw, 2, P.navy.s); R(g, bx, by, 2, bh, P.navy.s);
  R(g, bx + bw - 1, by + 2, 1, bh - 2, P.navy.l); R(g, bx + 2, by + bh - 1, bw - 2, 1, P.navy.l);
  for (const [cx, cy] of [[bx - 3, by - 3], [bx + bw + 1, by - 3], [bx - 3, by + bh + 1], [bx + bw + 1, by + bh + 1]]) { R(g, cx, cy, 2, 2, P.brass.b); R(g, cx + 1, cy + 1, 1, 1, P.brass.s); }
  const t = "LUMIS CAFE", tw = pixWidth(t, 2), tx = bx + Math.floor((bw - tw) / 2);
  pixText(g, t, tx, by + 6, P.navy.o, 2); pixText(g, t, tx, by + 5, "#fff6ea", 2);
  heartPx(g, tx - 11, by + 7, "#ff8fab", "#a4506e"); heartPx(g, tx + tw + 4, by + 7, "#ff8fab", "#a4506e");
  sparkle(g, bx + 4, by + 4, P.butter.l); sparkle(g, bx + bw - 7, by + 4, P.butter.l);
  for (let x = bx + 16; x < bx + bw - 16; x++) R(g, x, by + 18 + (Math.floor((x - bx) / 4) % 2), 1, 1, P.butter.b);   // gạch chân lượn sóng
  const drinks = menu.filter((id) => DRINKS[id].cup !== "plate"), n = drinks.length, gap = (bw - 8) / n;
  drinks.forEach((id, i) => {
    const cx = Math.round(bx + 4 + gap * (i + 0.5)), p = String(DRINKS[id].price), pw = pixWidth(p, 2), w = 8 + pw, x0 = cx - (w >> 1);
    drinkIcon(g, id, cx - 12, by + 25);
    coin(g, x0, by + 61);
    pixText(g, p, x0 + 8, by + 59, P.navy.o, 2); pixText(g, p, x0 + 8, by + 58, "#ffd86b", 2);
  });

  if (decor.lamp !== "lampFairy") lamps(g, decor.lamp);

  // cửa sổ nhìn ra phố: trời, mái hiên hồng, cột đèn, hộp hoa trên bậu
  shade(g, 316, 36, 86, 78);
  block(g, 314, 34, 84, 76, P.wood);
  R(g, 317, 37, 78, 70, P.wood.d);
  const gx = 318, gy = 38, gw = 76, gh = 68;
  R(g, gx, gy, gw, gh, "#bfe8ff"); R(g, gx, gy, gw, 14, "#aadcf6");
  for (const [cx, cy] of [[324, 44], [370, 48]]) { R(g, cx + 2, cy, 8, 3, "#ffffff"); R(g, cx, cy + 2, 14, 3, "#ffffff"); R(g, cx + 1, cy + 4, 12, 1, "#e2f0fa"); }
  // tiệm bên kia đường: mái hiên sọc hồng
  R(g, gx, 64, 36, 42, "#ffe6ee"); R(g, gx + 35, 64, 1, 42, "#e7b6c6");
  for (let x = gx; x < gx + 36; x += 6) { R(g, x, 60, 3, 8, "#ff8fab"); R(g, x + 3, 60, 3, 8, "#fff6ea"); R(g, x + 1, 68, 2, 1, "#ff8fab"); R(g, x + 4, 68, 2, 1, "#fff6ea"); }
  R(g, gx, 59, 36, 1, "#c9617f"); R(g, gx, 69, 36, 1, "#e7b6c6");
  R(g, gx + 6, 76, 10, 12, "#c9b6ff"); R(g, gx + 6, 76, 10, 1, "#9a84d0"); R(g, gx + 20, 76, 10, 12, "#c9b6ff"); R(g, gx + 20, 76, 10, 1, "#9a84d0");
  R(g, gx + 7, 78, 1, 4, "#ffffff"); R(g, gx + 21, 78, 1, 4, "#ffffff");
  // nhà kem bên phải và cột đèn
  R(g, 372, 70, 22, 36, "#fff3dc"); R(g, 372, 70, 22, 1, "#e6d0b0"); R(g, 372, 70, 1, 36, "#e6d0b0");
  R(g, 378, 76, 8, 8, "#bfe8ff"); R(g, 378, 76, 8, 1, "#9cc6dc");
  R(g, 364, 52, 2, 54, "#5a6a8a"); R(g, 365, 52, 1, 54, "#7a8aaa");
  R(g, 361, 46, 8, 6, "#5a6a8a"); R(g, 362, 47, 6, 4, "#fff4b0"); R(g, 363, 44, 4, 2, "#5a6a8a");
  // khung chia ô
  R(g, 355, 38, 2, 68, P.wood.b); R(g, 355, 38, 1, 68, P.wood.l); R(g, 357, 38, 1, 68, P.wood.s);
  R(g, gx, 70, gw, 2, P.wood.b); R(g, gx, 70, gw, 1, P.wood.l); R(g, gx, 72, gw, 1, P.wood.s);
  shade(g, gx, gy, gw, 1, 0.25); shade(g, gx, gy, 1, gh, 0.25);
  // ánh kính
  for (const [x, y] of [[322, 50], [360, 52], [326, 84], [362, 88]]) for (let i = 0; i < 5; i++) R(g, x + i, y - i, 1, 1, "#ffffff");
  // bậu cửa và hộp hoa
  shade(g, 312, 112, 92, 2);
  block(g, 310, 106, 92, 7, P.wood);
  windowFlowers(g, decor.flowers);
  shade(g, 330, 106, 58, 1, 0.22);
  block(g, 326, 96, 60, 11, P.honey);
  for (let x = 340; x < 386; x += 14) R(g, x, 98, 1, 7, P.honey.s);

  // cửa ra vào: khung gỗ bo vòm, nửa trên kính, chuông đồng, biển OPEN
  const dx = DOOR_X;
  shade(g, dx + 46, 50, 3, 108);
  archBlock(g, dx - 2, 44, 48, 114, P.wood, [6, 3, 2, 1, 1]);
  archBlock(g, dx + 2, 50, 40, 108, P.honey, [4, 2, 1]);
  // kính nửa trên
  const kx = dx + 6, ky = 56, kw = 32, kh = 44;
  archBlock(g, kx - 1, ky - 1, kw + 2, kh + 2, { o: P.wood.d, d: P.glass.s, s: P.glass.s, b: P.glass.b, l: P.glass.b, h: P.glass.l }, [3, 1]);
  R(g, kx, ky + 12, kw, kh - 13, P.glass.b); R(g, kx + 2, ky + 1, kw - 4, 11, P.glass.b);
  shade(g, kx + 1, ky + 1, kw - 2, 1, 0.2); shade(g, kx, ky + 2, 1, kh - 3, 0.2);
  R(g, kx + 15, ky, 2, kh, P.honey.b); R(g, kx + 15, ky, 1, kh, P.honey.l);
  R(g, kx, ky + 22, kw, 2, P.honey.b); R(g, kx, ky + 22, kw, 1, P.honey.l);
  for (const [x, y] of [[kx + 3, ky + 12], [kx + 19, ky + 14], [kx + 4, ky + 36], [kx + 20, ky + 38]]) for (let i = 0; i < 6; i++) R(g, x + i, y - i, 1, 1, "#ffffff");
  // hai ô ván dưới (lõm)
  for (const px of [dx + 6, dx + 23]) {
    R(g, px, 106, 15, 46, P.honey.s); R(g, px, 106, 15, 1, P.honey.d); R(g, px, 106, 1, 46, P.honey.d);
    R(g, px, 151, 15, 1, P.honey.l); R(g, px + 14, 106, 1, 46, P.honey.l);
    R(g, px + 3, 110, 1, 30, P.honey.b);
  }
  // tay nắm đồng
  shade(g, dx + 6, 110, 2, 12);
  block(g, dx + 3, 104, 4, 16, P.brass); R(g, dx + 2, 111, 3, 3, P.brass.o); R(g, dx + 2, 112, 2, 1, P.brass.l);
  // chuông đồng trên khung
  R(g, dx + 22, 30, 10, 2, P.wood.o); R(g, dx + 22, 30, 2, 6, P.wood.o); R(g, dx + 23, 30, 8, 1, P.wood.s);
  const bxl = dx + 17;
  [[3, 3], [2, 5], [1, 7], [1, 7], [0, 9]].forEach(([k, w], j) => { R(g, bxl + k, 34 + j, w + 2, 1, P.brass.o); R(g, bxl + k + 1, 34 + j, w, 1, j ? P.brass.b : P.brass.o); });
  R(g, bxl + 2, 36, 1, 2, P.brass.h); R(g, bxl + 7, 36, 1, 3, P.brass.s); R(g, bxl + 1, 38, 9, 1, P.brass.s);
  R(g, bxl - 1, 39, 13, 1, P.brass.o); R(g, bxl + 4, 40, 3, 2, P.brass.o); R(g, bxl + 5, 40, 1, 1, P.brass.s);
  // biển OPEN treo bằng dây
  R(g, dx + 21, 60, 2, 2, P.brass.b);
  for (let i = 0; i < 9; i++) { R(g, dx + 21 - i, 62 + i, 1, 1, P.wood.o); R(g, dx + 22 + i, 62 + i, 1, 1, P.wood.o); }
  shade(g, dx + 10, 72, 28, 14);
  block(g, dx + 8, 70, 28, 14, P.cream); R(g, dx + 9, 82, 26, 1, P.cream.s);
  pixText(g, "OPEN", dx + 13, 75, "#c9617f", 1); pixText(g, "OPEN", dx + 13, 74, "#e0485e", 1);

  if (ups.includes("bench")) bench(g);
}

// ---------- quầy (vẽ sau Mira để che chân) ----------
// mặt trước quầy đổi được: sọc hồng kem (mặc định), sọc bạc hà, sọc tím, ván gỗ
const COUNTERS = { counterPink: P.pink, counterMint: MINT, counterLav: P.lav, counterWood: P.honey };
export function drawCounter(g, owned = [], decor = BASE_DECOR) {
  const Y = COUNTER_Y, top = Y + 12, id = (decor && decor.counter) || "counterPink", p = COUNTERS[id] || P.pink;
  shade(g, 301, top, 4, QH - top, 0.2);                              // bóng quầy đổ xuống sàn bên phải
  if (id === "counterWood") {                                         // ván dọc gỗ mật ong có rãnh
    for (let x = 0; x < 300; x += 12) {
      R(g, x, top, 12, QH - top, p.b); R(g, x, top, 1, QH - top, p.l); R(g, x + 10, top, 1, QH - top, p.s); R(g, x + 11, top, 1, QH - top, p.d);
      for (let y = top + 8 + (x * 7) % 20; y < QH - 10; y += 26) R(g, x + 3 + (x % 5), y, 1, 6, p.s);
    }
  } else {
    // mặt trước sọc màu + kem
    for (let x = 0; x < 300; x += 24) {
      R(g, x, top, 12, QH - top, p.b); R(g, x, top, 2, QH - top, p.l); R(g, x + 11, top, 1, QH - top, p.s);
      if (x + 12 >= 298) continue;
      R(g, x + 12, top, 12, QH - top, P.cream.b); R(g, x + 12, top, 1, QH - top, P.cream.h); R(g, x + 23, top, 1, QH - top, P.cream.s);
    }
  }
  shade(g, 0, top, 300, 3, 0.2);                                      // bóng mặt quầy chìa ra
  // len chân quầy
  R(g, 0, QH - 7, 300, 1, p.d); R(g, 0, QH - 6, 300, 6, p.s); R(g, 0, QH - 6, 300, 1, p.b);
  R(g, 298, top, 1, QH - top, p.d); R(g, 299, top, 1, QH - top, p.o);
  if (owned.includes("case")) drawCase(g);
  // mặt quầy gỗ sáng: mặt trên + cạnh trước, có vân
  R(g, 0, Y, 302, 1, P.top.o);
  R(g, 0, Y + 1, 302, 3, P.top.l); R(g, 0, Y + 4, 302, 1, P.top.b);
  for (let x = 12; x < 300; x += 37) R(g, x, Y + 2, 6, 1, P.top.h);
  R(g, 0, Y + 5, 302, 1, P.honey.l); R(g, 0, Y + 6, 302, 4, P.honey.b); R(g, 0, Y + 10, 302, 1, P.honey.s);
  for (let x = 6; x < 300; x += 29) R(g, x, Y + 7 + (x % 3 ? 1 : 0), 8 + (x % 5), 1, P.honey.s);
  R(g, 0, Y + 11, 302, 1, P.top.o);
  R(g, 301, Y, 1, 12, P.top.o); R(g, 300, Y + 1, 1, 4, P.top.s); R(g, 300, Y + 5, 1, 6, P.honey.s);
}

// tủ kính bánh lắp ở mặt trước quầy (Mốc 2): trái croissant, phải bánh kem dâu, giá dán trên kính
function drawCase(g) {
  const x = 98, y = 188, w = 108, h = 50;
  shade(g, x - 1, y - 1, w + 6, h + 6, 0.2);
  archBlock(g, x - 4, y - 4, w + 8, h + 8, P.wood, [3, 1]);
  R(g, x - 1, y - 1, w + 2, h + 2, P.wood.d);
  R(g, x, y, w, h, P.glass.l); R(g, x, y + h - 14, w, 11, P.glass.b);
  shade(g, x, y, w, 2, 0.22); shade(g, x, y + 2, 2, h - 2, 0.22);
  R(g, x, y + h - 3, w, 3, P.honey.b); R(g, x, y + h - 3, w, 1, P.honey.l); R(g, x, y + h - 1, w, 1, P.honey.s);   // kệ đáy
  R(g, x + w / 2 - 1, y, 2, h, P.wood.b); R(g, x + w / 2 - 1, y, 1, h, P.wood.l);                                 // vách giữa
  for (const [cx, id] of [[x + w / 4, "croissant"], [x + (3 * w) / 4, "cake"]]) {   // giá dán trên kính (dưới thì vướng dòng gợi ý)
    const p = String(DRINKS[id].price), tw = pixWidth(p, 2);
    block(g, cx - (tw >> 1) - 5, y + 2, tw + 10, 15, P.cream);
    pixText(g, p, cx - (tw >> 1), y + 5, "#e0485e", 2);
  }
  for (const i of [0, 1]) pastryIcon(g, "croissant", x + 1 + i * 26, y + 20);
  for (const i of [0, 1]) pastryIcon(g, "cake", x + w / 2 + 2 + i * 26, y + 20);
  for (const [sx, sy] of [[x + 3, y + 26], [x + w / 2 + 4, y + 26], [x + w / 2 - 8, y + 44], [x + w - 8, y + 44]])   // ánh kính chéo
    for (let i = 0; i < 6; i++) R(g, sx + i, sy - i, 1, 1, "#ffffff");
}

// ---------- đồ trên quầy ----------
// vẽ lại theo tờ tham khảo 2 (tham-khao/2-do-pha-che.png) và luật vẽ chung; vị trí và chỗ chạm (SPOTS) giữ như cũ
const Q = {
  steel: { o: "#4e5274", d: "#6a7094", s: "#8a90b0", b: "#aab2ca", l: "#c8d0e2", h: "#eef2fa" },
  rose:  { o: "#a4506e", d: "#b0546f", s: "#c9617f", b: "#e0708f", l: "#f08aa6", h: "#ffc2d1" },
  milk:  { o: "#7d7f9e", d: "#c9cfe2", s: "#dfe4f0", b: "#f4f6fb", l: "#fbfcff", h: "#ffffff" },
  sky:   { o: "#34508a", d: "#4a74b8", s: "#5f8fd8", b: "#7fb0f0", l: "#a8cdfa", h: "#dcefff" },
  ice:   { o: "#5f86c0", d: "#8fb6e6", s: "#a8cbf2", b: "#c6e2ff", l: "#e2f1ff", h: "#ffffff" },
  lime:  { o: "#4f6a2a", d: "#6a8a30", s: "#86a83a", b: "#a8cc4f", l: "#c8e27a", h: "#eef8b8" },
  cocoa: { o: "#4e2c2a", d: "#6a3a30", s: "#84503a", b: "#a8684a", l: "#c98d6e", h: "#e6b494" },
  cup:   { o: "#7a86b8", d: "#a9b6dc", s: "#c4d0ee", b: "#e0e8fa", l: "#eef3ff", h: "#ffffff" },
};
// vẽ một vật theo hàng: rows[j] = [mép trái, mép phải) tính từ x. Viền tự quanh bóng vật, trong tô khối sáng trên trái, tối dưới phải
function shape(g, x, y, rows, p, glint = true) {
  const inside = (i, j) => j >= 0 && j < rows.length && i >= rows[j][0] && i < rows[j][1];
  rows.forEach(([a, b], j) => {
    for (let i = a; i < b; i++) {
      let c;
      if (!inside(i - 1, j) || !inside(i + 1, j) || !inside(i, j - 1) || !inside(i, j + 1)) c = p.o;
      else if (!inside(i, j + 2)) c = !inside(i + 2, j) ? p.d : p.s;            // hàng đáy trong
      else if (!inside(i + 2, j)) c = p.s;                                       // mép phải trong
      else if (!inside(i, j - 2) || !inside(i - 2, j)) c = p.l;                  // mép trên, mép trái trong
      else if (glint && !inside(i - 3, j) && inside(i, j - 3) && inside(i, j + 4)) c = p.h;   // vệt lóa dọc bên trái
      else c = p.b;
      R(g, x + i, y + j, 1, 1, c);
    }
  });
}
const span = (w, ins) => ins.map((k) => [k, w - k]);                // hàng đối xứng: ins = độ thụt mỗi bên
// hình vẽ bằng chữ: mỗi ký tự là một màu trong pal, "." là trong suốt
function spr(g, x, y, rows, pal) { rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) R(g, x + i, y + j, 1, 1, pal[ch]); })); }
const foot = (g, x, w, Y) => shade(g, x + 2, Y - 3, w, 4);          // bóng đổ xuống dưới phải của vật đặt trên quầy

// cốc sứ trống trên đĩa: dải hồng, tim nhỏ
const MUG_EMPTY = [
  "...oooooooooooooooo.......",
  "...ohllllllllllllso.......",
  "...oiiiiiiiiiiiiiio.......",
  "...olhbbbbbbbbbbsso.......",
  "...olhbbbbbbbbbbssoooo....",
  "...oqpppppppppppPPolbbo...",
  "...oPPPPPPPPPPPPPPo.olbo..",
  "...olhbbkkbkkbbbsso.obso..",
  "...olhbbkqkkkbbbsso.obso..",
  "...olbbbbkkkbbbbsso.lbso..",
  "...olbbbbbkbbbbbssolbsdo..",
  "...olhbbbbbbbbbbssoooo....",
  "...olbbbbbbbbbbbsso.......",
  "...osssssssssssssdo.......",
  "....oooooooooooooo........",
  "..oooooooooooooooooooooo..",
  ".ohllllllllllllllllllllso.",
  "oqppppppppppppppppppppppPo",
  ".osssssssssssssssssssssdo.",
  "..oooooooooooooooooooooo..",
];
const MUG_PAL = { o: P.cream.o, h: "#ffffff", l: P.cream.l, b: P.cream.b, s: P.cream.s, d: P.cream.d, i: "#d2b8aa", p: P.pink.b, P: P.pink.s, q: P.pink.l, k: "#ff8fab" };

// chồng ba ly nhựa trong: ly trên lồi miệng lên trên ly dưới
function cupStack(g, x, y) {      // 22 × 30
  for (let n = 0; n < 3; n++) {
    const top = y + n * 4, rows = [];
    for (let j = 0; j < 22; j++) { const k = j < 2 ? 0 : 1 + Math.floor((j - 2) / 7); rows.push([k, 22 - k]); }
    shape(g, x, top, rows, Q.cup);
    R(g, x + 1, top + 2, 20, 1, Q.cup.s);                                     // gờ dưới miệng ly
    if (n === 2) for (const i of [7, 11, 15]) R(g, x + i, top + 6, 1, 11, Q.cup.s);   // gân ly
  }
}

// máy pha espresso hồng: hai đồng hồ trên mặt kem, tay cầm gỗ, khay hứng bằng thép
function gauge(g, x, y) {         // 9 × 9
  spr(g, x, y, ["..ooooo..", ".ollllso.", "olwwwwwso", "olwwkwwso", "olwkkwwso", "olwwwwwso", "olwwwwwdo", ".osssddo.", "..ooooo.."],
    { o: Q.steel.o, l: Q.steel.h, s: Q.steel.s, d: Q.steel.d, w: "#fffdf8", k: "#5a3a4a" });
}
function machine(g, x, Y, now, pouring, pro = false) {     // 48 × 64, x = mép trái
  shade(g, x + 47, Y - 58, 3, 58);
  // thanh hâm cốc trên nóc
  for (const px of [x + 6, x + 40]) R(g, px, Y - 62, 2, 3, pro ? P.brass.s : Q.steel.s);
  block(g, x + 4, Y - 64, 40, 3, pro ? P.brass : Q.steel);                   // máy mới (nâng cấp): thanh đồng
  // nắp máy hồng đậm, bo góc
  shape(g, x, Y - 60, span(48, [2, 1, 0, 0, 0, 0, 0]), Q.rose, false);
  // thân máy
  shape(g, x + 1, Y - 54, span(46, Array(48).fill(0)), P.pink);
  // mặt kem có hai đồng hồ và đèn tim
  block(g, x + 6, Y - 50, 36, 16, P.cream);
  gauge(g, x + 10, Y - 47); gauge(g, x + 29, Y - 47);
  heartPx(g, x + 21, Y - 45, "#ff8fab", "#a4506e");
  if (pro) { block(g, x + 18, Y - 59, 12, 4, P.brass); R(g, x + 20, Y - 58, 8, 1, P.brass.h); }       // bảng đồng nhỏ trên nắp máy mới
  // hốc đặt cốc: tường sau màu kem tối, bóng dưới mặt máy
  const rx = x + 10, rw = 28, ry = Y - 30, rh = 22;
  R(g, rx, ry, rw, rh, P.cream.s); R(g, rx, ry, rw, 3, P.cream.d); R(g, rx, ry, 2, rh, P.pink.s);
  R(g, rx + rw - 1, ry, 1, rh, P.pink.l); R(g, rx, ry - 1, rw, 1, P.pink.s);
  // đầu pha + tay cầm gỗ
  block(g, x + 16, ry, 16, 5, Q.steel);
  block(g, x + 18, ry + 4, 12, 5, Q.steel);
  shape(g, x + 29, ry + 5, [[0, 15], [0, 16], [0, 16], [0, 15]], P.wood, false);
  R(g, x + 21, ry + 9, 2, 2, Q.steel.d); R(g, x + 25, ry + 9, 2, 2, Q.steel.d);       // hai vòi
  // chân máy + khay hứng có lưới
  shape(g, x, Y - 7, span(48, [0, 0, 0, 0, 0, 1]), Q.rose, false);
  R(g, x + 3, Y - 1, 7, 1, Q.rose.o); R(g, x + 38, Y - 1, 7, 1, Q.rose.o);
  block(g, x + 10, Y - 11, 28, 5, Q.steel);
  for (let i = x + 12; i < x + 36; i += 3) R(g, i, Y - 9, 2, 1, Q.steel.d);
  if (pouring) {
    const k = Math.floor(now / 90) % 2;
    for (const sx of [x + 21, x + 25]) { R(g, sx, ry + 11, 2, 9, "#6a3a26"); R(g, sx, ry + 11 + k * 3, 1, 3, "#a0603a"); R(g, sx, ry + 17 - k * 3, 1, 2, "#a0603a"); }
    R(g, x + 19, Y - 11, 10, 1, "#6a3a26");
    // hơi nước lượn lên từ nóc máy
    const p = Math.floor(now / 160) % 3;
    for (const [bx, by] of [[x + 10, Y - 68], [x + 34, Y - 70]]) {
      g.globalAlpha = 0.9;
      for (let j = 0; j < 6; j++) { const sx = bx + [0, 1, 1, 0, -1, -1][(j + p) % 6], sy = by - j - p; R(g, sx + 1, sy + 1, 2, 1, P.lav.l); R(g, sx, sy, 2, 1, "#ffffff"); }
      g.globalAlpha = 1;
    }
  }
}

// bình sữa thủy tinh: nắp xanh, nhãn xanh có mặt bò
function milkBottle(g, x, Y) {   // 18 × 34
  const y = Y - 34;
  foot(g, x, 18, Y);
  shape(g, x, y + 4, [[5, 13], [5, 13], [5, 13], [5, 13], [4, 14], [3, 15], [2, 16], [1, 17], ...Array(22).fill([0, 18]), [1, 17]], Q.milk);
  shape(g, x + 4, y, span(10, [0, 0, 0, 0, 0, 0]), Q.sky, false);
  R(g, x + 5, y + 5, 8, 1, Q.milk.d);                                       // bóng dưới nắp
  // nhãn
  shape(g, x + 2, y + 15, span(14, Array(12).fill(0)), Q.sky, false);
  R(g, x + 3, y + 16, 12, 10, Q.sky.l); R(g, x + 3, y + 25, 12, 1, Q.sky.b); R(g, x + 14, y + 16, 1, 10, Q.sky.b);
  // mặt bò
  spr(g, x + 5, y + 17, [".o....o.", "owwwwwwo", "owkwwkwo", "owwwwwwo", ".oppppo.", ".oppppo.", "..oooo.."],
    { o: "#5a3a4a", w: "#ffffff", k: "#5a3a4a", p: "#ffc2d1" });
  R(g, x + 6, y + 18, 2, 1, "#5a3a4a");                                      // đốm bò
}

// xô đá thép: đá xanh nhạt chất trên miệng, bông tuyết trước mặt
function iceCube(g, x, y) { shape(g, x, y, span(7, [1, 0, 0, 0, 0, 0, 1]), Q.ice, false); R(g, x + 2, y + 2, 1, 1, "#ffffff"); }
function iceBin(g, x, Y, now, pouring) {  // 30 × 26
  for (const [dx, dy] of [[4, -25], [11, -27], [18, -26], [8, -22], [15, -22], [21, -21], [2, -20]]) iceCube(g, x + dx, Y + dy);
  foot(g, x + 2, 26, Y);
  shape(g, x + 2, Y - 15, span(26, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]), Q.steel);
  block(g, x, Y - 18, 30, 5, Q.steel);
  R(g, x + 1, Y - 13, 28, 1, Q.steel.d);
  spr(g, x + 12, Y - 11, ["o.o.o", ".ooo.", "ooooo", ".ooo.", "o.o.o"].map((r) => r.replace(/o/g, "w")), { w: "#ffffff" });
  if (pouring) { const p = Math.floor(now / 100) % 2; iceCube(g, x + 10 + p * 4, Y - 33 - p * 2); }
}

// hộp thiếc trên kệ: nắp và thân cùng màu, nhãn kem có hình
function tin(g, x, y, p, mark) {   // 22 × 24
  shade(g, x + 3, y + 21, 18, 3);
  shape(g, x + 1, y + 5, span(20, Array(19).fill(0)), p);
  shape(g, x, y, span(22, [1, 0, 0, 0, 0, 0]), p, false);
  R(g, x + 2, y + 6, 18, 1, p.d);                                           // bóng dưới nắp
  block(g, x + 5, y + 9, 12, 11, P.cream);
  if (mark === "leaf") spr(g, x + 7, y + 11, ["....oo", "..oggo", ".oglgo", "oglggo", "oggo..", ".o...."], { o: P.leaf.o, g: P.leaf.b, l: P.leaf.h });
  if (mark === "bean") spr(g, x + 8, y + 11, [".ooo..", "occco.", "ocdcco", "occdco", ".occco", "..ooo."], { o: Q.cocoa.o, c: Q.cocoa.b, d: Q.cocoa.d });
}

function trashBin(g, x, Y) {      // 24 × 28
  foot(g, x + 1, 22, Y);
  shape(g, x + 1, Y - 21, Array.from({ length: 21 }, (_, j) => { const k = Math.floor(j / 10); return [k, 22 - k]; }), Q.steel);
  shape(g, x, Y - 27, span(24, [5, 2, 1, 0, 0, 0, 0]), Q.steel, false);
  R(g, x + 6, Y - 25, 12, 2, Q.steel.o); R(g, x + 6, Y - 25, 12, 1, "#3a3c58");   // khe nắp lật
  R(g, x + 2, Y - 21, 20, 1, Q.steel.d);
  spr(g, x + 8, Y - 16, ["..ooo...", "oooooooo", ".o.o.o..", ".o.o.o..", ".o.o.o..", ".o.o.o..", ".ooooo.."], { o: Q.steel.s });   // hình thùng rác
}

// now: mili giây, để máy pha có hơi nước khi đang rót; pour = { part, until } hoặc null
export function drawStations(g, now, pour, hl, owned = [], ups = []) {
  const Y = COUNTER_Y, part = pour && pour.part;
  trashBin(g, 3, Y);
  // cốc sứ trống và chồng ly nhựa trống
  foot(g, 128, 24, Y); spr(g, 127, Y - 20, MUG_EMPTY, MUG_PAL);
  foot(g, 156, 22, Y); cupStack(g, 156, Y - 30);
  machine(g, 186, Y, now, part === "shot", ups.includes("machine"));
  if (ups.includes("tipJar")) tipJar(g, 106, Y);
  milkBottle(g, 242, Y);
  if (part === "milk") { const p = Math.floor(now / 120) % 2; R(g, 250, Y - 40 - p * 2, 2, 2, "#ffffff"); R(g, 252, Y - 44 + p * 2, 1, 1, "#ffffff"); }
  iceBin(g, 266, Y, now, part === "ice");
  // kệ nhỏ trên tường: hộp trà xanh lá, hộp cacao nâu (Mốc 2, chỉ hiện khi đã mở món)
  const hasTea = owned.includes("milktea"), hasCocoa = owned.includes("choco");
  if (hasTea || hasCocoa) {
    shade(g, 238, 135, 64, 2);
    block(g, 236, 130, 64, 5, P.wood);
    for (const bx of [241, 291]) { shape(g, bx, 134, [[0, 4], [0, 4], [0, 3], [0, 2]], P.wood, false); }
  }
  const steam = (x, c) => { const p = Math.floor(now / 120) % 2; R(g, x, 100 - p * 2, 3, 3, c); R(g, x + 4, 96 + p * 2, 2, 2, c); };
  if (hasTea) { tin(g, 241, 106, Q.lime, "leaf"); if (part === "tea") steam(250, P.leaf.l); }
  if (hasCocoa) { tin(g, 273, 106, Q.cocoa, "bean"); if (part === "cocoa") steam(282, Q.cocoa.l); }
  // khay gỗ đặt ly đang pha
  const tx = CUP_SPOT.x - 4;
  shade(g, tx + 2, Y - 3, 36, 4);
  block(g, tx, Y - 5, 36, 5, P.wood);
  R(g, tx + 3, Y - 4, 30, 2, P.wood.s); R(g, tx + 3, Y - 4, 30, 1, P.wood.d);   // lòng khay
  block(g, tx, Y - 7, 4, 7, P.wood); block(g, tx + 32, Y - 7, 4, 7, P.wood);    // hai thành khay
  // chỗ đang sáng (gợi ý bước kế tiếp)
  if (hl) for (const k of hl) {
    const r = SPOTS[k]; if (!r) continue; const a = 0.25 + 0.2 * Math.sin(now / 220); g.globalAlpha = a;
    if (k === "croissant" || k === "cake") R(g, r[0] + 4, r[1] + 2, r[2] - 8, 3, "#fff4b0");          // tủ bánh: sáng mép trên ngăn
    else if (k === "tea" || k === "cocoa") R(g, r[0] + 4, 126, r[2] - 8, 3, "#fff4b0");                  // hộp trên kệ
    else R(g, r[0] + 2, Y + 2, r[2] - 4, 3, "#fff4b0");
    g.globalAlpha = 1;
  }
}

// ly đang pha, đặt trên khay trước mặt Mira
export function drawCup(g, cup, x = CUP_SPOT.x, y = CUP_SPOT.y, t = 0) { drawDrink(g, x, y, cup, t); }

// bong bóng gọi món trên đầu khách: món, tim (= tip còn lại), dấu "!" khi vừa giao nhầm
export const BUBBLE_H = 40;
// order = [mã món] (1 hoặc 2 món), got = [true/false] món đã giao; món đã giao có dấu tích xanh
export function drawBubble(g, cx, y, order, hearts, oops, t = 0, got = []) {
  const two = order.length > 1, w = two ? 54 : 34, h = 38, x = cx - (w >> 1);
  R(g, x + 1, y, w - 2, h, "#5a3a4a"); R(g, x, y + 1, w, h - 2, "#5a3a4a");
  R(g, x + 2, y + 1, w - 4, h - 2, "#ffffff"); R(g, x + 1, y + 2, w - 2, h - 4, "#ffffff");
  R(g, x + 2, y + h - 4, w - 4, 2, "#f3e8ee");
  R(g, cx - 3, y + h, 6, 1, "#5a3a4a"); R(g, cx - 2, y + h + 1, 4, 1, "#5a3a4a"); R(g, cx - 1, y + h + 2, 2, 1, "#5a3a4a");
  R(g, cx - 2, y + h - 1, 4, 1, "#ffffff"); R(g, cx - 1, y + h, 2, 1, "#ffffff");
  order.forEach((id, i) => {
    const ix = x + (two ? 3 + i * 25 : 5);
    if (got[i]) g.globalAlpha = 0.35;
    drinkIcon(g, id, ix, y + 1, t);
    g.globalAlpha = 1;
    if (got[i]) tick(g, ix + 7, y + 10);
  });
  for (let i = 0; i < 3; i++) heart(g, (x + (w >> 1) - 10) + i * 7, y + 30, i < hearts ? "#ff6f91" : "#e8dde2");
  if (oops) { R(g, x + w - 4, y - 6, 8, 12, "#e0485e"); R(g, x + w - 1, y - 4, 2, 5, "#ffffff"); R(g, x + w - 1, y + 2, 2, 2, "#ffffff"); }
}
function tick(g, x, y) {
  for (const [i, j] of [[0, 4], [1, 5], [2, 6], [3, 5], [4, 4], [5, 3], [6, 2], [7, 1], [8, 0]]) { R(g, x + i - 1, y + j - 1, 3, 3, "#ffffff"); }
  for (const [i, j] of [[0, 4], [1, 5], [2, 6], [3, 5], [4, 4], [5, 3], [6, 2], [7, 1], [8, 0]]) { R(g, x + i, y + j, 2, 2, "#3fae86"); }
}
function heart(g, x, y, c) { R(g, x, y, 2, 2, c); R(g, x + 3, y, 2, 2, c); R(g, x, y + 1, 5, 2, c); R(g, x + 1, y + 3, 3, 1, c); R(g, x + 2, y + 4, 1, 1, c); }

// chữ bay lên (xu, tip) bằng chữ pixel
export function drawFloat(g, s, x, y, col) { const w = pixWidth(s, 2); pixText(g, s, x - (w >> 1) + 1, y + 1, "#5a3a4a", 2); pixText(g, s, x - (w >> 1), y, col, 2); }
