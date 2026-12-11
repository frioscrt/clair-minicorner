// Kiểm bằng máy luật nhuộm + số lượng món (song/nhuom.js): node games/fashionista/song/kiem-nhuom.mjs
// Có bốn ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as N from "./nhuom.js";
import { CATALOG } from "../kho.js";
import { STATS, statSum } from "../chi-so.js";

let ok = 0, bad = 0, caught = 0;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught++; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const byCode = Object.fromEntries(CATALOG.map((i) => [i.code, i]));
const boots = byCode["shoes/combat"], witch = byCode["dress/witchDress"];

// bảng màu
eq("20 màu, mã không trùng, hex không trùng", [N.DYES.length, new Set(N.DYES.map((d) => d.k)).size, new Set(N.DYES.map((d) => d.hex)).size], [20, 20, 20]);
eq("chia nhóm Sweet 6 · Chic 7 · Cool 7", STATS.map((s) => N.DYES.filter((d) => d.stat === s).length), [6, 7, 7]);

// loại món
const kinds = {}; for (const it of CATALOG) kinds[N.dyeKind(it)] = (kinds[N.dyeKind(it)] || 0) + 1;
eq("tóc và set Limited không nhuộm 20 màu (Limited chỉ có bản song song)", CATALOG.filter((i) => N.dyeKind(i) !== "normal").every((i) => N.dyesFor(i).every((d) => N.isPar(d))), true);
eq("có đủ ba loại món (tóc, Limited, thường)", ["hair", "limited", "normal"].every((k) => kinds[k] > 0), true);
eq("đồ thường nào cũng có màu gốc", CATALOG.filter((i) => N.dyeKind(i) === "normal").every((i) => i.colors.length > 0), true);

// màu nhuộm của từng món thường
const normal = CATALOG.filter((i) => N.dyeKind(i) === "normal");
const wrong = { count: [], allStats: [], near: [] };
for (const it of normal) {
  const ds = N.dyesFor(it);
  if (ds.length !== N.DYE_COUNT[it.rarity]) wrong.count.push(it.code);
  if (!STATS.every((s) => ds.some((k) => N.DYE[k].stat === s))) wrong.allStats.push(it.code);
  if (ds.some((k) => N.colorDist(N.DYE[k].hex, it.colors[0]) < N.NEAR)) wrong.near.push(it.code);
}
eq("đúng 3 / 4 / 5 màu theo độ hiếm", wrong.count, []);
eq("món nào cũng có đủ màu của ba chỉ số", wrong.allStats, []);
eq("không màu nào giống màu gốc", wrong.near, []);
eq("bốt đen không có màu Đen", N.dyesFor(boots).includes("black"), false);
eq("gọi lại vẫn ra đúng mấy màu đó", normal.every((i) => JSON.stringify(N.dyesFor(i)) === JSON.stringify(N.dyesFor({ ...i }))), true);
eq("các món không cùng một bộ màu", new Set(normal.map((i) => N.dyesFor(i).join())).size > 50, true);

// chỉ số sau khi nhuộm (cách A)
eq("Combat boots 3 Cool → Hồng pastel: 2 Cool + 1 Sweet", N.dyedStats(boots, "pastelPink"), { sweet: 1, chic: 0, cool: 2 });
eq("Evening dress 6 Chic → Đen: 3 Chic + 3 Cool", N.dyedStats(byCode["dress/eveningDress"], "black"), { sweet: 0, chic: 3, cool: 3 });   // 11/12: Witch dress nay Chic 3 Cool 3 nên đổi món mẫu
eq("Witch dress Chic 3 Cool 3 → Đen: 2 Chic + 4 Cool", N.dyedStats(witch, "black"), { sweet: 0, chic: 2, cool: 4 });
eq("nhuộm cùng phe thì giữ nguyên tổng, dồn về phe đó", N.dyedStats(boots, "orange"), { sweet: 0, chic: 0, cool: 3 });
eq("màu gốc (null) giữ chỉ số gốc", N.dyedStats(boots, null), boots.stats);
let sumBad = [], colorBad = [];
for (const it of normal) for (const d of N.dyesFor(it)) {
  const st = N.dyedStats(it, d), tot = statSum(it.stats);
  if (statSum(st) !== tot) sumBad.push(it.code + "/" + d);
  if (st[N.DYE[d].stat] < Math.floor(tot / 2)) colorBad.push(it.code + "/" + d);
}
eq("mọi món, mọi màu: tổng điểm không đổi", sumBad, []);
eq("mọi món, mọi màu: phe của màu có ít nhất nửa số điểm", colorBad, []);

