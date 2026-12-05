// Lina bản lớn và tủ đồ. Mỗi món là một hàm vẽ các mảnh của nó lên bức vẽ.
// look = { skin, eye, hair:{id,color,color2}, top, bottom, dress, socks, shoes, acc: {id,colors:[...]} }
// Có dress thì bỏ qua top và bottom.
import { W, H, mask, ellipse, poly, stroke, mirror, flipX, clip, union, canvas, paint, castShadow, dot, render, get } from "./hd.js";

// ---------- dáng người (đồ bám theo các đường này) ----------
const ARM = [[28, 54], [22.5, 71], [21, 86]];      // vai -> khuỷu -> cổ tay (tay trái; tay phải soi gương)
const HAND = [21, 90.5];
const LEG = [[31, 80], [30.6, 104], [30.2, 130]];   // hông -> gối -> mắt cá
const both = (m) => union(m, flipX(m));
const legPart = (r0, r1, y0 = 0, y1 = H) => clip(both(stroke(mask(), LEG[0], LEG[1], LEG[2], r0, r1)), (x, y) => y >= y0 && y <= y1);
const sym = (m) => mirror(m);
const L2 = (pts) => pts.flatMap(([x, y, t]) => [[x, y, t], [71 - x, y, t]]);   // nét chi tiết hai bên

// ---------- tóc ----------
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
    for (let y = 14; y < 34; y++) for (let x = 1; x < W; x++)
      if (get(m, x, y) && !get(m, x - 1, y) && cv.owner[y * W + x - 1] >= 0) cv.tone[y * W + x] = 1;
  }
}
function hairShine(cv, ids) {
  for (let x = 24; x <= 49; x++) {
    const y = Math.round(15 + ((x - 36.5) / 12) ** 2 * 4);
    if ((x + 1) % 5 === 0) continue;
    for (const yy of [y, y + 1]) { const i = yy * W + x; if (ids.includes(cv.owner[i]) && cv.tone[i] > 1) cv.tone[i] = yy === y ? 5 : 4; }
  }
}
// tóc sau ghép từ nhiều lọn để mép ngoài lượn sóng, đuôi so le
function lockMass(cv, c, list) {
  const m = ellipse(mask(), 36, 27, 20.5, 21);
  for (const [a, b, e, r0, r1] of list) { stroke(m, a, b, e, r0, r1); const f = (p) => [71 - p[0], p[1]]; stroke(m, f(a), f(b), f(e), r0, r1); }
  const id = paint(cv, m, c, { R: 7, group: "hair", bias: -0.18, maxTone: 3 });
  for (const [a, b, e] of list) for (const f of [(p) => p, (p) => [71 - p[0], p[1]]]) {   // sợi tóc tối dọc theo từng lọn
    const sm = stroke(mask(), f([a[0] + 2, a[1] + 6]), f([b[0] + 1.5, b[1]]), f([e[0] + 1, e[1] - 4]), 0.5, 0.5);
    for (let i = 0; i < W * H; i++) if (sm[i] && cv.owner[i] === id && cv.tone[i] > 1) cv.tone[i] = 1;
  }
  return id;
}
export const HAIR = {
  long: {
    name: "Long",
    back: (cv, c) => lockMass(cv, c, [
      [[22, 30], [15, 55], [18, 96], 6.5, 1.5], [[26, 34], [20, 62], [24, 99], 6, 1.5],
      [[30, 36], [26, 64], [29, 94], 5.5, 1.5], [[18, 28], [12, 50], [15, 86], 5, 1.2],
    ]),
    front: (cv, c, ids) => hairFront(cv, c, 54, ids),
  },
  bob: {
    name: "Bob",
    back: (cv, c) => lockMass(cv, c, [
      [[21, 30], [16, 42], [21, 52], 6.5, 3], [[26, 32], [21, 46], [26, 53], 6, 2.5], [[31, 34], [28, 46], [31, 51], 5, 2],
    ]),
    front: (cv, c, ids) => hairFront(cv, c, 26, ids),
  },
  twintail: {
    name: "Twin tails",
    back: (cv, c) => {
      const id = lockMass(cv, c, [[[24, 30], [21, 38], [24, 46], 5, 2]]);
      const tail = stroke(mask(), [17, 22], [6, 48], [13, 84], 6.5, 1.5);
      stroke(tail, [16, 26], [9, 55], [18, 78], 4.5, 1);
      paint(cv, tail, c, { R: 5, group: "hairT", maxTone: 3, bias: -0.08 });
      paint(cv, flipX(tail), c, { R: 5, group: "hairT2", maxTone: 3, bias: -0.08 });
      return id;
    },
    front: (cv, c, ids, c2) => {
      hairFront(cv, c, 18, ids);
      const tie = ellipse(mask(), 17.5, 21, 2.6, 2.6);
      paint(cv, tie, c2 || "#ff7aa0", { R: 2, group: "tie" });
      paint(cv, flipX(tie), c2 || "#ff7aa0", { R: 2, group: "tie2" });
    },
  },
};

