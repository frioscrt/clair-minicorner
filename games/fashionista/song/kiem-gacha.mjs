// Kiểm bằng máy máy gacha đặc biệt Glass Office (song/gacha.js) + tháng trong lịch: node games/fashionista/song/kiem-gacha.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as G from "./gacha.js";
import { monthOf, firstSunday, isFirstSunday, nextFirstSunday, dateOf } from "./lich.js";
import { CATALOG } from "../kho.js";
import { readSave, makeSave } from "./luu.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
// số ngẫu nhiên lặp theo danh sách cho trước
const seq = (...xs) => { let i = 0; return () => xs[i++ % xs.length]; };
const seeded = (s) => () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };

// ---- tháng ----
eq("tháng: ngày 1, 14, 15, 28, 29", [1, 14, 15, 28, 29].map(monthOf), [1, 1, 2, 2, 3]);
eq("Chủ nhật đầu tháng 1, 2, 3", [1, 2, 3].map(firstSunday), [7, 21, 35]);
eq("Chủ nhật đầu tháng là Chủ nhật", [1, 2, 3, 4, 5].every((m) => dateOf(firstSunday(m)).weekday === 6), true);
eq("ngày 14 là Chủ nhật nhưng không phải Chủ nhật đầu", [isFirstSunday(7), isFirstSunday(14), isFirstSunday(21)], [true, false, true]);
eq("ngày mở tới", [nextFirstSunday(1), nextFirstSunday(7), nextFirstSunday(8), nextFirstSunday(22)], [7, 7, 21, 35]);

// ---- ván + mở khoá ----
const owned0 = new Set();
let g = G.defaultGacha();
const T = (day, min = 600) => ({ day, min });
eq("chưa banner thì máy phủ vải", G.status(g, T(7)), "covered");
g = G.launch(g, 10);
eq("đêm ra mắt: mở Gala, 1 vé, mở thêm ngày 10", [g.unlocked, g.tickets, g.extra], [["gala"], 1, [10]]);
eq("ngày ra mắt mở (thứ Tư)", G.status(g, T(10, 19 * 60)), "open");
eq("ngày thường đóng", G.status(g, T(11)), "closed");
eq("Chủ nhật đầu tháng mở", G.status(g, T(21)), "open");
eq("ngoài giờ", [G.status(g, T(21, 7 * 60)), G.status(g, T(21, 22 * 60))], ["hours", "hours"]);
eq("ngày mở tới (từ ngày 11)", G.nextOpen(g, 11), 21);
eq("mở khoá Virtual xếp đúng thứ tự", G.unlock(G.unlock(G.defaultGacha(), "virtual"), "gala").unlocked, ["gala", "virtual"]);
eq("banner lạ không mở", G.unlock(g, "abc").unlocked, ["gala"]);
eq("Gala có 10 món, Virtual 11 món", [G.setCodes("gala", CATALOG).length, G.setCodes("virtual", CATALOG).length], [10, 11]);

// ---- vé ----
let r = G.buyTickets(g, T(11), 1, 999);
eq("ngày đóng không mua được vé", [r.ok, r.why], [false, "closed"]);
r = G.buyTickets(g, T(21), 10, 5000);
eq("mua 10 vé", [r.ok, r.g.tickets, r.coins], [true, 11, 5000 - 1200]);
eq("quá 10 vé/ngày", G.buyTickets(r.g, T(21), 1, 5000).why, "limit");
eq("sang ngày mở sau mua lại được", G.buyTickets(r.g, T(35), 2, 5000).ok, true);
eq("thiếu xu", G.buyTickets(g, T(21), 2, 200).why, "coins");

