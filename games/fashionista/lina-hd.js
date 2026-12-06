// Lina bản lớn: thân, mặt, và thứ tự mặc đồ theo lớp. Đồ nằm ở do/, danh sách ô ở kho.js.
// look = { skin, eye, hair:{id,color}, top, bottom, dress, socks, shoes, hat, headband, clip, bow, tie,
//          earrings, necklace, bracelet, glasses, bag, other, back }  mỗi ô là {id, colors:[...]} hoặc null.
//          expr (không bắt buộc): biểu cảm, tên trong bieu-cam.js ("happy") hoặc {eyes, mouth, brows, extras}. Không có thì mặt mặc định.
//          tuck (không bắt buộc): false = áo mặc ngoài quần váy; không ghi hoặc true = áo nào đóng thùng được thì đóng thùng.
// Có dress thì bỏ quần/váy; dress không có overTop thì bỏ cả áo. Thứ tự lớp quần áo: xem layerOf.
import { W, H, mask, ellipse, poly, stroke, flipX, union, canvas, paint, castShadow, dot, render, XF, ramp } from "./hd.js";
import { ARM, HAND, LEG, legPart, sym, torsoMask } from "./dang.js";
import { SLOT, item } from "./kho.js";
import { drawFace } from "./bieu-cam.js";
export { SLOTS, SLOT, GROUPS, CATALOG } from "./kho.js";

