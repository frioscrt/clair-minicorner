// Đợt 3 phiên 3.3: vào trong tiệm. Lumi Boutique (phố chính) và Lumi Home (Maple Lane) thành phòng nhìn ngang
// như phòng may: Lina đi lại, chạm giá thì đi tới lục, lục xong hiện món trên giá để mặc thử, bỏ vào giỏ, trả tiền ở quầy.
// Clair chốt 06/12:
//   - Lục giá tốn VÀI GIÂY THẬT (DIG_MS), đồng hồ game vẫn chạy trong lúc lục (tốn bao nhiêu phút game cũng được),
//     cho cảm giác thế giới mở. (Thay cho "30 phút giờ game" của kế hoạch 4A.)
//   - Lumi Boutique chỉ bán quần áo, váy, túi, khăn, trang sức, kính (9A). Giày, tất: tiệm giày; tóc, đồ cài tóc: salon (3.3b).
//   - Kệ mở dần theo cấp: cấp 1 có 8 món, mỗi cấp thêm 2; rất hiếm chỉ có từ cấp 3 và nằm trong tủ kính đồ hiếm
//     (cấp 1–2 tủ phủ khăn hồng, có ổ khoá).
//   - Lục lần đầu mỗi giá mỗi ngày: vài follower. Thỉnh thoảng có một món giảm giá dưới đáy giá.
// Phần trên là phép tính (kiểm bằng máy ở song/kiem-gio.mjs); phần dưới là vẽ phòng bằng canvas theo thiet-ke/luat-ve-chung.md.
import { RH, B, DX } from "./phong.js";
import { PRICE, styleFor, isLimited } from "./cua-hang.js";
import { pixText, pixWidth } from "./pho.js";
import { SLOTS as FSLOTS, drawFurniture } from "./noi-that.js";
import { R, P, E, ramp, box, inset, ball, heart, glass, put } from "./ve.js";

// ================= phép tính =================
export const DIG_MS = 3000;                 // lục một giá: 3 giây thật
export const DIG_FANS = 5;                  // lục lần đầu mỗi giá mỗi ngày
export const DISC_CHANCE = 0.35, DISC_OFF = 0.3;   // ~1/3 số giá mỗi ngày có 1 món giảm 30%
export const BOUTIQUE_SLOTS = ["top", "bottom", "skirt", "dress", "bag", "other", "back", "earrings", "necklace", "bracelet", "glasses"];
export const RACKS = [
  { id: "tops", slots: ["top"] },
  { id: "bottoms", slots: ["bottom", "skirt"] },
  { id: "dresses", slots: ["dress"] },
  { id: "acc", slots: ["bag", "other", "back", "earrings", "necklace", "bracelet", "glasses"] },
  { id: "rare", slots: [], lv: 3 },        // tủ kính đồ rất hiếm, mở từ cấp 3
];
export const RARE_LV = 3;
const lvOk = (lv) => Math.max(1, Math.min(6, Math.floor(+lv || 1)));
export const shelfSize = (lv) => 8 + 2 * (lvOk(lv) - 1);
export const superCount = (lv) => lvOk(lv) >= 5 ? 2 : lvOk(lv) >= RARE_LV ? 1 : 0;
export const rareCount = (lv) => 1 + Math.floor(lvOk(lv) / 2);
export const sellsHere = (c) => !!c && BOUTIQUE_SLOTS.includes(c.slot) && !isLimited(c);
// món nằm ở giá nào: rất hiếm vào tủ kính, còn lại theo ô
export const rackOf = (c) => !c ? null : c.rarity === "super" ? "rare" : (RACKS.find((r) => r.slots.includes(c.slot)) || RACKS[3]).id;

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle(list, r) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// kệ của ngày `day` ở cấp `lv`: { style, lv, codes }. Style theo ngày như cũ (cua-hang.js).
// Món thường chia đều cho 4 giá (áo · quần/chân váy · váy liền · phụ kiện) để giá nào cũng có đồ.
export function boutiqueStock(day, catalog, lv = 1) {
  const L = lvOk(lv), r = rng(day * 7919 + 101), style = styleFor(day), sell = catalog.filter(sellsHere);
  const inStyle = shuffle(sell.filter((c) => (c.styles || []).includes(style)), r), rest = shuffle(sell, r);
  const out = [], N = shelfSize(L);
  const take = (pool, ok) => { const c = pool.find((x) => ok(x) && !out.includes(x.code)); if (c) out.push(c.code); return !!c; };
  // chỉ 5 món rất hiếm bán ở tiệm quần áo: style hôm nay không có thì tủ đồ hiếm lấy món rất hiếm style khác
  for (let i = 0; i < superCount(L); i++) take(inStyle, (x) => x.rarity === "super") || take(rest, (x) => x.rarity === "super") || take(inStyle, (x) => x.rarity === "rare");
  for (let i = 0; i < rareCount(L); i++) take(inStyle, (x) => x.rarity === "rare") || take(rest, (x) => x.rarity === "rare");
  const groups = RACKS.slice(0, 4);
  for (let k = 0, miss = 0; out.length < N && miss < 4; k++) {
    const g = groups[k % 4], ok = (x) => x.rarity === "common" && g.slots.includes(x.slot);
    if (take(inStyle, ok) || take(rest, ok)) miss = 0; else miss++;
  }
  while (out.length < N && take(inStyle, (x) => x.rarity !== "super"));
  while (out.length < N && take(rest, (x) => x.rarity === "common"));
  const rank = { common: 0, rare: 1, super: 2 }, rar = Object.fromEntries(catalog.map((c) => [c.code, c.rarity]));
  return { style, lv: L, codes: out.sort((a, b) => (rank[rar[a]] ?? 0) - (rank[rar[b]] ?? 0)) };
}

