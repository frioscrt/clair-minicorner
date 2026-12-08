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
eq("bốc đúng 2 việc", a.length, Q.DAILY_N);
eq("hai việc khác nhóm", grp(a[0]) !== grp(a[1]), true);
let allOk = true, talks = 0;
for (let d = 1; d <= 300; d++) {
  const ids = Q.pickDaily(d, 1);
  if (ids.length !== 2 || grp(ids[0]) === grp(ids[1])) allOk = false;
  if (ids.some((id) => Q.questById(id).lv > 1)) allOk = false;
  talks += ids.filter((id) => grp(id) === "talk").length;
}
eq("300 ngày ở cấp 1: luôn 2 việc khác nhóm, không có việc cấp cao", allOk, true);
eq("có ngày có việc nói chuyện", talks > 0, true);
eq("điều kiện game chặn việc", Q.pickDaily(5, 5, (d) => d.id === "dDig"), ["dDig"]);
eq("không còn việc nào làm được thì rỗng", Q.pickDaily(5, 5, () => false), []);
const prev = Q.pickDaily(7, 1), nx = Q.pickDaily(8, 1, () => true, prev);
eq("tránh lặp việc hôm qua", nx.some((id) => prev.includes(id)), false);
eq("ít việc quá thì lặp vẫn được", Q.pickDaily(8, 1, (d) => ["dDig", "dShoot"].includes(d.id), ["dDig", "dShoot"]).sort(), ["dDig", "dShoot"]);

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

// ca cố ý sai
eq("ca cố ý sai", Q.pickDaily(10, 1).length, 99, true);

console.log(`${ok} đúng, ${bad} sai${caught ? "" : ", MÁY KIỂM KHÔNG BẮT ĐƯỢC CA SAI"}`);
process.exit(bad || !caught ? 1 : 0);
