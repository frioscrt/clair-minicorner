// Phụ kiện (Phiên 10, theo tham-khao/phu-kien.png): khuyên tai, dây chuyền, vòng/nhẫn, kính, túi, khác (khăn, găng, thắt lưng, ô...), lớp sau lưng (áo choàng, cánh).
// Ô "None" của tấm tham khảo là nút bỏ có sẵn, không phải món. Món nhỏ (khuyên, nhẫn) vẽ to hơn thật cho nhìn rõ.
// Mỗi món: draw() vẽ phía trước (sau áo, trước tay); back() vẽ sau người (sau cả tóc);
// onHand() vẽ sau bàn tay (găng tay, quạt cầm trên tay); afterHair() vẽ sau cùng, trước cả tóc (cán ô). Kính có overHair thì vẽ sau tóc mái (kính bảo hộ đội trán).
// Toạ độ gốc: dái tai (20.5, 39) và (51.5, 39), cổ x33..39 y40..52, mắt (27.4, 34.6) và (44.6, 34.6),
// cổ tay trái (21, 86), bàn tay trái HAND (21, 90.5), tay phải soi gương qua x = 35.5.
import { mask, ellipse, poly, stroke, flipX, paint, union, mirror, ink, clip as clipMask, get, HAND, ARM, W, H } from "../dang.js";
import { minus, XF, dot, ramp } from "../hd.js";
import { area, and, tint, necktie } from "./ao.js";
import { belt as beltM, rect } from "./quan.js";
import { tag } from "../the.js";
import { PX77 } from "./do-77-px.js";
import { PX78 } from "./do-78-px.js";

// ---------- khuôn dựng ----------
const ring = (cx, cy, rx, ry, t = 1) => { const m = ellipse(mask(), cx, cy, rx, ry), n = ellipse(mask(), cx, cy, rx - t, ry - t); for (let i = 0; i < m.length; i++) if (n[i]) m[i] = 0; return m; };
const litTone = (cx, cy) => (x, y) => (x + 0.5 < cx && y + 0.5 < cy ? 5 : x + 0.5 > cx && y + 0.5 > cy ? 2 : 3);
// sắc theo toạ độ màn hình của tâm (toạ độ gốc)
const litAt = (cx, cy) => { const [X, Y] = XF.fwd(cx, cy); return litTone(X, Y); };
const bez = ([a, b, c], t) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]];
const star = (m, cx, cy, R, r) => poly(m, Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r : R; return [cx + Math.cos(a) * k, cy + Math.sin(a) * k];
}));
const heart = (m, cx, cy, s = 1) => { ellipse(m, cx - 1.1 * s, cy - 0.6 * s, 1.25 * s, 1.25 * s); ellipse(m, cx + 1.1 * s, cy - 0.6 * s, 1.25 * s, 1.25 * s); return poly(m, [[cx - 2.3 * s, cy - 0.2 * s], [cx + 2.3 * s, cy - 0.2 * s], [cx, cy + 2.4 * s]]); };
const diamond = (m, cx, cy, rx, ry) => poly(m, [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]]);
const crescent = (cx, cy, r) => minus(ellipse(mask(), cx, cy, r, r), ellipse(mask(), cx + r * 0.55, cy - r * 0.35, r * 0.8, r * 0.8));
const cross = (m, cx, cy, s = 1) => { poly(m, [[cx - 0.5 * s, cy - 2 * s], [cx + 0.5 * s, cy - 2 * s], [cx + 0.5 * s, cy + 2.4 * s], [cx - 0.5 * s, cy + 2.4 * s]]); return poly(m, [[cx - 1.5 * s, cy - 0.9 * s], [cx + 1.5 * s, cy - 0.9 * s], [cx + 1.5 * s, cy + 0.1 * s], [cx - 1.5 * s, cy + 0.1 * s]]); };
// hạt tròn nhỏ: viền sẫm + sáng góc trên trái (tô thẳng, không tô khối vì quá nhỏ)
function bead(cv, x, y, r, c, rim = true) {
  if (rim) ink(cv, ellipse(mask(), x, y, r + 0.45, r + 0.45), c, 1);
  ink(cv, ellipse(mask(), x, y, r, r), c, litAt(x, y));
}
// mảnh nhỏ tô thẳng có viền: m = mặt nạ, viền 1 sắc sẫm
function gemM(cv, m, c, cx, cy) {
  const o = mask(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y * W + x]) for (const [a, b] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) if (a >= 0 && b >= 0 && a < W && b < H) o[b * W + a] = 1;
  ink(cv, o, c, 0); ink(cv, m, c, litAt(cx, cy));
}
// dây mảnh theo đường cong 3 điểm, chấm sáng/tối xen kẽ như mắt xích
const chain = (cv, pts, c, r = 0.45, alt = true) => ink(cv, stroke(mask(), ...pts, r, r), c, alt ? (x, y) => ((x + y) % 2 ? 4 : 2) : 3);
const beadsAlong = (cv, pts, c, n, r, t0 = 0, t1 = 1) => { for (let k = 0; k <= n; k++) { const [x, y] = bez(pts, t0 + ((t1 - t0) * k) / n); bead(cv, x, y, r, c); } };
// dây chuyền: vòng từ hai bên cổ xuống điểm thấp nhất y
const NECK = (y, w = 4.6, top = 48.6) => [[36 - w, top], [36, 2 * y - top], [36 + w, top]];
// hai bên tai
const EARS = [[20.5, -1], [51.5, 1]];
const each = (fn) => EARS.forEach(([x, s]) => fn(x, s));
// mặt nạ soi gương cho món đeo một bên tay trái, dùng cho cả tay phải
const RH = (m) => flipX(m);
// pha màu: lấy màu đang thấy ở điểm ảnh rồi phủ một lớp màu khác (tròng kính màu)
function curRGB(cv, i) {
  const o = cv.owner[i]; let c = o >= 0 ? cv.pieces[o].ramp[cv.tone[i]] : null; const f = cv.fixed.get(i);
  if (f) c = c && f[1] < 1 ? c.map((v, k) => Math.round(v + (f[0][k] - v) * f[1])) : f[0];
  return c;
}
function glaze(cv, m, hex, a, tone = 3) {
  const t = ramp(hex)[tone];
  for (let i = 0; i < m.length; i++) if (m[i]) { const c = curRGB(cv, i); if (!c) continue; cv.fixed.set(i, [c.map((v, k) => Math.round(v + (t[k] - v) * a)), 1]); }
}
// tròng kính tối có vệt sáng chéo
function darkLens(cv, m, hex, a = 0.88) {
  glaze(cv, m, hex, a, 1);
  const sh = area((x, y) => { const u = x + y * 0.9; return ((u % 12) + 12) % 12 < 1.1; });
  glaze(cv, and(m, sh), "#ffffff", 0.45);
}
// gọng kính: hai mắt kính + cầu mũi + càng kính ra hai bên
function frames(lens, t, { bridgeY = 31.5, temple = 30.8 } = {}) {
  const L = lens(27.4), R = lens(44.6), inner = (m) => { const n = mask(); for (let y = 0; y < H; y++) for (let x = 1; x < W - 1; x++) if (m[y * W + x] && m[y * W + x - 1] && m[y * W + x + 1] && get(m, x, y - 1) && get(m, x, y + 1)) n[y * W + x] = 1; return n; };
  const fill = union(L, R);
  const rim = fill.slice(); let core = fill;
  for (let k = 0; k < t; k++) core = inner(core);
  minus(rim, core);
  poly(rim, [[32.3, bridgeY - 0.5], [39.7, bridgeY - 0.5], [39.7, bridgeY + 0.5], [32.3, bridgeY + 0.5]]);
  poly(rim, [[19.8, temple - 0.5], [22.8, temple - 0.5], [22.8, temple + 0.5], [19.8, temple + 0.5]]); poly(rim, [[49.2, temple - 0.5], [52.2, temple - 0.5], [52.2, temple + 0.5], [49.2, temple + 0.5]]);
  return { rim, lens: core };
}
const rrect = (cx, cy, w, h, r) => { const m = poly(mask(), [[cx - w + r, cy - h], [cx + w - r, cy - h], [cx + w, cy - h + r], [cx + w, cy + h - r], [cx + w - r, cy + h], [cx - w + r, cy + h], [cx - w, cy + h - r], [cx - w, cy - h + r]]); return m; };
// mắt mèo: viền dưới tròn, góc ngoài vểnh lên
const catLens = (cx) => { const s = cx < 36 ? -1 : 1; return poly(mask(), [[cx - 6 * s, 31], [cx + 1.5 * s, 30.4], [cx + 5.8 * s, 29], [cx + 7.6 * s, 27.6], [cx + 6.8 * s, 31], [cx + 5.6 * s, 34.4], [cx + 3 * s, 38], [cx - 2 * s, 38.8], [cx - 5.6 * s, 36.8], [cx - 6.4 * s, 33.4]]); };
// túi: thân túi tô khối, nắp, quai
const strap = (cv, pts, c, r = 0.7) => ink(cv, stroke(mask(), ...pts, r, r), c, (x, y) => ((x + y) % 4 ? 2 : 1));
// dải mép trong của mặt nạ, dày k điểm ảnh màn hình (viền màu khác)
function edgeBand(m, k = 1) {
  const o = mask();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y * W + x]) {
    let e = false; for (let dy = -k; dy <= k && !e; dy++) for (let dx = -k; dx <= k; dx++) if (!get(m, x + dx, y + dy)) { e = true; break; }
    if (e) o[y * W + x] = 1;
  }
  return o;
}
// nơ ngang nhỏ (nơ cổ, nơ túi): s = độ to (1 ≈ rộng 10)
function bowTieM(cx, cy, s = 1, tails = 0) {
  const m = poly(mask(), [[cx, cy], [cx - 5 * s, cy - 2.6 * s], [cx - 5.4 * s, cy + 0.2 * s], [cx - 4.6 * s, cy + 2.8 * s]]);
  poly(m, [[cx, cy], [cx + 5 * s, cy - 2.6 * s], [cx + 5.4 * s, cy + 0.2 * s], [cx + 4.6 * s, cy + 2.8 * s]]);
  if (tails) { poly(m, [[cx - 0.6, cy + 0.6], [cx - 2.8 * s, cy + tails], [cx - 0.8 * s, cy + tails - 1]]); poly(m, [[cx + 0.6, cy + 0.6], [cx + 2.8 * s, cy + tails + 0.4], [cx + 0.8 * s, cy + tails - 0.6]]); }
  return m;
}
function drawBowTie(cv, c, cx, cy, s = 1, tails = 0, grp = "nbow") {
  paint(cv, bowTieM(cx, cy, s, tails), c, { R: 2 * s, group: grp, lines: [[cx - 3 * s, cy - 1, 2], [cx - 2 * s, cy, 2], [cx + 3 * s, cy - 1, 2], [cx + 2 * s, cy, 2]] });
  paint(cv, ellipse(mask(), cx, cy, 1.3 * s, 1.3 * s), c, { R: 1, group: grp + "K", bias: 0.1 });
}
function flower(cv, c, c2, cx, cy, r = 2.4, grp = "fl", n = 5) {
  const m = mask();
  for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (k * 2 * Math.PI) / n; ellipse(m, cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, r * 0.55, r * 0.55); }
  paint(cv, m, c, { R: r * 0.6, group: grp });
  ink(cv, ellipse(mask(), cx, cy, r * 0.32 + 0.3, r * 0.32 + 0.3), c2, 4);
}
// vòng quanh cổ tay trái (cổ tay ở y≈86, vòng hơi xiên theo tay)
const WRIST = [21, 87];
const cuffM = (y = WRIST[1], h = 1.2, rx = 3.6) => poly(mask(), [[WRIST[0] - rx, y - h / 2 + 0.4], [WRIST[0] + rx, y - h / 2 - 0.4], [WRIST[0] + rx, y + h / 2 - 0.4], [WRIST[0] - rx, y + h / 2 + 0.4]]);
const wristPts = (y = WRIST[1], rx = 3.4) => [[WRIST[0] - rx, y + 0.5], [WRIST[0], y + 1.1], [WRIST[0] + rx, y - 0.4]];
// nhẫn trên ngón tay: dải ngang qua mu bàn tay trái
const RING_Y = 92;
const bandM = (y = RING_Y, x0 = 19, x1 = 23.4, h = 0.9) => poly(mask(), [[x0, y], [x1, y - 0.4], [x1, y - 0.4 + h], [x0, y + h]]);
// găng tay: bàn tay hai bên (+ cẳng tay khi găng dài)
const handM = (grow = 0.4) => union(ellipse(mask(), HAND[0], HAND[1], 3.3 + grow, 3.8 + grow), RH(ellipse(mask(), HAND[0], HAND[1], 3.3 + grow, 3.8 + grow)));
const foreArm = (t0 = 0.5, r = 3.1) => { const pts = []; const [a, b, e] = ARM; const P = (t) => bez([a, b, e], t); const m = stroke(mask(), P(t0), P((t0 + 1) / 2), e, r, r - 0.3); return union(m, RH(m)); };

