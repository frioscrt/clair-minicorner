// Kiểm đồng hồ và ván lưu bằng máy: node games/fashionista/song/kiem-gio.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được nó, nếu không thì chính máy kiểm hỏng.
import { START, advance, sleep, morningDue, clockText, makeClock, norm, skyAt, MAX_STEP_MS } from "./dong-ho.js";
import { dateOf, seasonOf, eventOn, nextEvent, sunMin, isWeekEnd, EVENTS, SEASON_DAYS, SUN } from "./lich.js";
import { giftFor, takeGift, startOwned, codesInLook, COINS, ALL_OWNED_COINS } from "./qua.js";
import { stockFor, shelfToday, styleFor, isLimited, buy, isOpen, priceOf, PRICE, SHELF, SHOP_STYLES } from "./cua-hang.js";
import { NPCS, npcById, npcLook, whereIs, onStreet, inShop, tasteOf, talk, dialog, cleanFriends, LINES, MAX_HEARTS, setWorld } from "./npc.js";
import { SLOTS, SETS, defaultHome, cleanHome, buyStyle, useStyle, owns, slotAt, setCount, priceOfStyle } from "./noi-that.js";
import { DX } from "./phong.js";
import { makeSave, readSave, parseBackup, backupText, backupName, backupNote, V } from "./luu.js";
import { SHOOTS, defaultJobs, cleanJobs, unlockedCount, isUnlocked, nextShoot, scoreLook, finishShoot, giftForShoot, totalStars, STAR_COINS, GIFT_FALLBACK } from "./viec.js";
import { CATALOG } from "../kho.js";
import * as WR from "./sap-vai.js";
import { isLimited as limitedC } from "./cua-hang.js";
import * as AU from "./dau-gia.js";
import * as CH from "./ruong.js";
import * as NH from "./nhan-hang.js";
import { GO_SPOTS } from "./pho-5.js";
import { NY_SPOTS, CURL_DOOR, POP_DOOR } from "./pho-6.js";
import * as DD from "./dem-dien.js";
import * as FW from "./tuan-le.js";
import { RIVALS, ZONE_RIVALS, ALL_RIVALS, ZONE_SLOTS, openRivals, JUDGES, rivalById, defaultDuels, cleanDuels, unlockedRivals, isRivalOpen, nextRival, beaten, judgeLook, rivalScore, prizeFor, finishDuel, isOpenRW, LOSE_COINS, PRIZE_FALLBACK, DUEL_LINES, judgeLine, rivalLevel, rivalLook, planRoll, LV_COINS, CHARM_DIV, STEP_GAIN, THEME_PT, THEME_CAP, LV_PTS, JUDGE_LINES, rivalPts } from "./thi.js";
import { STATS, STYLE_STAT, STYLE_FIX, splitStats, statsOf, lookStats } from "../chi-so.js";
import { FABRICS, SEW_SLOTS, NO_SEW_SETS, FAB_PRICE, RACK_MAX, PIECES, defaultSew, cleanSew, recipeOf, hoursOf, missing, canSew, patterns, isSewable, rackLeft, buyFabric, addFabric, shootFabric, duelFabric, sewItem, SEW_SPOTS, SEWW, PLAN_PRICE, needsPlan, planFor, buyPlan, winPlan, givePlan, giveKit, shootPlan, PLAN_TIERS, PLAN_PRICES } from "./may.js";
import { ZONES, zoneAt, zoneOf, zoneOpen, MW, MH } from "./ban-do.js";
import { POST_EXP, POST_MAX_ITEMS, LEVELS, levelOf, progress, ZONE_LEVEL, GAIN, defaultSocial, cleanSocial, addFollowers, trendsFor, scorePost, makePost, postedToday, commentsFor, short, TREND_STYLES, TREND_THEMES } from "./mang.js";
import { SHOPS, shopStock, shopToday, sellsIn } from "./tiem.js";
import { boutiqueStock, boutiqueToday, rackOf, rackItems, discountOn, priceIn, dig, rackOpen, payBasket, shelfSize, sellsHere, BOUTIQUE_SLOTS, RACKS, DISC_OFF, showSet, BT_SPOTS, BTW, BT_WALK } from "./tiem.js";
import { mustSleep } from "./dong-ho.js";
import { HOUSE_PRICE, defaultHouse, cleanHouse, buyHouse, houseHome, HOUSE_SPOTS, MANNEQUINS, BX, FO, HW, GX } from "./nha.js";

import { shiftQuery, linaFace } from "../../chung/ca-lam.js";
import { shiftRacks } from "../../lumi-boutique/khach.js";
import { shiftBonus } from "../../lumi-sparkle/bo-suu-tap.js";
import { JOBS, jobById, jobAtPlace, jobPoints, openJobs, defaultWork, cleanWork, jobLevel, book, cancel, canCancel, shiftNow, latePct, payFor, finishShift, afterShift, settle, charge, endOf } from "./lam-them.js";
import { PEOPLE, cleanInbox, addMsg, unreadCount, markRead, threadsOf, seedInbox, postsOn, feedAt, SPOTS, INBOX_MAX } from "./dien-thoai.js";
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
// set Comfy Move: cờ moveKit giữ qua lưu / đọc; ván không có cờ thì đọc ra không có khoá moveKit (09/12)
eq("moveKit giữ qua lưu", readSave(JSON.parse(JSON.stringify(makeSave(look, closet, { day: 5, min: 0, lastMorning: 5 }, { moveKit: true })))).moveKit, true);
eq("ván không chọn set thì không có moveKit", "moveKit" in readSave(JSON.parse(JSON.stringify(s3))), false);
eq("lưu rồi đọc lại", readSave(JSON.parse(JSON.stringify(s3))), { look, closet, life: { day: 5, min: 123.46, lastMorning: 5 }, coins: 0, owned: [], place: { where: "home", x: null }, shop: null, friends: {}, home: defaultHome(), jobs: defaultJobs(), house: defaultHouse(), duels: defaultDuels(), sew: defaultSew(), social: defaultSocial() });
eq("ván cũ v2 giữ look, giờ bắt đầu 8:00 ngày 1", readSave({ v: 2, look, closet }), { look, closet, life: { ...START, lastMorning: 0 }, coins: 0, owned: null, place: { where: "home", x: null }, shop: null, friends: {}, home: defaultHome(), jobs: defaultJobs(), house: defaultHouse(), duels: defaultDuels(), sew: defaultSew(), social: defaultSocial() });
eq("ván v3 (Mốc 1) đọc được, chưa có owned", readSave({ v: 3, look, closet, life: { day: 9, min: 60, lastMorning: 9 } }), { look, closet, life: { day: 9, min: 60, lastMorning: 9 }, coins: 0, owned: null, place: { where: "home", x: null }, shop: null, friends: {}, home: defaultHome(), jobs: defaultJobs(), house: defaultHouse(), duels: defaultDuels(), sew: defaultSew(), social: defaultSocial() });
const s4 = makeSave(look, closet, { day: 7, min: 420, lastMorning: 7 }, { coins: 230, owned: new Set(["top/tee", "hair/bob"]) });
eq("ván v4 giữ xu, đồ đã có", readSave(JSON.parse(JSON.stringify(s4))), { look, closet, life: { day: 7, min: 420, lastMorning: 7 }, coins: 230, owned: ["hair/bob", "top/tee"], place: { where: "home", x: null }, shop: null, friends: {}, home: defaultHome(), jobs: defaultJobs(), house: defaultHouse(), duels: defaultDuels(), sew: defaultSew(), social: defaultSocial() });
const s5 = makeSave(look, closet, { day: 8, min: 600 }, { coins: 5, owned: [], place: { where: "street", x: 412.6 }, shop: { day: 8, style: "cute", codes: ["top/a", 3] } });
eq("ván v5 giữ chỗ đứng và kệ cửa hàng", [readSave(JSON.parse(JSON.stringify(s5))).place, readSave(JSON.parse(JSON.stringify(s5))).shop], [{ where: "street", x: 413 }, { day: 8, style: "cute", codes: ["top/a"] }]);
eq("chỗ lạ thì về nhà", readSave({ ...s5, place: { where: "moon" } }).place, { where: "home", x: null });
eq("không phải ván", readSave({ v: 99 }), null);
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

// ---- cửa hàng (Mốc 3) ----
const ST = ["casual", "cute", "vintage", "y2k", "office", "boho", "elegant", "sporty", "street", "fantasy", "gothic", "virtual"];   // 11/12 thêm gothic, virtual (đã vào SHOP_STYLES)
const SHOP = Array.from({ length: 360 }, (_, i) => ({ code: "s/" + i, rarity: i % 10 < 7 ? "common" : i % 10 < 9 ? "rare" : "super", styles: [ST[Math.floor(i / 30)]], themes: i === 3 ? ["halloween"] : [] }));
const it = (code) => SHOP.find((c) => c.code === code), rarOf = (code) => it(code).rarity;
const st = stockFor(3, SHOP);
eq("kệ có 8 món, không trùng, cùng một style", [st.codes.length, new Set(st.codes).size, st.codes.every((c) => it(c).styles[0] === st.style)], [SHELF, SHELF, true]);
let mixOk = true, supers = 0, lim = false, repeat = false, styles = new Set();
for (let d = 1; d <= 400; d++) {
  const k = stockFor(d, SHOP), rr = k.codes.map(rarOf), n = (x) => rr.filter((y) => y === x).length;
  if (n("common") !== 6 || n("rare") + n("super") !== 2 || n("super") > 1) mixOk = false;
  supers += n("super"); styles.add(k.style);
  if (k.codes.some((c) => isLimited(it(c)))) lim = true;
  if (d > 1 && k.style === styleFor(d - 1)) repeat = true;
}
eq("mỗi kệ: 6 thường, 1 hiếm, 1 hiếm hoặc rất hiếm (400 ngày)", mixOk, true);
// kho thật (11/12, sau tờ 78): mọi style tiệm đủ 6 món thường mỗi ngày
{ const R = Object.fromEntries(CATALOG.map((c) => [c.code, c.rarity])), thieu = new Set();
  for (let d = 1; d <= 400; d++) { const k = stockFor(d, CATALOG); if (k.codes.filter((c) => R[c] === "common").length !== 6) thieu.add(k.style); }
  eq("kho thật: kệ style nào cũng đủ 6 món thường (400 ngày)", [...thieu], []); }
eq("rất hiếm ra khoảng 30% số ngày", supers > 80 && supers < 160, true);
eq("không bán đồ giới hạn (fantasy, Halloween), style nào cũng có ngày bán", [lim, styles.has("fantasy"), styles.size], [false, false, SHOP_STYLES.length]);
eq("không bán cùng style hai ngày liền", repeat, false);
eq("cùng một ngày cùng một kệ", stockFor(3, SHOP), st);
eq("style ít món thì lấy thêm món ngoài style cho đủ 8", stockFor(3, SHOP.filter((c) => c.styles[0] !== st.style || c.code === st.codes[0])).codes.length, SHELF);
eq("kệ đã lưu cùng ngày thì giữ nguyên", shelfToday(3, { day: 3, style: st.style, codes: st.codes }, SHOP).codes, st.codes);
eq("sang ngày mới thì xếp kệ mới", shelfToday(4, { day: 3, style: st.style, codes: st.codes }, SHOP), { day: 4, ...stockFor(4, SHOP) });
eq("giá theo độ hiếm", [priceOf({ rarity: "common" }), priceOf({ rarity: "rare" }), priceOf({ rarity: "super" })], [PRICE.common, PRICE.rare, PRICE.super]);
const b1 = buy("s/0", 100, new Set(), SHOP);
eq("mua món thường: trừ xu, thêm vào đồ đã có", [b1.ok, b1.coins, b1.owned.has("s/0")], [true, 100 - PRICE.common, true]);
eq("không đủ xu thì không mua", buy("s/9", 100, new Set(), SHOP).why, "coins");
eq("đã có rồi thì không mua lại", buy("s/0", 100, b1.owned, SHOP).why, "owned");
eq("đúng giá thì mua được, còn 0 xu", buy("s/7", PRICE.rare, new Set(), SHOP).coins, 0);
eq("tiệm mở 8:00, đóng 21:00 (07/12)", [isOpen(7 * 60 + 59), isOpen(8 * 60), isOpen(20 * 60 + 59), isOpen(21 * 60)], [false, true, true, false]);

const limCat = [{ code: "x/fan", rarity: "common", styles: ["fantasy"], themes: [] }, { code: "x/hal", rarity: "common", styles: [], themes: ["halloween"] }, { code: "x/ok", rarity: "common", styles: ["cute"], themes: [] }];
let limGift = false; for (let w = 1; w <= 50; w++) if (giftFor(w * 7, new Set(), limCat).code !== "x/ok") limGift = true;
eq("quà Chủ nhật không ra đồ giới hạn; chỉ còn đồ giới hạn thì bù xu", [limGift, giftFor(7, new Set(["x/ok"]), limCat)], [false, { kind: "coins", n: ALL_OWNED_COINS }]);

// ---- NPC có giờ giấc (Mốc 4) ----
const mira = npcById("mira"), rose = npcById("rose"), kai = npcById("kai");
eq("Mira 8:00 thứ Hai ở quán", whereIs(mira, { day: 1, min: 480 }), { at: "cafe", x: 772, street: "street" });
eq("Mira 15:00 sang ghế công viên (giờ cuối khung trước thuộc khung sau)", whereIs(mira, { day: 1, min: 900 }).at, "bench");
eq("Mira 21:00 về nhà", whereIs(mira, { day: 1, min: 1260 }), null);
eq("Rose 12:30 ở trong tiệm, không đứng trên phố", [whereIs(rose, { day: 2, min: 750 }).at, onStreet({ day: 2, min: 750 }).some((o) => o.npc.id === "rose"), inShop({ day: 2, min: 750 }).map((n) => n.id)], ["shop", false, ["rose"]]);
eq("Kai Chủ nhật 11:00 không ra biển, 14:00 ở quán", [whereIs(kai, { day: 7, min: 660 }), whereIs(kai, { day: 7, min: 840 }).at], [null, "cafe"]);
eq("Kai thứ Bảy 11:00 ở biển", whereIs(kai, { day: 6, min: 660 }).at, "sea");
eq("3:00 sáng phố vắng", onStreet({ day: 3, min: 180 }).length, 0);
let gap = false; for (const n of NPCS) for (const sc of n.schedule) if (!(sc.from < sc.to) || (sc.at !== "shop" && !(sc.x > 0))) gap = true;
eq("bảng giờ hợp lệ (từ < đến, đứng phố thì có chỗ)", gap, false);
eq("bộ đồ đổi theo mùa", [npcLook(mira, 1).top.id, npcLook(mira, 8).dress.id, npcLook(mira, 22).other.id], ["striped", "sundress", "muffler"]);
let linesOk = true;
for (const n of NPCS) for (const k of ["intro", "morning", "afternoon", "evening", "spring", "summer", "autumn", "winter", "love", "like", "meh", "again", "m5", "m10", "newYear", "beachDay", "halloween", "christmas"]) {
  const v = LINES[n.id][k]; if (!v || !v.en?.length || v.en.length !== v.vi?.length) linesOk = false;
}
eq("đủ câu thoại hai thứ tiếng cho mọi NPC", linesOk, true);
const NCAT = [{ slot: "top", id: "c1", styles: ["cute"] }, { slot: "skirt", id: "c2", styles: ["cute", "casual"] }, { slot: "shoes", id: "e1", styles: ["elegant"] }, { slot: "hair", id: "h", styles: ["cute"] }];
const lookCute = { hair: { id: "h" }, top: { id: "c1" }, skirt: { id: "c2" }, shoes: { id: "e1" }, skin: "#fff" };
eq("gu: 2/3 món dễ thương thì Mira mê", tasteOf(mira, lookCute, NCAT), { n: 3, hit: 2, verdict: "love" });
eq("gu: 1 món sang trọng thì Rose khen vừa", tasteOf(rose, lookCute, NCAT).verdict, "like");
eq("gu: không món nào hợp thì Kai chê nhẹ", tasteOf(kai, lookCute, NCAT).verdict, "meh");
// 5.3 (08/12): độ thân tính bằng điểm, 100 điểm = 1 tim; chi tiết ở song/kiem-than.mjs
let fr = {}, res = talk(fr, "mira", { day: 4, min: 500 }, lookCute, NCAT);
eq("lần đầu gặp: +10 nói chuyện +10 hợp gu", [res.first, res.gained, res.friends.mira.pts], [true, 20, 20]);
res = talk(res.friends, "mira", { day: 4, min: 600 }, lookCute, NCAT);
eq("cùng ngày nói lại: không thêm điểm", [res.first, res.again, res.gained, res.friends.mira.pts], [false, true, 0, 20]);
res = talk(res.friends, "mira", { day: 5, min: 600 }, { top: { id: "e1" } }, NCAT);
eq("ngày mới, đồ không hợp gu: chỉ +10", [res.gained, res.friends.mira.pts], [10, 30]);
fr = cleanFriends({ kai: { hearts: 9, met: true, talkDay: 1, likeDay: 0 } });
eq("ván cũ 9 tim thành 900 điểm", fr.kai.pts, 900);
fr = { kai: { ...fr.kai, pts: 995 } };
res = talk(fr, "kai", { day: 2, min: 700 }, lookCute, NCAT);
eq("tim tối đa 10, chạm mốc 10", [res.hearts, res.milestone, res.friends.kai.pts], [MAX_HEARTS, 10, 1000]);
eq("dọn dữ liệu bạn bè lạ", cleanFriends({ mira: { hearts: 99, met: 1 }, ghost: { hearts: 3 } }), { mira: { pts: 1000, met: true, days: {}, got8: false } });
const first = talk({}, "rose", { day: 1, min: 600 }, lookCute, NCAT);
eq("thoại lần đầu: giới thiệu 2 câu + nhận xét đồ", dialog("rose", first, { day: 1, min: 600 }, "vi", () => 0).length, 3);
eq("thoại ngày lễ: Tết thì chúc Tết", dialog("mira", { verdict: "meh", gained: 1 }, { day: 1, min: 600 }, "en", () => 0)[0], LINES.mira.newYear.en[0]);
eq("nói lại cùng ngày không thêm tim: chỉ 1 câu", dialog("kai", { again: true, gained: 0, verdict: "love" }, { day: 3, min: 600 }, "en", () => 0).length, 1);
const s6 = makeSave(look, closet, { day: 9, min: 600 }, { friends: res.friends });
eq("ván v6 giữ độ thân", readSave(JSON.parse(JSON.stringify(s6))).friends.kai.pts, 1000);
eq("ván v5 cũ chưa có bạn", readSave({ ...s5 }).friends, {});

// ---- Mốc 5: đồ đạc đổi kiểu ----
const hm0 = defaultHome();
eq("phòng mặc định: 10 chỗ, đều kiểu Cozy", [SLOTS.length, Object.values(hm0.use).every((k) => k === "cozy")], [10, true]);
eq("mỗi chỗ đủ 4 kiểu", SLOTS.every((s) => SETS.every((k) => s.v[k] && typeof s.v[k].draw === "function")), true);
let bf = buyStyle("bed", "princess", 750, hm0);
eq("thiếu xu thì không mua được giường", [bf.ok, bf.why, bf.coins], [false, "coins", 750]);
bf = buyStyle("bed", "princess", 850, hm0);
eq("đủ xu: trừ đúng giá, có món, dùng luôn", [bf.ok, bf.coins, owns(bf.home, "bed", "princess"), bf.home.use.bed], [true, 850 - priceOfStyle("bed", "princess"), true, "princess"]);
eq("mua lại món đã có: không cho", buyStyle("bed", "princess", 999, bf.home).why, "owned");
eq("kiểu Cozy không bán", buyStyle("bed", "cozy", 999, hm0).why, "gone");
eq("đổi lại kiểu Cozy", useStyle(bf.home, "bed", "cozy").use.bed, "cozy");
eq("không đổi sang kiểu chưa có", useStyle(hm0, "rug", "mint").use.rug, "cozy");
eq("đếm món của bộ", [setCount(bf.home, "princess"), setCount(bf.home, "cozy")], [1, 10]);
eq("dọn home lạ: bỏ món lạ, kiểu chưa mua quay về Cozy", cleanHome({ use: { bed: "mint", rug: "vintage", ghost: "x" }, own: ["rug/vintage", "sofa/mint", "bed/cozy"] }),
  { use: { ...hm0.use, rug: "vintage" }, own: ["rug/vintage"] });
