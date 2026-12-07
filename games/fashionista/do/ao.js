// Áo (ô "top").
import { mask, ellipse, poly, flipX, paint, sym, L2, torsoMask, sleeves, stroke, union, ink, ARM, onForearm, offForearm } from "../dang.js";
import { ramp, minus, XF, W, H } from "../hd.js";
import { tag } from "../the.js";

// ---------- khuôn dựng áo (Phiên 3) ----------
// Toạ độ gốc như mọi món: cổ x33–39, vai (27,51), eo x30.5 ở y66, cạp váy y71, nách tay ARM.
export const area = (fn) => { const m = mask(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const [sx, sy] = XF.inv(x + 0.5, y + 0.5); if (fn(sx, sy)) m[y * W + x] = 1; } return m; };
export const and = (a, b) => { const m = mask(); for (let i = 0; i < m.length; i++) m[i] = a[i] && b[i] ? 1 : 0; return m; };
export const hl = (y, x0 = 29, x1 = 43, t = 2) => { const a = []; for (let x = x0; x <= x1; x++) a.push([x, y, t]); return a; };
export const vl = (x, y0, y1, t = 2, step = 1) => { const a = []; for (let y = y0; y <= y1; y += step) a.push([x, y, t]); return a; };
// tô lại màu một vùng của mảnh đã vẽ (sọc, phối màu) mà giữ nguyên khối sáng tối
export function tint(cv, m, hex, grp) {
  const id = cv.pieces.length; cv.pieces.push({ ramp: ramp(hex), group: grp, m });
  for (let i = 0; i < m.length; i++) { const o = cv.owner[i]; if (m[i] && o >= 0 && cv.pieces[o].group === grp) cv.owner[i] = id; }
}
export const NECK = {
  crew: () => ellipse(mask(), 36, 49.5, 4.2, 3),
  wide: () => ellipse(mask(), 36, 49.5, 6, 3.8),
  scoop: () => ellipse(mask(), 36, 49, 5, 5.2),
  v: (d = 57, w = 4.2) => poly(mask(), [[36 - w, 47], [36 + w, 47], [36, d]]),
  sq: () => poly(mask(), [[31.5, 47], [40.5, 47], [40.5, 55], [31.5, 55]]),
};
// thân áo: hem = gấu, wide = độ rộng, neck = lỗ cổ, band = (x,y)=>bool vùng phối màu c2
export function torso(cv, c, { hem = 75, wide = 0, neck, body, lines = [], band, c2, R = 6, group = "top" } = {}) {
  const m = body || torsoMask(hem, wide); if (neck) minus(m, neck);
  paint(cv, m, c, { R, group, lines });
  if (band) tint(cv, and(m, area(band)), c2, group);
  return m;
}
// áo dài qua hông (khoác, măng tô): xoè dần xuống gấu
export const coatM = (hem = 96, flare = 3.5, wide = 0.8) => sym(poly(mask(), [[27 - wide, 51], [36, 49], [36, hem], [29.5 - flare, hem], [30.2 - wide * 0.4, 70], [28.8 - wide, 58]]));
export function armM(r0, r1, t1, puff) {
  const [a, b, e] = ARM, lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const m = stroke(mask(), a, lerp(a, b, t1), lerp(lerp(a, b, t1), lerp(b, e, t1), t1), r0, r1);
  if (puff) ellipse(m, 27, 56, 5.5 * puff, 6 * puff);
  return m;
}
// tay áo: t = độ dài (1 tới cổ tay), cuff = số đơn vị bo tay màu c2 (hoặc cùng màu nếu không có c2)
export function arms(cv, c, { r0 = 5.2, r1 = 4.2, t = 1, puff = 0, lines = [], band, c2, cuff = 0, cuffC } = {}) {
  const m = armM(r0, r1, t, puff), R = lines.map(([x, y, k]) => [71 - x, y, k]);
  paint(cv, m, c, { R: 4, group: "slL", lines }); const fm = flipX(m);
  paint(cv, fm, c, { R: 4, group: "slR", lines: R });
  if (band) { const b = area(band); tint(cv, and(m, b), c2, "slL"); tint(cv, and(fm, b), c2, "slR"); }
  if (cuff) {
    const y1 = 71 + 15 * t, cm = and(m, area((x, y) => { y = offForearm([x, y])[1]; return y > y1 - cuff && y < y1 + 3; }));
    paint(cv, cm, cuffC || c, { R: 2, group: "cuffL" }); paint(cv, flipX(cm), cuffC || c, { R: 2, group: "cuffR" });
  }
  return m;
}
// cổ sơ mi nhọn, cổ tròn Peter Pan, mũ trùm sau gáy, cổ đứng
export const shirtCollar = (cv, c, g = "collar") => paint(cv, sym(poly(mask(), [[31.4, 48.2], [35.8, 51.2], [33.8, 56], [30.2, 52.4]])), c, { R: 2, group: g });
export const roundCollar = (cv, c) => paint(cv, sym(ellipse(mask(), 32.8, 52.4, 3.6, 2.8)), c, { R: 2, group: "collar", lines: [[36, 51, 1], [36, 52, 1], [36, 53, 1]] });
export function hood(cv, c, lines = []) {
  const m = minus(sym(poly(mask(), [[26.6, 52.5], [28.5, 47.5], [32, 45.2], [36, 44.8], [36, 47], [33, 48.2], [31.6, 52], [31, 56.5], [28, 56]])), poly(mask(), [[34.5, 47], [37.5, 47], [37.5, 53], [34.5, 53]]));
  paint(cv, m, c, { R: 3, group: "hood", lines });
}
export const standCollar = (cv, c, y0 = 45, lines = []) => paint(cv, poly(mask(), [[32.4, y0], [39.6, y0], [40.4, 51.5], [36, 52.5], [31.6, 51.5]]), c, { R: 2, group: "stand", lines });
export function strings(cv, c, y1 = 61) { const m = stroke(mask(), [34.2, 51], [34, 56], [33.6, y1], 0.55, 0.55); stroke(m, [37.8, 51], [38, 56], [38.4, y1], 0.55, 0.55); ink(cv, m, c, 2); }
export function zipper(cv, c, y0, y1, x = 36) { ink(cv, area((sx, sy) => sx >= x - 0.5 && sx < x + 0.5 && sy >= y0 && sy <= y1), c, 1); }
export const btnLines = (x, ys, t = 1) => ys.map((y) => [x, y, t]);
export function btns(cv, c, pts, r = 0.9) { const m = mask(); for (const [x, y] of pts) ellipse(m, x, y, r, r); paint(cv, m, c, { R: 1, group: "btn" }); }
export function necktie(cv, c, y1 = 64) {
  paint(cv, poly(mask(), [[35.2, 53], [36.8, 53], [37.8, y1 - 2], [36, y1], [34.2, y1 - 2]]), c, { R: 2, group: "tie", lines: [[36, 57, 4]] });
  paint(cv, ellipse(mask(), 36, 52.3, 1.5, 1.1), c, { R: 1, group: "tieK" });
}
export function ribbon(cv, c, y = 53, s = 1) {
  const b = poly(mask(), [[36, y], [36 - 5 * s, y - 2.5 * s], [36 - 5 * s, y + 3 * s]]);
  poly(b, [[36, y], [36 + 5 * s, y - 2.5 * s], [36 + 5 * s, y + 3 * s]]);
  poly(b, [[35, y + 0.5], [33.5 - s, y + 7 * s], [35.5, y + 6 * s]]); poly(b, [[37, y + 0.5], [38.5 + s, y + 7 * s], [36.5, y + 6 * s]]);
  paint(cv, b, c, { R: 2, group: "ribbon" }); paint(cv, ellipse(mask(), 36, y + 0.3, 1.5 * s, 1.5 * s), c, { R: 1, group: "ribbonK" });
}
// ve áo vest/blazer: lõi sơ mi c2 hình chữ V, ve hai bên màu c
export function lapels(cv, c, c2, d = 64, wide = 1) {
  paint(cv, poly(mask(), [[32.4, 48.6], [39.6, 48.6], [36, d]]), c2, { R: 2, group: "shirtV" });
  paint(cv, sym(poly(mask(), [[32.4, 48.8], [36, d], [34.6, d + 0.5], [30 - wide, 54], [29.8 - wide, 51.5]])), c, { R: 2, group: "lapel", bias: 0.06 });
}

