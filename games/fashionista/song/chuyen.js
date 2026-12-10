// Cờ nhớ chuyện + điều kiện (lộ trình L.1, làm cùng Chapter 1 ngày 07/12/2026). Chỉ là dữ liệu và phép tính, không đụng màn hình,
// để kiểm bằng máy (song/kiem-chuyen.mjs) và để các phần sau (chuyện đời thường L.2, sự kiện 7.1) dùng chung một bộ điều kiện.
//
// Ván lưu: story = { v: 1, g: { cờ: số }, npc: { [id NPC]: { cờ: số } }, convo: { id, at } | null }
//   - Giá trị cờ là một số: thường là NGÀY game lúc bật cờ (để hỏi "từ hôm qua", "hôm nay"), có cờ chỉ là 1.
//   - g: cờ của cả game (Lina đã thắng Coco, đã mở làm thêm…); npc: cờ riêng từng NPC (đã nghe chuyện Lina thắng Runway…).
//   - convo: cuộc nhắn tin theo truyện đang dở (Lina chưa chạm câu đáp soạn sẵn), xem CONVOS.
//
// Điều kiện (when) là một object, mọi khoá phải đúng cùng lúc (khoá any: [điều kiện…] = chỉ cần một cái đúng):
//   lv / maxLv: cấp Lina ít nhất / nhiều nhất · chapter / notChapter: đã xong / chưa xong chapter số đó
//   flag / notFlag: cờ (một tên hoặc mảng tên) đã bật / chưa bật · dayAfter: cờ đã bật từ hôm trước trở về trước
//   sameDay: cờ bật đúng hôm nay · after: giờ hiện tại (phút trong ngày) từ mốc này trở đi
//   done / notDone: main quest đã xong / chưa xong (id hoặc mảng id) · hearts: { npc: số tim ít nhất }
//   npcFlag / notNpcFlag: { npc: tên cờ } · weekday: [0 thứ Hai … 6 Chủ nhật] · season: ["spring", …]
//   before: giờ hiện tại (phút trong ngày) trước mốc này · at: Lina đang đứng ở chỗ này (id chỗ, một tên hoặc mảng)
//   doing: main quest đang làm (id hoặc mảng id; ctx.doing)
//   met: Lina đã gặp NPC này (một tên hoặc mảng; ctx.met), L.2 chuyện đời thường

import { LIFE_CONVOS } from "./doi-thuong.js";

export const defaultStory = () => ({ v: 1, g: {}, npc: {}, convo: null });
const num = (v) => (Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : 0);
const flagsOf = (o) => {
  const out = {};
  if (o && typeof o === "object") for (const k in o) if (typeof k === "string" && num(o[k])) out[k] = num(o[k]);
  return out;
};
export function cleanStory(x) {
  const s = defaultStory();
  if (!x || typeof x !== "object") return s;
  s.g = flagsOf(x.g);
  if (x.npc && typeof x.npc === "object") for (const id in x.npc) { const f = flagsOf(x.npc[id]); if (Object.keys(f).length) s.npc[id] = f; }
  if (x.convo && CONVOS[x.convo.id]) s.convo = { id: x.convo.id, at: Math.min(num(x.convo.at), CONVOS[x.convo.id].lines.length) };
  return s;
}
// ván có cần ghi trường story không (ván chưa bật cờ nào giữ y như trước)
export const storyUsed = (s) => !!s && (Object.keys(s.g).length > 0 || Object.keys(s.npc).length > 0 || !!s.convo);

export const flag = (s, k) => s.g[k] || 0;
export const setFlag = (s, k, v = 1) => ({ ...s, g: { ...s.g, [k]: Math.max(1, num(v)) } });
export const npcFlag = (s, id, k) => (s.npc[id] && s.npc[id][k]) || 0;
export const setNpcFlag = (s, id, k, v = 1) => ({ ...s, npc: { ...s.npc, [id]: { ...(s.npc[id] || {}), [k]: Math.max(1, num(v)) } } });

// ---------- điều kiện ----------
// ctx = { story, lv, day, min, weekday, season, done(id), chapterDone(n), hearts(id), place }
const all = (v) => (Array.isArray(v) ? v : [v]);
export function check(when, ctx) {
  if (!when) return true;
  const s = ctx.story, f = (k) => flag(s, k);
  for (const [k, v] of Object.entries(when)) {
    let ok = true;
    switch (k) {
      case "any": ok = v.some((c) => check(c, ctx)); break;
      case "lv": ok = ctx.lv >= v; break;
      case "maxLv": ok = ctx.lv <= v; break;
      case "chapter": ok = ctx.chapterDone(v); break;
      case "notChapter": ok = !ctx.chapterDone(v); break;
      case "flag": ok = all(v).every((x) => f(x)); break;
      case "notFlag": ok = all(v).every((x) => !f(x)); break;
      case "dayAfter": ok = all(v).every((x) => f(x) && f(x) < ctx.day); break;
      case "sameDay": ok = all(v).every((x) => f(x) === ctx.day); break;
      case "after": ok = ctx.min >= v; break;
      case "before": ok = ctx.min < v; break;
      case "at": ok = all(v).includes(ctx.place); break;
      case "done": ok = all(v).every((x) => ctx.done(x)); break;
      case "notDone": ok = all(v).every((x) => !ctx.done(x)); break;
      case "met": ok = !!ctx.met && all(v).every((x) => ctx.met(x)); break;
      case "doing": ok = !!ctx.doing && all(v).some((x) => ctx.doing(x)); break;
      case "hearts": ok = Object.entries(v).every(([id, n]) => ctx.hearts(id) >= n); break;
      case "npcFlag": ok = Object.entries(v).every(([id, x]) => npcFlag(s, id, x)); break;
      case "notNpcFlag": ok = Object.entries(v).every(([id, x]) => !npcFlag(s, id, x)); break;
      case "weekday": ok = v.includes(ctx.weekday); break;
      case "season": ok = v.includes(ctx.season); break;
      case "fest": ok = all(v).includes(ctx.fest); break;   // 7.1: đang có sự kiện lễ này (song/su-kien.js)
      default: ok = false;   // gõ sai tên khoá thì coi như không đúng, để máy kiểm bắt được
    }
    if (!ok) return false;
  }
  return true;
}

