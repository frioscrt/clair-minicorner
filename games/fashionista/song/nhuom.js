// Nhuộm đồ + số lượng món (Clair chốt 10/12, PR 1: chỉ có luật, chưa nối vào game; bảng duyệt ở thiet-ke/nhuom-do/bang-mau-chi-so.html).
// File luật thuần, không vẽ, không đụng ván lưu. Máy kiểm: node games/fashionista/song/kiem-nhuom.mjs
//
// Luật đã chốt:
//   - 20 màu nhuộm (DYES), mỗi màu thuộc một chỉ số: Sweet 6 · Chic 7 · Cool 7 (Clair "1 ok").
//   - Nhuộm đổi màu chính, tên thành "Tên (Màu)", chỉ số tính theo cách A (Clair "2A"): tổng điểm giữ nguyên,
//     nửa giữ theo chỉ số gốc của món (làm tròn lên, kiểu dáng được ưu tiên), nửa dồn vào chỉ số của màu.
//   - Nhuộm lại về màu gốc được (Clair "3 cho"): màu gốc = d null, chỉ số gốc, cùng giá.
//   - Mỗi món có 3 / 4 / 5 màu (thường / hiếm / rất hiếm), cố định theo mã món, đủ cả ba chỉ số,
//     bỏ màu quá giống màu gốc (Clair "4 ok"). Màu phụ chọn tự do lúc nhuộm, không tính chỉ số.
//   - Set Limited (đồ trong SETS) không nhuộm 20 màu: chỉ có bản gốc + bản song song (PR 4).
//     PR 4 (Clair chốt 10/12): bản song song làm cho 2 set Special Limited của máy Pearl (PARALLEL). Đổi ở Wren: 300 xu + 1 viên ngọc
//     của set (máy Pearl cứ 20 lượt quay banner đó chắc chắn ra 1 viên, song/gacha.js). Chỉ số giữ nguyên, tên thêm tên màu. Tóc nhuộm ở Lumi Curl (giá riêng).
//   - Giá (PR 5, Clair chốt 10/12 phương án A, giữ nguyên sau khi chạy thử 90 ngày): bằng giá món ở tiệm; tóc 80; song song 300.
import { STATS, statSum } from "../chi-so.js";
import { PRICE } from "./cua-hang.js";
import { SETS } from "../do/set/index.js";

export const DYES = [
  { k: "pastelPink", hex: "#ffd6e2", vi: "Hồng pastel", en: "Pastel pink", stat: "sweet" },
  { k: "pink", hex: "#ff9fb8", vi: "Hồng", en: "Pink", stat: "sweet" },
  { k: "babyBlue", hex: "#9fd0f0", vi: "Xanh baby", en: "Baby blue", stat: "sweet" },
  { k: "mint", hex: "#bfe3d0", vi: "Xanh mint", en: "Mint", stat: "sweet" },
  { k: "butter", hex: "#ffd36b", vi: "Vàng bơ", en: "Butter", stat: "sweet" },
  { k: "lilac", hex: "#c77dff", vi: "Tím lilac", en: "Lilac", stat: "sweet" },
  { k: "white", hex: "#ffffff", vi: "Trắng", en: "White", stat: "chic" },
  { k: "cream", hex: "#f4f1ec", vi: "Kem", en: "Cream", stat: "chic" },
  { k: "beige", hex: "#f2c6a0", vi: "Be", en: "Beige", stat: "chic" },
  { k: "navy", hex: "#33416e", vi: "Navy", en: "Navy", stat: "chic" },
  { k: "royal", hex: "#3d4f86", vi: "Xanh hoàng gia", en: "Royal blue", stat: "chic" },
  { k: "red", hex: "#e0485e", vi: "Đỏ", en: "Red", stat: "chic" },
  { k: "brown", hex: "#6a4332", vi: "Nâu", en: "Brown", stat: "chic" },
  { k: "black", hex: "#2b2230", vi: "Đen", en: "Black", stat: "cool" },
  { k: "plum", hex: "#5a4a7a", vi: "Tím đậm", en: "Plum", stat: "cool" },
  { k: "blue", hex: "#5d84c8", vi: "Xanh dương", en: "Blue", stat: "cool" },
  { k: "green", hex: "#3fae86", vi: "Xanh lá", en: "Green", stat: "cool" },
  { k: "lemon", hex: "#f2d36b", vi: "Vàng chanh", en: "Lemon", stat: "cool" },
  { k: "orange", hex: "#e86a3a", vi: "Cam", en: "Orange", stat: "cool" },
  { k: "hotPink", hex: "#ff7aa0", vi: "Hồng neon", en: "Hot pink", stat: "cool" },
];
export const DYE = Object.fromEntries(DYES.map((d) => [d.k, d]));
export const DYE_COUNT = { common: 3, rare: 4, super: 5 };
export const DYE_PRICE = { ...PRICE };        // Clair chốt 10/12: bằng giá món ở tiệm (40 / 120 / 360)
export const HAIR_DYE_PRICE = 80;             // Clair chốt 10/12: nhuộm tóc ở Lumi Curl
export const PARALLEL_PRICE = 300;            // Clair chốt 10/12: set Limited sang bản song song (PR 4)
export const PARALLEL_GEMS = 1;                // viên ngọc của set cần cho mỗi lần đổi (PR 4)
export const NEAR = 48;                       // hai màu cách nhau dưới số này (theo RGB) coi là "giống", không cho nhuộm

