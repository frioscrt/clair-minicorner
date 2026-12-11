// Đồ trên đầu (Phiên 9, theo tham-khao/mu-kep-toc.png): mũ (cả vương miện, khăn voan, trâm...), băng đô, kẹp, nơ, dây buộc tóc.
// Mỗi loại một ô, đeo chồng được. Thứ tự vẽ: dây buộc, băng đô, kẹp, nơ, mũ (sau cùng). Món có back() thì phần đó vẽ sau người.
// ctx = { hairMask, hair (kiểu tóc đang để), hairColor }
// Toạ độ gốc: đầu tâm (36, 28), chỏm tóc y≈9 (tóc búi cao lên tới y≈0), mái tới y≈30, mắt y≈35.
// Khung hình chỉ tới y≈-1 ở toạ độ gốc, nên mũ cao (mũ phù thuỷ, tai thỏ) phải nghiêng/cong cho vừa.
import { mask, ellipse, poly, stroke, clip as clipMask, paint, get, union, ink, flipX, W, H } from "../dang.js";
import { minus, XF, dot, ramp } from "../hd.js";
import { area, and, tint } from "./ao.js";
import { veil } from "./chan-vay.js";
import { tag } from "../the.js";
import { PX77 } from "./do-77-px.js";
import { PX78 } from "./do-78-px.js";

// ---------- khuôn dựng ----------
const star = (m, cx, cy, R, r) => poly(m, Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r : R; return [cx + Math.cos(a) * k, cy + Math.sin(a) * k];
}));
// hình bầu dục xoay góc ang
function oval(m, cx, cy, rx, ry, ang = 0) {
  const P = [];
  for (let i = 0; i < 24; i++) { const t = (i / 24) * Math.PI * 2, x = Math.cos(t) * rx, y = Math.sin(t) * ry; P.push([cx + x * Math.cos(ang) - y * Math.sin(ang), cy + x * Math.sin(ang) + y * Math.cos(ang)]); }
  return poly(m, P);
}
const ring = (cx, cy, rx, ry, t = 1) => minus(ellipse(mask(), cx, cy, rx, ry), ellipse(mask(), cx, cy, rx - t, ry - t));
const heart = (m, cx, cy, s = 1) => { ellipse(m, cx - 1.1 * s, cy - 0.6 * s, 1.25 * s, 1.25 * s); ellipse(m, cx + 1.1 * s, cy - 0.6 * s, 1.25 * s, 1.25 * s); return poly(m, [[cx - 2.3 * s, cy - 0.2 * s], [cx + 2.3 * s, cy - 0.2 * s], [cx, cy + 2.4 * s]]); };
// nơ: hai cánh + nút + (tails) hai đuôi. s = độ to (1 ≈ rộng 14), ang = nghiêng
function bowM(cx, cy, s = 1, { tails = true, ang = 0, tailLen = 1 } = {}) {
  const R = ([x, y]) => [cx + x * Math.cos(ang) - y * Math.sin(ang), cy + x * Math.sin(ang) + y * Math.cos(ang)];
  const P = (pts) => pts.map(([x, y]) => R([x * s, y * s]));
  const m = poly(mask(), P([[0, 0], [-7, -5.5], [-7.5, -1], [-6.5, 4]])); poly(m, P([[0, 0], [7, -5.5], [7.5, -1], [6.5, 4]]));
  if (tails) { poly(m, P([[-0.8, 0.8], [-3.6, 10 * tailLen], [-1, 9 * tailLen]])); poly(m, P([[0.8, 0.8], [3.6, 10.5 * tailLen], [1.2, 9.6 * tailLen]])); }
  return m;
}
const bowLines = (cx, cy, s = 1) => [[cx - 4 * s, cy - 2 * s, 2], [cx - 3 * s, cy - 1 * s, 2], [cx + 4 * s, cy - 2 * s, 2], [cx + 3 * s, cy - 1 * s, 2], [cx - 5 * s, cy + 1.5 * s, 2], [cx + 5 * s, cy + 1.5 * s, 2]];
function drawBow(cv, c, cx, cy, s = 1, o = {}) {
  paint(cv, bowM(cx, cy, s, o), c, { R: 2.5 * s, group: o.group || "bow", lines: bowLines(cx, cy, s) });
  paint(cv, ellipse(mask(), cx, cy, 2 * s, 2 * s), c, { R: 1.5, group: (o.group || "bow") + "K", bias: 0.1 });
}
// hoa 5 cánh: cánh màu c, nhuỵ màu c2
function flower(cv, c, c2, cx, cy, r = 2.4, grp = "fl", n = 5) {
  const m = mask();
  for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (k * 2 * Math.PI) / n; ellipse(m, cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, r * 0.55, r * 0.55); }
  paint(cv, m, c, { R: r * 0.6, group: grp, lines: Array.from({ length: n }, (_, k) => { const a = -Math.PI / 2 + ((k + 0.5) * 2 * Math.PI) / n; return [Math.round(cx + Math.cos(a) * r * 0.5 - 0.5), Math.round(cy + Math.sin(a) * r * 0.5 - 0.5), 2]; }) });
  paint(cv, ellipse(mask(), cx, cy, r * 0.32 + 0.3, r * 0.32 + 0.3), c2, { R: 1, group: grp + "K", noLine: r < 2 });
}
// dải vòng qua đầu như băng đô. side = y hai đầu, top = điểm điều khiển đỉnh (đỉnh thật ≈ (side+top)/2), r = bề dày
const ARC = (side = 19, top = 8.5, x0 = 21, x1 = 51) => [[x0, side], [36, top], [x1, side]];
const arcPt = (t, [p0, p1, p2] = ARC()) => [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];
const onHair = (m, hairMask) => (hairMask ? clipMask(m, (x, y, X, Y) => get(hairMask, X, Y)) : m);
const band = (r, hairMask, arc = ARC()) => onHair(stroke(mask(), ...arc, r, r), hairMask);
// đường viền bèo/ren dọc theo dải: chuỗi chấm tròn lệch ra phía ngoài đầu
function scallops(arc, off, r, n, m = mask()) {
  for (let k = 0; k <= n; k++) {
    const t = k / n, [x, y] = arcPt(t, arc), [x2, y2] = arcPt(Math.min(1, t + 0.01), arc), [x1, y1] = arcPt(Math.max(0, t - 0.01), arc);
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L;   // pháp tuyến hướng ra ngoài (lên trên)
    ellipse(m, x + nx * off, y + ny * off, r, r);
  }
  return m;
}
// Mũ che chỏm đầu: tóc nhô lên phía trên mũ thì giấu đi, để búi, đuôi ngựa cao, chỏm tóc vểnh không thò lên trên mũ.
// 1) mảnh tóc phụ (búi, món đi kèm kiểu tóc, dây buộc) nằm trọn phía trên mép dưới của mũ thì giấu cả mảnh;
// 2) theo từng cột điểm ảnh: phần tóc còn lại nằm trên điểm thấp nhất của mũ bị xoá;
// 3) ngoài bề ngang mũ, tóc cao hơn mép dưới mũ (lọn vểnh, đoạn đuôi ngựa vòng lên) cũng bị xoá: đuôi tóc chui ra dưới vành (Clair chọn 05/12);
// 4) chỗ cắt giáp nền trống được vẽ lại viền đậm để khỏi mất nét.
const HAIRG = /^(hair|bun|tail|braid|crown|deco|tie|tw)/;
export function capHair(cv, m, ctx) {
  let x0 = W, x1 = -1, yb = -1;
  for (let i = 0; i < m.length; i++) if (m[i]) { const x = i % W, y = (i / W) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); yb = Math.max(yb, y); }
  if (x1 < 0) return;
  const isHair = (o) => o >= 0 && HAIRG.test(String(cv.pieces[o].group));
  const cut = [];
  const clear = (i) => { cv.owner[i] = -1; cv.fixed.delete(i); cut.push(i); };
  const topOf = new Int16Array(W).fill(-1);
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (m[y * W + x]) { topOf[x] = y; break; }
  const sum = new Map();
  for (let i = 0; i < m.length; i++) {
    const o = cv.owner[i]; if (!isHair(o)) continue;
    const g = String(cv.pieces[o].group); if (g === "hair") continue;
    const x = i % W, y = (i / W) | 0, e = sum.get(o) || { sx: 0, n: 0, top: H, low: 0, hit: false };
    e.sx += x; e.n++; e.top = Math.min(e.top, y); e.low = Math.max(e.low, y); if (topOf[x] >= 0 && y < topOf[x]) e.hit = true; sum.set(o, e);
  }
  const near = (e) => e.sx / e.n > x0 - 6 && e.sx / e.n < x1 + 6;
  // món đi kèm kiểu tóc (nơ của Ribbon Updo...) bị mũ che: gỡ ra rồi cài lại ngay dưới vành mũ
  let decoTop = -1;
  const gone = new Set();
  for (const [o, e] of sum) {
    const g = String(cv.pieces[o].group);
    if (g === "deco" && near(e) && (e.hit || e.low < yb - 1)) { gone.add(o); decoTop = decoTop < 0 ? e.top : Math.min(decoTop, e.top); }
    else if (e.low < yb - 1 && near(e)) gone.add(o);
  }
  const holes = [];
  for (let i = 0; i < m.length; i++) if (gone.has(cv.owner[i])) { clear(i); holes.push(i); }
  // cột nào có mũ thì tóc nằm trên điểm thấp nhất của mũ ở cột đó bị xoá (cả khe giữa chóp mũ cong và thân mũ)
  const botOf = new Int16Array(W).fill(-1);
  for (let i = 0; i < m.length; i++) if (m[i]) botOf[i % W] = Math.max(botOf[i % W], (i / W) | 0);
  for (let x = 0; x < W; x++) {
    if (botOf[x] < 0) continue;
    for (let y = 0; y < botOf[x]; y++) { const i = y * W + x; if (isHair(cv.owner[i])) clear(i); }
  }
  // lọn tóc vểnh ra hai bên, cao hơn mép dưới mũ mà nằm ngoài bề ngang mũ: tóc đã bị mũ ép xuống, giấu đi
  for (let x = 0; x < W; x++) {
    if (x >= x0 && x <= x1) continue;
    for (let y = 0; y < yb; y++) { const i = y * W + x, o = cv.owner[i]; if (isHair(o) && cv.pieces[o].group !== "deco") clear(i); }
  }
  // mẩu tóc lẻ (dưới 6 điểm ảnh, không dính tóc nào khác) còn sót quanh mũ thì xoá nốt
  const seen = new Uint8Array(W * H);
  for (let i0 = 0; i0 < W * H; i0++) {
    if (seen[i0] || !isHair(cv.owner[i0]) || ((i0 / W) | 0) > yb + 2) continue;
    const comp = [i0], st = [i0]; seen[i0] = 1;
    while (st.length) {
      const i = st.pop(), x = i % W, y = (i / W) | 0;
      for (const [a, b2] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
        const j = b2 * W + a;
        if (a >= 0 && a < W && b2 >= 0 && b2 < H && !seen[j] && isHair(cv.owner[j])) { seen[j] = 1; comp.push(j); st.push(j); }
      }
    }
    if (comp.length < 6) comp.forEach(clear);
  }
  // lấp chỗ trống mảnh vừa gỡ để lại trên tóc (phía dưới mũ) bằng tóc xung quanh
  for (let pass = 0; pass < 8; pass++) {
    const fill = [];
    for (const i of holes) {
      if (cv.owner[i] >= 0) continue;
      const x = i % W, y = (i / W) | 0; if (topOf[x] >= 0 && y < topOf[x]) continue;
      const nb = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([a, b2]) => a >= 0 && a < W && b2 >= 0 && b2 < H && isHair(cv.owner[b2 * W + a])).map(([a, b2]) => b2 * W + a);
      if (nb.length >= 2) fill.push([i, cv.owner[nb[0]]]);
    }
    if (!fill.length) break;
    for (const [i, o] of fill) { cv.owner[i] = o; cv.tone[i] = 2; }
  }
  // tóc bị cắt ở chỗ giáp nền trống (ngoài mũ) thì vẽ lại viền đậm, để lọn tóc, đuôi ngựa không mất nét
  for (const i of cut) {
    if (cv.owner[i] >= 0 || m[i]) continue;
    const x = i % W, y = (i / W) | 0;
    for (const [a, b2] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
      if (a < 0 || a >= W || b2 < 0 || b2 >= H) continue;
      const j = b2 * W + a; if (isHair(cv.owner[j])) cv.tone[j] = 0;
    }
  }
  if (decoTop >= 0 && ctx && ctx.hair && ctx.hair.deco) shiftScreen(yb + 1 - decoTop, () => ctx.hair.deco(cv), 3);
}
// tô mũ: giấu tóc nhô lên rồi tô từng mảnh [mask, màu, opts]
function hatParts(cv, parts, ctx) {
  capHair(cv, union(...parts.map((p) => p[0])), ctx);
  for (const [m, c, o] of parts) paint(cv, m, c, o);
}
// vẽ fn với mọi toạ độ dời xuống dy (mũ đội sâu xuống trán mà khỏi sửa từng số)
let BASE = null;   // XF thật (chưa dời) khi đang ở trong down()
function down(dy, fn, sx = 1) {
  const { fwd, inv } = XF, outer = BASE;
  BASE = BASE || { fwd, inv };
  XF.fwd = (x, y) => fwd(36 + (x - 36) * sx, y + dy); XF.inv = (X, Y) => { const [x, y] = inv(X, Y); return [36 + (x - 36) / sx, y - dy]; };
  try { fn(); } finally { XF.fwd = fwd; XF.inv = inv; BASE = outer; }
}
// mũ trùm đầu (có hatParts) nhích cao hơn số vẽ gốc 4,5 để lộ tóc phồng dưới vành (Clair chọn mức D 05/12; đã bác kiểu đội thấp ôm sát đầu)
const cover = (dy, fn) => down(dy - 4.5, fn);
// vẽ fn theo XF thật, dời xuống S (sang phải SX) điểm ảnh màn hình
function shiftScreen(S, fn, SX = 0) {
  const { fwd, inv } = XF, b = BASE || { fwd, inv };
  XF.fwd = (x, y) => { const [X, Y] = b.fwd(x, y); return [X + SX, Y + S]; }; XF.inv = (X, Y) => b.inv(X - SX, Y - S);
  try { fn(); } finally { XF.fwd = fwd; XF.inv = inv; }
}
// nét chấm lấp lánh / hạt
const beads = (pts, r = 0.9) => { const m = mask(); for (const [x, y] of pts) ellipse(m, x, y, r, r); return m; };
const along = (arc, n, t0 = 0, t1 = 1) => Array.from({ length: n }, (_, k) => arcPt(t0 + ((t1 - t0) * k) / Math.max(1, n - 1), arc));
// voan trên đầu (ô Mũ): back() vẽ phần buông sau lưng, draw() phủ mỏng lên chỏm tóc
function veilBack(cv, c, c2, len, wide) {
  // gấu cong tròn: giữa dài nhất, hai bên ngắn dần
  const hem = (x) => len - 6 * ((x - 36) / (24 + wide)) ** 2;
  const P = [[24, 8], [36, 4], [48, 8], [56 + wide * 0.4, 30]];
  for (let x = 60 + wide; x >= 12 - wide; x -= 2) P.push([x, hem(x)]);
  P.push([16 - wide * 0.4, 30]);
  const m = poly(mask(), P), edge = mask();
  for (let x = 12 - wide; x <= 60 + wide; x += 2.4) ellipse(edge, x, hem(x) + 0.6, 1.4, 1.4);
  veil(cv, union(m, edge), c, 0.55, 4);
  for (let x = 12 - wide; x <= 60 + wide; x += 2.4) for (const [dx, dy] of [[0, 0], [-0.8, 0.8], [0.8, 0.8]]) {
    const [X, Y] = XF.fwd(x + dx, hem(x) + dy + 0.4); dot(cv, Math.floor(X), Math.floor(Y), ramp(c2)[2], 1);
  }
}
function veilFront(cv, c, hairMask) {
  const cap = and(onHair(ellipse(mask(), 36, 25, 19, 17), hairMask), area((x, y) => y < 16 || x < 22.5 || x > 49.5));
  veil(cv, cap, c, 0.42, 5);
}
// sợi tóc vòng quanh chỗ buộc
const atTies = (cv, ctx, fn) => (ctx.hair.ties || []).forEach(([x, y], i) => fn(x, y, i));

