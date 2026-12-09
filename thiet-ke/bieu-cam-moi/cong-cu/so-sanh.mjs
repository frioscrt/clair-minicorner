// Bảng so cũ / mới (+ ô ảnh ChatGPT do so-sanh.py ghép sau) cho một tờ.
//   node so-sanh.mjs ra.png ten1,ten2,... [--look '{...}'] [--s 6]
import { drawLina, DEFAULT_LOOK, W } from "../../../games/fashionista/lina-hd.js";
import { ANH } from "../../../games/fashionista/bieu-cam-anh.js";
import { writePNG } from "../../../games/fashionista/do/set/cong-cu/png.mjs";
const [out, names, ...rest] = process.argv.slice(2);
let look = DEFAULT_LOOK, s = 6;
for (let i = 0; i < rest.length; i++) { if (rest[i] === "--look") look = { ...DEFAULT_LOOK, ...JSON.parse(rest[++i]) }; if (rest[i] === "--s") s = +rest[++i]; }
const K = names.split(","), CH = 72, bg = [255, 240, 245];
const cut = (px) => px.slice(0, W * CH * 4);
const neu = K.map((k) => cut(drawLina({ ...look, expr: k })));
const saved = { ...ANH }; for (const k of Object.keys(ANH)) delete ANH[k];
const cu = K.map((k) => cut(drawLina({ ...look, expr: k })));
Object.assign(ANH, saved);
// hàng: mỗi biểu cảm một hàng [cũ | mới]
const gap = 4, w = (W * s) * 2 + gap * 3, h = K.length * (CH * s + gap) + gap;
const o = new Uint8ClampedArray(w * h * 4);
for (let i = 0; i < w * h; i++) o.set([...bg, 255], i * 4);
const put = (px, X, Y) => { for (let y = 0; y < CH * s; y++) for (let x = 0; x < W * s; x++) { const j = (((y / s) | 0) * W + ((x / s) | 0)) * 4, a = px[j + 3] / 255, t = ((Y + y) * w + X + x) * 4; for (let c = 0; c < 3; c++) o[t + c] = px[j + c] * a + bg[c] * (1 - a); } };
K.forEach((k, n) => { const Y = gap + n * (CH * s + gap); put(cu[n], gap, Y); put(neu[n], gap * 2 + W * s, Y); });
writePNG(out, w, h, o);
