// Đồ liền một mảnh (ô "dress"): váy liền, quần yếm, jumpsuit. Mặc vào thì cởi áo và quần/váy.
// overTop: true = mặc chồng ngoài áo (quần yếm), áo vẫn giữ và được vẽ trước.
import { mask, ellipse, poly, paint, sym, L2, union, legPart, sleeves } from "../dang.js";
import { minus } from "../hd.js";
import { legs } from "./quan.js";
import { hl, vl } from "./ao.js";
import { shape } from "./chan-vay.js";
import { tag } from "../the.js";

export const dress = {
  sundress: {
    name: "Sundress", colors: ["#ff9fb8", "#ffffff"], tags: tag("common", ["cute", "boho"], ["beach", "date", "picnic"], true),
    draw(cv, [c, c2]) {
      const strap = sym(poly(mask(), [[29.5, 50], [31, 50], [31.5, 56], [30, 56]]));
      paint(cv, strap, c, { R: 1, group: "strap" });
      const bodice = sym(poly(mask(), [[28.5, 55], [36, 57], [36, 72], [30, 72], [30.8, 64]]));
      const skirt = poly(mask(), [[29.5, 71], [42.5, 71], [53, 104], [19, 104]]);
      const sl = [];
      for (const k of [-2, -1, 0, 1, 2]) for (let y = 76; y <= 102; y++) sl.push([Math.round(36 + k * (3 + ((y - 72) / 32) * 4)), y, 2]);
      for (let x = 20; x <= 52; x++) sl.push([x, 102, 4]);
      paint(cv, union(bodice, skirt), c, { R: 5, group: "dress", lines: sl });
      const belt = poly(mask(), [[29.6, 70], [42.4, 70], [42.5, 73], [29.5, 73]]);
      paint(cv, belt, c2, { R: 1, group: "belt" });
      const bow = ellipse(mask(), 39, 71.5, 2.2, 1.8); ellipse(bow, 43, 71.5, 2.2, 1.8);
      paint(cv, bow, c2, { R: 1, group: "beltbow" });
    },
  },
  // ===== từ tấm quần (Phiên 4): quần yếm, jumpsuit, quần dây đeo =====
  overalls: {
    name: "Short overalls", colors: ["#5d84c8", "#f2d36b"], overTop: true, tags: tag("common", ["casual", "cute"], ["picnic", "travel"]),
    draw(cv, [c, c2]) { overall(cv, c, c2, legs({ y0: 70, hem: 90, crotch: 85, ho: 24.8, hi: 34.8 }), true); },
  },
  dungarees: {
    name: "Overalls", colors: ["#5d84c8", "#d9b45a"], overTop: true, tags: tag("common", ["casual", "vintage"], ["picnic", "travel"]),
    draw(cv, [c, c2]) { overall(cv, c, c2, legs({ y0: 70, hem: 130, hip: 25.4, ko: 25, ki: 35.4, ho: 25.2, hi: 35 }), false); },
  },
  jumpsuit: {
    name: "Jumpsuit", colors: ["#5f80b8", "#3a2f2a", "#d9b45a"], tags: tag("rare", ["casual", "street"], ["travel", "concert"]),
    draw(cv, [c, c2, c3]) {
      const t = sym(poly(mask(), [[27, 51], [36, 49], [36, 76], [29.4, 76], [30.5, 66], [29, 58]]));
      minus(t, poly(mask(), [[33, 47], [39, 47], [36, 56]]));
      const s = legs({ y0: 70, hem: 130, hip: 25.2, ko: 24.4, ki: 35.4, ho: 24, hi: 35 });
      const L = [...vl(36, 56, 84), ...L2([[30, 60, 2], [31, 60, 2], [32, 60, 2], [33, 60, 2]]), ...L2([[29, 75, 2], [30, 76, 2], [31, 77, 2]])];
      for (let x = Math.floor(s.ho); x <= 35; x++) L.push(...L2([[x, 128, 4]]));
      paint(cv, union(t, s.m), c, { R: 5, group: "dress", lines: L });
      sleeves(cv, c, 5.6, 5, 0.42, 0, [[23, 63, 2], [24, 63, 2], [25, 63, 2]]);
      paint(cv, sym(poly(mask(), [[31.4, 48.2], [35.8, 51.2], [34.6, 55.5], [30.2, 52.4]])), c, { R: 2, group: "collar" });
      paint(cv, poly(mask(), [[29.6, 69.6], [42.4, 69.6], [42.4, 72], [29.6, 72]]), c2, { R: 1, group: "belt" });
      paint(cv, minus(poly(mask(), [[34.2, 69], [37.8, 69], [37.8, 72.6], [34.2, 72.6]]), poly(mask(), [[35.2, 70], [36.8, 70], [36.8, 71.6], [35.2, 71.6]])), c3, { R: 1, group: "buckle" });
      const b = mask(); for (const y of [58, 62, 66]) ellipse(b, 37.4, y, 0.8, 0.8); paint(cv, b, c3, { R: 1, group: "btn" });
    },
  },
  suspenders: {
    name: "Suspender pants", colors: ["#2f2d38", "#2f2d38", "#c9ccd6"], overTop: true, tags: tag("rare", ["vintage", "street", "office"], ["concert", "interview"]),
    draw(cv, [c, c2, c3]) {
      const s = legs({ y0: 67, hem: 129, hip: 25.4, ko: 25.2, ki: 35.4, ho: 25.6, hi: 34.8 });
      const L = [...hl(69, 26, 46), ...vl(36, 70, 82)];
      for (let x = Math.floor(s.ho); x <= 35; x++) L.push(...L2([[x, 127, 4]]));
      for (let y = 90; y < 126; y++) L.push(...L2([[31, y, 2]]));
      paint(cv, s.m, c, { R: 4, group: "dress", lines: L });
      paint(cv, sym(poly(mask(), [[29.6, 50.2], [31, 50.2], [32.8, 67.5], [31.4, 67.5]])), c2, { R: 1, group: "ostrap" });
      const b = ellipse(mask(), 32.1, 67.6, 1.1, 1.1); ellipse(b, 39.9, 67.6, 1.1, 1.1); paint(cv, b, c3, { R: 1, group: "obtn" });
    },
  },
  // ===== từ tấm chân váy (Phiên 5): chân váy có dây đeo, yếm =====
  suspenderSkirt: {
    name: "Suspender skirt", colors: ["#3a3850", "#3a3850", "#c9ccd6"], overTop: true, tags: tag("common", ["cute", "vintage"], ["school", "picnic"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ y0: 67, hem: 92, hw: 14.4, dip: 0.6 }), L = [...hl(69, 26, 46)];
      for (const u of [-0.7, -0.35, 0, 0.35, 0.7]) for (let y = 72; y < 91; y++) L.push([Math.round(36 + u * s.w(y, u > 0)), y, 2], [Math.round(36 + u * s.w(y, u > 0)) + 1, y, 4]);
      paint(cv, s.m, c, { R: 4, group: "dress", lines: L });
      paint(cv, sym(poly(mask(), [[29.6, 50.2], [31, 50.2], [32.8, 67.5], [31.4, 67.5]])), c2, { R: 1, group: "ostrap" });
      const b = ellipse(mask(), 32.1, 67.6, 1.1, 1.1); ellipse(b, 39.9, 67.6, 1.1, 1.1); paint(cv, b, c3, { R: 1, group: "obtn" });
    },
  },
  pinafore: {
    name: "Overall skirt", colors: ["#56689e", "#d9b45a"], overTop: true, tags: tag("common", ["cute", "casual"], ["picnic", "school"]),
    draw(cv, [c, c2]) {
      const s = shape({ y0: 70, hem: 92, hw: 14.6, dip: 0.6 });
      const bib = poly(mask(), [[30.5, 60], [41.5, 60], [42, 72], [30, 72]]);
      const L = [];
      for (let x = 33; x <= 39; x++) L.push([x, 63, 2], [x, 68, 2]);
      for (const y of [64, 65, 66, 67]) L.push([33, y, 2], [39, y, 2]);
      for (const u of [-0.72, -0.4, 0.4, 0.72]) for (let y = 74; y < 91; y++) L.push([Math.round(36 + u * s.w(y, u > 0)), y, 2], [Math.round(36 + u * s.w(y, u > 0)) + 1, y, 4]);
      L.push(...hl(72, 28, 44));
      paint(cv, union(bib, s.m), c, { R: 4, group: "dress", lines: L });
      paint(cv, sym(poly(mask(), [[29, 50.5], [31.6, 50.5], [33.2, 61], [30.8, 61]])), c, { R: 1, group: "ostrap" });
      const btn = ellipse(mask(), 32, 61.5, 1.4, 1.4); ellipse(btn, 40, 61.5, 1.4, 1.4);
      paint(cv, btn, c2, { R: 1, group: "obtn" });
    },
  },
};

