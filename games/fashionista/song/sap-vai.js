// L.5 (08/12/2026): sạp vải của Wren ở Vintage Market. Vẽ lại từ tờ 42 (tham-khao/chapter-2/42-sap-vai-wren.jpg, panel "Inside the stall")
// theo thiet-ke/luat-ve-chung.md; Wren vẽ theo tờ 41 (dáng Lina, áo lanh, quần chàm, khăn cổ cam gỉ, tạp dề dính màu nhuộm).
// Mặt tiền sạp ngoài phố vẽ ở song/pho-3.js (wrenStall).
// Bên trong là lều vải kem sọc chàm, cột gỗ, chân tường ốp thùng gỗ xanh xô thơm, sàn ván. Trái sang phải:
// cửa lều vén (ra phố) · giá phơi 5 tấm vải nhuộm · kệ 3 tầng cuộn vải · 3 thùng nhuộm (chàm, hồng điều, nghệ) trên ghế dài
// · giá vẽ ghim bản vẽ "PATTERN OF THE DAY" · bàn cắt (cuộn vải, kéo, thước dây, gối ghim) · quầy gỗ (sổ mẫu vải, hộp tiền,
// hũ cúc gỗ), trên tường bảng "WHEN IT'S GONE, IT'S GONE". Wren đứng sau quầy (quầy ở lớp front che nửa người).
//
// Hàng bán (Clair chọn 08/12, cách A; giá là số tạm):
//   - Vải: dùng 6 loại vải có sẵn của phòng may (song/may.js). Mỗi ngày Wren bày 3 loại (cố định theo ngày), mỗi loại 2 tấm,
//     WREN_PRICE xu/tấm, hết là hết. Không tính vào giới hạn 6 tấm/ngày của kệ phòng may. Chưa có nhà vẫn mua để dành được.
//   - Bản vẽ: mỗi ngày 1 bản vẽ món rất hiếm (khác bản trên bảng ghim phòng may hôm đó), WREN_PLAN_PRICE xu. Không phải món riêng.
// Ván: nằm trong sew (song/may.js): wDay (ngày của số đã mua), wBuy { loại: số tấm đã mua hôm wDay }, wPlanDay.
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, put } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { at } from "./tiem.js";
import { FABRICS, isSewable, needsPlan, planFor } from "./may.js";
import { DYES, dyeCloth, dyeBolt, dyeStack } from "./pho-3.js";

