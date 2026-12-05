// Đồ trên đầu: mũ (cả vương miện, khăn voan...), băng đô, kẹp, nơ, dây buộc tóc. Mỗi loại một ô, đeo chồng được.
// ctx = { hairMask, hair (kiểu tóc đang để), hairColor }
import { mask, ellipse, poly, stroke, clip as clipMask, paint, get } from "../dang.js";
import { tag } from "../the.js";

const star = (m, cx, cy, R, r) => poly(m, Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r : R; return [cx + Math.cos(a) * k, cy + Math.sin(a) * k];
}));

export const hat = {
  beret: { name: "Beret", colors: ["#c8475a"], tags: tag("common", ["vintage", "elegant"], ["date", "travel"], true), draw(cv, [c]) {
    const m = ellipse(mask(), 33, 11, 19, 7); ellipse(m, 33, 3.5, 1.6, 1.6);
    paint(cv, m, c, { R: 5, group: "hat", lines: Array.from({ length: 30 }, (_, i) => [18 + i, 16, 2]) });
  } },
};

export const headband = {
  plain: { name: "Plain headband", colors: ["#9fd0f0"], tags: tag("common", ["cute", "casual"], ["school", "picnic"], true), draw(cv, [c], { hairMask }) {
    const band = clipMask(stroke(mask(), [21, 19], [36, 8.5], [51, 19], 1.1, 1.1), (x, y, X, Y) => get(hairMask, X, Y));
    paint(cv, band, c, { R: 1, group: "headband", noLine: true, maxTone: 3, bias: 0.3 });
  } },
};

export const clip = {
  star: { name: "Star clip", colors: ["#ffd36b"], tags: tag("common", ["cute", "y2k"], ["party", "concert"]), draw(cv, [c]) {
    paint(cv, star(mask(), 50, 18.5, 4.4, 2), c, { R: 2, group: "clip", lines: [[49, 17, 5], [50, 17, 4]] });
  } },
};

export const bow = {
  big: { name: "Big bow", colors: ["#e0485e"], tags: tag("common", ["cute"], ["date", "party", "school"], true), draw(cv, [c]) {
    const m = poly(mask(), [[47, 13], [40, 7], [40.5, 17]]); poly(m, [[47, 13], [55, 7], [54, 18]]);
    ellipse(m, 47, 13, 2.4, 2.4); poly(m, [[46, 14], [43, 22], [46, 21]]); poly(m, [[48, 14], [51, 22], [48.5, 21]]);
    paint(cv, m, c, { R: 2.5, group: "bow", lines: [[43, 11, 2], [44, 12, 2], [51, 11, 2], [50, 12, 2]] });
  } },
};

// dây buộc tóc đặt ở các điểm buộc của kiểu tóc (đuôi tóc hai bên, hoặc đuôi lọn mai)
const atTies = (cv, ctx, fn) => (ctx.hair.ties || []).forEach(([x, y], i) => fn(x, y, i));
export const tie = {
  plain: { name: "Plain hair tie", colors: ["#ff7aa0"], tags: tag("common", ["casual", "cute"], ["school", "sports"], true), draw(cv, [c], ctx) {
    atTies(cv, ctx, (x, y, i) => paint(cv, ellipse(mask(), x, y, 2.6, 2.6), c, { R: 2, group: "tie" + i }));
  } },
  scrunchie: { name: "Scrunchie", colors: ["#c77dff"], tags: tag("common", ["y2k", "cute", "casual"], ["picnic", "concert"]), draw(cv, [c], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      const m = ellipse(mask(), x, y, 3.4, 3);
      for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; ellipse(m, x + Math.cos(a) * 3, y + Math.sin(a) * 2.6, 1.6, 1.6); }
      const ln = []; for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 + 0.5; ln.push([Math.round(x + Math.cos(a) * 2.6 - 0.5), Math.round(y + Math.sin(a) * 2.3 - 0.5), 2]); }
      paint(cv, m, c, { R: 2.5, group: "tie" + i, lines: ln });
    });
  } },
};
