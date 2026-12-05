// Kiểm đồng hồ và ván lưu bằng máy: node games/fashionista/song/kiem-gio.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được nó, nếu không thì chính máy kiểm hỏng.
import { START, advance, sleep, morningDue, clockText, makeClock, norm, skyAt, MAX_STEP_MS } from "./dong-ho.js";
import { dateOf, seasonOf, eventOn, nextEvent, sunMin, isWeekEnd, EVENTS, SEASON_DAYS, SUN } from "./lich.js";
import { giftFor, takeGift, startOwned, codesInLook, COINS, ALL_OWNED_COINS } from "./qua.js";
import { makeSave, readSave, parseBackup, backupText, backupName, backupNote } from "./luu.js";

let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++; else { fail++; console.log("  SAI:", name, "\n    ra  ", JSON.stringify(got), "\n    cần ", JSON.stringify(want)); }
  return ok;
}
const r = (t) => ({ day: t.day, min: Math.round(t.min * 1000) / 1000 });

// 1 phút thật = 1 giờ game
let t = { day: 1, min: 480 }, c = makeClock(t);
for (let i = 0; i < 60 * 4; i++) c.tick(250);           // 60 giây thật, từng nhịp 0,25 s
eq("60 giây thật = 1 giờ game", r(c.t), { day: 1, min: 540 });
eq("1 nhịp quá dài bị chặn", r(advance({ day: 1, min: 0 }, 60000)), { day: 1, min: MAX_STEP_MS / 1000 });
eq("tick âm/không có thì đứng yên", r(advance({ day: 1, min: 100 }, -5)), { day: 1, min: 100 });

// qua nửa đêm
eq("23:59 + 2 phút game = ngày 2, 0:01", r(norm({ day: 1, min: 1439 + 2 })), { day: 2, min: 1 });

// dừng khi có lý do
c = makeClock({ day: 3, min: 600 });
c.hold("wardrobe"); c.tick(200);
eq("mở phòng thử đồ thì đứng", r(c.t), { day: 3, min: 600 });
c.hold("hidden"); c.release("wardrobe"); c.tick(200);
eq("còn một lý do (đổi tab) vẫn đứng", r(c.t), { day: 3, min: 600 });
c.release("hidden"); c.tick(200);
eq("hết lý do thì chạy", r(c.t), { day: 3, min: 600.2 });

// ngủ
eq("ngủ 22:00 ngày 1 → 7:00 ngày 2", sleep({ day: 1, min: 22 * 60 }), { day: 2, min: 420 });
eq("ngủ 2:00 ngày 2 (thức qua đêm) → 7:00 ngày 2", sleep({ day: 2, min: 120 }), { day: 2, min: 420 });
eq("ngủ trưa 13:00 ngày 4 → 7:00 ngày 5", sleep({ day: 4, min: 13 * 60 }), { day: 5, min: 420 });
eq("ngủ đúng 7:00 → 7:00 hôm sau", sleep({ day: 1, min: 420 }), { day: 2, min: 420 });

// quà buổi sáng tính theo ngày game
eq("ngày 2 chưa nhận", morningDue({ day: 2, min: 420 }, 1), true);
eq("ngày 2 nhận rồi", morningDue({ day: 2, min: 600 }, 2), false);

// chữ đồng hồ
eq("0:00", clockText({ day: 1, min: 0 }), "12:00 AM");
eq("7:05", clockText({ day: 1, min: 425.9 }), "7:05 AM");
eq("13:30", clockText({ day: 1, min: 810 }), "1:30 PM");

// trời
eq("trưa không tối", skyAt(12 * 60).dark, 0);
eq("nửa đêm tối", skyAt(0).dark > 0.5, true);

