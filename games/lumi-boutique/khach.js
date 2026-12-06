// Lumi Boutique: giá đồ của tiệm, khách và yêu cầu, cách chấm sao, tiền công + tip, cấp.
// Phần này không vẽ gì, chạy được cả trong node (máy kiểm kiem.mjs).
// Đồ lấy từ kho Fashionista (chỉ đọc, không sửa file Fashionista, không đọc ván Fashionista).
import { CATALOG } from "../fashionista/kho.js";

// ---------- giá đồ (Clair chốt 06/12: đầu game ~40 món thường, mở thêm giá bằng xu ở phiên sau) ----------
// 5 style đầu: casual, cute, office, sporty, vintage. Boho, street, y2k, elegant để dành cho giá mở thêm.
export const START_STOCK = {
  top: ["tee", "sailor", "sweater", "polo", "striped", "tank", "blouse", "buttonup", "peterpan", "cardigan"],
  bottom: ["shorts", "jeans", "slim", "hwShorts", "jogger"],
  skirt: ["pleated", "aline", "straightSkirt", "tennis", "midiAline"],
  dress: ["sundress", "tshirtDress", "shirtDress", "poloDress", "puffSleeveDress"],
  shoes: ["sneakers", "lowTop", "running", "maryjane", "loafers", "ballet", "slides", "boots"],
  acc: ["hat/beret", "hat/baseball", "bag/tote", "bag/backpack", "glasses/round", "necklace/ribbonChoker", "necklace/pearl"],
};
// ---------- giá mở thêm bằng xu (Clair chốt 4A 06/12; giá xu và thứ tự: phương án A, chờ Clair chốt) ----------
// style: giá style mới, mở thì thêm style đó vào danh sách khách đòi. lv: cấp tối thiểu để mua.
export const SHOP = [
  { id: "boho", style: "boho", price: 300, lv: 1, stock: {
    top: ["offshoulder", "chunkycardi", "longcardi"], bottom: ["flare"], skirt: ["tiered", "longTiered", "maxiStraight"],
    dress: ["wrapDress", "smockedDress"], shoes: ["espadrilles", "wedgeHeels"], acc: ["hat/sunhat", "bag/rattan", "bracelet/beaded"] } },
  { id: "street", style: "street", themes: ["concert"], price: 300, lv: 1, stock: {
    top: ["bomber", "oversizedhoodie", "denim"], bottom: ["baggy", "cargoPants", "skinny"], skirt: ["cargoSkirt"],
    dress: ["hoodieDress"], shoes: ["highTop", "dad", "combat"], acc: ["hat/bucket", "bag/sling", "necklace/chainN"] } },
  { id: "y2k", style: "y2k", themes: ["party", "concert"], price: 300, lv: 1, stock: {
    top: ["crop", "tube", "halter", "croppedhoodie"], bottom: ["denimShorts", "trackPants"], skirt: ["mini", "denimSkirt"],
    dress: ["bodycon"], shoes: ["platformSneakers", "chunky"], acc: ["clip/butterfly", "bag/miniBackpack", "necklace/chokerCharm"] } },
  { id: "elegant", style: "elegant", themes: ["party"], price: 300, lv: 1, stock: {
    top: ["turtleneck", "ruffle", "suit"], bottom: ["culottes"], skirt: ["pencil", "midiFlared", "maxiFlared"],
    dress: ["sheath", "columnDress"], shoes: ["pumps", "strappy", "kitten"], acc: ["bag/handbag", "earrings/drop", "glasses/catEye"] } },
  { id: "rare", rarity: "rare", themes: ["party", "concert"], price: 900, lv: 2, stock: {
    top: ["trench", "cable", "knitvest", "varsity", "puffer", "poncho", "lace"],
    bottom: ["laceShorts", "ruffleShorts", "paperbag", "palazzo", "ripped"],
    skirt: ["ruffleMulti", "laceSkirt", "boho", "kilt", "balloon"],
    dress: ["laceDress", "ruffleDress", "halterDress", "offShoulderDress", "idolDress", "jumpsuit"],
    shoes: ["western", "tassel", "ribbonHeels", "wedgeSneakers", "platformBoots"],
    acc: ["hat/floppy", "glasses/sunCat", "bag/heartBag", "bag/suitcase", "necklace/layered"] } },
  { id: "super", rarity: "super", themes: ["party"], price: 2500, lv: 4, stock: {
    top: ["victorian"], bottom: ["patchwork"], skirt: ["patchworkSkirt", "sheer"],
    dress: ["kimonoDress", "cheongsam", "classicLolita", "gown"], shoes: ["ethereal"], acc: ["hat/crown", "bracelet/statement"] } },
];
export const shopOf = (id) => SHOP.find((r) => r.id === id) || null;
// gộp giá đầu với các giá đã mở
export function stockWith(owned = []) {
  const out = {};
  for (const k of RACKS) out[k] = [...START_STOCK[k]];
  for (const id of owned) { const r = shopOf(id); if (r) for (const k of RACKS) for (const x of r.stock[k] || []) if (!out[k].includes(x)) out[k].push(x); }
  return out;
}
// style khách đòi được: 5 style đầu + style của các giá đã mở
export const stylesWith = (owned = []) => [...STYLES, ...owned.map((id) => shopOf(id)?.style).filter(Boolean)];
// dịp khách đòi được: 7 dịp đầu + dịp của các giá đã mở
export const themesWith = (owned = []) => ALL_THEMES.filter((t) => THEMES.includes(t) || owned.some((id) => (shopOf(id)?.themes || []).includes(t)));
// mua được không: "owned" đã mở, "level" chưa đủ cấp, "coins" thiếu xu, "ok"
export function canBuy(id, save, level) {
  const r = shopOf(id);
  if (!r || (save.racks || []).includes(id)) return "owned";
  if (level < r.lv) return "level";
  if (save.coins < r.price) return "coins";
  return "ok";
}

