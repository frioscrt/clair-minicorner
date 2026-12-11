// Lina bản lớn: thân, mặt, và thứ tự mặc đồ theo lớp. Đồ nằm ở do/, danh sách ô ở kho.js.
// look = { skin, eye, hair:{id,color}, top, bottom, dress, socks, shoes, hat, headband, clip, bow, tie,
//          earrings, necklace, bracelet, glasses, bag, other, back }  mỗi ô là {id, colors:[...]} hoặc null.
//          expr (không bắt buộc): biểu cảm, tên trong bieu-cam.js ("happy") hoặc {eyes, mouth, brows, extras}. Không có thì mặt mặc định.
//          tuck (không bắt buộc): false = áo mặc ngoài quần váy; không ghi hoặc true = áo nào đóng thùng được thì đóng thùng.
// Có dress thì bỏ quần/váy; dress không có overTop thì bỏ cả áo. Thứ tự lớp quần áo: xem layerOf.
import { W, H, mask, ellipse, poly, stroke, flipX, union, canvas, paint, repaint, castShadow, dot, render, XF, ramp } from "./hd.js";
import { ARM, ARM_BEND, HAND, HANDS, LEG, legPart, sym, torsoMask } from "./dang.js";
import { SLOT, item } from "./kho.js";
import { drawFace, maleExpr } from "./bieu-cam.js";
import { hairNpc } from "./do/toc.js";
import { hatNpc } from "./do/dau.js";
import { necklaceNpc } from "./do/phu-kien.js";
// đồ chỉ NPC mới có (tóc nam, mũ quay ngược, máy ảnh…): không có trong kho nên người chơi không thấy, không mua được
const NPC_ITEMS = { hair: hairNpc, hat: hatNpc, necklace: necklaceNpc };
export { SLOTS, SLOT, GROUPS, CATALOG } from "./kho.js";

// ---------- thân, mặt ----------
function body(cv, skin) {
  const ids = {};
  ids.legs = paint(cv, legPart(5, 3.2), skin, { kind: "skin", R: 3, group: "legs" });
  // 11/12: tay thon hơn (cũ 3.6 → 2.8), vẽ sau thân để có nét viền tách tay khỏi người như tờ B
  // bend: ARM[1] là khuỷu thật (tay đi qua đúng điểm đó, gập rõ như chống hông); không có thì ARM[1] là điểm kéo cong như cũ
  const ctl = SIDE.bend ? [0, 1].map((k) => 2 * ARM[1][k] - (ARM[0][k] + ARM[2][k]) / 2) : ARM[1];
  const arm = stroke(mask(), ARM[0], ctl, ARM[2], 2.9, 2.3);
  paint(cv, torsoMask(78, -0.5), skin, { kind: "skin", R: 6, group: "skin", soft: true });
  paint(cv, arm, skin, { kind: "skin", R: 2.5, group: "armL" });
  paint(cv, flipX(arm), skin, { kind: "skin", R: 2.5, group: "armR" });
  ids.neck = paint(cv, poly(mask(), [[33, 40], [39, 40], [39, 52], [33, 52]]), skin, { kind: "skin", R: 2, group: "skin", bias: -0.1 });
  const head = sym(poly(ellipse(mask(), 36, 28, 16.6, 16), [[19.8, 30], [36, 30], [36, 46], [31, 45.6], [25, 42.8], [20.8, 37]]));
  ids.head = paint(cv, head, skin, { kind: "skin", R: 14, soft: true, group: "skin" });
  castShadow(cv, ids.head, { dx: 0, dy: 3, onto: [ids.neck] });
  return ids;
}
function hands(cv, skin) {
  if (SIDE.hand === "none") return;                                         // tay giấu sau lưng
  const [hx, hy] = HAND, rest = !SIDE.arm && !SIDE.shape;                    // tay buông thường: bàn tay thon, nhỏ hơn chút (11/12)
  const h = ellipse(mask(), hx, hy, rest ? 2.6 : 3.3, rest ? 3.4 : 3.8), fs = [];
  const finger = (pts, r0, r1) => fs.push(stroke(mask(), pts[0], pts[1], pts[2], r0, r1));
  if (SIDE.shape === "open") {                                              // xoè tay vẫy: bốn ngón tách nhau và ngón cái
    for (const dx of [-2.5, -0.85, 0.85, 2.5]) finger([[hx + dx * 0.8, hy - 1.5], [hx + dx * 1.05, hy - 4.5], [hx + dx * 1.3, hy - 7.4 + Math.abs(dx) * 0.5]], 0.95, 0.8);
    finger([[hx + 2.4, hy + 0.8], [hx + 4.4, hy - 0.4], [hx + 5.4, hy - 2.2]], 0.95, 0.8);
  } else if (SIDE.shape === "v") {                                          // chữ V: nắm tay, hai ngón dài giơ lên toả ra
    finger([[hx - 1.1, hy - 1.6], [hx - 2.3, hy - 5.4], [hx - 3.9, hy - 9.2]], 1.1, 0.95);
    finger([[hx + 1.1, hy - 1.6], [hx + 2, hy - 5.4], [hx + 3.1, hy - 9.4]], 1.1, 0.95);
  } else if (SIDE.shape === "point") {                                      // ngón trỏ chạm cằm (biểu cảm Thinking): nắm tay, một ngón chéo lên về giữa mặt
    finger([[hx + 0.6, hy - 1.8], [hx + 1.8, hy - 3.6], [hx + 3.2, hy - 4.8]], 1, 0.85);
  }
  paint(cv, h, skin, { kind: "skin", R: 2, group: "handL" });
  paint(cv, flipX(h), skin, { kind: "skin", R: 2, group: "handR" });
  for (const f of fs) { paint(cv, f, skin, { kind: "skin", R: 1.5, group: "fingL" }); paint(cv, flipX(f), skin, { kind: "skin", R: 1.5, group: "fingR" }); }
}
const EYE = [
  "....LLLL.", "..LLLLLLL", ".LLUUUUUL", "LLWUUUUUL", "..WUDDDUB", "..WDDDDDB",
  "..WCCCCCB", "..WCCCCCB", "...SSSSC.", "...SSSS..", "....BBB..",
];
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return k <= 1 ? c.map((v) => Math.round(v * k)) : c.map((v) => Math.round(v + (255 - v) * (k - 1)));
}
let EXPR = null, FACE_DX = 0;   // FACE_DX: dời mắt mũi miệng sang ngang khi đi (ngó về hướng đi)
                                  // biểu cảm đang vẽ (look.expr), xem bieu-cam.js
