// Món ăn uống của Lumis Café khi Lina làm khách (5.1) + đồ trong túi (L.3), vẽ lại từ tờ 27 (tham-khao/lo-trinh/27-thuc-don-buff.jpg).
// Mỗi món vẽ ở cỡ thật trong khung 24 × 28 (như game Lumis Café). 7 món quen lấy thẳng hình của game Lumis Café (drinkIcon)
// cho giống hệt lúc Lina đi làm ca; 3 món mới, 4 món mùa, đồ hỏng vẽ ở đây theo luật vẽ chung (put tự viền theo màu vật).
// foodIcon(g, id, x, y) vẽ một món; foodCanvas(id, k) trả canvas phóng to k lần (ô thực đơn, ô túi); bagIconURL() icon túi giấy 16 × 16.
import { drinkIcon } from "../../lumis-cafe/ve-mon.js";
import { R, P, E, ramp, box, ball, put } from "./ve.js";
import { flowerIcon } from "./ve-vuon.js";   // L.7: hoa, gói hạt trong túi
import { flowerOf } from "./vuon.js";

export const FW = 24, FH = 28;
const OLD = ["espresso", "latte", "iced", "choco", "milktea", "croissant", "cake"];
const at = (g, x, y, fn) => { g.save(); g.translate(x, y); fn(); g.restore(); };

// ---------- khuôn chung ----------
// ly nhựa trong thon dần, miệng rộng 16 ở hàng y; layers = [[số hàng, màu gốc], ...] từ trên xuống
function cup(t, x, y, h, layers, top = 2) {
  const shell = ramp("#e8f0fb");
  for (let j = 0; j < h; j++) {
    const k = Math.floor(j / 6), x0 = x + k, w = 16 - 2 * k;
    let col = null, acc = top;
    if (j >= top) for (const [n, c] of layers) { if (j < acc + n) { col = c; break; } acc += n; }
    if (!col) { R(t, x0, y + j, w, 1, shell.b); continue; }
    const r = ramp(col);
    R(t, x0, y + j, w, 1, r.b); R(t, x0, y + j, 2, 1, r.l); R(t, x0 + w - 3, y + j, 3, 1, r.d);
  }
  R(t, x + 1, y + top + 1, 1, 6, "#ffffff");                    // vệt sáng thành ly
  R(t, x, y, 16, 1, shell.h);                                   // vành miệng ly
}
function straw(t, x0, y0, len, c = "#ff8fab") {                 // ống hút nghiêng sang phải
  const r = ramp(c);
  for (let j = 0; j < len; j++) { const sx = x0 + Math.floor(j / 3); R(t, sx, y0 + len - 1 - j, 2, 1, r.b); P(t, sx + 1, y0 + len - 1 - j, r.d); }
}
// cốc sứ có quai, thân rộng 16 cao h, đặt ở (x, y); c = màu cốc
function mug(t, x, y, h, c, liq) {
  const r = ramp(c);
  box(t, x, y, 16, h, r); R(t, x + 1, y + h - 1, 14, 1, r.dd);
  R(t, x + 16, y + 3, 4, 2, r.b); R(t, x + 18, y + 5, 2, 5, r.d); R(t, x + 16, y + 10, 4, 2, r.d);   // quai
  if (liq) { const l = ramp(liq); R(t, x + 1, y, 14, 2, l.b); R(t, x + 1, y, 14, 1, l.d); }
}
const saucer = (t, x, y, c = "#fff6ea") => { const r = ramp(c); R(t, x, y, 24, 2, r.b); R(t, x + 2, y + 2, 20, 1, r.d); R(t, x + 1, y, 22, 1, r.l); };
// kem tươi xoáy trên miệng cốc
function cream(t, cx, y, w = 14) {
  const c = ramp("#fff6ea");
  E(t, cx, y + 4, w / 2, 3, c.b); E(t, cx - 1, y + 1.5, w / 2 - 3, 2.5, c.b); E(t, cx - 2, y + 1, 2, 1, c.h);
  R(t, cx - w / 2 + 1, y + 6, w - 2, 1, c.d);
}
function blossom(t, cx, cy, c = "#ffb3cf") {                    // hoa anh đào 5 cánh
  const r = ramp(c);
  for (const [dx, dy] of [[0, -2], [2, -1], [1, 2], [-1, 2], [-2, -1]]) ball(t, cx + dx, cy + dy, 1.6, 1.6, r, false);
  R(t, cx - 0.5 | 0, cy | 0, 1, 1, "#ffd86b");
}

