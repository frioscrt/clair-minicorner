// Kiểm bằng máy cờ nhớ chuyện (song/chuyen.js) + chuỗi Chapter 1 (song/nhiem-vu.js): node games/fashionista/song/kiem-chuyen.mjs
// Chạy cả chapter trên lớp tính (không màn hình): thắng ngày 1, và thua ngày 1 rồi đấu lại.
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được nó, nếu không thì chính máy kiểm hỏng.
import * as S from "./chuyen.js";
import * as Q from "./nhiem-vu.js";
import { lifeNo } from "./doi-thuong.js";
import { PEOPLE } from "./dien-thoai.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}

// ---------- điều kiện ----------
const base = (o = {}) => ({ story: S.defaultStory(), lv: 1, day: 3, min: 600, weekday: 2, season: "spring", done: () => false, chapterDone: () => false, hearts: () => 0, ...o });
let st = S.setFlag(S.defaultStory(), "a", 2);
eq("flag + dayAfter + sameDay", [S.check({ flag: "a" }, base({ story: st })), S.check({ dayAfter: "a" }, base({ story: st })), S.check({ sameDay: "a" }, base({ story: st, day: 2 })), S.check({ dayAfter: "a" }, base({ story: st, day: 2 }))], [true, true, true, false]);
eq("notFlag, mảng cờ", [S.check({ notFlag: "b" }, base({ story: st })), S.check({ flag: ["a", "b"] }, base({ story: st }))], [true, false]);
eq("lv, after, weekday, season, hearts", [S.check({ lv: 2 }, base()), S.check({ after: 600 }, base()), S.check({ weekday: [2] }, base()), S.check({ season: ["winter"] }, base()), S.check({ hearts: { mira: 3 } }, base({ hearts: () => 3 }))], [false, true, true, false, true]);
eq("any", S.check({ any: [{ lv: 5 }, { flag: "a" }] }, base({ story: st })), true);
eq("khoá gõ sai thì không đúng", S.check({ flg: "a" }, base({ story: st })), false);
eq("cờ NPC", S.check({ npcFlag: { mira: "x" } }, base({ story: S.setNpcFlag(S.defaultStory(), "mira", "x", 4) })), true);
eq("ván sạch: cleanStory bỏ rác", S.cleanStory({ g: { a: 3, b: "x", c: -2 }, npc: { kai: { z: 1 } }, convo: { id: "nope", at: 1 } }), { v: 1, g: { a: 3 }, npc: { kai: { z: 1 } }, convo: null });
eq("ván chưa có cờ thì không ghi", S.storyUsed(S.defaultStory()), false);

// ---------- NPC nhắc chuyện ----------
let s2 = S.noteEvent(S.defaultStory(), { type: "duel", rival: "coco", win: true }, 5);
eq("thắng Coco → cờ", [S.flag(s2, "beat_coco"), S.flag(s2, "runwayWin")], [5, 5]);
const r1 = S.remarkFor(s2, "mira", 6);
eq("Mira nhắc chuyện thắng hôm sau", r1 && r1.id, "runwayWin");
eq("nhắc một lần thôi", S.remarkFor(r1.story, "mira", 6), null);
eq("quá 1 ngày thì thôi nhắc", S.remarkFor(s2, "kai", 7), null);

// ---------- câu thoại có điều kiện ----------
const sc = S.sayIfFor(S.defaultStory(), "rose", base({ chapterDone: (n) => n === 1, day: 4 }));
eq("Rose nói câu sau Chapter 1", sc && sc.id, "roseCh1");
eq("nói một lần thôi", S.sayIfFor(sc.story, "rose", base({ chapterDone: (n) => n === 1 })), null);
eq("chưa xong chapter thì chưa nói", S.sayIfFor(S.defaultStory(), "rose", base()), null);

// ---------- tin nhắn theo truyện ----------
let c = S.startConvo(S.defaultStory(), "coco1"), sent = [];
for (let i = 0; i < 3; i++) { const r = S.convoStep(c); c = r.story; sent.push(r.msg.id); }
eq("Coco nhắn 3 tin rồi tới lượt Lina", [sent, S.convoNext(c)], [["coco1", "coco2", "coco3"], { who: "me", id: "cocoMe" }]);
const fin = S.convoStep(c);
eq("Lina đáp xong thì hết cuộc nhắn", [fin.done, fin.story.convo], ["coco1", null]);
const hasNo = (C, x) => (C.life ? lifeNo(x) : S.msgNo(x)) >= 0;   // L.2: tin của thẻ chuyện đời thường đánh số riêng
eq("mọi mã tin trong CONVOS có số", Object.values(S.CONVOS).every((C) => C.lines.every(([, id]) => [id].flat().every((x) => hasNo(C, x))) && (!C.also || hasNo(C, C.also[1])) && (!C.pre || C.pre[1].every((x) => hasNo(C, x)))), true);
eq("mọi nhánh lựa chọn có cuộc nhắn", Object.values(S.CONVOS).every((C) => !C.choice || C.choice.every((id) => S.CONVOS[id])), true);

// ---------- cả Chapter 1 trên lớp tính ----------
// mô phỏng: game báo việc → report + noteEvent; chuyện tự xảy ra (TRIGGERS) chạy ngay; Lina nhận mọi việc mới tới.
function play(loseFirst) {
  let q = Q.defaultQuests(), s = S.defaultStory(), day = 1, min = 8 * 60;
  const ctx = () => ({ story: s, lv: 1, day, min, weekday: 1, season: "spring", done: (id) => q.done.includes(id), chapterDone: () => false, hearts: () => 0 });
  const ok = (w) => S.check(w, ctx());
  const scenes = [];
  const tick = () => {
    for (let k = 0; k < 6; k++) {
      for (const t of S.dueTriggers(s, ctx())) {
        if (t.convo && s.convo) continue;
        s = S.setFlag(s, "t_" + t.id, day);
        if (t.convo) { s = S.startConvo(s, t.convo); while (s.convo) { const r = S.convoStep(s); s = r.story; if (r.done) { s = S.setFlag(s, "convo_" + r.done, day); if (S.CONVOS[r.done].end) s = S.setFlag(s, S.CONVOS[r.done].end, day); if (r.done === "book") ev({ type: "hire" }); ev({ type: "msg", id: r.done }); } } }
      }
      if (Q.pending(q, 1, day, ok).main) q = Q.accept(q, 1, day, ok).q;
    }
  };
  const preSeen = new Set(), ev = (e) => { const pre = Q.preScene(q, e.type); if (pre && !preSeen.has(pre)) { preSeen.add(pre); scenes.push(pre); } s = S.noteEvent(s, e, day); const r = Q.report(q, e, day); q = r.q; scenes.push(...r.scenes); };   // 09/12: cảnh pre diễn ngay trước việc (như prePlay trong game)
  const go = (e) => { ev(e); tick(); };
  tick();
  go({ type: "talk", npc: "mira" }); go({ type: "dress" }); go({ type: "talk", npc: "mira" });
  go({ type: "talk", npc: "rose" }); go({ type: "dig", place: "boutique" });
  go({ type: "talk", npc: "kai" }); go({ type: "shoot" }); go({ type: "post" });
  go({ type: "go", place: "runway" }); go({ type: "duel", rival: "coco", win: !loseFirst });
  go({ type: "go", place: "home" }); go({ type: "sleep" });
  day = 2; tick();
  if (loseFirst) go({ type: "duel", rival: "coco", win: false });   // thua tiếp ngày 2
  min = 21 * 60; tick();
  go({ type: "sleep" }); day = 3; min = 8 * 60; tick();
  go({ type: "shift", job: "cafe" }); go({ type: "buy", place: "boutique" }); go({ type: "dress" }); go({ type: "post" });
  if (loseFirst) go({ type: "duel", rival: "coco", win: true });    // ngày 3 mới thắng
  return { q, s, scenes, done: Q.mainsDone(q, 1) && S.check(S.chapterOf(1).need, ctx()) };
}
const W = play(false);
eq("thắng ngày 1: xong chapter", W.done, true);
eq("thắng ngày 1: không có việc đấu lại", W.q.done.includes("c1Rematch"), false);
eq("thắng ngày 1: cảnh thoại đúng thứ tự", W.scenes, ["c1Dressed", "c1KaiShot", "c1Judges", "c1CocoWin", "c1Paid", "c1RoseBuy"]);
eq("thắng ngày 1: đã nhận ca + mở làm thêm", [!!S.flag(W.s, "jobsOpen"), S.flag(W.s, "c1Booked")], [true, 2]);
eq("tối ngày 2 Lina nhắc mình đi ngủ", !!S.flag(W.s, "t_c1Bed"), true);
const L = play(true);
eq("thua: xong hết việc chính mà chapter vẫn chưa xong tới khi thắng", L.done, true);
eq("thua: có đấu lại và xong việc đấu lại", L.q.done.includes("c1Rematch"), true);
eq("thua: cảnh thua diễn 2 lần (ngày 1, ngày 2) rồi cảnh thắng", L.scenes.filter((x) => x.startsWith("c1Coco")), ["c1CocoLose", "c1CocoLose", "c1CocoWin"]);
const L2 = (() => { const r = play(true); return r; })();
eq("thua: trước trận thắng thì chưa xong chapter", (() => { const q = { ...L2.q, done: L2.q.done.filter((id) => id !== "c1Rematch") }; return S.check(S.chapterOf(1).need, { story: S.cleanStory({ g: { lost_coco: 2 } }), done: () => true }); })(), false);

// ván cũ đã qua cấp 2 trước khi có Chapter 1: xong hết việc cấp 1
const old = Q.catchUp({ ...Q.defaultQuests(), done: ["lv1Mira", "lv1Rose", "lv1Kai", "lv1Post"] }, 2);
eq("ván cũ cấp 2: mọi việc cấp 1 coi như xong", Q.mainsDone(old, 1), true);
eq("ván cũ cấp 1 giữ nguyên", Q.catchUp({ ...Q.defaultQuests(), done: ["lv1Mira"] }, 1).done, ["lv1Mira"]);

