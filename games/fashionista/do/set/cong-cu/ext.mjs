// in mép trái/phải (x) của phần có màu ở nửa trái, mỗi hàng
import { drawLina, W, H } from "/home/user/clair-minicorner/games/fashionista/lina-hd.js";
import { SLOT } from "/home/user/clair-minicorner/games/fashionista/kho.js";
const h = SLOT.hair.set.long; h.back = () => {}; h.front = () => {};
const look = { top: null, skirt: null, socks: null, shoes: null, headband: null, ...JSON.parse(process.argv[2] || "{}") };
const b = drawLina(look), y0 = +process.argv[3], y1 = +process.argv[4];
for (let y = y0; y < y1; y++) { const runs = []; let st = -1;
  for (let x = 0; x <= 36; x++) { const on = x < 36 && b[(y * W + x) * 4 + 3] > 0; if (on && st < 0) st = x; if (!on && st >= 0) { runs.push(st + "-" + (x - 1)); st = -1; } }
  console.log(y, runs.join(" ")); }
