// Kiểm bằng máy phần tính toán của Lumi Sparkle: node games/lumi-sparkle/kiem.mjs
// Có một ca cố ý sai ở cuối (phải báo TRƯỢT) để chắc máy kiểm không "đạt hết" vô tội vạ.
import { dayPlan, grade, payFor, levelOf, levelInfo, LEVELS, stockFor, itemOf, fits, CATS, COLLECTIONS, QUESTIONS, OPTIONS, rng, TREND_STYLES, TREND_THEMES, usable } from "./bo-suu-tap.js";
import { cardItems, newBoard, flip, hide, gridFor } from "./lat-hinh.js";
import { makeSave, readSave, endDay, NEW_SAVE, parseBackup, backupText } from "./luu.js";
import { DICTS } from "./chu.js";
import { CORNER, withBonus, missWith, hintFor } from "./goc.js";
import { ICONS } from "./icon.js";
import { TAG_ICONS } from "./icon-trend.js";
import { cornerOf, whyNot, buy, place, decorOf, effects, slotAt, checkCatalog } from "../chung/goc-tiem.js";

let pass = 0, fail = 0;
function eq(name, got, want, expectFail = false) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok !== expectFail) pass++; else { fail++; console.log("TRƯỢT:", name, "→", JSON.stringify(got), "cần", JSON.stringify(want)); }
  if (expectFail) console.log(ok ? "Máy kiểm hỏng: ca cố ý sai lại đạt" : "Ca cố ý sai đã bị bắt đúng.");
}

// ---------- câu hỏi: 60 ngày × 5 cấp, mọi câu phải có đúng 1 món hợp, 3 món nhử không hợp ----------
let bad = [], two = 0, boards = new Set();
for (let lv = 1; lv <= LEVELS.length; lv++) for (let d = 1; d <= 60; d++) {
  const L = levelOf(LEVELS[lv - 1].xp), p = dayPlan(d, L), st = stockFor(L.rarities);
  boards.add(p.board.join(","));
  if (p.collections.length !== COLLECTIONS || new Set(p.board).size !== COLLECTIONS) bad.push(["3 bộ khác nhau", lv, d]);
  for (const c of p.collections) {
    if (c.tags.length === 2) two++;
    if (c.tags.includes("sporty") && c.tags.includes("sports")) bad.push(["cặp trùng nghĩa", lv, d]);
    if (lv < 3 && c.tags.length !== 1) bad.push(["cấp thấp chỉ một nhãn", lv, d]);
    if (c.questions.length !== QUESTIONS) bad.push(["4 câu", lv, d, c.tags]);
    if (new Set(c.questions.map((q) => q.cat)).size !== c.questions.length) bad.push(["ô không lặp", lv, d]);
    for (const q of c.questions) {
      const its = q.options.map(itemOf);
      if (q.options.length !== OPTIONS || new Set(q.options).size !== OPTIONS) bad.push(["4 món khác nhau", lv, d]);
      if (its.filter((it) => fits(it, c.tags)).length !== 1 || !fits(itemOf(q.answer), c.tags)) bad.push(["đúng 1 món hợp", lv, d, c.tags, q]);
      if (!its.every((it) => L.rarities.includes(it.rarity))) bad.push(["độ hiếm theo cấp", lv, d]);
      if (!its.every((it) => CATS.find((x) => x.k === q.cat).slots.includes(it.slot))) bad.push(["món đúng ô", lv, d]);
    }
  }
}
eq("mọi câu hỏi hợp lệ (60 ngày × 5 cấp)", bad.slice(0, 3), []);
eq("từ cấp 3 có trend hai nhãn", two > 0, true);
eq("bảng trend đổi theo ngày (ít nhất 30 kiểu trong 60 ngày × 5 cấp)", boards.size >= 30, true);
eq("cùng ngày cùng cấp ra cùng câu hỏi (tắt game chơi lại vẫn y vậy)", JSON.stringify(dayPlan(7, 1)) === JSON.stringify(dayPlan(7, 1)), true);
eq("cấp 1 chỉ có đồ thường", Object.values(stockFor(levelOf(0).rarities)).flat().every((it) => it.rarity === "common"), true);
eq("mọi trend đơn đều làm được ở cấp 1", [...TREND_STYLES, ...TREND_THEMES].filter((t) => !usable([t], stockFor(["common"]))), []);