export const earrings = {
  stud: { name: "Stud earrings", colors: ["#ffd36b"], tags: tag("common", ["casual", "office", "elegant"], ["interview", "school", "date"]), draw(cv, [c]) {
    each((x) => bead(cv, x, 39, 1.1, c));
  } },
  pearlStud: { name: "Pearl studs", colors: ["#f6f0e6"], tags: tag("common", ["elegant", "office", "vintage"], ["interview", "wedding", "date"]), draw(cv, [c]) {
    each((x) => bead(cv, x, 39.2, 1.5, c));
  } },
  gemStud: { name: "Gem studs", colors: ["#5aa8e8"], tags: tag("common", ["elegant", "y2k"], ["party", "date"]), draw(cv, [c]) {
    each((x) => gemM(cv, diamond(mask(), x, 39.2, 1.5, 1.8), c, x, 39.2));
  } },
  drop: { name: "Drop earrings", colors: ["#ffd36b", "#e0485e"], tags: tag("common", ["elegant", "vintage"], ["date", "party", "wedding"]), draw(cv, [c, c2]) {
    each((x) => {
      bead(cv, x, 38.6, 0.9, c);
      ink(cv, stroke(mask(), [x, 39.4], [x, 40.4], [x, 41.4], 0.35, 0.35), c, 3);
      const d = ellipse(mask(), x, 43.4, 1.3, 1.6); poly(d, [[x - 1, 42.8], [x + 1, 42.8], [x, 41.2]]);
      gemM(cv, d, c2, x, 43);
    });
  } },
  dangle: { name: "Dangle earrings", colors: ["#ffd36b", "#9ad8e8"], tags: tag("common", ["boho", "elegant"], ["party", "beach", "concert"]), draw(cv, [c, c2]) {
    each((x) => {
      bead(cv, x, 38.6, 0.9, c);
      ink(cv, stroke(mask(), [x, 39.4], [x, 42], [x, 45.6], 0.35, 0.35), c, (xx, yy) => (yy % 2 ? 4 : 2));
      bead(cv, x, 42.2, 0.8, c2);
      gemM(cv, diamond(mask(), x, 46.6, 1.2, 1.7), c2, x, 46.6);
    });
  } },
  hoop: { name: "Hoop earrings", colors: ["#ffd36b"], tags: tag("common", ["street", "boho", "y2k"], ["party", "concert", "beach"]), draw(cv, [c]) {
    // vẽ to hơn thật để nhìn rõ trên người cao 134 điểm ảnh
    for (const x of [20.5, 51.5]) {
      ink(cv, ring(x, 41, 2.8, 3.2, 1.1), c, litTone(x, 41));
      ink(cv, ellipse(mask(), x, 37.2, 0.9, 0.9), c, 4);
    }
  } },
  heartE: { name: "Heart earrings", colors: ["#ffd36b", "#e0485e"], tags: tag("common", ["cute", "y2k"], ["date", "party"]), draw(cv, [c, c2]) {
    each((x) => {
      bead(cv, x, 38.6, 0.8, c);
      ink(cv, stroke(mask(), [x, 39.3], [x, 40.2], [x, 41], 0.35, 0.35), c, 3);
      gemM(cv, heart(mask(), x, 42.6, 0.85), c2, x, 42.4);
    });
  } },
  starE: { name: "Star earrings", colors: ["#ffd36b"], tags: tag("common", ["cute", "y2k", "fantasy"], ["concert", "party"]), draw(cv, [c]) {
    each((x) => {
      bead(cv, x, 38.6, 0.8, c);
      ink(cv, stroke(mask(), [x, 39.3], [x, 40.2], [x, 41], 0.35, 0.35), c, 3);
      gemM(cv, star(mask(), x, 43, 2.3, 1), c, x, 43);
    });
  } },
  crossE: { name: "Cross earrings", colors: ["#ffd36b"], tags: tag("common", ["street", "vintage", "gothic"], ["concert", "halloween"]), draw(cv, [c]) {
    each((x) => {
      bead(cv, x, 38.6, 0.8, c);
      gemM(cv, cross(mask(), x, 42.6, 0.95), c, x, 42.4);
    });
  } },
  chainE: { name: "Chain earrings", colors: ["#e2e4ea"], tags: tag("common", ["street", "y2k"], ["concert", "party"]), draw(cv, [c]) {
    each((x, s) => {
      bead(cv, x, 38.6, 0.9, c);
      chain(cv, [[x, 39.4], [x - 0.3 * s, 42], [x - 0.4 * s, 44.6]], c, 0.4);
      chain(cv, [[x, 39.4], [x + 0.8 * s, 43], [x + 1.2 * s, 47]], c, 0.4);
      bead(cv, x - 0.4 * s, 45, 0.6, c, false); bead(cv, x + 1.2 * s, 47.4, 0.6, c, false);
    });
  } },
  cuff: { name: "Ear cuff", colors: ["#ffd36b"], tags: tag("common", ["street", "y2k"], ["concert", "party"]), draw(cv, [c]) {
    // ôm vành tai trên (tai nằm dưới tóc, nên cuff nằm trên lọn tóc mai)
    each((x, s) => {
      const m = minus(ellipse(mask(), x - 0.3 * s, 34.5, 1.9, 2.4), ellipse(mask(), x + 0.4 * s, 34.5, 1.1, 1.6));
      gemM(cv, m, c, x, 34.5);
      bead(cv, x, 39, 0.8, c);
    });
  } },
  climber: { name: "Ear climbers", colors: ["#ffd36b", "#f490b0"], tags: tag("rare", ["elegant", "y2k"], ["party", "wedding"]), draw(cv, [c, c2]) {
    // hàng đá bò dọc vành tai từ dái tai lên
    each((x, s) => {
      ink(cv, stroke(mask(), [x, 40], [x - 1 * s, 38], [x - 0.9 * s, 35.6], 0.4, 0.4), c, 3);
      [[x, 40, 1.1], [x - 0.8 * s, 38.2, 0.85], [x - 0.95 * s, 36.4, 0.7]].forEach(([a, b, r]) => bead(cv, a, b, r, c2));
    });
  } },
  mismatched: { name: "Mismatched earrings", colors: ["#ffd36b", "#9ab4f0"], tags: tag("rare", ["cute", "y2k", "street"], ["concert", "party"]), draw(cv, [c, c2]) {
    // bên trái ngôi sao, bên phải mặt trăng
    const [[xl], [xr]] = EARS;
    bead(cv, xl, 38.6, 0.8, c); ink(cv, stroke(mask(), [xl, 39.3], [xl, 40.2], [xl, 41], 0.35, 0.35), c, 3);
    gemM(cv, star(mask(), xl, 43, 2.3, 1), c, xl, 43);
    bead(cv, xr, 38.6, 0.8, c); ink(cv, stroke(mask(), [xr, 39.3], [xr, 40.2], [xr, 41], 0.35, 0.35), c, 3);
    gemM(cv, crescent(xr, 43.2, 2), c2, xr, 43);
  } },
  tassel: { name: "Tassel earrings", colors: ["#ffd36b", "#e0485e"], tags: tag("common", ["boho", "vintage"], ["beach", "party", "holiday"]), draw(cv, [c, c2]) {
    each((x) => {
      bead(cv, x, 38.6, 0.8, c);
      gemM(cv, rrect(x, 40.8, 0.9, 0.9, 0.3), c, x, 40.8);
      const t = poly(mask(), [[x - 0.9, 41.6], [x + 0.9, 41.6], [x + 1.7, 47.6], [x - 1.7, 47.6]]);
      ink(cv, t, c2, (xx, yy) => (xx % 2 ? 2 : 4));
      ink(cv, minus(poly(mask(), [[x - 2.1, 41.2], [x + 2.1, 41.2], [x + 2.1, 48], [x - 2.1, 48]]), t), c2, 0);
      ink(cv, t, c2, (xx, yy) => (xx % 2 ? 2 : 4));
    });
  } },
};

