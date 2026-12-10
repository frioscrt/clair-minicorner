// Kiểm bằng máy thành tựu + danh hiệu (song/thanh-tuu.js): node games/fashionista/song/kiem-thanh-tuu.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as T from "./thanh-tuu.js";
import { CATALOG } from "../kho.js";
import { SETS } from "../do/set/index.js";
import { readSave, makeSave } from "./luu.js";
import { defaultSew } from "./may.js";
import { CARDS } from "./doi-thuong.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const by = (code) => CATALOG.find((c) => c.code === code);
const setOf = (id) => { const s = SETS.find((x) => x.id === id); return Object.entries(s.mod).flatMap(([slot, it]) => Object.keys(it).map((k) => `${slot}/${k}`)); };
const G0 = () => ({ owned: [], coins: 0, social: { followers: 0, posts: [] }, duels: { wins: {} }, fw: {}, jobs: { best: {} }, house: {}, home: { own: [] }, sew: defaultSew(), auction: { won: [] }, friends: {}, story: { g: {} }, work: { jobs: {} }, capsule: {}, gacha: {}, day: 5 });

// ---- danh sách ----
eq("42 thành tựu (bỏ Một màu, thêm 2 bản song song + Thợ nhuộm), id không trùng", [T.ACHS.length, new Set(T.ACHS.map((a) => a.id)).size], [42, 42]);
eq("6 nhóm (5 + ẩn), ẩn có 5 cái", [T.GROUPS.length, T.HIDDEN.length], [6, 5]);
eq("11 danh hiệu, giữ tiếng Anh", T.ACHS.filter((a) => a.title).map((a) => a.title), ["Closet Queen", "Four Seasons", "Lucky Star", "Runway Queen", "Fashion Week Star", "Innex Icon", "Green Thumb", "Coffee Addict", "Best Friend", "Port Lumi's Own", "Port Lumi Pro"]);
eq("4 món kỷ niệm (Q2: 3–4 món nội thất riêng)", Object.keys(T.KEEPS).length, 4);
eq("bậc có danh hiệu luôn là vàng", T.ACHS.filter((a) => a.title).every((a) => T.medsOf(a).at(-1) === "g"), true);
eq("mốc tăng dần", T.ACHS.every((a) => a.at.every((x, i) => !i || x > a.at[i - 1])), true);
eq("thưởng mỗi bậc (Q2)", T.MED, { b: { coins: 50, fans: 20 }, s: { coins: 150, fans: 60 }, g: { coins: 400, fans: 150 } });
eq("10 món quán quanh năm", T.CAFE_TRY.length, 10);

// ---- ván mới: chưa đạt gì ----
let a = T.defaultAch(), r = T.reach(a, G0());
eq("ván mới: chưa đạt cái nào", r.fresh.length, 0);

// ---- đọc từ ván cũ (Q4) ----
const G1 = { ...G0(), owned: CATALOG.slice(0, 160).map((c) => c.code), coins: 12000, social: { followers: 1500, posts: [{ day: 1 }, { day: 2 }] },
  duels: { wins: { coco: 2, mei: 1 } }, house: { bought: 3 }, story: { g: { ch6: 9, ["dt_" + CARDS[0].id]: 4 } }, work: { jobs: { cafe: { n: 12, served: 999 } } },
  friends: { mira: { pts: 1000, got8: true }, kai: { pts: 520 } } };
r = T.reach(T.seedAch(G1), G1);
const got = (id) => r.a.got[id] || 0;
eq("ván cũ: 160 món → Closet bậc 2", got("closet"), 2);
eq("ván cũ: 3 trận thắng → bậc 1", got("wins"), 1);
eq("ván cũ: nhà, 12.000 xu, Chapter 6", [got("house"), got("rich"), got("ch6")], [1, 1, 1]);
eq("ván cũ: 10 tim với Mira → 3 tim + Best Friend + quà 8 tim", [got("heart3"), got("heart10"), got("gift8")], [1, 1, 1]);
eq("ván cũ: 12 ca cà phê (cấp tối đa) → ca đầu, 10 ca, cấp cao nhất một tiệm", [got("shift1"), got("shifts"), got("jobTop"), got("jobAll")], [1, 1, 1, 0]);
eq("ván cũ: cái chưa từng đếm thì từ 0 (hoa, quà đúng gu, ca trọn sao)", [got("flowers"), got("loveGift"), got("perfect")], [0, 0, 0]);
eq("ván cũ: 1.500 follower → Innex bậc 1", got("fans"), 1);
eq("ván cũ: 2 bài còn giữ được đếm", r.a.c.posts, 2);

