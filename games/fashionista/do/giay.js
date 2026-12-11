// Giày (ô "shoes"), Phiên 7 theo tấm tham-khao/giay.png: 12 sneaker, 12 boot, 12 giày bệt, 12 cao gót, 12 chủ đề.
// Sneakers, Boots, Mary Janes là đồ khởi đầu (giữ mã cũ, đổi tên hiển thị).
// Lớp: giày thường nằm dưới áo, trên tất (30); quần/váy dài chạm giày tự phủ lên giày (35).
// Boot cổ cao quá mắt cá (cổ giày cao hơn y118) tự xuống dưới mọi quần váy (15, xem layerOf trong lina-hd.js):
// váy midi phủ lên boot cao cổ, quần dài luôn phủ lên boot.
import { mask, ellipse, poly, paint, L2, union, stroke, ink } from "../dang.js";
import { minus, flipX } from "../hd.js";
import { area, and, tint } from "./ao.js";
import { tag } from "../the.js";
import { PX77 } from "./do-77-px.js";
import { PX78 } from "./do-78-px.js";

// ---------- khuôn dựng giày ----------
// Toạ độ gốc: chân trái (chân phải soi gương). Mắt cá y130 tâm x30.2, chạm đất y140, gối y104, đùi ~y90.
// Nhìn thẳng từ trước: mũi giày là phần dưới cùng, toả rộng nhất, đế là dải dưới mũi giày.
const CX = 30.3, G = 140, IN = 35.2;   // IN: mép trong xa nhất, để hai chiếc giày không dính nhau
// tâm và bán kính ống chân ở độ cao y (theo đường LEG trong dang.js)
export function legAt(y) {
  if (y >= 130) return [30.2, 3.2];
  let a = 0, b = 1;
  for (let k = 0; k < 24; k++) { const t = (a + b) / 2, yy = (1 - t) ** 2 * 80 + 2 * (1 - t) * t * 104 + t * t * 130; if (yy < y) a = t; else b = t; }
  const t = (a + b) / 2;
  return [(1 - t) ** 2 * 31 + 2 * (1 - t) * t * 30.6 + t * t * 30.2, 5 + (3.2 - 5) * t];
}
const lx = (x) => (x > 36 ? 72 - x : x);                   // đưa x của chân phải về chân trái
const both = (m) => union(m, flipX(m));
export const zone = (fn) => area((x, y) => fn(lx(x), y));  // vùng tính theo chân trái, áp cho cả hai chân

// dáng giày: top = cổ giày (y), topFn(x) = cổ giày lượn (boot cowboy khoét chữ V), loose = độ rộng ống so với chân,
// flare = ống loe ở miệng, toe = nửa bề ngang mũi, sole = độ dày đế, k = độ vuông mũi (2 nhọn, 4 tròn, 7 vuông),
// vamp = mép trên của giày thấp (để lộ mu bàn chân), dip = mép trên võng xuống ở giữa (giày búp bê)
export function shape({ top = 129, topFn, loose = 0.7, flare = 0, toe = 4.7, sole = 1.2, k = 4, vamp, dip = 0, cx = CX } = {}) {
  const Gu = G - sole, yT = Gu - 2.8;
  const hw = (y) => {
    const [, r] = legAt(Math.min(y, 130)), base = r + loose + flare * Math.max(0, 1 - (y - top) / 5);
    if (y <= 131) return base;
    if (y <= yT) { const t = (y - 131) / (yT - 131); return base + (toe - base) * Math.sin((t * Math.PI) / 2); }
    const d = Math.min(1, (y - yT) / 3); return toe * Math.pow(1 - d ** k, 1 / k);
  };
  const cAt = (y) => (y <= 130 ? legAt(y)[0] + (cx - 30.2) * Math.max(0, (y - 118) / 12) : cx);
  const topAt = (x) => (topFn ? topFn(x) : top);
  const m = area((x, y) => {
    x = lx(x); if (y > Gu + 0.2 || y < topAt(x)) return false;
    if (vamp != null && y < vamp + dip * Math.max(0, 1 - ((x - cx) / toe) ** 2)) return false;
    const d = x - cAt(y); return d >= -hw(y) && d <= hw(y) && x <= IN;
  });
  return { m, hw, cAt, Gu, toe, top, cx, sole };
}
// đế: dải dưới mũi giày, rộng hơn mũi một chút; wave = mép trên lượn (đế răng cưa của giày thể thao to)
export function soleM(s, { out = 0.4, wave = 0, front = 0 } = {}) {
  return zone((x, y) => {
    const top = s.Gu - 0.4 - wave * Math.abs(Math.sin((x - s.cx) * 1.3)) - front * Math.max(0, 1 - Math.abs(x - s.cx) / s.toe);
    const w = s.toe + out - Math.max(0, y - (G - 0.8)) * 1.2;
    return y >= top && y <= G && Math.abs(x - s.cx) <= w && x <= IN + 0.2;
  });
}
// mu bàn chân để trần (giày thấp, sandal, cao gót): tô da, cùng nhóm với chân nên không có viền ở chỗ nối.
// Đang mang tất có bàn chân (tất ghi màu vào ctx.foot, Phiên 8) thì mu bàn chân tô theo màu tất.
export function bareFoot(cv, ctx, { toe = 4.2, sole = 1, toes = false } = {}) {
  const s = shape({ top: 127, loose: -0.1, toe, sole, k: 3 });
  if (ctx.foot) { paint(cv, s.m, ctx.foot, { R: 3, group: "sock" }); return; }
  const L = toes ? L2([[28, 138, 2], [30, 138, 2], [32, 138, 2]]) : [];
  paint(cv, s.m, ctx.skin || "#ffe1cf", { kind: "skin", R: 3, group: "legs", lines: L });
}
// dải ngang quanh chân/giày ở độ cao y (quai, dây cổ chân, viền cổ boot)
export function strapM(s, y, h = 1.2, out = 0.35) { return zone((x, yy) => yy >= y && yy <= y + h && Math.abs(x - s.cAt(yy)) <= s.hw(yy) + out && x <= IN); }
// dây giày: mỗi nấc một vạch ngang 3 điểm, cách 2 đơn vị, từ y0 tới y1
export function laces(y0, y1, t = 5, x = 30) {
  const a = []; for (let y = y0; y <= y1; y += 2) a.push([x - 1, y, t], [x, y, t], [x + 1, y, t]);
  return L2(a);
}
// đường chỉ ngang / dọc (toạ độ chân trái, tự soi gương)
export const hline = (y, x0, x1, t = 2) => { const a = []; for (let x = x0; x <= x1; x++) a.push([x, y, t]); return L2(a); };
export const vline = (x, y0, y1, t = 2) => { const a = []; for (let y = y0; y <= y1; y++) a.push([x, y, t]); return L2(a); };
// gót nhọn / gót vuông: nằm sau bàn chân nên chỉ ló phần lệch ra ngoài mép ngoài mũi giày (vẽ sau thân giày)
export function heelPost(cv, c, s, { w = 0.9, h = 4, under } = {}) {
  const x0 = s.cx - s.toe - 1, m = zone((x, y) => y >= G - h && y <= G && x >= x0 + (G - y) * 0.12 && x <= x0 + w + 0.6);
  paint(cv, under ? minus(both(m), under) : both(m), c, { R: 1, group: "heel", bias: -0.25 });
}
// nơ nhỏ (giày búp bê, Lolita, idol): tâm (x, y) theo chân trái
export function bowM(x, y, s = 1) {
  const b = poly(mask(), [[x, y], [x - 2 * s, y - 1.3 * s], [x - 2 * s, y + 1.4 * s]]);
  poly(b, [[x, y], [x + 2 * s, y - 1.3 * s], [x + 2 * s, y + 1.4 * s]]);
  return both(b);
}
const dotM = (pts, r = 0.7) => { const m = mask(); for (const [x, y] of pts) ellipse(m, x, y, r, r); return both(m); };
// vẽ giày thường: thân màu c (+ nét lines), đế màu c2. Trả về {s, M} để vẽ thêm chi tiết.
function shoe(cv, c, c2, o = {}, lines = [], so = {}) {
  const s = shape(o), M = both(s.m);
  paint(cv, M, c, { R: o.R ?? 3, group: "shoes", lines });
  if (c2) paint(cv, both(soleM(s, so)), c2, { R: 1.5, group: "sole" });
  return { s, M };
}
// boot: ống theo chân tới `top`, thân như giày
const boot = (cv, c, c2, o = {}, lines = [], so = {}) => shoe(cv, c, c2, { loose: 0.9, toe: 4.8, ...o }, lines, so);
// giày thấp để lộ mu bàn chân
function low(cv, ctx, c, c2, o = {}, lines = [], so = {}) {
  bareFoot(cv, ctx, { toe: Math.min(4.3, (o.toe ?? 4.7) - 0.3), sole: o.sole ?? 1.2 });
  return shoe(cv, c, c2, { vamp: 133, loose: 0.3, ...o }, lines, so);
}
// cao gót: mu chân dài hơn, mũi thon, đế mỏng cùng màu, gót ló sau mép ngoài
function heel(cv, ctx, c, o = {}, lines = [], { post = 0.9, h = 4.5, postC } = {}) {
  bareFoot(cv, ctx, { toe: 3.9, sole: 0.6 });
  const r = shoe(cv, c, null, { vamp: 134.5, dip: 1.2, toe: 4.2, sole: 0.6, k: 2.6, loose: 0.2, ...o }, lines);
  heelPost(cv, postC || c, r.s, { w: post, h, under: r.M });
  return r;
}
// quai, dải mảnh: mép giáp thân giày tô sắc 2 thay vì bóng đậm, để quai màu sáng vẫn ra màu
const sb = (cv, m, c, g = "strap") => paint(cv, m, c, { R: 1, group: g, innerLine: 2 });
// chi tiết nhỏ 1–2 điểm ảnh (khoá, nút, đá, tâm nơ): tô sắc sáng để nổi trên nền
const gem = (cv, m, c, g = "gem") => paint(cv, m, c, { R: 1, group: g, innerLine: 4 });

