// Giày (ô "shoes").
import { mask, poly, paint, L2, both, union } from "../dang.js";
import { tag } from "../the.js";

export const shoes = {
  boots: {
    name: "Boots", colors: ["#6a4332"], tags: tag("common", ["vintage", "casual"], ["winter", "rainy", "travel"], true),
    draw(cv, [c]) {
      const m = both(poly(mask(), [[26.5, 119], [34.8, 119], [34.6, 133], [35.2, 137], [34.2, 140], [25.6, 140], [25, 137.5], [26.6, 134], [27, 128]]));
      const bl = [];
      for (let x = 27; x <= 34; x++) bl.push(...L2([[x, 121, 2]]));
      for (let x = 25; x <= 35; x++) bl.push(...L2([[x, 139, 1]]));
      for (let y = 123; y <= 133; y++) bl.push(...L2([[28, y, 4]]));
      paint(cv, m, c, { R: 3, group: "shoes", lines: bl });
    },
  },
  sneakers: {
    name: "Sneakers", colors: ["#ff7aa0", "#ffffff"], tags: tag("common", ["sporty", "casual"], ["sports", "picnic", "travel"], true),
    draw(cv, [c, c2]) {
      const m = both(poly(mask(), [[27, 129], [33.8, 129], [34.4, 134], [35.4, 138], [24.6, 138], [25.2, 134]]));
      paint(cv, m, c, { R: 3, group: "shoes", lines: L2([[28, 131, 5], [29, 132, 5], [30, 131, 5], [31, 132, 5], [32, 131, 5]]) });
      const sole = both(poly(mask(), [[24.5, 137], [35, 137], [35, 140], [24.5, 140]]));
      paint(cv, sole, c2, { R: 2, group: "sole" });
    },
  },
  maryjane: {
    name: "Mary Janes", colors: ["#2b2230"], tags: tag("common", ["cute", "vintage"], ["school", "date", "party"], true),
    draw(cv, [c]) {
      const m = both(poly(mask(), [[26.5, 133], [34, 133], [34.8, 136], [35.3, 140], [24.8, 140], [25.4, 136]]));
      const strap = both(poly(mask(), [[26.8, 131], [34, 131], [34, 132.6], [26.8, 132.6]]));
      paint(cv, union(m, strap), c, { R: 3, group: "shoes", lines: L2([[30, 134, 5], [29, 135, 4], [31, 135, 4]]) });
    },
  },
};
