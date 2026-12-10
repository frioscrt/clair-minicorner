// Kiểm bằng máy chi phí sinh hoạt + hoá đơn tối + nợ (song/sinh-hoat.js): node games/fashionista/song/kiem-sinh-hoat.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as M from "./sinh-hoat.js";
import { dateOf } from "./lich.js";
import { makeSave, readSave } from "./luu.js";
import { charge } from "./lam-them.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const sun = [1, 2, 3, 4, 5, 6, 7, 8].find((d) => dateOf(d).weekday === 6), mon = sun + 1;

// ngày hoá đơn
eq("22:00 ngày 3 → ngày 3", M.billDay({ day: 3, min: 22 * 60 }), 3);
eq("1:30 ngày 4 (chưa ngủ) → ngày 3", M.billDay({ day: 4, min: 90 }), 3);
eq("thức khuya: 23:10 có, 22:59 không, 0:30 có", [M.isLate({ min: 23 * 60 + 10 }), M.isLate({ min: 22 * 60 + 59 }), M.isLate({ min: 30 })], [true, false, true]);

// mức phí căn hộ: 8–15 điện nước + 15 ăn; tiền nhà chỉ tối Chủ nhật
const nb = (o) => M.nightBill({ where: "home", bought: false, late: false, sew: false, ...o });
eq("căn hộ ngày thường, ngủ sớm: 8 điện nước + 15 ăn", nb({ day: mon }).total, 23);
eq("căn hộ thức khuya + may: điện nước 15", nb({ day: mon, late: true, sew: true }).lines.filter((l) => l.k !== "food").reduce((a, l) => a + l.n, 0), 15);
eq("tối Chủ nhật có tiền nhà 140", nb({ day: sun }).lines.find((l) => l.k === "rent")?.n, 140);
eq("ngày thường không có tiền nhà", nb({ day: mon }).lines.some((l) => l.k === "rent"), false);
eq("có Maple House: Chủ nhật không còn tiền nhà", nb({ day: sun, bought: true }).lines.some((l) => l.k === "rent"), false);
eq("ngủ ở Maple House: điện nước đắt hơn căn hộ", nb({ day: mon, where: "house", bought: true }).total > nb({ day: mon }).total, true);
eq("cả tuần ở căn hộ ≈ 45 xu/ngày (300–330/tuần)", (() => { let s = 0; for (let d = sun - 6; d <= sun; d++) s += nb({ day: d, late: d % 2 === 0 }).total; return s >= 300 && s <= 330; })(), true);

// sổ thu chi
let m = M.defaultMoney(mon);
m = M.logCoins(m, mon, "work", 90); m = M.logCoins(m, mon, "shop", -60); m = M.logCoins(m, mon, "work", 30); m = M.logCoins(m, mon, "lạ", 5);
eq("ghi thu/chi theo mục", [m.inc, m.out], [{ work: 120, other: 5 }, { shop: 60 }]);
eq("sang ngày mới sổ trắng", M.logCoins(m, mon + 1, "gift", 40).inc, { gift: 40 });
m = M.markSew(m, mon);
let r = M.payNight(m, 200, { day: mon, min: 23 * 60 + 30 }, { where: "home", bought: false });
eq("trả hoá đơn: thức khuya + may (điện 12, nước 3, ăn 15)", [r.coins, r.bill.total, r.bill.earned, r.bill.spent], [170, 30, 125, 60]);
const again = M.payNight(r.m, r.coins, { day: mon + 1, min: 2 * 60 }, { where: "home", bought: false });
eq("ngủ lại cùng đêm (qua 0:00) không trừ lần hai", [again.coins, again.again], [170, true]);
eq("ngày mới thì trừ tiếp", M.payNight(r.m, 170, { day: mon + 1, min: 21 * 60 }, { where: "home" }).coins, 147);
const old = M.cleanMoney(null, 7);
eq("ván cũ: ngày đầu ghi 'chưa ghi'", M.payNight(old, 100, { day: 7, min: 21 * 60 }, { where: "home" }).bill.part, 1);
eq("ván cũ: hôm sau ghi đủ", M.payNight(M.payNight(old, 100, { day: 7, min: 21 * 60 }, { where: "home" }).m, 100, { day: 8, min: 21 * 60 }, { where: "home" }).bill.part, 0);