// ---------- thân, mặt ----------
function body(cv, skin) {
  const ids = {};
  ids.legs = paint(cv, legPart(5, 3.2), skin, { kind: "skin", R: 3, group: "legs" });
  const arm = stroke(mask(), ARM[0], ARM[1], ARM[2], 3.6, 2.8);
  paint(cv, arm, skin, { kind: "skin", R: 2.5, group: "armL" });
  paint(cv, flipX(arm), skin, { kind: "skin", R: 2.5, group: "armR" });
  paint(cv, torsoMask(78, -0.5), skin, { kind: "skin", R: 6, group: "skin", soft: true });
  ids.neck = paint(cv, poly(mask(), [[33, 40], [39, 40], [39, 52], [33, 52]]), skin, { kind: "skin", R: 2, group: "skin", bias: -0.1 });
  const head = sym(poly(ellipse(mask(), 36, 28, 16.6, 16), [[19.8, 30], [36, 30], [36, 46], [31, 45.6], [25, 42.8], [20.8, 37]]));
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

const cols = (it, sel) => (it.colors || []).map((d, i) => (sel && sel.colors && sel.colors[i]) || d);

function drawRaw(look) {
  const lk = { ...DEFAULT_LOOK, ...look };
  EXPR = lk.expr || null;
  TUCK = lk.tuck !== false;
  const cv = canvas();
  const hair = item("hair", lk.hair.id) || item("hair", "long"), hc = lk.hair.color;
  const ctx = { hair, hairColor: hc, hairMask: null, skin: lk.skin };
  const worn = (k) => { const s = lk[k]; const it = s && item(k, s.id); return it ? [it, cols(it, s)] : null; };
  const wear = (k) => { const w = worn(k); if (w) w[0].draw(cv, w[1], ctx); };
  // 1. lớp sau lưng: phần sau của áo choàng, cánh, túi đeo lưng, khăn voan...
  for (const k of ["back", "bag", "hat", "other"]) { const w = worn(k); if (w && w[0].back) w[0].back(cv, w[1], ctx); }
  // 2. tóc sau, người, quần áo
  hair.back(cv, hc);
  const ids = body(cv, lk.skin);
  // quần áo xếp theo lớp của từng món (xem layerOf), không theo thứ tự ô cố định
  const dr = worn("dress");
  const on = ["socks", "shoes"];
  if (dr) on.push("dress"); else on.push("bottom", "skirt");
  if (!dr || dr[0].overTop) on.push("top");
  // áo đóng thùng vẽ dưới quần váy, nhưng phần tay áo (chỗ áo phủ lên cánh tay) được đặt lại lên trên quần váy
  let sleeve = null;
  const putSleeve = () => { if (sleeve) for (const [i, o, t, f] of sleeve) { cv.owner[i] = o; cv.tone[i] = t; if (f) cv.fixed.set(i, f); else cv.fixed.delete(i); } sleeve = null; };
  on.map((k, n) => [k, worn(k), n]).filter((e) => e[1]).map(([k, w, n]) => [layerOf(k, w[0]), n, w, k])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach(([L, , w, k]) => {
      if (L >= LAYER.top) putSleeve();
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
  // 3. đeo ngoài áo
  wear("necklace"); wear("other"); wear("back"); wear("bag");
  castShadow(cv, ids.head, { dx: 0, dy: 2 });
  hands(cv, lk.skin);
  for (const k of ["bag", "other"]) { const w = worn(k); if (w && w[0].onHand) w[0].onHand(cv, w[1], ctx); }   // găng tay, quạt cầm tay
  wear("bracelet");
  // 4. mặt, kính (mái tóc che lên gọng)
  face(cv, lk.eye, lk.skin, hc);
  const gl = worn("glasses"), glTop = gl && gl[0].overHair;                 // kính bảo hộ đội trán: vẽ sau tóc mái
  if (gl && !glTop) wear("glasses");
  const hIds = [];
  hair.front(cv, hc, hIds);
  for (const id of hIds) castShadow(cv, id, { dx: 1, dy: 2, onto: [ids.head] });
  hairShine(cv, hIds);
  ctx.hairMask = union(...cv.pieces.filter((p) => p.group === "hair").map((p) => p.m));
  // 5. đồ trên tóc, mũ sau cùng; khuyên tai đè lên lọn mai
  if (worn("tie")) wear("tie");
  else if (hair.deco) hair.deco(cv);
  else if (hair.tiesOnTop) for (const [x, y] of hair.ties) paint(cv, ellipse(mask(), x, y, 2, 2), hc, { R: 1.5, bias: -0.35, group: "tieH" });
  wear("headband"); if (glTop) wear("glasses"); wear("clip"); wear("bow"); wear("hat"); wear("earrings");
  for (const k of ["other", "bag"]) { const w = worn(k); if (w && w[0].afterHair) w[0].afterHair(cv, w[1], ctx); }   // cán ô cầm trước tóc
  return render(cv);
}
export { W, H };

// ---------- đi bộ (thêm 06/12, theo tờ tham khảo tham-khao/dang/a-di-bo.png) ----------
// Lina vẫn nhìn thẳng (514 món vẽ từ phía trước). look.walk = 0..3 là khung đi bộ:
// 0 bước chân phải (bên phải màn hình), 1 chụm chân, 2 bước chân trái, 3 chụm chân. look.dir = 1 (sang phải) / -1.
// Chân: dời phần dưới gối qua XF (đồ nào ở chân cũng tự theo). Tay: đổi ARM/HAND. Vì nhiều món dựng một bên rồi soi gương,
// khung bước chân vẽ hai lần (mỗi lần đối xứng), ghép nửa trái lần thứ nhất với nửa phải lần thứ hai.
// Không có look.walk thì vẽ y như cũ (Lumis Café, Your Idol mượn drawLina vẫn đúng).
const ARM0 = ARM.map((p) => p.slice()), HAND0 = HAND.slice();
let STEP = { lift: 3.5, out: 2.2 };                                    // điểm ảnh màn hình: nhấc bàn chân lên, đưa ra ngoài
function setArm(kind) {                                                    // kind: "out" đánh ra ngoài, "in" khép vào, null thả lỏng
  const d = kind === "out" ? [[0, 0], [-1, -0.6], [-2.6, -2.2], [-2.6, -2.2]] : kind === "in" ? [[0, 0], [0.6, 0], [1.4, -0.8], [1.4, -0.8]] : [[0, 0], [0, 0], [0, 0], [0, 0]];
  for (let i = 0; i < 3; i++) { ARM[i][0] = ARM0[i][0] + d[i][0]; ARM[i][1] = ARM0[i][1] + d[i][1]; }
  HAND[0] = HAND0[0] + d[3][0]; HAND[1] = HAND0[1] + d[3][1];
}
// nhấc chân: dời phần dưới gối của cả hai chân (đối xứng, vì nhiều món dựng một bên rồi soi gương); drawLina chỉ giữ nửa cần nhấc
function withLegs(on, fn) {
  if (!on) return fn();
  const base = { inv: XF.inv, fwd: XF.fwd };
  const Yk = base.fwd(LEG[1][0], LEG[1][1])[1], Ya = base.fwd(LEG[2][0], LEG[2][1])[1], L = Ya - Yk, { lift, out } = STEP;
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
export function drawLina(look = DEFAULT_LOOK) {
  const f = look && look.walk;
  if (f == null || f === false) { FACE_DX = 0; return drawRaw(look); }
  const fr = ((f | 0) % 4 + 4) % 4, step = fr === 0 ? 1 : fr === 2 ? -1 : 0;
  FACE_DX = look.dir === -1 ? -0.9 : look.dir === 1 ? 0.9 : 0;
  try {
    if (!step) { setArm(null); return drawRaw(look); }
    // váy dài quá gối: không tách khe giữa hai chân (váy sẽ thành ống quần), chỉ nhấc nhẹ gấu váy bên bước
    const lk = { ...DEFAULT_LOOK, ...look }, knee = XF.fwd(36, LEG[1][1] + 8)[1];
    const long = ["skirt", "dress"].some((k) => { const it = lk[k] && item(k, lk[k].id); return it && extent(k, it)[1] > knee; });
    STEP = long ? { lift: 2.2, out: 0 } : { lift: 3.5, out: 2.2 };
    // bên bước chân: chân nhấc, tay đánh ra ngoài; bên kia: chân đứng, tay khép vào (như tờ tham khảo)
    const half = (side) => { setArm(side === step ? "out" : "in"); return withLegs(side === step, () => drawRaw(look)); };
    const a = half(-1), b = half(1);
    for (let y = 0; y < H; y++) for (let x = 36; x < W; x++) { const i = (y * W + x) * 4; a[i] = b[i]; a[i + 1] = b[i + 1]; a[i + 2] = b[i + 2]; a[i + 3] = b[i + 3]; }
    return a;
  } finally { setArm(null); FACE_DX = 0; }
}

// biến đổi tỉ lệ: kH = độ to của đầu, kBy = độ dài thân, kBx = độ bè thân. Chân luôn chạm y=140.
// Mẫu 05/12: chibi hẳn (1.38, 0.78, 1.06), nửa chibi (1.17, 0.9, 0.98), dáng gốc (1, 1, 1). Clair chọn nửa chibi.
export function setStyle(kH, kBy, kBx) {
  const chin = 140 - 93.5 * kBy, kx = (y) => (y < 44 ? kH : y > 54 ? kBx : kH + (kBx - kH) * ((y - 44) / 10));
  XF.fwd = (x, y) => { const Y = y < 46.5 ? chin - (46.5 - y) * kH : chin + (y - 46.5) * kBy; return [36 + (x - 36) * kx(y), Y]; };
  XF.inv = (X, Y) => { const y = Y < chin ? 46.5 - (chin - Y) / kH : 46.5 + (Y - chin) / kBy; return [36 + (X - 36) / kx(y), y]; };
}
setStyle(1.17, 0.9, 0.98);
