// Khung nhiệm vụ (Đợt 4, phiên 4.1). Chỉ có dữ liệu + phép tính, không đụng màn hình: game nào cũng nhập được.
// Clair chốt 07/12: người giao việc là chính Lina (Lina tự nghĩ ra việc), có main quest theo cấp và nhiệm vụ ngày;
// chuỗi đếm tổng số ngày làm xong nhiệm vụ ngày, cứ đủ 7 ngày thì có một quà lớn.
// Ván cũ (Clair chọn 07/12): main quest các cấp đã qua tự xong, tặng một lần quà bù gộp; cấp hiện tại vẫn làm như thường.
//
// Một nhiệm vụ: { id, kind: "main" | "daily", lv (main: cấp mở), steps: [bước], reward: { coins, fans, fabric?: { loại: n } } }.
// Một bước: { on: loại việc, match: { khoá: giá trị | [các giá trị] }, n: số lần (mặc định 1), aim: chỗ chỉ đường }.
//   on là loại việc game báo qua report(): "go" (tới chỗ, có place), "talk" (nói chuyện, có npc), "use" (chạm vật, có spot, place),
//   "post" (đăng bài), "shoot" (buổi chụp với Kai), "duel" (trận Runway, có win), "dig" (lục giá), "buy" (mua đồ), "sew" (may), ...
//   aim: { place, x? , spot? } hoặc { npc } (đi tìm NPC đó) hoặc { npc: "any" } (người gần nhất); game tự đổi ra mũi tên.
// Chữ của nhiệm vụ (tên, suy nghĩ của Lina, từng bước) nằm ở song/chu-nhiem-vu.js theo id.
//
// Ván lưu: quests = { done: [id main đã xong], cur: { id, step, n } | null, daily: { day, seen, list: [{ id, step, n, done }] } | null,
//   streak: { n: tổng ngày đã xong nhiệm vụ ngày, last: ngày gần nhất được tính, big: số quà lớn đã nhận }, v: 1 }.

// ---------- main quest ----------
// Cấp 1 = phần hướng dẫn của game (phiên 4.2): Mira đón Lina ở căn hộ → tủ đồ → phố chính → Madame Rose + Lumi Boutique
// → Kai + buổi chụp đầu → bài đăng đầu. Bốn việc nối nhau: xong việc này Lina mới nghĩ ra việc sau (nextMain lấy việc đầu chưa xong).
// guest: NPC đứng ở chỗ đó trong lúc làm bước này (ngoài giờ giấc thường), chạm vào để nói chuyện.
// aim.slot: đồ đạc trong căn hộ (song/noi-that.js), game tự đổi ra chỗ đứng.
// Thưởng là số tạm, chờ Clair duyệt (cả chuỗi 450 xu + 150 follower, chưa đủ lên cấp 2).
export const MIRA_HOME_X = 96;   // chỗ Mira đứng trong căn hộ, cạnh cửa
export const MAIN = [
  { id: "lv1Mira", kind: "main", lv: 1, reward: { coins: 50, fans: 20 },
    steps: [
      { on: "talk", match: { npc: "mira" }, guest: { npc: "mira", place: "home", x: MIRA_HOME_X }, aim: { place: "home", x: MIRA_HOME_X } },
      { on: "dress", aim: { place: "home", slot: "wardrobe" } },
      { on: "go", match: { place: "street" }, aim: { place: "street", x: 330 } },
    ] },
  { id: "lv1Rose", kind: "main", lv: 1, reward: { coins: 100, fans: 30 },
    steps: [
      { on: "talk", match: { npc: "rose" }, aim: { npc: "rose" } },
      { on: "dig", match: { place: "boutique" }, aim: { place: "boutique", x: 122 } },
    ] },
  { id: "lv1Kai", kind: "main", lv: 1, reward: { coins: 100, fans: 40 },
    steps: [
      { on: "talk", match: { npc: "kai" }, aim: { npc: "kai" } },
      { on: "shoot", aim: { npc: "kai" } },
    ] },
  { id: "lv1Post", kind: "main", lv: 1, reward: { coins: 200, fans: 60 },
    steps: [
      { on: "post" },
    ] },
];
// main quest có NPC đứng tạm ở chỗ này (bước đang làm có guest): { npc, x } hoặc null
export function guestAt(q, place) {
  if (!q || !q.cur) return null;
  const st = questById(q.cur.id)?.steps[q.cur.step], g = st && st.guest;
  return g && g.place === place ? { npc: g.npc, x: g.x } : null;
}
// ---------- nhiệm vụ ngày (phiên 4.3 đổ nội dung vào đây) ----------
export const DAILY = [];
export const STREAK = 7;                                // đủ 7 ngày (cộng dồn, không cần liền nhau) thì quà lớn
export const BIG_GIFT = { coins: 500, fans: 300, fabric: { silk: 2 } };   // số tạm, chờ Clair duyệt

