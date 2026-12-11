// Chỉ số đồ (Đợt 3, phiên 3.2, Clair chốt 06/12): 🌸 Sweet · 💎 Chic · ⚡ Cool, và nhãn ✨ Dreamy.
// Máy tự tính cho mọi món theo độ hiếm và style; Clair thấy món nào sai thì sửa tay ở STAT_FIX bên dưới.
//   Tổng điểm một món theo độ hiếm: thường 2–4, hiếm 5–7, rất hiếm 8–10 (số cụ thể cố định theo mã món).
//   Style → chỉ số: cute, boho = Sweet · elegant, office, vintage = Chic · street, sporty, y2k, gothic, virtual = Cool · casual chia đều 3 chỉ số.
//   (gothic, virtual thêm 11/12, Clair chốt cả hai Cool)
//   Món nhiều style chia điểm cho các chỉ số (chia đều theo style, làm tròn sao cho tổng vẫn đúng).
// ✨ Dreamy chỉ là nhãn, không cộng điểm: đồ fantasy, theo mùa, Halloween (đồ giới hạn). Những món này tính chỉ số theo
// style thường đi kèm; 3 món chỉ có fantasy thì xếp tay ở STYLE_FIX. Sau này vài sự kiện giới hạn đòi bộ có ít nhất x món Dreamy.
// File này chỉ đọc nhãn món (the.js), không đụng code vẽ. Dữ liệu món (kho.js CATALOG) chỉ được THÊM trường stats + dreamy.

export const STATS = ["sweet", "chic", "cool"];
// Icon chỉ số trong game vẽ bằng pixel ở icon-chi-so.js (statIcon). Emoji dưới đây chỉ còn cho chỗ chỉ có chữ thuần.
export const STAT_ICON = { sweet: "🌸", chic: "💎", cool: "⚡" };
export const STAT_NAME = { sweet: "Sweet", chic: "Chic", cool: "Cool" };
export const STYLE_STAT = {
  cute: "sweet", boho: "sweet",
  elegant: "chic", office: "chic", vintage: "chic",
  street: "cool", sporty: "cool", y2k: "cool", gothic: "cool", virtual: "cool",
  casual: "all",
};
export const RANGE = { common: [2, 4], rare: [5, 7], super: [8, 10] };

// 3 món chỉ có style fantasy: Claude xếp tạm (Clair sửa được)
export const STYLE_FIX = {
  "dress/witchDress": ["elegant", "gothic"],   // váy phù thuỷ dài, đen tím: Chic + Cool (Clair 11/12: tính Cool như món gothic khác)
  "socks/armored": ["street"],       // tất giáp: Cool
  "hat/witch": ["vintage"],          // mũ phù thuỷ: Chic
};
// Clair sửa tay chỉ số của món: "ô/mã": { sweet, chic, cool }. Ghi ở đây là thắng mọi phép tính bên trên.
export const STAT_FIX = {
};

export const isDreamy = (styles = [], themes = []) =>
  styles.some((s) => s === "fantasy" || s === "seasonal") || themes.includes("halloween");

// số cố định theo mã món (không đổi giữa các lần mở game)
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }

export function totalFor(code, rarity) {
  const [a, b] = RANGE[rarity] || RANGE.common;
  return a + (hash(code) % (b - a + 1));
}
// chia `total` điểm theo các style: mỗi style một phần bằng nhau, casual chia đều 3 chỉ số; làm tròn theo phần dư lớn nhất
export function splitStats(total, styles) {
  const w = { sweet: 0, chic: 0, cool: 0 };
  const real = styles.filter((s) => STYLE_STAT[s]);
  if (!real.length) { for (const k of STATS) w[k] = 1 / 3; }
  else for (const s of real) {
    const k = STYLE_STAT[s];
    if (k === "all") for (const x of STATS) w[x] += 1 / 3 / real.length;
    else w[k] += 1 / real.length;
  }
  const raw = STATS.map((k) => ({ k, v: w[k] * total })), out = { sweet: 0, chic: 0, cool: 0 };
  let left = total;
  for (const r of raw) { r.v = Math.round(r.v * 1e6) / 1e6; out[r.k] = Math.floor(r.v); left -= out[r.k]; }
  // phần dư: ưu tiên dư lớn, bằng nhau thì theo thứ tự style của món (style đứng đầu là chính)
  const order = real.map((s) => STYLE_STAT[s]).filter((k) => k !== "all");
  const rem = (r) => Math.round((r.v - Math.floor(r.v)) * 1e6);
  raw.sort((x, y) => rem(y) - rem(x) || idx(order, x.k) - idx(order, y.k) || STATS.indexOf(x.k) - STATS.indexOf(y.k));
  for (let i = 0; left > 0; i = (i + 1) % raw.length) { out[raw[i].k]++; left--; }
  return out;
}
const idx = (a, k) => { const i = a.indexOf(k); return i < 0 ? 99 : i; };

// chỉ số của một món theo mã và nhãn
export function statsOf(code, tags) {
  if (STAT_FIX[code]) return { sweet: 0, chic: 0, cool: 0, ...STAT_FIX[code] };
  const styles = STYLE_FIX[code] || (tags.styles || []);
  return splitStats(totalFor(code, tags.rarity), styles);
}
export const statSum = (st) => (st ? st.sweet + st.chic + st.cool : 0);
// chỉ số cả bộ: cộng mọi món (danh sách món theo kho), bỏ tóc vì tóc luôn mặc
export function lookStats(items) {
  const out = { sweet: 0, chic: 0, cool: 0, dreamy: 0 };
  for (const it of items) {
    if (!it || it.slot === "hair") continue;
    if (it.stats) for (const k of STATS) out[k] += it.stats[k];
    if (it.dreamy) out.dreamy++;
  }
  return out;
}
