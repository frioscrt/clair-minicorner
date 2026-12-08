// Kiểm bằng máy phần tính toán của Lumis Café: node kiem.mjs
// Có một ca cố ý sai ở cuối (phải báo TRƯỢT) để chắc máy kiểm không "đạt hết" vô tội vạ.
import { DRINKS, drinkOf, addPart, tipFor, rng, summary, menuOf, buy, pickOrder, UNLOCKS } from "./mon.js";
import { levelOf, newShiftState, arrivalTick, MAX_QUEUE, shiftParams, shiftOwned } from "./ca.js";
import { readSave, makeSave, endDay, parseBackup, backupText, NEW_SAVE } from "./luu.js";
import { CORNER, pourMs, waitedWith, tipWith, withBonus } from "./goc.js";
import { checkCatalog, cornerOf, effects, buy as cbuy, EMPTY } from "../chung/goc-tiem.js";
import { tr, setLang } from "./chu.js";
import { BASE_DECOR } from "./quan.js";
import { levelOf as jLevel, PACE, TIP_STEPS as J_TIPS, JUICE_MENU, fisherOrder, fisherTalk, juiceMenuAt, blendZone, blendAt, BLEND_MS, tipAfterBlend, pickDeco, decoOk, sunPhase, clockOf, pickJuice, waveAt, pickShell, RARE_SHELLS } from "./nuoc-ep.js";

let pass = 0, fail = 0;
function eq(name, got, want, expectFail = false) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok !== expectFail) { pass++; } else { fail++; console.log("TRƯỢT:", name, "→", JSON.stringify(got), "cần", JSON.stringify(want)); }
  if (expectFail) console.log(ok ? "Máy kiểm hỏng: ca cố ý sai lại đạt" : "Ca cố ý sai đã bị bắt đúng.");
}
const make = (c, ...parts) => parts.reduce((x, p) => addPart(x, p).cup, { cup: c, parts: [] });

