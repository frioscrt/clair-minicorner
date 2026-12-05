// Chân váy (Phiên 5, tấm tham-khao/chan-vay.png), ô "skirt" (tab Skirts). Mặc chân váy thì cởi quần và ngược lại.
// Pleated skirt là đồ khởi đầu. Chân váy có yếm/dây đeo (Suspender skirt,
// Overall skirt) nằm ở vay-lien.js vì mặc chồng ngoài áo như quần yếm.
import { mask, ellipse, poly, paint, L2, union, stroke, ink } from "../dang.js";
import { minus, ramp, dot, W, H } from "../hd.js";
import { area, and, tint, hl, vl } from "./ao.js";
import { WAIST, rect, btns, belt, cargo, patch } from "./quan.js";
import { tag } from "../the.js";

// ---------- khuôn dựng chân váy ----------
// Toạ độ gốc: cạp y71 (cạp cao y65–67), hông x26 ở y82. Gấu: mini ~88, ngắn ~92–96, ngang gối ~104,
// midi ~112–115, maxi ~126 (giày che phần dưới). hw = nửa bề rộng ở gấu (tính từ giữa x36).
// bulge > 0: sườn phồng ra trước rồi mới tới gấu (váy xoè chuông, váy bóng). dip: gấu giữa võng xuống.
const bodyW = (y, y0) => (y <= 82 ? 36 - WAIST(y0) + (10.2 - (36 - WAIST(y0))) * Math.max(0, y - y0) / (82 - y0) : y <= 104 ? 10.2 : 9.6);
export const curve = (hem, hw, hwR = hw, dip = 1.2) => (x) => { const u = (x - 36) / (x < 36 ? hw : hwR); return hem + dip * (1 - Math.min(1, u * u)); };
// gấu lượn sóng (bèo): p = độ dài một sóng, a = độ sâu
export const scal = (base, p = 2.6, a = 1) => (x) => base(x) + a * Math.sqrt(Math.abs(Math.sin((Math.PI * (x - 36)) / p)));
export function shape({ y0 = 71, hem = 92, hw = 13, hwR, top, topR, bulge = 0, dip = 1.2, hemFn, fit = true } = {}) {
  hwR ??= hw; top ??= 36 - WAIST(y0); topR ??= top;
  const hemAt = hemFn || curve(hem, hw, hwR, dip);
  const w = (y, R) => {
    const t0 = R ? topR : top, h = R ? hwR : hw, t = Math.max(0, Math.min(1, (y - y0) / (hem - y0)));
    const v = t0 + (h - t0) * (t + bulge * t * (1 - t));
    return fit ? Math.max(v, bodyW(y, y0) + 0.3) : v;
  };
  const m = area((x, y) => y >= y0 && y <= hemAt(x) && (x < 36 ? 36 - x <= w(y, false) : x - 36 <= w(y, true)));
  return { m, y0, hem, hw, hwR, hemAt, w, out: (y) => 36 - w(y, false) };
}
// nếp dọc theo dáng váy: u = vị trí (-1 mép trái … 0 giữa … 1 mép phải)
export function folds(s, us, { t = 2, hi = 0, a = 3, b = 1, step = 1 } = {}) {
  const L = [];
  for (const u of us) for (let y = s.y0 + a; ; y += step) {
    const x = 36 + u * s.w(y, u > 0); if (y >= s.hemAt(x) - b) break;
    L.push([Math.round(x), Math.round(y), t]); if (hi) L.push([Math.round(x) + 1, Math.round(y), hi]);
  }
  return L;
}
export const spread = (n, k = 0.9) => Array.from({ length: n }, (_, i) => -k + (2 * k * i) / (n - 1));
// đường chỉ sáng chạy theo gấu
export function hemLine(s, up = 1.6, t = 4, step = 1) { const L = []; for (let x = Math.ceil(36 - s.hw); x <= 36 + s.hwR; x += step) L.push([x, Math.round(s.hemAt(x) - up), t]); return L; }
// cạp váy: một dải riêng màu c (mặc định cùng màu váy)
export function band(cv, c, y0 = 71, h = 2.4, lines = []) { paint(cv, rect(WAIST(y0) - 0.3, y0, 72 - WAIST(y0) + 0.3, y0 + h), c, { R: 1, group: "sband", lines }); }
// một tầng váy (váy tầng, bèo): rộng w0 ở trên, w1 ở gấu, gấu lượn sóng, nếp nhún ở mép trên
export function tier(cv, c, y0, y1, w0, w1, { p = 2.6, a = 0.9, dip = 1, group = "tier" + y0, R = 3, n = 0, gathers = true, lines = [] } = {}) {
  const s = shape({ y0, hem: y1, top: w0, hw: w1, dip, fit: false, hemFn: scal(curve(y1, w1, w1, dip), p, a) });
  const L = [...lines];
  if (gathers) for (let x = Math.ceil(36 - w0) + 1; x < 36 + w0; x += 2) L.push([x, y0 + 1, 2], [x, y0 + 2, 2]);
  if (n) L.push(...folds(s, spread(n), { a: 2.5, b: 1.2, step: 1 }));
  paint(cv, s.m, c, { R, group, lines: L });
  return s;
}
// viền ren ở gấu: dải màu c2 lượn sóng, lỗ ren chấm thưa
export function lace(cv, s, c2, h = 3.5, a = 1.1, p = 2.4, group = "lace", holes = true) {
  const m = area((x, y) => { const hy = s.hemAt(x); return Math.abs(x - 36) <= s.w(y, x > 36) + 0.3 && y > hy - h && y <= hy + a * Math.sqrt(Math.abs(Math.sin((Math.PI * (x - 36)) / p))); });
  paint(cv, m, c2, { R: 2, group });
  if (holes) ink(cv, and(m, area((x, y) => { const hy = s.hemAt(x); return y < hy && y > hy - h + 1.2 && (Math.floor(x) + Math.floor(y * 1.3)) % 3 === 0; })), c2, 1);
  return m;
}
// nơ nhỏ ở cạp hoặc giữa váy
export function bowAt(cv, c, x = 36, y = 72, s = 1) {
  const b = poly(mask(), [[x, y], [x - 3.4 * s, y - 2 * s], [x - 3.4 * s, y + 2.2 * s]]);
  poly(b, [[x, y], [x + 3.4 * s, y - 2 * s], [x + 3.4 * s, y + 2.2 * s]]);
  poly(b, [[x - 0.6, y + 0.4], [x - 2.2 * s, y + 5 * s], [x - 0.6 * s, y + 4.4 * s]]); poly(b, [[x + 0.6, y + 0.4], [x + 2.2 * s, y + 5 * s], [x + 0.6 * s, y + 4.4 * s]]);
  paint(cv, b, c, { R: 1.5, group: "sbow" }); paint(cv, ellipse(mask(), x, y + 0.2, 1.1 * s, 1.1 * s), c, { R: 1, group: "sbowK" });
}
// caro: sọc ngang dọc màu c2 cách đều p, chỉ mảnh màu c3
export function plaid(cv, m, c2, c3, grp = "bottom", p = 5) {
  const md = (v) => ((v % p) + p) % p;
  tint(cv, and(m, area((x, y) => md(x - 34.5) < 1.1 || md(y - 72) < 1.1)), c2, grp);
  if (c3) tint(cv, and(m, area((x, y) => md(x - 37) < 0.5 || md(y - 74.6) < 0.5)), c3, grp);
}
// vải voan mỏng: phủ màu lên mọi thứ bên dưới (nhìn xuyên thấy chân, váy lót), viền đậm ở mép
export function veil(cv, m, hex, a = 0.5, tone = 4) {
  const r = ramp(hex), at = (x, y) => x >= 0 && y >= 0 && x < W && y < H && m[y * W + x];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!m[y * W + x]) continue;
    const edge = !at(x - 1, y) || !at(x + 1, y) || !at(x, y - 1) || !at(x, y + 1);
    dot(cv, x, y, edge ? r[1] : r[tone], edge ? 1 : cv.owner[y * W + x] >= 0 ? a : 0.85);
  }
}
export const dots = (m, fn) => and(m, area(fn));