// ---------- mũ, vương miện, đồ đội đầu đặc biệt ----------
export const hat = {
  beret: { name: "Beret", colors: ["#c8475a"], tags: tag("common", ["vintage", "elegant"], ["date", "travel"], true), draw(cv, [c], ctx) {
    cover(4.5, () => {   // mũ nồi vốn đã đội cao, giữ nguyên độ cao cũ
      const m = ellipse(mask(), 33, 11, 19, 7); ellipse(m, 33, 3.5, 1.6, 1.6);
      hatParts(cv, [[m, c, { R: 5, group: "hat", lines: Array.from({ length: 30 }, (_, i) => [18 + i, 16, 2]) }]], ctx);
    });
  } },
  newsboy: { name: "Newsboy cap", colors: ["#8a6a50", "#5e4535"], tags: tag("common", ["vintage", "street"], ["travel", "picnic"]), draw(cv, [c, c2], ctx) {
    cover(3, () => {
      const crown = ellipse(mask(), 36, 11.5, 18.5, 7.5);
      const visor = clipMask(ellipse(mask(), 36, 16.5, 13.5, 3.4), (x, y) => y > 16);
      hatParts(cv, [[crown, c, { R: 5, group: "hat" }], [visor, c, { R: 2, group: "visor", bias: -0.15 }]], ctx);
      const md = (v) => ((v % 4) + 4) % 4;
      tint(cv, and(crown, area((x, y) => md(x - 34) < 0.8 || md(y - 6) < 0.8)), c2, "hat");
      ink(cv, stroke(mask(), [36, 5], [36, 10], [36, 15], 0.4, 0.4), c2, 1);
      paint(cv, ellipse(mask(), 36, 4.6, 1.4, 1.1), c2, { R: 1, group: "btn" });
    });
  } },
  baseball: { name: "Baseball cap", colors: ["#f4f1ec", "#f08a3c"], tags: tag("common", ["sporty", "street", "casual"], ["sports", "beach", "travel"]), draw(cv, [c, c2], ctx) {
    cover(3.5, () => {
      const crown = clipMask(ellipse(mask(), 36, 16, 17.5, 12), (x, y) => y < 16.5);
      const visor = clipMask(ellipse(mask(), 36, 16.2, 15, 3.8), (x, y) => y > 15.4);
      hatParts(cv, [[crown, c, { R: 7, group: "hat", lines: [[30, 6, 2], [29, 8, 2], [28, 10, 2], [42, 6, 2], [43, 8, 2], [44, 10, 2]] }], [visor, c, { R: 2, group: "visor", bias: -0.2 }]], ctx);
      paint(cv, star(mask(), 36, 10.5, 3, 1.3), c2, { R: 1, group: "logo" });
      paint(cv, ellipse(mask(), 36, 4.3, 1.3, 1), c, { R: 1, group: "btn" });
    });
  } },
  bucket: { name: "Bucket hat", colors: ["#f2dfb8", "#d9b98a"], tags: tag("common", ["casual", "street", "y2k"], ["beach", "picnic", "travel"]), draw(cv, [c, c2], ctx) {
    cover(3.5, () => {
      const crown = union(poly(mask(), [[22.5, 15], [25, 6], [47, 6], [49.5, 15]]), ellipse(mask(), 36, 6.5, 11.2, 3));
      const brim = poly(mask(), [[22, 13.5], [50, 13.5], [56, 19], [57, 21], [36, 21.8], [15, 21], [16, 19]]);
      hatParts(cv, [[brim, c, { R: 2.5, group: "brim", bias: -0.1, lines: Array.from({ length: 33 }, (_, i) => [19.5 + i, 19.5, 2]) }], [crown, c, { R: 6, group: "hat" }]], ctx);
      paint(cv, poly(mask(), [[23.3, 12], [48.7, 12], [49.4, 14.5], [22.6, 14.5]]), c2, { R: 1, group: "hband" });
    });
  } },
  boater: { name: "Boater hat", colors: ["#f0d7a0", "#d8384a"], tags: tag("common", ["vintage", "elegant", "cute"], ["picnic", "beach", "date"]), draw(cv, [c, c2], ctx) {
    cover(3.5, () => {
      const brim = ellipse(mask(), 36, 15.5, 22, 3.6);
      const crown = union(poly(mask(), [[25, 7], [47, 7], [47.5, 15], [24.5, 15]]), ellipse(mask(), 36, 7, 11, 1.8));
      const weave = []; for (let x = 16; x <= 56; x += 2) weave.push([x, 15 + ((x / 2) % 2), 2]);
      hatParts(cv, [[brim, c, { R: 2, group: "brim", lines: weave }], [crown, c, { R: 4, group: "hat", lines: [[27, 9, 4], [28, 8, 4], [29, 8, 4]] }]], ctx);
      paint(cv, poly(mask(), [[24.6, 11], [47.4, 11], [47.5, 14.2], [24.5, 14.2]]), c2, { R: 1, group: "hband" });
    });
  } },
  sunhat: { name: "Wide-brim sun hat", colors: ["#f4dfb4", "#f0a0b0", "#e0485e"], tags: tag("common", ["boho", "elegant", "vintage"], ["beach", "picnic", "travel"]), draw(cv, [c, c2, c3], ctx) {
    cover(3.5, () => {
      const brim = ellipse(mask(), 36, 15.5, 26, 5.2);
      const crown = clipMask(ellipse(mask(), 36, 14, 12.5, 9.5), (x, y) => y < 15);
      hatParts(cv, [[brim, c, { R: 3, group: "brim", lines: Array.from({ length: 40 }, (_, i) => [16 + i, 17.5, 2]) }], [crown, c, { R: 5, group: "hat" }]], ctx);
      paint(cv, clipMask(ellipse(mask(), 36, 14, 12.6, 9.6), (x, y) => y > 10.8 && y < 14), c2, { R: 1, group: "hband" });
      flower(cv, c3, "#ffd36b", 45.5, 12, 2.6, "hfl"); flower(cv, c2, "#ffd36b", 42, 13.4, 1.7, "hfl2");
    });
  } },
  floppy: { name: "Floppy hat", colors: ["#f6f2ec", "#e0485e"], tags: tag("rare", ["elegant", "boho", "vintage"], ["beach", "travel", "date"]), draw(cv, [c, c2], ctx) {
    cover(3.5, () => {
      const brim = union(oval(mask(), 36, 16.5, 27, 5, 0.06), poly(mask(), [[50, 16], [62, 18], [63.5, 23], [58, 22]]), poly(mask(), [[22, 16], [10, 17.5], [9.5, 21], [14, 20.5]]));
      const crown = clipMask(ellipse(mask(), 36, 14.5, 13, 10), (x, y) => y < 15.5);
      hatParts(cv, [[brim, c, { R: 3, group: "brim", lines: [[14, 19, 2], [15, 20, 2], [56, 20, 2], [57, 21, 2], [20, 19, 2], [50, 19, 2]] }], [crown, c, { R: 5, group: "hat" }]], ctx);
      paint(cv, clipMask(ellipse(mask(), 36, 14.5, 13.1, 10.1), (x, y) => y > 11.5 && y < 14.8), c2, { R: 1, group: "hband" });
      drawBow(cv, c2, 47, 12.5, 0.55, { tailLen: 1.2, group: "hbow" });
    });
  } },
  witch: { name: "Witch hat", colors: ["#3b2f55", "#9b6ad6"], tags: tag("rare", ["fantasy", "seasonal"], ["halloween", "party"]), draw(cv, [c, c2], ctx) {
    cover(4.5, () => {   // mũ cao: khung hình chỉ tới đỉnh, nhích cao ít hơn mũ khác
      const brim = oval(mask(), 36, 15.5, 24, 4, -0.04);
      const cone = poly(mask(), [[24.5, 15], [28, 8], [32, 3], [38, 0], [46, -0.5], [53, 1.5], [46, 1.8], [42, 4], [44, 9], [47.5, 15]]);
      hatParts(cv, [[brim, c, { R: 3, group: "brim", bias: -0.05 }], [cone, c, { R: 5, group: "hat", lines: [[33, 7, 2], [34, 9, 2], [35, 11, 2], [41, 3, 1], [42, 2, 1]] }]], ctx);
      paint(cv, poly(mask(), [[25.3, 11], [46.5, 11], [47.4, 14.2], [24.6, 14.2]]), c2, { R: 1, group: "hband" });
      paint(cv, poly(mask(), [[34, 10.6], [38, 10.6], [38, 14.6], [34, 14.6]]), "#ffd36b", { R: 1, group: "buckle", lines: [[35, 12, 0], [36, 12, 0], [35, 13, 0], [36, 13, 0]] });
    });
  } },
  party: { name: "Party hat", colors: ["#f07aa0", "#ffd36b"], tags: tag("common", ["cute", "seasonal"], ["party", "holiday"]), draw(cv, [c, c2]) {
    const cone = poly(mask(), [[27, 12.5], [39, 0.8], [46, 12.5], [36.5, 14]]);
    const md = (v) => ((v % 4) + 4) % 4;
    paint(cv, cone, c, { R: 4, group: "hat" });
    tint(cv, and(cone, area((x, y) => md(x + y * 0.7) < 1.1)), c2, "hat");
    paint(cv, star(mask(), 39, 1.3, 2.6, 1.1), c2, { R: 1, group: "pom" });
    ink(cv, beads([[31, 10], [36, 12], [41, 10.5], [37, 6], [40, 8]], 0.5), "#ffffff", 5);
  } },
  tophat: { name: "Top hat", colors: ["#2e2a33", "#b0344a", "#f06a8a"], tags: tag("rare", ["elegant", "vintage", "fantasy", "gothic"], ["party", "wedding", "halloween"]), draw(cv, [c, c2, c3], ctx) {
    cover(4.5, () => {   // mũ cao: khung hình chỉ tới đỉnh, nhích cao ít hơn mũ khác
      const brim = union(ellipse(mask(), 36, 15, 19.5, 3), ellipse(mask(), 17.5, 13.5, 2.4, 1.6), ellipse(mask(), 54.5, 13.5, 2.4, 1.6));
      const crown = union(poly(mask(), [[25.5, 1.5], [46.5, 1.5], [45.5, 15], [26.5, 15]]), ellipse(mask(), 36, 1.5, 10.5, 1.8));
      hatParts(cv, [[brim, c, { R: 2, group: "brim" }], [crown, c, { R: 4, group: "hat", lines: [[29, 4, 3], [29, 5, 3], [29, 6, 3], [29, 7, 3]] }]], ctx);
      paint(cv, poly(mask(), [[26.2, 10.5], [45.8, 10.5], [45.6, 13.6], [26.4, 13.6]]), c2, { R: 1, group: "hband" });
      flower(cv, c3, "#ffd36b", 44, 11, 2.4, "hfl");
    });
  } },
  fascinator: { name: "Mini hat (fascinator)", colors: ["#2e2a33", "#e07a9a"], tags: tag("rare", ["elegant", "vintage"], ["wedding", "party", "date"]), draw(cv, [c, c2]) {
    // lưới voan mắt cáo đều, chỉ phủ trán và mắt phải, mép dưới gọn
    const net = poly(mask(), [[41, 10], [54, 8], [55.5, 15], [52, 22], [42, 21], [39.5, 15]]), r = ramp(c);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!net[y * W + x]) continue;
      const edge = !net[y * W + x - 1] || !net[y * W + x + 1] || !net[(y + 1) * W + x];
      if (edge || (x + y) % 4 === 0 || (x - y + 400) % 4 === 0) dot(cv, x, y, r[edge ? 1 : 2], cv.owner[y * W + x] >= 0 ? (edge ? 0.7 : 0.45) : 0.75);
    }
    const top = union(oval(mask(), 48, 9, 7.5, 2.2, -0.25), poly(mask(), [[43.5, 9], [44, 3.5], [50.5, 2], [52, 7.5]]), oval(mask(), 47.3, 2.8, 3.4, 1.2, -0.25));
    paint(cv, top, c, { R: 2.5, group: "hat" });
    drawBow(cv, c2, 50, 5.5, 0.42, { tails: false, ang: -0.25, group: "hbow" });
    ink(cv, beads([[42.5, 11.5], [44, 13]], 0.5), "#f4f1ec", 4);
  } },
  tiara: { name: "Tiara", colors: ["#f2d27a", "#7ab8f0"], tags: tag("rare", ["elegant", "fantasy"], ["wedding", "party"]), draw(cv, [c, c2]) {
    const arc = ARC(18.5, 10, 23, 49);
    const m = stroke(mask(), ...arc, 1, 1);
    for (const [t, h] of [[0.5, 5.5], [0.36, 3.6], [0.64, 3.6], [0.22, 2.3], [0.78, 2.3], [0.1, 1.2], [0.9, 1.2]]) {
      const [x, y] = arcPt(t, arc); poly(m, [[x - 2, y + 0.3], [x, y - h - 0.6], [x + 2, y + 0.3]]);
    }
    paint(cv, m, c, { R: 1, group: "tiara", lines: [[36, 10, 5], [31, 12, 4], [41, 12, 4]] });
    const [gx, gy] = arcPt(0.5, arc);
    paint(cv, poly(mask(), [[gx, gy - 4.2], [gx + 1.5, gy - 2], [gx, gy + 0.2], [gx - 1.5, gy - 2]]), c2, { R: 1, group: "gem", lines: [[gx - 1, gy - 3, 5]] });
    ink(cv, beads(along(arc, 2, 0.32, 0.68).map(([x, y]) => [x, y - 1.6]), 0.6), c2, 4);
  } },
  crown: { name: "Crown", colors: ["#f2c04a", "#e0485e", "#5ab0e0"], tags: tag("super", ["fantasy", "elegant"], ["party", "holiday"]), draw(cv, [c, c2, c3]) {
    const m = poly(mask(), [[26, 13], [25, 4], [29, 8], [32, 1.5], [36, 7], [40, 1.5], [43, 8], [47, 4], [46, 13], [36, 14]]);
    for (const [x, y] of [[25, 3.6], [32, 1.2], [40, 1.2], [47, 3.6]]) ellipse(m, x, y, 1.1, 1.1);
    paint(cv, m, c, { R: 3, group: "crown", lines: [[27, 10, 2], [45, 10, 2], [30, 10, 4], [31, 9, 4]] });
    paint(cv, poly(mask(), [[25.8, 10.5], [46.2, 10.5], [46, 13.2], [36, 14.2], [26, 13.2]]), c, { R: 1, group: "cband", bias: -0.15 });
    paint(cv, ellipse(mask(), 36, 11.8, 1.6, 1.4), c2, { R: 1, group: "g1", lines: [[35, 11, 5]] });
    for (const x of [30, 42]) paint(cv, ellipse(mask(), x, 11.7, 1.1, 1.1), c3, { R: 1, group: "g" + x, lines: [[x - 1, 11, 5]] });
    paint(cv, ellipse(mask(), 36, 5.5, 1, 1), c2, { R: 1, group: "g4" });
  } },
  halo: { name: "Halo", colors: ["#ffe27a"], tags: tag("rare", ["fantasy", "cute"], ["holiday", "halloween"]), draw(cv, [c]) {
    const m = ring(36, 2.2, 10.5, 2.6, 1.3);
    ink(cv, m, c, (x, y) => (XF.inv(x + 0.5, y + 0.5)[1] < 2.2 ? 5 : 3));
    // ánh sáng nhẹ quanh vòng
    const glow = minus(ring(36, 2.2, 11.8, 3.6, 1.2), m), r = ramp(c);
    for (let i = 0; i < glow.length; i++) if (glow[i]) dot(cv, i % W, (i / W) | 0, r[5], 0.35);
  } },
  headchain: { name: "Head chain", colors: ["#f2d27a", "#e0485e"], tags: tag("rare", ["boho", "elegant", "fantasy"], ["wedding", "party", "concert"]), draw(cv, [c, c2]) {
    // một dây vắt ngang trán, một dây ngắn từ đường rẽ ngôi xuống mặt dây chính giữa
    const drape = [[20, 19], [36, 26], [52, 19]];
    ink(cv, stroke(mask(), ...drape, 0.55, 0.55), c, (x, y) => ((x >> 1) % 2 ? 4 : 3));
    ink(cv, stroke(mask(), [36, 11], [36, 15], [36, 21.5], 0.5, 0.5), c, 4);
    paint(cv, poly(mask(), [[36, 21], [37.8, 23.6], [36, 26.6], [34.2, 23.6]]), c2, { R: 1, group: "pend", lines: [[35, 23, 5]] });
    for (const t of [0.2, 0.8]) { const [x, y] = arcPt(t, drape); paint(cv, ellipse(mask(), x, y + 0.4, 1, 1), c2, { R: 1, group: "dr" + t }); }
  } },
  floralCrown: { name: "Floral crown", colors: ["#f4a0b8", "#f6f2ec", "#7cbf6a"], tags: tag("rare", ["boho", "cute", "fantasy"], ["picnic", "wedding", "beach"]), draw(cv, [c, c2, c3], { hairMask }) {
    const arc = ARC(18, 6, 19.5, 52.5);
    const leaves = mask();
    for (const [x, y] of along(arc, 10, 0.02, 0.98)) { oval(leaves, x - 1.6, y + 0.6, 1.8, 0.8, 0.5); oval(leaves, x + 1.6, y + 0.6, 1.8, 0.8, -0.5); }
    paint(cv, union(leaves, stroke(mask(), ...arc, 0.7, 0.7)), c3, { R: 1, group: "lv" });
    along(arc, 7, 0.04, 0.96).forEach(([x, y], k) => flower(cv, k % 2 ? c2 : c, k % 2 ? "#ffd36b" : "#f6e08a", x, y - 0.4, k === 3 ? 2.9 : 2.4, "cf" + k));
  } },
  leafCrown: { name: "Leaf crown", colors: ["#9cbf4a", "#e8c25a"], tags: tag("rare", ["fantasy", "boho", "vintage"], ["wedding", "holiday"]), draw(cv, [c, c2]) {
    // vòng nguyệt quế: từng chiếc lá tô riêng (có viền giữa các lá), xếp chéo hai hàng theo vòng, quả vàng điểm giữa
    const arc = ARC(18.5, 5.5, 19, 53);
    paint(cv, stroke(mask(), ...arc, 0.6, 0.6), c, { R: 1, group: "lstem", bias: -0.3 });
    along(arc, 10, 0.03, 0.97).forEach(([x, y], k) => {
      const [xa, ya] = arcPt(Math.min(1, 0.03 + (0.94 * k) / 9 + 0.02), arc), ang = Math.atan2(ya - y, xa - x);
      for (const sd of [-1, 1]) {
        const cx = x + Math.cos(ang + sd * 1.1) * 1.7, cy = y + Math.sin(ang + sd * 1.1) * 1.7;
        paint(cv, oval(mask(), cx, cy, 2.5, 1.15, ang + sd * 0.55), c, { R: 1.2, group: "leaf" + k + sd, lines: [[Math.round(cx - 1), Math.round(cy - 0.8), 4]] });
      }
    });
    ink(cv, beads(along(arc, 5, 0.15, 0.85), 0.7), c2, 4);
  } },
  veilShort: { name: "Short veil", colors: ["#fbf8f4", "#f2c8d2"], tags: tag("rare", ["elegant", "vintage"], ["wedding"]),
    back(cv, [c, c2]) { veilBack(cv, c, c2, 54, 0); },
    draw(cv, [c, c2], { hairMask }) {
      veilFront(cv, c, hairMask);
      const arc = ARC(16, 6, 24, 48);
      paint(cv, stroke(mask(), ...arc, 0.8, 0.8), c2, { R: 1, group: "comb" });
      along(arc, 5, 0.15, 0.85).forEach(([x, y], k) => flower(cv, c2, "#ffffff", x, y - 0.6, 1.6, "vf" + k));
    } },
  veilLong: { name: "Long veil", colors: ["#fbf8f4", "#e6d8c8"], tags: tag("super", ["elegant", "fantasy"], ["wedding"]),
    back(cv, [c, c2]) { veilBack(cv, c, c2, 112, 5); },
    draw(cv, [c, c2], { hairMask }) {
      veilFront(cv, c, hairMask);
      const arc = ARC(17, 7, 23, 49);
      paint(cv, scallops(arc, 0.4, 1, 12, stroke(mask(), ...arc, 0.7, 0.7)), c2, { R: 1, group: "lace", noLine: false, maxTone: 4 });
      ink(cv, beads(along(arc, 9, 0.05, 0.95), 0.45), "#ffffff", 5);
    } },
  headpiece: { name: "Ornate headpiece", colors: ["#f2d27a", "#5ab0e0", "#f4f1ec"], tags: tag("super", ["fantasy", "elegant"], ["wedding", "party", "holiday"]), draw(cv, [c, c2, c3]) {
    const arc = ARC(19, 9, 21, 51), m = stroke(mask(), ...arc, 0.9, 0.9);
    const [mx, my] = arcPt(0.5, arc);
    poly(m, [[mx - 6, my + 0.5], [mx - 4, my - 3], [mx - 1.6, my - 4.4], [mx, my - 7.5], [mx + 1.6, my - 4.4], [mx + 4, my - 3], [mx + 6, my + 0.5]]);
    for (const t of [0.28, 0.72]) { const [x, y] = arcPt(t, arc); poly(m, [[x - 2, y], [x, y - 3.4], [x + 2, y]]); }
    paint(cv, m, c, { R: 1.5, group: "hp", lines: [[mx - 3, my - 2, 4], [mx - 2, my - 3, 4]] });
    paint(cv, poly(mask(), [[mx, my - 5.2], [mx + 2, my - 2.4], [mx, my + 0.2], [mx - 2, my - 2.4]]), c2, { R: 1, group: "gem", lines: [[mx - 1, my - 3, 5]] });
    for (const t of [0.28, 0.72]) { const [x, y] = arcPt(t, arc); paint(cv, ellipse(mask(), x, y - 1.2, 0.9, 0.9), c2, { R: 1, group: "gm" + t }); }
    // ngọc trai buông hai bên
    for (const side of [0, 1]) {
      const x0 = side ? 51 : 21, d = side ? 1 : -1, pts = [];
      for (let k = 0; k < 5; k++) pts.push([x0 + d * (0.4 + k * 0.15), 20.5 + k * 2]);
      ink(cv, beads(pts.slice(0, 4), 0.55), c3, 4);
      paint(cv, poly(mask(), [[pts[4][0], pts[4][1] - 0.6], [pts[4][0] + 1.2, pts[4][1] + 1.2], [pts[4][0], pts[4][1] + 3], [pts[4][0] - 1.2, pts[4][1] + 1.2]]), c2, { R: 1, group: "drop" + side });
    }
    ink(cv, beads(along(arc, 10, 0.08, 0.92).filter((p, k) => k !== 4 && k !== 5).map(([x, y]) => [x, y + 1.3]), 0.5), c3, 5);
  } },
  kanzashi: { name: "Kanzashi", colors: ["#f4a0b8", "#d8384a", "#f2d27a"], tags: tag("rare", ["fantasy", "elegant", "vintage"], ["holiday", "party"]), draw(cv, [c, c2, c3]) {
    // chùm hoa bên phải, các dây hoa nhỏ buông xuống
    for (const [x, len] of [[47, 13], [49.5, 16], [52, 12]]) {
      ink(cv, stroke(mask(), [x, 18], [x + 0.3, 18 + len / 2], [x, 18 + len], 0.35, 0.35), c3, 3);
      for (let k = 1; k <= 3; k++) flower(cv, k % 2 ? c : c2, c3, x, 18 + (len * k) / 3.2, 1.25, "kd" + x + k, 4);
    }
    flower(cv, c, c3, 44, 13, 3, "k1"); flower(cv, c2, c3, 50, 11, 3.2, "k2"); flower(cv, c, c3, 53.5, 15.5, 2.6, "k3"); flower(cv, c2, c3, 47.5, 16.2, 2.3, "k4");
    const lv = oval(mask(), 41, 16, 2.2, 0.9, 0.5); oval(lv, 55.5, 10, 2.2, 0.9, -0.7);
    paint(cv, lv, "#7cbf6a", { R: 1, group: "klv" });
  } },
  hairStick: { name: "Hair sticks", colors: ["#b8483a", "#f2d27a", "#e0485e"], tags: tag("rare", ["elegant", "fantasy", "vintage"], ["holiday", "party"]), draw(cv, [c, c2, c3]) {
    const s1 = stroke(mask(), [41, 17], [50, 8], [60, -0.5], 0.7, 0.55), s2 = stroke(mask(), [44, 15], [52, 6.5], [63, 2], 0.7, 0.55);
    paint(cv, s1, c, { R: 1, group: "stick1" }); paint(cv, s2, c, { R: 1, group: "stick2" });
    paint(cv, ellipse(mask(), 56.5, 2.5, 1.4, 1.4), c2, { R: 1, group: "orn" });
    // tua rua buông từ đầu đũa
    const t = poly(mask(), [[60.5, 3.5], [62, 3.5], [63, 11], [59.5, 11]]);
    paint(cv, t, c3, { R: 1, group: "tassel", lines: [[60, 6, 1], [61, 8, 1], [62, 6, 1], [60, 9, 1]] });
    paint(cv, ellipse(mask(), 61.2, 3.6, 1.2, 1), c2, { R: 1, group: "tcap" });
  } },
  braidRing: { name: "Braid rings", colors: ["#f2d27a"], tags: tag("common", ["boho", "street", "fantasy"], ["concert", "beach", "party"]), draw(cv, [c], ctx) {
    // vòng kim loại nhỏ quấn quanh lọn tóc, ngay dưới chỗ buộc của kiểu tóc (chỉ phần nằm trên tóc)
    atTies(cv, ctx, (x, y) => {
      for (const dy of [3.5, 7, 10.5]) {
        ink(cv, onHair(ellipse(mask(), x, y + dy, 3, 1.3), ctx.hairMask), c, (X, Y) => { const [sx, sy] = XF.inv(X + 0.5, Y + 0.5); return sx < x - 1 ? 4 : sx > x + 1.2 ? 2 : sy < y + dy ? 5 : 3; });
      }
    });
  } },
};

