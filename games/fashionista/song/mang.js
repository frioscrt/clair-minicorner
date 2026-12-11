// Follower, cấp, bảng trend mỗi sáng, app Đăng bài (Đợt 3, phiên 3.1). Chỉ là phép tính, kiểm bằng máy (song/kiem-gio.mjs).
// Cách tính trend học từ Your Idol (games/your-idol/js/trends.js, posts.js): 2–3 trend, độ nóng 1–5, sống 2–4 ngày,
// bắt trend ngày đầu ×2. Không bê năng lượng, tâm trạng, uy tín (Clair chốt: Fashionista không có thanh năng lượng).
// Ván riêng của Fashionista, không đọc ván Your Idol.
// Số liệu (mốc follower, follower mỗi việc) là Claude đặt, cân bằng máy mô phỏng ở kiem-gio.mjs; Clair duyệt.

import { cleanInbox } from "./dien-thoai.js";
import { wornAs } from "./nhuom.js";   // PR 2 nhuộm: món nhuộm tính chỉ số theo màu

// ---------- cấp ----------
// zone: khu mở trên bản đồ (id trong ZONES của ban-do.js); "week" = Port Lumi Fashion Week (cấp 6, chưa làm)
// from: ai nhắn chúc mừng lúc lên cấp
// 09/12 (Clair: cấp 1–3 dễ quá, cấp 4–5 khó quá) cân lại mốc: 500/2000/6000/15000/40000 → 800/3000/7000/14000/30000.
// Đầu game follower cố định (nhiệm vụ, nhiệm vụ ngày, chụp Kai) chiếm phần lớn nên mốc thấp qua quá nhanh; về sau chỉ còn
// đăng bài kéo, khoảng cách 9000 và 25000 quá dài. Mô phỏng ở kiem-gio.mjs: mỗi cấp khoảng 3–4 ngày (đồ yếu 3–6).
export const LEVELS = [
  { n: 1, id: "newbie", name: "Newbie", min: 0 },
  { n: 2, id: "rising", name: "Rising", min: 800, zone: "vintage", from: "rose" },
  { n: 3, id: "trendsetter", name: "Trendsetter", min: 3000, zone: "boho", from: "kai" },
  { n: 4, id: "influencer", name: "Influencer", min: 7000, zone: "glass", from: "rose" },
  { n: 5, id: "star", name: "Style Star", min: 14000, zone: "neon", from: "kai" },
  { n: 6, id: "icon", name: "Port Lumi Icon", min: 30000, zone: "week", from: "rose" },
];
const OLD_MIN = [0, 500, 2000, 6000, 15000, 40000];   // mốc trước 09/12, chỉ để đỡ ván cũ (cleanSocial)
export const levelOf = (f) => { let lv = 1; for (const L of LEVELS) if ((f || 0) >= L.min) lv = L.n; return lv; };
export const levelInfo = (n) => LEVELS[Math.max(1, Math.min(LEVELS.length, n)) - 1];
// tiến độ tới cấp sau: { lv, next (null nếu cấp cuối), pct 0..1 }
export function progress(f) {
  const lv = levelOf(f), cur = levelInfo(lv), next = LEVELS[lv] || null;
  return { lv, cur, next, pct: next ? Math.min(1, (f - cur.min) / (next.min - cur.min)) : 1 };
}
// khu mở theo cấp: { vintage: 2, ... }
export const ZONE_LEVEL = Object.fromEntries(LEVELS.filter((L) => L.zone).map((L) => [L.zone, L.n]));

// ---------- follower từ việc cũ ----------
export const GAIN = {
  shoot: [0, 20, 50, 100],           // chụp với Kai, theo số sao
  duelWin: [100, 150, 200, 250, 300], // thắng Runway, theo thứ tự đối thủ (Coco … Bella)
  duelOther: 10,                      // thua / hoà: vẫn có người xem
  heart: { 5: 50, 10: 150 },          // tim NPC lên mốc 5 và 10
};