// các ô khách mặc (Clair chọn 3A): áo + quần hoặc chân váy, hoặc một bộ đầm; giày; thêm 1 phụ kiện tuỳ chọn
export const RACKS = ["top", "bottom", "skirt", "dress", "shoes", "acc"];
const BY_CODE = new Map(CATALOG.map((it) => [it.code, it]));
export const itemOf = (code) => BY_CODE.get(code) || null;
// danh sách món của từng giá, dạng mã "ô/tên" như kho Fashionista
export function stockOf(stock = START_STOCK) {
  const out = {};
  for (const k of RACKS) out[k] = (stock[k] || []).map((id) => (k === "acc" ? id : `${k}/${id}`)).filter((c) => BY_CODE.has(c));
  return out;
}

// ---------- yêu cầu của khách (Clair chọn 2A: một đề + một style) ----------
export const THEMES = ["school", "picnic", "beach", "date", "interview", "sports", "travel"];
// dịp mới Tiệc, Concert: chỉ có khi mở giá mang dịp đó (themes trong SHOP), ngày đầu giữ như bản đầu
export const ALL_THEMES = [...THEMES, "party", "concert"];
export const STYLES = ["casual", "cute", "office", "sporty", "vintage"];
export const EMOJI = { school: "🎒", picnic: "🧺", beach: "🏖️", date: "💕", interview: "💼", sports: "⚽", travel: "✈️", party: "🎉", concert: "🎤",
  casual: "👕", cute: "🎀", office: "👔", sporty: "👟", vintage: "🎞️",
  boho: "🌻", street: "🧢", y2k: "💿", elegant: "💎" };

// điểm một món: hợp đề +1, hợp style +1
export const pts = (it, req) => (it ? (it.themes.includes(req.theme) ? 1 : 0) + (it.styles.includes(req.style) ? 1 : 0) : 0);

// bộ đồ: { top, bottom, skirt, dress, shoes, acc } mỗi ô là mã "ô/tên" hoặc null
export function complete(o) {
  return !!(o && o.shoes && (o.dress || (o.top && (o.bottom || o.skirt))));
}
// phần chính của bộ (không tính phụ kiện)
const mainOf = (o) => (o.dress ? [o.dress, o.shoes] : [o.top, o.bottom || o.skirt, o.shoes]);

