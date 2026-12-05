// Bảng tin: bài của dân mạng mỗi ngày, có bài nhảy theo trend đang hot.
import { NPCS, NPC_CAPTIONS } from "./noi-dung.js";
import { pick, randInt } from "./rand.js";

export function npcFeed(rnd, trends, followers) {
  const out = [], used = new Set();
  while (out.length < 4) {
    const n = pick(rnd, NPCS);
    if (used.has(n.handle)) continue;
    used.add(n.handle);
    const tr = trends.find(t => t.topic === n.topic) || (rnd() < 0.35 ? pick(rnd, trends) : null);
    const topic = tr ? tr.topic : n.topic;
    out.push({ handle: n.handle, color: n.color, topic, trendTag: tr ? tr.tag : null,
      caption: pick(rnd, NPC_CAPTIONS[topic]), likes: randInt(rnd, 40, 400) + Math.round(followers * 0.05),
      type: rnd() < 0.3 ? "video" : "photo" });
  }
  return out;
}
