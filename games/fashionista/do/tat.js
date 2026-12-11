// Tất (ô "socks"), Phiên 8 theo tấm tham-khao/tat.png: 11 tất cơ bản, 12 tất họa tiết, 12 nịt đùi (garter),
// 12 quần tất, 12 kiểu đặc biệt (ống chân len, ống bọc ren/voan, giáp, dây đai). Ô "No socks" của tấm tham khảo
// là nút bỏ tất có sẵn trong game, nên tấm này có 59 món.
// Knee socks, Thigh-highs là đồ khởi đầu (giữ mã cũ, đổi tên hiển thị).
// Lớp: mọi món ở lớp 10 (dưới quần váy, dưới giày), trừ ống bọc ren/voan ở lớp 31 (trùm lên mũi giày, xem overShoe). Tất có bàn chân: ghi màu vào ctx.foot để giày thấp, sandal
// tô mu bàn chân theo màu tất thay cho màu da (bareFoot trong giay.js).
import { mask, ellipse, poly, paint, L2, union, ink, legPart, sym } from "../dang.js";
import { minus, XF, W, H } from "../hd.js";
import { area, and, tint } from "./ao.js";
import { shape, legAt, zone, bowM } from "./giay.js";
import { veil } from "./chan-vay.js";
import { tag } from "../the.js";
import { PX77 } from "./do-77-px.js";