// ---------- băng đô ----------
export const headband = {
  plain: { name: "Plain headband", colors: ["#9fd0f0"], tags: tag("common", ["cute", "casual"], ["school", "picnic"], true), draw(cv, [c], { hairMask }) {
    const b = clipMask(stroke(mask(), [21, 19], [36, 8.5], [51, 19], 1.1, 1.1), (x, y, X, Y) => get(hairMask, X, Y));
    paint(cv, b, c, { R: 1, group: "headband", noLine: true, maxTone: 3, bias: 0.3 });
  } },
  wide: { name: "Wide headband", colors: ["#f0a0b8"], tags: tag("common", ["casual", "cute", "sporty"], ["school", "sports", "picnic"]), draw(cv, [c], { hairMask }) {
    paint(cv, band(2.3, hairMask, ARC(19.5, 9)), c, { R: 2, group: "headband", maxTone: 4, bias: 0.15 });
  } },
  knotted: { name: "Knotted headband", colors: ["#f4b8c8"], tags: tag("common", ["cute", "y2k", "casual"], ["picnic", "date"]), draw(cv, [c], { hairMask }) {
    paint(cv, band(1.8, hairMask, ARC(19.5, 9)), c, { R: 1.5, group: "headband", maxTone: 4 });
    const k = union(poly(mask(), [[30, 13], [25, 7.5], [27, 6.2], [32, 11.5]]), poly(mask(), [[32, 12], [34.5, 5.5], [36.6, 6.5], [33.6, 12.6]]));
    paint(cv, k, c, { R: 1.5, group: "knotE", lines: [[27, 8, 2], [35, 7, 2]] });
    paint(cv, oval(mask(), 31.5, 13, 2.6, 2, -0.3), c, { R: 1.5, group: "knot", lines: [[31, 13, 2], [32, 14, 2]] });
  } },
  bowBand: { name: "Bow headband", colors: ["#d8384a"], tags: tag("common", ["cute"], ["school", "date", "party"]), draw(cv, [c], { hairMask }) {
    paint(cv, band(1.3, hairMask), c, { R: 1, group: "headband", maxTone: 4 });
    drawBow(cv, c, 36, 9, 0.85, { tails: false, group: "hbbow" });
  } },
  lace: { name: "Lace headband", colors: ["#fbf8f4"], tags: tag("common", ["cute", "vintage", "elegant"], ["wedding", "date", "party"]), draw(cv, [c], { hairMask }) {
    const arc = ARC(19.5, 9);
    const sc = scallops(arc, 2.2, 1.7, 13);
    paint(cv, onHair(sc, hairMask), c, { R: 1, group: "lace", maxTone: 4 });
    paint(cv, band(1.6, hairMask, arc), c, { R: 1, group: "headband", maxTone: 4, bias: -0.1 });
    // lỗ ren
    for (const [x, y] of along(arc, 13, 0.04, 0.96)) { const [X, Y] = XF.fwd(x, y - 2.6); if (get(cv.pieces[cv.pieces.length - 2].m, Math.floor(X), Math.floor(Y))) cv.tone[Math.floor(Y) * W + Math.floor(X)] = 2; }
  } },
  ruffled: { name: "Ruffled headband", colors: ["#fbf8f4", "#f4b8c8"], tags: tag("common", ["cute", "vintage"], ["party", "picnic", "date"]), draw(cv, [c, c2], { hairMask }) {
    const arc = ARC(19.5, 8);
    paint(cv, onHair(union(scallops(arc, 2.4, 2.3, 10), scallops(arc, -2, 1.8, 10)), hairMask), c, { R: 1.5, group: "ruf", maxTone: 4, lines: along(arc, 10).map(([x, y]) => [Math.round(x), Math.round(y - 3.2), 2]) });
    paint(cv, band(1.1, hairMask, arc), c2, { R: 1, group: "headband", maxTone: 4 });
  } },
  maid: { name: "Maid headdress", colors: ["#fbf8f4", "#2e2a33"], tags: tag("rare", ["cute", "fantasy", "gothic"], ["party", "concert"]), draw(cv, [c, c2], { hairMask }) {
    const arc = ARC(18, 6.5, 22, 50);
    const frill = union(stroke(mask(), ...arc, 1.8, 1.8), scallops(arc, 2.6, 1.6, 9));
    paint(cv, frill, c, { R: 1.5, group: "maid", maxTone: 4, lines: along(arc, 9, 0.06, 0.94).map(([x, y]) => [Math.round(x), Math.round(y - 3), 2]) });
    paint(cv, band(1, hairMask, ARC(19.5, 9.5)), c2, { R: 1, group: "headband", maxTone: 3 });
  } },
  sailor: { name: "Sailor headband", colors: ["#2f3f6f", "#f4f1ec"], tags: tag("common", ["cute", "vintage"], ["school", "beach"]), draw(cv, [c, c2], { hairMask }) {
    const arc = ARC(19.5, 7.5, 20.5, 51.5);
    paint(cv, band(2.4, hairMask, arc), c, { R: 2, group: "headband", maxTone: 4 });
    tint(cv, band(0.45, hairMask, arc.map(([x, y]) => [x, y - 0.2])), c2, "headband");
  } },
  catEar: { name: "Cat ear headband", colors: ["#3a2b2b", "#f4a0b8"], tags: tag("common", ["cute", "fantasy", "street"], ["halloween", "concert", "party"]), draw(cv, [c, c2], { hairMask }) {
    paint(cv, band(1, hairMask), c, { R: 1, group: "headband", maxTone: 3 });
    for (const f of [(p) => p, ([x, y]) => [71 - x, y]]) {
      paint(cv, poly(mask(), [[20.5, 15], [21.5, 2.5], [30.5, 10]].map(f)), c, { R: 2, group: "ear" + f([0, 0])[0] });
      paint(cv, poly(mask(), [[22.5, 12.5], [23, 5.5], [28, 10]].map(f)), c2, { R: 1, group: "earIn" + f([0, 0])[0], maxTone: 3 });
    }
  } },
  bunnyEar: { name: "Bunny ear headband", colors: ["#fbf8f4", "#f4a0b8"], tags: tag("common", ["cute", "fantasy"], ["party", "holiday", "halloween"]), draw(cv, [c, c2], { hairMask }) {
    paint(cv, band(1, hairMask), c, { R: 1, group: "headband", maxTone: 4 });
    for (const [x, ang, g] of [[27, -0.35, "L"], [45, 0.35, "R"]]) {
      paint(cv, oval(mask(), x, 4.3, 3.3, 6.2, ang), c, { R: 2.5, group: "ear" + g });
      paint(cv, oval(mask(), x + (ang < 0 ? -0.2 : 0.2), 4.8, 1.5, 4.4, ang), c2, { R: 1, group: "earIn" + g, maxTone: 3 });
    }
  } },
  antler: { name: "Antler headband", colors: ["#8a5a3c", "#7a2f2a"], tags: tag("common", ["cute", "seasonal"], ["holiday", "party"]), draw(cv, [c, c2], { hairMask }) {
    paint(cv, band(1, hairMask), c2, { R: 1, group: "headband", maxTone: 3 });
    for (const f of [(p) => p, ([x, y]) => [71 - x, y]]) {
      const m = stroke(mask(), f([26, 11.5]), f([24, 6]), f([20.5, 0.5]), 1.3, 0.8);
      stroke(m, f([24.5, 6.5]), f([21, 5.5]), f([18, 3]), 0.9, 0.6);
      stroke(m, f([22.5, 3.5]), f([24.5, 2]), f([25.5, -0.5]), 0.8, 0.6);
      paint(cv, m, c, { R: 1.2, group: "antler" + f([0, 0])[0] });
    }
  } },
  horn: { name: "Horn headband", colors: ["#a8384a", "#3a2b2b"], tags: tag("common", ["fantasy", "street"], ["halloween", "concert"]), draw(cv, [c, c2], { hairMask }) {
    paint(cv, band(1, hairMask), c2, { R: 1, group: "headband", maxTone: 3 });
    for (const f of [(p) => p, ([x, y]) => [71 - x, y]]) {
      const m = stroke(mask(), f([27, 11.5]), f([21, 9]), f([21.5, 1.5]), 2.6, 0.4);
      paint(cv, m, c, { R: 2, group: "horn" + f([0, 0])[0], lines: [[...f([23, 8]), 2], [...f([22, 6]), 2]] });
    }
  } },
};

