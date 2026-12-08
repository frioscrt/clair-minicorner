// L.2 Chuyện đời thường (08/12). Chỉ dữ liệu + phép tính, không vẽ (máy kiểm song/kiem-doi-thuong.mjs). Chữ ở song/chu-doi-thuong.js.
//
// Luật (Clair chốt 07/12 + 08/12):
// - Mở sau khi hết Chương 4 (cờ ch4), thẻ đầu tiên hiện sáng hôm sau, nhóm công việc.
// - Tối đa một thẻ mỗi LIFE_EVERY ngày (tính từ ngày thẻ trước bắt đầu). Không chen lúc đang làm ca, đang đấu, đang xem cảnh.
// - Mỗi thẻ 2–3 lựa chọn, cách nào cũng mất gì đó (không có cách an toàn). Kết quả chỉ đổi số (xu, follower, điểm thân, giờ) và bật cờ;
//   truyện chính không tách nhánh. Cờ được nhắc lại ở 1–2 câu sau (SAY_IF ở song/chuyen.js).
// - Bỏ lơ (Clair chốt 08/12): thẻ tin nhắn chưa chọn tới hết ngày thì sáng hôm sau tự tính theo `skip` (cũng mất).
//
// Cách hiện (via):
//   msg    tin nhắn: người kia nhắn, Lina chọn một câu trong khung chat (dùng cuộc nhắn CONVOS của song/chuyen.js, tin kiểu "life")
//   talk   NPC nói khi Lina chạm người đó (hôm thẻ tới lượt), rồi hiện bảng lựa chọn
//   street khoảnh khắc trên phố: Lina đứng ở chỗ `when.at` trong giờ `when`, cảnh thoại rồi bảng lựa chọn
//
// Ván lưu: không thêm trường. Dùng cờ trong story.g: "dt_<thẻ>" = ngày thẻ bắt đầu, "dt_<thẻ>_<A|B|C|skip>" = ngày chọn.
//
// Hiệu ứng (eff), mọi số đều TẠM chờ Clair duyệt:
//   coins ± xu · fans ± follower · pts { npc: ± điểm thân } (100 điểm = 1 tim) · until: đồng hồ nhảy tới phút này · wait: đồng hồ trôi thêm bấy nhiêu phút
//   miss: "item" = mất món (chỉ để máy kiểm biết lựa chọn này cũng mất) · item: [mã món…] tặng món đầu tiên Lina chưa có · bag: món bỏ túi · roll: { p, win, lose } may rủi (theo ngày, chơi lại không đổi)
// need: { coins } lựa chọn chỉ bấm được khi đủ.

export const LIFE_EVERY = 3;
export const LIFE_CH = 4;   // mở sau chapter này

