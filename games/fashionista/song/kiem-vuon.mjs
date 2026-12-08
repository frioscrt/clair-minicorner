// Kiểm bằng máy vườn hoa (L.7, song/vuon.js) + hoa trong túi, tặng hoa: node games/fashionista/song/kiem-vuon.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as V from "./vuon.js";
import * as T from "./tui.js";
import { tasteOf, accepts, giftPts, PTS } from "./than.js";
import { FLOWER } from "./doi-song-npc.js";
import { readSave, makeSave } from "./luu.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}

// 9 loại hoa khớp hoa thích của 9 NPC (Clair chọn A (a))
eq("9 loại hoa", V.FLOWER_IDS.length, 9);
eq("hoa thích của mọi NPC đều trồng được", Object.values(FLOWER).every((f) => V.FLOWERS[f]), true);
eq("mỗi người một loại khác nhau", new Set(Object.values(FLOWER)).size, 9);
for (const se of ["spring", "summer", "autumn", "winter"]) {
  const s = V.seedsToday(5, se);
  eq("kệ hạt " + se + ": 3 loại, đúng mùa, không trùng", [s.length, s.every((f) => V.FLOWERS[f].seasons.includes(se)), new Set(s).size], [3, true, 3]);
}
eq("mỗi loại hoa có bán ít nhất một mùa", V.FLOWER_IDS.every((f) => V.FLOWERS[f].seasons.length), true);
eq("kệ hạt cố định theo ngày", V.seedsToday(12, "summer"), V.seedsToday(12, "summer"));
eq("giá bán một bông = 0,75 giá hạt", [V.sellPrice("rose"), V.sellPrice("daisy")], [30, 15]);

// gieo → tưới → nở (tulip 2 ngày)
let g = V.defaultGarden();
eq("vườn mới 6 luống trống", [g.plots.length, g.plots.every((p) => p === null)], [6, true]);
let r = V.plant(g, 0, "tulip", 10); g = r.garden;
eq("gieo xong: hạt", V.stageOf(g.plots[0], 10), "seed");
eq("gieo lại luống có cây thì không được", V.plant(g, 0, "rose", 10).why, "busy");
r = V.water(g, 0, 10); g = r.garden;
eq("tưới lần 1: còn 1 lần, chưa nở mai", [r.ok, r.left, r.bloomNext], [true, 1, false]);
eq("tưới lần 2 cùng ngày thì không được", V.water(g, 0, 10).why, "done");
eq("ngày 11 chưa tưới: nụ", V.stageOf(g.plots[0], 11), "bud");
r = V.water(g, 0, 11); g = r.garden;
eq("tưới đủ: sáng mai nở", [r.ok, r.bloomNext], [true, true]);
eq("tối ngày 11 vẫn là nụ (nở qua đêm)", V.stageOf(g.plots[0], 11), "bud");
eq("sáng ngày 12 nở", V.stageOf(g.plots[0], 12), "bloom");
eq("hoa nở không cần tưới", V.water(g, 0, 12).why, "bloom");
eq("hoa nở để lâu không héo", V.stageOf(g.plots[0], 30), "bloom");
r = V.harvest(g, 0, 12);
eq("hái: 2 bông tulip, luống trống lại", [r.ok, r.f, r.n, r.garden.plots[0]], [true, "tulip", 2, null]);
eq("hái luống chưa nở thì không được", V.harvest(V.plant(V.defaultGarden(), 1, "rose", 3).garden, 1, 3).ok, false);

// hoa 3 ngày có mầm
g = V.plant(V.defaultGarden(), 2, "rose", 20).garden;
g = V.water(g, 2, 20).garden;
eq("hồng (3 ngày) sau 1 ngày: mầm", V.stageOf(g.plots[2], 21), "sprout");