// ---------- kẹp tóc (đeo bên phải đầu, vài món đeo hai bên) ----------
export const clip = {
  bobby: { name: "Bobby pins", colors: ["#d8b04a"], tags: tag("common", ["casual", "office"], ["school", "interview"]), draw(cv, [c]) {
    for (const [x, y] of [[44, 12.5], [45, 16.5]]) ink(cv, stroke(mask(), [x, y], [x + 3.5, y + 0.9], [x + 7, y + 2.6], 0.65, 0.65), c, (X, Y) => (XF.inv(X, Y)[0] < x + 2 ? 4 : 2));
  } },
  snap: { name: "Snap clip", colors: ["#c8ccd8"], tags: tag("common", ["y2k", "casual"], ["school", "concert"]), draw(cv, [c]) {
    for (const [x, y] of [[47, 14], [48.5, 18.5]]) {
      const m = minus(oval(mask(), x, y, 5, 1.9, 0.3), oval(mask(), x + 0.5, y, 2.8, 0.6, 0.3));
      paint(cv, m, c, { R: 1, group: "snap" + y, lines: [[x - 2, y - 1, 5]] });
    }
  } },
  barrette: { name: "Plain barrette", colors: ["#e8c25a"], tags: tag("common", ["office", "elegant", "casual"], ["interview", "school"]), draw(cv, [c]) {
    paint(cv, stroke(mask(), [37, 12.5], [43, 12.2], [50, 14], 1.3, 1.3), c, { R: 1.2, group: "barrette", lines: [[39, 12, 5], [40, 12, 5], [41, 12, 5]] });
  } },
  barretteDeco: { name: "Decorative barrette", colors: ["#e8c25a", "#f4f1ec", "#e07a9a"], tags: tag("rare", ["elegant", "vintage"], ["wedding", "party", "date"]), draw(cv, [c, c2, c3]) {
    const p = [[27, 13], [36, 10.6], [46, 13]];
    paint(cv, stroke(mask(), ...p, 1.6, 1.6), c, { R: 1, group: "barrette" });
    along(p, 9).forEach(([x, y], k) => paint(cv, ellipse(mask(), x, y, k === 4 ? 1.5 : 1, k === 4 ? 1.5 : 1), k === 4 || k % 4 === 0 ? c3 : c2, { R: 1, group: "pearl" + k, noLine: k !== 4, lines: [[Math.round(x - 1), Math.round(y - 1), 5]] }));
  } },
  ribbonClip: { name: "Ribbon clips", colors: ["#f4a0b8"], tags: tag("common", ["cute"], ["school", "picnic", "date"]), draw(cv, [c]) {
    drawBow(cv, c, 23, 15.5, 0.6, { group: "rcL", ang: -0.3, tailLen: 0.7 }); drawBow(cv, c, 49, 15.5, 0.6, { group: "rcR", ang: 0.3, tailLen: 0.7 });
  } },
  flower: { name: "Flower clip", colors: ["#f6f2ec", "#ffd36b"], tags: tag("common", ["cute", "boho"], ["picnic", "beach", "date"]), draw(cv, [c, c2]) {
    flower(cv, c, c2, 48.5, 15, 4.6, "fclip");
    paint(cv, oval(mask(), 44, 17, 2, 0.9, 0.6), "#7cbf6a", { R: 1, group: "fleaf" });
  } },
  star: { name: "Star clip", colors: ["#ffd36b"], tags: tag("common", ["cute", "y2k"], ["party", "concert"]), draw(cv, [c]) {
    paint(cv, star(mask(), 50, 18.5, 4.4, 2), c, { R: 2, group: "clip", lines: [[49, 17, 5], [50, 17, 4]] });
  } },
  heart: { name: "Heart clips", colors: ["#f07a9a"], tags: tag("common", ["cute", "y2k"], ["date", "party"]), draw(cv, [c]) {
    paint(cv, heart(mask(), 48.5, 15, 2), c, { R: 1.5, group: "h1", lines: [[47, 13, 5]] });
    paint(cv, heart(mask(), 23.5, 15.5, 1.5), c, { R: 1.5, group: "h2", lines: [[22, 14, 5]] });
  } },
  butterfly: { name: "Butterfly clips", colors: ["#f4a0d0", "#a08ae0"], tags: tag("common", ["y2k", "cute"], ["concert", "party", "picnic"]), draw(cv, [c, c2]) {
    for (const [x, y, s, g] of [[48, 14.5, 1.45, "b1"], [23.5, 16, 1.05, "b2"], [52.5, 21.5, 0.95, "b3"]]) {
      const m = oval(mask(), x - 1.8 * s, y - 1.2 * s, 1.9 * s, 1.5 * s, -0.4); oval(m, x + 1.8 * s, y - 1.2 * s, 1.9 * s, 1.5 * s, 0.4);
      oval(m, x - 1.4 * s, y + 1.2 * s, 1.3 * s, 1.1 * s, 0.4); oval(m, x + 1.4 * s, y + 1.2 * s, 1.3 * s, 1.1 * s, -0.4);
      paint(cv, m, g === "b2" ? c2 : c, { R: 1, group: g, lines: [[Math.round(x - 2 * s), Math.round(y - 2 * s), 5]] });
      paint(cv, oval(mask(), x, y, 0.6, 2 * s), "#5a4a6a", { R: 1, group: g + "K", noLine: true });
    }
  } },
  xPins: { name: "X-shape pins", colors: ["#f07a9a", "#ffd36b"], tags: tag("common", ["street", "y2k", "cute"], ["school", "concert"]), draw(cv, [c, c2]) {
    for (const [x, y, col] of [[47, 13.5, c], [50, 19.5, c2]]) {
      const m = stroke(mask(), [x - 3.2, y - 2.6], [x, y], [x + 3.2, y + 2.6], 0.8, 0.8); stroke(m, [x - 3.2, y + 2.6], [x, y], [x + 3.2, y - 2.6], 0.8, 0.8);
      paint(cv, m, col, { R: 1, group: "x" + y });
    }
  } },
  multiPins: { name: "Multiple pins", colors: ["#f07a9a", "#7ab8f0", "#ffd36b"], tags: tag("common", ["street", "y2k", "casual"], ["concert", "school", "party"]), draw(cv, [c, c2, c3]) {
    [[43.5, 11], [45.5, 13.2], [47, 15.6], [48.2, 18.2], [49.2, 20.8]].forEach(([x, y], k) => {
      ink(cv, stroke(mask(), [x, y], [x + 3, y - 0.2], [x + 6, y + 0.3], 0.7, 0.7), [c, c2, c3][k % 3], (X, Y) => (XF.inv(X, Y)[0] < x + 2 ? 4 : 2));
    });
  } },
};