eq("home hỏng thì về phòng mặc định", cleanHome("x"), hm0);
eq("chạm giữa tủ quần áo ra chỗ tủ", slotAt(DX + 300, 100)?.id, "wardrobe");
eq("chạm sàn trống: không trúng món nào", slotAt(DX + 190, 170), null);
eq("chạm đồng hồ treo tường", slotAt(DX + 104, 56)?.id, "clock");
const s7 = makeSave(look, closet, { day: 9, min: 600 }, { home: bf.home, place: { where: "lane", x: 500 } });
const r7 = readSave(JSON.parse(JSON.stringify(s7)));
eq("ván v7 giữ kiểu đồ đạc + đứng ở Maple Lane", [s7.v - V + 7, r7.home.use.bed, r7.home.own, r7.place.where], [7, "princess", ["bed/princess"], "lane"]);
eq("ván v6 cũ: phòng mặc định", readSave(JSON.parse(JSON.stringify(s6))).home, hm0);

// ---- Mốc 6: nhà riêng Maple House ----
const hs0 = defaultHouse();
eq("chưa mua nhà, phòng ngủ trong nhà toàn Cozy", [hs0.bought, Object.values(hs0.use).every((k) => k === "cozy")], [0, true]);
let bh = buyHouse(HOUSE_PRICE - 1, hs0, 12);
eq("thiếu 1 xu thì không mua được nhà", [bh.ok, bh.why, bh.coins], [false, "coins", HOUSE_PRICE - 1]);
bh = buyHouse(HOUSE_PRICE + 30, hs0, 12);
eq("đủ xu: trừ đúng giá, ghi ngày mua", [bh.ok, bh.coins, bh.house.bought], [true, 30, 12]);
eq("mua nhà lần hai: không cho, không trừ xu", [buyHouse(9999, bh.house, 20).why, buyHouse(9999, bh.house, 20).coins], ["owned", 9999]);
const hmB = { ...bf.home, own: ["bed/princess", "rug/mint"] };
eq("nhà dùng kiểu đã mua ở Lumi Home, kiểu chưa mua về Cozy", cleanHouse({ bought: 3, use: { bed: "princess", rug: "vintage", ghost: "x" } }, hmB.own).use,
  { ...hs0.use, bed: "princess" });
eq("dữ liệu nhà hỏng thì về chưa mua", cleanHouse("x"), hs0);
eq("houseHome: kiểu riêng của nhà, kho kiểu chung", houseHome(hmB, { bought: 3, use: { ...hs0.use, rug: "mint" } }), { use: { ...hs0.use, rug: "mint" }, own: hmB.own });
const s8 = makeSave(look, closet, { day: 20, min: 600 }, { home: hmB, house: { bought: 18, use: { ...hs0.use, bed: "princess" } }, place: { where: "house", x: 600 } });
const r8 = readSave(JSON.parse(JSON.stringify(s8)));
eq("ván v8 giữ nhà, kiểu giường trong nhà, đứng trong nhà", [s8.v - V + 8, r8.house.bought, r8.house.use.bed, r8.home.use.bed, r8.place.where], [8, 18, "princess", hmB.use.bed, "house"]);
eq("ván v7 cũ: chưa có nhà", readSave(JSON.parse(JSON.stringify(s7))).house, hs0);
eq("ván ghi đứng trong nhà mà chưa mua nhà: ra Maple Lane", readSave({ ...s8, house: { bought: 0 } }).place.where, "lane");
eq("phòng ngủ trong nhà nằm giữa phòng thay đồ và vườn", [BX > MANNEQUINS[2] + 20, FO + DX + 360 <= GX, GX < HW], [true, true, true]);
eq("chạm tủ quần áo phòng ngủ trong nhà ra đúng chỗ", slotAt(DX + 300 + FO - FO, 100)?.id, "wardrobe");
eq("chạm ma-nơ-canh không trùng tủ lớn", MANNEQUINS.every((x) => x - 18 > HOUSE_SPOTS.closet.x1), true);

// ---- Đợt 1 nhiệm vụ: buổi chụp với Kai ----
const J0 = defaultJobs(), ownJ = startOwned(CATALOG, []);
const LKJ = (o) => ({ skin: "#ffe1cf", eye: "#4f8fd8", hair: { id: "long", color: "#b9805a" }, top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null, earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null, ...o });
const picnicLook = LKJ({ top: { id: "tee" }, bottom: { id: "shorts" }, shoes: { id: "sneakers" }, headband: { id: "plain" } });
eq("10 buổi chụp, mỗi buổi một đề có thật trong kho", [SHOOTS.length, SHOOTS.every((s) => CATALOG.some((c) => c.themes.includes(s.theme)))], [10, true]);
eq("không buổi nào dùng đề Halloween (đồ giới hạn)", SHOOTS.some((s) => s.theme === "halloween"), false);
eq("mới chơi: chỉ mở buổi 1, Kai mời buổi 1", [unlockedCount(J0), nextShoot(J0).id, isUnlocked(J0, "school")], [1, "picnic", false]);
eq("bộ picnic đồ khởi đầu: 4/4 món hợp, 3 sao", scoreLook(picnicLook, "picnic", CATALOG), { n: 4, hits: ["top/tee", "bottom/shorts", "shoes/sneakers", "headband/plain"], stars: 3 });
eq("tóc không tính là món", scoreLook(LKJ({}), "picnic", CATALOG), { n: 0, hits: [], stars: 0 });
eq("2/4 món hợp: 2 sao", scoreLook(LKJ({ top: { id: "tee" }, bottom: { id: "shorts" }, shoes: { id: "maryjane" }, bow: { id: "big" } }), "picnic", CATALOG).stars, 2);
eq("1/4 món hợp: 1 sao", scoreLook(LKJ({ top: { id: "sailor" }, skirt: { id: "pleated" }, shoes: { id: "sneakers" }, bow: { id: "big" } }), "picnic", CATALOG).stars, 1);
// đủ 3 món hợp nhưng chưa tới 3/4: 2 sao
eq("3/5 món hợp: 2 sao (chưa đủ 3/4)", scoreLook(LKJ({ top: { id: "tee" }, bottom: { id: "shorts" }, shoes: { id: "sneakers" }, bow: { id: "big" }, socks: { id: "thigh" } }), "picnic", CATALOG).stars, 2);
const T1 = { day: 3, min: 700 };
let fs = finishShoot(J0, "picnic", T1, LKJ({ top: { id: "sailor" } }), CATALOG, 10, ownJ);
eq("0 món hợp đề: không tính, không mất lượt", [fs.ok, fs.why, fs.jobs.day, fs.coins], [false, "off", 0, 10]);
eq("buổi chưa mở thì không chụp được", finishShoot(J0, "beach", T1, picnicLook, CATALOG, 10, ownJ).why, "locked");
fs = finishShoot(J0, "picnic", T1, picnicLook, CATALOG, 10, ownJ);
eq("ảnh chụp lần đầu là ảnh đẹp nhất (nhớ dáng chụp)", fs.isBest, true);
const g1 = fs.gift && CATALOG.find((c) => c.code === fs.gift);
eq("3 sao lần đầu: +100 xu, tặng món hợp đề chưa có, không giới hạn", [fs.ok, fs.stars, fs.coins, !!g1, g1 && g1.themes.includes("picnic"), g1 && !limitedC(g1), g1 && !ownJ.has(g1.code), fs.owned.has(fs.gift)], [true, 3, 10 + STAR_COINS[3], true, true, true, true, true]);
eq("ghi ngày chụp + ảnh đẹp nhất, mở buổi 2", [fs.jobs.day, fs.jobs.best.picnic.stars, fs.jobs.best.picnic.look.top.id, unlockedCount(fs.jobs), nextShoot(fs.jobs).id], [3, 3, "tee", 2, "school"]);
eq("cùng ngày chụp lần hai: không cho", finishShoot(fs.jobs, "school", { day: 3, min: 900 }, picnicLook, CATALOG, 0, ownJ).why, "today");
const fs2 = finishShoot(fs.jobs, "picnic", { day: 4, min: 700 }, LKJ({ top: { id: "tee" }, shoes: { id: "maryjane" } }), CATALOG, 0, fs.owned);
eq("chụp lại kém hơn: được xu, không quà, giữ ảnh 3 sao", [fs2.ok, fs2.stars, fs2.coins, fs2.gift, fs2.jobs.best.picnic.stars, fs2.jobs.best.picnic.look.headband.id], [true, 1, STAR_COINS[1], null, 3, "plain"]);
const allPicnic = new Set(CATALOG.filter((c) => c.themes.includes("picnic")).map((c) => c.code));
const fs3 = finishShoot(J0, "picnic", T1, picnicLook, CATALOG, 0, allPicnic);
eq("đủ hết đồ hợp đề: quà 3 sao thành xu", [fs3.gift, fs3.bonus, fs3.coins], [null, GIFT_FALLBACK, STAR_COINS[3] + GIFT_FALLBACK]);
eq("quà 3 sao cố định theo ngày", giftForShoot(SHOOTS[0], 3, ownJ, CATALOG), fs.gift);
const allDone = { day: 1, best: Object.fromEntries(SHOOTS.map((s) => [s.id, { stars: 3, look: null }])) };
eq("đủ 3 sao mọi buổi: Kai hết việc mời, 30 sao", [nextShoot(allDone), totalStars(allDone), unlockedCount(allDone)], [null, 30, 10]);
const mid = { day: 1, best: { picnic: { stars: 1 }, school: { stars: 3 } } };
eq("buổi mới nhất chưa chụp thì Kai mời buổi đó trước", nextShoot(cleanJobs(mid)).id, "date");
eq("dọn jobs lạ: bỏ buổi lạ, sao kẹp 0..3", cleanJobs({ day: "5", best: { picnic: { stars: 9 }, ghost: { stars: 2 }, beach: { stars: 0 } } }), { day: 5, best: { picnic: { stars: 3, look: null } } });
const s9 = makeSave(look, closet, { day: 20, min: 600 }, { jobs: fs.jobs });
const r9 = readSave(JSON.parse(JSON.stringify(s9)));
eq("ván v9 giữ buổi chụp", [s9.v - V + 9, r9.jobs.day, r9.jobs.best.picnic.stars], [9, 3, 3]);
eq("ván v8 cũ: chưa chụp buổi nào", readSave(JSON.parse(JSON.stringify(s8))).jobs, J0);
// phòng trưng bày: ảnh nhớ ngày chụp (giữ mùa), Lina đứng trong phòng trưng bày thì mở lại vẫn ở đó
eq("ảnh đẹp nhất nhớ ngày chụp", fs.jobs.best.picnic.day, T1.day);
eq("dọn jobs: giữ day hợp lệ, bỏ day rác", cleanJobs({ day: 2, best: { picnic: { stars: 2, day: 7 }, school: { stars: 1, day: "x" } } }).best, { picnic: { stars: 2, look: null, day: 7 }, school: { stars: 1, look: null } });
eq("dọn jobs: giữ dáng chụp hợp lệ, bỏ dáng rác", cleanJobs({ best: { picnic: { stars: 2, pose: "wave" }, school: { stars: 1, pose: "<b>x</b>" }, date: { stars: 1, pose: 7 } } }).best, { picnic: { stars: 2, look: null, pose: "wave" }, school: { stars: 1, look: null }, date: { stars: 1, look: null } });
eq("dọn jobs: giữ biểu cảm chụp hợp lệ, bỏ biểu cảm rác", cleanJobs({ best: { picnic: { stars: 2, expr: "inLove" }, school: { stars: 1, expr: "x y" } } }).best, { picnic: { stars: 2, look: null, expr: "inLove" }, school: { stars: 1, look: null } });
const hb = { ...defaultHouse(), bought: 3 };
eq("đứng trong phòng trưng bày: lưu và đọc lại", readSave(JSON.parse(JSON.stringify(makeSave(look, closet, { day: 5, min: 600 }, { house: hb, place: { where: "gallery", x: 300 } })))).place, { where: "gallery", x: 300 });
eq("phòng trưng bày khi chưa mua nhà: ra Maple Lane", makeSave(look, closet, { day: 5, min: 600 }, { place: { where: "gallery", x: 300 } }).place, { where: "lane", x: null });

// ---- Đợt 2: đấu với đối thủ ở Lumi Runway (song/thi.js) ----
const D0 = defaultDuels(), TD = { day: 6, min: 14 * 60 };
const LKD = (o) => ({ skin: "#ffe1cf", eye: "#4f8fd8", hair: { id: "bob", color: "#2c2638" }, top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null, earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null, ...o });
eq("5 đối thủ, mỗi người 1 đề có thật, không đề Halloween", RIVALS.map((r) => r.theme), ["picnic", "beach", "interview", "party", "wedding"]);
eq("bộ đồ đối thủ toàn món có trong kho", RIVALS.every((r) => Object.entries(r.look).every(([k, v]) => !v || typeof v !== "object" || !v.id || k === "hair" || CATALOG.some((c) => c.slot === k && c.id === v.id))), true);
const rs = RIVALS.map((r) => rivalScore(r, CATALOG).total);
eq("điểm đối thủ mạnh dần", rs.every((v, i) => !i || v >= rs[i - 1]), true);
eq("điểm đối thủ cấp 1 (mức cố định, Clair chốt 07/12)", rs, [20, 26, 30, 34, 38]);
eq("lời thoại đủ cho mọi đối thủ, hai thứ tiếng", RIVALS.every((r) => ["hi", "win", "lose"].every((k) => DUEL_LINES[r.id][k].en && DUEL_LINES[r.id][k].vi) && r.tag.en && r.tag.vi), true);
// cách chấm mới (07/12): mỗi món hợp đề THEME_PT điểm (tối đa THEME_CAP món) + chỉ số trận đòi của mọi món (cả tóc). Giám khảo không cho điểm.
const pic = LKD({ top: { id: "tee" }, bottom: { id: "shorts" }, shoes: { id: "sneakers" }, headband: { id: "plain" } });
const jp = judgeLook(pic, "picnic", CATALOG);
eq("chấm bộ dã ngoại đồ khởi đầu: 4 món hợp đề", [jp.n, jp.hits, jp.theme, jp.charm, jp.total], [4, 4, 4 * THEME_PT, 0, 4 * THEME_PT]);
eq("mặc thêm món không hợp đề không bị trừ điểm", judgeLook({ ...pic, bow: { id: "big" } }, "picnic", CATALOG).total >= jp.total, true);
eq("hợp đề tính tối đa " + THEME_CAP + " món", judgeLook(LKD({ hair: { id: "twintail" }, top: { id: "sailor" }, skirt: { id: "pleated" }, socks: { id: "knee" }, shoes: { id: "maryjane" }, headband: { id: "plain" }, bow: { id: "big" }, tie: { id: "plain" } }), "school", CATALOG).theme, THEME_CAP * THEME_PT);
eq("không mặc gì hợp: 0 điểm", judgeLook(LKD({}), "wedding", CATALOG).total, 0);
eq("tóc không đếm vào số món mặc", judgeLook(LKD({ hair: { id: "long" } }), "picnic", CATALOG).n, 0);
eq("giám khảo nhận xét: người hợp gu nhất (bộ cute/casual → Mira)", [jp.judge, jp.likes], ["mira", 5]);
eq("câu nhận xét theo số món hợp gu", [judgeLine("kai", 0), judgeLine("kai", 2), judgeLine("kai", 3)].map((x) => x.en), [JUDGE_LINES.kai.lo.en, JUDGE_LINES.kai.mid.en, JUDGE_LINES.kai.hi.en]);
// người chơi mới (Chapter 1 bắt thắng Coco): đồ khởi đầu mặc đúng đề dã ngoại là thắng; mặc dễ thương mà lạc đề thì thua
const LKL = (o) => LKD({ hair: { id: "long", color: "#b9805a" }, ...o });
eq("đồ khởi đầu hợp đề dã ngoại thắng Coco cấp 1", judgeLook(LKL({ top: { id: "tee" }, bottom: { id: "shorts" }, shoes: { id: "sneakers" }, headband: { id: "plain" } }), "picnic", CATALOG, "sweet").total > rivalPts(RIVALS[0], 1), true);
eq("đồ khởi đầu dễ thương mà lạc đề thua Coco cấp 1", judgeLook(LKL({ dress: { id: "sundress" }, shoes: { id: "maryjane" }, bow: { id: "big" }, socks: { id: "knee" } }), "picnic", CATALOG, "sweet").total < rivalPts(RIVALS[0], 1), true);
// mở dần, mỗi ngày 1 trận, giờ mở cửa
eq("ban đầu chỉ mở Coco", [unlockedRivals(D0), isRivalOpen(D0, "nina"), nextRival(D0).id], [1, false, "coco"]);
eq("Lumi Runway mở 9:00–20:00 (07/12)", [isOpenRW(539), isOpenRW(540), isOpenRW(1199), isOpenRW(1200)], [false, true, true, false]);
const ownD = new Set(["top/tee", "bottom/shorts", "shoes/sneakers", "headband/plain"]);
const d1 = finishDuel(D0, "coco", TD, pic, CATALOG, 5, ownD);
const pz = d1.prize && CATALOG.find((c) => c.code === d1.prize);
eq("thắng Coco lần đầu: xu + 1 đồ giới hạn chưa có, mở Nina", [d1.ok, d1.result, d1.me.total, d1.them.total, d1.coins, !!pz, pz && limitedC(pz), pz && !ownD.has(pz.code), d1.owned.has(d1.prize), unlockedRivals(d1.duels), d1.first], [true, "win", 21, 20, 5 + RIVALS[0].coins, true, true, true, true, 2, true]);
eq("quà đối thủ đúng loại (Coco: đồ theo mùa)", pz && pz.styles.includes("seasonal"), true);
eq("ghi ngày đấu, số trận thắng, điểm cao nhất, cấp đã thắng", [d1.duels.day, d1.duels.wins.coco, d1.duels.best.coco, d1.duels.lv.coco], [6, 1, 21, 1]);
eq("thắng lần đầu: chắc chắn có bản vẽ", d1.plan, true);
// 12/12 (Clair): mỗi ngày đấu tối đa DUELS_DAY = 3 trận
{ let dd = d1.duels; const ok = []; for (let k = 0; k < 2; k++) { const x = finishDuel(dd, "coco", TD, pic, CATALOG, 0, ownD); ok.push(x.ok); dd = x.duels; }
  eq("cùng ngày đấu trận 2, 3: cho; trận 4: không cho", [ok, dd.n, finishDuel(dd, "coco", TD, pic, CATALOG, 0, ownD).why], [[true, true], 3, "today"]);
  { const x1 = finishDuel(d1.duels, "coco", TD, pic, CATALOG, 0, ownD); eq("trận 2 trong ngày: nửa xu (Clair 12/12)", [x1.half, x1.earned], [true, Math.round(RIVALS[0].coins / 2)]); eq("trận đầu ngày: đủ thưởng", d1.half, false); }
  eq("sang ngày mới đếm lại từ đầu", finishDuel(dd, "coco", { ...TD, day: TD.day + 1 }, pic, CATALOG, 0, ownD).duels.n, 1); }