// ---- bậc không tụt ----
const G2 = { ...G1, coins: 0 };
let r2 = T.reach(r.a, G2);
eq("tiêu hết xu: thành tựu 10.000 xu vẫn giữ", [r2.a.got.rich, r2.fresh.length], [1, 0]);

// ---- nhận thưởng ----
let c = T.claim(r.a, "closet", G1);
eq("nhận bậc 1 trước (đồng 50 xu + 20 follower)", [c.ok, c.tier, c.med, c.coins, c.fans], [true, 1, "b", 50, 20]);
c = T.claim(c.a, "closet", G1);
eq("rồi bậc 2 (bạc 150 + 60)", [c.tier, c.med, c.coins, c.fans], [2, "s", 150, 60]);
eq("hết bậc đã đạt thì không nhận nữa", T.claim(c.a, "closet", G1).ok, false);
eq("chưa đạt thì không nhận", T.claim(c.a, "flowers", G1).ok, false);
c = T.claim(c.a, "heart10", G1);
eq("Best Friend: vàng + món hiếm + danh hiệu", [c.med, c.coins, c.fans, !!c.item, by(c.item)?.rarity, c.title], ["g", 400, 150, true, "rare", "Best Friend"]);
eq("món hiếm vào tủ", c.owned.has(c.item), true);
eq("danh hiệu đầu tiên tự đeo", [c.a.title, T.titleName(c.a)], ["heart10", "Best Friend"]);
c = T.claim(c.a, "ch6", G1);
eq("Port Lumi's Own: món kỷ niệm", [c.keep, c.a.keep, c.title, c.a.title], ["lumiFrame", ["lumiFrame"], "Port Lumi's Own", "heart10"]);
eq("đổi danh hiệu", T.titleName(T.wearTitle(c.a, "ch6")), "Port Lumi's Own");
eq("không đeo danh hiệu chưa mở", T.wearTitle(c.a, "rivals").title, "heart10");
eq("bỏ danh hiệu", T.titleName(T.wearTitle(c.a, "")), "");
eq("danh sách danh hiệu đã mở", T.titles(c.a).map((x) => x.id), ["heart10", "ch6"]);

// bản vẽ rất hiếm khi đủ trọn một set giới hạn
const candy = setOf("candy"), G3 = { ...G0(), owned: candy };
let r3 = T.reach(T.defaultAch(), G3);
eq("đủ set Midnight Candy → thành tựu set giới hạn", r3.a.got.limited, 1);
c = T.claim(r3.a, "limited", G3);
eq("thưởng bản vẽ rất hiếm, vào sew.plans", [c.med, !!c.plan, by(c.plan)?.rarity, c.sew.plans.includes(c.plan)], ["s", true, "super", true]);
const four = [...setOf("fairy"), ...setOf("mermaid"), ...setOf("autumn")];
eq("3 set mùa chưa đủ Four Seasons", T.reach(T.defaultAch(), { ...G0(), owned: four }).a.got.seasons || 0, 0);
eq("đủ 4 set mùa → Four Seasons", T.reach(T.defaultAch(), { ...G0(), owned: [...four, ...setOf("snow")] }).a.got.seasons, 1);