// Chấm sao: mỗi món chính tối đa 2 điểm (đề + style), phụ kiện là điểm cộng thêm.
// 3 sao: đủ ≥ 3/4 điểm tối đa của phần chính và có ít nhất một món hợp đề, một món hợp style.
// 2 sao: ≥ 40%. Còn lại 1 sao (khách vẫn mua, cozy, không có 0 sao).
export function score(o, req) {
  if (!complete(o)) return null;
  const main = mainOf(o).map(itemOf), acc = o.acc ? itemOf(o.acc) : null;
  const all = acc ? [...main, acc] : main;
  const total = all.reduce((n, it) => n + pts(it, req), 0), max = main.length * 2;
  const hasT = all.some((it) => it.themes.includes(req.theme)), hasS = all.some((it) => it.styles.includes(req.style));
  const stars = total >= max * 0.75 && hasT && hasS ? 3 : total >= max * 0.4 ? 2 : 1;
  return { stars, total, max };
}

// ---------- tiền ----------
// Lina ăn hoa hồng 1/4 giá món khách MUA (giá như tiệm bên Fashionista: thường 40, hiếm 120, rất hiếm 360) + tip theo sao.
// Clair chốt 06/12: khách mua nhiều hay ít tuỳ sao, làm ẩu thì ít tiền.
//   3 sao: mua hết bộ · 2 sao: chỉ mua món nào hợp đề hoặc hợp style (ít nhất 1 món) · 1 sao: chỉ mua 1 món hợp nhất.
export const COMMISSION = { common: 10, rare: 30, super: 90 };
export const TIP = [0, 0, 8, 20];
export function bought(o, stars, req) {
  const codes = [...mainOf(o), o.acc].filter(Boolean);
  if (stars >= 3 || !req) return codes;
  const P = (c) => pts(itemOf(c), req);
  const best = codes.reduce((b, c) => (P(c) > P(b) ? c : b), codes[0]);
  if (stars === 2) { const hit = codes.filter((c) => P(c) > 0); return hit.length ? hit : [best]; }
  return [best];
}
export function payFor(o, stars, req) {
  const codes = bought(o, stars, req), all = [...mainOf(o), o.acc].filter(Boolean).length;
  const sales = codes.reduce((n, c) => n + COMMISSION[itemOf(c).rarity], 0);
  return { sales, tip: TIP[stars] || 0, n: codes.length, of: all };
}

// ---------- cấp (Clair 06/12: số khách mỗi ca mở theo cấp, cấp đầu 4 khách) ----------
// điểm kinh nghiệm = tổng số sao đã nhận. Số mốc là tớ đặt tạm, Clair chỉnh được.
export const LEVELS = [
  { xp: 0, guests: 4 },
  { xp: 12, guests: 5 },
  { xp: 30, guests: 6 },
  { xp: 55, guests: 7 },
  { xp: 90, guests: 8 },
];
export function levelOf(xp) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].xp) i++;
  const next = LEVELS[i + 1] || null;
  return { level: i + 1, guests: LEVELS[i].guests, from: LEVELS[i].xp, to: next ? next.xp : null };
}
// chế độ ca bên Fashionista (3.3c): Lina không mua kệ bằng xu, kệ mở theo cấp việc (tớ đặt tạm, cùng thứ tự với cấp mở trong SHOP)
export const SHIFT_RACKS = [[], ["boho", "street"], ["boho", "street", "y2k", "elegant"], ["boho", "street", "y2k", "elegant", "rare"], ["boho", "street", "y2k", "elegant", "rare", "super"]];
export const shiftRacks = (level) => SHIFT_RACKS[Math.max(1, Math.min(SHIFT_RACKS.length, level)) - 1];

// ---------- ngẫu nhiên có hạt giống (mỗi ngày một chuỗi, chơi lại ngày đó vẫn ra cùng khách) ----------
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pickOne = (r, a) => a[Math.floor(r() * a.length)];

