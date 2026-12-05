// THỬ NGHIỆM (05/12/2026): cho Lina mặc thẳng icon vẽ sẵn (ảnh trải phẳng), thay cho đồ vẽ bằng code.
// Không khớp dáng hoàn hảo: icon chỉ được thu nhỏ rồi đặt vào một khung theo từng ô (FIT).
// Toạ độ khung là điểm ảnh trên hình Lina 72×144 (dáng nửa chibi). Món nào lệch thì thêm vào NUDGE.
import { item, SLOT } from "./kho.js";
import { layerOf, codeExtent } from "./lina-hd.js";
import { XF } from "./hd.js";

// x, y: điểm neo; w: bề ngang món; at: neo ở mép trên / giữa / mép dưới; maxH: cao tối đa (thu nhỏ thêm nếu vượt)
// span: cao từ đâu tới đâu thì theo món cùng tên vẽ bằng code (váy ngắn tới đùi, váy dạ hội chạm gót);
//       bề ngang theo tỉ lệ ảnh nhưng ép trong minW..maxW (có thể méo nhẹ)
// pair: tách đôi (tất, khuyên tai), mỗi chiếc đặt ở x ± pair; reach: đồ dài kéo giãn dọc cho chạm tới y này
export const FIT = {
  back:     { x: 36, y: 74, w: 66, at: "mid", behind: true },
  top:      { x: 36, y: 55, w: 30, at: "top", maxH: 34 },
  bottom:   { x: 36, span: true, minW: 17, maxW: 27 },
  skirt:    { x: 36, span: true, minW: 22, maxW: 40 },
  dress:    { x: 36, span: true, minW: 22, maxW: 42 },
  socks:    { x: 36, span: true, minW: 7, maxW: 12, pair: 5.6 },
  shoes:    { x: 36, span: true, minW: 20, maxW: 28 },
  necklace: { x: 36, y: 56, w: 14, at: "top", maxH: 12 },
  bag:      { x: 55, y: 92, w: 15, at: "mid", maxH: 18 },
  other:    { x: 36, y: 66, w: 18, at: "mid", maxH: 22 },
  bracelet: { x: 21.3, y: 91, w: 6, at: "mid" },
  glasses:  { x: 36, y: 41, w: 24, at: "mid" },
  earrings: { x: 36, y: 46, w: 6, at: "top", pair: 19.5, maxH: 9 },
  headband: { x: 36, y: 20, w: 27, at: "mid" },
  clip:     { x: 50, y: 24, w: 9, at: "mid" },
  bow:      { x: 48, y: 15, w: 16, at: "mid" },
  tie:      { w: 7, at: "mid" },
  hat:      { x: 36, y: 29, w: 38, at: "bottom", maxH: 30 },
  hair:     { x: 36, y: 13, w: 44, at: "top" },
};
// món khác chỗ với cả ô (ô "Khác" gồm thắt lưng, cà vạt, găng, ô...): ghi đè khung của ô
export const FIT_ITEM = {
  "other/belt": { y: 80, w: 22 }, "other/cummerbund": { y: 80, w: 22 }, "other/suspenders": { y: 57, at: "top", w: 18, maxH: 26 },
  "other/bowtie": { y: 57, w: 9 }, "other/necktie": { y: 56, at: "top", w: 6, maxH: 22 }, "other/collar": { y: 56, at: "top", w: 18 },
  "other/scarf": { y: 56, at: "top", w: 20 }, "other/muffler": { y: 56, at: "top", w: 20 }, "other/shawl": { y: 55, at: "top", w: 32 },
  "other/glovesShort": { y: 92, w: 8, pair: 14.7 }, "other/glovesLong": { y: 96, at: "bottom", w: 8, pair: 14.7, maxH: 30 },
  "other/fan": { x: 54, y: 88, w: 14 }, "other/umbrella": { x: 58, y: 70, w: 26, maxH: 60 },
  "bag/backpack": { x: 36, y: 72, w: 26, behind: true }, "bag/miniBackpack": { x: 36, y: 70, w: 20, behind: true },
  "bow/choker": { x: 36, y: 56, w: 12 }, "bow/backBow": { x: 36, y: 24, w: 18 }, "bow/sideLeft": { x: 24, y: 15 },
};
// chỉnh riêng từng món: { dx, dy, k (nhân cỡ) }
export const NUDGE = {};

let BOX = null;                       // icon/khung.json: [x, y, rộng, cao, cột tách] trên ảnh 144px
const imgs = new Map();
let wake = null;                      // hàm vẽ lại của lượt đang vẽ: ảnh nào tải xong thì gọi lại
export async function loadBoxes() { if (!BOX) BOX = await (await fetch(new URL("./icon/khung.json", import.meta.url))).json(); }
function img(code) {
  let im = imgs.get(code);
  if (!im) {
    im = new Image(); im.decoding = "async"; im.waiters = new Set();
    im.onload = () => { const ws = [...im.waiters]; im.waiters.clear(); requestAnimationFrame(() => ws.forEach((w) => w())); };
    im.src = new URL(`./icon/${code}.webp`, import.meta.url).href; imgs.set(code, im);
  }
  if (im.complete && im.naturalWidth) return im;
  if (wake) im.waiters.add(wake);
  return null;
}

