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
import { drinkIcon, drawDrink, emptyMug, emptyIced, pastryIcon, DW, DH } from "./ve-mon.js";
import { DRINKS } from "./mon.js";
export { drinkIcon };

// ---------- căn quán (phần đứng yên, vẽ một lần) ----------
// menu = các món quán đang bán; bảng phấn chỉ ghi đồ uống, bánh có giá dán ở tủ kính
export function drawRoom(g, menu = ["espresso", "latte", "iced"]) {
  // tường kem sọc vàng bơ như mặt tiền quán ngoài phố
  R(g, 0, 0, QW, 158, "#ffe7a6");
  for (let y = 10; y < 140; y += 10) R(g, 0, y, QW, 1, "#f6dc94");
  R(g, 0, 0, QW, 6, "#8f5f3c"); R(g, 0, 6, QW, 2, "#b07a50");
  // ốp chân tường xanh biển
  R(g, 0, 138, QW, 20, "#3aa3b0"); R(g, 0, 138, QW, 2, "#2b7f8c");
  for (let x = 6; x < QW; x += 16) R(g, x, 142, 8, 14, "#4fb7c3");
  // sàn gỗ
  R(g, 0, 158, QW, QH - 158, "#c98d5e");
  for (let y = 166; y < QH; y += 12) R(g, 0, y, QW, 1, "#b47a4e");
  for (let y = 158, r = 0; y < QH; y += 12, r++) for (let x = (r % 2) * 30; x < QW; x += 60) R(g, x, y, 1, 12, "#b47a4e");
  R(g, 0, 158, QW, 2, "#a96f45");

  // kệ sau lưng Mira: hũ cà phê, chậu cây
  R(g, 8, 34, 124, 4, "#8f5f3c"); R(g, 8, 38, 124, 2, "#6e4630");
  for (const [x, c] of [[14, "#ff8fab"], [32, "#ffd86b"], [50, "#c9b6ff"]]) { R(g, x, 18, 12, 16, "#fff6ea"); R(g, x, 18, 12, 4, c); R(g, x + 2, 26, 8, 6, "#8a5a3c"); }
  R(g, 98, 24, 14, 10, "#e0913a"); R(g, 100, 12, 4, 12, "#3fae86"); R(g, 104, 8, 4, 16, "#4fc49a"); R(g, 108, 14, 3, 10, "#3fae86");
  R(g, 116, 22, 12, 12, "#ffffff"); R(g, 118, 24, 8, 3, "#5a3428");

  // bảng menu phấn
  const bx = 150, by = 14, bw = 140, bh = 72;
  R(g, bx - 4, by - 4, bw + 8, bh + 8, "#8f5f3c"); R(g, bx, by, bw, bh, "#3d4f86"); R(g, bx, by, bw, 2, "#5d6fa6");
  const t = "LUMIS CAFE", tw = pixWidth(t, 2);
  pixText(g, t, bx + Math.floor((bw - tw) / 2), by + 6, "#fff6ea", 2);
  R(g, bx + 10, by + 20, bw - 20, 1, "#7d8fc6");
  const drinks = menu.filter((id) => DRINKS[id].cup !== "plate"), n = drinks.length, gap = (bw - 8) / n;
  drinks.forEach((id, i) => {
    const cx = Math.round(bx + 4 + gap * (i + 0.5)), p = String(DRINKS[id].price), tw2 = Math.min(30, Math.floor(gap) - 2);
    R(g, cx - (tw2 >> 1), by + 24, tw2, 32, "#4a5c94");
    drinkIcon(g, id, cx - 12, by + 26);
    pixText(g, p, cx - (pixWidth(p, 2) >> 1), by + 59, "#ffd86b", 2);
  });
  // đèn thả
  for (const lx of [138, 304]) { R(g, lx, 8, 1, 10, "#5a3a4a"); R(g, lx - 6, 18, 13, 6, "#ff8fab"); R(g, lx - 2, 24, 5, 2, "#fff4b0"); }

  // cửa sổ nhìn ra phố
  R(g, 314, 34, 84, 76, "#8f5f3c"); R(g, 318, 38, 76, 68, "#bfe8ff");
  R(g, 318, 86, 76, 20, "#ffd6e2"); R(g, 318, 96, 76, 10, "#c98d5e");
  R(g, 355, 38, 2, 68, "#8f5f3c"); R(g, 318, 70, 76, 2, "#8f5f3c");
  R(g, 322, 42, 3, 18, "#ffffff"); R(g, 328, 42, 2, 10, "#ffffff");
  R(g, 310, 108, 92, 5, "#b07a50");
  for (const [dx, c] of [[4, "#ff8fab"], [16, "#ffd86b"], [70, "#ff8fab"], [80, "#c9b6ff"]]) { R(g, 312 + dx, 100, 6, 8, "#ffffff"); R(g, 312 + dx, 96, 6, 4, c); }

  // cửa ra vào có chuông
  R(g, DOOR_X - 2, 46, 48, 112, "#8f5f3c"); R(g, DOOR_X + 2, 50, 40, 108, "#a8d8e6");
  R(g, DOOR_X + 2, 104, 40, 54, "#8f5f3c"); R(g, DOOR_X + 6, 108, 32, 46, "#b07a50");
  R(g, DOOR_X + 6, 54, 3, 30, "#ffffff"); R(g, DOOR_X + 34, 120, 4, 4, "#ffd86b");
  R(g, DOOR_X + 21, 40, 2, 6, "#5a3a4a"); R(g, DOOR_X + 18, 46, 8, 5, "#ffd86b"); R(g, DOOR_X + 21, 51, 2, 1, "#e0a030");
  // biển "OPEN" treo cửa
  R(g, DOOR_X + 8, 62, 28, 13, "#fff6ea"); R(g, DOOR_X + 8, 62, 28, 1, "#ff8fab");
  pixText(g, "OPEN", DOOR_X + 9, 66, "#e0485e", 1);
}