// bộ tốt nhất làm được với giá hiện có (để chỉ đưa ra yêu cầu nào làm được 3 sao)
export function bestFor(req, st) {
  const P = (c) => pts(itemOf(c), req);
  const top = (list) => (list.length ? Math.max(...list.map(P)) : -1);
  const bShoes = top(st.shoes), bAcc = Math.max(0, top(st.acc));
  if (bShoes < 0) return null;
  let best = null;
  const tryOutfit = (o) => { const s = score(o, req); if (s && (!best || s.stars > best.stars || (s.stars === best.stars && s.total > best.total))) best = { ...s, outfit: o }; };
  const bestOf = (list) => list.reduce((b, c) => (b == null || P(c) > P(b) ? c : b), null);
  const shoes = bestOf(st.shoes), acc = bAcc > 0 ? bestOf(st.acc) : null;
  for (const d of st.dress) tryOutfit({ dress: d, shoes, acc });
  for (const t of st.top) for (const lower of [...st.bottom, ...st.skirt]) {
    const isSkirt = lower.startsWith("skirt/");
    tryOutfit({ top: t, bottom: isSkirt ? null : lower, skirt: isSkirt ? lower : null, shoes, acc });
  }
  return best;
}
// các cặp (đề, style) hợp lẽ thường và làm được 3 sao với giá hiện có.
// Hợp lẽ thường: trên giá có ít nhất 2 món mang cả đề lẫn style đó (bỏ mấy cặp kỳ như "phỏng vấn + sporty").
export function feasible(st, styles = STYLES, themes = THEMES) {
  const all = RACKS.flatMap((k) => st[k] || []).map(itemOf), out = [];
  for (const theme of themes) for (const style of styles) {
    if (all.filter((it) => it.themes.includes(theme) && it.styles.includes(style)).length < 2) continue;
    const b = bestFor({ theme, style }, st);
    if (b && b.stars === 3) out.push({ theme, style });
  }
  return out;
}

// khách quen thỉnh thoảng ghé (Clair chọn 1A): Mira, Kai. Style yêu cầu lấy theo gu của họ, chỉ trong các style tiệm đang có.
export const REGULARS = [
  { id: "mira", styles: ["cute", "casual"] },
  { id: "kai", styles: ["sporty"] },
];
// danh sách khách của một ca: n khách, mỗi khách một yêu cầu; không lặp y hệt yêu cầu ngay trước
export function guestsFor(day, n, st, styles = STYLES, themes = THEMES) {
  const r = rng(day * 9973 + 7), ok = feasible(st, styles, themes), out = [], met = new Set();
  for (let i = 0; i < n; i++) {
    let who = null;
    if (day >= 2 && i > 0 && r() < 0.18) {
      const reg = pickOne(r, REGULARS);
      if (!met.has(reg.id)) { who = reg.id; met.add(reg.id); }
    }
    let pool = who ? ok.filter((q) => REGULARS.find((x) => x.id === who).styles.includes(q.style)) : ok;
    if (!pool.length) { who = null; pool = ok; }
    const prev = out[out.length - 1];
    // chọn style trước rồi mới chọn dịp, để style mới mở (ít cặp) vẫn hay được khách đòi như style cũ
    const draw = () => { const sts = [...new Set(pool.map((q) => q.style))], sty = pickOne(r, sts); return pickOne(r, pool.filter((q) => q.style === sty)); };
    let req = draw();
    if (prev && pool.length > 1) for (let k = 0; k < 4 && req.theme === prev.req.theme && req.style === prev.req.style; k++) req = draw();
    out.push({ who, req: { ...req }, seed: Math.floor(r() * 1e9) });
  }
  return out;
}

// tổng kết một ca
export function summary(done) {
  const sales = done.reduce((n, d) => n + d.sales, 0), tips = done.reduce((n, d) => n + d.tip, 0), stars = done.reduce((n, d) => n + d.stars, 0);
  return { served: done.length, sales, tips, stars, total: sales + tips };
}