const ALL = () => [...MAIN, ...DAILY];
export const questById = (id) => ALL().find((q) => q.id === id) || null;

export const defaultQuests = () => ({ v: 1, done: [], cur: null, daily: null, streak: { n: 0, last: 0, big: 0 } });
const int = (v, d = 0) => (Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : d);
function cleanProg(p) {
  if (!p || typeof p.id !== "string" || !questById(p.id)) return null;
  const q = questById(p.id);
  return { id: p.id, step: Math.min(int(p.step), q.steps.length), n: int(p.n) };
}
export function cleanQuests(x) {
  if (!x || typeof x !== "object") return null;   // null = ván chưa có nhiệm vụ (ván cũ): người gọi chạy migrate()
  const out = defaultQuests();
  if (Array.isArray(x.done)) out.done = [...new Set(x.done.filter((id) => typeof id === "string"))];
  out.cur = cleanProg(x.cur);
  if (out.cur && out.done.includes(out.cur.id)) out.cur = null;
  if (x.daily && Number.isFinite(+x.daily.day) && Array.isArray(x.daily.list)) {
    out.daily = { day: int(x.daily.day), seen: !!x.daily.seen,
      list: x.daily.list.map((p) => { const c = cleanProg(p); return c && { ...c, done: !!p.done }; }).filter(Boolean) };
  }
  if (x.streak) out.streak = { n: int(x.streak.n), last: int(x.streak.last), big: int(x.streak.big) };
  return out;
}

const addReward = (a, b) => {
  const f = { ...(a.fabric || {}) };
  for (const k in b.fabric || {}) f[k] = (f[k] || 0) + b.fabric[k];
  return { coins: (a.coins || 0) + (b.coins || 0), fans: (a.fans || 0) + (b.fans || 0), fabric: f };
};

// Ván chưa có nhiệm vụ: main quest có lv nhỏ hơn cấp hiện tại tự xong; bonus = tổng thưởng của chúng (tặng một lần).
// Ván mới ở cấp 1 thì không có gì bù.
export function migrate(lv) {
  const q = defaultQuests(), past = MAIN.filter((m) => m.lv < lv);
  q.done = past.map((m) => m.id);
  const bonus = past.reduce((s, m) => addReward(s, m.reward), { coins: 0, fans: 0, fabric: {} });
  return { q, bonus: past.length ? bonus : null };
}

// main quest kế tiếp Lina có thể nghĩ ra (đã tới cấp, chưa xong, chưa nhận)
export function nextMain(q, lv) {
  if (q.cur) return null;
  return MAIN.find((m) => m.lv <= lv && !q.done.includes(m.id)) || null;
}
// có việc mới chờ Lina nghĩ ra không: { main, daily }
export function pending(q, lv, day) {
  return { main: nextMain(q, lv), daily: !!(q.daily && q.daily.day === day && !q.daily.seen && q.daily.list.length) };
}
// Lina nghĩ xong thì nhận việc. Trả { q, got: [id các nhiệm vụ vừa nhận] }
export function accept(q, lv, day) {
  const p = pending(q, lv, day), got = [];
  let out = q;
  if (p.main) { out = { ...out, cur: { id: p.main.id, step: 0, n: 0 } }; got.push(p.main.id); }
  if (p.daily) { out = { ...out, daily: { ...out.daily, seen: true } }; got.push(...out.daily.list.map((d) => d.id)); }
  return { q: out, got };
}

