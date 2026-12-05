// Kiểm đồng hồ và ván lưu bằng máy: node games/fashionista/song/kiem-gio.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được nó, nếu không thì chính máy kiểm hỏng.
import { START, advance, sleep, morningDue, clockText, makeClock, norm, skyAt, MAX_STEP_MS } from "./dong-ho.js";
import { makeSave, readSave, parseBackup, backupText, backupName, backupNote } from "./luu.js";

let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++; else { fail++; console.log("  SAI:", name, "\n    ra  ", JSON.stringify(got), "\n    cần ", JSON.stringify(want)); }
  return ok;
}
const r = (t) => ({ day: t.day, min: Math.round(t.min * 1000) / 1000 });

// 1 phút thật = 1 giờ game
let t = { day: 1, min: 480 }, c = makeClock(t);
for (let i = 0; i < 60 * 4; i++) c.tick(250);           // 60 giây thật, từng nhịp 0,25 s
eq("60 giây thật = 1 giờ game", r(c.t), { day: 1, min: 540 });
eq("1 nhịp quá dài bị chặn", r(advance({ day: 1, min: 0 }, 60000)), { day: 1, min: MAX_STEP_MS / 1000 });
eq("tick âm/không có thì đứng yên", r(advance({ day: 1, min: 100 }, -5)), { day: 1, min: 100 });

// qua nửa đêm
eq("23:59 + 2 phút game = ngày 2, 0:01", r(norm({ day: 1, min: 1439 + 2 })), { day: 2, min: 1 });

// dừng khi có lý do
c = makeClock({ day: 3, min: 600 });
c.hold("wardrobe"); c.tick(200);
eq("mở phòng thử đồ thì đứng", r(c.t), { day: 3, min: 600 });
c.hold("hidden"); c.release("wardrobe"); c.tick(200);
eq("còn một lý do (đổi tab) vẫn đứng", r(c.t), { day: 3, min: 600 });
c.release("hidden"); c.tick(200);
eq("hết lý do thì chạy", r(c.t), { day: 3, min: 600.2 });

// ngủ
eq("ngủ 22:00 ngày 1 → 7:00 ngày 2", sleep({ day: 1, min: 22 * 60 }), { day: 2, min: 420 });
eq("ngủ 2:00 ngày 2 (thức qua đêm) → 7:00 ngày 2", sleep({ day: 2, min: 120 }), { day: 2, min: 420 });
eq("ngủ trưa 13:00 ngày 4 → 7:00 ngày 5", sleep({ day: 4, min: 13 * 60 }), { day: 5, min: 420 });
eq("ngủ đúng 7:00 → 7:00 hôm sau", sleep({ day: 1, min: 420 }), { day: 2, min: 420 });

// quà buổi sáng tính theo ngày game
eq("ngày 2 chưa nhận", morningDue({ day: 2, min: 420 }, 1), true);
eq("ngày 2 nhận rồi", morningDue({ day: 2, min: 600 }, 2), false);

// chữ đồng hồ
eq("0:00", clockText({ day: 1, min: 0 }), "12:00 AM");
eq("7:05", clockText({ day: 1, min: 425.9 }), "7:05 AM");
eq("13:30", clockText({ day: 1, min: 810 }), "1:30 PM");

// trời
eq("trưa không tối", skyAt(12 * 60).dark, 0);
eq("nửa đêm tối", skyAt(0).dark > 0.5, true);

// ván lưu
const look = { skin: "#ffe1cf" }, closet = [look];
const s3 = makeSave(look, closet, { day: 5, min: 123.456, lastMorning: 5 });
eq("lưu rồi đọc lại", readSave(JSON.parse(JSON.stringify(s3))), { look, closet, life: { day: 5, min: 123.46, lastMorning: 5 } });
eq("ván cũ v2 giữ look, giờ bắt đầu 8:00 ngày 1", readSave({ v: 2, look, closet }), { look, closet, life: { ...START, lastMorning: 0 } });
eq("không phải ván", readSave({ v: 9 }), null);
eq("file sao lưu đọc lại được", parseBackup(backupText(s3))?.life.day, 5);
eq("file của game khác bị từ chối", parseBackup(JSON.stringify({ game: "sunny-farm", v: 3 })), null);
eq("file hỏng bị từ chối", parseBackup("{abc"), null);
eq("tên file", backupName(new Date(2026, 11, 5)), "fashionista-backup-2026-12-05.json");
eq("ghi chú sao lưu", backupNote(10 * 864e5, 1), "Last backup: 9 days ago · time for a new one.");

const real = { pass, fail };
// ---- ca cố ý sai: phải trượt ----
const caught = !eq("(cố ý sai) 60 giây thật = 2 giờ game", r(advance({ day: 1, min: 0 }, 250)), { day: 1, min: 0.5 });
console.log(`\n${real.pass} ca đúng, ${real.fail} ca sai. Ca cố ý sai ${caught ? "bị bắt đúng" : "KHÔNG bị bắt: máy kiểm hỏng"}.`);
process.exit(real.fail || !caught ? 1 : 0);