// ---------- Chapter 2 (Đoạn 2–8) trên lớp tính: tiếp từ ván vừa xong Chapter 1, lên cấp 2 ----------
function play2(loseFirst, pick, monday) {
  let q = W.q, s = W.s, day = 4, min = 8 * 60, place = "street", weekday = monday ? 0 : 2;
  const ctx = () => ({ story: s, lv: 2, day, min, weekday, season: "spring", place, done: (id) => q.done.includes(id), doing: (id) => q.cur?.id === id, chapterDone: (n) => n === 1, hearts: () => 0 });
  const ok = (w) => S.check(w, ctx());
  const scenes = [], thinks = [];
  const preSeen = new Set(), ev = (e) => { const pre = Q.preScene(q, e.type); if (pre && !preSeen.has(pre)) { preSeen.add(pre); scenes.push(pre); } s = S.noteEvent(s, e, day); const r = Q.report(q, e, day); q = r.q; scenes.push(...r.scenes); };   // 09/12: cảnh pre diễn ngay trước việc (như prePlay trong game)
  const tick = () => {
    for (let k = 0; k < 6; k++) {
      for (const t of S.dueTriggers(s, ctx())) {
        if (t.convo && s.convo) continue;
        s = S.setFlag(s, "t_" + t.id, day);
        if (t.think) thinks.push(t.think);
        if (t.convo) {
          s = S.startConvo(s, t.convo);
          while (s.convo) {
            const nx = S.convoNext(s);
            if (nx && Array.isArray(nx.id)) { s = S.convoChoose(s, pick); continue; }
            const r = S.convoStep(s); s = r.story;
            if (r.done) { s = S.setFlag(s, "convo_" + r.done, day); if (S.CONVOS[r.done].end) s = S.setFlag(s, S.CONVOS[r.done].end, day); ev({ type: "msg", id: r.done }); }
          }
        }
      }
      if (Q.pending(q, 2, day, ok).main) { q = Q.accept(q, 2, day, ok).q; ev({ type: "go", place }); }   // như game: nhận việc xong thì bước "tới chỗ" đang đứng tự xong
    }
  };
  const go = (e) => { if (e.type === "go") place = e.place; ev(e); tick(); };
  // Đoạn 1: Lina nghĩ → Mira nhắn (Lina đáp) → gặp Mira ngoài quán chưa tính → gặp trong quán → gọi món → ăn/uống
  tick();
  const menuMsg = !!S.flag(s, "convo_menu") && q.cur?.id === "c2Menu" && q.cur.step === 1;
  go({ type: "talk", npc: "mira", place: "street" });
  const menuStreet = q.cur?.step;
  go({ type: "go", place: "cafein" }); go({ type: "talk", npc: "mira", place: "cafein" }); go({ type: "order", item: "espresso" }); go({ type: "eat", item: "espresso", buff: "walk" });
  const menuDone = q.done.includes("c2Menu");
  go({ type: "go", place: "vmarket" });
  const mondayWait = monday ? !q.cur : null;
  if (monday) { weekday = 1; day++; tick(); }
  go({ type: "talk", npc: "hazel" });
  go({ type: "go", place: "vclothes" }); go({ type: "owner", place: "vclothes" }); go({ type: "buy", place: "vclothes" });   // mua ở Velvet Attic trước khi ghé Tick Tock: chưa tính
  go({ type: "go", place: "vmarket" }); go({ type: "go", place: "vshoes" }); go({ type: "owner", place: "vshoes" }); go({ type: "buy", place: "vshoes" });
  go({ type: "go", place: "vmarket" }); const margWait = q.cur?.id === "c2Margaret" && q.cur.step === 0;   // 09/12: ra phố chưa tính, phải chạm Margaret
  go({ type: "use", spot: "margaret", place: "vmarket" });
  go({ type: "go", place: "runway" }); go({ type: "duel", rival: "margaret", win: !loseFirst });
  if (loseFirst) { day++; tick(); go({ type: "duel", rival: "margaret", win: true }); }
  go({ type: "go", place: "auction" }); go({ type: "auction", won: true, win: true });
  go({ type: "talk", npc: "rose" }); go({ type: "book", job: "boutique" });
  day++; min = 9 * 60; tick();
  go({ type: "shift", job: "boutique" });
  const beforeWren = Q.mainsDone(q, 2);   // L.5 Đoạn 9: chưa ghé sạp vải thì chưa hết chapter
  if (weekday === 0) { weekday = 1; day++; tick(); }
  go({ type: "go", place: "vmarket" }); const wrenWait = q.cur?.id === "c2Wren" && q.cur.step === 0;   // 09/12: tới chợ chưa tính, phải chạm Hazel
  go({ type: "talk", npc: "hazel" }); go({ type: "go", place: "wren" });
  return { q, s, scenes, thinks, mondayWait, beforeWren, margWait, wrenWait, menuMsg, menuStreet, menuDone, done: Q.mainsDone(q, 2) && S.check(S.chapterOf(2).need, ctx()) };
}
// ---------- 09/12 (Clair chọn A): cảnh NPC chờ Lina chạm, không tự nói khi vừa tới khu ----------
{
  const q0 = Q.defaultQuests();
  eq("09/12: không bước nào còn cảnh có NPC nói ngay lúc vừa tới (go + after mà câu đầu không phải Lina)",
    Q.MAIN.flatMap((m) => m.steps.filter((x) => x.on === "go" && x.after).map((x) => x.after)).sort(), ["c2Market", "c2WrenIn", "c4Glass", "c5Neon", "c6Square"]);   // c6Square: Lina nghĩ lúc tới quảng trường (C6.3)
  eq("09/12: giám khảo cổ vũ trước trận Coco, Hazel nói trước phiên đấu giá (pre)",
    [Q.preScene({ ...q0, cur: { id: "c1Coco", step: 1, n: 0 } }, "duel"), Q.preScene({ ...q0, cur: { id: "c1Coco", step: 0, n: 0 } }, "duel"), Q.preScene({ ...q0, cur: { id: "c2Auction", step: 1, n: 0 } }, "auction")], ["c1Judges", null, "c2AuHall"]);
  eq("09/12: Hazel có \"!\" ở bước gặp Wren (quiet), Rose ở bước Chapter 1; người khác thì không",
    [Q.talkStep({ ...q0, cur: { id: "c2Wren", step: 0, n: 0 } }, "hazel")?.step.quiet, !!Q.talkStep({ ...q0, cur: { id: "lv1Rose", step: 0, n: 0 } }, "rose"), Q.talkStep({ ...q0, cur: { id: "lv1Rose", step: 0, n: 0 } }, "kai")], [true, true, null]);
  eq("(cố ý sai) 09/12: vào Velvet Attic là cô Yena nói luôn", Q.report({ ...q0, cur: { id: "c2Shops", step: 0, n: 0 } }, { type: "go", place: "vclothes" }, 3).scenes, ["c2Yena"], true);
}
const C2 = play2(false, 1, false);
eq("Chapter 2 thắng ngay: xong chapter", C2.done, true);
eq("Chapter 2 Đoạn 1: Mira nhắn ngay khi Lina nhận việc, đáp xong qua bước gặp Mira", C2.menuMsg, true);
eq("Chapter 2 Đoạn 1: gặp Mira ngoài quán chưa tính", C2.menuStreet, 1);
eq("Chapter 2 Đoạn 1: gọi món + ăn/uống xong thì xong việc", C2.menuDone, true);
eq("Chapter 2: cảnh thoại đúng thứ tự", C2.scenes, ["c2Croissant", "c2Market", "c2Yena", "c2Daizy", "c2Margaret", "c2MargWin", "c2AuHall", "c2AuWin", "c2Paid", "c2WrenMeet", "c2WrenIn"]);
eq("09/12: ra phố Vintage Market chưa tính, chạm Margaret / Hazel mới diễn cảnh", [C2.margWait, C2.wrenWait], [true, true]);
eq("Chapter 2: xong ca đầu mà chưa ghé sạp vải Wren thì chưa hết chapter", C2.beforeWren, false);
eq("Chapter 2: Margaret đăng bài + Mira nhắn xong", [!!S.flag(C2.s, "t_c2Marg"), !!S.flag(C2.s, "convo_marg")], [true, true]);
eq("Chapter 2: sáng hôm ca đầu Hazel nhắn, chọn B → cờ c2B + pick", [!!S.flag(C2.s, "c2B"), S.flag(C2.s, "pick_sos"), !!S.flag(C2.s, "c2A")], [true, 2, false]);
const C2c = play2(true, 2, true);
eq("Chapter 2 thua Margaret: có đấu lại, vẫn xong", [C2c.q.done.includes("c2Rematch"), C2c.done], [true, true]);
eq("Chapter 2 thứ Hai: chưa nhận việc gặp Hazel, Lina nghĩ chợ nghỉ", [C2c.mondayWait, C2c.thinks.includes("c2Monday")], [true, true]);
eq("Chapter 2 chọn C: nhờ Mira", !!S.flag(C2c.s, "c2C"), true);
eq("chọn câu khi không phải lúc chọn thì không đổi gì", S.convoChoose(S.defaultStory(), 0), null);

// ---------- Chapter 3 phần 1 (C3.3, 08/12): Đoạn 1–5 ----------
function play3(loseFirst) {
  let q = { ...Q.defaultQuests(), done: Q.MAIN.filter((m) => m.lv < 3).map((m) => m.id) }, s = S.defaultStory(), day = 10, min = 7 * 60, place = "home";
  const ctx = () => ({ story: s, lv: 3, day, min, weekday: 2, season: "spring", place, done: (id) => q.done.includes(id), doing: (id) => q.cur?.id === id, chapterDone: (n) => n < 3, hearts: () => 0 });
  const ok = (w) => S.check(w, ctx());
  const scenes = [], msgs = [];
  const preSeen = new Set(), ev = (e) => { const pre = Q.preScene(q, e.type); if (pre && !preSeen.has(pre)) { preSeen.add(pre); scenes.push(pre); } s = S.noteEvent(s, e, day); const r = Q.report(q, e, day); q = r.q; scenes.push(...r.scenes); };   // 09/12: cảnh pre diễn ngay trước việc (như prePlay trong game)
  const tick = () => {
    for (let k = 0; k < 6; k++) {
      for (const t of S.dueTriggers(s, ctx())) {
        if (t.convo && s.convo) continue;
        s = S.setFlag(s, "t_" + t.id, day);
        if (t.convo) { s = S.startConvo(s, t.convo); while (s.convo) { const r = S.convoStep(s); s = r.story; if (r.msg) msgs.push(r.msg.who); if (r.done) { s = S.setFlag(s, "convo_" + r.done, day); ev({ type: "msg", id: r.done }); } } }
      }
      if (Q.pending(q, 3, day, ok).main) { q = Q.accept(q, 3, day, ok).q; ev({ type: "go", place }); }
    }
  };
  const go = (e) => { if (e.type === "go") place = e.place; ev(e); tick(); };
  tick();
  const beforeOp3 = q.cur;   // chưa chiếu cảnh mở đầu thì Lina chưa nghĩ việc gì
  s = S.setFlag(s, "op3", day); tick();
  const at7 = [q.cur?.id, !!S.flag(s, "t_c3Tired")];   // 7:00 nhận việc, chưa có tin nhắn
  min = 9 * 60; tick();
  go({ type: "go", place: "bbeach" });
  go({ type: "talk", npc: "willow" }); go({ type: "sit" }); go({ type: "chest" }); go({ type: "talk", npc: "willow" });   // 09/12: đào xong quay lại chạm Willow
  go({ type: "go", place: "bclothes" }); const ownerWait = q.cur?.id === "c3Shops" && q.cur.step === 0 && !scenes.includes("c3Marisol");   // 09/12: bước vào tiệm chưa tính
  go({ type: "owner", place: "bclothes" }); go({ type: "buy", place: "bclothes" });   // mua trước khi ghé Sandy Toes: chưa tính
  go({ type: "go", place: "bbeach" }); go({ type: "go", place: "bshoes" }); go({ type: "owner", place: "bshoes" }); go({ type: "buy", place: "bshoes" });
  go({ type: "go", place: "bbeach" }); go({ type: "talk", npc: "coral" });
  go({ type: "order", item: "latte", bar: "cafe" });   // gọi ở quán Mira: chưa tính
  go({ type: "order", item: "coconut", bar: "juice" });
  const shiftEarly = (() => { const q0 = q; go({ type: "shift", job: "juice" }); return q === q0 || !q.done.includes("c3Shift"); })();   // chưa nhận ca: ca lỡ tay không tính
  go({ type: "book", job: "juice" });   // phần 2: nhắn Coral nhận ca sáng mai
  const sideAfterBook = (q.side || []).map((x) => x.id);
  go({ type: "use", spot: "bonfire", place: "bbeach" });
  go({ type: "go", place: "runway" }); go({ type: "duel", rival: "sienna", win: !loseFirst });
  day++; min = 9 * 60; tick(); go({ type: "go", place: "bbeach" }); go({ type: "shift", job: "juice" });   // sáng hôm sau: ca đầu ở quầy (đang dở việc Sienna vẫn tính)
  if (loseFirst) { day++; tick(); go({ type: "duel", rival: "sienna", win: true }); }
  return { q, s, scenes, msgs, beforeOp3, at7, ownerWait, shiftEarly, sideAfterBook, need: S.check(S.chapterOf(3).need, ctx()) };
}
const C3 = play3(false);
eq("Chapter 3: chưa chiếu cảnh mở đầu thì chưa nghĩ việc; 7:00 nhận việc mà 9:00 mới có tin", [C3.beforeOp3, C3.at7], [null, ["c3Tired", false]]);
eq("Chapter 3 Đoạn 1: tin đầu là Lina tự gửi, rồi Mira, Lina đáp một câu", C3.msgs, ["me!", "mira", "mira", "mira", "mira", "me", "mira", "mira", "mira"]);
eq("Chapter 3 phần 1 + 2: cảnh thoại đúng thứ tự (ca đầu ở quầy sau khi thắng Sienna)", C3.scenes, ["c3Sat", "c3Dug", "c3Marisol", "c3Kiki", "c3Bought", "c3CoralJob", "c3Sienna", "c3SienWin", "c3Paid"]);
eq("09/12: bước vào Driftwood chưa tính, chạm quầy cô Marisol mới nói", C3.ownerWait, true);
eq("Chapter 3 phần 1 + 2: xong đủ 7 việc", ["c3Tired", "c3Willow", "c3Shops", "c3Coral", "c3Sienna", "c3Duel", "c3Shift"].every((id) => C3.q.done.includes(id)), true);
eq("Chapter 3 phần 2: chưa nhận ca thì ca ở quầy chưa tính; nhận ca xong việc 'Buổi sáng ở quầy' chạy song song", [C3.shiftEarly, C3.sideAfterBook.includes("c3Shift")], [true, true]);
eq("Chapter 3 chưa xong khi chưa có Đoạn 9 (phần 3), dù đã thắng Sienna", [!!S.flag(C3.s, "beat_sienna"), C3.need], [true, false]);
const C3l = play3(true);
eq("Chapter 3 thua Sienna: ca ở quầy vẫn tính, hôm sau đấu lại, thắng thì xong việc phụ", [C3l.q.done.includes("c3Rematch"), C3l.q.done.includes("c3Shift"), C3l.scenes.slice(-3)], [true, true, ["c3SienLose", "c3Paid", "c3SienWin"]]);