// tên + giá
eq("tên tiếng Việt / tiếng Anh", [N.dyeName("Combat boots", "black"), N.dyeName("Combat boots", "black", "en"), N.dyeName("Combat boots", null)], ["Combat boots (Đen)", "Combat boots (Black)", "Combat boots"]);
const limitedItem = CATALOG.find((i) => N.dyeKind(i) === "limited"), hairItem = CATALOG.find((i) => i.slot === "hair");
eq("giá tạm: thường 40, hiếm 120, Limited 300, tóc 80", [N.dyePrice(boots), N.dyePrice(witch), N.dyePrice(limitedItem), N.dyePrice(hairItem)], [40, 120, 300, 80]);

// số lượng món
let s = N.stockFromOwned(["shoes/combat", "dress/witchDress"]);
eq("ván cũ: mỗi món đã có = 1 cái màu gốc", [N.countOf(s, "shoes/combat"), s["shoes/combat"][0]], [1, { d: null, sub: null }]);
const d0 = N.dyesFor(boots)[0];
let one = N.dyeCopy(s, boots, 0, d0, ["#ffffff"]);
eq("có 1 cái mà nhuộm: cái đó đổi màu, mất màu gốc", one["shoes/combat"], [{ d: d0, sub: ["#ffffff"] }]);
eq("nhuộm không sửa stock cũ", s["shoes/combat"][0].d, null);
s = N.addCopy(s, "shoes/combat");
eq("tiệm bán lại: số +1", N.countOf(s, "shoes/combat"), 2);
let two = N.dyeCopy(s, boots, 1, d0);
eq("có 2 cái: nhuộm 1, giữ 1 màu gốc", two["shoes/combat"].map((c) => c.d), [null, d0]);
eq("nhuộm lại về màu gốc được", N.dyeCopy(two, boots, 1, null)["shoes/combat"].map((c) => c.d), [null, null]);
eq("màu không có trong danh sách của món: chặn", N.dyeCopy(s, boots, 0, "black"), null);
eq("cái thứ 3 không có: chặn", N.dyeCopy(s, boots, 2, d0), null);
eq("màu phụ hỏng: chặn", N.dyeCopy(s, boots, 0, d0, ["đỏ"]), null);
eq("Limited không nhuộm 20 màu: chặn", N.dyeCopy(N.stockFromOwned([limitedItem.code]), limitedItem, 0, "black"), null);
eq("danh sách mã đã có (cho chỗ cũ)", N.ownedOf(two), ["dress/witchDress", "shoes/combat"]);

// đọc từ ván lưu
const raw = { "shoes/combat": [{ d: d0, sub: ["#000000"] }, { d: "black", sub: "x" }, null], "khong/co": [{ d: null }], "dress/witchDress": [] };
eq("ván lưu hỏng: bỏ mã lạ, màu lạ thành gốc, bỏ cái rỗng", N.cleanStock(raw, (c) => byCode[c]),
  { "shoes/combat": [{ d: d0, sub: ["#000000"] }, { d: null, sub: null }] });
eq("ván lưu không phải object: rỗng", N.cleanStock("abc", (c) => byCode[c]), {});

// PR 2: nối vào game
import { wornItems } from "./mang.js";
import { piecesOf } from "./viec.js";
import { payBasket } from "./tiem.js";
const own2 = new Set(["shoes/combat", "dress/witchDress"]);
eq("syncStock: mã mới trong owned thêm 1 cái gốc, mã không còn thì bỏ, cái đã nhuộm giữ",
  N.syncStock({ "shoes/combat": two["shoes/combat"], "top/xx": [N.ORIGINAL()] }, own2),
  { "shoes/combat": [{ d: null, sub: null }, { d: d0, sub: null }], "dress/witchDress": [{ d: null, sub: null }] });
