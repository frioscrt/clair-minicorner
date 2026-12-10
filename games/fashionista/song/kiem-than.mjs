// Máy kiểm 5.3 độ thân kiểu mới (song/than.js). Chạy: node song/kiem-than.mjs
import { PTS, PER_HEART, MILESTONES, TASTE, GIFT8, SHOP_OWNER, cleanFriends, addPts, heartsOf, toNext, doneToday, talkPts, tasteOf, giftPts, accepts, gift8, offAt, cut } from "./than.js";
import { NPCS, npcById, whereIs, setWorld, SPECIAL, LINES as NPC_LINES } from "./npc.js";
import { BIRTHDAY, FLOWER, RELATIONS, isBirthday, birthdaysOn, clashes, relationsOf, relMention } from "./doi-song-npc.js";
import { STRINGS } from "./chu.js";
import "./chu-chapter-3.js";
import "./chu-doi-song.js";
import "./chu-chapter-4.js";   // C4.3 p3: tên chỗ "lobby" (Fubuki đêm ra mắt)
import { dateOf } from "./lich.js";
import { MENU } from "./mon-quan.js";
import { GIFTS } from "./tui.js";
import { CATALOG } from "../kho.js";

let ok = 0, bad = 0;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function eq(name, got, want) { if (same(got, want)) { ok++; return true; } bad++; console.log("  SAI:", name, "\n    ra  ", JSON.stringify(got), "\n    cần ", JSON.stringify(want)); return false; }

// ván cũ
const old = cleanFriends({ mira: { hearts: 4, met: true, talkDay: 7, likeDay: 6 }, ghost: { hearts: 2 }, rose: { hearts: -3 } });
eq("ván cũ: 4 tim = 400 điểm, giữ ngày đã nói", old.mira, { pts: 400, met: true, days: { talk: 7, taste: 6 }, got8: false });
eq("ván cũ: tim âm về 0, NPC lạ bỏ", [old.rose.pts, "ghost" in old], [0, false]);
eq("ván mới đọc lại y nguyên", cleanFriends(JSON.parse(JSON.stringify(old))), old);
eq("ván hỏng: điểm vượt trần về 1000", cleanFriends({ kai: { pts: 99999, met: 1 } }).kai.pts, 1000);

// cộng điểm, mỗi cách 1 lần/ngày
let r = addPts({}, "mira", PTS.buy, "buy", 3, true);
eq("mua ở quán Mira +15", r.friends.mira.pts, 15);
r = addPts(r.friends, "mira", PTS.buy, "buy", 3);
eq("mua lần hai cùng ngày: không thêm", [r.gained, r.friends.mira.pts], [0, 15]);
r = addPts(r.friends, "mira", PTS.shift, "shift", 3);
eq("cùng ngày cách khác vẫn được (làm ca +30)", r.friends.mira.pts, 45);
r = addPts(r.friends, "mira", PTS.buy, "buy", 4);
eq("hôm sau mua lại được", r.friends.mira.pts, 60);
eq("doneToday", [doneToday(r.friends, "mira", "buy", 4), doneToday(r.friends, "mira", "gift", 4)], [true, false]);
eq("NPC không có thì bỏ qua", addPts({}, "ghost", 50, "buy", 1).gained, 0);

// mốc tim
r = addPts({ rose: { pts: 290, met: true, days: {} } }, "rose", 230, null, 5);
eq("290 → 520 điểm vượt mốc 3 và 5", [r.before, r.hearts, r.crossed], [2, 5, [3, 5]]);
r = addPts({ rose: { pts: 120, met: true, days: {} } }, "rose", -100, null, 5);
eq("truyện trừ 1 tim: 120 → 20, không âm", [r.friends.rose.pts, r.crossed], [20, []]);
r = addPts({ rose: { pts: 50, met: true, days: {} } }, "rose", -100, null, 5);
eq("trừ quá thì về 0", r.friends.rose.pts, 0);
eq("còn bao nhiêu tới tim sau", [toNext({ pts: 230 }), toNext({ pts: 300 }), toNext({ pts: 1000 })], [70, 100, 0]);
eq("tim từ điểm", [heartsOf({ pts: 999 }), heartsOf(undefined)], [9, 0]);

