// Bài đăng: tính điểm, lượt xem, tim, follower mới.
// Điểm = chất lượng × hợp trend × hợp khung giờ × hợp mảng × độ hot (× vài hệ số nhỏ).
import { POST_TYPES, TOPICS, CAPTIONS, RATINGS } from "./noi-dung.js";
import { followRate } from "./followers.js";
import { rand, clamp } from "./rand.js";

export const skillFactor = lv => 0.7 + lv * 0.06;

// Kiểm xem bài này đăng được không. Trả về null nếu được, không thì câu lý do.
export function canPost(state, type) {
  const T = POST_TYPES[type];
  if (!T) return "Loại bài lạ";
  if (T.soon) return T.note + " · sắp có";
  if (T.unlock && state.followers < T.unlock) return T.note;
  if (type === "story" && state.today.storyUsed) return "Hôm nay đăng tin rồi";
  if (state.energy < T.energy) return "Không đủ năng lượng";
  return null;
}

export function scorePost(state, choice, rnd = Math.random) {
  const T = POST_TYPES[choice.type], C = CAPTIONS[choice.caption], topic = TOPICS[choice.topic];
  const sk = T.skill.reduce((s, k) => s + state.skills[k], 0) / T.skill.length;
  const mood = 0.8 + (state.mood / 100) * 0.4;
  const quality = T.base * skillFactor(sk) * mood * (state.today.inspired ? 1.2 : 1);

  const trend = choice.trendTag ? state.trends.find(t => t.tag === choice.trendTag) : null;
  const trendHit = !!trend && trend.topic === choice.topic;
  let trendF = 1;
  if (trendHit) trendF = (1 + trend.heat * 0.25) * (trend.age === 0 ? 2 : 1);
  else if (trend) trendF = 0.85; // gắn hashtag mà lạc đề

  const slotF = topic.best.includes(choice.slot) ? 1.25 : choice.slot === "khuya" ? 0.85 : 1;
  const nicheHit = choice.topic === state.niche;
  const nicheF = nicheHit ? 1.3 : 0.9;
  const hotF = 1 + state.hot / 100;
  const capF = C.fits.includes(choice.topic) ? 1.2 : 1;
  const typeF = choice.type === "confess" && choice.caption === "honest" ? 1.2 : 1;
  const same = state.today.posts.filter(p => p.topic === choice.topic).length;
  const repeatF = (same ? 0.7 : 1) * (state.today.posts.length >= 2 ? 0.85 : 1);

  let score = quality * trendF * slotF * nicheF * hotF * capF * typeF * repeatF;
  const viral = rnd() < 0.02 + (trendHit ? trend.heat * 0.015 : 0);
  if (viral) score *= 4;

  // Người xem = follower cũ lướt thấy + người lạ khám phá ra. Chỉ người lạ mới có thể bấm follow,
  // và phần khám phá tăng chậm hơn số follower, nên càng lớn càng khó lớn nhanh.
  const mul = T.reach * (C.reachMul || 1) * rand(rnd, 0.75, 1.3);
  const fans = Math.round(state.followers * 0.25 * Math.min(1.5, 0.5 + score * 0.15) * T.reach);
  const discover = Math.round((40 + 0.35 * Math.pow(state.followers, 0.85) + state.hot * 1.5) * score * mul);
  const reach = fans + discover;
  const likes = Math.round(reach * (0.08 + quality * 0.05));
  const comments = Math.round(likes * rand(rnd, 0.05, 0.12));
  const gained = Math.round(discover * followRate(state.rep, { followMul: C.followMul || 1, niche: nicheHit }));

  const rating = viral ? RATINGS[RATINGS.length - 1] : RATINGS.find(r => score < r.below);
  const repDelta = C.rep + (trend && !trendHit ? -1 : 0) + (choice.type === "confess" ? 1 : 0);
  return {
    score, reach, likes, comments, gained, viral, rating, trendHit,
    repDelta,
    hotDelta: Math.min(30, Math.round(score * 4)) + (viral ? 20 : 0),
    moodDelta: score < 1 ? -6 : score > 3 ? 6 : 2,
    xp: Object.fromEntries(T.skill.map(k => [k, score > 3 ? 3 : 2])),
    parts: { quality, trendF, slotF, nicheF, hotF, capF, typeF, repeatF },
  };
}

const XP_PER_LEVEL = lv => 6 + lv * 4;

// Ghi bài vào ván và cộng các chỉ số. Trả về bài vừa đăng.
export function applyPost(state, choice, r) {
  const T = POST_TYPES[choice.type];
  state.energy -= T.energy;
  if (choice.type === "story") state.today.storyUsed = true;
  state.today.inspired = false;
  state.followers += r.gained;
  state.rep = clamp(state.rep + r.repDelta, 0, 100);
  state.hot = clamp(state.hot + r.hotDelta, 0, 100);
  state.mood = clamp(state.mood + r.moodDelta, 0, 100);
  state.levelUps = [];
  for (const [k, v] of Object.entries(r.xp)) {
    state.xp[k] += v;
    while (state.skills[k] < 10 && state.xp[k] >= XP_PER_LEVEL(state.skills[k])) {
      state.xp[k] -= XP_PER_LEVEL(state.skills[k]); state.skills[k]++; state.levelUps.push(k);
    }
  }
  const post = { id: state.nextId++, day: state.day, ...choice,
    reach: r.reach, likes: r.likes, comments: r.comments, gained: r.gained, rating: r.rating.label, viral: r.viral };
  state.posts.unshift(post);
  state.today.posts.push(post);
  return post;
}

export const xpNeed = XP_PER_LEVEL;
