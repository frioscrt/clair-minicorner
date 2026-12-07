// Bản vẽ lại bản đồ Port Lumi theo tờ tham khảo 1 bộ mới (tham-khao/canh-2/1-ban-do.jpg). Vẽ lại 07/12/2026.
// Bản cũ là drawMap trong song/ban-do.js, giữ nguyên (chọn ở Menu > Hình cảnh, dòng "map").
// Vẽ ở độ phân giải gấp đôi (600×400) để đủ chỗ cho chi tiết; vùng chạm, bảng tên, ghim vẫn theo toạ độ 300×200 của ZONES
// (index.html đổi toạ độ chạm theo tỉ lệ khung, nên không cần sửa gì). Mỗi khu đứng đúng trong khung `box` của nó, nhân 2.
import { R, P, E, box, ball, heart, put, ramp, glass } from "./ve.js";

export const K = 2, NW = 600, NH = 400;

function canvas(w, h) {
  if (typeof document !== "undefined") { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  return new OffscreenCanvas(w, h);
}
function at(g, x, y, w, h, fn, opts) { g.save(); g.translate(x, y); put(g, w, h, fn, opts); g.restore(); }
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

const GRASS = { spring: "#a6dc86", summer: "#97d27a", autumn: "#c9d488", winter: "#eef3f8" };
const SAND = "#f7deaa", SEA = "#7fd0f2";

// ---------- bờ biển ----------
// biển ở bên phải (x > rc(y)) và dưới cùng (y > bc(x)); góc dưới phải là bãi cát Boho thoải xuống biển
const rc = (y) => Math.round(566 + 4 * Math.sin(y / 13) + 2 * Math.sin(y / 5.3) - (y > 230 ? (y - 230) * 0.22 : 0));
const bc = (x) => Math.round(356 + 4 * Math.sin(x / 14) + 2 * Math.sin(x / 4.7) - (x > 430 ? (x - 430) * 0.1 : 0) + (x < 120 ? Math.max(0, 14 - x * 0.12) : 0));
// đảo đá nhỏ có hải đăng (dưới, giữa trái)
const ISLE = [236, 372, 26, 16];
const inIsle = (x, y) => { const dx = (x - ISLE[0]) / ISLE[2], dy = (y - ISLE[1]) / ISLE[3]; return dx * dx + dy * dy < 1 + 0.12 * Math.sin(x / 3 + y / 4); };
const isSea = (x, y) => (x > rc(y) || y > bc(x)) && !inIsle(x, y);
// bãi cát: phần đất gần biển ở góc dưới phải
const isBeach = (x, y) => { const dx = (x - 526) / 104, dy = (y - 296) / 112; return x > 432 && dx * dx + dy * dy < 1; };

// khoảng cách tới biển (cho đất) và tới đất (cho biển), đo kiểu bàn cờ, 2 lượt
function distFields() {
  const N = NW * NH, dl = new Float32Array(N), ds = new Float32Array(N), BIG = 1e4;
  for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) { const s = isSea(x, y), i = y * NW + x; dl[i] = s ? 0 : BIG; ds[i] = s ? BIG : 0; }
  for (const d of [dl, ds]) {
    for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
      const i = y * NW + x; let v = d[i];
      if (x > 0) v = Math.min(v, d[i - 1] + 1); if (y > 0) v = Math.min(v, d[i - NW] + 1);
      if (x > 0 && y > 0) v = Math.min(v, d[i - NW - 1] + 1.4); if (x < NW - 1 && y > 0) v = Math.min(v, d[i - NW + 1] + 1.4); d[i] = v;
    }
    for (let y = NH - 1; y >= 0; y--) for (let x = NW - 1; x >= 0; x--) {
      const i = y * NW + x; let v = d[i];
      if (x < NW - 1) v = Math.min(v, d[i + 1] + 1); if (y < NH - 1) v = Math.min(v, d[i + NW] + 1);
      if (x < NW - 1 && y < NH - 1) v = Math.min(v, d[i + NW + 1] + 1.4); if (x > 0 && y < NH - 1) v = Math.min(v, d[i + NW - 1] + 1.4); d[i] = v;
    }
  }
  return { dl, ds };
}
let FIELDS = null;

// đá vách: chia ô kiểu Voronoi thành từng tảng tròn, sáng trên trái, khe tối
const ROCK = ["#d9b694", "#cfa784", "#e2c3a2"];
function rockPx(x, y) {
  const S = 9, cx = Math.floor(x / S), cy = Math.floor(y / S);
  let b1 = 1e9, b2 = 1e9, sx = 0, sy = 0, id = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const gx = cx + i, gy = cy + j, px = (gx + 0.2 + hash(gx, gy) * 0.6) * S, py = (gy + 0.2 + hash(gy + 9, gx) * 0.6) * S;
    const d = (x - px) ** 2 + (y - py) ** 2 * 1.3;
    if (d < b1) { b2 = b1; b1 = d; sx = px; sy = py; id = gx * 7 + gy * 13; } else if (d < b2) b2 = d;
  }
  const r = ramp(ROCK[((id % 3) + 3) % 3]);
  if (Math.sqrt(b2) - Math.sqrt(b1) < 1.1) return r.dd;
  const dx = x - sx, dy = y - sy;
  if (dx + dy < -5) return r.l; if (dx + dy > 4) return r.d; return r.b;
}