eq("đối thủ chưa mở: không cho", finishDuel(D0, "bella", TD, pic, CATALOG, 0, ownD).why, "locked");
eq("ngoài giờ mở cửa: không cho", finishDuel(D0, "coco", { day: 6, min: 21 * 60 }, pic, CATALOG, 0, ownD).why, "closed");
const d2 = finishDuel(d1.duels, "nina", { day: 7, min: 700 }, pic, CATALOG, 0, d1.owned);
eq("thua Nina (đồ dã ngoại đi biển): tiền xe, không quà, không mở thêm", [d2.ok, d2.result, d2.coins, d2.prize, unlockedRivals(d2.duels), d2.duels.best.nina], [true, "lose", LOSE_COINS, null, 2, d2.me.total]);
const d3 = finishDuel(d1.duels, "coco", { day: 7, min: 700 }, pic, CATALOG, 0, d1.owned);
eq("thắng lại Coco: chỉ xu, không quà nữa", [d3.result, d3.coins, d3.prize, d3.first, d3.duels.wins.coco], ["win", RIVALS[0].coins, null, false, 2]);
eq("hoà khi bằng điểm (Coco cấp 2 = " + rivalPts(RIVALS[0], 2) + ")", finishDuel(D0, "coco", { day: 8, min: 14 * 60 }, { ...pic, socks: { id: "thigh" } }, CATALOG, 0, ownD).result, "draw");
const allLim = new Set(CATALOG.filter((c) => limitedC(c)).map((c) => c.code));
eq("đủ hết đồ giới hạn: quà thành xu", (() => { const r = finishDuel(D0, "coco", TD, pic, CATALOG, 0, allLim); return [r.prize, r.bonus, r.coins]; })(), [null, PRIZE_FALLBACK, RIVALS[0].coins + PRIZE_FALLBACK]);
eq("quà cố định theo ngày", prizeFor(RIVALS[0], 6, ownD, CATALOG), d1.prize);
const allWon = { day: 1, wins: Object.fromEntries(RIVALS.map((r) => [r.id, 1])), best: {} };
eq("thắng hết: không còn đối thủ mới", [nextRival(allWon), beaten(allWon), unlockedRivals(allWon)], [null, 5, 5]);
eq("dọn duels lạ", cleanDuels({ day: "4", wins: { coco: "2", ghost: 3, nina: -1 }, best: { coco: 120, vivi: "12" }, lv: { vivi: 9, ghost: 2 } }), { day: 4, n: 1, wins: { coco: 2 }, best: { coco: 99, vivi: 12 }, lv: { coco: 1, vivi: 6 } });
eq("nhận xét giám khảo theo số món hợp gu", [judgeLine("rose", 4).en, judgeLine("rose", 1).en, judgeLine("rose", 0).en], ["Magnifique. Truly.", "Promising, darling.", "Where is the elegance?"]);
const s10 = makeSave(look, closet, { day: 9, min: 600 }, { duels: d1.duels });
const r10 = readSave(JSON.parse(JSON.stringify(s10)));
eq("ván v10 giữ trận đấu", [r10.duels], [d1.duels]);
eq("ván v9 cũ: bỏ qua duels, chưa đấu trận nào", readSave({ ...JSON.parse(JSON.stringify(s9)), v: 9, duels: d1.duels }).duels, D0);

// ---- phòng may (song/may.js) ----
const S0 = defaultSew();
const sewables = CATALOG.filter(isSewable);
eq("món may được: chỉ áo/quần/chân váy/đồ liền/tất, không có set máy Pearl", [sewables.length > 200, sewables.every((c) => SEW_SLOTS.includes(c.slot) && !NO_SEW_SETS.includes(c.set))], [true, true]);
// Clair chốt 10/12: 8 set theo mùa + đồ giới hạn lẻ may được, set máy Pearl (kind special) thì không
eq("đồ giới hạn may được: set theo mùa + đồ lẻ; set Pearl thì không", [NO_SEW_SETS.slice().sort(), sewables.some((c) => c.set === "lunar"), sewables.some((c) => limitedC(c) && !c.set), CATALOG.some((c) => c.set === "void" && SEW_SLOTS.includes(c.slot) && isSewable(c))], [["gala", "gothic", "virtual", "void"], true, true, false]);
const cCom = sewables.find((c) => c.rarity === "common" && c.styles[0] === "casual" && !c.starter);
const cRare = sewables.find((c) => c.rarity === "rare" && c.styles[0] === "elegant");
const cSport = sewables.find((c) => c.styles[0] === "sporty" && c.rarity === "common");
eq("công thức: thường casual = 1 cotton + 1 denim", recipeOf(cCom), { cotton: 1, denim: 1 });
eq("công thức: hiếm elegant = 2 silk + 2 tulle, 2 giờ", [recipeOf(cRare), hoursOf(cRare)], [{ silk: 2, tulle: 2 }, 2]);
eq("công thức: style một loại vải (sporty) = 2 cotton", recipeOf(cSport), { cotton: 2 });
eq("mọi món may được: tổng số tấm đúng độ hiếm", sewables.every((c) => Object.values(recipeOf(c)).reduce((a, b) => a + b, 0) === PIECES[c.rarity]), true);
const fb1 = buyFabric(S0, "silk", 50, 4);
eq("mua 1 tấm ở kệ: trừ 20 xu, +1 silk, ghi ngày", [fb1.ok, fb1.coins, fb1.sew.fabric.silk, fb1.sew.rackDay, rackLeft(fb1.sew, 4)], [true, 30, 1, 4, RACK_MAX - 1]);
eq("mua không sửa ván cũ", S0.fabric.silk, 0);
eq("thiếu xu: không mua được", buyFabric(S0, "silk", 19, 4).why, "coins");
eq("loại vải lạ: không mua được", buyFabric(S0, "gold", 99, 4).why, "kind");
let bx = { sew: S0, coins: 999 };
for (let i = 0; i < RACK_MAX; i++) bx = buyFabric(bx.sew, "wool", bx.coins, 7);
eq("mỗi ngày tối đa 6 tấm", [buyFabric(bx.sew, "wool", bx.coins, 7).why, bx.sew.fabric.wool], ["sold", RACK_MAX]);
eq("sáng hôm sau kệ có lại 6 tấm", [rackLeft(bx.sew, 8), buyFabric(bx.sew, "wool", bx.coins, 8).ok], [RACK_MAX, true]);
eq("vải thưởng buổi chụp: số tấm = số sao, loại theo đề", [shootFabric("wedding", 3, 2), shootFabric("beach", 0, 2)], [{ silk: 2, lace: 1 }, {}]);
eq("vải thưởng trận đấu: thắng 3, thua 1", [Object.values(duelFabric("picnic", "win", 5)).reduce((a, b) => a + b, 0), duelFabric("picnic", "lose", 5)], [3, { lace: 1 }]);
const ownS = new Set(CATALOG.filter((c) => c.starter).map((c) => c.code));
const rich = givePlan(addFabric(S0, { cotton: 5, denim: 5 }), cCom.code);   // 09/12: mọi món cần bản vẽ
eq("thiếu vải: không may được, báo thiếu gì", [sewItem(givePlan(S0, cCom.code), cCom.code, ownS, CATALOG, { day: 3, min: 600 }).why, missing(S0, cCom)], ["fabric", { cotton: 1, denim: 1 }]);
const m1 = sewItem(rich, cCom.code, ownS, CATALOG, { day: 3, min: 600 });
eq("may món thường: trừ vải, thêm vào đồ đã có, đồng hồ +1 giờ", [m1.ok, m1.sew.fabric.cotton, m1.sew.fabric.denim, m1.owned.has(cCom.code), m1.t, m1.sew.made], [true, 4, 4, true, { day: 3, min: 660 }, 1]);
eq("may xong không sửa ván cũ / đồ cũ", [rich.fabric.cotton, ownS.has(cCom.code)], [5, false]);
eq("món đã có: không may lại", sewItem(givePlan(m1.sew, cCom.code), cCom.code, m1.owned, CATALOG, { day: 3, min: 700 }).why, "owned");
const limS = CATALOG.find((c) => SEW_SLOTS.includes(c.slot) && NO_SEW_SETS.includes(c.set));
eq("set máy Pearl: không may được, không có trong sổ mẫu", [sewItem(addFabric(S0, Object.fromEntries(FABRICS.map((k) => [k, 9]))), limS.code, ownS, CATALOG, { day: 3, min: 600 }).why, patterns(CATALOG, ownS).some((c) => c.code === limS.code)], ["limited", false]);
eq("giày, trang sức không may được", sewItem(rich, CATALOG.find((c) => c.slot === "shoes" && !ownS.has(c.code)).code, ownS, CATALOG, { day: 3, min: 600 }).why, "none");
eq("may lúc 23:30 món 2 giờ: sang 1:30 ngày sau", sewItem(givePlan(addFabric(S0, { silk: 2, tulle: 2 }), cRare.code), cRare.code, ownS, CATALOG, { day: 3, min: 1410 }).t, { day: 4, min: 90 });
eq("sổ mẫu chỉ có món chưa có", [patterns(CATALOG, m1.owned, cCom.slot).some((c) => c.code === cCom.code), patterns(CATALOG, ownS, "top").every((c) => c.slot === "top")], [false, true]);
eq("dọn sew lạ", cleanSew({ fabric: { silk: "3", gold: 9, wool: -2 }, rackDay: "5", rackN: 99, made: "2", plans: ["dress/x", 4, "dress/x"], planDay: "3" }), { fabric: { cotton: 0, denim: 0, lace: 0, silk: 3, wool: 0, tulle: 0 }, rackDay: 5, rackN: RACK_MAX, made: 2, plans: ["dress/x"], planDay: 3, planDayC: 0, planDayR: 0, kit: 0, wDay: 0, wBuy: {}, wPlanDay: 0 });
// bản vẽ món siêu hiếm (Clair chốt 06/12: đồ rất hiếm cần bản vẽ, tốn nhiều vải hơn)
const cSup = sewables.find((c) => c.rarity === "super");
const allFab = addFabric(S0, Object.fromEntries(FABRICS.map((k) => [k, 20])));
eq("món siêu hiếm: 8 tấm vải, 3 giờ, cần bản vẽ", [Object.values(recipeOf(cSup)).reduce((a, b) => a + b, 0), hoursOf(cSup), needsPlan(cSup), needsPlan(cCom)], [8, 3, true, true]);
eq("chưa có bản vẽ: đủ vải cũng không may được", sewItem(allFab, cSup.code, ownS, CATALOG, { day: 3, min: 600 }).why, "plan");
const pd = planFor(5, allFab, ownS, CATALOG);
eq("bản vẽ của ngày: món siêu hiếm may được, chưa có, cố định theo ngày", [!!pd, CATALOG.find((c) => c.code === pd).rarity, isSewable(CATALOG.find((c) => c.code === pd)), planFor(5, allFab, ownS, CATALOG) === pd], [true, "super", true, true]);
const bp = buyPlan(allFab, 5, PLAN_PRICE + 50, ownS, CATALOG);
eq("mua bản vẽ: trừ 150 xu, ghi ngày, bản vẽ đổi sang món khác", [bp.ok, bp.coins, bp.code, bp.sew.plans, bp.sew.planDay, planFor(5, bp.sew, ownS, CATALOG) !== pd], [true, 50, pd, [pd], 5, true]);
// L.5 sạp vải Wren: mỗi ngày 3 loại × 2 tấm, hết là hết; bản vẽ riêng khác bảng ghim
const wk = WR.wrenKinds(5), wOut = FABRICS.find((k) => !wk.includes(k));
eq("Wren: 3 loại vải mỗi ngày, cố định theo ngày, có ngày khác bộ", [wk.length, new Set(wk).size, WR.wrenKinds(5).join() === wk.join(), [6, 7, 8, 9, 10].some((d) => WR.wrenKinds(d).join() !== wk.join())], [3, 3, true, true]);
let wS = defaultSew(), wC = 1000; for (let i = 0; i < 3; i++) { const r = WR.buyWren(wS, wk[0], wC, 5); if (r.ok) { wS = r.sew; wC = r.coins; } }
eq("Wren: mua 2 tấm thì hết, tấm thứ 3 báo hết, trừ đúng xu, không đụng kệ phòng may", [wS.fabric[wk[0]], WR.wrenLeft(wS, wk[0], 5), WR.buyWren(wS, wk[0], wC, 5).why, wC, wS.rackN, rackLeft(wS, 5)], [2, 0, "sold", 1000 - 2 * WR.WREN_PRICE, 0, RACK_MAX]);
eq("Wren: hôm sau bày lại, loại không bày thì không mua được, thiếu xu thì báo", [WR.wrenLeft(wS, WR.wrenKinds(6)[0], 6), WR.buyWren(wS, wOut, 999, 5).why, WR.buyWren(defaultSew(), wk[1], 5, 5).why], [WR.WREN_EACH, "kind", "coins"]);
const wrp = WR.wrenPlan(5, allFab, ownS, CATALOG), wb = WR.buyWrenPlan(allFab, 5, WR.WREN_PLAN_PRICE, ownS, CATALOG);
eq("Wren: bản vẽ của ngày khác bảng ghim, mua xong vào plans, mua lần hai báo today", [!!wrp, wrp !== planFor(5, allFab, ownS, CATALOG), wb.ok, wb.coins, wb.sew.plans.includes(wrp), WR.buyWrenPlan(wb.sew, 5, 9999, ownS, CATALOG).why], [true, true, true, 0, true, "today"]);
eq("Wren: dọn ván giữ số đã mua", cleanSew({ wDay: 5, wBuy: { silk: 2, gold: 3 }, wPlanDay: 4 }).wBuy, { silk: 2 });
eq("mỗi ngày chỉ mua 1 bản vẽ", buyPlan(bp.sew, 5, 9999, ownS, CATALOG).why, "today");
eq("thiếu xu: không mua bản vẽ", buyPlan(allFab, 5, PLAN_PRICE - 1, ownS, CATALOG).why, "coins");
eq("bản vẽ giá cực đắt (≥ 1.000 xu)", PLAN_PRICE >= 1000, true);
const wp = winPlan(5, allFab, ownS, CATALOG);
eq("thắng Runway: bản vẽ siêu hiếm khác bản trên bảng ghim, nhận vào ván", [!!wp, wp !== pd, CATALOG.find((c) => c.code === wp).rarity, givePlan(allFab, wp).plans, givePlan(givePlan(allFab, wp), wp).plans.length], [true, true, "super", [wp], 1]);
const ms = sewItem(bp.sew, pd, ownS, CATALOG, { day: 5, min: 600 });
eq("có bản vẽ + đủ vải: may được, dùng hết bản vẽ, +3 giờ", [ms.ok, ms.owned.has(pd), ms.sew.plans, ms.t], [true, true, [], { day: 5, min: 780 }]);
const allSup = new Set([...ownS, ...sewables.filter((c) => c.rarity === "super").map((c) => c.code)]);
eq("có hết đồ siêu hiếm: hết bản vẽ rất hiếm, thắng Runway sang bản hiếm", [planFor(9, allFab, allSup, CATALOG), buyPlan(allFab, 9, 9999, allSup, CATALOG).why, CATALOG.find((c) => c.code === winPlan(9, allFab, allSup, CATALOG)).rarity], [null, "none", "rare"]);
const allSew = new Set([...ownS, ...sewables.map((c) => c.code)]);
eq("có hết mọi món may được: thắng Runway không ra bản vẽ", winPlan(9, allFab, allSew, CATALOG), null);
// 09/12 (Clair chọn A): mọi món cần bản vẽ; bộ khởi đầu 5 bản thường; bảng ghim 3 bậc; 3 sao lần đầu thêm 1 bản
eq("món thường chưa có bản vẽ: đủ vải cũng không may được", sewItem(allFab, cCom.code, ownS, CATALOG, { day: 3, min: 600 }).why, "plan");
eq("sổ mẫu (có ván) chỉ hiện món đã có bản vẽ", [patterns(CATALOG, ownS, null, S0).length, patterns(CATALOG, ownS, null, rich).map((c) => c.code)], [0, [cCom.code]]);
const kit = giveKit(S0, ownS, CATALOG);
eq("bộ khởi đầu: 5 bản thường, mỗi ô 1, món chưa có, ghi cờ kit", [kit.codes.length, kit.codes.map((c) => CATALOG.find((x) => x.code === c).slot), kit.codes.every((c) => CATALOG.find((x) => x.code === c).rarity === "common" && !ownS.has(c)), kit.sew.kit, kit.sew.plans.length], [5, SEW_SLOTS, true, 1, 5]);
eq("bộ khởi đầu chỉ nhận một lần, không sửa ván cũ", [giveKit(kit.sew, ownS, CATALOG).codes.length, S0.plans.length, S0.kit], [0, 0, 0]);
eq("ván cũ có bản vẽ / món đã may vẫn giữ, bộ khởi đầu bỏ qua món đã có bản vẽ", (() => { const k1 = kit.codes[0], r = giveKit(givePlan(S0, k1), ownS, CATALOG); return [r.sew.plans.filter((c) => c === k1).length, r.codes.includes(k1), r.codes.length]; })(), [1, false, 5]);
eq("ván cũ: cleanSew giữ cờ kit", [cleanSew({ kit: 1 }).kit, cleanSew({}).kit], [1, 0]);
const tiers = PLAN_TIERS.map((r) => planFor(5, S0, ownS, CATALOG, r));
eq("bảng ghim: 3 bản mỗi ngày đúng bậc, cố định theo ngày", [tiers.map((c) => CATALOG.find((x) => x.code === c).rarity), PLAN_TIERS.map((r) => planFor(5, S0, ownS, CATALOG, r)).join() === tiers.join()], [PLAN_TIERS, true]);
const bc = buyPlan(S0, 5, 100, ownS, CATALOG, "common");
eq("mua bản thường 80 xu, bậc khác vẫn mua được trong ngày", [bc.ok, bc.coins, bc.sew.planDayC, buyPlan(bc.sew, 5, 999, ownS, CATALOG, "common").why, buyPlan(bc.sew, 5, 300, ownS, CATALOG, "rare").ok, buyPlan(bc.sew, 5, 300, ownS, CATALOG, "rare").coins], [true, 20, 5, "today", true, 50]);
eq("giá bản vẽ theo bậc", PLAN_PRICES, { common: 80, rare: 250, super: 1000 });
const spl = shootPlan(5, "wedding", S0, ownS, CATALOG), splC = CATALOG.find((c) => c.code === spl);
eq("3 sao lần đầu: bản thường/hiếm hợp đề, cố định", [["common", "rare"].includes(splC.rarity), splC.themes.includes("wedding"), shootPlan(5, "wedding", S0, ownS, CATALOG) === spl, shootPlan(5, "wedding", S0, allSew, CATALOG)], [true, true, true, null]);
eq("Wren chỉ bán bản rất hiếm", Array.from({ length: 20 }, (_, d) => WR.wrenPlan(d, S0, ownS, CATALOG)).filter(Boolean).every((c) => CATALOG.find((x) => x.code === c).rarity === "super"), true);
eq("vùng chạm phòng may nằm trong phòng", Object.values(SEW_SPOTS).every((s) => s.x0 >= 0 && s.x1 <= SEWW && s.go >= 24 && s.go <= SEWW - 24), true);
const s11 = makeSave(look, closet, { day: 9, min: 600 }, { sew: m1.sew, place: { where: "sewing", x: 300 }, house: { bought: 3 } });
const r11 = readSave(JSON.parse(JSON.stringify(s11)));
eq("ván v11 giữ vải, đứng trong phòng may", [s11.v >= 11, r11.sew, r11.place], [true, m1.sew, { where: "sewing", x: 300 }]);
eq("ván v10 cũ: chưa có vải", readSave({ ...JSON.parse(JSON.stringify(s10)), v: 10, sew: m1.sew }).sew, S0);
eq("chưa mua nhà mà đứng trong phòng may: ra Maple Lane", readSave({ ...JSON.parse(JSON.stringify(s11)), house: { bought: 0 } }).place.where, "lane");