export const necklace = {
  chokerPlain: { name: "Plain choker", colors: ["#2a2430"], tags: tag("common", ["street", "y2k", "casual", "gothic"], ["concert", "party"]), draw(cv, [c]) {
    paint(cv, stroke(mask(), [32.4, 48.4], [36, 50.2], [39.6, 48.4], 1.15, 1.15), c, { R: 1, group: "choker", lines: [[34, 48, 4], [35, 48, 4]] });
  } },
  chokerCharm: { name: "Charm choker", colors: ["#b8324a", "#ffd36b"], tags: tag("common", ["cute", "y2k"], ["date", "party"]), draw(cv, [c, c2]) {
    paint(cv, stroke(mask(), [32.4, 48.4], [36, 50.2], [39.6, 48.4], 1.05, 1.05), c, { R: 1, group: "choker" });
    bead(cv, 36, 50.8, 0.5, c2, false);
    gemM(cv, heart(mask(), 36, 52.8, 0.9), c2, 36, 52.6);
  } },
  ribbonChoker: { name: "Ribbon choker", colors: ["#e0485e"], tags: tag("common", ["cute", "vintage"], ["date", "school", "party"]), draw(cv, [c]) {
    paint(cv, stroke(mask(), [32.4, 48.2], [36, 50], [39.6, 48.2], 1, 1), c, { R: 1, group: "choker" });
    drawBowTie(cv, c, 36, 50.2, 0.62, 5.2, "chokerBow");
  } },
  laceChoker: { name: "Lace choker", colors: ["#f6f0e6"], tags: tag("common", ["vintage", "elegant", "cute"], ["wedding", "date"]), draw(cv, [c]) {
    const pts = [[32.4, 48.2], [36, 50], [39.6, 48.2]];
    paint(cv, stroke(mask(), ...pts, 1, 1), c, { R: 1, group: "choker" });
    for (let k = 0; k <= 6; k++) { const [x, y] = bez(pts, k / 6); ink(cv, ellipse(mask(), x, y + 1.1, 0.7, 0.7), c, k % 2 ? 2 : 4); }
    bead(cv, 36, 51.4, 0.8, c);
  } },
  pendant: { name: "Pendant necklace", colors: ["#ffd36b", "#5aa8e8"], tags: tag("common", ["elegant", "casual"], ["date", "interview"]), draw(cv, [c, c2]) {
    chain(cv, NECK(55.4), c);
    bead(cv, 36, 55.8, 0.5, c, false);
    gemM(cv, ellipse(mask(), 36, 58.2, 1.6, 2), c2, 36, 58);
  } },
  coin: { name: "Coin necklace", colors: ["#ffd36b"], tags: tag("common", ["boho", "vintage"], ["beach", "travel"]), draw(cv, [c]) {
    chain(cv, NECK(55.6), c);
    const m = ellipse(mask(), 36, 58.4, 2.4, 2.4);
    gemM(cv, m, c, 36, 58.4);
    ink(cv, ring(36, 58.4, 1.5, 1.5, 0.6), c, 2);
  } },
  heart: { name: "Heart necklace", colors: ["#f4f1ec", "#e0485e"], tags: tag("common", ["cute", "elegant"], ["date", "party"]), draw(cv, [c, c2]) {
    const chainM = stroke(mask(), [30.5, 50.5], [36, 63], [41.5, 50.5], 0.5, 0.5);
    ink(cv, chainM, c, (x, y) => ((x + y) % 2 ? 4 : 2));
    const h = ellipse(mask(), 34.9, 58.6, 1.7, 1.7); ellipse(h, 37.1, 58.6, 1.7, 1.7); poly(h, [[33.2, 59.2], [38.8, 59.2], [36, 62.6]]);
    paint(cv, h, c2, { R: 1.5, group: "pendant", lines: [[35, 58, 5]] });
  } },
  starN: { name: "Star necklace", colors: ["#ffd36b"], tags: tag("common", ["cute", "y2k", "fantasy"], ["concert", "party", "holiday"]), draw(cv, [c]) {
    chain(cv, NECK(55.4), c);
    gemM(cv, star(mask(), 36, 58.4, 3, 1.3), c, 36, 58.4);
  } },
  moon: { name: "Moon necklace", colors: ["#e2e4ea"], tags: tag("common", ["fantasy", "boho"], ["date", "halloween"]), draw(cv, [c]) {
    chain(cv, NECK(55.4), c);
    gemM(cv, crescent(35.6, 58.4, 2.5), c, 36, 58.4);
  } },
  layered: { name: "Layered necklace", colors: ["#ffd36b", "#f6f0e6"], tags: tag("rare", ["boho", "street", "elegant"], ["party", "beach", "concert"]), draw(cv, [c, c2]) {
    chain(cv, NECK(51.6, 4), c, 0.4);
    beadsAlong(cv, NECK(55, 4.8), c2, 9, 0.55, 0.05, 0.95);
    chain(cv, NECK(58.6, 5.4), c, 0.4);
    gemM(cv, diamond(mask(), 36, 60.4, 1.1, 1.5), c, 36, 60.4);
  } },
  rosary: { name: "Rosary necklace", colors: ["#7a3a4a", "#ffd36b"], tags: tag("rare", ["vintage", "street", "gothic"], ["halloween", "concert"]), draw(cv, [c, c2]) {
    beadsAlong(cv, NECK(56, 5), c, 11, 0.55, 0.02, 0.98);
    ink(cv, stroke(mask(), [36, 56.4], [36, 57.2], [36, 58], 0.35, 0.35), c2, 3);
    gemM(cv, cross(mask(), 36, 60.2, 1), c2, 36, 60);
  } },
  chainN: { name: "Chain necklace", colors: ["#ffd36b"], tags: tag("common", ["street", "y2k"], ["concert", "party"]), draw(cv, [c]) {
    // mắt xích to: từng khoen bầu dục xen nằm/đứng
    const pts = NECK(53.2, 4.8);
    for (let k = 0; k <= 8; k++) { const [x, y] = bez(pts, 0.04 + (0.92 * k) / 8); ink(cv, k % 2 ? ring(x, y, 0.9, 1.25, 0.55) : ring(x, y, 1.25, 0.9, 0.55), c, k % 2 ? 2 : 4); }
  } },
  pearl: { name: "Pearl necklace", colors: ["#f6f0e6"], tags: tag("common", ["elegant", "vintage", "office"], ["wedding", "interview", "party"]), draw(cv, [c]) {
    beadsAlong(cv, NECK(54.2, 5), c, 10, 0.75, 0.02, 0.98);
  } },
  lariat: { name: "Lariat necklace", colors: ["#ffd36b", "#e0485e"], tags: tag("rare", ["elegant", "boho"], ["date", "party"]), draw(cv, [c, c2]) {
    // vòng chữ Y: dây thả thẳng xuống giữa ngực, đầu dây có hạt
    chain(cv, NECK(53, 4.6), c);
    bead(cv, 36, 53.2, 0.7, c2);
    ink(cv, stroke(mask(), [36, 54], [36, 58], [36, 62], 0.4, 0.4), c, (x, y) => (y % 2 ? 4 : 2));
    gemM(cv, diamond(mask(), 36, 63.4, 1, 1.5), c2, 36, 63.4);
  } },
};