// nợ
r = M.payNight(M.defaultMoney(sun), 50, { day: sun, min: 22 * 60 }, { where: "home", bought: false });
eq("tối Chủ nhật 50 xu: âm, ghi ngày bắt đầu nợ", [r.coins < 0, r.m.debt], [true, sun]);
let dm = r.m;
eq("sáng ngày 1 nợ: nhắn nhẹ, chưa gõ cửa", M.dunToday(dm, sun + 1, true), { days: 1, msg: 1, knock: false });
dm = M.sentDun(dm, 1);
eq("ngày 2: không nhắn thêm", M.dunToday(dm, sun + 2, true).msg, 0);
eq("ngày 3: nhắn gắt", M.dunToday(dm, sun + 3, true).msg, 3);
dm = M.sentDun(dm, 3);
eq("ngày 5: gõ cửa + tin bậc 5", M.dunToday(dm, sun + 5, true), { days: 5, msg: 5, knock: true });
eq("ở Maple House: không ai gõ cửa", M.dunToday(dm, sun + 5, false).knock, false);
dm = M.begUntil(M.sentDun(dm, 5), sun + 5);
eq("xin khất lần đầu: 2 ngày không gõ", [M.dunToday(dm, sun + 6, true).knock, M.dunToday(dm, sun + 7, true).knock, M.dunToday(dm, sun + 8, true).knock], [false, false, true]);
dm = M.begUntil(dm, sun + 8);
eq("xin khất lần hai: chỉ 1 ngày", [M.dunToday(dm, sun + 9, true).knock, M.dunToday(dm, sun + 10, true).knock], [false, true]);
eq("còn âm thì chưa hết nợ", M.clearDebt(dm, -1).m.debt, sun);
const cl = M.clearDebt(dm, 0);
eq("về 0 xu: hết nợ, có tin chốt", [cl.m.debt, cl.m.dun, cl.m.begs, cl.paid], [0, 0, 0, true]);
eq("nợ mà chưa bị nhắn thì không có tin chốt", M.clearDebt({ ...M.defaultMoney(), debt: 3, dun: 0 }, 10).paid, false);
eq("đang nợ thêm đêm nữa: giữ ngày bắt đầu nợ", M.payNight(r.m, r.coins, { day: sun + 1, min: 21 * 60 }, { where: "home" }).m.debt, sun);

// phạt ca không đẩy xu âm, không xoá nợ
eq("phạt ca: 10 xu phạt 30 → 0", charge(10, 30), 0);
eq("phạt ca khi đang nợ: giữ nguyên nợ", charge(-40, 30), -40);

// ván lưu: xu âm + sổ
const sv = makeSave({}, [], { day: 4, min: 600 }, { coins: -35, money: { ...M.defaultMoney(4), debt: 3, inc: { work: 60 } } });
const rd = readSave(JSON.parse(JSON.stringify(sv)));
eq("lưu và đọc xu âm", rd.coins, -35);
eq("lưu và đọc sổ", [rd.money.debt, rd.money.inc], [3, { work: 60 }]);
eq("ván chưa có sổ thì không ghi money", "money" in makeSave({}, [], { day: 4, min: 600 }, { coins: 5 }), false);

// câu Lina: chọn đúng tình huống
eq("câu: nợ > tiền nhà", M.quipKind({ left: -5, lines: [{ k: "rent" }], where: "home" }), "debt");
eq("câu: tối tiền nhà", M.quipKind({ left: 5, lines: [{ k: "rent" }], where: "home" }), "rent");

// phí theo cấp (3C)
eq("cấp 1 như cũ", nb({ day: mon, lv: 1 }).total, 23);
eq("phí tăng dần theo cấp", [1, 2, 3, 4, 5, 6].map((lv) => nb({ day: mon, lv }).total).every((v, i, a) => !i || v > a[i - 1]), true);
eq("cấp 6 tiền nhà 980/tuần", nb({ day: sun, lv: 6 }).lines.find((l) => l.k === "rent").n, 980);
eq("cấp lạ (0, 99) không vỡ", [nb({ day: mon, lv: 0 }).total, nb({ day: mon, lv: 99 }).total], [23, nb({ day: mon, lv: 6 }).total]);
eq("payNight dùng cấp", M.payNight(M.defaultMoney(mon), 500, { day: mon, min: 21 * 60 }, { where: "home", lv: 3 }).bill.total, nb({ day: mon, lv: 3 }).total);
// nợ thì mất quà sáng (2C)
eq("đang nợ: không có quà", M.giftBlocked({ debt: 3 }, -10), true);
eq("không nợ: có quà", [M.giftBlocked({ debt: 0 }, 10), M.giftBlocked({ debt: 0 }, 0)], [false, false]);

// ca cố ý sai: máy kiểm phải bắt được
eq("CỐ Ý SAI: ngày thường cũng có tiền nhà", nb({ day: mon }).lines.some((l) => l.k === "rent"), true, true);

console.log(`Sinh hoạt: ${ok} đạt, ${bad} sai${caught ? ", ca cố ý sai đã bị bắt" : ", MÁY KIỂM KHÔNG BẮT ĐƯỢC CA CỐ Ý SAI"}`);
if (bad || !caught) process.exit(1);
