// Bản đồ Port Lumi nhìn từ trên, chia khu (Clair chốt 06/12/2026).
// - Bản đồ ĐI KÈM biển chỉ đường: trên phố vẫn đi bộ qua biển MAPLE LN / PORT LUMI như cũ,
//   nút Map chỉ là đường tắt để nhảy thẳng tới khu khác.
// - 6 khu theo tờ tham khảo `tham-khao/canh/1-ban-do.png`: Main Street, Maple Lane mở; Vintage Market, Neon Y2K,
//   Glass Office, Boho Beach khoá (mây + ổ khoá), để dành cho Đợt 3.
// - Vẽ lại bằng code theo thiet-ke/luat-ve-chung.md (viền theo màu vật, sáng trên trái), không dùng ảnh AI.
// Bảng tên khu là nút HTML đặt đè lên hình (index.html), ở đây chỉ trả toạ độ.
import { R, P, E, box, ball, heart, put, ramp } from "./ve.js";
import { artOf } from "./ban-ve.js";
import { K as NEW_K, drawMapNew } from "./ban-do-moi.js";

export const MW = 300, MH = 200;   // cỡ bản đồ (điểm ảnh), tỉ lệ 3:2 như tờ tham khảo

// box: vùng chạm [x0, y0, x1, y1]; plate: tâm bảng tên; pin: chỗ ghim "Lina ở đây"; place: chỗ đứng trong game
export const ZONES = [
  { id: "main", name: "Main Street", open: true, place: "street", box: [78, 98, 200, 150], plate: [138, 155], pin: [96, 99] },
  { id: "maple", name: "Maple Lane", open: true, place: "lane", box: [80, 20, 200, 84], plate: [139, 89], pin: [107, 36] },
  { id: "vintage", lv: 2, name: "Vintage Market", open: false, place: "vmarket", box: [6, 26, 66, 82], plate: [41, 89], pin: [30, 34] },   // phiên 3.4
  { id: "neon", lv: 5, name: "Neon Y2K", open: false, place: "neon", box: [212, 32, 274, 82], plate: [243, 89], pin: [246, 52] },   // phiên 3.7a
  { id: "glass", lv: 4, name: "Glass Office", open: false, place: "goffice", box: [6, 98, 66, 146], plate: [38, 141], pin: [46, 124] },   // phiên 3.6a
  { id: "boho", lv: 3, name: "Boho Beach", open: false, place: "bbeach", box: [212, 98, 278, 162], plate: [245, 166], pin: [226, 130] },   // phiên 3.5a (ghim trên bãi cát, không đè bảng Neon Y2K)
  // phiên 3.3b (Clair 06/12): tiệm giày cạnh khu Glass Office, mở cùng khu (cấp 4); salon cạnh khu Neon Y2K, mở cùng khu (cấp 5).
  // Chạm trên bản đồ là vào thẳng trong tiệm (chưa có phố riêng). Tên tiệm Clair có thể đổi sau.
  { id: "sparkle", lv: 4, name: "Lumi Sparkle", open: false, place: "shoeshop", shop: true, box: [34, 148, 64, 174], plate: [28, 180], pin: [44, 152] },
  { id: "curl", lv: 5, name: "Lumi Curl", open: false, place: "salon", shop: true, box: [212, 2, 240, 30], plate: [255, 32], pin: [222, 8] },
  // phiên 3.8: Port Lumi Fashion Week, toà mái vòm trên bến nổi cạnh cầu tàu (cấp 6)
  { id: "week", lv: 6, name: "Fashion Week", open: false, place: "fweek", box: [172, 166, 216, 198], plate: [194, 194], pin: [200, 172] },
];
// khu 4 style mở theo cấp Lina (song/mang.js, ZONE_LEVEL); lv = cấp hiện tại
export const zoneOpen = (z, lv = 1) => z.open || (z.lv != null && lv >= z.lv);
export const zoneOf = (place) => ZONES.find((z) => z.place === place) || null;
export function zoneAt(x, y) {
  return ZONES.find((z) => x >= z.box[0] && x <= z.box[2] && y >= z.box[1] && y <= z.box[3]) || null;
}

