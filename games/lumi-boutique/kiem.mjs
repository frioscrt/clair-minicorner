// Kiểm bằng máy phần tính toán của Lumi Boutique: node games/lumi-boutique/kiem.mjs
// Có một ca cố ý sai ở cuối (phải báo TRƯỢT) để chắc máy kiểm không "đạt hết" vô tội vạ.
import { START_STOCK, stockOf, itemOf, complete, score, payFor, levelOf, LEVELS, feasible, bestFor, guestsFor, summary, RACKS,
  SHOP, stockWith, stylesWith, themesWith, canBuy } from "./khach.js";
import { readSave, makeSave, endDay, buyRack, parseBackup, backupText, NEW_SAVE } from "./luu.js";
import { DICTS } from "./chu.js";
import { CORNER, withBonus } from "./goc.js";
import { ICONS } from "./icon.js";
import { cornerOf, whyNot, buy, place, decorOf, effects, slotAt, checkCatalog } from "../chung/goc-tiem.js";

let pass = 0, fail = 0;
function eq(name, got, want, expectFail = false) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok !== expectFail) pass++; else { fail++; console.log("TRƯỢT:", name, "→", JSON.stringify(got), "cần", JSON.stringify(want)); }
  if (expectFail) console.log(ok ? "Máy kiểm hỏng: ca cố ý sai lại đạt" : "Ca cố ý sai đã bị bắt đúng.");
}

const st = stockOf();
const n = RACKS.reduce((a, k) => a + st[k].length, 0);
eq("giá đầu có 40 món, món nào cũng có trong kho Fashionista", [n, RACKS.reduce((a, k) => a + START_STOCK[k].length, 0)], [40, 40]);
eq("giá đầu chỉ có đồ thường", RACKS.flatMap((k) => st[k]).every((c) => itemOf(c).rarity === "common"), true);

const beach = { theme: "beach", style: "casual" };
// bộ đủ / thiếu
eq("áo + quần + giày là đủ", complete({ top: "top/tee", bottom: "bottom/jeans", shoes: "shoes/sneakers" }), true);
eq("đầm + giày là đủ", complete({ dress: "dress/sundress", shoes: "shoes/slides" }), true);
eq("thiếu giày là chưa đủ", complete({ top: "top/tee", bottom: "bottom/jeans" }), false);
eq("áo không có quần/váy là chưa đủ", complete({ top: "top/tee", shoes: "shoes/sneakers" }), false);
eq("chưa đủ thì không chấm", score({ top: "top/tee" }, { theme: "beach", style: "casual" }), null);

// chấm sao
eq("đi biển casual: áo phông + short + dép lê = 3 sao",
  score({ top: "top/tee", bottom: "bottom/shorts", shoes: "shoes/slides" }, beach).stars, 3);
eq("đi biển casual: đồ công sở = 1 sao",
  score({ top: "top/blouse", skirt: "skirt/pleated", shoes: "shoes/loafers" }, beach).stars, 1);
eq("phỏng vấn công sở: sơ mi + quần âu + giày lười = 3 sao",
  score({ top: "top/buttonup", bottom: "bottom/slim", shoes: "shoes/loafers" }, { theme: "interview", style: "office" }).stars, 3);
eq("đúng style mà sai dịp vẫn chưa được 3 sao (phải có món hợp đề)",
  score({ top: "top/sailor", skirt: "skirt/pleated", shoes: "shoes/maryjane" }, { theme: "beach", style: "cute" }).stars < 3, true);
const s2 = score({ dress: "dress/tshirtDress", shoes: "shoes/loafers" }, { theme: "picnic", style: "casual" });
eq("đầm casual + giày lười đi picnic: 2 sao, phụ kiện hợp nâng lên 3 sao",
  [s2.stars, score({ dress: "dress/tshirtDress", shoes: "shoes/loafers", acc: "bag/tote" }, { theme: "picnic", style: "casual" }).stars], [2, 3]);