// ---- bộ đếm từ việc vừa làm ----
const ctx = { day: 7, min: 600, place: "home" };
a = T.defaultAch();
for (let i = 0; i < 10; i++) a = T.note(a, { type: "post" }, ctx);
eq("10 bài → bậc 1", T.reach(a, G0()).a.got.posts, 1);
a = T.note(a, { type: "shoot", stars: 2 }, ctx); a = T.note(a, { type: "shoot", stars: 3 }, ctx);
eq("chụp 3 sao mới đếm", a.c.shoot3, 1);
a = T.note(a, { type: "pick", flower: "rose", n: 3 }, ctx);
eq("hái hoa đếm theo số bông", a.c.flowers, 3);
a = T.note(a, { type: "gift", npc: "mira", item: "cake" }, ctx); a = T.note(a, { type: "gift", npc: "mira", item: "espresso" }, ctx);
eq("quà đúng gu mới đếm (Mira thích bánh, ghét espresso)", a.c.love, 1);
for (const id of T.CAFE_TRY.slice(0, 9)) a = T.note(a, { type: "eat", item: id }, ctx);
eq("thử 9/10 món: chưa Coffee Addict", T.reach(a, G0()).a.got.menu || 0, 0);
a = T.note(a, { type: "eat", item: "mango" }, ctx);
eq("nước ép không tính vào 10 món quán", a.tried.length, 9);
a = T.note(a, { type: "eat", item: T.CAFE_TRY[9] }, ctx);
eq("đủ 10 món → Coffee Addict", T.reach(a, G0()).a.got.menu, 1);
// uống 3 ly trong một ngày (ẩn)
let d = T.defaultAch();
d = T.note(d, { type: "eat", item: "latte" }, { ...ctx, day: 1 }); d = T.note(d, { type: "eat", item: "iced" }, { ...ctx, day: 1 });
d = T.note(d, { type: "eat", item: "croissant" }, { ...ctx, day: 1 });
eq("2 ly + 1 bánh: chưa", d.h.includes("drinks3"), false);
d = T.note(d, { type: "eat", item: "latte" }, { ...ctx, day: 2 });
eq("ly thứ 3 nhưng sang ngày khác: chưa", [d.h.includes("drinks3"), d.drinks], [false, 1]);
d = T.note(d, { type: "eat", item: "mango" }, { ...ctx, day: 2 }); d = T.note(d, { type: "eat", item: "matcha" }, { ...ctx, day: 2 });
eq("3 ly trong ngày 2 (có nước ép) → đạt", d.h.includes("drinks3"), true);
// ca làm thêm
let w = T.defaultAch();
w = T.note(w, { type: "shift", job: "boutique", served: 4, stars: 12, pay: 300 }, { ...ctx, day: 3 });
eq("ca Boutique 4 khách 12 sao → trọn sao", [w.c.perfect, w.c.jobCoins], [1, 300]);
w = T.note(w, { type: "shift", job: "curl", served: 3, stars: 8, pay: 200 }, { ...ctx, day: 3 });
eq("Curl 3 khách 8 sao: không trọn; ca thứ 2 trong ngày → Làm 2 ca", [w.c.perfect, w.c.double], [1, 1]);
w = T.note(w, { type: "shift", job: "cafe", served: 10, pay: 100 }, { ...ctx, day: 4 });
eq("quán cà phê không có sao: không tính trọn sao", w.c.perfect, 1);
// Runway: thua 3 trận liền (ẩn), thắng chỉ mặc đồ tự may
let u = T.defaultAch();
for (const res of ["lose", "lose", "win", "lose", "draw", "lose"]) u = T.note(u, { type: "duel", win: res === "win", result: res }, ctx);
eq("thua, thua, thắng, thua, hoà, thua: chưa đủ 3 liền", u.h.includes("lose3"), false);
u = T.note(u, { type: "duel", win: false, result: "lose" }, ctx);
eq("thua thứ 3 liền (hoà không ngắt) → đạt", u.h.includes("lose3"), true);
const sewLook = { hair: { id: "long" }, top: { id: "sailor" }, skirt: { id: "pleated" } };
let s = T.defaultAch();
s = T.note(s, { type: "sew", code: "top/sailor" }, ctx);
s = T.note(s, { type: "duel", win: true, result: "win" }, { ...ctx, look: sewLook });
eq("váy mua ở tiệm: chưa tính thắng bằng đồ tự may", s.c.sewnWin || 0, 0);
s = T.note(s, { type: "sew", code: "skirt/pleated" }, ctx);
s = T.note(s, { type: "duel", win: true, result: "win" }, { ...ctx, look: sewLook });
eq("toàn đồ tự may (tóc không tính) → đạt", s.c.sewnWin, 1);
// ngủ quên lỡ ca, ngoài phố khuya
eq("lỡ ca → ẩn Ngủ quên", T.note(T.defaultAch(), { type: "noshow" }, ctx).h, ["overslept"]);
eq("22:00 ngoài phố: chưa", T.look(T.defaultAch(), { place: "street", min: 22 * 60 }).h, []);
eq("23:40 trong nhà: chưa", T.look(T.defaultAch(), { place: "home", min: 23 * 60 + 40 }).h, []);
eq("23:40 ngoài phố → đạt", T.look(T.defaultAch(), { place: "neon", min: 23 * 60 + 40 }).h, ["night"]);
// toàn đồ một màu
eq("họ màu", ["#ffffff", "#111111", "#ff3b3b", "#ffb3c7", "#3a7bd5", "#2e8b57", "#8a4fff", "#ffd23f", "#888888"].map(T.colorFamily), ["white", "black", "red", "pink", "blue", "green", "purple", "yellow", "gray"]);
const pinks = CATALOG.filter((c) => c.slot !== "hair" && T.colorFamily((c.colors || [])[0]) === "pink");
const slotsP = {}; for (const c of pinks) if (!slotsP[c.slot]) slotsP[c.slot] = c;
const pinkLook = Object.fromEntries(Object.values(slotsP).slice(0, 4).map((c) => [c.slot, { id: c.id }]));
eq("4 món hồng → toàn một màu", T.monoLook(pinkLook), true);
const blue = CATALOG.find((c) => c.slot !== "hair" && !pinkLook[c.slot] && T.colorFamily((c.colors || [])[0]) === "blue");
eq("thêm một món xanh: không còn một màu", T.monoLook({ ...pinkLook, [blue.slot]: { id: blue.id } }), false);
eq("3 món hồng: chưa đủ món", T.monoLook(Object.fromEntries(Object.entries(pinkLook).slice(0, 3))), false);
eq("màu tự chọn của món (colors trong look) được tính", T.monoLook({ ...pinkLook, [blue.slot]: { id: blue.id, colors: ["#ff9ec0"] } }), true);