const LIMITED = new Set(SETS.map((s) => s.id));
// bản song song (PR 4, Clair chốt 10/12): set → { k: mã "màu", tên, ô màu }. Bảng màu vẽ ở ALT của file set (do/set/*.js).
// Tên Virtual "Noir Rouge" (Clair chốt 10/12; "bản hàng hiệu", đen + đỏ).
export const PARALLEL = {
  gala: { k: "galaAlt", set: "gala", hex: "#2e9a74", vi: "Ngọc lục bảo", en: "Emerald" },
  virtual: { k: "virtualAlt", set: "virtual", hex: "#c8203a", vi: "Noir Rouge", en: "Noir Rouge" },
};
export const PAR = Object.fromEntries(Object.values(PARALLEL).map((p) => [p.k, p]));
export const isPar = (d) => !!(d && PAR[d]);
// loại nhuộm của một món: tóc / set Limited / đồ thường (kể cả đồ pixel không phải Limited, đồng phục)
export const dyeKind = (it) => (LIMITED.has(it.set) ? "limited" : it.slot === "hair" ? "hair" : "normal");   // tóc của set Limited tính là Limited (bản song song)
export const dyePrice = (it) => dyeKind(it) === "hair" ? HAIR_DYE_PRICE : dyeKind(it) === "limited" ? PARALLEL_PRICE : DYE_PRICE[it.rarity] ?? DYE_PRICE.common;

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export function colorDist(a, b) { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); }
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }

// 3–5 màu nhuộm của món (mã màu, theo thứ tự trong DYES). Không nhuộm 20 màu được thì [].
export function dyesFor(it) {
  if (dyeKind(it) === "limited") return PARALLEL[it.set] ? [PARALLEL[it.set].k] : [];   // bản song song
  if (dyeKind(it) !== "normal") return [];
  const base = it.colors && it.colors[0];
  const cand = DYES.filter((d) => !base || colorDist(d.hex, base) >= NEAR)
    .map((d) => ({ d, h: hash(`${it.code}#${d.k}`) })).sort((a, b) => a.h - b.h).map((x) => x.d);
  const n = DYE_COUNT[it.rarity] || DYE_COUNT.common, pick = [];
  for (const s of STATS) { const d = cand.find((x) => x.stat === s); if (d) pick.push(d); }
  for (const d of cand) { if (pick.length >= n) break; if (!pick.includes(d)) pick.push(d); }
  return DYES.filter((d) => pick.includes(d)).map((d) => d.k);
}