// nói chuyện
let t = talkPts({}, "kai", 1, "love");
eq("lần đầu nói + mặc đúng gu = 20", [t.first, t.gained, t.friends.kai.met], [true, 20, true]);
t = talkPts(t.friends, "kai", 1, "love");
eq("nói lại cùng ngày: 0", [t.again, t.gained], [true, 0]);

// quà
eq("Mira thích bánh kem, ghét espresso", [tasteOf("mira", "cake"), tasteOf("mira", "espresso"), tasteOf("mira", "latte")], ["love", "hate", "ok"]);
eq("điểm quà 50 / 20 / −20", [giftPts("mira", "cake"), giftPts("mira", "latte"), giftPts("mira", "espresso")], [50, 20, -20]);
eq("Willow không nhận vòng hoa của mình", [accepts("willow", "wreath"), accepts("mira", "wreath")], [false, true]);
const itemsOk = Object.values(TASTE).every((x) => [...x.love, ...x.hate].every((id) => MENU[id] || GIFTS.includes(id)));
eq("bảng quà chỉ có món có thật", itemsOk, true);
eq("NPC nào cũng có bảng quà + quà 8 tim", NPCS.every((n) => TASTE[n.id] && TASTE[n.id].love.length >= 2 && TASTE[n.id].hate.length === 1 && GIFT8[n.id]), true);
eq("món quà 8 tim có trong tủ đồ", Object.values(GIFT8).flat().every((c) => CATALOG.some((x) => x.code === c)), true);
eq("quà 8 tim: món đầu chưa có", gift8("mira", new Set(["top/capelet"])), { code: "top/knitvest" });
eq("quà 8 tim: có hết thì cho xu", gift8("mira", new Set(GIFT8.mira)).coins > 0, true);

// giảm giá
eq("4 tim chưa giảm, 5 tim giảm 10%", [offAt({ rose: { pts: 499 } }, "boutique"), offAt({ rose: { pts: 500 } }, "boutique")], [0, 0.1]);
eq("giá 40 giảm 10% = 36, 25 → 23 (làm tròn)", [cut(40, 0.1), cut(25, 0.1), cut(40, 0)], [36, 23, 40]);
eq("tiệm nào cũng có chủ là NPC có thật", Object.values(SHOP_OWNER).every((id) => NPCS.some((n) => n.id === id)), true);
eq("mốc là 3, 5, 8, 10", MILESTONES, [3, 5, 8, 10]);