// ---------- nơ, ruy băng ----------
const SIDE_BOW = () => {
  const m = poly(mask(), [[47, 13], [40, 7], [40.5, 17]]); poly(m, [[47, 13], [55, 7], [54, 18]]);
  ellipse(m, 47, 13, 2.4, 2.4); poly(m, [[46, 14], [43, 22], [46, 21]]); poly(m, [[48, 14], [51, 22], [48.5, 21]]);
  return m;
};
export const bow = {
  // nơ cũ "Big bow" (mã big, đồ khởi đầu) chính là nơ bên phải của tấm tham khảo: giữ mã, đổi tên
  big: { name: "Side bow (right)", colors: ["#e0485e"], tags: tag("common", ["cute"], ["date", "party", "school"], true), draw(cv, [c]) {
    paint(cv, SIDE_BOW(), c, { R: 2.5, group: "bow", lines: [[43, 11, 2], [44, 12, 2], [51, 11, 2], [50, 12, 2]] });
  } },
  smallRibbon: { name: "Small ribbon", colors: ["#d8384a"], tags: tag("common", ["cute", "vintage"], ["school", "date"]), draw(cv, [c], { hairMask }) {
    paint(cv, band(0.7, hairMask, ARC(19.5, 9)), c, { R: 1, group: "rib", maxTone: 4, noLine: true });
    drawBow(cv, c, 27.5, 14, 0.55, { ang: -0.45, group: "sbow", tailLen: 0.8 });
  } },
  sideLeft: { name: "Side bow (left)", colors: ["#e0485e"], tags: tag("common", ["cute"], ["date", "party", "school"]), draw(cv, [c]) {
    paint(cv, flipX(SIDE_BOW()), c, { R: 2.5, group: "bow", lines: [[28, 11, 2], [27, 12, 2], [20, 11, 2], [21, 12, 2]] });
  } },
  twin: { name: "Twin bows", colors: ["#f4a0b8"], tags: tag("common", ["cute", "y2k"], ["school", "party", "concert"]), draw(cv, [c]) {
    drawBow(cv, c, 21.5, 13, 0.8, { ang: -0.4, group: "twL", tailLen: 0.8 }); drawBow(cv, c, 50.5, 13, 0.8, { ang: 0.4, group: "twR", tailLen: 0.8 });
  } },
  backBow: { name: "Back bow (half-up)", colors: ["#e0485e"], tags: tag("common", ["cute", "vintage"], ["date", "school"]), draw(cv, [c], { hairMask }) {
    // nơ cài sau gáy: chỉ phần ló ra ngoài mái tóc là thấy
    const m = bowM(36, 10, 1.6, { tails: false });
    const vis = hairMask ? minus(m, hairMask) : m;
    paint(cv, vis, c, { R: 2.5, group: "bbow", lines: bowLines(36, 10, 1.6) });
  } },
  largeTop: { name: "Large bow (top)", colors: ["#d8384a"], tags: tag("rare", ["cute", "fantasy"], ["party", "concert"]), draw(cv, [c]) {
    drawBow(cv, c, 36, 7, 1.25, { tails: false, group: "ltop" });
  } },
  longTails: { name: "Long ribbon", colors: ["#2f3f8f"], tags: tag("rare", ["cute", "vintage", "elegant"], ["school", "party", "date"]), draw(cv, [c], { hairMask }) {
    // hai dải ruy băng buông sau tóc, ló ra ngoài hai bên mái tóc, không chạm mặt
    const tails = union(stroke(mask(), [33, 9], [13, 12], [10.5, 46], 2, 1.7), stroke(mask(), [39, 9], [59, 12], [61.5, 46], 2, 1.7));
    poly(tails, [[8.8, 45], [12.2, 45], [12.3, 50], [10.5, 48.4], [8.7, 50]]); poly(tails, [[59.8, 45], [63.2, 45], [63.3, 50], [61.5, 48.4], [59.7, 50]]);
    paint(cv, hairMask ? minus(tails, hairMask) : tails, c, { R: 1.2, group: "ltails", lines: [[11, 24, 2], [11, 34, 2], [61, 24, 2], [61, 34, 2]] });
    drawBow(cv, c, 36, 8.5, 0.85, { tails: false, group: "lbow" });
  } },
  choker: { name: "Ribbon band", colors: ["#c03048"], tags: tag("common", ["cute", "elegant", "vintage"], ["date", "party"]), draw(cv, [c], { hairMask }) {
    paint(cv, band(1.5, hairMask, ARC(19.5, 9)), c, { R: 1, group: "rband", maxTone: 4 });
    drawBow(cv, c, 36, 10.5, 0.7, { group: "rbow", tailLen: 0.7 });
  } },
  laceBand: { name: "Lace ribbon band", colors: ["#fbf8f4", "#f4a0b8"], tags: tag("rare", ["cute", "vintage", "fantasy"], ["party", "wedding"]), draw(cv, [c, c2], { hairMask }) {
    const arc = ARC(19, 7.5);
    paint(cv, union(onHair(scallops(arc, 1.5, 1.5, 12), hairMask), band(1.4, hairMask, arc)), c, { R: 1, group: "laceB", maxTone: 4, lines: along(arc, 12, 0.04, 0.96).map(([x, y]) => [Math.round(x), Math.round(y - 2), 2]) });
    paint(cv, band(0.5, hairMask, arc.map(([x, y]) => [x, y + 0.6])), c2, { R: 1, group: "laceR", noLine: true, maxTone: 3 });
    drawBow(cv, c2, 47, 12.5, 0.48, { ang: 0.35, group: "lbow2" });
  } },
  doubleRibbon: { name: "Double ribbon", colors: ["#f4a0b8", "#fbf8f4"], tags: tag("rare", ["cute", "fantasy"], ["party", "date"]), draw(cv, [c, c2]) {
    paint(cv, bowM(36, 8, 1.15, { tails: true, tailLen: 0.8 }), c2, { R: 2.5, group: "db1" });
    paint(cv, bowM(36, 8.3, 0.78, { tails: true, tailLen: 0.9 }), c, { R: 2, group: "db2", lines: bowLines(36, 8.3, 0.78) });
    paint(cv, ellipse(mask(), 36, 8.3, 1.7, 1.7), c, { R: 1.5, group: "dbK" });
  } },
  trailing: { name: "Trailing bow", colors: ["#fbf8f4", "#f4b8c8"], tags: tag("rare", ["elegant", "fantasy"], ["wedding", "party"]), draw(cv, [c, c2]) {
    // nơ trên đỉnh đầu, hai dải voan dài buông xuống hai bên, nhìn xuyên thấy tóc
    const tails = union(stroke(mask(), [33, 9], [16, 18], [13, 60], 2.2, 3), stroke(mask(), [39, 9], [56, 18], [59, 60], 2.2, 3));
    veil(cv, tails, c, 0.45, 4);
    drawBow(cv, c2, 36, 8.5, 0.85, { tails: false, group: "tbow" });
  } },
};

