// Kiểm bằng máy nhiệm vụ ngày (4.3, song/nhiem-vu.js): node games/fashionista/song/kiem-nhiem-vu-ngay.mjs
// Bốc việc theo ngày, làm xong việc, chuỗi 7 ngày ra quà lớn. Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import * as Q from "./nhiem-vu.js";
import { STRINGS } from "./chu.js";
import "./chu-nhiem-vu.js";
import "./chu-chapter-3.js";   // C3.3: chữ việc ngày "Ghé Coral"
import "./chu-vuon.js";   // L.7: chữ việc ngày "Tưới vườn"

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const grp = (id) => Q.questById(id).group;

// bốc việc
const a = Q.pickDaily(10, 1), b = Q.pickDaily(10, 1);
eq("cùng ngày bốc cùng việc", a, b);
eq("bốc đúng DAILY_N việc", a.length, Q.DAILY_N);
eq("các việc khác nhóm", new Set(a.map(grp)).size, a.length);
let allOk = true, talks = 0;
for (let d = 1; d <= 300; d++) {
  const ids = Q.pickDaily(d, 1);
  if (ids.length !== Q.DAILY_N || new Set(ids.map(grp)).size !== ids.length) allOk = false;
  if (ids.includes("dBuy")) allOk = false;   // việc cũ đã nghỉ
  if (ids.some((id) => Q.questById(id).lv > 1)) allOk = false;
  talks += ids.filter((id) => grp(id) === "talk").length;
}
eq("300 ngày ở cấp 1: luôn DAILY_N việc khác nhóm, không có việc cấp cao", allOk, true);
eq("có ngày có việc nói chuyện", talks > 0, true);
eq("điều kiện game chặn việc", Q.pickDaily(5, 5, (d) => d.id === "dDig"), ["dDig"]);
eq("không còn việc nào làm được thì rỗng", Q.pickDaily(5, 5, () => false), []);
const prev = Q.pickDaily(7, 1), nx = Q.pickDaily(8, 1, () => true, prev);
eq("tránh lặp việc hôm qua (trừ việc prio)", nx.some((id) => prev.includes(id) && !Q.questById(id).prio), false);
eq("ít việc quá thì lặp vẫn được", Q.pickDaily(8, 1, (d) => ["dDig", "dShoot"].includes(d.id), ["dDig", "dShoot"]).sort(), ["dDig", "dShoot"]);

// 09/12: việc chạm mọi cơ chế
eq("cấp 4 chưa có gacha viên nang (khoá tới cấp 5)", (() => { for (let d = 1; d <= 400; d++) if (Q.pickDaily(d, 4).includes("dCapsule")) return true; return false; })(), false);
eq("cấp 5 có ngày ra gacha viên nang", (() => { for (let d = 1; d <= 400; d++) if (Q.pickDaily(d, 5, (x) => x.id !== "dGacha").includes("dCapsule")) return true; return false; })(), true);
eq("cấp 1 không có tiệm của khu chưa mở", (() => { for (let d = 1; d <= 400; d++) if (Q.pickDaily(d, 1).some((id) => id.startsWith("dBuy_") && id !== "dBuy_boutique")) return true; return false; })(), false);
eq("ca làm hôm nay luôn được chọn (prio)", Q.pickDaily(9, 3, (d) => d.id !== "dBook").includes("dShift"), true);
eq("chưa có ca thì không ra việc đi làm", Q.pickDaily(9, 3, (d) => d.id !== "dShift").includes("dShift"), false);
eq("ngày máy đặc biệt mở thì có việc gacha", Q.pickDaily(9, 4, (d) => d.id !== "dCapsule").includes("dGacha"), true);
{ const seen = new Set(); for (let d = 1; d <= 400; d++) for (const id of Q.pickDaily(d, 6)) seen.add(Q.questById(id).group);
  eq("400 ngày ở cấp 6: nhóm nào cũng có ngày được chọn", [...new Set(Q.DAILY.filter((x) => !x.retired && !x.prio).map((x) => x.group))].filter((g) => !seen.has(g)), []); }
eq("mua ở Velvet Attic thì xong, mua ở tiệm khác thì không", (() => { let x = Q.accept(Q.startDay(Q.defaultQuests(), 1, ["dBuy_vclothes"]), 2, 1).q;
  const r1 = Q.report(x, { type: "buy", place: "boutique" }, 1); const r2 = Q.report(r1.q, { type: "buy", place: "vclothes" }, 1); return [r1.finished.length, r2.finished.length]; })(), [0, 1]);
eq("việc cũ dBuy vẫn đọc được trong ván dở", Q.cleanQuests({ done: [], daily: { day: 3, seen: true, list: [{ id: "dBuy", step: 0, n: 0 }] } }).daily.list.length, 1);

// chữ đủ cho mọi việc, hai thứ tiếng
const T = (l) => STRINGS[l].qText;
eq("mọi việc ngày có tên + bước + câu nghĩ (en, vi)", Q.DAILY.every((d) => ["en", "vi"].every((l) => T(l)[d.id]?.name && T(l)[d.id].steps?.length === d.steps.length && T(l)[d.id].think?.length)), true);

