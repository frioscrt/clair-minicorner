// Bảng trend: 2–3 trend mỗi ngày, độ nóng 1–5, sống 2–4 ngày. age 0 = vừa lên hôm nay (bắt sớm ×2).
import { TRENDS } from "./noi-dung.js";
import { randInt, pick } from "./rand.js";

function newTrend(rnd, avoid, wantTopic) {
  let pool = TRENDS.filter(t => !avoid.includes(t.tag));
  if (wantTopic) { const m = pool.filter(t => t.topic === wantTopic); if (m.length) pool = m; }
  const t = pick(rnd, pool);
  return { tag: t.tag, topic: t.topic, desc: t.desc, heat: randInt(rnd, 1, 5), daysLeft: randInt(rnd, 2, 4), age: 0 };
}

// Ngày đầu: 3 trend, có một cái đúng mảng chính để người mới dễ bắt.
export function firstTrends(rnd, niche) {
  const list = [newTrend(rnd, [], niche)];
  while (list.length < 3) list.push(newTrend(rnd, list.map(t => t.tag)));
  list[0].heat = Math.max(list[0].heat, 3);
  return list;
}

// Qua đêm: trend cũ già đi, cái hết hạn biến mất, thêm trend mới cho đủ 2–3.
export function nextDayTrends(rnd, trends, recent = []) {
  const kept = trends.map(t => ({ ...t, age: t.age + 1, daysLeft: t.daysLeft - 1 })).filter(t => t.daysLeft > 0);
  const want = randInt(rnd, 2, 3);
  while (kept.length < want) kept.push(newTrend(rnd, [...kept.map(t => t.tag), ...recent]));
  return kept;
}
