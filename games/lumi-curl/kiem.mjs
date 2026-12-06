// Kiểm bằng máy phần tính toán của Lumi Curl: node games/lumi-curl/kiem.mjs
// Có một ca cố ý sai ở cuối (phải báo TRƯỢT) để chắc máy kiểm không "đạt hết" vô tội vạ.
import { CUTS, FORMS, COLORS, ACCS, showId, wash, dry, cut, perm, dye, style, accessorize, cutsFrom, ready, score, payFor, servicesFor } from "./dich-vu.js";
import { LEVELS, levelOf, TOOLS, toolOpen, colorsFor, makeGuest, guestsFor, summary } from "./khach.js";
import { readSave, makeSave, endDay, parseBackup, backupText, NEW_SAVE } from "./luu.js";
import { DICTS } from "./chu.js";
import { CATALOG } from "../fashionista/lina-hd.js";
import { CORNER } from "./goc.js";
import { cornerOf, find, whyNot, buy, place, decorOf, effects, slotAt, checkCatalog } from "../chung/goc-tiem.js";

let pass = 0, fail = 0;
function eq(name, got, want, expectFail = false) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok !== expectFail) pass++; else { fail++; console.log("TRƯỢT:", name, "→", JSON.stringify(got), "cần", JSON.stringify(want)); }
  if (expectFail) console.log(ok ? "Máy kiểm hỏng: ca cố ý sai lại đạt" : "Ca cố ý sai đã bị bắt đúng.");
}
const has = (slot, id) => CATALOG.some((it) => it.slot === slot && it.id === id);

// kho Fashionista còn đủ kiểu tóc và phụ kiện mình dùng
eq("mọi kiểu cắt, búi/tết có trong kho tóc Fashionista", [...Object.keys(CUTS), ...Object.keys(FORMS), "wavyLong", "curlyLong", "cCurl"].filter((id) => !has("hair", id)), []);
eq("mọi phụ kiện tóc có trong kho Fashionista", ACCS.filter((a) => !has(...a.split("/"))), []);

const H0 = { cut: "long", tex: "straight", form: null, acc: null, color: "brown", washed: false, wet: false, treat: false };
// thứ tự làm
eq("chưa gội thì không cắt được", cut(H0, "bob").why, "washFirst");
const w = wash(H0).h;
eq("gội xong: sạch, ướt", [w.washed, w.wet, w.treat], [true, true, false]);
eq("gội kèm ủ hấp", wash(H0, true).h.treat, true);
eq("cắt dài xuống bob được", cut(w, "bob").h.cut, "bob");
eq("không cắt dài ra được", cut(cut(w, "bob").h, "long").why, "cantGrow");
eq("cắt ngang vai từ tóc dài được", cut(w, "straightMed").ok, true);
eq("tóc ngắn không uốn được", perm(cut(w, "bob").h, "wavy").why, "tooShort");
eq("tóc ngang vai không uốn xoăn được", perm(cut(w, "straightMed").h, "curly").why, "curlyLong");
eq("uốn sóng tóc dài ra wavyLong", showId(perm(w, "wavy").h), "wavyLong");
eq("uốn sóng tóc ngang vai ra cCurl", showId(perm(cut(w, "layeredMed").h, "wavy").h), "cCurl");
eq("cắt ngắn thì mất phần uốn", cut(perm(w, "curly").h, "pixie").h.tex, "straight");
eq("nhuộm làm tóc ướt lại", dye(dry(w).h, "blonde").h.wet, true);
eq("đang ướt thì chưa búi được", style(w, "highPony").why, "dryFirst");
const d = dry(w).h;
eq("sấy xong là khô", ready(d), true);
eq("chưa sấy thì chưa xong", ready(w), false);
eq("búi xong hiện kiểu búi", showId(style(d, "bunHigh").h), "bunHigh");
eq("tóc ngang vai không buộc đuôi ngựa cao được", style(dry(cut(w, "straightMed").h).h, "highPony").why, "tooShortForm");
eq("chun buộc cần buộc tóc trước", accessorize(d, "tie/scrunchie").why, "tieNeedsForm");
eq("gỡ búi thì chun buộc rơi theo", style(accessorize(style(d, "highPony").h, "tie/scrunchie").h, null).h.acc, null);
eq("đang búi thì không cắt được", cut(style(d, "bunLow").h, "bob").why, "formOn");
eq("cắt từ ngang vai chỉ ra kiểu ≤ ngang vai", cutsFrom({ ...H0, cut: "flip" }).every((c) => CUTS[c] <= 3), true);