// Thẻ. CHỈ THÊM VÀO CUỐI (thứ tự là thứ tự ưu tiên; id là tên cờ, đừng đổi).
// lines: [người nói, mã câu] (msg: tin nhắn; talk/street: câu thoại, "lina" = Lina). pre: người thứ hai nhắn cùng lúc (như Chương 3 Đoạn 7).
// opts[k]: me = câu Lina chọn · to = cuộc nhắn đi tiếp với ai (mặc định from) · reply = [[người, mã]] · also = [người, mã] tin Lina gửi thêm
export const CARDS = [
  { id: "spority", group: "work", first: true, via: "msg", from: "audrey", when: { met: "audrey", after: 7 * 60, before: 10 * 60 },
    lines: [["audrey", "spo1"], ["audrey", "spo2"]],
    opts: [
      { k: "A", me: "spoA", reply: [["audrey", "spoA1"]], eff: { coins: 150, fans: 40, until: 12 * 60 } },
      { k: "B", me: "spoB", reply: [["audrey", "spoB1"]], eff: { pts: { audrey: -40 } } },
      { k: "C", me: "spoC", reply: [["audrey", "spoC1"]], eff: { pts: { kai: 40, audrey: -20 }, fans: -30 }, when: { met: "kai" } },
    ],
    skip: { pts: { audrey: -40 } } },
  { id: "linea", group: "work", via: "msg", from: "audrey", when: { met: "audrey", after: 9 * 60, before: 18 * 60, flag: "posted" },
    lines: [["audrey", "lin1"], ["audrey", "lin2"]],
    opts: [
      { k: "A", me: "linA", reply: [["audrey", "linA1"]], eff: { fans: -60, pts: { audrey: 30 } } },
      { k: "B", me: "linB", reply: [["audrey", "linB1"]], eff: { fans: 20, pts: { audrey: -40 } } },
      { k: "C", me: "linC", reply: [["audrey", "linC1"]], eff: { coins: -80 } },
    ],
    skip: { fans: 20, pts: { audrey: -40 } } },
  { id: "twoInvites", group: "friends", via: "msg", from: "mira", pre: ["kai", ["inv1k", "inv2k"]], when: { met: ["mira", "kai"], after: 16 * 60, before: 19 * 60 },
    lines: [["mira", "inv1m"], ["mira", "inv2m"]],
    opts: [
      { k: "A", me: "invA", reply: [["mira", "invA1"]], eff: { pts: { mira: 60, kai: -40 }, until: 22 * 60 + 30 } },
      { k: "B", me: "invB", to: "kai", reply: [["kai", "invB1"]], eff: { pts: { kai: 60, mira: -40 }, fans: 50, until: 22 * 60 + 30 } },
      { k: "C", me: "invC", reply: [["mira", "invC1"]], also: ["kai", "invC"], eff: { pts: { mira: -20, kai: -20 }, until: 22 * 60 + 30 } },
    ],
    skip: { pts: { mira: -30, kai: -30 } } },
  { id: "hazelCoat", group: "money", via: "talk", from: "hazel", when: { met: "hazel", at: "vmarket" },
    lines: [["hazel", "haz1"], ["hazel", "haz2"]],
    item: ["top/trench", "top/cloak", "top/victorian"],   // món hiếm: cái đầu tiên Lina chưa có (có hết thì thẻ không hiện)
    opts: [
      { k: "A", me: "hazA", reply: [["hazel", "hazA1"]], need: { coins: 300 }, eff: { coins: -300, item: true } },
      { k: "B", me: "hazB", reply: [], eff: { roll: { p: 0.5, win: { coins: -200, item: true, say: "hazBwin" }, lose: { pts: { hazel: -40 }, say: "hazBlose" } } }, need: { coins: 200 } },
      { k: "C", me: "hazC", reply: [["hazel", "hazC1"]], eff: { miss: "item" } },
    ] },
  { id: "lostPup", group: "town", via: "street", when: { met: "coral", at: "street", after: 8 * 60, before: 12 * 60 },
    lines: [["lina", "pup1"], ["lina", "pup2"]],
    opts: [
      { k: "A", me: "pupA", reply: [["lina", "pupA1"], ["coral", "pupA2"]], eff: { wait: 120, pts: { coral: 60 }, bag: "mango" } },
      { k: "B", me: "pupB", reply: [["mira", "pupB1"]], eff: { pts: { mira: -30 } }, when: { met: "mira" } },
      { k: "C", me: "pupC", reply: [["lina", "pupC1"]], eff: { fans: 30, coins: -40, pts: { coral: 20 } } },
    ] },
];
export const cardOf = (id) => CARDS.find((c) => c.id === id) || null;

// ---------- tin nhắn của thẻ (kiểu "life" trong hộp thư, số thứ tự ở LIFE_MSGS: CHỈ THÊM VÀO CUỐI) ----------
export const LIFE_MSGS = [
  "spo1", "spo2", "spoA", "spoA1", "spoB", "spoB1", "spoC", "spoC1",
  "lin1", "lin2", "linA", "linA1", "linB", "linB1", "linC", "linC1",
  "inv1k", "inv2k", "inv1m", "inv2m", "invA", "invA1", "invB", "invB1", "invC", "invC1",
];
export const lifeNo = (id) => LIFE_MSGS.indexOf(id);
export const lifeMsg = (n) => LIFE_MSGS[n] || null;

