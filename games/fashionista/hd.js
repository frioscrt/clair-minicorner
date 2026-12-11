// Fashionista bản lớn (hướng A, thử 05/12): người cao ~134 điểm ảnh, tỉ lệ anime.
// Mỗi mảnh (lọn tóc, tay áo, ống chân...) là một mặt nạ riêng, được tô khối tự động theo ánh sáng
// từ trên trái (tối dần ra mép như vật tròn), viền đậm chỉ ở mép ngoài, mép giáp mảnh khác dùng bóng.

export const W = 72, H = 144;

// ---------- màu ----------
function hexToHsl(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let s = 0, hu = 0;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    hu = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    hu *= 60;
  }
  return [hu, s, l];
}
function hsl(h, s, l) {
  h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}
const toward = (h, t, a) => h + ((((t - h + 540) % 360) - 180) * a);
// 6 sắc: 0 viền, 1 bóng đậm, 2 bóng, 3 gốc, 4 sáng, 5 bóng lóa
export function ramp(hex, kind) {
  const [h, s, l] = hexToHsl(hex);
  const cool = (a) => toward(h, 265, a), warm = (a) => toward(h, 50, a);
  if (kind === "hair") return [          // tóc: viền nâu đậm (không gần đen), các sắc gần nhau hơn để mượt
    hsl(cool(0.15), s * 0.6 + 0.06, Math.max(0.12, l * 0.42)),
    hsl(cool(0.15), s * 0.8, l * 0.66), hsl(cool(0.08), s * 0.9, l * 0.83), hsl(h, s, l),
    hsl(warm(0.1), s * 0.95, l + (1 - l) * 0.3), hsl(warm(0.15), s * 0.7, l + (1 - l) * 0.68)];
  if (kind === "skin") return [
    hsl(h - 6, s * 0.45, l * 0.58), hsl(h - 8, s * 0.9, l * 0.8), hsl(h - 5, s * 0.95, l * 0.9), hsl(h, s, l),
    hsl(h + 4, s * 0.9, l + (1 - l) * 0.35), hsl(h + 4, s * 0.6, l + (1 - l) * 0.7)];
  return [
    hsl(cool(0.2), s * 0.5 + 0.08, Math.max(0.1, l * 0.34)),
    hsl(cool(0.2), s * 0.75, l * 0.62), hsl(cool(0.1), s * 0.9, l * 0.8), hsl(h, s, l),
    hsl(warm(0.1), s * 0.95, l + (1 - l) * 0.35), hsl(warm(0.15), s * 0.7, l + (1 - l) * 0.72)];
}

