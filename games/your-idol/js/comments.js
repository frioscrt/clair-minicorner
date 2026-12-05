// Bình luận dân mạng. Sinh lại từ thông tin bài (cùng bài luôn ra cùng bình luận), nên không phải lưu chữ vào ván.
import { COMMENTS, FANS, ANTIS, RATINGS } from "./noi-dung.js";
import { seeded, pick, randInt } from "./rand.js";

const tierOf = p => p.tier ?? Math.max(0, RATINGS.findIndex(r => r.label === p.rating));

// Bình luận dưới bài của người chơi. ctx = { followers, rep } lúc xem. Trả về [{ who, text, likes, ago, anti }].
export function commentsFor(p, ctx = {}) {
  const n = Math.min(8, p.comments || 0);
  if (!n) return [];
  const rnd = seeded(p.id * 7919 + p.day * 31 + 7);
  const tier = tierOf(p);
  const pool = [];
  const add = (list, w = 1, anti = false) => { if (list) for (let i = 0; i < w; i++) pool.push({ list, anti }); };
  add(COMMENTS.tier[tier], 3);
  add(COMMENTS.topic[p.topic], 2);
  add(COMMENTS.caption[p.caption]);
  if (p.caption === "clickbait") add(COMMENTS.clickbait, 3);
  if (p.offTrend) add(COMMENTS.offTrend, 2);
  if (p.trendHit && p.trendAge === 0) add(COMMENTS.earlyTrend, 2);
  if (p.trendHit && p.trendAge >= 2) add(COMMENTS.lateTrend, 2);
  add(COMMENTS.type[p.type], 2);
  if (p.skill) {
    if (p.skill.lv <= 2) add(COMMENTS.skillLow[p.skill.k]);
    if (p.skill.lv >= 6) add(COMMENTS.skillHigh[p.skill.k], 2);
  }
  if ((ctx.followers || 0) >= 1000) add(COMMENTS.fans);
  if ((ctx.rep ?? 50) < 30 || p.caption === "clickbait") add(COMMENTS.anti, 1, true);

  const out = [], used = new Set(), who = new Set();
  for (let guard = 0; out.length < n && guard < 60; guard++) {
    const src = pick(rnd, pool), text = pick(rnd, src.list);
    if (used.has(text)) continue;
    let h, k = 0; do h = pick(rnd, src.anti ? ANTIS : FANS); while (who.has(h) && ++k < 8);
    used.add(text); who.add(h);
    out.push({ who: h, text, anti: src.anti, likes: randInt(rnd, 0, 4 + tier * 30), ago: randInt(rnd, 1, 59) });
  }
  return out.sort((a, b) => b.likes - a.likes);
}

// Bình luận dưới bài của dân mạng khác (ít, chung chung).
export function npcComments(p, seed) {
  const rnd = seeded(seed);
  const n = 3 + Math.floor(rnd() * 3), out = [], used = new Set();
  for (let g = 0; out.length < n && g < 30; g++) {
    const list = rnd() < 0.5 ? COMMENTS.topic[p.topic] : COMMENTS.tier[1 + Math.floor(rnd() * 2)];
    const text = pick(rnd, list);
    if (used.has(text)) continue;
    used.add(text);
    out.push({ who: pick(rnd, FANS), text, likes: randInt(rnd, 0, 40), ago: randInt(rnd, 1, 59) });
  }
  return out.sort((a, b) => b.likes - a.likes);
}

// Màu ảnh đại diện cho tên tài khoản (cố định theo tên).
const COLORS = ["#ff7aa0", "#f2b33d", "#3aa3b0", "#7b61ff", "#e0623a", "#c45bd6", "#7cc35a", "#a07850", "#4bb8d6", "#6fa8e8"];
export function colorOf(handle) {
  let h = 0; for (const c of handle) h = (h * 31 + c.charCodeAt(0)) | 0;
  return COLORS[Math.abs(h) % COLORS.length];
}
