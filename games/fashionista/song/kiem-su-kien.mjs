// Kiểm bằng máy khung sự kiện theo lịch (song/su-kien.js): node games/fashionista/song/kiem-su-kien.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as F from "./su-kien.js";
import * as C from "./gacha-thuong.js";
import { check } from "./chuyen.js";
import { CATALOG } from "../kho.js";
import { readSave, makeSave } from "./luu.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const seq = (...xs) => { let i = 0; return () => xs[i++ % xs.length]; };
const H = F.festById("halloween");
const by = (code) => CATALOG.find((c) => c.code === code);

// ---- lịch: lễ ở giữa 3 ngày ----
eq("Halloween năm 1: ngày 20, 21, 22 (thu 6, thu 7, đông 1)", [19, 20, 21, 22, 23].map((d) => F.festOn(d)?.idx ?? null), [null, 0, 1, 2, null]);
eq("ngày lễ là ngày giữa", [F.festOn(20).eve, F.festOn(21).eve, F.festOn(22).eve], [false, true, false]);
eq("còn mấy ngày", [20, 21, 22].map((d) => F.festOn(d).left), [3, 2, 1]);
eq("năm 2: ngày 48–50, khoá halloween-2", [F.festOn(48)?.key, F.festOn(49)?.idx, F.festOn(50)?.idx, F.festOn(51)], ["halloween-2", 1, 2, null]);
eq("lễ khác chưa có sự kiện (Tết, Beach Day, Giáng sinh)", [F.festOn(1), F.festOn(11), F.festOn(26)], [null, null, null]);
eq("sự kiện tới gần nhất từ ngày 1: còn 19 ngày", [F.nextFest(1).fest.id, F.nextFest(1).inDays], ["halloween", 19]);
eq("đang chạy thì inDays 0", F.nextFest(21).inDays, 0);
// ---- điều kiện when dùng chung check() của chuyện đời thường ----
const ctx = (ch1) => ({ story: { g: {} }, lv: 2, day: 21, min: 600, chapterDone: (n) => (n === 1 ? ch1 : false) });
eq("chưa xong Chapter 1 thì chưa hiện", F.festNow(21, check, ctx(false)), null);
eq("xong Chapter 1 thì hiện", F.festNow(21, check, ctx(true))?.fest.id, "halloween");
eq("khoá { fest } trong bộ điều kiện chung", [check({ fest: "halloween" }, { fest: "halloween" }), check({ fest: "halloween" }, { fest: null }), check({ fest: ["christmas", "halloween"] }, { fest: "halloween" })], [true, false, true]);

// ---- vé: tổng khoảng 25 ----
eq("nhiệm vụ 16 vé + mặc đồ 9 vé = 25", [F.questTickets(H), F.maxTickets(H)], [16, 25]);
const now21 = F.festOn(21), now20 = F.festOn(20);
const costume = ["headband/candyBat", "top/candyBlouse", "skirt/candyTutu"].map(by);
const plain = CATALOG.filter((c) => !c.dreamy && !(c.themes || []).includes("halloween") && c.slot !== "hair").slice(0, 3);
eq("đồ set Midnight Candy hợp đề, đồ thường không", [F.wearCount(H, costume), F.wearCount(H, plain)], [3, 0]);
let s = F.defaultFest(), r;
r = F.festReport(s, null, { type: "post" }, { day: 21, min: 600, place: "home", pieces: costume });
eq("không có sự kiện thì không gì cả", [r.tickets, r.s === s], [0, true]);
r = F.festReport(s, now20, { type: "post" }, { day: 20, min: 600, place: "home", pieces: costume });
eq("đăng bài mặc 3 món hoá trang: nhiệm vụ 3 vé + 1 vé mặc đồ", [r.tickets, r.quests, r.wear, r.s.key, r.s.got], [4, ["post"], 1, "halloween-1", 4]);
s = r.s;
r = F.festReport(s, now20, { type: "post" }, { day: 20, min: 700, place: "home", pieces: costume });
eq("đăng lại: nhiệm vụ không tính lần hai, vẫn +1 vé mặc đồ", [r.tickets, r.quests], [1, []]);
s = r.s;
r = F.festReport(s, now20, { type: "duel", win: false }, { day: 20, min: 700, place: "runway", pieces: costume });
eq("thua Runway: không xong nhiệm vụ thắng, vẫn +1 vé mặc đồ (lần 3 trong ngày)", [r.tickets, r.quests, r.s.wN], [1, [], 3]);
s = r.s;
r = F.festReport(s, now20, { type: "duel", win: true }, { day: 20, min: 800, place: "runway", pieces: costume });
eq("thắng: xong nhiệm vụ (4 vé), hết lượt vé mặc đồ hôm nay", [r.tickets, r.quests, r.wear], [4, ["duel"], 0]);
s = r.s;
r = F.festReport(s, now21, { type: "shoot", stars: 2 }, { day: 21, min: 800, place: "home", pieces: plain });
eq("hôm sau chụp ảnh đồ thường: 3 vé nhiệm vụ, không vé mặc đồ", [r.tickets, r.quests, r.wear], [3, ["shoot"], 0]);
s = r.s;
r = F.festReport(s, now21, { type: "post" }, { day: 21, min: 800, place: "home", pieces: costume });
eq("vé mặc đồ đếm lại theo ngày", [r.wear, r.s.wDay, r.s.wN], [1, 21, 1]);
s = r.s;
r = F.festReport(s, now21, { type: "go", place: "street" }, { day: 21, min: 18 * 60, place: "street", pieces: costume });
eq("đêm Halloween: trước 19:00 chưa tính", r.quests, []);
r = F.festReport(s, now21, { type: "go", place: "home" }, { day: 21, min: 20 * 60, place: "home", pieces: costume });
eq("đêm Halloween: ở nhà chưa tính", r.quests, []);
r = F.festReport(s, now21, { type: "go", place: "neon" }, { day: 21, min: 20 * 60, place: "neon", pieces: plain });
eq("đêm Halloween: ra phố mà không hoá trang chưa tính", r.quests, []);
r = F.festReport(s, now20, { type: "go", place: "neon" }, { day: 20, min: 20 * 60, place: "neon", pieces: costume });
eq("tối hôm trước lễ chưa tính", r.quests, []);
r = F.festReport(s, now21, { type: "go", place: "neon" }, { day: 21, min: 20 * 60, place: "neon", pieces: costume });
eq("tối ngày lễ, ra phố, hoá trang: xong (3 vé)", [r.quests, r.tickets], [["night"], 3]);
s = r.s;
r = F.festReport(s, now21, { type: "gift", npc: "mira" }, { day: 21, min: 20 * 60, place: "street", pieces: plain });
eq("tặng quà: xong kẹo hay ghẹo", r.quests, ["treat"]);
s = r.s;
eq("xong hết 5 nhiệm vụ", s.done.length, 5);
const yr2 = F.forKey(s, "halloween-2");
eq("năm sau: nhiệm vụ làm lại, bảo hiểm giữ", [yr2.done, yr2.got], [[], 0]);