// tiền
eq("3 sao: mua hết, 3 món thường = 30, tip 20", payFor({ top: "top/tee", bottom: "bottom/shorts", shoes: "shoes/slides" }, 3, beach), { sales: 30, tip: 20, n: 3, of: 3 });
const half = { top: "top/tee", skirt: "skirt/pleated", shoes: "shoes/loafers", acc: "hat/beret" };
eq("2 sao: chỉ mua món hợp đề hoặc style (áo phông), phụ kiện cũng tính", payFor(half, 2, beach), { sales: 10, tip: 8, n: 1, of: 4 });
eq("2 sao với 2 món hợp: mua 2", payFor({ top: "top/tee", bottom: "bottom/shorts", shoes: "shoes/loafers" }, 2, beach), { sales: 20, tip: 8, n: 2, of: 3 });
eq("1 sao: mua đúng 1 món, không tip", payFor({ top: "top/tee", bottom: "bottom/shorts", shoes: "shoes/slides" }, 1, beach), { sales: 10, tip: 0, n: 1, of: 3 });
eq("2 sao mà không món nào hợp thì vẫn mua 1 món", payFor({ top: "top/blouse", skirt: "skirt/pleated", shoes: "shoes/loafers" }, 2, beach).n, 1);
eq("làm ẩu ít tiền hơn làm kỹ", [1, 2, 3].map((k) => { const p = payFor({ top: "top/tee", bottom: "bottom/shorts", shoes: "shoes/slides" }, k, beach); return p.sales + p.tip; }), [10, 38, 50]);

// cấp
eq("cấp 1 có 4 khách (Clair chốt)", levelOf(0), { level: 1, guests: 4, from: 0, to: 12 });
eq("số khách tăng theo cấp", LEVELS.map((l) => levelOf(l.xp).guests), [4, 5, 6, 7, 8]);
eq("cấp cao nhất không có mốc sau", levelOf(999).to, null);

// khách
const ok = feasible(st);
eq("mọi yêu cầu đưa ra đều làm được 3 sao", ok.every((q) => bestFor(q, st).stars === 3), true);
eq("không có cặp kỳ cục phỏng vấn + thể thao", ok.some((q) => q.theme === "interview" && q.style === "sporty"), false);
eq("có đủ loại yêu cầu (trên 20 cặp)", ok.length > 20, true);
const day5 = guestsFor(5, 6, st);
eq("cùng ngày thì cùng khách (chơi lại ra y hệt)", guestsFor(5, 6, st), day5);
eq("số khách đúng theo cấp", guestsFor(1, 4, st).length, 4);
eq("ngày 1 chưa có khách quen", guestsFor(1, 8, st).every((x) => x.who === null), true);
let regs = []; for (let d = 2; d < 40; d++) regs.push(...guestsFor(d, 8, st).filter((x) => x.who));
eq("Mira chỉ xin style cute/casual, Kai chỉ sporty", regs.every((x) => (x.who === "mira" ? ["cute", "casual"] : ["sporty"]).includes(x.req.style)), true);
eq("khách quen có ghé (trong 38 ngày)", regs.length > 5, true);

// tổng kết, ván
const sum = summary([{ stars: 3, sales: 30, tip: 20 }, { stars: 1, sales: 20, tip: 0 }]);
eq("tổng kết ca", sum, { served: 2, sales: 50, tips: 20, stars: 4, total: 70 });
eq("ván mới", NEW_SAVE, { v: 1, day: 1, coins: 0, xp: 0, served: 0, best: 0, racks: [], corner: { owned: [], decor: {} } });
eq("sang ngày: cộng xu, sao thành kinh nghiệm", endDay(NEW_SAVE, sum), { v: 1, day: 2, coins: 70, xp: 4, served: 2, best: 70, racks: [], corner: { owned: [], decor: {} } });
eq("ván lạ thì bỏ", [readSave({ v: 9 }), readSave(null), readSave("x")], [null, null, null]);
eq("ván số âm/sai được dọn", readSave({ v: 1, day: -3, coins: "abc", xp: 2.9 }), makeSave({ day: 1, xp: 2 }));
eq("sao lưu ra file rồi mở lại", parseBackup(backupText(endDay(NEW_SAVE, sum))), endDay(NEW_SAVE, sum));
eq("file của game khác thì không nhận", parseBackup(JSON.stringify({ game: "lumis-cafe", v: 1, day: 3 })), null);