export const shoes = {

  // ===== Sneaker =====
  sneakers: {
    name: "Canvas sneakers", colors: ["#e8504f", "#ffffff"], tags: tag("common", ["sporty", "casual"], ["sports", "picnic", "travel"], true),
    draw(cv, [c, c2]) {
      const { s, M } = shoe(cv, c, c2, { top: 128.5, toe: 4.8, sole: 1.6 }, laces(130, 134));
      tint(cv, and(M, zone((x, y) => y > s.Gu - 2.2)), c2, "shoes");
    },
  },
  lowTop: {
    name: "Low-top sneakers", colors: ["#f4f4f6", "#c6cad6"], tags: tag("common", ["casual", "sporty"], ["school", "travel", "picnic"]),
    draw(cv, [c, c2]) {
      const { M } = shoe(cv, c, c2, { top: 130, toe: 4.8, sole: 1.6 }, [...laces(131, 134, 1), ...hline(130, 27, 33, 2)]);
      tint(cv, and(M, zone((x, y) => x < 27.4 && y > 132)), c2, "shoes");
    },
  },
  highTop: {
    name: "High-top sneakers", colors: ["#2f3550", "#ffffff"], tags: tag("common", ["street", "sporty", "casual"], ["concert", "school", "sports"]),
    draw(cv, [c, c2]) {
      const { s, M } = shoe(cv, c, c2, { top: 121.5, loose: 0.8, toe: 4.8, sole: 1.6 }, laces(123, 134));
      tint(cv, and(M, zone((x, y) => y > s.Gu - 2.2)), c2, "shoes");
      sb(cv, both(ellipse(mask(), 26.8, 126, 0.9, 0.9)), c2, "patch");
    },
  },
  platformSneakers: {
    name: "Platform sneakers", colors: ["#f7f5f2", "#ffffff"], tags: tag("common", ["y2k", "street"], ["concert", "travel"]),
    draw(cv, [c, c2]) { shoe(cv, c, c2, { top: 128, toe: 4.8, sole: 3.6 }, laces(129, 133, 2)); },
  },
  chunky: {
    name: "Chunky sneakers", colors: ["#fbe7e4", "#f2a7b0", "#ffffff"], tags: tag("common", ["y2k", "street", "sporty"], ["concert", "travel"]),
    draw(cv, [c, c2, c3]) {
      const { M } = shoe(cv, c, c3, { top: 128, loose: 1, toe: 5.1, sole: 2.6 }, laces(129, 133, 2), { wave: 0.8, out: 0.4 });
      tint(cv, and(M, zone((x, y) => (x < 27 || x > 33.6) && y > 131)), c2, "shoes");
    },
  },
  dad: {
    name: "Dad sneakers", colors: ["#e6e7ec", "#9aa1b3", "#ffffff"], tags: tag("common", ["street", "casual"], ["travel", "picnic"]),
    draw(cv, [c, c2, c3]) {
      const { M } = shoe(cv, c, c3, { top: 128, loose: 1, toe: 5.1, sole: 2.4 }, laces(129, 133, 1), { out: 0.45 });
      tint(cv, and(M, zone((x, y) => y > 134.4 && y < 136)), c2, "shoes");
      tint(cv, and(M, zone((x, y) => y < 129.5)), c2, "shoes");
    },
  },
  sport: {
    name: "Sport sneakers", colors: ["#3a3240", "#ff6f91", "#f2f2f2"], tags: tag("common", ["sporty"], ["sports", "travel"]),
    draw(cv, [c, c2, c3]) {
      const { M } = shoe(cv, c, c3, { top: 128.5, toe: 4.8, sole: 1.8 }, laces(130, 133, 4), { wave: 0.4 });
      tint(cv, and(M, zone((x, y) => Math.abs(y - (138.4 - (x - 25.5) * 0.55)) < 0.75 && x < 29.5)), c2, "shoes");
    },
  },
  running: {
    name: "Running shoes", colors: ["#a9c4ef", "#ffffff"], tags: tag("common", ["sporty"], ["sports", "picnic"]),
    draw(cv, [c, c2]) {
      const { M } = shoe(cv, c, c2, { top: 129, toe: 4.7, sole: 2 }, laces(130, 133, 5), { front: 0.6 });
      ink(cv, and(M, zone((x, y) => y > 131 && y < 137 && (Math.floor(x) + Math.floor(y)) % 3 === 0)), c, 2);
    },
  },
  slipOn: {
    name: "Slip-on sneakers", colors: ["#f4f2ee", "#2a2a33"], tags: tag("common", ["street", "casual"], ["beach", "travel", "concert"]),
    draw(cv, [c, c2]) {
      const { M } = shoe(cv, c, "#ffffff", { top: 131, vamp: 131.5, toe: 4.8, sole: 1.6 });
      tint(cv, and(M, zone((x, y) => y > 131.6 && (Math.floor(x - 0.3) + Math.floor(y)) % 2 === 0)), c2, "shoes");
    },
  },
  velcro: {
    name: "Velcro sneakers", colors: ["#f5f5f7", "#ffffff"], tags: tag("common", ["cute", "casual"], ["school", "picnic"]),
    draw(cv, [c, c2]) {
      const { s } = shoe(cv, c, c2, { top: 128.5, toe: 4.8, sole: 1.6 });
      sb(cv, both(and(union(strapM(s, 130.2, 1.3, 0.2), strapM(s, 133, 1.3, 0.2)), zone((x) => x > 27))), c, "velcro");
    },
  },
  wedgeSneakers: {
    name: "Wedge sneakers", colors: ["#f4c8d8", "#b8a2d9", "#ffffff"], tags: tag("rare", ["y2k", "cute"], ["concert", "party"]),
    draw(cv, [c, c2, c3]) {
      const { M } = shoe(cv, c, c3, { top: 124, loose: 0.8, toe: 4.5, sole: 2.2 }, laces(125, 133, 5), { front: 0 });
      tint(cv, and(M, zone((x, y) => y > 131 && (x < 27.2 || x > 33.4))), c2, "shoes");
    },
  },
  colorBlock: {
    name: "Color-block sneakers", colors: ["#2d3a6e", "#ffffff", "#e8505b"], tags: tag("common", ["sporty", "street", "y2k"], ["sports", "concert"]),
    draw(cv, [c, c2, c3]) {
      const { s, M } = shoe(cv, c, c2, { top: 128.5, toe: 4.8, sole: 1.8 }, laces(130, 133));
      tint(cv, and(M, zone((x, y) => y > s.Gu - 2.2)), c2, "shoes");
      tint(cv, and(M, zone((x, y) => y > 133 && y < s.Gu - 2.2 && x > 31.5)), c3, "shoes");
    },
  },
  // ===== Boot =====
  boots: {
    name: "Ankle boots", colors: ["#7a4a33", "#3a2620"], tags: tag("common", ["vintage", "casual"], ["winter", "rainy", "travel"], true),
    draw(cv, [c, c2]) { shoe(cv, c, c2, { top: 123, loose: 1, toe: 4.8, sole: 1.6 }, [...hline(124, 26, 34, 4), ...vline(27, 125, 133, 2)]); },
  },
  chelsea: {
    name: "Chelsea boots", colors: ["#2e2a30", "#1c1a1e", "#4a4550"], tags: tag("common", ["casual", "office", "street"], ["rainy", "interview", "travel"]),
    draw(cv, [c, c2, c3]) {
      const { M } = boot(cv, c, c2, { top: 122.5, sole: 1.8 }, hline(123, 26, 34, 4));
      tint(cv, and(M, zone((x, y) => x < 27.6 && y > 123.5 && y < 131 - (27.6 - x))), c3, "shoes");
    },
  },
  laceUp: {
    name: "Lace-up boots", colors: ["#8a5536", "#3b2a22", "#e9d8c0"], tags: tag("common", ["vintage", "casual"], ["travel", "winter", "picnic"]),
    draw(cv, [c, c2, c3]) {
      boot(cv, c, c2, { top: 119.5, sole: 1.8 }, [...hline(120, 26, 34, 4)]);
      ink(cv, both(zone((x, y) => y > 121 && y < 134 && Math.abs(x - 30.3) < 1.3 && Math.floor(y) % 2 === 0)), c3, 3);
    },
  },
  combat: {
    name: "Combat boots", colors: ["#2b2b30", "#18181c", "#7c7c86"], tags: tag("common", ["street"], ["concert", "rainy", "winter"]),
    draw(cv, [c, c2, c3]) {
      boot(cv, c, c2, { top: 118.5, loose: 1.1, toe: 5, sole: 2.4 }, [...hline(119, 26, 34, 4), ...vline(27, 120, 133, 2)], { wave: 0.6 });
      ink(cv, both(zone((x, y) => y > 120 && y < 134 && Math.abs(x - 30.3) < 1.3 && Math.floor(y) % 2 === 0)), c3, 3);
    },
  },
  hiking: {
    name: "Hiking boots", colors: ["#d0a473", "#6b4a33", "#c94d3c"], tags: tag("common", ["sporty", "casual"], ["travel", "picnic", "rainy"]),
    draw(cv, [c, c2, c3]) {
      const { M } = boot(cv, c, c2, { top: 121, loose: 1.1, toe: 5, sole: 2.2 }, [], { wave: 0.6 });
      tint(cv, and(M, zone((x, y) => y < 123.4 || y > 135.4)), c2, "shoes");
      ink(cv, both(zone((x, y) => y > 124 && y < 134 && Math.abs(x - 30.3) < 1.3 && Math.floor(y) % 2 === 0)), c3, 3);
    },
  },
  biker: {
    name: "Biker boots", colors: ["#2c2a2e", "#18171a", "#c9c3b4"], tags: tag("rare", ["street"], ["concert", "travel"]),
    draw(cv, [c, c2, c3]) {
      const { s } = boot(cv, c, c2, { top: 115, loose: 1.1, toe: 5, sole: 2.4 }, hline(115, 26, 34, 4));
      const st = union(strapM(s, 118, 1.3, 0.3), strapM(s, 131, 1.3, 0.3));
      sb(cv, both(st), c2, "bstrap");
      gem(cv, dotM([[26.6, 118.7], [26.6, 131.7]], 0.9), c3, "buckle");
    },
  },
  western: {
    name: "Western boots", colors: ["#9a5b38", "#4a2e20", "#e5c49a"], tags: tag("rare", ["vintage", "boho"], ["travel", "concert", "picnic"]),
    draw(cv, [c, c2, c3]) {
      boot(cv, c, c2, { top: 110, topFn: (x) => 110 + 2.4 * (1 - Math.min(1, Math.abs(x - 30.6) / 4.6)), loose: 1.2, flare: 0.6, toe: 4.4, k: 2.4, sole: 1.6 });
      ink(cv, both(zone((x, y) => y > 114 && y < 126 && Math.abs(Math.abs(x - 30.5) - 1.6 - Math.sin((y - 114) * 0.9) * 0.6) < 0.45)), c3, 3);
    },
  },
  kneeHigh: {
    name: "Knee-high boots", colors: ["#2f2a30", "#1c191d"], tags: tag("common", ["elegant", "vintage", "office", "gothic"], ["winter", "date", "party"]),
    draw(cv, [c, c2]) { boot(cv, c, c2, { top: 102.5, loose: 0.8, sole: 1.6, k: 3 }, [...hline(103, 25, 35, 4), ...vline(27, 106, 128, 4)]); },
  },
  overKnee: {
    name: "Over-the-knee boots", colors: ["#2a2630", "#18161b"], tags: tag("rare", ["elegant", "street"], ["party", "winter", "concert"]),
    draw(cv, [c, c2]) { boot(cv, c, c2, { top: 93, loose: 0.7, sole: 1.6, k: 3 }, [...hline(93, 24, 36, 4), ...vline(27, 96, 128, 4)]); },
  },
  slouchy: {
    name: "Slouchy boots", colors: ["#8c5a3c", "#3e2a20"], tags: tag("common", ["boho", "casual", "y2k"], ["winter", "travel"]),
    draw(cv, [c, c2]) {
      const L = []; for (const y of [114, 118, 122, 126]) L.push(...hline(y, 26, 29, 1), ...hline(y + 1, 31, 34, 2));
      boot(cv, c, c2, { top: 110, loose: 1.8, flare: 0.5, toe: 4.9, sole: 1.6 }, L);
    },
  },
  snow: {
    name: "Padded snow boots", colors: ["#9a9aa6", "#f4efe6", "#4c4c56"], tags: tag("common", ["casual", "seasonal"], ["winter", "holiday"]),
    draw(cv, [c, c2, c3]) {
      const { s } = boot(cv, c, c3, { top: 119, loose: 1.4, toe: 5.1, sole: 2.2 }, [...hline(126, 26, 34, 2), ...hline(131, 26, 34, 2)]);
      ink(cv, both(zone((x, y) => y > 122 && y < 134 && Math.abs(x - 30.3) < 1.2 && Math.floor(y) % 2 === 0)), c2, 4);
      const fur = zone((x, y) => y >= 116.5 + 0.6 * Math.abs(Math.sin(x * 2.1)) && y <= 121.5 && Math.abs(x - s.cAt(y)) <= s.hw(y) + 1 && x <= IN);
      paint(cv, both(fur), c2, { R: 2, group: "fur", lines: L2([[27, 119, 2], [29, 120, 2], [32, 119, 2], [34, 120, 2]]) });
    },
  },
  platformBoots: {
    name: "Platform boots", colors: ["#26232a", "#141216", "#8a8a94"], tags: tag("rare", ["street", "y2k"], ["concert", "party"]),
    draw(cv, [c, c2, c3]) {
      boot(cv, c, c2, { top: 118.5, loose: 1.1, toe: 5, sole: 4 }, hline(119, 26, 34, 4), { out: 0.3 });
      ink(cv, both(zone((x, y) => y > 120 && y < 132 && Math.abs(x - 30.3) < 1.3 && Math.floor(y) % 2 === 0)), c3, 3);
    },
  },
  // ===== Giày bệt, giày thấp =====
  ballet: {
    name: "Ballet flats", colors: ["#2b2630", "#5a5064"], tags: tag("common", ["cute", "elegant", "office"], ["date", "school", "interview"]),
    draw(cv, [c, c2], ctx) {
      low(cv, ctx, c, null, { vamp: 134.6, dip: 1.4, toe: 4.6, sole: 0.8, k: 3 });
      paint(cv, bowM(30.3, 135.4, 0.75), c2, { R: 1, group: "bow", innerLine: 3 });
    },
  },
  maryjane: {
    name: "Mary Jane flats", colors: ["#b8343a"], tags: tag("common", ["cute", "vintage"], ["school", "date", "party"], true),
    draw(cv, [c], ctx) {
      const { s } = low(cv, ctx, c, null, { vamp: 133.6, dip: 0.8, toe: 4.7, sole: 1, k: 3.4 }, L2([[29, 135, 5], [30, 135, 5]]));
      sb(cv, both(strapM(s, 131, 1.2, 0.2)), c);
      gem(cv, dotM([[32.6, 131.6]], 0.6), "#e9d9a8", "btn");
    },
  },
  loafers: {
    name: "Loafers", colors: ["#6b4430", "#2e211b"], tags: tag("common", ["office", "vintage"], ["interview", "school"]),
    draw(cv, [c, c2], ctx) {
      const { s } = low(cv, ctx, c, c2, { vamp: 132.2, toe: 4.7, sole: 1.1 }, hline(135, 28, 32, 1));
      sb(cv, both(zone((x, y) => y > 133.2 && y < 134.6 && Math.abs(x - s.cx) < 3.2)), c, "saddle");
    },
  },
  penny: {
    name: "Penny loafers", colors: ["#8a5536", "#33241c"], tags: tag("common", ["office", "vintage", "cute"], ["school", "interview"]),
    draw(cv, [c, c2], ctx) {
      const { s } = low(cv, ctx, c, c2, { vamp: 132.2, toe: 4.7, sole: 1.1 });
      sb(cv, both(minus(zone((x, y) => y > 133 && y < 135 && Math.abs(x - s.cx) < 3.3), zone((x, y) => y > 133.6 && y < 134.4 && Math.abs(x - s.cx) < 1.2))), c, "saddle");
    },
  },
  tassel: {
    name: "Tassel loafers", colors: ["#4a2f24", "#2a1d17", "#c79a5a"], tags: tag("rare", ["office", "vintage", "elegant"], ["interview", "date"]),
    draw(cv, [c, c2, c3], ctx) {
      low(cv, ctx, c, c2, { vamp: 132.2, toe: 4.7, sole: 1.1 }, hline(133, 28, 32, 1));
      sb(cv, union(dotM([[29.2, 134.2], [31.4, 134.2]], 0.75), both(zone((x, y) => y > 134.4 && y < 136.4 && (Math.abs(x - 29.2) < 0.45 || Math.abs(x - 31.4) < 0.45)))), c3, "tassel");
    },
  },
  oxford: {
    name: "Oxford shoes", colors: ["#3a2a26", "#1f1714", "#d8c8b0"], tags: tag("common", ["office", "vintage"], ["interview", "school"]),
    draw(cv, [c, c2, c3], ctx) {
      const { M } = low(cv, ctx, c, c2, { vamp: 130.6, toe: 4.7, sole: 1.1 }, hline(135, 26, 34, 1));
      ink(cv, and(M, zone((x, y) => y > 131 && y < 134.5 && Math.abs(x - 30.3) < 1.2 && Math.floor(y) % 2 === 1)), c3, 3);
    },
  },
  derby: {
    name: "Derby shoes", colors: ["#7a4a33", "#2f2019", "#e6d6bd"], tags: tag("common", ["casual", "vintage", "office"], ["school", "travel"]),
    draw(cv, [c, c2, c3], ctx) {
      const { M } = low(cv, ctx, c, c2, { vamp: 130.6, toe: 4.8, sole: 1.2, k: 3.4 }, [...vline(28, 131, 134, 1), ...vline(32, 131, 134, 1)]);
      ink(cv, and(M, zone((x, y) => y > 131 && y < 134.5 && Math.abs(x - 30.3) < 1.2 && Math.floor(y) % 2 === 1)), c3, 3);
      paint(cv, bowM(30.3, 131.6, 0.6), c3, { R: 1, group: "lbow", innerLine: 3 });
    },
  },
  boat: {
    name: "Boat shoes", colors: ["#a87650", "#f4efe6", "#f4efe6"], tags: tag("common", ["casual", "boho"], ["beach", "travel", "picnic"]),
    draw(cv, [c, c2, c3], ctx) {
      const { M } = low(cv, ctx, c, c2, { vamp: 131.4, toe: 4.8, sole: 1.4 }, hline(134, 27, 33, 4));
      ink(cv, and(M, zone((x, y) => y > 131.6 && y < 132.6)), c3, 4);
      paint(cv, bowM(30.3, 132.6, 0.7), c3, { R: 1, group: "lbow", innerLine: 3 });
    },
  },
  moccasins: {
    name: "Moccasins", colors: ["#c99a6c", "#8a6142"], tags: tag("common", ["boho", "casual"], ["picnic", "travel"]),
    draw(cv, [c, c2], ctx) {
      const { M } = low(cv, ctx, c, null, { vamp: 132, toe: 4.9, sole: 0.8, k: 3 });
      ink(cv, and(M, zone((x, y) => { const d = Math.hypot((x - 30.3) / 2.6, (y - 136) / 2.6); return d > 0.85 && d < 1.15 && y < 136.5; })), c2, 3);
      paint(cv, bowM(30.3, 132.8, 0.7), c2, { R: 1, group: "lbow", innerLine: 3 });
    },
  },
  espadrilles: {
    name: "Espadrilles", colors: ["#f2e3c8", "#c9a36b", "#e8a0a8"], tags: tag("common", ["boho", "casual"], ["beach", "picnic", "travel"]),
    draw(cv, [c, c2, c3], ctx) {
      const { s } = low(cv, ctx, c, c2, { vamp: 133, toe: 4.8, sole: 1.8 });
      ink(cv, both(and(soleM(s), zone((x, y) => Math.floor(x * 1.2) % 2 === 0))), c2, 2);
      const r = stroke(mask(), [27, 129], [30.3, 131.4], [33.6, 129], 0.5, 0.5); stroke(r, [27, 132.8], [28.4, 130.6], [30.3, 129.4], 0.45, 0.45);
      ink(cv, both(r), c3, 3);
    },
  },
  mules: {
    name: "Closed-toe mules", colors: ["#2c2730", "#1a171c", "#d9b45a"], tags: tag("common", ["elegant", "office"], ["interview", "date"]),
    draw(cv, [c, c2, c3], ctx) {
      low(cv, ctx, c, c2, { vamp: 132.4, toe: 4.6, sole: 1, k: 3.2 }, hline(134, 28, 32, 1));
      sb(cv, both(zone((x, y) => y > 133.2 && y < 134.6 && Math.abs(x - 30.3) < 1.8)), c3, "buckle");
    },
  },
  slides: {
    name: "Fluffy slides", colors: ["#fbf6f2", "#efd9df"], tags: tag("common", ["cute", "casual"], ["beach", "picnic"]),
    draw(cv, [c, c2], ctx) {
      bareFoot(cv, ctx, { toe: 4.3, sole: 1.2, toes: true });
      const s = shape({ toe: 4.8, sole: 1.2 });
      paint(cv, both(soleM(s, { out: 0.3 })), c2, { R: 1.5, group: "sole" });
      const fur = zone((x, y) => y > 132.2 + 0.5 * Math.abs(Math.sin(x * 2.3)) && y < 136.2 && Math.abs(x - 30.3) < 4.9 && x <= IN);
      paint(cv, both(fur), c, { R: 2, group: "fur", lines: L2([[28, 134, 2], [30, 135, 2], [32, 134, 2]]) });
    },
  },
  // ===== Cao gót =====
  kitten: {
    name: "Kitten heels", colors: ["#2a2530"], tags: tag("common", ["elegant", "office"], ["interview", "date"]),
    draw(cv, [c], ctx) { heel(cv, ctx, c, {}, [], { post: 0.8, h: 2.6 }); },
  },
  blockHeels: {
    name: "Block heels", colors: ["#3a2722"], tags: tag("common", ["office", "vintage", "casual"], ["interview", "date", "party"]),
    draw(cv, [c], ctx) {
      const { s } = heel(cv, ctx, c, { toe: 4.5, k: 3.4, dip: 0.6 }, [], { post: 2, h: 4.6 });
      sb(cv, both(strapM(s, 128.6, 1.1, 0.15)), c);
    },
  },
  pumps: {
    name: "Classic pumps", colors: ["#2d2830"], tags: tag("common", ["elegant", "office"], ["interview", "party", "wedding"]),
    draw(cv, [c], ctx) { heel(cv, ctx, c, { vamp: 134, dip: 1.6 }, L2([[28, 137, 4]]), { post: 0.9, h: 4.6 }); },
  },
  pointed: {
    name: "Pointed heels", colors: ["#2c3466"], tags: tag("common", ["elegant", "office"], ["interview", "party", "date"]),
    draw(cv, [c], ctx) { heel(cv, ctx, c, { vamp: 134.4, dip: 1.8, toe: 4, k: 1.7 }, L2([[28, 137, 4]]), { post: 0.8, h: 5 }); },
  },
  mjHeels: {
    name: "Mary Jane heels", colors: ["#7a2a2e", "#d9c27a"], tags: tag("common", ["cute", "vintage", "elegant"], ["date", "party"]),
    draw(cv, [c, c2], ctx) {
      const { s } = heel(cv, ctx, c, { toe: 4.4, k: 3.2, dip: 0.6 }, [], { post: 1.6, h: 4.6 });
      sb(cv, both(strapM(s, 131.4, 1.1, 0.15)), c);
      gem(cv, dotM([[32.8, 132]], 0.55), c2, "btn");
    },
  },
  tStrap: {
    name: "T-strap heels", colors: ["#26222a"], tags: tag("common", ["vintage", "elegant"], ["party", "date"]),
    draw(cv, [c], ctx) {
      const { s } = heel(cv, ctx, c, { toe: 4.3, k: 3 }, [], { post: 1, h: 4.6 });
      sb(cv, both(union(strapM(s, 129, 1, 0.15), zone((x, y) => y > 129 && y < 136 && Math.abs(x - 30.3) < 0.6))), c);
    },
  },
  ankleStrap: {
    name: "Ankle-strap heels", colors: ["#28232c", "#d9c27a"], tags: tag("common", ["elegant", "office"], ["party", "date", "interview"]),
    draw(cv, [c, c2], ctx) {
      const { s } = heel(cv, ctx, c, {}, [], { post: 0.9, h: 4.6 });
      sb(cv, both(strapM(s, 128.4, 1.1, 0.15)), c);
      gem(cv, dotM([[26.6, 129]], 0.5), c2, "btn");
    },
  },
  platformHeels: {
    name: "Platform heels", colors: ["#25212a"], tags: tag("rare", ["y2k", "elegant", "street"], ["party", "concert"]),
    draw(cv, [c], ctx) {
      bareFoot(cv, ctx, { toe: 4, sole: 3 });
      const { s, M } = shoe(cv, c, c, { vamp: 133.4, dip: 0.6, toe: 4.6, sole: 3, k: 3.6, loose: 0.2 }, [], { out: 0.2 });
      heelPost(cv, c, s, { w: 2, h: 6, under: union(M, both(soleM(s, { out: 0.2 }))) });
      sb(cv, both(strapM(s, 128.4, 1.2, 0.15)), c);
    },
  },
  wedgeHeels: {
    name: "Wedge heels", colors: ["#f1dcc0", "#b07c4e", "#f4efe6"], tags: tag("common", ["boho", "casual"], ["beach", "picnic", "date"]),
    draw(cv, [c, c2, c3], ctx) {
      bareFoot(cv, ctx, { toe: 4.2, sole: 3, toes: true });
      const s = shape({ toe: 4.6, sole: 3 });
      paint(cv, both(soleM(s, { out: 0.2, front: 0.4 })), c2, { R: 1.5, group: "sole" });
      ink(cv, both(and(soleM(s), zone((x, y) => Math.floor(y) % 2 === 0))), c2, 2);
      sb(cv, both(and(s.m, zone((x, y) => y > 133 && y < 135.2))), c, "strap");
      sb(cv, both(strapM(s, 128.6, 1.1, 0.15)), c3, "astrap");
    },
  },
  strappy: {
    name: "Strappy heels", colors: ["#25212a"], tags: tag("common", ["elegant"], ["party", "wedding", "date"]),
    draw(cv, [c], ctx) {
      bareFoot(cv, ctx, { toe: 4.1, sole: 0.8, toes: true });
      const s = shape({ toe: 4.3, sole: 0.8, loose: 0.2 }), so = both(soleM(s, { out: 0.1 }));
      paint(cv, so, c, { R: 1, group: "sole" });
      const st = union(strapM(s, 128.6, 0.9, 0.15), strapM(s, 133.4, 0.9, 0.15), strapM(s, 136.2, 0.9, 0.1));
      sb(cv, both(st), c);
      heelPost(cv, c, s, { w: 0.9, h: 4.6, under: union(so, both(s.m)) });
    },
  },
  laceUpHeels: {
    name: "Lace-up heels", colors: ["#26222a"], tags: tag("rare", ["elegant", "street"], ["party", "concert"]),
    draw(cv, [c], ctx) {
      const { s } = heel(cv, ctx, c, { toe: 4.2, k: 2.4 }, [], { post: 0.9, h: 4.8 });
      const x = zone((xx, y) => y > 120 && y < 135 && (Math.abs(xx - s.cAt(y) - ((y % 6) - 3) * 1.25) < 0.55 || Math.abs(xx - s.cAt(y) + ((y % 6) - 3) * 1.25) < 0.55) && Math.abs(xx - s.cAt(y)) <= s.hw(y) + 0.2);
      sb(cv, both(union(x, strapM(s, 119.6, 0.9, 0.2))), c, "lace");
    },
  },
  ribbonHeels: {
    name: "Ribbon heels", colors: ["#d6c4ec", "#f4a7c0"], tags: tag("rare", ["cute", "elegant"], ["date", "party", "wedding"]),
    draw(cv, [c, c2], ctx) {
      const { s } = heel(cv, ctx, c, { toe: 4.3, k: 3 }, [], { post: 1, h: 4.6 });
      sb(cv, both(strapM(s, 128.6, 1.1, 0.15)), c2, "rib");
      paint(cv, bowM(27.2, 129.2, 0.9), c2, { R: 1, group: "bow", innerLine: 3 });
    },
  },
  // ===== Chủ đề =====
  school: {
    name: "School shoes", colors: ["#3a2a24", "#1e1612"], tags: tag("common", ["cute", "office"], ["school"]),
    draw(cv, [c, c2], ctx) {
      const { s } = low(cv, ctx, c, c2, { vamp: 132, toe: 4.8, sole: 1.3, k: 3.6 }, L2([[29, 136, 5], [30, 136, 5]]));
      sb(cv, both(zone((x, y) => y > 132.8 && y < 134.2 && Math.abs(x - s.cx) < 3.4)), c, "saddle");
    },
  },
  gothic: {
    name: "Gothic platforms", colors: ["#1f1c22", "#141215", "#b8b8c4"], tags: tag("rare", ["street", "fantasy", "gothic"], ["concert", "halloween", "party"]),
    draw(cv, [c, c2, c3], ctx) {
      const { s } = low(cv, ctx, c, c2, { vamp: 131.6, toe: 5, sole: 4.2, k: 3.6 }, [], { out: 0.3 });
      ink(cv, both(and(soleM(s, { out: 0.3 }), zone((x, y) => Math.abs(y - 137.6) < 0.5))), c3, 2);
      sb(cv, both(union(strapM(s, 129, 1.3, 0.3), strapM(s, 132.4, 1.2, 0.2))), c, "gstrap");
      gem(cv, dotM([[27.4, 129.6], [27.6, 133]], 0.7), c3, "buckle");
    },
  },
  lolita: {
    name: "Lolita shoes", colors: ["#7a2836", "#f6b4c6", "#2a1a1e"], tags: tag("rare", ["cute", "fantasy", "vintage"], ["party", "date"]),
    draw(cv, [c, c2, c3], ctx) {
      const { s } = low(cv, ctx, c, c3, { vamp: 133, dip: 0.6, toe: 4.9, sole: 1.8, k: 3.2 }, L2([[29, 136, 5], [30, 136, 5]]));
      sb(cv, both(strapM(s, 130.6, 1.2, 0.2)), c, "mstrap");
      paint(cv, bowM(30.3, 131, 1.1), c2, { R: 1, group: "bow", innerLine: 3 });
      gem(cv, dotM([[30.3, 131.1]], 0.55), c2, "bowK");
    },
  },
  victorian: {
    name: "Victorian boots", colors: ["#6a3f2c", "#2e1d16", "#e2c9a2"], tags: tag("rare", ["vintage", "fantasy", "elegant", "gothic"], ["halloween", "party", "winter"]),
    draw(cv, [c, c2, c3]) {
      const { s, M } = boot(cv, c, c2, { top: 108, loose: 0.6, toe: 4.3, sole: 1, k: 2.6 }, hline(108, 26, 34, 4));
      ink(cv, both(zone((x, y) => y > 110 && y < 135 && Math.abs(x - 30.4) < 1.1 && Math.floor(y) % 2 === 0)), c3, 3);
      heelPost(cv, c2, s, { w: 1.3, h: 3.4, under: M });
    },
  },
  steampunk: {
    name: "Steampunk boots", colors: ["#7b4a2c", "#3a2418", "#d6a94f"], tags: tag("super", ["fantasy", "vintage"], ["halloween", "travel"]),
    draw(cv, [c, c2, c3]) {
      const { s } = boot(cv, c, c2, { top: 110, loose: 1.1, flare: 0.4, toe: 4.9, sole: 2.2 }, hline(110, 26, 34, 4), { wave: 0.4 });
      sb(cv, both(union(strapM(s, 114, 1.3, 0.3), strapM(s, 120, 1.3, 0.3), strapM(s, 128, 1.3, 0.3))), c2, "bstrap");
      gem(cv, dotM([[30.4, 114.6], [30.4, 120.6], [30.4, 128.6]], 0.85), c3, "buckle");
      gem(cv, dotM([[27.2, 124.6]], 1.1), c3, "gear");
    },
  },
  idol: {
    name: "Idol boots", colors: ["#fbf7f6", "#f27ea4", "#f9d36b"], tags: tag("rare", ["cute", "y2k"], ["concert", "party"]),
    draw(cv, [c, c2, c3]) {
      const { s } = boot(cv, c, c, { top: 117, loose: 1, toe: 4.9, sole: 1.8 }, hline(117, 26, 34, 2));
      ink(cv, both(zone((x, y) => y > 119 && y < 134 && Math.abs(x - 30.4) < 1.2 && Math.floor(y) % 2 === 0)), c2, 3);
      sb(cv, both(strapM(s, 117, 1.2, 0.3)), c2, "trim");
      paint(cv, bowM(30.3, 118.2, 1), c2, { R: 1, group: "bow", innerLine: 3 });
      gem(cv, dotM([[30.3, 118.3]], 0.55), c3, "bowK");
    },
  },
  magical: {
    name: "Magical girl boots", colors: ["#fbf7fb", "#c9a7ef", "#f6c7dd"], tags: tag("super", ["fantasy", "cute"], ["concert", "halloween", "party"]),
    draw(cv, [c, c2, c3]) {
      const { s } = boot(cv, c, c2, { top: 106, topFn: (x) => 106 + 1.8 * Math.min(1, Math.abs(x - 30.6) / 4.4), loose: 1, flare: 0.8, toe: 4.7, sole: 1.4, k: 3 }, vline(30, 110, 134, 4));
      sb(cv, both(strapM(s, 106.6, 1.4, 0.4)), c2, "trim");
      // cánh hình quạt toả lên từ mép ngoài cổ boot, mép dưới lượn ba lông vũ; đầu cánh màu c3
      const wing = poly(mask(), [[26.2, 107.4], [23.6, 104.2], [19.4, 101.8], [20.2, 104.6], [18.8, 105.8], [20.4, 107.4], [19.6, 109], [21.8, 110.2], [21.6, 111.6], [26.2, 112.6]]);
      paint(cv, both(wing), c, { R: 2, group: "wing", innerLine: 3, lines: L2([[22, 105, 2], [23, 106, 2], [22, 108, 2], [23, 108, 2], [24, 110, 2], [23, 104, 5]]) });
      tint(cv, both(and(wing, zone((x, y) => x < 21.4))), c3, "wing");
      gem(cv, dotM([[30.4, 120]], 0.9), c3, "star");
    },
  },
  fairy: {
    name: "Fairy sandals", colors: ["#7fb87d", "#f383a8", "#d8c08a"], tags: tag("rare", ["fantasy", "boho", "cute"], ["picnic", "beach", "party"]),
    draw(cv, [c, c2, c3], ctx) {
      bareFoot(cv, ctx, { toe: 4.2, sole: 1, toes: true });
      const s = shape({ toe: 4.4, sole: 1, loose: 0.2 });
      paint(cv, both(soleM(s, { out: 0.2 })), c3, { R: 1, group: "sole" });
      // dây ruy băng quấn chéo lên tới giữa bắp chân: mỗi vòng một dải chéo từ mép ngoài sang mép trong
      const rib = mask();
      for (const y of [120, 124.5, 129]) {
        const [x0, r0] = legAt(y), [x1, r1] = legAt(y + 3.4);
        stroke(rib, [x0 - r0 - 0.2, y], [(x0 + x1) / 2, y + 1.7], [x1 + r1 + 0.2, y + 3.4], 0.55, 0.55);
      }
      stroke(rib, [26.2, 136.4], [30.3, 135.2], [34.4, 136.4], 0.6, 0.6);
      paint(cv, both(and(rib, zone((x, y) => Math.abs(x - s.cAt(y)) <= s.hw(y) + 0.3 && x <= IN))), c, { R: 1, group: "vine", innerLine: 3 });
      const leaf = mask(); for (const [x, y] of [[26.2, 121.4], [34.2, 126.6], [26.4, 130.4]]) ellipse(leaf, x, y, 1.1, 0.6);
      paint(cv, both(leaf), c, { R: 1, group: "leaf", innerLine: 2 });
      const fl = mask(); for (const [dx, dy] of [[-0.9, 0], [0.9, 0], [0, -0.9], [0, 0.9]]) ellipse(fl, 30.3 + dx, 133.4 + dy, 0.95, 0.95);
      paint(cv, both(fl), c2, { R: 1, group: "flower", innerLine: 4 });
      gem(cv, dotM([[30.3, 133.4]], 0.5), "#f9e27a", "flowerK");
    },
  },
  geta: {
    name: "Kimono geta", colors: ["#d9382c", "#c49a6c", "#7a5638"], tags: tag("rare", ["vintage", "seasonal"], ["holiday", "travel"]),
    draw(cv, [c, c2, c3], ctx) {
      bareFoot(cv, ctx, { toe: 4.1, sole: 4, toes: true });
      const s = shape({ toe: 4.6, sole: 4 });
      // guốc gỗ nhìn từ trước: tấm ván dày, răng gỗ hẹp hơn bên dưới
      const board = zone((x, y) => y > 135.6 && y < 137.8 && Math.abs(x - s.cx) <= 4.8 && x <= IN);
      const teeth = zone((x, y) => y >= 137.8 && y <= G && Math.abs(x - s.cx) <= 3.4 && x <= IN);
      paint(cv, both(teeth), c3, { R: 1, group: "teeth" });
      paint(cv, both(board), c2, { R: 1, group: "board", lines: hline(136, 26, 34, 4) });
      // quai chữ V dày: từ giữa kẽ ngón chân toả về hai mép ván
      const v = stroke(mask(), [25.8, 135.8], [27.4, 132], [30.3, 131.6], 0.95, 0.75); stroke(v, [34.8, 135.8], [33.2, 132], [30.3, 131.6], 0.95, 0.75);
      stroke(v, [30.3, 131.6], [30.3, 133.6], [30.3, 135.6], 0.5, 0.5);
      paint(cv, both(v), c, { R: 1.5, group: "hanao", innerLine: 3, lines: L2([[27, 133, 4], [28, 132, 4]]) });
      gem(cv, dotM([[30.3, 131.8]], 0.6), c, "knot");
    },
  },
  zori: {
    name: "Yukata zori", colors: ["#8a6cc9", "#efe3c8", "#d97a9a"], tags: tag("common", ["vintage", "seasonal"], ["holiday", "beach"]),
    draw(cv, [c, c2, c3], ctx) {
      bareFoot(cv, ctx, { toe: 4.2, sole: 1.8, toes: true });
      const s = shape({ toe: 4.6, sole: 1.8 });
      paint(cv, both(soleM(s, { out: 0.4 })), c2, { R: 1.5, group: "sole" });
      const v = stroke(mask(), [26.2, 137.6], [28, 133], [30.3, 133.2], 0.75, 0.75); stroke(v, [34.4, 137.6], [32.6, 133], [30.3, 133.2], 0.75, 0.75);
      paint(cv, both(v), c, { R: 1, group: "hanao" });
      gem(cv, dotM([[30.3, 133.4]], 0.7), c3, "knot");
    },
  },
  ethereal: {
    name: "Ethereal heels", colors: ["#f6f1fb", "#e8c46a", "#f7c9d6"], tags: tag("super", ["fantasy", "elegant"], ["wedding", "party"]),
    draw(cv, [c, c2, c3], ctx) {
      const { s } = heel(cv, ctx, c, { toe: 4.3, k: 2.4 }, [], { post: 0.9, h: 4.8, postC: c2 });
      const pet = mask(); for (const [x, y] of [[26.8, 129.6], [28.4, 128.4], [32.2, 128.4], [33.8, 129.6]]) ellipse(pet, x, y, 1.3, 0.9);
      paint(cv, both(pet), c3, { R: 1, group: "petal" });
      sb(cv, both(strapM(s, 129.6, 0.8, 0.1)), c2, "gold");
      gem(cv, dotM([[30.3, 135.6]], 0.7), c2, "gem");
    },
  },
  fantasy: {
    name: "Fantasy boots", colors: ["#f2f2f8", "#6f8fd8", "#e2bd5c"], tags: tag("super", ["fantasy", "elegant"], ["halloween", "party", "holiday"]),
    draw(cv, [c, c2, c3]) {
      const { s } = boot(cv, c, c2, { top: 101, topFn: (x) => 101 + 3.4 * Math.min(1, Math.abs(x - 30.6) / 5), loose: 0.9, flare: 1.2, toe: 4.5, sole: 1.6, k: 2.6 });
      sb(cv, both(zone((x, y) => y >= 101 + 3.4 * Math.min(1, Math.abs(x - 30.6) / 5) && y < 106.4 + 3.4 * Math.min(1, Math.abs(x - 30.6) / 5) - 3 && Math.abs(x - s.cAt(y)) <= s.hw(y) + 0.2)), c2, "cuffT");
      ink(cv, both(zone((x, y) => y > 106 && y < 134 && Math.abs(x - 30.4) < 0.5)), c3, 3);
      sb(cv, both(strapM(s, 127, 1, 0.3)), c3, "gold");
      gem(cv, dotM([[30.4, 104.6]], 0.9), c3, "gem");
    },
  },
};

// Tờ 77 (11/12): đồ thường Virtual + Gothic, bán ở tiệm. Hình vẽ ở do/do-77-px.js (sinh từ thiet-ke/pixel-hoa/thu-77/dung.py).
Object.assign(shoes, {
  glowSneakers: { name: "Glow sneakers", tags: tag("common", ["virtual", "street"], ["concert", "travel"]), ...PX77.glowSneakers },
  strapMaryJanes: { name: "Strap Mary Janes", tags: tag("common", ["gothic", "vintage"], ["party", "date", "school"]), ...PX78.strapMaryJanes },
});