// cuộc nhắn cho song/chuyen.js (gộp vào CONVOS): "dt_<thẻ>" (Lina chọn) rồi "dt_<thẻ>_<k>" (câu đã chọn + lời đáp, bật cờ cùng tên)
export const convoId = (id, k) => "dt_" + id + (k ? "_" + k : "");
export const LIFE_CONVOS = {};
for (const c of CARDS) {
  if (c.via !== "msg") continue;
  LIFE_CONVOS[convoId(c.id)] = { with: c.from, pre: c.pre, lines: [...c.lines, ["me", c.opts.map((o) => o.me)]], choice: c.opts.map((o) => convoId(c.id, o.k)), life: c.id };
  for (const o of c.opts) LIFE_CONVOS[convoId(c.id, o.k)] = { with: o.to || c.from, start: "me", lines: [["me", o.me], ...o.reply], end: convoId(c.id, o.k), also: o.also, life: c.id, pick: o.k };
}

// ---------- tính ----------
const fl = (s, k) => (s && s.g && s.g[k]) || 0;
export const lifeOpen = (s, day) => !!fl(s, "ch" + LIFE_CH) && fl(s, "ch" + LIFE_CH) < day;
export const started = (s, id) => fl(s, convoId(id));
export function pickOf(s, id) {
  for (const k of ["A", "B", "C", "skip"]) if (fl(s, convoId(id, k))) return k;
  return null;
}
export const lastStart = (s) => Math.max(0, ...CARDS.map((c) => started(s, c.id)));
// thẻ đã bắt đầu mà chưa chọn (chỉ thẻ tin nhắn mới dở được qua đêm)
export const pending = (s) => CARDS.find((c) => started(s, c.id) && !pickOf(s, c.id)) || null;
// món của thẻ có món: cái đầu tiên chưa có
export const itemFor = (c, owns) => (c.item ? c.item.find((x) => !owns(x)) || null : null);

// thẻ tới lượt cho cách hiện `via` (một tên hoặc mảng): mở rồi, không thẻ nào dở, đủ nhịp, thẻ đầu là thẻ `first`.
// check = check() của song/chuyen.js (truyền vào cho khỏi vòng import). owns(mã) = Lina có món đó chưa. from = NPC đang chạm (talk).
export function lifeDue(s, ctx, check, via, { owns = () => false, from = null } = {}) {
  const day = ctx.day;
  if (!lifeOpen(s, day) || pending(s)) return null;
  const last = lastStart(s);
  if (last && day - last < LIFE_EVERY) return null;
  const vs = Array.isArray(via) ? via : [via];
  const left = CARDS.filter((c) => !started(s, c.id));
  const pool = last ? left : left.filter((c) => c.first);
  return pool.find((c) => vs.includes(c.via) && (!from || c.from === from) && (!c.item || itemFor(c, owns)) && check(c.when, ctx)) || null;
}
// lựa chọn bấm được (when của lựa chọn đúng); need chỉ làm mờ nút
export const optsFor = (c, ctx, check) => c.opts.filter((o) => !o.when || check(o.when, ctx));
export const canPick = (o, coins) => !o.need || !o.need.coins || coins >= o.need.coins;

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hash = (str) => [...str].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 7);
// hiệu ứng thật của lựa chọn k ("skip" = bỏ lơ), đã gieo may rủi theo ngày
export function effectOf(c, k, day) {
  const e = k === "skip" ? c.skip || {} : (c.opts.find((o) => o.k === k) || {}).eff || {};
  if (!e.roll) return { ...e };
  const r = rng(day * 7919 + hash(c.id))();
  const { roll, ...rest } = e;
  return { ...rest, ...(r < roll.p ? roll.win : roll.lose), won: r < roll.p };
}
// thẻ tin nhắn dở từ hôm trước: trả { card, k: "skip" } để game tính như bỏ lơ
export function overdue(s, day) {
  const c = pending(s);
  return c && c.via === "msg" && started(s, c.id) < day ? { card: c, k: "skip" } : null;
}