// chia n điểm theo tỉ lệ chỉ số gốc (phần dư lớn nhất; bằng nhau thì theo thứ tự STATS)
function scale(stats, n) {
  const tot = statSum(stats), out = { sweet: 0, chic: 0, cool: 0 };
  if (!n) return out;
  if (!tot) { out[STATS[0]] = n; return out; }
  const raw = STATS.map((k) => ({ k, v: (stats[k] * n) / tot }));
  let left = n;
  for (const r of raw) { out[r.k] = Math.floor(r.v + 1e-9); left -= out[r.k]; }
  raw.sort((a, b) => (b.v - Math.floor(b.v + 1e-9)) - (a.v - Math.floor(a.v + 1e-9)) || STATS.indexOf(a.k) - STATS.indexOf(b.k));
  for (let i = 0; left > 0; i++, left--) out[raw[i % 3].k]++;
  return out;
}
// chỉ số của món sau khi nhuộm (cách A). d null / không có = màu gốc.
export function dyedStats(it, d) {
  if (!d || !DYE[d]) return { ...it.stats };
  const tot = statSum(it.stats), keep = Math.ceil(tot / 2), out = scale(it.stats, keep);
  out[DYE[d].stat] += tot - keep;
  return out;
}
// tên hiện: "Combat boots (Đen)" / "Combat boots (Black)"; màu gốc giữ tên gốc
export const dyeName = (name, d, lang = "vi") => { const x = d && (DYE[d] || PAR[d]); return x ? `${name} (${x[lang === "en" ? "en" : "vi"]})` : name; };