// ---------- 3 món mới ----------
const DRAW = {
  // Matcha Strawberry Latte: ly đá hai lớp, xanh matcha trên, hồng sữa dâu dưới, bọt kem + dâu trên nắp
  matcha: (t) => {
    cup(t, 4, 10, 18, [[6, "#a8d88a"], [2, "#e8f6d8"], [8, "#ffc2d1"]], 1);
    for (const x of [7, 11, 15]) ball(t, x + 1, 17, 1.5, 1.2, ramp("#e8f6d8"), false);
    straw(t, 14, 0, 11);
    ball(t, 9, 7, 3.5, 3, ramp("#ff6478"));                      // quả dâu
    for (const [x, y] of [[8, 6], [10, 8], [7, 8]]) P(t, x, y, "#ffe7a6");
    R(t, 8, 3, 3, 1, "#5bbf7f"); P(t, 9, 2, "#5bbf7f");
  },
  // Honey Peach Tea: ly trà cam vàng có đá + lát đào
  peach: (t) => {
    cup(t, 4, 10, 18, [[16, "#ffb35a"]], 2);
    for (const [x, y] of [[6, 12], [11, 12]]) { const r = ramp("#fff2d8"); box(t, x, y, 3, 3, r); }
    const p = ramp("#ff8a6a"); E(t, 11, 20, 5, 3.5, p.b); E(t, 11, 19.5, 4, 2.4, ramp("#ffd08a").b); E(t, 10, 19, 2, 1, "#fff0c0");
    straw(t, 13, 0, 12);
  },
  // Macaron Box: hộp hồng mở nắp, 4 bánh macaron tím, vàng, xanh, hồng
  macaron: (t) => {
    const b = ramp("#ff9fb8");
    // nắp mở dựng phía sau, có ngôi sao
    R(t, 4, 6, 16, 8, b.l); R(t, 4, 6, 16, 1, b.h); R(t, 4, 13, 16, 1, b.d);
    const s = ramp("#ffd86b"); R(t, 11, 7, 2, 1, s.l); R(t, 9, 8, 6, 2, s.b); R(t, 10, 10, 4, 1, s.b); P(t, 9, 11, s.d); P(t, 14, 11, s.d);
    // thân hộp
    box(t, 1, 15, 22, 11, b); R(t, 3, 16, 18, 6, ramp("#fff0f4").b);
    const mac = (x, y, c) => { const r = ramp(c); E(t, x + 4, y + 1.5, 4, 1.8, r.b); E(t, x + 3.5, y + 1, 2.5, 1, r.l); R(t, x + 1, y + 3, 7, 1, "#fff6ea"); E(t, x + 4, y + 4.8, 4, 1.6, r.d); P(t, x + 2, y + 1, r.h); };
    mac(2, 15, "#c9b6ff"); mac(12, 15, "#ffd86b"); mac(2, 20, "#a8d88a"); mac(12, 20, "#ffb3cf");
  },
  // ---------- 4 món mùa ----------
  // Sakura Latte (xuân): tách sứ trắng trên đĩa, sữa hồng, bông anh đào trên mặt
  sakura: (t) => {
    saucer(t, 0, 24);
    const c = ramp("#fff6ee");
    E(t, 10, 18, 8, 6, c.b); R(t, 2, 12, 16, 6, c.b); R(t, 2, 12, 2, 8, c.l); E(t, 13, 21, 4, 2, c.d);
    R(t, 18, 14, 3, 2, c.b); R(t, 20, 15, 2, 4, c.d); R(t, 17, 19, 4, 2, c.d);
    const l = ramp("#ffc2d1"); R(t, 3, 12, 14, 2, l.b); R(t, 3, 12, 14, 1, l.d);
    blossom(t, 10, 9);
    blossom(t, 20, 25, "#ffc2d1");
  },
  // Mango Smoothie (hè): ly vàng có miếng xoài trên miệng + ống hút
  mango: (t) => {
    cup(t, 4, 10, 18, [[2, "#fff6ea"], [14, "#ffd86b"]], 1);
    straw(t, 6, 0, 11, "#ff8fab");
    const m = ramp("#ffb030"); box(t, 12, 4, 7, 6, m); R(t, 13, 5, 1, 4, m.l); R(t, 15, 5, 1, 4, m.d); R(t, 17, 5, 1, 4, m.d);
    P(t, 18, 3, "#5bbf7f"); P(t, 19, 2, "#5bbf7f");
  },
  // Pumpkin Spice Latte (thu): cốc nâu cam có kem tươi rắc quế + lá phong trên thân
  pumpkin: (t) => {
    mug(t, 2, 12, 15, "#c98d5e");
    cream(t, 10, 6);
    for (const [x, y] of [[7, 7], [10, 6], [13, 8], [9, 9]]) P(t, x, y, "#c0702e");
    const lf = ramp("#f0a030");   // lá phong 3 thuỳ
    R(t, 9, 15, 3, 2, lf.b); P(t, 10, 14, lf.b); R(t, 6, 17, 9, 2, lf.b); P(t, 6, 16, lf.b); P(t, 14, 16, lf.b); R(t, 8, 19, 5, 2, lf.b); R(t, 10, 21, 1, 2, "#9a5a2e"); P(t, 9, 16, lf.h);
  },
  // Gingerbread Cocoa (đông): cốc nâu kem, kem tươi, bánh người gừng cắm trên, nơ hồng trên thân
  ginger: (t) => {
    mug(t, 2, 12, 15, "#b07a50");
    cream(t, 10, 7);
    const gb = ramp("#d98c38");
    ball(t, 12, 3, 2.5, 2.5, gb); R(t, 10, 5, 5, 5, gb.b); R(t, 8, 6, 9, 2, gb.b); R(t, 10, 5, 1, 5, gb.l);
    P(t, 11, 2, "#5a3a4a"); P(t, 13, 2, "#5a3a4a"); R(t, 11, 7, 3, 1, "#fff6ea");
    const bw = ramp("#ffb3cf"); R(t, 6, 18, 3, 3, bw.b); R(t, 11, 18, 3, 3, bw.b); R(t, 9, 19, 2, 2, bw.d); P(t, 6, 18, bw.h);
  },
  // C3.3 quầy nước ép Coral (tờ 46 "Coconut Drink"): trái dừa xanh bổ nắp, ống hút hồng, dù giấy hồng
  coconut: (t) => {
    const gr = ramp("#7cc25a"), wh = ramp("#fff6ea");
    ball(t, 12, 18, 9, 8, gr); R(t, 5, 22, 3, 1, gr.d); R(t, 15, 24, 4, 1, gr.d);
    E(t, 12, 11, 7, 2, wh.b); R(t, 6, 11, 12, 1, wh.d); E(t, 12, 11, 5, 1, "#f6f0d8");
    straw(t, 13, 1, 10);
    const um = ramp("#ff8fab");   // dù giấy
    for (let j = 0; j < 4; j++) R(t, 3 + j, 3 + j, 9 - j * 2, 1, j % 2 ? um.l : um.b);
    R(t, 7, 3, 1, 9, "#c98d5e"); P(t, 7, 2, um.d);
  },
  // Watermelon Juice (tờ 46): ly đá hồng, lát dưa hấu cắm miệng ly, ống hút
  melon: (t) => {
    cup(t, 4, 9, 18, [[16, "#ff9fb0"]], 2);
    for (const [x, y] of [[8, 16], [12, 20], [10, 23]]) P(t, x, y, "#ffd0d8");
    straw(t, 8, 1, 12, "#ffffff");
    const rd = ramp("#ff6478"), rk = ramp("#5bbf7f");
    for (let j = 0; j < 5; j++) R(t, 14 + j, 4 + j, 7 - j, 1, rd.b);
    for (let j = 0; j < 6; j++) P(t, 20, 3 + j, rk.b); for (let j = 0; j < 6; j++) P(t, 19 - j, 9, rk.d);
    P(t, 16, 6, "#3a2a3a"); P(t, 18, 7, "#3a2a3a");
  },
  // C3.3 phần 3: vòng hoa dại Willow kết (cúc biển + oải hương biển), quà tặng trong túi
  wreath: (t) => {
    const vn = ramp("#7fae5a"), dz = ramp("#fffaf2"), lv = ramp("#b79ae0");
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; P(t, Math.round(12 + Math.cos(a) * 8), Math.round(15 + Math.sin(a) * 8), i % 3 ? vn.b : vn.d); P(t, Math.round(12 + Math.cos(a) * 7), Math.round(15 + Math.sin(a) * 7), vn.l); }
    for (let i = 0; i < 6; i++) {   // cúc biển: 4 cánh trắng + nhuỵ vàng
      const a = i / 6 * Math.PI * 2 + 0.3, x = Math.round(12 + Math.cos(a) * 8), y = Math.round(15 + Math.sin(a) * 8);
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) P(t, x + dx, y + dy, dz.b);
      P(t, x, y, "#ffd86b");
    }
    for (let i = 0; i < 6; i++) {   // oải hương biển xen giữa
      const a = i / 6 * Math.PI * 2 + 0.82, x = Math.round(12 + Math.cos(a) * 8), y = Math.round(15 + Math.sin(a) * 8);
      P(t, x, y, lv.b); P(t, x + 1, y - 1, lv.l); P(t, x - 1, y + 1, lv.d);
    }
    const rb = ramp("#ff9fb8");   // nơ ruy băng dưới vòng
    R(t, 9, 23, 3, 2, rb.b); R(t, 13, 23, 3, 2, rb.b); P(t, 12, 23, rb.d); R(t, 10, 25, 1, 3, rb.d); R(t, 14, 25, 1, 3, rb.d);
  },
  // đồ hỏng (món để quá 3 ngày): lát bánh xám xịt, khói hôi xanh, con ruồi nhỏ
  spoiled: (t) => {
    const c = ramp("#c8c0a8"), s = ramp("#b4a888");
    for (let j = 0; j < 4; j++) R(t, 17 - j * 4, 15 + j, 4 + j * 4, 1, ramp("#a89c80").b);   // mặt bánh dốc (lát hình nêm)
    R(t, 3, 19, 18, 6, c.b); R(t, 3, 21, 18, 1, s.d); R(t, 3, 24, 18, 1, c.d);
    for (const [x, y] of [[6, 20], [11, 22], [16, 20], [8, 23]]) R(t, x, y, 2, 1, "#8aa070");
    E(t, 12, 15, 3, 2, ramp("#9a9a70").b);
    for (const sx of [7, 12]) for (let j = 0; j < 5; j++) P(t, sx + ((j % 4) < 2 ? 0 : 1), 6 + j, "#8ab070");
    R(t, 18, 5, 2, 2, "#5a4a6a"); R(t, 17, 4, 1, 1, "#c9b6ff"); R(t, 20, 4, 1, 1, "#c9b6ff");
  },
};

