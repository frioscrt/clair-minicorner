// Kiểm bằng máy phần tính toán của Lumis Café: node kiem.mjs
// Có một ca cố ý sai ở cuối (phải báo TRƯỢT) để chắc máy kiểm không "đạt hết" vô tội vạ.
import { DRINKS, drinkOf, addPart, tipFor, clockAt, clockText, SHIFT_SEC, rng, summary } from "./mon.js";
import { readSave, makeSave, endDay, parseBackup, backupText, NEW_SAVE } from "./luu.js";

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
eq("tip theo giây chờ", [0, 15, 16, 30, 31, 45, 46, 300].map(tipFor), [3, 3, 2, 2, 1, 1, 0, 0]);
eq("ca 3 phút, 8:00 → 14:00", [SHIFT_SEC, clockText(clockAt(0)), clockText(clockAt(90)), clockText(clockAt(999))], [180, "8:00", "11:00", "14:00"]);
eq("cùng hạt giống thì cùng chuỗi", [rng(5)(), rng(5)()][0] === [rng(5)(), rng(5)()][1], true);
const sum = summary([{ drink: "latte", tip: 3 }, { drink: "espresso", tip: 0 }]);
eq("tổng kết ca", sum, { served: 2, sales: 20, tips: 3, total: 23 });
eq("ván mới", NEW_SAVE, { v: 1, day: 1, coins: 0, served: 0, best: 0 });
eq("sang ngày cộng xu", endDay(NEW_SAVE, sum), { v: 1, day: 2, coins: 23, served: 2, best: 23 });
eq("ván lạ thì bỏ", [readSave({ v: 9 }), readSave(null), readSave("x")], [null, null, null]);
eq("ván số âm/sai được dọn", readSave({ v: 1, day: -3, coins: "abc", served: 4.7 }), { v: 1, day: 1, coins: 0, served: 4, best: 0 });
eq("sao lưu rồi mở lại", parseBackup(backupText(makeSave({ day: 5, coins: 99 }))), makeSave({ day: 5, coins: 99 }));
eq("file sao lưu của Fashionista thì không nhận", parseBackup(JSON.stringify({ game: "fashionista", v: 1, day: 3 })), null);
eq("mọi món đều có giá dương", Object.values(DRINKS).every((d) => d.price > 0), true);
// ca cố ý sai: latte mà thiếu sữa thì KHÔNG được ra latte
eq("CA CỐ Ý SAI", drinkOf(make("hot", "shot")), "latte", true);

console.log(`${pass} đạt, ${fail} trượt`);
process.exit(fail ? 1 : 0);
