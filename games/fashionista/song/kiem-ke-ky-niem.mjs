// Kiểm bằng máy kệ kỷ niệm L.10 (song/ke-ky-niem.js) + ô ma-nơ-canh trong ván: node games/fashionista/song/kiem-ke-ky-niem.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import { shelfItems, shelfAt, shelfGo, shelfKey, RIVAL_CUPS, SX, SW, BOARD, SHELF_END } from "./ke-ky-niem.js";
import { ALL_RIVALS } from "./thi.js";
import { KEEPS } from "./thanh-tuu.js";
import { cleanHouse } from "./nha.js";
import { GALW, CAMERA_X, frameX, FW } from "./trung-bay.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const have = (items) => items.filter((x) => x.have && x.kind !== "board").map((x) => x.id);

// ---- danh sách ----
eq("9 cúp, đủ 9 đối thủ, không trùng", RIVAL_CUPS.map((r) => r.id).sort(), ALL_RIVALS.map((r) => r.id).sort());
eq("món kỷ niệm trên kệ đúng 4 món của thành tựu", ["fwTrophy", "goldPot", "coffeeBar", "lumiFrame"].sort(), Object.values(KEEPS).sort());
const it0 = shelfItems();
eq("ván mới: 15 món (9 cúp, bìa, cúp FW, 3 kỷ niệm, bảng)", it0.length, 15);
eq("ván mới: chưa có món nào", have(it0), []);
eq("ván mới: bảng 0 huy chương", it0.find((x) => x.kind === "board").meds, []);

// ---- theo ván ----
eq("thắng Coco + Nova thì có 2 cúp đó", have(shelfItems({ wins: { coco: 1, nova: 3 } })), ["cup:coco", "cup:nova"]);
eq("Shika lưu với id celeste", have(shelfItems({ wins: { celeste: 1 } })), ["cup:celeste"]);
eq("số trận thắng 0 không tính", have(shelfItems({ wins: { coco: 0 } })), []);
eq("vô địch FW thì có bìa + cúp FW", have(shelfItems({ fwTitles: 1 })), ["cover", "fwTrophy"]);
eq("món kỷ niệm fwTrophy (thành tựu) thì có cúp, chưa có bìa", have(shelfItems({ keep: ["fwTrophy"] })), ["fwTrophy"]);
eq("3 món kỷ niệm đọc từ ach.keep", have(shelfItems({ keep: ["goldPot", "lumiFrame"] })), ["goldPot", "lumiFrame"]);
eq("bảng thành tựu giữ huy chương + tổng", (({ meds, total }) => [meds, total])(shelfItems({ meds: ["g", "b"], total: 40 }).find((x) => x.kind === "board")), [["g", "b"], 40]);
eq("khoá vẽ lại đổi khi thêm cúp", shelfKey(shelfItems()) !== shelfKey(shelfItems({ wins: { jade: 1 } })), true);

// ---- chỗ đặt ----
const all = shelfItems({});
eq("kệ nằm sau bục máy ảnh của Kai, sau khung ảnh cuối", SX > CAMERA_X + 30 && SX > frameX(9) + FW, true);
eq("phòng nối dài tới hết kệ + bảng", [GALW, SHELF_END, BOARD.x + BOARD.w < GALW - 20, SX + SW < BOARD.x], [1300, 1300, true, true]);
eq("món không chồng lên nhau", all.every((a, i) => all.every((b, j) => i === j || a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y)), true);
eq("chạm giữa cúp Coco ra cúp Coco", shelfAt(all, all[0].x + 8, all[0].y + 10).id, "cup:coco");
eq("chạm khoảng tường trống không ra món", shelfAt(all, SX - 40, 60), null);
eq("chỗ Lina đứng nằm trong phòng", all.every((x) => shelfGo(x) > 24 && shelfGo(x) < GALW - 24), true);

// ---- ma-nơ-canh trong ván ----
const lk = { top: { id: "crop", colors: ["#fff"] } };
eq("ván cũ không có mq: giữ như cũ", cleanHouse({ bought: 3, use: {} }).mq, undefined);
eq("mq giữ bộ đã chọn, ô trống là null", cleanHouse({ bought: 3, use: {}, mq: [null, lk, "rác"] }).mq, [null, lk, null]);
eq("mq toàn null thì không ghi", "mq" in cleanHouse({ bought: 3, use: {}, mq: [null, null, null] }), false);

// ---- ca cố ý sai: chưa thắng ai mà đòi có cúp Bella ----
eq("CA CỐ Ý SAI: ván mới có cúp Bella", have(shelfItems({})), ["cup:bella"], true);

console.log(`kệ kỷ niệm: ${ok} đạt, ${bad} sai${caught ? ", ca cố ý sai bị bắt đúng" : ", CA CỐ Ý SAI KHÔNG BỊ BẮT"}`);
if (bad || !caught) process.exit(1);