// Sáng mới: đặt nhiệm vụ ngày (ids do game chọn ở 4.3). Bỏ qua ngày cũ không bị phạt.
export function startDay(q, day, ids) {
  if (q.daily && q.daily.day === day) return q;
  const list = ids.filter((id) => questById(id)).map((id) => ({ id, step: 0, n: 0, done: false }));
  return { ...q, daily: list.length ? { day, seen: false, list } : null };
}

// việc đang làm: [{ quest, kind, step (chỉ số), n, stepDef, done }]
export function active(q, day) {
  const out = [];
  if (q.cur) { const d = questById(q.cur.id); out.push({ quest: d, kind: "main", step: q.cur.step, n: q.cur.n, stepDef: d.steps[q.cur.step] || null, done: false }); }
  if (q.daily && q.daily.day === day && q.daily.seen) for (const p of q.daily.list) {
    const d = questById(p.id); out.push({ quest: d, kind: "daily", step: p.step, n: p.n, stepDef: d.steps[p.step] || null, done: p.done });
  }
  return out;
}

const matches = (step, ev) => step && step.on === ev.type &&
  Object.entries(step.match || {}).every(([k, v]) => (Array.isArray(v) ? v.includes(ev[k]) : ev[k] === v));

// bước tiến một nhịp; trả { p (tiến độ mới), moved, finished }
function advance(def, p, ev) {
  const step = def.steps[p.step];
  if (!matches(step, ev)) return { p, moved: false, finished: false };
  const n = p.n + 1;
  if (n < (step.n || 1)) return { p: { ...p, n }, moved: true, finished: false };
  const next = { ...p, step: p.step + 1, n: 0 };
  return { p: next, moved: true, finished: next.step >= def.steps.length };
}

// Game báo một việc vừa xảy ra. Trả { q, moved: bool, finished: [{ quest, kind, reward }], big: quà lớn | null }.
// Thưởng chỉ báo ra; game tự cộng (xu, follower, vải) và tự ghi ván.
export function report(q, ev, day) {
  let out = q, moved = false, big = null;
  const finished = [];
  if (out.cur) {
    const def = questById(out.cur.id), r = advance(def, out.cur, ev);
    if (r.moved) moved = true;
    if (r.finished) { out = { ...out, cur: null, done: [...out.done, def.id] }; finished.push({ quest: def, kind: "main", reward: def.reward }); }
    else if (r.moved) out = { ...out, cur: r.p };
  }
  if (out.daily && out.daily.day === day && out.daily.seen) {
    let changed = false;
    const list = out.daily.list.map((p) => {
      if (p.done) return p;
      const def = questById(p.id), r = advance(def, p, ev);
      if (!r.moved) return p;
      changed = true;
      if (r.finished) { finished.push({ quest: def, kind: "daily", reward: def.reward }); return { ...r.p, done: true }; }
      return r.p;
    });
    if (changed) {
      moved = true; out = { ...out, daily: { ...out.daily, list } };
      if (list.every((p) => p.done) && out.streak.last !== day) {
        const n = out.streak.n + 1, gift = n % STREAK === 0;
        out = { ...out, streak: { n, last: day, big: out.streak.big + (gift ? 1 : 0) } };
        if (gift) big = BIG_GIFT;
      }
    }
  }
  return { q: out, moved, finished, big };
}

// ô thẻ chuỗi: đã đóng mấy ô trong vòng 7 hiện tại (vừa đủ 7 thì hiện đủ 7)
export const streakCells = (q) => { const n = q.streak.n; return n && n % STREAK === 0 ? STREAK : n % STREAK; };
// ván có cần ghi trường quests không (ván cũ chưa đụng tới nhiệm vụ giữ y như trước)
export const questsUsed = (q) => !!q;
