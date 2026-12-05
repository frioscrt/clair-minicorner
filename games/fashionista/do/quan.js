// Quần và chân váy (cùng ô "bottom"). Sau này tấm chân váy có thể tách ra file riêng, vẫn vào ô này.
import { mask, poly, paint, sym, L2, union, legPart } from "../dang.js";
import { tag } from "../the.js";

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
  jeans: {
    name: "Jeans", colors: ["#5d84c8"], tags: tag("common", ["casual", "street"], ["picnic", "travel"], true),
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
  shorts: {
    name: "Shorts", colors: ["#f2d36b"], tags: tag("common", ["casual", "sporty"], ["beach", "picnic"], true),
    draw(cv, [c]) {
      const m = union(sym(poly(mask(), [[28.5, 71], [36, 71], [36, 84], [27, 84]])), legPart(6, 5, 0, 90));
      const jl = []; for (let x = 29; x <= 43; x++) jl.push([x, 73, 2]);
      for (let y = 74; y <= 82; y++) jl.push([36, y, 2]);
      for (let x = 25; x <= 36; x++) jl.push(...L2([[x, 88, 4]]));
      paint(cv, m, c, { R: 4, group: "bottom", lines: jl });
    },
  },
};
