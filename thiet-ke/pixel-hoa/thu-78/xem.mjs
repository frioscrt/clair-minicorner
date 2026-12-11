// Ảnh soát tờ 78: Lina mặc từng món + cả bộ + vài dáng. node xem.mjs ra.png '<look JSON mảng>'
import { drawLina, W, H } from "../../../games/fashionista/lina-hd.js";
import { writePNG, up } from "../../../games/fashionista/do/set/cong-cu/png.mjs";
const [out, js] = process.argv.slice(2); const looks = JSON.parse(js);
const S = 4, ims = looks.map((l) => up(drawLina(l), W, H, S, [255, 238, 243]));
const w = W * S, h = H * S, o = new Uint8ClampedArray(w * looks.length * h * 4);
ims.forEach((im, k) => { for (let y = 0; y < h; y++) o.set(im.subarray(y * w * 4, (y + 1) * w * 4), (y * w * looks.length + k * w) * 4); });
writePNG(out, w * looks.length, h, o);
