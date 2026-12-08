// Tóc (36 kiểu theo tham-khao/toc.png). Mỗi kiểu có:
//   back(cv, c)       lớp sau người (khối tóc sau, đuôi ngựa, búi)
//   front(cv, c, ids) mái, lọn hai bên, bím vắt trước vai; đẩy id các mảnh vào ids để có bóng và vệt sáng
//   ties              chỗ buộc: dây buộc/chun ở ô "Hair ties" đeo vào đây
//   tiesOnTop         không đeo dây buộc thì vẽ một nút tóc nhỏ ở chỗ buộc
//   deco(cv)          món đi kèm kiểu tóc (nơ, kẹp càng cua); đeo dây buộc khác thì món này ẩn
// Toạ độ gốc: đầu tâm (36, 28), đỉnh đầu y≈12, cằm y≈46, vai y≈54, ngực y≈62, eo y≈75.
import { W, mask, ellipse, poly, stroke, flipX, clip, paint, get, union } from "../dang.js";
import { XF, paintHair } from "../hd.js";
import { tag } from "../the.js";
import { pxHair, KAI, pxHead, KAI_HEAD, KAI_FEAT, KAI_PAL } from "./toc-px.js";

// ---------- hình học ----------
const MX = (p) => [71 - p[0], p[1]];
// một lọn = [điểm, r0, r1]; điểm = [p0, c1, p1, c2, p2, ...] (chuỗi đường cong bậc hai)
const mirL = (L) => L.map(([p, r0, r1]) => [p.map(MX), r0, r1]);
function path(m, pts, r0, r1) {
  const n = (pts.length - 1) / 2;
  for (let i = 0; i < n; i++) stroke(m, pts[2 * i], pts[2 * i + 1], pts[2 * i + 2], r0 + ((r1 - r0) * i) / n, r0 + ((r1 - r0) * (i + 1)) / n);
  return m;
}
// lấy N+1 điểm đều theo tham số trên chuỗi đường cong
function sample(pts, N) {
  const n = (pts.length - 1) / 2, out = [];
  for (let k = 0; k <= N; k++) {
    const u = Math.min((k / N) * n, n - 1e-6), i = Math.floor(u), t = u - i;
    const [a, b, c] = [pts[2 * i], pts[2 * i + 1], pts[2 * i + 2]];
    out.push([(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]]);
  }
  return out;
}
// lọn gợn sóng: bắt đầu ở a, dài len, lệch ngang amp, k nửa sóng, lean = trôi ngang tổng
function wave(a, len, amp, k, lean = 0, s = 1) {
  const pts = [a];
  for (let i = 1; i <= k; i++) {
    const ym = a[1] + (len * (i - 0.5)) / k, y = a[1] + (len * i) / k;
    pts.push([a[0] + (lean * (i - 0.5)) / k + amp * 2 * s * (i % 2 ? 1 : -1), ym], [a[0] + (lean * i) / k, y]);
  }
  return pts;
}
// hình bầu dục xoay góc ang
function oval(m, cx, cy, rx, ry, ang = 0) {
  const P = [];
  for (let i = 0; i < 20; i++) { const t = (i / 20) * Math.PI * 2, x = Math.cos(t) * rx, y = Math.sin(t) * ry; P.push([cx + x * Math.cos(ang) - y * Math.sin(ang), cy + x * Math.sin(ang) + y * Math.cos(ang)]); }
  return poly(m, P);
}

// ---------- khối tóc sau ----------
// o.base = [cx, cy, rx, ry] khối quanh đầu; o.L lọn bên trái; o.R lọn bên phải (mặc định soi gương L)
function mass(cv, c, o = {}) {
  const base = o.base || [36, 27, 20.5, 21];
  const m = ellipse(mask(), ...base);
  const L = o.L || [], R = o.R || mirL(L), all = [...L, ...R];
  for (const [p, r0, r1] of all) path(m, p, r0, r1);
  if (o.cut) clip(m, o.cut);
  const id = paint(cv, m, c, { R: o.R0 || 7, group: "hair", bias: -0.18, maxTone: 3 });
  if (o.strands !== false) for (const [p] of all) {          // sợi tóc tối dọc theo từng lọn
    const dir = p[0][0] < 36 ? 1 : -1, q = p.map(([x, y]) => [x + 1.5 * dir, y]);
    q[0] = [q[0][0], q[0][1] + 6]; q[q.length - 1] = [q[q.length - 1][0], q[q.length - 1][1] - 4];
    const sm = path(mask(), q, 0.5, 0.5);
    for (let i = 0; i < sm.length; i++) if (sm[i] && cv.owner[i] === id && cv.tone[i] > 1) cv.tone[i] = 1;
  }
  return id;
}
// khối tóc bó sát đầu (tóc búi, tóc tém): chỉ viền quanh đầu, gáy ngắn
const snug = (cv, c, extra = {}) => mass(cv, c, { base: [36, 27.5, 19.6, 19.5], strands: false, ...extra });