// giá mở thêm bằng xu
const codesOf = (r) => RACKS.flatMap((k) => (r.stock[k] || []).map((x) => (k === "acc" ? x : `${k}/${x}`)));
eq("món nào trên giá mở thêm cũng có trong kho Fashionista", SHOP.flatMap(codesOf).filter((c) => !itemOf(c)), []);
eq("giá style chỉ có đồ thường mang đúng style đó", SHOP.filter((r) => r.style).every((r) => codesOf(r).every((c) => itemOf(c).rarity === "common" && itemOf(c).styles.includes(r.style))), true);
eq("giá hiếm / rất hiếm đúng độ hiếm", SHOP.filter((r) => r.rarity).every((r) => codesOf(r).every((c) => itemOf(c).rarity === r.rarity)), true);
eq("không món nào trùng giữa các giá", (() => { const a = [...RACKS.flatMap((k) => stockOf()[k]), ...SHOP.flatMap(codesOf)]; return a.length === new Set(a).size; })(), true);
eq("ngày đầu chưa có dịp Tiệc, Concert, chưa có style mới", feasible(st).some((q) => ["party", "concert"].includes(q.theme) || !["casual", "cute", "office", "sporty", "vintage"].includes(q.style)), false);
const ALL = SHOP.map((r) => r.id);
for (const id of [...ALL.map((x) => [x]), ALL]) {
  const s1 = stockOf(stockWith(id)), ok1 = feasible(s1, stylesWith(id), themesWith(id));
  eq(`mở ${id.join("+")}: yêu cầu nào cũng làm được 3 sao`, ok1.every((q) => bestFor(q, s1).stars === 3), true);
  const sty = SHOP.find((r) => r.id === id[0]).style;
  if (id.length === 1 && sty) {
    let a = 0, b = 0; for (let d = 1; d <= 40; d++) for (const q of guestsFor(d, 6, s1, stylesWith(id), themesWith(id))) { b++; if (q.req.style === sty) a++; }
    eq(`mở giá ${sty}: khách đòi ${sty} khá thường (≥ 10%)`, a / b >= 0.1, true);
  }
}
eq("mở Thanh lịch thì có khách đi tiệc", feasible(stockOf(stockWith(["elegant"])), stylesWith(["elegant"]), themesWith(["elegant"])).some((q) => q.theme === "party"), true);
const rich = makeSave({ day: 9, coins: 1000, xp: 20 });
eq("mua giá Boho: trừ 300 xu, ghi vào ván", buyRack(rich, "boho"), makeSave({ day: 9, coins: 700, xp: 20, racks: ["boho"] }));
eq("mua lại giá đã mở thì không trừ xu", buyRack(buyRack(rich, "boho"), "boho").coins, 700);
eq("thiếu xu thì không mua được", [canBuy("boho", makeSave({ coins: 299 }), 1), buyRack(makeSave({ coins: 299 }), "boho").racks], ["coins", []]);
eq("giá hiếm cần cấp 2, rất hiếm cần cấp 4", [canBuy("rare", rich, 1), canBuy("rare", rich, 2), canBuy("super", makeSave({ coins: 9999 }), 3), canBuy("super", makeSave({ coins: 9999 }), 4)], ["level", "ok", "level", "ok"]);
eq("ván cũ chưa có racks vẫn mở được, mã lạ bị bỏ", [readSave({ v: 1, day: 3 }).racks, readSave({ v: 1, racks: ["boho", "xx", "boho"] }).racks], [[], ["boho"]]);
eq("sao lưu giữ cả giá đã mở", parseBackup(backupText(buyRack(rich, "street"))).racks, ["street"]);

// chữ: hai thứ tiếng có cùng khoá
const keys = (o, p = "") => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? keys(v, p + k + ".") : [p + k])).sort();
eq("tiếng Anh và tiếng Việt có cùng các khoá chữ", keys(DICTS.vi), keys(DICTS.en));
eq("không lẫn ký tự Hàn/Trung/Nhật trong chữ", /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(JSON.stringify(DICTS)), false);

// góc Nâng cấp & trang trí
eq("danh mục góc tiệm không lỗi (id trùng, thiếu đồ mặc định, giá)", checkCatalog(CORNER), []);
const cIds = [...CORNER.upgrades.map((u) => u.id), ...CORNER.slots.flatMap((x) => x.items.map((d) => d.id))];
eq("mọi món, mọi chỗ có tên Anh/Việt, nâng cấp có mô tả và icon 16 × 16", [...cIds.filter((id) => !DICTS.vi.corner.names[id] || !DICTS.en.corner.names[id]),
  ...CORNER.slots.map((x) => x.id).filter((id) => !DICTS.vi.corner.slots[id]), ...CORNER.upgrades.map((u) => u.id).filter((id) => !DICTS.vi.corner.desc[id]),
  ...CORNER.upgrades.map((u) => u.id).filter((id) => !ICONS[id] || ICONS[id].length !== 16 || ICONS[id].some((r) => r.length !== 16))], []);
