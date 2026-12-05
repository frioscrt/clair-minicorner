// Phụ kiện: khuyên tai, dây chuyền, vòng/nhẫn, kính, túi, khác (khăn, găng, thắt lưng, ô...), lớp sau lưng (áo choàng, cánh).
// Món nào có back() thì phần đó vẽ sau người (sau cả tóc), draw() vẽ phía trước.
import { mask, ellipse, poly, stroke, flipX, paint, union, mirror, ink, HAND } from "../dang.js";
import { tag } from "../the.js";

const ring = (cx, cy, rx, ry, t = 1) => { const m = ellipse(mask(), cx, cy, rx, ry), n = ellipse(mask(), cx, cy, rx - t, ry - t); for (let i = 0; i < m.length; i++) if (n[i]) m[i] = 0; return m; };
const litTone = (cx, cy) => (x, y) => (x + 0.5 < cx && y + 0.5 < cy ? 5 : x + 0.5 > cx && y + 0.5 > cy ? 2 : 3);

export const earrings = {
  hoop: { name: "Hoop earrings", colors: ["#ffd36b"], tags: tag("common", ["street", "boho", "y2k"], ["party", "concert", "beach"]), draw(cv, [c]) {
    // vẽ to hơn thật để nhìn rõ trên người cao 134 điểm ảnh
    for (const x of [20.5, 51.5]) {
      ink(cv, ring(x, 41, 2.8, 3.2, 1.1), c, litTone(x, 41));
      ink(cv, ellipse(mask(), x, 37.2, 0.9, 0.9), c, 4);
    }
  } },
};

export const necklace = {
  heart: { name: "Heart necklace", colors: ["#f4f1ec", "#e0485e"], tags: tag("common", ["cute", "elegant"], ["date", "party"]), draw(cv, [c, c2]) {
    const chain = stroke(mask(), [30.5, 50.5], [36, 63], [41.5, 50.5], 0.5, 0.5);
    ink(cv, chain, c, (x, y) => ((x + y) % 2 ? 4 : 2));
    const h = ellipse(mask(), 34.9, 58.6, 1.7, 1.7); ellipse(h, 37.1, 58.6, 1.7, 1.7); poly(h, [[33.2, 59.2], [38.8, 59.2], [36, 62.6]]);
    paint(cv, h, c2, { R: 1.5, group: "pendant", lines: [[35, 58, 5]] });
  } },
};

export const bracelet = {
  bangle: { name: "Bangle", colors: ["#ffd36b"], tags: tag("common", ["boho", "elegant"], ["beach", "party"]), draw(cv, [c]) {
    const m = ring(HAND[0], HAND[1] - 3.4, 4, 1.8, 1.3);
    ink(cv, m, c, (x, y) => (y + 0.5 < HAND[1] - 3.4 ? 4 : x < HAND[0] ? 3 : 2));
  } },
};

export const glasses = {
  round: { name: "Round glasses", colors: ["#3a2b2b"], tags: tag("common", ["vintage", "office"], ["interview", "school"]), draw(cv, [c]) {
    const m = union(ring(27.5, 32.5, 5.2, 4.8, 1), ring(44.5, 32.5, 5.2, 4.8, 1));
    poly(m, [[32, 31], [40, 31], [40, 32], [32, 32]]);
    poly(m, [[20, 30.5], [22.6, 30.5], [22.6, 31.5], [20, 31.5]]); poly(m, [[49.4, 30.5], [52, 30.5], [52, 31.5], [49.4, 31.5]]);
    ink(cv, m, c, 1);
  } },
};

export const bag = {
  crossbody: { name: "Crossbody bag", colors: ["#e86a3a", "#ffd36b"], tags: tag("common", ["casual", "street"], ["travel", "picnic", "date"]), draw(cv, [c, c2]) {
    ink(cv, stroke(mask(), [44, 51], [37, 64], [30, 78], 0.8, 0.8), c, (x, y) => ((x + y) % 3 ? 2 : 1));
    const body = poly(mask(), [[23, 78], [35, 78], [35.5, 88], [22.5, 88]]);
    paint(cv, body, c, { R: 3, group: "bag" });
    const flap = poly(mask(), [[23, 78], [35, 78], [35, 82.5], [29, 84.5], [23, 82.5]]);
    paint(cv, flap, c, { R: 2, group: "bagflap", bias: 0.08 });
    paint(cv, ellipse(mask(), 29, 84, 1.3, 1.3), c2, { R: 1, group: "buckle" });
  } },
};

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
};

export const back = {
  cape: { name: "Cape", colors: ["#33416e", "#e0485e"], tags: tag("rare", ["fantasy", "elegant"], ["halloween", "party"]),
    back(cv, [c]) {
      const m = poly(mask(), [[25, 49], [47, 49], [56, 70], [64, 116], [8, 116], [16, 70]]);
      const ln = []; for (const k of [-2, -1, 1, 2]) for (let y = 64; y <= 114; y++) ln.push([Math.round(36 + k * (4 + (y - 50) * 0.16)), y, 2]);
      paint(cv, m, c, { R: 4, group: "cape", lines: ln, bias: -0.1 });
    },
    draw(cv, [c, c2]) {
      const col = mirror(poly(mask(), [[26, 50], [33, 48.5], [34, 54], [28, 56]]));
      paint(cv, col, c, { R: 2, group: "capeCol" });
      paint(cv, ellipse(mask(), 36, 53, 1.8, 1.8), c2, { R: 1, group: "clasp", lines: [[35, 52, 5]] });
    } },
  wings: { name: "Angel wings", colors: ["#ffffff"], tags: tag("super", ["fantasy", "cute"], ["halloween", "holiday", "party"]),
    back(cv, [c]) {
      const m = mask();
      const F = [[[31, 56], [16, 24], [3, 14], 6.5, 2.5], [[31, 58], [12, 36], [1, 30], 6.5, 2.5], [[31, 60], [10, 48], [1, 47], 6, 2.2], [[31, 62], [12, 60], [2, 64], 5.5, 2], [[31, 64], [16, 70], [6, 80], 5, 1.8]];
      for (const [a, b, e, r0, r1] of F) stroke(m, a, b, e, r0, r1);
      const ln = []; for (const [a, b, e] of F) for (let t = 0.35; t < 0.95; t += 0.06) {
        const u = 1 - t; ln.push([Math.round(u * u * a[0] + 2 * u * t * b[0] + t * t * e[0]), Math.round(u * u * a[1] + 2 * u * t * b[1] + t * t * e[1] + 2), 2]);
      }
      paint(cv, m, c, { R: 3, group: "wingL", lines: ln });
      paint(cv, flipX(m), c, { R: 3, group: "wingR", lines: ln.map(([x, y, t]) => [71 - x, y, t]) });
    },
    draw() {} },
};