// ---------- việc vừa xảy ra → cờ ----------
// Game báo việc qua noteEvent (cùng loại việc với nhiệm vụ: duel, post, shift, sleep, house…). Trả story mới.
export function noteEvent(s, ev, day) {
  let o = s;
  if (ev.type === "duel" && ev.rival) {
    if (ev.win) { o = setFlag(o, "beat_" + ev.rival, day); o = setFlag(o, "runwayWin", day); }
    else o = setFlag(o, "lost_" + ev.rival, day);
  }
  if (ev.type === "post") { o = setFlag(o, "posted", day); if (ev.hit) o = setFlag(o, "hotPost", day); }
  if (ev.type === "shift" && ev.job) o = setFlag(o, "shift_" + ev.job, day);
  if (ev.type === "book" && ev.job) o = setFlag(o, "book_" + ev.job, day);   // Chapter 2: nhận ca ở Lumi Boutique
  if (ev.type === "sleep") o = setFlag(o, "slept", day);
  if (ev.type === "house") o = setFlag(o, "house", day);
  if (ev.type === "give" && ev.item) { o = setFlag(o, "gave_" + ev.item, day); if (ev.npc) o = setNpcFlag(o, ev.npc, "gift_" + ev.item, day); }   // Chapter 3 Đoạn 8
  return o;
}

// ---------- NPC nhắc chuyện Lina vừa làm ----------
// Lần đầu nói chuyện với NPC trong hôm đó hoặc hôm sau kể từ lúc cờ bật, NPC nói thêm một câu về chuyện đó (mỗi chuyện một lần).
// Chữ ở song/chu-chuyen.js: remark[id][npc]. Thứ tự = ưu tiên (mua nhà > thắng Runway > bài hot).
export const REMARKS = [
  { id: "house", flag: "house", npcs: ["mira", "rose", "kai"] },
  { id: "runwayWin", flag: "runwayWin", npcs: ["mira", "rose", "kai"] },
  { id: "hotPost", flag: "hotPost", npcs: ["mira", "kai"] },
];
export function remarkFor(s, npc, day) {
  for (const r of REMARKS) {
    const at = flag(s, r.flag);
    if (!at || !r.npcs.includes(npc) || day - at > 1 || npcFlag(s, npc, "heard_" + r.id) >= at) continue;
    return { id: r.id, story: setNpcFlag(s, npc, "heard_" + r.id, at) };
  }
  return null;
}

// ---------- câu thoại có điều kiện ----------
// NPC nói thêm câu này khi điều kiện when đúng (cấp, chapter, cờ, mức thân, thứ, mùa…), mỗi câu một lần (cờ NPC "said_<id>").
// Chữ ở song/chu-chuyen.js: sayIf[id]. Hai câu đầu là mẫu Claude viết tạm, chờ Clair duyệt; chapter sau thêm vào đây.
export const SAY_IF = [
  // Chapter 2 Đoạn 7: hôm sau lựa chọn, Hazel nhắc lại (A: lỡ rương váy)
  { id: "hazelTrunkA", npc: "hazel", when: { flag: "c2A", dayAfter: "c2A" } },
  { id: "roseCh1", npc: "rose", when: { chapter: 1 } },
  { id: "kaiHearts3", npc: "kai", when: { hearts: { kai: 3 }, flag: "beat_coco" } },
  // L.2 chuyện đời thường: nhắc lại lựa chọn (câu TẠM, chu-doi-thuong.js). Cờ dt_<thẻ>_<k> bật ngày chọn.
  { id: "dtSpoB", npc: "audrey", when: { dayAfter: "dt_spority_B" } },
  { id: "dtSpoSkip", npc: "audrey", when: { dayAfter: "dt_spority_skip" } },
  { id: "dtSpoC", npc: "kai", when: { dayAfter: "dt_spority_C" } },
  { id: "dtInvC", npc: "mira", when: { dayAfter: "dt_twoInvites_C" } },
  { id: "dtInvSkip", npc: "kai", when: { dayAfter: "dt_twoInvites_skip" } },
  { id: "dtCoatC", npc: "wren", when: { dayAfter: "dt_hazelCoat_C" } },
  { id: "dtPupB", npc: "mira", when: { dayAfter: "dt_lostPup_B" } },
  { id: "dtPupA", npc: "coral", when: { dayAfter: "dt_lostPup_A" } },
  // Chapter 4 Đoạn 7: lần tới gặp (nói chuyện thường) Kai nhắc nhánh A, Fubuki nhắc nhánh B
  { id: "c4KaiA", npc: "kai", when: { flag: "c4A" } },
  { id: "c4FubukiB", npc: "audrey", when: { flag: "c4B" } },
];
export function sayIfFor(s, npc, ctx) {
  const x = SAY_IF.find((c) => c.npc === npc && !npcFlag(s, npc, "said_" + c.id) && check(c.when, ctx));
  return x ? { id: x.id, story: setNpcFlag(s, npc, "said_" + x.id, ctx.day || 1) } : null;
}