// look chỉ còn người + tóc vẽ code (mọi đồ khác bỏ ra để đặt ảnh lên)
export function bareLook(look, drawnHair = false) {
  const l = JSON.parse(JSON.stringify(look));
  for (const s of Object.keys(SLOT)) if (s !== "hair") l[s] = null;
  if (drawnHair) l.hair = { ...l.hair, id: "pixie" };
  return l;
}

// vẽ một món: (sx,sy,sw,sh) phần ảnh nguồn; đặt theo khung f; S = số điểm ảnh màn hình cho 1 điểm của Lina
function place(g, im, src, f, nud, S, ox, oy, cx = f.x) {
  const [sx, sy, sw, sh] = src;
  if (f.span) {
    const [y0, y1] = f.span, h = y1 - y0 + 1, w = Math.max(f.minW, Math.min(f.maxW, (sw * h) / sh)) * (nud.k || 1);
    g.drawImage(im, sx, sy, sw, sh, ox + (cx - w / 2 + (nud.dx || 0)) * S, oy + (y0 + (nud.dy || 0)) * S, w * S, h * S);
    return;
  }
  let s = f.w / sw;
  if (f.maxH && sh * s > f.maxH) s = f.maxH / sh;
  if (f.maxW && sw * s > f.maxW) s = f.maxW / sw;
  s *= nud.k || 1;
  let w = sw * s, h = sh * s;
  const top = f.at === "top" ? f.y : f.at === "bottom" ? f.y - h : f.y - h / 2;
  const x = cx - w / 2 + (nud.dx || 0), y = top + (nud.dy || 0);
  g.drawImage(im, sx, sy, sw, sh, ox + x * S, oy + y * S, w * S, h * S);
}
function wearIcon(g, slot, id, S, ox, oy, extra = {}) {
  const code = `${slot}/${id}`, b = BOX && BOX[code], im = img(code);
  if (!b || !im) return false;
  const f = { ...FIT[slot], ...FIT_ITEM[code], ...extra };
  if (f.span === true) f.span = codeExtent(slot, item(slot, id));
  const nud = NUDGE[code] || {}, [bx, by, bw, bh, split] = b;
  if (f.pair) {                                                        // tách đôi: nửa trái đeo bên trái Lina
    const L = [bx, by, split - bx, bh], R = [split, by, bx + bw - split, bh];
    const k = f.w / Math.max(L[2], R[2]);
    place(g, im, L, { ...f, w: L[2] * k }, nud, S, ox, oy, f.x - f.pair);
    place(g, im, R, { ...f, w: R[2] * k }, nud, S, ox, oy, f.x + f.pair);
  } else place(g, im, [bx, by, bw, bh], f, nud, S, ox, oy);
  return true;
}

// Vẽ Lina mặc ảnh lên g. base = hình Lina không đồ (RGBA 72×144, từ drawLina(bareLook(look))).
// Ảnh chưa tải xong thì bỏ qua lượt này và gọi again() khi tải xong.
export function drawDrawn(g, look, base, S, ox, oy, again, opt = {}) {
  wake = again;
  const L = (k) => { const s = look[k]; const it = s && item(k, s.id); return it ? [s.id, it] : null; };
  const baseCv = document.createElement("canvas"); baseCv.width = 72; baseCv.height = 144;
  baseCv.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(base), 72, 144), 0, 0);
  const drawBase = (y0 = 0, y1 = 144) => {
    const sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = false;
    g.drawImage(baseCv, 0, y0, 72, y1 - y0, ox, oy + y0 * S, 72 * S, (y1 - y0) * S);
    g.imageSmoothingEnabled = sm;
  };
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
  const behind = (k) => { const w = L(k); return w && { ...FIT[k], ...FIT_ITEM[`${k}/${w[0]}`] }.behind ? w : null; };
  for (const k of ["back", "bag"]) { const w = behind(k); if (w) wearIcon(g, k, w[0], S, ox, oy); }
  drawBase();
  // quần áo theo cùng thứ tự lớp như bản vẽ code
  const dr = L("dress"), on = ["socks", "shoes"];
  if (dr) on.push("dress"); else on.push("bottom", "skirt");
  if (!dr || dr[1].overTop) on.push("top");
  on.map((k, n) => [k, L(k), n]).filter((e) => e[1]).map(([k, w, n]) => [layerOf(k, w[1]), n, k, w[0]])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach(([, , k, id]) => wearIcon(g, k, id, S, ox, oy));
  drawBase(0, 54);                                                   // mặt + tóc phía trên cổ luôn nằm trên áo
  for (const k of ["necklace", "bag", "other", "bracelet"]) { const w = L(k); if (w && !behind(k)) wearIcon(g, k, w[0], S, ox, oy); }
  if (opt.drawnHair) wearIcon(g, "hair", look.hair.id, S, ox, oy);
  for (const k of ["glasses", "earrings", "headband", "clip", "bow"]) { const w = L(k); if (w) wearIcon(g, k, w[0], S, ox, oy); }
  const tie = L("tie"), hair = item("hair", look.hair.id);
  if (tie && hair && hair.ties) for (const [x, y] of hair.ties) { const [X, Y] = XF.fwd(x, y); wearIcon(g, "tie", tie[0], S, ox, oy, { x: X, y: Y }); }
  const hat = L("hat"); if (hat) wearIcon(g, "hat", hat[0], S, ox, oy);
}
