// Kiểm bằng máy phần tính toán của Lumis Café: node kiem.mjs
// Có một ca cố ý sai ở cuối (phải báo TRƯỢT) để chắc máy kiểm không "đạt hết" vô tội vạ.
import { DRINKS, drinkOf, addPart, tipFor, clockAt, clockText, SHIFT_SEC, rng, summary, menuOf, buy, pickOrder, UNLOCKS } from "./mon.js";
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
eq("tip theo giây chờ", [0, 15, 16, 30, 31, 45, 46, 300].map((w) => tipFor(w)), [3, 3, 2, 2, 1, 1, 0, 0]);
eq("ca 3 phút, 8:00 → 14:00", [SHIFT_SEC, clockText(clockAt(0)), clockText(clockAt(90)), clockText(clockAt(999))], [180, "8:00", "11:00", "14:00"]);
eq("cùng hạt giống thì cùng chuỗi", [rng(5)(), rng(5)()][0] === [rng(5)(), rng(5)()][1], true);
const sum = summary([{ items: ["latte"], tip: 3 }, { items: ["espresso"], tip: 0 }]);
eq("tổng kết ca", sum, { served: 2, sales: 20, tips: 3, total: 23 });
eq("tổng kết: khách 2 món tính 1 khách, cộng tiền cả 2 món", summary([{ items: ["latte", "cake"], tip: 2 }]), { served: 1, sales: 21, tips: 2, total: 23 });
eq("ván mới", NEW_SAVE, { v: 2, day: 1, coins: 0, served: 0, best: 0, owned: [] });
eq("sang ngày cộng xu, giữ món đã mở", endDay(makeSave({ owned: ["choco"] }), sum), { v: 2, day: 2, coins: 23, served: 2, best: 23, owned: ["choco"] });
eq("ván lạ thì bỏ", [readSave({ v: 9 }), readSave(null), readSave("x")], [null, null, null]);
eq("ván số âm/sai được dọn", readSave({ v: 1, day: -3, coins: "abc", served: 4.7 }), { v: 2, day: 1, coins: 0, served: 4, best: 0, owned: [] });
eq("ván Mốc 1 (v1) lên v2, giữ xu", readSave({ v: 1, day: 6, coins: 210, served: 40, best: 90 }), { v: 2, day: 6, coins: 210, served: 40, best: 90, owned: [] });
eq("món lạ trong owned bị bỏ", readSave({ v: 2, owned: ["choco", "pizza", "choco"] }).owned, ["choco"]);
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
// ca cố ý sai: latte mà thiếu sữa thì KHÔNG được ra latte
eq("CA CỐ Ý SAI", drinkOf(make("hot", "shot")), "latte", true);

console.log(`${pass} đạt, ${fail} trượt`);
process.exit(fail ? 1 : 0);