// ---------- mái và lọn hai bên (lớp trước mặt) ----------
const WISPY = [
  [[[35, 11], [34, 19], [32.5, 27]], 5, 0.6], [[[28.5, 12], [26.5, 20], [25.5, 29]], 5, 0.6], [[[43, 12], [45, 20], [46, 29]], 5, 0.6],
  [[[23.5, 15], [21, 24], [21, 34]], 4.4, 0.6], [[[48.5, 15], [51, 24], [51, 34]], 4.4, 0.6], [[[39.5, 12], [40.5, 19], [39.5, 25]], 4, 0.6],
];
const MESSY = [
  [[[35, 11], [33, 19], [31, 28]], 5, 0.6], [[[29, 12], [25.5, 19], [23.5, 27]], 5, 0.6], [[[42, 12], [45.5, 19], [48, 27]], 5, 0.6],
  [[[23.5, 15], [20, 23], [18.5, 32]], 4.2, 0.5], [[[48.5, 15], [52, 23], [53.5, 32]], 4.2, 0.5], [[[39, 12], [40, 19], [37.5, 26]], 4, 0.5],
  [[[36, 11], [37, 5], [41.5, 2.5]], 1.8, 0.5], [[[33, 13], [29.5, 22], [28, 31]], 3, 0.5],
];
const SWEPT = [
  [[[46, 10], [33, 12], [24, 27]], 6.5, 0.8], [[[43, 12], [31, 18], [27, 32]], 5, 0.6], [[[48, 12], [40, 17], [34, 27]], 5, 0.7],
  [[[23.5, 15], [20.5, 24], [20.5, 34]], 4.4, 0.6], [[[49.5, 14], [51.5, 21], [51, 29]], 4, 0.6], [[[51, 17], [53, 25], [52, 32]], 3.4, 0.6],
];
const CURTAIN = [
  [[[35.5, 10], [29, 14], [23, 30]], 5, 0.8], [[[36.5, 10], [43, 14], [49, 30]], 5, 0.8],
  [[[32, 11], [25, 17], [21.5, 26]], 4, 0.6], [[[40, 11], [47, 17], [50.5, 26]], 4, 0.6],
];
const SHORTF = [   // mái ngắn của tóc tém, hất sang một bên
  [[[44, 10], [34, 12], [27, 23]], 6, 0.8], [[[41, 12], [32, 16], [29, 26]], 4.6, 0.6], [[[47, 12], [42, 15], [37, 22]], 4.6, 0.6],
  [[[23.5, 15], [21.5, 21], [22, 28]], 4, 0.6], [[[49.5, 14], [51.5, 20], [51, 26]], 4, 0.6], [[[37, 11], [39, 5], [43, 3.5]], 1.8, 0.5],
];
// mái set Lantern Tide Gala (tờ 39, 08/12): rẽ ngôi giữa, lọn nhọn thưa rủ xuống ngang mày, hai lọn con chụm ở giữa trán
export const GALA_BANGS = [
  [[[36, 10], [31.5, 17], [29.5, 28]], 5, 0.6], [[[36, 10], [40.5, 17], [42.5, 28]], 5, 0.6],
  [[[30, 12], [26, 20], [24.5, 30]], 4.8, 0.6], [[[42, 12], [46, 20], [47.5, 30]], 4.8, 0.6],
  [[[24, 15], [21, 24], [20.5, 35]], 4.4, 0.6], [[[48, 15], [51, 24], [51.5, 35]], 4.4, 0.6],
  [[[34, 12], [34.5, 19], [35, 25]], 2.6, 0.5], [[[38, 12], [37.5, 19], [37, 25]], 2.6, 0.5],
];
// o.locks bộ mái, o.side lọn mai [dài trái, dài phải, đuôi trái lệch, đuôi phải lệch] (lệch âm = hất ra ngoài),
// o.blunt mái bằng (y mép dưới), o.hime lọn mai cắt bằng (y mép dưới), o.before vẽ sau chỏm trước mái (bím vương miện)
function hairFront(cv, c, ids, o = {}) {
  const cap = clip(ellipse(mask(), 36, 25.5, 17.5, 16.5), (x, y) => y < 18);
  ids.push(paint(cv, cap, c, { R: 12, group: "hair", maxTone: 3 }));
  if (o.before) o.before(ids);
  const lockIds = [];
  if (o.blunt) {
    const b = clip(ellipse(mask(), 36, 25.5, 17.5, 16.5), (x, y) => y < o.blunt && x > 21 && x < 51);
    const ln = [];
    for (const x of [26, 31, 36, 41, 46]) for (let y = o.blunt - 4; y < o.blunt; y++) ln.push([x, y, 1]);
    lockIds.push(paint(cv, b, c, { R: 4, group: "hair", maxTone: 3, lines: ln }));
  }
  const head = ellipse(mask(), 36, 25.5, 17.8, 16.8);     // lọn to không được nhô lên khỏi chỏm (chỉ sợi tóc con mới vểnh)
  const inHead = (m) => { for (let i = 0; i < m.length; i++) if (m[i] && !head[i] && XF.inv((i % W) + 0.5, ((i / W) | 0) + 0.5)[1] < 20) m[i] = 0; return m; };
  for (const [p, r0, r1] of o.locks || (o.blunt ? [] : WISPY)) lockIds.push(paint(cv, r0 >= 2.5 ? inHead(path(mask(), p, r0, r1)) : path(mask(), p, r0, r1), c, { R: 3, group: "hair", innerLine: 1, maxTone: 3 }));
  ids.push(...lockIds);
  const [sl, sr, ol, or] = o.side || [0, 0, 0, 0];
  for (const [len, off, f] of [[sl, ol, (p) => p], [sr, or, MX]]) {
    if (!len) continue;
    let m;
    if (o.hime) m = poly(mask(), [[18.5, 18], [25, 21], [25, o.hime], [18, o.hime]].map(f));
    else m = path(mask(), [[22, 20], [17, 20 + len * 0.45], [19.5 + off, 20 + len]].map(f), 4.5, 1);
    ids.push(paint(cv, m, c, { R: 3, group: "hair", maxTone: 3, bias: o.hime ? -0.15 : 0, lines: o.hime ? Array.from({ length: o.hime - 26 }, (_, i) => [f([22, 0])[0], 24 + i, 1]) : [] }));
  }
  if (o.after) o.after(ids);
  for (const id of lockIds) {                       // khe tách giữa các lọn mái
    const m = cv.pieces[id].m;
    for (let y = Math.floor(XF.fwd(36, 14)[1]); y < XF.fwd(36, 34)[1]; y++) for (let x = 1; x < W; x++)
      if (get(m, x, y) && !get(m, x - 1, y) && cv.owner[y * W + x - 1] >= 0) cv.tone[y * W + x] = 1;
  }
}