// ---------- quầy (vẽ sau Mira để che chân) ----------
export function drawCounter(g, owned = []) {
  R(g, 0, COUNTER_Y + 12, 300, QH - COUNTER_Y - 12, "#fff6ea");
  for (let x = 4; x < 300; x += 24) { R(g, x, COUNTER_Y + 18, 18, QH - COUNTER_Y - 24, "#ffd6e2"); R(g, x, COUNTER_Y + 18, 18, 2, "#ffc2d1"); }
  if (owned.includes("case")) drawCase(g);
  R(g, 0, QH - 6, 300, 6, "#e6c9a8");
  R(g, 298, COUNTER_Y, 4, QH - COUNTER_Y, "#8f5f3c");
  R(g, 0, COUNTER_Y, 302, 12, "#e9c8a0"); R(g, 0, COUNTER_Y, 302, 2, "#fff0dc"); R(g, 0, COUNTER_Y + 10, 302, 2, "#b07a50");
}

// tủ kính bánh lắp ở mặt trước quầy (Mốc 2): trái croissant, phải bánh kem dâu, giá dán dưới
function drawCase(g) {
  const x = 98, y = 188, w = 108, h = 50;
  R(g, x - 3, y - 3, w + 6, h + 6, "#8f5f3c"); R(g, x - 3, y - 3, w + 6, 2, "#b07a50");
  R(g, x, y, w, h, "#dff4fb");
  R(g, x + w / 2 - 1, y, 2, h, "#8f5f3c");                            // vách giữa
  for (const [cx, id] of [[x + w / 4, "croissant"], [x + (3 * w) / 4, "cake"]]) {   // giá dán trên kính (dưới thì vướng dòng gợi ý)
    const p = String(DRINKS[id].price), tw = pixWidth(p, 2);
    R(g, cx - (tw >> 1) - 4, y + 3, tw + 8, 13, "#fff6ea"); R(g, cx - (tw >> 1) - 4, y + 3, tw + 8, 1, "#ff8fab");
    pixText(g, p, cx - (tw >> 1), y + 5, "#e0485e", 2);
  }
  for (const i of [0, 1]) pastryIcon(g, "croissant", x + 1 + i * 26, y + 20);
  for (const i of [0, 1]) pastryIcon(g, "cake", x + w / 2 + 2 + i * 26, y + 20);
  g.globalAlpha = 0.5; R(g, x + 3, y + 18, 2, 26, "#ffffff"); R(g, x + w / 2 + 4, y + 18, 2, 26, "#ffffff"); g.globalAlpha = 1;   // ánh kính
}