function ground(g, se, now) {
  const { dl, ds } = FIELDS || (FIELDS = distFields());
  const gr = ramp(GRASS[se]), img = g.getImageData(0, 0, NW, NH), D = img.data;
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const C = new Map(); const cc = (h) => C.get(h) || (C.set(h, hex(h)), C.get(h));
  const sea = ramp(SEA), deep = "#6cc3ec", sand = ramp(SAND);
  const k = Math.floor(now / 700) % 2;
  for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
    const i = y * NW + x; let c;
    if (dl[i] === 0) {   // biển
      const d = ds[i], beachSide = isBeach(x - 3, y - 3) || isBeach(x - 6, y);
      if (d < 1.5) c = beachSide ? "#fffaf0" : "#ffffff";
      else if (d < 3) c = beachSide ? "#dff5fb" : sea.h;
      else if (d < 9) c = sea.l;
      else if (d < 26) c = SEA;
      else c = (x + y) % 2 && d < 30 ? SEA : deep;
      // sóng: vòng cung trắng nhỏ rải đều
      const wx = (x + k * 2) % 34, wy = y % 22, off = Math.floor(y / 22) % 2 ? 17 : 0, ww = (wx + off) % 34;
      if (d > 6 && wy === 0 && ww > 2 && ww < 8 && hash(Math.floor((x + off) / 34), Math.floor(y / 22)) < 0.7) c = "#ffffff";
      if (d > 6 && wy === 1 && (ww === 2 || ww === 8) && hash(Math.floor((x + off) / 34), Math.floor(y / 22)) < 0.7) c = sea.h;
    } else {
      const d = dl[i];
      if (isBeach(x, y) && d < 120) {
        c = d < 2.5 ? sand.d : (hash(x, y) < 0.06 ? sand.l : hash(x + 3, y) < 0.04 ? sand.d : SAND);
        if (d > 14 && !isBeach(x - 5, y - 5) && hash(x, y + 1) < 0.5) c = gr.b;   // mép cỏ lởm chởm
      } else if (d < 12 + 2 * Math.sin(x / 5 + y / 7)) c = d < 1.5 ? "#a8866e" : rockPx(x, y);
      else if (d < 14 + 2 * Math.sin(x / 5 + y / 7)) c = gr.d;   // mép cỏ trên vách
      else {
        const h = hash(x, y);
        c = se === "winter" ? (h < 0.05 ? "#dbe5ef" : GRASS.winter) : h < 0.035 ? gr.d : h < 0.07 ? gr.l : GRASS[se];
        // khóm cỏ chữ v
        if (se !== "winter" && x % 11 === 3 && y % 9 === 5 && hash(x >> 3, y >> 3) < 0.5) c = gr.d;
      }
    }
    const [r, gg, b] = cc(c), o = i * 4; D[o] = r; D[o + 1] = gg; D[o + 2] = b; D[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
}

// ---------- đường lát đá cong ----------
// đường là chuỗi điểm làm tròn góc (Chaikin), tô theo mặt nạ rồi lát đá kem, viền be đậm chỗ giáp cỏ
function smooth(pts, n = 3, closed = false) {
  let p = pts;
  for (let k = 0; k < n; k++) {
    const q = closed ? [] : [p[0]];
    for (let i = 0; i < p.length - (closed ? 0 : 1); i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    if (!closed) q.push(p[p.length - 1]); p = q;
  }
  return p;
}
const ROADS = [
  { w: 9, closed: true, pts: [[170, 36], [386, 36], [410, 56], [410, 314], [388, 334], [168, 334], [146, 312], [146, 58]] },          // vòng quanh hai khu chính
  { w: 9, pts: [[18, 168], [80, 182], [146, 179], [410, 179], [470, 182], [548, 172]] },   // trục ngang giữa: Vintage ↔ Neon
  { w: 6, pts: [[272, 36], [276, 12], [270, -6]] },                                          // lối lên rừng phía trên
  { w: 6, pts: [[410, 34], [444, 36], [456, 52]] },                                          // nhánh lên salon
  { w: 6, pts: [[146, 244], [124, 248], [104, 252]] },                                       // nhánh vào khu kính
  { w: 6, pts: [[146, 318], [124, 322], [112, 324]] },                                       // nhánh tới tiệm giày
  { w: 7, pts: [[410, 250], [440, 256], [470, 266]] },                                       // nhánh xuống bãi biển
  { w: 6, pts: [[60, 166], [62, 150], [70, 140]] },                                          // nhánh lên chợ
];
let ROADMASK = null;
function roadMask() {
  if (ROADMASK) return ROADMASK;
  const m = new Uint8Array(NW * NH);
  const stamp = (cx, cy, r) => { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if (x >= 0 && y >= 0 && x < NW && y < NH && (x - cx) ** 2 + (y - cy) ** 2 <= r * r) m[y * NW + x] = 1; };
  for (const rd of ROADS) {
    const p = smooth(rd.pts, 4, rd.closed), n = rd.closed ? p.length : p.length - 1;
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let t = 0; t <= L; t += 0.7) stamp(a[0] + (b[0] - a[0]) * t / L, a[1] + (b[1] - a[1]) * t / L, rd.w);
    }
  }
  for (let i = 0; i < m.length; i++) if (m[i] && isSea(i % NW, Math.floor(i / NW))) m[i] = 0;
  return (ROADMASK = m);
}
const onRoad = (x, y, pad = 0) => { const m = roadMask(); for (let j = -pad; j <= pad; j++) for (let i = -pad; i <= pad; i++) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < NW && Y < NH && m[Y * NW + X]) return true; } return false; };
function roads(g, se) {
  const m = roadMask(), img = g.getImageData(0, 0, NW, NH), D = img.data;
  const set = (i, h) => { const o = i * 4; D[o] = parseInt(h.slice(1, 3), 16); D[o + 1] = parseInt(h.slice(3, 5), 16); D[o + 2] = parseInt(h.slice(5, 7), 16); };
  const winter = se === "winter";
  const ST = winter ? ["#e6dce2", "#ddd2da", "#eee7eb"] : ["#f5e6c8", "#efdcb8", "#f9eed6"];
  for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
    const i = y * NW + x; if (!m[i]) continue;
    const edge = !m[i - 1] || !m[i + 1] || !m[i - NW] || !m[i + NW];
    const edge2 = !m[i - 2] || !m[i + 2] || !m[i - 2 * NW] || !m[i + 2 * NW];
    if (edge) { set(i, winter ? "#b4a6b4" : "#d4b68c"); continue; }
    if (edge2) { set(i, winter ? "#cdc0ca" : "#e6d0aa"); continue; }
    const row = Math.floor(y / 4), sx = x + (row % 2) * 3;
    if (y % 4 === 3 || sx % 6 === 5) set(i, winter ? "#d0c4ce" : "#e7d2ae");
    else { const h = hash(Math.floor(sx / 6), row); set(i, ST[h < 0.5 ? 0 : h < 0.8 ? 1 : 2]); if (sx % 6 === 0 && y % 4 === 0) set(i, winter ? "#f6f2f5" : "#fff4e0"); }
  }
  g.putImageData(img, 0, 0);
}
// bậc thang đá (lối lên rừng)
function steps(g, x, y, w, n) { for (let i = 0; i < n; i++) { R(g, x, y + i * 4, w, 3, "#efdcb8"); R(g, x, y + i * 4 + 3, w, 1, "#cfae84"); R(g, x, y + i * 4, w, 1, "#fbf0da"); } }