eq("cốc + espresso = espresso", drinkOf(make("hot", "shot")), "espresso");
eq("cốc + sữa + espresso = latte (thứ tự nào cũng được)", drinkOf(make("hot", "milk", "shot")), "latte");
eq("ly đá + đá + espresso = cà phê đá", drinkOf(make("iced", "shot", "ice")), "iced");
eq("ly đá + espresso (thiếu đá) không ra món", drinkOf(make("iced", "shot")), null);
eq("cốc rỗng không ra món", drinkOf(make("hot")), null);
eq("cho espresso hai lần bị chặn", addPart(make("hot", "shot"), "shot").why, "twice");
eq("chưa có ly thì không cho vào được", addPart(null, "milk").why, "noCup");
eq("tip theo giây chờ", [0, 15, 16, 30, 31, 45, 46, 300].map((w) => tipFor(w)), [3, 3, 2, 2, 1, 1, 0, 0]);
// ca theo số khách (Clair chốt 06/12): cấp 1 = 6 khách, +2 mỗi cấp, tối đa 14
eq("khách mỗi ngày theo cấp", [0, 19, 20, 50, 90, 140, 9999].map((n) => [levelOf(n).level, levelOf(n).guests]), [[1, 6], [1, 6], [2, 8], [3, 10], [4, 12], [5, 14], [5, 14]]);
eq("ván cũ đã phục vụ 60 khách vào là cấp 3", levelOf(readSave({ v: 2, day: 6, served: 60 }).served).level, 3);
// chạy giả một ca: mỗi khách tới thì được giao sau 5 giây
function sim(total, serveSec = 5) {
  const st = newShiftState(total), r = rng(7), line = [];
  let came = 0, maxLine = 0, t = 0;
  while (t < 3600 && !(st.closing && !line.length)) {
    t += 0.1;
    while (line.length && t - line[0] >= serveSec) line.shift();
    if (arrivalTick(st, 0.1, line.length, r)) { came++; line.push(t); }
    maxLine = Math.max(maxLine, line.length);
  }
  return { came, maxLine, closing: st.closing, t: Math.round(t) };
}
const s6 = sim(6), s14 = sim(14, 40);
eq("ca 6 khách: vào đúng 6 rồi đóng cửa", [s6.came, s6.closing], [6, true]);
eq("quầy trống thì khách kế tới nhanh (6 khách < 60 giây)", s6.t < 60, true);
eq("giao chậm thì hàng không quá 3 người, vẫn đủ 14 khách", [s14.came, s14.maxLine <= MAX_QUEUE], [14, true]);
eq("cùng hạt giống thì cùng chuỗi", [rng(5)(), rng(5)()][0] === [rng(5)(), rng(5)()][1], true);
const sum = summary([{ items: ["latte"], tip: 3 }, { items: ["espresso"], tip: 0 }]);
eq("tổng kết ca", sum, { served: 2, sales: 20, tips: 3, total: 23 });
eq("tổng kết: khách 2 món tính 1 khách, cộng tiền cả 2 món", summary([{ items: ["latte", "cake"], tip: 2 }]), { served: 1, sales: 21, tips: 2, total: 23 });
eq("ván mới", NEW_SAVE, { v: 2, day: 1, coins: 0, served: 0, best: 0, owned: [], corner: { owned: [], decor: {} } });
eq("sang ngày cộng xu, giữ món đã mở", endDay(makeSave({ owned: ["choco"] }), sum), { v: 2, day: 2, coins: 23, served: 2, best: 23, owned: ["choco"], corner: { owned: [], decor: {} } });
eq("ván lạ thì bỏ", [readSave({ v: 9 }), readSave(null), readSave("x")], [null, null, null]);
eq("ván số âm/sai được dọn", readSave({ v: 1, day: -3, coins: "abc", served: 4.7 }), { v: 2, day: 1, coins: 0, served: 4, best: 0, owned: [], corner: { owned: [], decor: {} } });
eq("ván Mốc 1 (v1) lên v2, giữ xu", readSave({ v: 1, day: 6, coins: 210, served: 40, best: 90 }), { v: 2, day: 6, coins: 210, served: 40, best: 90, owned: [], corner: { owned: [], decor: {} } });
eq("món lạ trong owned bị bỏ", readSave({ v: 2, owned: ["choco", "pizza", "choco"] }).owned, ["choco"]);
// chế độ ca (Fashionista 3.3c): tham số trên địa chỉ, cấp việc quyết định món
eq("không có ?shift=1 thì là game thường", shiftParams("?speed=5"), null);
eq("chế độ ca: 25 khách đã phục vụ = cấp 2, 8 khách, có socola", (({ level, guests, owned, day }) => [level, guests, owned, day])(shiftParams("?shift=1&served=25&n=4&lang=vi")), [2, 8, ["choco"], 5]);
eq("chế độ ca: cấp 4+ đủ món", [menuOf(shiftOwned(4)).length, menuOf(shiftOwned(5)).length], [7, 7]);
eq("chế độ ca: tóc Lina đọc được, chữ hỏng thì bỏ qua", [shiftParams("?shift=1&lina=" + encodeURIComponent('{"skin":"#fff"}')).lina.skin, shiftParams("?shift=1&lina=%7Bx").lina], ["#fff", null]);
// Mốc 2: món mới
const make2 = (c, ...parts) => parts.reduce((x, p) => addPart(x, p).cup, { cup: c, parts: [] });
eq("cốc + cacao + sữa = socola nóng", drinkOf(make2("hot", "milk", "cocoa")), "choco");
eq("ly đá + trà + sữa + đá = trà sữa", drinkOf(make2("iced", "ice", "tea", "milk")), "milktea");
eq("ly đá + trà + sữa (thiếu đá) không ra món", drinkOf(make2("iced", "tea", "milk")), null);
eq("đĩa bánh ra đúng bánh", [drinkOf({ cup: "plate", parts: ["croissant"] }), drinkOf({ cup: "plate", parts: ["cake"] })], ["croissant", "cake"]);
eq("đĩa bánh không rót gì vào được", addPart({ cup: "plate", parts: ["cake"] }, "milk").why, "plate");
eq("menu lúc đầu 3 món", menuOf([]), ["espresso", "latte", "iced"]);
eq("mở tủ bánh thì thêm 2 bánh", menuOf(["case"]), ["espresso", "latte", "iced", "croissant", "cake"]);
const rich = makeSave({ coins: 200 });
eq("mua socola trừ xu", buy(rich, "choco").save, { ...rich, coins: 200 - UNLOCKS.choco.cost, owned: ["choco"] });
eq("không đủ xu thì không mua được", buy(makeSave({ coins: 10 }), "choco").why, "poor");
eq("mua rồi thì không mua lại", buy(buy(rich, "choco").save, "choco").why, "owned");
eq("tip khách 2 món được chờ lâu hơn", [tipFor(20, 1), tipFor(20, 2), tipFor(31, 2), tipFor(61, 2)], [2, 3, 2, 0]);
const r1 = rng(3), day1 = Array.from({ length: 60 }, () => pickOrder(r1, menuOf(["case"]), 1));
eq("ngày 1 khách chỉ gọi 1 món", day1.every((o) => o.length === 1), true);
const r2 = rng(3), day3 = Array.from({ length: 300 }, () => pickOrder(r2, menuOf(["case"]), 3));
const twos = day3.filter((o) => o.length === 2);
eq("ngày 3 có khách gọi 2 món, khoảng 1/3", twos.length > 70 && twos.length < 130, true);
eq("2 món luôn khác nhau", twos.every((o) => o[0] !== o[1]), true);
const r3 = rng(3);
eq("quán mới 3 món thì chưa có khách gọi 2 món", Array.from({ length: 100 }, () => pickOrder(r3, menuOf([]), 5)).every((o) => o.length === 1), true);
eq("sao lưu rồi mở lại", parseBackup(backupText(makeSave({ day: 5, coins: 99 }))), makeSave({ day: 5, coins: 99 }));
eq("sao lưu giữ món đã mở", parseBackup(backupText(makeSave({ day: 5, owned: ["case"] }))).owned, ["case"]);
eq("file sao lưu của Fashionista thì không nhận", parseBackup(JSON.stringify({ game: "fashionista", v: 1, day: 3 })), null);
eq("mọi món đều có giá dương", Object.values(DRINKS).every((d) => d.price > 0), true);
eq("CA CỐ Ý SAI 2: cấp 1 phải là 6 khách, không phải 4", levelOf(0).guests, 4, true);
// góc Nâng cấp & trang trí (danh mục goc.js, luật chung ../chung/goc-tiem.js)
eq("danh mục góc tiệm không lỗi", checkCatalog(CORNER), []);
eq("mọi đồ trong danh mục có chữ Anh và Việt", (() => { const ids = [...CORNER.upgrades.map((u) => u.id), ...CORNER.slots.flatMap((s) => s.items.map((d) => d.id))];
  const miss = []; for (const l of ["en", "vi"]) { setLang(l); for (const id of ids) if (typeof tr("corner.names." + id) !== "string") miss.push(l + ":" + id);
    for (const s of CORNER.slots) if (typeof tr("corner.slots." + s.id) !== "string") miss.push(l + ":" + s.id);
    for (const u of CORNER.upgrades) if (typeof tr("corner.desc." + u.id) !== "string") miss.push(l + ":desc " + u.id); } setLang("en"); return miss; })(), []);