// ---------- tin nhắn theo truyện ----------
// Mỗi tin một mã trong STORY_MSGS; ván chỉ lưu số thứ tự (k "story", n) như các tin khác, chữ ở chu-chuyen.js (storyMsg[mã]).
// CHỈ THÊM VÀO CUỐI danh sách để ván cũ đọc đúng.
export const STORY_MSGS = [
  "coco1", "coco2", "coco3", "cocoMe",
  "inc1", "incMe1", "inc2", "inc3", "incMe2", "inc4", "inc5", "inc6", "incMe3",
  "bookMe", "book1", "book2",
  // Chapter 2
  "mg1", "mg2", "mgMe", "mg3",
  "sos1", "sos2", "sos3", "sosA1", "sosA2", "sosB1", "sosB2", "sosBRose", "sosC1", "sosC2", "sosC3",
  "menu1", "menu2", "menu3", "menuMe",
  // Chapter 3
  "tiredMe0", "tired1", "tired2", "tired3", "tired4", "tiredMe", "tired5", "tired6", "tired7",
  // Chapter 3 Đoạn 7 (Willow + Sienna nhắn cùng lúc, Lina chọn) và Đoạn 8 (Willow nhờ mua croissant)
  "gw1", "gw2", "gw3", "gs1", "gs2", "gs3", "glowA1", "glowA2", "glowB1", "glowB2", "glowB3", "glowC1",
  "fav1", "fav2",
  // Chapter 4 Đoạn 1 (Fubuki nhắn như người lạ) và Đoạn 3 (lời nhờ Linea)
  "c4h1", "c4h2", "c4h3", "c4h4", "c4hMe", "c4l1", "c4l2", "c4l3",
  // Chapter 4 Đoạn 6 (Fubuki báo Maison Pearl gật, Lina nhắn Kai)
  "c4p1", "c4p2", "c4p3", "c4p4", "c4kMe", "c4k1",
  // Chapter 4 Đoạn 7 (ảnh bị sửa: Fubuki, Kai nhắn; Lina chọn đăng / từ chối / đăng kèm "ảnh có chỉnh")
  "c4e1", "c4e2", "c4e3", "c4eMe", "c4ek1", "c4ek2", "c4f1", "c4f2", "c4A1", "c4A2", "c4B1", "c4B2", "c4C1", "c4C2", "c4C3",
  // Chapter 5 Đoạn 1 (Fubuki hoảng vì bảng xếp hạng: câu thứ tư theo lựa chọn Chương 4; Roxy nhắn như người lạ)
  "c5f1", "c5f2", "c5f3", "c5fAC", "c5fB", "c5r1", "c5r2", "c5r3", "c5rMe", "c5r4",
  // Chapter 5 Đoạn 5 (thắng Nova: Roxy kể chuyện cũ, rủ tối mai thử âm thanh)
  "c5s1", "c5s2", "c5s3", "c5s4",
  // Chapter 5 Đoạn 7 (Fubuki nhắn ba việc · tối trước đêm đối đầu Nova nhắn) · Đoạn 8 (chị Suri nhắn sau khi Lina làm tóc · nhánh C Vex nhắn)
  "c5p1", "c5p2", "c5p3", "c5p4", "c5n1", "c5n2", "c5u1", "c5u2", "c5x1",
  // Chapter 6 Đoạn 1 (đọc thư dấu vàng xong thì Mira nhắn)
  "c6m1", "c6m2", "c6mMe", "c6m3", "c6m4",
  // Chapter 6 Đoạn 4 (Fubuki nhắn sau cảnh cô Ivy · Roxy nhắn sau cảnh Momo · đêm may Mira nhắn) · Đoạn 5 (Kai nhắn khi đủ năm món)
  "c6f1", "c6f2", "c6x1", "c6n1", "c6k1", "c6k2", "c6k3",
  "c6k3s",   // C6.3 Đoạn 5: bản chưa có Maple House của c6k3 (index.html msgAlt)
  // Chapter 6 Đoạn 7 (sáng Chủ nhật diễn cả bọn nhắn · thua vòng truyện thì Vivi nhắn)
  "c6s1", "c6s2", "c6s3", "c6s4", "c6s5", "c6v1",
];
export const msgNo = (id) => STORY_MSGS.indexOf(id);
export const msgId = (n) => STORY_MSGS[n] || null;
// Cuộc nhắn: with = người nhắn với Lina; lines = [người nói ("me" = Lina, chạm câu soạn sẵn để gửi), mã tin].
// start: "npc" = người kia nhắn trước (báo thông báo); "me" = Lina mở lời (câu đáp hiện sẵn trong khung chat).
// end: cờ bật khi xong. book: câu của Lina kiêm nhận ca ở tiệm đó (Chapter 1: ca đầu ở quán Mira).
// Lựa chọn (Chapter 2 Đoạn 7): dòng ["me", [mã câu 1, mã câu 2, …]] = Lina chọn một câu; choice[i] = cuộc nhắn đi tiếp theo câu đã chọn
//   (có thể với người khác, vd. nhờ Mira). also: [người, mã] = tin Lina gửi thêm cho người đó khi cuộc nhắn xong (nhánh B nhắn Rose).
export const CONVOS = {
  coco1: { with: "coco", lines: [["coco", "coco1"], ["coco", "coco2"], ["coco", "coco3"], ["me", "cocoMe"]] },
  income: { with: "mira", lines: [["mira", "inc1"], ["me", "incMe1"], ["mira", "inc2"], ["mira", "inc3"], ["me", "incMe2"], ["mira", "inc4"], ["mira", "inc5"], ["mira", "inc6"], ["me", "incMe3"]], end: "jobsOpen" },
  book: { with: "mira", start: "me", lines: [["me", "bookMe"], ["mira", "book1"], ["mira", "book2"]], book: "cafe", end: "c1Booked" },
  // Chapter 2
  menu: { with: "mira", lines: [["mira", "menu1"], ["mira", "menu2"], ["mira", "menu3"], ["me", "menuMe"]] },
  marg: { with: "mira", lines: [["mira", "mg1"], ["mira", "mg2"], ["me", "mgMe"], ["mira", "mg3"]] },
  sos: { with: "hazel", lines: [["hazel", "sos1"], ["hazel", "sos2"], ["hazel", "sos3"], ["me", ["sosA1", "sosB1", "sosC1"]]], choice: ["sosA", "sosB", "sosC"] },
  sosA: { with: "hazel", start: "me", lines: [["me", "sosA1"], ["hazel", "sosA2"]], end: "c2A" },
  sosB: { with: "hazel", start: "me", lines: [["me", "sosB1"], ["hazel", "sosB2"]], also: ["rose", "sosBRose"], end: "c2B" },
  sosC: { with: "mira", start: "me", lines: [["me", "sosC1"], ["mira", "sosC2"], ["mira", "sosC3"]], end: "c2C" },
  // Chapter 3 Đoạn 1: Lina tự gửi nhầm "chúc ngủ ngon" (dòng "me!" = tin của Lina tự gửi, không chờ chạm) rồi Mira nhắn
  tired: { with: "mira", lines: [["me!", "tiredMe0"], ["mira", "tired1"], ["mira", "tired2"], ["mira", "tired3"], ["mira", "tired4"], ["me", "tiredMe"],
    ["mira", "tired5"], ["mira", "tired6"], ["mira", "tired7"]] },
  // Chapter 3 Đoạn 7: pre = tin người thứ hai nhắn cùng lúc (Sienna), gửi ngay khi cuộc nhắn bắt đầu. A nhắn Willow, B nhắn Sienna, C nhắn cả hai.
  glow: { with: "willow", pre: ["sienna", ["gs1", "gs2", "gs3"]], lines: [["willow", "gw1"], ["willow", "gw2"], ["willow", "gw3"], ["me", ["glowA1", "glowB1", "glowC1"]]],
    choice: ["glowA", "glowB", "glowC"] },
  glowA: { with: "willow", start: "me", lines: [["me", "glowA1"], ["willow", "glowA2"]], end: "c3A" },
  glowB: { with: "sienna", start: "me", lines: [["me", "glowB1"], ["sienna", "glowB2"], ["sienna", "glowB3"]], end: "c3B" },
  glowC: { with: "willow", start: "me", lines: [["me", "glowC1"]], also: ["sienna", "glowC1"], end: "c3C" },
  // Chapter 3 Đoạn 8: Willow nhờ mua giùm Coral một croissant (không cần Lina đáp)
  favor: { with: "willow", lines: [["willow", "fav1"], ["willow", "fav2"]] },
  // Chapter 4 Đoạn 1: Fubuki (id "audrey") nhắn khi Lina chưa có số; Đoạn 3: Fubuki chuyển lời nhờ của Linea (index.html convoEnd đặt lời nhờ)
  c4Hi: { with: "audrey", lines: [["audrey", "c4h1"], ["audrey", "c4h2"], ["audrey", "c4h3"], ["audrey", "c4h4"], ["me", "c4hMe"]] },
  c4Linea: { with: "audrey", lines: [["audrey", "c4l1"], ["audrey", "c4l2"], ["audrey", "c4l3"]] },
  // Chapter 4 Đoạn 6: Fubuki báo buổi chụp tối nay; xong thì Lina nhắn Kai (index.html convoEnd mở c4Kai, Lina mở lời)
  c4Pearl: { with: "audrey", lines: [["audrey", "c4p1"], ["audrey", "c4p2"], ["audrey", "c4p3"], ["audrey", "c4p4"]] },
  c4Kai: { with: "kai", start: "me", lines: [["me", "c4kMe"], ["kai", "c4k1"]] },
  // Chapter 4 Đoạn 7: cross = tin của người khác "with" (Kai) vào đúng khung chat người đó, cùng một cuộc nhắn (index.html convoPush).
  //   Fubuki gửi ảnh → Lina "…đây là tớ hả?" → Kai nhắn → Fubuki nhắn "chữ nhỏ" → Lina chọn A đăng / B từ chối / C đăng kèm "ảnh có chỉnh"
  c4Edit: { with: "audrey", cross: true, lines: [["audrey", "c4e1"], ["audrey", "c4e2"], ["audrey", "c4e3"], ["me", "c4eMe"],
    ["kai", "c4ek1"], ["kai", "c4ek2"], ["audrey", "c4f1"], ["audrey", "c4f2"], ["me", ["c4A1", "c4B1", "c4C1"]]], choice: ["c4A", "c4B", "c4C"] },
  c4A: { with: "audrey", start: "me", cross: true, lines: [["me", "c4A1"], ["kai", "c4A2"]], end: "c4A" },
  c4B: { with: "audrey", start: "me", lines: [["me", "c4B1"], ["audrey", "c4B2"]], end: "c4B" },
  c4C: { with: "audrey", start: "me", cross: true, lines: [["me", "c4C1"], ["audrey", "c4C2"], ["kai", "c4C3"]], end: "c4C" },
  // Chapter 5 Đoạn 1: Fubuki nhắn về bảng Style Chart (A, C: mặt Lina trên banner · B: người mẫu khác), xong thì Roxy nhắn ngay
  //   (index.html convoEnd mở c5Roxy); Roxy chưa quen nên tin chào số khi gặp lần đầu bỏ (index.html startTalk)
  c5FubukiAC: { with: "audrey", lines: [["audrey", "c5f1"], ["audrey", "c5f2"], ["audrey", "c5f3"], ["audrey", "c5fAC"]] },
  c5FubukiB: { with: "audrey", lines: [["audrey", "c5f1"], ["audrey", "c5f2"], ["audrey", "c5f3"], ["audrey", "c5fB"]] },
  c5Roxy: { with: "roxy", lines: [["roxy", "c5r1"], ["roxy", "c5r2"], ["roxy", "c5r3"], ["me", "c5rMe"], ["roxy", "c5r4"]] },
  // Chapter 5 Đoạn 5: thắng Nova (+ xong ca đầu Lumi Curl) thì Roxy nhắn 4 tin, Lina không cần đáp; tối hôm sau thử âm thanh (việc c5Sound)
  c5Sound: { with: "roxy", lines: [["roxy", "c5s1"], ["roxy", "c5s2"], ["roxy", "c5s3"], ["roxy", "c5s4"]] },
  // C5.3 phần 3. Đoạn 7: thử âm thanh xong thì Fubuki nhắn ba việc (TRIGGERS c5Prep) · tối hôm sau Nova nhắn lần đầu (Nova vào danh bạ)
  c5Prep: { with: "audrey", lines: [["audrey", "c5p1"], ["audrey", "c5p2"], ["audrey", "c5p3"], ["audrey", "c5p4"]] },
  c5NovaEve: { with: "nova", lines: [["nova", "c5n1"], ["nova", "c5n2"]] },
  // Đoạn 8: Lina làm tóc xong thì chị Suri nhắn (index.html battleHair) · nhánh C: Vex nhắn (index.html c5Choice)
  c5SuriHair: { with: "suri", lines: [["suri", "c5u1"], ["suri", "c5u2"]] },
  c5VexC: { with: "vex", lines: [["vex", "c5x1"]] },
  // C6.3 phần 1. Chapter 6 Đoạn 1: đọc thư dấu vàng xong thì Mira nhắn (TRIGGERS c6Mira); Lina đáp xong thì Mira tới cửa (cảnh c6MiraDoor)
  c6Mira: { with: "mira", lines: [["mira", "c6m1"], ["mira", "c6m2"], ["me", "c6mMe"], ["mira", "c6m3"], ["mira", "c6m4"]] },
  // C6.3 phần 2. Đoạn 4: Fubuki nhắn sau cảnh cô Ivy, Roxy nhắn sau cảnh Momo, Mira nhắn đêm may · Đoạn 5: Kai nhắn khi may đủ năm món
  c6Fubuki: { with: "audrey", lines: [["audrey", "c6f1"], ["audrey", "c6f2"]] },
  c6Roxy: { with: "roxy", lines: [["roxy", "c6x1"]] },
  c6Night: { with: "mira", lines: [["mira", "c6n1"]] },
  c6Kai: { with: "kai", lines: [["kai", "c6k1"], ["kai", "c6k2"], ["kai", "c6k3"]] },
  // C6.3 phần 3. Đoạn 7: sáng Chủ nhật diễn, mỗi người một tin vào khung chat của mình (cross) · thua vòng truyện thì Vivi nhắn (cờ c6Lost, index.html lost6)
  c6Sun: { with: "mira", cross: true, lines: [["mira", "c6s1"], ["hazel", "c6s2"], ["willow", "c6s3"], ["audrey", "c6s4"], ["suri", "c6s5"]] },
  c6Vivi: { with: "vivi", lines: [["vivi", "c6v1"]] },
};
// L.2 chuyện đời thường: cuộc nhắn của thẻ tin nhắn (song/doi-thuong.js), tin kiểu "life" (không chiếm số thứ tự STORY_MSGS)
Object.assign(CONVOS, LIFE_CONVOS);
// Chapter 2 Đoạn 7, số tạm chờ Clair duyệt: nhánh B nhảy đồng hồ tới 13:00 (trông sạp tới lúc Hazel về); nhánh C trả tiền một cái bánh kem cho Mira
// (quầy gọi món 5.1 chưa có nên trừ xu ngay lúc Mira nhận lời). Tim: A Hazel −1; B Hazel +1, Rose −1.
export const C2_STALL_UNTIL = 13 * 60, C2_CAKE = 60;
export const C2_HEARTS = { c2A: { hazel: -1 }, c2B: { hazel: 1, rose: -1 }, c2C: {} };
// Lina chọn câu thứ i ở dòng lựa chọn: bật cờ "pick_<cuộc nhắn>" = i + 1, chuyển sang cuộc nhắn của câu đó. Trả story mới | null nếu không phải lúc chọn.
// Chapter 3 Đoạn 7, số TẠM chờ Clair duyệt (bản nháp ghi "số tạm"): 20:00 tối hôm đó diễn cảnh, đồng hồ nhảy tới until.
// fans: follower được/mất · hearts: tim NPC (Sienna là đối thủ, không có tim: thân/giận ghi bằng cờ c3A/c3B/c3C) · late: sáng hôm sau dậy trễ (phút).
export const C3_NIGHT_AT = 20 * 60;
export const C3_NIGHT = {
  c3A: { until: 22 * 60, fans: 300, hearts: { willow: -1 }, to: "street" },
  c3B: { until: 22 * 60, fans: -100, hearts: { willow: 1 }, to: "bbeach" },
  c3C: { until: 23 * 60, fans: 100, hearts: { willow: -1 }, to: "bbeach", late: 120 },
};
// Chapter 3 Đoạn 8: tặng món làm người nhận thân thêm (bản nhỏ của 5.3 + 5.4, số TẠM)
export const GIFT_HEARTS = 1;
// Chapter 4 Đoạn 7, số TẠM theo bản nháp: A đăng ảnh đã sửa · B từ chối · C đăng kèm "ảnh có chỉnh" (C: Maison Pearl thôi gửi lời nhờ nhãn hàng)
export const C4_PICK = {
  c4A: { coins: 600, fans: 400, hearts: { kai: -1 } },
  c4B: { coins: 100, fans: 0, hearts: { kai: 1, audrey: -1 } },
  c4C: { coins: 600, fans: 100, hearts: {} },
};
export const C4_PICKS = Object.keys(C4_PICK);
// Chapter 5 Đoạn 8, số TẠM theo bản nháp: A Lina đứng giữa (Gala thắng) · B nhường Nova (Virtual Realm thắng) · C kéo Roxy ra (hoà).
// Nova là đối thủ, không có tim: thân/giận ghi bằng cờ c5A/c5B/c5C. C: Ne.On thôi gửi lời nhờ nhãn hàng (index.html brandMorning).
export const C5_PICK = {
  c5A: { coins: 300, fans: 500, hearts: { audrey: 1 } },
  c5B: { coins: 0, fans: 100, hearts: { roxy: 1, audrey: -1 } },
  c5C: { coins: 0, fans: 250, hearts: { roxy: 1 } },
};
export const C5_PICKS = Object.keys(C5_PICK);
// Chapter 6 Đoạn 8, số TẠM theo bản nháp: A khâu váy cho Bella · B để Bella tự xoay · C đưa Bella áo cổ ren.
// bella: điểm cộng thêm cho Bella ở vòng cuối tuần chọn (C: Lina mất một món hợp đề, tính bằng +4 cho Bella).
// hearts: tim NPC (10/12: Bella có tim, A và C +1 tim, quen luôn; B không cộng, Bella quen khi gặp lại ở quảng trường) · fans: được ngay lúc chọn (C: dù thắng hay thua)
// winFans: thêm khi thắng vòng cuối (A: bài LUMI của Vivi) · half: thắng thì follower giải vô địch chỉ còn một nửa (B)
export const C6_PICK = {
  c6A: { bella: 4, hearts: { rose: 1, bella: 1 }, fans: 0, winFans: 300 },
  c6B: { bella: -6, hearts: {}, fans: 0, winFans: 0, half: true },
  c6C: { bella: 4, hearts: { hazel: 1, bella: 1 }, fans: 600, winFans: 0 },
};
export const C6_PICKS = Object.keys(C6_PICK);
export const C5_BATTLE_FROM = 20 * 60, C5_BATTLE_TO = 23 * 60, C5_TRUCK_TO = 24 * 60;   // đêm đối đầu 20–23h · xe đồ ăn sau đêm đó, tới nửa đêm
export function convoChoose(s, i) {
  const c = s.convo; if (!c) return null;
  const C = CONVOS[c.id], L = C.lines[c.at];
  if (!L || L[0] !== "me" || !Array.isArray(L[1]) || !C.choice || !C.choice[i]) return null;
  return startConvo(setFlag(s, "pick_" + c.id, i + 1), C.choice[i]);
}
export const startConvo = (s, id) => ({ ...s, convo: { id, at: 0 } });
// tin tiếp theo của cuộc nhắn đang dở: { who, id } | null
export function convoNext(s) {
  const c = s.convo; if (!c) return null;
  const L = CONVOS[c.id].lines[c.at];
  return L ? { who: L[0], id: L[1] } : null;
}
// đi tiếp một tin. Trả { story, msg: { who, id } | null, done: id cuộc nhắn vừa xong | null }
export function convoStep(s) {
  const c = s.convo; if (!c) return { story: s, msg: null, done: null };
  const C = CONVOS[c.id], L = C.lines[c.at];
  if (!L) return { story: { ...s, convo: null }, msg: null, done: c.id };
  const at = c.at + 1, fin = at >= C.lines.length;
  return { story: fin ? { ...s, convo: null } : { ...s, convo: { id: c.id, at } }, msg: { who: L[0], id: L[1] }, done: fin ? c.id : null };
}

