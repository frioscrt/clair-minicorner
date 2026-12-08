// node r1.mjs out.png 'look json' [scale]
import { drawLina, W, H } from "/home/user/clair-minicorner/games/fashionista/lina-hd.js";
import { writePNG, up } from "./png.mjs";
const look = JSON.parse(process.argv[3] || "{}"), s = +process.argv[4] || 6;
const b = drawLina(look); writePNG(process.argv[2], W * s, H * s, up(b, W, H, s));