// ---------- cây, bụi, hoa ----------
function leafOf(se, kind) {
  if (kind === "pink") return se === "autumn" ? "#f2a65a" : se === "winter" ? "#8fb79a" : se === "summer" ? "#7cc66e" : "#ffb8cf";
  if (kind === "palm") return "#5fbf6a";
  return se === "autumn" ? (kind === "b" ? "#e8b84c" : "#d99a4a") : se === "winter" ? "#7fae8a" : kind === "b" ? "#8fd06a" : "#6cbf62";
}
function tree(g, cx, cy, r, se, kind = "a") {
  const lr = ramp(leafOf(se, kind)), tr = ramp("#a8744e"), w = Math.round(r * 2 + 4), h = Math.round(r * 2.3 + 10), tl = Math.round(r * 1.15) + 6;
  g.fillStyle = "rgba(60,90,50,.22)"; E(g, cx + 2, cy + r * 1.3 + 7, r * 0.9, r * 0.3, "rgba(60,90,50,.22)");
  at(g, cx - w / 2, cy - r - 2, w, h, (t) => {
    const mx = w / 2;
    R(t, mx - 2, r + 2, 4, tl, tr.b); R(t, mx + 1, r + 2, 1, tl, tr.d); R(t, mx - 2, r + 2, 1, tl, tr.l); R(t, mx - 3, r + 1 + tl, 6, 1, tr.d);
    // tán: các khối tròn chồng (cây to thì nhiều khối hơn), mỗi khối sáng trên trái
    const lobes = r >= 13 ? [[-0.55, 0.25, 0.5], [0.55, 0.3, 0.5], [0, 0.45, 0.55], [-0.35, -0.3, 0.5], [0.4, -0.25, 0.5], [0, -0.55, 0.45]] : [[-0.35, 0.1, 0.7], [0.35, 0.15, 0.7], [0, -0.35, 0.68]];
    E(t, mx + 0.5, r + 2.5, r, r * 0.9, lr.d);
    for (const [ox, oy, k] of lobes) { const lx = mx + ox * r, ly = r + 1 + oy * r * 0.85, rr = r * k; E(t, lx + 0.5, ly + 0.5, rr, rr * 0.9, lr.d); E(t, lx, ly, rr, rr * 0.9, lr.b); E(t, lx - rr * 0.25, ly - rr * 0.3, rr * 0.55, rr * 0.45, lr.l); }
    R(t, Math.round(mx - r * 0.5), Math.round(r * 0.35 + 1), 2, 1, lr.h);
    // khe lá
    for (let i = 0; i < 3; i++) { const a = hash(cx + i, cy) * 6.28; P(t, Math.round(mx + Math.cos(a) * r * 0.5), Math.round(r + 1 + Math.sin(a) * r * 0.45), lr.d); }
    if (kind === "pink" && se === "spring") for (let i = 0; i < 5; i++) { const a = hash(cx, cy + i) * 6.28, q = hash(cy, cx + i) * 0.7; P(t, Math.round(mx + Math.cos(a) * r * q), Math.round(r + 1 + Math.sin(a) * r * q * 0.8), "#fff0f5"); }
    if (kind === "a" && se !== "winter" && r > 8) { P(t, Math.round(mx + r * 0.3), Math.round(r * 0.9), "#ff9fb8"); }
    if (se === "winter") { E(t, mx - 1, r * 0.4 + 1, r * 0.6, r * 0.3, "#ffffff"); R(t, Math.round(mx - r * 0.7), Math.round(r + 1), 3, 1, "#ffffff"); }
  });
}
function palm(g, x, y, se, s = 1) {
  const lr = ramp(leafOf(se, "palm")), tr = ramp("#c9925e");
  E(g, x + 4, y + 2, 7 * s, 2, "rgba(150,110,60,.25)");
  at(g, x - 14 * s, y - 34 * s, 28 * s, 36 * s, (t) => {
    for (let i = 0; i < 26 * s; i++) { const xx = Math.round(14 * s + Math.sin(i / 9) * 3 * s - 1); R(t, xx, 8 * s + i, 3, 1, i % 3 ? tr.b : tr.d); P(t, xx, 8 * s + i, tr.l); }
    const fr = [[-13, 4], [-10, -3], [-2, -7], [7, -6], [13, 1], [12, 7], [-11, 9]];
    for (const [dx, dy] of fr) {
      for (let k = 0; k <= 10; k++) {
        const xx = Math.round(14 * s + dx * s * k / 10), yy = Math.round(9 * s + dy * s * k / 10 + (k * k) * 0.05 * s);
        R(t, xx - 1, yy - 1, 3, 2, k > 7 ? lr.d : lr.b); P(t, xx, yy - 1, lr.l);
      }
    }
    E(t, 14 * s, 9 * s, 3, 2.5, lr.l); P(t, 13 * s, 11 * s, "#8a5a3c"); P(t, 16 * s, 11 * s, "#8a5a3c");
  });
}
function bush(g, x, y, se, fl = "#ff9fb8") {
  const r = ramp(se === "winter" ? "#8db99a" : se === "autumn" ? "#c8b25a" : "#7fcf78");
  at(g, x, y, 14, 9, (t) => {
    E(t, 4, 5, 4, 3.5, r.b); E(t, 10, 5, 4, 3.5, r.b); E(t, 7, 3.5, 4.5, 3.5, r.b); E(t, 6, 3, 2.5, 1.5, r.l);
    if (se !== "winter") { P(t, 3, 4, fl); P(t, 8, 2, fl); P(t, 11, 5, "#fff6ea"); P(t, 6, 6, fl); } else R(t, 3, 1, 8, 1, "#ffffff");
  });
}
function flowers(g, x, y, c) { P(g, x, y, c); P(g, x + 1, y, c); P(g, x, y + 1, c); P(g, x + 1, y + 1, ramp(c).d); P(g, x + 3, y + 2, c); P(g, x + 3, y + 1, "#fff6ea"); }
function lamp(g, x, y) {
  at(g, x - 3, y - 18, 7, 20, (t) => {
    const m = ramp("#6a5a7a"); R(t, 3, 6, 1, 13, m.b); R(t, 2, 18, 3, 2, m.d); R(t, 1, 5, 5, 1, m.b);
    const l = ramp("#ffe7a6"); box(t, 1, 0, 5, 5, l); P(t, 2, 1, "#ffffff"); R(t, 2, -1, 3, 1, m.b);
  });
}
function fence(g, x, y, w, c = "#fff6ea") {
  at(g, x, y, w, 7, (t) => { const r = ramp(c); R(t, 0, 2, w, 1, r.b); R(t, 0, 5, w, 1, r.d); for (let i = 0; i < w; i += 4) { R(t, i, 0, 2, 7, r.b); P(t, i, 0, r.h); } });
}
function bench(g, x, y) {
  at(g, x, y, 20, 9, (t) => { const w = ramp("#c98d5e"); box(t, 0, 0, 20, 3, w); box(t, 0, 4, 20, 2, w); R(t, 1, 6, 2, 3, w.d); R(t, 17, 6, 2, 3, w.d); });
}

// ---------- nhà nhìn chéo (mặt tiền + mái nhìn từ trên) ----------
function bricks(t, x, y, w, h, c) {
  const r = ramp(c); box(t, x, y, w, h, r);
  for (let j = y + 3; j < y + h - 1; j += 4) for (let i = x + 2 + ((j - y) % 8 ? 0 : 3); i < x + w - 3; i += 6) R(t, i, j, 3, 1, r.d);
}
function siding(t, x, y, w, h, c) { const r = ramp(c); box(t, x, y, w, h, r); for (let j = y + 3; j < y + h - 1; j += 3) R(t, x + 1, j, w - 2, 1, r.d); }
function win(t, x, y, w = 6, h = 7, frame = "#fff6ea", box_) {
  const f = ramp(frame); R(t, x - 1, y - 1, w + 2, h + 2, f.b); R(t, x - 1, y + h, w + 2, 1, f.d);
  glass(t, x, y, w, h, "#a9dcf2"); R(t, x + Math.floor(w / 2), y, 1, h, f.b);
  if (box_) { const b = ramp("#a8744e"); R(t, x - 1, y + h + 1, w + 2, 2, b.b); for (let i = 0; i < w + 2; i += 2) P(t, x - 1 + i, y + h, i % 4 ? box_ : "#7fcf78"); }
}
function archWin(t, x, y, w, h, frame = "#fff6ea") { const f = ramp(frame); E(t, x + w / 2, y + w / 2, w / 2 + 1, w / 2 + 1, f.b); R(t, x - 1, y + w / 2, w + 2, h - w / 2 + 1, f.b); E(t, x + w / 2, y + w / 2, w / 2, w / 2, "#a9dcf2"); R(t, x, y + w / 2, w, h - w / 2, "#a9dcf2"); P(t, x + 1, y + 2, "#ffffff"); R(t, x + 1, y + w / 2, 1, 3, "#e8f8ff"); }
function stripes(t, x, y, w, h, a, b, step = 4) {
  for (let i = 0; i < w; i++) R(t, x + i, y, 1, h, Math.floor(i / step) % 2 ? b : a);
  for (let i = 0; i < w; i += step) E(t, x + i + step / 2, y + h, step / 2, 1.5, Math.floor(i / step) % 2 ? b : a);
  R(t, x, y, w, 1, ramp(a).l);
}
function door(t, x, y, w, h, c, knob = "#ffd86b", arch = false) {
  const d = ramp(c);
  if (arch) E(t, x + w / 2, y + w / 2, w / 2, w / 2, d.b);
  R(t, x, y + (arch ? w / 2 : 0), w, h - (arch ? w / 2 : 0), d.b); R(t, x + w - 1, y + 2, 1, h - 2, d.d); R(t, x, y + 2, 1, h - 2, d.l);
  R(t, x + 2, y + (arch ? w / 2 : 2), w - 4, 4, "#bfe3f5"); P(t, x + w - 3, y + Math.round(h * 0.6), knob);
}
// mái ngói nhìn chéo: hàng vảy so le
function tiles(t, x, y, w, h, c) {
  const r = ramp(c); R(t, x, y, w, h, r.b);
  for (let j = 0; j < h; j += 3) for (let i = (j / 3) % 2 ? 2 : 0; i < w; i += 4) { R(t, x + i, y + j + 2, 3, 1, r.d); P(t, x + i, y + j, r.l); }
  R(t, x, y, w, 1, r.h); R(t, x, y + h - 1, w, 1, r.dd);
}
function gable(t, cx, y, half, h, c) {   // mái tam giác
  const r = ramp(c);
  for (let j = 0; j < h; j++) { const hw = Math.round(2 + (half - 2) * j / (h - 1)); R(t, cx - hw, y + j, hw * 2, 1, j % 3 === 2 ? r.d : r.b); R(t, cx - hw, y + j, Math.max(1, Math.round(hw * 0.6)), 1, j % 3 === 2 ? r.b : r.l); }
  R(t, cx - half, y + h, half * 2, 1, r.dd);
}
function chimney(t, x, y, c = "#c9a4a0") { const r = ramp(c); box(t, x, y, 5, 8, r); R(t, x - 1, y, 7, 2, r.d); }
function sign(t, x, y, w, h, c, fn) { const r = ramp(c); box(t, x, y, w, h, r); if (fn) fn(x, y, r); }
function cup(t, x, y, c = "#fff6ea") { R(t, x, y + 1, 6, 4, c); R(t, x + 6, y + 2, 2, 2, c); R(t, x + 1, y + 5, 4, 1, c); P(t, x + 2, y - 1, c); P(t, x + 4, y - 2, c); }
function dress(t, x, y, c) { const r = ramp(c); R(t, x + 2, y, 3, 1, "#f6cdb2"); R(t, x + 1, y + 1, 5, 4, r.b); R(t, x, y + 5, 7, 5, r.b); R(t, x + 1, y + 1, 1, 8, r.l); R(t, x + 5, y + 5, 2, 5, r.d); R(t, x + 3, y + 10, 1, 2, "#8f5f3c"); }

