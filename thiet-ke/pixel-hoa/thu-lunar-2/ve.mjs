// Ghép ảnh Lina mặc đồ: node ve.mjs <ra.png> '<mảng look JSON>' [phóng]
// look có thể có "pose", "walk", "dir". Ô đồ ghi mã: {"top":"lunarJacket"} -> {top:{id:"lunarJacket"}}.
import { drawLina, DEFAULT_LOOK, W, H } from "../../../games/fashionista/lina-hd.js";
import { writePNG, up } from "../../../games/fashionista/do/set/cong-cu/png.mjs";
const [out, js, sc] = process.argv.slice(2); const S = +(sc || 3);
const SLOTS = ["top", "bottom", "skirt", "dress", "socks", "shoes", "hat", "headband", "clip", "bow", "tie", "earrings", "necklace", "bracelet", "glasses", "bag", "other", "back"];
const looks = JSON.parse(js).map((l) => {
  const o = { ...DEFAULT_LOOK, headband: null };
  for (const [k, v] of Object.entries(l)) o[k] = SLOTS.includes(k) ? (v ? { id: v } : null) : v;
  return o;
});
const ims = looks.map((l) => up(drawLina(l), W, H, S, [255, 238, 243]));
const w = W * S, h = H * S, o = new Uint8ClampedArray(w * looks.length * h * 4);
ims.forEach((im, k) => { for (let y = 0; y < h; y++) o.set(im.subarray(y * w * 4, (y + 1) * w * 4), (y * w * looks.length + k * w) * 4); });
writePNG(out, w * looks.length, h, o);