// chấm sao
const want = { ...d, cut: "bob", color: "brown" };
eq("đúng y ảnh: 3 sao", score(dry(cut(w, "bob").h).h, want).stars, 3);
eq("cắt lố (pixie thay vì bob): cùng nhóm ngắn, 2 sao", score(dry(cut(w, "pixie").h).h, want).stars, 2);
eq("không cắt gì (vẫn dài): 1 sao", score(d, want).stars, 1);
eq("quên ủ hấp khách xin: đúng dáng nhưng chỉ 2 sao", score(dry(cut(w, "bob").h).h, { ...want, treat: true }).stars, 2);
eq("sai màu: không 3 sao", score(dye(dry(cut(w, "bob").h).h, "black").h, want).stars < 3, true);
eq("tóc uốn dài: kiểu cắt dài nào cũng ra cùng hình", showId({ ...H0, cut: "himeLong", tex: "wavy" }) === showId({ ...H0, cut: "long", tex: "wavy" }), true);

// tiền
eq("gội + cắt + sấy, 3 sao: 30 xu + tip 25", payFor(["wash", "cut", "dry"], 3), { fee: 30, tip: 25, base: 30 });
eq("nhiều dịch vụ tối đa 60 xu", payFor(["wash", "treat", "cut", "perm", "dye", "updo", "acc", "dry"], 3).fee, 60);
eq("2 sao lấy 75%, 1 sao 50%", [payFor(["wash", "cut", "dry"], 2).fee, payFor(["wash", "cut", "dry"], 1).fee], [25, 15]);
eq("dịch vụ cần: dài → bob nhuộm vàng", servicesFor(H0, { ...H0, cut: "bob", color: "blonde" }), ["wash", "cut", "dye", "dry"]);

// cấp và mở dịch vụ
eq("cấp 1 có 3 khách", levelOf(0).guests, 3);
eq("mốc cấp", LEVELS.map((L) => [L.xp, L.guests]), [[0, 3], [9, 4], [24, 5], [45, 6], [72, 7]]);
eq("cấp 1 chỉ mở gội, cắt, sấy", TOOLS.filter((t) => toolOpen(t.id, 1)).map((t) => t.id), ["wash", "cut", "dry"]);
eq("cấp 5 có màu pastel", colorsFor(5).includes("pink") && !colorsFor(4).includes("pink"), true);

// khách: 300 khách mỗi cấp, ảnh mẫu luôn làm được bằng dịch vụ đã mở và luôn đổi dáng
for (let lv = 1; lv <= 5; lv++) {
  let bad = [];
  for (let s = 1; s <= 300; s++) {
    const q = makeGuest(s * 31 + lv, lv), f = q.from, t = q.want;
    if (showId(t) === showId(f)) bad.push([s, "không đổi dáng"]);
    if (CUTS[t.cut] > CUTS[f.cut]) bad.push([s, "dài ra"]);
    for (const sv of q.services) {
      const tool = sv === "treat" ? "wash" : sv === "straighten" ? "perm" : sv;
      if (!toolOpen(tool, lv)) bad.push([s, "dịch vụ chưa mở " + sv]);
    }
    if (t.color !== f.color && !colorsFor(lv).includes(t.color)) bad.push([s, "màu chưa mở"]);
    // làm thử đúng các bước: phải ra 3 sao
    let h = wash(f, t.treat).h;
    if (t.cut !== h.cut) h = cut(h, t.cut).h;
    if (t.tex !== h.tex) { const r = perm(h, t.tex); if (r.ok) h = r.h; }
    if (t.color !== h.color) h = dye(h, t.color).h;
    h = h.wet ? dry(h).h : h;
    if (t.form) h = style(h, t.form).h;
    if (t.acc) h = accessorize(h, t.acc).h;
    if (score(h, t).stars !== 3) bad.push([s, "làm đúng mà không 3 sao", showId(h), showId(t)]);
  }
  eq(`cấp ${lv}: 300 khách đều làm được 3 sao bằng dịch vụ đã mở`, bad.slice(0, 3), []);
}
eq("cùng ngày cùng cấp ra cùng khách", JSON.stringify(guestsFor(4, 5, 3)) === JSON.stringify(guestsFor(4, 5, 3)), true);
eq("tổng kết ngày", summary([{ stars: 3, fee: 30, tip: 25 }, { stars: 1, fee: 15, tip: 0 }]), { served: 2, stars: 4, fees: 45, tips: 25, total: 70 });

// ván lưu
eq("ván mới ngày 1", [NEW_SAVE.day, NEW_SAVE.coins], [1, 0]);
eq("xong ngày cộng xu, sao", endDay(NEW_SAVE, { total: 70, stars: 4, served: 2 }), makeSave({ day: 2, coins: 70, xp: 4, served: 2, best: 70 }));
eq("sao lưu rồi mở lại y nguyên", parseBackup(backupText(makeSave({ day: 9, coins: 300, xp: 50 }))), makeSave({ day: 9, coins: 300, xp: 50 }));
eq("file của game khác không mở", parseBackup(JSON.stringify({ game: "lumi-boutique", v: 1, day: 3 })), null);
eq("ván hỏng không đọc", readSave({ v: 9 }), null);