// ── Số lượng món ──
// stock: { "ô/mã": [cái, cái…] }, mỗi cái { d: mã màu | null (màu gốc), sub: [hex…] | null (màu phụ) }.
export const ORIGINAL = () => ({ d: null, sub: null });
export const countOf = (stock, code) => (stock[code] || []).length;
export const ownedOf = (stock) => Object.keys(stock).filter((c) => stock[c].length).sort();   // cho chỗ cũ còn đọc danh sách mã
export function stockFromOwned(owned = []) { const s = {}; for (const c of owned) (s[c] ||= []).push(ORIGINAL()); return s; }
// mua / quay / nhận thêm một cái màu gốc
export function addCopy(stock, code) { return { ...stock, [code]: [...(stock[code] || []), ORIGINAL()] }; }
// nhuộm cái thứ i của món sang màu d (null = về màu gốc), màu phụ sub. Sai thì trả null, stock cũ giữ nguyên.
export function dyeCopy(stock, it, i, d, sub = null) {
  const list = stock[it.code];
  if (!list || !list[i]) return null;
  if (d !== null && !dyesFor(it).includes(d)) return null;
  if (sub !== null && !(Array.isArray(sub) && sub.every((h) => /^#[0-9a-f]{6}$/i.test(h)))) return null;
  const next = list.slice(); next[i] = { d, sub: sub ? sub.slice() : null };
  return { ...stock, [it.code]: next };
}
// đọc stock từ ván lưu: bỏ mã không còn trong kho, màu lạ thành màu gốc, màu phụ hỏng thành null
export function cleanStock(raw, itemOf) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [code, list] of Object.entries(raw)) {
    const it = itemOf(code); if (!it || !Array.isArray(list)) continue;
    const ok = new Set(dyesFor(it));
    const copies = list.filter((c) => c && typeof c === "object").map((c) => ({
      d: ok.has(c.d) ? c.d : null,
      sub: Array.isArray(c.sub) && c.sub.every((h) => /^#[0-9a-f]{6}$/i.test(h)) ? c.sub.slice() : null,
    }));
    if (copies.length) out[code] = copies;
  }
  return out;
}

// ── PR 2: nối vào game ──
// owned (Set mã) vẫn là danh sách "có món này"; stock giữ từng cái. Mọi chỗ cũ thêm/bớt owned thì syncStock bù:
// mã mới có trong owned → thêm một cái màu gốc; mã không còn trong owned → bỏ.
export function syncStock(stock, owned) {
  let out = stock, ch = false;
  for (const c of owned) if (!(out[c] && out[c].length)) { if (!ch) { out = { ...out }; ch = true; } out[c] = [ORIGINAL()]; }
  for (const c of Object.keys(out)) if (!owned.has(c)) { if (!ch) { out = { ...out }; ch = true; } delete out[c]; }
  return out;
}
// màu vẽ của một cái: null = màu mặc định của món; có nhuộm thì màu chính = màu nhuộm, màu phụ = sub (thiếu thì giữ màu gốc)
export function copyColors(it, c) {
  if (!c || (!c.d && !c.sub) || isPar(c.d)) return null;   // bản song song: màu theo bảng ALT của set, không qua colors
  const out = (it.colors || []).slice();
  if (c.d && DYE[c.d]) out[0] = DYE[c.d].hex;
  if (c.sub) c.sub.forEach((h, i) => { if (i + 1 < out.length) out[i + 1] = h; });
  return out;
}
// ô trong look khi mặc cái này: { id, d?, sub?, colors? }
export function copySlot(it, c) {
  const v = { id: it.id }, col = copyColors(it, c);
  if (c && c.d) v.d = c.d;
  if (c && isPar(c.d)) v.p = 1;   // lina-hd.js vẽ bảng màu ALT của set
  if (c && c.sub) v.sub = c.sub.slice();
  if (col) v.colors = col;
  return v;
}
const sameCopy = (a, b) => (a.d || null) === (b.d || null) && JSON.stringify(a.sub || null) === JSON.stringify(b.sub || null);
// cái nào trong stock khớp với ô đang mặc (theo màu nhuộm + màu phụ); không khớp thì -1
export const copyIndex = (stock, code, v) => (stock[code] || []).findIndex((c) => v && sameCopy(c, v));
// món khi tính điểm: có nhuộm thì chỉ số theo màu (cách A). v = ô trong look.
export function wornAs(it, v) {
  if (!it || !v || !v.d || !DYE[v.d] || dyeKind(it) !== "normal" || !it.stats) return it;
  return { ...it, stats: dyedStats(it, v.d), dye: v.d };
}
// nắn look cho khớp tủ thật: món có trong stock mà ô mặc không khớp cái nào thì mặc cái đầu (bỏ màu tự chọn kiểu cũ).
// Tóc chưa nhuộm theo luật này (tóc nhuộm ở Lumi Curl, làm sau) nên để nguyên. Món không có trong stock (đồ mượn) để nguyên.
export function fitLook(look, stock, itemOf) {
  if (!look) return look;
  const out = { ...look };
  for (const k in out) {
    const v = out[k];
    if (k === "hair" && v && v.id) {   // tóc set Limited: bản song song chỉ khi thật có cái song song trong tủ
      const it = itemOf(`hair/${v.id}`), list = (it && stock[it.code]) || [], par = list.some((c) => isPar(c.d));
      if (v.p && !par) { const { p, d, ...rest } = v; out[k] = rest; }
      continue;
    }
    if (k === "hair" || !v || typeof v !== "object" || !v.id) continue;
    const it = itemOf(`${k}/${v.id}`), list = it && stock[it.code];
    if (!list || !list.length) continue;
    out[k] = copySlot(it, list[Math.max(0, copyIndex(stock, it.code, v))]);   // vẽ lại màu theo cái thật (màu tự chọn kiểu cũ bị bỏ)
  }
  return out;
}

// ── PR 4: bản song song set Limited ──
// ô tóc khi mặc cái này: giữ màu tóc Lina, thêm p/d nếu là bản song song
export function hairSlot(hair, c) { const { p, d, ...rest } = hair || {}; return c && isPar(c.d) ? { ...rest, d: c.d, p: 1 } : rest; }
// có đủ mọi món của set ở bản song song chưa (codes = mã món của set)
export function parallelDone(stock, setId, codes) {
  const k = PARALLEL[setId]?.k; if (!k || !codes.length) return false;
  return codes.every((c) => (stock[c] || []).some((x) => x.d === k));
}