const same0 = { "shoes/combat": [N.ORIGINAL()] };
eq("syncStock: không đổi gì thì trả lại đúng object cũ", N.syncStock(same0, new Set(["shoes/combat"])) === same0, true);
eq("màu gốc: không ghi màu (vẽ theo màu mặc định)", N.copySlot(boots, N.ORIGINAL()), { id: "combat" });
eq("cái đã nhuộm: màu chính = màu nhuộm", N.copySlot(boots, { d: d0, sub: null }).colors[0], N.DYE[d0].hex);
const lk = { shoes: N.copySlot(boots, { d: d0, sub: null }) };
eq("đăng bài tính chỉ số theo màu nhuộm", wornItems(lk, CATALOG)[0].stats, N.dyedStats(boots, d0));
eq("chụp ảnh / Runway tính chỉ số theo màu nhuộm", piecesOf(lk, CATALOG)[0].stats, N.dyedStats(boots, d0));
eq("màu gốc thì chỉ số gốc", wornItems({ shoes: { id: "combat" } }, CATALOG)[0].stats, boots.stats);
eq("fitLook: màu tự chọn kiểu cũ thành cái đầu trong tủ", N.fitLook({ shoes: { id: "combat", colors: ["#123456"] } }, two, (c) => byCode[c]).shoes, { id: "combat" });
eq("fitLook: mặc đúng cái đã nhuộm thì giữ", N.fitLook(lk, two, (c) => byCode[c]).shoes.d, d0);
eq("fitLook: đồ không có trong tủ (mượn) để nguyên", N.fitLook({ dress: { id: "laceDress", colors: ["#111111"] } }, two, (c) => byCode[c]).dress.colors, ["#111111"]);
const sh = { codes: ["shoes/combat"], style: "x" };
const pb = payBasket(["shoes/combat"], sh, 9999, new Set(["shoes/combat"]), CATALOG);
eq("tiệm bán lại món đã có: trả tiền được, ghi vào again", [pb.ok, pb.again], [true, ["shoes/combat"]]);

// nhuộm tóc ở Lumi Curl (10/12): tóc Limited vẽ màu riêng của set, tóc thường theo màu tóc Lina
import { hairHex } from "../lina-hd.js";
const lkH = { hair: { id: "long", color: "#ff9fc0" } };
eq("tóc Limited có màu riêng (vrTwin, galaWaves)", ["hair/vrTwin", "hair/galaWaves"].map((c) => !!byCode[c]?.hairColor), [true, true]);
eq("tóc Limited vẽ màu của set, không theo màu tóc Lina", hairHex(byCode["hair/vrTwin"], lkH), byCode["hair/vrTwin"].hairColor);
eq("tóc thường vẽ màu tóc Lina", hairHex(byCode["hair/long"], lkH), "#ff9fc0");
eq("chỉ tóc Limited có màu riêng (Gala, Virtual, Gothic Rose, Void Sentinel)", CATALOG.filter((i) => i.slot === "hair" && i.hairColor).map((i) => i.id).sort(), ["galaWaves", "grWaves", "vrTwin", "vsWaves"]);