export const bracelet = {
  thin: { name: "Thin bracelet", colors: ["#ffd36b"], tags: tag("common", ["casual", "elegant", "office"], ["interview", "date"]), draw(cv, [c]) {
    ink(cv, stroke(mask(), ...wristPts(), 0.55, 0.55), c, (x, y) => (x % 3 ? 4 : 2));
  } },
  chainB: { name: "Chain bracelet", colors: ["#ffd36b"], tags: tag("common", ["street", "y2k"], ["concert", "party"]), draw(cv, [c]) {
    const pts = wristPts();
    for (let k = 0; k <= 5; k++) { const [x, y] = bez(pts, k / 5); ink(cv, k % 2 ? ring(x, y, 0.8, 1.1, 0.5) : ring(x, y, 1.1, 0.8, 0.5), c, k % 2 ? 2 : 4); }
  } },
  charm: { name: "Charm bracelet", colors: ["#e2e4ea", "#e0485e"], tags: tag("common", ["cute", "y2k"], ["date", "school"]), draw(cv, [c, c2]) {
    chain(cv, wristPts(), c, 0.45);
    gemM(cv, heart(mask(), 19.4, 89.6, 0.6), c2, 19.4, 89.4);
    gemM(cv, star(mask(), 22.6, 89.2, 1.4, 0.6), "#ffd36b", 22.6, 89.2);
  } },
  beaded: { name: "Beaded bracelet", colors: ["#e88ab0", "#9ab4f0"], tags: tag("common", ["cute", "boho", "casual"], ["beach", "picnic", "school"]), draw(cv, [c, c2]) {
    const pts = wristPts(87, 3.6);
    for (let k = 0; k <= 4; k++) { const [x, y] = bez(pts, k / 4); bead(cv, x, y, 0.75, k % 2 ? c2 : c); }
  } },
  pearlB: { name: "Pearl bracelet", colors: ["#f6f0e6"], tags: tag("common", ["elegant", "vintage"], ["wedding", "date", "interview"]), draw(cv, [c]) {
    beadsAlong(cv, wristPts(87, 3.6), c, 4, 0.75);
  } },
  leather: { name: "Leather bracelet", colors: ["#6a4030", "#e2e4ea"], tags: tag("common", ["street", "casual"], ["concert", "travel"]), draw(cv, [c, c2]) {
    paint(cv, cuffM(87, 2.2, 3.8), c, { R: 1, group: "cuffB", lines: [[18, 87, 2], [20, 87, 2], [22, 86, 2], [24, 86, 2]] });
    ink(cv, ellipse(mask(), 21, 86.8, 0.6, 0.6), c2, 4);
  } },
  ribbonB: { name: "Ribbon bracelet", colors: ["#e0485e"], tags: tag("common", ["cute", "vintage"], ["date", "party"]), draw(cv, [c]) {
    paint(cv, cuffM(87, 1.3, 3.7), c, { R: 1, group: "cuffB" });
    drawBowTie(cv, c, 21, 87, 0.45, 4, "wbow");
  } },
  floral: { name: "Floral bracelet", colors: ["#f2a0b8", "#ffd36b"], tags: tag("common", ["boho", "cute"], ["wedding", "picnic", "beach"]), draw(cv, [c, c2]) {
    ink(cv, stroke(mask(), ...wristPts(), 0.5, 0.5), "#6fae5a", 2);
    flower(cv, c, c2, 19.2, 87.6, 1.6, "fw1"); flower(cv, "#f6f0e6", c2, 22.2, 87.1, 1.4, "fw2"); flower(cv, c, c2, 24.6, 86.2, 1.2, "fw3");
  } },
  bangle: { name: "Bangle", colors: ["#ffd36b"], tags: tag("common", ["boho", "elegant"], ["beach", "party"]), draw(cv, [c]) {
    const m = ring(HAND[0], HAND[1] - 3.4, 4, 1.8, 1.3);
    ink(cv, m, c, (x, y) => (y + 0.5 < HAND[1] - 3.4 ? 4 : x < HAND[0] ? 3 : 2));
  } },
  ringSimple: { name: "Simple ring", colors: ["#ffd36b"], tags: tag("common", ["casual", "elegant"], ["date", "interview"]), draw(cv, [c]) {
    ink(cv, bandM(RING_Y, 18.8, 23.6, 1.3), c, (x, y) => (x % 2 ? 5 : 3));
  } },
  gemRing: { name: "Gem ring", colors: ["#ffd36b", "#5aa8e8"], tags: tag("rare", ["elegant"], ["wedding", "party"]), draw(cv, [c, c2]) {
    ink(cv, bandM(), c, 3);
    gemM(cv, diamond(mask(), 21.2, 91.4, 1.3, 1.3), c2, 21.2, 91.4);
  } },
  heartRing: { name: "Heart ring", colors: ["#e2e4ea", "#e0485e"], tags: tag("common", ["cute", "y2k"], ["date"]), draw(cv, [c, c2]) {
    ink(cv, bandM(), c, 3);
    gemM(cv, heart(mask(), 21.2, 91.6, 0.62), c2, 21.2, 91.4);
  } },
  stacked: { name: "Stacked rings", colors: ["#ffd36b", "#e2e4ea"], tags: tag("common", ["street", "boho", "y2k"], ["concert", "party"]), draw(cv, [c, c2]) {
    ink(cv, bandM(91, 18.8, 23.6, 0.8), c, 4);
    ink(cv, bandM(92.3, 18.8, 23.6, 0.8), c2, 4);
    ink(cv, bandM(93.6, 19, 23.4, 0.8), c, 3);
    bead(cv, 22.4, 92.4, 0.55, "#e0485e", false);
  } },
  statement: { name: "Statement ring", colors: ["#ffd36b", "#a05ad8"], tags: tag("super", ["elegant", "fantasy"], ["party", "wedding"]), draw(cv, [c, c2]) {
    ink(cv, bandM(92.4), c, 3);
    gemM(cv, ellipse(mask(), 21.2, 91.4, 2, 1.7), c, 21.2, 91.4);
    gemM(cv, ellipse(mask(), 21.2, 91.3, 1.25, 1), c2, 21.2, 91.2);
  } },
};