// ---------- khuôn dựng tất ----------
// Toạ độ gốc: chân trái (chân phải tự soi gương). Hông y80, gối y104, mắt cá y130, chạm đất y140.
// Váy ngắn (Pleated skirt) che tới ~y97, nên nịt đùi đặt ở y101 (ngay trên gối).
const lx = (x) => (x > 36 ? 72 - x : x);
const u = (x, y) => lx(x) - legAt(y)[0];                   // lệch khỏi tâm ống chân (âm = mép ngoài)
const IN = 34.9;                                            // mép trong xa nhất: hai ống không dính nhau
const md = (v, p) => ((v % p) + p) % p;
// trộn màu: t = 0 ra a, t = 1 ra b (quần tất mỏng: màu da nhìn xuyên qua)
export function mix(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
const footM = () => shape({ top: 126, loose: 0, toe: 4.4, sole: 0.8, k: 3 }).m;
// ống tất từ y0 tới mắt cá, out = rộng hơn chân
const tube = (y0, y1 = 131, out = 0) => legPart(5 + out, 3.2 + out, y0, y1);
// vòng quanh chân ở độ cao y (cổ tất, nịt đùi, dây đai); out = nhô ra ngoài chân
export const ringM = (y, h = 1.6, out = 0.3) => zone((x, yy) => yy >= y && yy <= y + h && Math.abs(x - legAt(yy)[0]) <= legAt(yy)[1] + out);
// tất thường: ống + bàn chân. Trả về mặt nạ để tô họa tiết lên.
export function sock(cv, ctx, c, top, { lines = [], foot = true, R = 3 } = {}) {
  const m = foot ? union(tube(top), footM()) : tube(top);
  paint(cv, m, c, { R, group: "sock", lines });
  if (foot) ctx.foot = c;
  return m;
}
// vùng họa tiết (tô lại màu, giữ khối sáng tối)
const pat = (cv, m, c, fn) => tint(cv, and(m, area(fn)), c, "sock");
// cổ tất: viền ngang trên cùng
const cuffLines = (top, n = 1, t = 4) => { const a = []; for (let k = 0; k < n; k++) for (let x = 26; x <= 35; x++) a.push([x, top + 1 + k, t]); return L2(a); };
// gân dọc
const ribL = (y0, y1, offs = [-2, 0, 2], t = 2) => { const a = []; for (let y = Math.ceil(y0); y <= y1; y++) for (const o of offs) a.push([Math.round(legAt(y)[0] + o), y, t]); return L2(a); };
// nếp nhún ngang (tất lửng, ống chân len)
// mỗi nếp là một vệt cong ngắn, so le trái phải
const foldL = (y0, y1, step = 2, t = 2, w = 4) => {
  const a = []; let k = 0;
  for (let y = Math.ceil(y0); y <= y1; y += step, k++) {
    const c = legAt(y)[0] + (k % 2 ? 1 : -1), n = Math.max(2, w - 2);
    for (let o = -n; o <= n; o++) a.push([Math.round(c + o), y + Math.round((o * o) / (n * n) * -1), t]);
  }
  return L2(a);
};
// ống phồng nhún (tất lửng, ống chân len): độ phồng đổi theo nếp, rough = mép lởm chởm như lông
export function bunchM(y0, y1, out = 1.4, { k = 1.1, rough = 0, flare = 0 } = {}) {
  return zone((x, y) => {
    if (y < y0 || y > y1) return false;
    const [c, r] = legAt(y), d = Math.abs(x - c);
    const wob = out * (0.55 + 0.45 * Math.abs(Math.sin((y - y0) * k)));
    const fur = rough ? rough * md(Math.floor(y * 1.7) * 5 + Math.floor(x * 1.3) * 3, 4) / 3 : 0;
    return x <= IN && d <= r + wob + fur + flare * ((y - y0) / (y1 - y0)) ** 2;
  });
}
// bèo: dải xoè quanh chân, gấu răng cưa
export function frillM(y, h = 2.6, out = 1.3, p = 1.6) {
  return zone((x, yy) => {
    const [c, r] = legAt(yy), sc = 0.7 * Math.abs(Math.sin((x - c) * p));
    return x <= IN && yy >= y && yy <= y + h + sc && Math.abs(x - c) <= r + out * (0.4 + 0.6 * (yy - y) / h);
  });
}
// lỗ ren: chấm thưa tô sắc tối trong mặt nạ
const holes = (m, y0, y1) => and(m, area((x, y) => y >= y0 && y <= y1 && md(Math.round(lx(x) * 1.0), 2) === 0 && md(Math.round(y), 2) === 1));
// quần tất: cả hai chân, phần hông (dưới váy), bàn chân
export function tightsM() {
  return union(legPart(5, 3.2, 72, 131), sym(poly(mask(), [[25.8, 73], [36, 73], [36, 92], [33, 92]])), footM());
}
export function tights(cv, ctx, c, { a = 1, sheen = false } = {}) {
  const col = a < 1 ? mix(ctx.skin || "#ffe1cf", c, a) : c, m = tightsM();
  const L = sheen ? ribL(100, 126, [-0.6], 4) : [];
  paint(cv, m, col, { R: 3, group: "sock", lines: L });
  ctx.foot = col;
  return m;
}
// hình nhỏ in trên tất: các tâm (theo chân trái) và dáng mỗi hình (dx, dy tính từ tâm)
const STAR = (dx, dy) => Math.abs(dx) + Math.abs(dy) <= 1.25 || (Math.abs(dy) < 0.5 && Math.abs(dx) < 1.6);
const HEART = (dx, dy) => (dy <= 0.2 && ((dx + 0.7) ** 2 + dy ** 2 < 0.75 || (dx - 0.7) ** 2 + dy ** 2 < 0.75)) || (dy > 0 && Math.abs(dx) < 1.45 - dy);
const stamps = (pts, shp) => (x, y) => pts.some(([px, py]) => shp(lx(x) - px, y - py));
// argyle: hàng trám nối nhau dọc chân
const argyle = (y0, h = 6, w = 2.6) => (x, y) => { const v = md(y - y0, h) - h / 2, uu = u(x, y); return Math.abs(uu) / w + Math.abs(v) / (h / 2) <= 1 || Math.abs(Math.abs(uu) - 2 * w) / w + Math.abs(md(y - y0 + h / 2, h) - h / 2) / (h / 2) <= 1; };
// nơ to (nhìn chéo) tại (x, y) chân trái
const bowBig = (x, y, s = 1) => { const b = poly(mask(), [[x, y], [x - 2.4 * s, y - 1.8 * s], [x - 2.4 * s, y + 1.6 * s]]); poly(b, [[x, y], [x + 2.4 * s, y - 1.8 * s], [x + 2.4 * s, y + 1.6 * s]]); poly(b, [[x - 0.4, y], [x + 0.4, y], [x + 1.4 * s, y + 4 * s], [x + 0.4 * s, y + 4.2 * s]]); poly(b, [[x - 0.4, y], [x + 0.4, y], [x - 0.6 * s, y + 4.4 * s], [x - 1.6 * s, y + 4 * s]]); return union(b, flipXm(b)); };
const flipXm = (m) => { const o = mask(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) o[y * W + x] = m[y * W + W - 1 - x]; return o; };
const knot = (x, y, r = 0.7) => { const m = ellipse(mask(), x, y, r, r); return union(m, flipXm(m)); };
// lưới (quần tất lưới): tính trên điểm ảnh màn hình để mắt lưới đều
const net = (m, p = 3) => { const o = mask(); for (let i = 0; i < m.length; i++) { if (!m[i]) continue; const x = i % W, y = (i / W) | 0, X = x < 36 ? x : 71 - x; if (md(X + y, p) === 0 || md(X - y, p) === 0) o[i] = 1; } return o; };
// dây đeo thẳng (dây nịt tất kéo lên dưới váy)
const strapUp = (x0, y0, y1, w = 0.9) => zone((x, y) => y >= y0 && y <= y1 && Math.abs(x - (x0 + (legAt(y)[0] - 30.6))) <= w / 2);
// ống bọc trùm lên mũi giày (lớp 31, trên giày): không vẽ đè lên quần váy đã mặc; phần dưới y127 chỉ vẽ
// khi phía trên là chân hay tất (giày thấp), để không trùm lên boot cao cổ hay váy dài
const FREE = (cv, o) => o < 0 || ["legs", "skin"].includes(cv.pieces[o].group) || String(cv.pieces[o].group).startsWith("sock");
function overShoe(cv, m) {
  const yS = Math.floor(XF.fwd(36, 127)[1]), [cL, yA] = XF.fwd(30.4, 123).map(Math.floor), o = mask();
  const low = (x) => { const own = cv.owner[yA * W + (x < 36 ? cL : 71 - cL)]; return own >= 0 && FREE(cv, own); };   // giữa ống chân ở y123 còn là chân/tất
  for (let i = 0; i < m.length; i++) {
    if (!m[i]) continue;
    const x = i % W, y = (i / W) | 0;
    if (y >= yS ? low(x) : FREE(cv, cv.owner[i])) o[i] = 1;
  }
  return o;
}
// đồ kim loại nhỏ (khoen, khoá, tim): tô sáng, viền tối
const metal = (cv, m, c, g = "metal") => paint(cv, m, c, { R: 1, group: g, bias: 0.15 });

const G = 101;   // độ cao nịt đùi

export const socks = {
  // ===== Tất cơ bản =====
  ankle: {
    name: "Ankle socks", colors: ["#f6f4f0"], tags: tag("common", ["casual", "sporty"], ["sports", "picnic"]),
    draw: (cv, [c], ctx) => sock(cv, ctx, c, 124.5, { lines: cuffLines(124.5) }),
  },
  lowCut: {
    name: "Low-cut socks", colors: ["#f2efe8"], tags: tag("common", ["casual", "sporty"], ["sports"]),
    draw: (cv, [c], ctx) => sock(cv, ctx, c, 130.2),
  },
  crew: {
    name: "Crew socks", colors: ["#f6f4f0"], tags: tag("common", ["casual", "sporty", "street"], ["sports", "school"]),
    draw: (cv, [c], ctx) => sock(cv, ctx, c, 121, { lines: [...cuffLines(121, 2, 2), ...ribL(121, 123, [-1.5, 0.5, 2.5])] }),
  },
  midCalf: {
    name: "Mid-calf socks", colors: ["#f6f4f0"], tags: tag("common", ["casual", "cute"], ["school", "picnic"]),
    draw: (cv, [c], ctx) => sock(cv, ctx, c, 115.5, { lines: cuffLines(115.5) }),
  },
  knee: {
    name: "Knee-high socks", colors: ["#f6f4f0"], tags: tag("common", ["cute"], ["school"], true),
    draw: (cv, [c], ctx) => sock(cv, ctx, c, 107.5, { lines: cuffLines(107.5) }),
  },
  overKnee: {
    name: "Over-the-knee socks", colors: ["#f6f4f0"], tags: tag("common", ["cute", "y2k"], ["school", "date"]),
    draw: (cv, [c], ctx) => sock(cv, ctx, c, 100.5, { lines: cuffLines(100.5) }),
  },
  thigh: {
    name: "Thigh-high socks", colors: ["#2d2a3a"], tags: tag("common", ["cute", "street"], ["party", "concert"], true),
    draw: (cv, [c], ctx) => sock(cv, ctx, c, 95, { lines: cuffLines(95, 2, 4) }),
  },
  slouch: {
    name: "Slouch socks", colors: ["#f6f4f0"], tags: tag("common", ["y2k", "casual"], ["school"]),
    draw(cv, [c], ctx) {
      sock(cv, ctx, c, 113);
      paint(cv, bunchM(113, 129, 1.3, { k: 0.9 }), c, { R: 3, group: "sock", lines: foldL(115, 128, 3, 2, 4) });
    },
  },
  scrunch: {
    name: "Scrunch socks", colors: ["#f6f4f0"], tags: tag("common", ["y2k", "cute"], ["school", "concert"]),
    draw(cv, [c], ctx) {
      sock(cv, ctx, c, 116);
      paint(cv, bunchM(116, 129, 1.6, { k: 1.6 }), c, { R: 2, group: "sock", lines: foldL(117, 128, 2, 2, 5) });
    },
  },
  loose: {
    name: "Loose socks", colors: ["#f8f6f2"], tags: tag("rare", ["y2k", "cute"], ["school"]),
    draw(cv, [c], ctx) {
      sock(cv, ctx, c, 108);
      paint(cv, bunchM(108, 130, 2.1, { k: 0.75, flare: 0.8 }), c, { R: 3, group: "sock", lines: foldL(111, 129, 3, 2, 6) });
    },
  },
  folded: {
    name: "Folded socks", colors: ["#f6f4f0"], tags: tag("common", ["cute", "vintage"], ["school", "picnic"]),
    draw(cv, [c], ctx) {
      sock(cv, ctx, c, 116);
      paint(cv, ringM(116, 3.2, 0.7), c, { R: 2, group: "sockCuff", lines: cuffLines(117, 1, 2) });
    },
  },
  // ===== Tất họa tiết =====
  striped: {
    name: "Striped socks", colors: ["#f6f4f0", "#3a3f78"], tags: tag("common", ["cute", "street"], ["school", "concert"]),
    draw(cv, [c, c2], ctx) { const m = sock(cv, ctx, c, 107.5); pat(cv, m, c2, (x, y) => y < 127 && md(y - 107.5, 4) < 2); },
  },
  twoTone: {
    name: "Two-tone socks", colors: ["#f6f4f0", "#2f3566"], tags: tag("common", ["cute", "casual"], ["school"]),
    draw(cv, [c, c2], ctx) { const m = sock(cv, ctx, c, 107.5); pat(cv, m, c2, (x, y) => y < 110.5 || (y > 113 && y < 114.6)); },
  },
  ribbed: {
    name: "Ribbed socks", colors: ["#f2eee6"], tags: tag("common", ["casual", "vintage"], ["school", "winter"]),
    draw: (cv, [c], ctx) => sock(cv, ctx, c, 106, { lines: [...cuffLines(106), ...ribL(107, 128, [-2.5, -1, 0.5, 2])] }),
  },
  argyle: {
    name: "Argyle socks", colors: ["#e8e4ee", "#4b4a6e", "#a8a4c4"], tags: tag("rare", ["vintage", "office"], ["school", "interview"]),
    draw(cv, [c, c2, c3], ctx) {
      const m = sock(cv, ctx, c, 107.5, { lines: cuffLines(107.5) });
      pat(cv, m, c2, (x, y) => y > 110 && y < 128 && argyle(110)(x, y));
      pat(cv, m, c3, (x, y) => y > 110 && y < 128 && !argyle(110)(x, y) && Math.abs(Math.abs(u(x, y)) - md(y - 110, 6) * 0.43) < 0.35);
    },
  },
  polkaDot: {
    name: "Polka dot socks", colors: ["#f8f2ee", "#f2a2b2"], tags: tag("common", ["cute", "vintage"], ["picnic", "date"]),
    draw(cv, [c, c2], ctx) {
      const m = sock(cv, ctx, c, 109, { lines: cuffLines(109) });
      pat(cv, m, c2, (x, y) => { const r = Math.floor((y - 112) / 4), v = md(y - 112, 4); return y > 111 && y < 129 && v < 1.6 && md(lx(x) + (r % 2) * 1.5, 3) < 1.4; });
    },
  },
  star: {
    name: "Star socks", colors: ["#4c5598", "#f6f0d8"], tags: tag("rare", ["cute", "y2k"], ["concert", "party"]),
    draw(cv, [c, c2], ctx) {
      const m = sock(cv, ctx, c, 107.5, { lines: cuffLines(107.5) });
      pat(cv, m, c2, (x, y) => stamps([[29.6, 112], [32.2, 117], [28.8, 121.5], [31.6, 126]], STAR)(x, y));
    },
  },
  heart: {
    name: "Heart socks", colors: ["#fbf2ee", "#f07890"], tags: tag("common", ["cute"], ["date", "party"]),
    draw(cv, [c, c2], ctx) {
      const m = sock(cv, ctx, c, 109, { lines: cuffLines(109) });
      pat(cv, m, c2, (x, y) => stamps([[30.8, 113.5], [30.4, 121]], HEART)(x, y));
    },
  },
  checkered: {
    name: "Checkered socks", colors: ["#f4f2ee", "#2a2830"], tags: tag("rare", ["street", "y2k"], ["concert"]),
    draw(cv, [c, c2], ctx) {
      const m = sock(cv, ctx, c, 106, { lines: cuffLines(106) });
      pat(cv, m, c2, (x, y) => y > 108 && y < 128 && md(Math.floor((u(x, y) + 20) / 1.7) + Math.floor((y - 108) / 2), 2) === 0);
    },
  },
  plaid: {
    name: "Plaid socks", colors: ["#6e5c66", "#2c2430", "#d8ccd4"], tags: tag("rare", ["vintage", "street"], ["school", "winter"]),
    draw(cv, [c, c2, c3], ctx) {
      const m = sock(cv, ctx, c, 106, { lines: cuffLines(106) });
      pat(cv, m, c2, (x, y) => y > 108 && y < 128 && (md(u(x, y) + 1, 3.4) < 1 || md(y - 108, 4) < 1.2));
      pat(cv, m, c3, (x, y) => y > 108 && y < 128 && (Math.abs(md(u(x, y) + 2.7, 3.4) - 1.7) < 0.3 || Math.abs(md(y - 110, 4) - 2) < 0.4));
    },
  },
  bows: {
    name: "Bow socks", colors: ["#fbf6f2", "#f08aa4"], tags: tag("common", ["cute"], ["date", "school"]),
    draw(cv, [c, c2], ctx) {
      sock(cv, ctx, c, 109, { lines: cuffLines(109) });
      paint(cv, bowM(30.6, 111.4, 1.25), c2, { R: 1, group: "bow", bias: 0.1 });
    },
  },
  frilled: {
    name: "Frilled socks", colors: ["#fbf8f4"], tags: tag("common", ["cute", "vintage"], ["date", "picnic"]),
    draw(cv, [c], ctx) {
      sock(cv, ctx, c, 112);
      paint(cv, frillM(111, 2.4, 1.4), c, { R: 2, group: "frill", lines: L2([[27, 113, 2], [29, 114, 2], [31, 114, 2], [33, 113, 2]]) });
    },
  },
  lace: {
    name: "Lace socks", colors: ["#fbf8f4"], tags: tag("rare", ["cute", "elegant", "vintage"], ["date", "wedding"]),
    draw(cv, [c], ctx) {
      sock(cv, ctx, c, 112);
      const f = frillM(110.6, 3.2, 1.6, 1.3);
      paint(cv, f, c, { R: 2, group: "frill" });
      ink(cv, holes(f, 111.5, 113.5), c, 2);
    },
  },
  // ===== Nịt đùi =====
  thighBand: {
    name: "Thigh band", colors: ["#2b2632"], tags: tag("common", ["street"], ["concert", "party"]),
    draw: (cv, [c]) => paint(cv, ringM(G, 1.4), c, { R: 1, group: "garter" }),
  },
  thighBand2: {
    name: "Double thigh band", colors: ["#2b2632"], tags: tag("common", ["street"], ["concert"]),
    draw: (cv, [c]) => paint(cv, union(ringM(G - 0.4, 1.1), ringM(G + 2, 1.1)), c, { R: 1, group: "garter" }),
  },
  garterBelt: {
    name: "Garter belt", colors: ["#3a2c2a", "#c8a050"], tags: tag("rare", ["elegant", "street"], ["party"]),
    draw(cv, [c, c2]) {
      paint(cv, union(ringM(G, 1.4), strapUp(28.2, 70, G), strapUp(33, 70, G)), c, { R: 1, group: "garter" });
      metal(cv, union(knot(28.2, G - 0.2, 0.6), knot(33, G - 0.2, 0.6)), c2);
    },
  },
  garterStraps: {
    name: "Garter belt with straps", colors: ["#3a2c2a", "#c8a050"], tags: tag("rare", ["street", "fantasy"], ["concert", "halloween"]),
    draw(cv, [c, c2]) {
      paint(cv, union(ringM(G, 1.4), ringM(G - 4, 1), strapUp(28.2, 70, G), strapUp(33, 70, G)), c, { R: 1, group: "garter" });
      metal(cv, union(knot(28.2, G - 3.6, 0.6), knot(33, G - 3.6, 0.6), knot(28.2, G + 0.4, 0.6), knot(33, G + 0.4, 0.6)), c2);
    },
  },
  ringGarter: {
    name: "Ring garter", colors: ["#2b2632", "#d8d4cc"], tags: tag("common", ["street"], ["concert"]),
    draw(cv, [c, c2]) {
      paint(cv, ringM(G, 1.4), c, { R: 1, group: "garter" });
      // khoen tròn to ở giữa mặt trước đùi, lỗ giữa thấy da
      const cx = legAt(G)[0], o = minus(knot(cx, G + 0.7, 2), knot(cx, G + 0.7, 0.95));
      metal(cv, o, c2);
    },
  },
  buckleGarter: {
    name: "Buckle garter", colors: ["#3a2a24", "#d8c070"], tags: tag("common", ["street", "fantasy"], ["concert", "halloween"]),
    draw(cv, [c, c2]) {
      paint(cv, ringM(G, 1.6), c, { R: 1, group: "garter" });
      // khoá vuông to: khung kim loại, lỗ giữa thấy dây, chốt dọc ở giữa
      const cx = legAt(G)[0], b = poly(mask(), [[cx - 1.9, G - 1.1], [cx + 1.9, G - 1.1], [cx + 1.9, G + 2.7], [cx - 1.9, G + 2.7]]);
      const hole = poly(mask(), [[cx - 0.9, G - 0.1], [cx + 0.9, G - 0.1], [cx + 0.9, G + 1.7], [cx - 0.9, G + 1.7]]);
      metal(cv, minus(union(b, flipXm(b)), union(hole, flipXm(hole))), c2);
      ink(cv, area((x, y) => Math.abs(lx(x) - cx) < 0.5 && y > G - 0.1 && y < G + 1.7), c2, 2);
    },
  },
  ribbonGarter: {
    name: "Ribbon garter", colors: ["#f08a9c"], tags: tag("common", ["cute"], ["date", "party"]),
    draw(cv, [c]) {
      paint(cv, ringM(G, 1.3), c, { R: 1, group: "garter" });
      paint(cv, bowBig(30.6, G + 0.4, 0.9), c, { R: 1, group: "gbow" });
    },
  },
  laceGarter: {
    name: "Lace garter", colors: ["#fbf6f0"], tags: tag("rare", ["elegant", "cute"], ["wedding", "date"]),
    draw(cv, [c]) { const f = frillM(G - 1, 2.6, 0.9, 1.4); paint(cv, f, c, { R: 2, group: "garter" }); ink(cv, holes(f, G, G + 2), c, 2); },
  },
  frillGarter: {
    name: "Frill garter", colors: ["#fbf6f0", "#f4a8bc"], tags: tag("common", ["cute"], ["date", "party"]),
    draw(cv, [c, c2]) {
      paint(cv, frillM(G - 0.8, 2.6, 1.3, 1.7), c, { R: 2, group: "garter" });
      paint(cv, ringM(G - 0.4, 0.9, 0.5), c2, { R: 1, group: "gband" });
    },
  },
  heartGarter: {
    name: "Heart garter", colors: ["#fbf6f0", "#f07890"], tags: tag("rare", ["cute"], ["date", "party"]),
    draw(cv, [c, c2]) {
      paint(cv, frillM(G - 0.8, 2.2, 1, 1.7), c, { R: 2, group: "garter" });
      paint(cv, area(stamps([[30.6, G + 0.6]], (dx, dy) => HEART(dx / 1.2, dy / 1.2))), c2, { R: 1, group: "gheart", bias: 0.1 });
    },
  },
  chainGarter: {
    name: "Chain garter", colors: ["#2b2632", "#d4d0c8"], tags: tag("rare", ["street"], ["concert", "halloween"]),
    draw(cv, [c, c2]) {
      paint(cv, ringM(G, 1.2), c, { R: 1, group: "garter" });
      const ch = zone((x, y) => { const d = x - legAt(y)[0], sag = G + 2.2 + 2 * (1 - (d / 3.6) ** 2); return Math.abs(d) <= 3.6 && Math.abs(y - sag) < 0.5; });
      ink(cv, ch, c2, 4); ink(cv, and(ch, area((x) => md(Math.round(lx(x)), 2) === 0)), c2, 2);
    },
  },
  crossGarter: {
    name: "Cross strap garter", colors: ["#2b2632", "#c8a050"], tags: tag("rare", ["street", "fantasy", "gothic"], ["concert", "halloween"]),
    draw(cv, [c, c2]) {
      const x0 = (y) => legAt(y)[0];
      const X = zone((x, y) => y >= G && y <= G + 6 && Math.min(Math.abs(x - x0(y) - (y - (G + 3)) * 1.25), Math.abs(x - x0(y) + (y - (G + 3)) * 1.25)) < 0.6 && Math.abs(x - x0(y)) <= legAt(y)[1]);
      paint(cv, union(ringM(G - 1, 1.2), X), c, { R: 1, group: "garter" });
      metal(cv, knot(30.6, G + 3, 0.6), c2);
    },
  },
  // ===== Quần tất =====
  sheerTights: {
    name: "Sheer tights", colors: ["#c8a080"], tags: tag("common", ["office", "elegant"], ["interview", "wedding"]),
    draw: (cv, [c], ctx) => tights(cv, ctx, c, { a: 0.3, sheen: true }),
  },
  semiSheer: {
    name: "Semi-sheer tights", colors: ["#7a5a4a"], tags: tag("common", ["office", "elegant"], ["interview", "date"]),
    draw: (cv, [c], ctx) => tights(cv, ctx, c, { a: 0.55, sheen: true }),
  },
  opaque: {
    name: "Opaque tights", colors: ["#6a5044"], tags: tag("common", ["casual", "vintage"], ["school", "winter"]),
    draw: (cv, [c], ctx) => tights(cv, ctx, c),
  },
  black: {
    name: "Black tights", colors: ["#34303a"], tags: tag("common", ["office", "street", "elegant", "gothic"], ["interview", "school", "winter"]),
    draw: (cv, [c], ctx) => tights(cv, ctx, c, { a: 0.88 }),
  },
  gray: {
    name: "Gray tights", colors: ["#8c8890"], tags: tag("common", ["casual", "office"], ["school", "winter"]),
    draw: (cv, [c], ctx) => tights(cv, ctx, c),
  },
  brown: {
    name: "Brown tights", colors: ["#8a5a40"], tags: tag("common", ["vintage", "casual"], ["school", "winter"]),
    draw: (cv, [c], ctx) => tights(cv, ctx, c),
  },
  navy: {
    name: "Navy tights", colors: ["#3a3a64"], tags: tag("common", ["office", "cute"], ["school", "interview"]),
    draw: (cv, [c], ctx) => tights(cv, ctx, c),
  },
  wine: {
    name: "Colored tights", colors: ["#8a3048"], tags: tag("common", ["vintage", "cute"], ["party", "holiday"]),
    draw: (cv, [c], ctx) => tights(cv, ctx, c),
  },
  diamond: {
    name: "Diamond tights", colors: ["#8a766c", "#4a3c38"], tags: tag("rare", ["vintage", "office", "gothic"], ["winter", "interview"]),
    draw(cv, [c, c2], ctx) { const m = tights(cv, ctx, c); pat(cv, m, c2, (x, y) => y > 93 && y < 129 && argyle(95, 8, 2.4)(x, y)); },
  },
  dotTights: {
    name: "Polka dot tights", colors: ["#8a5a40", "#f6ece4"], tags: tag("rare", ["cute", "vintage"], ["date", "picnic"]),
    draw(cv, [c, c2], ctx) {
      const m = tights(cv, ctx, c);
      pat(cv, m, c2, (x, y) => { const r = Math.floor((y - 93) / 4.5), v = md(y - 93, 4.5); return y > 93 && y < 129 && v < 1.4 && md(lx(x) + (r % 2) * 1.6, 3.2) < 1.3; });
    },
  },
  laceTights: {
    name: "Lace tights", colors: ["#3a2a2c"], tags: tag("super", ["elegant", "vintage", "gothic"], ["party", "wedding"]),
    draw(cv, [c], ctx) {
      // nền mỏng, hoa ren đậm theo hàng so le
      // nền ren đậm, hoa ren thưa lộ màu da (so le từng hàng)
      const m = tights(cv, ctx, c, { a: 0.85 });
      pat(cv, m, mix(ctx.skin || "#ffe1cf", c, 0.35), (x, y) => {
        if (y > 127) return false;
        const r = Math.floor((y - 92) / 6), dy = md(y - 92, 6) - 3, dx = md(lx(x) - legAt(y)[0] + (r % 2) * 2.5 + 20, 5) - 2.5;
        return Math.abs(dx) + Math.abs(dy) * 0.9 < 1.7 && !(Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5);
      });
    },
  },
  fishnet: {
    name: "Fishnet tights", colors: ["#2b2632"], tags: tag("rare", ["street", "y2k"], ["concert", "halloween"]),
    draw(cv, [c], ctx) {
      // chỉ có lưới, da lộ qua mắt lưới; viền trên gấu váy không cần
      ink(cv, net(tightsM(), 6), c, 2);
    },
  },
  // ===== Đặc biệt =====
  warmersSlim: {
    name: "Slim leg warmers", colors: ["#f4f0ec"], tags: tag("common", ["y2k", "sporty", "cute"], ["winter", "sports"]),
    draw: (cv, [c]) => paint(cv, bunchM(109, 132, 0.8, { k: 0.8 }), c, { R: 3, group: "warmer", lines: foldL(110, 131, 2, 2, 4) }),
  },
  warmersLoose: {
    name: "Loose leg warmers", colors: ["#f8f2ec"], tags: tag("common", ["y2k", "cute"], ["winter", "school"]),
    draw(cv, [c], ctx) { paint(cv, bunchM(108, 134, 2.2, { k: 0.85, flare: 0.8 }), c, { R: 3, group: "warmer", lines: foldL(110, 132, 3, 2, 6) }); ctx.foot = c; },
  },
  furWarmers: {
    name: "Fur leg warmers", colors: ["#f8f2ea"], tags: tag("rare", ["y2k", "cute", "seasonal"], ["winter", "holiday"]),
    draw(cv, [c], ctx) { paint(cv, bunchM(110, 134.5, 2.2, { k: 1.4, rough: 0.9 }), c, { R: 4, group: "warmer", soft: true, lines: L2([[27, 114, 2], [33, 117, 2], [28, 121, 2], [32, 125, 2], [27, 129, 2], [30, 112, 4], [29, 124, 4]]) }); ctx.foot = c; },
  },
  knitWarmers: {
    name: "Knit leg warmers", colors: ["#f4d8d8"], tags: tag("common", ["cute", "vintage"], ["winter"]),
    draw(cv, [c]) {
      const cable = []; for (let y = 111; y <= 131; y++) { const c0 = legAt(y)[0], z = md(y, 4) < 2 ? -0.6 : 0.6; cable.push([Math.round(c0 - 1.6 + z), y, 2], [Math.round(c0 + 1.6 - z), y, 2], [Math.round(c0), y, md(y, 4) === 0 ? 4 : 3]); }
      paint(cv, bunchM(109, 132, 1.1, { k: 0.4 }), c, { R: 3, group: "warmer", lines: [...L2(cable), ...cuffLines(110, 1, 2)] });
    },
  },
  ruffleWarmers: {
    name: "Ruffled leg warmers", colors: ["#fbf6f2"], tags: tag("rare", ["cute", "fantasy"], ["party", "concert"]),
    draw(cv, [c], ctx) {
      // ba tầng bèo, tầng dưới xoè hơn; mép giáp giữa các tầng tự có nét bóng
      paint(cv, bunchM(109, 132, 0.6), c, { R: 3, group: "warmer" });
      for (const [y, o] of [[109, 1.2], [116.5, 1.8], [124, 2.4]]) paint(cv, frillM(y, 6.2, o, 1.1), c, { R: 3, group: "ruf" + y });
      ctx.foot = c;
    },
  },
  ribbonWarmers: {
    name: "Ribbon leg warmers", colors: ["#f6f2f0", "#d86c78"], tags: tag("rare", ["cute", "vintage"], ["winter", "date"]),
    draw(cv, [c, c2], ctx) {
      paint(cv, bunchM(110, 134, 1.8, { k: 0.9 }), c, { R: 3, group: "warmer", lines: foldL(112, 132, 3, 2, 5) });
      ctx.foot = c;
      paint(cv, union(ringM(111, 1, 1.6), bowBig(26.8, 112, 0.8)), c2, { R: 1, group: "wbow" });
    },
  },
  laceCovers: {
    name: "Lace leg covers", colors: ["#fbf8f4"], tags: tag("rare", ["elegant", "cute", "vintage"], ["wedding", "date"]), layer: 31,
    draw(cv, [c]) {
      // ống loe dần xuống, trùm lên mu giày, gấu răng cưa, lỗ ren ở nửa dưới
      const m = overShoe(cv, and(bunchM(111, 136.5, 0.5, { k: 0, flare: 3 }), zone((x, y) => y <= 135 + 0.9 * Math.abs(Math.sin((x - legAt(y)[0]) * 1.3)))));
      paint(cv, m, c, { R: 3, group: "cover", lines: ribL(113, 126, [-2, 2], 2) });
      ink(cv, holes(m, 124, 134), c, 2);
      paint(cv, overShoe(cv, ringM(110.6, 1.1, 0.6)), c, { R: 1, group: "coverT" });
    },
  },
  sheerCovers: {
    name: "Sheer leg covers", colors: ["#f6e6e4", "#e8b8c0"], tags: tag("super", ["elegant", "fantasy"], ["wedding", "party"]), layer: 31,
    draw(cv, [c, c2]) {
      // voan phủ trùm lên mu giày: nhìn xuyên thấy chân và giày phía dưới
      veil(cv, overShoe(cv, bunchM(108, 136, 0.6, { k: 0, flare: 3 })), c, 0.62);
      paint(cv, overShoe(cv, union(ringM(107.6, 1.2, 0.8), bowBig(26.6, 108.6, 0.9))), c2, { R: 1, group: "cbow" });
    },
  },
  armored: {
    name: "Armored legwear", colors: ["#5a4234", "#2c221c", "#b8b0a0"], tags: tag("super", ["fantasy"], ["halloween", "concert"]),
    draw(cv, [c, c2, c3], ctx) {
      const m = sock(cv, ctx, c, 100, { lines: cuffLines(100, 1, 2) });
      const x0 = (y) => legAt(y)[0];
      const X = zone((x, y) => y >= 108 && y <= 128 && Math.min(Math.abs(x - x0(y) - (md(y - 108, 7) - 3.5) * 1.05), Math.abs(x - x0(y) + (md(y - 108, 7) - 3.5) * 1.05)) < 0.6);
      paint(cv, and(m, X), c2, { R: 1, group: "astrap" });
      const knee = ellipse(mask(), 30.6, 103.5, 3.6, 3), kn = union(knee, flipXm(knee));
      paint(cv, kn, c3, { R: 2, group: "aknee", bias: 0.1, lines: L2([[30, 103, 1], [31, 103, 1]]) });
    },
  },
  strap: {
    name: "Strap legwear", colors: ["#3c2e2c", "#7a5844", "#d4b46a"], tags: tag("rare", ["street", "fantasy"], ["concert", "halloween"]),
    draw(cv, [c, c2, c3], ctx) {
      sock(cv, ctx, c, 103, { lines: cuffLines(103, 1, 2) });
      for (const y of [106, 113, 120, 126]) {
        paint(cv, ringM(y, 1.8, 0.4), c2, { R: 1, group: "lstrap" + y });
        metal(cv, minus(knot(30.6, y + 0.9, 0.9), knot(30.6, y + 0.9, 0.35)), c3);
      }
    },
  },
  sideBow: {
    name: "Side bow legwear", colors: ["#fbf8f4", "#f4ccd6"], tags: tag("rare", ["cute", "elegant"], ["date", "party"]),
    draw(cv, [c, c2], ctx) {
      sock(cv, ctx, c, 100.5, { lines: cuffLines(100.5) });
      paint(cv, bowBig(26.2, 102, 1.4), c2, { R: 1, group: "sbow", lines: L2([[26, 102, 1]]) });
    },
  },
  layered: {
    name: "Layered legwear", colors: ["#fbf8f4"], tags: tag("rare", ["cute", "fantasy"], ["party", "concert"]),
    draw(cv, [c], ctx) {
      sock(cv, ctx, c, 100);
      for (const [y, o] of [[100, 0.9], [107, 1.3], [114, 1.7], [121, 2.1]]) paint(cv, frillM(y, 6.4, o, 1.1), c, { R: 3, group: "lay" + y });
    },
  },
};

// Tờ 77 (11/12): đồ thường Virtual + Gothic, bán ở tiệm. Hình vẽ ở do/do-77-px.js (sinh từ thiet-ke/pixel-hoa/thu-77/dung.py).
Object.assign(socks, {
  circuitHighs: { name: "Circuit thigh-highs", tags: tag("rare", ["virtual", "street"], ["concert", "party"]), ...PX77.circuitHighs },
});