export function foodIcon(g, id, x, y, now = 0) {
  if (OLD.includes(id)) { drinkIcon(g, id, x, y, now); return; }
  const fn = DRAW[id] || (flowerOf(id) && ((t) => flowerIcon(t, id))); if (!fn) return;
  at(g, x, y, () => put(g, FW, FH, fn, { M: 4 }));
}
// canvas một món phóng k lần (ô thực đơn, ô túi), giữ nét pixel
const CACHE = new Map();
export function foodCanvas(id, k = 2) {
  const key = id + "@" + k; if (CACHE.has(key)) return CACHE.get(key);
  const s = document.createElement("canvas"); s.width = FW + 8; s.height = FH + 8;
  foodIcon(s.getContext("2d"), id, 4, 4);
  const c = document.createElement("canvas"); c.width = (FW + 8) * k; c.height = (FH + 8) * k;
  const g = c.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, c.width, c.height);
  CACHE.set(key, c); return c;
}

// túi giấy mang về có ngôi sao (tờ 27 "Takeaway Bag"): icon nút Túi đồ trên thanh trên, 16 × 16
export function drawBagIcon(g) {
  put(g, 16, 16, (t) => {
    const k = ramp("#e0b07a");
    R(t, 3, 1, 10, 3, k.d); R(t, 3, 1, 10, 1, k.b); for (const x of [5, 8, 11]) P(t, x, 2, k.dd);   // mép gấp
    box(t, 2, 4, 12, 11, k); R(t, 2, 4, 2, 11, k.l);
    const s = ramp("#ffd86b"); R(t, 7, 7, 2, 1, s.l); R(t, 5, 8, 6, 2, s.b); R(t, 6, 10, 4, 1, s.b); P(t, 5, 11, s.d); P(t, 10, 11, s.d);
  }, { M: 2 });
}
export function bagIconURL(s = 4) {
  const a = document.createElement("canvas"); a.width = a.height = 20; const ag = a.getContext("2d"); ag.translate(2, 2); drawBagIcon(ag);
  const c = document.createElement("canvas"); c.width = c.height = 20 * s; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(a, 0, 0, c.width, c.height);
  return c.toDataURL();
}