// ---------- ván ----------
export const POSTS_KEPT = 12;   // trang cá nhân giữ 12 bài gần nhất (có ảnh nhỏ)
// inbox: tin nhắn trong điện thoại (song/dien-thoai.js, phiên 3.3c)
export const defaultSocial = () => ({ followers: 0, postDay: 0, seenLv: 1, posts: [], last: {}, inbox: [] });
export function cleanSocial(s) {
  const d = defaultSocial();
  if (!s || typeof s !== "object") return d;
  // ván lên cấp theo mốc cũ (trước 09/12) thì không tụt cấp: follower nâng lên mốc mới của cấp đã chúc mừng.
  // Chỉ khi follower đủ mốc cũ của cấp đó (ván hỏng có seenLv quá cao thì vẫn hạ seenLv như trước).
  const seen = Math.max(1, Math.min(LEVELS.length, Math.floor(+s.seenLv || 1))), f0 = Math.max(0, Math.floor(+s.followers || 0));
  const f = f0 >= OLD_MIN[seen - 1] ? Math.max(f0, levelInfo(seen).min) : f0;
  const last = {};
  if (s.last && typeof s.last === "object") for (const k in s.last) if (Number.isFinite(+s.last[k])) last[k] = Math.floor(+s.last[k]);
  const posts = Array.isArray(s.posts) ? s.posts.filter((p) => p && Number.isFinite(+p.day)).slice(0, POSTS_KEPT) : [];
  return { followers: f, postDay: Math.max(0, Math.floor(+s.postDay || 0)), seenLv: Math.max(1, Math.min(levelOf(f), Math.floor(+s.seenLv || 1))), posts, last, inbox: cleanInbox(s.inbox) };
}
// cộng follower (không bao giờ trừ). Trả về ván mới; up = cấp mới nếu vừa lên cấp, không thì 0
export function addFollowers(social, n) {
  n = Math.max(0, Math.round(+n || 0));
  const before = levelOf(social.followers), followers = social.followers + n, after = levelOf(followers);
  return { social: { ...social, followers }, gained: n, up: after > before ? after : 0 };
}

// ---------- bảng trend ----------
// trend là một style hoặc một đề. Bỏ đồ giới hạn (fantasy, seasonal, halloween) và đề quá ít đồ (holiday, rainy, winter).
export const TREND_STYLES = ["casual", "cute", "vintage", "y2k", "office", "boho", "elegant", "sporty", "street", "gothic", "virtual"];   // 11/12 phong cách phiên 2 (tờ 77)
export const TREND_THEMES = ["date", "interview", "beach", "party", "school", "picnic", "concert", "wedding", "travel", "sports"];
const POOL = [...TREND_STYLES.map((k) => ({ kind: "style", key: k })), ...TREND_THEMES.map((k) => ({ kind: "theme", key: k }))];

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const randInt = (r, a, b) => a + Math.floor(r() * (b - a + 1));
function newTrend(r, avoid) {
  const pool = POOL.filter((p) => !avoid.includes(p.key));
  const p = pool[Math.floor(r() * pool.length)];
  return { kind: p.kind, key: p.key, heat: randInt(r, 1, 5), left: randInt(r, 2, 4), age: 0 };
}
// trend của ngày `day`: cố định theo ngày (mở lại bản sao lưu không đổi trend), tính lần lượt từ ngày 1
const cache = [];
export function trendsFor(day) {
  day = Math.max(1, Math.floor(day));
  if (!cache[1]) {
    const r = rng(7919), list = [];
    while (list.length < 3) list.push(newTrend(r, list.map((t) => t.key)));
    list[0].heat = Math.max(list[0].heat, 3);
    cache[1] = list;
  }
  for (let d = cache.length; d <= day; d++) {
    const r = rng(d * 40503 + 17), prev = cache[d - 1];
    const kept = prev.map((t) => ({ ...t, age: t.age + 1, left: t.left - 1 })).filter((t) => t.left > 0);
    const want = randInt(r, 2, 3), gone = prev.map((t) => t.key);
    while (kept.length < want) kept.push(newTrend(r, [...kept.map((t) => t.key), ...gone]));
    cache[d] = kept;
  }
  return cache[day].map((t) => ({ ...t }));
}

