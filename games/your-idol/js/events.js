// Sự kiện trong Tin nhắn (Phiên 3): mỗi sáng có thể có một tin cần trả lời (sự kiện lẻ hoặc deal nhãn hàng),
// lựa chọn thay đổi chỉ số, có lựa chọn gọi sự kiện nối tiếp vài ngày sau. Chữ ở js/data/su-kien-vi.js.
// Trong ván chỉ lưu id sự kiện + lựa chọn + số đã tính, chữ luôn đọc lại từ file dữ liệu.
import { EVENTS } from "./noi-dung.js";
import { pick, clamp } from "./rand.js";
import { xpNeed } from "./posts.js";

export const evById = id => EVENTS.find(e => e.id === id);

const EVENT_CHANCE = 0.75;   // mỗi sáng (từ ngày 2) bao nhiêu phần có sự kiện mới
const COOLDOWN = 6;          // một sự kiện không quay lại trong mấy ngày

// Tiền deal: gốc ở mốc 1K follower, follower đông hơn thì nhân lên (căn bậc hai), làm tròn 100 nghìn. Phiên 4 cân lại.
export function payFor(base, followers) {
  const k = clamp(Math.sqrt(followers / 1000), 1, 30);
  return Math.round(base * k / 100000) * 100000;
}

export function fmtMoney(n) {
  const a = Math.abs(n);
  if (a >= 1e6) return (Math.round(a / 1e5) / 10).toString().replace(".", ",") + " triệu";
  if (a >= 1e3) return Math.round(a / 1e3) + " nghìn";
  return String(a);
}

const CONDS = {
  didLive: s => s.posts.some(p => p.type === "live"),
  lowMood: s => s.mood < 35,
  bigPost: s => s.posts.some(p => (p.tier ?? 0) >= 3),
  rep55: s => s.rep >= 55,
};

function eligible(s, e) {
  if (e.kind === "tiep") return false;
  if (s.followers < (e.minF || 0) || (e.maxF && s.followers >= e.maxF)) return false;
  if (e.cond && !CONDS[e.cond]?.(s)) return false;
  const last = s.evSeen[e.id];
  if (last != null && (e.once || s.day - last < COOLDOWN)) return false;
  if (s.inbox.some(m => m.ev === e.id && !m.ans && !m.expired)) return false;
  return true;
}

function deliver(s, e, rnd) {
  const from = Array.isArray(e.from) ? pick(rnd, e.from) : e.from;
  const m = { id: s.nextId++, day: s.day, from, title: e.title, ev: e.id, read: false, exp: s.day + 1, ans: null };
  if (e.pay) m.pay = payFor(e.pay, s.followers);
  s.evSeen[e.id] = s.day;
  s.inbox.unshift(m);
  return m;
}

// Gọi đầu mỗi ngày (sau thư mẹo).
export function morningEvents(s, rnd = Math.random) {
  s.evSeen ||= {}; s.later ||= [];
  let got = false;
  for (const l of s.later.filter(l => l.day <= s.day)) {
    const e = evById(l.ev);
    if (e) { deliver(s, e, rnd); got = true; }
  }
  s.later = s.later.filter(l => l.day > s.day);
  if (got || s.day < 2 || rnd() >= EVENT_CHANCE) return;
  const pool = EVENTS.filter(e => eligible(s, e));
  const total = pool.reduce((a, e) => a + (e.w || 1), 0);
  let r = rnd() * total;
  for (const e of pool) { r -= e.w || 1; if (r < 0) { deliver(s, e, rnd); return; } }
}

export const pendingEvents = s => s.inbox.filter(m => m.ev && !m.ans && !m.expired);

// Tỉ lệ thành của một lựa chọn (1 = chắc chắn).
export function chanceOf(s, c) {
  if (c.risk) return clamp(0.35 + s.skills[c.risk] * 0.06, 0, 0.95);
  return c.p ?? 1;
}

// Đổi fx trong dữ liệu thành số cụ thể theo ván hiện tại.
function resolveFx(s, fx = {}, pay = 0) {
  const out = {};
  const money = (fx.money || 0) + Math.round((fx.pay || 0) * pay);
  if (money) out.money = money;
  for (const k of ["rep", "mood", "hot"]) if (fx[k]) out[k] = fx[k];
  if (fx.fol) out.fol = Math.round(Math.sign(fx.fol) * Math.max(Math.abs(fx.fol) * s.followers, Math.abs(fx.fol) * 1000));
  if (fx.xp) out.xp = { ...fx.xp };
  return out;
}

function applyFx(s, d) {
  s.money = Math.max(0, s.money + (d.money || 0));
  s.rep = clamp(s.rep + (d.rep || 0), 0, 100);
  s.mood = clamp(s.mood + (d.mood || 0), 0, 100);
  s.hot = clamp(s.hot + (d.hot || 0), 0, 100);
  s.followers = Math.max(0, s.followers + (d.fol || 0));
  if (d.energy) s.energy = clamp(s.energy + d.energy, 0, 3);
  s.levelUps = [];
  for (const [k, v] of Object.entries(d.xp || {})) {
    s.xp[k] += v;
    while (s.skills[k] < 10 && s.xp[k] >= xpNeed(s.skills[k])) { s.xp[k] -= xpNeed(s.skills[k]); s.skills[k]++; s.levelUps.push(k); }
  }
}

// Có trả lời được không. Trả về null nếu được, không thì lý do.
export function canAnswer(s, m, i) {
  const e = evById(m.ev), c = e?.choices[i];
  if (!c || m.ans || m.expired) return "Không trả lời được nữa";
  if (c.energy && s.energy < c.energy) return "Không đủ năng lượng";
  return null;
}

// Chọn cách trả lời. Ghi kết quả vào tin nhắn và cộng chỉ số.
export function answerEvent(s, m, i, rnd = Math.random) {
  if (canAnswer(s, m, i)) return null;
  const c = evById(m.ev).choices[i];
  const ok = rnd() < chanceOf(s, c);
  const o = ok || !c.bad ? c.ok : c.bad;
  const fx = resolveFx(s, o.fx, m.pay);
  if (c.energy) fx.energy = -c.energy;
  applyFx(s, fx);
  const later = (ok || !c.bad) ? (o.later || c.later) : o.later;
  if (later && rnd() < (later.p ?? 1)) {
    const [a, b] = later.days || [2, 3];
    s.later.push({ ev: later.ev, day: s.day + a + Math.floor(rnd() * (b - a + 1)) });
  }
  m.ans = { i, ok, risky: chanceOf(s, c) < 1, fx, day: s.day };
  m.read = true;
  return m.ans;
}

// Gọi trước khi sang ngày mới: tin quá hạn thì đóng lại và tính phần "để đó không trả lời".
export function expireEvents(s) {
  for (const m of pendingEvents(s)) {
    if (s.day < m.exp) continue;
    m.expired = true;
    const e = evById(m.ev);
    if (e?.ignore) { m.ignoreFx = resolveFx(s, e.ignore.fx, m.pay); applyFx(s, m.ignoreFx); }
  }
}
