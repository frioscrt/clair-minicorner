// Đồ liền một mảnh (ô "dress"): váy liền, quần yếm, jumpsuit. Mặc vào thì cởi áo và quần/váy.
// overTop: true = mặc chồng ngoài áo (quần yếm), áo vẫn giữ và được vẽ trước.
import { mask, ellipse, poly, paint, sym, L2, union, legPart } from "../dang.js";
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
  overalls: {
    name: "Overall shorts", colors: ["#5d84c8", "#f2d36b"], overTop: true, tags: tag("common", ["casual", "cute"], ["picnic", "travel"]),
    draw(cv, [c, c2]) {
      const bib = poly(mask(), [[30.5, 60], [41.5, 60], [42, 72], [30, 72]]);
      const pants = union(sym(poly(mask(), [[28.8, 71], [36, 71], [36, 84], [27, 84]])), legPart(6, 5.2, 0, 92));
      const ol = [];
      for (let x = 33; x <= 39; x++) ol.push([x, 63, 2], [x, 68, 2]);          // túi yếm
      for (const y of [64, 65, 66, 67]) ol.push([33, y, 2], [39, y, 2]);
      for (let y = 74; y <= 84; y++) ol.push([36, y, 2]);
      for (let x = 25; x <= 36; x++) ol.push(...L2([[x, 90, 4]]));            // gấu gập
      paint(cv, union(bib, pants), c, { R: 4, group: "dress", lines: ol });
      const strap = sym(poly(mask(), [[29, 50.5], [31.6, 50.5], [33.2, 61], [30.8, 61]]));
      paint(cv, strap, c, { R: 1, group: "ostrap" });
      const btn = ellipse(mask(), 32, 61.5, 1.4, 1.4); ellipse(btn, 40, 61.5, 1.4, 1.4);
      paint(cv, btn, c2, { R: 1, group: "obtn" });
    },
  },
};
