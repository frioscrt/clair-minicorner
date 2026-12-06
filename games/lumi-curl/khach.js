// Lumi Curl · khách, cấp, mở dịch vụ theo cấp, tổng kết ngày. Không vẽ, không đụng DOM.
import { CUTS, FORMS, COLORS, NATURAL, PASTEL, ACCS, needsForm, lenOf, showId, servicesFor } from "./dich-vu.js";

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const one = (r, a) => a[Math.floor(r() * a.length)];

// cấp theo tổng sao; số khách mỗi ngày tăng theo cấp (số mốc tớ đặt tạm, Clair chỉnh ở đây)
export const LEVELS = [
  { level: 1, xp: 0, guests: 3 }, { level: 2, xp: 9, guests: 4 }, { level: 3, xp: 24, guests: 5 },
  { level: 4, xp: 45, guests: 6 }, { level: 5, xp: 72, guests: 7 },
];
export function levelOf(xp) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].xp) i++;
  return { ...LEVELS[i], from: LEVELS[i].xp, to: LEVELS[i + 1] ? LEVELS[i + 1].xp : null };
}
// dụng cụ trên xe đẩy và cấp mở
export const TOOLS = [
  { id: "wash", lv: 1 }, { id: "cut", lv: 1 }, { id: "perm", lv: 2 }, { id: "dye", lv: 3 },
  { id: "dry", lv: 1 }, { id: "updo", lv: 4 }, { id: "acc", lv: 4 },
];
export const PASTEL_LV = 5;
export const toolOpen = (id, lv) => lv >= TOOLS.find((t) => t.id === id).lv;
export const colorsFor = (lv) => (lv >= PASTEL_LV ? [...NATURAL, ...PASTEL] : lv >= 3 ? NATURAL : []);

// ---------- một khách: tóc lúc vào + ảnh mẫu khách muốn ----------
export function makeGuest(seed, lv) {
  const r = rng(seed);
  const len = r() < 0.75 ? 4 : 3;
  const from = { cut: one(r, Object.keys(CUTS).filter((c) => CUTS[c] === len)), tex: "straight", form: null, acc: null,
    color: one(r, NATURAL), washed: false, wet: false, treat: false };
  if (lv >= 2 && r() < 0.35) from.tex = len === 4 && r() < 0.5 ? "curly" : "wavy";
  const want = { ...from };
  // búi/tết (cấp 4): giữ độ dài, không cần cắt
  if (lv >= 4 && r() < 0.45) want.form = one(r, Object.keys(FORMS).filter((f) => FORMS[f] <= len));
  else {
    // cắt: kiểu khác, không dài hơn (cấp 1 luôn phải cắt)
    if (lv === 1 || r() < 0.75) want.cut = one(r, Object.keys(CUTS).filter((c) => c !== from.cut && CUTS[c] <= len));
    if (lenOf(want.cut) <= 2) want.tex = "straight";
    if (lenOf(want.cut) === 3 && want.tex === "curly") want.tex = "wavy";
    // uốn/duỗi (cấp 2)
    if (lv >= 2 && lenOf(want.cut) >= 3 && r() < 0.5) {
      const opts = (lenOf(want.cut) === 4 ? ["straight", "wavy", "curly"] : ["straight", "wavy"]).filter((t) => t !== want.tex);
      want.tex = one(r, opts);
    }
  }
  if (lv >= 3 && r() < 0.5) want.color = one(r, colorsFor(lv).filter((c) => c !== from.color && (lv < PASTEL_LV || r() < 0.5 || COLORS[c].pastel)));
  if (lv >= 4 && r() < 0.5) want.acc = one(r, ACCS.filter((a) => !needsForm(a) || want.form));
  want.treat = r() < 0.3;
  // chắc chắn có đổi dáng tóc
  if (showId(want) === showId(from)) want.cut = one(r, Object.keys(CUTS).filter((c) => CUTS[c] < len)), want.tex = "straight", want.form = null, want.acc = needsForm(want.acc) ? null : want.acc;
  return { seed, from, want, services: servicesFor(from, want) };
}
export const guestsFor = (day, n, lv) => Array.from({ length: n }, (_, i) => makeGuest(day * 1009 + i * 97 + 13, lv));

export function summary(done) {
  const s = { served: done.length, stars: 0, fees: 0, tips: 0 };
  for (const d of done) { s.stars += d.stars; s.fees += d.fee; s.tips += d.tip; }
  s.total = s.fees + s.tips;
  return s;
}