// ---------- chung ----------
function canvas(w, h) {
  if (typeof document !== "undefined") { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  return new OffscreenCanvas(w, h);
}
// vẽ vật có viền tại (x, y)
function at(g, x, y, w, h, fn, opts) { g.save(); g.translate(x, y); put(g, w, h, fn, opts); g.restore(); }
// số giả ngẫu nhiên cố định, để cỏ hoa không nhảy mỗi lần vẽ
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

const GRASS = { spring: "#a9dd8c", summer: "#98d27c", autumn: "#c8d48a", winter: "#eef3f8" };
const SEA = "#78cdeb", SAND = "#f5dca6";
// bờ biển: biển ở bên phải (x > rc(y)) và dưới cùng (y > bc(x)); bãi cát Boho ở góc dưới phải
const rc = (y) => Math.round(281 + 4 * Math.sin(y / 11) + (y > 150 ? -(y - 150) * 0.6 : 0));
const bc = (x) => Math.round(176 + 3 * Math.sin(x / 9) + (x > 230 ? -(x - 230) * 0.15 : 0));
const isSea = (x, y) => x > rc(y) || y > bc(x);

// ---------- cây ----------
function tree(g, cx, cy, se, pink) {
  const leaf = se === "autumn" ? (pink ? "#f2a65a" : "#e8c35c") : se === "winter" ? "#7fae8a" : pink && se === "spring" ? "#ffb6cc" : "#6fc06a";
  const lr = ramp(leaf), tr = ramp("#a8744e");
  at(g, cx - 6, cy - 7, 13, 14, (t) => {
    R(t, 5, 9, 3, 5, tr.b); R(t, 7, 9, 1, 5, tr.d);
    ball(t, 6, 5.5, 6, 5.5, lr);
    if (se === "winter") { E(t, 5.5, 2.5, 4, 2, "#ffffff"); }
    else if (pink && se === "spring") { P(t, 3, 6, "#ffe3ec"); P(t, 8, 4, "#ffe3ec"); P(t, 9, 8, lr.d); }
  });
}
function palm(g, x, y) {
  const lr = ramp("#5fbf6a"), tr = ramp("#c9925e");
  at(g, x - 7, y - 14, 15, 16, (t) => {
    for (let i = 0; i < 10; i++) R(t, 7 + (i > 5 ? 1 : 0), 5 + i, 2, 1, i % 2 ? tr.d : tr.b);
    R(t, 1, 3, 6, 2, lr.b); R(t, 9, 3, 6, 2, lr.b); R(t, 4, 0, 4, 2, lr.l); R(t, 8, 1, 4, 2, lr.b);
    R(t, 0, 5, 2, 2, lr.d); R(t, 13, 5, 2, 2, lr.d); P(t, 7, 4, "#8a5a3c");
  });
}
function bush(g, x, y, se) {
  const r = ramp(se === "winter" ? "#8db99a" : "#7fcf78");
  at(g, x, y, 8, 5, (t) => { ball(t, 4, 2.5, 4, 2.5, r); if (se !== "winter") { P(t, 2, 1, "#ff9fb8"); P(t, 5, 2, "#fff6ea"); } else R(t, 2, 0, 4, 1, "#ffffff"); });
}

// ---------- đường ----------
function road(g, x, y, w, h) {
  R(g, x, y, w, h, "#f4e5c8");
  for (let j = y + 1; j < y + h - 1; j += 3) for (let i = x + ((j - y) % 6 ? 1 : 3); i < x + w - 1; i += 5) R(g, i, j, 2, 1, "#e6d1ac");
}
function roadEdges(g, rects) {
  // viền đường 1 điểm màu be đậm, chỉ ở chỗ giáp cỏ
  const inside = (x, y) => rects.some(([a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h);
  g.fillStyle = "#d9bf96";
  for (const [a, b, w, h] of rects) {
    for (let x = a; x < a + w; x++) { if (!inside(x, b - 1)) g.fillRect(x, b, 1, 1); if (!inside(x, b + h)) g.fillRect(x, b + h - 1, 1, 1); }
    for (let y = b; y < b + h; y++) { if (!inside(a - 1, y)) g.fillRect(a, y, 1, 1); if (!inside(a + w, y)) g.fillRect(a + w - 1, y, 1, 1); }
  }
}
function lamppost(g, x, y) {
  at(g, x, y, 3, 9, (t) => { R(t, 1, 3, 1, 6, "#5a4a6a"); R(t, 0, 0, 3, 3, "#ffe7a6"); P(t, 0, 0, "#fff6ea"); });
}

// ---------- nhà nhìn chéo từ trên: mái + mặt tiền ----------
function wallBrick(t, x, y, w, h, c) {
  const r = ramp(c); box(t, x, y, w, h, r);
  for (let j = y + 2; j < y + h - 1; j += 3) for (let i = x + 1 + ((j - y) % 2 ? 0 : 2); i < x + w - 2; i += 4) R(t, i, j, 2, 1, r.d);
}
function window_(t, x, y, w = 4, h = 4, frame = "#fff6ea", flowers) {
  R(t, x - 1, y - 1, w + 2, h + 2, frame); R(t, x, y, w, h, "#9fd8f0"); P(t, x, y, "#e8f8ff");
  if (flowers) { R(t, x - 1, y + h + 1, w + 2, 1, "#8f5f3c"); P(t, x, y + h, flowers); P(t, x + w - 1, y + h, flowers); }
}
function awning(t, x, y, w, a, b) {
  for (let i = 0; i < w; i++) R(t, x + i, y, 1, 3, Math.floor(i / 2) % 2 ? b : a);
  for (let i = 0; i < w; i += 2) P(t, x + i, y + 3, Math.floor(i / 2) % 2 ? b : a);
}

function apartment(g, x, y) {          // nhà Lina: gạch đào, 3 tầng, cửa xanh
  at(g, x, y, 26, 44, (t) => {
    const rf = ramp("#d98a86"); R(t, 1, 0, 24, 4, rf.b); R(t, 1, 0, 24, 1, rf.l); R(t, 0, 3, 26, 2, rf.d);
    R(t, 20, -3, 3, 4, "#b46a62");
    wallBrick(t, 1, 5, 24, 39, "#f2a898");
    for (const yy of [9, 19]) { window_(t, 5, yy, 4, 4, "#fff6ea", "#ff8fab"); window_(t, 17, yy, 4, 4, "#fff6ea", "#ffd86b"); }
    window_(t, 4, 30, 4, 4); window_(t, 18, 30, 4, 4);
    const d = ramp("#3aa3b0"); R(t, 10, 32, 6, 12, d.b); R(t, 10, 32, 6, 2, "#9fd8f0"); R(t, 15, 33, 1, 11, d.d); P(t, 14, 38, "#ffd86b");
    R(t, 8, 43, 10, 1, "#efe0d0");
  });
}
function boutique(g, x, y) {          // Lumi Boutique: bạc hà, mái hiên sọc hồng trắng, nơ
  at(g, x, y, 26, 34, (t) => {
    const w = ramp("#9fe0cf"); R(t, 0, 0, 26, 3, "#6cc2b0"); R(t, 0, 0, 26, 1, "#b8eee0");
    box(t, 1, 3, 24, 31, w); for (let i = 3; i < 24; i += 3) R(t, 1 + i, 4, 1, 29, w.d);
    R(t, 9, 5, 8, 4, "#fff6ea"); R(t, 11, 6, 2, 2, "#ff8fab"); R(t, 14, 6, 2, 2, "#ff8fab"); P(t, 13, 7, "#e0708f");
    awning(t, 1, 11, 24, "#ff9fb8", "#fff6ea");
    R(t, 3, 16, 11, 11, "#f8dde6"); R(t, 3, 16, 11, 1, "#fff6ea");
    R(t, 5, 19, 3, 7, "#ff8fab"); P(t, 6, 18, "#f6cdb2"); R(t, 10, 19, 3, 7, "#c9b6ff"); P(t, 11, 18, "#f6cdb2");
    R(t, 16, 17, 7, 17, "#cdeef6"); R(t, 19, 17, 1, 17, "#8fc9c0"); P(t, 18, 25, "#ffd86b"); P(t, 20, 25, "#ffd86b");
  });
}
function cafe(g, x, y) {          // Lumis Café: vàng bơ, bảng xanh navy có tách
  at(g, x, y, 26, 34, (t) => {
    R(t, 0, 0, 26, 3, "#e3b34e"); R(t, 0, 0, 26, 1, "#ffe7a6"); R(t, 20, -3, 3, 4, "#a8744e");
    const w = ramp("#ffe08a"); box(t, 1, 3, 24, 31, w); for (let j = 6; j < 33; j += 3) R(t, 2, j, 22, 1, w.d);
    R(t, 6, 5, 14, 6, "#33416f"); R(t, 11, 7, 4, 3, "#fff6ea"); P(t, 15, 8, "#fff6ea"); P(t, 12, 6, "#c9d2f0");
    awning(t, 1, 12, 24, "#ffd86b", "#fff6ea");
    R(t, 3, 17, 12, 9, "#bfe3f5"); R(t, 4, 22, 10, 1, "#c98d5e"); P(t, 5, 21, "#ff8fab"); P(t, 8, 21, "#fff6ea"); P(t, 11, 21, "#e0708f");
    const d = ramp("#b07a50"); R(t, 17, 18, 6, 16, d.b); R(t, 18, 19, 4, 4, "#bfe3f5"); P(t, 21, 26, "#ffd86b");
  });
}
function sparkleShop(g, x, y) {          // Lumi Sparkle (cạnh Glass Office): tím nhạt, mái hiên tím + bạc hà, bảng sao, giày trong tủ kính
  at(g, x, y, 24, 26, (t) => {
    R(t, 0, 0, 24, 3, "#8f7ad8"); R(t, 0, 0, 24, 1, "#c9b6ff");
    const w = ramp("#d9ccf5"); box(t, 1, 3, 22, 23, w);
    R(t, 5, 4, 14, 4, "#6f5bc4"); P(t, 7, 5, "#ffd86b"); P(t, 16, 5, "#ffd86b"); R(t, 10, 5, 4, 2, "#fff6ea");
    awning(t, 1, 9, 22, "#b9a3f2", "#bff0e4");
    R(t, 3, 14, 10, 8, "#f1ecff"); R(t, 4, 19, 3, 2, "#ff8fab"); R(t, 8, 18, 1, 3, "#8a5a3c"); R(t, 8, 20, 3, 1, "#8a5a3c");
    const d = ramp("#7f66d0"); R(t, 15, 14, 6, 12, d.b); R(t, 16, 15, 4, 4, "#d7ecfa"); P(t, 19, 20, "#ffd86b");
  });
}
function curlShop(g, x, y) {          // Lumi Curl (cạnh Neon Y2K): hồng sọc, mái hiên hồng kem, cột xoay sọc, gương vòm
  at(g, x, y, 24, 26, (t) => {
    R(t, 0, 0, 24, 3, "#e0708f"); R(t, 0, 0, 24, 1, "#ffb3c6");
    const w = ramp("#ffd3df"); box(t, 1, 3, 22, 23, w); for (let i = 2; i < 22; i += 4) R(t, 1 + i, 4, 2, 21, w.l);
    R(t, 5, 4, 14, 4, "#fff6ea"); R(t, 8, 5, 8, 1, "#e8607e"); R(t, 8, 6, 5, 1, "#e8607e");
    awning(t, 1, 9, 22, "#ff9fb8", "#fff6ea");
    R(t, 3, 14, 9, 8, "#fff1f5"); R(t, 5, 15, 4, 5, "#e9b949"); R(t, 6, 16, 2, 3, "#dff3fb");
    for (let j = 14; j < 24; j++) P(t, 13, j, j % 3 ? "#fff6ea" : "#ff8fab");
    const d = ramp("#ff9fb8"); R(t, 15, 14, 6, 12, d.b); R(t, 16, 15, 4, 4, "#d7ecfa"); P(t, 19, 20, "#ffd86b");
  });
}
function fwDome(g, x, y) {          // Fashion Week: bến gỗ nổi, toà kem viền vàng, mái vòm kính, cờ hồng
  at(g, x, y, 40, 24, (t) => {
    const dk = ramp("#c98d5e"); R(t, 0, 19, 40, 5, dk.b); for (let i = 2; i < 40; i += 4) R(t, i, 19, 1, 5, dk.d); R(t, 0, 19, 40, 1, dk.l);
    E(t, 20, 9, 11, 7, "#d9a441"); E(t, 20, 9, 10, 6, "#bfe8ff"); E(t, 17, 7, 4, 2, "#e8f8ff"); R(t, 19, 1, 2, 3, "#d9a441");
    const w = ramp("#fff6ea"); box(t, 6, 9, 28, 10, w); R(t, 6, 9, 28, 2, "#ffd86b");
    R(t, 17, 12, 6, 7, "#ffd86b"); R(t, 18, 13, 4, 6, "#fff1d8");
    for (const px of [8, 12, 26, 30]) R(t, px, 13, 2, 3, "#fde6f0");
    for (const px of [2, 37]) { R(t, px, 6, 1, 13, "#d9a441"); R(t, px + 1, 6, 3, 3, "#ff8fab"); }
  });
}
function park(g, x, y, se) {          // góc công viên: cây hoa, hàng rào trắng, ghế
  tree(g, x + 22, y + 12, se, true); bush(g, x + 2, y + 30, se);
  at(g, x + 4, y + 34, 24, 4, (t) => { R(t, 0, 1, 24, 1, "#fff6ea"); for (let i = 0; i < 24; i += 3) R(t, i, 0, 1, 4, "#fff6ea"); });
  at(g, x + 10, y + 26, 10, 5, (t) => { const w = ramp("#c98d5e"); R(t, 0, 0, 10, 2, w.l); R(t, 0, 2, 10, 1, w.b); R(t, 1, 3, 1, 2, w.d); R(t, 8, 3, 1, 2, w.d); });
  lamppost(g, x + 1, y + 22);
}

function mapleHouse(g, x, y, bought) {          // Maple House: mái tím, tường kem; chưa mua thì cắm bảng FOR SALE
  at(g, x, y, 30, 34, (t) => {
    const rf = ramp("#a993e6");
    for (let j = 0; j < 12; j++) R(t, 15 - j - 3, j, 2 * j + 6, 1, j < 2 ? rf.l : j > 9 ? rf.d : rf.b);
    R(t, 22, -2, 3, 6, "#c9a4a0");
    const w = ramp(bought ? "#ffd6e2" : "#efe6ff"); box(t, 2, 12, 26, 22, w);
    window_(t, 5, 16, 5, 5, "#fff6ea", bought ? "#ff8fab" : null); window_(t, 20, 16, 5, 5, "#fff6ea", bought ? "#ffd86b" : null);
    window_(t, 13, 4, 4, 4);
    const d = ramp("#a993e6"); R(t, 12, 23, 6, 11, d.b); R(t, 17, 23, 1, 11, d.d); P(t, 16, 28, "#ffd86b");
    if (bought) { E(t, 15, 21, 3, 1.5, "#7fcf78"); P(t, 13, 21, "#ff8fab"); P(t, 17, 21, "#ff8fab"); }
  });
  if (!bought) at(g, x + 30, y + 22, 9, 11, (t) => { R(t, 0, 0, 9, 6, "#fff6ea"); R(t, 1, 2, 7, 1, "#e0708f"); R(t, 1, 4, 5, 1, "#e0708f"); R(t, 4, 6, 1, 5, "#8f5f3c"); });
  // vườn: hàng rào trắng, lối đá, xích đu
  at(g, x - 1, y + 34, 32, 4, (t) => { R(t, 0, 1, 11, 1, "#fff6ea"); R(t, 20, 1, 12, 1, "#fff6ea"); for (let i = 0; i < 32; i += 3) if (i < 11 || i > 19) R(t, i, 0, 1, 4, "#fff6ea"); });
  R(g, x + 13, y + 35, 4, 2, "#e9dccb"); R(g, x + 14, y + 39, 3, 2, "#e9dccb");
}
function swing(g, x, y) {
  at(g, x, y, 10, 11, (t) => { const w = ramp("#c98d5e"); R(t, 0, 0, 10, 2, w.b); R(t, 0, 2, 1, 9, w.d); R(t, 9, 2, 1, 9, w.d); R(t, 3, 2, 1, 6, "#efe0d0"); R(t, 6, 2, 1, 6, "#efe0d0"); R(t, 2, 8, 6, 1, "#ff9fb8"); });
}
function lumiHome(g, x, y) {          // Lumi Home: kem, bảng sofa, mái hiên sọc bạc hà
  at(g, x, y, 26, 32, (t) => {
    R(t, 0, 0, 26, 3, "#e8cfa8"); R(t, 0, 0, 26, 1, "#fff1dc");
    const w = ramp("#fff1dc"); box(t, 1, 3, 24, 29, w);
    R(t, 8, 4, 10, 5, "#fff6ea"); R(t, 10, 6, 6, 2, "#4fb7c3"); P(t, 10, 5, "#4fb7c3"); P(t, 15, 5, "#4fb7c3");
    awning(t, 1, 10, 24, "#4fb7c3", "#fff6ea");
    R(t, 3, 15, 10, 9, "#bfe3f5"); R(t, 4, 20, 6, 3, "#ff9fb8"); R(t, 11, 18, 1, 5, "#c98d5e");
    const d = ramp("#b07a50"); R(t, 16, 16, 7, 16, d.b); R(t, 17, 17, 5, 5, "#bfe3f5"); P(t, 21, 24, "#ffd86b");
    R(t, 2, 26, 12, 3, "#7fcf78"); P(t, 4, 26, "#ff8fab"); P(t, 9, 27, "#fff6ea");
  });
}
function runway(g, x, y) {          // Lumi Runway: tím oải hương, bảng có bóng đèn, thảm đỏ, cờ
  at(g, x, y, 36, 42, (t) => {
    const rf = ramp("#9d86e0"); R(t, 1, 2, 34, 6, rf.b); R(t, 1, 2, 34, 1, rf.l); R(t, 0, 7, 36, 2, rf.d);
    R(t, 4, -4, 1, 7, "#8f5f3c"); R(t, 5, -4, 4, 3, "#ff8fab"); R(t, 31, -4, 1, 7, "#8f5f3c"); R(t, 32, -4, 4, 3, "#ff8fab");
    const w = ramp("#c9b6ff"); box(t, 2, 9, 32, 33, w);
    R(t, 8, 11, 20, 10, "#6e57b8"); for (let i = 8; i < 28; i += 2) { P(t, i, 11, "#ffe7a6"); P(t, i, 20, "#ffe7a6"); }
    R(t, 16, 13, 4, 2, "#fff6ea"); R(t, 15, 15, 6, 4, "#fff6ea"); P(t, 17, 13, "#ff9fb8");
    R(t, 13, 25, 10, 17, "#fff1dc"); const d = ramp("#ffc2d1"); R(t, 14, 26, 8, 16, d.b); R(t, 17, 26, 2, 16, d.d);
    R(t, 4, 24, 6, 6, "#bfe3f5"); R(t, 26, 24, 6, 6, "#bfe3f5");
    R(t, 4, 36, 4, 6, "#fff6ea"); R(t, 28, 36, 4, 6, "#fff6ea");
  });
  at(g, x + 14, y + 42, 8, 6, (t) => { const c = ramp("#e05a6a"); R(t, 0, 0, 8, 6, c.b); R(t, 0, 0, 8, 1, c.l); R(t, 7, 0, 1, 6, c.d); });
}

// ---------- khu khoá ----------
function stalls(g, x, y) {          // chợ vintage: sạp mái sọc nâu kem, sọt trái cây
  for (const [sx, sy, a] of [[4, 8, "#c98d5e"], [26, 2, "#e0708f"], [30, 26, "#b07a50"], [6, 30, "#c9a080"]]) {
    at(g, x + sx, y + sy, 22, 16, (t) => {
      awning(t, 0, 0, 22, a, "#fff6ea"); R(t, 1, 4, 1, 12, "#8f5f3c"); R(t, 20, 4, 1, 12, "#8f5f3c");
      const tb = ramp("#c98d5e"); R(t, 1, 10, 20, 5, tb.b); R(t, 1, 10, 20, 1, tb.l);
      for (let i = 3; i < 19; i += 3) P(t, i, 9, i % 2 ? "#ff8fab" : "#ffd86b");
    });
  }
}
function neonShops(g, x, y) {
  at(g, x + 4, y + 10, 26, 30, (t) => {
    const w = ramp("#ffb6d6"); box(t, 0, 4, 26, 26, w); R(t, 0, 0, 26, 4, "#e07aa8");
    heart(t, 9, 8, 3, "#ff5c9a", "#ffe3ec");
    R(t, 3, 18, 9, 7, "#d9c4ff"); R(t, 15, 18, 7, 12, "#9a7ad8");
  });
  at(g, x + 32, y + 4, 24, 36, (t) => {
    const w = ramp("#c9b6ff"); box(t, 0, 6, 24, 30, w); R(t, 0, 2, 24, 4, "#9d86e0"); R(t, 6, 0, 12, 2, "#9d86e0");
    R(t, 9, 9, 1, 1, "#ffd86b"); R(t, 8, 10, 3, 1, "#ffd86b"); R(t, 6, 11, 7, 2, "#ffd86b"); R(t, 7, 13, 5, 1, "#ffd86b"); P(t, 7, 14, "#ffd86b"); P(t, 11, 14, "#ffd86b");
    R(t, 15, 10, 6, 6, "#ffb6d6"); R(t, 3, 22, 8, 8, "#bfe3f5"); R(t, 14, 22, 7, 14, "#ff8fab");
  });
}
function glassTowers(g, x, y) {
  for (const [tx, ty, w, h] of [[4, 2, 22, 44], [28, 12, 22, 34], [10, 34, 40, 14]]) {
    at(g, x + tx, y + ty, w, h, (t) => {
      const r = ramp("#9cc8f0"); box(t, 0, 0, w, h, r);
      for (let j = 2; j < h - 1; j += 4) for (let i = 2; i < w - 2; i += 4) R(t, i, j, 3, 3, (i + j) % 8 ? "#cfe7fb" : "#e8f6ff");
      R(t, 0, 0, w, 2, "#7fa8d8");
    });
  }
}
function beach(g, x, y, w, h) {
  // cát men theo bờ
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = x + i, Y = y + j, dx = (i - w * 0.55) / (w * 0.55), dy = (j - h * 0.6) / (h * 0.62);
    if (dx * dx + dy * dy < 1 && !isSea(X, Y)) { g.fillStyle = (X + Y) % 7 ? SAND : "#ead09a"; g.fillRect(X, Y, 1, 1); }
  }
}
function huts(g, x, y) {
  for (const [hx, hy] of [[12, 6], [34, 2]]) {
    at(g, x + hx, y + hy, 20, 18, (t) => {
      const th = ramp("#d9b26a"); for (let j = 0; j < 8; j++) R(t, 9 - j - 1, j, 2 * j + 4, 1, j % 3 ? th.b : th.d);
      const w = ramp("#e8c99a"); box(t, 2, 8, 16, 10, w); R(t, 8, 11, 4, 7, "#a8744e");
    });
  }
  palm(g, x + 8, y + 20); palm(g, x + 58, y + 18);
  for (const [ux, uy, c] of [[20, 32, "#ff9fb8"], [40, 38, "#ffd86b"]]) {
    at(g, x + ux, y + uy, 12, 10, (t) => { E(t, 6, 2, 6, 2.5, c); R(t, 6, 4, 1, 6, "#8f5f3c"); P(t, 3, 1, "#fff6ea"); });
    at(g, x + ux + 10, y + uy + 6, 8, 3, (t) => R(t, 0, 0, 8, 3, "#fff6ea"));
  }
}
// mây phủ khu khoá + ổ khoá ở giữa
function lockCloud(g, z) {
  const [x0, y0, x1, y1] = z.box;
  const cx = Math.round((x0 + x1) / 2), cy = Math.round((y0 + y1) / 2) - 2;
  at(g, cx - 18, cy - 9, 36, 18, (t) => {
    const r = ramp("#ffffff");
    for (const [a, b, rx, ry] of [[9, 11, 9, 6], [18, 8, 10, 8], [28, 11, 8, 6], [18, 13, 15, 5]]) E(t, a, b, rx, ry, r.b);
    E(t, 15, 6, 5, 3, r.h); R(t, 4, 15, 28, 2, "#f1e9f5");
  });
  at(g, cx - 4, cy - 6, 9, 11, (t) => {
    R(t, 2, 0, 5, 1, "#a99aa8"); R(t, 1, 1, 1, 4, "#a99aa8"); R(t, 7, 1, 1, 4, "#a99aa8");
    const l = ramp("#f0c048"); box(t, 0, 4, 9, 7, l); R(t, 4, 6, 1, 3, "#8f5f3c");
  });
}

// ---------- biển ----------
function drawSea(g, now) {
  const w = ramp(SEA);
  for (let y = 0; y < MH; y++) { const x = rc(y) + 1; if (x < MW) R(g, x, y, MW - x, 1, w.b); }
  for (let x = 0; x < MW; x++) { const y = bc(x) + 1; if (y < MH) R(g, x, y, 1, MH - y, w.b); }
  // bờ đá (khu bãi biển thì là cát)
  for (let y = 0; y < MH; y++) { const x = rc(y); if (y < 150) R(g, x - 1, y, 2, 1, y % 5 ? "#c7a189" : "#a98470"); }
  for (let x = 0; x < MW; x++) { const y = bc(x); if (x < 212) R(g, x, y - 1, 1, 2, x % 5 ? "#c7a189" : "#a98470"); else if (!isSea(x, y - 1)) R(g, x, y - 1, 1, 2, SAND); }
  // sóng trắng
  const k = Math.floor(now / 700) % 2;
  for (const [sx, sy] of [[20, 186], [60, 192], [110, 184], [196, 190], [240, 182], [288, 40], [290, 100], [286, 70], [292, 130], [270, 192]]) {
    if (!isSea(sx, sy)) continue; R(g, sx + k, sy, 4, 1, "#ffffff"); R(g, sx + 1 + k, sy - 1, 2, 1, w.h);
  }
  R(g, 30, 190, 12, 1, w.d); R(g, 150, 195, 14, 1, w.d); R(g, 286, 160, 8, 1, w.d);
}
function pier(g) {
  at(g, 146, 160, 18, 28, (t) => {
    const w = ramp("#c98d5e"); R(t, 3, 0, 12, 28, w.b);
    for (let j = 0; j < 28; j += 3) R(t, 3, j, 12, 1, w.d);
    R(t, 3, 0, 1, 28, w.l);
    for (const j of [6, 16, 26]) { R(t, 1, j, 2, 3, w.dd); R(t, 15, j, 2, 3, w.dd); }
  });
  at(g, 165, 180, 6, 6, (t) => { E(t, 3, 3, 3, 3, "#ffffff"); E(t, 3, 3, 1.5, 1.5, SEA); R(t, 0, 2, 1, 2, "#ff8fab"); R(t, 5, 2, 1, 2, "#ff8fab"); });
}
function boat(g, x, y) {
  at(g, x, y, 16, 15, (t) => {
    R(t, 7, 0, 1, 11, "#8f5f3c"); for (let j = 1; j < 10; j++) R(t, 8, j, Math.round(j * 0.7), 1, "#fff6ea");
    for (let j = 2; j < 9; j++) R(t, 7 - Math.round(j * 0.5), j, Math.round(j * 0.5), 1, "#ffc2d1");
    R(t, 8, 0, 3, 2, "#ff8fab");
    const h = ramp("#fff6ea"); R(t, 1, 11, 14, 2, h.b); R(t, 2, 13, 12, 2, "#ff9fb8");
  });
}
function compass(g, x, y) {
  at(g, x - 9, y - 9, 19, 19, (t) => {
    E(t, 9.5, 9.5, 9.5, 9.5, "#fff6ea"); E(t, 9.5, 9.5, 7.5, 7.5, "#fdeef3");
    R(t, 9, 2, 1, 15, "#e0708f"); R(t, 2, 9, 15, 1, "#e0708f"); R(t, 8, 4, 3, 11, "#ff8fab"); R(t, 4, 8, 11, 3, "#ff8fab");
    R(t, 9, 1, 1, 3, "#5a3a4a"); P(t, 9, 9, "#fff6ea");
  });
}

// ---------- vẽ cả bản đồ ----------
// season: mùa đang chạy; bought: đã mua Maple House chưa; now: thời gian (cho sóng nhấp nháy)
// ver: "new" = bản vẽ lại 07/12 theo tờ 1 bộ mới (song/ban-do-moi.js, khung gấp đôi: canvas cỡ MW·mapRes() × MH·mapRes()),
// "old" = bản cũ bên dưới (giữ nguyên, chọn ở Menu > Hình cảnh)
export const mapRes = (ver = artOf("map")) => ver === "new" ? NEW_K : 1;
export function drawMap(g, season = "spring", bought = false, now = 0, lv = 1, ver = artOf("map")) {
  if (ver === "new") return drawMapNew(g, season, bought, now, lv, zoneOpen, ZONES);
  const se = GRASS[season] ? season : "spring";
  g.imageSmoothingEnabled = false;
  R(g, 0, 0, MW, MH, GRASS[se]);
  const rand = rnd(7);
  // cỏ lấm tấm, hoa nhỏ
  for (let i = 0; i < 260; i++) {
    const x = Math.floor(rand() * MW), y = Math.floor(rand() * MH), f = rand();
    g.fillStyle = se === "winter" ? "#dbe5ef" : f < 0.12 ? "#ff9fb8" : f < 0.2 ? "#fff6ea" : f < 0.24 ? "#ffd86b" : shadeGrass(se);
    g.fillRect(x, y, 1, 1);
  }
  beach(g, 206, 112, 80, 70);
  drawSea(g, now);
  // đường: hai trục dọc, một trục ngang giữa, đường vòng trên và dưới, lối ra cầu tàu
  const roads = [[16, 85, 250, 9], [69, 12, 8, 158], [201, 12, 8, 156], [69, 12, 140, 6], [69, 162, 140, 8], [150, 162, 10, 4]];
  for (const r of roads) road(g, ...r);
  roadEdges(g, roads);
  pier(g);
  // cây (đặt tay, tránh khu và đường)
  const trees = [[12, 12, 1], [30, 10, 0], [52, 14, 1], [90, 6, 0], [120, 4, 1], [150, 6, 0], [180, 5, 1], [276, 10, 0],
    [10, 96, 1], [6, 160, 0], [20, 168, 1], [216, 96, 0], [270, 96, 1], [86, 178, 0], [126, 182, 1], [196, 178, 0], [60, 120, 0]];
  for (const [x, y, p] of trees) if (!isSea(x, y + 6)) tree(g, x, y, se, !!p);
  for (const x of [84, 104, 150, 176]) bush(g, x, 152, se);
  lamppost(g, 64, 76); lamppost(g, 210, 76);
  // khu mở
  apartment(g, 82, 102); boutique(g, 110, 112); cafe(g, 138, 112); park(g, 166, 106, se);
  R(g, 80, 146, 118, 3, "#f6d4d8"); for (let i = 82; i < 196; i += 4) P(g, i, 147, "#ecbcc4");
  swing(g, 81, 64); mapleHouse(g, 92, 36, bought); lumiHome(g, 132, 42); runway(g, 162, 30);

  R(g, 82, 78, 116, 2, "#e9dccb");
  // khu khoá: vẽ hình rồi phủ mây
  // khu khoá: vẽ hình lên lớp riêng rồi đặt mờ đi, phủ mây + ổ khoá
  const lk = canvas(MW, MH), lg = lk.getContext("2d");
  // khu đã mở theo cấp thì vẽ rõ, khu còn khoá vẽ mờ (phố bên trong làm ở phiên 3.4–3.7)
  const art = { vintage: () => stalls, neon: () => neonShops, glass: () => glassTowers, boho: () => huts, sparkle: () => sparkleShop, curl: () => curlShop, week: () => fwDome };
  const at = { vintage: [6, 26], neon: [214, 34], glass: [6, 98], boho: [210, 106], sparkle: [38, 148], curl: [214, 4], week: [174, 168] };
  for (const id in art) { const z = ZONES.find((q) => q.id === id), fn = art[id](); fn(zoneOpen(z, lv) ? g : lg, ...at[id]); }
  lg.globalCompositeOperation = "source-atop"; lg.fillStyle = "rgba(255,250,253,.5)"; lg.fillRect(0, 0, MW, MH);
  g.drawImage(lk, 0, 0);
  for (const z of ZONES) if (!zoneOpen(z, lv)) lockCloud(g, z);
  boat(g, 246, 178); compass(g, 288, 12);
}
function shadeGrass(se) { return se === "autumn" ? "#b5c47a" : se === "summer" ? "#86c46c" : "#95cf7a"; }

// ghim "Lina ở đây": giọt hồng có tim trắng, 11×14
export function drawPin(g) {
  at(g, 0, 0, 11, 14, (t) => {
    const r = ramp("#ff8fab");
    E(t, 5.5, 5, 5.5, 5, r.b); for (let j = 9; j < 14; j++) R(t, 5 - Math.floor((13 - j) / 2), j, 1 + 2 * Math.floor((13 - j) / 2), 1, r.b);
    E(t, 4.5, 4, 3, 2.5, r.l); heart(t, 3, 3, 2, "#ffffff");
  }, { M: 2 });
}
export function mapCanvas(season, bought, now) { const c = canvas(MW, MH); drawMap(c.getContext("2d"), season, bought, now); return c; }