// ---- quay ----
const rich = { ...G.giveTickets(g, 100) };
r = G.pull(rich, "gala", T(11), owned0, 0, CATALOG);
eq("ngày đóng không quay", r.why, "closed");
eq("hết vé không quay", G.pull({ ...g, tickets: 0 }, "gala", T(21), owned0, 0, CATALOG).why, "ticket");
eq("banner chưa mở không quay", G.pull(rich, "virtual", T(21), owned0, 0, CATALOG).why, "banner");
// x = 0.01 → món set; món thứ 0 của set
r = G.pull(rich, "gala", T(21), owned0, 0, CATALOG, seq(0.01, 0));
eq("ra món set, có thêm vào đồ, bảo hiểm về 0", [r.loot.kind, r.loot.dup, r.owned.has(r.loot.code), r.g.pity.gala || 0, r.g.tickets], ["set", false, true, 0, 100]);
const r2 = G.pull(r.g, "gala", T(21), r.owned, 0, CATALOG, seq(0.01, 0));
eq("ra trùng thành 10 mảnh", [r2.loot.dup, G.shardsOf(r2.g, "gala")], [true, 10]);
// x = 0.10 → món hiếm chưa có
r = G.pull(rich, "gala", T(21), owned0, 0, CATALOG, seq(0.10, 0.5));
const it = CATALOG.find((c) => c.code === r.loot.code);
eq("ra món hiếm trong kho, không giới hạn, không tóc", [r.loot.kind, it.rarity, it.slot !== "hair", !(it.styles || []).includes("fantasy")], ["item", "rare", true, true]);
eq("lượt trượt +1 mảnh, bảo hiểm +1", [G.shardsOf(r.g, "gala"), r.g.pity.gala], [1, 1]);
eq("món kho mới: dup = false", r.loot.dup, false);
// PR 3 (Clair chốt 10/12): có hết món thường vẫn ra món, trùng thì +1 cái, không bù xu
const allCommon = new Set(CATALOG.filter((c) => c.rarity === "common").map((c) => c.code));
r = G.pull(rich, "gala", T(21), allCommon, 5, CATALOG, seq(0.5, 0.5));
eq("có hết món thường: vẫn ra món, dup, xu giữ nguyên", [r.loot.kind, r.loot.dup, r.coins], ["item", true, 5]);
eq("CA CỐ Ý SAI (PR 3): món kho trùng mà bù xu", r.loot.kind, "coins", true);
// quà nhỏ: xu hoặc vải
r = G.pull(rich, "gala", T(21), owned0, 0, CATALOG, seq(0.9, 0.9, 0));
eq("quà nhỏ ra xu 30–60", [r.loot.kind, r.loot.n >= 30 && r.loot.n <= 60 && r.loot.n % 10 === 0], ["coins", true]);
r = G.pull(rich, "gala", T(21), owned0, 0, CATALOG, seq(0.9, 0.1, 0.5));
eq("quà nhỏ ra vải hiếm", [r.loot.kind, G.RARE_FABRICS.includes(r.loot.fab), r.fabric[r.loot.fab]], ["fabric", true, 1]);
// bảo hiểm: lượt thứ 30 chắc ra
let s = rich, own = new Set(), got = [];
for (let i = 0; i < 30; i++) { const q = G.pull(s, "gala", T(21), own, 0, CATALOG, seq(0.99, 0.99, 0.99)); s = q.g; own = q.owned; got.push(q.loot.kind); }
eq("29 lượt trượt, lượt 30 chắc ra món set", [got.slice(0, 29).every((k) => k !== "set"), got[29], s.pity.gala || 0], [true, "set", 0]);
eq("30 lượt: 29 mảnh", G.shardsOf(s, "gala"), 29);
// bảo hiểm đếm riêng từng banner
const both = G.unlock(rich, "virtual");
const qv = G.pull({ ...both, pity: { gala: 20 } }, "virtual", T(21), owned0, 0, CATALOG, seq(0.99, 0.99));
eq("bảo hiểm riêng banner", [qv.g.pity.gala, qv.g.pity.virtual], [20, 1]);
// tỉ lệ (10.000 lượt, không tính bảo hiểm): món set ~4%, có tính bảo hiểm thì ra nhiều hơn chút
s = both; own = new Set(); const cnt = { set: 0, item: 0, coins: 0, fabric: 0 }; const rnd = seeded(7);
for (let i = 0; i < 10000; i++) { const q = G.pull(s, "gala", T(21), own, 0, CATALOG, rnd); s = { ...q.g, tickets: 5 }; cnt[q.loot.kind]++; }
eq("10.000 lượt: món set 4–7% (tính cả bảo hiểm)", cnt.set >= 400 && cnt.set <= 700, true);
// đổi mảnh
const code0 = G.setCodes("gala", CATALOG)[3];
eq("thiếu mảnh không đổi", G.trade({ ...rich, shards: { gala: 29 } }, "gala", code0, owned0, CATALOG).why, "shards");
r = G.trade({ ...rich, shards: { gala: 35 } }, "gala", code0, owned0, CATALOG);
eq("30 mảnh đổi 1 món", [r.ok, r.owned.has(code0), G.shardsOf(r.g, "gala")], [true, true, 5]);
eq("30 mảnh đổi món mới: dup = false", r.dup, false);
// PR 3 nhuộm đồ (Clair chốt 10/12): món đã có cũng đổi được, lấy thêm 1 cái
const rd = G.trade({ ...rich, shards: { gala: 35 } }, "gala", code0, new Set([code0]), CATALOG);
eq("món đã có đổi được: dup, trừ 30 mảnh", [rd.ok, rd.dup, G.shardsOf(rd.g, "gala")], [true, true, 5]);
eq("món đã có mà thiếu mảnh vẫn không đổi", G.trade({ ...rich, shards: { gala: 29 } }, "gala", code0, new Set([code0]), CATALOG).why, "shards");
eq("CA CỐ Ý SAI (PR 3): món đã có bị chặn", rd.why, "owned", true);
eq("món ngoài set không đổi", G.trade({ ...rich, shards: { gala: 35 } }, "gala", "dress/vrX", owned0, CATALOG).why, "set");