// ---------- mặt nạ ----------
// Dáng (chốt 05/12: nửa chibi). Mọi món vẽ trong "toạ độ gốc" (người cao 3,5 đầu như bản đầu tiên);
// XF đổi toạ độ gốc sang điểm ảnh thật: đầu to ra, thân ngắn lại. fwd: gốc -> màn hình, inv: ngược lại.
// ellipse, poly, stroke, clip, nét chi tiết đều đi qua XF, nên đồ cũ và đồ mới tự khớp dáng.
export const XF = { inv: (x, y) => [x, y], fwd: (x, y) => [x, y] };
export const mask = () => new Uint8Array(W * H);
const inb = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
export const get = (m, x, y) => (inb(x, y) ? m[y * W + x] : 0);
export function ellipse(m, cx, cy, rx, ry) {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const [sx, sy] = XF.inv(x + 0.5, y + 0.5), dx = (sx - cx) / rx, dy = (sy - cy) / ry;
    if (dx * dx + dy * dy <= 1) m[y * W + x] = 1;
  }
  return m;
}
export function poly(m, pts) {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const [px, py] = XF.inv(x + 0.5, y + 0.5); let ins = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) ins = !ins;
    }
    if (ins) m[y * W + x] = 1;
  }
  return m;
}
export function stroke(m, p0, p1, p2, r0, r1) {
  const N = 80, pts = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = (1 - t) ** 2, b = 2 * (1 - t) * t, c = t * t;
    pts.push([a * p0[0] + b * p1[0] + c * p2[0], a * p0[1] + b * p1[1] + c * p2[1], r0 + (r1 - r0) * t]);
  }
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const [x, y, r] of pts) { const [X, Y] = XF.fwd(x, y); x0 = Math.min(x0, X - r * 2 - 2); x1 = Math.max(x1, X + r * 2 + 2); y0 = Math.min(y0, Y - r * 2 - 2); y1 = Math.max(y1, Y + r * 2 + 2); }
  // 11/12 (chống lag): khung bao nét ở toạ độ gốc; điểm nằm ngoài khung này chắc chắn không chạm nét nào, khỏi dò 81 điểm
  let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
  for (const [x, y, r] of pts) { a0 = Math.min(a0, x - r); a1 = Math.max(a1, x + r); b0 = Math.min(b0, y - r); b1 = Math.max(b1, y + r); }
  for (let y = Math.max(0, Math.floor(y0)); y < Math.min(H, y1); y++) for (let x = Math.max(0, Math.floor(x0)); x < Math.min(W, x1); x++) {
    const [sx, sy] = XF.inv(x + 0.5, y + 0.5);
    if (sx < a0 || sx > a1 || sy < b0 || sy > b1) continue;
    for (const [px, py, r] of pts) { const dx = sx - px, dy = sy - py; if (dx * dx + dy * dy <= r * r) { m[y * W + x] = 1; break; } }
  }
  return m;
}
export function mirror(m) {
  for (let y = 0; y < H; y++) for (let x = 0; x < W / 2; x++) {
    const a = y * W + x, b = y * W + (W - 1 - x);
    m[a] = m[b] = m[a] || m[b];
  }
  return m;
}
export const flipX = (m) => { const o = mask(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) o[y * W + x] = m[y * W + W - 1 - x]; return o; };
export function clip(m, keep) { for (let i = 0; i < m.length; i++) { const [sx, sy] = XF.inv((i % W) + 0.5, ((i / W) | 0) + 0.5); if (!keep(sx - 0.5, sy - 0.5, i % W, (i / W) | 0)) m[i] = 0; } return m; }
export function minus(m, o) { for (let i = 0; i < m.length; i++) if (o[i]) m[i] = 0; return m; }
export function union(...ms) { const o = mask(); for (const m of ms) for (let i = 0; i < o.length; i++) if (m[i]) o[i] = 1; return o; }

// khoảng cách tới mép (chamfer 3-4), dùng để tô khối
function dist(m) {
  const d = new Float32Array(W * H), BIG = 1e6;
  for (let i = 0; i < d.length; i++) d[i] = m[i] ? BIG : 0;
  const at = (x, y) => (inb(x, y) ? d[y * W + x] : 0);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (!d[i]) continue;
    d[i] = Math.min(d[i], at(x - 1, y) + 3, at(x, y - 1) + 3, at(x - 1, y - 1) + 4, at(x + 1, y - 1) + 4);
  }
  for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) {
    const i = y * W + x; if (!d[i]) continue;
    d[i] = Math.min(d[i], at(x + 1, y) + 3, at(x, y + 1) + 3, at(x + 1, y + 1) + 4, at(x - 1, y + 1) + 4);
  }
  for (let i = 0; i < d.length; i++) d[i] /= 3;
  return d;
}

// ---------- vẽ ----------
// Một bức vẽ giữ, cho mỗi điểm: mảnh nào sở hữu và sắc mấy (0..5). Màu tính ở cuối.
export function canvas() { return { owner: new Int16Array(W * H).fill(-1), tone: new Uint8Array(W * H), fixed: new Map(), pieces: [] }; }

const L3 = (() => { const v = [-0.5, -0.62, 0.6], n = Math.hypot(...v); return v.map((a) => a / n); })();