// ---------- bím, búi, đuôi ----------
// bím tóc dọc theo đường pts: thân bím thon đều (mép hơi gợn theo từng múi), bên trong kẻ nếp chéo
// so le trái/phải thành hình chữ V nối nhau, mỗi múi có chấm sáng. n múi, to r0 nhỏ dần r1.
// tuft: chùm đuôi nhỏ dưới chỗ buộc.
function braid(cv, c, pts, n, r0, r1, group = "braid", tuft = false) {
  const P = sample(pts, n * 4), m = path(mask(), pts, r0, r1), crease = mask(), shine = mask();
  for (let i = 0; i < n; i++) {
    const a = P[i * 4], b = P[i * 4 + 4], mid = P[i * 4 + 2], r = r0 + ((r1 - r0) * (i + 0.5)) / n;
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(ang), ny = Math.cos(ang), s = i % 2 ? 1 : -1;
    ellipse(m, mid[0] + nx * r * 0.55 * s, mid[1] + ny * r * 0.55 * s, r * 0.55, r * 0.55);        // múi gợn ra mép
    // nếp: từ mép (phía s) ở đầu múi chéo xuống giữa ở cuối múi
    stroke(crease, [a[0] + nx * r * s, a[1] + ny * r * s], [mid[0] + nx * r * 0.3 * s, mid[1] + ny * r * 0.3 * s], [b[0], b[1]], 0.45, 0.45);
    ellipse(shine, mid[0] + nx * r * 0.45 * s - 0.4, mid[1] + ny * r * 0.45 * s - 0.6, 0.7, 0.7);
  }
  if (tuft) {
    const e = P[P.length - 1], q = P[P.length - 3], ang = Math.atan2(e[1] - q[1], e[0] - q[0]);
    for (const da of [-0.4, 0, 0.4]) path(m, [e, [e[0] + Math.cos(ang + da) * 3, e[1] + Math.sin(ang + da) * 3], [e[0] + Math.cos(ang + da * 1.4) * 6.5, e[1] + Math.sin(ang + da * 1.4) * 6.5]], r1 * 0.8, 0.5);
  }
  const id = paint(cv, m, c, { R: 3, group, maxTone: 3, bias: -0.05 });
  for (let i = 0; i < m.length; i++) {
    if (cv.owner[i] !== id || cv.tone[i] === 0) continue;
    if (crease[i]) cv.tone[i] = 1; else if (shine[i] && cv.tone[i] >= 2) cv.tone[i] = 4;
  }
  return [id];
}
// búi tròn có đường xoắn
function bun(cv, c, cx, cy, r, group = "bun", messy = false) {
  const m = ellipse(mask(), cx, cy, r, r * 0.92);
  if (messy) for (let k = 0; k < 5; k++) { const a = -2.4 + k * 0.6; path(m, [[cx + Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.6], [cx + Math.cos(a) * r * 1.2, cy + Math.sin(a) * r * 1.1], [cx + Math.cos(a + 0.3) * r * 1.45, cy + Math.sin(a + 0.3) * r * 1.35]], 1.6, 0.4); }
  const ln = [];
  for (let t = 0.4; t < 5.6; t += 0.12) { const rr = r * (0.75 - t * 0.1); ln.push([Math.round(cx + Math.cos(t + 2.2) * rr - 0.5), Math.round(cy + Math.sin(t + 2.2) * rr * 0.9 - 0.5), 1]); }
  return paint(cv, m, c, { R: r * 0.9, group, maxTone: 3, lines: ln });
}
// đuôi tóc: một lọn to kèm vài lọn nhỏ cho đuôi so le
function tail(cv, c, locks, group = "tail") {
  const m = mask();
  for (const [p, r0, r1] of locks) path(m, p, r0, r1);
  const id = paint(cv, m, c, { R: 5, group, maxTone: 3, bias: -0.08 });
  for (const [p] of locks.slice(1)) {
    const sm = path(mask(), p.map(([x, y]) => [x + 1, y]), 0.5, 0.5);
    for (let i = 0; i < sm.length; i++) if (sm[i] && cv.owner[i] === id && cv.tone[i] > 1) cv.tone[i] = 1;
  }
  return id;
}
const flipLocks = (locks) => mirL(locks);

// món đi kèm (vẽ khi không đeo dây buộc khác)
const ribbon = (cv, cx, cy) => {
  const m = poly(mask(), [[cx, cy], [cx - 7, cy - 6], [cx - 6.5, cy + 4]]); poly(m, [[cx, cy], [cx + 7, cy - 6], [cx + 6.5, cy + 4]]);
  poly(m, [[cx - 1, cy + 1], [cx - 4, cy + 11], [cx - 1, cy + 10]]); poly(m, [[cx + 1, cy + 1], [cx + 4, cy + 12], [cx + 1.5, cy + 11]]);
  ellipse(m, cx, cy, 2.2, 2.2);
  paint(cv, m, "#e0485e", { R: 2.5, group: "deco", lines: [[cx - 4, cy - 2, 2], [cx - 3, cy - 1, 2], [cx + 3, cy - 2, 2], [cx + 2, cy - 1, 2]] });
};
const claw = (cv, cx, cy) => {
  const m = poly(mask(), [[cx - 6, cy - 1], [cx + 6, cy - 1], [cx + 5, cy + 2], [cx - 5, cy + 2]]);
  for (const dx of [-4.5, -1.5, 1.5, 4.5]) poly(m, [[cx + dx - 1, cy + 1], [cx + dx + 1, cy + 1], [cx + dx + 0.6, cy + 6], [cx + dx - 0.4, cy + 6]]);
  paint(cv, m, "#8a5a44", { R: 1.5, group: "deco", lines: [[cx - 3, cy, 4], [cx + 2, cy, 4]] });
};

// ---------- bộ lọn tóc sau dùng lại ----------
const LONG = [
  [[[22, 30], [15, 55], [18, 96]], 6.5, 1.5], [[[26, 34], [20, 62], [24, 99]], 6, 1.5],
  [[[30, 36], [26, 64], [29, 94]], 5.5, 1.5], [[[18, 28], [12, 50], [15, 86]], 5, 1.2],
];
const BOB = [[[[21, 30], [16, 42], [21, 52]], 6.5, 3], [[[26, 32], [21, 46], [26, 53]], 6, 2.5], [[[31, 34], [28, 46], [31, 51]], 5, 2]];
const MED = [
  [[[21, 30], [15, 46], [18, 66]], 6.5, 1.8], [[[26, 33], [20, 50], [24, 68]], 6, 1.8], [[[31, 35], [27, 50], [30, 63]], 5, 1.6],
];
const HIMEB = (y) => [[[[20.5, 28], [17.5, 40], [18.5, y]], 6, 5], [[[26, 32], [22, 42], [23, y]], 6, 5], [[[31, 34], [28, 42], [29, y]], 5, 4.5]];
const flatCut = (y) => (x, yy) => yy < y;

// lớp trước của Wavy Long nhưng thay bộ mái (dùng cho tóc của set, do/set/*.js)
export const wavyFront = (locks) => (cv, c, ids) => {
  hairFront(cv, c, ids, { locks });
  for (const f of [(p) => p, MX]) ids.push(paint(cv, path(mask(), wave([22, 20], 48, 1.8, 4, -3).map(f), 4.5, 1), c, { R: 3, group: "hair", maxTone: 3 }));
};