// ---- bản đồ Port Lumi ----
eq("bản đồ: 6 khu + 2 tiệm + Fashion Week, mở đúng Main Street + Maple Lane", [ZONES.length, ZONES.filter((z) => z.open).map((z) => z.place)], [9, ["street", "lane"]]);
eq("bản đồ: khu, bảng tên, ghim nằm trong bản đồ", ZONES.every((z) => z.box[0] >= 0 && z.box[2] <= MW && z.box[1] >= 0 && z.box[3] <= MH && z.plate[0] > 0 && z.plate[0] < MW && z.plate[1] > 0 && z.plate[1] < MH && (!z.pin || zoneAt(...z.pin) === z)), true);
eq("bản đồ: các khu không chồng nhau", ZONES.every((a) => ZONES.every((b) => a === b || a.box[2] < b.box[0] || b.box[2] < a.box[0] || a.box[3] < b.box[1] || b.box[3] < a.box[1])), true);
eq("bản đồ: chạm giữa mỗi khu ra đúng khu", ZONES.map((z) => zoneAt((z.box[0] + z.box[2]) / 2, (z.box[1] + z.box[3]) / 2)?.id), ZONES.map((z) => z.id));
eq("bản đồ: chạm đường, biển thì không vào khu nào", [zoneAt(72, 90), zoneAt(150, 190), zoneAt(295, 10)], [null, null, null]);
eq("bản đồ: ghim theo chỗ đứng", [zoneOf("street")?.id, zoneOf("lane")?.id, zoneOf("house")], ["main", "maple", null]);

// ---- Đợt 3 phiên 3.1: follower, cấp, trend, Đăng bài ----
eq("cấp: mốc follower", [0, 799, 800, 2999, 3000, 7000, 13999, 14000, 30000, 1e9].map(levelOf), [1, 1, 2, 2, 3, 4, 4, 5, 6, 6]);
eq("ván cũ lên cấp 2 ở 600 follower (mốc cũ 500): không tụt cấp, follower nâng lên 800", (({ followers, seenLv }) => [followers, seenLv, levelOf(followers)])(cleanSocial({ followers: 600, seenLv: 2 })), [800, 2, 2]);
eq("ván cũ đủ mốc mới thì giữ nguyên follower", cleanSocial({ followers: 9000, seenLv: 4 }).followers, 9000);
eq("cấp 2–5 mở lần lượt Vintage, Boho, Glass, Neon", ZONE_LEVEL, { vintage: 2, boho: 3, glass: 4, neon: 5, week: 6 });
eq("bản đồ: khu mở theo cấp", [1, 2, 3, 4, 5, 6].map((lv) => ZONES.filter((z) => zoneOpen(z, lv)).map((z) => z.id).join(",")),
  ["main,maple", "main,maple,vintage", "main,maple,vintage,boho", "main,maple,vintage,glass,boho,sparkle", "main,maple,vintage,neon,glass,boho,sparkle,curl", "main,maple,vintage,neon,glass,boho,sparkle,curl,week"]);
eq("bản đồ: số cấp ở ZONES khớp mang.js", ZONES.filter((z) => z.lv && !z.shop).every((z) => ZONE_LEVEL[z.id] === z.lv), true);
// 3.3b (Clair 06/12): tiệm giày mở cùng Glass Office (cấp 4), salon cùng Neon Y2K (cấp 5)
eq("3.3b: tiệm giày mở cấp 4, salon cấp 5, đúng khu bên cạnh", ["sparkle", "curl"].map((id) => ZONES.find((z) => z.id === id)).map((z) => [z.place, z.lv]), [["shoeshop", ZONE_LEVEL.glass], ["salon", ZONE_LEVEL.neon]]);
eq("tiến độ: 1900 follower = nửa đường lên cấp 3", (({ lv, pct }) => [lv, pct])(progress(1900)), [2, 0.5]);
eq("tiến độ cấp cuối: không có cấp sau", progress(50000).next, null);
let so = defaultSocial(), a1 = addFollowers(so, 820);
eq("cộng follower qua 800 thì báo lên cấp 2", [a1.social.followers, a1.up], [820, 2]);
eq("cộng số âm: không bao giờ trừ", addFollowers(a1.social, -300).social.followers, 820);
eq("trend: mỗi ngày 2–3 trend, không trùng, độ nóng 1–5", Array.from({ length: 60 }, (_, i) => trendsFor(i + 1)).every((l) => l.length >= 2 && l.length <= 3 && new Set(l.map((t) => t.key)).size === l.length && l.every((t) => t.heat >= 1 && t.heat <= 5)), true);
eq("trend: cố định theo ngày", JSON.stringify(trendsFor(17)) === JSON.stringify(trendsFor(17)), true);
eq("trend: sống 2–4 ngày", (() => { const seen = {}; for (let d = 1; d <= 80; d++) for (const t of trendsFor(d)) { const k = t.key + "@" + (d - t.age); seen[k] = (seen[k] || 0) + 1; } return Object.values(seen).every((n) => n >= 1 && n <= 4); })(), true);
eq("trend: không có đồ giới hạn", Array.from({ length: 80 }, (_, i) => trendsFor(i + 1)).flat().every((t) => (t.kind === "style" ? TREND_STYLES : TREND_THEMES).includes(t.key)), true);
// bộ cố định để chấm: lấy 3 món thường cùng style của trend ngày 1
const tr1 = trendsFor(1)[0], fitItems = CATALOG.filter((c) => !limitedC(c) && c.rarity === "common" && (tr1.kind === "style" ? c.styles : c.themes).includes(tr1.key));
const bySlot = {}; for (const c of fitItems) if (!bySlot[c.slot]) bySlot[c.slot] = c;
const fitLook = Object.fromEntries(Object.values(bySlot).slice(0, 3).map((c) => [c.slot, { id: c.id }]));
const missLook = Object.fromEntries(CATALOG.filter((c) => !limitedC(c) && c.rarity === "common" && !trendsFor(1).some((t) => (t.kind === "style" ? c.styles : c.themes).includes(t.key))).reduce((acc, c) => (acc.find((x) => x.slot === c.slot) || acc.length >= 3 ? acc : [...acc, c]), []).map((c) => [c.slot, { id: c.id }]));
const sHit = scorePost(so, 1, fitLook, CATALOG), sMiss = scorePost(so, 1, missLook, CATALOG);
eq("đăng bài: 3 món đúng trend ngày đầu thì bắt trend, ×2", [!!sHit.best, sHit.best && sHit.best.age, sHit.trendF >= 2], [true, 0, true]);
eq("đăng bài: không món nào đúng trend thì không bắt", [sMiss.best, sMiss.trendF], [null, 1]);
eq("đăng bài: bắt trend được nhiều follower hơn", sHit.gained > sMiss.gained, true);
// 10/12: điểm bộ chỉ tính 8 món điểm cao nhất
{
  const many = {}; for (const c of CATALOG) if (!limitedC(c) && !many[c.slot]) many[c.slot] = { id: c.id };
  const vals = Object.entries(many).map(([k, v]) => CATALOG.find((c) => c.code === `${k}/${v.id}`)).map((c) => c.stats.sweet + c.stats.chic + c.stats.cool).sort((a, b) => b - a);
  const r = scorePost(so, 1, many, CATALOG);
  eq("đăng bài: mặc hơn 8 món thì điểm bộ = 8 món cao nhất", [vals.length > POST_MAX_ITEMS, r.items, r.pts], [true, vals.length, vals.slice(0, POST_MAX_ITEMS).reduce((a, b) => a + b, 0)]);
}
const p1 = makePost(so, 1, fitLook, CATALOG, "street", "");
eq("đăng bài: được, cộng follower, ghi ngày", [p1.ok, p1.social.followers === p1.res.gained && p1.res.gained > 0, p1.social.postDay, p1.social.posts.length], [true, true, 1, 1]);
eq("đăng bài: mỗi ngày 1 bài", [makePost(p1.social, 1, fitLook, CATALOG).ok, postedToday(p1.social, 1), postedToday(p1.social, 2)], [false, true, false]);
eq("đăng bài: không mặc gì thì không đăng được", makePost(so, 1, {}, CATALOG).why, "empty");
eq("độ mới: đăng lại bộ hôm qua thì ít hơn", scorePost(p1.social, 2, fitLook, CATALOG).fresh < scorePost(so, 2, fitLook, CATALOG).fresh, true);
eq("độ mới: sau 5 ngày lại mới hẳn", scorePost(p1.social, 6, fitLook, CATALOG).freshAvg, 1);
eq("bình luận: 3 dòng, cố định theo ngày", [commentsFor(3, sHit, "vi").length, JSON.stringify(commentsFor(3, sHit)) === JSON.stringify(commentsFor(3, sHit))], [3, true]);
eq("số gọn", [short(950), short(1234), short(15400)], ["950", "1.2k", "15k"]);
eq("follower từ việc cũ", [GAIN.shoot, GAIN.duelWin[0], GAIN.duelWin[4], GAIN.heart[5], GAIN.heart[10]], [[0, 20, 50, 100], 100, 300, 50, 150]);
// mô phỏng cân bằng (10/12): dùng máy chạy thử chơi dài song/chay-thu-dai.mjs (đủ mọi nguồn follower: đăng bài, việc ngày,
// Runway, chụp Kai, ca, nhiệm vụ chính, thành tựu). Clair chọn A: cấp 6 khoảng ngày 15–25, người nhẹ tay chậm hơn người đều tay.
{
  const { run, PROFILES } = await import("./chay-thu-dai.mjs");
  const a = run(PROFILES.steady).lvDay, b = run(PROFILES.light).lvDay;
  eq("cân bằng: người đều tay lên cấp 6 khoảng ngày 15–25", a[6] >= 15 && a[6] <= 25, true);
  eq("cân bằng: người nhẹ tay không nhanh hơn người đều tay", b[6] >= a[6], true);
  eq("cân bằng: máy Pearl (cấp 4) mở trong 10 ngày đầu", a[4] <= 10, true);
  console.log("  mô phỏng ngày lên cấp, đều tay:", JSON.stringify(a), "· nhẹ tay:", JSON.stringify(b));
}
// ván v12
const s12 = makeSave(null, [], { day: 4, min: 600 }, { social: p1.social });
eq("ván v12 giữ follower, bài đăng", [s12.v, readSave(JSON.parse(JSON.stringify(s12))).social.followers, readSave(JSON.parse(JSON.stringify(s12))).social.posts.length], [12, p1.social.followers, 1]);
eq("ván v11 cũ: follower 0", readSave({ v: 11, look: null, closet: [] }).social, defaultSocial());
eq("ván hỏng: seenLv không vượt cấp thật", cleanSocial({ followers: 900, seenLv: 9 }).seenLv, 2);

// ---- Đợt 3 phiên 3.2: chỉ số đồ, Dreamy, Sức hút, đối thủ lên cấp ----
const RNG = { common: [2, 4], rare: [5, 7], super: [8, 10] }, sumS = (st) => st.sweet + st.chic + st.cool;
eq("mọi món có đủ 3 chỉ số, tổng đúng khoảng theo độ hiếm", CATALOG.filter((c) => !c.stats || STATS.some((k) => !Number.isInteger(c.stats[k]) || c.stats[k] < 0) || sumS(c.stats) < RNG[c.rarity][0] || sumS(c.stats) > RNG[c.rarity][1]).map((c) => c.code), []);
eq("✨ Dreamy đúng 85 món giới hạn", [CATALOG.filter((c) => c.dreamy).length, CATALOG.every((c) => c.dreamy === limitedC(c))], [85, true]);
eq("món chỉ có fantasy được xếp tay", Object.keys(STYLE_FIX).every((k) => CATALOG.some((c) => c.code === k)), true);
eq("món 1 style: điểm dồn hết vào chỉ số của style", splitStats(4, ["cute"]), { sweet: 4, chic: 0, cool: 0 });
eq("món 2 style: chia đôi", splitStats(6, ["street", "office"]), { sweet: 0, chic: 3, cool: 3 });
eq("casual chia đều 3 chỉ số", splitStats(9, ["casual"]), { sweet: 3, chic: 3, cool: 3 });
eq("casual + cute: Sweet nhiều hơn, tổng vẫn đúng", splitStats(4, ["casual", "cute"]), { sweet: 3, chic: 1, cool: 0 });
eq("style đứng đầu được phần dư", splitStats(5, ["office", "street"]), { sweet: 0, chic: 3, cool: 2 });
eq("chỉ số cố định theo mã món (mở lại không đổi)", statsOf("top/tee", { rarity: "common", styles: ["casual", "cute"] }), CATALOG.find((c) => c.code === "top/tee").stats);
eq("dữ liệu món cũ giữ nguyên trường (game khác đọc được)", ["code", "slot", "group", "id", "name", "colors", "rarity", "styles", "themes", "starter"].every((k) => k in CATALOG[0]), true);
eq("cộng chỉ số cả bộ, Dreamy đếm món", lookStats([{ slot: "top", stats: { sweet: 2, chic: 1, cool: 0 }, dreamy: true }, { slot: "shoes", stats: { sweet: 0, chic: 0, cool: 3 } }]), { sweet: 2, chic: 1, cool: 3, dreamy: 1 });
eq("mỗi đối thủ đòi 1 chỉ số", RIVALS.map((r) => r.stat), ["sweet", "sweet", "chic", "cool", "chic"]);
const picS = judgeLook(pic, "picnic", CATALOG, "sweet"), rawSweet = ["hair/bob", "top/tee", "bottom/shorts", "shoes/sneakers", "headband/plain"].reduce((a, k) => a + CATALOG.find((c) => c.code === k).stats.sweet, 0);
eq("điểm chỉ số = chỉ số trận đòi cộng từ mọi món (cả tóc)", [picS.charm, picS.total], [rawSweet, 4 * THEME_PT + rawSweet]);
eq("không đòi chỉ số: không có điểm chỉ số", judgeLook(pic, "picnic", CATALOG).charm, 0);
eq("đối thủ lên cấp mỗi 7 ngày", [1, 7, 8, 14, 15, 36, 99].map((d) => rivalLevel(d, 6)), [1, 1, 2, 2, 3, 6, 6]);
eq("đối thủ không vượt cấp Lina + 1", [rivalLevel(30, 1), rivalLevel(30, 2), rivalLevel(30, 3)], [2, 3, 4]);
const lvRows = RIVALS.map((r) => [1, 2, 3, 4, 5, 6].map((lv) => rivalScore(r, CATALOG, lv).total));
eq("đối thủ lên cấp: điểm tăng mỗi cấp", lvRows.every((row) => row.every((v, i) => !i || v > row[i - 1])), true);
eq("đối thủ lên cấp: tăng vừa phải (≤ " + STEP_GAIN + "+2 mỗi cấp)", lvRows.every((row) => row.every((v, i) => !i || v - row[i - 1] <= STEP_GAIN + 2)), true);
const lvItems = RIVALS.flatMap((r) => [2, 3, 4, 5, 6].flatMap((lv) => Object.entries(rivalLook(r, lv, CATALOG)).filter(([k, v]) => k !== "hair" && v && v.id).map(([k, v]) => ({ lv, it: CATALOG.find((c) => c.slot === k && c.id === v.id) }))));
eq("bộ đối thủ lên cấp: toàn món có trong kho, không đồ giới hạn", lvItems.every((x) => x.it && !limitedC(x.it)), true);
eq("cấp 2–3 chưa dùng đồ rất hiếm", lvItems.filter((x) => x.lv <= 3 && x.it.rarity === "super").length, 0);
eq("bộ đối thủ ở mỗi cấp khác cấp trước", RIVALS.every((r) => [2, 3, 4, 5, 6].every((lv) => JSON.stringify(rivalLook(r, lv, CATALOG)) !== JSON.stringify(rivalLook(r, lv - 1, CATALOG)))), true);
// thắng lại ở cấp mới: thêm xu; bản vẽ 15%
const strong = LKD({ hair: { id: "twintail" }, top: { id: "sailor" }, skirt: { id: "pleated" }, socks: { id: "knee" }, shoes: { id: "maryjane" }, bow: { id: "big" }, headband: { id: "plain" } });
const allC = new Set(CATALOG.map((c) => c.code)), bigLook = (() => { const l = LKD({}); for (const k of ["top", "skirt", "socks", "shoes", "bow", "headband", "earrings", "necklace", "bracelet", "bag", "clip"]) { const b = CATALOG.filter((c) => c.slot === k && c.themes.includes("picnic") && c.styles.includes("cute")).sort((a, b) => b.stats.sweet - a.stats.sweet)[0] || CATALOG.filter((c) => c.slot === k && c.styles.includes("cute")).sort((a, b) => b.stats.sweet - a.stats.sweet)[0]; if (b) l[k] = { id: b.id }; } return l; })();
const dWon = { day: 20, wins: { coco: 1 }, best: {}, lv: { coco: 1 } };
const rl = finishDuel(dWon, "coco", { day: 22, min: 700 }, bigLook, CATALOG, 0, allC, 3);
eq("thắng lại Coco cấp 4 (Lina cấp 3): xu thêm theo cấp, ghi cấp, không quà giới hạn", [rl.result, rl.lv, rl.newLv, rl.earned, rl.prize, rl.duels.lv.coco], ["win", 4, true, RIVALS[0].coins + LV_COINS * 3, null, 4]);
const rl2 = finishDuel({ ...rl.duels, day: 22 }, "coco", { day: 23, min: 700 }, bigLook, CATALOG, 0, allC, 3);
eq("thắng lại cùng cấp: xu thường, không thêm", [rl2.newLv, rl2.earned], [false, RIVALS[0].coins]);
const rolls = Array.from({ length: 2000 }, (_, d) => planRoll(d + 1, "nina")).filter(Boolean).length;
eq("bản vẽ khi thắng lại khoảng 15% (2000 ngày)", rolls > 240 && rolls < 360, true);
eq("thắng lại: có bản vẽ đúng theo ngày", [rl.plan, rl2.plan], [planRoll(22, "coco"), planRoll(23, "coco")]);
eq("ván cũ chưa có lv: người đã thắng tính cấp 1", cleanDuels({ day: 3, wins: { coco: 1 }, best: { coco: 21 } }).lv, { coco: 1 });