// kệ hôm nay: dùng kệ đã lưu nếu cùng ngày và cùng cấp (lên cấp giữa ngày thì xếp lại kệ to hơn, vẫn giữ các giá đã lục)
export function boutiqueToday(day, saved, catalog, lv = 1) {
  const L = lvOk(lv), ok = new Set(catalog.filter(sellsHere).map((c) => c.code));
  const dug = saved && saved.day === day && Array.isArray(saved.dug) ? saved.dug.filter((k) => RACKS.some((r) => r.id === k)) : [];
  if (saved && saved.day === day && saved.lv === L && Array.isArray(saved.codes) && saved.codes.length && saved.codes.every((c) => ok.has(c)))
    return { day, style: saved.style, lv: L, codes: saved.codes.slice(), dug };
  return { day, ...boutiqueStock(day, catalog, L), dug };
}

// món trên một giá
export const rackItems = (shelf, rack, catalog) => shelf.codes.map((c) => catalog.find((x) => x.code === c)).filter((c) => c && rackOf(c) === rack);
// món giảm giá dưới đáy giá (cố định theo ngày + giá): mã món hoặc null. Không giảm món rất hiếm.
export function discountOn(shelf, rack, catalog) {
  const i = RACKS.findIndex((r) => r.id === rack); if (i < 0 || rack === "rare") return null;
  const r = rng(shelf.day * 3571 + i * 97 + 13);
  if (r() >= DISC_CHANCE) return null;
  const list = rackItems(shelf, rack, catalog);
  return list.length ? list[Math.floor(r() * list.length)].code : null;
}
// giá một món ở tiệm hôm nay (đã tính giảm giá)
export function priceIn(shelf, code, catalog) {
  const it = catalog.find((c) => c.code === code); if (!it) return 0;
  const p = PRICE[it.rarity] ?? PRICE.common, rack = rackOf(it);
  return discountOn(shelf, rack, catalog) === code ? Math.round(p * (1 - DISC_OFF)) : p;
}
// lục giá: { shelf, first } (first = lần đầu hôm nay → được follower)
export function dig(shelf, rack) {
  if (shelf.dug.includes(rack)) return { shelf, first: false };
  return { shelf: { ...shelf, dug: [...shelf.dug, rack] }, first: true };
}
export const rackOpen = (rack, lv) => lvOk(lv) >= (RACKS.find((r) => r.id === rack)?.lv || 1);

