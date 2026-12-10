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

// Phiên 3.3b: ba tiệm ở trung tâm dùng chung phép tính kệ, mỗi tiệm một bộ giá (9A: tiệm chia theo loại đồ).
// slots: ô đồ tiệm bán · racks: giá trong phòng (giá có lv thì mở từ cấp đó) · seed: để kệ ba tiệm không trùng nhịp
// · rackFor(món): món thường nằm giá nào (mặc định theo ô).
const SNEAK = new Set(["sneakers", "lowTop", "highTop", "platformSneakers", "chunky", "dad", "sport", "running", "slipOn", "velcro", "wedgeSneakers", "colorBlock",
  "ballet", "maryjane", "loafers", "penny", "tassel", "oxford", "derby", "boat", "moccasins", "espadrilles", "mules", "slides", "school"]);
const BOOTS = new Set(["boots", "chelsea", "laceUp", "combat", "hiking", "biker", "western", "kneeHigh", "overKnee", "slouchy", "platformBoots"]);
export const SHOPS = {
  boutique: { id: "boutique", seed: 101, slots: BOUTIQUE_SLOTS, racks: RACKS },
  shoes: {
    id: "shoes", seed: 211, slots: ["shoes", "socks"],
    racks: [
      { id: "sneak", slots: ["shoes"] },          // sneaker + giày bệt
      { id: "boots", slots: ["shoes"] },
      { id: "heels", slots: ["shoes"] },
      { id: "socks", slots: ["socks"] },
      { id: "srare", slots: [], lv: 3 },          // tủ kính đồ rất hiếm
    ],
    rackFor: (c) => c.slot === "socks" ? "socks" : SNEAK.has(c.id) ? "sneak" : BOOTS.has(c.id) ? "boots" : "heels",
  },
  salon: {
    id: "salon", seed: 307, slots: ["hair", "clip", "bow", "headband", "tie", "hat"],
    racks: [
      { id: "wigs", slots: ["hair"] },            // kệ đầu ma-nơ-canh đội kiểu tóc
      { id: "clips", slots: ["clip", "bow"] },
      { id: "bands", slots: ["headband", "tie"] },
      { id: "hats", slots: ["hat"] },
    ],
  },
};
// Phiên 3.4: tiệm ở các khu style (9A). Mỗi khu một tiệm quần áo + một tiệm giày, dùng lại giá của tiệm trung tâm
// nhưng luôn bán style của khu (style cố định, không xoay theo ngày). Vintage Market: VELVET ATTIC + TICK TOCK SHOES.
SHOPS.vclothes = { ...SHOPS.boutique, id: "vclothes", seed: 401, style: "vintage" };
SHOPS.vshoes = { ...SHOPS.shoes, id: "vshoes", seed: 503, style: "vintage" };
// Phiên 3.5a: Boho Beach: DRIFTWOOD (quần áo) + SANDY TOES (giày), luôn style boho.
SHOPS.bclothes = { ...SHOPS.boutique, id: "bclothes", seed: 601, style: "boho" };
SHOPS.bshoes = { ...SHOPS.shoes, id: "bshoes", seed: 709, style: "boho" };
// Phiên 3.6a: Glass Office: THE TAILORED (quần áo, luôn style office). Tiệm giày của khu là Lumi Sparkle cũ (vẫn xoay style theo ngày).
SHOPS.gclothes = { ...SHOPS.boutique, id: "gclothes", seed: 811, style: "office" };
// Phiên 3.7a: Neon Y2K: PIXEL POP (quần áo, luôn style y2k). Salon Lumi Curl dời lên phố này (kệ không đổi).
SHOPS.nclothes = { ...SHOPS.boutique, id: "nclothes", seed: 907, style: "y2k" };
const cfgOf = (k) => typeof k === "string" ? SHOPS[k] || SHOPS.boutique : k || SHOPS.boutique;
export const sellsIn = (k, c) => !!c && cfgOf(k).slots.includes(c.slot) && !isLimited(c);
export const sellsHere = (c) => sellsIn("boutique", c);
const hasRare = (cfg) => cfg.racks.some((r) => r.lv && !r.slots.length);
const rareId = (cfg) => (cfg.racks.find((r) => r.lv && !r.slots.length) || {}).id;
// món nằm ở giá nào: rất hiếm vào tủ kính (tiệm nào có tủ), còn lại theo ô
export function rackOf(c, k = "boutique") {
  if (!c) return null;
  const cfg = cfgOf(k);
  if (c.rarity === "super" && hasRare(cfg)) return rareId(cfg);
  if (cfg.rackFor) return cfg.rackFor(c);
  return (cfg.racks.find((r) => r.slots.includes(c.slot)) || cfg.racks[0]).id;
}

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle(list, r) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// kệ của ngày `day` ở cấp `lv`: { style, lv, codes }. Style theo ngày như cũ (cua-hang.js), ba tiệm cùng style trong ngày.
// Món thường chia đều cho các giá thường để giá nào cũng có đồ.
export function shopStock(k, day, catalog, lv = 1) {
  const cfg = cfgOf(k), L = lvOk(lv), r = rng(day * 7919 + cfg.seed), style = cfg.style || styleFor(day), sell = catalog.filter((c) => sellsIn(cfg, c));
  const inStyle = shuffle(sell.filter((c) => (c.styles || []).includes(style)), r), rest = shuffle(sell, r);
  const out = [], N = shelfSize(L);
  const take = (pool, ok) => { const c = pool.find((x) => ok(x) && !out.includes(x.code)); if (c) out.push(c.code); return !!c; };
  // rất hiếm chỉ ở tiệm có tủ kính; style hôm nay không có thì lấy món rất hiếm style khác, hết nữa thì món hiếm
  if (hasRare(cfg)) for (let i = 0; i < superCount(L); i++) take(inStyle, (x) => x.rarity === "super") || take(rest, (x) => x.rarity === "super") || take(inStyle, (x) => x.rarity === "rare");
  for (let i = 0; i < rareCount(L); i++) take(inStyle, (x) => x.rarity === "rare") || take(rest, (x) => x.rarity === "rare");
  const groups = cfg.racks.filter((g) => g.slots.length), n = groups.length;
  for (let i = 0, miss = 0; out.length < N && miss < n; i++) {
    const g = groups[i % n], ok = (x) => x.rarity === "common" && rackOf(x, cfg) === g.id;
    if (take(inStyle, ok) || take(rest, ok)) miss = 0; else miss++;
  }
  while (out.length < N && take(inStyle, (x) => x.rarity !== "super"));
  while (out.length < N && take(rest, (x) => x.rarity === "common"));
  const rank = { common: 0, rare: 1, super: 2 }, rar = Object.fromEntries(catalog.map((c) => [c.code, c.rarity]));
  return { style, lv: L, codes: out.sort((a, b) => (rank[rar[a]] ?? 0) - (rank[rar[b]] ?? 0)) };
}
export const boutiqueStock = (day, catalog, lv = 1) => shopStock("boutique", day, catalog, lv);