// Main Street: nhà Lina (gạch đào 3 tầng, cửa xanh), Lumi Boutique (bạc hà, mái hiên hồng), Lumis Café (vàng bơ, bảng navy)
function apartment(g, x, y) {
  at(g, x, y, 52, 92, (t) => {
    tiles(t, 0, 4, 52, 14, "#c8706c"); chimney(t, 8, -4, "#b46a62"); chimney(t, 38, -2, "#b46a62");
    for (const dx of [10, 30]) { const r = ramp("#f8ece0"); R(t, dx, 6, 12, 10, r.b); gable(t, dx + 6, 1, 8, 6, "#c8706c"); win(t, dx + 3, 9, 6, 6); }
    bricks(t, 1, 18, 50, 74, "#f0a392");
    R(t, 1, 18, 50, 2, ramp("#f0a392").dd);
    for (const yy of [24, 42]) { win(t, 7, yy, 8, 9, "#fff6ea", "#ff8fab"); win(t, 22, yy, 8, 9, "#fff6ea", "#ffd86b"); win(t, 37, yy, 8, 9, "#fff6ea", "#ff8fab"); }
    win(t, 6, 64, 8, 10); win(t, 38, 64, 8, 10);
    const st = ramp("#efe0d0"); box(t, 17, 88, 18, 4, st);
    archWin(t, 20, 58, 12, 6, "#fff6ea"); door(t, 20, 64, 12, 24, "#3aa3b0", "#ffd86b");
    R(t, 15, 60, 1, 28, "#d98a7a"); R(t, 36, 60, 1, 28, "#d98a7a");
  });
}
function boutique(g, x, y) {
  at(g, x, y, 50, 70, (t) => {
    tiles(t, 0, 0, 50, 10, "#5fb8a8");
    const w = ramp("#a3e2d2"); box(t, 1, 10, 48, 60, w); for (let i = 4; i < 48; i += 5) R(t, 1 + i, 11, 1, 58, w.d);
    sign(t, 12, 12, 26, 9, "#fff6ea", (sx, sy) => { heart(t, sx + 6, sy + 2, 2, "#ff8fab"); R(t, sx + 13, sy + 3, 9, 1, "#e0708f"); R(t, sx + 13, sy + 5, 7, 1, "#e0708f"); });
    win(t, 6, 24, 6, 5, "#fff6ea", "#ff8fab"); win(t, 38, 24, 6, 5, "#fff6ea", "#ff8fab");
    stripes(t, 1, 33, 48, 6, "#ff9fb8", "#fff6ea");
    R(t, 4, 42, 26, 22, "#fde6ee"); R(t, 3, 41, 28, 1, "#fff6ea"); R(t, 3, 64, 28, 2, "#fff6ea"); R(t, 3, 41, 1, 23, "#fff6ea"); R(t, 30, 41, 1, 23, "#fff6ea");
    dress(t, 7, 47, "#ff9fb8"); dress(t, 18, 47, "#c9b6ff"); P(t, 5, 43, "#ffffff"); P(t, 6, 44, "#ffffff");
    door(t, 34, 42, 12, 28, "#e9fbf5", "#ffd86b");
  }, { floor: [0, 50] });
}
function cafe(g, x, y) {
  at(g, x, y, 54, 70, (t) => {
    tiles(t, 0, 0, 54, 10, "#d9705a"); chimney(t, 42, -6, "#a8744e");
    const w = ramp("#ffe08a"); box(t, 1, 10, 52, 60, w); for (let j = 14; j < 69; j += 4) R(t, 2, j, 50, 1, w.d);
    sign(t, 11, 12, 32, 12, "#3a4a7f", (sx, sy, r) => { cup(t, sx + 12, sy + 4); R(t, sx, sy, 32, 1, r.l); });
    win(t, 6, 27, 6, 5, "#fff6ea", "#ff8fab"); win(t, 42, 27, 6, 5, "#fff6ea", "#ff8fab");
    stripes(t, 1, 35, 52, 6, "#ffd86b", "#fff6ea");
    R(t, 4, 44, 28, 18, "#bfe3f5"); R(t, 3, 43, 30, 1, "#fff6ea"); R(t, 3, 62, 30, 2, "#fff6ea"); R(t, 17, 44, 1, 18, "#fff6ea");
    R(t, 5, 54, 26, 2, "#c98d5e"); P(t, 7, 53, "#ff8fab"); P(t, 12, 53, "#fff6ea"); P(t, 22, 53, "#e0708f"); P(t, 27, 53, "#ffd86b"); P(t, 5, 45, "#ffffff"); P(t, 6, 46, "#ffffff");
    door(t, 37, 44, 12, 26, "#b07a50", "#ffd86b");
  }, { floor: [0, 54] });
}
function cafeTable(g, x, y) {
  at(g, x, y, 14, 10, (t) => { const w = ramp("#fff6ea"); E(t, 7, 2, 6, 2.5, w.b); E(t, 6, 1.5, 3, 1, w.h); R(t, 6, 4, 2, 5, "#8f7a8a"); R(t, 4, 9, 6, 1, "#8f7a8a"); });
  for (const dx of [-5, 15]) at(g, x + dx, y + 3, 4, 7, (t) => { const c = ramp("#c98d5e"); R(t, 0, 0, 4, 3, c.b); R(t, 0, 3, 1, 4, c.d); R(t, 3, 3, 1, 4, c.d); });
}
function park(g, x, y, se) {   // góc công viên: cây hoa lớn, rào trắng cong, ghế, đèn
  for (const [bx, by] of [[x + 2, y + 60], [x + 46, y + 56]]) bush(g, bx, by, se);
  tree(g, x + 32, y + 24, 21, se, "pink");
  fence(g, x + 2, y + 74, 62);
  bench(g, x + 22, y + 60);
  for (const [fx, fy] of [[x + 10, y + 50], [x + 54, y + 48], [x + 8, y + 70]]) flowers(g, fx, fy, "#ff8fab");
}