export const skirts = {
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
  // ===== Cơ bản =====
  mini: {
    name: "Mini skirt", colors: ["#4a4e6a", "#3a2a24", "#d9b45a"], tags: tag("common", ["casual", "y2k"], ["party", "concert", "date"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ hem: 87, hw: 11.6, dip: 0.6 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...hemLine(s, 1.2), ...L2([[30, 76, 2], [31, 77, 2], [32, 77, 2]])] });
      belt(cv, c2, c3);
    },
  },
  aline: {
    name: "A-line skirt", colors: ["#f4ecdc", "#b98a5e"], tags: tag("common", ["cute", "vintage"], ["picnic", "date", "school"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 93, hw: 13.6 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...hl(73, 28, 44), ...folds(s, [-0.6, 0.6], { a: 8, step: 1 }), ...hemLine(s)] });
      btns(cv, c2, [[36, 76], [36, 80], [36, 84], [36, 88]]);
    },
  },
  straightSkirt: {
    name: "Straight skirt", colors: ["#3b3d52"], tags: tag("common", ["office", "casual"], ["interview", "school"]),
    draw(cv, [c]) {
      const s = shape({ hem: 94, hw: 10.8, dip: 0.4 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...L2([[32, 80, 2], [32, 82, 2], [32, 84, 2]]), ...hemLine(s, 1.4)] });
      band(cv, c);
    },
  },
  pencil: {
    name: "Pencil skirt", colors: ["#383a4e", "#c9a76a"], tags: tag("common", ["office", "elegant"], ["interview", "party"]),
    draw(cv, [c, c2]) {
      const s = shape({ y0: 66, hem: 99, hw: 9.2, dip: 0.3 });
      const slit = poly(mask(), [[35.4, 100], [36.6, 100], [36, 96]]);
      paint(cv, minus(s.m, slit), c, { R: 5, group: "bottom", lines: [...hl(68, 28, 44), ...L2([[31, 84, 2], [31, 86, 2], [31, 88, 2]])] });
      btns(cv, c2, [[37.4, 72], [37.4, 76], [37.4, 80], [37.4, 84]], 0.7);
    },
  },
  highwaist: {
    name: "High-waist skirt", colors: ["#4e4a5e", "#3a2a24", "#c9a76a"], tags: tag("common", ["vintage", "office"], ["date", "interview"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ y0: 65, hem: 92, hw: 12.6 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...folds(s, [-0.55, 0.55], { a: 12, step: 1 }), ...hemLine(s)] });
      belt(cv, c2, c3, 66, 2.4);
    },
  },
  flared: {
    name: "Flared skirt", colors: ["#4c5a8e", "#f4f1ec"], tags: tag("common", ["cute", "vintage"], ["date", "party", "picnic"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 92, hw: 16.4, bulge: 0.5, dip: 1.6, hemFn: scal(curve(92, 16.4, 16.4, 1.6), 5.4, 0.9) });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...folds(s, spread(5, 0.75), { a: 5, b: 1, hi: 4 })] });
      tint(cv, and(s.m, area((x, y) => { const d = s.hemAt(x) - y; return d > 1.6 && d < 2.6; })), c2, "bottom");
      band(cv, c);
    },
  },
  boxPleated: {
    name: "Box pleated skirt", colors: ["#f6efe2"], tags: tag("common", ["cute", "office"], ["school", "interview"]),
    draw(cv, [c]) {
      const s = shape({ hem: 93, hw: 14.2, dip: 0.6 }), L = [];
      for (const u of [-0.72, -0.24, 0.24, 0.72]) L.push(...folds(s, [u - 0.08], { a: 3, t: 2 }), ...folds(s, [u + 0.08], { a: 3, t: 1 }));
      paint(cv, s.m, c, { R: 3, group: "bottom", lines: [...L, ...hemLine(s, 1, 2, 1)] });
      band(cv, c);
    },
  },
  schoolPlaid: {
    name: "School plaid skirt", colors: ["#3d4266", "#9c3f55", "#e9e4dc"], tags: tag("common", ["cute"], ["school"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ hem: 93, hw: 14.6, dip: 0.6 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, spread(7, 0.86), { a: 3, hi: 4 }) });
      plaid(cv, s.m, c2, c3);
      band(cv, c);
    },
  },
  tennis: {
    name: "Tennis skirt", colors: ["#ffffff", "#3d4f86"], tags: tag("common", ["sporty", "cute"], ["sports", "school"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 88, hw: 13.8, dip: 0.6 });
      paint(cv, s.m, c, { R: 3, group: "bottom", lines: folds(s, spread(9, 0.9), { a: 3, t: 2 }) });
      tint(cv, and(s.m, area((x, y) => { const d = s.hemAt(x) - y; return (d > 1.2 && d < 2) || (d > 2.8 && d < 3.4); })), c2, "bottom");
      band(cv, c, 71, 2.6);
    },
  },
  trapeze: {
    name: "Trapeze skirt", colors: ["#9a8094", "#e9d7c8"], tags: tag("common", ["vintage", "casual"], ["picnic", "travel"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 92, hw: 15, dip: 0.5 });
      const pk = []; for (let k = 0; k <= 6; k++) pk.push([Math.round(41 + k * 0.7), Math.round(73 + Math.sin(k / 2) * 3 + k * 0.4), 2]);
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...pk, ...L2([[29, 74, 2], [29, 75, 2], [30, 76, 2]]), ...hemLine(s, 1.4)] });
      band(cv, c);
      const ch = stroke(mask(), [40, 74], [43, 79.5], [46, 76], 0.45, 0.45);
      ink(cv, ch, c2, (x, y) => ((x + y) % 2 ? 4 : 2));
    },
  },
  wrap: {
    name: "Wrap skirt", colors: ["#45435a", "#c9a76a"], tags: tag("common", ["office", "boho"], ["interview", "travel"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 93, hw: 13, hwR: 13.6, dip: 0.6, hemFn: (x) => 93 + 0.6 * (1 - ((x - 36) / 13) ** 2) + (x > 39 ? (x - 39) * 0.18 : 0) });
      const L = []; for (let y = 73; y < 95; y++) L.push([Math.round(38 + (y - 73) * 0.32), y, 1], [Math.round(39 + (y - 73) * 0.32), y, 4]);
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...hl(73, 28, 44), ...L] });
      paint(cv, ellipse(mask(), 39, 76, 1.2, 1.2), c2, { R: 1, group: "btn" });
    },
  },
  // ===== Tầng, bèo =====
  ruffle1: {
    name: "Ruffle hem skirt", colors: ["#3f3d55", "#e9c9cf"], tags: tag("common", ["cute"], ["date", "party"]),
    draw(cv, [c, c2]) {
      const r = tier(cv, c, 85, 95, 11.6, 16.4, { p: 2.4, a: 1.1, n: 7 });
      tint(cv, and(r.m, area((x, y) => y > r.hemAt(x) - 1.4)), c2, "tier85");
      const s = shape({ hem: 87, hw: 11.8, dip: 0.4 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, [-0.5, 0, 0.5], { a: 4 }) });
      band(cv, c);
    },
  },
  ruffleMulti: {
    name: "Multi-ruffle skirt", colors: ["#f6d4d6", "#fff3f3"], tags: tag("rare", ["cute"], ["date", "party", "picnic"]),
    draw(cv, [c, c2]) {
      tier(cv, c2, 88, 95, 13.6, 16.4, { p: 2.2, a: 1, n: 8 });
      tier(cv, c, 81, 90, 11.6, 14.6, { p: 2.2, a: 1, n: 7 });
      tier(cv, c, 71, 83, 7.2, 12.4, { p: 2.2, a: 0.9, gathers: false, n: 5 });
      band(cv, c2, 71, 2.2);
    },
  },
  tiered: {
    name: "Tiered skirt", colors: ["#f7efe4"], tags: tag("common", ["cute", "boho"], ["picnic", "beach"]),
    draw(cv, [c]) {
      tier(cv, c, 87, 96, 13, 16.2, { p: 3, a: 0.8, n: 8 });
      tier(cv, c, 79, 88, 10.6, 13.4, { p: 3, a: 0.7, n: 6 });
      tier(cv, c, 71, 80, 7.2, 10.8, { p: 3, a: 0.6, gathers: false, n: 4 });
      band(cv, c);
    },
  },
  layered: {
    name: "Layered skirt", colors: ["#3c3a52", "#ece4ee"], tags: tag("rare", ["cute", "y2k"], ["party", "concert"]),
    draw(cv, [c, c2]) {
      tier(cv, c2, 84, 95, 12.4, 16, { p: 2.6, a: 1, n: 7 });
      tier(cv, c, 79, 91, 11, 15, { p: 3.4, a: 0.8, n: 6 });
      const s = shape({ hem: 82, hw: 11.4, dip: 0.3 });
      paint(cv, s.m, c, { R: 3, group: "yoke" });
      band(cv, c2, 71, 2.2);
    },
  },
  asym: {
    name: "Asymmetrical skirt", colors: ["#4a4760"], tags: tag("rare", ["street", "elegant"], ["party", "concert"]),
    draw(cv, [c]) {
      const hemFn = (x) => 86 + Math.max(0, (x - 23)) * 0.55;
      const s = shape({ hem: 98, hw: 13, hwR: 14.6, bulge: 0.2, hemFn });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...folds(s, [-0.4, 0.15, 0.55, 0.85], { a: 6, hi: 4, step: 1 })] });
      band(cv, c);
    },
  },
  highlow: {
    name: "High-low skirt", colors: ["#4a4862", "#77749a"], tags: tag("rare", ["elegant", "street"], ["party", "concert"]),
    draw(cv, [c, c2]) {
      const back = shape({ hem: 114, hw: 17, bulge: 0.3, hemFn: scal(curve(114, 17, 17, -6), 4, 0.8) });
      paint(cv, back.m, c2, { R: 3, group: "back", bias: -0.25, lines: folds(back, [-0.9, -0.7, 0.7, 0.9], { a: 14, step: 1 }) });
      const hemFn = (x) => 87 + ((x - 36) / 14.6) ** 2 * 6;
      const s = shape({ hem: 93, hw: 14.6, bulge: 0.2, hemFn: scal(hemFn, 3, 0.8) });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, [-0.6, 0, 0.6], { a: 5, hi: 4 }) });
      band(cv, c);
    },
  },
  cascade: {
    name: "Cascade skirt", colors: ["#f7f1ea", "#e9b8c4"], tags: tag("rare", ["elegant", "cute"], ["wedding", "party"]),
    draw(cv, [c, c2]) {
      // lớp lót màu c2 ló ra ở giữa; lớp ngoài gấu cong chữ U (giữa ngắn, hai bên rủ dài), mép bèo chạy theo gấu
      const lin = shape({ hem: 94, hw: 13.4, dip: 0.6, hemFn: scal(curve(94, 13.4, 13.4, 0.6), 2.4, 0.9) });
      paint(cv, lin.m, c2, { R: 3, group: "lining", lines: folds(lin, [-0.3, 0.3], { a: 10 }) });
      const u = (x) => Math.min(1, Math.abs(x - 36) / 15.4);
      const s = shape({ hem: 98, hw: 15.4, bulge: 0.6, hemFn: scal((x) => 86.5 + 10 * u(x) ** 2, 2.6, 1) });
      const L = []; for (const k of [0.25, 0.5, 0.75]) for (const sg of [-1, 1]) for (let y = 75; ; y++) { const x = 36 + sg * k * s.w(y, sg > 0); if (y > s.hemAt(x) - 2) break; L.push([Math.round(x), y, 2]); }
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: L });
      lace(cv, s, c, 2.2, 1.1, 2.2, "frill", false);
      band(cv, c);
      bowAt(cv, c2, 36, 72.6, 0.9);
    },
  },
  petal: {
    name: "Petal skirt", colors: ["#f6cdd6", "#8a7fa8"], tags: tag("rare", ["cute", "fantasy"], ["party", "date"]),
    draw(cv, [c, c2]) {
      // 5 cánh hoa tròn đầu chồng lên nhau: hai cánh sau, hai cánh giữa, một cánh trước
      paint(cv, shape({ hem: 84, hw: 12, dip: 0 }).m, c, { R: 3, group: "pbase", bias: -0.2 });
      const leaf = (x0, hw, yb, ym = 83) => area((x, y) => {
        if (y < 71 || y > yb) return false;
        const w = y <= ym ? hw * (0.6 + (0.4 * (y - 71)) / (ym - 71)) : hw * Math.sqrt(Math.max(0, 1 - ((y - ym) / (yb - ym)) ** 2));
        return Math.abs(x - x0) <= w;
      });
      const P = [[25.6, 5.4, 89, -0.15], [46.4, 5.4, 89, -0.15], [30.4, 5.6, 91, -0.05], [41.6, 5.6, 91, -0.05], [36, 5.8, 92.5, 0.05]];
      P.forEach(([x0, hw, yb, b], k) => paint(cv, leaf(x0, hw, yb), c, { R: 4, group: "petal" + k, bias: b, lines: vl(Math.round(x0), 78, Math.round(yb) - 3, 4, 2) }));
      band(cv, c);
      bowAt(cv, c2, 36, 72.4, 0.9);
    },
  },
  balloon: {
    name: "Balloon skirt", colors: ["#fdf1f0"], tags: tag("rare", ["cute", "y2k"], ["party", "date"]),
    draw(cv, [c]) {
      const s = shape({ hem: 92, hw: 11, bulge: 5.4, dip: 0.6 });
      const L = folds(s, [-0.75, -0.35, 0.05, 0.45, 0.8], { a: 6, b: 2, step: 1 });
      for (let x = 26; x <= 46; x += 2) L.push([x, Math.round(s.hemAt(x) - 1), 2]);
      paint(cv, s.m, c, { R: 6, group: "bottom", lines: L });
      band(cv, c);
    },
  },
  bubble: {
    name: "Bubble skirt", colors: ["#fbd3d9", "#fff3f3"], tags: tag("rare", ["cute"], ["party", "date", "picnic"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 90, hw: 11.4, bulge: 5.8, dip: 0.6 });
      paint(cv, s.m, c, { R: 6, group: "bottom", lines: folds(s, [-0.6, -0.2, 0.2, 0.6], { a: 6, b: 2, step: 1 }) });
      lace(cv, { ...s, w: (y, R) => s.w(Math.min(y, 90), R) }, c2, 1.6, 1.4, 2.2);
      band(cv, c2);
    },
  },
  laceSkirt: {
    name: "Lace skirt", colors: ["#3e3c58", "#efe2ea"], tags: tag("rare", ["cute", "vintage"], ["date", "party"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 92, hw: 15, bulge: 0.4, dip: 1 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, spread(5, 0.7), { a: 5, b: 5, step: 1, hi: 4 }) });
      lace(cv, s, c2, 4.6, 1.2);
      band(cv, c);
      bowAt(cv, c2, 36, 72.6, 0.9);
    },
  },
  frill: {
    name: "Frill skirt", colors: ["#fbe2e4", "#e7a3b4"], tags: tag("common", ["cute"], ["picnic", "date"]),
    draw(cv, [c, c2]) {
      tier(cv, c, 85, 94, 13, 16, { p: 2.2, a: 1.1, n: 8 });
      const s = tier(cv, c, 71, 87, 7.2, 13.6, { p: 2.2, a: 1, gathers: false, n: 6 });
      tint(cv, and(s.m, area((x, y) => y > 82 && y < 83.2)), c2, "tier71");
      band(cv, c);
      bowAt(cv, c2, 36, 72.6, 0.9);
    },
  },
  // ===== Dài (midi, maxi) =====
  midiAline: {
    name: "Midi A-line skirt", colors: ["#3f4b78"], tags: tag("common", ["office", "vintage"], ["interview", "travel"]),
    draw(cv, [c]) {
      const s = shape({ hem: 113, hw: 15, dip: 0.8 });
      paint(cv, s.m, c, { R: 5, group: "bottom", lines: [...folds(s, [-0.55, 0.55], { a: 14, step: 1 }), ...L2([[29, 74, 2], [30, 75, 2], [30, 76, 2], [31, 77, 2]]), ...hemLine(s)] });
      band(cv, c);
    },
  },
  midiPleated: {
    name: "Midi pleated skirt", colors: ["#46507e"], tags: tag("common", ["office", "elegant"], ["interview", "school"]),
    draw(cv, [c]) {
      const s = shape({ hem: 113, hw: 16, dip: 0.8 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, spread(9, 0.9), { a: 3, hi: 4 }) });
      band(cv, c);
    },
  },
  midiFlared: {
    name: "Midi flared skirt", colors: ["#f8efe6"], tags: tag("common", ["elegant", "cute"], ["date", "wedding", "picnic"]),
    draw(cv, [c]) {
      const s = shape({ hem: 113, hw: 18, bulge: 0.5, dip: 1.6, hemFn: scal(curve(113, 18, 18, 1.6), 6, 1) });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, spread(6, 0.8), { a: 8, hi: 4 }) });
      band(cv, c);
    },
  },
  tieredMidi: {
    name: "Tiered midi skirt", colors: ["#fae6e6"], tags: tag("common", ["cute", "boho"], ["picnic", "beach"]),
    draw(cv, [c]) {
      tier(cv, c, 99, 114, 14.4, 18.4, { p: 3, a: 0.9, n: 9 });
      tier(cv, c, 85, 101, 11.6, 15.2, { p: 3, a: 0.8, n: 7 });
      tier(cv, c, 71, 87, 7.2, 12, { p: 3, a: 0.7, gathers: false, n: 4 });
      band(cv, c);
    },
  },
  maxiStraight: {
    name: "Straight maxi skirt", colors: ["#45425a", "#e8dcd0"], tags: tag("common", ["vintage", "boho"], ["travel", "picnic"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 126, hw: 13, dip: 0.6 });
      paint(cv, s.m, c, { R: 5, group: "bottom", lines: [...folds(s, [-0.5, 0.5], { a: 20, b: 7 }), ...L2([[29, 74, 2], [30, 75, 2], [30, 76, 2]])] });
      // dải hoa văn ở gấu
      ink(cv, dots(s.m, (x, y) => { const d = 126 - y; return (d > 1 && d < 1.7) || (d > 4.6 && d < 5.3) || (d > 2.2 && d < 4.2 && (Math.floor(x) + Math.floor(y)) % 3 === 0); }), c2, 4);
      band(cv, c);
      btns(cv, c2, [[37.6, 72.2]], 0.7);
    },
  },
  maxiFlared: {
    name: "Flared maxi skirt", colors: ["#fbeee8"], tags: tag("common", ["elegant", "boho"], ["wedding", "beach", "date"]),
    draw(cv, [c]) {
      const s = shape({ hem: 126, hw: 19.4, bulge: 0.3, dip: 1.4 });
      paint(cv, s.m, c, { R: 5, group: "bottom", lines: folds(s, spread(7, 0.82), { a: 10, hi: 4 }) });
      band(cv, c);
    },
  },
  maxiPleated: {
    name: "Pleated maxi skirt", colors: ["#3e4a72"], tags: tag("common", ["elegant", "office"], ["interview", "party"]),
    draw(cv, [c]) {
      const s = shape({ hem: 126, hw: 17.4, dip: 0.8 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, spread(11, 0.92), { a: 3, hi: 4 }) });
      band(cv, c);
    },
  },
  longTiered: {
    name: "Long tiered skirt", colors: ["#fbf1e8"], tags: tag("common", ["boho", "cute"], ["beach", "picnic", "wedding"]),
    draw(cv, [c]) {
      tier(cv, c, 111, 126, 15.4, 19.6, { p: 3, a: 0.9, n: 10 });
      tier(cv, c, 97, 113, 12.8, 16.4, { p: 3, a: 0.8, n: 8 });
      tier(cv, c, 84, 99, 10.4, 13.6, { p: 3, a: 0.7, n: 6 });
      tier(cv, c, 71, 86, 7.2, 10.8, { p: 3, a: 0.6, gathers: false, n: 4 });
      band(cv, c);
    },
  },
  boho: {
    name: "Boho skirt", colors: ["#d8a7ad", "#6c6f96", "#f4ece4"], tags: tag("rare", ["boho"], ["beach", "travel"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ hem: 126, hw: 18, bulge: 0.2, dip: 1.2, hemFn: scal(curve(126, 18, 18, 1.2), 3, 0.7) });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, spread(6, 0.8), { a: 6 }) });
      // hai dải hoa văn: răng cưa xanh và dải chấm kem
      tint(cv, dots(s.m, (x, y) => { const z = 117 + Math.abs(((x + 100) % 3) - 1.5); return y > z && y < z + 1.6; }), c2, "bottom");
      tint(cv, dots(s.m, (x, y) => { const z = 100 + Math.abs(((x + 100) % 4) - 2) * 0.8; return y > z && y < z + 1.2; }), c2, "bottom");
      ink(cv, dots(s.m, (x, y) => (y > 121 && y < 123.4 && Math.floor(x) % 2 === 0) || (y > 104 && y < 105 && Math.floor(x) % 3 === 0)), c3, 4);
      tint(cv, dots(s.m, (x, y) => y > s.hemAt(x) - 1.6), c3, "bottom");
      band(cv, c);
    },
  },
  gypsy: {
    name: "Gypsy skirt", colors: ["#4a4660", "#8c6c94"], tags: tag("rare", ["boho", "fantasy"], ["party", "halloween"]),
    draw(cv, [c, c2]) {
      tier(cv, c2, 104, 126, 15.6, 19.4, { p: 2.6, a: 1, n: 9 });
      const hemFn = (x) => 106 + 4 * Math.cos((Math.PI * (x - 36)) / 13) ** 2 - (Math.abs(x - 36) > 13 ? 2 : 0);
      const s = shape({ hem: 110, hw: 16, bulge: 0.3, hemFn: scal(hemFn, 6.5, 1.6) });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, spread(5, 0.75), { a: 6, hi: 4 }) });
      ink(cv, dots(s.m, (x, y) => Math.abs(y - (s.hemAt(x) - 2.4)) < 0.5 && Math.floor(x) % 2 === 0), c2, 4);
      band(cv, c);
    },
  },
  laceMaxi: {
    name: "Lace maxi skirt", colors: ["#fbf3ec", "#f1c8cf"], tags: tag("rare", ["elegant", "boho"], ["wedding", "beach"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 125, hw: 17.6, bulge: 0.3, dip: 1 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, spread(6, 0.8), { a: 8, b: 6 }) });
      lace(cv, s, c, 6, 1.3, 2.6, "lace");
      // hoa nhỏ rải ở dải ren
      const fl = mask(); for (let x = 22; x <= 50; x += 4.4) { const y = 120.5 + ((x * 3) % 2); ellipse(fl, x, y, 1, 0.9); }
      paint(cv, and(fl, s.m), c2, { R: 1, group: "flower" });
      band(cv, c);
    },
  },
  sheer: {
    name: "Sheer overlay skirt", colors: ["#7c80a8", "#c8c4dc"], tags: tag("super", ["elegant", "fantasy"], ["wedding", "party"]),
    draw(cv, [c, c2]) {
      const inner = shape({ hem: 94, hw: 13, dip: 0.6 });
      paint(cv, inner.m, c, { R: 4, group: "bottom", lines: folds(inner, [-0.5, 0.5], { a: 6, step: 1 }) });
      const outer = shape({ hem: 126, hw: 18.6, bulge: 0.3, dip: 1.2 });
      veil(cv, minus(outer.m, area((x, y) => y < 74)), c2, 0.45);
      ink(cv, dots(outer.m, (x, y) => y > 98 && (Math.floor(x * 0.7) * 7 + Math.floor(y * 0.6) * 3) % 11 === 0), c2, 5);
      band(cv, c);
    },
  },
  // ===== Kiểu đặc biệt =====
  buttonFront: {
    name: "Button-front skirt", colors: ["#2f3556", "#c9a76a"], tags: tag("common", ["vintage", "casual"], ["picnic", "school"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 96, hw: 11.6, dip: 0.4 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...vl(35, 74, 95), ...L2([[29, 74, 2], [30, 75, 2], [30, 76, 2], [31, 77, 2]]), ...hemLine(s, 1.4)] });
      band(cv, c);
      btns(cv, c2, [[36.6, 72.2], [36.6, 77], [36.6, 81], [36.6, 85], [36.6, 89]], 0.7);
    },
  },
  beltedSkirt: {
    name: "Belted skirt", colors: ["#4f3f4e", "#2a2026", "#c9a76a"], tags: tag("common", ["office", "street"], ["interview", "concert"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ hem: 91, hw: 13, dip: 0.5 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...L2([[29, 75, 2], [30, 76, 2], [30, 77, 2]]), ...folds(s, [-0.5, 0.5], { a: 8, step: 1 }), ...hemLine(s, 1.2)] });
      belt(cv, c2, c3, 71, 2.6, 33);
      const tail = stroke(mask(), [32, 73.2], [31, 77], [31.4, 80], 0.6, 0.6); paint(cv, tail, c2, { R: 1, group: "belt" });
    },
  },
  cargoSkirt: {
    name: "Cargo skirt", colors: ["#e8c6c8"], tags: tag("common", ["street", "y2k"], ["concert", "travel"]),
    draw(cv, [c]) {
      const s = shape({ hem: 92, hw: 13.4, dip: 0.5 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...L2([[29, 74, 2], [30, 75, 2], [30, 76, 2]]), ...hemLine(s, 1.4)] });
      band(cv, c);
      cargo(cv, c, s, 79, 8, 5.2, 1.2);
    },
  },
  utilitySkirt: {
    name: "Utility skirt", colors: ["#6b5544", "#3a2c24", "#c9a76a"], tags: tag("rare", ["street"], ["travel", "concert"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ hem: 91, hw: 13.6, dip: 0.5 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: hemLine(s, 1.4) });
      cargo(cv, c, s, 78, 9, 5.6, 1.4);
      belt(cv, c2, c3);
      const pouch = rect(26.6, 72.8, 30.6, 79); paint(cv, pouch, c2, { R: 1.5, group: "pouch", lines: [[27, 74, 4], [28, 74, 4], [29, 74, 4]] });
    },
  },
  denimSkirt: {
    name: "Denim skirt", colors: ["#8fb3e3", "#f4ead8"], tags: tag("common", ["casual", "y2k"], ["picnic", "travel", "concert"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 90, hw: 12.4, dip: 0.4 });
      const fray = mask(); for (let x = 24; x < 49; x += 1.8) ellipse(fray, x, s.hemAt(x) + 0.3, 0.45, 1);
      const L = [...L2([[29, 74, 2], [30, 75, 2], [30, 76, 2], [31, 77, 2]]), ...vl(36, 74, 86)];
      for (let x = 24; x <= 48; x++) L.push([x, Math.round(s.hemAt(x) - 2), x % 2 ? 5 : 4]);
      paint(cv, minus(s.m, fray), c, { R: 4, group: "bottom", lines: L });
      band(cv, c, 71, 2.4, [[30, 72, 5], [33, 72, 5], [39, 72, 5], [42, 72, 5]]);
      btns(cv, c2, [[36, 72.2]], 0.7);
    },
  },
  patchworkSkirt: {
    name: "Patchwork skirt", colors: ["#4c5064", "#d8b49a", "#8fa7cf"], tags: tag("super", ["boho", "street"], ["concert", "travel"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ hem: 92, hw: 13.4, dip: 0.5 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: hemLine(s, 1.4) });
      patch(cv, s.m, c2, 27, 76, 33, 84);
      patch(cv, s.m, c3, 37, 80, 44, 88);
      patch(cv, s.m, c3, 25, 86, 31, 93);
      patch(cv, s.m, c2, 41, 73, 46, 79);
      band(cv, c);
    },
  },
  kilt: {
    name: "Tartan kilt", colors: ["#4a3a44", "#b7655f", "#e9d9c9"], tags: tag("rare", ["vintage", "street"], ["school", "concert"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ hem: 93, hw: 13.6, dip: 0.5 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...folds(s, spread(6, 0.86), { a: 4, hi: 4 }), ...vl(42, 73, 94, 1)] });
      plaid(cv, s.m, c2, c3, "bottom", 4.4);
      // mép vạt chồng bên phải, tua rua ở gấu vạt
      ink(cv, dots(s.m, (x, y) => x > 42 && x < 43 && y > s.hemAt(x) - 6 && Math.floor(y) % 2 === 0), c3, 4);
      band(cv, c);
      for (const y of [76, 81]) { paint(cv, rect(43, y, 48, y + 1.4), c, { R: 1, group: "kstrap" }); ink(cv, rect(43.6, y - 0.3, 45, y + 1.7), c3, 4); }
    },
  },
  buckleSkirt: {
    name: "Buckle skirt", colors: ["#2d2c38", "#56536a", "#c9ccd6"], tags: tag("rare", ["street"], ["concert", "halloween"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ hem: 92, hw: 13.4, dip: 0.5 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, [-0.5, 0, 0.5], { a: 5 }) });
      band(cv, c2);
      const st = and(s.m, area((x, y) => Math.abs(y - (78 + (x - 26) * 0.16)) < 0.9 || Math.abs(y - (85 + (46 - x) * 0.14)) < 0.9));
      paint(cv, st, c2, { R: 1, group: "strap" });
      paint(cv, union(minus(rect(30.6, 78, 33.4, 81), rect(31.4, 78.8, 32.6, 80.2)), minus(rect(39.2, 85.4, 42, 88.4), rect(40, 86.2, 41.2, 87.6))), c3, { R: 1, group: "buckle" });
      ink(cv, union(ellipse(mask(), 28, 73.4, 0.7, 0.7), ellipse(mask(), 44, 73.4, 0.7, 0.7)), c3, 5);
    },
  },
  chainSkirt: {
    name: "Chain skirt", colors: ["#2f3046", "#c9ccd6"], tags: tag("rare", ["street", "y2k"], ["concert", "party"]),
    draw(cv, [c, c2]) {
      const s = shape({ hem: 91, hw: 12.6, dip: 0.5 });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: [...L2([[29, 74, 2], [30, 75, 2], [30, 76, 2]]), ...hemLine(s, 1.4)] });
      band(cv, c);
      const ch = stroke(mask(), [40.4, 73.6], [45, 84], [47, 74], 0.45, 0.45);
      stroke(ch, [40.6, 74], [47, 90], [48, 77], 0.45, 0.45);
      ink(cv, ch, c2, (x, y) => ((x + y) % 2 ? 4 : 2));
    },
  },
  irregular: {
    name: "Irregular skirt", colors: ["#3e4166"], tags: tag("rare", ["street", "fantasy"], ["concert", "halloween"]),
    draw(cv, [c]) {
      // gấu răng cưa không đều, vạt nhọn dài nhất bên phải
      const tri = (x) => { const k = ((x - 20) / 4.2) % 1; return 1 - Math.abs(k * 2 - 1); };
      const hemFn = (x) => 87 + tri(x) * 4.6 + Math.max(0, x - 34) * 0.4;
      const s = shape({ hem: 97, hw: 13.4, hwR: 14.6, bulge: 0.2, hemFn });
      paint(cv, s.m, c, { R: 4, group: "bottom", lines: folds(s, [-0.6, -0.15, 0.3, 0.7], { a: 5, b: 2, hi: 4 }) });
      band(cv, c);
    },
  },
};
