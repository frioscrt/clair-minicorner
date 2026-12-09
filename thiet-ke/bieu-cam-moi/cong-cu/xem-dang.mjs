// Xem mặt mới trong 6 dáng chụp, lúc đi, và với da / mắt khác. node xem-dang.mjs ra.png
import { drawLina, DEFAULT_LOOK, POSES, SKINS, W, H } from "../../../games/fashionista/lina-hd.js";
import { writePNG } from "../../../games/fashionista/do/set/cong-cu/png.mjs";
const L = DEFAULT_LOOK, list = [
  ...Object.keys(POSES).map((p) => ({ ...L, pose: p })),
  { ...L, walk: 1, dir: 1, expr: "happy" }, { ...L, walk: 2, dir: -1, expr: "surprised" },
  { ...L, skin: SKINS[3], eye: "#3aa060", expr: "neutral" }, { ...L, skin: SKINS[4], eye: "#a0522d", expr: "curious" },
  { ...L, skin: SKINS[2], eye: "#8a4fd8", expr: "wink" }, { ...L, hair: { id: "short", color: "#2a2a35" }, expr: "thinking" },
];
const s = 4, CH = 80, bg = [255, 240, 245], w = list.length * W * s, h = CH * s, o = new Uint8ClampedArray(w * h * 4);
list.forEach((lk, n) => { const px = drawLina(lk); for (let y = 0; y < h; y++) for (let x = 0; x < W * s; x++) { const j = (((y / s) | 0) * W + ((x / s) | 0)) * 4, a = px[j + 3] / 255, t = (y * w + n * W * s + x) * 4; for (let c = 0; c < 3; c++) o[t + c] = px[j + c] * a + bg[c] * (1 - a); o[t + 3] = 255; } });
writePNG(process.argv[2], w, h, o);