// tuck: true = áo đóng thùng được (quần váy phủ lên gấu áo) khi nút "Tuck in" bật (look.tuck, mặc định bật).
// Không có = luôn mặc ngoài quần váy (áo khoác, hoodie, cardigan, măng tô, áo choàng...).
export const top = {
  sailor: {
    name: "Sailor blouse", tuck: true, colors: ["#f4f1ec", "#33416e", "#e0485e"], tags: tag("common", ["cute"], ["school"], true),
    draw(cv, [c, c2, c3]) {
      const tl = [[36, 60, 2], [36, 66, 2], [36, 72, 2]];
      for (let y = 56; y <= 74; y++) tl.push([37, y, 2]);
      for (let x = 30; x <= 42; x++) tl.push([x, 74, 2]);
      paint(cv, torsoMask(), c, { R: 6, group: "top", lines: tl });
      sleeves(cv, c, 5.2, 4, 1, 1, [[24, 66, 2], [25, 67, 2], [23, 74, 2], [24, 75, 2]]);
      const cuff = poly(mask(), onForearm([[16.8, 83], [25.3, 83], [25.5, 87], [16.5, 87]]));
      paint(cv, cuff, c2, { R: 2, group: "cuffL" }); paint(cv, flipX(cuff), c2, { R: 2, group: "cuffR" });
      const collar = sym(poly(mask(), [[26.5, 51], [33, 49.5], [36, 60], [31, 58], [27, 55]]));
      const cl = []; for (let i = 0; i < 6; i++) cl.push([28 + i, 53 + Math.round(i * 0.6), 4]);
      paint(cv, collar, c2, { R: 3, group: "collar", lines: L2(cl) });
      const bow = poly(mask(), [[36, 59], [31, 56.5], [31, 62.5]]);
      poly(bow, [[36, 59], [41, 56.5], [41, 62.5]]); ellipse(bow, 36, 59.5, 1.8, 1.8);
      poly(bow, [[35, 60], [33, 67], [35, 66]]); poly(bow, [[37, 60], [39, 67], [37, 66]]);
      paint(cv, bow, c3, { R: 2, group: "bow" });
    },
  },
  tee: {
    name: "T-shirt", tuck: true, colors: ["#ffffff", "#ff7aa0"], tags: tag("common", ["casual", "cute"], ["picnic", "beach"], true),
    draw(cv, [c, c2]) {
      const t = torsoMask(77, 0.6);
      const neck = ellipse(mask(), 36, 49.5, 4.2, 3); for (let i = 0; i < t.length; i++) if (neck[i]) t[i] = 0;
      const tl = []; for (let x = 30; x <= 42; x++) tl.push([x, 76, 2]);
      paint(cv, t, c, { R: 6, group: "top", lines: tl });
      sleeves(cv, c, 5.6, 5, 0.42, 0, [[23, 63, 2], [24, 63, 2], [25, 63, 2]]);
      const heart = ellipse(mask(), 34.6, 59, 1.9, 1.9); ellipse(heart, 37.4, 59, 1.9, 1.9); poly(heart, [[32.8, 59.5], [39.2, 59.5], [36, 63.5]]);
      paint(cv, heart, c2, { R: 2, group: "print", noLine: true });
    },
  },
  sweater: {
    name: "Knit sweater", tuck: true, colors: ["#f2c6a0"], tags: tag("common", ["casual", "vintage"], ["winter", "date"], true),
    draw(cv, [c]) {
      const tl = [];
      for (let y = 52; y <= 76; y++) for (const x of [32, 36, 40]) if (y % 3 !== 0) tl.push([x, y, 2]);   // vân len dọc
      for (let x = 29; x <= 43; x++) for (const y of [75, 77]) tl.push([x, y, 2]);                       // bo gấu
      paint(cv, torsoMask(78, 1.2), c, { R: 6, group: "top", lines: tl });
      const sl = []; for (const y of [82, 84]) for (let x = 17; x <= 25; x++) sl.push([x, y, 2]);         // bo tay
      sleeves(cv, c, 6, 5, 1, 0, sl);
      const neck = sym(poly(mask(), [[31, 49.5], [36, 48.5], [36, 52.5], [32, 51.5]]));
      paint(cv, neck, c, { R: 2, group: "neckband", bias: -0.1 });
    },
  },
  // ===== Cơ bản =====
  crop: {
    name: "Crop top", tuck: true, colors: ["#ffffff"], tags: tag("common", ["casual", "y2k"], ["beach", "concert"]),
    draw(cv, [c]) {
      torso(cv, c, { hem: 66, neck: NECK.wide(), lines: hl(65) });
      arms(cv, c, { r0: 5.6, r1: 5, t: 0.4 });
    },
  },
  polo: {
    name: "Polo shirt", tuck: true, colors: ["#ffffff", "#33416e"], tags: tag("common", ["casual", "sporty"], ["school", "sports", "picnic"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 76, neck: NECK.crew(), lines: [...vl(36, 52, 59, 2), ...btnLines(37, [54, 57], 1), ...hl(75)] });
      arms(cv, c, { r0: 5.6, r1: 5, t: 0.42, cuff: 2.5, cuffC: c2 });
      shirtCollar(cv, c);
      tint(cv, area((x, y) => y > 53.6), c2, "collar");
    },
  },
  henley: {
    name: "Henley", tuck: true, colors: ["#f4ece0"], tags: tag("common", ["casual", "vintage"], ["picnic", "travel"]),
    draw(cv, [c]) {
      torso(cv, c, { hem: 76, neck: NECK.crew(), lines: [...vl(35, 52, 60, 2), ...vl(37, 52, 60, 2), ...btnLines(36, [54, 56.5, 59], 1), ...hl(75)] });
      arms(cv, c, { r0: 5.2, r1: 4.4, t: 0.62, cuff: 2 });
    },
  },
  longtee: {
    name: "Long sleeve T-shirt", tuck: true, colors: ["#ffffff"], tags: tag("common", ["casual"], ["picnic", "travel", "school"]),
    draw(cv, [c]) {
      torso(cv, c, { hem: 76, neck: NECK.crew(), lines: hl(75) });
      arms(cv, c, { r0: 5, r1: 4, t: 1, cuff: 2 });
    },
  },
  striped: {
    name: "Striped top", tuck: true, colors: ["#f4f1ec", "#33416e"], tags: tag("common", ["casual", "vintage"], ["beach", "travel", "picnic"]),
    draw(cv, [c, c2]) {
      const band = (x, y) => y > 55 && Math.floor((y - 55) / 2.6) % 2 === 0;
      torso(cv, c, { hem: 76, neck: NECK.crew(), band, c2 });
      arms(cv, c, { r0: 5.6, r1: 5, t: 0.45, band, c2 });
    },
  },
  raglan: {
    name: "Raglan tee", tuck: true, colors: ["#ffffff", "#33416e"], tags: tag("common", ["casual", "sporty"], ["sports", "picnic"]),
    draw(cv, [c, c2]) {
      arms(cv, c2, { r0: 5, r1: 4, t: 1, cuff: 2 });
      torso(cv, c, { hem: 76, neck: NECK.crew(), band: (x, y) => y < 60 && Math.abs(x - 36) > 3.4 + (y - 49) * 0.45, c2, lines: hl(75) });
    },
  },
  tank: {
    name: "Tank top", tuck: true, colors: ["#ffffff"], tags: tag("common", ["casual", "sporty"], ["beach", "sports"]),
    draw(cv, [c]) {
      const b = sym(poly(mask(), [[29.3, 55], [32.4, 55], [36, 57.5], [36, 75], [29.5, 75], [30.5, 66], [29.6, 59]]));
      sym(poly(b, [[29.8, 50], [31.6, 50], [32.8, 56], [30, 56]]));
      torso(cv, c, { body: b, lines: hl(74) });
    },
  },
  halter: {
    name: "Halter top", tuck: true, colors: ["#ffffff"], tags: tag("common", ["casual", "y2k"], ["beach", "party"]),
    draw(cv, [c]) {
      const b = sym(poly(mask(), [[29.2, 57.5], [34.2, 49], [36, 49.5], [36, 74], [29.5, 74], [30.5, 66]]));
      torso(cv, c, { body: b, lines: [...vl(36, 53, 72, 2), ...hl(73)] });
      paint(cv, poly(mask(), [[33, 46.5], [39, 46.5], [39.2, 48.6], [32.8, 48.6]]), c, { R: 1, group: "halterBand" });
    },
  },
  offshoulder: {
    name: "Off-shoulder top", tuck: true, colors: ["#ffffff"], tags: tag("common", ["cute", "boho"], ["beach", "date", "picnic"]),
    draw(cv, [c]) {
      torso(cv, c, { body: sym(poly(mask(), [[25, 57], [36, 57], [36, 75], [29.5, 75], [30.5, 66], [29, 60]])), lines: hl(74) });
      const r = sym(poly(mask(), [[20.5, 55.5], [36, 55.5], [36, 61], [21.5, 62]]));
      for (let x = 22; x <= 50; x += 3.5) ellipse(r, x, 61.5 + Math.abs(x - 36) * 0.03, 2, 2.2);
      const rl = []; for (let x = 23.5; x <= 50; x += 3.5) for (let y = 57; y <= 62; y++) rl.push([Math.round(x), y, 2]);
      paint(cv, r, c, { R: 2, group: "ruffle", lines: rl });
    },
  },
  tube: {
    name: "Tube top", tuck: true, colors: ["#ffffff"], tags: tag("common", ["y2k", "casual"], ["beach", "party"]),
    draw(cv, [c]) {
      torso(cv, c, { body: sym(poly(mask(), [[29.3, 56.5], [36, 56], [36, 70], [30.2, 70], [30.6, 65]])), lines: [...hl(57.5, 30, 42, 4), ...hl(69, 30, 42, 2)], R: 4 });
    },
  },
  bandeau: {
    name: "Bandeau", tuck: true, colors: ["#2b2b3a"], tags: tag("common", ["y2k", "sporty"], ["beach", "concert"]),
    draw(cv, [c]) {
      torso(cv, c, { body: sym(poly(mask(), [[29.4, 56.5], [36, 57], [36, 64.5], [30.4, 64.5], [30, 60]])), lines: hl(60, 30, 42, 2), R: 3 });
    },
  },
  // ===== Sơ mi, blouse =====
  buttonup: {
    name: "Button-up shirt", tuck: true, colors: ["#ffffff"], tags: tag("common", ["office", "casual"], ["interview", "school"]),
    draw(cv, [c]) {
      torso(cv, c, { hem: 76, neck: NECK.v(54, 3.4), lines: [...vl(36, 54, 75, 2), ...btnLines(37, [57, 61, 65, 69, 73], 1), ...L2([[31, 59, 2], [32, 59, 2], [33, 59, 2], [31, 62, 2], [33, 62, 2]]), ...hl(75)] });
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, cuff: 2.5, lines: [[19, 81, 2]] });
      shirtCollar(cv, c);
    },
  },
  blouse: {
    name: "Blouse", tuck: true, colors: ["#fbf3e6"], tags: tag("common", ["cute", "office"], ["date", "interview"]),
    draw(cv, [c]) {
      torso(cv, c, { hem: 75, neck: NECK.v(55, 3.6), lines: [...vl(34, 57, 72, 2, 2), ...vl(38, 57, 72, 2, 2), ...hl(74)] });
      arms(cv, c, { r0: 5.4, r1: 5, t: 0.45, puff: 0.95, cuff: 1.5 });
      paint(cv, sym(poly(mask(), [[31.6, 48.4], [36, 55.2], [33.5, 54.6], [30.4, 51]])), c, { R: 2, group: "collar" });
    },
  },
  ribbonblouse: {
    name: "Ribbon blouse", tuck: true, colors: ["#ffffff", "#d83a4a"], tags: tag("common", ["cute", "office"], ["school", "date", "interview"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 76, neck: NECK.crew(), lines: [...vl(36, 57, 75, 2), ...btnLines(37, [62, 67, 72], 1), ...hl(75)] });
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, cuff: 2.5 });
      shirtCollar(cv, c);
      ribbon(cv, c2, 53, 1);
    },
  },
  frill: {
    name: "Frill blouse", tuck: true, colors: ["#fdf6ee"], tags: tag("common", ["cute", "vintage"], ["date", "party"]),
    draw(cv, [c]) {
      const fl = []; for (let y = 52; y <= 72; y++) fl.push([y % 3 === 0 ? 34 : 35, y, 2], [y % 3 === 0 ? 38 : 37, y, 2], [36, y, y % 3 === 1 ? 4 : 3]);
      torso(cv, c, { hem: 76, neck: NECK.crew(), lines: [...fl, ...hl(75)] });
      arms(cv, c, { r0: 5.2, r1: 4.2, t: 1, puff: 0.7 });
      const cuff = mask(); for (let x = 16.5; x <= 25.5; x += 2) { const [cx, cy] = onForearm([[x, 87.5]])[0]; ellipse(cuff, cx, cy, 1.5, 1.8); }
      paint(cv, cuff, c, { R: 1, group: "cuffL" }); paint(cv, flipX(cuff), c, { R: 1, group: "cuffR" });
      const col = mask(); for (let x = 31.5; x <= 40.5; x += 1.8) ellipse(col, x, 49.6 + Math.abs(x - 36) * 0.15, 1.3, 1.9);
      paint(cv, col, c, { R: 1, group: "collar" });
    },
  },
  puffblouse: {
    name: "Puff sleeve blouse", tuck: true, colors: ["#fffaf2", "#e7b9c2"], tags: tag("common", ["cute", "vintage"], ["date", "picnic"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 75, neck: NECK.sq(), lines: [...hl(74), ...vl(33, 57, 71, 2, 2), ...vl(39, 57, 71, 2, 2)] });
      arms(cv, c, { r0: 5.6, r1: 5.2, t: 0.36, puff: 1.25, lines: [[21, 58, 2], [22, 59, 2], [25, 57, 2], [25, 58, 2]] });
      const tr = poly(mask(), [[31.5, 54.5], [40.5, 54.5], [40.5, 56], [31.5, 56]]);
      paint(cv, tr, c2, { R: 1, group: "trim" });
    },
  },
  peterpan: {
    name: "Peter Pan collar blouse", tuck: true, colors: ["#ffffff", "#ffffff"], tags: tag("common", ["cute", "vintage"], ["school", "date"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 75, neck: NECK.crew(), lines: [...btnLines(36, [58, 62, 66, 70], 1), ...hl(74)] });
      arms(cv, c, { r0: 5.5, r1: 5, t: 0.42, puff: 0.9, cuff: 1.5 });
      roundCollar(cv, c2);
    },
  },
  bowtieshirt: {
    name: "Bow tie shirt", tuck: true, colors: ["#ffffff", "#2b3358"], tags: tag("common", ["office", "cute"], ["school", "interview", "party"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 76, neck: NECK.crew(), lines: [...vl(36, 56, 75, 2), ...btnLines(37, [59, 64, 69], 1), ...hl(75)] });
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, cuff: 2.5 });
      shirtCollar(cv, c);
      const b = poly(mask(), [[36, 53], [32.4, 51], [32.4, 55.4]]); poly(b, [[36, 53], [39.6, 51], [39.6, 55.4]]);
      paint(cv, b, c2, { R: 1.5, group: "btie" }); paint(cv, ellipse(mask(), 36, 53.2, 1.2, 1.3), c2, { R: 1, group: "btieK" });
    },
  },
  ruffle: {
    name: "Ruffle shirt", tuck: true, colors: ["#ffffff"], tags: tag("common", ["elegant", "vintage"], ["party", "date"]),
    draw(cv, [c]) {
      torso(cv, c, { hem: 76, neck: NECK.crew(), lines: hl(75) });
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, cuff: 2.5 });
      shirtCollar(cv, c);
      for (const y of [57, 61, 65]) {
        const r = mask(); for (let x = 31.5; x <= 40.5; x += 1.5) ellipse(r, x, y + 1.4, 1, 1.4);
        poly(r, [[31.5, y], [40.5, y], [40.5, y + 1.4], [31.5, y + 1.4]]);
        paint(cv, r, c, { R: 1.5, group: "ruf" + y });
      }
    },
  },
  lace: {
    name: "Lace blouse", tuck: true, colors: ["#f7e3d4"], tags: tag("rare", ["elegant", "vintage"], ["date", "wedding", "party"]),
    draw(cv, [c]) {
      const ll = []; for (let y = 53; y <= 72; y += 3) for (let x = 30 + (y % 2); x <= 42; x += 3) ll.push([x, y, 4], [x + 1, y + 1, 2]);
      torso(cv, c, { hem: 75, neck: NECK.crew(), lines: ll });
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, lines: [[24, 62, 4], [22, 68, 4], [21, 75, 4], [20, 81, 4]] });
      const col = mask(); for (let x = 32; x <= 40; x += 2) ellipse(col, x, 49.4 + Math.abs(x - 36) * 0.12, 1.2, 1.5); paint(cv, col, c, { R: 1, group: "collar" });
    },
  },
  victorian: {
    name: "Victorian blouse", tuck: true, colors: ["#f3e8d6", "#7a4a3a", "#d9a441"], tags: tag("super", ["vintage", "elegant"], ["party", "wedding"]),
    draw(cv, [c, c2, c3]) {
      const vb = []; for (let y = 55; y <= 73; y++) vb.push([33, y, 2], [39, y, 2]);
      torso(cv, c, { hem: 76, neck: NECK.crew(), lines: [...vb, ...hl(75)] });
      arms(cv, c, { r0: 4.6, r1: 3.8, t: 1, puff: 1.05, cuff: 3 });
      paint(cv, poly(mask(), [[32.6, 44.5], [39.4, 44.5], [40, 51], [32, 51]]), c, { R: 2, group: "stand", lines: [...hl(46.5, 33, 39, 2), ...hl(49, 33, 39, 2)] });
      btns(cv, c3, [[34.5, 58], [37.5, 58], [34.5, 63], [37.5, 63], [34.5, 68], [37.5, 68]], 0.8);
      ribbon(cv, c2, 52, 0.85);
    },
  },
  qipao: {
    name: "Qipao top", tuck: true, colors: ["#f8f2ea", "#c0392b"], tags: tag("rare", ["elegant", "vintage"], ["party", "holiday", "travel"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 76, neck: NECK.crew(), lines: hl(75) });
      arms(cv, c, { r0: 5.4, r1: 5, t: 0.3, cuff: 1.6, cuffC: c2 });
      standCollar(cv, c, 45.5);
      ink(cv, stroke(mask(), [35.6, 52.4], [40, 53], [42.6, 60], 0.6, 0.6), c2, 3);
      ink(cv, area((x, y) => y >= 45.5 && y < 46.5 && x > 32.4 && x < 39.6), c2, 3);
      btns(cv, c2, [[38.2, 53.4], [40.6, 55], [42, 58]], 0.9);
    },
  },
  // ===== Len =====
  vneck: {
    name: "V-neck sweater", tuck: true, colors: ["#2f3a62", "#f4f1ec"], tags: tag("common", ["casual", "office"], ["school", "winter"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 78, wide: 1, neck: NECK.v(60, 4.6), lines: [...hl(76), ...hl(77, 29, 43, 1)] });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1, cuff: 2.5 });
      ink(cv, minus(poly(mask(), [[31, 47], [41, 47], [36, 61.5]]), poly(mask(), [[32.4, 46], [39.6, 46], [36, 59.5]])), c2, 3);
    },
  },
  turtleneck: {
    name: "Turtleneck", tuck: true, colors: ["#2b3050"], tags: tag("common", ["casual", "elegant"], ["winter", "interview", "date"]),
    draw(cv, [c]) {
      torso(cv, c, { hem: 78, wide: 0.5, lines: [...hl(76), ...hl(77, 29, 43, 1)] });
      arms(cv, c, { r0: 5.2, r1: 4.2, t: 1, cuff: 3 });
      paint(cv, poly(mask(), [[32.4, 44.6], [39.6, 44.6], [40.8, 52], [36, 53.4], [31.2, 52]]), c, { R: 3, group: "stand", lines: [...hl(47, 33, 39, 2), ...hl(49.5, 32, 40, 1)] });
    },
  },
  mockneck: {
    name: "Mock neck top", tuck: true, colors: ["#f6e7d3"], tags: tag("common", ["casual", "office"], ["winter", "interview"]),
    draw(cv, [c]) {
      torso(cv, c, { hem: 77, lines: [...hl(76)] });
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, cuff: 2 });
      standCollar(cv, c, 45.5, [...hl(47, 33, 39, 2), ...hl(49, 32, 40, 2)]);
    },
  },
  cable: {
    name: "Cable knit sweater", tuck: true, colors: ["#f4dcb8"], tags: tag("rare", ["vintage", "casual"], ["winter", "holiday"]),
    draw(cv, [c]) {
      const cl = [];
      for (const cx of [32, 36, 40]) for (let y = 53; y <= 76; y++) { const k = (y - 53) % 6, o = k < 3 ? k - 1 : 4 - k; cl.push([cx + o, y, 2], [cx - o, y, k === 2 || k === 5 ? 4 : 2]); }
      torso(cv, c, { hem: 78, wide: 1.2, neck: NECK.crew(), lines: [...cl, ...hl(77, 29, 43, 1)] });
      const sl = []; for (let y = 60; y <= 84; y++) { const k = y % 6, o = k < 3 ? k - 1 : 4 - k; sl.push([23 + o - Math.round((y - 60) * 0.1), y, 2]); }
      arms(cv, c, { r0: 6, r1: 5, t: 1, cuff: 3, lines: sl });
      paint(cv, sym(poly(mask(), [[31, 49.5], [36, 48.5], [36, 52.5], [32, 51.5]])), c, { R: 2, group: "neckband", bias: -0.1 });
    },
  },
  ribbed: {
    name: "Ribbed knit", tuck: true, colors: ["#f7cfd6"], tags: tag("common", ["cute", "casual"], ["date", "school"]),
    draw(cv, [c]) {
      const rl = []; for (let x = 30; x <= 42; x += 2) for (let y = 52; y <= 76; y++) rl.push([x, y, 2]);
      torso(cv, c, { hem: 77, neck: NECK.crew(), lines: rl });
      const sl = []; for (let y = 58; y <= 86; y++) sl.push([Math.round(22 + (y - 58) * -0.07), y, 2], [Math.round(25 - (y - 58) * 0.12), y, 2]);
      arms(cv, c, { r0: 4.8, r1: 3.8, t: 1, lines: sl });
    },
  },
  oversized: {
    name: "Oversized sweater", tuck: true, colors: ["#f4ecdc", "#2f3a62"], tags: tag("common", ["casual", "street"], ["winter", "travel"]),
    draw(cv, [c, c2]) {
      const band = (x, y) => y > 56 && y < 74 && Math.floor((y - 56) / 4) % 2 === 0;
      torso(cv, c, { hem: 82, wide: 2.6, neck: NECK.crew(), band, c2, lines: [...hl(80, 27, 45, 2), ...hl(81, 27, 45, 1)] });
      arms(cv, c, { r0: 6.6, r1: 5.6, t: 1, band, c2, cuff: 3.5 });
    },
  },
  sweatervest: {
    name: "Sweater vest", tuck: true, colors: ["#2f3a62", "#ffffff"], tags: tag("common", ["office", "vintage"], ["school", "interview"]),
    draw(cv, [c, c2]) {
      torso(cv, c2, { hem: 76, neck: NECK.crew() });
      arms(cv, c2, { r0: 5, r1: 4.2, t: 1, cuff: 2.5 });
      shirtCollar(cv, c2);
      const v = minus(sym(poly(mask(), [[30.2, 53], [33.5, 51], [36, 51], [36, 78], [29.5, 78], [30.5, 66], [30.6, 58]])), NECK.v(63, 3.8));
      const vl2 = []; for (let x = 30; x <= 42; x += 2) vl2.push([x, 63 + (x % 4 ? 0 : 6), 2]);
      paint(cv, v, c, { R: 4, group: "vest", lines: [...hl(76, 29, 43, 2), ...hl(77, 29, 43, 1), ...vl2] });
    },
  },
  knitvest: {
    name: "Argyle knit vest", tuck: true, colors: ["#f4ecdc", "#2f3a62", "#ffffff"], tags: tag("rare", ["vintage", "office", "cute"], ["school", "date"]),
    draw(cv, [c, c2, c3]) {
      torso(cv, c3, { hem: 76, neck: NECK.crew() });
      arms(cv, c3, { r0: 5, r1: 4.2, t: 1, cuff: 2.5 });
      shirtCollar(cv, c3);
      const v = minus(sym(poly(mask(), [[30.2, 53], [33.5, 51], [36, 51], [36, 78], [29.5, 78], [30.5, 66], [30.6, 58]])), NECK.v(62, 3.8));
      paint(cv, v, c, { R: 4, group: "vest", lines: [...hl(76, 29, 43, 2), ...hl(77, 29, 43, 1)] });
      tint(cv, area((x, y) => { const u = ((x - 32.5 + 70) % 7) - 3.5, v = ((y - 56) % 9) - 4.5; return y > 56 && y < 74 && Math.abs(u) / 3.5 + Math.abs(v) / 4.5 < 0.85; }), c2, "vest");
    },
  },
  cardigan: {
    name: "Cardigan", colors: ["#b07a52", "#ffffff"], tags: tag("common", ["casual", "vintage", "office"], ["school", "date", "interview"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 78, wide: 0.8, neck: NECK.v(62, 4), lines: [...vl(36, 62, 77, 1), ...hl(76), ...L2([[31, 69, 2], [32, 69, 2], [33, 69, 2], [34, 69, 2], [31, 70, 2], [34, 70, 2], [31, 71, 2], [34, 71, 2], [31, 72, 2], [32, 72, 2], [33, 72, 2], [34, 72, 2]])] });
      paint(cv, poly(mask(), [[32, 48], [40, 48], [36, 61.5]]), c2, { R: 2, group: "inner" });
      shirtCollar(cv, c2);
      arms(cv, c, { r0: 5.4, r1: 4.4, t: 1, cuff: 3 });
      btns(cv, c2, [[36.6, 64], [36.6, 68], [36.6, 72]], 0.8);
    },
  },
  chunkycardi: {
    name: "Chunky cardigan", colors: ["#f2e6cf", "#f6f2ea"], tags: tag("common", ["casual", "boho"], ["winter", "travel", "date"]),
    draw(cv, [c, c2]) {
      torso(cv, c2, { hem: 76, neck: NECK.crew() });
      const gap = poly(mask(), [[33.5, 48], [38.5, 48], [39.5, 82], [32.5, 82]]);
      const cl = []; for (const cx of [31, 41]) for (let y = 55; y <= 80; y++) { const k = (y - 55) % 5, o = k < 3 ? k - 1 : 3 - k; cl.push([cx + o, y, 2], [cx - o, y, 4]); }
      torso(cv, c, { hem: 82, wide: 1.8, neck: gap, lines: [...cl, ...hl(80, 27, 45, 2)] });
      arms(cv, c, { r0: 6.4, r1: 5.4, t: 1, cuff: 4 });
      paint(cv, sym(poly(mask(), [[30, 50], [33.5, 48.5], [34.4, 82], [32.6, 82], [32.4, 56]])), c, { R: 2, group: "placket", lines: vl(33, 58, 80, 2, 3) });
    },
  },
  longcardi: {
    name: "Long cardigan", colors: ["#efe2c8", "#3a3a48"], tags: tag("common", ["casual", "boho"], ["travel", "rainy", "date"]),
    draw(cv, [c, c2]) {
      torso(cv, c2, { hem: 76, neck: NECK.scoop() });
      const gap = poly(mask(), [[33.6, 48], [38.4, 48], [40.5, 100], [31.5, 100]]);
      const b = minus(coatM(98, 2.5, 0.8), gap);
      paint(cv, b, c, { R: 5, group: "top", lines: [...L2([[31, 80, 2], [31, 81, 2], [30, 82, 2]]), ...hl(96, 25, 47, 2)] });
      arms(cv, c, { r0: 5.4, r1: 4.4, t: 1, cuff: 3 });
      paint(cv, sym(poly(mask(), [[30.4, 50], [33.6, 48.5], [34.8, 98], [33, 98], [32.4, 56]])), c, { R: 2, group: "placket" });
    },
  },
  // ===== Hoodie, áo nỉ, áo khoác mỏng =====
  hoodie: {
    name: "Hoodie", colors: ["#f6dcc4", "#ffffff"], tags: tag("common", ["casual", "street"], ["picnic", "travel", "winter"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 78, wide: 1, neck: NECK.crew(), lines: [...hl(64, 32, 40, 1), ...vl(31, 65, 72, 1), ...vl(41, 65, 72, 1), ...hl(76), ...hl(77, 29, 43, 1)] });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1, cuff: 3 });
      hood(cv, c);
      strings(cv, c2, 61);
    },
  },
  ziphoodie: {
    name: "Zip hoodie", colors: ["#c9ccd4", "#e9b44c"], tags: tag("common", ["casual", "sporty"], ["sports", "travel"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 78, wide: 1, neck: NECK.crew(), lines: [...L2([[31, 66, 1], [32, 67, 1], [33, 68, 1], [33, 69, 1], [33, 70, 1]]), ...hl(76), ...hl(77, 29, 43, 1)] });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1, cuff: 3 });
      zipper(cv, c, 52, 77);
      hood(cv, c);
      strings(cv, c, 60);
      btns(cv, c2, [[38.6, 60]], 0.9);
    },
  },
  sweatshirt: {
    name: "Sweatshirt", colors: ["#c9ccd4", "#4a5a8a"], tags: tag("common", ["casual", "sporty", "street"], ["sports", "school", "picnic"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 78, wide: 1, neck: NECK.crew(), lines: [...hl(76), ...hl(77, 29, 43, 1)] });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1, cuff: 3 });
      paint(cv, sym(poly(mask(), [[31.6, 49.5], [36, 48.6], [36, 53], [32.6, 52.2]])), c, { R: 2, group: "neckband", bias: -0.1, lines: [[36, 52, 1]] });
      const p = poly(mask(), [[32, 57], [40, 57], [40, 61], [32, 61]]);
      paint(cv, p, c2, { R: 1, group: "print", lines: [...hl(59, 33, 39, 4)] });
    },
  },
  oversizedhoodie: {
    name: "Oversized hoodie", colors: ["#d7d9de", "#ffffff"], tags: tag("common", ["street", "casual"], ["travel", "winter", "concert"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 84, wide: 2.8, neck: NECK.crew(), lines: [...hl(66, 31, 41, 1), ...vl(30, 67, 76, 1), ...vl(42, 67, 76, 1), ...hl(82, 27, 45, 2), ...hl(83, 27, 45, 1)] });
      arms(cv, c, { r0: 6.8, r1: 5.8, t: 1, cuff: 3.5 });
      hood(cv, c);
      strings(cv, c2, 64);
    },
  },
  croppedhoodie: {
    name: "Cropped hoodie", colors: ["#f7c9cf", "#ffffff"], tags: tag("common", ["y2k", "cute", "sporty"], ["concert", "sports"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 67, wide: 1.2, neck: NECK.crew(), lines: [...hl(65, 29, 43, 2), ...hl(66, 29, 43, 1)] });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1, cuff: 3 });
      hood(cv, c);
      strings(cv, c2, 60);
    },
  },
  halfzip: {
    name: "Half-zip sweatshirt", colors: ["#f2ead8", "#8a6a4a"], tags: tag("common", ["casual", "sporty"], ["winter", "travel"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 78, wide: 1, lines: [...hl(76), ...hl(77, 29, 43, 1)] });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1, cuff: 3 });
      standCollar(cv, c, 45.2);
      zipper(cv, c, 45.5, 59);
      btns(cv, c2, [[36.9, 48]], 0.8);
    },
  },
  windbreaker: {
    name: "Windbreaker", colors: ["#2b3a6b", "#f4f1ec", "#5fa8d3"], tags: tag("common", ["sporty", "street"], ["sports", "rainy", "travel"]),
    draw(cv, [c, c2, c3]) {
      const band = (x, y) => y > 58 && y < 64;
      torso(cv, c, { hem: 80, wide: 1.4, band, c2, lines: [...hl(78, 28, 44, 2), ...hl(79, 28, 44, 1)] });
      tint(cv, area((x, y) => y >= 64 && y < 66), c3, "top");
      arms(cv, c, { r0: 5.8, r1: 4.8, t: 1, band, c2, cuff: 3 });
      standCollar(cv, c, 45);
      zipper(cv, c, 45.5, 79);
      const pk = poly(mask(), [[37.5, 54.5], [41, 54.5], [41, 57], [37.5, 57]]); paint(cv, pk, c, { R: 1, group: "pocket" });
    },
  },
  trackjacket: {
    name: "Track jacket", colors: ["#26305a", "#ffffff"], tags: tag("common", ["sporty", "street"], ["sports", "school"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 78, wide: 0.8, lines: [...hl(76), ...hl(77, 29, 43, 1)] });
      const m = arms(cv, c, { r0: 5.4, r1: 4.4, t: 1, cuff: 3 });
      const st = and(m, stroke(mask(), [23.6, 52.5], [18.4, 70.5], [17.2, 84], 0.75, 0.7));
      tint(cv, st, c2, "slL"); tint(cv, flipX(st), c2, "slR");
      tint(cv, area((x, y) => Math.abs(x - 36) > 6.3 && Math.abs(x - 36) < 7.4 && y > 54), c2, "top");
      standCollar(cv, c, 45.2);
      tint(cv, area((x, y) => y > 45 && y < 46.5), c2, "stand");
      zipper(cv, c2, 46, 77);
    },
  },
  bomber: {
    name: "Bomber jacket", colors: ["#2d3b2f", "#2b2b30", "#d9a441"], tags: tag("common", ["street", "casual"], ["concert", "travel"]),
    draw(cv, [c, c2, c3]) {
      torso(cv, c, { hem: 78, wide: 1.6, lines: L2([[31, 66, 1], [31, 67, 1], [31, 68, 1], [31, 69, 1]]) });
      tint(cv, area((x, y) => y > 75), c2, "top");
      arms(cv, c, { r0: 6, r1: 5, t: 1, cuff: 3, cuffC: c2 });
      standCollar(cv, c2, 46, [...vl(34, 47, 51, 2), ...vl(38, 47, 51, 2)]);
      zipper(cv, c3, 47, 77);
      paint(cv, ellipse(mask(), 32.2, 58.5, 1.8, 1.8), c3, { R: 1, group: "patch" });
    },
  },
  varsity: {
    name: "Varsity jacket", colors: ["#26305a", "#f4ecdc", "#d83a4a"], tags: tag("rare", ["sporty", "street", "y2k"], ["school", "sports", "concert"]),
    draw(cv, [c, c2, c3]) {
      torso(cv, c, { hem: 78, wide: 1.2, lines: [...vl(36, 52, 77, 1), ...btnLines(37, [55, 60, 65, 70], 4)] });
      tint(cv, area((x, y) => y > 74.5), c2, "top"); tint(cv, area((x, y) => y > 75.5 && y < 76.6), c3, "top");
      arms(cv, c2, { r0: 5.8, r1: 4.8, t: 1, cuff: 3, cuffC: c });
      const nb = sym(poly(mask(), [[31, 49.5], [36, 48.5], [36, 53], [32, 51.5]]));
      paint(cv, nb, c, { R: 2, group: "neckband", lines: [...hl(50, 32, 40, 4)] });
      const L = poly(mask(), [[30.6, 56], [32.4, 56], [32.4, 60], [34.4, 60], [34.4, 61.6], [30.6, 61.6]]);
      paint(cv, L, c3, { R: 1, group: "letter" });
    },
  },
  denim: {
    name: "Denim jacket", colors: ["#6f97cf", "#ffffff"], tags: tag("common", ["casual", "street", "vintage"], ["picnic", "travel", "concert"]),
    draw(cv, [c, c2]) {
      torso(cv, c2, { hem: 76, neck: NECK.crew() });
      const gap = poly(mask(), [[34, 48], [38, 48], [38.5, 80], [33.5, 80]]);
      const dl = L2([...vl(32, 59, 76, 2, 1), ...hl(57, 30, 34, 1), ...hl(60, 30, 34, 2), [31, 58, 2], [33, 58, 2], [32, 61, 2], ...hl(74, 29, 34, 2)]);
      torso(cv, c, { hem: 77, wide: 1.2, neck: gap, lines: dl });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1, cuff: 3, lines: [[23, 64, 2], [22, 70, 2], [21, 76, 2]] });
      shirtCollar(cv, c, "dcol");
      btns(cv, "#d9a441", [[33.2, 57.5], [38.8, 57.5], [32.6, 65], [32.6, 71]], 0.7);
    },
  },
  utility: {
    name: "Utility jacket", colors: ["#7b7a4e", "#3a3a30"], tags: tag("common", ["street", "casual"], ["travel", "rainy"]),
    draw(cv, [c, c2]) {
      const pk = (x, y) => [...hl(y, x, x + 4, 1), ...hl(y + 1, x, x + 4, 2), ...vl(x, y + 2, y + 5, 2), ...vl(x + 4, y + 2, y + 5, 2), ...hl(y + 5, x, x + 4, 2)];
      torso(cv, c, { hem: 80, wide: 1.4, lines: [...vl(36, 52, 79, 1), ...pk(31, 55), ...pk(37, 55), ...pk(30.5, 69), ...pk(37.5, 69), ...hl(66, 29, 43, 2)] });
      arms(cv, c, { r0: 5.8, r1: 4.8, t: 1, cuff: 3, lines: [[23, 66, 2], [24, 66, 2], [22, 72, 2]] });
      shirtCollar(cv, c, "ucol");
      btns(cv, c2, [[37, 56], [37, 61], [37, 74]], 0.7);
    },
  },
  // ===== Vest, blazer, áo khoác dài =====
  vest: {
    name: "Formal vest", colors: ["#2b2b36", "#ffffff", "#8a2a3a"], tags: tag("common", ["office", "elegant"], ["interview", "party", "wedding"]),
    draw(cv, [c, c2, c3]) {
      torso(cv, c2, { hem: 76, neck: NECK.crew() });
      arms(cv, c2, { r0: 5, r1: 4.2, t: 1, cuff: 2.5 });
      shirtCollar(cv, c2);
      necktie(cv, c3, 62);
      const v = minus(sym(poly(mask(), [[30.4, 52.5], [33.5, 50.5], [36, 51], [36, 76], [30.5, 78], [30.5, 66], [30.8, 58]])), NECK.v(64, 3.6));
      paint(cv, v, c, { R: 4, group: "vest", lines: [...vl(36, 64, 77, 1), ...L2([[31, 70, 2], [32, 70, 2], [33, 70, 2]])] });
      btns(cv, c, [[36.4, 66.5], [36.4, 70], [36.4, 73.5]], 0.75);
    },
  },
  blazer: {
    name: "School blazer", colors: ["#2b3358", "#ffffff", "#c8323e"], tags: tag("common", ["office", "cute"], ["school", "interview"]),
    draw(cv, [c, c2, c3]) {
      torso(cv, c, { hem: 80, wide: 1.2, lines: [...vl(36, 64, 79, 1), ...L2([[30, 73, 1], [31, 73, 1], [32, 73, 1], [33, 73, 1]]), ...hl(58, 38, 42, 1)] });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1, lines: [[18, 83, 2], [19, 83, 2], [20, 83, 2], [21, 83, 2], [22, 83, 2], [23, 83, 2]] });
      lapels(cv, c, c2, 64);
      shirtCollar(cv, c2, "scol");
      necktie(cv, c3, 63);
      paint(cv, poly(mask(), [[38.6, 59], [41.6, 59], [41.6, 61.6], [40.1, 62.8], [38.6, 61.6]]), "#d9a441", { R: 1, group: "emblem" });
      btns(cv, "#d9a441", [[36.5, 67], [36.5, 71.5]], 0.8);
    },
  },
  suit: {
    name: "Suit jacket", colors: ["#3a3d48", "#ffffff", "#7a1f2e"], tags: tag("common", ["office", "elegant"], ["interview", "wedding", "party"]),
    draw(cv, [c, c2, c3]) {
      torso(cv, c, { hem: 82, wide: 1.2, lines: [...vl(36, 64, 81, 1), ...L2([[30, 74, 1], [31, 74, 1], [32, 74, 1], [33, 74, 1]])] });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1 });
      lapels(cv, c, c2, 65, 1.4);
      shirtCollar(cv, c2, "scol");
      necktie(cv, c3, 64);
      btns(cv, c, [[36.5, 68], [36.5, 72.5]], 0.8);
    },
  },
  trench: {
    name: "Trench coat", colors: ["#cfa978", "#7a5236"], tags: tag("rare", ["elegant", "vintage", "office"], ["rainy", "travel", "interview"]),
    draw(cv, [c, c2]) {
      paint(cv, coatM(98, 4, 1.2), c, { R: 5, group: "top", lines: [...vl(36, 64, 97, 1), ...vl(34, 72, 96, 2, 1), ...hl(96, 25, 47, 2)] });
      tint(cv, area((x, y) => y > 67.5 && y < 70.5), c2, "top");
      arms(cv, c, { r0: 5.8, r1: 4.8, t: 1, cuff: 2, cuffC: c2 });
      paint(cv, sym(poly(mask(), [[27.6, 50.6], [32.4, 49.2], [36.4, 64], [34, 63], [28.8, 54.5]])), c, { R: 2, group: "lapel", bias: 0.06 });
      paint(cv, sym(poly(mask(), [[27.5, 51.5], [31, 50.6], [31.4, 52.4], [28, 53.2]])), c, { R: 1, group: "epaulet" });
      btns(cv, c2, [[33.6, 58], [38.4, 58], [33.6, 63.5], [38.4, 63.5], [33.6, 74], [38.4, 74]], 0.75);
      btns(cv, "#d9a441", [[36, 69]], 1);
    },
  },
  peacoat: {
    name: "Pea coat", colors: ["#26305a", "#2b2b30"], tags: tag("common", ["elegant", "vintage"], ["winter", "travel", "date"]),
    draw(cv, [c, c2]) {
      paint(cv, coatM(90, 2.5, 1.2), c, { R: 5, group: "top", lines: [...vl(38, 64, 89, 1), ...L2([[30, 76, 1], [31, 76, 1], [32, 77, 1]]), ...hl(88, 26, 46, 2)] });
      arms(cv, c, { r0: 5.8, r1: 4.8, t: 1, lines: [[18, 83, 2], [19, 83, 2], [20, 83, 2], [21, 83, 2], [22, 83, 2], [23, 83, 2]] });
      paint(cv, sym(poly(mask(), [[27.4, 50.4], [33, 47.5], [36, 48], [36.2, 59], [33.6, 59], [29, 55]])), c, { R: 2, group: "lapel", bias: 0.07 });
      paint(cv, poly(mask(), [[34.4, 49.6], [37.6, 49.6], [36, 54]]), "#ffffff", { R: 1, group: "inner" });
      btns(cv, c2, [[33.4, 63], [40.6, 63], [33.4, 69], [40.6, 69], [33.4, 75], [40.6, 75]], 0.95);
    },
  },
  duffel: {
    name: "Duffel coat", colors: ["#c99a5e", "#5a3a26"], tags: tag("common", ["vintage", "cute", "casual"], ["winter", "school"]),
    draw(cv, [c, c2]) {
      paint(cv, coatM(90, 2.5, 1.2), c, { R: 5, group: "top", lines: [...vl(36, 52, 89, 1), ...L2([...hl(76, 30, 34, 2), ...vl(30, 77, 82, 2), ...vl(34, 77, 82, 2)]), ...hl(88, 26, 46, 2)] });
      arms(cv, c, { r0: 5.8, r1: 4.8, t: 1, cuff: 2.5 });
      hood(cv, c);
      const tg = mask(); for (const y of [56, 62, 68]) { poly(tg, [[34.2, y - 0.8], [37.8, y - 0.8], [37.8, y + 0.8], [34.2, y + 0.8]]); }
      paint(cv, tg, "#f2e6cf", { R: 1, group: "toggle" });
      ink(cv, area((x, y) => [56, 62, 68].some((t) => Math.abs(y - t) < 0.5) && ((x > 31.5 && x < 34.2) || (x > 37.8 && x < 40.5))), c2, 2);
    },
  },
  puffer: {
    name: "Puffer jacket", colors: ["#f2f2f4"], tags: tag("rare", ["sporty", "street", "casual"], ["winter", "travel"]),
    draw(cv, [c]) {
      const ql = []; for (const y of [57, 63, 69, 75]) ql.push(...hl(y, 26, 46, 1));
      torso(cv, c, { hem: 80, wide: 3, lines: [...ql, ...vl(36, 52, 79, 1), ...hl(79, 26, 46, 1)] });
      const sl = []; for (const [x, y] of [[23, 62], [22, 68], [21, 74], [20, 80]]) for (let k = -4; k <= 4; k++) sl.push([x + k, y + (k > 0 ? 1 : 0), 1]);
      arms(cv, c, { r0: 6.8, r1: 6, t: 1, lines: sl, cuff: 2 });
      standCollar(cv, c, 44.6, hl(48, 32, 40, 2));
    },
  },
  parka: {
    name: "Parka", colors: ["#6b6b3e", "#f4ead8"], tags: tag("common", ["street", "casual"], ["winter", "travel", "rainy"]),
    draw(cv, [c, c2]) {
      paint(cv, coatM(90, 2.2, 1.6), c, { R: 5, group: "top", lines: [...vl(36, 52, 89, 1), ...L2([...hl(74, 30, 34, 1), ...hl(75, 30, 34, 2), ...vl(30, 76, 81, 2), ...vl(34, 76, 81, 2)]), ...hl(68, 28, 44, 2), ...hl(88, 26, 46, 2)] });
      arms(cv, c, { r0: 6, r1: 5, t: 1, cuff: 2.5 });
      const fur = mask(); for (let a = 0; a <= 1; a += 0.1) { const x = 27.4 + a * 17.2, y = 51.5 - Math.sin(a * Math.PI) * 6; ellipse(fur, x, y, 2.6, 2.6); }
      minus(fur, poly(mask(), [[34, 44], [38, 44], [38, 50], [34, 50]]));
      paint(cv, fur, c2, { R: 2, group: "fur", lines: [[30, 50, 2], [33, 47, 2], [39, 47, 2], [42, 50, 2], [31, 53, 2], [41, 53, 2]] });
      paint(cv, poly(mask(), [[37.2, 55], [39.6, 55], [39.6, 58.4], [37.2, 58.4]]), "#d9a441", { R: 1, group: "badge" });
    },
  },
  woolcoat: {
    name: "Wool coat", colors: ["#8a6650", "#f4f1ec"], tags: tag("common", ["elegant", "office"], ["winter", "interview", "date"]),
    draw(cv, [c, c2]) {
      paint(cv, coatM(98, 3.5, 1.2), c, { R: 5, group: "top", lines: [...vl(36.5, 62, 97, 1), ...L2([...hl(76, 30, 34, 1)]), ...hl(96, 25, 47, 2)] });
      paint(cv, poly(mask(), [[32.6, 48.6], [39.4, 48.6], [36, 60]]), c2, { R: 2, group: "inner" });
      arms(cv, c, { r0: 5.8, r1: 4.8, t: 1 });
      paint(cv, sym(poly(mask(), [[27.4, 50.6], [32.6, 48.8], [36.2, 61], [34.4, 61], [28.6, 55]])), c, { R: 2, group: "lapel", bias: 0.06 });
      btns(cv, "#2b2b30", [[37.4, 64], [37.4, 70], [37.4, 76]], 0.85);
    },
  },
  capelet: {
    name: "Capelet", colors: ["#f8f4ee", "#c8323e"], tags: tag("rare", ["cute", "elegant", "fantasy"], ["holiday", "winter", "party"]),
    draw(cv, [c, c2]) {
      torso(cv, c, { hem: 76, neck: NECK.crew() });
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, cuff: 2.5 });
      const cp = sym(poly(mask(), [[32.6, 47.8], [36, 47.6], [36, 72], [27, 71.5], [18.4, 70], [20.8, 61], [26.6, 51.6]]));
      const cl = []; for (const k of [-2, -1, 1, 2]) for (let y = 58; y <= 70; y++) cl.push([Math.round(36 + k * (3.2 + (y - 50) * 0.32)), y, 2]);
      paint(cv, cp, c, { R: 4, group: "cape", lines: cl });
      const fur = mask(); for (let x = 19; x <= 53; x += 2.2) ellipse(fur, x, 71 + Math.abs(x - 36) * -0.06, 1.6, 1.6);
      paint(cv, fur, c, { R: 1.5, group: "capeFur", bias: 0.1 });
      ribbon(cv, c2, 52, 1.05);
    },
  },
  cloak: {
    name: "Hooded cloak", colors: ["#26305a", "#b8323e", "#d9a441"], tags: tag("super", ["fantasy", "vintage"], ["halloween", "winter", "holiday"]),
    draw(cv, [c, c2, c3]) {
      torso(cv, c2, { hem: 78, neck: NECK.crew() });
      const cp = minus(sym(poly(mask(), [[31.6, 47.4], [36, 47], [36, 104], [24, 104], [16, 100], [17, 72], [21, 60], [26.4, 51.2]])), poly(mask(), [[35, 52], [37, 52], [41, 104], [31, 104]]));
      const cl = []; for (const k of [-2, -1, 1, 2]) for (let y = 64; y <= 102; y++) { const x = Math.round(36 + k * (3.6 + (y - 50) * 0.22)); if (Math.abs(x - 36) > 2 + (y - 52) * 0.1) cl.push([x, y, 2]); }
      paint(cv, cp, c, { R: 5, group: "cloak", lines: cl, bias: -0.05 });
      paint(cv, minus(sym(poly(mask(), [[26.4, 52.5], [28, 46.6], [32, 44], [36, 43.6], [36, 46.4], [32.6, 47.4], [31, 52.5], [29.5, 55.5]])), poly(mask(), [[34.6, 45], [37.4, 45], [37.4, 53], [34.6, 53]])), c, { R: 3, group: "hood", bias: -0.05 });
      paint(cv, ellipse(mask(), 36, 51.6, 1.9, 1.9), c3, { R: 1, group: "clasp", lines: [[35, 50, 5]] });
    },
  },
  poncho: {
    name: "Poncho", colors: ["#f2e3cc", "#c8505a", "#4f6f9a"], tags: tag("rare", ["boho", "vintage"], ["travel", "picnic", "beach"]),
    draw(cv, [c, c2, c3]) {
      const pm = sym(poly(mask(), [[32.6, 47.8], [36, 47.6], [36, 86], [30, 83], [18, 74.5], [20.6, 64], [26.6, 51.6]]));
      minus(pm, NECK.crew());
      paint(cv, pm, c, { R: 4, group: "poncho", lines: hl(55, 26, 46, 2) });
      tint(cv, area((x, y) => { const z = y - 60 - Math.abs(((x - 36 + 60) % 4) - 2) * 1.1; return z > 0 && z < 2; }), c2, "poncho");
      tint(cv, area((x, y) => { const z = y - 68 - Math.abs(((x - 36 + 60) % 4) - 2) * 1.1; return z > 0 && z < 1.8; }), c3, "poncho");
      tint(cv, area((x, y) => { const z = y - 75 - Math.abs(((x - 36 + 60) % 4) - 2) * 1.1; return z > 0 && z < 2; }), c2, "poncho");
      const fr = mask(); for (let x = 19; x <= 53; x += 1.6) { const y = 75 + (18 - Math.abs(x - 36)) * 0.55; stroke(fr, [x, y - 1], [x, y + 0.6], [x, y + 2], 0.45, 0.45); }
      ink(cv, fr, c, 2);
    },
  },
};
