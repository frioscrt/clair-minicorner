// Tất (ô "socks").
import { paint, L2, legPart } from "../dang.js";
import { tag } from "../the.js";

export const socks = {
  knee: { name: "Knee socks", colors: ["#f6f4f0"], tags: tag("common", ["cute"], ["school"], true),
    draw: (cv, [c]) => paint(cv, legPart(5, 3.2, 113), c, { R: 3, group: "sock" }) },
  thigh: { name: "Thigh-highs", colors: ["#2d2a3a"], tags: tag("common", ["cute", "street"], ["party", "concert"], true),
    draw: (cv, [c]) => {
      const top = []; for (let x = 26; x <= 35; x++) top.push([x, 97, 4]);
      paint(cv, legPart(5, 3.2, 95), c, { R: 3, group: "sock", lines: L2(top) });
    } },
};