// ---------- chuyện tự xảy ra (không gắn bước nhiệm vụ) ----------
// Game kiểm khi rảnh (không mở bảng nào); điều kiện đúng thì làm một lần rồi bật cờ "t_<id>".
//   convo: bắt đầu cuộc nhắn · think: Lina tự nghĩ (chữ ở chu-chuyen.js: thinkLine[id])
// Chuyện của chapter nào thì ghi notChapter: n, để ván cũ đã qua chapter đó (được ghi xong lúc nạp) không bị diễn lại.
export const TRIGGERS = [
  { id: "c1Coco", when: { done: "lv1Post", notChapter: 1 }, convo: "coco1" },
  { id: "c1Income", when: { done: "c1Sleep", dayAfter: "slept", notChapter: 1 }, convo: "income" },
  { id: "c1Book", when: { flag: "jobsOpen", notFlag: "c1Booked", notDone: "c1Income", done: "c1Sleep", notChapter: 1 }, convo: "book" },   // câu nhận ca ở quán Mira chờ sẵn trong khung chat
  { id: "c1Bed", when: { flag: "c1Booked", sameDay: "c1Booked", after: 20 * 60, notDone: "c1Shift", notChapter: 1 }, think: "c1Bed" },
  // Chapter 2 Đoạn 1: Lina vừa nghĩ "Cấp 2 rồi!" (đã nhận việc c2Menu) thì Mira nhắn rủ thử thực đơn mới
  { id: "c2Menu", when: { doing: "c2Menu", notChapter: 2 }, convo: "menu" },
  // Chapter 2: thứ Hai chợ nghỉ (bước gặp Hazel chờ ngày chợ mở) · Margaret đăng bài, Mira nhắn · sáng hôm ca đầu Hazel nhờ trông sạp
  { id: "c2Monday", when: { lv: 2, done: "c2Menu", at: "vmarket", weekday: [0], notDone: "c2Hazel", notChapter: 2 }, think: "c2Monday" },
  { id: "c2Marg", when: { done: "c2Margaret", notChapter: 2 }, convo: "marg" },   // cờ t_c2Marg = ngày Margaret đăng bài (bài ghim trên Innex)
  { id: "c2Sos", when: { done: "c2Rose", dayAfter: "book_boutique", before: 12 * 60, notDone: "c2Shift", notChapter: 2 }, convo: "sos" },
  // Chapter 3 Đoạn 1: Lina đã nghĩ việc c3Tired (sáng hôm sau cảnh mở đầu), tới 9:00 thì nhắn nhầm cho Mira
  { id: "c3Tired", when: { doing: "c3Tired", after: 9 * 60, notChapter: 3 }, convo: "tired" },
  // Chapter 3 Đoạn 7: đã thắng Sienna, ca đầu ở quầy nước ép đã qua ít nhất một hôm (ván cũ chưa có cờ c3ShiftDone thì thôi không chờ), chiều 15:00–19:30
  { id: "c3Glow", when: { done: ["c3Duel", "c3Shift"], flag: "beat_sienna", any: [{ dayAfter: "c3ShiftDone" }, { notFlag: "c3ShiftDone" }],
    after: 15 * 60, before: 19 * 60 + 30, notChapter: 3 }, convo: "glow" },
  // Chapter 3 Đoạn 8: tặng vòng hoa xong thì Willow nhắn nhờ mua croissant cho Coral
  { id: "c3Favor", when: { done: "c3Wreath", notChapter: 3 }, convo: "favor" },
  // Chapter 4 Đoạn 1: Lina vừa nghĩ "Cấp 4" (đã nhận việc c4Hi) thì Fubuki nhắn · Đoạn 3: mua xong ở Crisp & Co. thì Fubuki nhắn lời nhờ Linea
  { id: "c4Hi", when: { doing: "c4Hi", notChapter: 4 }, convo: "c4Hi" },
  { id: "c4Linea", when: { done: "c4Ivy", notChapter: 4 }, convo: "c4Linea" },
  // Chapter 4 Đoạn 6: đã đấu Shika (thắng hay thua) + xong ca đầu ở Lumi Sparkle, ban ngày (để "tối nay 7 giờ" còn kịp) thì Fubuki nhắn
  { id: "c4Pearl", when: { done: ["c4Duel", "c4Shift"], after: 8 * 60, before: 18 * 60, notChapter: 4 }, convo: "c4Pearl" },
  // Chapter 4 Đoạn 7: sáng hôm sau buổi chụp (từ 8:00) Fubuki gửi ảnh bản cuối. Ván chụp xong trước khi có cờ c4Shot thì không chờ.
  { id: "c4Edit", when: { done: "c4Pearl", any: [{ dayAfter: "c4Shot" }, { notFlag: "c4Shot" }], after: 8 * 60, notChapter: 4 }, convo: "c4Edit" },
  // Chapter 5 Đoạn 1: Lina vừa nghĩ "Cấp 5" (đã nhận việc c5Chart) thì Innex ghim bảng Style Chart (cờ t_c5Chart*) và Fubuki nhắn.
  //   Câu thứ tư theo lựa chọn Chương 4: B (từ chối ảnh) thì "người mẫu khác"; A, C và ván không có cờ thì "mặt cậu trên banner".
  { id: "c5ChartB", when: { doing: "c5Chart", flag: "c4B", notChapter: 5 }, convo: "c5FubukiB" },
  { id: "c5ChartAC", when: { doing: "c5Chart", notFlag: ["c4B", "t_c5ChartB"], notChapter: 5 }, convo: "c5FubukiAC" },
  // Chapter 5 Đoạn 5: đã thắng Nova trong chuỗi (c5Duel xong, thắng ngay hay đấu lại) + xong ca đầu ở Lumi Curl thì Roxy nhắn
  { id: "c5Sound", when: { done: ["c5Duel", "c5Shift"], flag: "beat_nova", notChapter: 5 }, convo: "c5Sound" },
  // Chapter 5 Đoạn 7: thử âm thanh xong (cùng tối) Fubuki nhắn ba việc · tối hôm sau (từ 19:00, trước đêm đối đầu) Nova nhắn
  { id: "c5Prep", when: { done: "c5Sound", notChapter: 5 }, convo: "c5Prep" },
  // Chapter 6 Đoạn 1: Lina đọc thư dấu vàng xong (cờ c6Read, index.html letterDone) thì Mira nhắn
  { id: "c6Mira", when: { flag: "c6Read", notChapter: 6 }, convo: "c6Mira" },
  // C6.3 phần 2: cờ c6p_3 / c6p_4 = ngày có bản vẽ áo khoác (cô Ivy) / bốt (Momo) (index.html plSync) · c6Late = may xong món thứ ba trở lên quá 22:00
  { id: "c6Fubuki", when: { flag: "c6p_3", notChapter: 6 }, convo: "c6Fubuki" },
  { id: "c6Roxy", when: { flag: "c6p_4", notChapter: 6 }, convo: "c6Roxy" },
  { id: "c6Night", when: { flag: "c6Late", notChapter: 6 }, convo: "c6Night" },
  { id: "c6Crois", when: { flag: "convo_c6Night", notChapter: 6 }, think: "c6Crois" },
  { id: "c6Kai", when: { done: ["c6PcMira", "c6PcHazel", "c6PcWillow", "c6PcIvy", "c6PcMomo"], notChapter: 6 }, convo: "c6Kai" },
  // C6.3 phần 3, Đoạn 7: Chủ nhật diễn đầu tiên (đang làm việc c6Fw) cả bọn nhắn, một lần
  { id: "c6Sun", when: { doing: "c6Fw", weekday: [6], notChapter: 6 }, convo: "c6Sun" },
  { id: "c6Vivi", when: { flag: "c6Lost", notChapter: 6 }, convo: "c6Vivi" },   // thua vòng truyện lần đầu: Vivi nhắn "Luật cũ."
  { id: "c5NovaEve", when: { done: "c5Sound", dayAfter: "convo_c5Prep", after: 19 * 60, notDone: "c5Battle", notChapter: 5 }, convo: "c5NovaEve" },
];
export const dueTriggers = (s, ctx) => TRIGGERS.filter((t) => !flag(s, "t_" + t.id) && check(t.when, ctx));