// opts: R độ tròn (lớn = khối tròn đầy, nhỏ = phẳng giữa, tối mép), soft (bớt tương phản),
// lines: [[x,y,tone]] nét chi tiết theo sắc của mảnh, group: tên nhóm (mảnh cùng nhóm giáp nhau không vẽ viền)
export function paint(cv, m, hex, opts = {}) {
  const id = cv.pieces.length;
  cv.pieces.push({ ramp: ramp(hex, opts.kind), group: opts.group ?? id, m, opts });
  return shadePiece(cv, id);
}
// tô lại một mảnh đã có lên trên cùng (tay giơ lên trước tóc, trước mặt khi tạo dáng).
// friends: các nhóm cùng phe (tay, tay áo, bàn tay); giáp mảnh ngoài phe thì vẽ viền đậm như giáp nền
export function repaint(cv, id, friends) { return shadePiece(cv, id, friends); }
function shadePiece(cv, id, friends = null) {
  if (cv.pieces[id].px) { for (const [i, t] of cv.pieces[id].px) { cv.owner[i] = id; cv.tone[i] = t; cv.fixed.delete(i); } return id; }   // đồ vẽ tay (do/pixel.js): giữ nguyên sắc
  const { m, opts = {} } = cv.pieces[id], R = opts.R || 5;   // 09/12: mảnh tô lại bằng tint (không có opts) cũng vẽ lại được khi giơ tay
  const d = dist(m);
  const hgt = (x, y) => { if (!get(m, x, y)) return 0; const t = Math.min(d[y * W + x] / R, 1); return Math.sqrt(1 - (1 - t) * (1 - t)); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!get(m, x, y)) continue;
    const i = y * W + x;
    const gx = (hgt(x + 1, y) - hgt(x - 1, y)) * 0.5, gy = (hgt(x, y + 1) - hgt(x, y - 1)) * 0.5;
    let nx = -gx * 2.2, ny = -gy * 2.2, nz = 1; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
    let v = nx * L3[0] + ny * L3[1] + nz * L3[2];
    if (opts.soft) v = 0.6 + (v - 0.6) * 0.6;
    v += (opts.bias || 0);
    let t = v > 0.93 ? 4 : v > 0.5 ? 3 : v > 0.25 ? 2 : 1;
    if (opts.maxTone != null) t = Math.min(t, opts.maxTone);
    // mép ngoài: viền đậm nếu giáp nền trống, giáp mảnh khác cùng nhóm thì bỏ, khác nhóm thì bóng đậm
    const edgeN = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([a, b]) => !get(m, a, b));
    if (edgeN.length && !opts.noLine) {
      let bare = false, other = false;
      for (const [a, b] of edgeN) {
        const o = inb(a, b) ? cv.owner[b * W + a] : -1;
        if (o < 0) bare = true;
        else if (cv.pieces[o].group !== cv.pieces[id].group) { if (friends && !friends.has(cv.pieces[o].group)) bare = true; else other = true; }
      }
      if (bare) t = 0; else if (other) t = opts.innerLine ?? 1;
    }
    cv.owner[i] = id; cv.tone[i] = t; cv.fixed.delete(i);
  }
  for (const [x0, y0, t] of opts.lines || []) { const [X, Y] = XF.fwd(x0 + 0.5, y0 + 0.5), x = Math.floor(X), y = Math.floor(Y); if (get(m, x, y)) cv.tone[y * W + x] = t; }
  return id;
}
// bóng đổ của mảnh `id` lên các mảnh nằm dưới (dưới cằm, dưới mái tóc...)
export function castShadow(cv, id, { dx = 1, dy = 2, onto } = {}) {
  const m = cv.pieces[id].m;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!get(m, x, y)) continue;
    for (let k = 1; k <= dy; k++) {
      const xx = x + Math.round((dx * k) / dy), yy = y + k;
      if (!inb(xx, yy) || get(m, xx, yy)) continue;
      const j = yy * W + xx, o = cv.owner[j];
      if (o < 0 || o === id || (onto && !onto.includes(o))) continue;
      if (cv.tone[j] > 2) cv.tone[j] = 2;
    }
  }
}
// điểm màu cố định (mắt, miệng...), a = độ đục 0..1 trộn với màu bên dưới
export function dot(cv, x, y, rgb, a = 1) { if (inb(x, y)) cv.fixed.set(y * W + x, [rgb, a]); }
// điểm màu nằm trên cùng, đè cả tóc và mũ (giọt mồ hôi, dấu chấm than của biểu cảm...)
export function over(cv, x, y, rgb, a = 1) { if (inb(x, y)) (cv.over ||= new Map()).set(y * W + x, [rgb, a]); }