// ---------- chấm bài ----------
export const RAR_PTS = { common: 3, rare: 6, super: 9 };   // chỉ dùng khi món chưa có chỉ số
export const HIT_MIN = 2;   // cần ít nhất 2 món đúng trend mới tính là bắt trend
// 10/12 (Clair chọn A sau máy chạy thử chơi dài song/chay-thu-dai.mjs): mũ 0,8 → 0,7 để cấp 6 tới khoảng ngày 17–21 thay vì
// ngày 10, follower sau cấp 6 không phình tới hàng tỉ; điểm bộ chỉ tính 8 món điểm cao nhất (trước đây mặc càng nhiều ô càng cao).
export const POST_EXP = 0.7, POST_MAX_ITEMS = 8;
const has = (it, t) => (t.kind === "style" ? it.styles : it.themes)?.includes(t.key);
// món đang mặc (theo kho), bỏ ô trống
export function wornItems(look, catalog) {
  const by = new Map(catalog.map((c) => [c.code, c])), out = [];
  if (!look) return out;
  for (const k in look) { const v = look[k]; if (v && typeof v === "object" && v.id) { const it = by.get(`${k}/${v.id}`); if (it) out.push(wornAs(it, v)); } }
  return out;
}
// điểm bài = chất lượng bộ × hợp trend × độ mới. follower mới = (30 + 0,6 × follower^POST_EXP) × điểm × may rủi ±15% theo ngày
export function scorePost(social, day, look, catalog, trends = trendsFor(day)) {
  const items = wornItems(look, catalog);
  // chất lượng = tổng chỉsố các món (phiên 3.2: 🌸+💎+⚡, thường 2–4 · hiếm 5–7 · rất hiếm 8–10); món chưa có chỉ số thì theo độ hiếm
  const pts = items.map((it) => (it.stats ? it.stats.sweet + it.stats.chic + it.stats.cool : RAR_PTS[it.rarity] || 3)).sort((a, b) => b - a).slice(0, POST_MAX_ITEMS).reduce((s, v) => s + v, 0);
  const quality = 0.5 + pts / 30;
  const hits = trends.map((t) => ({ ...t, n: items.filter((it) => has(it, t)).length }));
  let trendF = 1, best = null;
  for (const t of hits) if (t.n >= HIT_MIN) {
    const f = (1 + t.heat * 0.2) * (t.age === 0 ? 2 : 1);
    if (f > trendF) { trendF = f; best = t; }
  }
  // độ mới: món chưa đăng bao giờ = 1, đăng hôm qua = 0,2, sau 5 ngày lại mới hẳn
  const fr = items.map((it) => { const l = social.last[it.code]; return l ? Math.min(1, Math.max(0, day - l) / 5) : 1; });
  const freshAvg = fr.length ? fr.reduce((a, b) => a + b, 0) / fr.length : 1;
  const fresh = 0.6 + 0.4 * freshAvg;
  const luck = 0.85 + rng(day * 9176 + 3)() * 0.3;
  const score = quality * trendF * fresh;
  const gained = items.length ? Math.round((30 + 0.6 * Math.pow(social.followers, POST_EXP)) * score * luck) : 0;
  const likes = Math.round(gained * 2.5 + social.followers * 0.12 * fresh);
  return { items: items.length, pts, quality, hits, best, trendF, fresh, freshAvg, score, gained, likes, comments: Math.round(likes * 0.06) };
}
export const postedToday = (social, day) => social.postDay === day;
// đăng bài: mỗi ngày trong game 1 bài. img = ảnh nhỏ (data URL) để hiện ở trang cá nhân
// mult = hệ số buff "đăng bài thêm follower" (5.2, song/buff.js); 1 = không có buff
export function makePost(social, day, look, catalog, where = "", img = "", mult = 1) {
  if (postedToday(social, day)) return { ok: false, why: "today" };
  const r0 = scorePost(social, day, look, catalog);
  const r = mult !== 1 && r0.items ? { ...r0, gained: Math.round(r0.gained * mult), boost: Math.round(r0.gained * mult) - r0.gained } : r0;
  if (!r.items) return { ok: false, why: "empty" };
  const last = { ...social.last };
  for (const it of wornItems(look, catalog)) last[it.code] = day;
  const post = { day, where, gained: r.gained, likes: r.likes, trend: r.best ? r.best.key : "", first: !!(r.best && r.best.age === 0), img };
  const add = addFollowers({ ...social, postDay: day, last, posts: [post, ...social.posts].slice(0, POSTS_KEPT) }, r.gained);
  return { ok: true, social: add.social, up: add.up, res: r, post };
}

// ---------- bình luận dưới bài (Anh/Việt) ----------
export const COMMENTS = {
  trend: { en: ["Right on trend!! 🔥", "You caught the trend so fast", "This is THE look of the day", "Saving this for later!"], vi: ["Bắt trend nhanh ghê!! 🔥", "Đúng trend luôn nè", "Bộ của ngày hôm nay đây rồi", "Lưu lại để học theo!"] },
  good: { en: ["Obsessed with this outfit 😍", "Where did you get that?!", "Lina never misses", "The colours!! 💕"], vi: ["Mê bộ này quá 😍", "Mua ở đâu vậy cậu?!", "Lina chưa bao giờ trật", "Phối màu xinh xỉu 💕"] },
  meh: { en: ["Cute! Try something new next time?", "Haven't I seen this before? 👀", "Sweet and simple"], vi: ["Xinh! Lần sau đổi gió thử nha?", "Bộ này hình như thấy rồi 👀", "Nhẹ nhàng dễ thương"] },
  names: ["mochi.bun", "seaside_sue", "lumi.daily", "pixelpeach", "kiki_wears", "port.lumi.fits", "sunny.ann", "teacup.tia"],
};
// 3 bình luận cố định theo ngày
export function commentsFor(day, r, lang = "en") {
  const R = rng(day * 131 + 7), pool = r.best ? COMMENTS.trend : r.fresh >= 0.85 ? COMMENTS.good : COMMENTS.meh;
  const lines = [...(pool[lang] || pool.en)], names = [...COMMENTS.names], out = [];
  for (let i = 0; i < 3 && lines.length; i++) {
    const src = i === 2 && r.best ? COMMENTS.good : null, L = src ? [...(src[lang] || src.en)] : lines;
    const text = L.splice(Math.floor(R() * L.length), 1)[0];
    out.push({ who: names.splice(Math.floor(R() * names.length), 1)[0], text });
  }
  return out;
}
// số gọn: 1234 -> 1.2k
export const short = (n) => n >= 10000 ? Math.round(n / 1000) + "k" : n >= 1000 ? (Math.round(n / 100) / 10) + "k" : String(n);