// ---------- Chapter 3 phần 3: Đoạn 7–9 (08/12) ----------
// Bắt đầu từ lúc đã xong phần 1 + 2 (thắng Sienna, ca đầu ở quầy hôm qua). pick: 0 A sân khấu Sienna · 1 B sóng Willow · 2 C cả hai.
function play3end(pick, { shiftFlag = true } = {}) {
  const keep = ["c3Glow", "c3Wreath", "c3Bread", "c3Sunset", "c3Rematch"];
  let q = { ...Q.defaultQuests(), done: Q.MAIN.filter((m) => m.lv <= 3 && !keep.includes(m.id)).map((m) => m.id) }, s = S.defaultStory(), day = 20, min = 14 * 60, place = "bbeach";
  for (const k of ["op3", "beat_sienna", "book_juice"]) s = S.setFlag(s, k, 15);
  if (shiftFlag) s = S.setFlag(s, "c3ShiftDone", day);   // ca đầu hôm nay: Đoạn 7 phải chờ hôm sau
  const ctx = () => ({ story: s, lv: 3, day, min, weekday: 2, season: "spring", place, done: (id) => q.done.includes(id), doing: (id) => q.cur?.id === id, chapterDone: (n) => n < 3, hearts: () => 0 });
  const ok = (w) => S.check(w, ctx());
  const scenes = [], log = [];
  const preSeen = new Set(), ev = (e) => { const pre = Q.preScene(q, e.type); if (pre && !preSeen.has(pre)) { preSeen.add(pre); scenes.push(pre); } s = S.noteEvent(s, e, day); const r = Q.report(q, e, day); q = r.q; scenes.push(...r.scenes); };   // 09/12: cảnh pre diễn ngay trước việc (như prePlay trong game)
  const push = () => { while (s.convo) { const nx = S.convoNext(s); if (nx && nx.who === "me" && Array.isArray(nx.id)) return; const r = S.convoStep(s); s = r.story; if (r.msg) log.push(r.msg.who + ":" + r.msg.id); if (r.done) { s = S.setFlag(s, "convo_" + r.done, day); const C = S.CONVOS[r.done]; if (C.end) s = S.setFlag(s, C.end, day); ev({ type: "msg", id: r.done }); } } };
  const tick = () => { for (let k = 0; k < 6; k++) {
    for (const t of S.dueTriggers(s, ctx())) { if (t.convo && s.convo) continue; s = S.setFlag(s, "t_" + t.id, day); if (t.convo) { s = S.startConvo(s, t.convo); const pre = S.CONVOS[t.convo].pre; if (pre) log.push(...pre[1].map((x) => pre[0] + ":" + x)); push(); } }
    if (Q.pending(q, 3, day, ok).main) q = Q.accept(q, 3, day, ok).q;
  } };
  tick(); const sameDay = !!S.flag(s, "t_c3Glow");
  day++; min = 14 * 60; tick(); const before15 = !!S.flag(s, "t_c3Glow");
  min = 15 * 60; tick();
  const choiceCur = q.cur?.id;
  s = S.convoChoose(s, pick); push();
  const picked = ["c3A", "c3B", "c3C"].filter((k) => S.flag(s, k));
  const stepAfterPick = q.cur?.step;
  ev({ type: "night" }); s = S.setFlag(s, "c3Night", day); tick();   // index.html glowNight bật cờ c3Night rồi báo "night"
  const sameNight = q.cur?.id || null;
  day++; min = 10 * 60; tick();
  const d8 = q.cur?.id;
  ev({ type: "talk", npc: "willow" });
  ev({ type: "give", npc: "coral", item: "croissant" });   // chưa phải lúc: không tính
  ev({ type: "give", npc: "mira", item: "wreath" }); tick();
  const bread = q.cur?.id;
  ev({ type: "give", npc: "coral", item: "croissant" });   // chưa mua: bước mua phải qua trước
  ev({ type: "order", item: "croissant", bar: "juice" });   // gọi ở quầy nước ép: không tính
  ev({ type: "order", item: "croissant", bar: "cafe" }); ev({ type: "give", npc: "coral", item: "croissant" }); tick();
  const sunsetSameDay = q.cur?.id || null;
  day++; min = 9 * 60; tick();
  const d9 = q.cur?.id;
  ev({ type: "meet" }); ev({ type: "dusk" });
  return { q, s, scenes, log, sameDay, before15, choiceCur, picked, stepAfterPick, sameNight, d8, bread, sunsetSameDay, d9, need: S.check(S.chapterOf(3).need, ctx()) };
}
for (const [i, k] of [[0, "c3A"], [1, "c3B"], [2, "c3C"]]) {
  const E = play3end(i);
  eq(`Chapter 3 Đoạn 7 (${k}): hôm ca đầu chưa nhắn; hôm sau trước 15:00 chưa nhắn; 15:00 nhắn và Lina nghĩ việc`, [E.sameDay, E.before15, E.choiceCur], [false, false, "c3Glow"]);
  eq(`Chapter 3 Đoạn 7 (${k}): chọn đúng nhánh, qua bước trả lời, tối diễn xong việc; Đoạn 8 chờ hôm sau`, [E.picked, E.stepAfterPick, E.sameNight], [[k], 1, null]);
  eq(`Chapter 3 Đoạn 8–9 (${k}): vòng hoa → croissant → hoàng hôn hôm sau, chapter xong`, [E.d8, E.bread, E.sunsetSameDay, E.d9, E.need], ["c3Wreath", "c3Bread", null, "c3Sunset", true]);
  eq(`Chapter 3 phần 3 (${k}): cảnh thoại đúng thứ tự`, E.scenes, ["c3WreathGift", "c3Bread", "c3Four", "c3Dusk"]);
}
const E1 = play3end(1);
eq("Chapter 3 Đoạn 7: Sienna nhắn cùng lúc với Willow; nhánh B nhắn Sienna, Đoạn 8 Willow nhắn nhờ mua croissant",
  E1.log, ["sienna:gs1", "sienna:gs2", "sienna:gs3", "willow:gw1", "willow:gw2", "willow:gw3", "me:glowB1", "sienna:glowB2", "sienna:glowB3", "willow:fav1", "willow:fav2"]);
const E0 = play3end(0, { shiftFlag: false });
eq("ván cũ xong ca đầu trước khi có cờ c3ShiftDone: Đoạn 7 không kẹt", E0.choiceCur, "c3Glow");

