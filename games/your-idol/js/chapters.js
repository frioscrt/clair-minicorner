// Chương truyện (Phiên 4): mở chương khi chạm mốc follower, cờ cho bước sau, cuộc đua 7 ngày (Chương 1),
// hợp đồng công ty (Chương 2). Chữ ở js/data/chuong-vi.js. Máy chạy tin nhắn dùng chung với events.js.
import { CHAPTERS, CHAPTER_EVENTS, RIVALS, CONTRACT, AGENCY, TOPICS } from "./noi-dung.js";
import { payFor } from "./events.js";
import { earn } from "./money.js";
import { fmt } from "./followers.js";
import { clamp } from "./rand.js";

export const chapEv = id => CHAPTER_EVENTS.find(e => e.id === id);
const RACE_DAYS = 7;

// Sáng nay có chương mới mở không. Trả về id bước đầu (hoặc null).
export function chapterDue(s) {
  s.chap ||= {};
  for (const [n, c] of Object.entries(CHAPTERS)) {
    if (s.chap[n] || s.followers < c.at) continue;
    s.chap[n] = { day: s.day };
    s.chapIntro = +n;
    return c.start;
  }
  return null;
}

// Chọn bản của bước có nhiều bản.
function variantOf(s, e) {
  if (!e.pick) return null;
  if (e.pick === "race") {
    const r = raceNow(s);
    if (s.flags?.collab) return "collab";
    return r && r.me >= r.them ? "win" : "lose";
  }
  return e.pick.find(f => f === "base" || s.flags?.[f]) || "base";
}

// Gắn thêm vào tin nhắn lúc gửi: tên người gửi, bản, các số để điền vào câu.
export function dressChapter(s, e, m) {
  const r = raceNow(s);
  m.vars = {
    rival: RIVALS[s.niche] || RIVALS.life, niche: TOPICS[s.niche].name.toLowerCase(),
    me: r ? fmt(r.me) : "", them: r ? fmt(r.them) : "",
    salary: payFor(CONTRACT.salary, s.followers), fine: payFor(CONTRACT.fine, s.followers),
  };
  if (e.from === "{rival}") m.from = m.vars.rival;
  m.fine = m.vars.fine;
  m.exp = 1e9; // tin chương không hết hạn
  const v = variantOf(s, e);
  if (v) m.var = v;
}

// Sự kiện kèm bản đã chọn (msgs, choices của bản đè lên bản gốc).
export function withVariant(e, m) {
  if (!e || !m?.var || !e.variants?.[m.var]) return e;
  return { ...e, ...e.variants[m.var] };
}

// ---------- Cuộc đua Gương mặt mới (Chương 1) ----------
export function startRace(s) {
  const h = (s.history || []).slice(-5);
  const avg = h.length ? h.reduce((a, x) => a + x.gained, 0) / h.length : 100;
  s.race = { start: s.day, myStart: s.followers, rate: Math.max(60, Math.round(avg * 1.15)) };
}

// Số tăng của hai bên tới giờ (đối thủ tăng đều mỗi ngày, bị bóc phốt thì chậm lại).
export function raceNow(s) {
  const r = s.race;
  if (!r) return null;
  const days = clamp(s.day - r.start, 0, RACE_DAYS);
  let k = 1;
  if (s.flags?.expose) k = 0.5;
  if (s.flags?.backfire) k = 1.3;
  if (s.flags?.collab) k = 1.1;
  return { me: Math.max(0, s.followers - r.myStart), them: Math.round(r.rate * days * k), left: RACE_DAYS - days, rival: RIVALS[s.niche] || RIVALS.life };
}
export const raceActive = s => !!s.race && !s.race.done;

// ---------- Hợp đồng công ty (Chương 2) ----------
function sign(s, clean) {
  s.contract = { who: AGENCY, cut: clean ? CONTRACT.cutClean : CONTRACT.cutTrap, since: s.day, nextPay: s.day + 7, clean };
  (s.later ||= []).push({ ev: "c2-ep", day: s.day + 5 });
}

// Việc đặc biệt trong kết quả một lựa chọn.
export function runDo(s, what) {
  if (what === "race") { startRace(s); s.later.push({ ev: "c1-ket", day: s.day + RACE_DAYS }); }
  if (what === "sign") sign(s, true);
  if (what === "sign-trap") sign(s, false);
  if (what === "unsign") s.contract = null;
}

// Gọi mỗi tối trước khi sang ngày: lương công ty, đóng cuộc đua.
export function chapterNight(s) {
  if (s.race && !s.race.done && s.day >= s.race.start + RACE_DAYS) s.race.done = true;
  const c = s.contract;
  if (!c) return;
  s.mood = clamp(s.mood + CONTRACT.mood, 0, 100);
  if (s.day + 1 >= c.nextPay) { earn(s, payFor(CONTRACT.salary, s.followers), { k: "salary" }); c.nextPay += 7; }
}

// Lượt xem nhân thêm khi có công ty đẩy bài.
export const contractReach = s => s.contract ? CONTRACT.reach : 1;