function face(cv, eye, skin, hair) {
  if (EXPR) return drawFace(cv, { eye, skin, hair }, EXPR);
  // mặt kiểu reference: mắt bầu dục cao, cách xa nhau, nằm thấp; viền nâu mềm; má hồng; miệng nhỏ
  const ec = shade(eye, 1), U = shade(eye, 0.45), D = shade(eye, 0.3), S = shade(eye, 1.5), L = shade(eye, 1.75), B = shade(eye, 0.6);
  const lash = [74, 44, 40], brow = shade(hair, 0.6);
  const each = (x0, y0, x1, y1, fn) => {
    const [X0, Y0] = XF.fwd(x0, y0), [X1, Y1] = XF.fwd(x1, y1);
    for (let y = Math.floor(Y0); y <= Math.ceil(Y1); y++) for (let x = Math.floor(Math.min(X0, X1)); x <= Math.ceil(Math.max(X0, X1)); x++) {
      const [sx, sy] = XF.inv(x + 0.5, y + 0.5); const c = fn(sx, sy); if (c) dot(cv, x, y, c[0], c[1] ?? 1);
    }
  };
  const RX = 3.3, RY = 4.4, EY = 34.6, fx = FACE_DX;
  for (const [ex, side] of [[27.4 + fx, -1], [44.6 + fx, 1]]) {
    each(ex - 6, EY - 7, ex + 6, EY + 6, (sx, sy) => {
      const u = (sx - ex) / RX, v = (sy - EY) / RY, r = u * u + v * v, uo = u * side;
      if (v < -0.45 && r >= 0.85 && r <= 1.75 && uo > -1.15) return [lash];                     // mi trên dày
      if (uo > 0.75 && uo < 1.45 && v > -0.95 && v < -0.35 && r <= 2) return [lash];              // đuôi mi
      if (r > 1) return null;
      const h1 = (uo + 0.32) ** 2 + (v + 0.32) ** 2, h2 = (uo - 0.38) ** 2 + (v - 0.45) ** 2;
      if (h1 < 0.11) return [[255, 255, 255]];
      if (h2 < 0.035) return [[255, 255, 255]];
      if (r > 0.72 && v > -0.4) return [B];
      if (v < -0.3) return [U];
      if (Math.abs(u) < 0.42 && v < 0.3) return [D];
      if (v > 0.55) return [L];
      if (v > 0.2) return [S];
      return [ec];
    });
    each(ex - 4, EY - 9, ex + 4, EY - 6, (sx, sy) => {                                            // lông mày mảnh
      const by = EY - 7.6 + Math.abs(sx - ex - side * 0.6) * 0.18;
      return Math.abs(sy - by) < 0.42 && Math.abs(sx - ex) < 2.6 ? [brow] : null;
    });
    each(ex + side * 3 - 4, 38, ex + side * 3 + 4, 42, (sx, sy) => {                              // má hồng
      const cx = ex + side * 2.6, d = ((sx - cx) / 2.9) ** 2 + ((sy - 40.4) / 1.3) ** 2;
      return d < 1 ? [[255, 130, 140], 0.42 - d * 0.22] : null;
    });
  }
  each(35 + fx, 39, 38 + fx, 40.5, (sx, sy) => (Math.abs(sx - 36.4 - fx) < 0.5 && Math.abs(sy - 39.7) < 0.5 ? [shade(skin, 0.82)] : null));
  each(34 + fx, 41.5, 38 + fx, 44, (sx, sy) => {                                                  // miệng nhỏ
    const d = ((sx - 36 - fx) / 1.25) ** 2 + ((sy - 42.7) / 0.7) ** 2;
    return d < 1 ? [sy > 42.9 ? [236, 140, 146] : [176, 86, 96]] : null;
  });
}
function hairShine(cv, ids) {
  for (let x = 24; x <= 49; x++) {
    if ((x + 1) % 5 === 0) continue;
    const [X, Y] = XF.fwd(x + 0.5, 15.5 + ((x - 36.5) / 12) ** 2 * 4), y = Math.floor(Y), xx = Math.floor(X);
    for (const yy of [y, y + 1]) for (const xs of [xx, xx + 1]) { const i = yy * W + xs; if (ids.includes(cv.owner[i]) && cv.tone[i] > 1) cv.tone[i] = yy === y ? 5 : 4; }
  }
}

// ---------- look ----------
export const SKINS = ["#ffe1cf", "#f6cdb2", "#e3ad88", "#b97e5a", "#8a5a3c"];
export const DEFAULT_LOOK = {
  skin: "#ffe1cf", eye: "#4f8fd8", hair: { id: "long", color: "#b9805a" },
  top: { id: "sailor" }, bottom: null, skirt: { id: "pleated" }, dress: null, socks: { id: "knee" }, shoes: { id: "boots" },
  hat: null, headband: { id: "plain" }, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null,
};
// look lưu từ bản cũ (một ô "acc" chung, tất "none", màu dây buộc nằm trong tóc) đổi sang ô mới
const OLD_ACC = { headband: ["headband", "plain"], bow: ["bow", "big"], beret: ["hat", "beret"] };
export function migrateLook(old) {
  const l = { ...JSON.parse(JSON.stringify(DEFAULT_LOOK)), ...(old || {}) };
  if ("acc" in l) {
    for (const k of ["headband", "bow", "hat"]) if (!old[k]) l[k] = null;
    const m = l.acc && OLD_ACC[l.acc.id];
    if (m) l[m[0]] = { id: m[1], colors: l.acc.colors };
    delete l.acc;
  }
  if (l.hair && l.hair.color2) {
    if (l.hair.id === "twintail" && !l.tie) l.tie = { id: "plain", colors: [l.hair.color2] };
    delete l.hair.color2;
  }
  // trước Phiên 5 quần và chân váy chung ô "bottom": chân váy chuyển sang ô "skirt"
  if (old && !("skirt" in old)) { l.skirt = null; if (l.bottom && item("skirt", l.bottom.id)) { l.skirt = l.bottom; l.bottom = null; } }
  for (const k in l) if (SLOT[k] && l[k] && !item(k, l[k].id)) l[k] = SLOT[k].need ? DEFAULT_LOOK[k] : null;   // món không còn trong kho
  if (l.bottom && l.skirt) l.bottom = null;
  if (!l.dress && !l.bottom && !l.skirt) l.skirt = { id: "pleated" };
  return l;
}