export const glasses = {
  round: { name: "Round glasses", colors: ["#3a2b2b"], tags: tag("common", ["vintage", "office"], ["interview", "school"]), draw(cv, [c]) {
    const m = union(ring(27.4, 33, 6.6, 5.4, 1), ring(44.6, 33, 6.6, 5.4, 1));
    poly(m, [[32, 31], [40, 31], [40, 32], [32, 32]]);
    poly(m, [[20, 30.5], [22.6, 30.5], [22.6, 31.5], [20, 31.5]]); poly(m, [[49.4, 30.5], [52, 30.5], [52, 31.5], [49.4, 31.5]]);
    ink(cv, m, c, 1);
  } },
  square: { name: "Square glasses", colors: ["#3a2b2b"], tags: tag("common", ["office", "casual"], ["interview", "school"]), draw(cv, [c]) {
    ink(cv, frames((x) => rrect(x, 33.4, 6.6, 4.8, 1.2), 1).rim, c, 1);
  } },
  oval: { name: "Oval glasses", colors: ["#8a5a3c"], tags: tag("common", ["vintage", "office"], ["school", "interview"]), draw(cv, [c]) {
    ink(cv, frames((x) => ellipse(mask(), x, 33.6, 6.8, 4.4), 1).rim, c, 1);
  } },
  thick: { name: "Thick-frame glasses", colors: ["#2a2430"], tags: tag("common", ["street", "office"], ["school", "concert"]), draw(cv, [c]) {
    const f = frames((x) => rrect(x, 33.4, 6.8, 5, 1.8), 2);
    ink(cv, f.rim, c, (x, y) => (y < XF.fwd(0, 30.4)[1] ? 3 : 1));
  } },
  thin: { name: "Thin-frame glasses", colors: ["#c9a24a"], tags: tag("common", ["elegant", "vintage"], ["interview", "date"]), draw(cv, [c]) {
    ink(cv, frames((x) => ellipse(mask(), x, 33.6, 6.5, 5), 1).rim, c, 2);
  } },
  halfRim: { name: "Half-rim glasses", colors: ["#3a2b2b"], tags: tag("common", ["office", "elegant"], ["interview", "school"]), draw(cv, [c]) {
    // chỉ có gọng trên, nửa dưới không gọng: viền dưới chỉ là nét mờ
    const f = frames((x) => rrect(x, 33.4, 6.6, 4.6, 1.6), 1), top = area((x, y) => y < 32.8);
    ink(cv, and(f.rim, top), c, 1);
    glaze(cv, minus(f.rim.slice(), top), "#c8d4e0", 0.35);
  } },
  catEye: { name: "Cat-eye glasses", colors: ["#2a2430"], overHair: true, tags: tag("common", ["vintage", "elegant"], ["date", "party"]), draw(cv, [c]) {
    const f = frames(catLens, 1, { temple: 30 });
    ink(cv, union(f.rim, and(frames(catLens, 2, { temple: 30 }).rim, area((x, y) => y < 31.4))), c, 1);
  } },
  redFrame: { name: "Red-frame glasses", colors: ["#d83040"], tags: tag("common", ["cute", "y2k"], ["school", "date"]), draw(cv, [c]) {
    ink(cv, frames((x) => rrect(x, 33.4, 6.7, 4.8, 1.8), 1).rim, c, (x, y) => (y < XF.fwd(0, 30.6)[1] ? 4 : 2));
  } },
  blueLight: { name: "Blue-light glasses", colors: ["#9ab4c8", "#a8d8ff"], tags: tag("common", ["office", "casual"], ["school", "interview"]), draw(cv, [c, c2]) {
    const f = frames((x) => rrect(x, 33.4, 6.6, 4.8, 2), 1);
    glaze(cv, f.lens, c2, 0.28);
    ink(cv, f.rim, c, 2);
  } },
  sunClassic: { name: "Classic sunglasses", colors: ["#1e1a22"], tags: tag("common", ["street", "casual", "y2k"], ["beach", "travel", "concert"]), draw(cv, [c]) {
    const lens = (x) => poly(mask(), [[x - 7, 30.2], [x + 7, 30.2], [x + 6.4, 35.4], [x + 3.4, 38], [x - 3.4, 38], [x - 6.4, 35.4]]);
    const f = frames(lens, 1, { bridgeY: 31 });
    darkLens(cv, f.lens, c, 0.9);
    ink(cv, f.rim, c, 1);
  } },
  sunRound: { name: "Round sunglasses", colors: ["#1e1a22", "#c9a24a"], tags: tag("common", ["vintage", "boho"], ["beach", "concert"]), draw(cv, [c, c2]) {
    const f = frames((x) => ellipse(mask(), x, 33.8, 6.2, 5.2), 1);
    darkLens(cv, f.lens, c, 0.92);
    ink(cv, f.rim, c2, 2);
  } },
  sunCat: { name: "Cat-eye sunglasses", colors: ["#2a1a22", "#c8475a"], overHair: true, tags: tag("rare", ["elegant", "vintage", "y2k"], ["beach", "party", "travel"]), draw(cv, [c, c2]) {
    const f = frames(catLens, 1, { temple: 30 });
    darkLens(cv, f.lens, c2, 0.75);
    ink(cv, f.rim, c, 1);
  } },
  goggles: { name: "Aviator goggles", colors: ["#7a5236", "#c9a24a", "#9ad0e8"], overHair: true, tags: tag("rare", ["vintage", "fantasy", "street"], ["travel", "halloween"]),
    draw(cv, [c, c2, c3], ctx) {
      // đội trên trán, trên tóc mái: dây da vòng qua đầu, hai mắt kính tròn viền đồng
      const strapM = ctx.hairMask ? clipMask(stroke(mask(), [20, 21], [36, 13], [52, 21], 1.3, 1.3), (x, y, X, Y) => get(ctx.hairMask, X, Y)) : stroke(mask(), [20, 21], [36, 13], [52, 21], 1.3, 1.3);
      paint(cv, strapM, c, { R: 1, group: "gogS" });
      for (const x of [29.6, 42.4]) {
        paint(cv, ellipse(mask(), x, 16.6, 4.4, 4), c2, { R: 2, group: "gogR" + x });
        const l = ellipse(mask(), x, 16.6, 2.9, 2.6);
        paint(cv, l, c3, { R: 2.5, group: "gogL" + x, bias: -0.05 });
        ink(cv, ellipse(mask(), x - 1.1, 15.6, 0.7, 0.6), c3, 5);
      }
      paint(cv, poly(mask(), [[33.6, 15.8], [38.4, 15.8], [38.4, 17.4], [33.6, 17.4]]), c, { R: 1, group: "gogB" });
    } },
  monocle: { name: "Monocle", colors: ["#c9a24a"], tags: tag("rare", ["vintage", "fantasy"], ["party", "halloween"]), draw(cv, [c]) {
    // một mắt kính bên phải, xích thả xuống má
    const m = ring(44.6, 34, 5.8, 5.4, 1);
    glaze(cv, ellipse(mask(), 44.6, 34, 4.8, 4.4), "#e8f4ff", 0.18);
    ink(cv, m, c, (x, y) => (x + y < XF.fwd(44.6, 34.2)[0] + XF.fwd(44.6, 34.2)[1] ? 4 : 2));
    chain(cv, [[49.8, 37], [52.4, 41.4], [51, 47.4]], c, 0.4);
  } },
};