// kệ hôm nay: dùng kệ đã lưu nếu cùng ngày và cùng cấp (lên cấp giữa ngày thì xếp lại kệ to hơn, vẫn giữ các giá đã lục)
export function shopToday(k, day, saved, catalog, lv = 1) {
  const cfg = cfgOf(k), L = lvOk(lv), ok = new Set(catalog.filter((c) => sellsIn(cfg, c)).map((c) => c.code));
  const dug = saved && saved.day === day && Array.isArray(saved.dug) ? saved.dug.filter((x) => cfg.racks.some((r) => r.id === x)) : [];
  if (saved && saved.day === day && saved.lv === L && Array.isArray(saved.codes) && saved.codes.length && saved.codes.every((c) => ok.has(c)))
    return { day, style: saved.style, lv: L, codes: saved.codes.slice(), dug, kind: cfg.id };
  return { day, ...shopStock(cfg, day, catalog, L), dug, kind: cfg.id };
}
export const boutiqueToday = (day, saved, catalog, lv = 1) => shopToday("boutique", day, saved, catalog, lv);

const kindOf = (shelf) => (shelf && shelf.kind) || "boutique";
// món trên một giá
export const rackItems = (shelf, rack, catalog) => shelf.codes.map((c) => catalog.find((x) => x.code === c)).filter((c) => c && rackOf(c, kindOf(shelf)) === rack);
// món giảm giá dưới đáy giá (cố định theo ngày + giá): mã món hoặc null. Không giảm món rất hiếm.
export function discountOn(shelf, rack, catalog) {
  const cfg = cfgOf(kindOf(shelf)), i = cfg.racks.findIndex((r) => r.id === rack);
  if (i < 0 || rack === rareId(cfg)) return null;
  const r = rng(shelf.day * 3571 + i * 97 + 13 + (cfg.seed - 101));
  if (r() >= DISC_CHANCE) return null;
  const list = rackItems(shelf, rack, catalog).filter((c) => c.rarity !== "super");
  return list.length ? list[Math.floor(r() * list.length)].code : null;
}
// giá một món ở tiệm hôm nay (đã tính giảm giá)
// 5.3: giảm thêm ở tiệm của bạn thân (từ 5 tim), theo loại tiệm: { boutique: 0.1 }. index.html đặt mỗi lần độ thân đổi.
let friendOff = {};
export const setFriendOff = (o) => { friendOff = o || {}; };
export function priceIn(shelf, code, catalog) {
  const it = catalog.find((c) => c.code === code); if (!it) return 0;
  const p0 = PRICE[it.rarity] ?? PRICE.common, rack = rackOf(it, kindOf(shelf)), off = friendOff[kindOf(shelf)] || 0;
  const p = discountOn(shelf, rack, catalog) === code ? Math.round(p0 * (1 - DISC_OFF)) : p0;
  return off ? Math.round(p * (1 - off)) : p;
}
// lục giá: { shelf, first } (first = lần đầu hôm nay → được follower)
export function dig(shelf, rack) {
  if (shelf.dug.includes(rack)) return { shelf, first: false };
  return { shelf: { ...shelf, dug: [...shelf.dug, rack] }, first: true };
}
export const rackOpen = (rack, lv, k = "boutique") => lvOk(lv) >= (cfgOf(k).racks.find((r) => r.id === rack)?.lv || 1);