// Maple Lane: Maple House (tím, vườn, xích đu), Lumi Home (kem, mái hiên bạc hà), Lumi Runway (tím oải hương, bảng bóng đèn, thảm đỏ)
function mapleHouse(g, x, y, bought, se) {
  at(g, x, y, 62, 76, (t) => {
    chimney(t, 44, -2, "#c9a4a0");
    gable(t, 31, 0, 32, 28, "#9a84e0");
    const w = ramp(bought ? "#ffd6e2" : "#ece4ff"); box(t, 3, 28, 56, 48, w); for (let j = 31; j < 75; j += 3) R(t, 4, j, 54, 1, w.d);
    win(t, 27, 12, 8, 8);
    win(t, 9, 36, 10, 10, "#fff6ea", "#ff8fab"); win(t, 43, 36, 10, 10, "#fff6ea", "#ff8fab");
    const pr = ramp("#a993e6"); R(t, 18, 52, 26, 3, pr.b); R(t, 18, 52, 26, 1, pr.l);
    door(t, 25, 55, 12, 21, "#8f7ad8", "#ffd86b");
    win(t, 8, 58, 9, 8); win(t, 45, 58, 9, 8);
    if (bought) { E(t, 31, 50, 5, 2.5, "#7fcf78"); P(t, 28, 49, "#ff8fab"); P(t, 34, 49, "#ff8fab"); }
    R(t, 3, 72, 56, 4, se === "winter" ? "#e8eef4" : "#7fcf78"); for (let i = 5; i < 58; i += 4) P(t, i, 72, i % 8 ? "#ff8fab" : "#fff6ea");
    if (se === "winter") { for (let j = 0; j < 4; j++) { const hw = Math.round(2 + 30 * j / 27); R(t, 31 - hw, j, hw * 2, 1, "#ffffff"); } }
  }, { floor: [2, 60] });
  if (!bought) at(g, x + 66, y + 54, 14, 18, (t) => { const s = ramp("#fff6ea"); box(t, 0, 0, 14, 9, s); R(t, 2, 3, 10, 1, "#e0708f"); R(t, 2, 5, 7, 1, "#e0708f"); R(t, 6, 9, 2, 9, "#8f5f3c"); });
  fence(g, x - 2, y + 80, 24); fence(g, x + 42, y + 80, 24);
  for (let j = 0; j < 3; j++) R(g, x + 27 + (j % 2) * 2, y + 80 + j * 5, 6, 3, "#e9dccb");
}
function swing(g, x, y) {
  at(g, x, y, 22, 22, (t) => {
    const w = ramp("#c98d5e"); box(t, 0, 0, 22, 3, w);
    for (let j = 3; j < 22; j++) { P(t, 2 - Math.floor((j - 3) / 8), j, w.d); P(t, 19 + Math.floor((j - 3) / 8), j, w.d); }
    R(t, 6, 3, 1, 12, "#efe0d0"); R(t, 15, 3, 1, 12, "#efe0d0"); box(t, 4, 15, 14, 3, ramp("#ff9fb8"));
  });
}
function lumiHome(g, x, y) {
  at(g, x, y, 54, 62, (t) => {
    tiles(t, 0, 0, 54, 9, "#d9b98a");
    const w = ramp("#fff1dc"); box(t, 1, 9, 52, 53, w);
    sign(t, 12, 11, 30, 9, "#fff6ea", (sx, sy) => { R(t, sx + 10, sy + 4, 10, 3, "#4fb7c3"); R(t, sx + 9, sy + 2, 2, 5, "#4fb7c3"); R(t, sx + 19, sy + 2, 2, 5, "#4fb7c3"); });
    stripes(t, 1, 22, 52, 6, "#4fb7c3", "#fff6ea");
    R(t, 4, 31, 26, 20, "#bfe3f5"); R(t, 3, 30, 28, 1, "#fff6ea"); R(t, 3, 51, 28, 2, "#fff6ea");
    const so = ramp("#ff9fb8"); R(t, 7, 42, 14, 6, so.b); R(t, 7, 40, 14, 2, so.l); R(t, 23, 38, 1, 10, "#c98d5e"); E(t, 23, 37, 3, 2, "#ffe7a6"); P(t, 5, 32, "#ffffff"); P(t, 6, 33, "#ffffff");
    door(t, 35, 31, 14, 31, "#b07a50", "#ffd86b");
    R(t, 3, 55, 28, 5, "#7fcf78"); for (let i = 4; i < 30; i += 3) P(t, i, 55, i % 2 ? "#ff8fab" : "#fff6ea");
  }, { floor: [0, 54] });
}
function runway(g, x, y) {
  at(g, x, y, 72, 86, (t) => {
    for (const px of [6, 64]) { R(t, px, -6, 1, 14, "#8f5f3c"); R(t, px + 1, -6, 7, 5, "#ff8fab"); P(t, px + 1, -5, "#ffc2d1"); }
    const rf = ramp("#9a84e0"); E(t, 36, 14, 34, 12, rf.b); E(t, 30, 10, 18, 6, rf.l); R(t, 2, 14, 68, 6, rf.b); R(t, 2, 19, 68, 2, rf.dd);
    const w = ramp("#c9b6ff"); box(t, 3, 20, 66, 66, w); for (let i = 6; i < 66; i += 6) R(t, 3 + i, 22, 1, 62, w.d);
    // vòm bảng có bóng đèn, váy giữa
    const g2 = ramp("#e9b949"); E(t, 36, 34, 18, 14, g2.b); E(t, 36, 34, 16, 12, "#6e57b8"); R(t, 18, 34, 36, 14, g2.b); R(t, 20, 34, 32, 12, "#6e57b8");
    for (let a = 0; a < 14; a++) { const an = Math.PI + a / 13 * Math.PI; P(t, Math.round(36 + Math.cos(an) * 17), Math.round(34 + Math.sin(an) * 13), "#fff6c0"); }
    for (let i = 20; i < 52; i += 3) P(t, i, 47, "#fff6c0");
    R(t, 34, 30, 4, 2, "#fff6ea"); R(t, 32, 32, 8, 4, "#fff6ea"); R(t, 31, 36, 10, 6, "#ffc2d1"); P(t, 35, 29, "#f6cdb2");
    // cửa kính đôi, rèm hồng
    const dr = ramp("#ffc2d1"); R(t, 24, 52, 24, 34, "#fff1dc"); R(t, 26, 54, 9, 32, dr.b); R(t, 37, 54, 9, 32, dr.b); R(t, 35, 54, 2, 32, dr.d); R(t, 26, 54, 9, 4, dr.l); R(t, 37, 54, 9, 4, dr.l);
    archWin(t, 8, 54, 10, 16, "#fff6ea"); archWin(t, 54, 54, 10, 16, "#fff6ea");
    for (const px of [6, 60]) { box(t, px, 76, 7, 10, ramp("#e9b949")); E(t, px + 3.5, 74, 4, 4, "#7fcf78"); }
  });
  at(g, x + 28, y + 86, 16, 16, (t) => { const c = ramp("#e05a6a"); R(t, 0, 0, 16, 16, c.b); R(t, 0, 0, 16, 1, c.l); R(t, 15, 0, 1, 16, c.d); R(t, 0, 0, 1, 16, c.l); R(t, 2, 0, 1, 16, "#e9b949"); R(t, 13, 0, 1, 16, "#e9b949"); });
}