// ---------- C4.3 phần 1 (08/12): Đoạn 1–3 Chapter 4 ----------
{
  const c4 = Q.MAIN.filter((m) => m.lv === 4).map((m) => m.id);
  eq("C4.3: thứ tự việc Chapter 4 cả 3 phần", c4, ["c4Hi", "c4Fubuki", "c4Ivy", "c4Linea", "c4Juno", "c4Shift", "c4Shika", "c4Duel", "c4Rematch", "c4Pearl", "c4Edit", "c4Launch", "c4Fountain"]);
  const allMsg = ["c4Hi", "c4Linea"].every((id) => S.CONVOS[id].lines.every(([, m]) => S.msgNo(m) >= 0));
  eq("C4.3: tin nhắn Fubuki đều có mã (thêm ở cuối, mã cũ không đổi)", [allMsg, S.msgNo("fav2") < S.msgNo("c4h1")], [true, true]);
  const ctx = (o) => ({ ...base({ lv: 4 }), ...o });
  const tHi = S.TRIGGERS.find((t) => t.id === "c4Hi"), tL = S.TRIGGERS.find((t) => t.id === "c4Linea");
  eq("C4.3: Fubuki nhắn khi Lina đã nghĩ ra việc c4Hi, chưa thì không", [S.check(tHi.when, ctx({ doing: (x) => x === "c4Hi" })), S.check(tHi.when, ctx({ doing: () => false }))], [true, false]);
  eq("C4.3: lời nhờ Linea tới khi đã mua ở Crisp & Co.", [S.check(tL.when, ctx({ done: (x) => x === "c4Ivy" })), S.check(tL.when, ctx({}))], [true, false]);
  // chạy lớp tính: việc kế tiếp chờ đúng cờ
  let q = { ...Q.defaultQuests(), done: Q.MAIN.filter((m) => m.lv < 4).map((m) => m.id) };
  const ok4 = (flags) => (w) => S.check(w, ctx({ story: { ...S.defaultStory(), g: flags } }));
  eq("C4.3: chưa chiếu cảnh mở đầu (op4) thì chưa có việc", Q.nextMain(q, 4, ok4({}))?.id ?? null, null);
  eq("C4.3: có op4 thì nghĩ ra c4Hi", Q.nextMain(q, 4, ok4({ op4: 1 }))?.id, "c4Hi");
  q = { ...q, done: [...q.done, "c4Hi", "c4Fubuki", "c4Ivy"] };
  eq("C4.3: lời nhờ Linea chờ tin Fubuki", [Q.nextMain(q, 4, ok4({}))?.id ?? null, Q.nextMain(q, 4, ok4({ convo_c4Linea: 1 }))?.id], [null, "c4Linea"]);
  let r = Q.report({ ...q, cur: { id: "c4Linea", step: 0, n: 0 } }, { type: "brand", b: 2 }, 5);
  eq("C4.3: bài đạt lời nhờ nhãn khác không tính", r.moved, false);
  r = Q.report(r.q, { type: "brand", b: 0 }, 5); r = Q.report(r.q, { type: "box" }, 6);
  eq("C4.3: đăng đạt Linea rồi mở hộp thì xong, cảnh Lina nghĩ", [r.q.done.includes("c4Linea"), r.scenes], [true, ["c4Box"]]);
  eq("C4.3: xong Linea thì sang phần 2 (việc Juno), Chapter 4 chưa xong", [Q.nextMain(r.q, 4, ok4({ op4: 1 }))?.id ?? null, Q.mainsDone(r.q, 4)], ["c4Juno", false]);
  eq("C4.3: ván đã qua cấp 4 thì Chapter 4 tự xong", Q.mainsDone(Q.catchUp(q, 5), 4), true);
}
// ---------- C4.3 phần 2 (08/12): Đoạn 4–6 Chapter 4 ----------
{
  const ctx = (o) => ({ ...base({ lv: 4 }), ...o });
  const ok4 = (flags, done = []) => (w) => S.check(w, ctx({ story: { ...S.defaultStory(), g: flags }, done: (x) => done.includes(x) }));
  const p1 = ["c4Hi", "c4Fubuki", "c4Ivy", "c4Linea"];
  let q = { ...Q.defaultQuests(), done: [...Q.MAIN.filter((m) => m.lv < 4).map((m) => m.id), ...p1] };
  eq("C4.3 p2: mở hộp Linea xong thì nghĩ ra việc Juno", Q.nextMain(q, 4, ok4({ op4: 1 }))?.id, "c4Juno");
  let r = Q.report({ ...q, cur: { id: "c4Juno", step: 0, n: 0 } }, { type: "go", place: "gclothes" }, 7);
  eq("C4.3 p2: vào tiệm khác không tính", r.moved, false);
  r = Q.report(r.q, { type: "go", place: "shoeshop" }, 7);
  eq("09/12: vào Lumi Sparkle chưa tính, chị Juno chưa nói", [r.moved, r.scenes], [false, []]);
  r = Q.report(r.q, { type: "owner", place: "gclothes" }, 7);
  eq("09/12: chạm quầy tiệm khác không tính", r.moved, false);
  r = Q.report(r.q, { type: "owner", place: "shoeshop" }, 7);
  eq("C4.3 p2: chạm quầy Lumi Sparkle thì chị Juno nói (cảnh c4Juno)", r.scenes, ["c4Juno"]);
  r = Q.report(r.q, { type: "book", job: "boutique" }, 7);
  eq("C4.3 p2: nhận ca tiệm khác không tính", r.q.cur?.step, 1);
  r = Q.report(r.q, { type: "book", job: "sparkle" }, 7);
  eq("C4.3 p2: nhắn chị Juno xin ca thì xong việc Juno", r.q.done.includes("c4Juno"), true);
  q = r.q;
  const done1 = [...q.done];
  // ca đầu là việc phụ, Shika là việc chính kế tiếp: cả hai nhận cùng lúc
  const pend = Q.pending(q, 4, 7, ok4({}, done1));
  eq("C4.3 p2: sau Juno: việc chính Shika + việc phụ ca đầu", [pend.main?.id, pend.side.map((x) => x.id)], ["c4Shika", ["c4Shift"]]);
  const sideEarly = Q.nextSide({ ...Q.defaultQuests(), done: Q.MAIN.filter((m) => m.lv < 4).map((m) => m.id) }, 4, ok4({ book_sparkle: 3 }, [])).map((x) => x.id);
  eq("C4.3 p2: đã nhận ca Sparkle trước truyện thì ca đầu chưa nhận sớm", sideEarly.includes("c4Shift"), false);
  q = Q.accept(q, 4, 7, ok4({}, done1)).q;
  r = Q.report(q, { type: "use", spot: "busstop", place: "goffice" }, 7);
  eq("C4.3 p2: tới trạm xe buýt gặp Shika (cảnh c4Shika)", [r.scenes, r.q.done.includes("c4Shika")], [["c4Shika"], true]);
  r = Q.report(r.q, { type: "shift", job: "sparkle" }, 8);
  eq("C4.3 p2: ca đầu xong (việc phụ), Lina nghĩ (cảnh c4JunoPaid)", [r.q.done.includes("c4Shift"), r.scenes], [true, ["c4JunoPaid"]]);
  q = { ...r.q, cur: { id: "c4Duel", step: 0, n: 0 } };
  r = Q.report(q, { type: "go", place: "runway" }, 8);
  r = Q.report(r.q, { type: "duel", rival: "sienna", win: true }, 8);
  eq("C4.3 p2: đấu người khác không tính", r.q.done.includes("c4Duel"), false);
  const rl = Q.report(r.q, { type: "duel", rival: "celeste", win: false }, 8);
  eq("C4.3 p2: thua Shika: vẫn qua việc, cảnh thua (Skill issue)", [rl.q.done.includes("c4Duel"), rl.scenes], [true, ["c4ShikaLose"]]);
  const rw = Q.report(r.q, { type: "duel", rival: "celeste", win: true }, 8);
  eq("C4.3 p2: thắng Shika: cảnh thắng", rw.scenes, ["c4ShikaWin"]);
  const reW = Q.MAIN.find((m) => m.id === "c4Rematch").when;
  const dn = rl.q.done;
  eq("C4.3 p2: thua thì hôm sau đấu lại; thắng rồi thì thôi", [S.check(reW, ctx({ day: 9, story: { ...S.defaultStory(), g: { lost_celeste: 8 } }, done: (x) => dn.includes(x) })),
    S.check(reW, ctx({ day: 8, story: { ...S.defaultStory(), g: { lost_celeste: 8 } }, done: (x) => dn.includes(x) })),
    S.check(reW, ctx({ day: 9, story: { ...S.defaultStory(), g: { lost_celeste: 8, beat_celeste: 9 } }, done: (x) => dn.includes(x) }))], [true, false, false]);
  eq("C4.3 p2: thua Shika trước truyện thì chưa nhận đấu lại", S.check(reW, ctx({ day: 9, story: { ...S.defaultStory(), g: { lost_celeste: 2 } } })), false);
  // Fubuki báo Maison Pearl gật: cần đấu Shika + xong ca đầu, ban ngày
  const tP = S.TRIGGERS.find((t) => t.id === "c4Pearl"), both = (x) => ["c4Duel", "c4Shift"].includes(x);
  eq("C4.3 p2: Fubuki nhắn buổi chụp: đủ hai việc, 8:00–18:00", [S.check(tP.when, ctx({ done: both, min: 600 })), S.check(tP.when, ctx({ done: (x) => x === "c4Duel", min: 600 })),
    S.check(tP.when, ctx({ done: both, min: 19 * 60 })), S.check(tP.when, ctx({ done: both, min: 7 * 60 }))], [true, false, false, false]);
  const msgsOk = ["c4Pearl", "c4Kai"].every((id) => S.CONVOS[id].lines.every(([, m]) => S.msgNo(m) >= 0));
  eq("C4.3 p2: tin nhắn Fubuki, Kai đều có mã, thêm sau mã phần 1", [msgsOk, S.msgNo("c4l3") < S.msgNo("c4p1"), S.CONVOS.c4Kai.start], [true, true, "me"]);
  q = { ...rl.q, cur: null };
  eq("C4.3 p2: việc Maison Pearl chờ tin Fubuki", [Q.nextMain(q, 4, ok4({}, q.done))?.id ?? null, Q.nextMain(q, 4, ok4({ convo_c4Pearl: 9 }, q.done))?.id], [null, "c4Pearl"]);
  r = Q.report({ ...q, cur: { id: "c4Pearl", step: 0, n: 0 } }, { type: "msg", id: "c4Kai", who: "kai" }, 9);
  r = Q.report(r.q, { type: "shoot", stars: 3 }, 9);
  eq("C4.3 p2: buổi chụp thường với Kai không tính", r.q.done.includes("c4Pearl"), false);
  r = Q.report(r.q, { type: "pearl" }, 9);
  eq("C4.3 p2: chụp Maison Pearl xong; ảnh bị sửa chờ tin Fubuki, Chapter 4 chưa xong", [r.q.done.includes("c4Pearl"), Q.nextMain(r.q, 4, ok4({ op4: 1 }, r.q.done))?.id ?? null, Q.mainsDone(r.q, 4)], [true, null, false]);
}
// ---------- C4.3 phần 3 (09/12): Đoạn 7–9 Chapter 4 ----------
{
  const ctx = (o) => ({ ...base({ lv: 4 }), ...o });
  const ok4 = (flags, done = [], o = {}) => (w) => S.check(w, ctx({ story: { ...S.defaultStory(), g: flags }, done: (x) => done.includes(x), ...o }));
  const p12 = Q.MAIN.filter((m) => m.lv === 4 && !["c4Edit", "c4Launch", "c4Fountain"].includes(m.id)).map((m) => m.id);
  const base4 = { ...Q.defaultQuests(), done: [...Q.MAIN.filter((m) => m.lv < 4).map((m) => m.id), ...p12] };
  // tin nhắn
  const ids = ["c4Edit", "c4A", "c4B", "c4C"];
  eq("C4.3 p3: tin Đoạn 7 đều có mã, thêm sau mã phần 2", [ids.every((id) => S.CONVOS[id].lines.every(([, m]) => [m].flat().every((x) => S.msgNo(x) >= 0))), S.msgNo("c4k1") < S.msgNo("c4e1")], [true, true]);
  // TRIGGERS c4Edit: sáng hôm sau buổi chụp
  const tE = S.TRIGGERS.find((t) => t.id === "c4Edit");
  const pearlDone = (x) => x === "c4Pearl";
  eq("C4.3 p3: ảnh bị sửa: hôm chụp chưa tới; hôm sau 7:00 chưa; 8:00 tới; ván cũ không cờ c4Shot thì không chờ",
    [S.check(tE.when, ctx({ day: 9, min: 600, done: pearlDone, story: S.setFlag(S.defaultStory(), "c4Shot", 9) })),
      S.check(tE.when, ctx({ day: 10, min: 420, done: pearlDone, story: S.setFlag(S.defaultStory(), "c4Shot", 9) })),
      S.check(tE.when, ctx({ day: 10, min: 480, done: pearlDone, story: S.setFlag(S.defaultStory(), "c4Shot", 9) })),
      S.check(tE.when, ctx({ day: 9, min: 600, done: pearlDone }))], [false, false, true, true]);
  // cuộc nhắn c4Edit: Fubuki 3 tin → Lina → Kai 2 tin → Fubuki 2 tin → chọn
  for (const [i, k] of [[0, "c4A"], [1, "c4B"], [2, "c4C"]]) {
    let st = S.startConvo(S.defaultStory(), "c4Edit"); const log = [];
    for (let n = 0; n < 20 && st.convo; n++) {
      const nx = S.convoNext(st);
      if (nx.who === "me" && Array.isArray(nx.id)) { st = S.convoChoose(st, i); continue; }
      const r = S.convoStep(st); st = r.story; log.push(r.msg.who + ":" + r.msg.id);
      if (r.done) { st = S.setFlag(st, S.CONVOS[r.done].end || "x", 10); log.push("end:" + r.done); }
    }
    const want = { c4A: ["me:c4A1", "kai:c4A2"], c4B: ["me:c4B1", "audrey:c4B2"], c4C: ["me:c4C1", "audrey:c4C2", "kai:c4C3"] }[k];
    eq(`C4.3 p3 (${k}): thứ tự tin + nhánh`, log, ["audrey:c4e1", "audrey:c4e2", "audrey:c4e3", "me:c4eMe", "kai:c4ek1", "kai:c4ek2", "audrey:c4f1", "audrey:c4f2", ...want, "end:" + k]);
    // việc Đoạn 7 → 8 → 9 trên lớp tính
    let q = { ...base4 };
    eq(`C4.3 p3 (${k}): việc ảnh bị sửa chờ tin Fubuki`, [Q.nextMain(q, 4, ok4({}, q.done))?.id ?? null, Q.nextMain(q, 4, ok4({ t_c4Edit: 10 }, q.done))?.id], [null, "c4Edit"]);
    let r = Q.report({ ...q, cur: { id: "c4Edit", step: 0, n: 0 } }, { type: "msg", id: "c4Edit", who: "audrey" }, 10);
    eq(`C4.3 p3 (${k}): đọc tin chưa tính, chọn xong mới xong việc`, r.q.done.includes("c4Edit"), false);
    r = Q.report(r.q, { type: "msg", id: k, who: "audrey" }, 10); q = r.q;
    const f = { [k]: 10 };
    eq(`C4.3 p3 (${k}): đêm ra mắt chờ hôm sau`, [r.q.done.includes("c4Edit"), Q.nextMain(q, 4, ok4(f, q.done, { day: 10 }))?.id ?? null, Q.nextMain(q, 4, ok4(f, q.done, { day: 11 }))?.id], [true, null, "c4Launch"]);
    r = Q.report({ ...q, cur: { id: "c4Launch", step: 0, n: 0 } }, { type: "gacha", banner: "gala", n: 1 }, 11);
    eq(`C4.3 p3 (${k}): chưa ra mắt thì quay không tính`, r.q.cur.step, 0);
    r = Q.report(r.q, { type: "launch" }, 11); r = Q.report(r.q, { type: "gacha", banner: "virtual", n: 1 }, 11);
    eq(`C4.3 p3 (${k}): quay banner khác không tính`, r.q.done.includes("c4Launch"), false);
    r = Q.report(r.q, { type: "gacha", banner: "gala", n: 1, set: 0 }, 11);
    eq(`C4.3 p3 (${k}): quay Gala xong việc, cảnh mảnh + bảo hiểm`, [r.q.done.includes("c4Launch"), r.scenes], [true, ["c4Shards"]]);
    q = r.q;
    eq(`C4.3 p3 (${k}): cùng tối nghĩ ra việc đài phun nước, có lời riêng nhánh`, [Q.nextMain(q, 4, ok4(f, q.done, { day: 11 }))?.id, !!Q.MAIN.find((m) => m.id === "c4Fountain").talkBy.includes(k)], ["c4Fountain", true]);
    r = Q.report({ ...q, cur: { id: "c4Fountain", step: 0, n: 0 } }, { type: "talk", npc: "kai" }, 11);
    eq(`C4.3 p3 (${k}): nói với người khác không tính`, r.q.done.includes("c4Fountain"), false);
    r = Q.report(r.q, { type: "talk", npc: "audrey" }, 11);
    const ch = (g) => S.check(S.chapterOf(4).need, ctx({ story: { ...S.defaultStory(), g }, done: (x) => r.q.done.includes(x) }));
    eq(`C4.3 p3 (${k}): nói với Fubuki xong thì hết các việc Chapter 4; chapter xong khi đã thắng Shika`, [Q.mainsDone(r.q, 4), ch({ beat_celeste: 8 }), ch({ lost_celeste: 8 })], [true, true, false]);
  }
  eq("C4.3 p3: được/mất theo lựa chọn (số tạm): A nhiều xu + follower, Kai giận; B ít xu, Kai thân; C đủ xu, ít follower",
    [S.C4_PICK.c4A.coins > S.C4_PICK.c4B.coins, S.C4_PICK.c4A.hearts.kai, S.C4_PICK.c4B.hearts.kai, S.C4_PICK.c4C.fans < S.C4_PICK.c4A.fans], [true, -1, 1, true]);
  const say = (k, npc) => { const st = S.setFlag(S.defaultStory(), k, 10); return S.sayIfFor(st, npc, ctx({ day: 11, story: st }))?.id ?? null; };
  eq("C4.3 p3: lần tới gặp: nhánh A Kai nhắc tấm thật, nhánh B Fubuki kể sếp la; nhánh khác thì không", [say("c4A", "kai"), say("c4B", "kai"), say("c4B", "audrey"), say("c4C", "audrey")], ["c4KaiA", null, "c4FubukiB", null]);
}
// ---------- C5.3 phần 1 (09/12): Đoạn 1–3 Chapter 5 ----------
{
  const c5 = Q.MAIN.filter((m) => m.lv === 5).map((m) => m.id);
  eq("C5.3: thứ tự việc Chapter 5 (phần 1–3)", c5, ["c5Chart", "c5Roxy", "c5Momo", "c5Capsule", "c5Curl", "c5Shift", "c5Nova", "c5Duel", "c5Rematch", "c5Sound", "c5Gala", "c5Vote", "c5Spin", "c5Battle", "c5Truck"]);
  const ids = ["c5FubukiAC", "c5FubukiB", "c5Roxy"];
  eq("C5.3: tin nhắn Fubuki, Roxy đều có mã (thêm ở cuối, mã cũ không đổi)", [ids.every((id) => S.CONVOS[id].lines.every(([, m]) => S.msgNo(m) >= 0)), S.msgNo("c4C3") < S.msgNo("c5f1")], [true, true]);
  eq("C5.3: Lina đáp Roxy ở khung chat Roxy", [S.CONVOS.c5Roxy.with, S.CONVOS.c5Roxy.lines.filter(([w]) => w === "me").length], ["roxy", 1]);
  const ctx = (o) => ({ ...base({ lv: 5 }), ...o });
  const st = (g) => ({ ...S.defaultStory(), g });
  const due = (o) => S.dueTriggers(o.story || S.defaultStory(), ctx(o)).map((t) => t.id).filter((id) => id.startsWith("c5"));
  const doing = (x) => x === "c5Chart";
  eq("C5.3: chưa nhận c5Chart thì Fubuki chưa nhắn", due({ doing: () => false }), []);
  eq("C5.3: nhánh A Chương 4 → tin \"mặt cậu trên banner\"", due({ doing, story: st({ c4A: 3 }) }), ["c5ChartAC"]);
  eq("C5.3: nhánh B Chương 4 → tin \"người mẫu khác\"", due({ doing, story: st({ c4B: 3 }) }), ["c5ChartB"]);
  eq("C5.3: ván không có cờ Chương 4 → bản A/C", due({ doing }), ["c5ChartAC"]);
  eq("C5.3: đã nhắn rồi thì không nhắn lại", due({ doing, story: st({ c4B: 3, t_c5ChartB: 5 }) }), []);
  // chạy lớp tính
  let q = { ...Q.defaultQuests(), done: Q.MAIN.filter((m) => m.lv < 5).map((m) => m.id) };
  const ok5 = (flags) => (w) => S.check(w, ctx({ story: st(flags) }));
  eq("C5.3: chưa chiếu cảnh mở đầu (op5) thì chưa có việc", Q.nextMain(q, 5, ok5({}))?.id ?? null, null);
  eq("C5.3: có op5 thì nghĩ ra c5Chart", Q.nextMain(q, 5, ok5({ op5: 1 }))?.id, "c5Chart");
  let r = Q.report({ ...q, cur: { id: "c5Chart", step: 0, n: 0 } }, { type: "msg", id: "c5FubukiAC" }, 5);
  eq("C5.3: tin Fubuki xong chưa tính, phải đáp Roxy", r.moved, false);
  r = Q.report(r.q, { type: "msg", id: "c5Roxy" }, 5); r = Q.report(r.q, { type: "go", place: "neon" }, 5);
  eq("C5.3: đáp Roxy rồi tới Neon thì xong Đoạn 1, Lina nghĩ (c5Neon)", [r.q.done.includes("c5Chart"), r.scenes], [true, ["c5Neon"]]);
  q = { ...r.q, cur: { id: "c5Roxy", step: 0, n: 0 } };
  r = Q.report(q, { type: "talk", npc: "roxy", place: "neon" }, 5);
  eq("C5.3: nói với Roxy thì màn LED + cảnh c5Look", [r.q.done.includes("c5Roxy"), r.scenes], [true, ["c5Look"]]);
  q = { ...r.q, cur: { id: "c5Momo", step: 0, n: 0 } };
  r = Q.report(q, { type: "buy", place: "nclothes" }, 5);
  eq("C5.3: mua trước khi Momo nói lần đầu không tính", r.moved, false);
  r = Q.report(q, { type: "owner", place: "nclothes" }, 5); r = Q.report(r.q, { type: "buy", place: "boutique" }, 5);
  eq("C5.3: mua ở tiệm khác không tính", r.q.cur?.step, 1);
  r = Q.report(r.q, { type: "buy", place: "nclothes" }, 5);
  eq("C5.3: vào Pixel Pop, mua xong → hai cảnh Momo", [r.q.done.includes("c5Momo"), r.scenes], [true, ["c5MomoBuy"]]);
  const cap = (win) => Q.report({ ...r.q, cur: { id: "c5Capsule", step: 0, n: 0 } }, { type: "capsule", n: 1, win }, 5);
  eq("C5.3: quay ra viên thường → \"Tất\", ra hiếm → \"Bốc trúng secret\"", [cap(false).scenes, cap(true).scenes], [["c5Socks"], ["c5Lucky"]]);
  eq("(cố ý sai) C5.3: viên thường mà Lina nghĩ \"Bốc trúng secret\"", cap(false).scenes, ["c5Lucky"], true);
  const end = cap(false).q;
  eq("C5.3: ván đã qua cấp 5 thì Chapter 5 tự xong", Q.mainsDone(Q.catchUp(q, 6), 5), true);
  // ---------- C5.3 phần 2 (09/12): Đoạn 4–6 ----------
  const okD = (flags, done, day) => (w) => S.check(w, ctx({ story: st(flags), done: (id) => done.includes(id), ...(day ? { day } : {}) }));
  eq("C5.3 p2: quay viên nang xong thì nghĩ ra việc Lumi Curl", Q.nextMain(end, 5, okD({ op5: 1 }, end.done))?.id, "c5Curl");
  q = { ...end, cur: { id: "c5Curl", step: 0, n: 0 } };
  r = Q.report(q, { type: "owner", place: "nclothes" }, 6);
  eq("C5.3 p2: chạm quầy tiệm khác không tính", r.moved, false);
  eq("09/12: vào Lumi Curl chưa tính", Q.report(q, { type: "go", place: "salon" }, 6).moved, false);
  r = Q.report(q, { type: "owner", place: "salon" }, 6);
  eq("C5.3 p2: vào Lumi Curl thì chị Suri nói (cảnh c5Suri)", r.scenes, ["c5Suri"]);
  r = Q.report(r.q, { type: "book", job: "sparkle" }, 6);
  eq("C5.3 p2: nhận ca tiệm khác không tính", r.q.cur?.step, 1);
  r = Q.report(r.q, { type: "book", job: "curl" }, 6);
  eq("C5.3 p2: nhắn chị Suri xin ca thì xong việc Lumi Curl", r.q.done.includes("c5Curl"), true);
  q = r.q;
  const d5 = [...q.done], pend5 = Q.pending(q, 5, 6, okD({}, d5));
  eq("C5.3 p2: sau Lumi Curl: việc chính Nova + việc phụ ca đầu", [pend5.main?.id, pend5.side.map((x) => x.id)], ["c5Nova", ["c5Shift"]]);
  const early5 = Q.nextSide({ ...Q.defaultQuests(), done: Q.MAIN.filter((m) => m.lv < 5).map((m) => m.id) }, 5, okD({ book_curl: 3 }, [])).map((x) => x.id);
  eq("C5.3 p2: đã nhận ca Lumi Curl trước truyện thì ca đầu chưa nhận sớm", early5.includes("c5Shift"), false);
  q = Q.accept(q, 5, 6, okD({}, d5)).q;
  r = Q.report(q, { type: "talk", npc: "roxy", place: "neon" }, 6);
  eq("C5.3 p2: nói với Roxy không phải gặp Nova", r.q.done.includes("c5Nova"), false);
  r = Q.report(q, { type: "nova" }, 6);
  eq("C5.3 p2: chạm Nova thì xong việc Nova (cảnh c5Nova do game diễn trước, bước không có cảnh sau)", [r.q.done.includes("c5Nova"), r.scenes], [true, []]);
  r = Q.report(r.q, { type: "shift", job: "cafe" }, 7);
  eq("C5.3 p2: ca ở quán Mira không tính ca đầu Lumi Curl", r.q.done.includes("c5Shift"), false);
  r = Q.report(r.q, { type: "shift", job: "curl" }, 7);
  eq("C5.3 p2: ca đầu Lumi Curl xong (việc phụ), chị Suri nói + Lina nghĩ (cảnh c5SuriPaid)", [r.q.done.includes("c5Shift"), r.scenes], [true, ["c5SuriPaid"]]);
  q = { ...r.q, cur: { id: "c5Duel", step: 0, n: 0 } };
  r = Q.report(q, { type: "go", place: "runway" }, 7);
  r = Q.report(r.q, { type: "duel", rival: "celeste", win: true }, 7);
  eq("C5.3 p2: đấu người khác không tính", r.q.done.includes("c5Duel"), false);
  const nl = Q.report(r.q, { type: "duel", rival: "nova", win: false }, 7), nw = Q.report(r.q, { type: "duel", rival: "nova", win: true }, 7);
  eq("C5.3 p2: thua Nova: vẫn qua việc, cảnh thua (\"giày thể thao trong đầu\")", [nl.q.done.includes("c5Duel"), nl.scenes], [true, ["c5NovaLose"]]);
  eq("C5.3 p2: thắng Nova: cảnh thắng (gương mặt Virtual Realm)", [nw.q.done.includes("c5Duel"), nw.scenes], [true, ["c5NovaWin"]]);
  const reW5 = Q.MAIN.find((m) => m.id === "c5Rematch").when, okR = (flags, day) => S.check(reW5, ctx({ day, story: st(flags), done: (id) => nl.q.done.includes(id) }));
  eq("C5.3 p2: thua Nova: hôm đó chưa đấu lại, hôm sau mới đấu lại; thắng rồi thì thôi", [okR({ lost_nova: 7 }, 7), okR({ lost_nova: 7 }, 8), okR({ lost_nova: 7, beat_nova: 8 }, 9)], [false, true, false]);
  const rm = Q.report({ ...nl.q, cur: null, side: [{ id: "c5Rematch", step: 0, n: 0 }] }, { type: "duel", rival: "nova", win: false }, 8);
  eq("C5.3 p2: đấu lại thua thì chưa xong, cảnh thua", [rm.q.done.includes("c5Rematch"), rm.scenes], [false, ["c5NovaLose"]]);
  // Roxy nhắn sau khi thắng Nova + xong ca đầu
  const due5 = (flags, done) => S.dueTriggers(st(flags), ctx({ story: st(flags), done: (id) => done.includes(id) })).map((t) => t.id).filter((id) => id === "c5Sound");
  eq("C5.3 p2: thua Nova thì Roxy chưa nhắn", due5({ lost_nova: 7 }, ["c5Duel", "c5Shift"]), []);
  eq("C5.3 p2: thắng mà chưa làm ca đầu Lumi Curl thì Roxy chưa nhắn", due5({ beat_nova: 7 }, ["c5Duel"]), []);
  eq("C5.3 p2: thắng Nova + xong ca đầu thì Roxy nhắn", due5({ beat_nova: 7 }, ["c5Duel", "c5Shift"]), ["c5Sound"]);
  eq("C5.3 p2: đã nhắn rồi thì không nhắn lại", due5({ beat_nova: 7, t_c5Sound: 7 }, ["c5Duel", "c5Shift"]), []);
  eq("(cố ý sai) C5.3 p2: thua Nova mà Roxy vẫn nhắn", due5({ lost_nova: 7 }, ["c5Duel", "c5Shift"]), ["c5Sound"], true);
  eq("C5.3 p2: tin Roxy có mã (thêm ở cuối), Lina không phải đáp", [S.CONVOS.c5Sound.lines.every(([, m]) => S.msgNo(m) > S.msgNo("c5r4")), S.CONVOS.c5Sound.lines.some(([w]) => w === "me")], [true, false]);
  // buổi thử âm thanh
  const aft = { ...nw.q, done: [...nw.q.done, "c5Shift"] };
  eq("C5.3 p2: chưa có tin Roxy thì chưa nghĩ ra việc thử âm thanh", Q.nextMain(aft, 5, okD({}, aft.done))?.id ?? null, null);
  eq("C5.3 p2: có tin Roxy thì nghĩ ra c5Sound", Q.nextMain(aft, 5, okD({ convo_c5Sound: 7 }, aft.done))?.id, "c5Sound");
  r = Q.report({ ...aft, cur: { id: "c5Sound", step: 0, n: 0 } }, { type: "sound" }, 8);
  eq("C5.3 p2: thử âm thanh xong (cảnh c5Vex do game diễn trước)", r.q.done.includes("c5Sound"), true);
  // ---------- C5.3 phần 3: Đoạn 7–9 ----------
  const aSound = r.q;
  const due7 = (flags, done, o = {}) => S.dueTriggers(st(flags), ctx({ story: st(flags), done: (id) => done.includes(id), ...o })).map((t) => t.id).filter((id) => id.startsWith("c5Prep") || id === "c5NovaEve");
  eq("C5.3 p3: chưa thử âm thanh thì Fubuki chưa nhắn ba việc", due7({}, []), []);
  eq("C5.3 p3: thử âm thanh xong thì Fubuki nhắn ba việc (cùng tối)", due7({}, ["c5Sound"], { day: 8, min: 22 * 60 }), ["c5Prep"]);
  eq("C5.3 p3: Nova nhắn tối hôm sau (từ 19:00), hôm đó chưa", [due7({ t_c5Prep: 8, convo_c5Prep: 8 }, ["c5Sound"], { day: 8, min: 22 * 60 }), due7({ t_c5Prep: 8, convo_c5Prep: 8 }, ["c5Sound"], { day: 9, min: 18 * 60 }), due7({ t_c5Prep: 8, convo_c5Prep: 8 }, ["c5Sound"], { day: 9, min: 19 * 60 })], [[], [], ["c5NovaEve"]]);
  eq("C5.3 p3: đêm đối đầu xong rồi thì Nova không nhắn nữa", due7({ t_c5Prep: 8, convo_c5Prep: 8 }, ["c5Sound", "c5Battle"], { day: 11, min: 20 * 60 }), []);
  eq("(cố ý sai) C5.3 p3: Nova nhắn ngay tối thử âm thanh", due7({ t_c5Prep: 8, convo_c5Prep: 8 }, ["c5Sound"], { day: 8, min: 22 * 60 }), ["c5NovaEve"], true);
  eq("C5.3 p3: tin mới đều có mã (thêm ở cuối, mã cũ không đổi), Nova/Vex có trong danh bạ",
    [["c5Prep", "c5NovaEve", "c5SuriHair", "c5VexC"].every((id) => S.CONVOS[id].lines.every(([, m]) => S.msgNo(m) > S.msgNo("c5s4"))), S.msgNo("c5s4"), PEOPLE.includes("nova"), PEOPLE.includes("vex")], [true, S.msgNo("c5s1") + 3, true, true]);
  const sides = Q.nextSide(aSound, 5, okD({ convo_c5Prep: 8 }, aSound.done)).map((m) => m.id);
  eq("C5.3 p3: có tin Fubuki thì nghĩ ra ba việc phụ cùng lúc", sides.filter((id) => ["c5Gala", "c5Vote", "c5Spin"].includes(id)), ["c5Gala", "c5Vote", "c5Spin"]);
  eq("C5.3 p3: chưa có tin Fubuki thì chưa có ba việc", Q.nextSide(aSound, 5, okD({}, aSound.done)).map((m) => m.id).filter((id) => id.startsWith("c5")), []);
  let p3 = { ...aSound, side: [{ id: "c5Gala", step: 0, n: 0 }, { id: "c5Vote", step: 0, n: 0 }, { id: "c5Spin", step: 0, n: 0 }] };
  let r3 = Q.report(p3, { type: "gacha", banner: "gala", n: 1 }, 9);
  eq("C5.3 p3: quay banner Gala không tính", r3.q.done.includes("c5Spin"), false);
  r3 = Q.report(r3.q, { type: "gacha", banner: "virtual", n: 1 }, 9);
  eq("C5.3 p3: quay banner Virtual Realm thì xong + Lina nghĩ (cảnh c5Spun)", [r3.q.done.includes("c5Spin"), r3.scenes], [true, ["c5Spun"]]);
  r3 = Q.report(Q.report(r3.q, { type: "post", hit: false }, 9).q, { type: "locker5" }, 9);
  eq("C5.3 p3: đăng bài + lấy bộ Gala thì xong cả ba", ["c5Gala", "c5Vote", "c5Spin"].every((id) => r3.q.done.includes(id)), true);
  const okB = (flags, day) => Q.nextMain(r3.q, 5, okD(flags, r3.q.done, day))?.id ?? null;
  eq("C5.3 p3: đêm đối đầu từ đêm thứ hai sau thử âm thanh (cờ c5Eve = ngày thử + 1)", [okB({ c5Eve: 9 }, 9), okB({ c5Eve: 9 }, 10)], [null, "c5Battle"]);
  eq("C5.3 p3: chưa xong ba việc thì chưa tới đêm đối đầu", Q.nextMain(aSound, 5, okD({ c5Eve: 9 }, aSound.done, 12))?.id ?? null, null);
  r3 = Q.report({ ...r3.q, cur: { id: "c5Battle", step: 0, n: 0 } }, { type: "battle", pick: "c5B" }, 10);
  eq("C5.3 p3: đêm đối đầu xong thì tới xe đồ ăn", [r3.q.done.includes("c5Battle"), Q.nextMain(r3.q, 5, okD({}, r3.q.done))?.id], [true, "c5Truck"]);
  eq("C5.3 p3: chưa ra xe đồ ăn thì Chapter 5 chưa xong", Q.mainsDone(r3.q, 5), false);
  r3 = Q.report({ ...r3.q, cur: { id: "c5Truck", step: 0, n: 0 } }, { type: "truck" }, 10);
  eq("C5.3 p3: ra xe đồ ăn thì xong mọi việc Chapter 5", Q.mainsDone(r3.q, 5), true);
  const ch5 = S.chapterOf(5).need;
  eq("C5.3 p3: Chapter 5 xong cần thắng Nova + xong xe đồ ăn", [ch5.flag, ch5.done], ["beat_nova", "c5Truck"]);
  eq("C5.3 p3: được/mất (số tạm): A nhiều follower + xu, B ít follower không xu, Fubuki giận; C có follower, Roxy thân",
    [S.C5_PICK.c5A.fans > S.C5_PICK.c5C.fans && S.C5_PICK.c5C.fans > S.C5_PICK.c5B.fans, S.C5_PICK.c5B.coins, S.C5_PICK.c5B.hearts.audrey, S.C5_PICK.c5C.hearts.roxy], [true, 0, -1, 1]);
  eq("C5.3 p2: ván đang dừng sau Đoạn 3 (bản phần 1) nạp lại thì đi tiếp Lumi Curl", Q.nextMain(Q.cleanQuests(end), 5, okD({ op5: 1 }, end.done))?.id, "c5Curl");
}
// ---------- C6.3 phần 1 (09/12): Đoạn 1–3 Chapter 6 ----------
{
  const c6 = Q.MAIN.filter((m) => m.lv === 6).map((m) => m.id);
  eq("C6.3: thứ tự việc Chapter 6 (phần 3: c6Fw đứng cuối, bỏ chỗ giữ c6Wip)", c6, ["c6Letter", "c6Square", "c6Board", "c6PcMira", "c6PcHazel", "c6PcWillow", "c6PcIvy", "c6PcMomo", "c6Look", "c6Sign", "c6Sixth", "c6Fw"]);
  eq("C6.3: tin Mira có mã (thêm ở cuối, mã cũ không đổi), Lina đáp một câu ở khung chat Mira",
    [S.CONVOS.c6Mira.lines.every(([, m]) => S.msgNo(m) > S.msgNo("c5x1")), S.CONVOS.c6Mira.with, S.CONVOS.c6Mira.lines.filter(([w]) => w === "me").length], [true, "mira", 1]);
  const ctx = (o) => ({ ...base({ lv: 6 }), ...o });
  const st = (g) => ({ ...S.defaultStory(), g });
  const due = (o) => S.dueTriggers(o.story || S.defaultStory(), ctx(o)).map((t) => t.id).filter((id) => id.startsWith("c6"));
  eq("C6.3: chưa đọc thư thì Mira chưa nhắn", due({}), []);
  eq("C6.3: đọc thư xong (cờ c6Read) thì Mira nhắn, một lần", [due({ story: st({ c6Read: 20 }) }), due({ story: st({ c6Read: 20, t_c6Mira: 20 }) })], [["c6Mira"], []]);
  let q = { ...Q.defaultQuests(), done: Q.MAIN.filter((m) => m.lv < 6).map((m) => m.id) };
  const ok6 = (flags) => (w) => S.check(w, ctx({ story: st(flags) }));
  eq("C6.3: chưa chiếu cảnh mở đầu (op6) thì chưa có việc", Q.nextMain(q, 6, ok6({}))?.id ?? null, null);
  eq("C6.3: có op6 thì nghĩ ra c6Letter", Q.nextMain(q, 6, ok6({ op6: 1 }))?.id, "c6Letter");
  let r = Q.report({ ...q, cur: { id: "c6Letter", step: 0, n: 0 } }, { type: "go", place: "fweek" }, 20);
  eq("C6.3: chưa mở thư mà tới quảng trường thì chưa tính", r.moved, false);
  r = Q.report(r.q, { type: "letter" }, 20);
  eq("C6.3: mở thư xong thì chờ tin Mira", [r.moved, r.q.cur.step], [true, 1]);
  r = Q.report(r.q, { type: "msg", id: "c6Mira" }, 20);
  eq("C6.3: đáp Mira xong thì Mira tới cửa (cảnh c6MiraDoor)", r.scenes, ["c6MiraDoor"]);
  r = Q.report(r.q, { type: "go", place: "fweek" }, 20);
  eq("C6.3: tới quảng trường thì xong Đoạn 1, Lina nghĩ (cảnh c6Square)", [r.q.done.includes("c6Letter"), r.scenes], [true, ["c6Square"]]);
  q = { ...r.q, cur: { id: "c6Square", step: 0, n: 0 } };
  eq("C6.3: gặp Bella trước Vivi không tính", Q.report(q, { type: "bella" }, 20).moved, false);
  r = Q.report(Q.report(q, { type: "vivi" }, 20).q, { type: "bella" }, 20);
  eq("C6.3: Vivi rồi Bella thì xong Đoạn 2", [r.q.done.includes("c6Square"), Q.nextMain(r.q, 6, ok6({ op6: 1 }))?.id], [true, "c6Board"]);
  q = { ...r.q, cur: { id: "c6Board", step: 0, n: 0 } };
  eq("C6.3: chạm bảng ghim trước khi vào phòng may không tính", Q.report(q, { type: "pinboard" }, 20).moved, false);
  r = Q.report(Q.report(q, { type: "go", place: "sewing" }, 20).q, { type: "pinboard" }, 20);
  eq("C6.3: vào phòng may, ngồi trước bảng ghim thì xong Đoạn 3", r.q.done.includes("c6Board"), true);
  eq("(cố ý sai) C6.3: chạm bảng ghim là xong luôn, không cần vào phòng may", Q.report(q, { type: "pinboard" }, 20).q.done.includes("c6Board"), true, true);
  eq("C6.3: xong Đoạn 3 mà chưa có năm món thì chưa có việc chính, Chapter 6 chưa xong", [Q.nextMain(r.q, 6, ok6({ op6: 1 }))?.id ?? null, Q.mainsDone(r.q, 6)], [null, false]);
  eq("C6.3: Vivi / Bella đứng trong giờ quảng trường (9:00–20:00)", [Q.C6_SQ_FROM, Q.C6_SQ_TO], [9 * 60, 20 * 60]);
  // ---------- C6.3 phần 2 (09/12): Đoạn 4–6 ----------
  const okD6 = (flags, done) => (w) => S.check(w, ctx({ story: st(flags), done: (id) => done.includes(id) }));
  let p = r.q;
  const sides = Q.nextSide(p, 6, okD6({ op6: 1 }, p.done)).map((m) => m.id);
  eq("C6.3 p2: xong bảng ghim thì cùng lúc có năm việc phụ (thứ tự nào cũng được)", sides, Q.PL_QUESTS);
  eq("C6.3 p2: chưa xong bảng ghim thì chưa có việc phụ nào", Q.nextSide(q, 6, okD6({ op6: 1 }, q.done)).length, 0);
  p = Q.accept(p, 6, 20, okD6({ op6: 1 }, p.done)).q;
  eq("C6.3 p2: nhận năm việc phụ, việc chính chưa có (chờ Kai nhắn)", [p.side.map((x) => x.id), p.cur], [Q.PL_QUESTS, null]);
  eq("C6.3 p2: may nơ khi chưa gặp Mira không tính", Q.report(p, { type: "sew", code: "bow/plBow" }, 20).moved, false);
  r = Q.report(p, { type: "talk", npc: "hazel" }, 20);
  eq("C6.3 p2: gặp Hazel thì cảnh c6PcHazel, việc Hazel sang bước may", [r.scenes, r.q.side.find((x) => x.id === "c6PcHazel").step], [["c6PcHazel"], 1]);
  r = Q.report(r.q, { type: "owner", place: "gclothes" }, 20);
  eq("C6.3 p2: chạm quầy Crisp & Co. thì cảnh cô Ivy (việc phụ cũng nghe bước owner)", r.scenes, ["c6PcIvy"]);
  r = Q.report(r.q, { type: "sew", code: "top/plBlouse" }, 20);
  eq("C6.3 p2: may blouse xong thì xong việc Hazel, Lina nghĩ (c6Sewn)", [r.q.done.includes("c6PcHazel"), r.scenes], [true, ["c6Sewn"]]);
  eq("C6.3 p2: may món khác (áo khoác) cho việc Ivy không làm xong việc Willow", Q.report(r.q, { type: "sew", code: "other/plJacket" }, 20).q.done.includes("c6PcWillow"), false);
  for (const [ev, code] of [[{ type: "talk", npc: "mira" }, "bow/plBow"], [{ type: "talk", npc: "willow" }, "skirt/plSkirt"], [null, "other/plJacket"], [{ type: "owner", place: "nclothes" }, "shoes/plBoots"]]) {
    if (ev) r = Q.report(r.q, ev, 21);
    r = Q.report(r.q, { type: "sew", code }, 21);
  }
  eq("C6.3 p2: đủ năm món thì năm việc phụ xong, còn chờ Kai nhắn", [Q.PL_QUESTS.every((id) => r.q.done.includes(id)), r.q.side.length, Q.nextMain(r.q, 6, okD6({ op6: 1 }, r.q.done))?.id ?? null], [true, 0, null]);
  eq("C6.3 p2: Kai nhắn khi xong năm việc phụ, một lần; chưa đủ thì chưa", [due({ done: (id) => r.q.done.includes(id) }), due({ done: (id) => r.q.done.includes(id), story: st({ t_c6Kai: 21 }) }), due({ done: (id) => id !== "c6PcMomo" && r.q.done.includes(id) })], [["c6Kai"], [], []]);
  eq("C6.3 p2: tin Fubuki theo cờ bản vẽ áo khoác (c6p_3), Roxy theo bốt (c6p_4), đêm may (c6Late) rồi Lina nghĩ",
    [due({ story: st({ c6p_3: 20 }) }), due({ story: st({ c6p_4: 20 }) }), due({ story: st({ c6Late: 20 }) }), due({ story: st({ c6Late: 20, t_c6Night: 20, convo_c6Night: 20 }) })], [["c6Fubuki"], ["c6Roxy"], ["c6Night"], ["c6Crois"]]);
  eq("C6.3 p2: tin mới có mã, thêm ở cuối", ["c6f1", "c6f2", "c6x1", "c6n1", "c6k1", "c6k2", "c6k3"].every((m) => S.msgNo(m) > S.msgNo("c6m4")), true);
  {
    const { STRINGS } = await import("./chu.js"); await import("./chu-chapter-6.js");
    eq("C6.3 p2: tin Kai bản chưa có nhà (c6k3s) có mã sau c6k3, đủ chữ hai thứ tiếng, không nhắc vườn",
      [S.msgNo("c6k3s") > S.msgNo("c6k3"), ["en", "vi"].map((L) => /garden|vườn/i.test(STRINGS[L].storyMsg.c6k3s || "garden"))], [true, [false, false]]);
  }
  eq("C6.3 p2: Kai nhắn xong thì nghĩ ra việc lookbook", Q.nextMain(r.q, 6, okD6({ op6: 1, convo_c6Kai: 21 }, r.q.done))?.id, "c6Look");
  q = { ...r.q, cur: { id: "c6Look", step: 0, n: 0 } };
  r = Q.report(q, { type: "look6" }, 22);
  eq("C6.3 p2: chụp lookbook xong thì sang hỏi Rose về chữ ký", [r.q.done.includes("c6Look"), Q.nextMain(r.q, 6, okD6({ op6: 1, convo_c6Kai: 21 }, r.q.done))?.id], [true, "c6Sign"]);
  q = { ...r.q, cur: { id: "c6Sign", step: 0, n: 0 } };
  eq("C6.3 p2: Rose có dấu \"!\" (bước talk, quiet) trong lúc hỏi chữ ký", [Q.talkStep(q, "rose")?.quest, Q.talkStep(q, "rose")?.step.quiet], ["c6Sign", true]);
  r = Q.report(q, { type: "talk", npc: "rose" }, 22);
  eq("C6.3 p2: chạm Rose thì cảnh c6Sign, rồi tới món thứ sáu", [r.scenes, Q.nextMain(r.q, 6, okD6({ op6: 1 }, r.q.done))?.id], [["c6Sign"], "c6Sixth"]);
  q = { ...r.q, cur: { id: "c6Sixth", step: 0, n: 0 } };
  r = Q.report(q, { type: "sixth" }, 23);
  // 12/12 (Clair: việc mai mới làm được thì mai mới hiện): việc Fashion Week chỉ hiện vào Chủ nhật
  const okSun = (wd) => (w) => S.check(w, ctx({ story: st({ op6: 1 }), done: (id) => r.q.done.includes(id), weekday: wd }));
  eq("C6.3 p3: may món thứ sáu xong, ngày thường chưa nghĩ ra việc Fashion Week, Chủ nhật mới nghĩ ra; Chapter 6 chưa xong",
    [r.q.done.includes("c6Sixth"), Q.nextMain(r.q, 6, okSun(2))?.id ?? null, Q.nextMain(r.q, 6, okSun(6))?.id ?? null, Q.mainsDone(r.q, 6)], [true, null, "c6Fw", false]);
  // ---------- C6.3 phần 3 (09/12): Đoạn 7–9 ----------
  q = { ...r.q, cur: { id: "c6Fw", step: 0, n: 0 } };
  eq("C6.3 p3: báo thua (sự kiện khác) không làm xong việc", Q.report(q, { type: "duel", rival: "bella", win: false }, 28).moved, false);
  r = Q.report(q, { type: "fw6" }, 28);
  eq("C6.3 p3: xong Đoạn 9 (fw6) thì mọi việc Chapter 6 xong", [r.q.done.includes("c6Fw"), Q.mainsDone(r.q, 6)], [true, true]);
  const ch6 = S.chapterOf(6).need;
  eq("C6.3 p3: Chapter 6 xong cần cờ c6Win (thắng vòng cuối) + xong c6Fw", [ch6.flag, ch6.done], ["c6Win", "c6Fw"]);
  eq("C6.3 p3: chưa thắng Bella (chưa có c6Win) thì Chapter 6 chưa xong dù xong việc", S.check(ch6, ctx({ story: st({}), done: (id) => r.q.done.includes(id) })), false);
  eq("C6.3 p3: tin sáng Chủ nhật chỉ khi đang làm c6Fw và đúng Chủ nhật, một lần",
    [due({ doing: (id) => id === "c6Fw", weekday: 6 }), due({ doing: (id) => id === "c6Fw", weekday: 5 }), due({ doing: (id) => id === "c6Fw", weekday: 6, story: st({ t_c6Sun: 28 }) })], [["c6Sun"], [], []]);
  eq("C6.3 p3: thua vòng truyện (cờ c6Lost) thì Vivi nhắn, một lần", [due({ story: st({ c6Lost: 28 }) }), due({ story: st({ c6Lost: 28, t_c6Vivi: 28 }) })], [["c6Vivi"], []]);
  eq("C6.3 p3: tin sáng Chủ nhật mỗi người vào khung chat của mình (cross), tin Vivi có mã mới ở cuối",
    [S.CONVOS.c6Sun.cross, S.CONVOS.c6Sun.lines.map(([w]) => w), ["c6s1", "c6s2", "c6s3", "c6s4", "c6s5", "c6v1"].every((m) => S.msgNo(m) > S.msgNo("c6k3s")), PEOPLE.includes("vivi")],
    [true, ["mira", "hazel", "willow", "audrey", "suri"], true, true]);
  eq("C6.3 p3: được/mất (số tạm): A Bella +4, B Bella −6 và giải nửa follower, C +600 follower ngay + Hazel thân; A thắng thêm 300",
    [S.C6_PICK.c6A.bella, S.C6_PICK.c6B.bella, S.C6_PICK.c6B.half, S.C6_PICK.c6C.fans, S.C6_PICK.c6C.hearts.hazel, S.C6_PICK.c6A.winFans, S.C6_PICK.c6A.hearts.rose], [4, -6, true, 600, 1, 300, 1]);

  eq("(cố ý sai) C6.3 p2: chưa nói chuyện với Mira mà may được nơ", Q.report(p, { type: "sew", code: "bow/plBow" }, 20).moved, true, true);
  eq("C6.3 p2: ô bảng ghim theo thứ tự khu, món thứ sáu là đầm Hải Đăng", Q.PL_CODES, ["bow/plBow", "top/plBlouse", "skirt/plSkirt", "other/plJacket", "shoes/plBoots", "dress/plLighthouse"]);
}
const at2c = (FW, fw0, sun, won) => ({ ...fw0, week: FW.weekOf(sun), won });
// ---------- C6.3 phần 3: luật Fashion Week tuần truyện (song/tuan-le.js) ----------
{
  const FW = await import("./tuan-le.js");
  const { CATALOG, SEW_ONLY } = await import("../kho.js");
  const ALL = [...CATALOG, ...SEW_ONLY];
  const sun = 28, t = (min) => ({ day: sun, min }), fw0 = FW.defaultFw(), story = { rivals: FW.STORY6, final: 0 };
  eq("C6.3 p3: ngày 28 là Chủ nhật", FW.isFwDay(sun), true);
  eq("C6.3 p3: sảnh chỉ xem (lock) thì không đấu được, lý do story", FW.fwStatus(fw0, t(13 * 60), 6, CATALOG, { lock: true }).why, "story");
  const st = FW.fwStatus(fw0, t(13 * 60), 6, CATALOG, story);
  eq("C6.3 p3: tuần truyện ba vòng cố định Sienna → Shika → Bella, vòng tới là Sienna", [st.rivals.map((r) => r.id), st.rival.id, st.why], [["sienna", "celeste", "bella"], "sienna", null]);
  eq("C6.3 p3: luật thường (không truyện) vẫn xoay đối thủ như cũ", FW.fwStatus(fw0, t(13 * 60), 6, CATALOG).rivals.map((r) => r.id), FW.weekRivals(FW.weekOf(sun), CATALOG).map((r) => r.id));
  const five = { hair: { id: "long" }, bow: { id: "plBow" }, top: { id: "plBlouse" }, skirt: { id: "plSkirt" }, other: { id: "plJacket" }, shoes: { id: "plBoots" } };
  const two = { hair: { id: "long" }, bow: { id: "plBow" }, shoes: { id: "plBoots" } };
  const fin = { hair: { id: "long" }, bow: { id: "plBow" }, dress: { id: "plLighthouse" }, other: { id: "plJacket" }, shoes: { id: "plBoots" } };
  eq("C6.3 p3: đếm món bộ sưu tập đang mặc", [FW.plWorn(five, ALL), FW.plWorn(two, ALL), FW.plWorn(fin, ALL)], [5, 2, 4]);
  // 12/12 (Clair chọn B): không bắt mặc đủ số món nữa, chỉ chung kết bắt đầm Hải Đăng
  eq("C6.3 p3: luật mặc: vòng 1–2 mặc gì cũng được; chung kết phải có đầm Hải Đăng", [FW.storyLookWhy(two, ALL, 0), FW.storyLookWhy({ hair: { id: "long" } }, ALL, 1), FW.storyLookWhy(five, ALL, 2), FW.storyLookWhy(fin, ALL, 2)], [null, null, "dress", null]);
  eq("C6.3 p3: đề từng vòng Concert/Cool → Travel/Cool → Party/Chic", [0, 1, 2].map((i) => FW.storyRule(i).theme + "/" + FW.storyRule(i).stat), ["concert/cool", "travel/cool", "party/chic"]);
  const a = FW.finishRound(fw0, t(13 * 60), five, ALL, 0, 6, story);
  eq("C6.3 p3: chấm như Runway theo đề vòng + mỗi món Port Lumi +PL_PT", [a.me.pl, a.me.plPts, a.me.total - a.me.theme - a.me.charm, a.me.stat], [5, 5 * FW.PL_PT, 5 * FW.PL_PT, "cool"]);
  const c0 = FW.finishRound(at2c(FW, fw0, sun, 2), t(15 * 60), fin, ALL, 0, 6, story);
  eq("C6.3 p3: chung kết đề Party: đầm Hải Đăng tính hợp đề", [c0.me.stat, c0.me.hits >= 1], ["chic", true]);
  // vòng cuối: Bella cộng điểm theo lựa chọn
  const at2 = { ...fw0, week: FW.weekOf(sun), won: 2 };
  const r0 = FW.finishRound(at2, t(15 * 60), fin, ALL, 0, 6, story), rA = FW.finishRound(at2, t(15 * 60), fin, ALL, 0, 6, { ...story, final: 4 }), rB = FW.finishRound(at2, t(15 * 60), fin, ALL, 0, 6, { ...story, final: -6 });
  eq("C6.3 p3: vòng cuối gặp Bella; A Bella +4, B Bella −6", [r0.rival.id, rA.them.total - r0.them.total, rB.them.total - r0.them.total], ["bella", 4, -6]);
  eq("C6.3 p3: điểm cộng cho Bella chỉ ở vòng cuối, vòng một không đổi", FW.finishRound(fw0, t(13 * 60), five, ALL, 0, 6, { ...story, final: 4 }).them.total, a.them.total);
  eq("(cố ý sai) C6.3 p3: vòng cuối mặc năm món không cần đầm Hải Đăng", FW.storyLookWhy(five, ALL, 2), null, true);
}
// ---------- C6.3 phần 2: phòng may nhận món Port Lumi (song/may.js) ----------
{
  const { CATALOG, SEW_ONLY } = await import("../kho.js");
  const M = await import("./may.js");
  const ALL = [...CATALOG, ...SEW_ONLY], own = new Set(), rich = { ...M.defaultSew(), fabric: { cotton: 20, denim: 20, lace: 20, silk: 20, wool: 20, tulle: 20 } };
  eq("C6.3 p2: món Port Lumi không nằm trong CATALOG (tiệm, gacha, rương… không bốc trúng), có đủ 6 món trong SEW_ONLY", [CATALOG.some((c) => c.sewOnly || Q.PL_CODES.includes(c.code)), SEW_ONLY.map((c) => c.code).sort()], [false, [...Q.PL_CODES].sort()]);
  eq("C6.3 p2: chưa có bản vẽ thì sổ mẫu không có món Port Lumi", M.patterns(ALL, own, null, rich).some((c) => c.sewOnly), false);
  const withPlan = M.givePlan(rich, "bow/plBow");
  eq("C6.3 p2: có bản vẽ nơ thì sổ mẫu có nơ (ô bow), không có món Port Lumi khác", M.patterns(ALL, own, null, withPlan).filter((c) => c.sewOnly).map((c) => c.code), ["bow/plBow"]);
  eq("C6.3 p2: may nơ khi chưa có bản vẽ thì báo thiếu bản vẽ", M.sewItem(rich, "bow/plBow", own, ALL, { day: 20, min: 600 }).why, "plan");
  const sw = M.sewItem(withPlan, "bow/plBow", own, ALL, { day: 20, min: 600 });
  eq("C6.3 p2: có bản vẽ thì may được nơ, tốn vải như món hiếm, bỏ bản vẽ", [sw.ok, sw.owned.has("bow/plBow"), sw.sew.plans.includes("bow/plBow"), sw.hours], [true, true, false, 2]);
  eq("C6.3 p2: bảng ghim / thắng Runway / Wren không bao giờ đưa bản vẽ Port Lumi", Array.from({ length: 60 }, (_, d) => [M.planFor(d, rich, own, ALL), M.winPlan(d, rich, own, ALL)]).flat().some((c) => Q.PL_CODES.includes(c)), false);
}
eq("(cố ý sai) thua ngày 1 mà không cần đấu lại", L.q.done.includes("c1Rematch"), false, true);
console.log(`\n${ok} ca đúng, ${bad} ca sai. ${caught ? "Ca cố ý sai bị bắt đúng." : "MÁY KIỂM HỎNG: không bắt được ca cố ý sai."}`);
if (bad || !caught) process.exitCode = 1;