// ván lưu
const look = { skin: "#ffe1cf" }, closet = [look];
const s3 = makeSave(look, closet, { day: 5, min: 123.456, lastMorning: 5 });
eq("lưu rồi đọc lại", readSave(JSON.parse(JSON.stringify(s3))), { look, closet, life: { day: 5, min: 123.46, lastMorning: 5 }, coins: 0, owned: [], freeAll: false });
eq("ván cũ v2 giữ look, giờ bắt đầu 8:00 ngày 1", readSave({ v: 2, look, closet }), { look, closet, life: { ...START, lastMorning: 0 }, coins: 0, owned: null, freeAll: false });
eq("ván v3 (Mốc 1) đọc được, chưa có owned", readSave({ v: 3, look, closet, life: { day: 9, min: 60, lastMorning: 9 } }), { look, closet, life: { day: 9, min: 60, lastMorning: 9 }, coins: 0, owned: null, freeAll: false });
const s4 = makeSave(look, closet, { day: 7, min: 420, lastMorning: 7 }, { coins: 230, owned: new Set(["top/tee", "hair/bob"]), freeAll: true });
eq("ván v4 giữ xu, đồ đã có, công tắc", readSave(JSON.parse(JSON.stringify(s4))), { look, closet, life: { day: 7, min: 420, lastMorning: 7 }, coins: 230, owned: ["hair/bob", "top/tee"], freeAll: true });
eq("không phải ván", readSave({ v: 9 }), null);
eq("file sao lưu đọc lại được", parseBackup(backupText(s3))?.life.day, 5);
eq("file của game khác bị từ chối", parseBackup(JSON.stringify({ game: "sunny-farm", v: 3 })), null);
eq("file hỏng bị từ chối", parseBackup("{abc"), null);
eq("tên file", backupName(new Date(2026, 11, 5)), "fashionista-backup-2026-12-05.json");
eq("ghi chú sao lưu", backupNote(10 * 864e5, 1), "Last backup: 9 days ago · time for a new one.");

// ---- lịch (Mốc 2) ----
eq("ngày 1 = thứ Hai, xuân 1, năm 1", dateOf(1), { year: 1, season: 0, date: 1, weekday: 0 });
eq("ngày 7 = Chủ nhật, xuân 7", dateOf(7), { year: 1, season: 0, date: 7, weekday: 6 });
eq("ngày 8 = thứ Hai, hè 1", dateOf(8), { year: 1, season: 1, date: 1, weekday: 0 });
eq("ngày 28 = đông 7, năm 1", dateOf(28), { year: 1, season: 3, date: 7, weekday: 6 });
eq("ngày 29 = sang năm 2, xuân 1", dateOf(29), { year: 2, season: 0, date: 1, weekday: 0 });
eq("mùa dài 28 ngày: ngày 29 = hè 1", dateOf(29, 28), { year: 1, season: 1, date: 1, weekday: 0 });
eq("ngày hỏng thì coi như ngày 1", dateOf("abc"), dateOf(1));
eq("mùa của ngày 20", seasonOf(20), "autumn");
eq("Chủ nhật là cuối tuần", [isWeekEnd(7), isWeekEnd(8), isWeekEnd(14)], [true, false, true]);
eq("ván Mốc 1 đang ở ngày 5 → thứ Sáu, xuân 5", dateOf(5), { year: 1, season: 0, date: 5, weekday: 4 });
eq("Tết là xuân 1", eventOn(1)?.id, "newYear");
eq("Tết năm 2", eventOn(29)?.id, "newYear");
eq("Halloween là thu 7", eventOn(21)?.id, "halloween");
eq("ngày thường không có lễ", eventOn(2), null);
eq("lễ kế tiếp từ ngày 2 là Beach Day sau 9 ngày", [nextEvent(2).event.id, nextEvent(2).inDays], ["beachDay", 9]);
eq("mọi lễ nằm trong mùa", EVENTS.every((e) => e.date >= 1 && e.date <= SEASON_DAYS && e.season >= 0 && e.season < 4), true);
eq("xuân giữ đúng giờ trời Mốc 1", [sunMin(600, "spring"), sunMin(0, "spring")], [600, 0]);
eq("mặt trời mọc mùa nào cũng về 6:00 gốc", Object.keys(SUN).map((k) => Math.round(sunMin(SUN[k][0], k))), [360, 360, 360, 360]);
eq("mặt trời lặn mùa nào cũng về 19:00 gốc", Object.keys(SUN).map((k) => Math.round(sunMin(SUN[k][1], k))), [1140, 1140, 1140, 1140]);
eq("đông 18:00 đã tối hơn hè 18:00", skyAt(sunMin(1080, "winter")).dark > skyAt(sunMin(1080, "summer")).dark, true);
eq("7:00 sáng đông trời còn tối hơn 7:00 sáng hè", skyAt(sunMin(420, "winter")).dark > skyAt(sunMin(420, "summer")).dark, true);
let mono = true, prev = -1;   // phút gốc luôn tăng dần trong ngày (không giật lùi), trừ chỗ vòng qua nửa đêm
for (const se of Object.keys(SUN)) { prev = -1; for (let m = 0; m < 1440; m += 5) { const b = (sunMin(m, se) - sunMin(0, se) + 1440) % 1440; if (b < prev) mono = false; prev = b; } }
eq("giờ trời theo mùa không giật lùi", mono, true);