// ---------- chapter ----------
// Chapter n xong khi mọi main quest cấp n (trừ việc phụ side) đã xong VÀ điều kiện need đúng. Xong thì bật cờ "ch<n>" (giữ mãi).
// Lên cấp cần xong chapter của cấp đang ở + đủ follower (Clair chốt 07/12).
export const CHAPTERS = [
  { n: 1, need: { flag: "beat_coco" } },   // thua Coco thì chưa xong, hôm sau đấu lại tới khi thắng (Clair chốt 07/12)
  { n: 2, need: { flag: "beat_margaret" } },   // thua Margaret cũng vậy (Clair chốt 08/12). Tạm hết chapter sau Đoạn 8; Đoạn 9 (sạp vải) chèn sau
  // Chapter 3: thua Sienna cũng vậy. C3.3 dựng làm 3 phần: chapter chỉ xong khi có Đoạn 9 (việc c3Sunset, phần 3), để ván không lên cấp 4
  // rồi lỡ mất các đoạn dựng sau (lúc nạp ván, việc của cấp đã qua tự tính là xong).
  { n: 3, need: { flag: "beat_sienna", done: "c3Sunset" } },
  // Chapter 4: thua Shika cũng vậy (c4Rematch). Xong khi có Đoạn 9 (c4Fountain, phần 3).
  { n: 4, need: { flag: "beat_celeste", done: "c4Fountain" } },
  // Chapter 5: thua Nova cũng vậy (c5Rematch). Xong khi có Đoạn 9 (c5Truck, phần 3).
  { n: 5, need: { flag: "beat_nova", done: "c5Truck" } },
  // Chapter 6: thắng vòng cuối Bella ở tuần truyện (cờ c6Win, Đoạn 9). Thua thì Chủ nhật sau đấu lại.
  { n: 6, need: { flag: "c6Win", done: "c6Fw" } },
];
export const chapterOf = (n) => CHAPTERS.find((c) => c.n === n) || { n };