// ---------- dây buộc tóc (đặt ở các điểm buộc của kiểu tóc: đuôi tóc hai bên, hoặc đuôi lọn mai) ----------
export const tie = {
  plain: { name: "Plain hair tie", colors: ["#ff7aa0"], tags: tag("common", ["casual", "cute"], ["school", "sports"], true), draw(cv, [c], ctx) {
    atTies(cv, ctx, (x, y, i) => paint(cv, ellipse(mask(), x, y, 2.6, 2.6), c, { R: 2, group: "tie" + i }));
  } },
  scrunchie: { name: "Scrunchie", colors: ["#c77dff"], tags: tag("common", ["y2k", "cute", "casual"], ["picnic", "concert"]), draw(cv, [c], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      const m = ellipse(mask(), x, y, 3.4, 3);
      for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; ellipse(m, x + Math.cos(a) * 3, y + Math.sin(a) * 2.6, 1.6, 1.6); }
      const ln = []; for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 + 0.5; ln.push([Math.round(x + Math.cos(a) * 2.6 - 0.5), Math.round(y + Math.sin(a) * 2.3 - 0.5), 2]); }
      paint(cv, m, c, { R: 2.5, group: "tie" + i, lines: ln });
    });
  } },
  ruffled: { name: "Ruffled scrunchie", colors: ["#fbf8f4", "#f4b8c8"], tags: tag("common", ["cute", "vintage"], ["picnic", "date"]), draw(cv, [c, c2], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      const m = ellipse(mask(), x, y, 3.6, 3.2), ln = [];
      for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5; ellipse(m, x + Math.cos(a) * 3.8, y + Math.sin(a) * 3.3, 1.3, 1.3); ln.push([Math.round(x + Math.cos(a + 0.3) * 3.6 - 0.5), Math.round(y + Math.sin(a + 0.3) * 3.1 - 0.5), 2]); }
      paint(cv, m, c, { R: 2, group: "tie" + i, lines: ln });
      paint(cv, ellipse(mask(), x, y, 1.8, 1.5), c2, { R: 1.5, group: "tieK" + i });
    });
  } },
  ribbon: { name: "Ribbon hair tie", colors: ["#e0485e"], tags: tag("common", ["cute"], ["school", "date", "party"]), draw(cv, [c], ctx) {
    atTies(cv, ctx, (x, y, i) => drawBow(cv, c, x, y, 0.78, { group: "tie" + i, tailLen: 0.8 }));
  } },
  flower: { name: "Flower hair tie", colors: ["#f6f2ec", "#ffd36b"], tags: tag("common", ["cute", "boho"], ["picnic", "beach"]), draw(cv, [c, c2], ctx) {
    atTies(cv, ctx, (x, y, i) => { paint(cv, ellipse(mask(), x, y + 2.2, 2.8, 1.4), "#7cbf6a", { R: 1, group: "tieL" + i }); flower(cv, c, c2, x, y, 4, "tie" + i); });
  } },
  bead: { name: "Bead hair tie", colors: ["#f07a9a", "#7ab8f0"], tags: tag("common", ["cute", "y2k"], ["school", "picnic"]), draw(cv, [c, c2], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      paint(cv, ellipse(mask(), x - 2.4, y, 2.2, 2.2), c, { R: 2, group: "tieA" + i, lines: [[Math.round(x - 3.4), Math.round(y - 1.2), 5]] });
      paint(cv, ellipse(mask(), x + 2.4, y, 2.2, 2.2), c2, { R: 2, group: "tieB" + i, lines: [[Math.round(x + 1.4), Math.round(y - 1.2), 5]] });
    });
  } },
  pompom: { name: "Pom-pom hair tie", colors: ["#fbf8f4"], tags: tag("common", ["cute", "seasonal"], ["winter", "school", "holiday"]), draw(cv, [c], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      const m = ellipse(mask(), x, y, 3.4, 3.4), ln = [];
      for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6; ellipse(m, x + Math.cos(a) * 3.4, y + Math.sin(a) * 3.4, 0.9, 0.9); }
      for (const [dx, dy] of [[-1, -1], [1, 0], [-1, 1], [1, 2], [0, -2], [2, -1]]) ln.push([Math.round(x + dx), Math.round(y + dy), 2]);
      paint(cv, m, c, { R: 3, group: "tie" + i, lines: ln });
    });
  } },
  lace: { name: "Lace hair tie", colors: ["#fbf8f4", "#f4b8c8"], tags: tag("common", ["cute", "vintage", "elegant"], ["wedding", "date"]), draw(cv, [c, c2], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      const m = mask(); for (let k = 0; k < 9; k++) { const a = (k * 2 * Math.PI) / 9; ellipse(m, x + Math.cos(a) * 3.2, y + Math.sin(a) * 3.2, 1.3, 1.3); }
      paint(cv, m, c, { R: 1, group: "tie" + i, maxTone: 4 });
      paint(cv, ellipse(mask(), x, y, 2.3, 2.3), c2, { R: 1.5, group: "tieK" + i });
    });
  } },
  braided: { name: "Braided tie", colors: ["#d8a86a"], tags: tag("common", ["boho", "casual"], ["beach", "picnic"]), draw(cv, [c], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      const ln = []; for (let k = -3; k <= 3; k++) { ln.push([Math.round(x + k), Math.round(y - 0.8 + (k % 2 ? -0.5 : 0.5)), 1]); ln.push([Math.round(x + k), Math.round(y + 0.8 + (k % 2 ? 0.5 : -0.5)), 1]); }
      paint(cv, ellipse(mask(), x, y, 3.9, 2.5), c, { R: 1.5, group: "tie" + i, lines: ln });
    });
  } },
  chain: { name: "Chain hair tie", colors: ["#f2d27a", "#3a2b2b"], tags: tag("rare", ["street", "y2k"], ["concert", "party"]), draw(cv, [c, c2], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      paint(cv, ellipse(mask(), x, y, 3.2, 2), c2, { R: 1, group: "tie" + i });
      const ch = union(stroke(mask(), [x - 3, y + 0.8], [x, y + 8], [x + 3, y + 0.8], 0.6, 0.6), stroke(mask(), [x - 2, y + 1.2], [x - 0.5, y + 5], [x + 1.5, y + 1.2], 0.55, 0.55));
      ink(cv, ch, c, (X, Y) => ((X + Y) % 2 ? 5 : 2));
      paint(cv, ellipse(mask(), x, y + 5, 1.2, 1.2), c, { R: 1, group: "tieC" + i });
    });
  } },
  tassel: { name: "Tassel hair tie", colors: ["#d8384a", "#f2d27a"], tags: tag("rare", ["boho", "fantasy", "vintage"], ["holiday", "party"]), draw(cv, [c, c2], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      paint(cv, poly(mask(), [[x - 1.6, y + 1.6], [x + 1.6, y + 1.6], [x + 2.8, y + 11], [x - 2.8, y + 11]]), c, { R: 1, group: "tieT" + i, lines: [[Math.round(x - 1), Math.round(y + 6), 1], [Math.round(x), Math.round(y + 8), 1], [Math.round(x + 1), Math.round(y + 6), 1], [Math.round(x - 1), Math.round(y + 9), 1], [Math.round(x + 1), Math.round(y + 9), 1]] });
      paint(cv, ellipse(mask(), x, y, 2.8, 2.5), c, { R: 1.5, group: "tie" + i });
      paint(cv, poly(mask(), [[x - 1.8, y + 1.6], [x + 1.8, y + 1.6], [x + 1.8, y + 3.4], [x - 1.8, y + 3.4]]), c2, { R: 1, group: "tieG" + i });
    });
  } },
  deco: { name: "Decorative hair tie", colors: ["#f2d27a", "#e0485e", "#f4f1ec"], tags: tag("rare", ["elegant", "vintage"], ["party", "wedding"]), draw(cv, [c, c2, c3], ctx) {
    atTies(cv, ctx, (x, y, i) => {
      paint(cv, ellipse(mask(), x, y, 3.8, 2.2), c, { R: 1, group: "tie" + i });
      ink(cv, beads([[x - 3.2, y], [x + 3.2, y]], 0.9), c3, 4);
      paint(cv, poly(mask(), [[x, y - 3.2], [x + 2.4, y], [x, y + 3.2], [x - 2.4, y]]), c2, { R: 1, group: "tieG" + i, lines: [[Math.round(x - 1), Math.round(y - 1), 5]] });
    });
  } },
};