// ---------- lớp quần áo ----------
// Số nhỏ mặc trước (nằm trong), số lớn mặc sau (nằm ngoài). Món nào cần khác thì ghi layer: số trong món.
// 10 tất · 15 boot cổ cao (tự nhận) · 18 áo đóng thùng (món có tuck: true, khi look.tuck không phải false) · 20 quần, chân váy, váy liền · 30 giày
// · 35 quần/váy dài chạm giày (tự nhận) · 40 áo mặc ngoài (khoác, áo dài, oversize) · 50 yếm, quần yếm
// Clair chốt 05/12: yếm (món overTop) luôn nằm ngoài cùng, kể cả ngoài áo khoác; quần dài luôn phủ lên boot.
// Clair muốn 05/12: áo đóng thùng, quần váy phủ lên gấu áo. Tay áo vẫn nằm ngoài quần váy (xem drawLina).
export const LAYER = { socks: 10, boot: 15, tuck: 18, bottom: 20, skirt: 20, dress: 20, shoes: 30, long: 35, top: 40, overTop: 50 };
const FEET = 118;                                  // toạ độ gốc: giày thấp, boot cổ ngắn có cổ thấp hơn y118; boot cổ cao vượt lên trên
const longMemo = new Map();
// vẽ thử món một mình, lấy hàng điểm ảnh thấp nhất / cao nhất có màu
function extent(k, it) {
  const key = k + "/" + it.name + "@" + XF.fwd(36, FEET)[1];
  if (!longMemo.has(key)) {
    const cv = canvas(); it.draw(cv, it.colors || [], { hair: null, hairColor: "#000", hairMask: null, skin: "#ffe1cf" });
    let low = 0, high = H; for (let i = 0; i < W * H; i++) if (cv.owner[i] >= 0 || cv.fixed.has(i)) { const y = Math.floor(i / W); low = Math.max(low, y); high = Math.min(high, y); }
    longMemo.set(key, [high, low]);
  }
  return longMemo.get(key);
}
// quần/váy dài chạm tới giày thì phủ lên giày; boot có cổ cao hơn FEET thì nằm dưới mọi quần váy
const reachesFeet = (k, it) => extent(k, it)[1] >= XF.fwd(36, FEET)[1];
const tallBoot = (it) => extent("shoes", it)[0] < XF.fwd(36, FEET)[1];
let TUCK = true;                                   // look.tuck: nút "Tuck in" (mặc định bật; false = mọi áo mặc ngoài)
export function layerOf(k, it) {
  if (it.layer != null) return it.layer;
  if (k === "top" && it.tuck && TUCK) return LAYER.tuck;
  if (k === "dress" && it.overTop) return LAYER.overTop;
  if (k === "shoes" && tallBoot(it)) return LAYER.boot;
  if ((k === "bottom" || k === "skirt" || k === "dress") && reachesFeet(k, it)) return LAYER.long;
  return LAYER[k] ?? 45;
}

// sel.p: cái này là bản song song của set Limited (bảng màu ALT của set, nhuộm đồ PR 4)
const cols = (it, sel) => { const c = (it.colors || []).map((d, i) => (sel && sel.colors && sel.colors[i]) || d); if (sel && sel.p) c.alt = true; return c; };