const C0 = cornerOf(readSave({ v: 1, day: 4, coins: 50 }).corner, CORNER);
eq("ván cũ chưa có góc tiệm: trống, tiệm như bản đầu", [C0, decorOf(C0, CORNER)],
  [{ owned: [], decor: {} }, { wall: "wallPink", floor: "floorCheck", lamp: "lampPink", sign: "signPink", frame: "frameDress", plant: "plantLeaf", rug: "rugRound" }]);
eq("thiếu xu / chưa đủ cấp thì không mua được", [whyNot(C0, CORNER, { coins: 100, lv: 1 }, "prettyBags"), whyNot(C0, CORNER, { coins: 999, lv: 2 }, "vipCard")], ["coins", "level"]);
let CB = buy(C0, CORNER, { coins: 200, lv: 1 }, "prettyBags");
eq("mua túi giấy: trừ xu, khách 2–3 sao tip thêm 5", [CB.ok, CB.coins, effects(CB.corner, CORNER)], [true, 50, { tip2: 5, tip3: 5 }]);
CB = buy(CB.corner, CORNER, { coins: 300, lv: 2 }, "floorMarble");
eq("mua sàn đá: đặt vào tiệm luôn; đổi về sàn cũ được, sàn đá vẫn còn", [decorOf(CB.corner, CORNER).floor, decorOf(place(CB.corner, CORNER, "floorCheck"), CORNER).floor, place(CB.corner, CORNER, "floorCheck").owned.includes("floorMarble")],
  ["floorMarble", "floorCheck", true]);
eq("ván có id lạ / đặt đồ chưa mua: bỏ đi", cornerOf({ owned: ["xyz", "rugLav"], decor: { rug: "rugRed", wall: "lampGlobe" } }, CORNER), { owned: ["rugLav"], decor: {} });
const all4 = { owned: CORNER.upgrades.map((u) => u.id), decor: {} }, FX = effects(all4, CORNER);
const p3 = { sales: 40, tip: 20, n: 4, of: 4 }, p1 = { sales: 10, tip: 0, n: 1, of: 4 };
eq("đủ 4 nâng cấp: khách 3 sao mua 4 món được 40 + 8 xu, tip 20 + 15", [withBonus(p3, 3, FX).sales, withBonus(p3, 3, FX).tip], [48, 35]);
eq("đủ 4 nâng cấp: khách 1 sao mua 1 món được 12 xu, tip 5", [withBonus(p1, 1, FX).sales, withBonus(p1, 1, FX).tip], [12, 5]);
eq("chưa mua gì thì tiền y như cũ", withBonus(p3, 3, effects(C0, CORNER)), p3);
eq("chạm bảng hiệu chọn bảng hiệu, chạm thảm chọn thảm, chạm tường trống chọn tường", [slotAt(CORNER, 70, 76).id, slotAt(CORNER, 230, 262).id, slotAt(CORNER, 60, 30).id, slotAt(CORNER, 176, 20).id], ["sign", "rug", "wall", "lamp"]);
eq("góc tiệm đi theo file sao lưu, xong ca vẫn giữ", [parseBackup(backupText(makeSave({ day: 3, corner: CB.corner }))).corner, endDay(makeSave({ corner: CB.corner }), { total: 5, stars: 1, served: 1 }).corner], [CB.corner, CB.corner]);
eq("mua kệ không đụng tới góc tiệm", buyRack(makeSave({ coins: 999, corner: CB.corner }), "boho").corner, CB.corner);
eq("CA CỐ Ý SAI: mua được đèn chùm khi mới cấp 1", buy(C0, CORNER, { coins: 9999, lv: 1 }, "lampChand").ok, true, true);

// ca cố ý sai: bộ công sở đi biển casual mà đòi 3 sao
eq("CA CỐ Ý SAI", score({ top: "top/blouse", skirt: "skirt/pleated", shoes: "shoes/loafers" }, beach).stars, 3, true);

console.log(`\nĐạt ${pass}, trượt ${fail}.`);
process.exit(fail ? 1 : 0);