// ---------- áo ----------
function torsoMask(yBot = 75, wide = 0) {
  return sym(poly(mask(), [[27 - wide, 51], [36, 49], [36, yBot], [29.5 - wide, yBot], [30.5 - wide * 0.6, 66], [29 - wide, 58]]));
}
function sleeves(cv, c, r0, r1, t1 = 1, puff = 0, lines = []) {
  // tay áo theo đường tay, t1 = độ dài (1 = tới cổ tay)
  const [a, b, e] = ARM, lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const b2 = lerp(a, b, t1), e2 = lerp(lerp(a, b, t1), lerp(b, e, t1), t1);
  const m = stroke(mask(), a, b2, e2, r0, r1);
  if (puff) ellipse(m, 27, 56, 5.5 * puff, 6 * puff);
  paint(cv, m, c, { R: 4, group: "slL", lines });
  paint(cv, flipX(m), c, { R: 4, group: "slR", lines: lines.map(([x, y, t]) => [71 - x, y, t]) });
}
export const TOPS = {
  sailor: {
    name: "Sailor blouse", colors: ["#f4f1ec", "#33416e", "#e0485e"],
    draw(cv, [c, c2, c3]) {
      const tl = [[36, 60, 2], [36, 66, 2], [36, 72, 2]];
      for (let y = 56; y <= 74; y++) tl.push([37, y, 2]);
      for (let x = 30; x <= 42; x++) tl.push([x, 74, 2]);
      paint(cv, torsoMask(), c, { R: 6, group: "top", lines: tl });
      sleeves(cv, c, 5.2, 4, 1, 1, [[24, 66, 2], [25, 67, 2], [23, 74, 2], [24, 75, 2]]);
      const cuff = poly(mask(), [[16.8, 83], [25.3, 83], [25.5, 87], [16.5, 87]]);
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
    name: "T-shirt", colors: ["#ffffff", "#ff7aa0"],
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
    name: "Knit sweater", colors: ["#f2c6a0"],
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
};

// ---------- quần váy ----------
export const BOTTOMS = {
  pleated: {
    name: "Pleated skirt", colors: ["#3d4f86"],
    draw(cv, [c]) {
      const m = poly(mask(), [[29, 71], [43, 71], [51, 98], [21, 98]]);
      const sk = [];
      for (let k = -3; k <= 3; k++) for (let y = 74; y <= 97; y++) {
        const x = Math.round(36 + k * (2.2 + ((y - 72) / 26) * 2));
        sk.push([x, y, 1], k % 2 === 0 ? [x + 1, y, 2] : [x - 1, y, 4]);
      }
      for (let x = 29; x <= 43; x++) sk.push([x, 73, 2]);
      paint(cv, m, c, { R: 4, group: "bottom", lines: sk });
    },
  },
  jeans: {
    name: "Jeans", colors: ["#5d84c8"],
    draw(cv, [c]) {
      const m = union(sym(poly(mask(), [[28.5, 71], [36, 71], [36, 86], [27, 86]])), legPart(5.6, 4, 0, 128));
      const jl = [];
      for (let x = 29; x <= 43; x++) jl.push([x, 73, 2]);
      for (let y = 74; y <= 84; y++) jl.push([36, y, 2]);
      jl.push(...L2([[29, 75, 2], [30, 76, 2], [31, 77, 2], [32, 77, 2]]));            // túi
      for (let y = 88; y <= 126; y++) jl.push(...L2([[33, y, y % 4 ? 3 : 2]]));          // đường may
      for (let x = 26; x <= 35; x++) jl.push(...L2([[x, 125, 4]]));                     // gấu gập
      paint(cv, m, c, { R: 4, group: "bottom", lines: jl });
    },
  },
  shorts: {
    name: "Shorts", colors: ["#f2d36b"],
    draw(cv, [c]) {
      const m = union(sym(poly(mask(), [[28.5, 71], [36, 71], [36, 84], [27, 84]])), legPart(6, 5, 0, 90));
      const jl = []; for (let x = 29; x <= 43; x++) jl.push([x, 73, 2]);
      for (let y = 74; y <= 82; y++) jl.push([36, y, 2]);
      for (let x = 25; x <= 36; x++) jl.push(...L2([[x, 88, 4]]));
      paint(cv, m, c, { R: 4, group: "bottom", lines: jl });
    },
  },
};

// ---------- váy liền ----------
export const DRESSES = {
  sundress: {
    name: "Sundress", colors: ["#ff9fb8", "#ffffff"],
    draw(cv, [c, c2]) {
      const strap = sym(poly(mask(), [[29.5, 50], [31, 50], [31.5, 56], [30, 56]]));
      paint(cv, strap, c, { R: 1, group: "strap" });
      const bodice = sym(poly(mask(), [[28.5, 55], [36, 57], [36, 72], [30, 72], [30.8, 64]]));
      const skirt = poly(mask(), [[29.5, 71], [42.5, 71], [53, 104], [19, 104]]);
      const sl = [];
      for (const k of [-2, -1, 0, 1, 2]) for (let y = 76; y <= 102; y++) sl.push([Math.round(36 + k * (3 + ((y - 72) / 32) * 4)), y, 2]);
      for (let x = 20; x <= 52; x++) sl.push([x, 102, 4]);
      paint(cv, union(bodice, skirt), c, { R: 5, group: "dress", lines: sl });
      const belt = poly(mask(), [[29.6, 70], [42.4, 70], [42.5, 73], [29.5, 73]]);
      paint(cv, belt, c2, { R: 1, group: "belt" });
      const bow = ellipse(mask(), 39, 71.5, 2.2, 1.8); ellipse(bow, 43, 71.5, 2.2, 1.8);
      paint(cv, bow, c2, { R: 1, group: "beltbow" });
    },
  },
};

// ---------- tất, giày ----------
export const SOCKS = {
  none: { name: "None", colors: [], draw() {} },
  knee: { name: "Knee socks", colors: ["#f6f4f0"], draw: (cv, [c]) => paint(cv, legPart(5, 3.2, 113), c, { R: 3, group: "sock" }) },
  thigh: { name: "Thigh-highs", colors: ["#2d2a3a"], draw: (cv, [c]) => {
    const top = []; for (let x = 26; x <= 35; x++) top.push([x, 97, 4]);
    paint(cv, legPart(5, 3.2, 95), c, { R: 3, group: "sock", lines: L2(top) });
  } },
};
export const SHOES = {
  boots: {
    name: "Boots", colors: ["#6a4332"],
    draw(cv, [c]) {
      const m = both(poly(mask(), [[26.5, 119], [34.8, 119], [34.6, 133], [35.2, 137], [34.2, 140], [25.6, 140], [25, 137.5], [26.6, 134], [27, 128]]));
      const bl = [];
      for (let x = 27; x <= 34; x++) bl.push(...L2([[x, 121, 2]]));
      for (let x = 25; x <= 35; x++) bl.push(...L2([[x, 139, 1]]));
      for (let y = 123; y <= 133; y++) bl.push(...L2([[28, y, 4]]));
      paint(cv, m, c, { R: 3, group: "shoes", lines: bl });
    },
  },
  sneakers: {
    name: "Sneakers", colors: ["#ff7aa0", "#ffffff"],
    draw(cv, [c, c2]) {
      const m = both(poly(mask(), [[27, 129], [33.8, 129], [34.4, 134], [35.4, 138], [24.6, 138], [25.2, 134]]));
      paint(cv, m, c, { R: 3, group: "shoes", lines: L2([[28, 131, 5], [29, 132, 5], [30, 131, 5], [31, 132, 5], [32, 131, 5]]) });
      const sole = both(poly(mask(), [[24.5, 137], [35, 137], [35, 140], [24.5, 140]]));
      paint(cv, sole, c2, { R: 2, group: "sole" });
    },
  },
  maryjane: {
    name: "Mary Janes", colors: ["#2b2230"],
    draw(cv, [c]) {
      const m = both(poly(mask(), [[26.5, 133], [34, 133], [34.8, 136], [35.3, 140], [24.8, 140], [25.4, 136]]));
      const strap = both(poly(mask(), [[26.8, 131], [34, 131], [34, 132.6], [26.8, 132.6]]));
      paint(cv, union(m, strap), c, { R: 3, group: "shoes", lines: L2([[30, 134, 5], [29, 135, 4], [31, 135, 4]]) });
    },
  },
};

// ---------- phụ kiện ----------
export const ACCS = {
  none: { name: "None", colors: [], draw() {} },
  headband: { name: "Headband", colors: ["#9fd0f0"], draw(cv, [c], hairM) {
    const band = clip(stroke(mask(), [21, 19], [36, 8.5], [51, 19], 1.1, 1.1), (x, y) => get(hairM, x, y));
    paint(cv, band, c, { R: 1, group: "acc", noLine: true, maxTone: 3, bias: 0.3 });
  } },
  bow: { name: "Big bow", colors: ["#e0485e"], draw(cv, [c]) {
    const m = poly(mask(), [[47, 13], [40, 7], [40.5, 17]]); poly(m, [[47, 13], [55, 7], [54, 18]]);
    ellipse(m, 47, 13, 2.4, 2.4); poly(m, [[46, 14], [43, 22], [46, 21]]); poly(m, [[48, 14], [51, 22], [48.5, 21]]);
    paint(cv, m, c, { R: 2.5, group: "acc", lines: [[43, 11, 2], [44, 12, 2], [51, 11, 2], [50, 12, 2]] });
  } },
  beret: { name: "Beret", colors: ["#c8475a"], draw(cv, [c]) {
    const m = ellipse(mask(), 33, 11, 19, 7); ellipse(m, 33, 3.5, 1.6, 1.6);
    paint(cv, m, c, { R: 5, group: "acc", lines: Array.from({ length: 30 }, (_, i) => [18 + i, 16, 2]) });
  } },
};

// ---------- thân, mặt ----------
function body(cv, skin) {
  const ids = {};
  ids.legs = paint(cv, legPart(5, 3.2), skin, { kind: "skin", R: 3, group: "legs" });
  const arm = stroke(mask(), ARM[0], ARM[1], ARM[2], 3.6, 2.8);
  paint(cv, arm, skin, { kind: "skin", R: 2.5, group: "armL" });
  paint(cv, flipX(arm), skin, { kind: "skin", R: 2.5, group: "armR" });
  paint(cv, torsoMask(78, -0.5), skin, { kind: "skin", R: 6, group: "skin", soft: true });
  ids.neck = paint(cv, poly(mask(), [[33, 40], [39, 40], [39, 52], [33, 52]]), skin, { kind: "skin", R: 2, group: "skin", bias: -0.1 });
  const head = sym(poly(ellipse(mask(), 36, 27, 16, 16.5), [[20.2, 30], [36, 30], [36, 46.5], [33, 45.5], [26, 41], [21.5, 36]]));
  ids.head = paint(cv, head, skin, { kind: "skin", R: 14, soft: true, group: "skin" });
  castShadow(cv, ids.head, { dx: 0, dy: 3, onto: [ids.neck] });
  return ids;
}
function hands(cv, skin) {
  const h = ellipse(mask(), HAND[0], HAND[1], 3.3, 3.8);
  paint(cv, h, skin, { kind: "skin", R: 2, group: "handL" });
  paint(cv, flipX(h), skin, { kind: "skin", R: 2, group: "handR" });
}
const EYE = [
  "....LLLL.", "..LLLLLLL", ".LLUUUUUL", "LLWUUUUUL", "..WUDDDUB", "..WDDDDDB",
  "..WCCCCCB", "..WCCCCCB", "...SSSSC.", "...SSSS..", "....BBB..",
];
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return k <= 1 ? c.map((v) => Math.round(v * k)) : c.map((v) => Math.round(v + (255 - v) * (k - 1)));
}
function face(cv, eye, skin, hair) {
  const pal = { L: [42, 24, 38], U: shade(eye, 0.35), D: shade(eye, 0.6), C: shade(eye, 1), S: shade(eye, 1.45), B: shade(eye, 0.5), W: [255, 252, 250] };
  const put = (x0, flip) => EYE.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) dot(cv, flip ? x0 + 8 - i : x0 + i, 27 + j, pal[ch]); }));
  put(23, false); put(40, true);
  for (const x0 of [23, 40]) for (const [dx, dy] of [[4, 3], [5, 3], [4, 4], [5, 4], [6, 7]]) dot(cv, x0 + dx, 27 + dy, [255, 255, 255]);
  for (const [x, y] of [[25, 24], [26, 24], [27, 23], [28, 23], [29, 23]]) { dot(cv, x, y, shade(hair, 0.55)); dot(cv, 71 - x, y, shade(hair, 0.55)); }
  dot(cv, 37, 39, shade(skin, 0.82));
  dot(cv, 35, 43, [196, 96, 104]); dot(cv, 36, 43, [176, 76, 88]); dot(cv, 37, 43, [196, 96, 104]); dot(cv, 36, 44, [236, 160, 160]);
  for (let x = 23; x <= 29; x++) for (const y of [38, 39]) {
    const a = 0.45 - Math.abs(x - 26) * 0.08 - (y - 38) * 0.1;
    dot(cv, x, y, [255, 140, 150], a); dot(cv, 71 - x, y, [255, 140, 150], a);
  }
}