// ---------- khu khoá (vẽ rõ khi đã mở theo cấp) ----------
function stall(t, x, y, a, goods) {
  stripes(t, x, y, 34, 7, a, "#fff6ea", 5);
  R(t, x + 1, y + 8, 2, 18, "#8f5f3c"); R(t, x + 31, y + 8, 2, 18, "#8f5f3c");
  const tb = ramp("#c98d5e"); box(t, x, y + 18, 34, 8, tb); for (let i = x + 4; i < x + 32; i += 7) R(t, i, y + 19, 1, 7, tb.d);
  for (let i = 0; i < 5; i++) { const gx = x + 3 + i * 6; box(t, gx, y + 14, 5, 4, ramp("#b07a50")); R(t, gx + 1, y + 13, 3, 2, goods[i % goods.length]); }
}
function vintage(g, x, y, se) {
  // sân lát gạch nâu, rào gỗ, dây cờ
  at(g, x + 4, y + 4, 116, 104, (t) => {
    const p = ramp("#e8cfa8"); E(t, 58, 52, 58, 50, p.b);
    for (let j = 6; j < 100; j += 5) for (let i = 6; i < 112; i += 8) { const dx = (i - 58) / 58, dy = (j - 52) / 50; if (dx * dx + dy * dy < 0.85) R(t, i + (j % 10 ? 0 : 4), j, 6, 1, p.d); }
  }, { outline: false });
  at(g, x + 8, y + 8, 108, 98, (t) => {
    // dây cờ
    for (let i = 0; i < 100; i++) { const yy = Math.round(6 + Math.sin(i / 100 * Math.PI) * 6); P(t, 4 + i, yy, "#8f5f3c"); if (i % 8 === 2) { const c = ["#ff9fb8", "#ffd86b", "#9fd8f0", "#c9b6ff"][(i >> 3) % 4]; R(t, 4 + i, yy + 1, 4, 2, c); R(t, 5 + i, yy + 3, 2, 1, c); } }
    R(t, 2, 0, 2, 16, "#8f5f3c"); R(t, 104, 0, 2, 16, "#8f5f3c");
    stall(t, 6, 16, "#c98d5e", ["#ffb38a", "#e05a6a", "#ffd86b"]); stall(t, 64, 14, "#e0708f", ["#c9b6ff", "#fff6ea", "#9fd8f0"]);
    stall(t, 10, 58, "#b07a50", ["#7fcf78", "#ffd86b", "#ff9fb8"]); stall(t, 66, 60, "#d9a080", ["#fff6ea", "#e9b949", "#c98d5e"]);
    for (const [bx, by] of [[50, 44], [52, 84]]) { const b = ramp("#c98d5e"); box(t, bx, by, 8, 7, b); R(t, bx, by + 3, 8, 1, b.d); }
  });
}
function glassTower(t, x, y, w, h, c) {
  const r = ramp(c); box(t, x, y, w, h, r);
  R(t, x, y, w, 4, ramp("#d8dcea").b); R(t, x + 2, y + 1, w - 4, 2, "#eef2fa");
  for (let j = y + 6; j < y + h - 3; j += 6) for (let i = x + 2; i < x + w - 3; i += 6) { R(t, i, j, 5, 5, (i + j) % 12 ? "#cfe7fb" : "#eaf6ff"); P(t, i, j, "#ffffff"); }
  for (let i = 0; i < Math.min(w, h) / 2; i++) P(t, x + 3 + i, y + h * 0.6 - i, "#ffffff");
}
function glassOffice(g, x, y) {
  at(g, x + 10, y + 4, 104, 90, (t) => {
    glassTower(t, 2, 6, 40, 80, "#9cc8f0");
    glassTower(t, 48, 0, 44, 86, "#a8c4f2");
    const l = ramp("#d8dcea"); box(t, 14, 74, 70, 14, l); R(t, 40, 78, 18, 10, "#bfe3f5"); R(t, 48, 78, 1, 10, l.d);
    for (const px of [18, 30, 64, 76]) R(t, px, 78, 6, 5, "#cfe7fb");
  });
  bush(g, x + 4, y + 84, "spring", "#fff6ea"); bush(g, x + 98, y + 84, "spring", "#fff6ea");
}
function sparkleShop(g, x, y) {   // Lumi Sparkle: tím nhạt, bảng sao vàng, tủ giày
  at(g, x, y, 48, 46, (t) => {
    tiles(t, 0, 0, 48, 8, "#8f7ad8");
    const w = ramp("#ddd0f6"); box(t, 1, 8, 46, 38, w);
    sign(t, 8, 9, 32, 8, "#6f5bc4", (sx, sy) => { heart(t, sx + 3, sy + 2, 1, "#ffd86b"); R(t, sx + 13, sy + 3, 8, 2, "#fff6ea"); heart(t, sx + 26, sy + 2, 1, "#ffd86b"); });
    stripes(t, 1, 19, 46, 5, "#b9a3f2", "#bff0e4");
    R(t, 4, 27, 22, 15, "#f1ecff"); R(t, 3, 26, 24, 1, "#fff6ea"); R(t, 5, 36, 20, 1, "#c9b6ff"); R(t, 5, 31, 20, 1, "#c9b6ff");
    R(t, 7, 33, 4, 3, "#ff8fab"); R(t, 14, 33, 4, 3, "#9fd8f0"); R(t, 9, 28, 4, 3, "#ffd86b"); R(t, 17, 38, 4, 3, "#e0708f");
    door(t, 31, 27, 11, 19, "#7f66d0", "#ffd86b");
  }, { floor: [0, 48] });
}
function curlShop(g, x, y) {   // Lumi Curl: hồng sọc, cột xoay, gương vòm
  at(g, x, y, 48, 46, (t) => {
    tiles(t, 0, 0, 48, 8, "#e0708f");
    const w = ramp("#ffd3df"); box(t, 1, 8, 46, 38, w); for (let i = 3; i < 46; i += 6) R(t, 1 + i, 9, 3, 36, w.l);
    sign(t, 8, 9, 32, 8, "#fff6ea", (sx, sy) => { heart(t, sx + 3, sy + 2, 1, "#ff8fab"); R(t, sx + 10, sy + 3, 16, 1, "#e8607e"); R(t, sx + 10, sy + 5, 10, 1, "#e8607e"); });
    stripes(t, 1, 19, 46, 5, "#ff9fb8", "#fff6ea");
    R(t, 4, 27, 20, 15, "#fff1f5"); archWin(t, 9, 28, 9, 12, "#e9b949");
    for (let j = 26; j < 44; j++) R(t, 26, j, 2, 1, j % 4 < 2 ? "#fff6ea" : "#ff8fab");
    door(t, 31, 27, 11, 19, "#ff9fb8", "#ffd86b");
  }, { floor: [0, 48] });
}
function neon(g, x, y, se) {
  at(g, x + 6, y + 10, 116, 82, (t) => {
    // khối nền phía sau
    const bk = ramp("#d9c4f2"); box(t, 30, 0, 56, 20, bk); for (let i = 34; i < 84; i += 6) R(t, i, 4, 3, 3, "#fff1fa");
    // tiệm hồng tim
    const p = ramp("#ffb6d6"); box(t, 0, 16, 52, 66, p); R(t, 0, 16, 52, 6, "#e07aa8"); R(t, 0, 16, 52, 1, "#ffc8e0");
    sign(t, 8, 26, 36, 16, "#ffe3ef", () => { heart(t, 19, 28, 5, "#ff5c9a", "#ffe3ec"); });
    stripes(t, 0, 46, 52, 5, "#ff8fc0", "#c9b6ff");
    R(t, 4, 54, 24, 22, "#e6d4ff"); P(t, 5, 55, "#ffffff"); door(t, 33, 54, 14, 28, "#9a7ad8", "#ffd86b");
    // tiệm tím sao
    const v = ramp("#c9b6ff"); box(t, 58, 10, 56, 72, v); R(t, 58, 10, 56, 6, "#9d86e0"); R(t, 58, 10, 56, 1, "#d9ccff");
    sign(t, 70, 20, 32, 20, "#8f7ad8", (sx, sy) => {
      const S = [[7, 0, 2, 2], [5, 2, 6, 2], [0, 4, 16, 3], [3, 7, 10, 3], [2, 10, 4, 2], [10, 10, 4, 2]];
      for (const [a, b, w, h] of S) R(t, sx + 8 + a, sy + 4 + b, w, h, "#ffd86b");
    });
    stripes(t, 58, 46, 56, 5, "#ffd86b", "#ffb6d6");
    R(t, 62, 54, 22, 22, "#ffe3ef"); P(t, 63, 55, "#ffffff"); door(t, 92, 54, 14, 28, "#ff8fab", "#ffd86b");
  }, { floor: [0, 116] });
  tree(g, x + 2, y + 94, 10, se, "pink"); tree(g, x + 122, y + 92, 10, se, "pink");
}
function hut(g, x, y, se) {
  at(g, x, y, 36, 34, (t) => {
    const th = ramp("#d9b26a"); for (let j = 0; j < 16; j++) { const hw = Math.round(3 + 15 * j / 15); R(t, 18 - hw, j, hw * 2, 1, j % 3 === 2 ? th.d : th.b); R(t, 18 - hw, j, Math.round(hw * 0.5), 1, th.l); }
    for (let i = 2; i < 34; i += 3) R(t, i, 15, 1, 3, th.d);
    const w = ramp("#e8c99a"); box(t, 4, 17, 28, 17, w); for (let i = 7; i < 30; i += 4) R(t, i, 18, 1, 15, w.d);
    R(t, 14, 22, 8, 12, "#a8744e"); R(t, 15, 23, 6, 4, "#8f5f3c"); win(t, 7, 22, 4, 4, "#c98d5e"); win(t, 26, 22, 4, 4, "#c98d5e");
    if (se === "winter") R(t, 10, 2, 16, 2, "#ffffff");
  }, { floor: [2, 34] });
}
function umbrella(g, x, y, c) {
  at(g, x, y, 24, 22, (t) => { const r = ramp(c); for (let j = 0; j < 7; j++) { const hw = Math.round(3 + 9 * j / 6); R(t, 12 - hw, j, hw * 2, 1, j % 2 ? r.b : r.l); } for (let i = 1; i < 23; i += 3) P(t, i, 7, r.d); R(t, 11, 7, 2, 15, "#a8744e"); });
}
function lounger(g, x, y) { at(g, x, y, 18, 8, (t) => { const r = ramp("#fff6ea"); R(t, 0, 3, 13, 3, r.b); for (let i = 0; i < 5; i++) R(t, 12 + i, 3 - Math.floor(i * 0.7), 1, 3, r.b); for (let i = 1; i < 13; i += 3) P(t, i, 4, "#ffc2d1"); R(t, 1, 6, 1, 2, "#a8744e"); R(t, 11, 6, 1, 2, "#a8744e"); }); }
function surf(g, x, y) { at(g, x, y, 7, 22, (t) => { const r = ramp("#9fd8f0"); E(t, 3.5, 11, 3.5, 11, r.b); R(t, 3, 1, 1, 20, "#ffc2d1"); E(t, 2.5, 8, 1, 4, r.h); }); }
function boho(g, x, y, se) {
  hut(g, x + 52, y + 6, se); hut(g, x + 92, y + 22, se); hut(g, x + 46, y + 52, se);
  palm(g, x + 18, y + 44, se, 1.1); palm(g, x + 126, y + 18, se, 1);
  surf(g, x + 30, y + 58);
  umbrella(g, x + 86, y + 66, "#ff9fb8"); umbrella(g, x + 108, y + 84, "#d9b26a");
  lounger(g, x + 66, y + 92); lounger(g, x + 92, y + 102);
  bush(g, x + 4, y + 90, se, "#ff8fab");
  // sao biển, vỏ sò
  at(g, x + 120, y + 112, 7, 7, (t) => { const c = "#f08a7a"; R(t, 3, 0, 1, 7, c); R(t, 0, 3, 7, 1, c); R(t, 2, 2, 3, 3, c); P(t, 1, 5, c); P(t, 5, 5, c); });
}
function fwDome(g, x, y) {   // Fashion Week: bến gỗ nổi, toà kem viền vàng, mái vòm kính, cờ hồng
  at(g, x, y, 84, 52, (t) => {
    const dk = ramp("#c98d5e"); box(t, 0, 38, 84, 10, dk); for (let i = 4; i < 84; i += 6) R(t, i, 39, 1, 9, dk.d);
    for (const px of [2, 26, 56, 80]) R(t, px, 48, 3, 4, dk.dd);
    const gd = ramp("#e9b949"); E(t, 42, 18, 22, 15, gd.b); E(t, 42, 18, 20, 13, "#bfe8ff");
    for (let i = -16; i <= 16; i += 8) R(t, 42 + i, 6 + Math.abs(i) * 0.35, 1, 12, "#9fd0ec");
    E(t, 36, 12, 6, 3, "#e8f8ff"); R(t, 41, 0, 2, 6, gd.b); P(t, 41, 0, "#fff6c0");
    const w = ramp("#fff6ea"); box(t, 10, 18, 64, 20, w); R(t, 10, 18, 64, 3, gd.b); R(t, 10, 18, 64, 1, gd.l);
    R(t, 36, 24, 12, 14, gd.b); R(t, 38, 26, 8, 12, "#fff1d8"); R(t, 41, 26, 2, 12, gd.d);
    for (const px of [14, 24, 52, 62]) { R(t, px, 25, 7, 8, "#fde6f0"); P(t, px, 25, "#ffffff"); }
    for (const px of [4, 78]) { R(t, px, 10, 2, 28, gd.d); R(t, px + 2, 10, 7, 5, "#ff8fab"); P(t, px + 2, 10, "#ffc2d1"); }
  });
}

