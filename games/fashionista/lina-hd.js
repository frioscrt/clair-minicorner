// Lina bản lớn: thân, mặt, và thứ tự mặc đồ theo lớp. Đồ nằm ở do/, danh sách ô ở kho.js.
// look = { skin, eye, hair:{id,color}, top, bottom, dress, socks, shoes, hat, headband, clip, bow, tie,
//          earrings, necklace, bracelet, glasses, bag, other, back }  mỗi ô là {id, colors:[...]} hoặc null.
// Có dress thì bỏ quần/váy; dress không có overTop thì bỏ cả áo.
import { W, H, mask, ellipse, poly, stroke, flipX, union, canvas, paint, castShadow, dot, render } from "./hd.js";
import { ARM, HAND, legPart, sym, torsoMask } from "./dang.js";
import { SLOT, item } from "./kho.js";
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
function hairShine(cv, ids) {
  for (let x = 24; x <= 49; x++) {
    const y = Math.round(15 + ((x - 36.5) / 12) ** 2 * 4);
    if ((x + 1) % 5 === 0) continue;
    for (const yy of [y, y + 1]) { const i = yy * W + x; if (ids.includes(cv.owner[i]) && cv.tone[i] > 1) cv.tone[i] = yy === y ? 5 : 4; }
  }
}

// ---------- look ----------
export const SKINS = ["#ffe1cf", "#f6cdb2", "#e3ad88", "#b97e5a", "#8a5a3c"];
export const DEFAULT_LOOK = {
  skin: "#ffe1cf", eye: "#4f8fd8", hair: { id: "long", color: "#b9805a" },
  top: { id: "sailor" }, bottom: { id: "pleated" }, dress: null, socks: { id: "knee" }, shoes: { id: "boots" },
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
  for (const k in l) if (SLOT[k] && l[k] && !item(k, l[k].id)) l[k] = SLOT[k].need ? DEFAULT_LOOK[k] : null;   // món không còn trong kho
  return l;
}

const cols = (it, sel) => (it.colors || []).map((d, i) => (sel && sel.colors && sel.colors[i]) || d);

export function drawLina(look = DEFAULT_LOOK) {
  const lk = { ...DEFAULT_LOOK, ...look };
  const cv = canvas();
  const hair = item("hair", lk.hair.id) || item("hair", "long"), hc = lk.hair.color;
  const ctx = { hair, hairColor: hc, hairMask: null };
  const worn = (k) => { const s = lk[k]; const it = s && item(k, s.id); return it ? [it, cols(it, s)] : null; };
  const wear = (k) => { const w = worn(k); if (w) w[0].draw(cv, w[1], ctx); };
  // 1. lớp sau lưng: phần sau của áo choàng, cánh, túi đeo lưng, khăn voan...
  for (const k of ["back", "bag", "hat", "other"]) { const w = worn(k); if (w && w[0].back) w[0].back(cv, w[1], ctx); }
  // 2. tóc sau, người, quần áo
  hair.back(cv, hc);
  const ids = body(cv, lk.skin);
  wear("socks");
  const dr = worn("dress");
  if (dr) { if (!dr[0].overTop) dr[0].draw(cv, dr[1], ctx); } else wear("bottom");
  wear("shoes");
  if (!dr || dr[0].overTop) wear("top");
  if (dr && dr[0].overTop) dr[0].draw(cv, dr[1], ctx);
  // 3. đeo ngoài áo
  wear("necklace"); wear("other"); wear("back"); wear("bag");
  castShadow(cv, ids.head, { dx: 0, dy: 2 });
  hands(cv, lk.skin);
  wear("bracelet");
  // 4. mặt, kính (mái tóc che lên gọng)
  face(cv, lk.eye, lk.skin, hc);
  wear("glasses");
  const hIds = [];
  hair.front(cv, hc, hIds);
  for (const id of hIds) castShadow(cv, id, { dx: 1, dy: 2, onto: [ids.head] });
  hairShine(cv, hIds);
  ctx.hairMask = union(...cv.pieces.filter((p) => p.group === "hair").map((p) => p.m));
  // 5. đồ trên tóc, mũ sau cùng; khuyên tai đè lên lọn mai
  if (worn("tie")) wear("tie");
  else if (hair.tiesOnTop) for (const [x, y] of hair.ties) paint(cv, ellipse(mask(), x, y, 2, 2), hc, { R: 1.5, bias: -0.35, group: "tieH" });
  wear("headband"); wear("clip"); wear("bow"); wear("hat"); wear("earrings");
  return render(cv);
}
export { W, H };