// trả tiền giỏ đồ ở quầy: { ok, coins, owned, paid: [mã], why }
export function payBasket(basket, shelf, coins, owned, catalog) {
  const list = [...new Set(basket)].filter((c) => !owned.has(c) && shelf.codes.includes(c));
  const total = list.reduce((s, c) => s + priceIn(shelf, c, catalog), 0);
  if (!list.length) return { ok: false, coins, owned, paid: [], total: 0, why: "empty" };
  if (coins < total) return { ok: false, coins, owned, paid: [], total, why: "coins" };
  const o = new Set(owned); list.forEach((c) => o.add(c));
  return { ok: true, coins: coins - total, owned: o, paid: list, total };
}

// Lumi Home: phòng mẫu trưng một bộ mỗi ngày (xoay Pastel Princess → Mint Modern → Vintage)
export const SHOW_SETS = ["princess", "mint", "vintage"];
export const showSet = (day) => SHOW_SETS[(Math.max(1, day) - 1) % SHOW_SETS.length];

// ================= phòng Lumi Boutique =================
export const BTW = 900;
export const BT_WALK = [26, BTW - 150];
export const BT_IN = 40;
export const COUNTER_X = 760;                // quầy: 712–872, Madame Rose đứng sau quầy ở x ≈ 800
export const ROSE_X = 806;
// chỗ chạm (toạ độ phòng); go = Lina đứng đâu
export const BT_SPOTS = {
  bexit:   { x0: 0,   x1: 48,  y0: B - 120, go: BT_IN },
  tops:    { x0: 62,  x1: 182, y0: 40,  go: 122 },
  bottoms: { x0: 196, x1: 316, y0: 40,  go: 256 },
  mirror:  { x0: 330, x1: 392, y0: 30,  go: 362 },
  dresses: { x0: 404, x1: 530, y0: 20,  go: 466 },
  acc:     { x0: 546, x1: 634, y0: 50,  go: 590 },
  rare:    { x0: 646, x1: 706, y0: 60,  go: 676 },
  counter: { x0: 712, x1: 876, y0: 60,  go: 740 },
};

const C = { wall: "#e9f7f2", stripe: "#d4efe6", trim: "#ff9fb8", trimD: "#e0708f", wood: "#c98d5e", woodD: "#8f5f3c", gold: "#e9b949", cream: "#fff6ea" };
const colOf = (it, k = 0) => (it && it.colors && it.colors[k]) || "#ffc2d1";

// tường + sàn chung cho phòng tiệm
function shell(g, w, wall, stripe, trim) {
  R(g, 0, 0, w, 162, wall);
  for (let x = 6; x < w; x += 16) R(g, x, 10, 6, 140, stripe);
  R(g, 0, 0, w, 8, trim); R(g, 0, 8, w, 1, ramp(trim).o); R(g, 0, 8, w, 2, ramp(trim).d);
  // ốp chân tường
  R(g, 0, 140, w, 22, C.cream); R(g, 0, 140, w, 2, ramp(C.cream).d); for (let x = 4; x < w; x += 30) inset(g, x, 145, 24, 13, ramp("#fdf0e2"));
  R(g, 0, 162, w, 3, ramp(C.wood).d); R(g, 0, 165, w, 1, ramp(C.wood).o);
  // sàn gỗ xương cá
  R(g, 0, 166, w, RH - 166, "#e3b88f");
  for (let y = 166, k = 0; y < RH; y += 6, k++) for (let x = (k % 2) * 12 - 12; x < w; x += 24) { R(g, x, y, 12, 1, "#d4a273"); R(g, x + 12, y + 1, 1, 5, "#d4a273"); R(g, x + 1, y + 1, 10, 1, "#efcaa4"); }
}
function door(g, x, col, label) {
  const r = ramp(col);
  put(g, 44, 128, (t) => {
    box(t, 0, 0, 44, 128, ramp("#fff6ea"));
    box(t, 4, 6, 36, 122, r); inset(t, 9, 14, 26, 40, ramp(r.l)); inset(t, 9, 62, 26, 54, ramp(r.l));
    ball(t, 33, 68, 2, 2, ramp(C.gold));
  }, { floor: [0, 44] });
  if (label) { /* chỗ cho biển nhỏ */ }
  void x;
}
const at = (g, x, y, fn) => { g.save(); g.translate(x, y); fn(); g.restore(); };