// ---- phiên 3.3: bên trong tiệm ----
const stk = (d, lv) => boutiqueStock(d, CATALOG, lv), itm = (c) => CATALOG.find((x) => x.code === c);
eq("kệ theo cấp: 8 món, mỗi cấp thêm 2", [1, 2, 3, 4, 5, 6].map((lv) => stk(5, lv).codes.length), [8, 10, 12, 14, 16, 18]);
const days60 = Array.from({ length: 60 }, (_, i) => i + 1);
eq("Lumi Boutique chỉ bán quần áo, váy, túi, khăn, trang sức, kính (không giày, tất, tóc, đồ cài tóc)", days60.every((d) => stk(d, 6).codes.every((c) => BOUTIQUE_SLOTS.includes(itm(c).slot))), true);
eq("không bán đồ giới hạn", days60.every((d) => stk(d, 6).codes.every((c) => !limitedC(itm(c)))), true);
eq("cấp 1–2 không có đồ rất hiếm", days60.every((d) => [1, 2].every((lv) => stk(d, lv).codes.every((c) => itm(c).rarity !== "super"))), true);
eq("từ cấp 3 ngày nào cũng có đồ rất hiếm", days60.every((d) => stk(d, 3).codes.some((c) => itm(c).rarity === "super")), true);
eq("không trùng món trên kệ", days60.every((d) => new Set(stk(d, 6).codes).size === stk(d, 6).codes.length), true);
eq("4 giá thường đều có đồ ở cấp 1 (≥ 90% số ngày)", days60.filter((d) => { const s = { day: d, ...stk(d, 1) }; return ["tops", "bottoms", "dresses", "acc"].every((k) => rackItems(s, k, CATALOG).length); }).length >= 54, true);
eq("đồ rất hiếm nằm trong tủ đồ hiếm, còn lại theo ô", [rackOf({ slot: "top", rarity: "super" }), rackOf({ slot: "skirt", rarity: "rare" }), rackOf({ slot: "glasses", rarity: "common" }), rackOf({ slot: "dress", rarity: "common" })], ["rare", "bottoms", "acc", "dresses"]);
eq("tủ đồ hiếm mở từ cấp 3", [1, 2, 3, 6].map((lv) => rackOpen("rare", lv)), [false, false, true, true]);
const sh1 = boutiqueToday(4, null, CATALOG, 1);
eq("kệ lưu cùng ngày cùng cấp: giữ y", boutiqueToday(4, { ...sh1, dug: ["tops"] }, CATALOG, 1).codes, sh1.codes);
eq("lên cấp giữa ngày: kệ to hơn, giữ các giá đã lục", (() => { const s2 = boutiqueToday(4, { ...sh1, dug: ["tops"] }, CATALOG, 2); return [s2.codes.length, s2.dug]; })(), [10, ["tops"]]);
eq("sang ngày mới: kệ mới, chưa lục giá nào", boutiqueToday(5, { ...sh1, dug: ["tops"] }, CATALOG, 1).dug, []);
eq("ván cũ (kệ 8 món có giày) xếp lại kệ mới", boutiqueToday(4, { day: 4, style: "cute", codes: ["shoes/sneakers"] }, CATALOG, 1).codes.every((c) => sellsHere(itm(c))), true);
const dg1 = dig(sh1, "tops"), dg2 = dig(dg1.shelf, "tops");
eq("lục lần đầu mỗi giá mỗi ngày mới có follower", [dg1.first, dg2.first, dg2.shelf.dug], [true, false, ["tops"]]);
const discDays = days60.map((d) => ({ day: d, ...stk(d, 1) })).flatMap((s) => ["tops", "bottoms", "dresses", "acc"].map((k) => discountOn(s, k, CATALOG))).filter(Boolean);
eq("món giảm giá: khoảng 1/3 số giá mỗi ngày", discDays.length > 50 && discDays.length < 120, true);
const sd = days60.map((d) => ({ day: d, ...stk(d, 3) })).find((s) => discountOn(s, "tops", CATALOG));
const dc = discountOn(sd, "tops", CATALOG);
eq("món giảm 30%, món khác giá thường, tủ đồ hiếm không giảm", [priceIn(sd, dc, CATALOG), discountOn(sd, "rare", CATALOG)], [Math.round(PRICE[itm(dc).rarity] * (1 - DISC_OFF)), null]);
const owned0 = new Set(), two = sd.codes.filter((c) => itm(c).rarity === "common").slice(0, 2);
const pb = payBasket([...two, two[0]], sd, 1000, owned0, CATALOG);
eq("trả tiền giỏ: trừ đúng tổng, đồ vào tủ, món trùng tính một lần", [pb.ok, pb.paid.length, pb.coins, two.every((c) => pb.owned.has(c))], [true, 2, 1000 - two.reduce((a, c) => a + priceIn(sd, c, CATALOG), 0), true]);
eq("trả tiền giỏ: thiếu xu thì không mua gì", [payBasket(two, sd, 10, owned0, CATALOG).ok, payBasket(two, sd, 10, owned0, CATALOG).why], [false, "coins"]);
eq("trả tiền giỏ: giỏ trống", payBasket([], sd, 999, owned0, CATALOG).why, "empty");
eq("phòng mẫu Lumi Home xoay 3 bộ theo ngày", [1, 2, 3, 4].map(showSet), ["princess", "mint", "vintage", "princess"]);
eq("chỗ chạm trong Lumi Boutique nằm trong phòng, Lina đứng được", Object.values(BT_SPOTS).every((s) => s.x1 <= BTW && s.go >= BT_WALK[0] && s.go <= BT_WALK[1] + 20), true);
// 12 giờ đêm
eq("12 giờ đêm: bắt ngủ từ 0:00 tới trước 7:00", [{ day: 2, min: 0 }, { day: 2, min: 180 }, { day: 2, min: 419 }, { day: 2, min: 420 }, { day: 1, min: 1439 }].map(mustSleep), [true, true, true, false, false]);
eq("đồng hồ qua 23:59 thì phải ngủ, ngủ xong dậy 7:00 ngày đó", (() => { const t2 = advance({ day: 3, min: 1439.9 }, 200); return [t2.day, mustSleep(t2), sleep(t2)]; })(), [4, true, { day: 4, min: 420 }]);
eq("ván lưu nhớ Lina đang trong tiệm", readSave(makeSave({}, [], { day: 2, min: 600 }, { place: { where: "boutique", x: 300 }, shop: { ...sh1, dug: ["acc"] } })).place, { where: "boutique", x: 300 });
eq("ván lưu nhớ cấp kệ và giá đã lục", (() => { const s = readSave(makeSave({}, [], { day: 4, min: 600 }, { shop: { ...sh1, dug: ["acc"] } })).shop; return [s.lv, s.dug]; })(), [1, ["acc"]]);

// ---- phiên 3.3b: tiệm giày Lumi Sparkle, salon Lumi Curl ----
{
  const all = (k) => [1, 3, 6].flatMap((lv) => Array.from({ length: 30 }, (_, i) => shopStock(k, i + 1, CATALOG, lv)));
  eq("3.3b: tiệm giày chỉ bán giày + tất, không đồ giới hạn", all("shoes").every((s) => s.codes.every((c) => { const it = itm(c); return ["shoes", "socks"].includes(it.slot) && sellsIn("shoes", it); })), true);
  eq("3.3b: salon bán tóc, kẹp, nơ, băng đô, dây buộc, mũ", all("salon").every((s) => s.codes.every((c) => ["hair", "clip", "bow", "headband", "tie", "hat"].includes(itm(c).slot))), true);
  eq("3.3b: Lumi Boutique không bán giày, tất, tóc, đồ cài tóc", all("boutique").every((s) => s.codes.every((c) => !["shoes", "socks", "hair", "clip", "bow", "headband", "tie", "hat"].includes(itm(c).slot))), true);
  eq("3.3b: kệ hai tiệm to dần theo cấp (8 → 12 → 18)", ["shoes", "salon"].map((k) => [1, 3, 6].map((lv) => shopStock(k, 9, CATALOG, lv).codes.length)), [[8, 12, 18], [8, 12, 18]]);
  eq("3.3b: tiệm giày cấp 1–2 không có rất hiếm, cấp 3 có trong tủ kính", [1, 2, 3].map((lv) => { const s = shopToday("shoes", 2, null, CATALOG, lv); return rackItems(s, "srare", CATALOG).length > 0 && s.codes.some((c) => itm(c).rarity === "super"); }), [false, false, true]);
  eq("3.3b: tiệm giày cấp 1 giá thường nào cũng có đồ", (() => { const s = shopToday("shoes", 3, null, CATALOG, 1); return ["sneak", "boots", "heels", "socks"].every((r) => rackItems(s, r, CATALOG).length > 0); })(), true);
  eq("3.3b: salon cấp 1 giá nào cũng có đồ", (() => { const s = shopToday("salon", 3, null, CATALOG, 1); return SHOPS.salon.racks.every((r) => rackItems(s, r.id, CATALOG).length > 0); })(), true);
  eq("3.3b: ba tiệm cùng style trong ngày, kệ không trùng nhau", [5, 12].map((d) => { const a = shopStock("boutique", d, CATALOG, 2), b = shopStock("shoes", d, CATALOG, 2), c = shopStock("salon", d, CATALOG, 2); return a.style === b.style && b.style === c.style && new Set([...a.codes, ...b.codes, ...c.codes]).size === a.codes.length + b.codes.length + c.codes.length; }), [true, true]);
  const ss = shopToday("shoes", 7, null, CATALOG, 2);
  eq("3.3b: giá tiền ở tiệm giày đọc đúng kệ tiệm giày", ss.codes.every((c) => priceIn(ss, c, CATALOG) > 0 && rackOf(itm(c), "shoes") !== null), true);
  eq("3.3b: lục giá, lưu ván, mở lại giữ kệ và giá đã lục", (() => { const d1 = dig(ss, "boots").shelf, back = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 7, min: 600 }, { place: { where: "shoeshop", x: 120 }, shops: { shoes: d1 } })))); return [back.place.where, shopToday("shoes", 7, back.shops.shoes, CATALOG, 2).dug, shopToday("shoes", 7, back.shops.shoes, CATALOG, 2).codes.join() === ss.codes.join()]; })(), ["shoeshop", ["boots"], true]);
  eq("3.3b: ván chưa vào hai tiệm thì không ghi shops", "shops" in makeSave({}, [], { day: 1, min: 500 }, {}), false);
  eq("3.3b: trả tiền ở tiệm giày", (() => { const c = ss.codes.find((x) => itm(x).rarity === "common"); const r = payBasket([c], ss, 100, new Set(), CATALOG); return [r.ok, r.coins, r.owned.has(c)]; })(), [true, 60, true]);
}

// ---- phiên 3.3c: điện thoại (tin nhắn, bảng tin Innex) ----
{
  const box0 = seedInbox([], { day: 5, min: 600 }, 1, LEVELS);
  eq("3.3c: máy mới có 3 tin chào, chưa đọc", [box0.length, unreadCount(box0), box0.every((m) => m.k === "hi")], [3, 3, true]);
  eq("3.3c: gieo lại không nhân đôi tin", seedInbox(box0, { day: 9, min: 0 }, 1, LEVELS).length, 3);
  const box3 = seedInbox([], { day: 20, min: 600 }, 3, LEVELS);
  eq("3.3c: ván cũ cấp 3 được bù tin chúc mừng cấp 2 (Rose), 3 (Kai), đã đọc", box3.filter((m) => m.k === "lv").map((m) => [m.from, m.n, m.read]), [["rose", 2, true], ["kai", 3, true]]);
  eq("3.3c: tin lên cấp không trùng", addMsg(box3, { from: "rose", day: 21, k: "lv", n: 2 }).length, box3.length);
  const box = addMsg(box0, { from: "kai", day: 6, min: 30, k: "lv", n: 3 });
  eq("3.3c: cuộc trò chuyện mới nhất lên đầu", threadsOf(box).map((t) => t.from), ["kai", "rose", "mira"]);
  eq("3.3c: đọc thread Kai thì chỉ Kai hết chưa đọc", [unreadCount(markRead(box, "kai")), threadsOf(markRead(box, "kai"))[0].unread], [2, 0]);
  eq("3.3c: ván hỏng: bỏ tin lạ, giữ tin đúng", cleanInbox([{ from: "bob", day: 1, k: "hi" }, { from: "mira", day: "x", k: "hi" }, { from: "mira", day: 2, k: "spam" }, { from: "kai", day: 3, k: "lv", n: 3, read: 1 }]), [{ from: "kai", day: 3, min: 0, k: "lv", n: 3, read: true }]);
  eq("3.3c: hộp tin giữ tối đa INBOX_MAX", (() => { let b = []; for (let i = 0; i < 80; i++) b = addMsg(b, { from: "kai", day: i, k: "lv", n: i }); return b.length; })(), INBOX_MAX);
  eq("3.3c: tin nhắn lưu qua ván", readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 6, min: 0 }, { social: { followers: 0, inbox: box } })))).social.inbox.length, 4);
  eq("3.3c: ván cũ chưa có inbox đọc ra hộp rỗng", cleanSocial({ followers: 10 }).inbox, []);
  eq("3.3c: bài Innex cố định theo ngày", JSON.stringify(postsOn(12)) === JSON.stringify(postsOn(12)), true);
  const all = []; for (let d = 1; d <= 200; d++) all.push(...postsOn(d));
  eq("3.3c: bài đăng đúng chỗ, đúng khung giờ của chỗ đó", all.every((p) => { const sp = SPOTS[p.who].find((s) => s.x === p.x); return sp && p.min >= sp.h[0] * 60 && p.min < sp.h[1] * 60; }), true);
  eq("3.3c: ai cũng có đăng, mỗi người tối đa 1 bài một ngày (3.4 thêm Hazel, 3.5a Willow, 3.6a Audrey, 3.7a Roxy: tối đa 7)", [Object.keys(SPOTS).every((w) => all.some((p) => p.who === w)), Math.max(...Array.from({ length: 200 }, (_, i) => postsOn(i + 1).length)) <= 7], [true, true]);
  eq("3.4: bài của Mira, Rose, Kai không đổi khi thêm Hazel", postsOn(12).filter((p) => !["hazel", "willow", "audrey", "roxy"].includes(p.who)).map((p) => p.who + p.min).join(), "mira705");
  eq("3.4: bài Hazel chụp ở Vintage Market, chỉ hiện từ cấp 2", [all.filter((p) => p.who === "hazel").every((p) => p.street === "vmarket"), feedAt({ day: 30, min: 1439 }, 30, 1).some((p) => p.who === "hazel"), feedAt({ day: 30, min: 1439 }, 30, 2).some((p) => p.who === "hazel")], [true, false, true]);
  eq("3.3c: bài hôm nay chưa tới giờ thì chưa hiện", feedAt({ day: 30, min: 7 * 60 }).some((p) => p.day === 30), false);
  eq("3.3c: bảng tin chỉ lấy 3 ngày gần nhất, mới nhất lên đầu", (() => { const f = feedAt({ day: 30, min: 23 * 60 }); return [f.every((p) => p.day >= 28), f.every((p, i) => i === 0 || f[i - 1].day * 1440 + f[i - 1].min >= p.day * 1440 + p.min)]; })(), [true, true]);
}

// ---- phiên 3.3c PR 2: việc làm thêm (song/lam-them.js) ----
{
  eq("làm thêm: cấp 1 chỉ thấy tin quán cà phê", openJobs(1).map((j) => j.id), ["cafe"]);
  eq("làm thêm: mọi ca xong trước 21h", JOBS.every((j) => endOf(j) <= 21 * 60), true);
  eq("làm thêm: cấp mở theo kế hoạch (Café 1, Boutique 2, quầy nước ép 3, Sparkle 4, salon 5)", JOBS.map((j) => j.lv), [1, 2, 3, 4, 5]);
  const w0 = defaultWork(), t5 = { day: 5, min: 14 * 60 };
  const b = book(w0, t5, "cafe", 1);
  eq("làm thêm: xin ca là ca ngày mai", [b.ok, b.work.shift.job, b.work.shift.day], [true, "cafe", 6]);
  eq("làm thêm: đang có ca thì không xin thêm", book(b.work, t5, "cafe", 1).why, "busy");
  eq("làm thêm: Lina chưa tới cấp của tiệm thì không xin được", [book(w0, t5, "boutique", 1).why, book(w0, t5, "curl", 4).why, book(w0, t5, "curl", 5).ok], ["locked", "locked", true]);
  eq("làm thêm: xin nghỉ trước một ngày thì được, không phạt", [canCancel(b.work, t5), cancel(b.work, t5).work.shift], [true, null]);
  eq("làm thêm: tới ngày có ca thì không xin nghỉ được", canCancel(b.work, { day: 6, min: 7 * 60 }), false);
  eq("làm thêm: trễ ≤15 phút không trừ; 16 → 5%; 30 → 5%; 31 → 10%; 61 → 15%", [0, 15, 16, 30, 31, 61].map(latePct), [0, 0, 5, 5, 10, 15]);
  eq("làm thêm: chưa tới ngày ca thì chưa vào được", shiftNow(b.work, t5).state, "none");
  eq("làm thêm: sớm quá hơn 1 tiếng thì chưa vào", shiftNow(b.work, { day: 6, min: 7 * 60 + 30 }).state, "early");
  eq("làm thêm: 8:30 vào được, không tính muộn", (({ state, late }) => [state, late])(shiftNow(b.work, { day: 6, min: 8 * 60 + 30 })), ["open", 0]);
  eq("làm thêm: 9:40 vào muộn 40 phút → trừ 10%", (({ state, late, pct }) => [state, late, pct])(shiftNow(b.work, { day: 6, min: 9 * 60 + 40 })), ["open", 40, 10]);
  eq("làm thêm: hết giờ ca thì không vào nữa", shiftNow(b.work, { day: 6, min: 13 * 60 }).state, "over");
  const res = { served: 6, tips: 12, sales: 70 };
  eq("làm thêm: lương = lương cấp + tip, không lấy tiền món", payFor(b.work, "cafe", res, 0), { wage: 60, tips: 12, pct: 0, cut: 0, total: 72, fans: 8 });
  eq("làm thêm: muộn 40 phút trừ 10% cả lương lẫn tip", payFor(b.work, "cafe", res, 40).total, 65);
  const f = finishShift(b.work, "cafe", res, 40);
  eq("làm thêm: xong ca ghi số ca, khách, lần muộn, bỏ ca đang giữ", [f.work.jobs.cafe, f.work.shift], [{ n: 1, served: 6, xp: 0, late: 1, miss: 0 }, null]);
  { // quầy nước ép gói B (08/12): vỏ sò nhặt lúc vắng cộng dồn vào ván, ván cũ / tiệm khác không có trường này
    const w1 = finishShift(defaultWork(), "juice", { served: 4, shells: 3 }, 0).work, w2 = finishShift(w1, "juice", { served: 5, shells: 2 }, 0).work;
    eq("làm thêm: vỏ sò quầy nước ép cộng dồn, qua dọn ván vẫn còn", [w2.jobs.juice.shells, cleanWork(JSON.parse(JSON.stringify(w2))).jobs.juice.shells, "shells" in f.work.jobs.cafe], [5, 5, false]);
  }
  eq("làm thêm: cấp việc quán theo bậc Lumis Café (20 khách lên cấp 2)", [jobLevel({ jobs: { cafe: { served: 19 } } }, "cafe").level, finishShift({ jobs: { cafe: { n: 3, served: 18 } }, shift: null }, "cafe", res, 0).up], [1, 2]);
  eq("làm thêm: cấp 2 lương 75", payFor({ jobs: { cafe: { served: 20 } } }, "cafe", { tips: 0 }, 0).wage, 75);
  eq("làm thêm: tan ca đồng hồ nhảy tới 13:00 (vào sớm hay muộn đều vậy)", [afterShift({ day: 6, min: 500 }, JOBS[0]), afterShift({ day: 6, min: 620 }, JOBS[0])], [{ day: 6, min: 780 }, { day: 6, min: 780 }]);
  eq("làm thêm: chưa hết giờ ca thì chưa phạt", settle(b.work, { day: 6, min: 12 * 60 }), null);
  const sx = settle(b.work, { day: 6, min: 13 * 60 });
  eq("làm thêm: hết giờ ca chưa vào thì phạt nửa lương, ghi bỏ ca", [sx.penalty, sx.work.shift, sx.work.jobs.cafe.miss], [30, null, 1]);
  eq("làm thêm: ngủ qua ngày ca cũng tính bỏ ca", settle(b.work, { day: 7, min: 7 * 60 }).penalty, 30);
  eq("làm thêm: phạt không làm xu âm", charge(10, 30), 0);
  eq("làm thêm: ván lưu giữ ca đã nhận + cấp việc", readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 6, min: 0 }, { work: f.work })))).work, f.work);
  eq("làm thêm: ván chưa từng nhận ca không có trường work", "work" in makeSave({}, [], { day: 6, min: 0 }, {}), false);
  eq("làm thêm: ván hỏng được dọn", cleanWork({ jobs: { cafe: { n: "3", served: -2 }, pizza: { n: 9 } }, shift: { job: "pizza", day: 3 } }), { jobs: { cafe: { n: 3, served: 0, xp: 0, late: 0, miss: 0 } }, shift: null });
  // ---- phiên 3.3c PR 3: ca ở Lumi Boutique, Lumi Sparkle, salon Lumi Curl ----
  eq("PR 3: cả 5 chỗ đều có chế độ ca (quầy nước ép dùng game quán ở ?bar=juice)", JOBS.map((j) => [j.ready, j.game, j.bar || ""]), [[true, "lumis-cafe", ""], [true, "lumi-boutique", ""], [true, "lumis-cafe", "juice"], [true, "lumi-sparkle", ""], [true, "lumi-curl", ""]]);
  // C3.3 phần 2: ca quầy nước ép 9:00–12:00, lương thấp hơn ca Rose ở mọi cấp, cấp việc theo số khách (bậc của nuoc-ep.js)
  { const jj = jobById("juice"), rose = jobById("boutique");
    eq("quầy nước ép: ca 9:00–12:00, lương mọi cấp thấp hơn ca Rose", [jj.start, endOf(jj), jj.wage.every((w, i) => w < rose.wage[i])], [540, 720, true]);
    eq("quầy nước ép: cấp việc theo khách (0 → 1, 12 → 2, 85 → 5), đưa ?served= sang game", [0, 12, 85].map((n) => jobLevel({ jobs: { juice: { served: n } } }, "juice").level).concat(jobPoints({ jobs: { juice: { served: 7, xp: 99 } } }, "juice")), [1, 2, 5, 7]); }
  eq("PR 3: đứng trong tiệm nào thì biết ca tiệm đó", ["boutique", "shoeshop", "salon", "street"].map((p) => jobAtPlace(p)?.id || null), ["boutique", "sparkle", "curl", null]);
  // cấp việc dùng đúng mốc của game nhỏ: Boutique 12 sao lên cấp 2, Curl 9 sao, Sparkle 6 màn quảng cáo
  const lvAt = (id, xp) => jobLevel({ jobs: { [id]: { xp } } }, id).level;
  eq("PR 3: cấp việc theo mốc game nhỏ", [lvAt("boutique", 11), lvAt("boutique", 12), lvAt("curl", 9), lvAt("sparkle", 5), lvAt("sparkle", 6), lvAt("sparkle", 50)], [1, 2, 2, 1, 2, 5]);
  const fb = finishShift({ jobs: { boutique: { n: 2, served: 9, xp: 10 } }, shift: { job: "boutique", day: 4 } }, "boutique", { served: 4, xp: 9, tips: 28 }, 0);
  eq("PR 3: xong ca Boutique cộng sao vào cấp việc, báo lên cấp 2", [fb.work.jobs.boutique, fb.up], [{ n: 3, served: 13, xp: 19, late: 0, miss: 0 }, 2]);
  eq("PR 3: quán cà phê gửi số khách, tiệm khác gửi điểm cấp việc", [jobPoints({ jobs: { cafe: { served: 7, xp: 0 } } }, "cafe"), jobPoints({ jobs: { sparkle: { served: 2, xp: 4 } } }, "sparkle")], [7, 4]);
  eq("PR 3: lương Sparkle cấp 1 = 100 + thưởng quảng cáo", payFor(defaultWork(), "sparkle", { tips: 70 }, 0).total, 170);
  eq("PR 3: tham số chế độ ca", (({ xp, n, day, lang }) => [xp, n, day, lang])(shiftQuery("?shift=1&xp=12&n=3&lang=vi")), [12, 3, 4, "vi"]);
  eq("PR 3: không có ?shift=1 là game thường; tóc hỏng thì bỏ qua", [shiftQuery("?xp=3"), shiftQuery("?shift=1&lina=%7Bx").lina], [null, null]);
  const base = { skin: "#a", eye: "#b", hair: { id: "highPony", color: "#c" } };
  eq("PR 3: Lina giữ da, mắt, tóc của Fashionista; salon chỉ lấy màu tóc", [linaFace(base, { skin: "#1", eye: "#2", hair: { id: "bob", color: "#3" } }).hair, linaFace(base, { hair: { id: "bob", color: "#3" } }, true).hair, linaFace(base, null)], [{ id: "bob", color: "#3" }, { id: "highPony", color: "#3" }, base]);
  eq("PR 3: kệ Boutique mở theo cấp việc", [shiftRacks(1).length, shiftRacks(2), shiftRacks(9).includes("super")], [0, ["boho", "street"], true]);
  eq("PR 3: thưởng quảng cáo Sparkle 0/1/3 màn", [0, 1, 3].map(shiftBonus), [0, 20, 70]);
  eq("PR 3: Juno, Suri nhắn tin được, nhưng không đăng bài Innex", [PEOPLE.includes("juno"), PEOPLE.includes("suri"), postsOn(5).every((p) => p.who !== "juno" && p.who !== "suri")], [true, true, true]);
  // tin nhắn việc làm thêm: mỗi ngày gửi lại được, tin Lina gửi đã đọc
  let box = addMsg([], { from: "mira", day: 5, min: 600, k: "ask", me: true });
  box = addMsg(box, { from: "mira", day: 6, min: 600, k: "ask", me: true });
  eq("làm thêm: xin ca hai ngày khác nhau là hai tin; tin Lina gửi không tính chưa đọc", [box.length, unreadCount(box), box[0].me], [2, 0, true]);
  eq("làm thêm: tin việc làm thêm qua được ván", cleanInbox([{ from: "mira", day: 6, k: "noshow", n: 30 }, { from: "mira", day: 6, k: "ask", me: true, read: true }]).map((m) => [m.k, m.n, !!m.me]), [["noshow", 30, false], ["ask", 0, true]]);
}