export const bag = {
  tote: { name: "Tote bag", colors: ["#f2e4cf", "#e88aa0"], tags: tag("common", ["casual", "office"], ["school", "picnic", "travel"]), draw(cv, [c, c2]) {
    // quai đeo vai phải, túi rộng thả bên hông
    strap(cv, [[42, 50], [44.5, 62], [45.2, 75], 0.75], c2);
    strap(cv, [[44.6, 50.6], [50, 62], [53, 75], 0.75], c2);
    const body = poly(mask(), [[43.4, 74.4], [55.6, 74.4], [57.4, 92], [42, 92]]);
    paint(cv, body, c, { R: 3, group: "bag", lines: [[44, 77, 2], [45, 77, 2], [53, 77, 2], [54, 77, 2]] });
    tint(cv, and(body, area((x, y) => y > 85 && y < 88)), c2, "bag");
  } },
  shoulder: { name: "Shoulder bag", colors: ["#7a5a8e", "#ffd36b"], tags: tag("common", ["elegant", "office", "vintage"], ["interview", "date"]), draw(cv, [c, c2]) {
    // quai ngắn trên vai phải, túi kẹp dưới nách
    strap(cv, [[42.5, 50], [47, 53], [48.6, 62.4]], c, 0.8);
    strap(cv, [[43.6, 50.4], [52, 54], [56.4, 62.4]], c, 0.8);
    const body = poly(mask(), [[44.6, 62], [57.4, 62], [59.4, 69], [58, 75], [44, 75], [42.6, 69]]);
    paint(cv, body, c, { R: 3, group: "bag" });
    paint(cv, poly(mask(), [[44.6, 62], [57.4, 62], [58.6, 67.4], [51, 70], [43.4, 67.4]]), c, { R: 2, group: "bagflap", bias: 0.08 });
    gemM(cv, rrect(51, 69.2, 1.1, 0.9, 0.3), c2, 51, 69.2);
  } },
  crossbody: { name: "Crossbody bag", colors: ["#e86a3a", "#ffd36b"], tags: tag("common", ["casual", "street"], ["travel", "picnic", "date"]), draw(cv, [c, c2]) {
    ink(cv, stroke(mask(), [44, 51], [37, 64], [30, 78], 0.8, 0.8), c, (x, y) => ((x + y) % 3 ? 2 : 1));
    const body = poly(mask(), [[23, 78], [35, 78], [35.5, 88], [22.5, 88]]);
    paint(cv, body, c, { R: 3, group: "bag" });
    const flap = poly(mask(), [[23, 78], [35, 78], [35, 82.5], [29, 84.5], [23, 82.5]]);
    paint(cv, flap, c, { R: 2, group: "bagflap", bias: 0.08 });
    paint(cv, ellipse(mask(), 29, 84, 1.3, 1.3), c2, { R: 1, group: "buckle" });
  } },
  sling: { name: "Sling bag", colors: ["#5a6a8e", "#ffd36b"], tags: tag("common", ["street", "sporty"], ["travel", "concert", "sports"]), draw(cv, [c, c2]) {
    // túi bán nguyệt đeo chéo trước ngực, quai từ vai phải xuống hông trái
    const st = (x, y) => ((x + y) % 3 ? 2 : 1);
    ink(cv, stroke(mask(), [43, 50], [41, 54], [39.6, 57], 0.9, 0.9), c, st);
    ink(cv, stroke(mask(), [29.4, 64], [28.6, 70], [28.4, 76], 0.9, 0.9), c, st);
    const body = poly(mask(), [[27.4, 60.4], [33, 57.4], [40.6, 56.4], [42, 58.6], [39, 63.6], [32, 66.4], [27.6, 65.4]]);
    paint(cv, body, c, { R: 3, group: "bag" });
    ink(cv, stroke(mask(), [29, 61], [34.6, 58.6], [40.4, 58], 0.4, 0.4), c2, 3);
    gemM(cv, rrect(40.4, 58.2, 0.8, 0.7, 0.2), c2, 40.4, 58.2);
  } },
  satchel: { name: "Satchel bag", colors: ["#a8683e", "#ffd36b"], tags: tag("common", ["vintage", "office"], ["school", "interview", "travel"]), draw(cv, [c, c2]) {
    ink(cv, stroke(mask(), [29, 50.5], [38, 64], [44, 76], 0.9, 0.9), c, (x, y) => ((x + y) % 3 ? 2 : 1));
    const body = poly(mask(), [[40.4, 76], [56, 76], [56.4, 89], [40, 89]]);
    paint(cv, body, c, { R: 2.5, group: "bag" });
    const flap = poly(mask(), [[40.4, 76], [56, 76], [56, 83], [40.4, 83]]);
    paint(cv, flap, c, { R: 2, group: "bagflap", bias: 0.1 });
    for (const x of [44.4, 52]) { ink(cv, poly(mask(), [[x - 0.6, 80], [x + 0.6, 80], [x + 0.6, 85.5], [x - 0.6, 85.5]]), c, 1); gemM(cv, rrect(x, 84.2, 1.1, 0.9, 0.3), c2, x, 84.2); }
    strap(cv, [[45.6, 76.4], [48.2, 73], [50.8, 76.4]], c, 0.55);
  } },
  handbag: { name: "Handbag", colors: ["#3a3a6e", "#ffd36b"], tags: tag("common", ["elegant", "office"], ["interview", "party", "date"]), draw(cv, [c, c2]) {
    // cầm trên tay trái: quai cong lên bàn tay, thân túi treo dưới
    strap(cv, [[16.6, 96.4], [21, 86.6], [25.4, 96.4]], c, 0.75);
    const body = poly(mask(), [[15.6, 96], [26.4, 96], [28.6, 106.4], [13.4, 106.4]]);
    paint(cv, body, c, { R: 3, group: "bag", lines: [[16, 101, 2], [17, 101, 2], [18, 101, 2], [24, 101, 2], [25, 101, 2], [26, 101, 2]] });
    gemM(cv, rrect(21, 98.2, 1.2, 0.9, 0.3), c2, 21, 98.2);
  } },
  bowBag: { name: "Bow bag", colors: ["#f6b8c8", "#e0485e"], tags: tag("common", ["cute"], ["date", "party"]), draw(cv, [c, c2]) {
    // túi nhỏ hồng cầm tay phải, nơ to trên nắp
    const S = (pts) => pts.map(([x, y]) => [71 - x, y]);
    strap(cv, S([[17.6, 96], [21, 87], [24.4, 96]]), c2, 0.6);
    const body = poly(mask(), S([[15.4, 95.6], [26.6, 95.6], [27.6, 104.4], [14.4, 104.4]]));
    paint(cv, body, c, { R: 3, group: "bag" });
    drawBowTie(cv, c2, 50, 97.4, 0.85, 4, "bagbow");
  } },
  heartBag: { name: "Heart bag", colors: ["#f490b0", "#ffd36b"], tags: tag("rare", ["cute", "y2k"], ["date", "party"]), draw(cv, [c, c2]) {
    chain(cv, [[43.5, 50.5], [36, 66], [30.8, 77]], c2, 0.5);
    const h = heart(mask(), 28, 81.6, 3.2);
    paint(cv, h, c, { R: 3, group: "bag", lines: [[25, 79, 5], [26, 78, 5]] });
    ink(cv, heart(mask(), 28, 81.4, 1.3), c, 2);
    bead(cv, 30.6, 77.6, 0.7, c2);
  } },
  backpack: { name: "Backpack", colors: ["#3a4a6e", "#e8b04a"], tags: tag("common", ["casual", "sporty", "street"], ["school", "travel", "picnic"]),
    back(cv, [c, c2]) {
      const body = poly(mask(), [[22, 48], [50, 48], [53, 56], [54, 84], [18, 84], [19, 56]]);
      paint(cv, body, c, { R: 5, group: "pack", bias: -0.1 });
      paint(cv, stroke(mask(), [31, 48.6], [36, 44.4], [41, 48.6], 0.9, 0.9), c, { R: 1, group: "packH" });
    },
    draw(cv, [c, c2]) {
      const s = stroke(mask(), [30.4, 50], [29.6, 60], [30.6, 74], 1.1, 1.1);
      paint(cv, union(s, flipX(s)), c, { R: 1.2, group: "packS" });
      for (const x of [30, 42]) gemM(cv, rrect(x, 66, 1.1, 0.8, 0.3), c2, x, 66);
    } },
  miniBackpack: { name: "Mini backpack", colors: ["#f6b8c8", "#e0485e"], tags: tag("common", ["cute", "y2k"], ["date", "picnic", "school"]),
    back(cv, [c, c2]) {
      const body = poly(mask(), [[25, 50], [47, 50], [49, 56], [49, 72], [23, 72], [23, 56]]);
      paint(cv, body, c, { R: 5, group: "pack", bias: -0.1 });
      paint(cv, stroke(mask(), [32, 50.6], [36, 46.4], [40, 50.6], 0.8, 0.8), c2, { R: 1, group: "packH" });
    },
    draw(cv, [c, c2]) {
      const s = stroke(mask(), [30.6, 50], [30, 58], [30.8, 66], 0.85, 0.85);
      paint(cv, union(s, flipX(s)), c2, { R: 1, group: "packS" });
      for (const x of [30.4, 41.6]) bead(cv, x, 62, 0.6, "#ffd36b");
    } },
  drawstring: { name: "Drawstring bag", colors: ["#f2e4cf", "#e0485e"], tags: tag("common", ["cute", "boho", "vintage"], ["picnic", "holiday"]), draw(cv, [c, c2]) {
    // túi rút treo ở cổ tay trái
    strap(cv, [[19.6, 89], [18.6, 93], [19.2, 96.4]], c2, 0.45); strap(cv, [[22.4, 89], [23.4, 93], [22.8, 96.4]], c2, 0.45);
    const body = ellipse(mask(), 21, 103, 6, 5.6); poly(body, [[17.6, 97.4], [24.4, 97.4], [26, 101], [16, 101]]);
    paint(cv, body, c, { R: 4, group: "bag", lines: [[19, 100, 2], [19, 101, 2], [23, 100, 2], [23, 101, 2], [21, 102, 2], [21, 103, 2]] });
    paint(cv, poly(mask(), [[16.8, 96.6], [25.2, 96.6], [25.4, 98], [16.6, 98]]), c2, { R: 1, group: "bagCord" });
  } },
  bucket: { name: "Bucket bag", colors: ["#f6c8d8", "#9ab4f0"], tags: tag("common", ["casual", "cute"], ["picnic", "date", "travel"]), draw(cv, [c, c2]) {
    strap(cv, [[42.5, 50], [46.6, 57], [48.4, 69], 0.7], c2);
    strap(cv, [[44.8, 50.4], [52.6, 57], [55, 69], 0.7], c2);
    const body = poly(mask(), [[44, 68.4], [57, 68.4], [58, 82.4], [56, 84.6], [45, 84.6], [43, 82.4]]);
    paint(cv, body, c, { R: 4, group: "bag" });
    tint(cv, and(body, area((x, y) => ((x - 44) % 4 + 4) % 4 < 1 || ((y - 68) % 4 + 4) % 4 < 1)), c2, "bag");
    paint(cv, poly(mask(), [[43.8, 68], [57.2, 68], [57.2, 70], [43.8, 70]]), c2, { R: 1, group: "bagRim" });
  } },
  rattan: { name: "Rattan bag", colors: ["#d8a868", "#8a5a3c"], tags: tag("common", ["boho", "vintage"], ["beach", "picnic", "travel"]), draw(cv, [c, c2]) {
    // túi mây tròn cầm tay phải, đan ô
    strap(cv, [[46.6, 97], [50.5, 86.6], [54.4, 97]], c2, 0.8);
    const body = ellipse(mask(), 50.5, 102.4, 7.4, 6.6);
    paint(cv, body, c, { R: 4, group: "bag" });
    tint(cv, and(body, area((x, y) => ((Math.floor(x / 1.6) + Math.floor(y / 1.6)) % 2 === 0) && (x - 50.5) ** 2 / 44 + (y - 102.4) ** 2 / 34 < 1)), c2, "bag");
    paint(cv, poly(mask(), [[43.4, 97.2], [57.6, 97.2], [57.6, 98.6], [43.4, 98.6]]), c2, { R: 1, group: "bagRim" });
  } },
  suitcase: { name: "Suitcase", colors: ["#f6b8c8", "#c9c4cc"], tags: tag("rare", ["casual", "cute"], ["travel"]), draw(cv, [c, c2]) {
    // vali đứng cạnh chân phải, tay kéo lên tới bàn tay phải
    for (const x of [49.2, 52.8]) ink(cv, poly(mask(), [[x - 0.45, 90], [x + 0.45, 90], [x + 0.45, 104], [x - 0.45, 104]]), c2, x < 51 ? 4 : 2);
    paint(cv, rrect(51, 91, 3.4, 1, 0.4), c2, { R: 1, group: "scH" });
    const body = rrect(55.4, 119.4, 10.2, 15.4, 2);
    paint(cv, body, c, { R: 3, group: "case", lines: [...Array.from({ length: 28 }, (_, i) => [50, 106 + i, 2]), ...Array.from({ length: 28 }, (_, i) => [60, 106 + i, 2])] });
    for (const x of [48.6, 62.2]) paint(cv, ellipse(mask(), x, 136.2, 1.4, 1.4), "#3a3446", { R: 1, group: "wheel" + x });
  } },
};