// ---------- chấm bộ: đúng ≥ 3/4 là đạt ----------
const col = dayPlan(1, 1).collections[0], A = col.questions.map((q) => q.answer), W = col.questions.map((q) => q.options.find((o) => o !== q.answer));
eq("đúng 4/4 đạt", grade(col, A), { right: 4, of: 4, pass: true });
eq("đúng 3/4 đạt", grade(col, [W[0], A[1], A[2], A[3]]).pass, true);
eq("đúng 2/4 không đạt", grade(col, [W[0], W[1], A[2], A[3]]), { right: 2, of: 4, pass: false });
eq("không trả lời không đạt", grade(col, []).pass, false);

// ---------- tiền: 50 lương + 50 mỗi màn + 30 khi đủ 3 màn ----------
eq("0 màn: chỉ 50 xu", payFor(0).total, 50);
eq("1 màn: 100", payFor(1).total, 100);
eq("2 màn: 150", payFor(2).total, 150);
eq("3 màn: 230 (có thưởng 30)", payFor(3), { wage: 50, commission: 150, bonus: 30, total: 230 });

// ---------- cấp ----------
eq("mốc cấp 0/6/15/30/50", [0, 5, 6, 15, 29, 30, 50, 999].map((x) => levelOf(x).level), [1, 1, 2, 3, 3, 4, 5, 5]);
eq("cặp thẻ 6 → 8 → 10", LEVELS.map((l) => l.pairs), [6, 6, 8, 8, 10]);
eq("lưới thẻ", [6, 8, 10].map(gridFor), [[4, 3], [4, 4], [5, 4]]);

// ---------- lật hình ----------
for (let lv = 1; lv <= 5; lv++) {
  const L = levelOf(LEVELS[lv - 1].xp), st = stockFor(L.rarities), bad2 = [];
  for (let d = 1; d <= 30; d++) for (const c of dayPlan(d, L).collections) {
    const codes = cardItems(c, st, L.pairs, d);
    if (codes.length !== L.pairs || new Set(codes).size !== L.pairs) bad2.push([d, c.tags, codes.length]);
    if (!codes.every((x) => fits(itemOf(x), c.tags))) bad2.push(["món lạc trend", d]);
    if (!c.questions.every((q) => codes.includes(q.answer))) bad2.push(["thiếu món của bộ", d]);
  }
  eq(`cấp ${lv}: đủ ${L.pairs} cặp, toàn món hợp trend, có 4 món của bộ`, bad2.slice(0, 2), []);
}
const codes = ["a", "b", "c"];
let b = newBoard(codes, 3, 5);
const idx = (code) => b.cards.map((c, i) => (c.code === code ? i : -1)).filter((i) => i >= 0);
eq("6 thẻ, mỗi món 2 thẻ", [b.cards.length, idx("a").length], [6, 2]);
eq("lật thẻ đầu", flip(b, idx("a")[0]), "open");
eq("lật lại chính thẻ đó: không tính", flip(b, idx("a")[0]), null);
eq("đúng cặp", flip(b, idx("a")[1]), "pair");
flip(b, idx("b")[0]);
eq("sai cặp", flip(b, idx("c")[0]), "wrong");
eq("đang chờ úp thì không lật thêm", flip(b, idx("c")[1]), null);
hide(b);
eq("úp lại xong thẻ sai đóng", [b.cards[idx("b")[0]].open, b.missed], [false, 1]);
flip(b, idx("b")[0]); flip(b, idx("b")[1]); flip(b, idx("c")[0]);
eq("đủ cặp là thắng", flip(b, idx("c")[1]), "win");
b = newBoard(codes, 2, 5);
flip(b, idx("a")[0]); flip(b, idx("b")[0]); hide(b);
flip(b, idx("a")[0]);
eq("hết lượt sai là thua", flip(b, idx("c")[0]), "lose");
// người chơi nhớ hoàn hảo (thẻ đã thấy thì nhớ) vẫn phải qua được ở mọi cấp
function memoryPlayer(L, seed) {
  const cs = Array.from({ length: L.pairs }, (_, i) => "m" + i), bd = newBoard(cs, L.miss, seed), seen = new Map(), r = rng(seed + 9);
  for (let t = 0; t < 200 && bd.state === "play"; t++) {
    const known = [...seen.entries()].find(([code, s]) => s.size === 2 && !bd.cards[[...s][0]].done);
    let i, j;
    if (known) [i, j] = [...known[1]];
    else {
      const unseen = bd.cards.map((c, k) => k).filter((k) => !bd.cards[k].done && ![...seen.values()].some((s) => s.has(k)));
      i = unseen[Math.floor(r() * unseen.length)];
      const ci = bd.cards[i].code, mate = seen.get(ci);
      if (mate && mate.size === 1) j = [...mate][0];
      else { const rest = unseen.filter((k) => k !== i); j = rest[Math.floor(r() * rest.length)]; }
    }
    for (const k of [i, j]) { const c = bd.cards[k].code; if (!seen.has(c)) seen.set(c, new Set()); seen.get(c).add(k); }
    flip(bd, i); flip(bd, j); hide(bd);
  }
  return bd.state;
}
for (let lv = 1; lv <= 5; lv++) {
  const L = levelInfo(lv), wins = Array.from({ length: 200 }, (_, s) => memoryPlayer(L, s)).filter((x) => x === "win").length;
  eq(`cấp ${lv}: người nhớ tốt thắng phần lớn (≥ 70%)`, wins >= 140, true);
  console.log(`  cấp ${lv}: ${L.pairs} cặp, ${L.miss} lượt sai, người nhớ tốt thắng ${Math.round(wins / 2)}%`);
}

