// Kiểm bằng máy máy gacha thường Neon Y2K (song/gacha-thuong.js): node games/fashionista/song/kiem-gacha-thuong.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as C from "./gacha-thuong.js";
import { CATALOG } from "../kho.js";
import { isLimited } from "./cua-hang.js";
import { readSave, makeSave } from "./luu.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const seq = (...xs) => { let i = 0; return () => xs[i++ % xs.length]; };
const seeded = (s) => () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
const T = (day, min = 600) => ({ day, min });
const by = (code) => CATALOG.find((c) => c.code === code);
const none = new Set();

// ---- mở máy, lượt miễn phí ----
let g = C.defaultCapsule();
eq("cấp 4 chưa quay được", [C.isOpen(4), C.spinsLeft(C.giveTickets(g, 3), 1, 4)], [false, 0]);
eq("cấp 4 vẫn nhận vé để dành", C.giveTickets(g, 3).tickets, 3);
eq("cấp 4 quay thì báo máy chưa mở", C.pull(C.giveTickets(g, 3), T(1), 4, none, 0, CATALOG).why, "closed");
eq("cấp 5: 1 lượt miễn phí", [C.freeLeft(g, 1, 5), C.spinsLeft(g, 1, 5)], [1, 1]);
let r = C.pull(g, T(1), 5, none, 0, CATALOG, seq(0.9, 0));
eq("lượt miễn phí dùng trước, không trừ vé", [r.ok, r.loot.free, r.g.freeDay, r.g.tickets], [true, true, 1, 0]);
eq("hết miễn phí, không vé thì không quay", C.pull(r.g, T(1), 5, r.owned, 0, CATALOG).why, "ticket");
eq("hôm sau có lại lượt miễn phí, không cộng dồn", [C.freeLeft(r.g, 2, 5), C.freeLeft(r.g, 5, 5)], [1, 1]);
r = C.pull({ ...r.g, tickets: 2 }, T(1), 5, r.owned, 0, CATALOG, seq(0.9, 0));
eq("đã dùng miễn phí thì trừ vé", [r.loot.free, r.g.tickets], [false, 1]);

// ---- vé ----
eq("mua 2 vé: 160 xu", (({ ok, g, coins }) => [ok, g.tickets, coins])(C.buyTickets(g, 1, 5, 2, 500)), [true, 2, 340]);
let b = C.buyTickets(g, 1, 5, 2, 500).g;
eq("mua vé thứ 3 trong ngày bị chặn", C.buyTickets(b, 1, 5, 1, 500).why, "limit");
eq("hôm sau mua tiếp được", C.buyTickets(b, 2, 5, 2, 500).ok, true);
eq("thiếu xu", C.buyTickets(g, 1, 5, 1, 79).why, "coins");
eq("cấp 4 không mua được", C.buyTickets(g, 1, 4, 1, 500).why, "closed");

// ---- tỉ lệ + món ra ----
const rich = { ...g, freeDay: 1, tickets: 999 };
eq("x<5 ra rất hiếm", C.pull(rich, T(1), 5, none, 0, CATALOG, seq(0.04, 0)).loot.rarity, "super");
eq("5≤x<30 ra hiếm", C.pull(rich, T(1), 5, none, 0, CATALOG, seq(0.29, 0)).loot.rarity, "rare");
eq("x≥30 ra thường", C.pull(rich, T(1), 5, none, 0, CATALOG, seq(0.30, 0)).loot.rarity, "common");
r = C.pull(rich, T(1), 5, none, 0, CATALOG, seq(0.5, 0.5));
const it = by(r.loot.code);
eq("món ra đúng độ hiếm, không giới hạn, không tóc, thêm vào tủ", [it.rarity, isLimited(it), it.slot === "hair", r.owned.has(it.code)], ["common", false, false, true]);
eq("món mới: dup = false", r.loot.dup, false);
// PR 3 nhuộm đồ (Clair chốt 10/12): ra cả món đã có, trùng thì +1 cái, không bù xu
const allSuper = new Set(C.pool(none, CATALOG, "super").map((c) => c.code));
r = C.pull(rich, T(1), 5, allSuper, 100, CATALOG, seq(0.01, 0));
eq("có hết món rất hiếm: vẫn ra món, dup, không bù xu", [!!r.loot.code, r.loot.dup, r.coins, "coins" in r.loot], [true, true, 100, false]);
const one = C.pull(rich, T(1), 5, none, 0, CATALOG, seq(0.5, 0.5)).loot.code;
r = C.pull(rich, T(1), 5, new Set([one]), 50, CATALOG, seq(0.5, 0.5));
eq("ra trúng món đã có: dup, xu giữ nguyên", [r.loot.code, r.loot.dup, r.coins], [one, true, 50]);
eq("300 lượt: có món trùng, không lượt nào ra xu", (() => { let s = rich, own = new Set(), dups = 0; for (let i = 0; i < 300; i++) { const q = C.pull(s, T(1), 5, own, 0, CATALOG, seeded(i + 3)); if (!q.loot.code || q.coins) return "xu"; if (q.loot.dup) { if (!own.has(q.loot.code)) return "dup sai"; dups++; } s = q.g; own = q.owned; } return dups > 0; })(), true);
eq("kho rút không phụ thuộc món đã có", C.allPool(CATALOG, "rare").length, C.pool(none, CATALOG, "rare").length);

