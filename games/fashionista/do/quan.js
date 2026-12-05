// Quần (ô "bottom"). Chân váy (Phiên 5) cùng ô nhưng nằm riêng ở chan-vay.js, dùng chung khuôn ở đây.
// Quần yếm, jumpsuit, quần dây đeo của tấm quần nằm ở vay-lien.js (ô "dress", mặc chồng ngoài áo).
import { mask, ellipse, poly, paint, sym, L2, union, legPart, stroke, ink } from "../dang.js";
import { minus } from "../hd.js";
import { area, and, tint, hl, vl } from "./ao.js";
import { tag } from "../the.js";

// ---------- khuôn dựng quần (Phiên 4) ----------
// Toạ độ gốc: cạp thường y71, cạp cao y65; đáy quần y87; gối y104; gấu quần dài y128–131 (giày che phần dưới).
// Mép ngoài hông x26. Mỗi ống vẽ bên trái rồi soi gương: o = mép ngoài, i = mép trong, k = ở gối, h = ở gấu.
export const WAIST = (y) => (y < 68 ? 30.4 : y < 71 ? 29.6 : 28.8);
export function legs({ y0 = 71, crotch = 87, hem = 128, hip = 26, ko = 25.8, ki = 35, ho = 26.2, hi = 34.6 } = {}) {
  const long = hem > 108, p = [[WAIST(y0), y0], [36, y0], [36, crotch]];
  if (long) p.push([ki, 104], [hi, hem], [ho, hem], [ko, 104]); else p.push([hi, hem], [ho, hem]);
  p.push([hip, 82]); if (y0 < 70) p.push([29.2, 72]);
  const pts = long ? [[82, hip], [104, ko], [hem, ho]] : [[82, hip], [hem, ho]];
  const out = (y) => {
    if (y <= 82) return hip + ((WAIST(y0) - hip) * (82 - y)) / (82 - y0);
    for (let k = 1; k < pts.length; k++) if (y <= pts[k][0]) { const a = pts[k - 1], b = pts[k]; return a[1] + ((b[1] - a[1]) * (y - a[0])) / (b[0] - a[0]); }
    return ho;
  };
  return { m: sym(poly(mask(), p)), out, hem, y0, ho, hi };
}
// ống ôm theo chân (slim, skinny): r0 ở hông, r1 ở mắt cá
export function slimLegs(r0 = 5.6, r1 = 4, hem = 128, y0 = 71) {
  const hip = sym(poly(mask(), [[WAIST(y0), y0], [36, y0], [36, 87], [26.8, 87], [y0 < 70 ? 29.2 : 28, 75]]));
  const out = (y) => 31 - r0 + ((r0 - r1) * (y - 80)) / 50 + (y - 80) * -0.016;
  return { m: union(hip, legPart(r0, r1, 0, hem)), out, hem, y0, ho: 30.2 - r1, hi: 30.2 + r1 };
}
// chân váy (skort, quần váy): hình thang từ cạp xuống gấu
const skirtM = (y0 = 71, hem = 92, flare = 6) => poly(mask(), [[29, y0], [43, y0], [43 + flare, hem], [29 - flare, hem]]);
export const rect = (x0, y0, x1, y1) => poly(mask(), [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
// so mép ống: x tính từ mép ngoài ống trái (ống phải soi gương), để vẽ sọc, túi, đường may bám theo ống
const fromOut = (s, fn) => area((x, y) => fn(x > 36 ? 72 - x : x, y, s.out(y)));

// thân quần: cạp (band), khoá (fly), túi chéo (pocket). Trả về mặt nạ đã tô.
function pants(cv, c, s, { lines = [], fly = true, band = true, pocket = true, holes, R = 4 } = {}) {
  const m = holes ? minus(s.m, holes) : s.m, y0 = s.y0, L = [...lines];
  if (band) L.push(...hl(y0 + 2, 26, 46));
  if (fly) L.push(...vl(36, y0 + 3, Math.min(y0 + 13, 85)));
  if (pocket) L.push(...L2([[29, y0 + 3, 2], [30, y0 + 4, 2], [30, y0 + 5, 2], [31, y0 + 6, 2]]));
  paint(cv, m, c, { R, group: "bottom", lines: L });
  return m;
}
// đường gấu gập hai bên
const hemL = (s, up = 2, t = 4) => { const a = []; for (let x = Math.floor(s.ho); x <= 35; x++) a.push(...L2([[x, s.hem - up, t]])); return a; };
// đường ly / nếp dọc giữa ống
const crease = (s, x = 31, y0 = 90, t = 2, step = 1) => { const a = []; for (let y = y0; y < s.hem - 2; y += step) a.push(...L2([[Math.round(x + ((s.out(y) - s.out(y0)) * 0.5)), y, t]])); return a; };
// gấu bo chun (jogger, quần ống bo): một vòng thun ở mắt cá
function gather(cv, c, y1 = 128, h = 4, x0 = 26.6, x1 = 34) {
  const ribs = []; for (let x = Math.ceil(x0); x <= x1; x += 2) for (let y = Math.ceil(y1 - h + 1); y < y1; y++) ribs.push(...L2([[x, y, 2]]));
  paint(cv, sym(rect(x0, y1 - h, x1, y1)), c, { R: 2, group: "cuff", lines: ribs });
}
// túi hộp ngoài đùi (cargo): x = mép trong của túi, nhô ra ngoài ống một chút
export function cargo(cv, c, s, y = 93, h = 9, w = 5, bulge = 0.8) {
  const o = s.out(y) - bulge, m = sym(poly(mask(), [[o, y], [o + w, y], [o + w + 0.2, y + h], [s.out(y + h) - bulge, y + h]]));
  const L = []; for (let x = Math.floor(s.out(y)); x <= s.out(y) + w; x++) L.push(...L2([[x, y + 2, 1]]));
  paint(cv, m, c, { R: 2, group: "pocket", lines: L });
}
export function btns(cv, c, pts, r = 0.8) { const m = mask(); for (const [x, y] of pts) ellipse(m, x, y, r, r); paint(cv, m, c, { R: 1, group: "btn" }); }
// thắt lưng + khoá
export function belt(cv, c, c2, y0 = 71, h = 2.4, bx = 36) {
  const loops = []; for (const x of [30, 33]) loops.push(...L2([[x, y0, 1], [x, y0 + 1, 1]]));
  paint(cv, rect(WAIST(y0) - 0.4, y0 - 0.3, 72 - WAIST(y0) + 0.4, y0 + h), c, { R: 1, group: "belt", lines: loops });
  paint(cv, minus(rect(bx - 1.8, y0 - 0.8, bx + 1.8, y0 + h + 0.5), rect(bx - 0.7, y0 + 0.4, bx + 0.7, y0 + h - 0.6)), c2, { R: 1, group: "buckle" });
}
// dây rút ở cạp
function drawstring(cv, c, y0 = 71, len = 7) {
  const m = stroke(mask(), [35.2, y0 + 1.5], [34.6, y0 + len * 0.5], [34, y0 + len], 0.5, 0.5);
  stroke(m, [36.8, y0 + 1.5], [37.6, y0 + len * 0.5], [38.4, y0 + len], 0.5, 0.5);
  ink(cv, m, c, 2); ink(cv, union(ellipse(mask(), 34, y0 + len + 0.6, 0.6, 0.9), ellipse(mask(), 38.4, y0 + len + 0.6, 0.6, 0.9)), c, 4);
}
// sọc dọc mép ngoài ống (quần thể thao): w = bề rộng, gap = khoảng cách giữa hai sọc
function sideStripe(cv, s, m, c2, { off = 0.4, w = 1.3, two = false, y0 = s.y0 + 4 } = {}) {
  tint(cv, and(m, fromOut(s, (x, y, o) => y > y0 && ((x > o + off && x < o + off + w) || (two && x > o + off + w + 0.9 && x < o + off + w * 2 + 0.9)))), c2, "bottom");
}
// bèo nhún ở gấu: một vòng bèo quanh mỗi ống, mép dưới lượn sóng
function ruffle(cv, c, y, h, xo, xi, group = "ruffle") {
  const m = poly(mask(), [[xo - 0.4, y], [xi + 0.4, y], [xi + 0.9, y + h], [xo - 1.2, y + h]]);
  for (let x = xo - 0.6; x <= xi + 0.6; x += 2.1) ellipse(m, x, y + h, 1.15, 1.1);
  const L = []; for (let x = Math.round(xo) + 1; x <= xi; x += 2) L.push(...L2([[x, Math.round(y + h - 1), 2]]));
  paint(cv, sym(m), c, { R: 2, group, lines: L });
}
// nếp ly của chân váy / quần ống rộng: n đường từ cạp xoè xuống gấu
export function pleatL(n, y0, y1, x0, x1, xb0, xb1, two = true) {
  const a = [];
  for (let k = 0; k <= n; k++) for (let y = y0; y <= y1; y++) {
    const t = (y - y0) / (y1 - y0), x = Math.round(x0 + (x1 - x0) * (k / n) + ((xb0 - x0) + ((xb1 - xb0) - (x1 - x0)) * (k / n)) * t);
    a.push([x, y, 2]); if (two) a.push([x + 1, y, 4]);
  }
  return a;
}
// lỗ rách để lộ da, kèm sợi chỉ ngang
const ripHoles = (pts) => { const m = mask(); for (const [x, y, rx, ry] of pts) ellipse(m, x, y, rx, ry); return sym(m); };
const threads = (cv, holes, c) => ink(cv, and(holes, area((x, y) => Math.floor(y * 1.6) % 2 === 0)), c, 5);
// mảnh vá, viền chỉ sáng
export function patch(cv, m, c, x0, y0, x1, y1) {
  const p = and(m, rect(x0, y0, x1, y1)); tint(cv, p, c, "bottom");
  ink(cv, and(p, area((x, y) => (Math.abs(x - x0) < 0.6 || Math.abs(x - x1) < 0.6 || Math.abs(y - y0) < 0.6 || Math.abs(y - y1) < 0.6) && Math.floor(x + y) % 2 === 0)), c, 5);
}

export const bottom = {
  pleated: {
    name: "Pleated skirt", colors: ["#3d4f86"], tags: tag("common", ["cute"], ["school"], true),
    draw(cv, [c]) {
      const m = poly(mask(), [[29, 71], [43, 71], [51, 98], [21, 98]]);
      const sk = [];
      for (let k = -3; k <= 3; k++) for (let y = 74; y <= 97; y++) {
        const x = Math.round(36 + k * (2.2 + ((y - 72) / 26) * 2));
        sk.push([x, y, 1], k % 2 === 0 ? [x + 1, y, 2] : [x - 1, y, 4]);
      }
      for (let x = 29; x <= 43; x++) sk.push([x, 73, 2]);
      paint(cv, m, c, { R: 4, group: "bottom", lines: sk });
    },
  },
  // ===== Quần short =====
  shorts: {
    name: "Basic shorts", colors: ["#f2d36b"], tags: tag("common", ["casual", "sporty"], ["beach", "picnic"], true),
    draw(cv, [c]) {
      const m = union(sym(poly(mask(), [[28.5, 71], [36, 71], [36, 84], [27, 84]])), legPart(6, 5, 0, 90));
      const jl = []; for (let x = 29; x <= 43; x++) jl.push([x, 73, 2]);
      for (let y = 74; y <= 82; y++) jl.push([36, y, 2]);
      for (let x = 25; x <= 36; x++) jl.push(...L2([[x, 88, 4]]));
      paint(cv, m, c, { R: 4, group: "bottom", lines: jl });
    },
  },
  denimShorts: {
    name: "Denim shorts", colors: ["#8fb3e3"], tags: tag("common", ["casual", "street", "y2k"], ["beach", "concert", "travel"]),
    draw(cv, [c]) {
      const s = legs({ hem: 87, crotch: 82, ho: 25, hi: 34.8 });
      const fray = mask(); for (let x = 25; x < 36; x += 2) ellipse(fray, x + 0.5, 87.2, 0.5, 0.9);
      s.m = minus(s.m, sym(fray));
      const L = []; for (let x = 25; x <= 35; x++) L.push(...L2([[x, 85, x % 2 ? 5 : 4]]));
      pants(cv, c, s, { lines: [...L, ...L2([[34, 76, 2], [34, 78, 2]])] });
    },
  },
  cuffedShorts: {
    name: "Cuffed shorts", colors: ["#4d6fae", "#a9c1e6"], tags: tag("common", ["casual"], ["picnic", "travel", "beach"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 90, crotch: 85, ho: 24.8, hi: 34.8 }), m = pants(cv, c, s);
      tint(cv, and(m, area((x, y) => y > 86.6)), c2, "bottom");
      paint(cv, and(m, area((x, y) => y > 86 && y < 86.9)), c2, { R: 1, group: "bottom", maxTone: 2 });
    },
  },
  hwShorts: {
    name: "High-waist shorts", colors: ["#3a3f5c", "#c9a76a"], tags: tag("common", ["vintage", "cute"], ["date", "picnic"]),
    draw(cv, [c, c2]) {
      const s = legs({ y0: 65, hem: 88, crotch: 83, ho: 25, hi: 34.8 });
      pants(cv, c, s, { fly: false, lines: [...vl(36, 68, 84), ...hemL(s)] });
      btns(cv, c2, [[37.6, 68.5], [37.6, 72], [37.6, 75.5]]);
    },
  },
  buttonShorts: {
    name: "Button shorts", colors: ["#f4ead8", "#b98a5e"], tags: tag("common", ["cute", "vintage"], ["picnic", "date"]),
    draw(cv, [c, c2]) {
      const s = legs({ y0: 67, hem: 89, crotch: 84, ho: 25, hi: 34.8 });
      pants(cv, c, s, { fly: false, pocket: false, lines: [...L2([[33, 70, 2], [33, 71, 2], [33, 72, 2], [33, 73, 2], [33, 74, 2], [33, 75, 2], [33, 76, 2], [33, 77, 2]]), ...hemL(s)] });
      btns(cv, c2, [[34.4, 70.5], [34.4, 74], [37.6, 70.5], [37.6, 74], [34.4, 77.5], [37.6, 77.5]]);
    },
  },
  cargoShorts: {
    name: "Cargo shorts", colors: ["#a8946a"], tags: tag("common", ["casual", "street"], ["travel", "picnic"]),
    draw(cv, [c]) {
      const s = legs({ hem: 93, crotch: 88, ho: 24.6, hi: 34.8 });
      pants(cv, c, s, { lines: hemL(s) });
      cargo(cv, c, s, 80, 8, 5, 1);
    },
  },
  utilityShorts: {
    name: "Utility shorts", colors: ["#3b3d4a", "#9aa0ad"], tags: tag("rare", ["street"], ["concert", "travel"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 89, crotch: 84, ho: 24.8, hi: 34.8 });
      pants(cv, c, s, { lines: hemL(s) });
      cargo(cv, c, s, 78, 7, 4.6, 1);
      const strap = stroke(mask(), [27.4, 73], [26.6, 82], [27.2, 92], 0.7, 0.7);
      paint(cv, strap, c, { R: 1, group: "strap" });
      ink(cv, rect(26.2, 91, 28.2, 93), c2, 4);
    },
  },
  sportShorts: {
    name: "Sport shorts", colors: ["#3d4f86", "#ffffff"], tags: tag("common", ["sporty", "casual"], ["sports", "beach"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 90, crotch: 85, ho: 24.4, hi: 34.8 });
      const m = pants(cv, c, s, { fly: false, pocket: false, lines: hemL(s, 1, 2) });
      sideStripe(cv, s, m, c2, { off: 0.3, w: 1, two: true });
      drawstring(cv, c2, 71, 6);
    },
  },
  trackShorts: {
    name: "Track shorts", colors: ["#2f3f78", "#f4f1ec"], tags: tag("common", ["sporty", "y2k"], ["sports", "beach"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 86, crotch: 81, ho: 24.6, hi: 34.8 });
      s.m = minus(s.m, sym(ellipse(mask(), 24.4, 86.5, 1.6, 4)));
      const m = pants(cv, c, s, { fly: false, pocket: false });
      tint(cv, and(m, fromOut(s, (x, y, o) => y > 84.6 || (y > 81 && x < o + 2.2))), c2, "bottom");
      drawstring(cv, c2, 71, 5);
    },
  },
  pleatedShorts: {
    name: "Pleated shorts", colors: ["#2c2f45"], tags: tag("common", ["cute", "office"], ["school", "date"]),
    draw(cv, [c]) {
      paint(cv, skirtM(71, 90, 5.5), c, { R: 4, group: "bottom", lines: [...hl(73), ...pleatL(6, 74, 89, 29.5, 42.5, 24, 48)] });
    },
  },
  laceShorts: {
    name: "Lace shorts", colors: ["#f6e6d6", "#ffffff"], tags: tag("rare", ["cute", "boho"], ["date", "beach", "picnic"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 86, crotch: 81, ho: 25, hi: 34.8 });
      pants(cv, c, s, { fly: false });
      ruffle(cv, c2, 85, 2.4, 25.2, 34.4, "lace");
    },
  },
  ruffleShorts: {
    name: "Ruffled shorts", colors: ["#ffd3d8", "#fff3f3"], tags: tag("rare", ["cute"], ["date", "party", "picnic"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 84, crotch: 79, ho: 25.4, hi: 34.8 });
      pants(cv, c, s, { fly: false, pocket: false });
      ruffle(cv, c, 82, 3, 25.2, 34.4, "ruf1");
      ruffle(cv, c2, 85.6, 3, 24.6, 34.8, "ruf2");
      btns(cv, c2, [[36, 73.5]], 1);
    },
  },
  // ===== Quần dài =====
  straight: {
    name: "Straight pants", colors: ["#f4ecdc"], tags: tag("common", ["casual", "office"], ["interview", "travel", "picnic"]),
    draw(cv, [c]) {
      const s = legs({ hem: 129 }); pants(cv, c, s, { lines: [...crease(s, 31, 92), ...hemL(s)] });
    },
  },
  slim: {
    name: "Slim pants", colors: ["#45424f"], tags: tag("common", ["office", "casual"], ["interview", "school"]),
    draw(cv, [c]) {
      const s = slimLegs(5.6, 4.1, 128); pants(cv, c, s, { lines: crease(s, 30.8, 90, 2, 2) });
    },
  },
  skinny: {
    name: "Skinny pants", colors: ["#3c3946"], tags: tag("common", ["street", "casual"], ["concert", "party"]),
    draw(cv, [c]) {
      const s = slimLegs(5.3, 3.6, 128);
      pants(cv, c, s, { lines: [...L2([[28, 103, 2], [29, 104, 2], [32, 103, 2], [28, 112, 2], [29, 113, 2], [31, 120, 2], [32, 121, 2]])] });
    },
  },
  wideLeg: {
    name: "Wide-leg pants", colors: ["#4f6ea8"], tags: tag("common", ["vintage", "casual"], ["travel", "date"]),
    draw(cv, [c]) {
      const s = legs({ hem: 131, hip: 25.6, ko: 23.6, ki: 35.4, ho: 21.6, hi: 35.4 });
      pants(cv, c, s, { lines: [...crease(s, 30.5, 90, 2), ...hemL(s, 2)] });
    },
  },
  baggy: {
    name: "Baggy pants", colors: ["#f2ede2"], tags: tag("common", ["street", "y2k"], ["concert", "travel"]),
    draw(cv, [c]) {
      const s = legs({ hem: 130, hip: 24.6, ko: 23, ki: 35.5, ho: 24, hi: 35 });
      pants(cv, c, s, { lines: [...L2([[25, 118, 2], [26, 119, 2], [27, 120, 2], [33, 121, 2], [34, 120, 2], [26, 124, 2], [27, 125, 2], [28, 125, 2], [31, 96, 2], [31, 97, 2], [32, 98, 2]]), ...hemL(s, 2, 2)] });
      cargo(cv, c, s, 95, 8, 4.6, 1.1);
    },
  },
  cargoPants: {
    name: "Cargo pants", colors: ["#9c8b62"], tags: tag("common", ["street", "casual"], ["travel", "concert"]),
    draw(cv, [c]) {
      const s = legs({ hem: 129, hip: 25.4, ko: 24.6, ki: 35.4, ho: 25.4, hi: 34.8 });
      pants(cv, c, s, { lines: [...hemL(s), ...L2([[31, 106, 2], [32, 107, 2], [33, 106, 2]])] });
      cargo(cv, c, s, 92, 10, 5.2, 1.2);
    },
  },
  parachute: {
    name: "Parachute pants", colors: ["#33323d", "#a7abb8"], tags: tag("rare", ["street", "y2k"], ["concert"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 130, hip: 24.8, ko: 23.4, ki: 35.5, ho: 25.4, hi: 34.6 });
      pants(cv, c, s, { lines: [...L2([[26, 98, 2], [27, 99, 2], [28, 99, 2], [33, 112, 2], [32, 113, 2], [26, 116, 2], [27, 117, 2], [28, 117, 2], [30, 126, 1], [31, 126, 1], [32, 126, 1]])] });
      cargo(cv, c, s, 86, 9, 4.4, 1.2);
      const strap = stroke(mask(), [25.2, 76], [23.6, 92], [24.6, 104], 0.6, 0.6);
      paint(cv, strap, c, { R: 1, group: "strap" });
      ink(cv, union(sym(rect(28.6, 127, 30, 129.5)), rect(23.8, 103, 25.4, 105.5)), c2, 4);
    },
  },
  jogger: {
    name: "Jogger pants", colors: ["#56586a", "#ffffff"], tags: tag("common", ["sporty", "casual"], ["sports", "travel"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 125, hip: 25.4, ko: 24.6, ki: 35.4, ho: 26.6, hi: 34 });
      pants(cv, c, s, { fly: false, lines: L2([[27, 100, 2], [28, 101, 2], [29, 101, 2], [27, 112, 2], [28, 113, 2], [33, 108, 2]]) });
      gather(cv, c, 128, 4, 26.8, 33.8);
      drawstring(cv, c2, 71, 6);
    },
  },
  trackPants: {
    name: "Track pants", colors: ["#2c3561", "#f4f1ec"], tags: tag("common", ["sporty", "street", "y2k"], ["sports"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 129, hip: 25.6, ko: 25.2, ki: 35.4, ho: 25.6, hi: 34.6 });
      const m = pants(cv, c, s, { fly: false, pocket: false, lines: hemL(s, 2, 2) });
      sideStripe(cv, s, m, c2, { off: 0.4, w: 0.9, two: true });
      drawstring(cv, c2, 71, 5);
    },
  },
  sweatpants: {
    name: "Sweatpants", colors: ["#c9c8cf", "#ffffff"], tags: tag("common", ["casual", "sporty"], ["sports", "travel"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 125, hip: 24.8, ko: 23.8, ki: 35.5, ho: 25.6, hi: 34.6 });
      pants(cv, c, s, { fly: false, lines: L2([[26, 108, 2], [27, 109, 2], [28, 109, 2], [32, 116, 2], [33, 115, 2], [26, 120, 2], [27, 121, 2]]) });
      gather(cv, c, 128, 4, 26.2, 34.2);
      drawstring(cv, c2, 71, 7);
    },
  },
  jeans: {
    name: "Denim pants", colors: ["#5d84c8"], tags: tag("common", ["casual", "street"], ["picnic", "travel"], true),
    draw(cv, [c]) {
      const m = union(sym(poly(mask(), [[28.5, 71], [36, 71], [36, 86], [27, 86]])), legPart(5.6, 4, 0, 128));
      const jl = [];
      for (let x = 29; x <= 43; x++) jl.push([x, 73, 2]);
      for (let y = 74; y <= 84; y++) jl.push([36, y, 2]);
      jl.push(...L2([[29, 75, 2], [30, 76, 2], [31, 77, 2], [32, 77, 2]]));            // túi
      for (let y = 88; y <= 126; y++) jl.push(...L2([[33, y, y % 4 ? 3 : 2]]));          // đường may
      for (let x = 26; x <= 35; x++) jl.push(...L2([[x, 125, 4]]));                     // gấu gập
      paint(cv, m, c, { R: 4, group: "bottom", lines: jl });
    },
  },
  ripped: {
    name: "Ripped jeans", colors: ["#7ea2d8"], tags: tag("rare", ["street", "y2k"], ["concert", "party"]),
    draw(cv, [c]) {
      const s = legs({ hem: 128, hip: 25.6, ko: 25.4, ki: 35.2, ho: 26, hi: 34.6 });
      const holes = ripHoles([[30.6, 92, 2.4, 1.4], [30.2, 104, 2.8, 1.8], [31.4, 113, 1.6, 1]]);
      pants(cv, c, s, { holes, lines: [...hemL(s), ...L2([[28, 89, 5], [29, 89, 5], [32, 96, 5], [33, 96, 5], [27, 108, 5], [28, 108, 5]])] });
      threads(cv, holes, c);
    },
  },
  // ===== Cạp cao và kiểu đặc biệt =====
  hwPants: {
    name: "High-waist pants", colors: ["#3e3a4c", "#c9a76a"], tags: tag("common", ["vintage", "office"], ["interview", "date"]),
    draw(cv, [c, c2]) {
      const s = legs({ y0: 64, hem: 129, hip: 25.6, ko: 25.4, ki: 35.4, ho: 25.8, hi: 34.8 });
      pants(cv, c, s, { fly: false, lines: [...crease(s, 31, 90), ...vl(36, 68, 84)] });
      btns(cv, c2, [[33.8, 66.5], [33.8, 70], [33.8, 73.5], [38.2, 66.5], [38.2, 70], [38.2, 73.5]]);
    },
  },
  paperbag: {
    name: "Paperbag pants", colors: ["#efdcbf"], tags: tag("rare", ["cute", "office", "vintage"], ["date", "interview"]),
    draw(cv, [c]) {
      const s = legs({ y0: 66, hem: 126, hip: 25.6, ko: 25.4, ki: 35.4, ho: 26.6, hi: 34.4 });
      pants(cv, c, s, { band: false, lines: [...crease(s, 31, 88), ...hemL(s)] });
      const frill = rect(29.6, 62.5, 42.4, 67.5); for (let x = 30; x <= 42; x += 2) ellipse(frill, x, 62.6, 1.1, 1);
      const fl = []; for (let x = 30; x <= 42; x += 2) fl.push([x, 64, 2], [x, 65, 2]);
      paint(cv, frill, c, { R: 2, group: "frill", lines: fl });
      paint(cv, rect(29.2, 67, 42.8, 69.4), c, { R: 1, group: "sash", bias: -0.1 });
      const bow = union(ellipse(mask(), 33.6, 68.2, 2.4, 1.6), ellipse(mask(), 38.4, 68.2, 2.4, 1.6));
      poly(bow, [[35.4, 68.5], [33, 76], [34.8, 75.5]]); poly(bow, [[36.6, 68.5], [39, 76], [37.2, 75.5]]);
      paint(cv, bow, c, { R: 1, group: "bow" }); paint(cv, ellipse(mask(), 36, 68.2, 1.2, 1.3), c, { R: 1, group: "bowK" });
    },
  },
  belted: {
    name: "Belted pants", colors: ["#6b5446", "#3a2a24", "#d9b45a"], tags: tag("common", ["office", "vintage"], ["interview", "travel"]),
    draw(cv, [c, c2, c3]) {
      const s = legs({ y0: 68, hem: 129, hip: 25.6, ko: 25.4, ki: 35.4, ho: 25.8, hi: 34.8 });
      pants(cv, c, s, { band: false, lines: [...crease(s, 31, 90), ...hemL(s)] });
      belt(cv, c2, c3, 68.4);
    },
  },
  tapered: {
    name: "Tapered pants", colors: ["#6d6b75"], tags: tag("common", ["office", "casual"], ["interview", "school"]),
    draw(cv, [c]) {
      const s = legs({ y0: 67, hem: 125, hip: 25.2, ko: 25.4, ki: 35.4, ho: 27, hi: 33.8 });
      pants(cv, c, s, { lines: [...pleatL(1, 70, 82, 32, 33.5, 31.6, 33.1, false).map(([x, y]) => [x, y, 2]), ...L2([[32, 70, 2], [32, 71, 2], [32, 72, 2], [32, 73, 2]]), ...crease(s, 31, 86), ...hemL(s)] });
    },
  },
  culottes: {
    name: "Culottes", colors: ["#2e2f3d"], tags: tag("common", ["office", "elegant"], ["interview", "date"]),
    draw(cv, [c]) {
      const s = legs({ y0: 68, hem: 116, hip: 25, ko: 22.6, ki: 34.8, ho: 21.8, hi: 34.2 });
      pants(cv, c, s, { pocket: false, lines: [...L2(pleatL(2, 74, 115, 30, 33.6, 22.8, 33.4)), ...hemL(s, 1, 2)] });
    },
  },
  palazzo: {
    name: "Palazzo pants", colors: ["#f3eadb"], tags: tag("rare", ["elegant", "boho"], ["wedding", "beach", "party"]),
    draw(cv, [c]) {
      const s = legs({ y0: 65, hem: 131, hip: 24.8, ko: 22, ki: 35.2, ho: 19.8, hi: 34.6 });
      pants(cv, c, s, { pocket: false, fly: false, lines: L2(pleatL(3, 70, 130, 29.6, 34.6, 20.8, 33.8)) });
    },
  },
  harem: {
    name: "Harem pants", colors: ["#f6eee4"], tags: tag("rare", ["boho"], ["beach", "travel"]),
    draw(cv, [c]) {
      const s = legs({ y0: 70, crotch: 98, hem: 123, hip: 24.2, ko: 22.6, ki: 35.8, ho: 26, hi: 34.2 });
      pants(cv, c, s, { fly: false, pocket: false, lines: L2([[26, 108, 2], [27, 109, 2], [28, 110, 2], [26, 115, 2], [27, 116, 2], [33, 112, 2], [34, 111, 2], [31, 90, 2], [32, 91, 2]]) });
      gather(cv, c, 127, 4.4, 26.4, 34.2);
    },
  },
  bloomers: {
    name: "Bloomers", colors: ["#fbf3ea", "#ffffff"], tags: tag("rare", ["cute", "vintage", "fantasy"], ["picnic", "halloween"]),
    draw(cv, [c, c2]) {
      const s = legs({ y0: 70, hem: 88, crotch: 84, hip: 24.2, ho: 23.4, hi: 35 });
      pants(cv, c, s, { fly: false, pocket: false, R: 5, lines: L2([[27, 80, 2], [28, 81, 2], [33, 82, 2], [26, 86, 2], [27, 86, 2], [28, 86, 2], [29, 86, 2], [30, 86, 2], [31, 86, 2], [32, 86, 2], [33, 86, 2], [34, 86, 2]]) });
      ruffle(cv, c2, 87, 2.6, 23.8, 34.8, "lace");
    },
  },
  // ===== Quần váy, phối lớp =====
  skort: {
    name: "Skort", colors: ["#3a3c4f"], tags: tag("common", ["cute", "sporty"], ["school", "sports"]),
    draw(cv, [c]) {
      paint(cv, skirtM(71, 91, 6.5), c, { R: 4, group: "bottom", lines: [...hl(73), ...pleatL(4, 75, 90, 30.5, 41.5, 24, 48, false)] });
    },
  },
  wrapSkort: {
    name: "Wrap skort", colors: ["#3c3e4e", "#d9b45a"], tags: tag("common", ["office", "cute"], ["school", "interview"]),
    draw(cv, [c, c2]) {
      const m = skirtM(71, 91, 4.5), L = [...hl(73)];
      for (let y = 74; y <= 90; y++) L.push([Math.round(39 + (y - 74) * 0.28), y, 1], [Math.round(40 + (y - 74) * 0.28), y, 4]);
      paint(cv, m, c, { R: 4, group: "bottom", lines: L });
      paint(cv, minus(rect(37.6, 75, 40.4, 78), rect(38.4, 75.8, 39.6, 77.2)), c2, { R: 1, group: "buckle" });
    },
  },
  layeredShorts: {
    name: "Layered shorts", colors: ["#3c4a72", "#f6f1e8", "#c9ccd6"], tags: tag("rare", ["y2k", "street"], ["concert", "party"]),
    draw(cv, [c, c2, c3]) {
      ruffle(cv, c2, 84, 3.4, 24.6, 34.8, "lace");
      const s = legs({ hem: 86, crotch: 81, ho: 25, hi: 34.8 });
      pants(cv, c, s, { lines: hemL(s, 1) });
      const ch = stroke(mask(), [30, 74], [34, 82], [41, 75], 0.5, 0.5);
      ink(cv, ch, c3, (x, y) => ((x + y) % 2 ? 4 : 2));
    },
  },
  sideSlit: {
    name: "Side-slit pants", colors: ["#33384f"], tags: tag("rare", ["street", "elegant"], ["party", "concert"]),
    draw(cv, [c]) {
      const s = legs({ hem: 130, hip: 25.4, ko: 24, ki: 35.4, ho: 22.6, hi: 35.2 });
      const slit = sym(poly(mask(), [[21.6, 132], [28.4, 132], [24.4, 106]]));
      pants(cv, c, s, { holes: slit, lines: [...crease(s, 31, 92), ...L2([[24, 112, 1], [24, 113, 1]])] });
    },
  },
  split: {
    name: "Split pants", colors: ["#2f3a66"], tags: tag("common", ["street", "casual"], ["concert", "travel"]),
    draw(cv, [c]) {
      const s = legs({ hem: 130, hip: 25.6, ko: 25, ki: 35.4, ho: 24.4, hi: 35.2 });
      const slit = sym(poly(mask(), [[27.6, 132], [32.8, 132], [30.2, 116]]));
      pants(cv, c, s, { holes: slit, lines: crease(s, 30.4, 90, 2, 2) });
    },
  },
  flare: {
    name: "Flare pants", colors: ["#3a3550"], tags: tag("common", ["vintage", "boho", "y2k"], ["party", "concert"]),
    draw(cv, [c]) {
      const s = legs({ hem: 131, hip: 25.8, ko: 26.4, ki: 34.8, ho: 20.6, hi: 35.4 });
      pants(cv, c, s, { lines: [...L2([[27, 122, 2], [28, 123, 2], [33, 124, 2], [24, 127, 2], [25, 128, 2]]), ...hemL(s, 2, 2)] });
    },
  },
  bootcut: {
    name: "Bootcut pants", colors: ["#353243"], tags: tag("common", ["casual", "vintage"], ["travel", "concert"]),
    draw(cv, [c]) {
      const s = legs({ hem: 130, hip: 25.8, ko: 26, ki: 34.8, ho: 23.6, hi: 35.2 });
      pants(cv, c, s, { lines: [...crease(s, 31, 92, 2, 2), ...hemL(s)] });
    },
  },
  cargoWide: {
    name: "Cargo wide-leg pants", colors: ["#a39370"], tags: tag("common", ["street"], ["travel", "concert"]),
    draw(cv, [c]) {
      const s = legs({ hem: 131, hip: 25, ko: 23, ki: 35.5, ho: 22, hi: 35.3 });
      pants(cv, c, s, { lines: hemL(s, 2) });
      cargo(cv, c, s, 88, 9, 5, 1.2);
      cargo(cv, c, s, 108, 8, 4.4, 1);
    },
  },
  strapShorts: {
    name: "Strap shorts", colors: ["#2a2732", "#3a3542", "#c9ccd6"], tags: tag("super", ["street"], ["concert", "halloween"]),
    draw(cv, [c, c2, c3]) {
      const s = legs({ hem: 83, crotch: 78, ho: 25.6, hi: 34.8 });
      pants(cv, c, s, { pocket: false });
      const g = and(legPart(5.5, 3.6), area((x, y) => y > 94.4 && y < 96.4));
      const st = union(g, sym(stroke(mask(), [27.6, 82], [27.4, 89], [27.6, 95], 0.55, 0.55)), sym(stroke(mask(), [33.6, 82], [33.8, 89], [33.6, 95], 0.55, 0.55)));
      paint(cv, st, c2, { R: 1, group: "strap" });
      paint(cv, rect(28.6, 71, 43.4, 73.2), c2, { R: 1, group: "belt" });
      ink(cv, union(sym(ellipse(mask(), 27.6, 95.4, 0.9, 0.9)), ellipse(mask(), 36, 72, 1, 1.1)), c3, 4);
    },
  },
  bucklePants: {
    name: "Buckle pants", colors: ["#2b2a33", "#3d3b46", "#c9ccd6"], tags: tag("rare", ["street"], ["concert", "halloween"]),
    draw(cv, [c, c2, c3]) {
      const s = legs({ hem: 129, hip: 25.4, ko: 25, ki: 35.4, ho: 25.4, hi: 34.8 });
      const m = pants(cv, c, s, { lines: hemL(s) });
      cargo(cv, c, s, 96, 9, 4.4, 1);
      const st = and(m, area((x, y) => { const xx = x > 36 ? 72 - x : x; return Math.abs(y - (88 + (xx - 26) * 0.2)) < 0.9 || Math.abs(y - (108 + (xx - 26) * 0.2)) < 0.9; }));
      paint(cv, st, c2, { R: 1, group: "strap" });
      ink(cv, sym(union(rect(29.6, 88.6, 31.4, 90.6), rect(29.6, 108.6, 31.4, 110.6))), c3, 4);
    },
  },
  chainPants: {
    name: "Chain pants", colors: ["#2d2b36", "#c9ccd6"], tags: tag("rare", ["street", "y2k"], ["concert", "party"]),
    draw(cv, [c, c2]) {
      const s = legs({ hem: 129, hip: 25.4, ko: 25, ki: 35.4, ho: 25.4, hi: 34.8 });
      pants(cv, c, s, { lines: [...hemL(s), ...crease(s, 31, 92, 2, 2)] });
      const ch = stroke(mask(), [43.4, 74], [47, 86], [45.6, 77], 0.5, 0.5);
      stroke(ch, [43.6, 75], [45.6, 94], [46.2, 80], 0.5, 0.5);
      ink(cv, ch, c2, (x, y) => ((x + y) % 2 ? 4 : 2));
    },
  },
  patchwork: {
    name: "Patchwork pants", colors: ["#4c5064", "#d8b49a", "#2f3140"], tags: tag("super", ["street", "boho"], ["concert", "travel"]),
    draw(cv, [c, c2, c3]) {
      const s = legs({ hem: 130, hip: 25, ko: 24, ki: 35.4, ho: 23.6, hi: 35.2 });
      const m = pants(cv, c, s, { lines: hemL(s) });
      patch(cv, m, c2, 39, 96, 46, 106);
      patch(cv, m, c3, 24, 84, 30, 95);
      patch(cv, m, c3, 41, 114, 47, 122);
      patch(cv, m, c2, 27, 110, 32, 117);
    },
  },
};