// ---------- hàng bán ----------
export const WREN_KINDS = 3, WREN_EACH = 2, WREN_PRICE = 30, WREN_PLAN_PRICE = 800;
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** 3 loại vải Wren bày hôm `day` (cố định theo ngày, thứ tự theo FABRICS). */
export function wrenKinds(day) {
  const r = rng(day * 2654435761 + 71), bag = [...FABRICS], out = [];
  while (out.length < WREN_KINDS) out.push(bag.splice(Math.floor(r() * bag.length), 1)[0]);
  return FABRICS.filter((k) => out.includes(k));
}
/** Số tấm loại `kind` còn trên sạp hôm `day`. */
export function wrenLeft(sew, kind, day) {
  if (!wrenKinds(day).includes(kind)) return 0;
  const got = sew.wDay === day ? (sew.wBuy && sew.wBuy[kind]) || 0 : 0;
  return Math.max(0, WREN_EACH - got);
}
const copy = (s) => ({ ...s, fabric: { ...s.fabric }, plans: [...(s.plans || [])], wBuy: { ...(s.wBuy || {}) } });
/** Mua 1 tấm ở sạp Wren: { ok, sew, coins, why: "kind" | "sold" | "coins" } */
export function buyWren(sew, kind, coins, day, price = WREN_PRICE) {   // price: giá đã giảm khi thân Wren (5.3)
  if (!wrenKinds(day).includes(kind)) return { ok: false, sew, coins, why: "kind" };
  if (wrenLeft(sew, kind, day) <= 0) return { ok: false, sew, coins, why: "sold" };
  if (coins < price) return { ok: false, sew, coins, why: "coins" };
  const s = copy(sew);
  if (s.wDay !== day) { s.wDay = day; s.wBuy = {}; }
  s.wBuy[kind] = (s.wBuy[kind] || 0) + 1; s.fabric[kind] = Math.min(999, (s.fabric[kind] || 0) + 1);
  return { ok: true, sew: s, coins: coins - price };
}
/** Bản vẽ của Wren hôm `day`: món rất hiếm may được, Lina chưa có, chưa có bản vẽ, khác bản trên bảng ghim hôm đó. null nếu hết. */
export function wrenPlan(day, sew, owned, catalog) {
  const board = planFor(day, sew, owned, catalog);
  const pool = catalog.filter((c) => isSewable(c) && needsPlan(c) && !owned.has(c.code) && !sew.plans.includes(c.code));
  const rest = pool.length > 1 ? pool.filter((c) => c.code !== board) : pool;
  if (!rest.length) return null;
  return rest[Math.floor(rng(day * 2246822519 + 97)() * rest.length)].code;
}
/** Mua bản vẽ của Wren: { ok, sew, coins, code, why: "today" | "none" | "coins" } */
export function buyWrenPlan(sew, day, coins, owned, catalog, price = WREN_PLAN_PRICE) {
  if (sew.wPlanDay === day) return { ok: false, sew, coins, why: "today" };
  const code = wrenPlan(day, sew, owned, catalog);
  if (!code) return { ok: false, sew, coins, why: "none" };
  if (coins < price) return { ok: false, sew, coins, why: "coins" };
  const s = copy(sew); s.plans.push(code); s.wPlanDay = day;
  return { ok: true, sew: s, coins: coins - price, code };
}

// ---------- Wren (tờ 41) ----------
// Wren là một NPC trong song/npc.js (NPCS); ở đây chỉ vẽ thêm phần drawLina không có.
export const isOpenWren = (t, weekday) => weekday !== 0 && t.min >= 9 * 60 && t.min < 18 * 60;
// vẽ thêm lên hình Wren 72 × 144 (sau drawLina): đuôi tóc nhuộm chàm hai bên má + tạp dề vải bố dính màu nhuộm
export function wrenExtra(g, dy = 0, m = (y) => y) {   // dy: Wren cao hơn Lina nên đầu dời lên (headDy); m: đổi hàng thân Lina sang thân Wren (rowFor), ở lina-hd.js
  // đuôi tóc chàm: tô lại các điểm tóc đen ở dải dưới mái tóc
  const im = g.getImageData(0, 0, 72, 144), d = im.data, ind = [0x4a, 0x5a, 0xa8], ind2 = [0x3a, 0x48, 0x8a];
  for (let y = 40 + dy; y < 64 + dy; y++) for (let x = 10; x < 62; x++) {
    if (x > 21 && x < 51) continue;   // chừa mặt, mắt
    const i = (y * 72 + x) * 4; if (d[i + 3] < 200) continue;
    if (d[i] < 70 && d[i + 1] < 64 && d[i + 2] < 80 && Math.abs(d[i] - 0x26) < 30) { const c = (x + y) % 3 ? ind : ind2; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; }
  }
  g.putImageData(im, 0, 0);
  // tạp dề: yếm + thân, dây đeo nâu, túi, vết nhuộm
  const cv = ramp("#f2e6cc"), st = ramp("#9a6a40");
  put(g, 72, 144, (t) => {
    const Rm = (x, y, w, h, c) => R(t, x, m(y), w, Math.max(1, m(y + h) - m(y)), c), Pm = (x, y, c) => P(t, x, m(y), c);
    Rm(30, 63, 12, 12, cv.b); Rm(31, 63, 10, 1, cv.l);
    for (let y = m(75); y < m(114); y++) { const hw = 10 + Math.round((y - m(75)) * 0.1); R(t, 36 - hw, y, hw * 2, 1, cv.b); P(t, 36 - hw, y, cv.l); P(t, 35 + hw, y, cv.d); }
    Rm(25, 75, 22, 2, cv.d);   // dây buộc eo
    for (let y = 58; y < 64; y++) { Pm(30 - Math.round((63 - y) * 0.4), y, st.b); Pm(41 + Math.round((63 - y) * 0.4), y, st.b); }   // dây đeo
    Pm(31, 64, "#d9a441"); Pm(40, 64, "#d9a441");
    Rm(29, 86, 8, 7, cv.d); Rm(30, 86, 6, 1, cv.l);   // túi
    for (const [x, y, c] of [[38, 96, DYES.indigo], [39, 97, DYES.indigo], [37, 97, DYES.indigo], [38, 98, DYES.indigo], [42, 104, DYES.rose], [43, 103, DYES.rose], [41, 103, DYES.rose], [30, 102, DYES.saffron], [31, 101, DYES.saffron], [34, 68, DYES.indigo], [44, 90, DYES.rose], [33, 108, DYES.indigo]]) Pm(x, y, c);
  }, { M: 1 });
}