// ---- tab ----
const bd = T.board(T.defaultAch(), G0());
eq("tab: 6 nhóm, 42 dòng", [bd.length, bd.reduce((s, g) => s + g.rows.length, 0)], [6, 42]);
eq("ẩn chưa đạt thì giấu", bd.find((g) => g.g === "hidden").rows.every((x) => x.hidden), true);
const bd2 = T.board(T.note(T.defaultAch(), { type: "noshow" }, ctx), G0());
eq("ẩn đạt rồi thì hiện, chờ nhận", (({ hidden, claim }) => [hidden, claim])(bd2.find((g) => g.g === "hidden").rows[0]), [true, false]);
const a4 = T.reach(T.note(T.defaultAch(), { type: "noshow" }, ctx), G0()).a, row4 = T.board(a4, G0()).find((g) => g.g === "hidden").rows[0];
eq("sau khi reach: hiện + nút Nhận", [row4.hidden, row4.claim], [false, true]);

// ---- ván lưu ----
const full = c.a;
eq("dọn ván giữ nguyên", T.cleanAch(JSON.parse(JSON.stringify(full))), full);
eq("ván hỏng: paid không vượt got, danh hiệu chưa mở bị bỏ", (({ paid, title }) => [paid, title])(T.cleanAch({ got: { closet: 1 }, paid: { closet: 3 }, title: "rivals" })), [{ closet: 1 }, ""]);
eq("chưa có thành tựu thì cleanAch trả null", T.cleanAch(undefined), null);
const sv = makeSave({}, [], { day: 3, min: 600 }, { ach: full });
eq("makeSave ghi ach", sv.ach, full);
eq("readSave đọc lại ach", readSave(JSON.parse(JSON.stringify(sv))).ach, full);
eq("ván không có ach: không ghi trường ach", "ach" in makeSave({}, [], { day: 3, min: 600 }, {}), false);

// ---- PR 4: bản song song + Thợ nhuộm tập sự ----
{
  const N = await import("./nhuom.js");
  const codes = setOf("gala"); let st = N.stockFromOwned(codes);
  for (const c of codes) st = N.dyeCopy(st, by(c), 0, "galaAlt");
  const G1 = { ...G0(), owned: codes, stock: st };
  const r = T.reach(T.defaultAch(), G1);
  eq("đủ set Gala bản song song → đạt Emerald Gala, chưa đạt Noir Rouge", [r.a.got.parGala || 0, r.a.got.parVirtual || 0], [1, 0]);
  const cl = T.claim(r.a, "parGala", { owned: codes, sew: defaultSew(), day: 5 });
  eq("nhận: 3 vé Ngọc Trai", [cl.ok, cl.tickets], [true, 3]);
  eq("thiếu 1 món bản song song: chưa đạt", T.reach(T.defaultAch(), { ...G1, stock: N.dyeCopy(st, by(codes[0]), 0, null) }).a.got.parGala || 0, 0);
  eq("nhuộm lần đầu → ẩn Thợ nhuộm tập sự", T.note(T.defaultAch(), { type: "dye", code: "shoes/combat" }, ctx).h, ["dye1"]);
  eq("bỏ Một màu: ván cũ có mono thì bỏ", T.cleanAch({ h: ["mono", "night"] }).h, ["night"]);
}

// ---- ca cố ý sai: 49 món chưa đạt Closet bậc 1 ----
eq("CA CỐ Ý SAI: 49 món đã đạt Closet", T.reach(T.defaultAch(), { ...G0(), owned: CATALOG.slice(0, 49).map((x) => x.code) }).a.got.closet || 0, 1, true);

console.log(`thành tựu: ${ok} đạt, ${bad} sai${caught ? ", ca cố ý sai bị bắt đúng" : ", CA CỐ Ý SAI KHÔNG BỊ BẮT"}`);
if (bad || !caught) process.exit(1);
