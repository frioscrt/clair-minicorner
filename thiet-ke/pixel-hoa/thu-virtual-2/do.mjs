// Đo món trên Lina (hàng lưới, theo LINA của pixel.js): node do.mjs   -> mỗi món: mép trên, mép dưới
import { drawLina, DEFAULT_LOOK, W, H } from "../../../games/fashionista/lina-hd.js";
const base = { ...DEFAULT_LOOK, headband: null, earrings: null, necklace: null, bracelet: null, top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, bag: null, back: null, other: null };
const items = { hat: "vrCatPhones", top: "vrJacket", skirt: "vrSkirt", back: "vrWings", socks: "vrWarmers", shoes: "vrSneakers", bag: "vrCatTV", other: "vrGloves", earrings: "vrCrystals", necklace: "vrChoker" };
const px = (l) => drawLina(l).data || drawLina(l);
const b0 = px(base);
const row = (y) => 46.5 + (y - 55.85) / .9;
for (const [s, id] of Object.entries(items)) {
  const a = px({ ...base, [s]: { id } }); let y0 = 1e9, y1 = -1, x0 = 1e9, x1 = -1;
  for (let i = 0; i < W * H; i++) { const d = Math.abs(a[i*4]-b0[i*4]) + Math.abs(a[i*4+1]-b0[i*4+1]) + Math.abs(a[i*4+2]-b0[i*4+2]); if (d > 30) { const y = (i / W) | 0, x = i % W; y0 = Math.min(y0, y); y1 = Math.max(y1, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
  console.log(id.padEnd(14), 'ảnh y', y0, '-', y1, ' lưới', row(y0).toFixed(1), '-', row(y1).toFixed(1), ' x', x0, '-', x1);
}