// ---------- biển, cầu tàu, hải đăng, thuyền, la bàn ----------
function pier(g) {
  at(g, 296, 330, 30, 52, (t) => {
    const w = ramp("#c98d5e"); R(t, 4, 0, 22, 52, w.b);
    for (let j = 0; j < 52; j += 4) { R(t, 4, j + 3, 22, 1, w.d); R(t, 4, j, 22, 1, w.l); }
    for (const j of [12, 30, 48]) { box(t, 0, j, 4, 6, ramp("#a8744e")); box(t, 26, j, 4, 6, ramp("#a8744e")); }
  });
  at(g, 328, 362, 12, 12, (t) => { E(t, 6, 6, 6, 6, "#ffffff"); E(t, 6, 6, 3, 3, SEA); R(t, 0, 5, 2, 3, "#ff8fab"); R(t, 10, 5, 2, 3, "#ff8fab"); R(t, 5, 0, 3, 2, "#ff8fab"); R(t, 5, 10, 3, 2, "#ff8fab"); });
}
function lighthouse(g, x, y) {
  at(g, x, y, 26, 54, (t) => {
    const r = ramp("#e05a6a"), w = ramp("#fff6ea");
    E(t, 13, 4, 7, 4, r.b); R(t, 12, -2, 2, 3, r.d);
    box(t, 6, 6, 14, 8, ramp("#ffe7a6")); R(t, 8, 8, 10, 4, "#fff6c0"); R(t, 5, 13, 16, 2, r.d);
    for (let j = 15; j < 50; j++) { const hw = Math.round(6 + (j - 15) * 0.1); R(t, 13 - hw, j, hw * 2, 1, Math.floor((j - 15) / 8) % 2 ? r.b : w.b); P(t, 13 - hw, j, Math.floor((j - 15) / 8) % 2 ? r.l : w.h); P(t, 12 + hw, j, Math.floor((j - 15) / 8) % 2 ? r.d : w.d); }
    R(t, 11, 40, 5, 10, "#8f5f3c"); win(t, 11, 24, 4, 4, "#fff6ea");
  });
  at(g, x + 22, y + 34, 18, 18, (t) => { tiles(t, 0, 0, 18, 6, "#e05a6a"); box(t, 1, 6, 16, 12, ramp("#fff6ea")); R(t, 7, 10, 4, 8, "#8f5f3c"); });
}
function boat(g, x, y) {
  at(g, x, y, 32, 30, (t) => {
    R(t, 15, 0, 2, 22, "#8f5f3c");
    for (let j = 2; j < 20; j++) { R(t, 17, j, Math.round(j * 0.7), 1, "#fff6ea"); P(t, 17 + Math.round(j * 0.7) - 1, j, "#efe0d0"); }
    for (let j = 4; j < 18; j++) R(t, 15 - Math.round(j * 0.55), j, Math.round(j * 0.55), 1, j % 6 < 3 ? "#ffc2d1" : "#fff6ea");
    R(t, 17, 0, 6, 3, "#ff8fab");
    const h = ramp("#c98d5e"); R(t, 2, 22, 28, 3, h.b); R(t, 4, 25, 24, 3, h.d); R(t, 2, 22, 28, 1, h.l);
  });
  R(g, x + 2, y + 31, 28, 1, "#ffffff"); R(g, x + 6, y + 33, 20, 1, ramp(SEA).h);
}
function compass(g, x, y) {
  at(g, x - 16, y - 16, 33, 33, (t) => {
    const gd = ramp("#e9b949");
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) for (let k = 0; k < 14; k++) { const hw = Math.max(0, Math.round((14 - k) / 4.5)); if (dx) R(t, 16 + dx * k, 16 - hw, 1, hw * 2 + 1, k < 7 ? gd.l : gd.b); else R(t, 16 - hw, 16 + dy * k, hw * 2 + 1, 1, k < 7 ? gd.l : gd.b); }
    E(t, 16.5, 16.5, 3, 3, "#ff8fab"); P(t, 16, 16, "#ffffff");
  });
  const N = [[0, 0, 1, 5], [3, 0, 1, 5], [1, 1, 1, 1], [2, 2, 1, 1]];
  for (const [a, b, w, h] of N) R(g, x - 2 + a, y - 24 + b, w, h, "#5a3a4a");
}