// màu tóc khi vẽ: tóc Limited có màu riêng của set (hairColor), còn lại là màu tóc của Lina (nhuộm ở Lumi Curl)
// bản song song (lk.hair.p) dùng hairAlt của set
export const hairHex = (it, lk) => (it && it.hairColor && ((lk.hair && lk.hair.p && it.hairAlt) || it.hairColor)) || lk.hair.color;
// vẽ riêng một món (không người), cùng khung W×H với Lina: icon món trong máy gacha. Tóc lấy màu tóc của look.
export function drawItem(slot, id, look = DEFAULT_LOOK) {
  const lk = { ...DEFAULT_LOOK, ...look }, it = item(slot, id); if (!it) return null;
  const hair = item("hair", lk.hair.id) || item("hair", "long"), hc = hairHex(hair, lk);
  const ctx = { hair, hairColor: hc, hairMask: null, skin: lk.skin }, cv = canvas();
  const c = cols(it, lk[slot] && lk[slot].id === id ? lk[slot] : null);
  EXPR = null; TUCK = true;
  if (slot === "hair") { const h2 = hairHex(it, lk); it.back(cv, h2); it.front(cv, h2, [], { skin: lk.skin, ex: null }); if (it.deco) it.deco(cv, !!(lk.hair && lk.hair.p)); }
  else {
    if (it.back) it.back(cv, c, ctx);
    if (it.overHairBack) it.overHairBack(cv, c, ctx);
    if (it.draw) it.draw(cv, c, ctx);
    for (const f of ["onHand", "afterHair"]) if (it[f]) it[f](cv, c, ctx);
  }
  return render(cv);
}
function drawRaw(look) {
  const lk = { ...DEFAULT_LOOK, ...look };
  EXPR = lk.build === "m" ? maleExpr(lk.expr, lk.marks) : lk.expr || null;   // marks: dấu trên mặt NPC nam (băng cá nhân của Kai)
  TUCK = lk.tuck !== false;
  const cv = canvas();
  const hair = item("hair", lk.hair.id) || hairNpc[lk.hair.id] || item("hair", "long"), hc = hairHex(hair, lk);   // hairNpc: tóc nam chỉ cho NPC, không có trong kho
  const ctx = { hair, hairColor: hc, hairMask: null, skin: lk.skin };
  const worn = (k) => { const s = lk[k]; const it = s && (item(k, s.id) || NPC_ITEMS[k]?.[s.id]); return it ? [it, cols(it, s)] : null; };
  const wear = (k) => { const w = worn(k); if (w) w[0].draw(cv, w[1], ctx); };
  // 1. lớp sau lưng: phần sau của áo choàng, cánh, túi đeo lưng, khăn voan...
  for (const k of ["back", "bag", "hat", "other"]) { const w = worn(k); if (w && w[0].back) w[0].back(cv, w[1], ctx); }
  // 2. tóc sau, người, quần áo
  hair.back(cv, hc);
  { const w = worn("back"); if (w && w[0].overHairBack) w[0].overHairBack(cv, w[1], ctx); }   // cánh to đè lên tóc sau (bím dài), vẫn nằm sau người
  const ids = body(cv, lk.skin);
  // quần áo xếp theo lớp của từng món (xem layerOf), không theo thứ tự ô cố định
  const dr = worn("dress");
  const on = ["socks", "shoes"];
  if (dr) on.push("dress"); else on.push("bottom", "skirt");
  if (!dr || dr[0].overTop) on.push("top");
  // áo đóng thùng vẽ dưới quần váy, nhưng phần tay áo (chỗ áo phủ lên cánh tay) được đặt lại lên trên quần váy
  let sleeve = null;
  const putSleeve = () => { if (sleeve) for (const [i, o, t, f] of sleeve) { cv.owner[i] = o; cv.tone[i] = t; if (f) cv.fixed.set(i, f); else cv.fixed.delete(i); } sleeve = null; };
  const lower = new Set();                                                   // mảnh của quần, chân váy, váy liền
  on.map((k, n) => [k, worn(k), n]).filter((e) => e[1]).map(([k, w, n]) => [layerOf(k, w[0]), n, w, k])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach(([L, , w, k]) => {
      if (L >= LAYER.top) putSleeve();
      if (k === "bottom" || k === "skirt" || k === "dress") { const n0 = cv.pieces.length; w[0].draw(cv, w[1], ctx); for (let id = n0; id < cv.pieces.length; id++) lower.add(id); return; }
      if (k === "top" && L < LAYER.bottom) {
        const before = cv.owner.slice(), n0 = cv.pieces.length;
        w[0].draw(cv, w[1], ctx);
        sleeve = [];
        for (let i = 0; i < before.length; i++) {
          const b = before[i], o = cv.owner[i];
          if (b >= 0 && o >= n0 && /^arm[LR]$/.test(cv.pieces[b].group)) sleeve.push([i, o, cv.tone[i], cv.fixed.get(i)]);
        }
      } else w[0].draw(cv, w[1], ctx);
    });
  putSleeve();
  armsOver(cv, lower);
  // 3. đeo ngoài áo
  wear("necklace"); wear("other"); wear("back"); wear("bag");
  castShadow(cv, ids.head, { dx: 0, dy: 2 });
  hands(cv, lk.skin);
  for (const k of ["bag", "other"]) { const w = worn(k); if (w && w[0].onHand) w[0].onHand(cv, w[1], ctx); }   // găng tay, quạt cầm tay
  if (SIDE.hand !== "none") wear("bracelet");   // 11/12 (vòng tay Gala): tay sau lưng thì vòng tay không lơ lửng trước bụng
  // 4. mặt, kính (mái tóc che lên gọng)
  face(cv, lk.eye, lk.skin, hc);
  const gl = worn("glasses"), glTop = gl && gl[0].overHair;                 // kính bảo hộ đội trán: vẽ sau tóc mái
  if (gl && !glTop) wear("glasses");
  const hIds = [];
  hair.front(cv, hc, hIds, { skin: lk.skin, ex: EXPR });
  for (const id of hIds) castShadow(cv, id, { dx: 1, dy: 2, onto: [ids.head] });
  if (!hair.noShine) hairShine(cv, hIds);                                   // tóc chấm điểm ảnh (noShine) đã có sẵn bóng lóa
  ctx.hairMask = union(...cv.pieces.filter((p) => p.group === "hair").map((p) => p.m));
  // 5. đồ trên tóc, mũ sau cùng; khuyên tai đè lên lọn mai
  if (worn("tie")) wear("tie");
  else if (hair.deco) hair.deco(cv, !!(lk.hair && lk.hair.p));
  else if (hair.tiesOnTop) for (const [x, y] of hair.ties) paint(cv, ellipse(mask(), x, y, 2, 2), hc, { R: 1.5, bias: -0.35, group: "tieH" });
  wear("headband"); if (glTop) wear("glasses"); wear("clip"); wear("bow"); wear("hat"); wear("earrings");
  for (const k of ["other", "bag"]) { const w = worn(k); if (w && w[0].afterHair) w[0].afterHair(cv, w[1], ctx); }   // cán ô cầm trước tóc
  if (SIDE.front) {                                                         // tạo dáng: tay vẽ lại lên trên cùng
    // 11/12 (găng Starry Holly): găng tay (mitL/mitR) vẽ lại theo, không thì bàn tay nắm vẽ lại đè mất găng; vòng tay (set Gala) cũng vậy
    const arm = /^(arm|sl|cuff|hand|fing|mit)[LR]$|^sleeve$|^bracelet$/, friends = new Set(cv.pieces.filter((p) => arm.test(p.group)).map((p) => p.group));
    cv.pieces.forEach((p, id) => { if (arm.test(p.group)) repaint(cv, id, friends); });
  }
  return render(cv);
}
export { W, H };
// 11/12 dáng búp bê: tay khép sát hông nên hay đè lên quần váy. Tay (trần hoặc tay áo) vẽ lại lên trên mảnh quần, chân váy, váy liền,
// nhưng vẫn nằm dưới thân áo, áo khoác (chỉ đổi những điểm đang thuộc quần váy hoặc thuộc chính tay).
const ARMISH = /^(arm|sl|cuff)[LR]$|^sleeve$/;
function armsOver(cv, lower) {
  if (!lower.size) return;
  // tay áo của chính váy liền (cùng món với thân váy) đã nằm đúng chỗ: không vẽ lại, cũng không để tay trần đè lên
  const ids = []; cv.pieces.forEach((p, id) => { if (ARMISH.test(p.group) && !lower.has(id)) ids.push(id); });
  if (!ids.length) return;
  const arm = new Set(ids), owner = cv.owner.slice(), tone = cv.tone.slice(), fixed = new Map(cv.fixed);
  const friends = new Set(ids.map((id) => cv.pieces[id].group));
  for (const id of ids) repaint(cv, id, friends);
  for (let i = 0; i < owner.length; i++) {
    const o = owner[i];
    // trên eo (y < 70) thân váy liền vẫn che tay như thân áo, kẻo tay trần lòi ra ở vai, nách (11/12)
    if (o >= 0 && ((lower.has(o) && !ARMISH.test(cv.pieces[o].group) && XF.inv(i % W, (i / W) | 0)[1] >= 70) || arm.has(o))) continue;
    cv.owner[i] = o; cv.tone[i] = tone[i]; if (fixed.has(i)) cv.fixed.set(i, fixed.get(i)); else cv.fixed.delete(i);
  }
}