// ---- bảo hiểm ----
let s = rich, got = [];
for (let i = 0; i < 12; i++) { const q = C.pull(s, T(1), 5, none, 0, CATALOG, seq(0.99, 0)); s = q.g; got.push(q.loot.rarity); }
eq("9 lượt thường, lượt 10 chắc ra hiếm, rồi đếm lại", got, [...Array(9).fill("common"), "rare", "common", "common"]);
eq("lượt bảo hiểm được đánh dấu", C.pull({ ...rich, pity: 9 }, T(1), 5, none, 0, CATALOG, seq(0.99, 0)).loot.pity, true);
eq("ra hiếm tự nhiên thì đếm lại từ 0", C.pull({ ...rich, pity: 5 }, T(1), 5, none, 0, CATALOG, seq(0.2, 0)).g.pity, 0);
eq("lượt bảo hiểm vẫn có thể ra rất hiếm", C.pull({ ...rich, pity: 9 }, T(1), 5, none, 0, CATALOG, seq(0.01, 0)).loot, { rarity: "super", code: C.pool(none, CATALOG, "super")[0].code, free: false, pity: false, dup: false });

// ---- quay 10 ----
const m = C.pullMany({ ...g, tickets: 9 }, T(1), 5, none, 0, CATALOG, 10, seeded(11));
eq("quay 10 khi có 1 miễn phí + 9 vé: đủ 10 lượt, hết vé", [m.loots.length, m.g.tickets, m.loots[0].free], [10, 0, true]);
eq("quay 10 mà chỉ còn 3 lượt thì dừng ở 3", C.pullMany({ ...g, freeDay: 1, tickets: 3 }, T(1), 5, none, 0, CATALOG, 10).loots.length, 3);
// 10.000 lượt: thường ~70, hiếm ~25+, rất hiếm ~5 (cho lại tủ trống mỗi lượt để không cạn món)
const cnt = { common: 0, rare: 0, super: 0 }; s = rich; const rnd = seeded(7);
for (let i = 0; i < 10000; i++) { const q = C.pull(s, T(1), 5, none, 0, CATALOG, rnd); s = { ...q.g, tickets: 999 }; cnt[q.loot.rarity]++; }
eq("10.000 lượt: rất hiếm 4–6%, hiếm 25–30%", [cnt.super >= 400 && cnt.super <= 600, cnt.rare >= 2500 && cnt.rare <= 3000], [true, true]);

// ---- ván lưu ----
eq("làm sạch ván hỏng", C.cleanCapsule({ tickets: -3, pity: 50, buyN: 9, pulls: "x" }), { v: 1, tickets: 0, buyDay: 0, buyN: 2, freeDay: 0, pity: 9, pulls: 0 });
eq("ván mới chưa dùng", C.capsuleUsed(C.defaultCapsule()), false);
const life = { day: 3, min: 600 }, cs = { ...C.defaultCapsule(), tickets: 4, freeDay: 3, pity: 6, pulls: 20 };
eq("lưu rồi đọc lại giữ ván máy thường", readSave(JSON.parse(JSON.stringify(makeSave({}, [], life, { capsule: cs })))).capsule, cs);
eq("ván chưa dùng máy thường thì không ghi trường capsule", "capsule" in makeSave({}, [], life, { capsule: C.defaultCapsule() }), false);

// ca cố ý sai: bảo hiểm ở lượt thứ 9
eq("CA CỐ Ý SAI", got[8], "rare", true);
eq("CA CỐ Ý SAI (PR 3): trùng mà vẫn bù xu", C.pull(rich, T(1), 5, allSuper, 100, CATALOG, seq(0.01, 0)).coins, 280, true);

console.log(`Máy gacha thường: ${ok} đúng, ${bad} sai.` + (caught ? " Ca cố ý sai bị bắt (máy kiểm chạy đúng)." : " MÁY KIỂM KHÔNG BẮT ĐƯỢC CA CỐ Ý SAI."));
console.log("Kho máy thường (không giới hạn, không tóc):", ["common", "rare", "super"].map((k) => `${k} ${C.pool(none, CATALOG, k).length}`).join(" · "));
if (bad || !caught) process.exit(1);
