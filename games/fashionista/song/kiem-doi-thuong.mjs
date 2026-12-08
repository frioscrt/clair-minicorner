// Kiểm bằng máy L.2 chuyện đời thường (song/doi-thuong.js): node games/fashionista/song/kiem-doi-thuong.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được nó, nếu không thì chính máy kiểm hỏng.
import * as D from "./doi-thuong.js";
import * as S from "./chuyen.js";
import "./chu-doi-thuong.js";
import { STRINGS } from "./chu.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const MET = ["audrey", "kai", "mira", "hazel", "coral", "wren"];
const ctx = (story, day, min, o = {}) => ({ story, lv: 4, day, min, weekday: day % 7, season: "spring", done: () => true, doing: () => false,
  chapterDone: () => true, hearts: () => 0, met: (id) => MET.includes(id), place: "street", ...o });
const due = (s, day, min, via = ["msg", "street"], o = {}) => D.lifeDue(s, ctx(s, day, min, o.ctx), S.check, via, o)?.id || null;
const st = (g) => ({ ...S.defaultStory(), g });

// ---------- mở khoá ----------
eq("chưa hết Chương 4 thì chưa có thẻ", due(st({ posted: 1 }), 20, 8 * 60), null);
eq("hôm hết Chương 4 chưa có thẻ", due(st({ ch4: 20 }), 20, 8 * 60), null);
eq("sáng hôm sau: thẻ đầu là thẻ công việc Spority", due(st({ ch4: 20 }), 21, 8 * 60), "spority");
eq("thẻ đầu chỉ hiện trong giờ của nó (trưa thì chưa)", due(st({ ch4: 20 }), 21, 13 * 60), null);
eq("thẻ đầu là nhóm công việc", D.CARDS.find((c) => c.first).group, "work");
eq("chỉ một thẻ đầu", D.CARDS.filter((c) => c.first).length, 1);
eq("chưa ra thẻ đầu thì thẻ khác không chen (chiều có thẻ mời)", due(st({ ch4: 20 }), 21, 17 * 60), null);

// ---------- nhịp ----------
let s = S.setFlag(st({ ch4: 20, posted: 1 }), D.convoId("spority"), 21);
eq("thẻ dở thì không ra thẻ mới", due(s, 24, 10 * 60), null);
eq("thẻ dở = Spority", D.pending(s)?.id, "spority");
eq("hôm đó chưa tính bỏ lơ", D.overdue(s, 21), null);
eq("sáng hôm sau chưa chọn: tính bỏ lơ", D.overdue(s, 22), { card: D.cardOf("spority"), k: "skip" });
s = S.setFlag(s, D.convoId("spority", "A"), 21);
eq("chọn rồi thì hết dở", D.pending(s), null);
eq("chưa đủ 3 ngày thì chưa có thẻ mới", [22, 23].map((d) => due(s, d, 10 * 60)), [null, null]);
eq("đủ 3 ngày: thẻ tiếp theo (Linea)", due(s, 24, 10 * 60), "linea");
eq("bài đăng chưa có thì không có thẻ Linea", due(S.setFlag(st({ ch4: 20 }), D.convoId("spority", "A"), 21), 24, 10 * 60), null);
eq("lựa chọn đã chọn đọc lại được", D.pickOf(s, "spority"), "A");
eq("thẻ talk chỉ hiện khi chạm đúng người", [due(s, 24, 10 * 60, "talk", { from: "mira", ctx: { place: "vmarket" } }),
  due(s, 24, 10 * 60, "talk", { from: "hazel", ctx: { place: "vmarket" } })], [null, "hazelCoat"]);
eq("có hết món của sạp Hazel thì thẻ không hiện", due(s, 24, 10 * 60, "talk", { from: "hazel", owns: () => true, ctx: { place: "vmarket" } }), null);
eq("chưa gặp Coral thì không có thẻ cún lạc", D.lifeDue(st({ ch4: 1, [D.convoId("spority")]: 2, [D.convoId("spority", "B")]: 2, [D.convoId("linea")]: 5, [D.convoId("linea", "A")]: 5, [D.convoId("twoInvites")]: 8, [D.convoId("twoInvites", "A")]: 8 }),
  { ...ctx(null, 11, 9 * 60), met: (id) => id !== "coral" }, S.check, ["msg", "street"])?.id || null, null);

// ---------- may rủi ----------
const hz = D.cardOf("hazelCoat");
const rolls = Array.from({ length: 40 }, (_, d) => D.effectOf(hz, "B", d + 1).won);
eq("trả giá: lúc được lúc không", [rolls.includes(true), rolls.includes(false)], [true, true]);
eq("trả giá: cùng ngày ra cùng kết quả", D.effectOf(hz, "B", 9), D.effectOf(hz, "B", 9));
eq("Lựa chọn cần xu: đủ / thiếu", [D.canPick(hz.opts[0], 300), D.canPick(hz.opts[0], 299)], [true, false]);

