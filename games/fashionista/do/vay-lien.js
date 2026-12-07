// Đồ liền một mảnh (ô "dress"): váy liền, quần yếm, jumpsuit. Mặc vào thì cởi áo và quần/váy.
// overTop: true = mặc chồng ngoài áo (quần yếm), áo vẫn giữ và được vẽ trước.
import { mask, ellipse, poly, paint, sym, L2, union, legPart, sleeves, torsoMask, stroke, flipX, ink, onForearm } from "../dang.js";
import { minus, ramp, dot, W, H } from "../hd.js";
import { legs, rect, belt } from "./quan.js";
import { hl, vl, area, and, tint, NECK, coatM, arms, shirtCollar, roundCollar, hood, standCollar, strings, btnLines, btns, ribbon, lapels } from "./ao.js";
import { shape, curve, scal, folds, spread, hemLine, tier, lace, bowAt, plaid, veil, dots } from "./chan-vay.js";
import { tag } from "../the.js";

// ---------- khuôn dựng váy liền (Phiên 6) ----------
// Toạ độ gốc như áo và chân váy: cổ x33–39, vai (27,51), eo x30.5 ở y66, cạp y71, gối ~104, maxi ~126.
// frock: thân trên bó theo người (hoặc mặt nạ body tự vẽ) + chân váy shape() liền một mảnh, tô một lần.
// waist = chỗ chiết eo (eo thường 71, eo cao 62–66); sk = tham số của shape() (null = chỉ thân trên); add = mặt nạ ghép thêm, cut = phần khoét (xẻ tà).
function frock(cv, c, { waist = 71, wide = 0, neck, body, sk = {}, add, cut, lines = [], R = 5, group = "dress", seam = true, bias = 0 } = {}) {
  const b = body || torsoMask(waist + 1.5, wide);
  const s = sk ? shape({ y0: waist, ...sk }) : null;
  const m = union(b, s ? s.m : mask(), add || mask());
  if (neck) minus(m, neck);
  if (cut) minus(m, cut);
  const L = [...lines]; if (seam && s) L.push(...hl(waist, 27, 45));
  paint(cv, m, c, { R, group, lines: L, bias });
  return { m, s };
}
// váy suông không chiết eo (T-shirt, hoodie, len): thân xoè dần từ nách tới gấu
const shift = (hem = 96, flare = 3.4, wide = 0.6) => coatM(hem, flare, wide);
// dây áo hai bên (x = mép trong ở vai, w = bề ngang, y1 = chỗ nối thân)
const straps = (x = 30.4, w = 1.4, y1 = 57, y0 = 50) => sym(poly(mask(), [[x - w / 2, y0], [x + w / 2, y0], [x + w / 2 + 0.6, y1], [x - w / 2 + 0.6, y1]]));
// dải lưng (sash) quanh eo, thắt nơ lệch ở x, hai đuôi rủ xuống
function sash(cv, c, y = 70, h = 2.4, x = 40, tail = 9) {
  paint(cv, rect(28.6, y, 43.4, y + h), c, { R: 1, group: "sash", lines: hl(y + 1, 29, 43, 4) });
  const t = poly(mask(), [[x - 0.4, y + 1], [x - 3, y + 1 + tail], [x - 0.6, y + 0.4 + tail]]); poly(t, [[x + 0.4, y + 1], [x + 3.2, y + tail], [x + 1, y + 0.6 + tail]]);
  paint(cv, t, c, { R: 1, group: "sashT" });
  const b = ellipse(mask(), x - 2, y + h / 2, 2, 1.5); ellipse(b, x + 2, y + h / 2, 2, 1.5);
  paint(cv, b, c, { R: 1, group: "sashB" }); paint(cv, ellipse(mask(), x, y + h / 2, 1, 1.1), c, { R: 1, group: "sashK" });
}
// thân không tay (vai rộng tới mép vai), thân cúp ngực tim (sweetheart), thân quây thẳng
const SLEEVELESS = () => sym(poly(mask(), [[28.4, 51.6], [33, 49.4], [36, 50], [36, 72], [29.5, 72], [30.5, 66], [29.4, 58]]));
const SWEET = (d = 1.2) => sym(poly(mask(), [[29.4, 57.2], [31.6, 55.8], [34.4, 56.2], [36, 57.4 + d * 0.4], [36, 72], [29.5, 72], [30.5, 66]]));
const TUBE = () => sym(poly(mask(), [[29.3, 56.8], [36, 56.4], [36, 72], [29.5, 72], [30.5, 66]]));
// cổ thuyền / bẹt dạng mép: ellipse ngang
const boat = () => ellipse(mask(), 36, 48.6, 6.4, 2.6);
// nếp nhún ở mép trên một vùng (smock, bèo)
const smock = (y0, y1, x0 = 30, x1 = 42, step = 1.4) => { const L = []; for (let y = y0; y <= y1; y += step) for (let x = x0; x <= x1; x++) L.push([x, Math.round(y), (x % 2 ? 2 : 4)]); return L; };