// chữ: tiếng Anh, tiếng Việt đủ khoá như nhau
const keys = (o, p = "") => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? keys(v, p + k + ".") : [p + k])).sort();
eq("chữ Anh/Việt đủ khoá như nhau", keys(DICTS.en).filter((k) => !keys(DICTS.vi).includes(k)).concat(keys(DICTS.vi).filter((k) => !keys(DICTS.en).includes(k))), []);
eq("mọi kiểu cắt, búi, màu, phụ kiện có tên", [...Object.keys(CUTS).filter((c) => !DICTS.vi.cuts[c]), ...Object.keys(FORMS).filter((c) => !DICTS.vi.forms[c]), ...Object.keys(COLORS).filter((c) => !DICTS.vi.colors[c]), ...ACCS.filter((c) => !DICTS.vi.accs[c])], []);
eq("chữ tiếng Việt không lẫn ký tự Hàn/Trung/Nhật", /[぀-ヿ㐀-鿿가-힯]/.test(JSON.stringify(DICTS.vi)), false);

// góc Nâng cấp & trang trí
eq("danh mục góc tiệm không lỗi (id trùng, thiếu đồ mặc định, giá)", checkCatalog(CORNER), []);
const allIds = [...CORNER.upgrades.map((u) => u.id), ...CORNER.slots.flatMap((s) => s.items.map((d) => d.id))];
eq("mọi món, mọi chỗ có tên Anh/Việt, nâng cấp có mô tả", [...allIds.filter((id) => !DICTS.vi.corner.names[id] || !DICTS.en.corner.names[id]),
  ...CORNER.slots.map((s) => s.id).filter((id) => !DICTS.vi.corner.slots[id]), ...CORNER.upgrades.map((u) => u.id).filter((id) => !DICTS.vi.corner.desc[id])], []);
let C0 = cornerOf(undefined, CORNER);
eq("ván cũ chưa có góc tiệm: trống, đồ mặc định", [C0, decorOf(C0, CORNER).wall], [{ owned: [], decor: {} }, "wallMint"]);
eq("thiếu xu không mua được", whyNot(C0, CORNER, { coins: 50, lv: 1 }, "dryerPro"), "coins");
eq("chưa đủ cấp không mua được", whyNot(C0, CORNER, { coins: 999, lv: 1 }, "teaCorner"), "level");
let B = buy(C0, CORNER, { coins: 200, lv: 1 }, "dryerPro");
eq("mua máy sấy: trừ xu, sấy nhanh gấp đôi", [B.ok, B.coins, effects(B.corner, CORNER)], [true, 50, { drySpeed: 1 }]);
eq("đã có thì không mua lại", whyNot(B.corner, CORNER, { coins: 999, lv: 5 }, "dryerPro"), "owned");
B = buy(B.corner, CORNER, { coins: 500, lv: 2 }, "wallPink");
eq("mua giấy dán tường: đặt vào tiệm luôn", decorOf(B.corner, CORNER).wall, "wallPink");
eq("đổi về đồ mặc định được, món đã mua vẫn còn", [decorOf(place(B.corner, CORNER, "wallMint"), CORNER).wall, place(B.corner, CORNER, "wallMint").owned.includes("wallPink")], ["wallMint", true]);
eq("chưa mua thì không đặt được", decorOf(place(B.corner, CORNER, "wallSky"), CORNER).wall, "wallPink");
eq("ván có id lạ / đặt đồ chưa mua: bỏ đi", cornerOf({ owned: ["xyz", "rugRound"], decor: { rug: "rugStripe", wall: "lampBulb" } }, CORNER), { owned: ["rugRound"], decor: {} });
let C2 = { owned: ["comfyChair", "teaCorner"], decor: {} };
eq("ghế êm + trà cộng tip", effects(C2, CORNER), { tip2: 5, tip3: 15 });
eq("chạm vào đèn chọn đèn, không chọn tường", [slotAt(CORNER, 124, 30).id, slotAt(CORNER, 300, 30).id, slotAt(CORNER, 230, 250).id], ["lamp", "wall", "rug"]);
eq("góc tiệm đi theo ván và file sao lưu", parseBackup(backupText(makeSave({ day: 3, coins: 10, corner: B.corner }))).corner, B.corner);
eq("xong ngày giữ nguyên góc tiệm", endDay(makeSave({ corner: B.corner }), { total: 5, stars: 1, served: 1 }).corner, B.corner);

// ca cố ý sai
eq("CA CỐ Ý SAI: cắt dài ra được", cut(cut(w, "bob").h, "long").ok, true, true);
eq("CA CỐ Ý SAI: mua được món chưa đủ cấp", buy(C0, CORNER, { coins: 9999, lv: 1 }, "lampChand").ok, true, true);

console.log(`\n${pass} đạt, ${fail} trượt`);
process.exit(fail ? 1 : 0);
