// Tóc. Mỗi kiểu có back (lớp sau người), front (mái, lọn hai bên) và ties (chỗ buộc dây/chun).
import { W, mask, ellipse, stroke, flipX, clip, paint, get } from "../dang.js";
import { XF } from "../hd.js";
import { tag } from "../the.js";

function hairFront(cv, c, sideLen, ids) {
  const cap = clip(ellipse(mask(), 36, 25.5, 17.5, 16.5), (x, y) => y < 18);
  ids.push(paint(cv, cap, c, { R: 12, group: "hair", maxTone: 3 }));
  const locks = [
    [[35, 11], [34, 19], [32.5, 27], 5], [[28.5, 12], [26.5, 20], [25.5, 29], 5], [[43, 12], [45, 20], [46, 29], 5],
    [[23.5, 15], [21, 24], [21, 34], 4.4], [[48.5, 15], [51, 24], [51, 34], 4.4], [[39.5, 12], [40.5, 19], [39.5, 25], 4],
  ];
  const lockIds = [];
  for (const [a, b, e, r] of locks) lockIds.push(paint(cv, stroke(mask(), a, b, e, r, 0.6), c, { R: 3, group: "hair", innerLine: 1, maxTone: 3 }));
  ids.push(...lockIds);
  if (sideLen) {
    const side = stroke(mask(), [22, 20], [17, 20 + sideLen * 0.45], [19.5, 20 + sideLen], 4.5, 1);
    ids.push(paint(cv, side, c, { R: 3, group: "hair", maxTone: 3 }), paint(cv, flipX(side), c, { R: 3, group: "hair", maxTone: 3 }));
  }
  for (const id of lockIds) {                       // khe tách giữa các lọn mái
    const m = cv.pieces[id].m;
    for (let y = Math.floor(XF.fwd(36, 14)[1]); y < XF.fwd(36, 34)[1]; y++) for (let x = 1; x < W; x++)
      if (get(m, x, y) && !get(m, x - 1, y) && cv.owner[y * W + x - 1] >= 0) cv.tone[y * W + x] = 1;
  }
}
// tóc sau ghép từ nhiều lọn để mép ngoài lượn sóng, đuôi so le
function lockMass(cv, c, list) {
  const m = ellipse(mask(), 36, 27, 20.5, 21);
  for (const [a, b, e, r0, r1] of list) { stroke(m, a, b, e, r0, r1); const f = (p) => [71 - p[0], p[1]]; stroke(m, f(a), f(b), f(e), r0, r1); }
  const id = paint(cv, m, c, { R: 7, group: "hair", bias: -0.18, maxTone: 3 });
  for (const [a, b, e] of list) for (const f of [(p) => p, (p) => [71 - p[0], p[1]]]) {   // sợi tóc tối dọc theo từng lọn
    const sm = stroke(mask(), f([a[0] + 2, a[1] + 6]), f([b[0] + 1.5, b[1]]), f([e[0] + 1, e[1] - 4]), 0.5, 0.5);
    for (let i = 0; i < sm.length; i++) if (sm[i] && cv.owner[i] === id && cv.tone[i] > 1) cv.tone[i] = 1;
  }
  return id;
}

export const hair = {
  long: {
    name: "Long", tags: tag("common", ["casual", "cute"], [], true),
    ties: [[19.5, 70], [52.5, 70]],
    back: (cv, c) => lockMass(cv, c, [
      [[22, 30], [15, 55], [18, 96], 6.5, 1.5], [[26, 34], [20, 62], [24, 99], 6, 1.5],
      [[30, 36], [26, 64], [29, 94], 5.5, 1.5], [[18, 28], [12, 50], [15, 86], 5, 1.2],
    ]),
    front: (cv, c, ids) => hairFront(cv, c, 54, ids),
  },
  bob: {
    name: "Bob", tags: tag("common", ["casual", "office"], [], true),
    ties: [[19.5, 43], [52.5, 43]],
    back: (cv, c) => lockMass(cv, c, [
      [[21, 30], [16, 42], [21, 52], 6.5, 3], [[26, 32], [21, 46], [26, 53], 6, 2.5], [[31, 34], [28, 46], [31, 51], 5, 2],
    ]),
    front: (cv, c, ids) => hairFront(cv, c, 26, ids),
  },
  twintail: {
    name: "Twin tails", tags: tag("common", ["cute"], ["school"], true),
    ties: [[17.5, 21], [54.5, 21]], tiesOnTop: true,
    back: (cv, c) => {
      const id = lockMass(cv, c, [[[24, 30], [21, 38], [24, 46], 5, 2]]);
      const tail = stroke(mask(), [17, 22], [6, 48], [13, 84], 6.5, 1.5);
      stroke(tail, [16, 26], [9, 55], [18, 78], 4.5, 1);
      paint(cv, tail, c, { R: 5, group: "hairT", maxTone: 3, bias: -0.08 });
      paint(cv, flipX(tail), c, { R: 5, group: "hairT2", maxTone: 3, bias: -0.08 });
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, 18, ids),
  },
};