// ---- lưu ----
const life = { day: 21, min: 600 };
const back = readSave(JSON.parse(JSON.stringify(makeSave({}, [], life, { gacha: s })))).gacha;
eq("lưu rồi đọc lại giữ ván gacha", [back.unlocked, back.tickets, back.pity, back.shards.gala], [s.unlocked, Math.min(999, s.tickets), s.pity, s.shards.gala]);
eq("ván chưa có gacha thì không ghi trường gacha", "gacha" in makeSave({}, [], life, { gacha: G.defaultGacha() }), false);

// ---- PR 4: viên ngọc của set, cứ 20 lượt một banner chắc ra 1 viên ----
{
  const t0 = { day: 1, min: 600 };
  let g = { ...G.launch(G.defaultGacha(), 1), tickets: 60 }; const gemAt = [];
  for (let i = 1; i <= 45; i++) { const r = G.pull(g, "gala", t0, new Set(), 0, CATALOG, () => 0.99); g = r.g; if (r.gem) gemAt.push(i); }
  eq("ngọc ra ở lượt 20 và 40", gemAt, [20, 40]);
  eq("có 2 viên ngọc Gala, đếm tới viên sau còn 15 lượt", [G.gemsOf(g, "gala"), G.gemLeft(g, "gala")], [2, 15]);
  eq("banner khác đếm riêng", [G.gemsOf(g, "virtual"), G.gemLeft(g, "virtual")], [0, 20]);
  eq("dùng 1 viên", G.gemsOf(G.spendGems(g, "gala"), "gala"), 1);
  eq("không đủ ngọc thì null", G.spendGems(g, "virtual"), null);
  const gb = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 21, min: 600 }, { gacha: g })))).gacha;
  eq("lưu rồi đọc lại giữ ngọc + bộ đếm", [gb.gems, gb.gemN], [{ gala: 2 }, { gala: 5 }]);
  eq("ván hỏng: bộ đếm không vượt 19", G.cleanGacha({ gemN: { gala: 99 } }).gemN, { gala: 19 });
  eq("bản song song lấy ngọc của đúng banner", [G.bannerOfSet("gala")?.id, G.bannerOfSet("virtual")?.id, G.bannerOfSet("lunar")], ["gala", "virtual", null]);
  eq("CA CỐ Ý SAI (PR 4): ngọc ra ở lượt 19", gemAt[0], 19, true);
}

// ca cố ý sai: bảo hiểm ở lượt thứ 29
eq("CA CỐ Ý SAI", got[28], "set", true);

console.log(`Máy gacha: ${ok} đúng, ${bad} sai.` + (caught ? " Ca cố ý sai bị bắt (máy kiểm chạy đúng)." : " MÁY KIỂM KHÔNG BẮT ĐƯỢC CA CỐ Ý SAI."));
if (bad || !caught) process.exit(1);