// làm việc + chuỗi
let q = Q.defaultQuests(), day = 1, bigs = 0;
const play = (ids) => {
  q = Q.startDay(q, day, ids); q = Q.accept(q, 6, day).q;
  const evs = { dPost: { type: "post", hit: true }, dShoot: { type: "shoot" }, dDig: { type: "dig" }, dTalk_mira: { type: "talk", npc: "mira" } };
  let fin = [];
  for (const id of ids) { const r = Q.report(q, evs[id], day); q = r.q; fin.push(...r.finished.map((f) => f.quest.id)); if (r.big) bigs++; }
  return fin;
};
eq("đăng bài không trúng trend thì chưa xong", (() => { let x = Q.accept(Q.startDay(Q.defaultQuests(), 1, ["dPost"]), 1, 1).q; return Q.report(x, { type: "post", hit: false }, 1).finished.length; })(), 0);
eq("chưa nghe Lina nghĩ thì việc chưa tính", (() => { const x = Q.startDay(Q.defaultQuests(), 1, ["dDig"]); return Q.report(x, { type: "dig" }, 1).finished.length; })(), 0);
eq("nói chuyện với người khác thì không tính", (() => { let x = Q.accept(Q.startDay(Q.defaultQuests(), 1, ["dTalk_mira"]), 1, 1).q; return Q.report(x, { type: "talk", npc: "kai" }, 1).finished.length; })(), 0);
eq("ngày 1 xong hai việc", play(["dPost", "dShoot"]), ["dPost", "dShoot"]);
eq("ngày 1: chuỗi 1 tim", Q.streakCells(q), 1);
day = 2; play(["dDig"]);   // ngày 2 chỉ có một việc, xong → tim thứ 2
q = Q.startDay(q, 2, ["dDig", "dTalk_mira"]);
eq("startDay cùng ngày không bốc lại", q.daily.list.map((p) => p.id), ["dDig"]);
day = 3; q = Q.startDay(q, 3, ["dDig", "dTalk_mira"]); q = Q.accept(q, 6, 3).q; q = Q.report(q, { type: "dig" }, 3).q;
eq("ngày 3 mới xong một trong hai việc: chưa thêm tim", q.streak.n, 2);
for (day = 4; day <= 12; day++) play(["dDig", "dTalk_mira"]);
eq("bỏ ngày không bị phạt, đủ 7 tim thì 1 quà lớn", [q.streak.n >= 7, bigs], [true, 1]);
eq("quà lớn là BIG_GIFT", Q.BIG_GIFT.coins > 0, true);
eq("ván lưu sạch giữ việc ngày", Q.cleanQuests(JSON.parse(JSON.stringify(q))).daily.list.length, q.daily.list.length);

// 12/12 (Clair): việc ngày hiện lần lượt, việc lỡ giờ thì nhảy sang việc sau; giờ mở cửa
eq("mỗi ngày 3 việc", Q.DAILY_N, 3);
{ let x = Q.accept(Q.startDay(Q.defaultQuests(), 4, ["dDig", "dShoot", "dTalk_mira"]), 1, 4).q;
  eq("việc đang hiện là việc đầu", Q.curDaily(x, 4), 0);
  x = Q.report(x, { type: "dig" }, 4).q;
  eq("xong việc đầu thì tới việc thứ hai", Q.curDaily(x, 4), 1);
  eq("việc thứ hai lỡ giờ thì nhảy sang việc thứ ba", Q.curDaily(x, 4, (id) => id !== "dShoot"), 2);
  const r = Q.report(x, { type: "talk", npc: "mira" }, 4);
  eq("việc chưa tới lượt mà làm xong vẫn được tính", r.finished.map((f) => f.quest.id), ["dTalk_mira"]);
  eq("hết việc thì -1", Q.curDaily(Q.report(r.q, { type: "shoot" }, 4).q, 4), -1);
  const t = Q.markDailyThought(x, 1);
  eq("đánh dấu đã nghĩ còn sau khi lưu", Q.cleanQuests(JSON.parse(JSON.stringify(t))).daily.list.map((p) => !!p.t), [false, true, false]);
  eq("việc làm được ngay thì hiện trước việc chưa tới giờ", Q.curDaily(x, 4, () => true, (id) => id === "dTalk_mira"), 2);
  eq("ngày khác thì không có việc đang hiện", Q.curDaily(x, 5), -1); }
eq("việc phụ ca đầu chờ đúng ngày có ca", ["c3Shift", "c4Shift", "c5Shift"].map((id) => Q.questById(id).wait), ["shift", "shift", "shift"]);
{ const G = await import("./gio-mo.js");
  eq("tiệm mở 8:00–21:00", G.placeHours("boutique", 3), [{ from: 480, to: 1260 }]);
  eq("sạp Wren thứ Hai nghỉ (ngày 1 = thứ Hai)", [G.placeHours("wren", 1).length, G.placeHours("wren", 2).length], [0, 1]);
  eq("phố không có giờ", G.isAllDay(G.placeHours("street", 3)), true);
  eq("khung kế tiếp", [G.nextWin([{ from: 600, to: 900 }], 500), G.nextWin([{ from: 600, to: 900 }], 700)?.now, G.nextWin([{ from: 600, to: 900 }], 950)], [{ from: 600, to: 900, now: false }, true, null]);
  eq("gộp khung liền nhau", G.merge([{ from: 900, to: 1080 }, { from: 420, to: 900 }]), [{ from: 420, to: 1080 }]);
  eq("còn 30 phút mới tính là kịp", [G.stillOpen([{ from: 600, to: 900 }], 880, 30), G.stillOpen([{ from: 600, to: 900 }], 860, 30)], [false, true]); }

// ca cố ý sai
eq("ca cố ý sai", Q.pickDaily(10, 1).length, 99, true);

console.log(`${ok} đúng, ${bad} sai${caught ? "" : ", MÁY KIỂM KHÔNG BẮT ĐƯỢC CA SAI"}`);
process.exit(bad || !caught ? 1 : 0);
