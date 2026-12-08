// Máy kiểm 5.4 NPC nhờ mua giùm (song/nho-mua.js). Chạy: node song/kiem-nho-mua.mjs
import { FAVOR_EVERY, FAVOR_DAYS, FAVOR_PTS, FAVOR_LOVE, FAVOR_ASKER, ASKERS, itemsFor, barOf, defaultFavor, cleanFavor, favorUsed, favorOpen, favorDue, favorMissed, pickFavor, newFavor, canDeliver, deliver, favorCode, favorDecode } from "./nho-mua.js";
import { TASTE } from "./than.js";
import { RELATIONS } from "./doi-song-npc.js";
import { MENU, JUICE_IDS } from "./mon-quan.js";
import { STRINGS } from "./chu.js";
import "./chu-nho-mua.js";

let ok = 0, bad = 0;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function eq(name, got, want) { if (same(got, want)) { ok++; return true; } bad++; console.log("  SAI:", name, "\n    ra  ", JSON.stringify(got), "\n    cần ", JSON.stringify(want)); return false; }

const ALL = ["mira", "rose", "kai", "hazel", "wren", "willow", "coral", "audrey", "roxy"];

// người nhờ: chỉ người có trong danh bạ tin nhắn
eq("người nhờ có số điện thoại (cả Coral), không có Wren", [ASKERS.includes("mira"), ASKERS.includes("coral"), ASKERS.includes("wren")], [true, true, false]);
// không nhờ đồ tiệm mình
eq("Mira không nhờ đồ quán, Coral không nhờ đồ quầy", [itemsFor("mira", true).every((it) => barOf(it) === "juice"), itemsFor("coral", true).every((it) => barOf(it) === "cafe")], [true, true]);
eq("chưa mở quầy nước ép thì không nhờ đồ quầy", itemsFor("rose", false).some((it) => JUICE_IDS.includes(it)), false);
eq("không nhờ món mùa", itemsFor("rose", true).some((it) => MENU[it].season && !JUICE_IDS.includes(it)), false);

// nhịp: cách 2 ngày, hạn 2 ngày
let s = defaultFavor();
eq("ván mới: tới lượt ngay", favorDue(s, 5), true);
s = newFavor(s, 5, { met: ALL, juice: true });
eq("có lời nhờ ngày 5", [!!s.ask, s.ask.day], [true, 5]);
eq("ngày 5, 6 còn hạn; 7 hết", [favorOpen(s, 5), favorOpen(s, 6), favorOpen(s, 7)], [true, true, false]);
eq("ngày 6 chưa tới lượt; ngày 7 tới lượt", [favorDue(s, 6), favorDue(s, 5 + FAVOR_EVERY)], [false, true]);
eq("ngày 7 chưa đưa: nhắn thôi không sao", [favorMissed(s, 6), favorMissed(s, 7)], [false, true]);
eq("ngày 7: lời nhờ mới khác người nhờ cũ", newFavor(s, 7, { met: ALL, juice: true }).ask.from !== s.ask.from, true);

// đưa đồ
const a = s.ask;
eq("không có món thì không đưa được", canDeliver(s, 5, a.to, 0), false);
eq("đưa nhầm người thì không được", canDeliver(s, 5, a.to === "kai" ? "rose" : "kai", 1), false);
eq("hết hạn thì không đưa được", canDeliver(s, 7, a.to, 1), false);
const d = deliver(s, 6, a.to, 1);
eq("đưa đúng người: xong, +1 lời nhờ, trả lại giá món", [d.s.ask.done, d.s.n, d.coins], [6, 1, MENU[a.item].price]);
eq("đưa xong thì hết mở, không nhắn thôi không sao", [favorOpen(d.s, 6), favorMissed(d.s, 7)], [false, false]);
eq("đưa xong hôm 6: ngày 7 vẫn tới lượt mới (nhịp tính từ ngày nhờ)", favorDue(d.s, 7), true);
eq("không đưa được hai lần", deliver(d.s, 6, a.to, 1), null);

// điểm thưởng
const self = { ask: { from: "rose", to: "rose", item: "macaron", day: 3, ok: false, done: 0, miss: false }, n: 0 };
const selfMeh = { ask: { ...self.ask, item: "choco" }, n: 0 };
const other = { ask: { from: "willow", to: "coral", item: "melon", day: 3, ok: false, done: 0, miss: false }, n: 0 };
eq("món họ thích +80, món thường +60, mua cho chính họ thì người nhờ không cộng thêm",
  [deliver(self, 3, "rose", 1).to, deliver(selfMeh, 3, "rose", 1).to, deliver(self, 3, "rose", 1).asker], [FAVOR_LOVE, FAVOR_PTS, 0]);