// trả tiền giỏ đồ ở quầy: { ok, coins, owned, paid: [mã], again: [mã đã có từ trước, mua thêm cái], why }
// PR 2 nhuộm (Clair 10/12): tiệm bán lại món đã có, mua thêm thì số cái +1 (index.html thêm cái vào stock theo `again`)
export function payBasket(basket, shelf, coins, owned, catalog) {
  const list = [...new Set(basket)].filter((c) => shelf.codes.includes(c));
  const total = list.reduce((s, c) => s + priceIn(shelf, c, catalog), 0);
  if (!list.length) return { ok: false, coins, owned, paid: [], total: 0, why: "empty" };
  if (coins < total) return { ok: false, coins, owned, paid: [], total, why: "coins" };
  const o = new Set(owned); list.forEach((c) => o.add(c));
  return { ok: true, coins: coins - total, owned: o, paid: list, again: list.filter((c) => owned.has(c)), total };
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

export const C = { wall: "#e9f7f2", stripe: "#d4efe6", trim: "#ff9fb8", trimD: "#e0708f", wood: "#c98d5e", woodD: "#8f5f3c", gold: "#e9b949", cream: "#fff6ea" };
const colOf = (it, k = 0) => (it && it.colors && it.colors[k]) || "#ffc2d1";

// tường + sàn chung cho phòng tiệm (vẽ lại 06/12 theo tham-khao/canh/12-trong-tiem.png):
// tường sọc to, gờ trần có dải kem, ốp chân tường hồng có ô, sàn gỗ xương cá ngả hồng
export function shell(g, w, wall, stripe, trim, wains = "#ffd9e3") {
  R(g, 0, 0, w, 162, wall);
  for (let x = 0; x < w; x += 22) { R(g, x, 12, 11, 116, stripe); R(g, x + 11, 12, 1, 116, ramp(stripe).d); }
  // gờ trần: dải màu + dải kem có răng cưa nhỏ
  const tr = ramp(trim), cr = ramp(C.cream);
  R(g, 0, 0, w, 6, tr.b); R(g, 0, 0, w, 1, tr.l); R(g, 0, 6, w, 1, tr.d);
  R(g, 0, 7, w, 5, cr.b); R(g, 0, 11, w, 1, cr.d); for (let x = 2; x < w; x += 6) R(g, x, 9, 3, 2, cr.l);
  R(g, 0, 12, w, 1, ramp(wall).d);
  // ốp chân tường: nẹp kem + ô lõm
  const wr = ramp(wains);
  R(g, 0, 128, w, 4, cr.b); R(g, 0, 128, w, 1, cr.h); R(g, 0, 131, w, 1, cr.d);
  R(g, 0, 132, w, 30, wr.b);
  for (let x = 4; x < w; x += 34) { R(g, x, 137, 28, 20, wr.d); R(g, x + 1, 138, 27, 19, wr.l); R(g, x + 1, 138, 26, 18, wr.b); }
  R(g, 0, 158, w, 4, cr.b); R(g, 0, 158, w, 1, cr.h);
  R(g, 0, 162, w, 3, ramp(C.wood).d); R(g, 0, 165, w, 1, ramp(C.wood).o);
  // sàn gỗ xương cá
  R(g, 0, 166, w, RH - 166, "#e8b99a");
  for (let y = 166, k = 0; y < RH; y += 6, k++) for (let x = (k % 2) * 12 - 12; x < w; x += 24) { R(g, x, y, 12, 1, "#d39c7c"); R(g, x + 12, y + 1, 1, 5, "#d39c7c"); R(g, x + 1, y + 1, 10, 1, "#f4cfb4"); }
}
// cửa vòm có ô kính 4 ô, tay nắm vàng
export function door(g, x, col) {
  const r = ramp(col), cr = ramp(C.cream);
  put(g, 46, 130, (t) => {
    for (let y = 0; y < 130; y++) { const k = y < 23 ? Math.sqrt(1 - ((23 - y) / 23) ** 2) : 1, hw = Math.round(23 * k); R(t, 23 - hw, y, hw * 2, 1, y < 2 ? cr.l : cr.b); }
    for (let y = 5; y < 130; y++) { const k = y < 23 ? Math.sqrt(Math.max(0, 1 - ((23 - y) / 18) ** 2)) : 1, hw = Math.round(18 * k); if (hw > 0) R(t, 23 - hw, y, hw * 2, 1, y % 40 === 0 ? r.l : r.b); }
    R(t, 39, 26, 2, 104, r.d); R(t, 5, 26, 2, 104, r.l);
    // ô kính vòm 2×2
    for (let y = 12; y < 56; y++) { const k = y < 30 ? Math.sqrt(Math.max(0, 1 - ((30 - y) / 18) ** 2)) : 1, hw = Math.round(13 * k); if (hw > 0) R(t, 23 - hw, y, hw * 2, 1, "#cfeaf8"); }
    R(t, 22, 12, 2, 44, r.b); R(t, 10, 33, 26, 2, r.b); R(t, 12, 36, 3, 1, "#ffffff"); R(t, 13, 38, 2, 1, "#ffffff");
    inset(t, 11, 66, 24, 52, ramp(r.l));
    ball(t, 34, 76, 3, 3, ramp(C.gold));
  }, { floor: [0, 46] });
  void x;
}
// chậu cây treo trần
export function hangingPlant(g, x) {
  R(g, x + 10, 12, 1, 10, "#8f5f3c");
  put(g, 22, 40, (t) => {
    R(t, 10, 0, 1, 4, "#8f5f3c"); R(t, 4, 4, 14, 1, "#b07a50");
    box(t, 4, 5, 14, 9, ramp("#fff6ea"));
    for (const [lx, ly, rx] of [[6, 4, 5], [16, 3, 5], [11, 2, 4]]) ball(t, lx, ly, rx, rx * 0.7, ramp("#7cc46a"));
    for (const [lx, n] of [[3, 7], [8, 5], [15, 8], [19, 5]]) for (let k = 0; k < n; k++) ball(t, lx + (k % 2 ? 1 : -1), 12 + k * 3, 2, 1.5, ramp(k % 2 ? "#6ab35a" : "#8fd07a"), false);
  }, { M: 4 });
}
export const at = (g, x, y, fn) => { g.save(); g.translate(x, y); fn(); g.restore(); };

// móc áo + món treo (hình đơn giản theo ô, màu theo màu đầu tiên của món)
export function hanger(g, x, y) { const r = ramp(C.gold); R(g, x, y, 2, 4, r.d); R(g, x - 9, y + 4, 20, 2, r.b); R(g, x - 11, y + 6, 4, 2, r.b); R(g, x + 9, y + 6, 4, 2, r.b); }
// k = 2: vẽ cỡ nhỏ rồi phóng nguyên 2 lần cho to, rõ như ảnh tham khảo
export function garment(g, it, x, y, k = 2) {
  if (k !== 1) {
    const c = document.createElement("canvas"); c.width = 22; c.height = 42;
    const t = c.getContext("2d"); garment(t, it, 4, 4, 1);
    g.save(); g.imageSmoothingEnabled = false; g.drawImage(c, Math.round(x - 4 * k), Math.round(y - 4 * k), 22 * k, 42 * k); g.restore(); return;
  }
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
export function trinket(g, it, x, y) {
  const s = it.slot;
  if (["glasses", "necklace", "bracelet", "earrings"].includes(s)) {
    const c = document.createElement("canvas"); c.width = 12; c.height = 10;
    trinketS(c.getContext("2d"), it, 1, 1);
    g.save(); g.imageSmoothingEnabled = false; g.drawImage(c, x - 2, y - 4, 24, 20); g.restore(); return;
  }
  garment(g, it, x - 4, y - 14);
}
function trinketS(g, it, x, y) {
  const r = ramp(colOf(it)), s = it.slot;
  if (s === "glasses") { R(g, x, y + 2, 4, 3, r.d); R(g, x + 6, y + 2, 4, 3, r.d); R(g, x + 4, y + 2, 2, 1, r.o); R(g, x + 1, y + 2, 1, 1, "#ffffff"); }
  else if (s === "necklace") { for (let i = 0; i < 9; i++) P(g, x + i, y + Math.round(Math.sin(i / 8 * Math.PI) * 3), r.b); ball(g, x + 4, y + 5, 1.5, 1.5, r); }
  else if (s === "bracelet") { E(g, x + 5, y + 4, 4, 3, r.d); E(g, x + 5, y + 4, 2.5, 1.5, "#fdf6ee"); }
  else if (s === "earrings") { ball(g, x + 2, y + 4, 1.5, 1.5, r); ball(g, x + 7, y + 4, 1.5, 1.5, r); }
}

// giá treo có kệ dưới (áo: khung vàng chân gỗ, kệ có đồ gấp + hộp; quần/chân váy: khung tím, hộp hồng)
function rail(g, x, w, items, kind) {
  const fr = ramp(kind === "bottoms" ? "#c9b6ff" : C.gold), sh = ramp(kind === "bottoms" ? "#c9b6ff" : C.wood);
  put(g, w, 112, (t) => {
    box(t, 0, 16, w, 4, fr); R(t, 3, 20, 4, 86, fr.b); R(t, 3, 20, 1, 86, fr.l); R(t, w - 7, 20, 4, 86, fr.d);
    ball(t, 5, 15, 3, 3, fr); ball(t, w - 5, 15, 3, 3, fr);
    // kệ dưới + đồ gấp, hộp
    box(t, 1, 84, w - 2, 5, sh); box(t, 1, 104, w - 2, 5, sh); R(t, 4, 109, 4, 3, sh.d); R(t, w - 8, 109, 4, 3, sh.d);
    if (kind === "bottoms") { for (const bx of [16, 46, 76]) if (bx + 22 < w) { box(t, bx, 92, 22, 12, ramp("#ffc2d1")); R(t, bx + 3, 95, 16, 2, "#fff0f4"); } }
    else {
      for (const [bx, c] of [[12, "#fff6ea"], [36, "#ffc2d1"]]) for (let k = 0; k < 3; k++) box(t, bx, 98 - k * 4, 20, 4, ramp(k % 2 ? c : "#fff6ea"), { hi: false });
      box(t, 66, 92, 26, 12, ramp("#ffe7a6")); R(t, 66, 96, 26, 1, ramp("#ffe7a6").d);
    }
  }, { floor: [0, w] });
  const n = Math.max(1, items.length), step = Math.min(28, Math.floor((w - 30) / Math.max(1, n - 1))), x0 = Math.round((w - step * (n - 1)) / 2);
  items.forEach((it, i) => { const hx = x0 + i * step; hanger(g, hx - 1, 18); garment(g, it, hx - 14, 26); });
  void x;
}
// giá váy vòm kem có hoa vàng trên đỉnh
function archRack(g) {
  const r = ramp("#fff1d6"), gd = ramp(C.gold);
  put(g, 126, 150, (t) => {
    box(t, 2, 34, 8, 110, r); box(t, 116, 34, 8, 110, r);
    for (let i = 0; i < 63; i++) { const y = 34 - Math.round(Math.sin(i / 62 * Math.PI) * 22); R(t, 2 + i * 2, y, 2, 7, i % 8 ? r.b : r.l); R(t, 2 + i * 2, y + 7, 2, 1, gd.b); }
    for (const [fx, fy] of [[57, 6], [69, 6], [63, 1], [63, 11]]) ball(t, fx, fy, 4, 4, gd);
    ball(t, 63, 6, 2.5, 2.5, ramp("#ff8fab"));
    for (const fx of [26, 100]) ball(t, fx, 20, 2, 2, gd, false);
    box(t, 10, 42, 106, 3, gd); box(t, 0, 140, 126, 6, r); R(t, 0, 145, 126, 1, gd.b); box(t, 2, 146, 10, 4, gd); box(t, 114, 146, 10, 4, gd);
  }, { floor: [0, 126] });
}
// tủ phụ kiện: tủ hồng có vương miện nhỏ, hai ngăn mở (túi trên, trang sức + kính dưới), hai ngăn kéo
function accCase(g) {
  const pk = ramp("#ffc2d1"), gd = ramp(C.gold), cr = ramp("#fff6ea");
  put(g, 88, 118, (t) => {
    box(t, 4, 0, 80, 8, pk); for (const [fx, fy] of [[40, 0], [48, 0], [44, -3]]) ball(t, fx, fy, 3, 3, gd); ball(t, 44, 0, 1.5, 1.5, ramp("#ff8fab"), false);
    box(t, 0, 8, 88, 110, pk);
    inset(t, 5, 13, 78, 34, ramp("#fff1f5")); inset(t, 5, 51, 78, 30, ramp("#fff1f5"));
    box(t, 3, 47, 82, 4, cr); box(t, 3, 81, 82, 4, cr);
    for (const dx of [6, 46]) { inset(t, dx, 88, 36, 22, ramp(pk.l)); ball(t, dx + 18, 99, 2, 2, gd); }
    box(t, 0, 112, 88, 6, ramp("#e88aa4"));
    // tượng bán thân đeo chuỗi ngọc ở góc ngăn dưới (trang trí, như ảnh tham khảo)
    const bz = ramp("#fff6ea"); box(t, 72, 62, 6, 6, bz); ball(t, 75, 72, 7, 6, bz); box(t, 71, 77, 8, 4, ramp(C.gold));
    for (let i = 0; i < 9; i++) P(t, 71 + i, 68 + Math.round(Math.sin(i / 8 * Math.PI) * 3), "#ffd6e2");
  }, { floor: [0, 88] });
}
// tủ đồ rất hiếm: khung vàng có vương miện, kính, chân vàng; khoá thì phủ khăn hồng + ổ khoá tim
function crown(t, x, y, gd) { R(t, x, y + 5, 18, 5, gd.b); R(t, x, y + 9, 18, 1, gd.d); for (const k of [0, 7, 14]) { R(t, x + k, y, 4, 5, gd.b); R(t, x + k + 1, y, 2, 1, gd.h); } ball(t, x + 9, y + 7, 1.5, 1.5, ramp("#ff8fab"), false); }
export function rareCase(g, open) {
  const gd = ramp(C.gold);
  if (open) {
    put(g, 62, 108, (t) => {
      crown(t, 22, 0, gd);
      for (let i = 0; i < 31; i++) R(t, 1 + i * 2, 16 - Math.round(Math.sin(i / 30 * Math.PI) * 6), 2, 4, gd.b);
      box(t, 0, 16, 62, 76, gd); glass(t, 5, 20, 52, 66, "#f4e8ff");
      box(t, 0, 88, 62, 8, gd); box(t, 2, 96, 58, 6, ramp("#e0708f")); box(t, 2, 102, 6, 6, gd); box(t, 54, 102, 6, 6, gd);
    }, { floor: [0, 62] });
  } else {
    put(g, 62, 108, (t) => {
      const pk = ramp("#ffc2d1");
      crown(t, 22, 0, gd);
      for (let y = 10; y < 96; y++) { const sw = Math.min(30, 12 + y * 0.35), sag = Math.round(Math.sin(y / 7) * 1.5); R(t, 31 - sw + sag, y, sw * 2 - sag * 2, 1, y % 9 < 2 ? pk.l : pk.b); }
      for (let y = 30; y < 96; y += 2) { R(t, 14 + (y % 6), y, 1, 2, pk.d); R(t, 46 - (y % 6), y, 1, 2, pk.d); }
      for (let i = 0; i < 25; i++) P(t, 6 + i * 2, 44 + Math.round(Math.sin(i / 24 * Math.PI) * 10), gd.d);
      R(t, 26, 46, 10, 2, gd.d); R(t, 25, 48, 2, 4, gd.d); R(t, 35, 48, 2, 4, gd.d);
      heart(t, 24, 51, 6, gd.b, gd.h); R(t, 30, 58, 2, 4, gd.o);
      box(t, 2, 96, 58, 6, gd); box(t, 2, 102, 6, 6, gd); box(t, 54, 102, 6, 6, gd);
    }, { floor: [0, 62] });
  }
}
// quầy thu ngân hồng: mặt kem, ô tim giữa, hai ô bên (lớp trước: che chân người đứng sau quầy)
function counterFront(g, body = "#ffc2d1", foot = "#e88aa4", mark = "#ff8fab") {
  const pk = ramp(body), cr = ramp("#fff6ea");
  put(g, 164, 62, (t) => {
    box(t, 0, 0, 164, 8, cr); box(t, 4, 8, 156, 54, pk);
    inset(t, 12, 16, 40, 36, ramp(pk.l)); inset(t, 112, 16, 40, 36, ramp(pk.l));
    box(t, 60, 14, 44, 40, cr); heart(t, 72, 23, 9, mark, "#ffe4ec");
    box(t, 4, 56, 156, 6, ramp(foot));
  }, { floor: [0, 164] });
}
// máy tính tiền màn hình xám tím
export function counterBack(g) {
  const m = ramp("#d6d0e8"), s = ramp("#a99fc8");
  put(g, 34, 26, (t) => { box(t, 0, 16, 34, 10, m); for (let i = 0; i < 4; i++) R(t, 4 + i * 7, 19, 5, 2, m.d); box(t, 12, 0, 20, 14, m); R(t, 14, 2, 16, 10, s.b); R(t, 15, 3, 4, 1, s.h); R(t, 20, 14, 4, 2, m.d); }, {});
}
export function vase(g, white = false) {
  put(g, 24, 30, (t) => {
    box(t, 7, 18, 10, 12, ramp(white ? "#fff6ea" : "#bfe8ff"));
    for (const [x, y] of [[5, 8], [12, 4], [19, 9], [9, 13], [16, 14]]) { R(t, x, y + 3, 1, 6, "#5aa860"); ball(t, x, y, 3, 3, ramp(white ? "#fff6ea" : "#ff8fab")); if (white) R(t, x, y, 1, 1, "#ffd86b"); }
    ball(t, 3, 15, 2, 1.5, ramp("#7cc46a"), false); ball(t, 21, 16, 2, 1.5, ramp("#7cc46a"), false);
  }, {});
}
// gương đứng bầu dục khung vàng, nơ trên đỉnh, chân vàng
export function mirror(g) {
  const gd = ramp(C.gold);
  put(g, 50, 128, (t) => {
    E(t, 25, 60, 18, 50, gd.d); E(t, 24, 59, 18, 50, gd.b); E(t, 23, 57, 15, 46, gd.l); E(t, 25, 60, 14, 45, "#dff3fb");
    for (let i = 0; i < 16; i++) { P(t, 16 + i, 32 + i * 3, "#ffffff"); P(t, 17 + i, 32 + i * 3, "#f2fbff"); P(t, 22 + i, 30 + i * 3, "#eef8ff"); }
    ball(t, 18, 8, 5, 4, gd); ball(t, 32, 8, 5, 4, gd); ball(t, 25, 9, 3, 3, gd); R(t, 21, 12, 2, 5, gd.d); R(t, 28, 12, 2, 5, gd.d);
    R(t, 22, 110, 6, 8, gd.b); box(t, 10, 118, 30, 4, gd); box(t, 8, 122, 8, 6, gd); box(t, 34, 122, 8, 6, gd);
  }, { floor: [8, 42] });
}
// cây lá to chậu trắng
export function plant(g) {
  put(g, 30, 64, (t) => {
    box(t, 7, 44, 16, 20, ramp("#fff6ea")); R(t, 7, 47, 16, 1, ramp("#fff6ea").d);
    for (const [x, y, rx, ry] of [[15, 10, 6, 9], [7, 20, 6, 7], [23, 20, 6, 7], [10, 32, 7, 6], [21, 33, 7, 6], [15, 24, 6, 8]]) ball(t, x, y, rx, ry, ramp("#6fbf5e"));
    for (let y = 14; y < 44; y++) P(t, 15, y, "#4f9a48");
  }, { floor: [6, 24] });
}
// đèn thả trần chao vàng
export function hangingLamp(g, x) {
  R(g, x, 12, 1, 12, "#8f5f3c");
  at(g, x - 9, 22, () => put(g, 18, 14, (t) => {
    const y = ramp("#ffe7a6"), gd = ramp(C.gold);
    R(t, 7, 0, 4, 3, gd.b); for (let i = 0; i < 8; i++) R(t, 8 - i, 3 + i, 2 + i * 2, 1, i < 2 ? y.l : y.b); R(t, 0, 11, 18, 1, gd.b); R(t, 7, 12, 4, 2, "#fffbe0");
  }, {}));
}
// biển tên bo tròn có tim hai đầu (nhà: mái nhà nhỏ)
export function signBoard(g, x, y, text, col, home = false) {
  const w = pixWidth(text, 2) + (home ? 20 : 30), r = ramp(col);
  at(g, x, y, () => put(g, w, 22, (t) => {
    if (home) { for (let i = 0; i < 7; i++) R(t, w / 2 - 8 + i, 0 + 6 - i, 16 - i * 2, 1, r.b); }
    box(t, 0, 5, w, 17, r); R(t, 2, 7, w - 4, 1, r.l); R(t, 2, 19, w - 4, 1, "#fff6ea");
    if (!home) { heart(t, 4, 10, 2, "#fff6ea"); heart(t, w - 9, 10, 2, "#fff6ea"); }
    pixText(t, text, home ? 10 : 15, 9, "#fff6ea", 2);
  }, { drop: true }));
}
// bảng "TODAY'S STYLE" treo dây
export function styleSign(g, x, y, style) {
  const s = style.toUpperCase(), w = Math.max(64, pixWidth(s) + 12);
  R(g, x + w / 2, y - 10, 1, 1, "#8f5f3c"); for (let i = 0; i < 8; i++) { P(g, x + w / 2 - 1 - i * 3, y - 9 + i, "#8f5f3c"); P(g, x + w / 2 + 1 + i * 3, y - 9 + i, "#8f5f3c"); }
  at(g, x, y, () => put(g, w, 24, (t) => { box(t, 0, 0, w, 24, ramp("#ffe7a6")); inset(t, 3, 3, w - 6, 18, ramp("#fff6ea")); pixText(t, "TODAY", 6, 5, "#e0708f"); pixText(t, s, 6, 13, "#3aa3b0"); }, { drop: true }));
}

// lớp sau (tường, giá, đồ trên giá) và lớp trước (quầy). byRack: { tops: [món], ... }; lv: cấp Lina
// th (phiên 3.4): đổi màu tường, cửa, bảng tên cho tiệm quần áo ở khu khác (VELVET ATTIC), giữ nguyên chỗ đặt giá (vùng chạm)
export const BT_THEME = { wall: C.wall, stripe: "#cdeee3", trim: C.trim, wains: "#ffd9e3", door: "#6cc4b8", sign: "LUMI BOUTIQUE", signCol: "#ff8fab", signX: 520,
  counter: "#ffc2d1", counterD: "#e88aa4", mark: "#ff8fab" };
export function drawBoutique(byRack, lv, style = "", th = BT_THEME) {
  if (th.draw) { const own = th.draw(byRack, lv, style); if (own) return own; }   // tiệm có phòng vẽ riêng theo ảnh tham khảo (bản mới), bản cũ dùng phòng này đổi màu
  const back = document.createElement("canvas"); back.width = BTW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, BTW, th.wall, th.stripe, th.trim, th.wains);
  at(g, 2, B - 128, () => door(g, 0, th.door));
  hangingPlant(g, 50);
  for (const x of [150, 300, 600, 870]) hangingLamp(g, x);
  signBoard(g, th.signX, 22, th.sign, th.signCol);
  if (style) styleSign(g, 326, 40, style);
  at(g, 62, B - 112, () => rail(g, 62, 120, byRack.tops || [], "tops"));
  at(g, 196, B - 112, () => rail(g, 196, 120, byRack.bottoms || [], "bottoms"));
  at(g, 336, B - 128, () => mirror(g));
  at(g, 404, B - 150, () => archRack(g));
  (byRack.dresses || []).forEach((it, i, a) => { const n = a.length, step = Math.min(30, Math.floor(84 / Math.max(1, n - 1))), hx = 467 - Math.round(step * (n - 1) / 2) + i * step; hanger(g, hx - 1, B - 110); garment(g, it, hx - 14, B - 102); });
  at(g, 546, B - 118, () => accCase(g));
  // túi, khăn ở ngăn trên; trang sức, kính ở ngăn dưới
  const accs = byRack.acc || [], bigs = accs.filter((it) => ["bag", "other", "back"].includes(it.slot)), smalls = accs.filter((it) => !bigs.includes(it));
  bigs.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 90));
  smalls.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 46));
  const open = lv >= RARE_LV;
  at(g, 646, B - 108, () => rareCase(g, open));
  if (open) (byRack.rare || []).slice(0, 2).forEach((it, i, a) => { const hx = a.length > 1 ? 666 + i * 22 : 677; hanger(g, hx - 1, B - 88); garment(g, it, hx - 14, B - 80); });
  at(g, 614, B - 64, () => plant(g));
  // sau quầy: kệ treo tường có hộp quà buộc nơ
  at(g, 744, 46, () => put(g, 120, 40, (t) => {
    box(t, 0, 30, 120, 5, ramp(C.gold));
    for (const [x, c, h] of [[8, "#ff9fb8", 14], [32, "#ffc2d1", 20], [60, "#c9b6ff", 14], [86, "#ffd86b", 16]]) { box(t, x, 30 - h, 20, h, ramp(c)); R(t, x + 9, 30 - h, 2, h, "#fff6ea"); R(t, x, 30 - h + 4, 20, 2, "#fff6ea"); ball(t, x + 7, 28 - h, 3, 2, ramp("#ff8fab"), false); ball(t, x + 13, 28 - h, 3, 2, ramp("#ff8fab"), false); }
  }, { drop: true }));
  const front = document.createElement("canvas"); front.width = BTW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => counterFront(f, th.counter, th.counterD, th.mark));
  at(f, 818, B - 88, () => counterBack(f));
  at(f, 718, B - 92, () => vase(f));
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
  seeds:   { x0: 460, x1: 504, y0: B - 112, go: 482 },   // L.7: giá xoay hạt giống (vẽ ở song/ve-vuon.js seedRack)
  swatch:  { x0: 506, x1: 616, y0: 40, go: 560 },
  hcounter:{ x0: 640, x1: 800, y0: 60, go: 664 },
};
export const KEEPER_X = 736;
export function drawHomeShop(featured, season = "spring") {
  const back = document.createElement("canvas"); back.width = HSW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, HSW, "#fff4dc", "#fbe6c0", "#6cc4b8", "#ffdfe6");
  at(g, 2, B - 128, () => door(g, 0, "#ff9fb8"));
  hangingPlant(g, 52);
  // cửa sổ phòng mẫu (cho rèm có chỗ treo): trời vẽ sẵn, có đồi xanh
  const wx = SO + DX + 150, wy = 38;
  at(g, wx, wy, () => put(g, 52, 70, (t) => { R(t, 0, 0, 52, 70, "#fff6ea"); R(t, 3, 3, 46, 64, "#bfe8ff"); E(t, 14, 66, 18, 12, "#9fd88a"); E(t, 40, 68, 20, 10, "#7cc46a"); ball(t, 14, 18, 7, 4, ramp("#ffffff"), false); ball(t, 36, 28, 6, 3, ramp("#ffffff"), false); R(t, 25, 3, 2, 64, "#fff6ea"); R(t, 3, 34, 46, 2, "#fff6ea"); }, { drop: true, M: 2 }));
  // 10 chỗ đồ đạc theo bộ trưng hôm nay
  at(g, SO, 0, () => drawFurniture(g, { use: Object.fromEntries(FSLOTS.map((s) => [s.id, featured])), own: [] }, season));
  for (const x of [150, 340, 560, 760]) hangingLamp(g, x);
  signBoard(g, 652, 20, "LUMI HOME", "#5cb8ac", true);
  // bảng mẫu 4 bộ: tủ kem khung vàng, 4 ô phòng nhỏ (giường, giường, sofa, bàn) theo màu bộ (chạm = xem cả catalogue)
  at(g, 506, 40, () => put(g, 110, 124, (t) => {
    const gd = ramp(C.gold), cr = ramp("#fff6ea");
    box(t, 4, 6, 102, 14, cr); R(t, 4, 6, 102, 1, gd.b); pixText(t, "SETS", 40, 10, "#e0708f"); heart(t, 28, 10, 2, "#ffd86b"); heart(t, 76, 10, 2, "#ffd86b");
    for (const [fx, fy] of [[51, 3], [59, 3], [55, 0]]) ball(t, fx, fy, 3, 3, gd);
    box(t, 0, 20, 110, 92, gd); inset(t, 4, 24, 102, 84, cr);
    [["#ffc2d1", "#ff8fab", "bed"], ["#e4dafc", "#c9b6ff", "bed"], ["#d4f1ec", "#6cc4b8", "sofa"], ["#f4e1c8", "#c98d5e", "desk"]].forEach(([bg, c, k], n) => {
      const x = 9 + (n % 2) * 48, y = 29 + Math.floor(n / 2) * 39, r = ramp(c);
      inset(t, x, y, 44, 35, ramp(bg));
      if (k === "bed") { box(t, x + 6, y + 10, 6, 18, r); box(t, x + 10, y + 18, 28, 8, ramp("#fff6ea")); box(t, x + 18, y + 17, 20, 9, r); R(t, x + 10, y + 26, 2, 3, r.d); R(t, x + 36, y + 26, 2, 3, r.d); }
      else if (k === "sofa") { box(t, x + 6, y + 13, 32, 8, r); box(t, x + 4, y + 17, 6, 10, r); box(t, x + 34, y + 17, 6, 10, r); box(t, x + 10, y + 20, 24, 6, ramp(r.l)); ball(t, x + 40, y + 8, 3, 4, ramp("#7cc46a")); }
      else { box(t, x + 6, y + 14, 30, 4, r); R(t, x + 8, y + 18, 3, 10, r.d); R(t, x + 31, y + 18, 3, 10, r.d); box(t, x + 12, y + 6, 8, 8, ramp("#ffe7a6")); box(t, x + 26, y + 9, 6, 5, ramp("#fff6ea")); }
    });
    box(t, 2, 112, 106, 6, gd); box(t, 6, 118, 8, 6, gd); box(t, 96, 118, 8, 6, gd);
  }, { floor: [4, 106] }));
  const front = document.createElement("canvas"); front.width = HSW; front.height = RH;
  const f = front.getContext("2d");
  // quầy bạc hà bo tròn hai đầu, mặt kem, ô lõm
  at(f, 640, B - 62, () => {
    const mn = ramp("#9fdcd2"), cr = ramp("#fff6ea");
    put(f, 160, 62, (t) => {
      box(t, 0, 0, 160, 8, cr); R(t, 0, 0, 160, 1, cr.h);
      for (let y = 8; y < 62; y++) { const k = y > 52 ? 0 : 0, e = y < 14 ? 0 : 0; R(t, 2 + k + e, y, 156, 1, mn.b); }
      R(t, 2, 8, 2, 54, mn.l); R(t, 156, 8, 2, 54, mn.d);
      for (let x = 12; x < 148; x += 36) inset(t, x, 16, 30, 34, ramp(mn.l));
      box(t, 2, 56, 156, 6, ramp("#6cc4b8"));
    }, { floor: [0, 160] });
  });
  at(f, 648, B - 92, () => vase(f, true));
  // chuông vàng trên quầy
  at(f, 756, B - 76, () => put(f, 20, 14, (t) => { const gd = ramp(C.gold); E(t, 10, 9, 8, 6, gd.b); E(t, 8, 7, 4, 3, gd.l); R(t, 9, 1, 2, 2, gd.d); box(t, 0, 10, 20, 4, ramp(C.woodD)); }, {}));
  return { back, front };
}