// ---------- đi bộ (thêm 06/12, theo tờ tham khảo tham-khao/dang/a-di-bo.png) ----------
// Lina vẫn nhìn thẳng (514 món vẽ từ phía trước). look.walk = 0..3 là khung đi bộ:
// 0 bước chân phải (bên phải màn hình), 1 chụm chân, 2 bước chân trái, 3 chụm chân. look.dir = 1 (sang phải) / -1.
// Chân: dời phần dưới gối qua XF (đồ nào ở chân cũng tự theo). Tay: đổi ARM/HAND. Vì nhiều món dựng một bên rồi soi gương,
// khung bước chân vẽ hai lần (mỗi lần đối xứng), ghép nửa trái lần thứ nhất với nửa phải lần thứ hai.
// Không có look.walk thì vẽ y như cũ (Lumis Café, Your Idol mượn drawLina vẫn đúng).
const ARM0 = ARM.map((p) => p.slice()), HAND0 = HAND.slice();
const add = (p, d) => [p[0] + d[0], p[1] + d[1]];
// Mỗi bên người (toạ độ gốc của bên trái màn hình; bên phải tự soi gương) có thể đặt:
//   arm: [vai, khuỷu, cổ tay] · hand: [x, y] hoặc "none" (giấu tay ra sau lưng) · shape: "fist" | "open" | "v"
//   front: tay, tay áo, bàn tay vẽ lại lên trên cùng (đè tóc, mặt, thân áo) · lift/out: nhấc chân dưới gối (điểm ảnh màn hình)
const SWING = {
  out: { arm: [ARM0[0], add(ARM0[1], [-1, -0.6]), add(ARM0[2], [-2.6, -2.2])], hand: add(HAND0, [-2.6, -2.2]) },
  in: { arm: [ARM0[0], add(ARM0[1], [0.6, 0]), add(ARM0[2], [1.4, -0.8])], hand: add(HAND0, [1.4, -0.8]) },
};
// chạy (07/12): tay co khuỷu, một bên đánh lên trước ngực, một bên đánh ra sau (di-bo.js gọi look.run = true)
const RUN = {
  up: { arm: [ARM0[0], [21.2, 65], [26.5, 61]], hand: [27.6, 58.6], front: true },
  down: { arm: [ARM0[0], [20.6, 67], [22.4, 76.5]], hand: [22.8, 79.6] },
  mid: { arm: [ARM0[0], [21, 66], [24.6, 69]], hand: [25.6, 70.6], front: true },
};
// ---------- 6 pose chụp ảnh (thêm 06/12, theo tờ tham-khao/dang/b-pose.png) ----------
// L, R = bên trái, bên phải màn hình. expr = biểu cảm đi kèm (look.expr ghi đè được).
export const POSES = {
  hip: { name: "Hand on Hip", vi: "Chống hông", expr: "smile",
    // 12/12 Clair chọn A: khuỷu chĩa ra ngoài, bàn tay đặt ở mép eo, không vắt ngang bụng (cũ: arm [[28,54],[19.6,63.5],[27.6,70.5]], hand [29.2,71])
    L: { arm: [[28, 54], [17.5, 63], [23.5, 70]], hand: [25, 70.7], bend: true, front: true }, R: {} },
  peace: { name: "Peace Sign", vi: "Chữ V", expr: "wink",
    L: { arm: [[28, 54], [18, 53.5], [19.2, 40.6]], hand: [19.6, 37], shape: "v", front: true }, R: {} },
  wave: { name: "Wave", vi: "Vẫy tay", expr: "laugh",
    L: { arm: [[28, 54], [20, 47], [17.5, 37.5]], hand: [17, 33.5], shape: "open", front: true }, R: {} },
  behind: { name: "Hands Behind", vi: "Tay sau lưng", expr: { eyes: "normal", mouth: "small", brows: "worried", extras: ["blush"] },
    L: { arm: [[28, 54], [25.2, 66], [28.5, 74]], hand: "none" }, R: { arm: [[28, 54], [25.2, 66], [28.5, 74]], hand: "none", lift: 2.5, out: -0.8 } },
  cheek: { name: "Cheek Hands", vi: "Ôm má", expr: { eyes: "wide", mouth: "ooh", brows: "up", extras: ["blush"] },
    L: { arm: [[28, 54], [24.2, 64], [25.8, 48]], hand: [26.4, 43.6], front: true }, R: "L" },
  heel: { name: "Heel Pop", vi: "Nhấc gót", expr: "laugh",
    L: { arm: [[28, 54], [24.6, 66], [31.4, 62.5]], hand: [33.4, 61.6], front: true },
    R: { arm: [[28, 54], [24.6, 66], [31.4, 62.5]], hand: [33.4, 61.6], front: true, lift: 9, out: 1.2 } },
};
// dáng riêng cho cảnh phim (không hiện trong danh sách pose chụp ảnh). 08/12 cảnh mở đầu Chapter 2: Margaret cầm tách trà trước ngực.
export const SCENE_POSES = {
  teacup: { expr: "smile", L: POSES.heel.L, R: "L" },
};
// ---------- tay theo biểu cảm (10/12, Clair chốt B 09/12: vẽ bằng code, dáng theo bảng cũ tham-khao/bieu-cam.png) ----------
// Chỉ khi Lina đứng yên và không tạo dáng (look.pose / đi / cầm quạt thì tay theo dáng đó). look.hands === false: không đưa tay.
export const EXPR_HANDS = {
  thinking: { L: { arm: [[28, 54], [22, 62], [29, 50]], hand: [30.2, 47.4], shape: "point", front: true }, R: {} },        // ngón trỏ chạm cằm
  touched: { L: { arm: [[28, 54], [25, 64], [31, 52]], hand: [32.2, 49], front: true }, R: "L" },                           // nắm hai tay dưới cằm
  bored: { L: { arm: [[28, 54], [24, 64], [25.6, 50]], hand: [26, 46], front: true }, R: "L" },                             // chống cằm hai tay
  sick: { L: { arm: [[28, 54], [23, 63], [31, 48]], hand: [32.4, 44], front: true }, R: {} },                               // che miệng
  sleepy: { L: {}, R: { arm: [[28, 54], [23, 63], [31, 48]], hand: [32.4, 44], front: true } },                             // che miệng ngáp (tay bên kia)
};
EXPR_HANDS.adorable = EXPR_HANDS.touched;
EXPR_HANDS.embarrassed = EXPR_HANDS.touched;
let SIDE = {};                                                             // bên đang vẽ (drawRaw đọc shape, front, hand "none")
const handOf = (sp = {}) => { const arm = sp.arm || ARM0; return Array.isArray(sp.hand) ? sp.hand : sp.arm ? arm[2].map((v, i) => v + (HAND0[i] - ARM0[2][i])) : HAND0; };
function setSide(sp = {}) {
  SIDE = sp; ARM_BEND.on = !!sp.bend;
  const arm = sp.arm || ARM0, hand = handOf(sp);
  for (let i = 0; i < 3; i++) { ARM[i][0] = arm[i][0]; ARM[i][1] = arm[i][1]; }
  HAND[0] = hand[0]; HAND[1] = hand[1];
}
// nhấc chân: dời phần dưới gối của cả hai chân (đối xứng, vì nhiều món dựng một bên rồi soi gương); drawLina chỉ giữ nửa cần nhấc
function withLegs(lift, out, fn) {
  if (!lift && !out) return fn();
  const base = { inv: XF.inv, fwd: XF.fwd };
  const Yk = base.fwd(LEG[1][0], LEG[1][1])[1], Ya = base.fwd(LEG[2][0], LEG[2][1])[1], L = Ya - Yk;
  const tOf = (Y0) => Math.max(0, Math.min(1, (Y0 - Yk) / L)), sg = (X) => (X < 36 ? -1 : 1);
  XF.fwd = (x, y) => { const [X, Y] = base.fwd(x, y); if (Y <= Yk) return [X, Y]; const t = tOf(Y); return [X + out * t * sg(X), Y - lift * t]; };
  XF.inv = (X, Y) => {
    if (Y <= Yk) return base.inv(X, Y);
    const Y0 = Y >= Ya - lift ? Y + lift : Yk + (Y - Yk) / (1 - lift / L), t = tOf(Y0);
    const X0 = X - out * t * sg(X);
    return sg(X0) === sg(X) ? base.inv(X0, Y0) : [-99, -99];       // khe giữa hai chân mở ra: để trống
  };
  try { return fn(); } finally { XF.inv = base.inv; XF.fwd = base.fwd; }
}
export const longSkirt = (lk) => { const knee = XF.fwd(36, LEG[1][1] + 8)[1]; return ["skirt", "dress"].some((k) => { const it = lk[k] && item(k, lk[k].id); return it && extent(k, it)[1] > knee; }); };
// Lina vẫn nhìn thẳng (514 món vẽ từ phía trước).
// look.walk = 0..3 là khung đi bộ (thêm 06/12, theo tham-khao/dang/a-di-bo.png): 0 bước chân phải màn hình, 1 chụm, 2 bước chân trái, 3 chụm;
//   look.dir = 1 (sang phải) / -1: mắt mũi miệng ngó về hướng đi.
// look.pose = tên trong POSES.
// Vì nhiều món dựng một bên rồi soi gương, hai bên khác dáng thì vẽ hai lần (mỗi lần đối xứng), ghép nửa trái lần đầu với nửa phải lần sau.
// Không có walk/pose thì vẽ y như cũ (Lumis Café, Your Idol mượn drawLina vẫn đúng).
export function drawLina(look = DEFAULT_LOOK) {
  const fig = figureOf(look);
  if (!fig) return drawLinaFig(look);
  const base = { fwd: XF.fwd, inv: XF.inv };
  Object.assign(XF, { fwd: fig.fwd, inv: fig.inv });
  try { return drawLinaFig(look); } finally { Object.assign(XF, base); }
}
// áo / váy liền có tay áo dài tới cổ tay không: vẽ thử món đó (tay buông) với hai màu da, chỗ cẳng tay sát cổ tay mà màu không đổi là tay áo che.
// Tự đo nên món mới vẽ thêm không cần ghi gì; nhớ theo mã món.
const LONG = new Map();
function longSleeves(look) {
  const lk = { ...DEFAULT_LOOK, ...look };
  const k = lk.dress && item("dress", lk.dress.id) ? "dress" : "top", s = lk[k];
  if (!s || !item(k, s.id) || (k === "top" && lk.dress)) return false;
  // 11/12: váy yếm mặc ngoài áo (overTop, yếm Candy) không có tay áo: xét tay áo của áo bên trong
  if (k === "dress" && item("dress", s.id).overTop && lk.top && item("top", lk.top.id) && longSleeves({ ...look, dress: null })) return true;
  const key = k + ":" + s.id;
  if (!LONG.has(key)) {
    const probe = (skin) => drawRaw({ ...DEFAULT_LOOK, top: null, skirt: null, bottom: null, dress: null, socks: null, shoes: null, headband: null, [k]: { id: s.id }, skin, expr: null });
    const a = probe("#ff00ff"), b = probe("#00ff00");
    // điểm trên cẳng tay (đường cong vai-khuỷu-cổ tay, khúc giữa khuỷu và cổ tay; tay áo set hay có cổ tay áo riêng ở sát cổ tay), cả hai bên
    let skinSeen = 0, n = 0;
    for (const t of [0.7, 0.8]) {
      const u = 1 - t, x = u * u * ARM[0][0] + 2 * u * t * ARM[1][0] + t * t * ARM[2][0], y = u * u * ARM[0][1] + 2 * u * t * ARM[1][1] + t * t * ARM[2][1];
      for (const xx of [x, 72 - x]) {
        const [X, Y] = XF.fwd(xx, y), i = ((Y | 0) * W + (X | 0)) * 4; n++;
        if (a[i] !== b[i] || a[i + 1] !== b[i + 1]) skinSeen++;
      }
    }
    LONG.set(key, skinSeen === 0);
  }
  return LONG.get(key);
}
function drawLinaFig(look) {
  const f = look && look.walk;
  // món cầm tay có dáng riêng (08/12, quạt set Lunar Blossom): đứng yên thì tay bên phải màn hình co lên cầm món
  const held = look && look.other && item("other", look.other.id), hold = held && held.hold;
  const still = f == null || f === false, XH = look && still && !hold && look.hands !== false && typeof look.expr === "string" ? EXPR_HANDS[look.expr] : null;
  let P = look && (POSES[look.pose] || SCENE_POSES[look.pose] || XH);
  // 11/12 Clair chốt: váy tay áo rộng (wideSleeve) không giơ tay lên (tay áo rộng không theo được, trông như lột một bên): đứng tay buông, giữ biểu cảm
  const up = (sp) => sp && sp.arm && sp.arm[2][1] < 70, dr = look && look.dress && item("dress", look.dress.id);
  // 12/12 Clair chọn A: đồ có tay áo dài (áo, váy liền) cũng vậy: tay áo vẽ cho tay buông, giơ lên thì vỡ như rách
  // 11/12 Clair chọn: áo tay loe rộng (bellSleeve, áo khoác Lunar) gập tay nào cũng vỡ (chống hông ra mảng rối) -> dáng nào đổi tay cũng đứng tay buông, giữ biểu cảm
  const tp = look && !look.dress && look.top && item("top", look.top.id), moved = (sp) => sp && sp.arm;
  // 11/12 (đầm nhung Starry Holly): váy liền có tay áo dài liền tà áo choàng, không tách được tay áo -> cũng cờ bellSleeve
  if (P && ((tp && tp.bellSleeve) || (dr && dr.bellSleeve)) && (moved(P.L) || moved(P.R === "L" ? P.L : P.R))) { if (!look.expr && P.expr) look = { ...look, expr: P.expr }; look = { ...look, hands: false }; P = null; }
  if (P && ((dr && dr.wideSleeve) || longSleeves(look)) && (up(P.L) || up(P.R === "L" ? P.L : P.R))) { if (!look.expr && P.expr) look = { ...look, expr: P.expr }; look = { ...look, hands: false }; P = null; }
  if ((f == null || f === false) && !P && !hold) { FACE_DX = 0; return drawRaw(look); }
  const lk = { ...DEFAULT_LOOK, ...look };
  let Ls = {}, Rs = {}, lo = { ...look };
  if (P) {
    Ls = P.L; Rs = P.R === "L" ? P.L : P.R;
    if (hold) Rs = { ...Rs, ...hold, front: false };   // 11/12: tay đang cầm món (quạt Lunar) giữ dáng cầm ở mọi dáng chụp, khỏi đưa món lên che mặt
    if (!look.expr) lo.expr = P.expr;
    if (longSkirt(lk)) for (const k of ["L", "R"]) { const s0 = k === "L" ? Ls : Rs; if (s0.lift) { const s1 = { ...s0, lift: Math.min(s0.lift, 3), out: 0 }; if (k === "L") Ls = s1; else Rs = s1; } }
    // 08/12 cảnh mở đầu Chapter 4: dáng tay cảnh phim + bước chân đi bộ (Fubuki ôm hai ly cà phê đi vội)
    if (f != null && f !== false) {
      const fr = ((f | 0) % 4 + 4) % 4, step = fr === 0 ? 1 : fr === 2 ? -1 : 0, leg = longSkirt(lk) ? { lift: 2.2, out: 0 } : { lift: 3.5, out: 2.2 };
      FACE_DX = (look.dir === -1 ? -1 : look.dir === 1 ? 1 : 0) * (look.faceDx ?? 0.9);
      if (step === -1) Ls = { ...Ls, ...leg }; else if (step === 1) Rs = { ...Rs, ...leg };
    }
  } else if (f == null || f === false) {
    Rs = hold;
  } else {
    const fr = ((f | 0) % 4 + 4) % 4, step = fr === 0 ? 1 : fr === 2 ? -1 : 0;
    FACE_DX = (look.dir === -1 ? -1 : look.dir === 1 ? 1 : 0) * (look.faceDx ?? 0.9);   // faceDx: di-bo.js cho mặt ngó mạnh hơn
    if (look.run) {
      // chạy: chân nhấc cao, tay co đánh mạnh; khung chụm chân thì hai tay co giữa chừng
      const leg = longSkirt(lk) ? { lift: 3, out: 0 } : { lift: 7, out: 1.5 };
      if (step) { const st = { ...RUN.down, ...leg }, other = RUN.up; Ls = step === -1 ? st : other; Rs = step === 1 ? st : other; }
      else Ls = Rs = RUN.mid;
    } else if (step) {
      // bên bước chân: chân nhấc, tay đánh ra ngoài; bên kia: chân đứng, tay khép vào (như tờ tham khảo).
      // váy dài quá gối: không tách khe giữa hai chân (váy sẽ thành ống quần), chỉ nhấc nhẹ gấu váy
      const leg = longSkirt(lk) ? { lift: 2.2, out: 0 } : { lift: 3.5, out: 2.2 };
      const st = { ...SWING.out, ...leg }, other = SWING.in;
      Ls = step === -1 ? st : other; Rs = step === 1 ? st : other;
    }
  }
  const half = (sp) => { setSide(sp); return withLegs(sp.lift || 0, sp.out || 0, () => drawRaw(lo)); };
  // đồ cầm tay vẽ theo đúng tay bên mình ở cả hai lượt vẽ (trước đó lượt vẽ nửa trái lấy tay trái soi gương cho món tay phải: quạt nhảy lên má khi ôm má)
  HANDS.L = handOf(Ls); HANDS.R = handOf(Rs);
  try {
    const a = half(Ls);
    if (Rs === Ls) return a;
    const b = half(Rs);
    for (let y = 0; y < H; y++) for (let x = 36; x < W; x++) { const i = (y * W + x) * 4; a[i] = b[i]; a[i + 1] = b[i + 1]; a[i + 2] = b[i + 2]; a[i + 3] = b[i + 3]; }
    return a;
  } finally { setSide({}); FACE_DX = 0; HANDS.L = HANDS.R = null; }
}