// mây phủ khu khoá + ổ khoá vàng (như tờ 1)
function lockCloud(g, bx) {
  const [x0, y0, x1, y1] = bx.map((v) => v * K);
  const cx = Math.round((x0 + x1) / 2), cy = Math.round((y0 + y1) / 2) - 4, s = Math.min(1, (x1 - x0) / 100);
  const W = Math.round(76 * s), H = Math.round(36 * s);
  at(g, cx - W / 2, cy - H / 2, W, H, (t) => {
    const r = ramp("#ffffff"), sc = (v) => v * s;
    for (const [a, b, rx, ry] of [[18, 22, 16, 11], [36, 15, 18, 14], [56, 21, 16, 11], [36, 25, 30, 9]]) E(t, sc(a), sc(b), sc(rx), sc(ry), r.b);
    E(t, sc(30), sc(10), sc(8), sc(5), r.h); R(t, Math.round(sc(10)), Math.round(sc(31)), Math.round(sc(54)), 2, "#ece4f2");
  });
  const L = Math.max(14, Math.round(18 * s));
  at(g, cx - L / 2, cy - L * 0.6, L, L * 1.2, (t) => {
    const m = ramp("#b8a8b8"), l = ramp("#f0c048");
    E(t, L / 2, L * 0.38, L * 0.32, L * 0.32, m.b); E(t, L / 2, L * 0.38, L * 0.18, L * 0.2, "#ffffff");
    R(t, 0, Math.round(L * 0.45), L, Math.round(L * 0.7), l.b); R(t, 0, Math.round(L * 0.45), L, 2, l.l); R(t, L - 2, Math.round(L * 0.45), 2, Math.round(L * 0.7), l.d);
    R(t, Math.round(L / 2) - 1, Math.round(L * 0.65), 2, Math.round(L * 0.3), "#8f5f3c"); P(t, 2, Math.round(L * 0.5), l.h);
  });
}

// ---------- cây rải khắp nơi trống ----------
// chỗ không trồng cây: khung các khu (nhân 2) cộng thêm lề, bãi biển, đảo hải đăng, cầu tàu
const KEEP = [[156, 42, 404, 172], [154, 196, 402, 304], [12, 54, 134, 166], [424, 60, 556, 168], [12, 196, 134, 298], [66, 292, 132, 352], [420, 0, 484, 62], [290, 320, 440, 400], [200, 296, 272, 400]];
function scatterTrees(g, se) {
  const rand = rnd(11), list = [];
  for (let y = -6; y < NH; y += 14) for (let x = -6; x < NW; x += 15) {
    const tx = Math.round(x + rand() * 8), ty = Math.round(y + rand() * 8), r = 7 + Math.round(rand() * 4), k = rand();
    if (k > 0.86) continue;
    if (tx < -4 || ty < -6) continue;
    if (isSea(tx, ty + r + 4) || isSea(tx, ty) || FIELDS.dl[Math.max(0, Math.min(NH - 1, ty + r)) * NW + Math.max(0, Math.min(NW - 1, tx))] < 16) continue;
    if (isBeach(tx, ty + r)) continue;
    if (onRoad(tx, ty + r + 2, 3) || onRoad(tx, ty, 4)) continue;
    if (KEEP.some(([a, b, c, d]) => tx > a - r && tx < c + r && ty > b - r - 6 && ty < d + 4)) continue;
    list.push([tx, ty, r, k < 0.16 ? "pink" : k < 0.45 ? "b" : "a"]);
  }
  list.sort((a, b) => a[1] - b[1]);
  for (const [x, y, r, kd] of list) tree(g, x, y, r, se, kd);
}

// ---------- vẽ cả bản đồ ----------
export function drawMapNew(g, season = "spring", bought = false, now = 0, lv = 1, zoneOpen, ZONES) {
  const se = GRASS[season] ? season : "spring";
  g.imageSmoothingEnabled = false;
  ground(g, se, now);
  roads(g, se);
  steps(g, 266, 0, 12, 4);
  // hoa, bụi lấm tấm trên cỏ
  const rand = rnd(5);
  if (se !== "winter") for (let i = 0; i < 160; i++) {
    const x = Math.floor(rand() * NW), y = Math.floor(rand() * NH), c = ["#ff9fb8", "#fff6ea", "#ffd86b", "#c9b6ff"][Math.floor(rand() * 4)];
    if (!isSea(x, y) && !isBeach(x, y) && !onRoad(x, y, 2) && FIELDS.dl[y * NW + x] > 16) flowers(g, x, y, c);
  }
  pier(g);
  lighthouse(g, ISLE[0] - 14, ISLE[1] - 50);
  scatterTrees(g, se);
  // Maple Lane
  swing(g, 168, 118);
  mapleHouse(g, 192, 52, bought, se); lumiHome(g, 270, 88); runway(g, 328, 54);
  lamp(g, 166, 166); lamp(g, 398, 166);
  bush(g, 254, 140, se); bush(g, 316, 144, se);
  // Main Street
  apartment(g, 162, 206); boutique(g, 218, 228); cafe(g, 272, 228);
  R(g, 160, 296, 240, 6, "#f8d8dc"); for (let i = 162; i < 398; i += 6) R(g, i, 298, 3, 1, "#ecbcc4"); R(g, 160, 301, 240, 1, "#e8b8c0");
  cafeTable(g, 282, 286); cafeTable(g, 304, 286);
  park(g, 332, 222, se);
  lamp(g, 158, 300); lamp(g, 214, 300); lamp(g, 398, 300);
  for (const bx of [214, 268, 326]) at(g, bx, 288, 8, 8, (t) => { box(t, 1, 4, 6, 4, ramp("#e9b949")); E(t, 4, 3, 3.5, 3, ramp("#7fcf78").b); P(t, 3, 2, "#ff8fab"); });
  // khu theo cấp: vẽ hình lên lớp riêng; khu còn khoá đặt mờ đi rồi phủ mây + ổ khoá
  const lk = canvas(NW, NH), lg = lk.getContext("2d");
  const art = {
    vintage: (c) => vintage(c, 12, 52, se), neon: (c) => neon(c, 424, 64, se), glass: (c) => glassOffice(c, 12, 196),
    boho: (c) => boho(c, 422, 196, se), sparkle: (c) => sparkleShop(c, 74, 300), curl: (c) => curlShop(c, 428, 10), week: (c) => fwDome(c, 346, 338),
  };
  for (const id in art) { const z = ZONES.find((q) => q.id === id); art[id](zoneOpen(z, lv) ? g : lg); }
  lg.globalCompositeOperation = "source-atop"; lg.fillStyle = "rgba(255,250,253,.5)"; lg.fillRect(0, 0, NW, NH);
  g.drawImage(lk, 0, 0);
  for (const z of ZONES) if (!zoneOpen(z, lv)) lockCloud(g, z.box);
  boat(g, 520, 352); compass(g, 576, 40);
}