// ô che nắng: tán tâm C (gốc cán), bán kính R, nghiêng t; front = tán vẽ đè lên tóc (nằm trước đầu)
function parasol({ C, R, t, front = false, ry = 0.7, bow }) {
  const cs = Math.cos(t), sn = Math.sin(t);
  const rot = ([x, y]) => [C[0] + x * cs - y * sn, C[1] + x * sn + y * cs];
  const inv = ([x, y]) => { const dx = x - C[0], dy = y - C[1]; return [dx * cs + dy * sn, -dx * sn + dy * cs]; };
  const canopy = (cv, [c, c2]) => {
    const pts = [];
    for (let k = 0; k <= 28; k++) { const a = Math.PI + (Math.PI * k) / 28; pts.push(rot([Math.cos(a) * R, Math.sin(a) * R * ry])); }
    for (let k = 6; k > 0; k--) { const x = -R + (2 * R * k) / 6; pts.push(rot([x - R / 6, 2.4])); pts.push(rot([x - R / 3, 0])); }
    const m = poly(mask(), pts);
    const ln = []; for (const u of [-0.66, -0.22, 0.22, 0.66]) for (let q = 0.08; q < 1; q += 0.03) { const [x, y] = rot([u * R * q, -R * ry * (1 - q) + 1.2 * q]); ln.push([Math.round(x), Math.round(y), 2]); }
    paint(cv, m, c, { R: 6, group: "para", lines: ln });
    tint(cv, and(m, area((x, y) => inv([x, y])[1] > -0.6)), c2, "para");
    const [fx, fy] = rot([0, -R * ry - 1.2]); bead(cv, fx, fy, 0.9, c);
  };
  const shaft = (cv) => {
    const E = rot([0, 0.6]), P = [[50.5, 88.6], [(50.5 + E[0]) / 2, (88.6 + E[1]) / 2], E];   // cán thẳng
    ink(cv, stroke(mask(), ...P, 0.95, 0.95), "#5a3a2c", 1);
    ink(cv, stroke(mask(), ...P, 0.4, 0.4), "#f4ead8", 3);
  };
  return {
    back(cv, cols) { if (!front) canopy(cv, cols); },
    draw(cv) { ink(cv, stroke(mask(), [50.5, 92], [50.8, 99.6], [47.6, 98.6], 0.6, 0.6), "#8a5a3c", 2); },   // móc cong dưới tay
    afterHair(cv, cols) { shaft(cv); if (front) canopy(cv, cols); },
  };
}
const PTAG = tag("rare", ["elegant", "vintage", "cute"], ["beach", "picnic", "rainy", "date"]);

export const other = {
  scarf: { name: "Striped scarf", colors: ["#e0485e", "#f4f1ec"], tags: tag("common", ["casual", "vintage"], ["winter", "date"]), draw(cv, [c, c2]) {
    const wrap = poly(ellipse(mask(), 36, 51, 8.2, 3.6), [[28, 49], [44, 49], [44, 51], [28, 51]]);
    const tail = poly(mask(), [[38, 52], [43.5, 52], [44.5, 70], [38.5, 70]]);
    const st = []; for (let y = 55; y <= 69; y++) if (y % 4 < 2) for (let x = 38; x <= 45; x++) st.push([x, y, 4]);
    paint(cv, wrap, c, { R: 3, group: "scarf" });
    const id = paint(cv, tail, c, { R: 2.5, group: "scarfT", lines: st });
    const fr = []; for (let x = 39; x <= 44; x += 2) fr.push([x, 71], [x, 72]);
    fr.forEach(([x, y]) => paint(cv, poly(mask(), [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]), c2, { R: 1, group: "fringe", noLine: true }));
    return id;
  } },
  muffler: { name: "Muffler", colors: ["#f2e4cf", "#e8a0a8"], tags: tag("common", ["casual", "cute", "seasonal"], ["winter", "holiday"]), draw(cv, [c, c2]) {
    // khăn len dày quấn hai vòng, một đầu thả trước ngực có tua
    const tail = poly(mask(), [[29, 53], [35.4, 53], [35.8, 68], [28.6, 68]]);
    paint(cv, tail, c, { R: 3, group: "mufT", lines: [...Array.from({ length: 14 }, (_, i) => [31, 54 + i, 2]), ...Array.from({ length: 14 }, (_, i) => [33, 54 + i, 2])] });
    tint(cv, and(tail, area((x, y) => y > 63 && y < 65.4)), c2, "mufT");
    for (let x = 29; x <= 35; x += 1.5) ink(cv, poly(mask(), [[x, 68], [x + 0.8, 68], [x + 0.8, 71], [x, 71]]), c, 2);
    const wrap = union(ellipse(mask(), 36, 50.2, 9.4, 3.6), ellipse(mask(), 36, 53.4, 8.8, 3.4));
    paint(cv, wrap, c, { R: 3, group: "muf", lines: [[30, 52, 2], [33, 53, 2], [36, 53, 2], [39, 53, 2], [42, 52, 2], [31, 50, 4], [35, 50, 4]] });
    tint(cv, and(wrap, area((x, y) => Math.abs(x - 43.2) < 1.2)), c2, "muf");
  } },
  shawl: { name: "Shawl", colors: ["#f2e0d0", "#e8b8a8"], tags: tag("common", ["boho", "elegant", "vintage"], ["wedding", "winter", "date"]), draw(cv, [c, c2]) {
    // khăn choàng quấn vai: phủ kín vai và bắp tay, vạt trước chụm lại thắt nơ, mép dưới viền bèo
    const m = poly(mask(), [[20.6, 57], [24.6, 50.4], [31.6, 48.4], [36, 49.6], [40.4, 48.4], [47.4, 50.4], [51.4, 57], [51.8, 64.4], [45.6, 66.4], [40, 63.4], [36, 67.4], [32, 63.4], [26.4, 66.4], [20.2, 64.4]]);
    const ln = []; for (const x0 of [24, 28, 32, 40, 44, 48]) for (let y = 53; y < 64; y++) ln.push([x0 + Math.round((y - 53) * (x0 < 36 ? -0.12 : 0.12)), y, 2]);
    paint(cv, m, c, { R: 4, group: "shawl", lines: ln });
    const edge = mask(); for (const [a, b] of [[[20.2, 64.4], [26.4, 66.4]], [[26.4, 66.4], [32, 63.4]], [[32, 63.4], [36, 67.4]], [[36, 67.4], [40, 63.4]], [[40, 63.4], [45.6, 66.4]], [[45.6, 66.4], [51.8, 64.4]]]) for (let t = 0; t <= 1; t += 0.25) ellipse(edge, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.7, 0.9, 0.9);
    paint(cv, minus(edge, m), c2, { R: 1, group: "shawlE" });
    drawBowTie(cv, c2, 36, 57, 0.6, 5, "shawlB");
  } },
  collar: { name: "Detachable collar", colors: ["#fbf7f2", "#e0485e"], tags: tag("common", ["cute", "vintage"], ["school", "date"]), draw(cv, [c, c2]) {
    // cổ Peter Pan rời, mép ren bèo, nơ nhỏ ở giữa
    const lobe = ellipse(mask(), 32, 52.6, 5.2, 3.6), m = mirror(lobe);
    minus(m, poly(mask(), [[33.4, 47], [38.6, 47], [36, 51.4]]));
    const sc = mask(); for (let k = 0; k <= 8; k++) { const a = Math.PI * (0.15 + (0.75 * k) / 8); ellipse(sc, 32 - Math.cos(a) * 5.4, 52.6 + Math.sin(a) * 3.8, 0.9, 0.9); }
    paint(cv, minus(mirror(sc), m), c, { R: 1, group: "collarL", lines: [] });
    paint(cv, m, c, { R: 2.5, group: "collarP", lines: [[36, 52, 1], [36, 53, 1]] });
    drawBowTie(cv, c2, 36, 52, 0.42, 0, "collarB");
  } },
  bowtie: { name: "Bow tie", colors: ["#c8283a"], tags: tag("common", ["office", "vintage", "cute"], ["party", "school", "wedding"]), draw(cv, [c]) {
    drawBowTie(cv, c, 36, 51, 0.8, 0, "bowtie");
  } },
  necktie: { name: "Necktie", colors: ["#c8283a"], tags: tag("common", ["office", "street"], ["interview", "school"]), draw(cv, [c]) {
    necktie(cv, c, 69);
  } },
  cummerbund: { name: "Cummerbund", colors: ["#b8324a"], tags: tag("rare", ["elegant", "office"], ["party", "wedding"]), draw(cv, [c]) {
    // đai lưng to xếp nếp ngang, dây buộc sau lưng ló hai bên
    const m = poly(mask(), [[30.1, 63], [41.9, 63], [42.4, 72.6], [29.6, 72.6]]);
    const ln = []; for (const y of [65, 67.4, 69.8]) for (let x = 30; x <= 42; x++) ln.push([x, Math.round(y), 1], [x, Math.round(y) + 1, 4]);
    paint(cv, m, c, { R: 2, group: "cumm", lines: ln });
  } },
  belt: { name: "Decorative belt", colors: ["#7a4a30", "#ffd36b"], tags: tag("common", ["casual", "boho", "vintage"], ["travel", "picnic"]), draw(cv, [c, c2]) {
    beltM(cv, c, c2, 71.4, 2.8, 36);
    for (const x of [31.6, 40.4]) bead(cv, x, 72.8, 0.55, c2, false);
  } },
  suspenders: { name: "Suspenders", colors: ["#3a3446", "#c9c4cc"], tags: tag("common", ["street", "vintage"], ["concert", "school"]), draw(cv, [c, c2]) {
    // dây đeo hai vai xuống cạp, có dây ngang trước ngực và khoá kim loại
    const s = stroke(mask(), [31.2, 49.6], [31.6, 62], [32, 74], 0.95, 0.95);
    paint(cv, union(s, flipX(s), poly(mask(), [[31.4, 59.6], [40.6, 59.6], [40.6, 61.2], [31.4, 61.2]])), c, { R: 1, group: "susp" });
    for (const x of [31.7, 40.3]) { gemM(cv, rrect(x, 60.4, 1.3, 1.1, 0.3), c2, x, 60.4); gemM(cv, rrect(x, 72.6, 1.2, 0.9, 0.3), c2, x, 72.6); }
  } },
  glovesShort: { name: "Short gloves", colors: ["#fbf7f2"], tags: tag("common", ["elegant", "vintage", "cute"], ["wedding", "party"]),
    draw() {},
    onHand(cv, [c]) {
      paint(cv, handM(0.3), c, { R: 2, group: "glove" });
      const cuffs = union(ellipse(mask(), 21, 86.6, 4, 1.6), RH(ellipse(mask(), 21, 86.6, 4, 1.6)));
      paint(cv, cuffs, c, { R: 1, group: "gloveC", lines: [[18, 86, 2], [20, 87, 2], [22, 87, 2], [24, 86, 2], [47, 86, 2], [49, 87, 2], [51, 87, 2], [53, 86, 2]] });
    } },
  glovesLong: { name: "Long gloves", colors: ["#3a2a2e"], tags: tag("rare", ["elegant", "vintage", "gothic"], ["party", "wedding", "halloween"]),
    draw(cv, [c]) { paint(cv, foreArm(0.4, 2.9), c, { R: 2.5, group: "gloveA" }); },
    onHand(cv, [c]) { paint(cv, handM(0.3), c, { R: 2, group: "gloveA" }); } },
  fan: { name: "Folding fan", colors: ["#f490a8", "#c8283a"], tags: tag("rare", ["elegant", "vintage", "fantasy"], ["party", "holiday", "wedding"]),
    draw() {},
    onHand(cv, [c, c2]) {
      // quạt xếp mở ra phía trên bên trái bàn tay trái
      const P = [21, 90], R = 14.5, a0 = Math.PI * 1.05, a1 = Math.PI * 1.62, pts = [P];
      for (let k = 0; k <= 12; k++) { const a = a0 + ((a1 - a0) * k) / 12; pts.push([P[0] + Math.cos(a) * R, P[1] + Math.sin(a) * R]); }
      const m = minus(poly(mask(), pts), ellipse(mask(), P[0], P[1], 4, 4));
      const ln = []; for (let k = 1; k < 8; k++) { const a = a0 + ((a1 - a0) * k) / 8; for (let r = 5; r < R; r++) ln.push([Math.round(P[0] + Math.cos(a) * r), Math.round(P[1] + Math.sin(a) * r), 2]); }
      paint(cv, m, c, { R: 2, group: "fan", lines: ln });
      const rim = and(m, area((x, y) => Math.hypot(x - P[0], y - P[1]) > R - 1.8));
      tint(cv, rim, c2, "fan");
      for (let k = 0; k <= 8; k++) { const a = a0 + ((a1 - a0) * k) / 8; ink(cv, stroke(mask(), P, [P[0] + Math.cos(a) * 2.5, P[1] + Math.sin(a) * 2.5], [P[0] + Math.cos(a) * 5, P[1] + Math.sin(a) * 5], 0.35, 0.35), "#7a4a30", 2); }
      bead(cv, P[0], P[1], 0.6, "#ffd36b", false);
    } },
  umbrella: { name: "Parasol", colors: ["#f6c0cc", "#fbf7f2"], tags: PTAG, ...parasol({ C: [50, 9], R: 21, t: 0.42, ry: 0.5, bow: [61, 48] }) },
};