// biến đổi tỉ lệ: kH = độ to của đầu, kBy = độ dài thân, kBx = độ bè thân. Chân luôn chạm y=140.
// Mẫu 05/12: chibi hẳn (1.38, 0.78, 1.06), nửa chibi (1.17, 0.9, 0.98), dáng gốc (1, 1, 1). Clair chọn nửa chibi.
// kx(y) = độ bè theo hàng (toạ độ gốc), mặc định: đầu kH, từ cổ xuống chuyển dần sang kBx.
// kT = độ dài thân (cằm tới hông y=80 toạ độ gốc), kL = độ dài chân (hông tới chân); chân luôn chạm y=140.
// bulge(y) (11/12, dáng búp bê): trong vòng BODY_R quanh trục giữa (thân, hông, đùi) phình ra bulge lần; phần ngoài (tay, mép váy xoè)
// chỉ dời ra theo, không phình, để tay và cổ tay áo giữ cỡ cũ.
const BODY_R = 10;
function styleOf(kH, kT, kx, kL = kT, bulge = () => 1) {
  const HIP = 80, chin = 140 - (HIP - 46.5) * kT - (140 - HIP) * kL, hipY = chin + (HIP - 46.5) * kT;
  const fy = (y) => (y < 46.5 ? chin - (46.5 - y) * kH : y < HIP ? chin + (y - 46.5) * kT : hipY + (y - HIP) * kL);
  const iy = (Y) => (Y < chin ? 46.5 - (chin - Y) / kH : Y < hipY ? 46.5 + (Y - chin) / kT : HIP + (Y - hipY) / kL);
  const memo = new Array(W * H);
  const invRaw = (X, Y) => { const y = iy(Y), k = kx(y), c = bulge(y), D = Math.abs(X - 36), E = BODY_R * k; return [36 + Math.sign(X - 36) * (D < E * c ? D / c : D - E * (c - 1)) / k, y]; };
  return {
    chin,
    fwd: (x, y) => { const k = kx(y), c = bulge(y), d = Math.abs(x - 36) * k, E = BODY_R * k; return [36 + Math.sign(x - 36) * (d < E ? d * c : d + E * (c - 1)), fy(y)]; },
    inv: (X, Y) => {
      // 11/12 (chống lag): gần như mọi lần gọi là tâm một điểm ảnh (x + 0.5, y + 0.5), nên nhớ sẵn kết quả từng điểm; kết quả y hệt tính lại
      const xi = X - 0.5, yi = Y - 0.5;
      if (xi >= 0 && xi < W && yi >= 0 && yi < H && xi === (xi | 0) && yi === (yi | 0)) { const j = yi * W + xi; return memo[j] || (memo[j] = invRaw(X, Y)); }
      return invRaw(X, Y);
    },
  };
}
// 11/12 dáng búp bê nhẹ (Clair chọn cột C rồi đổi sang B vì hông C to quá; tờ thiet-ke/dang-lina-chinh/to-chinh-dang.jpg): eo giữ, hông và đùi nở ra, bắp chân đầy hơn.
// CURVE = [hàng y toạ độ gốc, hệ số phình của thân]; giữa hai mốc nội suy thẳng. Đồ vẽ qua XF (cả đồ điểm ảnh) tự theo.
const CURVE = [[54, 1], [60, 1], [67, 1.03], [76, 1.1], [84, 1.14], [94, 1.11], [106, 1.07], [124, 1.05], [140, 1.02]];
const curve = (y) => { if (y <= CURVE[0][0]) return 1; for (let k = 1; k < CURVE.length; k++) { const [y1, v1] = CURVE[k], [y0, v0] = CURVE[k - 1]; if (y <= y1) return v0 + (v1 - v0) * ((y - y0) / (y1 - y0)); } return CURVE[CURVE.length - 1][1]; };
const femX = (kH, kBx) => (y) => (y < 44 ? kH : y > 54 ? kBx : kH + (kBx - kH) * ((y - 44) / 10));
export function setStyle(kH, kBy, kBx) { const { fwd, inv } = styleOf(kH, kBy, femX(kH, kBx), kBy, curve); Object.assign(XF, { fwd, inv }); }
setStyle(1.17, 0.9, 0.98);

