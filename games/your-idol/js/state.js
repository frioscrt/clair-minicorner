// Trạng thái ván + lưu/mở. Tên lưu bắt đầu bằng minicorner-yourIdol (chung origin với game khác).
import { firstTrends, nextDayTrends } from "./trends.js";
import { npcFeed } from "./feed.js";
import { mailForDay } from "./inbox.js";
import { morningEvents, expireEvents } from "./events.js";
import { clamp } from "./rand.js";
import { startMoney, earn, adsFor } from "./money.js";
import { chapterNight } from "./chapters.js";
import { seasonNight } from "./season.js";

export const SAVE_KEY = "minicorner-yourIdol-v1";

export function newGame({ name, handle, niche, look, bonus = null }, rnd = Math.random) {
  const s = {
    v: 1, day: 1, name, handle, niche, look,
    followers: 0, money: 0, energy: 3, rep: 50, hot: 0, mood: 70,
    skills: { photo: 1, video: 1, talk: 1, caption: 1 },
    xp: { photo: 0, video: 0, talk: 0, caption: 0 },
    trends: [], recentTrends: [], posts: [], inbox: [], feed: [], nextId: 1, levelUps: [],
    evSeen: {}, later: [], // sự kiện đã gặp (id → ngày) + sự kiện nối tiếp đang chờ { ev, day }
    chap: {}, flags: {}, race: null, contract: null, // chương truyện (Phiên 4)
    rankMax: 0, ledger: [], gear: [], bought: [], // sổ thu chi, đồ nghề đã có, món đã mua hôm nay (Phiên 4)
    history: [], // mỗi đêm một dòng { day, followers, gained, posts } cho Lịch + Thống kê
    today: null,
  };
  if (bonus) { s.skills = { ...s.skills, ...bonus }; s.bonus = { ...bonus }; }
  startMoney(s);
  s.trends = firstTrends(rnd, niche);
  startDay(s, rnd);
  return s;
}

function startDay(s, rnd) {
  s.today = { posts: [], storyUsed: false, inspired: false, outing: false,
    startFollowers: s.followers, startHot: s.hot };
  s.feed = npcFeed(rnd, s.trends, s.followers);
  mailForDay(s);
  morningEvents(s, rnd);
}

// Tổng kết hôm nay (hiện trước khi ngủ).
export function daySummary(s) {
  const p = s.today.posts;
  return { gained: s.followers - s.today.startFollowers, posts: p.length,
    likes: p.reduce((a, x) => a + x.likes, 0), reach: p.reduce((a, x) => a + x.reach, 0),
    best: p.slice().sort((a, b) => b.likes - a.likes)[0] || null, ads: adsFor(s) };
}

// Đi ngủ: độ hot nguội, hồi năng lượng, tâm trạng về dần mức 60, trend mới, sang ngày sau.
export function sleep(s, rnd = Math.random) {
  expireEvents(s);
  const ads = adsFor(s);
  if (ads) earn(s, ads, { k: "ads" });
  chapterNight(s);
  seasonNight(s);
  s.bought = [];
  if (s.energy > 0) s.mood += 6;
  s.mood = clamp(Math.round(s.mood + (60 - s.mood) * 0.2), 0, 100);
  s.hot = Math.round(s.hot * 0.7);
  s.energy = 3;
  (s.history ||= []).push({ day: s.day, followers: s.followers, gained: s.followers - s.today.startFollowers, posts: s.today.posts.length });
  s.recentTrends = [...s.trends.map(t => t.tag), ...s.recentTrends].slice(0, 6);
  s.trends = nextDayTrends(rnd, s.trends, s.recentTrends);
  s.day++;
  s.levelUps = [];
  startDay(s, rnd);
}

export function outing(s) {
  if (s.energy < 1 || s.today.outing) return false;
  s.energy--; s.today.outing = true; s.today.inspired = true;
  s.mood = clamp(s.mood + 15, 0, 100);
  return true;
}

export function save(s) { try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch (e) {} }
export function load() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (!s || s.v !== 1) return null; s.history ||= []; s.evSeen ||= {}; s.later ||= []; s.ledger ||= []; s.gear ||= []; s.bought ||= []; return s; } catch (e) { return null; }
}
export function wipe() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
