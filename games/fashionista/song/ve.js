// Khuôn vẽ pixel theo thiet-ke/luat-ve-chung.md, dùng cho các cảnh vẽ lại (06/12/2026).
// - ramp(màu gốc): 6 sắc viền · bóng đậm · bóng · gốc · sáng · lóa (bóng ngả tím xanh, sáng ngả vàng ấm).
// - put(g, w, h, fn): vẽ một vật vào khung riêng rồi TỰ VIỀN mép ngoài: mỗi điểm viền lấy màu điểm vật nằm cạnh nó,
//   đậm hơn và ngả tím (không bao giờ đen). Mép trong giữa hai phần của vật thì tự tô bằng sắc bóng đậm.
// - Hình tròn, bầu dục đều tô bằng hàng điểm ảnh (E), không khử răng cưa, nên viền ra đúng từng điểm.

// ---------- màu ----------
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function toHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function fromHsl([h, s, l]) {
  h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return "#" + [r, g, b].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("");
}
// xoay sắc độ h về phía đích t, tối đa k độ
const toward = (h, t, k) => { let d = ((t - h + 540) % 360) - 180; return h + Math.max(-k, Math.min(k, d)); };
// dl: đổi độ sáng (âm = tối); bóng ngả về 250 (tím xanh), sáng ngả về 50 (vàng ấm)
export function shade(hex, dl) {
  const [h, s, l] = toHsl(hx(hex));
  if (dl < 0) return fromHsl([s < 0.06 ? 250 : toward(h, 255, -dl * 60), Math.min(1, s * (1 - dl * 0.2) + (s < 0.06 ? -dl * 0.25 : 0)), l + dl]);
  return fromHsl([s < 0.06 ? 45 : toward(h, 50, dl * 50), s < 0.06 ? dl * 0.6 : s, l + dl]);
}
const RAMPS = new Map();
export function ramp(hex) {
  if (RAMPS.has(hex)) return RAMPS.get(hex);
  const l = toHsl(hx(hex))[2];
  const up = Math.min(0.09, (1 - l) * 0.5), hi = Math.min(0.16, (1 - l) * 0.8);
  const r = { o: outlineOf(hex), dd: shade(hex, -0.2), d: shade(hex, -0.1), b: hex, l: shade(hex, up), h: shade(hex, hi) };
  RAMPS.set(hex, r); return r;
}
const OUTS = new Map();
export function outlineOf(hex) {
  if (OUTS.has(hex)) return OUTS.get(hex);
  const [h, s, l] = toHsl(hx(hex));
  // màu rất nhạt (trắng, kem): viền xám mận vừa, không đậm như màu khác để đồ trắng khỏi bị viền đỏ gắt
  const light = l > 0.86;
  const o = light ? fromHsl([toward(s < 0.06 ? 280 : h, 300, 40), 0.18, 0.55])
    : fromHsl([s < 0.06 ? 300 : toward(h, 300, 28), s < 0.06 ? 0.16 : Math.min(0.62, s * 0.62 + 0.12), Math.max(0.16, Math.min(0.36, l * 0.42))]);
  OUTS.set(hex, o); return o;
}

// ---------- tô ----------
export function R(g, x, y, w, h, c) { if (w <= 0 || h <= 0) return; g.fillStyle = c; g.fillRect(x, y, w, h); }
export const P = (g, x, y, c) => R(g, x, y, 1, 1, c);
// bầu dục tô theo hàng điểm ảnh; tâm (cx, cy), bán kính rx, ry (cho phép .5)
export function E(g, cx, cy, rx, ry, c) {
  g.fillStyle = c;
  for (let y = Math.ceil(cy - ry - 0.5); y <= Math.floor(cy + ry - 0.5); y++) {
    const dy = (y + 0.5 - cy) / ry, k = 1 - dy * dy; if (k < 0) continue;
    const half = rx * Math.sqrt(k), x0 = Math.round(cx - half), x1 = Math.round(cx + half);
    if (x1 > x0) g.fillRect(x0, y, x1 - x0, 1);
  }
}
// khối chữ nhật tô khối: sáng trên trái, tối dưới phải; r = ramp
export function box(g, x, y, w, h, r, o = {}) {
  R(g, x, y, w, h, r.b);
  if (w > 2 && h > 2) {
    R(g, x, y, w, 1, r.l); R(g, x, y, 1, h, r.l);
    R(g, x, y + h - 1, w, 1, r.d); R(g, x + w - 1, y, 1, h, r.d);
    if (o.deep !== false && h > 6) R(g, x + 1, y + h - 1, w - 1, 1, r.dd);
    if (o.hi !== false) { P(g, x + 1, y + 1, r.h); if (w > 8) R(g, x + 1, y + 1, 2, 1, r.h); }
  }
}
// tấm lõm (cánh cửa, ngăn kéo): mép trên trái tối, mép dưới phải sáng
export function inset(g, x, y, w, h, r) {
  R(g, x, y, w, h, r.b); R(g, x, y, w, 1, r.dd); R(g, x, y, 1, h, r.d); R(g, x, y + h - 1, w, 1, r.l); R(g, x + w - 1, y, 1, h, r.l);
}
// bầu dục tô khối: gốc, viền dưới phải tối, chấm sáng trên trái
export function ball(g, cx, cy, rx, ry, r, hi = true) {
  E(g, cx + 0.5, cy + 0.5, rx, ry, r.d); E(g, cx, cy, rx, ry, r.b);
  E(g, cx - rx * 0.25, cy - ry * 0.25, rx * 0.6, ry * 0.6, r.l);
  if (hi && rx >= 2) R(g, Math.round(cx - rx * 0.45), Math.round(cy - ry * 0.5), rx >= 4 ? 2 : 1, 1, r.h);
}
// tim pixel rộng 2s+1 (s >= 1), cl: chấm sáng
export function heart(g, x, y, s, c, cl) {
  const w = 2 * s + 1, h = Math.max(3, Math.round(w * 0.85)); g.fillStyle = c;
  if (s === 1) { g.fillRect(x, y, 1, 1); g.fillRect(x + 2, y, 1, 1); g.fillRect(x, y + 1, 3, 1); g.fillRect(x + 1, y + 2, 1, 1); return; }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = ((i + 0.5) / w - 0.5) * 2.5, Y = 1.25 - ((j + 0.5) / h) * 2.5;
    const q = X * X + Y * Y - 1; if (q * q * q - X * X * Y * Y * Y <= 0) g.fillRect(x + i, y + j, 1, 1);
  }
  if (cl) g.fillStyle = cl, g.fillRect(x + Math.max(1, Math.floor(s / 2)), y + 1, s > 2 ? 2 : 1, 1);
}
// kính: nền xanh nhạt, hai vệt sáng chéo
export function glass(g, x, y, w, h, base = "#bfe3f5") {
  const r = ramp(base); R(g, x, y, w, h, r.b); R(g, x, y + h - 2, w, 2, r.d);
  for (let i = 0; i < Math.min(w, h) * 0.5; i++) { P(g, x + 2 + i, y + Math.round(h * 0.45) - i, r.h); if (i > 1) P(g, x + 3 + i, y + Math.round(h * 0.45) - i, "#ffffff"); }
}