// móc áo + món treo (hình đơn giản theo ô, màu theo màu đầu tiên của món)
function hanger(g, x, y) { const r = ramp(C.woodD); R(g, x, y, 1, 3, r.o); R(g, x - 5, y + 3, 11, 1, r.b); R(g, x - 6, y + 4, 2, 1, r.b); R(g, x + 5, y + 4, 2, 1, r.b); }
export function garment(g, it, x, y) {
  const c = colOf(it), c2 = it && it.colors && it.colors[1], r = ramp(c), s = it ? it.slot : "top";
  at(g, x, y, () => put(g, 14, 34, (t) => {
    if (s === "top") { box(t, 3, 0, 8, 16, r); R(t, 0, 1, 3, 9, r.d); R(t, 11, 1, 3, 9, r.d); if (c2) R(t, 3, 0, 8, 2, c2); R(t, 6, 0, 2, 2, r.dd); }
    else if (s === "bottom") { box(t, 3, 0, 8, 5, r); R(t, 3, 5, 3, 18, r.b); R(t, 8, 5, 3, 18, r.b); R(t, 3, 5, 1, 18, r.l); R(t, 10, 5, 1, 18, r.d); R(t, 6, 5, 2, 18, "rgba(0,0,0,0)"); }
    else if (s === "skirt") { box(t, 4, 0, 6, 3, r); for (let i = 0; i < 14; i++) R(t, 4 - Math.floor(i / 4), 3 + i, 6 + 2 * Math.floor(i / 4), 1, i % 4 ? r.b : r.l); if (c2) R(t, 1, 15, 12, 2, c2); }
    else if (s === "dress") { box(t, 4, 0, 6, 10, r); R(t, 1, 1, 3, 6, r.d); R(t, 10, 1, 3, 6, r.d); for (let i = 0; i < 22; i++) R(t, 4 - Math.floor(i / 5), 10 + i, 6 + 2 * Math.floor(i / 5), 1, i % 5 ? r.b : r.l); if (c2) R(t, 4, 9, 6, 2, c2); }
    else if (s === "bag") { R(t, 4, 0, 6, 1, r.d); R(t, 3, 1, 1, 6, r.d); R(t, 10, 1, 1, 6, r.d); box(t, 1, 7, 12, 10, r); if (c2) R(t, 5, 10, 4, 3, c2); }
    else if (s === "other" || s === "back") { box(t, 3, 0, 8, 20, r); for (let i = 0; i < 4; i++) R(t, 3 + i * 2, 20, 1, 3, r.d); if (c2) R(t, 3, 6, 8, 2, c2); }
    else { ball(t, 7, 8, 4, 4, r); R(t, 7, 1, 1, 3, r.d); }
  }, { M: 4 }));
}
// đồ nhỏ trong tủ kính phụ kiện: trang sức tròn, kính, túi
function trinket(g, it, x, y) {
  const r = ramp(colOf(it)), s = it.slot;
  if (s === "glasses") { R(g, x, y + 2, 4, 3, r.d); R(g, x + 6, y + 2, 4, 3, r.d); R(g, x + 4, y + 2, 2, 1, r.o); R(g, x + 1, y + 2, 1, 1, "#ffffff"); }
  else if (s === "necklace") { for (let i = 0; i < 9; i++) P(g, x + i, y + Math.round(Math.sin(i / 8 * Math.PI) * 3), r.b); ball(g, x + 4, y + 5, 1.5, 1.5, r); }
  else if (s === "bracelet") { E(g, x + 5, y + 4, 4, 3, r.d); E(g, x + 5, y + 4, 2.5, 1.5, "#fdf6ee"); }
  else if (s === "earrings") { ball(g, x + 2, y + 4, 1.5, 1.5, r); ball(g, x + 7, y + 4, 1.5, 1.5, r); }
  else garment(g, it, x - 2, y - 6);
}