// mái set Virtual Realm (tờ 40, 08/12): rẽ ngôi giữa, mái dày hất ra hai bên, hở hình chữ V ngược ở ngôi, mũi nhọn rủ tới ngang mày
export const VR_BANGS = [
  [[[35, 11], [33.5, 19], [33, 30]], 4.6, 0.8], [[[37, 11], [38.5, 19], [39, 30]], 4.6, 0.8],
  [[[32, 11], [29, 19], [28, 31]], 5, 0.8], [[[40, 11], [43, 19], [44, 31]], 5, 0.8],
  [[[28, 12], [24.5, 21], [24, 32]], 4.8, 0.8], [[[44, 12], [47.5, 21], [48, 32]], 4.8, 0.8],
  [[[24, 15], [20.5, 25], [20.5, 37]], 3.6, 0.6], [[[48, 15], [51.5, 25], [51.5, 37]], 3.6, 0.6],
];
// tóc hai bím xoăn dài của set (Virtual Realm): buộc cao hai bên đỉnh đầu, đuôi gợn sóng to dài tới gối, lọn mai gợn sóng rủ trước vai
export const twinWaves = (locks) => ({
  ties: [[18, 15], [54, 15]],
  back: (cv, c) => {
    const id = mass(cv, c, { L: [[wave([24, 30], 34, 1.6, 3, -3), 6, 2], [wave([30, 34], 30, 1.4, 3, -1), 5, 2]] });
    const t = [[wave([18, 14], 94, 2.2, 5, -9), 6.5, 3], [wave([14, 22], 86, 2.2, 5, -8), 6, 2.5], [wave([20, 20], 76, 2.2, 5, -4), 5, 2]];
    tail(cv, c, t, "hairT"); tail(cv, c, flipLocks(t), "hairT2");
    return id;
  },
  front: (cv, c, ids) => {
    hairFront(cv, c, ids, { locks });
    for (const f of [(p) => p, MX]) ids.push(paint(cv, path(mask(), wave([22, 20], 38, 1.4, 4, -2).map(f), 3.6, 1), c, { R: 3, group: "hair", maxTone: 3 }));
  },
});