// ---------- ván ----------
const s1 = endDay(NEW_SAVE, { cols: 2, ads: 2, pay: payFor(2) });
eq("hết ca cộng ngày, xu, quảng cáo, bộ đạt", [s1.day, s1.coins, s1.xp, s1.cols, s1.best], [2, 150, 2, 2, 150]);
eq("ván lạ không mở", readSave({ v: 9 }), null);
eq("sao lưu đọc lại y nguyên", parseBackup(backupText(s1)), s1);
eq("file game khác không mở", parseBackup(JSON.stringify({ game: "lumi-boutique", v: 1 })), null);

// ---------- chữ: hai thứ tiếng có cùng khoá ----------
const keys = (o, p = "") => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? keys(v, p + k + ".") : [p + k])).sort();
eq("tiếng Anh và tiếng Việt cùng khoá", keys(DICTS.en).filter((k) => !keys(DICTS.vi).includes(k)).concat(keys(DICTS.vi).filter((k) => !keys(DICTS.en).includes(k))), []);
eq("có tên cho mọi nhãn trend", [...TREND_STYLES, ...TREND_THEMES].filter((t) => !DICTS.vi.tag[t] || !DICTS.en.tag[t]), []);

// ---------- góc Nâng cấp & trang trí ----------
eq("danh mục góc tiệm không lỗi (id trùng, thiếu đồ mặc định, giá)", checkCatalog(CORNER), []);
const cIds = [...CORNER.upgrades.map((u) => u.id), ...CORNER.slots.flatMap((x) => x.items.map((d) => d.id))];
eq("mọi món, mọi chỗ có tên Anh/Việt, nâng cấp có mô tả và icon 16 × 16", [...cIds.filter((id) => !DICTS.vi.corner.names[id] || !DICTS.en.corner.names[id]),
  ...CORNER.slots.map((x) => x.id).filter((id) => !DICTS.vi.corner.slots[id]), ...CORNER.upgrades.map((u) => u.id).filter((id) => !DICTS.vi.corner.desc[id]),
  ...CORNER.upgrades.map((u) => u.id).filter((id) => !ICONS[id] || ICONS[id].length !== 16 || ICONS[id].some((r) => r.length !== 16))], []);
const C0 = cornerOf(readSave({ v: 1, day: 4, coins: 50 }).corner, CORNER);
eq("ván cũ chưa có góc tiệm: trống, tiệm như bản đầu", [C0, decorOf(C0, CORNER)],
  [{ owned: [], decor: {} }, { wall: "wallMint", floor: "floorHoney", lamp: "lampStar", sign: "signLav", plant: "plantNone", rug: "rugNone" }]);