eq("kiểu đưa người khác: người nhận +80 (thích), người nhờ +60", [deliver(other, 4, "coral", 1).to, deliver(other, 4, "coral", 1).asker], [FAVOR_LOVE, FAVOR_ASKER]);

// bốc lời nhờ: 200 ngày, ai cũng đã gặp
let kinds = { self: 0, other: 0 }, badPick = [];
for (let day = 1; day <= 200; day++) {
  const f = pickFavor(day, { met: ALL, juice: true });
  if (!f) { badPick.push(day + ":null"); continue; }
  f.to === f.from ? kinds.self++ : kinds.other++;
  if (!ASKERS.includes(f.from)) badPick.push(day + ":from");
  if (!itemsFor(f.from, true).includes(f.item) || !itemsFor(f.to, true).includes(f.item)) badPick.push(day + ":own" + f.item);
  if (f.to !== f.from && !RELATIONS.some((r) => r.kind === "friend" && [r.a, r.b].includes(f.to) && [r.a, r.b].includes(f.from))) badPick.push(day + ":pal");
  if (f.to !== f.from && !TASTE[f.to].love.includes(f.item)) badPick.push(day + ":love");
  if (f.to === f.from && TASTE[f.from].hate.includes(f.item)) badPick.push(day + ":hate");
}
eq("200 ngày: lời nhờ nào cũng hợp luật", badPick, []);
eq("có cả hai kiểu, kiểu đưa người khác ít hơn", [kinds.other > 20, kinds.self > kinds.other], [true, true]);
eq("cố định theo ngày", same(pickFavor(42, { met: ALL, juice: true }), pickFavor(42, { met: ALL, juice: true })), true);
eq("chưa gặp ai thì không nhờ", pickFavor(9, { met: [], juice: false }), null);
eq("chỉ quen Rose: Rose nhờ cho chính mình", (() => { const f = pickFavor(9, { met: ["rose"], juice: false }); return [f.from, f.to]; })(), ["rose", "rose"]);
eq("người nhận phải đã gặp", Array.from({ length: 100 }, (_, i) => pickFavor(i + 1, { met: ["mira", "rose", "kai"], juice: false })).every((f) => ["mira", "rose", "kai"].includes(f.to)), true);

// ván lưu
eq("ván cũ không có favor: rỗng, không ghi", [same(cleanFavor(undefined), defaultFavor()), favorUsed(cleanFavor(undefined))], [true, false]);
eq("lời nhờ hỏng (người lạ / món lạ) thì bỏ", [cleanFavor({ ask: { from: "ghost", to: "mira", item: "latte", day: 3 } }).ask, cleanFavor({ ask: { from: "mira", to: "mira", item: "pizza", day: 3 } }).ask], [null, null]);
eq("ghi rồi đọc lại giữ nguyên", cleanFavor(JSON.parse(JSON.stringify(d.s))), d.s);
// mã tin nhắn
eq("mã tin nhắn giải ra đúng món + người nhận", favorDecode(favorCode(other.ask)), { item: "melon", to: "coral" });

// chữ: đủ hai thứ tiếng, mỗi người nhờ có câu riêng hoặc câu chung
for (const L of ["en", "vi"]) {
  const S = STRINGS[L];
  eq(L + ": đủ chữ", ["favAsk", "favOk", "favThx", "favDone", "favMiss", "favQ", "favYes", "favNo", "favThanks", "favGot", "favLine", "favApp", "favAppTo", "favDue", "favHave", "favStepBuy", "favStepGive", "favBar"].filter((k) => !S[k]), []);
  eq(L + ": câu chung cho người chưa có câu riêng", [!!S.favAsk.self._, !!S.favAsk.other._], [true, true]);
}

// ca cố ý sai: máy kiểm phải bắt được (bỏ luật "còn lời nhờ đang mở" + nhịp 1 ngày thì ngày 6 đã tới lượt)
const was = bad;
const fake = (day) => !s.ask || day >= s.ask.day + 1;
if (!eq("(ca cố ý sai, phải báo SAI)", fake(6), favorDue(s, 6))) { bad = was; console.log("  → ca cố ý sai bị bắt đúng."); } else { bad++; console.log("  SAI: máy kiểm không bắt được ca cố ý sai"); }

console.log(`kiem-nho-mua: ${ok} đạt, ${bad} sai`);
process.exit(bad ? 1 : 0);