// ---- phiên 3.4: Vintage Market ----
{
  const vz = ZONES.find((z) => z.id === "vintage");
  eq("3.4: Vintage Market mở ở cấp 2, đi tới phố vmarket", [vz.place, zoneOpen(vz, 1), zoneOpen(vz, 2)], ["vmarket", false, true]);
  eq("3.4: ghim bản đồ nằm trong khu Vintage", zoneAt(vz.pin[0], vz.pin[1])?.id, "vintage");
  const va = shopStock("vclothes", 9, CATALOG, 3), vt = shopStock("vshoes", 9, CATALOG, 3);
  const all = (st, k) => st.codes.map((c) => CATALOG.find((x) => x.code === c)).filter(Boolean).every((c) => sellsIn(k, c));
  eq("3.4: hai tiệm luôn style vintage, mỗi ngày", [1, 2, 5, 13].map((d) => [shopStock("vclothes", d, CATALOG).style, shopStock("vshoes", d, CATALOG).style]), [1, 2, 5, 13].map(() => ["vintage", "vintage"]));
  eq("3.4: Velvet Attic bán quần áo, Tick Tock bán giày tất, đủ món theo cấp", [all(va, "vclothes"), all(vt, "vshoes"), va.codes.length, vt.codes.length], [true, true, 12, 12]);
  const vin = (st) => st.codes.filter((c) => CATALOG.find((x) => x.code === c).styles.includes("vintage")).length;
  eq("3.4: phần lớn món trên kệ là đồ vintage", [vin(va) >= 10, vin(vt) >= 10], [true, true]);
  eq("3.4: kệ vintage khác kệ Lumi Boutique cùng ngày", va.codes.join() === shopStock("boutique", 9, CATALOG, 3).codes.join(), false);
  const hz = npcById("hazel");
  eq("3.4: Hazel ở sạp 10:00 thứ Ba, trên phố Vintage, không hiện ở phố chính", [whereIs(hz, { day: 2, min: 600 }), onStreet({ day: 2, min: 600 }).some((o) => o.npc.id === "hazel"), onStreet({ day: 2, min: 600 }, "vmarket").map((o) => o.npc.id)],
    [{ at: "stall", x: 200, street: "vmarket" }, false, ["hazel"]]);
  eq("3.4: thứ Hai chợ nghỉ, Hazel chỉ ra đài phun nước buổi chiều", [whereIs(hz, { day: 1, min: 600 }), whereIs(hz, { day: 1, min: 900 })?.at], [null, "fountain"]);
  eq("3.4: Hazel có đủ lời thoại hai thứ tiếng", ["intro", "morning", "afternoon", "evening", "love", "like", "meh", "again", "m5", "m10"].every((k) => LINES.hazel[k]?.en?.length && LINES.hazel[k]?.vi?.length), true);
  const sv = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 9, min: 700 }, { place: { where: "vshoes", x: 300 }, shops: { vshoes: shopToday("vshoes", 9, null, CATALOG, 3) } }))));
  eq("3.4: lưu ván trong Tick Tock Shoes, mở lại giữ chỗ và kệ", [sv.place.where, sv.place.x, sv.shops.vshoes.codes.length], ["vshoes", 300, 12]);
}

// ---- phiên 3.4b: đối thủ khu Margaret ----
{
  const mg = rivalById("margaret"), D0 = defaultDuels();
  eq("3.4b: Margaret là đối thủ khu Vintage, mở cấp 2, vintage, đòi Chic, đề hẹn hò", [mg.zone, mg.lv, mg.style, mg.stat, mg.theme], ["vmarket", 2, "vintage", "chic", "date"]);
  eq("3.4b: 5 đối thủ chính giữ nguyên thứ tự, Margaret nối sau", ALL_RIVALS.map((r) => r.id).slice(0, 6), ["coco", "nina", "vivi", "jade", "bella", "margaret"]);
  eq("3.4b: bộ đồ Margaret toàn món có trong kho, đủ lời hai thứ tiếng", [Object.entries(mg.look).every(([k, v]) => !v || typeof v !== "object" || !v.id || k === "hair" || CATALOG.some((c) => c.slot === k && c.id === v.id)), ["hi", "win", "lose"].every((k) => DUEL_LINES.margaret[k].en && DUEL_LINES.margaret[k].vi) && !!mg.tag.vi], [true, true]);
  eq("3.4b: Margaret cấp 1 mạnh cỡ giữa Nina và Vivi", rivalScore(mg, CATALOG).total, 28);
  eq("3.4b: Lina cấp 1 chưa đấu được Margaret, cấp 2 thì được dù chưa thắng ai", [isRivalOpen(D0, "margaret", 1), isRivalOpen(D0, "margaret", 2), openRivals(D0, 2).map((r) => r.id)], [false, true, ["coco", "margaret"]]);
  eq("3.4b: Margaret không chen vào chuỗi 5 người (thắng Margaret không mở Nina)", unlockedRivals({ day: 1, wins: { margaret: 1 }, best: {}, lv: {} }), 1);
  const lk = LKD({}); for (const [k, id] of [["hair", "flip"], ["top", "ruffle"], ["skirt", "highwaist"], ["shoes", "mjHeels"], ["hat", "beret"], ["earrings", "pearlStud"], ["glasses", "catEye"], ["bag", "shoulder"], ["socks", "wine"]]) lk[k] = { id };
  const own = new Set();
  const m1 = finishDuel(D0, "margaret", { day: 3, min: 700 }, lk, CATALOG, 0, own, 1);
  eq("3.4b: Lina cấp 1 đấu Margaret bị chặn", [m1.ok, m1.why], [false, "locked"]);
  const m2 = finishDuel(D0, "margaret", { day: 3, min: 700 }, lk, CATALOG, 0, own, 2);
  const pz = m2.prize && CATALOG.find((c) => c.code === m2.prize);
  eq("3.4b: thắng Margaret lần đầu: xu, 1 món giới hạn, ghi thắng", [m2.ok, m2.result, m2.earned, !!pz && pz.styles.includes("seasonal"), m2.duels.wins.margaret, m2.first], [true, "win", mg.coins, true, 1, true]);
  eq("3.4b: ván lưu giữ trận thắng Margaret", cleanDuels(JSON.parse(JSON.stringify(m2.duels))).wins.margaret, 1);
  eq("3.4b: hạt giống quà của 5 người cũ không đổi", prizeFor(RIVALS[0], 6, new Set(), CATALOG), prizeFor(ALL_RIVALS[0], 6, new Set(), CATALOG));
  eq("3.4b: bảng Street Stars đủ 4 khung, chưa quá số khu", ZONE_SLOTS >= ZONE_RIVALS.length && ZONE_SLOTS === 4, true);
  eq("3.4b: Margaret lên cấp theo ngày như người khác, bộ cấp sau mạnh hơn", [2, 3, 4].every((lv) => rivalScore(mg, CATALOG, lv).total > rivalScore(mg, CATALOG, lv - 1).total), true);
}

// ---- phiên 3.4b: nhà đấu giá ----
{
  const none = new Set(), lot = AU.lotFor(9, none, CATALOG, 2), it = CATALOG.find((c) => c.code === lot.code);
  eq("3.4b: giờ nhà đấu giá: mở 14–18, phiên 15–17", [AU.isOpenAU(13 * 60 + 59), AU.isOpenAU(14 * 60), AU.isSessionAU(14 * 60 + 59), AU.isSessionAU(15 * 60), AU.isSessionAU(17 * 60), AU.isOpenAU(18 * 60)], [false, true, false, true, false, false]);
  eq("3.4b: món của ngày cố định theo ngày", JSON.stringify(AU.lotFor(9, none, CATALOG, 2)), JSON.stringify(lot));
  const lots = Array.from({ length: 300 }, (_, d) => AU.lotFor(d + 1, none, CATALOG, 2)), its = lots.map((l) => CATALOG.find((c) => c.code === l.code));
  eq("3.4b: món đấu giá: hiếm/rất hiếm, không giới hạn, không tóc", its.every((c) => (c.rarity === "rare" || c.rarity === "super") && !isLimited(c) && c.slot !== "hair"), true);
  const sup = lots.filter((l) => l.rarity === "super").length;
  eq("3.4b: rất hiếm khoảng 1/3 số ngày (cấp 2)", sup > 70 && sup < 130, true);
  eq("3.4b: cấp 1 không ra rất hiếm", Array.from({ length: 100 }, (_, d) => AU.lotFor(d + 1, none, CATALOG, 1).rarity).every((r) => r === "rare"), true);
  eq("3.4b: phần lớn là đồ vintage", its.filter((c) => c.styles.includes("vintage")).length > 250, true);
  eq("3.4b: giá khởi điểm nửa giá tiệm, trần khách trong khoảng", lots.every((l) => l.start === AU.START[l.rarity] && l.ceil.every((c) => c >= AU.CEIL[l.rarity][0] && c <= AU.CEIL[l.rarity][1] && c % 5 === 0)), true);
  eq("3.4b: món Lina đã có không lên sàn", AU.lotFor(9, new Set([lot.code]), CATALOG, 2).code !== lot.code, true);
  eq("3.4b: có hết đồ hiếm thì không có món", AU.lotFor(9, new Set(CATALOG.map((c) => c.code)), CATALOG, 2), null);
  eq("3.4b: làm tròn giá lên bội 5", [AU.raise(60, 10), AU.raise(60, 25), AU.raise(200, 10), AU.raise(225, 25)], [70, 75, 220, 285]);
  // phiên có trần cố định để kiểm
  const L = { code: lot.code, rarity: "rare", start: 60, ceil: [100, 130] };
  let st = AU.startAuction(L);
  eq("3.4b: mở màn: khách 1 giữ giá khởi điểm", [st.price, st.lead, st.done], [60, "finch", false]);
  eq("3.4b: thiếu xu thì không trả được", [AU.linaBid(st, 10, 50).ok, AU.linaBid(st, 10, 50).why], [false, "coins"]);
  let r = AU.linaBid(st, 10, 999); st = r.state;
  eq("3.4b: Lina +10% (70) → khách 2 trả theo 80 (tới lượt người chưa trả)", [st.price, st.lead], [80, "plum"]);
  st = AU.linaBid(st, 25, 999).state;   // 100 → finch cần 110 > 100 nên bỏ; plum 110 ≤ 130 trả theo
  eq("3.4b: +25% → khách hết trần thì bỏ, khách còn trần trả theo", [st.price, st.lead, st.in], [110, "plum", ["plum"]]);
  st = AU.linaBid(st, 10, 999).state;   // 125 → plum cần 140 > 130: bỏ → Lina thắng
  eq("3.4b: không ai trả theo: Lina thắng ở giá của mình", [st.done, st.winner, st.price, st.log.at(-1).act], [true, "lina", 125, "sold"]);
  eq("3.4b: phiên xong không trả giá thêm", AU.linaBid(st, 10, 999).why, "done");
  const fin = AU.finishAuction(AU.defaultAuction(), st, { day: 9, min: 960 }, 300, new Set());
  eq("3.4b: thắng: trừ xu, món vào tủ, ghi ngày", [fin.won, fin.coins, fin.owned.has(lot.code), fin.auction.day, fin.auction.won], [true, 175, true, 9, [lot.code]]);
  eq("3.4b: hôm nay đã đấu", [AU.auctionToday(fin.auction, { day: 9 }), AU.auctionToday(fin.auction, { day: 10 })], [true, false]);
  const ps = AU.linaBid(AU.startAuction(L), 0, 999).state;
  eq("3.4b: Lina bỏ: khách trần cao hơn mua ở giá vừa vượt trần người kia", [ps.done, ps.winner, ps.price], [true, "plum", 110]);
  const pf = AU.finishAuction(AU.defaultAuction(), ps, { day: 9 }, 300, new Set());
  eq("3.4b: thua không mất xu, không thêm món", [pf.won, pf.coins, pf.owned.size, pf.auction.day], [false, 300, 0, 9]);
  eq("3.4b: ván đấu giá: dọn dữ liệu hỏng", [AU.cleanAuction(null), AU.cleanAuction({ day: "4", won: ["a", "a", 3], hazel: 1 })], [{ day: 0, won: [], hazel: false }, { day: 4, won: ["a"], hazel: true }]);
  const sv = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 9, min: 960 }, { place: { where: "auction", x: 300 }, auction: fin.auction }))));
  eq("3.4b: lưu ván trong nhà đấu giá, mở lại giữ chỗ và phiên đã đấu", [sv.place.where, sv.place.x, sv.auction.day, sv.auction.won], ["auction", 300, 9, [lot.code]]);
  eq("3.4b: ván chưa từng đấu giá không có mục auction", "auction" in makeSave({}, [], { day: 1, min: 600 }, {}), false);
}

// ---- phiên 3.5a: Boho Beach ----
{
  const bz = ZONES.find((z) => z.id === "boho");
  eq("3.5a: Boho Beach mở ở cấp 3, đi tới phố bbeach", [bz.place, zoneOpen(bz, 2), zoneOpen(bz, 3)], ["bbeach", false, true]);
  eq("3.5a: ghim bản đồ nằm trong khu Boho", zoneAt(bz.pin[0], bz.pin[1])?.id, "boho");
  const bc = shopStock("bclothes", 9, CATALOG, 3), bs = shopStock("bshoes", 9, CATALOG, 3);
  const all = (st, k) => st.codes.map((c) => CATALOG.find((x) => x.code === c)).filter(Boolean).every((c) => sellsIn(k, c));
  eq("3.5a: hai tiệm luôn style boho, mỗi ngày", [1, 2, 5, 13].map((d) => [shopStock("bclothes", d, CATALOG).style, shopStock("bshoes", d, CATALOG).style]), [1, 2, 5, 13].map(() => ["boho", "boho"]));
  eq("3.5a: Driftwood bán quần áo, Sandy Toes bán giày tất, đủ món theo cấp", [all(bc, "bclothes"), all(bs, "bshoes"), bc.codes.length, bs.codes.length], [true, true, 12, 12]);
  const boho = (st) => st.codes.filter((c) => CATALOG.find((x) => x.code === c).styles.includes("boho")).length;
  eq("3.5a: Driftwood phần lớn đồ boho; Sandy Toes đủ 7 đôi giày boho có trong kho thì bày hết", [boho(bc) >= 10, boho(shopStock("bshoes", 9, CATALOG, 6)) >= 6], [true, true]);
  eq("3.5a: kệ boho khác kệ Velvet Attic cùng ngày", bc.codes.join() === shopStock("vclothes", 9, CATALOG, 3).codes.join(), false);
  const wl = npcById("willow");
  eq("3.5a: Willow ở chòi 11:00 thứ Ba, trên phố Boho, không hiện ở phố chính hay Vintage", [whereIs(wl, { day: 2, min: 660 }), onStreet({ day: 2, min: 660 }).some((o) => o.npc.id === "willow"), onStreet({ day: 2, min: 660 }, "vmarket").some((o) => o.npc.id === "willow"), onStreet({ day: 2, min: 660 }, "bbeach").map((o) => o.npc.id)],
    [{ at: "hut", x: 200, street: "bbeach" }, false, false, ["willow", "coral"]]);   // C3.3: Coral đứng quầy nước ép 9:00–18:00
  eq("C3.3: Coral ở quầy nước ép 9:00–18:00 mọi ngày, sáng sớm đi lướt (không trên phố)", [whereIs(npcById("coral"), { day: 7, min: 540 })?.at, whereIs(npcById("coral"), { day: 2, min: 1079 })?.at, whereIs(npcById("coral"), { day: 2, min: 480 }), whereIs(npcById("coral"), { day: 2, min: 1080 })], ["juice", "juice", null, null]);
  eq("3.5a: Chủ nhật Willow dậy muộn; chiều nằm võng, tối lửa trại, khuya về nhà", [whereIs(wl, { day: 7, min: 660 }), whereIs(wl, { day: 7, min: 780 })?.at, whereIs(wl, { day: 3, min: 1080 })?.at, whereIs(wl, { day: 3, min: 1200 })?.at, whereIs(wl, { day: 3, min: 1340 })], [null, "hut", "hammock", "bonfire", null]);
  eq("3.5a: Willow thích boho, có đủ lời thoại hai thứ tiếng", [wl.likes.includes("boho"), ["intro", "morning", "afternoon", "evening", "love", "like", "meh", "again", "m5", "m10", "beachDay"].every((k) => LINES.willow[k]?.en?.length && LINES.willow[k]?.vi?.length)], [true, true]);
  const wall = []; for (let d = 1; d <= 200; d++) wall.push(...postsOn(d).filter((p) => p.who === "willow"));
  eq("3.5a: bài Willow chụp ở Boho Beach, chỉ hiện từ cấp 3", [wall.length > 30, wall.every((p) => p.street === "bbeach"), feedAt({ day: 30, min: 1439 }, 30, 2).some((p) => p.who === "willow"), feedAt({ day: 30, min: 1439 }, 30, 3).some((p) => p.who === "willow")], [true, true, false, true]);
  eq("3.5a: Willow có trong danh bạ tin nhắn", PEOPLE.includes("willow"), true);
  const sv = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 9, min: 700 }, { place: { where: "bclothes", x: 300 }, shops: { bclothes: shopToday("bclothes", 9, null, CATALOG, 3) } }))));
  eq("3.5a: lưu ván trong Driftwood, mở lại giữ chỗ và kệ", [sv.place.where, sv.place.x, sv.shops.bclothes.codes.length], ["bclothes", 300, 12]);
  const sb = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 9, min: 700 }, { place: { where: "bbeach", x: 1100 } }))));
  eq("3.5a: lưu ván trên phố Boho Beach, mở lại giữ chỗ", [sb.place.where, sb.place.x], ["bbeach", 1100]);
}