export const back = {
  cape: { name: "Cape", colors: ["#33416e", "#f2a8b8"], tags: tag("rare", ["fantasy", "elegant", "vintage", "gothic"], ["halloween", "party", "winter"]),
    back(cv, [c]) {
      // áo choàng ngắn tới hông
      const m = poly(mask(), [[25, 49], [47, 49], [55, 62], [59, 84], [13, 84], [17, 62]]);
      const ln = []; for (const k of [-2, -1, 1, 2]) for (let y = 62; y <= 82; y++) ln.push([Math.round(36 + k * (5 + (y - 50) * 0.22)), y, 2]);
      paint(cv, m, c, { R: 4, group: "cape", lines: ln, bias: -0.1 });
    },
    draw(cv, [c, c2]) {
      // vạt trước phủ vai và bắp tay, mở chữ V ở giữa, lót màu c2 ló ở mép vạt, nơ ở cổ
      const side = poly(mask(), [[26.6, 49.2], [33.4, 48.8], [34.4, 52], [32.6, 60], [31, 67], [24, 68.6], [17.6, 69.4], [18.6, 61], [21.4, 54]]);
      const m = union(side, flipX(side));
      paint(cv, m, c, { R: 4, group: "capeF", lines: [[22, 64, 2], [23, 62, 2], [49, 64, 2], [48, 62, 2], [26, 66, 2], [45, 66, 2]] });
      tint(cv, and(edgeBand(m, 1), area((x, y) => y > 53 && Math.abs(x - 36) < 6)), c2, "capeF");
      drawBowTie(cv, c2, 36, 51.6, 0.75, 6, "capeB");
    } },
  wings: { name: "Angel wings", colors: ["#ffffff", "#bcd8f4"], tags: tag("super", ["fantasy", "cute"], ["halloween", "holiday", "party"]),
    back(cv, [c, c2]) {
      // cánh sau vai: viền trên cong, mép dưới là đầu 5 chiếc lông vũ dài dần ra ngoài
      const m = poly(mask(), [[29, 47], [22, 42.4], [12, 39.6], [3, 40], [0.6, 43], [3.4, 46], [0, 49.4], [2.6, 53], [0.4, 57], [3.6, 60.6], [2.6, 65], [6.4, 67.6], [6.6, 72.4], [10.6, 74.6], [12.6, 79.4], [17, 79], [24, 72], [30, 64]]);
      const F = [[[28, 50], [14, 45], [3, 46.6]], [[28, 54], [14, 51], [2.6, 53.2]], [[28, 58], [14, 58], [3.6, 60.6]], [[28.6, 61], [16, 64], [6.4, 67.6]], [[29.4, 63], [19, 69], [10.6, 74.6]]];
      const ln = []; for (const f of F) for (let t = 0.3; t < 0.97; t += 0.035) { const [x, y] = bez(f, t); ln.push([Math.round(x), Math.round(y), 2]); }
      for (let x = 8; x <= 27; x++) ln.push([x, Math.round(44 + (x - 18) ** 2 * 0.02 + 3), 4]);
      paint(cv, m, c, { R: 4, group: "wingL", lines: ln });
      paint(cv, flipX(m), c, { R: 4, group: "wingR", lines: ln.map(([x, y, t]) => [71 - x, y, t]) });
      tint(cv, and(m, area((x, y) => x < 7 + (y - 40) * 0.12)), c2, "wingL");
      tint(cv, and(flipX(m), area((x, y) => x > 64 - (y - 40) * 0.12)), c2, "wingR");
    },
    draw() {} },
};

// ---------- đồ chỉ cho NPC (08/12, tờ 53): không nằm trong `necklace` nên không vào tủ đồ ----------
export const necklaceNpc = {
  // máy ảnh đeo cổ của Kai: dây hai bên cổ, thân máy trước ngực có ống kính tròn
  camera: { name: "Camera", npc: true, colors: ["#4a4450", "#c9d6e8"], tags: tag("common", ["street"], []), draw(cv, [c, c2]) {
    for (const s of [1, -1]) ink(cv, stroke(mask(), [36 + 4.5 * s, 50], [36 + 6 * s, 57], [36 + 5 * s, 63], 0.6, 0.6), c, 1);
    paint(cv, poly(mask(), [[29.5, 62], [42.5, 62], [42.5, 69], [29.5, 69]]), c, { R: 2, group: "camera" });
    paint(cv, poly(mask(), [[31, 60.5], [35, 60.5], [35, 62.5], [31, 62.5]]), c, { R: 1, group: "camTop" });
    paint(cv, ellipse(mask(), 36.5, 65.5, 2.8, 2.8), c2, { R: 2, group: "lens", bias: -0.2 });
    paint(cv, ellipse(mask(), 36.5, 65.5, 1.3, 1.3), c, { R: 1, group: "lensIn" });
  } },
};

// Tờ 77 (11/12): đồ thường Virtual + Gothic, bán ở tiệm. Hình vẽ ở do/do-77-px.js (sinh từ thiet-ke/pixel-hoa/thu-77/dung.py).
earrings.pixelDrops = { name: "Pixel drop earrings", tags: tag("common", ["virtual", "y2k"], ["concert", "party", "date"]), ...PX77.pixelDrops };
glasses.ledVisor = { name: "LED visor", tags: tag("common", ["virtual", "street"], ["concert", "party"]), ...PX77.ledVisor };
bag.cubeBag = { name: "Clear cube bag", tags: tag("common", ["virtual", "y2k"], ["concert", "party", "date"]), ...PX77.cubeBag };
bag.batBag = { name: "Bat wing bag", tags: tag("common", ["gothic", "cute"], ["party", "concert"]), ...PX78.batBag };   // 11/12 vẽ lại từ tờ 78 (bản tờ 77 bị ép dẹt, mất quai)
