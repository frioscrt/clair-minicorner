// Tiền (Phiên 4): sổ thu chi cho app Ví, Shop (đồ nghề, khoá học, chăm bản thân), tiền quảng cáo mỗi tối.
// Chữ và giá ở js/data/tien-vi.js. Ván lưu: money, ledger (sổ), gear (id đồ nghề đã có), bought (món mua hôm nay).
import { SHOP, COURSE, ADS, WALLET_UI, START_MONEY } from "./noi-dung.js";
import { clamp } from "./rand.js";

const LEDGER_MAX = 80;

// Ghi một dòng vào sổ và cộng/trừ tiền. what = { k: "live" | "ads" | "buy" | ..., name?, title? }
export function earn(s, amt, what) {
  if (!amt) return;
  s.money = Math.max(0, s.money + amt);
  (s.ledger ||= []).unshift({ day: s.day, amt, ...what });
  if (s.ledger.length > LEDGER_MAX) s.ledger.length = LEDGER_MAX;
}

export function ledgerText(e) {
  const t = WALLET_UI.what[e.k] || e.k;
  return t.replace("{name}", e.name || "").replace("{title}", e.title || "");
}

export function startMoney(s) { s.money = 0; earn(s, START_MONEY, { k: "start" }); }

export const itemById = id => SHOP.find(i => i.id === id);

// Phần cộng vào chất lượng bài nhờ đồ nghề.
export function gearMul(s, type, topic) {
  let add = 0;
  for (const id of s.gear || []) {
    const b = itemById(id)?.boost;
    if (!b) continue;
    if (b.topics && !b.topics.includes(topic)) continue;
    add += (b[type] || 0) + (b.all || 0);
  }
  return 1 + add;
}

export const coursePrice = lv => Math.round(COURSE.base * Math.pow(COURSE.grow, lv - 1) / 10000) * 10000;

// Mua được không: null nếu được, không thì mã lý do (owned / used / poor / locked / max / full).
export function canBuy(s, item) {
  s.bought ||= [];
  if (item.minF && s.followers < item.minF) return "locked";
  if (item.tab === "gear" && (s.gear || []).includes(item.id)) return "owned";
  if (item.daily && s.bought.includes(item.id)) return "used";
  if (item.fx?.energy && s.energy >= 3) return "full";
  if (s.money < item.price) return "poor";
  return null;
}

export function buy(s, item) {
  if (canBuy(s, item)) return false;
  earn(s, -item.price, { k: "buy", name: item.name });
  if (item.tab === "gear") (s.gear ||= []).push(item.id);
  if (item.daily) s.bought.push(item.id);
  const fx = item.fx || {};
  if (fx.energy) s.energy = clamp(s.energy + fx.energy, 0, 3);
  if (fx.mood) s.mood = clamp(s.mood + fx.mood, 0, 100);
  if (fx.hot) s.hot = clamp(s.hot + fx.hot, 0, 100);
  if (fx.inspired) s.today.inspired = true;
  return true;
}

export function canLearn(s, k) {
  if (s.skills[k] >= 10) return "max";
  if ((s.bought || []).includes("course")) return "learned";
  if (s.money < coursePrice(s.skills[k])) return "poor";
  return null;
}

export function learn(s, k) {
  if (canLearn(s, k)) return false;
  earn(s, -coursePrice(s.skills[k]), { k: "course", name: COURSE.name[k] });
  s.skills[k]++; s.xp[k] = 0;
  (s.bought ||= []).push("course");
  return true;
}

// Tiền quảng cáo tối nay (từ hạng Micro), theo lượt xem các bài đăng hôm nay.
export function adsFor(s) {
  if (s.today.startFollowers < ADS.at && s.followers < ADS.at) return 0;
  const reach = s.today.posts.reduce((a, p) => a + p.reach, 0);
  return Math.round(reach * ADS.rate * (0.5 + s.rep / 100) / 1000) * 1000;
}

// Thu chi của hôm nay (cho Ví).
export function todayFlow(s) {
  let inn = 0, out = 0;
  for (const e of s.ledger || []) { if (e.day !== s.day) break; if (e.amt > 0) inn += e.amt; else out -= e.amt; }
  return { inn, out };
}