// ---- phiên 3.6a: Glass Office ----
{
  const gz = ZONES.find((z) => z.id === "glass");
  eq("3.6a: Glass Office mở ở cấp 4, đi tới phố goffice, ghim nằm trong khu", [gz.place, zoneOpen(gz, 3), zoneOpen(gz, 4), zoneAt(gz.pin[0], gz.pin[1])?.id], ["goffice", false, true, "glass"]);
  const gc = shopStock("gclothes", 9, CATALOG, 4);
  eq("3.6a: The Tailored luôn style office, bán quần áo, đủ món theo cấp", [[1, 2, 5, 13].every((d) => shopStock("gclothes", d, CATALOG).style === "office"), gc.codes.map((c) => CATALOG.find((x) => x.code === c)).every((c) => sellsIn("gclothes", c)), gc.codes.length], [true, true, 14]);
  const au = npcById("audrey");
  // C4.3 (08/12): Fubuki (id audrey) chỉ đi lại ngoài phố khi Lina đã quen (cờ thế giới "fubuki"); trước đó chỉ chờ ở quầy trong Đoạn 2 (cờ "c4meet")
  setWorld({});
  eq("C4.3: chưa quen Fubuki thì sáng thứ Hai không có ở quầy", whereIs(au, { day: 1, min: 500 }), null);
  setWorld({ c4meet: true });
  eq("C4.3: Đoạn 2 Fubuki chờ ở quầy cà phê cả 15:00", whereIs(au, { day: 1, min: 900 }), { at: "kiosk", x: 1100, street: "goffice" });
  setWorld({ fubuki: true });
  eq("3.6a: Audrey sáng thứ Hai ở quầy cà phê Glass Office, không hiện ở phố khác", [whereIs(au, { day: 1, min: 500 }), onStreet({ day: 1, min: 500 }, "goffice").map((o) => o.npc.id), onStreet({ day: 1, min: 500 }).some((o) => o.npc.id === "audrey")],
    [{ at: "kiosk", x: 1100, street: "goffice" }, ["audrey"], false]);
  eq("3.6a: Audrey trưa ở ghế, tối ở đài phun nước; Chủ nhật đọc sách trên ghế", [whereIs(au, { day: 2, min: 750 })?.at, whereIs(au, { day: 3, min: 1100 })?.at, whereIs(au, { day: 7, min: 700 })?.at, whereIs(au, { day: 7, min: 1100 })], ["bench", "fountain", "bench", null]);
  setWorld({});
  eq("3.6a: Audrey thích office, đủ lời thoại hai thứ tiếng, có trong danh bạ", [au.likes.includes("office"), ["intro", "morning", "afternoon", "evening", "love", "like", "meh", "again", "m5", "m10", "beachDay"].every((k) => LINES.audrey[k]?.en?.length && LINES.audrey[k]?.vi?.length), PEOPLE.includes("audrey")], [true, true, true]);
  const aw = []; for (let d = 1; d <= 200; d++) aw.push(...postsOn(d).filter((p) => p.who === "audrey"));
  eq("3.6a: bài Audrey chụp ở Glass Office, chỉ hiện từ cấp 4", [aw.length > 30, aw.every((p) => p.street === "goffice"), feedAt({ day: 30, min: 1439 }, 30, 3).some((p) => p.who === "audrey"), feedAt({ day: 30, min: 1439 }, 30, 4).some((p) => p.who === "audrey")], [true, true, false, true]);
  const sg = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 9, min: 700 }, { place: { where: "gclothes", x: 300 }, shops: { gclothes: shopToday("gclothes", 9, null, CATALOG, 4) } }))));
  eq("3.6a: lưu ván trong The Tailored, mở lại giữ chỗ và kệ", [sg.place.where, sg.place.x, sg.shops.gclothes.codes.length], ["gclothes", 300, 14]);
  const sp = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 9, min: 700 }, { place: { where: "goffice", x: 1200 } }))));
  eq("3.6a: lưu ván trên phố Glass Office, mở lại giữ chỗ", [sp.place.where, sp.place.x], ["goffice", 1200]);
}

// ---- phiên 3.5b: đối thủ khu Sienna + rương ẩn trên bãi ----
{
  const sn = rivalById("sienna"), D0 = defaultDuels();
  eq("3.5b: Sienna là đối thủ khu Boho Beach, mở cấp 3, boho, đòi Cool, đề Concert", [sn.zone, sn.lv, sn.style, sn.stat, sn.theme], ["bbeach", 3, "boho", "cool", "concert"]);
  eq("3.5b: Sienna nối sau Margaret, khung thứ hai của Street Stars", [ALL_RIVALS.map((r) => r.id).slice(5, 7), ZONE_RIVALS.indexOf(sn)], [["margaret", "sienna"], 1]);
  eq("3.5b: bộ đồ Sienna toàn món có trong kho, đủ lời hai thứ tiếng", [Object.entries(sn.look).every(([k, v]) => !v || typeof v !== "object" || !v.id || k === "hair" || CATALOG.some((c) => c.slot === k && c.id === v.id)), ["hi", "win", "lose"].every((k) => DUEL_LINES.sienna[k].en && DUEL_LINES.sienna[k].vi) && !!sn.tag.vi], [true, true]);
  eq("3.5b: Lina cấp 2 chưa đấu được Sienna, cấp 3 thì được", [isRivalOpen(D0, "sienna", 2), isRivalOpen(D0, "sienna", 3), openRivals(D0, 3).map((r) => r.id)], [false, true, ["coco", "margaret", "sienna"]]);
  eq("3.5b: Sienna lên cấp theo ngày, bộ cấp sau mạnh hơn", [2, 3, 4].every((lv) => rivalScore(sn, CATALOG, lv).total > rivalScore(sn, CATALOG, lv - 1).total), true);
  eq("3.5b: hạt giống quà của 5 người cũ và Margaret không đổi", [prizeFor(ALL_RIVALS[0], 6, new Set(), CATALOG), prizeFor(ALL_RIVALS[5], 6, new Set(), CATALOG)], [prizeFor(RIVALS[0], 6, new Set(), CATALOG), prizeFor(ZONE_RIVALS[0], 6, new Set(), CATALOG)]);
  const own = new Set(CATALOG.filter((c) => c.starter).map((c) => c.code));
  const s1 = finishDuel(D0, "sienna", { day: 20, min: 700 }, LKD({}), CATALOG, 0, own, 2);
  eq("3.5b: Lina cấp 2 đấu Sienna bị chặn", [s1.ok, s1.why], [false, "locked"]);

  // rương
  const xs = []; for (let d = 1; d <= 300; d++) xs.push(CH.chestX(d));
  eq("3.5b: chỗ vùi rương luôn nằm trên bãi, cố định theo ngày, đổi theo ngày", [xs.every((x) => x >= CH.CHEST_X0 && x <= CH.CHEST_X1), CH.chestX(17) === CH.chestX(17), new Set(xs).size > 150], [true, true, true]);
  eq("3.5b: chỗ vùi trải khắp bãi (có ngày ở đầu, có ngày ở cuối)", [xs.some((x) => x < 400), xs.some((x) => x > 1000)], [true, true]);
  eq("3.5b: chạm trúng chỗ vùi (lệch ≤ 18), chạm xa thì không", [CH.hitsChest(CH.chestX(5) + 18, 5), CH.hitsChest(CH.chestX(5) - 18, 5), CH.hitsChest(CH.chestX(5) + 19, 5)], [true, true, false]);
  const kinds = {}; for (let d = 1; d <= 400; d++) { const l = CH.chestLoot(d, new Set(), CATALOG); kinds[l.kind === "item" ? l.rarity : "coins"] = (kinds[l.kind === "item" ? l.rarity : "coins"] || 0) + 1; }
  eq("3.5b: 400 ngày ra đủ 4 loại quà, xu nhiều nhất, rất hiếm ít nhất", [Object.keys(kinds).sort(), kinds.coins > kinds.common && kinds.common > kinds.rare && kinds.rare > kinds.super], [["coins", "common", "rare", "super"], true]);
  let okItems = true, okCoins = true;
  for (let d = 1; d <= 400; d++) { const l = CH.chestLoot(d, own, CATALOG); if (l.kind === "item") { const c = CATALOG.find((x) => x.code === l.code); if (!c || !c.styles.includes("boho") || limitedC(c) || c.slot === "hair" || own.has(l.code) || c.rarity !== l.rarity) okItems = false; } else if (!(l.n >= 40 && l.n <= 120 && l.n % 10 === 0)) okCoins = false; }
  eq("3.5b: món trong rương là đồ boho chưa có, không giới hạn, không tóc; xu 40–120 bội 10", [okItems, okCoins], [true, true]);
  const allBoho = new Set(CATALOG.filter((c) => c.styles.includes("boho")).map((c) => c.code));
  eq("3.5b: có đủ đồ boho rồi thì rương bù xu", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every((d) => CH.chestLoot(d, allBoho, CATALOG).kind === "coins"), true);
  const c0 = CH.defaultChest();
  const g1 = CH.digChest(c0, 18, 2, 100, own, CATALOG);
  eq("3.5b: cấp 2 chưa đào được rương", [g1.ok, g1.why], [false, "locked"]);
  const g2 = CH.digChest(c0, 20, 3, 100, own, CATALOG), l20 = CH.chestLoot(20, own, CATALOG);
  eq("3.5b: cấp 3 đào được, ghi ngày, cộng đúng quà", [g2.ok, g2.chest.day, g2.coins, g2.owned.size], [true, 20, 100 + (l20.kind === "coins" ? l20.n : 0), own.size + (l20.kind === "item" ? 1 : 0)]);
  const g3 = CH.digChest(g2.chest, 20, 3, g2.coins, g2.owned, CATALOG);
  eq("3.5b: mỗi ngày chỉ đào một lần; hôm sau đào lại được", [g3.ok, g3.why, CH.digChest(g2.chest, 21, 3, 0, own, CATALOG).ok], [false, "dug", true]);
  eq("3.5b: đào xong không sửa ván cũ (đồ đã có giữ nguyên)", own.has(l20.code || "x"), false);
  const sc = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 20, min: 700 }, { place: { where: "bbeach", x: 500 }, chest: g2.chest }))));
  const sn0 = makeSave({}, [], { day: 2, min: 700 }, {});
  eq("3.5b: ván lưu giữ ngày đã đào; ván chưa đào không có chest", [sc.chest, "chest" in sn0], [{ day: 20 }, false]);
}

// ---- phiên 3.6b: đối thủ khu Celeste + hộp quà nhãn hàng ----
{
  const ce = rivalById("celeste"), D0 = defaultDuels();
  eq("3.6b: Celeste là đối thủ khu Glass Office, mở cấp 4, street, đòi Cool, đề Du lịch", [ce.zone, ce.lv, ce.style, ce.stat, ce.theme], ["goffice", 4, "street", "cool", "travel"]);
  eq("3.6b: Celeste nối sau Sienna, khung thứ ba của Street Stars", [ALL_RIVALS.map((r) => r.id).slice(5, 8), ZONE_RIVALS.indexOf(ce)], [["margaret", "sienna", "celeste"], 2]);
  eq("3.6b: không đối thủ nào khác cùng style hoặc cùng đề với Celeste", ALL_RIVALS.filter((r) => r !== ce && (r.style === ce.style || r.theme === ce.theme)).map((r) => r.id), []);
  eq("3.6b: bộ đồ Celeste toàn món có trong kho, đủ lời hai thứ tiếng", [Object.entries(ce.look).every(([k, v]) => !v || typeof v !== "object" || !v.id || k === "hair" || CATALOG.some((c) => c.slot === k && c.id === v.id)), ["hi", "win", "lose"].every((k) => DUEL_LINES.celeste[k].en && DUEL_LINES.celeste[k].vi) && !!ce.tag.vi], [true, true]);
  eq("3.6b: Lina cấp 3 chưa đấu được Celeste, cấp 4 thì được", [isRivalOpen(D0, "celeste", 3), isRivalOpen(D0, "celeste", 4), openRivals(D0, 4).map((r) => r.id)], [false, true, ["coco", "margaret", "sienna", "celeste"]]);
  eq("3.6b: Celeste lên cấp theo ngày, bộ cấp sau mạnh hơn", [2, 3, 4].every((lv) => rivalScore(ce, CATALOG, lv).total > rivalScore(ce, CATALOG, lv - 1).total), true);
  eq("3.6b: hạt giống quà của Margaret, Sienna không đổi", [prizeFor(ALL_RIVALS[5], 6, new Set(), CATALOG), prizeFor(ALL_RIVALS[6], 6, new Set(), CATALOG)], [prizeFor(ZONE_RIVALS[0], 6, new Set(), CATALOG), prizeFor(ZONE_RIVALS[1], 6, new Set(), CATALOG)]);

  // nhãn hàng
  const own = new Set(CATALOG.filter((c) => c.starter).map((c) => c.code)), B0 = NH.defaultBrand();
  eq("3.6b: nhãn nào cũng có đồ thường và hiếm của style mình (không giới hạn)", NH.BRANDS.every((b) => ["common", "rare"].every((r) => CATALOG.some((c) => c.rarity === r && c.slot !== "hair" && c.styles.includes(b.style) && !limitedC(c)))), true);
  eq("3.6b: lời nhờ chỉ tới khi cấp 4 và đã có số Audrey", [NH.askDue(B0, 10, 3, true), NH.askDue(B0, 10, 4, false), NH.askDue(B0, 10, 4, true)], [false, false, true]);
  const a1 = NH.newAsk(B0, 10);
  eq("3.6b: lời nhờ mới cách 3 ngày, còn hạn hôm nhận và hôm sau", [NH.askDue(a1, 12, 4, true), NH.askDue(a1, 13, 4, true), NH.askOpen(a1, 10), NH.askOpen(a1, 11), NH.askOpen(a1, 12)], [false, true, true, true, false]);
  let noRepeat = true; for (let d = 1; d < 300; d++) { const x = NH.newAsk(NH.newAsk(B0, d), d + 3); if (x.ask.b === NH.newAsk(B0, d).ask.b) noRepeat = false; }
  eq("3.6b: hai lời nhờ liền nhau không cùng nhãn; 60 lời nhờ có đủ 5 nhãn", [noRepeat, new Set(Array.from({ length: 60 }, (_, i) => NH.brandFor(i + 1))).size], [true, 5]);
  eq("C4.3 p3: nhánh C bỏ Maison Pearl: 200 lời nhờ không có Pearl, vẫn đủ 4 nhãn kia", (() => { const b = new Set(Array.from({ length: 200 }, (_, i) => NH.brandFor(i + 1, -1, [NH.PEARL]))); return [b.has(NH.PEARL), b.size]; })(), [false, 4]);
  const st = NH.BRANDS[a1.ask.b].style, two = CATALOG.filter((c) => c.slot !== "hair" && c.styles.includes(st)).reduce((o, c) => (o.some((x) => x.slot === c.slot) || o.length >= 2 ? o : [...o, c]), []);
  const one = two.slice(0, 1), other = CATALOG.filter((c) => c.slot !== "hair" && !c.styles.includes(st)).slice(0, 4);
  eq("3.6b: đăng bài mặc 1 món style nhãn thì chưa đạt", NH.afterPost(a1, 10, [...one, ...other]).ok, false);
  const p1 = NH.afterPost(a1, 11, [...two, ...other]);
  eq("3.6b: mặc 2 món style nhãn thì đạt, hộp có sáng hôm sau", [p1.ok, p1.s.ask.done, p1.s.box, NH.boxReady(p1.s, 11), NH.boxReady(p1.s, 12)], [true, 11, { b: a1.ask.b, day: 12 }, false, true]);
  eq("3.6b: đăng quá hạn (ngày thứ ba) thì không đạt; đạt rồi đăng lại không ra hộp thứ hai", [NH.afterPost(a1, 12, two).ok, NH.afterPost(p1.s, 11, two).ok], [false, false]);
  eq("3.6b: còn hộp chưa mở thì không có lời nhờ mới", NH.askDue(p1.s, 20, 4, true), false);
  const o0 = NH.openBox(p1.s, 11, 100, own, CATALOG), o1 = NH.openBox(p1.s, 12, 100, own, CATALOG), l1 = NH.boxLoot(p1.s.box, own, CATALOG);
  eq("3.6b: hộp chưa tới thì chưa mở được; tới thì mở, cộng đúng quà, đếm số hộp", [o0.ok, o0.why, o1.ok, o1.s.box, o1.s.n, o1.coins, o1.owned.size], [false, "early", true, null, 1, 100 + (l1.kind === "coins" ? l1.n : 0), own.size + (l1.kind === "item" ? 1 : 0)]);
  eq("3.6b: mở hộp không sửa ván cũ; mở xong lời nhờ mới tới được", [own.has(l1.code || "x"), NH.askDue(o1.s, 13, 4, true)], [false, true]);
  let okLoot = true; const kinds = {};
  for (let d = 1; d <= 300; d++) for (let b = 0; b < NH.BRANDS.length; b++) { const l = NH.boxLoot({ b, day: d }, own, CATALOG); if (l.kind === "item") { kinds[l.rarity] = (kinds[l.rarity] || 0) + 1; const c = CATALOG.find((x) => x.code === l.code); if (!c || !c.styles.includes(NH.BRANDS[b].style) || limitedC(c) || c.slot === "hair" || own.has(l.code) || c.rarity !== l.rarity) okLoot = false; } else okLoot = false; }
  eq("3.6b: quà là đồ style của nhãn, chưa có, không giới hạn, không tóc; hiếm hơn thì ít hơn", [okLoot, kinds.common > kinds.super, kinds.rare > kinds.super, kinds.super > 0], [true, true, true, true]);
  const allSt = new Set(CATALOG.filter((c) => c.styles.includes(st)).map((c) => c.code));
  eq("3.6b: có đủ mọi đồ style đó rồi thì hộp bù xu", NH.boxLoot(p1.s.box, allSt, CATALOG), { kind: "coins", n: NH.BOX_FALLBACK });
  const sv = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 12, min: 700 }, { brand: p1.s })))), s0 = makeSave({}, [], { day: 2, min: 700 }, {});
  eq("3.6b: ván lưu giữ lời nhờ và hộp; ván chưa có lời nhờ không có brand", [sv.brand, "brand" in s0, readSave({ ...s0, brand: { ask: { b: 99, day: 3 }, box: { b: -1, day: 4 }, n: "x" } }).brand], [p1.s, false, undefined]);
  eq("3.6b: tin nhắn nhãn hàng của Audrey lưu được, mỗi lần nhờ một tin riêng", cleanInbox([{ from: "audrey", day: 10, min: 480, k: "bAsk", n: 2 }, { from: "audrey", day: 13, min: 480, k: "bAsk", n: 2 }]).length, 2);
  eq("3.6b: chạm tủ gửi đồ trúng tủ (trước sảnh), chạm cửa kính vẫn là sảnh", [Object.entries(GO_SPOTS).find(([, s]) => 1275 >= s.x0 && 1275 <= s.x1 && 130 >= s.y0)[0], Object.entries(GO_SPOTS).find(([, s]) => 1196 >= s.x0 && 1196 <= s.x1 && 130 >= s.y0)[0]], ["locker", "lobby"]);
}

