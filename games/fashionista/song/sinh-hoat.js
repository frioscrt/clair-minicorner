// Chi phí sinh hoạt + hoá đơn tối (Clair chốt 10/12: 1A 2A 3A + drama đòi nợ, 4 ok, 5A). Chỉ là phép tính, không vẽ gì; máy kiểm: song/kiem-sinh-hoat.mjs.
// - Mỗi tối lúc ngủ trừ ăn uống + điện + nước; tối Chủ nhật trả thêm tiền thuê cả tuần (chỉ khi chưa có Maple House).
// - Điện tăng khi thức quá 23:00 và hôm có may đồ. Ngủ ở đâu tính điện nước nơi đó (căn hộ / Maple House).
// - Xu được âm (= nợ). Còn nợ thì không mua đồ, không gacha (giá > 0 luôn lớn hơn số xu âm); kiếm được xu thì tự trừ vào nợ.
// - Sổ thu chi trong ngày: money.inc / money.out theo mục, tính theo "ngày hoá đơn" (sau 0:00 mà chưa ngủ vẫn là ngày hôm trước).
// Mọi con số là số TẠM (Clair ok 10/12), chỉnh ở RATES.
import { WAKE } from "./dong-ho.js";
import { dateOf } from "./lich.js";

export const RATES = {
  food: 15,                         // ăn uống mỗi ngày
  rent: 140,                        // tiền thuê căn hộ mỗi tuần (≈ 20/ngày), trả tối Chủ nhật
  home: { elec: 5, late: 4, sew: 3, water: 3 },    // căn hộ: điện nước 8–15/ngày
  house: { elec: 9, late: 5, sew: 4, water: 6 },   // Maple House: nhà to, điện nước 15–24/ngày (không còn tiền thuê)
};
// 10/12 (Clair chọn 3C): phí tăng theo cấp (nhà thuê đắt dần, ăn sang hơn). Hệ số nhân mọi khoản ở RATES, số TẠM.
//   Cấp 1 ≈ 45 xu/ngày ở căn hộ → cấp 6 ≈ 300 xu/ngày (khoảng 10–15% thu nhập người chơi đều tay theo máy chạy thử).
export const LV_MULT = [1, 1.4, 2.2, 3.4, 5, 7];
export const multOf = (lv) => LV_MULT[Math.max(1, Math.min(LV_MULT.length, Math.floor(+lv) || 1)) - 1];
export const LATE_AT = 23 * 60;     // thức quá 23:00 thì tốn thêm điện
export const RENT_DAY = 6;          // weekday 6 = Chủ nhật (song/lich.js: 0 = thứ Hai)

// mục thu/chi trong sổ (tên hiện ở song/chu-sinh-hoat.js, khoá "billCat")
export const CATS = ["work", "photo", "runway", "quest", "gift", "favor", "garden", "shop", "gacha", "food", "home", "sew", "dye", "other"];   // "dye": nhuộm đồ ở Wren (PR 2 nhuộm, 10/12)

// ngày hoá đơn: từ 0:00 tới trước 7:00 vẫn tính cho ngày hôm trước (đêm ấy chưa ngủ)
export const billDay = (t) => Math.max(1, t.min < WAKE ? t.day - 1 : t.day);
// thức khuya: giờ đi ngủ từ 23:00 trở đi, hoặc đã qua nửa đêm
export const isLate = (t) => t.min >= LATE_AT || t.min < WAKE;

export const defaultMoney = (day = 1) => ({ day, inc: {}, out: {}, sew: 0, part: 0, billed: 0, last: null, debt: 0, dun: 0, beg: 0, begs: 0 });
const nat = (v) => (Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : 0);
const book = (o) => { const r = {}; if (o && typeof o === "object") for (const k of CATS) if (nat(o[k])) r[k] = nat(o[k]); return r; };
// ván cũ chưa có sổ: part = ngày đầu ghi dở (hoá đơn ghi "chưa ghi" cho thu/chi)
export function cleanMoney(m, day = 1) {
  if (!m || typeof m !== "object") return { ...defaultMoney(day), part: day };
  const last = m.last && typeof m.last === "object" ? m.last : null;
  return { day: nat(m.day) || day, inc: book(m.inc), out: book(m.out), sew: m.sew ? 1 : 0, part: nat(m.part), billed: nat(m.billed), last,
    debt: nat(m.debt), dun: nat(m.dun), beg: nat(m.beg), begs: nat(m.begs) };
}
// sang ngày hoá đơn mới thì sổ trắng
const roll = (m, day) => (m.day === day ? m : { ...m, day, inc: {}, out: {}, sew: 0, part: m.part && m.part >= day ? m.part : 0 });

// ghi một lần xu đổi: n > 0 là thu, n < 0 là chi
export function logCoins(m, day, cat, n) {
  n = Math.round(+n || 0); const k = CATS.includes(cat) ? cat : "other";
  const s = roll(m, day); if (!n) return s;
  const side = n > 0 ? "inc" : "out";
  return { ...s, [side]: { ...s[side], [k]: (s[side][k] || 0) + Math.abs(n) } };
}
export const markSew = (m, day) => ({ ...roll(m, day), sew: 1 });
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);