eq("thiếu xu / chưa đủ cấp thì không mua được", [whyNot(C0, CORNER, { coins: 150, lv: 1 }, "camera"), whyNot(C0, CORNER, { coins: 999, lv: 2 }, "ledBoard")], ["coins", "level"]);
let CB = buy(C0, CORNER, { coins: 230, lv: 1 }, "camera");
eq("mua máy ảnh: trừ xu, chụp quảng cáo sai thêm 2 lần", [CB.ok, CB.coins, missWith(levelInfo(1).miss, effects(CB.corner, CORNER))], [true, 30, 12]);
CB = buy(CB.corner, CORNER, { coins: 300, lv: 2 }, "floorTerrazzo");
eq("mua sàn đá mài: đặt vào tiệm luôn; đổi về sàn gỗ được, sàn đá vẫn còn", [decorOf(CB.corner, CORNER).floor, decorOf(place(CB.corner, CORNER, "floorHoney"), CORNER).floor, place(CB.corner, CORNER, "floorHoney").owned.includes("floorTerrazzo")],
  ["floorTerrazzo", "floorHoney", true]);
eq("ván có id lạ / đặt đồ chưa mua: bỏ đi", cornerOf({ owned: ["xyz", "rugLav"], decor: { rug: "rugCheck", wall: "lampGlobe" } }, CORNER), { owned: ["rugLav"], decor: {} });
const FX = effects({ owned: CORNER.upgrades.map((u) => u.id), decor: {} }, CORNER);
eq("đủ 4 nâng cấp: hiệu ứng cộng đúng", FX, { miss: 2, hint: 1, peek: 1, perAd: 10 });
eq("màn LED: 3 màn xong được 230 + 30 xu, không màn nào thì vẫn 50", [withBonus(payFor(3), 3, FX).total, withBonus(payFor(3), 3, FX).led, withBonus(payFor(0), 0, FX).total], [260, 30, 50]);
eq("chưa mua gì thì tiền và lượt sai y như cũ", [withBonus(payFor(2), 2, effects(C0, CORNER)).total, missWith(9, effects(C0, CORNER))], [payFor(2).total, 9]);
let hb = [];
for (let d = 1; d <= 30; d++) for (const c of dayPlan(d, levelOf(0)).collections) for (const q of c.questions) {
  const h = hintFor(q, d);
  if (!h || h === q.answer || !q.options.includes(h) || hintFor(q, d) !== h) hb.push([d, q]);
}
eq("sổ tay trend: luôn gạch một món sai (không bao giờ gạch món đúng), chơi lại gạch y vậy", hb.slice(0, 2), []);
eq("chạm bảng hiệu, cây, thảm, đèn, tường trống chọn đúng chỗ", [slotAt(CORNER, 70, 70).id, slotAt(CORNER, 147, 170).id, slotAt(CORNER, 254, 250).id, slotAt(CORNER, 300, 26).id, slotAt(CORNER, 330, 100).id],
  ["sign", "plant", "rug", "lamp", "wall"]);
eq("góc tiệm đi theo file sao lưu, xong ca vẫn giữ", [parseBackup(backupText(makeSave({ day: 3, corner: CB.corner }))).corner, endDay(makeSave({ corner: CB.corner }), { cols: 1, ads: 1, pay: payFor(1) }).corner], [CB.corner, CB.corner]);
eq("CA CỐ Ý SAI: mua được bóng disco khi mới cấp 1", buy(C0, CORNER, { coins: 9999, lv: 1 }, "lampDisco").ok, true, true);

eq("mọi nhãn trend + tim, đúng, sai có icon pixel 16 × 16", [...TREND_STYLES, ...TREND_THEMES, "life", "right", "wrong"].filter((t) => !TAG_ICONS[t] || TAG_ICONS[t].length !== 16 || TAG_ICONS[t].some((r) => r.length !== 16)), []);

// ca cố ý sai: 2/4 mà đòi đạt
eq("CA CỐ Ý SAI: 2/4 phải đạt", grade(col, [W[0], W[1], A[2], A[3]]).pass, true, true);

console.log(`\n${pass} đạt, ${fail} trượt`);
process.exit(fail ? 1 : 0);