// ── PR 4: bản song song 2 set Special Limited (Clair chốt 10/12) ──
const gown = byCode["dress/galaGown"], wave = byCode["hair/galaWaves"], twin = byCode["hair/vrTwin"], lunarIt = CATALOG.find((i) => i.set === "lunar");
eq("món Gala có bản song song Ngọc lục bảo", N.dyesFor(gown), ["galaAlt"]);
eq("món Virtual có bản song song", N.dyesFor(byCode["top/vrJacket"]), ["virtualAlt"]);
eq("set Limited thường niên chưa có bản song song", N.dyesFor(lunarIt), []);
eq("tóc của set tính là Limited, có bản song song", [N.dyeKind(wave), N.dyesFor(wave)], ["limited", ["galaAlt"]]);
eq("không đổi được sang bản của set khác", N.dyeCopy(N.stockFromOwned([gown.code]), gown, 0, "virtualAlt"), null);
const ps = N.dyeCopy(N.addCopy(N.stockFromOwned([gown.code]), gown.code), gown, 1, "galaAlt");
eq("2 cái: đổi 1 cái, giữ 1 bản gốc", ps[gown.code].map((c) => c.d), [null, "galaAlt"]);
eq("tên thêm tên bản", [N.dyeName(gown.name, "galaAlt", "vi"), N.dyeName(gown.name, "virtualAlt", "en")], [gown.name + " (Ngọc lục bảo)", gown.name + " (Noir Rouge)"]);
eq("bản song song giữ chỉ số gốc", N.dyedStats(gown, "galaAlt"), gown.stats);
eq("mặc bản song song: ô có p", N.copySlot(gown, ps[gown.code][1]), { id: "galaGown", d: "galaAlt", p: 1 });
eq("đọc ván giữ bản song song", N.cleanStock(ps, (c) => byCode[c])[gown.code].map((c) => c.d), [null, "galaAlt"]);
eq("ô tóc bản song song giữ màu tóc Lina", N.hairSlot({ id: "galaWaves", color: "#b9805a" }, { d: "galaAlt" }), { id: "galaWaves", color: "#b9805a", d: "galaAlt", p: 1 });
eq("ô tóc về bản gốc bỏ p", N.hairSlot({ id: "galaWaves", color: "#b9805a", d: "galaAlt", p: 1 }, { d: null }), { id: "galaWaves", color: "#b9805a" });
eq("tóc bản song song vẽ màu riêng", [hairHex(wave, { hair: { id: "galaWaves", color: "#000000", p: 1 } }), hairHex(twin, { hair: { id: "vrTwin", color: "#000000", p: 1 } })], [wave.hairAlt, twin.hairAlt]);
eq("fitLook: không có tóc song song trong tủ thì bỏ p", N.fitLook({ hair: { id: "galaWaves", color: "#b9805a", d: "galaAlt", p: 1 } }, N.stockFromOwned([wave.code]), (c) => byCode[c]).hair, { id: "galaWaves", color: "#b9805a" });
const galaCodes = CATALOG.filter((i) => i.set === "gala").map((i) => i.code);
let full = N.stockFromOwned(galaCodes); for (const c of galaCodes) full = N.dyeCopy(full, byCode[c], 0, "galaAlt");
eq("đủ cả set bản song song", N.parallelDone(full, "gala", galaCodes), true);
eq("thiếu một món bản song song: chưa đủ", N.parallelDone(N.dyeCopy(full, gown, 0, null), "gala", galaCodes), false);

// ca cố ý sai: máy kiểm phải bắt được
eq("CỐ Ý SAI: bản song song đổi chỉ số", N.dyedStats(gown, "galaAlt"), { sweet: 99, chic: 0, cool: 0 }, true);
eq("CỐ Ý SAI: tóc Limited lại theo màu tóc Lina", hairHex(byCode["hair/galaWaves"], lkH), "#ff9fc0", true);
eq("CỐ Ý SAI: bốt nhuộm hồng mà vẫn 3 Cool", N.dyedStats(boots, "pastelPink"), { sweet: 0, chic: 0, cool: 3 }, true);
eq("CỐ Ý SAI: có 2 cái nhuộm 1 mà mất màu gốc", two["shoes/combat"].map((c) => c.d), [d0, d0], true);
eq("CỐ Ý SAI: Runway vẫn tính chỉ số gốc khi mặc đồ nhuộm", piecesOf(lk, CATALOG)[0].stats, boots.stats, true);

console.log(`Nhuộm: đúng ${ok}, sai ${bad}, ca cố ý sai bắt được ${caught}/5`);
console.log(`  món thường ${kinds.normal}, set Limited ${kinds.limited}, tóc ${kinds.hair}`);
if (bad || caught !== 5) process.exit(1);