// ---------- đồ đội đầu chỉ cho NPC (08/12, tờ 53): không nằm trong `hat` nên không vào tủ đồ ----------
export const hatNpc = {
  // mũ lưỡi trai quay ngược của Kai: lưỡi chìa ra sau đầu phía trên bên trái, phía trước là đai + khe chỉnh
  capBack: { name: "Backwards cap", npc: true, colors: ["#ffd86b", "#c98d3a"], tags: tag("common", ["street"], []),
    draw(cv, [c, c2], ctx) {
      cover(6.5, () => {   // đội sâu hơn mũ thường: đè tóc xuống, Kai cao hơn Lina mà mũ không chạm mép hình
        const crown = clipMask(ellipse(mask(), 36, 16, 17.5, 12), (x, y) => y < 16.5);
        const band = clipMask(ellipse(mask(), 36, 16, 17.6, 12.1), (x, y) => y >= 13.5 && y < 16.5);
        paint(cv, poly(mask(), [[30, 9], [16, 6.5], [4, 10], [6, 15.5], [24, 16]]), c, { R: 3, group: "visor", bias: -0.2 });   // lưu trai chìa ra sau, đè lên tóc
        hatParts(cv, [[crown, c, { R: 7, group: "hat", lines: [[30, 6, 2], [29, 8, 2], [28, 10, 2], [42, 6, 2], [43, 8, 2], [44, 10, 2]] }], [band, c2, { R: 2, group: "band" }]], ctx);
        paint(cv, poly(mask(), [[33, 11.5], [39, 11.5], [39, 15.5], [33, 15.5]]), c2, { R: 1, group: "strap", bias: -0.25 });
        paint(cv, ellipse(mask(), 36, 4.3, 1.3, 1), c, { R: 1, group: "btn" });
      });
    } },
};

// Tờ 77 (11/12): đồ thường Virtual + Gothic, bán ở tiệm. Hình vẽ ở do/do-77-px.js (sinh từ thiet-ke/pixel-hoa/thu-77/dung.py).
Object.assign(headband, {
  antennaBand: { name: "Antenna headband", tags: tag("common", ["virtual", "cute"], ["concert", "party"]), ...PX77.antennaBand },
  laceBowBand: { name: "Lace bow headband", tags: tag("common", ["gothic", "cute"], ["party", "date", "concert"]), ...PX78.laceBowBand },
});