export const hair = {
  // ---------------- Ngắn ----------------
  bob: {
    name: "Short Bob", tags: tag("common", ["casual", "office"], [], true),
    ties: [[19.5, 43], [52.5, 43]],
    back: (cv, c) => mass(cv, c, { L: BOB }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [26, 26, 0, 0] }),
  },
  himeBob: {
    name: "Hime Bob", tags: tag("common", ["elegant", "cute"], ["school", "interview"]),
    ties: [[22, 44], [50, 44]],
    back: (cv, c) => mass(cv, c, { L: HIMEB(50), cut: flatCut(50), R0: 6 }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { blunt: 29, side: [1, 1, 0, 0], hime: 44 }),
  },
  layeredShort: {
    name: "Layered Short", tags: tag("common", ["casual", "street"], ["school", "travel"]),
    ties: [[19, 42], [53, 42]],
    back: (cv, c) => mass(cv, c, { L: [
      [[[21, 30], [15, 40], [17, 50]], 6, 1], [[[26, 32], [19, 44], [22, 54]], 5.5, 0.8], [[[30, 34], [26, 46], [27, 52]], 4.5, 0.8], [[[19, 28], [13, 36], [14, 44]], 4, 0.8],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [22, 22, -1, -1] }),
  },
  messyShort: {
    name: "Messy Short", tags: tag("common", ["casual", "street"], ["travel", "sports"]),
    ties: [[18, 40], [54, 40]],
    back: (cv, c) => mass(cv, c, { L: [
      [[[21, 30], [14, 40], [12, 49]], 6, 0.8], [[[25, 33], [20, 44], [19, 54]], 5, 0.8], [[[30, 35], [27, 46], [29, 52]], 4.5, 0.8], [[[19, 24], [12, 30], [9, 36]], 3.5, 0.6],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: MESSY, side: [22, 20, -3, -2] }),
  },
  sideBob: {
    name: "Side Bob", tags: tag("common", ["office", "elegant"], ["interview", "date"]),
    ties: [[19.5, 44], [52.5, 40]],
    back: (cv, c) => mass(cv, c, { L: BOB, R: mirL(BOB.map(([p, a, b]) => [p.map(([x, y]) => [x, y - 2]), a, b])) }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: SWEPT, side: [28, 20, 0, 1] }),
  },
  asym: {
    name: "Asymmetrical", tags: tag("rare", ["street", "y2k"], ["concert", "party"]),
    ties: [[18, 56], [54, 40]],
    back: (cv, c) => mass(cv, c, {
      L: [[[[21, 30], [14, 46], [17, 62]], 6.5, 2.5], [[[26, 33], [20, 50], [24, 63]], 6, 2.5], [[[31, 35], [28, 50], [30, 58]], 5, 2]],
      R: mirL([[[[21, 30], [17, 38], [21, 46]], 6, 3], [[[26, 32], [22, 40], [26, 47]], 5.5, 2.5]]),
    }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: SWEPT, side: [40, 18, 0, 0] }),
  },
  wolf: {
    name: "Wolf Cut", tags: tag("rare", ["street", "y2k"], ["concert"]),
    ties: [[16, 50], [56, 50]],
    back: (cv, c) => mass(cv, c, { base: [36, 25, 21.5, 20], L: [
      [[[20, 26], [12, 32], [10, 40]], 5, 0.7], [[[21, 33], [15, 42], [14, 52]], 5, 0.7], [[[26, 35], [21, 47], [23, 58]], 4.5, 0.7],
      [[[30, 36], [27, 48], [28, 55]], 4, 0.7], [[[22, 12], [16, 10], [13, 14]], 3, 0.6],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: MESSY, side: [26, 26, -4, -4] }),
  },
  bixie: {
    name: "Bixie", tags: tag("common", ["street", "casual"], ["sports", "travel"]),
    ties: [[19, 38], [53, 38]],
    back: (cv, c) => mass(cv, c, { base: [36, 26.5, 19.5, 19.5], L: [
      [[[21, 30], [16, 37], [17, 44]], 5, 1], [[[25, 34], [21, 41], [23, 47]], 4.5, 1],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: SHORTF, side: [20, 16, -2, 0] }),
  },
  pixie: {
    name: "Pixie", tags: tag("common", ["sporty", "street"], ["sports", "beach"]),
    ties: [[22, 34], [50, 34]],
    back: (cv, c) => snug(cv, c, { base: [36, 27, 19.8, 19.5], L: [[[[21, 32], [17.5, 38], [20, 44]], 4, 1.2]] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: SHORTF, side: [18, 15, 0, 0] }),
  },

  // ---------------- Ngang vai ----------------
  straightMed: {
    name: "Straight Medium", tags: tag("common", ["casual", "office"], ["school", "interview"]),
    ties: [[19.5, 60], [52.5, 60]],
    back: (cv, c) => mass(cv, c, { L: MED }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [40, 40, 0, 0] }),
  },
  layeredMed: {
    name: "Layered Medium", tags: tag("common", ["casual", "boho"], ["date", "picnic"]),
    ties: [[18, 58], [54, 58]],
    back: (cv, c) => mass(cv, c, { L: [
      [[[21, 30], [14, 44], [16, 66]], 6, 0.8], [[[26, 33], [19, 50], [22, 70]], 5.5, 0.8], [[[30, 35], [26, 50], [27, 62]], 5, 0.8],
      [[[19, 28], [12, 38], [12, 52]], 4.5, 0.6], [[[24, 31], [17, 44], [17, 58]], 4, 0.6],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [34, 34, -2, -2] }),
  },
  cCurl: {
    name: "C-Curl", tags: tag("common", ["elegant", "office"], ["date", "interview"]),
    ties: [[22, 58], [50, 58]],
    back: (cv, c) => mass(cv, c, { L: [
      [[[21, 30], [14, 46], [17, 58], [20, 64], [26, 60]], 6.5, 3], [[[26, 33], [19, 50], [23, 62], [26, 65], [29, 60]], 6, 2.5], [[[30, 35], [27, 50], [30, 58]], 5, 2.5],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: CURTAIN, side: [36, 36, 4, 4] }),
  },
  flip: {
    name: "Outward Flip", tags: tag("common", ["vintage", "cute"], ["party", "picnic"]),
    ties: [[13, 56], [59, 56]],
    back: (cv, c) => mass(cv, c, { L: [
      [[[21, 30], [16, 44], [17, 52], [15, 58], [10, 56]], 6.5, 2.5], [[[26, 33], [20, 48], [20, 55], [17, 60], [12, 59]], 6, 2.2], [[[30, 35], [27, 48], [27, 55]], 5, 2],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [30, 30, -4, -4] }),
  },
  himeCut: {
    name: "Hime Cut", tags: tag("rare", ["elegant", "vintage"], ["holiday", "wedding"]),
    ties: [[22, 44], [50, 44]],
    back: (cv, c) => mass(cv, c, { L: HIMEB(68), cut: flatCut(68), R0: 6 }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { blunt: 29, side: [1, 1, 0, 0], hime: 46 }),
  },
  shaggyMed: {
    name: "Shaggy Medium", tags: tag("common", ["street", "boho"], ["concert", "travel"]),
    ties: [[15, 58], [57, 58]],
    back: (cv, c) => mass(cv, c, { base: [36, 26, 21.5, 21], L: [
      [[[21, 28], [12, 38], [10, 50]], 5, 0.7], [[[21, 33], [14, 48], [13, 64]], 5.5, 0.7], [[[26, 35], [20, 52], [22, 68]], 5, 0.7],
      [[[30, 36], [27, 50], [28, 62]], 4.5, 0.7], [[[23, 13], [16, 11], [13, 15]], 3, 0.6],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: MESSY, side: [34, 32, -4, -3] }),
  },
  halfUp: {
    name: "Half-Up", tags: tag("common", ["cute", "casual"], ["date", "school"]),
    ties: [[36, 9]], tiesOnTop: true,
    back: (cv, c) => {
      const id = mass(cv, c, { L: MED });
      bun(cv, c, 36, 6, 4.2, "hairT");
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [38, 38, 0, 0] }),
  },
  clawUp: {
    name: "Claw Clip Up", tags: tag("common", ["casual", "office"], ["travel", "picnic"]),
    ties: [[50, 12]],
    back: (cv, c) => {
      const id = snug(cv, c, { base: [36, 26.5, 19, 18.5] });
      tail(cv, c, [
        [[[50, 13], [56, 6], [54, 0]], 3.5, 0.8], [[[51, 12], [60, 9], [62, 3]], 3, 0.6], [[[49, 12], [47, 5], [50, 1]], 2.8, 0.6], [[[51, 14], [61, 15], [64, 11]], 2.8, 0.6],
      ], "hairT");
      bun(cv, c, 50, 13, 5, "hairT2");
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: WISPY, side: [30, 30, -1, -1] }),
    deco: (cv) => claw(cv, 50, 10),
  },
  lowBunMed: {
    name: "Low Bun", tags: tag("common", ["casual", "boho"], ["picnic", "travel"]),
    ties: [[50, 38]],
    back: (cv, c) => {
      const id = snug(cv, c);
      bun(cv, c, 54, 40, 5.8, "hairT", true);
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: WISPY, side: [32, 32, 1, 1] }),
  },

  // ---------------- Dài ----------------
  long: {
    name: "Straight Long", tags: tag("common", ["casual", "cute"], [], true),
    ties: [[19.5, 70], [52.5, 70]],
    back: (cv, c) => mass(cv, c, { L: LONG }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [54, 54, 0, 0] }),
  },
  wavyLong: {
    name: "Wavy Long", tags: tag("common", ["boho", "elegant"], ["beach", "date"]),
    ties: [[18, 72], [54, 72]],
    back: (cv, c) => mass(cv, c, { L: [
      [wave([22, 30], 66, 2.2, 4, -6), 6.5, 1.5], [wave([26, 34], 64, 2, 4, -3, -1), 6, 1.5],
      [wave([30, 36], 58, 1.8, 4, -2), 5.5, 1.5], [wave([18, 28], 58, 2.2, 4, -6, -1), 5, 1.2],
    ] }),
    front: (cv, c, ids) => {
      hairFront(cv, c, ids, { locks: CURTAIN });
      for (const f of [(p) => p, MX]) ids.push(paint(cv, path(mask(), wave([22, 20], 48, 1.8, 4, -3).map(f), 4.5, 1), c, { R: 3, group: "hair", maxTone: 3 }));
    },
  },
  curlyLong: {
    name: "Curly Long", tags: tag("rare", ["boho", "vintage"], ["beach", "party"]),
    ties: [[16, 74], [56, 74]],
    back: (cv, c) => mass(cv, c, { base: [36, 27, 22, 22], R0: 5, L: [
      [wave([21, 30], 62, 2.6, 7, -8), 6.5, 2.5], [wave([26, 34], 62, 2.4, 7, -4, -1), 6, 2.5], [wave([30, 36], 54, 2, 6, -2), 5.5, 2],
      [wave([17, 26], 54, 2.6, 6, -8, -1), 5.5, 2], [wave([14, 30], 40, 2.4, 5, -4), 4, 1.5],
    ] }),
    front: (cv, c, ids) => {
      hairFront(cv, c, ids, { locks: WISPY });
      for (const f of [(p) => p, MX]) ids.push(paint(cv, path(mask(), wave([22, 20], 46, 2.2, 6, -4).map(f), 4.5, 1.6), c, { R: 3, group: "hair", maxTone: 3 }));
    },
  },
  layeredLong: {
    name: "Layered Long", tags: tag("common", ["casual", "boho"], ["date", "travel"]),
    ties: [[17, 76], [55, 76]],
    back: (cv, c) => mass(cv, c, { L: [
      [[[22, 30], [14, 56], [17, 98]], 6.5, 0.8], [[[26, 34], [19, 62], [23, 96]], 6, 0.8], [[[30, 36], [26, 62], [28, 86]], 5, 0.8],
      [[[19, 28], [11, 44], [12, 66]], 4.5, 0.6], [[[22, 30], [13, 52], [14, 80]], 4, 0.6],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: CURTAIN, side: [44, 44, -2, -2] }),
  },
  himeLong: {
    name: "Hime Long", tags: tag("rare", ["elegant", "fantasy"], ["wedding", "holiday"]),
    ties: [[19, 80], [53, 80]],
    back: (cv, c) => mass(cv, c, { L: [
      [[[20.5, 28], [15, 60], [17, 96]], 6.5, 5], [[[26, 32], [20, 62], [22, 96]], 6, 5], [[[31, 34], [27, 60], [28, 96]], 5, 4.5],
    ], cut: flatCut(96), R0: 6 }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { blunt: 29, side: [1, 1, 0, 0], hime: 48 }),
  },
  twintail: {
    name: "Twin Tails", tags: tag("common", ["cute"], ["school"], true),
    ties: [[17.5, 21], [54.5, 21]], tiesOnTop: true,
    back: (cv, c) => {
      const id = mass(cv, c, { L: [[[[24, 30], [21, 38], [24, 46]], 5, 2]] });
      const t = [[[[17, 22], [6, 48], [13, 84]], 6.5, 1.5], [[[16, 26], [9, 55], [18, 78]], 4.5, 1]];
      tail(cv, c, t, "hairT"); tail(cv, c, flipLocks(t), "hairT2");
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [18, 18, 0, 0] }),
  },
  lowTwin: {
    name: "Low Twin Tails", tags: tag("common", ["cute", "casual"], ["picnic", "school"]),
    ties: [[21, 42], [51, 42]], tiesOnTop: true,
    back: (cv, c) => {
      const id = snug(cv, c, { base: [36, 27, 19.5, 19.5] });
      const t = [[[[20, 42], [11, 56], [15, 84]], 6, 1.4], [[[19, 46], [14, 62], [19, 80]], 4.2, 1]];
      tail(cv, c, t, "hairT"); tail(cv, c, flipLocks(t), "hairT2");
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [22, 22, 0, 0] }),
  },
  sidePony: {
    name: "Side Ponytail", tags: tag("common", ["y2k", "cute"], ["party", "concert"]),
    ties: [[53, 24]],
    back: (cv, c) => snug(cv, c, { base: [36, 27, 19.5, 19.5] }),
    front: (cv, c, ids) => {
      hairFront(cv, c, ids, { locks: SWEPT, side: [26, 0, 0, 0] });
      ids.push(tail(cv, c, [[[[53, 24], [63, 42], [57, 78]], 6, 1.4], [[[54, 28], [61, 50], [53, 72]], 4.2, 1]], "hair"));
    },
  },
  highPony: {
    name: "High Ponytail", tags: tag("common", ["sporty", "casual"], ["sports", "school"]),
    ties: [[45, 8]], tiesOnTop: true,
    back: (cv, c) => {
      const id = snug(cv, c, { base: [36, 26.5, 19, 18.5] });
      tail(cv, c, [[[[45, 8], [64, 14], [60, 62]], 6.5, 1.4], [[[46, 10], [60, 24], [55, 56]], 4.5, 1], [[[46, 8], [68, 18], [66, 46]], 3.5, 0.8]], "hairT");
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [24, 24, 0, 0] }),
  },

  // ---------------- Đặc biệt ----------------
  braidSingle: {
    name: "Single Braid", tags: tag("common", ["cute", "boho"], ["picnic", "school"]),
    ties: [[14.5, 78]],
    back: (cv, c) => {                                    // bím buông sau lưng, ló ra một bên
      const id = snug(cv, c, { base: [36, 27, 19.5, 20] });
      braid(cv, c, [[26, 40], [13, 54], [14.5, 78]], 10, 3.8, 2.4, "braid", true);
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [20, 20, 0, 0] }),
  },
  twinBraids: {
    name: "Twin Braids", tags: tag("common", ["cute", "vintage"], ["school", "picnic"]),
    ties: [[14, 74], [58, 74]],
    back: (cv, c) => {                                    // hai bím sau vai, ló ra hai bên
      const id = snug(cv, c, { base: [36, 27, 19.5, 20] });
      braid(cv, c, [[22, 38], [12.5, 52], [14, 74]], 10, 3.6, 2.2, "brL", true);
      braid(cv, c, [[50, 38], [59.5, 52], [58, 74]], 10, 3.6, 2.2, "brR", true);
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [16, 16, 0, 0] }),
  },
  crownBraid: {
    name: "Crown Braid", tags: tag("super", ["fantasy", "elegant", "boho"], ["wedding", "holiday"]),
    ties: [[19.5, 60], [52.5, 60]],
    back: (cv, c) => mass(cv, c, { L: MED }),
    front: (cv, c, ids) => hairFront(cv, c, ids, {
      side: [36, 36, 0, 0],
      before: (ids) => ids.push(...braid(cv, c, [[20.5, 27], [20, 14], [36, 13], [52, 14], [51.5, 27]], 12, 3.2, 3.2, "crown")),
      locks: WISPY.map(([p, r0, r1]) => [[[p[0][0], p[0][1] + 3], p[1], p[2]], r0 * 0.9, r1]),
    }),
  },
  sideBraid: {
    name: "Side Braid", tags: tag("rare", ["boho", "elegant"], ["date", "beach"]),
    ties: [[59, 78]],
    back: (cv, c) => {                                    // bím to sau vai phải
      const id = snug(cv, c, { base: [36, 27, 19.5, 20] });
      braid(cv, c, [[50, 30], [61, 50], [59, 78]], 11, 4.4, 2.4, "braid", true);
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: SWEPT, side: [30, 0, 0, 0] }),
  },
  bunHigh: {
    name: "High Bun", tags: tag("common", ["elegant", "sporty"], ["interview", "sports"]),
    ties: [[36, 11]],
    back: (cv, c) => {
      const id = snug(cv, c);
      bun(cv, c, 36, 5.5, 6.2, "hairT");
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [20, 20, 0, 0] }),
  },
  bunLow: {
    name: "Low Side Bun", tags: tag("common", ["elegant", "office"], ["interview", "wedding"]),
    ties: [[49, 36]],
    back: (cv, c) => {
      const id = snug(cv, c);
      bun(cv, c, 53, 38, 6.5, "hairT");
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: SWEPT, side: [14, 10, 0, 0] }),
  },
  doubleBuns: {
    name: "Double Buns", tags: tag("common", ["cute", "y2k"], ["party", "concert"]),
    ties: [[23, 13], [49, 13]],
    back: (cv, c) => {
      const id = snug(cv, c);
      bun(cv, c, 22, 9, 6, "hairT"); bun(cv, c, 50, 9, 6, "hairT2");
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [22, 22, 0, 0] }),
  },
  twistHalfUp: {
    name: "Twisted Half-Up", tags: tag("rare", ["boho", "elegant"], ["date", "wedding"]),
    ties: [[36, 9]],
    back: (cv, c) => mass(cv, c, { L: [
      [wave([22, 30], 66, 2, 4, -6), 6.5, 1.5], [wave([26, 34], 64, 1.8, 4, -3, -1), 6, 1.5],
      [wave([30, 36], 58, 1.6, 4, -2), 5.5, 1.5], [wave([18, 28], 58, 2, 4, -6, -1), 5, 1.2],
    ] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, {
      side: [40, 40, -1, -1],
      after: (ids) => ids.push(...braid(cv, c, [[18.5, 26], [19, 15], [28, 11]], 5, 2.6, 2, "twL"), ...braid(cv, c, [[53.5, 26], [53, 15], [44, 11]], 5, 2.6, 2, "twR")),
    }),
  },
  ribbonUpdo: {
    name: "Ribbon Updo", tags: tag("super", ["elegant", "cute", "fantasy"], ["party", "wedding", "holiday"]),
    ties: [[52, 14]],
    back: (cv, c) => {
      const id = snug(cv, c, { base: [36, 26.5, 19, 18.5] });
      tail(cv, c, [[[[52, 14], [62, 20], [60, 34], [58, 42], [61, 50]], 5.5, 1.2], [[[53, 16], [58, 28], [55, 40]], 4, 1]], "hairT");
      bun(cv, c, 52, 14, 5.2, "hairT2");
      return id;
    },
    front: (cv, c, ids) => hairFront(cv, c, ids, { side: [24, 24, 0, 0] }),
    deco: (cv) => ribbon(cv, 53, 13),
  },
};