// giá treo dài (áo, quần/chân váy)
function rail(g, x, w, items, kind) {
  const wr = ramp(kind === "bottoms" ? "#c9b6ff" : C.wood);
  put(g, w, 112, (t) => {
    box(t, 0, 18, w, 4, wr); R(t, 3, 22, 4, 88, wr.b); R(t, 3, 22, 1, 88, wr.l); R(t, w - 7, 22, 4, 88, wr.d);
    box(t, -2, 106, 14, 5, wr); box(t, w - 12, 106, 14, 5, wr);
    ball(t, 5, 16, 3, 3, ramp(C.gold)); ball(t, w - 5, 16, 3, 3, ramp(C.gold));
  }, { floor: [0, w] });
  const n = Math.max(1, items.length), step = Math.min(18, Math.floor((w - 24) / n)), x0 = Math.round((w - step * (n - 1)) / 2);
  items.forEach((it, i) => { const hx = x0 + i * step; hanger(g, hx, 22); garment(g, it, hx - 7, 26); });
  void x;
}
// giá váy dài có vòm
function archRack(g, items) {
  const r = ramp("#fff1d6"), gd = ramp(C.gold);
  put(g, 126, 150, (t) => {
    box(t, 2, 30, 8, 118, r); box(t, 116, 30, 8, 118, r);
    for (let i = 0; i < 63; i++) { const y = 30 - Math.round(Math.sin(i / 62 * Math.PI) * 22); R(t, 2 + i * 2, y, 2, 6, i % 8 ? r.b : r.l); }
    ball(t, 63, 6, 5, 5, ramp("#ff9fb8")); heart(t, 60, 3, 3, "#ffc2d1");
    box(t, 10, 40, 106, 3, gd); box(t, 0, 144, 126, 6, ramp(C.woodD));
  }, { floor: [0, 126] });
  void items;
}
// tủ kính phụ kiện: ngăn trên túi, ngăn dưới trang sức
function accCase(g) {
  const w = ramp("#ffffff"), pk = ramp("#ffc2d1");
  put(g, 88, 110, (t) => {
    box(t, 0, 0, 88, 110, pk); glass(t, 6, 8, 76, 40, "#dff3fb"); glass(t, 6, 56, 76, 36, "#dff3fb");
    box(t, 4, 48, 80, 4, w); box(t, 4, 92, 80, 4, w); box(t, 0, 98, 88, 12, ramp(C.woodD));
    R(t, 10, 100, 68, 1, ramp(C.woodD).l);
  }, { floor: [0, 88] });
}
// tủ kính đồ rất hiếm: mở thì khung vàng có vương miện, khoá thì phủ khăn hồng + ổ khoá tim
function rareCase(g, open) {
  if (open) {
    put(g, 62, 104, (t) => {
      const gd = ramp(C.gold);
      box(t, 0, 10, 62, 94, gd); glass(t, 5, 16, 52, 70, "#f4e8ff"); box(t, 0, 86, 62, 18, ramp("#e0708f"));
      R(t, 18, 2, 26, 8, gd.b); for (const x of [18, 29, 40]) R(t, x, 0, 4, 4, gd.l); R(t, 30, 5, 2, 2, "#ff8fab");
    }, { floor: [0, 62] });
  } else {
    put(g, 62, 104, (t) => {
      const pk = ramp("#ffc2d1"), gd = ramp(C.gold);
      box(t, 0, 10, 62, 94, ramp("#d9c9ef"));
      for (let y = 6; y < 90; y++) { const sag = Math.round(Math.sin(y / 9) * 2); R(t, -2 + sag, y, 66 - sag * 2, 1, y % 7 ? pk.b : pk.l); }
      for (let i = 0; i < 31; i++) P(t, 2 + i * 2, 40 + Math.round(Math.sin(i / 30 * Math.PI) * 10), gd.d);
      heart(t, 24, 46, 6, gd.b, gd.h); R(t, 30, 54, 2, 4, gd.o); R(t, 27, 41, 8, 2, gd.d); R(t, 26, 43, 2, 4, gd.d); R(t, 34, 43, 2, 4, gd.d);
      box(t, 0, 92, 62, 12, ramp("#b7a2e0"));
    }, { floor: [0, 62] });
  }
}
// quầy thu ngân (lớp trước: che chân người đứng sau quầy)
function counterFront(g) {
  const pk = ramp("#ffc2d1"), wd = ramp(C.wood);
  put(g, 164, 62, (t) => {
    box(t, 0, 0, 164, 8, wd); box(t, 4, 8, 156, 54, pk);
    for (let x = 12; x < 150; x += 24) inset(t, x, 16, 18, 38, ramp(pk.l));
    heart(t, 75, 26, 5, "#ff8fab", "#ffe4ec");
  }, { floor: [0, 164] });
}
function counterBack(g) {
  // máy tính tiền + bình hoa hồng (đặt trên mặt quầy)
  const m = ramp("#bfe8ff"), wd = ramp(C.woodD);
  put(g, 30, 24, (t) => { box(t, 0, 8, 30, 16, m); box(t, 4, 0, 18, 9, ramp("#fff6ea")); R(t, 6, 3, 14, 3, "#8fd18a"); for (let i = 0; i < 4; i++) R(t, 4 + i * 6, 12, 4, 3, m.d); }, {});
  void wd;
}
function vase(g) {
  put(g, 22, 30, (t) => {
    box(t, 6, 16, 10, 14, ramp("#bfe8ff"));
    for (const [x, y] of [[4, 6], [11, 2], [17, 7], [9, 10]]) { R(t, x + 1, y + 4, 1, 10 - y / 2, "#5aa860"); ball(t, x + 1, y + 2, 3, 3, ramp("#ff8fab")); }
  }, {});
}
function mirror(g) {
  const gd = ramp(C.gold);
  put(g, 50, 128, (t) => {
    E(t, 25, 52, 24, 52, gd.b); E(t, 24, 51, 24, 51, gd.l); E(t, 25, 52, 19, 46, "#dff3fb");
    for (let i = 0; i < 14; i++) { P(t, 14 + i, 30 + i * 2, "#ffffff"); P(t, 15 + i, 30 + i * 2, "#f2fbff"); }
    box(t, 14, 104, 22, 24, ramp(C.woodD));
  }, { floor: [8, 42] });
}
function plant(g) {
  put(g, 26, 52, (t) => {
    box(t, 5, 34, 16, 18, ramp("#ffc2d1"));
    for (const [x, y, rx] of [[13, 14, 9], [7, 24, 6], [19, 22, 6], [13, 26, 7]]) ball(t, x, y, rx, rx * 0.8, ramp("#7cc46a"));
  }, { floor: [4, 22] });
}
function hangingLamp(g, x) {
  R(g, x, 9, 1, 14, "#8f5f3c");
  put(g, 18, 10, (t) => { E(t, 9, 6, 9, 5, ramp("#ffe7a6").b); R(t, 0, 6, 18, 4, ramp("#ffe7a6").d); R(t, 6, 9, 6, 2, "#fffbe0"); }, {});
}