eq("đồ mặc định khớp với cách quán đang vẽ", Object.fromEntries(CORNER.slots.map((s) => [s.id, s.base])), BASE_DECOR);
eq("ván cũ chưa có corner thì chưa mua gì", readSave({ v: 2, day: 4, coins: 50 }).corner, { owned: [], decor: {} });
const withC = makeSave({ day: 3, coins: 900, corner: { owned: ["tipJar", "wallPink", "lạ"], decor: { wall: "wallPink", floor: "floorTile" } } });
eq("sao lưu giữ đồ góc tiệm", parseBackup(backupText(withC)).corner, withC.corner);
eq("đọc góc tiệm bỏ đồ lạ và đồ chưa mua đang đặt", cornerOf(withC.corner, CORNER), { owned: ["tipJar", "wallPink"], decor: { wall: "wallPink" } });
const bt = cbuy(EMPTY, CORNER, { coins: 300, lv: 1 }, "bench");
eq("ghế chờ êm cần quán cấp 2", bt.why, "level");
const b2 = cbuy(EMPTY, CORNER, { coins: 300, lv: 1 }, "tipJar");
eq("mua hũ tip trừ xu", [b2.ok, b2.coins], [true, 50]);
const all = effects({ owned: CORNER.upgrades.map((u) => u.id), decor: {} }, CORNER);
eq("máy pha mới rót nhanh gấp đôi", [pourMs(900), pourMs(900, all), pourMs(500, all)], [900, 450, 250]);
eq("hũ tip to: tip gấp đôi, không tip thì vẫn 0", [tipWith(3), tipWith(3, all), tipWith(0, all)], [3, 6, 0]);
eq("ghế chờ êm: chờ 25 giây vẫn đủ 3 tim", [tipFor(waitedWith(25)), tipFor(waitedWith(25, all)), tipFor(waitedWith(35, all))], [2, 3, 2]);
const list = [{ items: ["latte"], tip: 3 }, { items: ["espresso", "cake"], tip: 0 }];
eq("cốc in logo: +3 xu mỗi món trong tổng kết", withBonus(summary(list), list, all), { served: 2, sales: 29, tips: 3, total: 41, cups: 9 });
eq("chưa mua cốc in logo thì tổng kết y như cũ", withBonus(summary(list), list, {}).total, summary(list).total);
eq("CA CỐ Ý SAI 3: chưa mua máy pha mới mà rót đã nhanh", pourMs(900, {}), 450, true);
// ---------- quầy nước ép của Coral (Fashionista C3.3 phần 2, ?bar=juice) ----------
eq("ly cao + xoài + đá = sinh tố xoài (thứ tự nào cũng được)", [drinkOf(make("glass", "ice", "mango")), drinkOf(make("glass", "mango", "ice"))], ["mango", "mango"]);
eq("ly cao + dưa hấu = nước ép dưa hấu; thiếu đá thì xoài chưa ra món", [drinkOf(make("glass", "melon")), drinkOf(make("glass", "mango"))], ["melon", null]);
eq("trái dừa lấy ra là xong món, không cho thêm gì vào được", [drinkOf({ cup: "nut", parts: ["coconut"] }), addPart({ cup: "nut", parts: ["coconut"] }, "ice").why], ["coconut", "plate"]);
eq("món quầy nước ép không lọt vào thực đơn quán Mira", menuOf(["choco", "milktea", "case"]).some((id) => JUICE_MENU.includes(id)), false);
eq("ca quầy: ?bar=juice đọc đúng, cấp theo bậc riêng (ít khách hơn quán)", (() => { const q = shiftParams("?shift=1&bar=juice&served=12&n=3"); return [q.bar, q.level, q.guests, q.day, shiftParams("?shift=1&served=12").bar]; })(), ["juice", 2, 5, 4, "cafe"]);
eq("bậc khách quầy: 4 → 8", [0, 12, 30, 55, 85, 999].map((n) => jLevel(n).guests), [4, 5, 6, 7, 8, 8]);
eq("khách quầy chịu chờ lâu hơn quán (25 giây vẫn đủ 3 tim, quán còn 2)", [tipFor(25, 1, J_TIPS), tipFor(25)], [3, 2]);
{ // nhịp khách: chạy giả, mỗi khách giao sau 8 giây; quầy chậm hơn quán, hàng không quá 2
  const run = (pace) => { const st = newShiftState(6, pace), r = rng(3), line = []; let t = 0, mx = 0;
    while (t < 3600 && !(st.closing && !line.length)) { t += 0.1; while (line.length && t - line[0] >= 8) line.shift(); if (arrivalTick(st, 0.1, line.length, r, pace)) line.push(t); mx = Math.max(mx, line.length); }
    return { t, mx }; };
  const j = run(PACE), c = run();
  eq("quầy nước ép: cùng số khách mà ca dài hơn quán, hàng tối đa 2", [j.t > c.t * 1.3, j.mx <= 2], [true, true]);
}
eq("ông Fisher: ca đầu gọi sinh tố xoài, chuyện xoay vòng theo ca", [fisherOrder(0), fisherOrder(1), fisherTalk(0, 4), fisherTalk(5, 4)], ["mango", "melon", 0, 1]);
// ---------- quầy nước ép gói B (08/12): máy xay, món theo cấp, đồ trang trí, nắng về trưa, sóng đẹp, vỏ sò ----------
eq("món quầy theo cấp việc: 3 → 4 → 5 → 6 → 6", [1, 2, 3, 4, 5].map((l) => juiceMenuAt(l).length), [3, 4, 5, 6, 6]);
eq("món mới: chanh dây = ly cao + chanh dây + đá · Hoàng hôn = xoài + dưa hấu · dứa chặt xong là món", [drinkOf(make("glass", "ice", "passion")), drinkOf(make("glass", "melon", "mango")), drinkOf({ cup: "pine", parts: ["pine"] }), drinkOf({ cup: "pine", parts: [] })], ["passion", "sunset", "pine", null]);
eq("dừa / dứa chưa chặt xong chưa ra món, không cho gì thêm vào được", [drinkOf({ cup: "nut", parts: [] }), addPart({ cup: "pine", parts: [] }, "ice").why], [null, "plate"]);
eq("món mới không lọt vào thực đơn quán Mira", menuOf(["choco", "milktea", "case"]).some((id) => ["passion", "sunset", "pine"].includes(id)), false);
eq("máy xay: thả sớm = chưa xay, rồi lợn cợn / mịn / loãng; giữ quá lâu vẫn là loãng", [0.05, 0.2, 0.5, 0.9].map(blendZone).concat(blendZone(blendAt(BLEND_MS * 3))), [null, "chunky", "smooth", "runny", "runny"]);
eq("xay chưa mịn chỉ bớt 1 tim, không âm", [tipAfterBlend(3, 0), tipAfterBlend(3, 2), tipAfterBlend(0, 1)], [3, 2, 0]);
{ const r = rng(5), n1 = Array.from({ length: 200 }, () => pickDeco(r, 1)).filter(Boolean).length, r2 = rng(5), d = Array.from({ length: 400 }, () => pickDeco(r2, 2)), k = d.filter(Boolean).length;
  eq("đồ trang trí: cấp 1 không ai đòi; cấp 2 khoảng 40% khách đòi", [n1, k > 120 && k < 200], [0, true]); }