// ---------- phòng ----------
export const WRW = 640;
export const WR_WALK = [24, 500];
export const WR_IN = 40;
export const WREN_STAND = 548;
export const WR_SPOTS = {
  wexit:   { x0: 2,   x1: 50,  y0: B - 140, go: WR_IN },
  dry:     { x0: 58,  x1: 150, y0: B - 140, go: 104 },
  shelf:   { x0: 158, x1: 228, y0: B - 150, go: 194 },
  tubs:    { x0: 236, x1: 336, y0: B - 80,  go: 286 },
  pattern: { x0: 344, x1: 398, y0: B - 140, go: 372 },
  cut:     { x0: 404, x1: 498, y0: B - 96,  go: 450 },
  counter: { x0: 506, x1: 636, y0: B - 96,  go: WR_WALK[1] },
  gone:    { x0: 580, x1: 638, y0: 18, y1: 66, go: WR_WALK[1] },
};
const WOOD = "#a8704a", CREAM = "#fff3e0", BRASS = "#d9a441", SAGE = "#7f9a6a";

// lều vải: tường kem sọc chàm to, diềm sọc vỏ sò trên trần, cột gỗ, ốp chân tường thùng gỗ xanh xô thơm, sàn ván
function tent(g, w) {
  const cv = ramp("#f6ecd8"), ind = ramp("#7a88c8"), wd = ramp(WOOD);
  R(g, 0, 0, w, 166, cv.b);
  for (let x = 0; x < w; x += 40) { R(g, x + 20, 14, 20, 108, ind.b); R(g, x + 20, 14, 1, 108, ind.l); R(g, x + 39, 14, 1, 108, ind.d); }
  for (let x = 0; x < w; x += 40) for (let y = 30; y < 122; y += 26) { R(g, x + 6, y, 1, 10, cv.d); }   // nếp vải
  // diềm trần: sọc chàm–kem, mép vỏ sò
  const a = ramp("#4a5aa8"), c = ramp(CREAM);
  R(g, 0, 0, w, 3, a.o);
  for (let x = 0; x < w; x += 20) { R(g, x, 3, 10, 12, a.b); R(g, x + 10, 3, 10, 12, c.b); R(g, x, 3, 10, 2, a.l); R(g, x + 10, 3, 10, 2, c.h); E(g, x + 5, 15, 5, 3.5, a.b); E(g, x + 15, 15, 5, 3.5, c.d); }
  R(g, 0, 14, w, 1, "rgba(60,40,80,.15)");
  // cột gỗ lều
  for (const x of [4, 316, w - 10]) { box(g, x, 4, 6, 162, wd); }
  // ốp chân tường: thùng gỗ sơn xanh xô thơm
  const sg = ramp(SAGE);
  R(g, 0, 122, w, 4, wd.b); R(g, 0, 122, w, 1, wd.h); R(g, 0, 125, w, 1, wd.d);
  for (let x = 0; x < w; x += 32) { box(g, x, 126, 32, 36, sg, { hi: false }); R(g, x + 2, 135, 28, 1, sg.d); R(g, x + 2, 145, 28, 1, sg.d); R(g, x + 2, 152, 28, 1, sg.l); }
  R(g, 0, 162, w, 3, wd.d); R(g, 0, 165, w, 1, wd.o);
  // sàn ván gỗ ấm
  R(g, 0, 166, w, RH - 166, "#c99468");
  for (let y = 166, k = 0; y < RH; y += 7, k++) { R(g, 0, y, w, 1, "#a8744e"); for (let x = (k * 37) % 60; x < w; x += 60) R(g, x, y + 1, 1, 6, "#a8744e"); R(g, 0, y + 1, w, 1, "#dcaa7e"); }
}
// cửa lều vén: thấy lan can và biển ngoài, rèm kem buộc dây
function flap(g) {
  R(g, 8, 20, 44, 146, "#bfe8ff"); R(g, 8, 20, 44, 40, "#d6f0ff");
  R(g, 8, 96, 44, 10, "#7cc4dc"); R(g, 8, 96, 44, 1, "#a8dcec");
  const ir = ramp("#4a5068"); R(g, 8, 120, 44, 2, ir.b); for (let x = 10; x < 52; x += 5) R(g, x, 122, 1, 20, ir.d); R(g, 8, 140, 44, 2, ir.b);
  R(g, 8, 142, 44, 24, "#e6d8c2"); for (let x = 8; x < 52; x += 10) R(g, x, 150, 9, 1, "#d6c4a8");
  at(g, 6, 16, () => put(g, 30, 150, (t) => {
    const cr = ramp(CREAM);
    for (let y = 0; y < 150; y++) { const k = y < 70 ? 1 - y / 70 * 0.65 : 0.35 + (y - 70) / 80 * 0.65, ww = Math.max(3, Math.round(28 * k)); R(t, 0, y, ww, 1, cr.b); P(t, ww - 1, y, cr.d); if (y % 12 < 1) R(t, 2, y, ww - 4, 1, cr.l); }
    R(t, 0, 66, 12, 4, ramp("#c9603a").b); R(t, 0, 66, 12, 1, ramp("#c9603a").l);
  }));
}
// đèn lồng đồng treo trần
function lantern(g, x, y) {
  R(g, x, 15, 1, y - 15, "#5a3a2a");
  at(g, x - 6, y, () => put(g, 13, 18, (t) => {
    const br = ramp(BRASS);
    R(t, 3, 0, 7, 3, br.b); R(t, 1, 3, 11, 2, br.d);
    R(t, 1, 5, 11, 10, "#ffe6a0"); R(t, 2, 6, 3, 8, "#fff6d0"); R(t, 1, 5, 1, 10, br.b); R(t, 11, 5, 1, 10, br.d); R(t, 6, 5, 1, 10, br.b);
    R(t, 0, 15, 13, 3, br.b); R(t, 0, 15, 13, 1, br.l);
  }));
}
// bảng gỗ vẽ tay treo dây, chữ chàm (k = cỡ chữ)
function woodSign(g, cx, y, lines, k = 2, col = "#3a4a8a") {
  const w = Math.max(...lines.map((s) => pixWidth(s, k))) + 18, h = lines.length * (5 * k + 3) + 10, x = Math.round(cx - w / 2);
  g.strokeStyle = "#5a3a2a"; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 8, y + 1); g.lineTo(cx, y - 10); g.lineTo(x + w - 8, y + 1); g.stroke();
  R(g, cx - 1, y - 12, 3, 3, ramp(BRASS).b);
  at(g, x, y, () => put(g, w, h, (t) => {
    const wd = ramp("#e8c79a"); box(t, 0, 0, w, h, wd); R(t, 2, 2, w - 4, 1, wd.h);
    for (let yy = 4; yy < h - 2; yy += 6) R(t, 3, yy, w - 6, 1, "rgba(160,110,60,.12)");
    lines.forEach((s, i) => pixText(t, s, Math.round((w - pixWidth(s, k)) / 2), 6 + i * (5 * k + 3), col, k));
  }, { drop: true }));
}
// giá phơi gỗ: 5 tấm vải buông dài
function dryRack(g) {
  at(g, 60, B - 132, () => put(g, 90, 132, (t) => {
    const wd = ramp(WOOD);
    box(t, 0, 4, 90, 5, wd); ball(t, 2, 6, 3, 3, wd); ball(t, 88, 6, 3, 3, wd);
    R(t, 6, 9, 4, 121, wd.b); R(t, 6, 9, 1, 121, wd.l); R(t, 80, 9, 4, 121, wd.d);
    box(t, 0, 128, 18, 4, wd); box(t, 72, 128, 18, 4, wd);
  }, { floor: [0, 90] }));
  ["indigo", "rose", "saffron", "moss", "lilac"].forEach((k, i) => { at(g, 72 + i * 14, B - 120, () => dyeCloth(g, 0, 0, 12, 64 + (i % 2) * 6, k, 0)); R(g, 74 + i * 14, B - 123, 8, 3, "#8a5a3a"); });
}
// kệ 3 tầng cuộn vải đứng
function boltShelf(g) {
  const x0 = 160, w = 68, top = B - 146, wd = ramp(WOOD);
  at(g, x0, top, () => put(g, w, 146, (t) => {
    box(t, 0, 0, w, 146, wd); R(t, 4, 4, w - 8, 136, wd.dd);
    for (const y of [46, 92, 136]) { box(t, 2, y, w - 4, 5, wd); }
  }, { floor: [0, w] }));
  [["indigo", "indigo", "lilac", "lilac"], ["rose", "rose", "rose", "lilac"], ["saffron", "saffron", "moss", "moss"]].forEach((row, r) =>
    row.forEach((k, i) => dyeBolt(g, x0 + 6 + i * 15, top + 8 + r * 46, 13, 38, k)));
}
// ghế dài + 3 thùng nhuộm gỗ (chàm, hồng điều, nghệ) + mái chèo khuấy
function tubs(g) {
  const wd = ramp(WOOD);
  at(g, 238, B - 34, () => put(g, 96, 34, (t) => { box(t, 0, 0, 96, 6, wd); R(t, 4, 6, 5, 28, wd.b); R(t, 87, 6, 5, 28, wd.d); R(t, 4, 22, 88, 3, wd.d); }, { floor: [0, 96] }));
  ["indigo", "rose", "saffron"].forEach((k, i) => {
    const x = 242 + i * 31;
    at(g, x, B - 62, () => put(g, 28, 28, (t) => {
      const tb = ramp("#9a6a44"), dy = ramp(DYES[k]);
      for (let y = 4; y < 28; y++) { const hw = 13 - Math.round((y - 4) * 0.08); R(t, 14 - hw, y, hw * 2, 1, tb.b); P(t, 14 - hw, y, tb.l); P(t, 13 + hw, y, tb.d); }
      for (const y of [9, 21]) R(t, 1, y, 26, 2, ramp("#6a5a5a").b);
      for (let x2 = 6; x2 < 24; x2 += 6) R(t, x2, 5, 1, 22, tb.d);
      E(t, 14, 4, 13, 3, tb.d); E(t, 14, 4, 11, 2, dy.b); R(t, 8, 3, 4, 1, dy.l);
      for (const [dx, len] of [[5, 5], [17, 8], [23, 4]]) R(t, dx, 5, 2, len, dy.b);   // dòng thuốc nhuộm chảy
    }));
  });
  // mái chèo khuấy dựa thùng giữa và thùng phải
  for (const [x, y] of [[268, B - 82], [302, B - 80]]) { g.save(); g.translate(x, y); g.rotate(0.35); box(g, 0, 0, 3, 30, ramp("#c98d5e")); R(g, -2, 0, 7, 6, ramp("#c98d5e").b); g.restore(); }
}
// giá vẽ ghim bản vẽ váy "PATTERN OF THE DAY"
function patternEasel(g) {
  const wd = ramp(WOOD);
  for (const [x0, x1] of [[352, 346], [390, 396]]) { g.strokeStyle = wd.o; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, B - 120); g.lineTo(x1, B); g.stroke(); g.strokeStyle = wd.b; g.lineWidth = 2; g.stroke(); }
  box(g, 368, B - 118, 4, 118, wd);
  at(g, 346, B - 128, () => put(g, 50, 66, (t) => {
    const pp = ramp("#fff6e6"); box(t, 0, 0, 50, 66, pp); R(t, 2, 2, 46, 1, pp.h);
    pixText(t, "PATTERN", 4, 4, "#8a3a4a", 1); pixText(t, "OF THE DAY", 4, 11, "#8a3a4a", 1);
    const c = "#8a7a6a", cx = 25;
    R(t, cx - 6, 22, 4, 1, c); R(t, cx + 3, 22, 4, 1, c); P(t, cx - 2, 23, c); P(t, cx + 2, 23, c); P(t, cx - 1, 24, c); P(t, cx, 24, c); P(t, cx + 1, 24, c);
    for (let y = 23; y < 31; y++) { P(t, cx - 6 + (y > 27 ? 1 : 0), y, c); P(t, cx + 6 - (y > 27 ? 1 : 0), y, c); }
    R(t, cx - 5, 31, 11, 1, c);
    for (let i = 0; i < 24; i++) { P(t, cx - 5 - Math.round(i * 0.5), 32 + i, c); P(t, cx + 5 + Math.round(i * 0.5), 32 + i, c); }
    R(t, cx - 17, 56, 35, 1, c); for (let x = cx - 15; x < cx + 16; x += 4) P(t, x, 58, "#c9a0b0");   // đường gấu chấm
    for (const [x, y] of [[cx - 3, 40], [cx + 4, 46], [cx - 8, 50]]) P(t, x, y, "#e0708f");
  }, { drop: true }));
  R(g, 349, B - 127, 3, 3, "#e0485e"); R(g, 391, B - 127, 3, 3, "#e0485e");   // ghim
}
// bàn cắt: cuộn vải trải, kéo to, thước dây, gối ghim; gầm có vải gấp + giỏ
function cutTable(g) {
  const wd = ramp(WOOD);
  at(g, 406, B - 54, () => put(g, 92, 54, (t) => {
    box(t, 0, 0, 92, 7, wd); R(t, 4, 7, 5, 47, wd.b); R(t, 83, 7, 5, 47, wd.d); box(t, 3, 38, 86, 4, wd);
  }, { floor: [0, 92] }));
  dyeStack(g, 416, B - 16, 26, ["indigo", "lilac"]); dyeStack(g, 446, B - 16, 22, ["rose"]);
  at(g, 470, B - 30, () => put(g, 18, 14, (t) => { const bk = ramp("#c9a070"); box(t, 0, 2, 18, 12, bk); for (let x = 2; x < 16; x += 4) R(t, x, 4, 2, 9, bk.d); R(t, 3, 0, 12, 2, bk.d); }));
  // cuộn vải chàm trải trên bàn
  at(g, 410, B - 70, () => put(g, 44, 16, (t) => {
    const r = ramp(DYES.indigo); E(t, 7, 8, 7, 8, r.b); E(t, 6, 7, 4, 5, r.l); E(t, 7, 8, 2, 2, "#d9b27a");
    R(t, 7, 6, 37, 10, r.b); R(t, 7, 6, 37, 2, r.l); for (let x = 12; x < 42; x += 9) { P(t, x, 10, "#e8ecff"); P(t, x - 1, 11, "#e8ecff"); P(t, x + 1, 11, "#e8ecff"); P(t, x, 12, "#e8ecff"); }
  }));
  // kéo to (đồng)
  at(g, 458, B - 64, () => put(g, 18, 10, (t) => { const br = ramp(BRASS); E(t, 3, 3, 3, 2.5, br.b); E(t, 3, 7, 3, 2.5, br.b); E(t, 3, 3, 1.5, 1, "#fff6ea"); E(t, 3, 7, 1.5, 1, "#fff6ea"); R(t, 6, 4, 11, 1, "#c8c8d8"); R(t, 6, 6, 11, 1, "#a8a8b8"); }));
  // thước dây cuộn + gối ghim
  at(g, 476, B - 62, () => put(g, 10, 8, (t) => { E(t, 5, 4, 5, 4, "#ffd86b"); E(t, 5, 4, 2, 2, "#e8a830"); R(t, 5, 6, 5, 2, "#ffd86b"); }));
  at(g, 486, B - 66, () => put(g, 12, 12, (t) => { const pk = ramp("#e9a9b8"); ball(t, 6, 7, 5, 4, pk); R(t, 2, 10, 8, 2, ramp(WOOD).b); for (const [x, y, c] of [[4, 2, "#e0485e"], [7, 1, "#4a5aa8"], [9, 3, "#ffd86b"]]) { R(t, x, y, 1, 3, "#c8c8d8"); P(t, x, y, c); } }));
}
// quầy gỗ (lớp front): sổ mẫu vải mở, hộp tiền thiếc, hũ cúc gỗ
function counter(g) {
  const wd = ramp("#9a6444");
  at(g, 508, B - 56, () => put(g, 128, 56, (t) => {
    box(t, 0, 0, 128, 7, ramp(WOOD)); box(t, 2, 7, 124, 49, wd);
    for (const x of [8, 48, 88]) inset(t, x, 14, 32, 34, ramp("#8a5a3c"));
    for (const x of [24, 64, 104]) R(t, x - 2, 30, 4, 2, ramp(BRASS).b);
  }, { floor: [0, 128] }));
  // sổ mẫu vải mở: hai trang ô màu
  at(g, 514, B - 70, () => put(g, 34, 14, (t) => {
    const pp = ramp("#fff6e6"); R(t, 0, 2, 16, 12, pp.b); R(t, 18, 2, 16, 12, pp.b); R(t, 16, 2, 2, 12, pp.d); R(t, 0, 12, 34, 2, ramp("#8a3a4a").b);
    const cs = [DYES.indigo, DYES.rose, DYES.saffron, DYES.moss, DYES.lilac, "#c9603a", "#7ab8c8", "#e9a9b8"];
    cs.forEach((c, i) => R(t, (i < 4 ? 2 : 20) + (i % 2) * 6, 3 + ((i % 4) >> 1) * 4, 5, 3, c));
  }));
  // hộp tiền thiếc
  at(g, 556, B - 68, () => put(g, 18, 12, (t) => { const tn = ramp("#8a6a4a"); box(t, 0, 2, 18, 10, tn); R(t, 0, 2, 18, 3, tn.l); R(t, 7, 6, 4, 3, ramp(BRASS).b); }));
  // hũ cúc gỗ
  at(g, 590, B - 72, () => put(g, 14, 16, (t) => { R(t, 1, 3, 12, 13, "#dff0f4"); R(t, 0, 0, 14, 3, ramp(BRASS).b); for (const [x, y, c] of [[3, 7, "#c98d5e"], [7, 9, "#8a5a3a"], [4, 12, "#b07a50"], [9, 13, "#c98d5e"], [8, 5, "#a8704a"]]) R(t, x, y, 3, 2, c); R(t, 2, 4, 1, 8, "#ffffff"); }));
}
// lớp tĩnh: { back, front }
export function drawWrenRoom() {
  const back = document.createElement("canvas"); back.width = WRW; back.height = RH;
  const g = back.getContext("2d");
  tent(g, WRW);
  flap(g);
  for (const x of [150, 470]) lantern(g, x, 30);
  woodSign(g, 318, 38, ["WREN'S DYE HOUSE"], 2);
  woodSign(g, 608, 30, ["WHEN IT'S", "GONE, IT'S", "GONE"], 1, "#5a3a4a");
  dryRack(g);
  boltShelf(g);
  tubs(g);
  patternEasel(g);
  cutTable(g);
  const front = document.createElement("canvas"); front.width = WRW; front.height = RH;
  counter(front.getContext("2d"));
  return { back, front };
}
// đèn lồng sáng khi trời tối (vẽ sau người)
export const WR_LAMPS = [150, 470];