// ---- quà mỗi sáng (Mốc 2) ----
const CAT = [
  { code: "top/tee", rarity: "common", starter: true }, { code: "top/a", rarity: "common" }, { code: "top/b", rarity: "rare" },
  { code: "hat/c", rarity: "super" }, { code: "hat/d", rarity: "common" },
];
const own0 = startOwned(CAT, [{ top: { id: "a" }, hat: null, hair: { id: "khong-co" } }]);
eq("đồ khởi đầu + đồ đang mặc là đã có, mã lạ bị bỏ", [...own0].sort(), ["top/a", "top/tee"]);
eq("mã món trong look", codesInLook({ skin: "#fff", hair: { id: "bob", color: "#000" }, hat: null }), ["hair/bob"]);
eq("thứ Hai (ngày 1) được 30 xu", giftFor(1, own0, CAT), { kind: "coins", n: COINS[0] });
eq("thứ Bảy (ngày 6) được 60 xu", giftFor(6, own0, CAT), { kind: "coins", n: 60 });
const g7 = giftFor(7, own0, CAT);
eq("Chủ nhật (ngày 7) được 1 món chưa có", g7.kind === "item" && !own0.has(g7.code) && CAT.some((c) => c.code === g7.code), true);
eq("cùng một ngày luôn ra cùng quà", giftFor(7, own0, CAT), g7);
eq("đủ đồ rồi thì Chủ nhật bù xu", giftFor(14, new Set(CAT.map((c) => c.code)), CAT), { kind: "coins", n: ALL_OWNED_COINS });
const tk = takeGift(g7, 100, own0);
eq("nhận món thì thêm vào đồ đã có, xu giữ nguyên", [tk.coins, tk.owned.has(g7.code), own0.has(g7.code)], [100, true, false]);
eq("nhận xu thì cộng xu", takeGift({ kind: "coins", n: 40 }, 100, own0).coins, 140);
let seen = new Set(), own = new Set(own0);   // 52 tuần: Chủ nhật nào cũng ra món mới cho tới khi hết, không trùng
for (let w = 1; w <= 6; w++) { const g = giftFor(w * 7, own, CAT); if (g.kind === "item") { if (seen.has(g.code)) seen.add("TRÙNG"); seen.add(g.code); own.add(g.code); } }
eq("Chủ nhật liên tiếp không ra món trùng, hết đồ thì thôi", [seen.size, seen.has("TRÙNG"), own.size], [3, false, 5]);
let rare = 0; const many = Array.from({ length: 400 }, (_, i) => ({ code: "x/" + i, rarity: i < 300 ? "common" : i < 390 ? "rare" : "super" }));
for (let w = 1; w <= 2000; w++) if (many.find((c) => c.code === giftFor(w * 7, new Set(), many).code).rarity === "super") rare++;
eq("món siêu hiếm ra ít (khoảng 3%)", rare > 20 && rare < 120, true);

const real = { pass, fail };
// ---- ca cố ý sai: phải trượt ----
const caught = !eq("(cố ý sai) 60 giây thật = 2 giờ game", r(advance({ day: 1, min: 0 }, 250)), { day: 1, min: 0.5 });
console.log(`\n${real.pass} ca đúng, ${real.fail} ca sai. Ca cố ý sai ${caught ? "bị bắt đúng" : "KHÔNG bị bắt: máy kiểm hỏng"}.`);
process.exit(real.fail || !caught ? 1 : 0);