// ---------- đồ trên quầy ----------
// now: mili giây, để máy pha có hơi nước khi đang rót; pour = { part, until } hoặc null
export function drawStations(g, now, pour, hl, owned = []) {
  const Y = COUNTER_Y;
  // thùng rác
  R(g, 4, Y - 22, 20, 22, "#9aa4b8"); R(g, 2, Y - 25, 24, 4, "#7a8498"); R(g, 11, Y - 28, 6, 3, "#7a8498");
  for (const x of [8, 13, 18]) R(g, x, Y - 18, 2, 14, "#7a8498");
  // cốc sứ trống và chồng ly nhựa trống
  emptyMug(g, 128, Y - 28);
  emptyIced(g, 154, Y - 34); emptyIced(g, 154, Y - 31); emptyIced(g, 154, Y - 28);
  // máy pha espresso hồng
  R(g, 186, Y - 58, 48, 10, "#e0708f"); R(g, 188, Y - 60, 44, 2, "#ff9fb8");
  R(g, 188, Y - 48, 44, 34, "#ff8fab"); R(g, 190, Y - 46, 4, 30, "#ffc2d1");
  R(g, 200, Y - 42, 20, 10, "#fff6ea"); R(g, 202, Y - 40, 7, 6, "#5a3a4a"); R(g, 211, Y - 40, 7, 6, "#5a3a4a");   // mặt đồng hồ áp suất
  R(g, 204, Y - 14, 12, 4, "#5a3a4a"); R(g, 207, Y - 10, 6, 3, "#3a2a2a");                                     // vòi
  R(g, 222, Y - 16, 12, 3, "#5a3a4a"); R(g, 230, Y - 22, 3, 8, "#5a3a4a");                                    // tay cầm
  R(g, 192, Y - 4, 36, 4, "#9aa4b8"); R(g, 190, Y - 2, 40, 2, "#7a8498");                                     // khay hứng
  if (pour && pour.part === "shot") {
    R(g, 209, Y - 7, 2, 5, "#5a3428");
    const p = Math.floor(now / 160) % 3; R(g, 196 + p * 2, Y - 66 - p, 3, 3, "#ffffff"); R(g, 216 - p, Y - 70 + p, 3, 3, "#ffffff");
  }
  // bình sữa
  R(g, 242, Y - 26, 18, 26, "#ffffff"); R(g, 244, Y - 30, 14, 4, "#ffffff"); R(g, 246, Y - 34, 10, 4, "#4f8fd8");
  R(g, 244, Y - 18, 14, 8, "#bfe0ff"); R(g, 248, Y - 16, 6, 4, "#ffffff"); R(g, 242, Y - 1, 18, 1, "#e6d6c6");
  if (pour && pour.part === "milk") { const p = Math.floor(now / 120) % 2; R(g, 250, Y - 40 - p * 2, 2, 2, "#ffffff"); }
  // xô đá
  R(g, 268, Y - 16, 26, 16, "#c4ccd8"); R(g, 266, Y - 18, 30, 3, "#9aa4b8"); R(g, 270, Y - 12, 22, 2, "#dde3ec");
  for (const [dx, dy] of [[4, -22], [10, -24], [16, -21], [21, -23]]) { R(g, 266 + dx, Y + dy, 5, 5, "#e9fbff"); R(g, 266 + dx, Y + dy, 5, 1, "#ffffff"); }
  if (pour && pour.part === "ice") { const p = Math.floor(now / 100) % 2; R(g, 276 + p * 4, Y - 30, 4, 4, "#e9fbff"); }
  // kệ nhỏ trên tường: hộp trà xanh lá, hộp cacao nâu (Mốc 2, chỉ hiện khi đã mở món)
  const hasTea = owned.includes("milktea"), hasCocoa = owned.includes("choco");
  if (hasTea || hasCocoa) {
    R(g, 236, 130, 64, 4, "#8f5f3c"); R(g, 236, 134, 64, 1, "#6e4630");
    R(g, 240, 135, 2, 4, "#6e4630"); R(g, 294, 135, 2, 4, "#6e4630");
  }
  if (hasTea) {
    const tx = 242, ty = 106;
    R(g, tx, ty + 4, 20, 20, "#5a3a4a"); R(g, tx + 1, ty + 5, 18, 18, "#6fc28f"); R(g, tx + 2, ty + 6, 3, 16, "#9be0b2");
    R(g, tx - 1, ty, 22, 5, "#5a3a4a"); R(g, tx, ty + 1, 20, 3, "#3f9a6a");
    R(g, tx + 7, ty + 9, 6, 9, "#fff6ea"); R(g, tx + 9, ty + 10, 2, 7, "#3f9a6a"); R(g, tx + 8, ty + 12, 4, 3, "#3f9a6a");   // lá trà
    if (pour && pour.part === "tea") { const p = Math.floor(now / 120) % 2; R(g, tx + 9, ty - 6 - p * 2, 3, 3, "#9be0b2"); }
  }
  if (hasCocoa) {
    const cx = 274, cy = 106;
    R(g, cx, cy + 4, 20, 20, "#5a3a4a"); R(g, cx + 1, cy + 5, 18, 18, "#a8684a"); R(g, cx + 2, cy + 6, 3, 16, "#c98d6e");
    R(g, cx - 1, cy, 22, 5, "#5a3a4a"); R(g, cx, cy + 1, 20, 3, "#ff8fab");
    R(g, cx + 6, cy + 10, 8, 8, "#fff6ea"); R(g, cx + 7, cy + 11, 6, 6, "#6e3a26"); R(g, cx + 9, cy + 13, 2, 2, "#a8684a");   // hạt cacao
    if (pour && pour.part === "cocoa") { const p = Math.floor(now / 120) % 2; R(g, cx + 9, cy - 6 - p * 2, 3, 3, "#c98d6e"); }
  }
  // khay đặt ly đang pha
  R(g, CUP_SPOT.x - 4, Y - 4, 36, 4, "#b07a50"); R(g, CUP_SPOT.x - 4, Y - 4, 36, 1, "#d7a67a");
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