export function render(cv, buf = new Uint8ClampedArray(W * H * 4)) {
  buf.fill(0);
  for (let i = 0; i < W * H; i++) {
    const o = cv.owner[i];
    let c = o >= 0 ? cv.pieces[o].ramp[cv.tone[i]] : null;
    const f = cv.fixed.get(i);
    if (f) c = c && f[1] < 1 ? c.map((v, k) => Math.round(v + (f[0][k] - v) * f[1])) : f[0];
    const v = cv.over && cv.over.get(i);
    let a = 255;
    if (v) { if (c) { if (v[1] < 1) c = c.map((u, k) => Math.round(u + (v[0][k] - u) * v[1])); else c = v[0]; } else { c = v[0]; a = Math.round(v[1] * 255); } }
    if (!c) continue;
    buf[i * 4] = c[0]; buf[i * 4 + 1] = c[1]; buf[i * 4 + 2] = c[2]; buf[i * 4 + 3] = a;
  }
  return buf;
}

// ---------- tóc: tô cả mảng như một khối mượt ----------
// làm mượt mép: lấp khe 1 điểm ảnh, bỏ điểm lẻ (tính trên điểm ảnh màn hình)
export function smooth(m, n = 2) {
  for (let k = 0; k < n; k++) {
    const src = m.slice();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let c = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && get(src, x + dx, y + dy)) c++;
      const i = y * W + x;
      if (!src[i] && c >= 6) m[i] = 1;
      else if (src[i] && c <= 1) m[i] = 0;
    }
  }
  return m;
}
// o.parts: các mặt nạ lọn con (lọn sau đè lọn trước); mép giáp giữa hai lọn tô sắc 2 thay cho viền tối.
// o.strands: mặt nạ sợi tóc (sắc 2). o.dark(sx, sy): vùng tối (toạ độ gốc), ví dụ sau gáy.
// o.lines như paint. Bóng: mép dưới-phải tối dần, mép trên-trái sáng nhẹ.
export function paintHair(cv, m, hex, o = {}) {
  smooth(m);
  const id = cv.pieces.length, group = o.group ?? "hair";
  cv.pieces.push({ ramp: ramp(hex, o.ramp ?? "hair"), group, m });
  const part = o.parts ? new Int16Array(W * H).fill(-1) : null;
  if (part) o.parts.forEach((pm, k) => { for (let i = 0; i < pm.length; i++) if (pm[i] && m[i]) part[i] = k; });
  const has = (x, y) => get(m, x, y);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (!m[i]) continue;
    let t = 3;
    const edgeN = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([a, b]) => !has(a, b));
    let bare = false, other = false;
    for (const [a, b] of edgeN) {
      const ow = inb(a, b) ? cv.owner[b * W + a] : -1;
      if (ow < 0) bare = true; else if (cv.pieces[ow].group !== group) other = true;
    }
    if (bare) t = 0;
    else if (other) t = 1;
    else {
      if (!has(x + 1, y + 1) || !has(x + 2, y + 2) || !has(x, y + 2)) t = 2;              // mép dưới-phải
      else if (o.rim !== false && (!has(x - 1, y - 1) || !has(x - 1, y)) && has(x + 1, y + 1)) t = 4;   // mép trên-trái
      if (t >= 3 && o.dark) { const [sx, sy] = XF.inv(x + 0.5, y + 0.5); if (o.dark(sx, sy)) t = 2; }
      if (t >= 3) for (const [a, b] of [[x - 2, y], [x + 2, y], [x, y + 2]]) {           // vành bóng cạnh mặt, cạnh người
        if (has(a, b) || !inb(a, b)) continue;
        const ow = cv.owner[b * W + a];
        if (ow >= 0 && cv.pieces[ow].group !== group) { t = 2; break; }
      }
      if (o.strands && o.strands[i] && t >= 2) t = o.strandTone ?? 1;
      if (part && part[i] >= 0) for (const [a, b] of [[x - 1, y], [x + 1, y], [x, y + 1]]) {
        const q = inb(a, b) ? part[b * W + a] : -1;
        if (q >= 0 && q < part[i]) { t = XF.inv(x + 0.5, y + 0.5)[1] > 21 ? 1 : 2; break; }
      }
    }
    cv.owner[i] = id; cv.tone[i] = t; cv.fixed.delete(i);
  }
  for (const [x0, y0, t] of o.lines || []) { const [X, Y] = XF.fwd(x0 + 0.5, y0 + 0.5), x = Math.floor(X), y = Math.floor(Y); if (get(m, x, y)) cv.tone[y * W + x] = t; }
  return id;
}