// ---- L.6 đời sống riêng ----
eq("ai cũng có sinh nhật + hoa thích", NPCS.every((n) => BIRTHDAY[n.id] && FLOWER[n.id]), true);
eq("sinh nhật không trùng ngày lễ", clashes(), []);
eq("không hai người chung sinh nhật", new Set(Object.values(BIRTHDAY).map((b) => b.season * 10 + b.date)).size, Object.keys(BIRTHDAY).length);
const bdDay = (id) => { for (let d = 1; d <= 28; d++) if (isBirthday(id, d)) return d; return 0; };
eq("sinh nhật Mira: ngày 3 mùa xuân = ngày 3 năm 1, lặp lại năm sau", [bdDay("mira"), isBirthday("mira", 31), birthdaysOn(3)], [3, true, ["mira"]]);
eq("quan hệ chỉ giữa NPC có thật", RELATIONS.every((r) => npcById(r.a) && npcById(r.b)), true);
eq("Willow thân Mira và Coral", relationsOf("willow").map((x) => x.other).sort(), ["coral", "mira"]);
for (const L of ["en", "vi"]) {
  const T = STRINGS[L];
  eq(`${L}: câu sinh nhật đủ người`, NPCS.every((n) => typeof T.bdLine[n.id] === "string"), true);
  eq(`${L}: câu nhắc người quen đủ hai chiều`, RELATIONS.every((r) => T.relLine[r.a]?.[r.b] && T.relLine[r.b]?.[r.a]), true);
  const ats = new Set(NPCS.flatMap((n) => n.schedule.map((x) => x.at)));
  eq(`${L}: chỗ đứng nào cũng có tên`, [...ats].filter((a) => !T.places[a]), []);
}
const seq = (...v) => { let i = 0; return () => v[i++ % v.length]; };
eq("nhắc người quen: chưa gặp thì không nhắc", relMention("mira", [], seq(0)), null);
eq("nhắc người quen: 1/4 lần", [relMention("mira", ["willow"], seq(0.1, 0))?.other, relMention("mira", ["willow"], seq(0.5))], ["willow", null]);
// lịch riêng mở sau Chapter 3
const sunday = (() => { for (let d = 1; d < 15; d++) if (dateOf(d).weekday === 6) return d; })();
setWorld({});
eq("trước Chapter 3: CN 9:00 Kai không ở Boho", whereIs(npcById("kai"), { day: sunday, min: 540 }), null);
setWorld({ ch3: true });
eq("sau Chapter 3: CN 9:00 Kai ở biển Boho", whereIs(npcById("kai"), { day: sunday, min: 540 })?.street, "bbeach");
eq("lịch riêng nào cũng cần Chapter 3 (Fubuki: cần thêm đã quen; dòng c4meet, c4shoot, c4launch, c4night là cảnh Chapter 4, c6lookS cảnh Chapter 6)", Object.values(SPECIAL).flat().every((x) => ["ch3", "ch3fubuki", "c4meet", "c4shoot", "c4launch", "c4night", "c6lookS"].includes(x.need)), true);
setWorld({ c4shoot: true });
eq("C4.3 Đoạn 6: chờ chụp Maison Pearl thì 19:30 Kai ở đài phun nước Glass Office, 18:30 thì chưa", [whereIs(npcById("kai"), { day: sunday, min: 19.5 * 60 })?.street, whereIs(npcById("kai"), { day: sunday, min: 18.5 * 60 })?.at === "fountain"], ["goffice", false]);
setWorld({});
eq("quầy nước ép vẫn tìm được giờ Coral", npcById("coral").schedule.find((x) => x.at === "juice")?.from, 540);
setWorld({});

// 10/12 (C6.3 điểm 8): Bella có tim sau Chương 6
{
  const B = npcById("bella"), mon = [1, 2, 3, 4, 5, 6, 7].find((d) => dateOf(d).weekday === 0), sun = [1, 2, 3, 4, 5, 6, 7].find((d) => dateOf(d).weekday === 6);
  setWorld({});
  eq("Bella: chưa xong Chương 6 thì không ra phố", whereIs(B, { day: mon, min: 11 * 60 }), null);
  setWorld({ ch6: true });
  eq("Bella: xong Chương 6, thứ Hai 11:00 trước tường chụp ảnh, 17:00 dưới cổng hoa, 14:00 không có",
    [whereIs(B, { day: mon, min: 11 * 60 })?.at, whereIs(B, { day: mon, min: 17 * 60 })?.at, whereIs(B, { day: mon, min: 14 * 60 })], ["photo", "arch", null]);
  eq("Bella: Chủ nhật ở hậu trường, không trên phố", whereIs(B, { day: sun, min: 11 * 60 }), null);
  eq("Bella: đứng ở quảng trường Fashion Week", B.schedule.every((x) => x.street === "fweek"), true);
  setWorld({});
  const { C6_PICK } = await import("./chuyen.js");
  eq("Chương 6: nhánh A, C Bella +1 tim, B không cộng", [C6_PICK.c6A.hearts.bella, C6_PICK.c6B.hearts.bella, C6_PICK.c6C.hearts.bella], [1, undefined, 1]);
  eq("Bella có câu thoại đủ hai thứ tiếng", ["intro", "morning", "love", "m10"].every((k) => (NPC_LINES.bella[k]?.en?.length && NPC_LINES.bella[k]?.vi?.length)), true);
}

// ca cố ý sai: máy kiểm phải bắt được
const caught = !eq("(cố ý sai) 1 tim = 10 điểm", PER_HEART, 10);
bad--;
console.log(`\nĐộ thân: ${ok} đúng, ${bad} sai. ${caught ? "Ca cố ý sai bị bắt (máy kiểm chạy đúng)." : "CA CỐ Ý SAI KHÔNG BỊ BẮT: máy kiểm hỏng!"}`);
process.exit(bad || !caught ? 1 : 0);