// lớp sau (tường, giá, đồ trên giá) và lớp trước (quầy). byRack: { tops: [món], ... }; lv: cấp Lina
export function drawBoutique(byRack, lv, style = "") {
  const back = document.createElement("canvas"); back.width = BTW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, BTW, C.wall, C.stripe, C.trim);
  // cửa sổ cạnh cửa: chữ nổi LUMI
  at(g, 4, B - 126, () => door(g, 0, "#4fb7c3"));
  for (const x of [150, 470, 790]) hangingLamp(g, x);
  // biển tên tiệm trên tường giữa
  at(g, 300, 14, () => { const s = "LUMI BOUTIQUE", w = pixWidth(s, 2) + 16; put(g, w, 20, (t) => { box(t, 0, 0, w, 20, ramp(C.trim)); pixText(t, s, 8, 4, "#fff6ea", 2); }, { drop: true }); });
  // bảng style hôm nay (cạnh gương)
  if (style) at(g, 326, 44, () => { const s = style.toUpperCase(), w = Math.max(62, pixWidth(s) + 10); put(g, w, 22, (t) => { box(t, 0, 0, w, 22, ramp("#fff6ea")); pixText(t, "TODAY", 5, 3, "#e0708f"); pixText(t, s, 5, 12, "#3aa3b0"); }, { drop: true }); });
  // giá áo, giá quần/chân váy
  at(g, 62, B - 112, () => rail(g, 62, 120, byRack.tops || [], "tops"));
  at(g, 196, B - 112, () => rail(g, 196, 120, byRack.bottoms || [], "bottoms"));
  // gương thử
  at(g, 336, B - 128, () => mirror(g));
  // giá váy vòm
  at(g, 404, B - 150, () => archRack(g));
  (byRack.dresses || []).forEach((it, i, a) => { const step = Math.min(18, Math.floor(96 / Math.max(1, a.length))), hx = 420 + i * step + 4; hanger(g, hx, B - 112); garment(g, it, hx - 7, B - 108); });
  // tủ kính phụ kiện
  at(g, 546, B - 110, () => accCase(g));
  const acc = byRack.acc || [];
  acc.forEach((it, i) => { const big = it.slot === "bag" || it.slot === "other" || it.slot === "back"; const k = i % 4, row = big ? 0 : 1; trinket(g, it, 554 + k * 18, B - (row ? 46 : 92)); });
  // tủ đồ hiếm
  const open = lv >= RARE_LV;
  at(g, 646, B - 104, () => rareCase(g, open));
  if (open) (byRack.rare || []).forEach((it, i) => { hanger(g, 662 + i * 22, B - 86); garment(g, it, 655 + i * 22, B - 82); });
  at(g, 616, B - 52, () => plant(g));
  // sau quầy: kệ treo tường có hộp quà
  at(g, 744, 40, () => put(g, 120, 40, (t) => {
    box(t, 0, 30, 120, 5, ramp(C.wood));
    for (const [x, c] of [[6, "#ff9fb8"], [30, "#c9b6ff"], [56, "#ffd86b"], [82, "#4fb7c3"]]) { box(t, x, 14, 20, 16, ramp(c)); R(t, x + 9, 14, 2, 16, "#fff6ea"); R(t, x, 20, 20, 2, "#fff6ea"); }
  }, { drop: true }));
  const front = document.createElement("canvas"); front.width = BTW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => counterFront(f));
  at(f, 724, B - 84, () => counterBack(f));
  at(f, 834, B - 92, () => vase(f));
  return { back, front };
}