// ---- phiên 3.7a: Neon Y2K ----
{
  const nz = ZONES.find((z) => z.id === "neon"), cz = ZONES.find((z) => z.id === "curl");
  eq("3.7a: Neon Y2K mở ở cấp 5, đi tới phố neon, ghim nằm trong khu; chấm Lumi Curl vẫn là lối tắt", [nz.place, zoneOpen(nz, 4), zoneOpen(nz, 5), zoneAt(nz.pin[0], nz.pin[1])?.id, cz.place], ["neon", false, true, "neon", "salon"]);
  const nc = shopStock("nclothes", 9, CATALOG, 4);
  eq("3.7a: Pixel Pop luôn style y2k, bán quần áo, đủ món theo cấp", [[1, 2, 5, 13].every((d) => shopStock("nclothes", d, CATALOG).style === "y2k"), nc.codes.map((c) => CATALOG.find((x) => x.code === c)).every((c) => sellsIn("nclothes", c)), nc.codes.length], [true, true, 14]);
  const rx = npcById("roxy");
  eq("3.7a: Roxy chiều thứ Hai ở buồng chụp ảnh Neon Y2K, không hiện ở phố khác", [whereIs(rx, { day: 1, min: 960 }), onStreet({ day: 1, min: 960 }, "neon").map((o) => o.npc.id), onStreet({ day: 1, min: 960 }).some((o) => o.npc.id === "roxy")],
    [{ at: "booth", x: 984, street: "neon" }, ["roxy"], false]);
  eq("3.7a: Roxy chạng vạng ở xe đồ ăn, tối ở sân khấu; buổi sáng không ra phố; cuối tuần ở sân khấu tới nửa đêm", [whereIs(rx, { day: 2, min: 1140 })?.at, whereIs(rx, { day: 3, min: 1300 })?.at, whereIs(rx, { day: 3, min: 600 }), whereIs(rx, { day: 6, min: 1420 })?.at], ["truck", "stage", null, "stage"]);
  eq("3.7a: Roxy thích y2k, đủ lời thoại hai thứ tiếng, có trong danh bạ", [rx.likes.includes("y2k"), ["intro", "morning", "afternoon", "evening", "love", "like", "meh", "again", "m5", "m10", "beachDay"].every((k) => LINES.roxy[k]?.en?.length && LINES.roxy[k]?.vi?.length), PEOPLE.includes("roxy")], [true, true, true]);
  const rw = []; for (let d = 1; d <= 200; d++) rw.push(...postsOn(d).filter((p) => p.who === "roxy"));
  eq("3.7a: bài Roxy chụp ở Neon Y2K, chỉ hiện từ cấp 5", [rw.length > 30, rw.every((p) => p.street === "neon"), feedAt({ day: 30, min: 1439 }, 30, 4).some((p) => p.who === "roxy"), feedAt({ day: 30, min: 1439 }, 30, 5).some((p) => p.who === "roxy")], [true, true, false, true]);
  const sn = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 9, min: 700 }, { place: { where: "nclothes", x: 300 }, shops: { nclothes: shopToday("nclothes", 9, null, CATALOG, 4) } }))));
  eq("3.7a: lưu ván trong Pixel Pop, mở lại giữ chỗ và kệ", [sn.place.where, sn.place.x, sn.shops.nclothes.codes.length], ["nclothes", 300, 14]);
  const sy = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 9, min: 1300 }, { place: { where: "neon", x: 1200 } }))));
  eq("3.7a: lưu ván trên phố Neon Y2K, mở lại giữ chỗ", [sy.place.where, sy.place.x], ["neon", 1200]);
  const hit = (x, y) => Object.entries(NY_SPOTS).find(([, s]) => x >= s.x0 && x <= s.x1 && y >= s.y0)?.[0];
  eq("3.7a: chạm toà Lumi Curl vào salon, cửa Pixel Pop vào tiệm, sân khấu, xe đồ ăn", [hit(CURL_DOOR, 120), hit(POP_DOOR, 120), hit(1156, 130), hit(1360, 100), hit(20, 140)], ["salon", "nclothes", "stage", "truck", "nmap"]);
}

// ---- phiên 3.7b: đối thủ khu Nova + đêm diễn ở sân khấu Neon Y2K ----
{
  const nv = rivalById("nova"), D0 = defaultDuels();
  eq("3.7b: Nova là đối thủ khu Neon Y2K, mở cấp 5, sporty, đòi Sweet, đề Thể thao, khung thứ tư", [nv.zone, nv.lv, nv.style, nv.stat, nv.theme, ZONE_RIVALS.indexOf(nv), ZONE_RIVALS.length <= ZONE_SLOTS], ["neon", 5, "sporty", "sweet", "sports", 3, true]);
  eq("3.7b: không đối thủ nào khác cùng style hoặc cùng đề với Nova", ALL_RIVALS.filter((r) => r !== nv && (r.style === nv.style || r.theme === nv.theme)).map((r) => r.id), []);
  eq("3.7b: bộ đồ Nova toàn món có trong kho, đủ lời hai thứ tiếng", [Object.entries(nv.look).every(([k, v]) => !v || typeof v !== "object" || !v.id || k === "hair" || CATALOG.some((c) => c.slot === k && c.id === v.id)), ["hi", "win", "lose"].every((k) => DUEL_LINES.nova[k].en && DUEL_LINES.nova[k].vi)], [true, true]);
  eq("3.7b: Lina cấp 4 chưa đấu được Nova, cấp 5 thì được", [isRivalOpen(D0, "nova", 4), isRivalOpen(D0, "nova", 5)], [false, true]);
  eq("3.7b: hạt giống quà của Margaret, Sienna, Celeste không đổi", [5, 6, 7].map((i) => prizeFor(ALL_RIVALS[i], 6, new Set(), CATALOG)), [0, 1, 2].map((i) => prizeFor(ZONE_RIVALS[i], 6, new Set(), CATALOG)));
  // đêm diễn
  const days = Array.from({ length: 70 }, (_, i) => i + 1), shows = days.filter(DD.isShowDay);
  eq("3.7b: đêm diễn thứ Tư, thứ Sáu, thứ Bảy (3 đêm mỗi tuần)", [shows.length, shows.every((d) => [2, 4, 5].includes(dateOf(d).weekday))], [30, true]);
  eq("3.7b: chủ đề cố định theo ngày, thuộc danh sách, hai đêm liền nhau không trùng, ngày thường không có", [shows.every((d) => DD.SHOW_THEMES.includes(DD.showTheme(d)) && DD.showTheme(d) === DD.showTheme(d)), shows.every((d, i) => i === 0 || DD.showTheme(d) !== DD.showTheme(shows[i - 1])), days.filter((d) => !DD.isShowDay(d)).every((d) => DD.showTheme(d) === null), new Set(shows.map(DD.showTheme)).size], [true, true, true, 4]);
  eq("3.7b: đêm diễn tới tính từ ngày thường", [DD.isShowDay(DD.nextShow(1)), DD.nextShow(shows[0]) === shows[0]], [true, true]);
  const d = shows[0], th = DD.showTheme(d), pool = CATALOG.filter((c) => c.slot !== "hair" && (c.themes || []).includes(th) && !(c.styles || []).some((x) => x === "fantasy" || x === "seasonal"));
  const bySlot = {}; for (const c of pool) if (!bySlot[c.slot]) bySlot[c.slot] = c;
  const two = Object.values(bySlot).slice(0, 2), look2 = Object.fromEntries(two.map((c) => [c.slot, { id: c.id }])), look1 = Object.fromEntries(two.slice(0, 1).map((c) => [c.slot, { id: c.id }]));
  eq("3.7b: đếm món hợp chủ đề, không tính tóc", [DD.matchCount(look2, th, CATALOG), DD.matchCount({ ...look2, hair: { id: "long" } }, th, CATALOG), DD.matchCount(look1, th, CATALOG)], [2, 2, 1]);
  const N0 = DD.defaultNight(), own = new Set(), R = (n, day, min, lv, lk) => DD.perform(n, day, min, lv, lk, 100, own, CATALOG);
  const ok = R(N0, d, 21 * 60, 5, look2);
  eq("3.7b: đủ món, đúng giờ, cấp 5 thì diễn được, nhận 1 món giới hạn chưa có, ghi đêm diễn", [ok.ok, ok.night.day, ok.prize.kind, ok.owned.has(ok.prize.code), CATALOG.some((c) => c.code === ok.prize.code && c.slot !== "hair" && ((c.styles || []).some((x) => x === "fantasy" || x === "seasonal") || (c.themes || []).includes("halloween")))], [true, d, "item", true, true]);
  eq("3.7b: lý do không diễn được", [R(N0, d, 21 * 60, 4, look2).why, R(N0, d + ([2, 4, 5].includes(dateOf(d + 1).weekday) ? 2 : 1), 21 * 60, 5, look2).why, R(N0, d, 19 * 60 + 59, 5, look2).why, R(N0, d, 23 * 60, 5, look2).why, R(ok.night, d, 21 * 60, 5, look2).why, R(N0, d, 21 * 60, 5, look1).why], ["lv", "noShow", "early", "late", "done", "few"]);
  eq("3.7b: diễn không sửa đồ đã có cũ; quà cố định theo ngày", [own.size, DD.showPrize(d, th, own, CATALOG).code === ok.prize.code], [0, true]);
  const allLim = new Set(CATALOG.filter((c) => c.slot !== "hair").map((c) => c.code)), rc = DD.perform(N0, d, 21 * 60, 5, look2, 100, allLim, CATALOG);
  eq("3.7b: có hết đồ giới hạn thì bù xu", [rc.prize, rc.coins], [{ kind: "coins", n: DD.SHOW_FALLBACK }, 100 + DD.SHOW_FALLBACK]);
  const sv = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: d, min: 1300 }, { night: ok.night })))), s0 = makeSave({}, [], { day: 2, min: 700 }, {});
  eq("3.7b: ván lưu giữ đêm diễn; ván chưa diễn không có night", [sv.night, "night" in s0, readSave({ ...s0, night: { day: "x" } }).night], [{ day: d }, false, undefined]);
  eq("3.7b: tin Roxy báo đêm diễn lưu được", cleanInbox([{ from: "roxy", day: d, min: 480, k: "nShow", n: 1 }]).map((m) => m.k), ["nShow"]);
}

// ---- phiên 3.8: Fashion Week mỗi Chủ nhật, 3 vòng (Clair chốt 07/12) ----
{
  const pool = FW.fwPool(CATALOG), sc = (r) => FW.fwScore(r, CATALOG).total;
  eq("3.8: 5 người mạnh nhất, xếp từ yếu tới mạnh, không ai ngoài nhóm mạnh hơn người yếu nhất nhóm", [pool.length, pool.every((r, i) => i === 0 || sc(r) >= sc(pool[i - 1])), ALL_RIVALS.filter((r) => !pool.includes(r)).every((r) => sc(r) <= sc(pool[0]))], [5, true, true]);
  const wk = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((w) => FW.weekRivals(w, CATALOG));
  eq("3.8: mỗi tuần 3 người khác nhau trong nhóm 5, yếu trước mạnh sau; tuần liền nhau khác nhau; 10 tuần thì lặp lại", [wk.every((l) => l.length === 3 && new Set(l).size === 3 && l.every((r) => pool.includes(r)) && pool.indexOf(l[0]) < pool.indexOf(l[1]) && pool.indexOf(l[1]) < pool.indexOf(l[2])), wk.every((l, i) => i === 0 || l.map((r) => r.id).join() !== wk[i - 1].map((r) => r.id).join()), wk[10].map((r) => r.id).join() === wk[0].map((r) => r.id).join(), new Set(wk.slice(0, 10).map((l) => l.map((r) => r.id).join())).size], [true, true, true, 10]);
  eq("3.8: Fashion Week vào Chủ nhật (ngày 7, 14…), tuần 1 = ngày 1–7", [[1, 6, 7, 8, 13, 14].filter(FW.isFwDay), FW.weekOf(1), FW.weekOf(7), FW.weekOf(8), FW.nextFwDay(8), FW.nextFwDay(14)], [[7, 14], 1, 1, 2, 14, 14]);
  const F0 = FW.defaultFw(), sun = 14, T = (min, day = sun) => ({ day, min }), why = (f, t, lv = 6) => FW.fwStatus(f, t, lv, CATALOG).why;
  eq("3.8: lý do chưa đấu được", [why(F0, T(13 * 60), 5), why(F0, T(13 * 60, 13)), why(F0, T(11 * 60 + 59)), why(F0, T(22 * 60)), why(F0, T(12 * 60))], ["lv", "notSunday", "early", "late", null]);
  // bộ đồ thắng được một đối thủ: bộ của họ + đổi một món cho điểm cao hơn
  const beat = (r) => { const base = FW.fwScore(r, CATALOG).total, lk = rivalLook(r, FW.FW_RIVAL_LV, CATALOG);
    for (const c of CATALOG) { if (c.slot === "hair") continue; const l = { ...lk, [c.slot]: { id: c.id } }; if (judgeLook(l, r.theme, CATALOG, r.stat).total > base) return l; } return null; };
  const rv = FW.weekRivals(2, CATALOG), looks = rv.map(beat);
  eq("3.8: tìm được bộ đồ thắng từng đối thủ (Fashion Week thắng được)", looks.every(Boolean), true);
  let f = F0, coins = 0, res = [];
  for (let i = 0; i < 3; i++) { const r = FW.finishRound(f, T(13 * 60 + i * 30), looks[i], CATALOG, coins, 6); res.push(r); f = r.fw; coins = r.coins; }
  eq("3.8: thắng liền 3 vòng trong một Chủ nhật: đúng đối thủ từng vòng, vòng 3 là chung kết, Lina vô địch", [res.map((r) => [r.ok, r.result, r.round, r.rival.id, r.final]), f.won, f.titles, f.champs[2], coins], [rv.map((x, i) => [true, "win", i, x.id, i === 2]), 3, 1, FW.LINA, FW.ROUND_COINS.reduce((a, b) => a + b, 0)]);
  eq("3.8: thắng hết thì hôm đó không đấu thêm; quán quân tuần 2 là Lina", [why(f, T(15 * 60)), FW.finishRound(f, T(15 * 60), looks[0], CATALOG, 0, 6).why, FW.champOf(f, 2, T(15 * 60), CATALOG)], ["won", "won", FW.LINA]);
  const p0 = FW.collectPrize(f, T(20 * 60), 0), p1 = FW.collectPrize(f, T(8 * 60, 15), 0), p2 = FW.collectPrize(p1.fw, T(9 * 60, 16), 0), p3 = FW.collectPrize(f, T(8 * 60, 18), 0);
  eq("3.8: tiền giải nhận một lần, từ sáng hôm sau Chủ nhật (lỡ thứ Hai thì hôm sau vẫn nhận)", [p0.pay, p1.pay, p1.coins, p1.fw.paid, p2.pay, p3.pay], [false, true, FW.PRIZE_COINS, 2, false, true]);
  eq("3.8: suốt tuần sau áp phích, tạp chí đưa tin Lina tuần 2", [FW.shownChamp(f, T(8 * 60, 15), CATALOG), FW.shownChamp(f, T(13 * 60, 21), CATALOG)], [{ week: 2, id: FW.LINA }, { week: 2, id: FW.LINA }]);
  // thua ở vòng 2
  const r1 = FW.finishRound(F0, T(13 * 60), looks[0], CATALOG, 0, 6), r2a = FW.finishRound(r1.fw, T(14 * 60), {}, CATALOG, r1.coins, 6);
  // 12/12 (Clair): mỗi Chủ nhật được đấu lại vòng thua, thua lần thứ 3 mới dừng
  const r2b = FW.finishRound(r2a.fw, T(14 * 60 + 10), {}, CATALOG, r1.coins, 6), r2 = FW.finishRound(r2b.fw, T(14 * 60 + 20), {}, CATALOG, r1.coins, 6);
  eq("3.8: thua lần 1, 2 vẫn đấu lại đúng vòng 2, chưa có quán quân", [r2a.left, r2a.fw.lost, FW.fwStatus(r2a.fw, T(14 * 60 + 5), 6, CATALOG).round, r2b.left, FW.champOf(r2b.fw, 2, T(15 * 60), CATALOG)], [2, "", 1, 1, null]);
  eq("3.8: thua lần 3 ở vòng 2 thì người thắng vòng đó là quán quân, Lina dừng tuần này", [r2.result, r2.fw.lost, FW.champOf(r2.fw, 2, T(14 * 60), CATALOG), why(r2.fw, T(15 * 60)), FW.collectPrize(r2.fw, T(8 * 60, 15), 0).pay], ["lose", rv[1].id, rv[1].id, "out", false]);
  eq("3.8: bỏ dở (thắng 1 vòng rồi thôi) thì tới 22h người mạnh nhất còn lại thắng", [FW.champOf(r1.fw, 2, T(21 * 60), CATALOG), FW.champOf(r1.fw, 2, T(22 * 60), CATALOG)], [null, rv[2].id]);
  eq("3.8: không đi thi thì người mạnh nhất trong 3 người thắng; Chủ nhật trước 22h vẫn đưa tin tuần trước", [FW.champOf(F0, 1, T(8 * 60, 8), CATALOG), FW.shownChamp(F0, T(13 * 60, 14), CATALOG), FW.shownChamp(F0, T(13 * 60, 7), CATALOG)], [FW.weekRivals(1, CATALOG)[2].id, { week: 1, id: FW.weekRivals(1, CATALOG)[2].id }, null]);
  eq("3.8: sang tuần mới thì đấu lại từ vòng 1", [FW.fwStatus(f, T(13 * 60, 21), 6, CATALOG).round, FW.fwStatus(r2.fw, T(13 * 60, 21), 6, CATALOG).round], [0, 0]);
  const sv = readSave(JSON.parse(JSON.stringify(makeSave({}, [], { day: 15, min: 600 }, { fw: p1.fw })))), s0 = makeSave({}, [], { day: 2, min: 700 }, {});
  eq("3.8: ván lưu giữ Fashion Week; ván chưa đấu không có fw; dữ liệu hỏng thì bỏ", [sv.fw, "fw" in s0, readSave({ ...s0, fw: { week: "x", lost: "nobody", champs: { 3: "ghost" } } }).fw], [p1.fw, false, undefined]);
  eq("3.8: bản đồ có Fashion Week ở cấp 6, đi tới quảng trường fweek", [ZONES.find((z) => z.id === "week").lv, ZONES.find((z) => z.id === "week").place, ZONE_LEVEL.week], [6, "fweek", 6]);
}

const real = { pass, fail };
// ---- ca cố ý sai: phải trượt ----
const caught = !eq("(cố ý sai) 60 giây thật = 2 giờ game", r(advance({ day: 1, min: 0 }, 250)), { day: 1, min: 0.5 });
console.log(`\n${real.pass} ca đúng, ${real.fail} ca sai. Ca cố ý sai ${caught ? "bị bắt đúng" : "KHÔNG bị bắt: máy kiểm hỏng"}.`);
process.exit(real.fail || !caught ? 1 : 0);
