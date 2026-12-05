// Áo (ô "top").
import { mask, ellipse, poly, flipX, paint, sym, L2, torsoMask, sleeves } from "../dang.js";
import { tag } from "../the.js";

export const top = {
  sailor: {
    name: "Sailor blouse", colors: ["#f4f1ec", "#33416e", "#e0485e"], tags: tag("common", ["cute"], ["school"], true),
    draw(cv, [c, c2, c3]) {
      const tl = [[36, 60, 2], [36, 66, 2], [36, 72, 2]];
      for (let y = 56; y <= 74; y++) tl.push([37, y, 2]);
      for (let x = 30; x <= 42; x++) tl.push([x, 74, 2]);
      paint(cv, torsoMask(), c, { R: 6, group: "top", lines: tl });
      sleeves(cv, c, 5.2, 4, 1, 1, [[24, 66, 2], [25, 67, 2], [23, 74, 2], [24, 75, 2]]);
      const cuff = poly(mask(), [[16.8, 83], [25.3, 83], [25.5, 87], [16.5, 87]]);
      paint(cv, cuff, c2, { R: 2, group: "cuffL" }); paint(cv, flipX(cuff), c2, { R: 2, group: "cuffR" });
      const collar = sym(poly(mask(), [[26.5, 51], [33, 49.5], [36, 60], [31, 58], [27, 55]]));
      const cl = []; for (let i = 0; i < 6; i++) cl.push([28 + i, 53 + Math.round(i * 0.6), 4]);
      paint(cv, collar, c2, { R: 3, group: "collar", lines: L2(cl) });
      const bow = poly(mask(), [[36, 59], [31, 56.5], [31, 62.5]]);
      poly(bow, [[36, 59], [41, 56.5], [41, 62.5]]); ellipse(bow, 36, 59.5, 1.8, 1.8);
      poly(bow, [[35, 60], [33, 67], [35, 66]]); poly(bow, [[37, 60], [39, 67], [37, 66]]);
      paint(cv, bow, c3, { R: 2, group: "bow" });
    },
  },
  tee: {
    name: "T-shirt", colors: ["#ffffff", "#ff7aa0"], tags: tag("common", ["casual", "cute"], ["picnic", "beach"], true),
    draw(cv, [c, c2]) {
      const t = torsoMask(77, 0.6);
      const neck = ellipse(mask(), 36, 49.5, 4.2, 3); for (let i = 0; i < t.length; i++) if (neck[i]) t[i] = 0;
      const tl = []; for (let x = 30; x <= 42; x++) tl.push([x, 76, 2]);
      paint(cv, t, c, { R: 6, group: "top", lines: tl });
      sleeves(cv, c, 5.6, 5, 0.42, 0, [[23, 63, 2], [24, 63, 2], [25, 63, 2]]);
      const heart = ellipse(mask(), 34.6, 59, 1.9, 1.9); ellipse(heart, 37.4, 59, 1.9, 1.9); poly(heart, [[32.8, 59.5], [39.2, 59.5], [36, 63.5]]);
      paint(cv, heart, c2, { R: 2, group: "print", noLine: true });
    },
  },
  sweater: {
    name: "Knit sweater", colors: ["#f2c6a0"], tags: tag("common", ["casual", "vintage"], ["winter", "date"], true),
    draw(cv, [c]) {
      const tl = [];
      for (let y = 52; y <= 76; y++) for (const x of [32, 36, 40]) if (y % 3 !== 0) tl.push([x, y, 2]);   // vân len dọc
      for (let x = 29; x <= 43; x++) for (const y of [75, 77]) tl.push([x, y, 2]);                       // bo gấu
      paint(cv, torsoMask(78, 1.2), c, { R: 6, group: "top", lines: tl });
      const sl = []; for (const y of [82, 84]) for (let x = 17; x <= 25; x++) sl.push([x, y, 2]);         // bo tay
      sleeves(cv, c, 6, 5, 1, 0, sl);
      const neck = sym(poly(mask(), [[31, 49.5], [36, 48.5], [36, 52.5], [32, 51.5]]));
      paint(cv, neck, c, { R: 2, group: "neckband", bias: -0.1 });
    },
  },
};