// héo: quên 2 ngày liền (Clair chọn B (b))
g = V.water(V.plant(V.defaultGarden(), 0, "daisy", 1).garden, 0, 1).garden;   // tưới ngày 1
eq("bỏ ngày 2: chưa héo", V.stageOf(g.plots[0], 2), "bud");
eq("bỏ ngày 2, 3: ngày 3 vẫn kịp tưới", [V.stageOf(g.plots[0], 3), V.dryOn(g.plots[0])], ["bud", 3]);
eq("sáng ngày 3 nhắc luống sắp héo", V.dryingToday(g, 3), 1);
eq("bỏ ngày 2, 3: sáng ngày 4 héo", V.stageOf(g.plots[0], 4), "dead");
eq("luống héo không tưới được", V.water(g, 0, 4).why, "dead");
r = V.clear(g, 0, 4);
eq("dọn luống héo: trống lại, mất hạt", [r.ok, r.garden.plots[0]], [true, null]);
g = V.plant(V.defaultGarden(), 0, "daisy", 1).garden;   // gieo mà không tưới
eq("gieo không tưới: ngày 4 héo", V.stageOf(g.plots[0], 4), "dead");
eq("đếm luống đang lớn / cần tưới", [V.growing(g, 2), V.thirsty(g, 2), V.thirsty(g, 4)], [1, 1, 0]);

// túi đồ: hoa tươi 3 ngày, hạt không hỏng
let b = T.addItem(T.defaultBag(), V.flowerItem("tulip"), 12, 2);
b = T.addItem(b, V.seedItem("rose"), 12);
eq("hoa và hạt vào túi", [T.kindOf("fl_tulip"), T.kindOf("sd_rose"), b.items.length], ["flower", "seed", 3]);
eq("hoa tươi 3 ngày", [T.daysLeft(b.items[0], 14), T.spoiled(b.items[0], 15)], [1, true]);
eq("hạt không hỏng", T.spoiled(b.items[2], 99), false);
eq("mã lạ không vào túi", T.known("fl_nope"), false);

// tặng: hoa thích +50, hoa khác +20, không ai ghét hoa, gói hạt không tặng
eq("Mira thích tulip", [tasteOf("mira", "fl_tulip"), giftPts("mira", "fl_tulip")], ["love", PTS.giftLove]);
eq("Mira nhận hồng: thường", [tasteOf("mira", "fl_rose"), giftPts("mira", "fl_rose")], ["ok", PTS.giftOk]);
eq("Willow thích cúc dại", tasteOf("willow", "fl_daisy"), "love");
eq("gói hạt không tặng được", accepts("kai", "sd_sunflower"), false);
eq("hoa tặng được", accepts("willow", "fl_daisy"), true);

// ván lưu
eq("ván cũ không có vườn", V.cleanGarden(undefined), V.defaultGarden());
eq("ván lưu bẩn", V.cleanGarden({ plots: [{ f: "tulip", day: "3", n: 1, last: 3 }, { f: "cactus" }, null, 5], willow: 1 }).plots.slice(0, 3), [{ f: "tulip", day: 3, n: 1, last: 3 }, null, null]);
const life = { day: 5, min: 600, lastMorning: 5 };
const gs = V.plant(V.defaultGarden(), 3, "lily", 5).garden;
eq("lưu rồi đọc lại giữ vườn", readSave(JSON.parse(JSON.stringify(makeSave({}, [], life, { garden: gs })))).garden?.plots[3], { f: "lily", day: 5, n: 0, last: 0 });
eq("ván chưa gieo thì không ghi trường garden", "garden" in makeSave({}, [], life, { garden: V.defaultGarden() }), false);

// ca cố ý sai: hoa nở ngay trong ngày tưới đủ
eq("CA CỐ Ý SAI", V.stageOf({ f: "tulip", day: 10, n: 2, last: 11 }, 11), "bloom", true);

console.log(`Vườn hoa: ${ok} đúng, ${bad} sai.` + (caught ? " Ca cố ý sai bị bắt (máy kiểm chạy đúng)." : " MÁY KIỂM KHÔNG BẮT ĐƯỢC CA CỐ Ý SAI."));
if (bad || !caught) process.exit(1);