// ================= phòng Lumi Home =================
// Phòng mẫu: 10 chỗ đồ đạc của căn hộ (song/noi-that.js) trưng theo bộ của ngày, dời sang phải SO điểm ảnh.
export const HSW = 820;
export const SO = 60;                       // dời hệ toạ độ căn hộ sang phòng mẫu
export const HS_WALK = [26, HSW - 140];
export const HS_IN = 40;
export const HS_SPOTS = {
  hexit:   { x0: 0,   x1: 48,  y0: B - 120, go: HS_IN },
  swatch:  { x0: 520, x1: 600, y0: 40, go: 560 },
  hcounter:{ x0: 640, x1: 800, y0: 60, go: 664 },
};
export const KEEPER_X = 736;
export function drawHomeShop(featured, season = "spring") {
  const back = document.createElement("canvas"); back.width = HSW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, HSW, "#fff4dc", "#fbe9c6", "#4fb7c3");
  at(g, 4, B - 126, () => door(g, 0, "#ff9fb8"));
  // cửa sổ phòng mẫu (cho rèm có chỗ treo): trời vẽ sẵn
  const wx = SO + DX + 150, wy = 38;
  at(g, wx, wy, () => put(g, 52, 70, (t) => { R(t, 0, 0, 52, 70, "#fff6ea"); R(t, 3, 3, 46, 64, "#bfe8ff"); R(t, 3, 50, 46, 17, "#d8f0ff"); ball(t, 14, 18, 7, 4, ramp("#ffffff"), false); ball(t, 36, 30, 6, 3, ramp("#ffffff"), false); R(t, 25, 3, 2, 64, "#fff6ea"); R(t, 3, 34, 46, 2, "#fff6ea"); }, { drop: true, M: 2 }));
  // 10 chỗ đồ đạc theo bộ trưng hôm nay
  at(g, SO, 0, () => drawFurniture(g, { use: Object.fromEntries(FSLOTS.map((s) => [s.id, featured])), own: [] }, season));
  for (const x of [200, 420, 700]) hangingLamp(g, x);
  // bảng tên
  at(g, 486, 14, () => { const s = "LUMI HOME", w = pixWidth(s, 2) + 16; put(g, w, 20, (t) => { box(t, 0, 0, w, 20, ramp("#4fb7c3")); pixText(t, s, 8, 4, "#fff6ea", 2); }, { drop: true }); });
  // bảng mẫu 4 bộ (chạm = xem cả catalogue)
  at(g, 524, 46, () => put(g, 72, 100, (t) => {
    box(t, 0, 0, 72, 86, ramp("#fff6ea")); pixText(t, "SETS", 24, 4, "#3aa3b0");
    [["#ff9fb8", "#fff6ea"], ["#ffc2d1", "#c9b6ff"], ["#bfe8ff", "#4fb7c3"], ["#c98d5e", "#ffe7a6"]].forEach(([a, b], i) => {
      const x = 6 + (i % 2) * 32, y = 14 + Math.floor(i / 2) * 34; box(t, x, y, 28, 30, ramp(a)); R(t, x + 4, y + 18, 20, 6, b); heart(t, x + 10, y + 5, 3, b);
    });
    box(t, 32, 86, 8, 14, ramp(C.woodD));
  }, { floor: [20, 52] }));
  const front = document.createElement("canvas"); front.width = HSW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 640, B - 62, () => {
    const mn = ramp("#bfe8ff"), wd = ramp(C.wood);
    put(f, 160, 62, (t) => { box(t, 0, 0, 160, 8, wd); box(t, 4, 8, 152, 54, mn); for (let x = 12; x < 146; x += 24) inset(t, x, 16, 18, 38, ramp(mn.l)); }, { floor: [0, 160] });
  });
  at(f, 650, B - 92, () => vase(f));
  at(f, 760, B - 74, () => put(f, 24, 12, (t) => { box(t, 0, 4, 24, 8, ramp("#ffe7a6")); ball(t, 12, 4, 4, 4, ramp(C.gold)); }, {}));
  return { back, front };
}
