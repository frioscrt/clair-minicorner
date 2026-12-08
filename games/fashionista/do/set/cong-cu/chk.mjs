import { drawLina, W, H } from "/home/user/clair-minicorner/games/fashionista/lina-hd.js";
import { writePNG, up } from "./png.mjs";
const [out, a, b] = process.argv.slice(2); const A = JSON.parse(a), B = JSON.parse(b);
const looks = [A, B, { ...A, walk: 0, dir: 1 }, { ...A, walk: 2, dir: 1 }, { ...A, pose: "wave" }, { ...B, pose: "peace" }, { ...A, tall: "top" }, { ...B, tall: "lo", build: "m" }];
const S = 3, ims = looks.map((l) => up(drawLina(l), W, H, S, [255, 238, 243]));
const w = W * S, h = H * S, o = new Uint8ClampedArray(w * looks.length * h * 4);
ims.forEach((im, k) => { for (let y = 0; y < h; y++) o.set(im.subarray(y * w * 4, (y + 1) * w * 4), (y * w * looks.length + k * w) * 4); });
writePNG(out, w * looks.length, h, o);