// ---- Runway: đề hoá trang + luật Dreamy ----
const dreamy = CATALOG.filter((c) => c.dreamy && c.slot !== "hair").slice(0, 2), one = dreamy.slice(0, 1);
eq("đang sự kiện thì đề là halloween", [F.duelTheme(now21, { theme: "picnic" }), F.duelTheme(null, { theme: "picnic" })], ["halloween", "picnic"]);
eq("thiếu Dreamy: thắng thành thua, hoà thành thua", [F.dreamyGate(now21, "win", one), F.dreamyGate(now21, "draw", one)], ["lose", "lose"]);
eq("đủ 2 Dreamy: thắng vẫn thắng", F.dreamyGate(now21, "win", dreamy), "win");
eq("ngoài sự kiện không có luật Dreamy", F.dreamyGate(null, "win", []), "win");

// ---- banner set lễ trên máy Lumi Capsule ----
const codes = F.setCodes(H, CATALOG);
eq("set Midnight Candy có 9 món, có món đỉnh", [codes.length, codes.includes(H.top)], [9, true]);
const T = { day: 21, min: 600 }, cap0 = C.giveTickets(C.defaultCapsule(), 50), none = new Set();
r = F.festPull(cap0, F.defaultFest(), H, T, 4, none, 0, CATALOG, C.pull);
eq("cấp 4: máy chưa mở", r.why, "closed");
r = F.festPull(C.defaultCapsule(), F.defaultFest(), H, T, 5, none, 0, CATALOG, C.pull, seq(0.005));
eq("cấp 5: lượt miễn phí, rnd thấp ra món đỉnh", [r.ok, r.loot.code, r.loot.top, r.loot.free, r.cap.tickets], [true, H.top, true, true, 0]);
r = F.festPull(r.cap, r.s, H, T, 5, r.owned, 0, CATALOG, C.pull);
eq("hết miễn phí, không vé thì không quay", r.why, "ticket");
r = F.festPull(cap0, F.defaultFest(), H, T, 5, none, 0, CATALOG, C.pull, seq(0.1, 0));
eq("rnd 10%: món set khác (không phải món đỉnh)", [r.loot.set, r.loot.top, codes.includes(r.loot.code), r.loot.code !== H.top, r.s.pity.halloween], [true, false, true, true, 1]);
r = F.festPull(cap0, F.defaultFest(), H, T, 5, none, 0, CATALOG, C.pull, seq(0.9, 0));
eq("rnd 90%: quay như máy thường (không phải món set)", [r.ok, !!r.loot.set, codes.includes(r.loot.code)], [true, false, false]);
// bảo hiểm 40 lượt
let cap = cap0, fs = F.defaultFest(), own = new Set(codes.filter((c) => c !== H.top));   // có hết món khác của set
for (let i = 0; i < F.TOP_PITY - 1; i++) { r = F.festPull(cap, fs, H, T, 5, own, 0, CATALOG, C.pull, seq(0.99)); cap = r.cap; fs = r.s; own = r.owned; }
eq("39 lượt trượt: bảo hiểm còn 1", [F.topPityLeft(fs, H), own.has(H.top)], [1, false]);
r = F.festPull(cap, fs, H, T, 5, own, 0, CATALOG, C.pull, seq(0.99));
eq("lượt 40 chắc ra món đỉnh, bảo hiểm về 0", [r.loot.code, r.loot.tpity, F.topPityLeft(r.s, H)], [H.top, true, F.TOP_PITY]);
const all9 = new Set(codes);
r = F.festPull(cap0, F.defaultFest(), H, T, 5, all9, 0, CATALOG, C.pull, seq(0.005, 0));
eq("có hết set: trúng phần set thì ra lại món set đã có (+1)", [r.ok, !!r.loot.set, r.loot.dup, codes.includes(r.loot.code), r.coins], [true, true, true, true, 0]);
r = F.festPull(cap0, F.defaultFest(), H, T, 5, all9, 0, CATALOG, C.pull, seq(0.5, 0));
eq("có hết set: ngoài phần set thì quay như máy thường", [r.ok, !!r.loot.set], [true, false]);
const m1 = codes.find((c) => c !== H.top), miss1 = new Set(codes.filter((c) => c !== m1));
eq("thiếu 1 món: phần set chỉ ra món chưa có đó", (() => { const seen = new Set(); for (let i = 0; i < 50; i++) { const q = F.festPull(cap0, F.defaultFest(), H, T, 5, miss1, 0, CATALOG, C.pull, seq(0.05, i / 50)); if (q.loot.set) seen.add(q.loot.code + (q.loot.dup ? "+dup" : "")); } return [...seen]; })(), [m1]);
eq("CA CỐ Ý SAI (PR 3): đủ set mà vẫn không ra món set", !!F.festPull(cap0, F.defaultFest(), H, T, 5, all9, 0, CATALOG, C.pull, seq(0.005, 0)).loot.set, false, true);
const hasTop = new Set([H.top]);
r = F.festPull(cap0, F.defaultFest(), H, T, 5, hasTop, 0, CATALOG, C.pull, seq(0.17, 0));
eq("có món đỉnh rồi: phần của nó nhập vào phần set (17% vẫn ra món set), không đếm bảo hiểm", [r.loot.set, r.s.pity.halloween || 0], [true, 0]);
// mô phỏng: 28 lượt (3 miễn phí + 25 vé) ra khoảng nửa set
let sum = 0;
for (let k = 0; k < 400; k++) {
  let a = 1 + k * 7919, c = C.giveTickets(C.defaultCapsule(), 28), f = F.defaultFest(), o = new Set();
  const rnd = () => { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; };
  for (let i = 0; i < 28; i++) { const x = F.festPull(c, f, H, T, 5, o, 0, CATALOG, C.pull, rnd); c = x.cap; f = x.s; o = x.owned; }
  sum += codes.filter((x) => o.has(x)).length;
}
const avg = Math.round((sum / 400) * 10) / 10;
eq("28 lượt ra trung bình 3,5–6 món set (khoảng nửa set)", avg >= 3.5 && avg <= 6, true);
console.log("  (mô phỏng 28 lượt: trung bình " + avg + " / 9 món set)");

// ---- ván lưu ----
eq("ván mới không ghi fest", "fest" in makeSave({}, [], { day: 1, min: 480 }, { fest: F.defaultFest() }), false);
const sv = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 21, min: 480 }, { fest: { ...s, pity: { halloween: 12, xx: 3 } } }))));
eq("lưu rồi đọc lại giữ nhiệm vụ, vé, bảo hiểm (bỏ khoá lạ)", [sv.fest.key, sv.fest.done.length, sv.fest.got, sv.fest.pity], ["halloween-1", 5, s.got, { halloween: 12 }]);
eq("ván hỏng không làm sập", F.cleanFest({ key: "<script>", done: "x", pity: { halloween: 9999 } }), { ...F.defaultFest(), pity: { halloween: F.TOP_PITY - 1 } });

// ---- ca cố ý sai ----
eq("(cố ý sai) Halloween bắt đầu đúng ngày lễ", F.festOn(21).idx, 0, true);

console.log(`Sự kiện: ${ok} đúng, ${bad} sai.${caught ? " Ca cố ý sai bị bắt (máy kiểm chạy đúng)." : " MÁY KIỂM HỎNG: ca cố ý sai không bị bắt."}`);
if (bad || !caught) process.exit(1);