// hoá đơn sinh hoạt của một đêm. where: "home" (căn hộ) | "house" (Maple House); bought: đã có Maple House chưa
export function nightBill({ day, where, late, sew, bought, lv = 1 }) {
  const R = where === "house" ? RATES.house : RATES.home, k = multOf(lv), x = (n) => Math.round(n * k);
  const rent = !bought && dateOf(day).weekday === RENT_DAY ? x(RATES.rent) : 0;
  const elec = x(R.elec + (late ? R.late : 0) + (sew ? R.sew : 0)), water = x(R.water), food = x(RATES.food);
  const lines = [rent && { k: "rent", n: rent }, { k: "elec", n: elec }, { k: "water", n: water }, { k: "food", n: food }].filter(Boolean);
  return { lines, total: lines.reduce((a, l) => a + l.n, 0), where: where === "house" ? "house" : "home", lv: Math.max(1, Math.floor(+lv) || 1) };
}

// đi ngủ: trừ hoá đơn một lần cho ngày hoá đơn. Đã trả đêm đó (tải lại giữa chừng, ngủ hai lần) thì không trừ nữa, trả lại tờ cũ.
// Trả { m, coins, bill } — bill gồm cả sổ thu chi để vẽ tờ biên lai.
export function payNight(m, coins, t, { where, bought, late, lv } = {}) {
  const day = billDay(t), s = roll(m, day);
  if (s.billed >= day && s.last && s.last.day === day) return { m: s, coins, bill: s.last, again: true };
  const nb = nightBill({ day, where, late: late ?? isLate(t), sew: s.sew, bought, lv });
  const after = coins - nb.total;
  const bill = { day, ...nb, inc: s.inc, out: s.out, part: s.part === day ? 1 : 0, earned: sum(s.inc), spent: sum(s.out), before: coins, left: after };
  let debt = s.debt;
  if (after < 0 && !debt) debt = day;           // nợ từ đêm nay
  if (after >= 0) debt = 0;
  return { m: { ...s, billed: day, last: bill, debt, ...(debt ? {} : { dun: 0, beg: 0, begs: 0 }) }, coins: after, bill };
}

// ---------- đòi nợ ----------
// số ngày nợ tính vào buổi sáng: sáng đầu tiên sau đêm bị âm là ngày 1
export const debtDays = (m, day) => (m.debt ? Math.max(0, day - m.debt) : 0);
// bậc tin đòi nợ: ngày 1 nhắc nhẹ, ngày 3 gắt, ngày 5 trở đi tới gõ cửa (chủ nhà) / dọa cắt điện (công ty điện nước)
export const DUN = [{ at: 1, n: 1 }, { at: 3, n: 3 }, { at: 5, n: 5 }];
export const BEG_DAYS = 2, BEG_DAYS_2 = 1;    // xin khất lần đầu 2 ngày, lần sau chỉ 1 ngày
// sáng nay: tin nào cần gửi (bậc chưa gửi cao nhất đã tới), có gõ cửa không. landlord = còn ở căn hộ thuê (chưa có Maple House)
export function dunToday(m, day, landlord) {
  const d = debtDays(m, day); if (!d) return { days: 0, msg: 0, knock: false };
  const due = DUN.filter((x) => d >= x.at && x.n > m.dun).pop();
  const knock = landlord && d >= 5 && !(m.beg && day <= m.beg);
  return { days: d, msg: due ? due.n : 0, knock };
}
// 10/12 (Clair chọn 2C): còn nợ thì sáng không có quà
export const giftBlocked = (m, coins) => coins < 0 && !!m.debt;
export const sentDun = (m, n) => ({ ...m, dun: Math.max(m.dun, n) });
// xin khất: ngày cuối được hoãn
export const begUntil = (m, day) => ({ ...m, beg: day + (m.begs ? BEG_DAYS_2 : BEG_DAYS), begs: m.begs + 1 });
// xu về lại ≥ 0 giữa ngày: hết nợ. Trả { m, paid } (paid = đã từng bị nhắn đòi, cần tin chốt)
export function clearDebt(m, coins) {
  if (!m.debt || coins < 0) return { m, paid: false };
  return { m: { ...m, debt: 0, dun: 0, beg: 0, begs: 0 }, paid: m.dun > 0 };
}

// câu Lina tự nói dưới tờ hoá đơn: chọn theo tình huống, xoay theo ngày
export function quipKind(bill) {
  if (bill.left < 0) return "debt";
  if (bill.lines.some((l) => l.k === "rent")) return "rent";
  if (bill.where === "house") return "house";
  if (bill.part) return "plain";
  if (bill.spent > bill.earned && bill.spent > 0) return "spend";
  if (bill.earned - bill.spent - bill.total >= 150) return "good";
  return "plain";
}