// ---------------- Tóc nam, chỉ cho NPC (08/12, theo tờ 53 "Port Lumi Guys") ----------------
// KHÔNG nằm trong `hair` nên không vào tủ đồ / kho; lina-hd.js tìm ở đây khi look.hair.id không có trong kho.
// Tóc nam ngắn, không quá gáy: khối sau cắt ở ngang tai (cut) để hai bên má lộ ra, mái rủ xuống trán như tờ 53.
const ring = (n, a0, a1, rx, ry, cy, r0, r1, out = 4) => Array.from({ length: n }, (_, i) => {   // lọn ngắn xoè quanh đầu (từ a0 tới a1 độ, 0 = đỉnh, 90 = bên trái)
  const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a);
  const p0 = [36 - s * rx * 0.7, cy - c * ry * 0.7], p2 = [36 - s * (rx + out), cy - c * (ry + out)];
  return [[p0, [(p0[0] + p2[0]) / 2 - c * 1.2, (p0[1] + p2[1]) / 2 + s * 1.2], p2], r0, r1];
});
const SPIKY = [   // tờ 53 "Messy Spiky": lọn to nhọn rủ xuống trán, lọn giữa chạm tới mắt
  [[[36, 11], [35.5, 21], [33.5, 30.5]], 5.4, 0.6], [[[30, 12], [26.5, 20], [24.5, 28]], 5.2, 0.6], [[[42, 12], [45.5, 20], [47.5, 27.5]], 5.2, 0.6],
  [[[39.5, 12], [41.5, 20], [40.5, 27]], 4.4, 0.5], [[[24.5, 15], [20.5, 24], [19.5, 33]], 4.6, 0.6], [[[47.5, 15], [51.5, 24], [52.5, 33]], 4.6, 0.6],
];
const PARTED = [   // tờ 53 "Side Part": rẽ ngôi bên phải màn hình, mảng lớn hất sang trái che nửa trán, mai rủ qua tai
  [[[44, 10], [33, 12], [24, 25]], 6.5, 0.9], [[[42, 12], [31, 17], [27, 29]], 5, 0.7], [[[47, 12], [41, 16], [36, 24]], 4.6, 0.7],
  [[[23.5, 15], [20.5, 24], [20.5, 33]], 4.4, 0.7], [[[49.5, 14], [51.5, 22], [51.5, 30]], 4, 0.7], [[[51, 17], [53, 24], [52.5, 31]], 3.2, 0.6],
];
const CROP = [   // tờ 53 "Short Crop": mái ngắn rủ thẳng xuống trán, hai bên cắt ngắn
  [[[34, 11], [33, 17], [32, 23.5]], 4.6, 0.8], [[[28.5, 12], [27, 17.5], [26, 23]], 4.4, 0.8], [[[39.5, 11], [40, 17], [39.5, 23.5]], 4.4, 0.8],
  [[[44.5, 12], [46, 17.5], [46.5, 23]], 4.2, 0.8], [[[24, 15], [22, 21], [21.5, 27]], 3.8, 0.6], [[[48, 15], [50, 21], [50.5, 27]], 3.8, 0.6],
  [[[37, 11], [38, 6], [41, 4.5]], 1.6, 0.5],
];
const SLICK = [   // tờ 53 "Slicked Back": tóc chải ngược lên, chân tóc lộ trán; vài lọn gợn trên chỏm, một sợi rơi trước trán
  [[[29, 18], [30, 11], [36, 7]], 3.4, 1.2], [[[36, 18], [37, 11], [42, 7.5]], 3.4, 1.2], [[[42.5, 18.5], [43, 12], [47, 9.5]], 3, 1],
  [[[24, 20], [24, 14], [28, 10]], 2.8, 1], [[[48, 20.5], [48, 15], [50, 12.5]], 2.6, 1], [[[38, 14], [36.5, 19], [37.5, 23]], 1.2, 0.5],
];
const CURLS = [   // tờ 53 "Short Curly": chùm xoăn tròn rủ xuống trán
  [[[29, 13], [27, 18], [28.5, 23]], 4.2, 2.6], [[[35, 12], [33, 17.5], [34.5, 23.5]], 4.4, 2.8], [[[41, 12], [42.5, 17.5], [40.5, 23]], 4.4, 2.8],
  [[[46.5, 13], [48.5, 18], [46.5, 23]], 4, 2.4], [[[24, 16], [21.5, 21.5], [22.5, 27]], 3.6, 2.2], [[[50, 16], [52, 21.5], [50.5, 27]], 3.4, 2.2],
];
const SILVER = [   // tờ 53 "Silver Short": hất sang trái, mai bồng che tai
  [[[44, 10], [34, 12], [26, 22]], 6, 1], [[[46, 13], [39, 15], [33, 21]], 4.4, 0.8],
  [[[24, 16], [20.5, 23], [21, 30]], 4.6, 1.4], [[[48, 16], [51.5, 23], [51, 30]], 4.6, 1.4],
];
// rãnh tối trên khối tóc (đường ngôi, nếp lọn): tô đậm những điểm tóc nằm dưới nét pts
function groove(cv, ids, pts, r = 0.6, tone = 1) {
  const m = path(mask(), pts, r, r), own = new Set(ids);
  for (let i = 0; i < m.length; i++) if (m[i] && own.has(cv.owner[i])) cv.tone[i] = tone;
}
const npcHair = (name, o) => ({ name, npc: true, tags: tag("common", ["casual"], []), ties: [[20, 32], [52, 32]], ...o });
export const hairNpc = {
  pxKai: npcHair("Kai (pixel)", { back: () => {}, front: (cv, c, ids) => pxHair(cv, c, ids, KAI) }),
  pxKaiHead: npcHair("Kai (đầu theo tờ 53)", { back: () => {}, front: (cv, c, ids, lk) => pxHead(cv, ids, KAI_HEAD, KAI_FEAT, KAI_PAL, lk.skin, lk.ex) }),
  mNone: npcHair("No hair", { back: () => {}, front: () => {} }),   // đầu trọn để chấm tóc điểm ảnh lên (toc-nam-px.js)
  mSpiky: npcHair("Messy Spiky", {
    back: (cv, c) => mass(cv, c, { base: [36, 25.5, 21.5, 20.5], strands: false, cut: (x, y) => y < 46 - Math.abs(x - 36) * 0.5, L: [...ring(4, 50, 115, 19, 18, 26, 5.2, 0.6, 7), ...ring(2, 12, 32, 19, 18, 26, 4.6, 0.6, 5), [[[21, 30], [15, 35], [14, 40]], 4.6, 0.6]] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: SPIKY, side: [15, 15, -4, -4] }),
  }),
  mSidePart: npcHair("Side Part", {
    back: (cv, c) => mass(cv, c, { base: [36, 26, 20.8, 20.2], strands: false, cut: (x, y) => y < 44 - Math.abs(x - 36) * 0.5, L: [[[[21, 28], [16.5, 34], [18.5, 40]], 4.6, 1.2], [[[25, 32], [21, 37], [22.5, 41]], 3.6, 1]] }),
    front: (cv, c, ids) => {
      hairFront(cv, c, ids, { locks: PARTED, side: [9, 8, -1, 0] });
      groove(cv, ids, [[45, 8.5], [43.5, 12.5], [45.5, 17]], 0.7, 0);                                   // đường ngôi
      groove(cv, ids, [[43, 12], [34, 13.5], [27, 21]], 0.5); groove(cv, ids, [[44, 15], [37, 17], [32, 24]], 0.5);   // nếp mảng tóc hất
    },
  }),
  mCrop: npcHair("Short Crop", {
    back: (cv, c) => mass(cv, c, { base: [36, 26.5, 20, 19.6], strands: false, cut: (x, y) => y < 42 - Math.abs(x - 36) * 0.5, L: [...ring(4, 20, 90, 18, 17, 27, 3.4, 0.7, 3), [[[22, 30], [19, 35], [20, 38]], 3.6, 1]] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: CROP, side: [6, 6, -1, -1] }),
  }),
  mSlick: npcHair("Slicked Back", {
    back: (cv, c) => mass(cv, c, { base: [36, 24.5, 20.4, 21], strands: false, cut: (x, y) => y < 42 - Math.abs(x - 36) * 0.5, L: [[[[22, 29], [18.5, 34], [20, 39]], 4, 1.1]] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: SLICK, side: [6, 6, 0, 0] }),
  }),
  mCurly: npcHair("Short Curly", {
    back: (cv, c) => mass(cv, c, { base: [36, 26, 20.5, 20], strands: false, cut: (x, y) => y < 45 - Math.abs(x - 36) * 0.5, L: [...ring(9, 0, 112, 18.5, 18, 26, 4, 3.4, 3.5), ...ring(5, 8, 100, 17, 16.5, 26, 3.4, 3, 5.5)] }),
    front: (cv, c, ids) => {
      hairFront(cv, c, ids, { locks: CURLS, side: [9, 9, -1, -1] });
      for (const [x, y] of [[29, 13], [37, 12], [45, 13.5], [33, 18.5], [41, 18.5]])   // vòng xoăn: nét cong tối trong vài chùm
        groove(cv, ids, [[x - 1.5, y], [x, y + 1.8], [x + 1.5, y]], 0.45);
    },
  }),
  mSilver: npcHair("Silver Short", {
    back: (cv, c) => mass(cv, c, { base: [36, 26.5, 21, 19.8], strands: false, cut: (x, y) => y < 45 - Math.abs(x - 36) * 0.5, L: [[[[21, 25], [15.5, 31], [17.5, 38]], 5, 1.8], [[[23, 31], [19, 36], [21, 40]], 3.8, 1.2]] }),
    front: (cv, c, ids) => hairFront(cv, c, ids, { locks: SILVER, side: [10, 10, -2, -2] }),
  }),
};