// ---------- dáng NPC (08/12, Clair duyệt): chiều cao + dáng nam ----------
// look.tall: "lo" thấp hơn Lina · "hi" cao hơn · "top" cao nhất (Kai) · không ghi = bằng Lina. Chỉ kéo dài/rút thân, đầu giữ nguyên cỡ, chân vẫn chạm y=140.
// look.build: "m" = dáng nam: vai rộng, eo thẳng, ngực phẳng, mặt nam (mắt nhỏ không mi cong, mày dày, không má hồng).
// Quần áo vẽ qua XF nên tự vừa dáng mới, không phải vẽ lại món nào. Lina không bao giờ có hai trường này.
export const TALL = { lo: 0.81, hi: 0.97, top: 1.0 };
const KBY = 0.9;
const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
const maleX = (kH, S, L) => (y) => (y < 44 ? kH : y < 52 ? lerp(kH, S, (y - 44) / 8) : y < 66 ? S : y < 80 ? lerp(S, L, (y - 66) / 14) : L);   // tờ 53: vai rộng, eo thẳng, tay chân dày
// dáng nam (tờ 53): thân dài hơn một chút, chân ngắn và dày, nên tổng chiều cao thấp hơn mức tall một ít
const FIGS = new Map();   // 11/12 (chống lag): mỗi dáng NPC dựng một lần, giữ luôn bảng nhớ điểm ảnh của nó
const figureOf = (look) => {
  const kBy = TALL[look && look.tall] || KBY, m = look && look.build === "m";
  if (kBy === KBY && !m) return null;
  const key = kBy + "|" + m;
  if (!FIGS.has(key)) FIGS.set(key, m ? styleOf(1.17, kBy * 1.06, maleX(1.17, 1.08, 1.28), kBy * 0.84) : styleOf(1.17, kBy, femX(1.17, 0.98), kBy, curve));
  return FIGS.get(key);
};
// chỗ đỉnh đầu dời đi bao nhiêu hàng so với Lina (âm = cao hơn): để cắt khung mặt, vẽ đồ chồng (tạp dề, râu) đúng chỗ
export const headDy = (look) => { const f = figureOf(look); return f ? Math.round(f.chin - (140 - 93.5 * KBY)) : 0; };
// đổi hàng y trên hình Lina sang hàng tương ứng trên hình NPC cao/thấp (từ cổ trở xuống): để đồ vẽ chồng (tạp dề…) theo đúng thân
export function rowFor(look) {
  const k = TALL[look && look.tall] || KBY, c0 = 140 - 93.5 * KBY, c1 = 140 - 93.5 * k;
  return (y) => Math.round(c1 + (y - c0) * (k / KBY));
}