eq("đồ trang trí: khách không đòi thì ly có hay không đều nhận; khách đòi thì phải đúng thứ", [decoOk(null, "lime"), decoOk("mint", "mint"), decoOk("mint", null), decoOk("mint", "lime")], [true, true, false, false]);
eq("nắng: 6 khách chia 3 khúc, giờ chạy 9:00 → 12:00", [[0, 1, 2, 3, 4, 5, 6].map((a) => sunPhase(a, 6)), clockOf(0, 6), clockOf(3, 6), clockOf(6, 6)], [[0, 0, 1, 1, 2, 2, 2], 540, 630, 720]);
{ const cnt = (ph) => { const r = rng(9); let n = 0; for (let i = 0; i < 3000; i++) if (["mango", "passion"].includes(pickJuice(r, juiceMenuAt(4), ph))) n++; return n / 3000; };
  eq("về trưa khách gọi món có đá nhiều hơn (khoảng 1/3 → 1/2)", [cnt(0) < 0.4, cnt(2) > 0.45], [true, true]); }
eq("đợt sóng đẹp ở giữa ca", [waveAt(4), waveAt(7), waveAt(2)], [2, 4, 2]);
{ const r = rng(11), all = Array.from({ length: 800 }, () => pickShell(r)), rare = all.filter((k) => RARE_SHELLS.includes(k)).length;
  eq("vỏ sò: khoảng 1/8 là vỏ hiếm", rare > 60 && rare < 140, true); }
eq("CA CỐ Ý SAI: Hoàng hôn thiếu dưa hấu mà vẫn ra món", drinkOf(make("glass", "mango")), "sunset", true);
// ca cố ý sai: latte mà thiếu sữa thì KHÔNG được ra latte
eq("CA CỐ Ý SAI", drinkOf(make("hot", "shot")), "latte", true);

console.log(`${pass} đạt, ${fail} trượt`);
process.exit(fail ? 1 : 0);