// ---------- ghép ----------
export const SKINS = ["#ffe1cf", "#f6cdb2", "#e3ad88", "#b97e5a", "#8a5a3c"];
export const DEFAULT_LOOK = {
  skin: "#ffe1cf", eye: "#4f8fd8",
  hair: { id: "long", color: "#b9805a", color2: "#ff7aa0" },
  top: { id: "sailor" }, bottom: { id: "pleated" }, dress: null,
  socks: { id: "knee" }, shoes: { id: "boots" }, acc: { id: "headband" },
};
const cols = (item, sel) => (item.colors || []).map((d, i) => (sel && sel.colors && sel.colors[i]) || d);

export function drawLina(look = DEFAULT_LOOK) {
  const lk = { ...DEFAULT_LOOK, ...look };
  const cv = canvas();
  const hair = HAIR[lk.hair.id] || HAIR.long, hc = lk.hair.color;
  let hairMask = null;
  const wear = (set, sel) => sel && set[sel.id] && set[sel.id].draw(cv, cols(set[sel.id], sel), hairMask);
  hair.back(cv, hc);
  const ids = body(cv, lk.skin);
  wear(SOCKS, lk.socks);
  if (lk.dress) wear(DRESSES, lk.dress); else wear(BOTTOMS, lk.bottom);
  wear(SHOES, lk.shoes);
  if (!lk.dress) wear(TOPS, lk.top);
  castShadow(cv, ids.head, { dx: 0, dy: 2 });
  hands(cv, lk.skin);
  face(cv, lk.eye, lk.skin, hc);
  const hIds = [];
  hair.front(cv, hc, hIds, lk.hair.color2);
  for (const id of hIds) castShadow(cv, id, { dx: 1, dy: 2, onto: [ids.head] });
  hairShine(cv, hIds);
  hairMask = union(...cv.pieces.filter((p) => p.group === "hair").map((p) => p.m));
  wear(ACCS, lk.acc);
  return render(cv);
}