export const dress = {
  sundress: {
    name: "Sundress", colors: ["#ff9fb8", "#ffffff"], tags: tag("common", ["cute", "boho"], ["beach", "date", "picnic"], true),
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
  // ===== Phiên 6 (tấm vay-lien.png): váy liền thường ngày =====
  tshirtDress: {
    name: "T-shirt dress", colors: ["#f6efe6", "#e9a3b0"], tags: tag("common", ["casual"], ["picnic", "travel"]),
    draw(cv, [c, c2]) {
      const m = minus(shift(100, 3.8, 0.6), NECK.crew());
      paint(cv, m, c, { R: 6, group: "dress", lines: [...hl(98, 25, 47, 4), ...L2([[31, 80, 2], [31, 84, 2], [31, 88, 2], [32, 91, 2]])] });
      arms(cv, c, { r0: 5.6, r1: 5, t: 0.42, lines: [[23, 63, 2], [24, 63, 2], [25, 63, 2]] });
      paint(cv, sym(poly(mask(), [[31.6, 48.6], [36, 47.8], [36, 50.4], [32.4, 50.6]])), c, { R: 1, group: "neckband", bias: -0.1 });
      paint(cv, rect(38.6, 56, 42, 59.6), c2, { R: 1, group: "pocket", lines: hl(56.5, 39, 41, 4) });
    },
  },
  poloDress: {
    name: "Polo dress", colors: ["#fbf6f0", "#33416e", "#e0485e"], tags: tag("common", ["casual", "sporty"], ["sports", "school", "picnic"]),
    draw(cv, [c, c2, c3]) {
      const m = minus(shift(100, 3.4, 0.6), NECK.crew());
      paint(cv, m, c, { R: 6, group: "dress", lines: [...vl(36, 52, 60, 2), ...btnLines(37, [54, 58], 1), ...hl(98, 25, 47, 2)] });
      arms(cv, c, { r0: 5.6, r1: 5, t: 0.42, cuff: 2.5, cuffC: c2 });
      shirtCollar(cv, c2);
      paint(cv, ellipse(mask(), 40.4, 57.4, 1.2, 1), c3, { R: 1, group: "logo" });
      tint(cv, and(m, area((x, y) => y > 98.4 && y < 99.6)), c2, "dress");
    },
  },
  shirtDress: {
    name: "Shirt dress", colors: ["#f7f4f0", "#b9b0b8"], tags: tag("common", ["casual", "office"], ["interview", "travel", "picnic"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { neck: NECK.v(54, 3.4), sk: { hem: 101, hw: 13.8, dip: 0.6 }, seam: false,
        lines: [...vl(36, 54, 100, 2), ...btnLines(37, [57, 62, 67, 77, 83, 89, 95], 1), ...L2([[31, 59, 2], [32, 59, 2], [33, 59, 2], [31, 62, 2], [33, 62, 2]])] });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...folds(s, [-0.55, 0.55], { a: 8 }), ...vl(36, 73, 100, 2), ...btnLines(37, [77, 83, 89, 95], 1), ...hemLine(s, 1.4)] });
      arms(cv, c, { r0: 5, r1: 4.4, t: 0.62, cuff: 2.4 });
      shirtCollar(cv, c);
      sash(cv, c2, 69.8, 2.2, 40, 9);
    },
  },
  wrapDress: {
    name: "Wrap dress", colors: ["#f6d2b0", "#e3ab82"], tags: tag("common", ["casual", "boho"], ["date", "travel", "picnic"]),
    draw(cv, [c, c2]) {
      const hemFn = (x) => 100 + 0.6 * (1 - ((x - 36) / 14) ** 2) + (x > 38 ? (x - 38) * 0.16 : 0);
      const wl = []; for (let y = 73; y < 103; y++) wl.push([Math.round(39 + (y - 73) * 0.22), y, 1], [Math.round(40 + (y - 73) * 0.22), y, 4]);
      for (let y = 51; y <= 70; y++) wl.push([Math.round(32.6 + (y - 51) * 0.42), y, 1]);
      frock(cv, c, { neck: NECK.v(61, 4.4), sk: { hem: 100, hw: 14, hwR: 14.6, hemFn }, lines: [...wl, ...L2([[29, 78, 2], [29, 82, 2], [30, 86, 2]])] });
      arms(cv, c, { r0: 5.2, r1: 4.8, t: 0.7, lines: [[22, 70, 2], [23, 71, 2]] });
      sash(cv, c2, 70, 2, 31, 10);
    },
  },
  alineDress: {
    name: "A-line dress", colors: ["#fbebdc", "#5a4038", "#d9b45a"], tags: tag("common", ["casual", "cute", "vintage"], ["date", "picnic", "school"]),
    draw(cv, [c, c2, c3]) {
      const { s } = frock(cv, c, { neck: NECK.v(55, 3.6), sk: { hem: 98, hw: 15.4, dip: 1 } });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...folds(s, spread(4, 0.6), { a: 6, hi: 4 }), ...hemLine(s)] });
      arms(cv, c, { r0: 5.6, r1: 5, t: 0.4, lines: [[23, 62, 2], [24, 62, 2]] });
      belt(cv, c2, c3, 70, 2.2);
    },
  },
  tieredCasual: {
    name: "Tiered casual dress", colors: ["#fbe9de", "#f1c6c0"], tags: tag("common", ["casual", "cute", "boho"], ["picnic", "beach"]),
    draw(cv, [c, c2]) {
      tier(cv, c, 88, 99, 13, 16.4, { p: 3, a: 0.8, n: 8, group: "dress3" });
      tier(cv, c, 79.5, 90, 10.6, 13.6, { p: 3, a: 0.7, n: 6, group: "dress2" });
      tier(cv, c, 71, 81, 7.4, 11, { p: 3, a: 0.6, gathers: false, n: 4, group: "dress1" });
      frock(cv, c, { neck: NECK.sq(), sk: null, lines: smock(57, 59, 31, 41, 2) });
      arms(cv, c, { r0: 5.6, r1: 5.2, t: 0.36, puff: 1.05, lines: [[21, 58, 2], [25, 57, 2]] });
      paint(cv, rect(31.4, 54.4, 40.6, 55.8), c2, { R: 1, group: "trim" });
    },
  },
  hoodieDress: {
    name: "Hoodie dress", colors: ["#ead7da", "#ffffff"], tags: tag("common", ["casual", "street"], ["travel", "winter", "picnic"]),
    draw(cv, [c, c2]) {
      const m = minus(shift(97, 3.2, 1), NECK.crew());
      const pk = [...hl(74, 32, 40, 1), ...L2([[31, 75, 1], [31, 76, 1], [30, 77, 1], [30, 78, 1], [30, 79, 1], [30, 80, 1]]), ...hl(81, 30, 42, 1)];
      paint(cv, m, c, { R: 6, group: "dress", lines: [...pk, ...hl(94, 24, 48, 2), ...hl(95, 24, 48, 1)] });
      arms(cv, c, { r0: 5.6, r1: 4.6, t: 1, cuff: 3 });
      hood(cv, c);
      strings(cv, c2, 62);
    },
  },
  sweaterDress: {
    name: "Sweater dress", colors: ["#f4caa0"], tags: tag("common", ["casual", "vintage"], ["winter", "holiday", "date"]),
    draw(cv, [c]) {
      const cl = [];
      for (const cx of [32, 36, 40]) for (let y = 54; y <= 92; y++) { const k = (y - 54) % 6, o = k < 3 ? k - 1 : 4 - k; cl.push([cx + o, y, 2], [cx - o, y, k === 2 || k === 5 ? 4 : 2]); }
      paint(cv, shift(97, 2.8, 1.2), c, { R: 6, group: "dress", lines: [...cl, ...hl(94, 24, 48, 2), ...hl(95.5, 24, 48, 1)] });
      const sl = []; for (let y = 60; y <= 84; y++) { const k = y % 6, o = k < 3 ? k - 1 : 4 - k; sl.push([23 + o - Math.round((y - 60) * 0.1), y, 2]); }
      arms(cv, c, { r0: 6, r1: 5, t: 1, cuff: 3, lines: sl });
      paint(cv, poly(mask(), [[32.4, 44.6], [39.6, 44.6], [40.8, 52], [36, 53.4], [31.2, 52]]), c, { R: 3, group: "stand", lines: [...hl(47, 33, 39, 2), ...hl(49.5, 32, 40, 1)] });
    },
  },
  knitDress: {
    name: "Knit dress", colors: ["#efd8c4"], tags: tag("common", ["casual", "office"], ["date", "interview", "winter"]),
    draw(cv, [c]) {
      const rl = []; for (let x = 30; x <= 42; x += 2) for (let y = 53; y <= 103; y++) rl.push([x, y, 2]);
      for (const x of [26, 28, 44, 46]) for (let y = 80; y <= 103; y++) rl.push([x, y, 2]);
      const m = minus(shift(104, 3.4, 0.3), NECK.crew());
      paint(cv, m, c, { R: 6, group: "dress", lines: [...rl, ...hl(102, 24, 48, 1)] });
      arms(cv, c, { r0: 5.2, r1: 4.6, t: 0.45, cuff: 1.8, lines: [[23, 60, 2], [24, 62, 2]] });
      paint(cv, sym(poly(mask(), [[31.6, 48.6], [36, 47.8], [36, 50.6], [32.4, 50.8]])), c, { R: 1, group: "neckband", bias: -0.1 });
    },
  },
  denimDress: {
    name: "Denim dress", colors: ["#3f5690", "#d9b45a"], overTop: true, tags: tag("common", ["casual", "vintage"], ["picnic", "travel", "school"]),
    draw(cv, [c, c2]) {
      const body = sym(poly(mask(), [[29.8, 56.5], [36, 56.5], [36, 72], [29.4, 72], [30.6, 66]]));
      const { s } = frock(cv, c, { body, sk: { hem: 102, hw: 14.2, dip: 0.6 }, lines: [...vl(36, 57, 101, 2), ...L2([[29, 75, 2], [30, 76, 2], [30, 77, 2], [31, 78, 2]]), ...hl(58, 30, 42, 4)] });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...vl(36, 73, 101, 2), ...folds(s, [-0.6, 0.6], { a: 10 }), ...hemLine(s, 1.6)] });
      paint(cv, straps(30.6, 2.2, 57.5), c, { R: 1, group: "ostrap" });
      btns(cv, c2, [[37.3, 60], [37.3, 65], [37.3, 76], [37.3, 82], [37.3, 88], [37.3, 94]], 0.8);
    },
  },
  overallDress: {
    name: "Overall dress", colors: ["#5d7ab6", "#d9b45a"], overTop: true, tags: tag("common", ["casual", "cute"], ["picnic", "travel"]),
    draw(cv, [c, c2]) {
      const bib = poly(mask(), [[30.5, 60], [41.5, 60], [42, 72], [30, 72]]);
      const { s } = frock(cv, c, { body: bib, sk: { hem: 105, hw: 15, dip: 0.8 }, lines: [] });
      const L = [...hl(71, 28, 44)];
      for (let x = 33; x <= 39; x++) L.push([x, 63, 2], [x, 68, 2]);
      for (const y of [64, 65, 66, 67]) L.push([33, y, 2], [39, y, 2]);
      for (const y of [84, 92]) for (let x = 27; x <= 33; x++) L.push(...L2([[x, y, 2]]));
      for (let y = 84; y <= 92; y++) L.push(...L2([[27, y, 2], [33, y, 2]]));
      L.push(...folds(s, [-0.2, 0.2], { a: 22, step: 1 }), ...hemLine(s, 1.6));
      paint(cv, union(bib, s.m), c, { R: 5, group: "dress", lines: L });
      paint(cv, sym(poly(mask(), [[29, 50.5], [31.6, 50.5], [33.2, 61], [30.8, 61]])), c, { R: 1, group: "ostrap" });
      const btn = ellipse(mask(), 32, 61.5, 1.4, 1.4); ellipse(btn, 40, 61.5, 1.4, 1.4);
      paint(cv, btn, c2, { R: 1, group: "obtn" });
    },
  },
  utilityDress: {
    name: "Utility dress", colors: ["#c8a079", "#5a4030", "#d9b45a"], tags: tag("common", ["casual", "street"], ["travel", "picnic"]),
    draw(cv, [c, c2, c3]) {
      const { s } = frock(cv, c, { neck: NECK.v(54, 3.4), sk: { hem: 99, hw: 13.6, dip: 0.6 }, seam: false, lines: vl(36, 54, 98, 2) });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...vl(36, 73, 98, 2), ...folds(s, [-0.6, 0.6], { a: 8 }), ...hemLine(s, 1.4)] });
      const pk = sym(rect(30.6, 56, 34.6, 62)), fl = sym(rect(30.4, 55.4, 34.8, 57.6));
      paint(cv, pk, c, { R: 1.5, group: "pocket", bias: -0.05 }); paint(cv, fl, c, { R: 1, group: "flap", bias: 0.05 });
      const lp = sym(rect(27.4, 79, 32.4, 86)); paint(cv, lp, c, { R: 1.5, group: "lpocket", lines: L2(hl(80, 28, 32, 1)) });
      arms(cv, c, { r0: 5.2, r1: 4.6, t: 0.5, cuff: 2.6 });
      shirtCollar(cv, c);
      belt(cv, c2, c3, 70, 2.2);
      btns(cv, c3, [[36, 58], [36, 63], [36, 77], [36, 84], [36, 91]], 0.6);
    },
  },
  // ===== dễ thương =====
  babydoll: {
    name: "Babydoll dress", colors: ["#fbe2df", "#e7a3b4"], tags: tag("common", ["cute"], ["date", "picnic", "party"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { waist: 62, neck: NECK.sq(), sk: { hem: 97, hw: 16, bulge: 0.3, dip: 1.4, hemFn: scal(curve(97, 16, 16, 1.4), 3.4, 0.7) } });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...folds(s, spread(6, 0.8), { a: 6, hi: 4 }), ...hl(56, 32, 40, 4)] });
      lace(cv, s, c, 2.4, 0.9, 2.2, "frill", false);
      paint(cv, rect(30.2, 61.2, 41.8, 63.2), c2, { R: 1, group: "trim" });
      bowAt(cv, c2, 36, 62.2, 1);
      arms(cv, c, { r0: 5.6, r1: 5.2, t: 0.36, puff: 1.15, lines: [[21, 58, 2], [25, 57, 2]] });
    },
  },
  peterPanDress: {
    name: "Peter Pan dress", colors: ["#39406e", "#ffffff"], tags: tag("common", ["cute", "vintage"], ["school", "date"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { neck: NECK.crew(), sk: { hem: 99, hw: 15, bulge: 0.3, dip: 1 }, lines: btnLines(36, [57, 61, 65], 4) });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...folds(s, spread(5, 0.75), { a: 5, hi: 4 }), ...hemLine(s, 1.6)] });
      arms(cv, c, { r0: 5.5, r1: 5, t: 0.42, puff: 0.95, cuff: 1.6, cuffC: c2 });
      roundCollar(cv, c2);
      bowAt(cv, c, 36, 53.4, 0.7);
    },
  },
  sailorDress: {
    name: "Sailor dress", colors: ["#f6f3ee", "#33416e", "#e0485e"], tags: tag("common", ["cute"], ["school", "beach"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ hem: 98, hw: 15.2, dip: 0.6 });
      paint(cv, s.m, c2, { R: 4, group: "dskirt", lines: [...folds(s, spread(9, 0.88), { a: 3, hi: 4 }), ...hemLine(s, 2.4, 5)] });
      frock(cv, c, { sk: null, lines: vl(36, 60, 71, 2) });
      arms(cv, c, { r0: 5.5, r1: 5, t: 0.42, puff: 0.6, cuff: 2, cuffC: c2 });
      const collar = sym(poly(mask(), [[26.5, 51], [33, 49.5], [36, 60], [31, 58], [27, 55]]));
      const cl = []; for (let i = 0; i < 6; i++) cl.push([28 + i, 53 + Math.round(i * 0.6), 4]);
      paint(cv, collar, c2, { R: 3, group: "collar", lines: L2(cl) });
      const bow = poly(mask(), [[36, 59], [31, 56.5], [31, 62.5]]);
      poly(bow, [[36, 59], [41, 56.5], [41, 62.5]]); ellipse(bow, 36, 59.5, 1.8, 1.8);
      poly(bow, [[35, 60], [33, 67], [35, 66]]); poly(bow, [[37, 60], [39, 67], [37, 66]]);
      paint(cv, bow, c3, { R: 2, group: "bow" });
    },
  },
  ribbonDress: {
    name: "Ribbon dress", colors: ["#fbdde0", "#c8475a"], tags: tag("common", ["cute"], ["date", "party", "holiday"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { neck: NECK.crew(), sk: { hem: 99, hw: 15.6, bulge: 0.4, dip: 1.2 } });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...folds(s, spread(6, 0.8), { a: 6, hi: 4 })] });
      tint(cv, and(s.m, area((x, y) => { const d = s.hemAt(x) - y; return (d > 2 && d < 2.9) || (d > 4 && d < 4.6); })), c2, "dress");
      arms(cv, c, { r0: 5.6, r1: 5.2, t: 0.4, puff: 1, cuff: 1.4, cuffC: c2 });
      ribbon(cv, c2, 52.6, 1.15);
    },
  },
  frillDress: {
    name: "Frill dress", colors: ["#fbd5d8", "#fff6f4"], tags: tag("common", ["cute"], ["picnic", "date", "party"]),
    draw(cv, [c, c2]) {
      const t3 = tier(cv, c, 92, 100, 14, 16.6, { p: 2.2, a: 1.1, n: 8, group: "fr3" });
      const t2 = tier(cv, c, 86, 94, 12.4, 15, { p: 2.2, a: 1.1, n: 7, group: "fr2" });
      const { s } = frock(cv, c, { neck: NECK.crew(), sk: { hem: 88, hw: 13, dip: 0.6 } });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: folds(s, spread(4, 0.6), { a: 5 }) });
      for (const [t, g] of [[t3, "fr3"], [t2, "fr2"]]) tint(cv, and(t.m, area((x, y) => y > t.hemAt(x) - 1.3)), c2, g);
      arms(cv, c, { r0: 5.4, r1: 5, t: 0.38, puff: 1 });
      const col = mask(); for (let x = 31.5; x <= 40.5; x += 1.8) ellipse(col, x, 49.6 + Math.abs(x - 36) * 0.15, 1.3, 1.9);
      paint(cv, col, c2, { R: 1, group: "collar" });
    },
  },
  laceDress: {
    name: "Lace dress", colors: ["#fbebe0", "#f2cdc4"], tags: tag("rare", ["cute", "vintage", "elegant"], ["date", "wedding", "party"]),
    draw(cv, [c, c2]) {
      const ll = []; for (let y = 54; y <= 70; y += 3) for (let x = 30 + (y % 2); x <= 42; x += 3) ll.push([x, y, 4], [x + 1, y + 1, 2]);
      const { s } = frock(cv, c, { neck: NECK.scoop(), sk: { hem: 100, hw: 15.6, bulge: 0.3, dip: 1.2 }, lines: ll });
      const sl = []; for (let y = 75; y <= 92; y += 3) for (let x = 24 + (y % 2); x <= 48; x += 3) sl.push([x, y, 4], [x + 1, y + 1, 2]);
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...sl, ...folds(s, [-0.7, 0.7], { a: 8 })] });
      lace(cv, s, c2, 5, 1.2, 2.4);
      arms(cv, c, { r0: 5.4, r1: 5, t: 0.42, puff: 0.9 });
      const col = mask(); for (let x = 31; x <= 41; x += 2) ellipse(col, x, 53.4 + Math.abs(x - 36) * -0.5, 1.2, 1.3);
      paint(cv, col, c2, { R: 1, group: "collar" });
    },
  },
  ruffleDress: {
    name: "Ruffle dress", colors: ["#f6c4ce", "#ffffff", "#c8475a"], tags: tag("rare", ["cute"], ["party", "date"]),
    draw(cv, [c, c2, c3]) {
      const T = [[93, 101, 14.6, 17], [87, 95, 12.8, 15.2], [81, 89, 11, 13.4]].map(([a, b, w0, w1], k) => [tier(cv, c, a, b, w0, w1, { p: 2.2, a: 1.1, n: 7, group: "ru" + k }), "ru" + k]);
      frock(cv, c, { neck: NECK.crew(), sk: { hem: 83, hw: 11, dip: 0.4 } });
      for (const [t, g] of T) tint(cv, and(t.m, area((x, y) => y > t.hemAt(x) - 1.3)), c2, g);
      arms(cv, c, { r0: 5.6, r1: 5.2, t: 0.38, puff: 1.1 });
      const col = mask(); for (let x = 31.5; x <= 40.5; x += 1.8) ellipse(col, x, 49.6 + Math.abs(x - 36) * 0.15, 1.3, 1.9);
      paint(cv, col, c2, { R: 1, group: "collar" });
      ribbon(cv, c3, 53, 0.8);
    },
  },
  angelDress: {
    name: "Angel dress", colors: ["#fbf7f4", "#a8b7e6"], tags: tag("rare", ["cute", "fantasy"], ["wedding", "party", "holiday"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { neck: NECK.crew(), sk: { hem: 104, hw: 17, bulge: 0.4, dip: 1.4, hemFn: scal(curve(104, 17, 17, 1.4), 3.6, 0.8) } });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: folds(s, spread(6, 0.8), { a: 6, hi: 4 }) });
      lace(cv, s, c2, 3.2, 1.1, 2.4);
      arms(cv, c, { r0: 4.8, r1: 4.6, t: 1, puff: 1.05 });
      const cuff = mask(); for (let x = 16.5; x <= 25.5; x += 2) { const [cx, cy] = onForearm([[x, 87.5]])[0]; ellipse(cuff, cx, cy, 1.5, 1.8); }
      paint(cv, cuff, c2, { R: 1, group: "cuffL" }); paint(cv, flipX(cuff), c2, { R: 1, group: "cuffR" });
      const col = mask(); for (let x = 31.5; x <= 40.5; x += 1.8) ellipse(col, x, 49.8 + Math.abs(x - 36) * 0.18, 1.4, 2.1);
      paint(cv, col, c, { R: 1, group: "collar" });
      paint(cv, rect(29.6, 70.2, 42.4, 71.8), c2, { R: 1, group: "trim" });
    },
  },
  puffSleeveDress: {
    name: "Puff sleeve dress", colors: ["#fff1e4", "#f0bfc4"], tags: tag("common", ["cute", "vintage"], ["date", "picnic"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { neck: NECK.sq(), sk: { hem: 101, hw: 16, bulge: 0.3, dip: 1.2 }, lines: [...vl(33, 57, 70, 2, 2), ...vl(39, 57, 70, 2, 2)] });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...folds(s, spread(6, 0.8), { a: 6, hi: 4 }), ...hemLine(s, 1.6)] });
      arms(cv, c, { r0: 5.6, r1: 5.4, t: 0.34, puff: 1.4, lines: [[20, 57, 2], [21, 58, 2], [25, 56, 2], [25, 57, 2]] });
      paint(cv, rect(31.5, 54.5, 40.5, 56), c2, { R: 1, group: "trim" });
      bowAt(cv, c2, 36, 55.4, 0.6);
    },
  },
  smockedDress: {
    name: "Smocked dress", colors: ["#e4d0e6", "#f6eef6"], tags: tag("common", ["cute", "boho"], ["picnic", "beach", "date"]),
    draw(cv, [c, c2]) {
      const body = sym(poly(mask(), [[25, 57], [36, 57], [36, 72], [29.5, 72], [30.5, 66], [29, 60]]));
      tier(cv, c, 90, 100, 14, 16.8, { p: 2.6, a: 1, n: 8, group: "sm2" });
      const { s } = frock(cv, c, { body, sk: { hem: 92, hw: 13.6, dip: 0.6 }, seam: false, lines: smock(59, 71, 29, 43, 1.6) });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...smock(59, 71, 29, 43, 1.6), ...folds(s, spread(5, 0.7), { a: 4 })] });
      const r = sym(poly(mask(), [[21.5, 55.5], [36, 55.5], [36, 60.5], [22, 61.5]]));
      for (let x = 22.5; x <= 49.5; x += 3.5) ellipse(r, x, 61 + Math.abs(x - 36) * 0.03, 2, 2.2);
      const rl = []; for (let x = 24; x <= 49; x += 3.5) for (let y = 57; y <= 61; y++) rl.push([Math.round(x), y, 2]);
      paint(cv, r, c2, { R: 2, group: "ruffle", lines: rl });
    },
  },
  layeredDress: {
    name: "Layered dress", colors: ["#fbe5dc", "#fffaf6"], tags: tag("rare", ["cute"], ["party", "date", "picnic"]),
    draw(cv, [c, c2]) {
      tier(cv, c2, 91, 102, 14.4, 17.4, { p: 2.4, a: 1, n: 8, group: "ly3" });
      tier(cv, c, 83, 95, 12.4, 16, { p: 3.4, a: 0.8, n: 6, group: "ly2" });
      const t1 = tier(cv, c2, 77, 88, 10.4, 14, { p: 2.2, a: 1, n: 6, group: "ly1" });
      frock(cv, c, { neck: NECK.crew(), sk: { hem: 80, hw: 10.6, dip: 0.3 }, lines: btnLines(36, [57, 61, 65], 4) });
      arms(cv, c, { r0: 5.6, r1: 5.2, t: 0.38, puff: 1.05 });
      const col = mask(); for (let x = 31.5; x <= 40.5; x += 1.8) ellipse(col, x, 49.6 + Math.abs(x - 36) * 0.15, 1.3, 1.9);
      paint(cv, col, c2, { R: 1, group: "collar" });
      bowAt(cv, c, 36, 72, 0.9);
    },
  },
  lolitaDress: {
    name: "Lolita dress", colors: ["#5c3b35", "#f4d2d6", "#fffaf6"], tags: tag("super", ["cute", "vintage", "fantasy"], ["party", "holiday"]),
    draw(cv, [c, c2, c3]) {
      const under = tier(cv, c2, 92, 102, 15, 17.6, { p: 2.4, a: 1, n: 8, group: "petti" });
      lace(cv, under, c3, 2.4, 1.2, 2.2);
      const { s } = frock(cv, c, { neck: NECK.sq(), sk: { hem: 96, hw: 16.6, bulge: 0.9, dip: 1.6, hemFn: scal(curve(96, 16.6, 16.6, 1.6), 5.5, 1.4) } });
      paint(cv, s.m, c, { R: 6, group: "dress", lines: folds(s, spread(5, 0.75), { a: 6, hi: 4 }) });
      lace(cv, s, c3, 1.8, 1, 2.2, "frill", false);
      const lac = []; for (let y = 58; y <= 70; y += 2) lac.push([34, y, 5], [35, y + 1, 5], [37, y + 1, 5], [38, y, 5]);
      paint(cv, poly(mask(), [[33.2, 56], [38.8, 56], [38, 71], [34, 71]]), c2, { R: 2, group: "panel", lines: lac });
      arms(cv, c2, { r0: 5.6, r1: 5.2, t: 0.38, puff: 1.1 });
      const col = mask(); for (let x = 31.5; x <= 40.5; x += 1.8) ellipse(col, x, 55.6, 1.2, 1.4);
      paint(cv, col, c3, { R: 1, group: "collar" });
      bowAt(cv, c2, 36, 71.6, 1.1);
      bowAt(cv, c2, 23, 99, 0.6); bowAt(cv, c2, 49, 99, 0.6);
    },
  },
  // ===== thanh lịch, dạ tiệc =====
  sheath: {
    name: "Sheath dress", colors: ["#353f6c", "#6a4a30", "#d9b45a"], tags: tag("common", ["office", "elegant"], ["interview", "party"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ y0: 70, hem: 103, hw: 10.6, dip: 0.3 });
      frock(cv, c, { body: SLEEVELESS(), neck: boat(), waist: 70, sk: { hem: 103, hw: 10.6, dip: 0.3 }, seam: false, cut: poly(mask(), [[35.4, 104], [36.6, 104], [36, 98.5]]),
        lines: [...L2([[32, 58, 2], [32, 61, 2], [32, 64, 2], [31, 80, 2], [31, 84, 2], [31, 88, 2], [31, 92, 2]]), ...hemLine(s, 1.4)] });
      belt(cv, c2, c3, 69.6, 2);
    },
  },
  bodycon: {
    name: "Bodycon dress", colors: ["#7a2f40"], tags: tag("common", ["elegant", "y2k"], ["party", "concert", "date"]),
    draw(cv, [c]) {
      const rl = []; for (let k = 0; k < 7; k++) for (let i = 0; i < 9; i++) rl.push(...L2([[30 + i, 62 + k * 5 + Math.round(i * 0.5), 2]]));
      frock(cv, c, { body: SWEET(), sk: { hem: 98, hw: 10.4, dip: 0.3 }, seam: false, lines: rl });
      paint(cv, straps(30.8, 1, 57), c, { R: 1, group: "ostrap" });
    },
  },
  mermaid: {
    name: "Mermaid dress", colors: ["#2f3462"], tags: tag("rare", ["elegant"], ["party", "wedding"]),
    draw(cv, [c]) {
      const f = shape({ y0: 66, hem: 104, hw: 10.2, dip: 0 }), w = (y) => (y < 100 ? f.w(y) : 10.2 + ((y - 100) / 27) ** 1.4 * 9);
      const hemFn = scal((x) => 127 + 1 * (1 - ((x - 36) / 19) ** 2), 4, 0.8);
      const sk = area((x, y) => y >= 66 && y <= hemFn(x) && Math.abs(x - 36) <= w(y));
      const L = []; for (const k of [-0.75, -0.4, 0, 0.4, 0.75]) for (let y = 104; y < 125; y++) L.push([Math.round(36 + k * w(y)), y, 2], [Math.round(36 + k * w(y)) + 1, y, 4]);
      frock(cv, c, { body: SWEET(), add: sk, sk: null, lines: [...L, ...hl(100, 25, 47, 1)] });
      paint(cv, straps(30.8, 1.2, 57), c, { R: 1, group: "ostrap" });
    },
  },
  slitDress: {
    name: "Slit dress", colors: ["#2b3152"], tags: tag("rare", ["elegant"], ["party", "concert"]),
    draw(cv, [c]) {
      frock(cv, c, { body: TUBE(), waist: 68, sk: { hem: 127, hw: 12, dip: 0.6 }, seam: false, cut: poly(mask(), [[28.2, 130], [34.4, 130], [32.4, 95]]),
        lines: [...hl(58, 30, 42, 4), ...folds({ y0: 68, w: () => 11, hemAt: () => 125 }, [0.45, 0.75], { a: 28 })] });
    },
  },
  columnDress: {
    name: "Column dress", colors: ["#2d3048", "#c9a76a"], tags: tag("common", ["elegant", "office"], ["party", "interview"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { body: SWEET(0.6), waist: 70, sk: { hem: 127, hw: 11.6, dip: 0.4 }, seam: false });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...folds(s, [-0.45, 0.45], { a: 14, hi: 4 }), ...hemLine(s, 1.4)] });
      paint(cv, straps(30.6, 1.6, 57), c, { R: 1, group: "ostrap" });
      paint(cv, rect(29.6, 69.6, 42.4, 71.4), c2, { R: 1, group: "trim", lines: [[36, 70, 5]] });
    },
  },
  wrapFormal: {
    name: "Wrap formal dress", colors: ["#6a2e30", "#c9a76a"], tags: tag("rare", ["elegant", "vintage"], ["party", "wedding"]),
    draw(cv, [c, c2]) {
      const hemFn = (x) => 127 + 0.6 * (1 - ((x - 36) / 15) ** 2);
      const wl = []; for (let y = 73; y < 126; y++) wl.push([Math.round(38 + (y - 73) * 0.16), y, 1], [Math.round(39 + (y - 73) * 0.16), y, 4]);
      for (let y = 51; y <= 70; y++) wl.push([Math.round(32.6 + (y - 51) * 0.42), y, 1]);
      frock(cv, c, { neck: NECK.v(62, 4.6), sk: { hem: 127, hw: 15, hemFn }, cut: poly(mask(), [[43.2, 130], [49, 130], [43, 100]]),
        lines: [...wl, ...L2([[28, 90, 2], [27, 100, 2], [26, 110, 2]])] });
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, lines: [[22, 70, 2], [21, 78, 2]] });
      sash(cv, c2, 70, 2, 31, 14);
    },
  },
  offShoulderDress: {
    name: "Off-shoulder dress", colors: ["#fbeedd"], tags: tag("rare", ["elegant", "boho"], ["wedding", "beach", "party"]),
    draw(cv, [c]) {
      const body = sym(poly(mask(), [[25, 57], [36, 57], [36, 72], [29.5, 72], [30.5, 66], [29, 60]]));
      const { s } = frock(cv, c, { body, sk: { hem: 127, hw: 18.6, bulge: 0.3, dip: 1.2, hemFn: scal(curve(127, 18.6, 18.6, 1.2), 6, 0.9) } });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: folds(s, spread(7, 0.82), { a: 8, hi: 4 }) });
      const r = sym(poly(mask(), [[20.5, 55.5], [36, 55.5], [36, 61], [21.5, 62]]));
      for (let x = 22; x <= 50; x += 3.5) ellipse(r, x, 61.5 + Math.abs(x - 36) * 0.03, 2, 2.2);
      const rl = []; for (let x = 23.5; x <= 50; x += 3.5) for (let y = 57; y <= 62; y++) rl.push([Math.round(x), y, 2]);
      paint(cv, r, c, { R: 2, group: "ruffle", lines: rl });
    },
  },
  oneShoulder: {
    name: "One-shoulder dress", colors: ["#30366a"], tags: tag("rare", ["elegant"], ["party", "concert"]),
    draw(cv, [c]) {
      const body = poly(mask(), [[27.4, 51.4], [31.4, 50], [43.4, 58.4], [42.6, 62], [41.6, 66], [42.4, 72], [29.6, 72], [30.6, 66], [29.4, 58]]);
      const dl = []; for (let k = 0; k < 4; k++) for (let i = 0; i < 8; i++) dl.push([31 + i + k, 55 + k * 3 + Math.round(i * 0.6), 2]);
      frock(cv, c, { body, waist: 70, sk: { hem: 127, hw: 13, dip: 0.5 }, seam: false, cut: poly(mask(), [[39.4, 130], [45, 130], [40.4, 98]]),
        lines: [...dl, ...L2([[32, 92, 2], [31, 102, 2], [31, 112, 2]])] });
    },
  },
  halterDress: {
    name: "Halterneck dress", colors: ["#2e3458"], tags: tag("rare", ["elegant", "y2k"], ["party", "beach"]),
    draw(cv, [c]) {
      const body = sym(poly(mask(), [[29.2, 57.5], [34.2, 49], [36, 49.5], [36, 72], [29.5, 72], [30.5, 66]]));
      const { s } = frock(cv, c, { body, waist: 70, sk: { hem: 127, hw: 14.6, dip: 0.8 }, seam: false, lines: vl(36, 53, 70, 2) });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...vl(36, 53, 70, 2), ...folds(s, spread(4, 0.6), { a: 12, hi: 4 })] });
      paint(cv, poly(mask(), [[33, 46.5], [39, 46.5], [39.2, 48.6], [32.8, 48.6]]), c, { R: 1, group: "halterBand" });
    },
  },
  bowBack: {
    name: "Bow-back dress", colors: ["#fbefe6", "#c76f80"], tags: tag("rare", ["elegant", "cute"], ["wedding", "party", "date"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { body: SWEET(), sk: { hem: 126, hw: 19.4, bulge: 0.6, dip: 1.4 } });
      paint(cv, s.m, c, { R: 6, group: "dress", lines: folds(s, spread(7, 0.82), { a: 8, hi: 4 }) });
      paint(cv, straps(30.8, 1.2, 57), c, { R: 1, group: "ostrap" });
      const t = poly(mask(), [[35, 72], [31, 94], [34, 92]]); poly(t, [[37, 72], [41, 94], [38, 92]]);
      paint(cv, t, c2, { R: 2, group: "bowT", lines: [[33, 85, 2], [39, 85, 2]] });
      bowAt(cv, c2, 36, 70.6, 1.6);
    },
  },
  eveningDress: {
    name: "Evening dress", colors: ["#2a2c48", "#c9a76a"], tags: tag("rare", ["elegant"], ["party", "concert", "wedding"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { neck: NECK.v(60, 4.4), body: SLEEVELESS(), sk: { hem: 127, hw: 17, bulge: 0.2, dip: 1 } });
      paint(cv, s.m, c, { R: 5, group: "dress", bias: -0.08, lines: folds(s, spread(6, 0.8), { a: 30 }) });
      const hemFn = scal((x) => 99 + Math.max(0, x - 20) * 0.5, 4, 1);
      const o = shape({ hem: 118, hw: 17.6, bulge: 0.3, hemFn });
      paint(cv, o.m, c, { R: 5, group: "drape", lines: folds(o, [-0.6, -0.2, 0.3, 0.7], { a: 6, hi: 4 }) });
      tint(cv, and(o.m, area((x, y) => y > o.hemAt(x) - 1.6)), c2, "drape");
      paint(cv, rect(29.6, 70, 42.4, 71.8), c2, { R: 1, group: "trim" });
      ink(cv, minus(poly(mask(), [[30.6, 47], [41.4, 47], [36, 61.5]]), poly(mask(), [[32, 46], [40, 46], [36, 59.6]])), c2, 4);
    },
  },
  gown: {
    name: "Long gown", colors: ["#fbf1ea", "#e8c6cf", "#d9b45a"], tags: tag("super", ["elegant", "fantasy"], ["wedding", "party"]),
    draw(cv, [c, c2, c3]) {
      const { s } = frock(cv, c2, { body: SWEET(), sk: { hem: 126, hw: 15, dip: 0.8 } });
      paint(cv, s.m, c2, { R: 5, group: "dress", lines: folds(s, spread(5, 0.7), { a: 10 }) });
      paint(cv, SWEET(), c, { R: 4, group: "bodice", lines: [...vl(33, 59, 70, 2), ...vl(39, 59, 70, 2), ...vl(36, 58, 71, 4)] });
      paint(cv, straps(30.8, 1, 57), c, { R: 1, group: "ostrap" });
      const outer = shape({ hem: 127, hw: 20.4, bulge: 0.4, dip: 1.4, hemFn: scal(curve(127, 20.4, 20.4, 1.4), 5, 0.8) });
      veil(cv, minus(outer.m, area((x, y) => y < 73)), c, 0.5);
      const fl = mask(); for (let x = 19; x <= 53; x += 3.6) for (let y = 86; y <= 124; y += 7) ellipse(fl, x + ((y * 7) % 3), y + ((x * 3) % 4), 0.9, 0.8);
      ink(cv, and(fl, outer.m), c3, 4);
      paint(cv, rect(29.6, 70.4, 42.4, 72), c3, { R: 1, group: "trim" });
    },
  },
  // ===== theo chủ đề, đặc biệt =====
  kimonoDress: {
    name: "Kimono dress", colors: ["#f7d3cd", "#465686", "#e0707e"], tags: tag("super", ["vintage", "elegant"], ["holiday", "travel", "party"]),
    draw(cv, [c, c2, c3]) {
      const wl = []; for (let y = 50; y <= 126; y++) { const x = y < 62 ? 32.4 + (y - 50) * 0.36 : 36.8 + (y - 62) * 0.05; wl.push([Math.round(x), y, 1]); }
      const { m } = frock(cv, c, { neck: NECK.v(61, 3.8), sk: { hem: 126, hw: 12.4, dip: 0.4 }, seam: false, lines: wl });
      const sl = sym(poly(mask(), [[28.4, 52], [24, 56], [18.4, 66], [16.6, 88.6], [21, 90], [25.6, 87], [26.8, 72], [29.6, 62]]));
      paint(cv, sl, c, { R: 4, group: "sleeve", lines: L2([[22, 70, 2], [21, 76, 2], [20, 82, 2]]) });
      paint(cv, minus(sym(poly(mask(), [[32.2, 47.6], [36, 60], [36, 62.6], [30.8, 50.6]])), NECK.v(58.6, 3)), c3, { R: 1, group: "eri" });
      paint(cv, rect(29.4, 63.4, 42.6, 71.4), c2, { R: 2, group: "obi", lines: [...hl(65, 30, 42, 4), ...hl(70, 30, 42, 1)] });
      ink(cv, rect(29.4, 67, 42.6, 67.8), c3, 3);
      const fl = mask(); for (const [x, y] of [[26, 98], [43, 92], [31, 112], [44, 118], [38, 104], [19, 72], [53, 80], [22, 84], [49, 66], [28, 122]]) ellipse(fl, x, y, 1.3, 1.2);
      paint(cv, and(fl, union(m, sl)), c3, { R: 1, group: "flower", lines: [] });
    },
  },
  cheongsam: {
    name: "Cheongsam", colors: ["#8c2a36", "#d9b45a"], tags: tag("super", ["elegant", "vintage"], ["holiday", "party", "travel"]),
    draw(cv, [c, c2]) {
      const fl = []; for (const [x, y] of [[33, 62], [40, 76], [31, 88], [42, 100], [34, 110], [39, 118]]) fl.push([x, y, 4], [x + 1, y, 5], [x, y + 1, 5], [x - 1, y, 4], [x, y - 1, 4]);
      frock(cv, c, { waist: 70, neck: NECK.crew(), sk: { hem: 120, hw: 10.8, dip: 0.3 }, seam: false, cut: poly(mask(), [[24, 122], [29.6, 122], [27, 100]]), lines: fl });
      arms(cv, c, { r0: 5.4, r1: 5, t: 0.3, cuff: 1.6, cuffC: c2 });
      standCollar(cv, c, 45.5);
      ink(cv, stroke(mask(), [35.6, 52.4], [40, 53], [42.6, 60], 0.6, 0.6), c2, 3);
      ink(cv, area((x, y) => y >= 45.5 && y < 46.5 && x > 32.4 && x < 39.6), c2, 3);
      ink(cv, area((x, y) => (y > 118.6 && y < 119.6 && Math.abs(x - 36) < 11) || (x > 26.4 && x < 27.4 && y > 100 && y < 120 && y > 100 + (27 - x) * 0)), c2, 3);
      btns(cv, c2, [[38.2, 53.4], [40.6, 55], [42, 58]], 0.9);
    },
  },
  hanfu: {
    name: "Hanfu-inspired dress", colors: ["#f6dccf", "#cf6468", "#fffaf4"], tags: tag("super", ["elegant", "fantasy", "vintage"], ["holiday", "party", "wedding"]),
    draw(cv, [c, c2, c3]) {
      const { s } = frock(cv, c, { waist: 64, neck: NECK.v(60, 3.6), sk: { hem: 127, hw: 18.4, bulge: 0.2, dip: 1.2, hemFn: scal(curve(127, 18.4, 18.4, 1.2), 7, 0.8) }, seam: false });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: folds(s, spread(7, 0.82), { a: 8, hi: 4 }) });
      const sl = sym(poly(mask(), [[28.4, 52], [23, 57], [16.4, 68], [13.4, 92], [19, 95], [25.6, 88], [26.8, 72], [29.6, 62]]));
      paint(cv, sl, c, { R: 4, group: "sleeve", lines: L2([[21, 72, 2], [19, 80, 2], [17, 88, 2]]) });
      tint(cv, area((x, y) => { const xx = Math.min(x, 72 - x); return y > 93 - (xx - 13) * 0.4 - 1.6; }), c3, "sleeve");
      paint(cv, minus(sym(poly(mask(), [[31.8, 47.4], [36, 59.4], [36, 62.4], [30.4, 50.8]])), NECK.v(58, 3)), c3, { R: 1, group: "eri" });
      paint(cv, rect(29.6, 62, 42.4, 66.4), c2, { R: 2, group: "obi", lines: hl(64, 30, 42, 4) });
      const t = poly(mask(), [[35.4, 66], [33.6, 96], [35.4, 95]]); poly(t, [[36.6, 66], [38.6, 98], [36.8, 97]]);
      paint(cv, t, c2, { R: 1, group: "obiT" });
      bowAt(cv, c2, 36, 64.6, 0.9);
    },
  },
  gothicDress: {
    name: "Gothic dress", colors: ["#2c2a38", "#ece6ea", "#a8344a"], tags: tag("rare", ["fantasy", "vintage"], ["halloween", "concert", "party"]),
    draw(cv, [c, c2, c3]) {
      const t2 = tier(cv, c, 94, 104, 15.6, 18, { p: 2.4, a: 1.1, n: 8, group: "gt2" });
      lace(cv, t2, c2, 1.8, 1, 2.2, "lace2", false);
      const t1 = tier(cv, c, 84, 96, 13.4, 16.4, { p: 2.4, a: 1.1, n: 7, group: "gt1" });
      lace(cv, t1, c2, 1.8, 1, 2.2, "lace1", false);
      const lac = []; for (let y = 58; y <= 70; y += 2) lac.push([34, y, 5], [35, y + 1, 5], [37, y + 1, 5], [38, y, 5]);
      frock(cv, c, { neck: NECK.crew(), sk: { hem: 86, hw: 12.4, bulge: 0.4, dip: 0.6 }, lines: [...lac, ...vl(33, 56, 71, 2), ...vl(39, 56, 71, 2)] });
      arms(cv, c, { r0: 5, r1: 4.4, t: 1, puff: 0.9 });
      const cuff = mask(); for (let x = 16.5; x <= 25.5; x += 2) { const [cx, cy] = onForearm([[x, 87.5]])[0]; ellipse(cuff, cx, cy, 1.5, 1.8); }
      paint(cv, cuff, c2, { R: 1, group: "cuffL" }); paint(cv, flipX(cuff), c2, { R: 1, group: "cuffR" });
      const col = mask(); for (let x = 31.5; x <= 40.5; x += 1.8) ellipse(col, x, 49.6 + Math.abs(x - 36) * 0.15, 1.3, 1.9);
      paint(cv, col, c2, { R: 1, group: "collar" });
      ribbon(cv, c3, 53, 0.75);
    },
  },
  classicLolita: {
    name: "Classic Lolita dress", colors: ["#3c3048", "#f6e6dc", "#c9a76a"], tags: tag("super", ["cute", "vintage", "fantasy"], ["party", "holiday"]),
    draw(cv, [c, c2, c3]) {
      const under = tier(cv, c2, 92, 103, 15.4, 18, { p: 2.2, a: 1.1, n: 8, group: "petti" });
      lace(cv, under, c2, 2.6, 1.2, 2.2, "plc");
      const { s } = frock(cv, c, { neck: NECK.sq(), sk: { hem: 96, hw: 17, bulge: 1, dip: 1.6 } });
      paint(cv, s.m, c, { R: 6, group: "dress", lines: folds(s, spread(5, 0.75), { a: 6, hi: 4 }) });
      tint(cv, and(s.m, area((x, y) => { const d = s.hemAt(x) - y; return (d > 1.6 && d < 3.2) || (d > 5.6 && d < 6.6); })), c2, "dress");
      ink(cv, and(s.m, area((x, y) => { const d = s.hemAt(x) - y; return d > 1.6 && d < 3.2 && (Math.floor(x) + Math.floor(y)) % 3 === 0; })), c2, 1);
      paint(cv, poly(mask(), [[33, 55], [39, 55], [38.4, 71], [33.6, 71]]), c2, { R: 2, group: "panel", lines: btnLines(36, [58, 62, 66], 1) });
      arms(cv, c, { r0: 5, r1: 4.4, t: 1, puff: 1.05 });
      const cuff = mask(); for (let x = 16.5; x <= 25.5; x += 2) { const [cx, cy] = onForearm([[x, 87.5]])[0]; ellipse(cuff, cx, cy, 1.5, 1.8); }
      paint(cv, cuff, c2, { R: 1, group: "cuffL" }); paint(cv, flipX(cuff), c2, { R: 1, group: "cuffR" });
      bowAt(cv, c2, 36, 71.6, 1.1);
      btns(cv, c3, [[36, 58], [36, 62], [36, 66]], 0.6);
    },
  },
  steampunkDress: {
    name: "Steampunk dress", colors: ["#5c3f30", "#c9a76a", "#2e2a2a"], tags: tag("super", ["fantasy", "vintage"], ["halloween", "party", "travel"]),
    draw(cv, [c, c2, c3]) {
      const back = shape({ hem: 112, hw: 16, bulge: 0.3, hemFn: scal((x) => 103 + Math.min(1, ((x - 36) / 16) ** 2) * 9, 4, 0.8) });
      paint(cv, back.m, c, { R: 3, group: "back", bias: -0.25, lines: folds(back, [-0.9, -0.7, 0.7, 0.9], { a: 14, step: 1 }) });
      const hemFn = (x) => 92 + ((x - 36) / 15) ** 2 * 8;
      const { s } = frock(cv, c, { neck: NECK.v(56, 3.4), sk: { hem: 100, hw: 15, bulge: 0.4, hemFn: scal(hemFn, 3, 0.8) } });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...folds(s, [-0.6, 0, 0.6], { a: 6, hi: 4 }), ...hemLine(s, 1.6, 1)] });
      const cor = sym(poly(mask(), [[29.6, 57], [36, 59.6], [36, 76], [29.8, 74], [30.6, 66]]));
      const lac = []; for (let y = 61; y <= 74; y += 2) lac.push([35, y, 5], [37, y, 5]);
      paint(cv, cor, c3, { R: 3, group: "corset", lines: [...lac, ...vl(32, 59, 73, 2), ...vl(40, 59, 73, 2)] });
      btns(cv, c2, [[31.4, 62], [31.4, 67], [31.4, 72], [40.6, 62], [40.6, 67], [40.6, 72]], 0.7);
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, puff: 0.95, cuff: 2.4, cuffC: c3 });
      paint(cv, rect(41.6, 75, 45.6, 81), c3, { R: 1.5, group: "pouch", lines: hl(76.5, 42, 45, 1) });
      paint(cv, ellipse(mask(), 43.6, 78, 0.8, 0.8), c2, { R: 1, group: "pouchB" });
    },
  },
  militaryDress: {
    name: "Military dress", colors: ["#3b3e47", "#c9a76a", "#25262c"], tags: tag("rare", ["street", "vintage"], ["concert", "party", "halloween"]),
    draw(cv, [c, c2, c3]) {
      const { s } = frock(cv, c, { neck: NECK.crew(), sk: { hem: 102, hw: 15, dip: 0.8 }, lines: [...vl(34, 52, 70, 2), ...vl(38, 52, 70, 2)] });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: [...folds(s, spread(7, 0.84), { a: 4, hi: 4 }), ...hemLine(s, 2, 1)] });
      arms(cv, c, { r0: 5, r1: 4.2, t: 1, cuff: 2.2, cuffC: c2 });
      standCollar(cv, c, 46, [...hl(50, 32, 40, 1)]);
      const ep = sym(poly(mask(), [[26.2, 51.4], [31, 50.4], [31.2, 53], [26, 54.2]]));
      paint(cv, ep, c2, { R: 1, group: "epaulet", lines: L2([[27, 54, 1], [28, 54, 1], [29, 54, 1]]) });
      btns(cv, c2, [[33, 55], [39, 55], [33, 60], [39, 60], [33, 65], [39, 65]], 0.75);
      belt(cv, c3, c2, 70, 2.4);
    },
  },
  nunDress: {
    name: "Nun-inspired dress", colors: ["#25232f", "#fbfaf6"], tags: tag("rare", ["vintage", "fantasy"], ["halloween"]),
    draw(cv, [c, c2]) {
      const { s } = frock(cv, c, { neck: NECK.crew(), waist: 70, sk: { hem: 127, hw: 14.4, dip: 0.6 }, seam: false });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: folds(s, spread(4, 0.6), { a: 12, hi: 4 }) });
      const sl = sym(poly(mask(), [[28.4, 52], [23.6, 60], [19.6, 74], [17.6, 88], [25.4, 88.4], [26.6, 72], [29.6, 62]]));
      paint(cv, sl, c, { R: 4, group: "sleeve", lines: L2([[22, 72, 2], [21, 80, 2]]) });
      paint(cv, sym(rect(17.6, 86.6, 25.4, 88.6)), c2, { R: 1, group: "cuff" });
      const col = sym(ellipse(mask(), 32.4, 53, 4.6, 3.6));
      paint(cv, col, c2, { R: 2, group: "collar", lines: vl(36, 50, 56, 1) });
    },
  },
  fairyDress: {
    name: "Fairy dress", colors: ["#f5f1fb", "#c4bbe8", "#f4bfd6"], tags: tag("super", ["fantasy", "cute"], ["party", "halloween", "wedding"]),
    draw(cv, [c, c2, c3]) {
      const pt = (base, n, d) => (x) => base + d * Math.abs(((((x - 36) / n) % 1) + 1) % 1 - 0.5) * 2;
      const u = shape({ hem: 104, hw: 17, bulge: 0.5, hemFn: pt(98, 5.4, 6) });
      paint(cv, u.m, c2, { R: 4, group: "under", lines: folds(u, spread(6, 0.8), { a: 10 }) });
      const { s } = frock(cv, c, { body: SWEET(), sk: { hem: 96, hw: 15.6, bulge: 0.5, hemFn: pt(90, 4.6, 6) } });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: folds(s, spread(6, 0.8), { a: 6, hi: 4 }) });
      veil(cv, minus(shape({ hem: 106, hw: 18.6, bulge: 0.5, hemFn: pt(100, 6.2, 7) }).m, area((x, y) => y < 80)), c2, 0.35);
      paint(cv, straps(30.8, 1, 57), c, { R: 1, group: "ostrap" });
      const fl = mask(); for (const x of [31, 36, 41]) ellipse(fl, x, 57.6, 1.4, 1.2);
      paint(cv, fl, c3, { R: 1, group: "flower" });
      ink(cv, dots(s.m, (x, y) => y > 76 && (Math.floor(x * 0.8) * 5 + Math.floor(y * 0.7) * 3) % 13 === 0), c3, 5);
    },
  },
  witchDress: {
    name: "Witch dress", colors: ["#2e2c4e", "#6c4f98", "#d9b45a"], tags: tag("rare", ["fantasy"], ["halloween", "party"]),
    draw(cv, [c, c2, c3]) {
      const zig = (base, n, d) => (x) => base + d * Math.abs(((((x - 36) / n) % 1) + 1) % 1 - 0.5) * 2;
      const u = shape({ hem: 112, hw: 18.6, bulge: 0.3, hemFn: zig(106, 6, 7) });
      paint(cv, u.m, c2, { R: 4, group: "under", lines: folds(u, spread(6, 0.8), { a: 20 }) });
      const lac = []; for (let y = 58; y <= 70; y += 2) lac.push([34, y, 5], [35, y + 1, 5], [37, y + 1, 5], [38, y, 5]);
      const { s } = frock(cv, c, { neck: NECK.v(57, 4), sk: { hem: 102, hw: 17, bulge: 0.3, hemFn: zig(96, 5, 7) }, lines: lac });
      paint(cv, s.m, c, { R: 5, group: "dress", lines: folds(s, spread(5, 0.75), { a: 6, hi: 4 }) });
      ink(cv, and(minus(sym(poly(mask(), [[33.6, 56], [36, 59], [36, 71], [34.2, 71]])), mask()), area((x, y) => (Math.floor(x) + Math.floor(y)) % 2 === 0)), c3, 3);
      const sl = sym(poly(mask(), [[28.4, 52], [24, 60], [21.6, 72], [16.4, 90], [20, 92], [25.4, 87], [26.6, 72], [29.6, 62]]));
      paint(cv, sl, c, { R: 4, group: "sleeve", lines: L2([[22, 76, 2], [21, 82, 2]]) });
      tint(cv, area((x, y) => { const xx = Math.min(x, 72 - x); return y > 89.4 - (xx - 16.4) * 0.3; }), c2, "sleeve");
      belt(cv, c2, c3, 70, 2);
    },
  },
  idolDress: {
    name: "Idol dress", colors: ["#fbf3f6", "#f094b2", "#5b6bc8"], tags: tag("rare", ["cute", "y2k"], ["concert", "party"]),
    draw(cv, [c, c2, c3]) {
      const T = [[86, 94, 14, 16.8, "id2"], [79, 88, 12, 15, "id1"]].map(([a, b, w0, w1, g]) => [tier(cv, c, a, b, w0, w1, { p: 2.2, a: 1.1, n: 7, group: g }), g]);
      for (const [t, g] of T) { tint(cv, and(t.m, area((x, y) => y > t.hemAt(x) - 1.4)), c2, g); }
      frock(cv, c, { neck: NECK.sq(), sk: { hem: 81, hw: 11.6, dip: 0.4 }, lines: [...vl(33, 57, 70, 2, 2), ...vl(39, 57, 70, 2, 2)] });
      paint(cv, rect(29.4, 69.8, 42.6, 72), c3, { R: 1, group: "trim" });
      arms(cv, c, { r0: 5.6, r1: 5.2, t: 0.36, puff: 1.2, cuff: 1.4, cuffC: c2 });
      paint(cv, rect(31.5, 54.5, 40.5, 56), c3, { R: 1, group: "ntrim" });
      ribbon(cv, c2, 58, 1.05);
      bowAt(cv, c2, 23, 88, 0.6); bowAt(cv, c2, 49, 88, 0.6);
    },
  },
  fantasyDress: {
    name: "Fantasy dress", colors: ["#fbf3e6", "#9db6e2", "#d9b45a"], tags: tag("super", ["fantasy", "elegant"], ["party", "wedding", "holiday"]),
    draw(cv, [c, c2, c3]) {
      const u = shape({ hem: 127, hw: 19, bulge: 0.5, dip: 1.4 });
      paint(cv, u.m, c2, { R: 5, group: "under", lines: folds(u, spread(7, 0.82), { a: 8, hi: 4 }) });
      ink(cv, dots(u.m, (x, y) => y > 92 && (Math.floor(x * 0.7) * 7 + Math.floor(y * 0.6) * 3) % 11 === 0), c2, 5);
      // váy ngoài xẻ giữa, hai vạt kéo lệch sang hai bên, viền vàng
      const o = shape({ hem: 116, hw: 19.6, bulge: 0.6, hemFn: (x) => 92 + Math.min(1, Math.abs(x - 36) / 19.6) ** 1.6 * 24 });
      const om = minus(o.m, area((x, y) => Math.abs(x - 36) < (y - 74) * 0.36));
      paint(cv, om, c, { R: 5, group: "over", lines: folds(o, [-0.8, -0.6, 0.6, 0.8], { a: 8, hi: 4 }) });
      tint(cv, and(om, area((x, y) => y > o.hemAt(x) - 1.4 || Math.abs(x - 36) < (y - 74) * 0.36 + 1.2)), c3, "over");
      frock(cv, c, { neck: NECK.sq(), sk: null, lines: [...vl(36, 57, 71, 4)] });
      paint(cv, rect(31.5, 54.5, 40.5, 55.8), c3, { R: 1, group: "ntrim" });
      paint(cv, poly(mask(), [[29.6, 69.6], [42.4, 69.6], [42.4, 71.6], [36, 73.6], [29.6, 71.6]]), c3, { R: 1, group: "waistT" });
      arms(cv, c, { r0: 4.8, r1: 4.2, t: 1, puff: 1.2 });
      const cuff = mask(); for (let x = 16.5; x <= 25.5; x += 2) { const [cx, cy] = onForearm([[x, 87.5]])[0]; ellipse(cuff, cx, cy, 1.5, 1.8); }
      paint(cv, cuff, c2, { R: 1, group: "cuffL" }); paint(cv, flipX(cuff), c2, { R: 1, group: "cuffR" });
    },
  },
  // ===== từ tấm quần (Phiên 4): quần yếm, jumpsuit, quần dây đeo =====
  overalls: {
    name: "Short overalls", colors: ["#5d84c8", "#f2d36b"], overTop: true, tags: tag("common", ["casual", "cute"], ["picnic", "travel"]),
    draw(cv, [c, c2]) { overall(cv, c, c2, legs({ y0: 70, hem: 90, crotch: 85, ho: 24.8, hi: 34.8 }), true); },
  },
  dungarees: {
    name: "Overalls", colors: ["#5d84c8", "#d9b45a"], overTop: true, tags: tag("common", ["casual", "vintage"], ["picnic", "travel"]),
    draw(cv, [c, c2]) { overall(cv, c, c2, legs({ y0: 70, hem: 130, hip: 25.4, ko: 25, ki: 35.4, ho: 25.2, hi: 35 }), false); },
  },
  jumpsuit: {
    name: "Jumpsuit", colors: ["#5f80b8", "#3a2f2a", "#d9b45a"], tags: tag("rare", ["casual", "street"], ["travel", "concert"]),
    draw(cv, [c, c2, c3]) {
      const t = sym(poly(mask(), [[27, 51], [36, 49], [36, 76], [29.4, 76], [30.5, 66], [29, 58]]));
      minus(t, poly(mask(), [[33, 47], [39, 47], [36, 56]]));
      const s = legs({ y0: 70, hem: 130, hip: 25.2, ko: 24.4, ki: 35.4, ho: 24, hi: 35 });
      const L = [...vl(36, 56, 84), ...L2([[30, 60, 2], [31, 60, 2], [32, 60, 2], [33, 60, 2]]), ...L2([[29, 75, 2], [30, 76, 2], [31, 77, 2]])];
      for (let x = Math.floor(s.ho); x <= 35; x++) L.push(...L2([[x, 128, 4]]));
      paint(cv, union(t, s.m), c, { R: 5, group: "dress", lines: L });
      sleeves(cv, c, 5.6, 5, 0.42, 0, [[23, 63, 2], [24, 63, 2], [25, 63, 2]]);
      paint(cv, sym(poly(mask(), [[31.4, 48.2], [35.8, 51.2], [34.6, 55.5], [30.2, 52.4]])), c, { R: 2, group: "collar" });
      paint(cv, poly(mask(), [[29.6, 69.6], [42.4, 69.6], [42.4, 72], [29.6, 72]]), c2, { R: 1, group: "belt" });
      paint(cv, minus(poly(mask(), [[34.2, 69], [37.8, 69], [37.8, 72.6], [34.2, 72.6]]), poly(mask(), [[35.2, 70], [36.8, 70], [36.8, 71.6], [35.2, 71.6]])), c3, { R: 1, group: "buckle" });
      const b = mask(); for (const y of [58, 62, 66]) ellipse(b, 37.4, y, 0.8, 0.8); paint(cv, b, c3, { R: 1, group: "btn" });
    },
  },
  suspenders: {
    name: "Suspender pants", colors: ["#2f2d38", "#2f2d38", "#c9ccd6"], overTop: true, tags: tag("rare", ["vintage", "street", "office"], ["concert", "interview"]),
    draw(cv, [c, c2, c3]) {
      const s = legs({ y0: 67, hem: 129, hip: 25.4, ko: 25.2, ki: 35.4, ho: 25.6, hi: 34.8 });
      const L = [...hl(69, 26, 46), ...vl(36, 70, 82)];
      for (let x = Math.floor(s.ho); x <= 35; x++) L.push(...L2([[x, 127, 4]]));
      for (let y = 90; y < 126; y++) L.push(...L2([[31, y, 2]]));
      paint(cv, s.m, c, { R: 4, group: "dress", lines: L });
      paint(cv, sym(poly(mask(), [[29.6, 50.2], [31, 50.2], [32.8, 67.5], [31.4, 67.5]])), c2, { R: 1, group: "ostrap" });
      const b = ellipse(mask(), 32.1, 67.6, 1.1, 1.1); ellipse(b, 39.9, 67.6, 1.1, 1.1); paint(cv, b, c3, { R: 1, group: "obtn" });
    },
  },
  // ===== từ tấm chân váy (Phiên 5): chân váy có dây đeo, yếm =====
  suspenderSkirt: {
    name: "Suspender skirt", colors: ["#3a3850", "#3a3850", "#c9ccd6"], overTop: true, tags: tag("common", ["cute", "vintage"], ["school", "picnic"]),
    draw(cv, [c, c2, c3]) {
      const s = shape({ y0: 67, hem: 92, hw: 14.4, dip: 0.6 }), L = [...hl(69, 26, 46)];
      for (const u of [-0.7, -0.35, 0, 0.35, 0.7]) for (let y = 72; y < 91; y++) L.push([Math.round(36 + u * s.w(y, u > 0)), y, 2], [Math.round(36 + u * s.w(y, u > 0)) + 1, y, 4]);
      paint(cv, s.m, c, { R: 4, group: "dress", lines: L });
      paint(cv, sym(poly(mask(), [[29.6, 50.2], [31, 50.2], [32.8, 67.5], [31.4, 67.5]])), c2, { R: 1, group: "ostrap" });
      const b = ellipse(mask(), 32.1, 67.6, 1.1, 1.1); ellipse(b, 39.9, 67.6, 1.1, 1.1); paint(cv, b, c3, { R: 1, group: "obtn" });
    },
  },
  pinafore: {
    name: "Overall skirt", colors: ["#56689e", "#d9b45a"], overTop: true, tags: tag("common", ["cute", "casual"], ["picnic", "school"]),
    draw(cv, [c, c2]) {
      const s = shape({ y0: 70, hem: 92, hw: 14.6, dip: 0.6 });
      const bib = poly(mask(), [[30.5, 60], [41.5, 60], [42, 72], [30, 72]]);
      const L = [];
      for (let x = 33; x <= 39; x++) L.push([x, 63, 2], [x, 68, 2]);
      for (const y of [64, 65, 66, 67]) L.push([33, y, 2], [39, y, 2]);
      for (const u of [-0.72, -0.4, 0.4, 0.72]) for (let y = 74; y < 91; y++) L.push([Math.round(36 + u * s.w(y, u > 0)), y, 2], [Math.round(36 + u * s.w(y, u > 0)) + 1, y, 4]);
      L.push(...hl(72, 28, 44));
      paint(cv, union(bib, s.m), c, { R: 4, group: "dress", lines: L });
      paint(cv, sym(poly(mask(), [[29, 50.5], [31.6, 50.5], [33.2, 61], [30.8, 61]])), c, { R: 1, group: "ostrap" });
      const btn = ellipse(mask(), 32, 61.5, 1.4, 1.4); ellipse(btn, 40, 61.5, 1.4, 1.4);
      paint(cv, btn, c2, { R: 1, group: "obtn" });
    },
  },
};