// ---------- vật có viền ----------
function makeCanvas(w, h) {
  if (typeof document !== "undefined") { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  return new OffscreenCanvas(w, h);
}
// vẽ vật cỡ w×h (fn(g) vẽ trong khung, toạ độ từ 0; được lấn ra ngoài tới M), viền mép ngoài, đặt vào g tại (0,0).
// opts.drop: bóng đổ 1 điểm xuống dưới phải (đồ treo tường); opts.floor: bóng mờ trên sàn (đồ đứng trên sàn, sàn ở y = h)
export function put(g, w, h, fn, opts = {}) {
  const M = opts.M ?? 8, c = makeCanvas(w + 2 * M, h + 2 * M), t = c.getContext("2d");
  t.translate(M, M); fn(t); t.setTransform(1, 0, 0, 1, 0, 0);
  if (opts.outline !== false) edge(t, c.width, c.height, opts.skip);
  if (opts.floor) { g.fillStyle = "rgba(110,60,50,.20)"; g.fillRect(opts.floor[0] ?? 2, h - 1, (opts.floor[1] ?? w) - (opts.floor[0] ?? 2) + 3, 3); g.fillRect((opts.floor[0] ?? 2) + 2, h + 2, (opts.floor[1] ?? w) - (opts.floor[0] ?? 2) - 1, 1); }
  if (opts.drop) {
    const s = makeCanvas(c.width, c.height), sg = s.getContext("2d");
    sg.drawImage(c, 0, 0); sg.globalCompositeOperation = "source-in"; sg.fillStyle = "rgba(150,90,80,.28)"; sg.fillRect(0, 0, c.width, c.height);
    g.drawImage(s, -M + 1, -M + 1);
  }
  g.drawImage(c, -M, -M);
}
// tự viền: điểm trống cạnh điểm vật (4 hướng) thành màu viền của điểm đó; điểm mờ nửa vời được làm rõ hẳn
function edge(t, W, H, skip) {
  const im = t.getImageData(0, 0, W, H), d = im.data, n = W * H, solid = new Uint8Array(n);
  for (let i = 0; i < n; i++) { if (d[i * 4 + 3] >= 128) { solid[i] = 1; d[i * 4 + 3] = 255; } else d[i * 4 + 3] = 0; }
  const out = new Uint8ClampedArray(d);
  const cache = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (solid[i]) continue;
    let j = -1;
    if (y > 0 && solid[i - W]) j = i - W; else if (x > 0 && solid[i - 1]) j = i - 1; else if (x < W - 1 && solid[i + 1]) j = i + 1; else if (y < H - 1 && solid[i + W]) j = i + W;
    if (j < 0) continue;
    const key = (d[j * 4] << 16) | (d[j * 4 + 1] << 8) | d[j * 4 + 2];
    if (skip && skip(key)) continue;
    let o = cache.get(key);
    if (!o) { o = hx(outlineOf("#" + key.toString(16).padStart(6, "0"))); cache.set(key, o); }
    out[i * 4] = o[0]; out[i * 4 + 1] = o[1]; out[i * 4 + 2] = o[2]; out[i * 4 + 3] = 255;
  }
  im.data.set(out); t.putImageData(im, 0, 0);
}
