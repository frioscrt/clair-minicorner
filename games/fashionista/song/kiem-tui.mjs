// Kiểm bằng máy túi đồ (L.3, song/tui.js) + thực đơn quán (5.1, song/mon-quan.js): node games/fashionista/song/kiem-tui.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as T from "./tui.js";
import { menuToday, MENU_IDS } from "./mon-quan.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}

// thực đơn: 7 quen + 3 mới + 1 món mùa
for (const se of ["spring", "summer", "autumn", "winter"]) eq("thực đơn " + se + " có 11 món", menuToday(se).length, 11);
eq("xuân có Sakura Latte, không có Gingerbread", [menuToday("spring").some((m) => m.id === "sakura"), menuToday("spring").some((m) => m.id === "ginger")], [true, false]);
eq("đủ 16 món (14 món quán + 2 món quầy nước ép)", MENU_IDS.length, 16);

// túi
let b = T.defaultBag();
eq("túi mới chưa mở", b.open, false);
b = T.addItem(b, "latte", 10);
eq("có món đầu thì túi mở", b.open, true);
b = T.addItem(b, "croissant", 10, 2);
b = T.addItem(b, "nope", 10);
eq("món lạ không vào túi", b.items.length, 3);
eq("ngày nhận: còn 3 ngày", T.daysLeft(b.items[0], 10), 3);
eq("ngày thứ 3 (d+2): còn 1 ngày", T.daysLeft(b.items[0], 12), 1);
eq("ngày d+3: hỏng", T.spoiled(b.items[0], 13), true);
eq("ô gộp theo món", T.stacks(b, 10).map((s) => [s.id, s.n]), [["croissant", 2], ["latte", 1]]);
b = T.addItem(b, "croissant", 12);
eq("hôm d+3 croissant cũ hỏng, croissant mới còn", T.stacks(b, 13).map((s) => [s.id, s.left, s.n]), [["croissant", 2, 1], ["croissant", 0, 2], ["latte", 0, 1]]);
eq("đếm món còn tốt", T.count(b, "croissant", 13), 1);
let r = T.useItem(b, "croissant", 11);
eq("dùng món cũ trước", r.bag.items.filter((it) => it.id === "croissant").map((it) => it.day), [10, 12]);
r = T.useItem(b, "latte", 13);
eq("món hỏng không dùng được", r.ok, false);
r = T.tossSpoiled(b, 13);
eq("bỏ món hỏng", [r.n, r.bag.items.length], [3, 1]);
r = T.tossSpoiled(b, 13, "latte");
eq("bỏ món hỏng một loại", [r.n, r.bag.items.length], [1, 3]);
eq("nhắc món sắp hỏng", T.lastDay(b, 12), 3);
// ván lưu hỏng / cũ
eq("ván cũ không có túi", T.cleanBag(undefined), T.defaultBag());
eq("ván lưu bẩn", T.cleanBag({ items: [{ id: "latte", day: "4" }, { id: "x", day: 1 }, null] }), { v: 1, open: true, items: [{ id: "latte", day: 4 }] });

// ca cố ý sai: món nhận hôm qua mà coi là hỏng
eq("CA CỐ Ý SAI", T.spoiled({ id: "latte", day: 9 }, 10), true, true);

console.log(`Túi đồ + thực đơn: ${ok} đúng, ${bad} sai.` + (caught ? " Ca cố ý sai bị bắt (máy kiểm chạy đúng)." : " MÁY KIỂM KHÔNG BẮT ĐƯỢC CA CỐ Ý SAI."));
if (bad || !caught) process.exit(1);
