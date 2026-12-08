// Kiểm bằng máy buff trong ngày (5.2, song/buff.js): node games/fashionista/song/kiem-buff.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as B from "./buff.js";
import { MENU_IDS } from "./mon-quan.js";
import { finishShift, defaultWork, book } from "./lam-them.js";
import { makePost, defaultSocial } from "./mang.js";
import { makeSave, readSave } from "./luu.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}

// món nào cũng có buff, đủ 4 loại
eq("14 món đều có buff", MENU_IDS.every((id) => B.BUFF_IDS.includes(B.buffOf(id))), true);
eq("đủ 4 loại buff", [...new Set(MENU_IDS.map(B.buffOf))].sort(), ["browse", "fans", "shift", "walk"]);
eq("4 món mùa 4 buff khác nhau", new Set(["sakura", "mango", "pumpkin", "ginger"].map(B.buffOf)).size, 4);

// ăn: tối đa 2 buff khác loại, cùng loại thì để dành
let b = B.defaultBuffs();
eq("chưa ăn: không có buff", B.activeBuffs(b, 5), []);
let r = B.eat(b, 5, "espresso"); b = r.b;
eq("uống espresso: Đi nhanh", [r.ok, r.buff, B.activeBuffs(b, 5)], [true, "walk", ["walk"]]);
eq("đi nhanh hơn", B.walkMult(b, 5) > 1, true);
r = B.eat(b, 5, "iced");
eq("cùng loại: không ăn, why same", [r.ok, r.why], [false, "same"]);
r = B.eat(b, 5, "latte"); b = r.b;
eq("khác loại: thêm Lục nhanh", B.activeBuffs(b, 5), ["walk", "browse"]);
eq("lục nhanh: hệ số < 1", B.digMult(b, 5) < 1, true);
r = B.eat(b, 5, "cake");
eq("đủ 2 buff: why full", [r.ok, r.why], [false, "full"]);
eq("không có buff follower thì hệ số 1", B.fansMult(b, 5), 1);
eq("sang ngày khác buff hết", [B.activeBuffs(b, 6), B.walkMult(b, 6)], [[], 1]);
b = B.sleepBuffs(b);
eq("đi ngủ thì hết buff", B.activeBuffs(b, 5), []);
r = B.eat(B.defaultBuffs(), 7, "cake"); r = B.eat(r.b, 7, "croissant");
eq("ngày mới ăn lại được 2 buff", B.activeBuffs(r.b, 7), ["fans", "shift"]);

// ca đôi
const t = (day, h) => ({ day, min: h * 60 });
let s = B.eat(B.defaultBuffs(), 3, "croissant").b;
eq("không buff thì không có ca thêm", B.canExtra(B.defaultBuffs(), defaultWork(), t(3, 10), "cafe", 1).why, "nobuff");
eq("có Ca đôi: làm thêm ở quán 10:00, xong 14:00", [B.canExtra(s, defaultWork(), t(3, 10), "cafe", 1).ok, B.canExtra(s, defaultWork(), t(3, 10), "cafe", 1).end], [true, 14 * 60]);
eq("chưa đủ cấp thì không", B.canExtra(s, defaultWork(), t(3, 14), "curl", 1).why, "locked");
eq("quá muộn (18:00 + 4 tiếng > 21:00)", B.canExtra(s, defaultWork(), t(3, 18), "cafe", 1).why, "late");
eq("sớm quá (6:00)", B.canExtra(s, defaultWork(), t(3, 6), "cafe", 1).why, "early");
const wBook = book(defaultWork(), t(2, 10), "boutique", 2).work;   // hẹn ca Boutique ngày 3
eq("còn ca hẹn hôm nay chưa làm thì làm ca hẹn trước", B.canExtra(s, wBook, t(3, 10), "cafe", 2).why, "booked");
const sUsed = B.useExtra(s, 3);
eq("mỗi ngày một ca thêm", B.canExtra(sUsed, defaultWork(), t(3, 10), "cafe", 1).why, "used");
// ca thêm không xoá ca hẹn ngày mai
const wTmr = book(defaultWork(), t(3, 9), "cafe", 1).work;   // hẹn ca ngày 4
const fin = finishShift(wTmr, "cafe", { served: 5 }, 0, true);
eq("xong ca thêm: ca hẹn ngày mai vẫn còn", fin.work.shift, { job: "cafe", day: 4, asked: 3 });
eq("xong ca thêm: số ca +1", fin.work.jobs.cafe.n, 1);
eq("ca hẹn thường xong thì xoá ca hẹn", finishShift(wTmr, "cafe", { served: 5 }, 0).work.shift, null);

// đăng bài: buff follower
const look = { top: { id: "x" } }, cat = [{ code: "top/x", slot: "top", id: "x", rarity: "common", stats: { sweet: 3, chic: 2, cool: 1 } }];
const p1 = makePost(defaultSocial(), 1, look, cat), p2 = makePost(defaultSocial(), 1, look, cat, "", "", 1.3);
eq("bài thường không có boost", p1.res.boost, undefined);
eq("bài có buff thêm ~30% follower", [p2.res.gained === Math.round(p1.res.gained * 1.3), p2.res.boost > 0], [true, true]);

// ván lưu
const sv = makeSave({}, [], { day: 3, min: 600 }, { buffs: s });
eq("lưu buff", sv.buffs, { day: 3, list: ["shift"], extra: 0 });
eq("ván chưa có buff thì không ghi", "buffs" in makeSave({}, [], { day: 3, min: 600 }, {}), false);
eq("dọn rác buff lạ + bỏ trùng", B.cleanBuffs({ day: 2, list: ["walk", "walk", "fly", "fans", "shift"] }).list, ["walk", "fans"]);

// ca cố ý sai: máy kiểm phải bắt được
eq("CỐ Ý SAI: ăn món thứ 3 khác loại vẫn được", B.eat(B.eat(B.eat(B.defaultBuffs(), 1, "espresso").b, 1, "latte").b, 1, "cake").ok, true, true);

console.log(`Buff: ${ok} đạt, ${bad} sai${caught ? ", ca cố ý sai đã bị bắt" : ", MÁY KIỂM KHÔNG BẮT ĐƯỢC CA CỐ Ý SAI"}`);
if (bad || !caught) process.exit(1);