// quần yếm: yếm ngực + quần (s từ legs()), dây đeo và cúc màu c2
function overall(cv, c, c2, s, short) {
  const bib = poly(mask(), [[30.5, 60], [41.5, 60], [42, 72], [30, 72]]);
  const ol = [...vl(36, 73, 84)];
  for (let x = 33; x <= 39; x++) ol.push([x, 63, 2], [x, 68, 2]);          // túi yếm
  for (const y of [64, 65, 66, 67]) ol.push([33, y, 2], [39, y, 2]);
  ol.push(...L2([[29, 73, 2], [30, 74, 2], [30, 75, 2], [31, 76, 2]]));
  const up = short ? 2 : 3;
  for (let x = Math.floor(s.ho); x <= 35; x++) ol.push(...L2([[x, s.hem - up, 4]]));   // gấu gập
  if (!short) for (let y = 90; y < 126; y++) ol.push(...L2([[33, y, y % 4 ? 3 : 2]]));
  paint(cv, union(bib, s.m), c, { R: 4, group: "dress", lines: ol });
  const strap = sym(poly(mask(), [[29, 50.5], [31.6, 50.5], [33.2, 61], [30.8, 61]]));
  paint(cv, strap, c, { R: 1, group: "ostrap" });
  const btn = ellipse(mask(), 32, 61.5, 1.4, 1.4); ellipse(btn, 40, 61.5, 1.4, 1.4);
  paint(cv, btn, c2, { R: 1, group: "obtn" });
}