// ---------- không có cách an toàn ----------
const loses = (e) => (e.coins || 0) < 0 || (e.fans || 0) < 0 || Object.values(e.pts || {}).some((n) => n < 0) || !!e.until || !!e.wait || !!e.miss;
const effs = (c) => [...c.opts.flatMap((o) => (o.eff.roll ? [{ ...o.eff.roll.win }, { ...o.eff.roll.lose }] : [o.eff])), ...(c.skip ? [c.skip] : [])];
for (const c of D.CARDS) eq(`"${c.id}": cách nào cũng mất gì đó`, effs(c).every(loses), true);
eq("thẻ 2–3 lựa chọn", D.CARDS.every((c) => c.opts.length >= 2 && c.opts.length <= 3), true);
eq("thẻ tin nhắn nào cũng có hậu quả bỏ lơ", D.CARDS.filter((c) => c.via === "msg").every((c) => !!c.skip), true);

// ---------- dữ liệu ----------
const KEYS = ["any", "lv", "maxLv", "chapter", "notChapter", "flag", "notFlag", "dayAfter", "sameDay", "after", "before", "at", "done", "notDone", "doing", "hearts", "npcFlag", "notNpcFlag", "weekday", "season", "met"];
const whens = D.CARDS.flatMap((c) => [c.when, ...c.opts.map((o) => o.when)]).filter(Boolean);
eq("điều kiện chỉ dùng khoá có thật", whens.every((w) => Object.keys(w).every((k) => KEYS.includes(k))), true);
eq("id thẻ không trùng", new Set(D.CARDS.map((c) => c.id)).size, D.CARDS.length);
const msgIds = D.CARDS.filter((c) => c.via === "msg").flatMap((c) => [...c.lines.map((l) => l[1]), ...(c.pre ? c.pre[1] : []), ...c.opts.flatMap((o) => [o.me, ...o.reply.map((r) => r[1])])]);
eq("mọi tin của thẻ có số", msgIds.filter((x) => D.lifeNo(x) < 0), []);
const lineIds = D.CARDS.filter((c) => c.via !== "msg").flatMap((c) => [...c.lines.map((l) => l[1]), ...c.opts.flatMap((o) => [o.me, ...o.reply.map((r) => r[1]), o.eff.roll?.win.say, o.eff.roll?.lose.say])]).filter(Boolean);
for (const L of ["en", "vi"]) {
  const T = STRINGS[L];
  eq(`${L}: đủ chữ tin nhắn`, D.LIFE_MSGS.filter((x) => !T.lifeMsg[x]), []);
  eq(`${L}: đủ chữ câu thoại`, lineIds.filter((x) => !T.lifeLine[x]), []);
  eq(`${L}: đủ tên nhóm`, D.CARDS.filter((c) => !T.lifeTitle[c.group]).map((c) => c.id), []);
  eq(`${L}: câu nhắc lại có chữ`, S.SAY_IF.filter((x) => x.id.startsWith("dt") && !T.sayIf[x.id]).map((x) => x.id), []);
}
eq("cuộc nhắn của thẻ đã gộp vào CONVOS", D.CARDS.filter((c) => c.via === "msg").every((c) => S.CONVOS[D.convoId(c.id)] && c.opts.every((o) => S.CONVOS[D.convoId(c.id, o.k)])), true);
let cv = S.startConvo(st({}), D.convoId("twoInvites"));
for (let i = 0; i < 2; i++) cv = S.convoStep(cv).story;
cv = S.convoChoose(cv, 1);
eq("chọn B ở thẻ hai lời mời: chuyển sang nhắn Kai", [cv.convo.id, S.CONVOS[cv.convo.id].with, S.flag(cv, "pick_dt_twoInvites")], ["dt_twoInvites_B", "kai", 2]);
const end = S.convoStep(S.convoStep(cv).story);
eq("nhắn xong thì cuộc nhắn bật đúng cờ lựa chọn", [end.done, S.CONVOS[end.done].end], ["dt_twoInvites_B", "dt_twoInvites_B"]);

// ---------- ca cố ý sai ----------
eq("CA CỐ Ý SAI: thẻ hiện ngay hôm hết chapter", due(st({ ch4: 20 }), 20, 8 * 60), "spority", true);

console.log(`\n${ok} ca đúng, ${bad} ca sai. ${caught ? "Ca cố ý sai bị bắt đúng." : "MÁY KIỂM HỎNG: ca cố ý sai không bị bắt!"}`);
process.exit(bad || !caught ? 1 : 0);