// quần yếm: yếm ngực + quần (s từ legs()), dây đeo và cúc màu c2
function overall(cv, c, c2, s, short) {
  const bib = poly(mask(), [[30.5, 60], [41.5, 60], [42, 72], [30, 72]]);
  const ol = [...vl(36, 73, 84)];
  for (let x = 33; x <= 39; x++) ol.push([x, 63, 2], [x, 68, 2]);          // túi yếm
  for (const y of [64, 65, 66, 67]) ol.push([33, y, 2], [39, y, 2]);
  ol.push(...L2([[29, 73, 2], [30, 74, 2], [30, 75, 2], [31, 76, 2]]));
  const up = short ? 2 : 3;
  for (let x = Math.floor(s.ho); x <= 35; x++) ol.push(...L2([[x, s.hem - up, 4]]));   // gấu gập
  if (!short) for (let y = 90; y < 126; y++) ol.push(...L2([[33, y, y % 4 ? 3 : 2]]));
  paint(cv, union(bib, s.m), c, { R: 4, group: "dress", lines: ol });
  const strap = sym(poly(mask(), [[29, 50.5], [31.6, 50.5], [33.2, 61], [30.8, 61]]));
  paint(cv, strap, c, { R: 1, group: "ostrap" });
  const btn = ellipse(mask(), 32, 61.5, 1.4, 1.4); ellipse(btn, 40, 61.5, 1.4, 1.4);
  paint(cv, btn, c2, { R: 1, group: "obtn" });
}
