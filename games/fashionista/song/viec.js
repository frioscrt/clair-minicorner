// Đợt 1 nhiệm vụ: buổi chụp ảnh với Kai (06/12). Chỉ là dữ liệu và phép tính, không vẽ gì, để kiểm bằng máy (song/kiem-gio.mjs).
// Cách chơi: chạm Kai trên phố, nói chuyện xong Kai mời chụp. Mỗi buổi một đề (đề = THEMES trong the.js).
// Lina thay đồ, bấm Chụp: món nào (trừ tóc) có đề của buổi thì "hợp đề". Sao:
//   0 sao: không món nào hợp đề (Kai bảo thay lại, không tính buổi, không mất lượt)
//   1 sao: có món hợp đề · 2 sao: ≥2 món hợp và ≥ một nửa số món đang mặc · 3 sao: ≥3 món hợp và ≥ 3/4 số món đang mặc
// Mỗi ngày trong game chụp được 1 buổi (buổi 0 sao không tính). Buổi n+1 mở khi buổi n đã có ít nhất 1 sao.
// Chụp lại buổi cũ được (để lấy đủ sao). Thưởng: xu theo số sao mỗi lần chụp; lần đầu đạt 3 sao một buổi thì tặng thêm
// 1 món hợp đề chưa có (không ra đồ giới hạn), hết món thì bù xu.
// Ván lưu: jobs = { day: ngày chụp gần nhất, best: { [id]: { stars, look, day } } } (look = bộ đồ của tấm ảnh đẹp nhất,
// day = ngày chụp tấm đó, để phông ảnh giữ đúng mùa lúc chụp; ảnh cũ chưa có day thì vẽ theo mùa hiện tại).
import { isLimited } from "./cua-hang.js";
import { wornAs } from "./nhuom.js";   // PR 2 nhuộm: món nhuộm tính chỉ số theo màu

export const STAR_COINS = [0, 30, 60, 100];
export const GIFT_FALLBACK = 150;

// at: phông nền tấm ảnh (song/anh.js vẽ). Thứ tự: 4 buổi đầu mặc đồ khởi đầu là có sao, sau đó phải mua thêm.
export const SHOOTS = [
  { id: "picnic", theme: "picnic", at: "park",
    name: { en: "Picnic in the park", vi: "Dã ngoại công viên" },
    brief: { en: "A sunny picnic shoot under the trees. Comfy and cheerful!", vi: "Buổi chụp dã ngoại dưới tán cây. Thoải mái, tươi tắn!" } },
  { id: "school", theme: "school", at: "street",
    name: { en: "Back to school", vi: "Ngày tựu trường" },
    brief: { en: "A back-to-school lookbook. Think uniforms, bows and neat shoes.", vi: "Bộ ảnh tựu trường. Đồng phục, nơ, giày gọn gàng." } },
  { id: "date", theme: "date", at: "cafe",
    name: { en: "Café date", vi: "Hẹn hò ở quán cà phê" },
    brief: { en: "A sweet first-date look at Mira's café.", vi: "Bộ đồ hẹn hò đầu tiên ở quán của Mira. Ngọt ngào nhé." } },
  { id: "beach", theme: "beach", at: "sea",
    name: { en: "Beach day", vi: "Ngày đi biển" },
    brief: { en: "Sun, sand and sea breeze. Dress light!", vi: "Nắng, cát, gió biển. Mặc nhẹ nhàng thôi!" } },
  { id: "travel", theme: "travel", at: "street",
    name: { en: "Weekend trip", vi: "Chuyến đi cuối tuần" },
    brief: { en: "Lina's off on a little trip. Easy to walk in, cute in photos.", vi: "Lina đi chơi xa một chuyến. Dễ đi bộ mà lên ảnh vẫn xinh." } },
  { id: "concert", theme: "concert", at: "night",
    name: { en: "Concert night", vi: "Đêm nhạc hội" },
    brief: { en: "Front row at a concert. Go bold, go bright!", vi: "Hàng đầu đêm nhạc. Chơi nổi, chơi chất!" } },
  { id: "party", theme: "party", at: "night",
    name: { en: "Party time", vi: "Đi tiệc" },
    brief: { en: "A birthday party by the harbour. Sparkle a little!", vi: "Tiệc sinh nhật bên cảng. Lấp lánh lên nào!" } },
  { id: "interview", theme: "interview", at: "street",
    name: { en: "Job interview", vi: "Đi phỏng vấn" },
    brief: { en: "A magazine wants 'first day at the office' looks. Smart and tidy.", vi: "Tạp chí cần ảnh 'ngày đầu đi làm'. Gọn gàng, chỉn chu." } },
  { id: "sports", theme: "sports", at: "park",
    name: { en: "Sports day", vi: "Hội thao" },
    brief: { en: "An action shoot in the park. Ready to run!", vi: "Bộ ảnh vận động ở công viên. Sẵn sàng chạy nhảy!" } },
  { id: "wedding", theme: "wedding", at: "garden",
    name: { en: "Wedding guest", vi: "Khách dự cưới" },
    brief: { en: "Kai's friend is getting married. Lina's a guest: elegant and graceful.", vi: "Bạn Kai cưới. Lina đi dự: thanh lịch, duyên dáng nhé." } },
];
export const shootById = (id) => SHOOTS.find((s) => s.id === id) || null;

export const defaultJobs = () => ({ day: 0, best: {} });
export function cleanJobs(j) {
  const out = defaultJobs();
  if (!j || typeof j !== "object") return out;
  out.day = Math.max(0, Math.floor(+j.day || 0));
  if (j.best && typeof j.best === "object") for (const s of SHOOTS) {
    const b = j.best[s.id]; if (!b || typeof b !== "object") continue;
    const stars = Math.max(0, Math.min(3, Math.floor(+b.stars || 0)));
    if (!stars) continue;
    out.best[s.id] = { stars, look: b.look && typeof b.look === "object" ? b.look : null };
    const d = Math.floor(+b.day || 0); if (d > 0) out.best[s.id].day = d;
    if (typeof b.pose === "string" && /^[a-z]{2,12}$/.test(b.pose)) out.best[s.id].pose = b.pose;   // dáng chụp (06/12, POSES trong lina-hd.js)
    if (typeof b.expr === "string" && /^[a-zA-Z]{2,14}$/.test(b.expr)) out.best[s.id].expr = b.expr;   // biểu cảm chụp (06/12, bieu-cam.js)
  }
  return out;
}

const starsOf = (jobs, id) => jobs.best[id]?.stars || 0;
// số buổi đã mở: buổi đầu luôn mở, buổi sau mở khi buổi trước có sao
export function unlockedCount(jobs) {
  let n = 1;
  while (n < SHOOTS.length && starsOf(jobs, SHOOTS[n - 1].id)) n++;
  return n;
}
export const isUnlocked = (jobs, id) => { const i = SHOOTS.findIndex((s) => s.id === id); return i >= 0 && i < unlockedCount(jobs); };
export const shotToday = (jobs, t) => jobs.day === t.day;
// buổi Kai mời trước: buổi mới nhất chưa chụp; chụp hết thì buổi đầu tiên chưa đủ 3 sao; đủ hết thì null
export function nextShoot(jobs) {
  const n = unlockedCount(jobs), fresh = SHOOTS[n - 1];
  if (!starsOf(jobs, fresh.id)) return fresh;
  return SHOOTS.slice(0, n).find((s) => starsOf(jobs, s.id) < 3) || null;
}
export const totalStars = (jobs) => SHOOTS.reduce((a, s) => a + starsOf(jobs, s.id), 0);

// các món đang mặc (bỏ tóc), mỗi món kèm có hợp đề không
export function piecesOf(look, catalog) {
  const out = [];
  for (const k in look) {
    if (k === "hair" || !look[k] || typeof look[k] !== "object" || !look[k].id) continue;
    const it = catalog.find((c) => c.slot === k && c.id === look[k].id);
    if (it) out.push(wornAs(it, look[k]));
  }
  return out;
}
// chấm bộ đồ theo đề: { n: số món, hits: [mã món hợp đề], stars }
export function scoreLook(look, theme, catalog) {
  const ps = piecesOf(look, catalog), n = ps.length, hits = ps.filter((p) => p.themes.includes(theme)).map((p) => p.code), h = hits.length;
  const stars = !h ? 0 : h >= 3 && h * 4 >= n * 3 ? 3 : h >= 2 && h * 2 >= n ? 2 : 1;
  return { n, hits, stars };
}

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// món quà 3 sao: món hợp đề chưa có, không phải đồ giới hạn; cố định theo ngày + buổi. Hết món thì null.
export function giftForShoot(shoot, day, owned, catalog) {
  const pool = catalog.filter((c) => c.themes.includes(shoot.theme) && !isLimited(c) && !c.sewOnly && !owned.has(c.code) && c.slot !== "hair");
  if (!pool.length) return null;
  const idx = SHOOTS.indexOf(shoot), r = rng(day * 40503 + idx * 9973 + 17);
  const common = pool.filter((c) => c.rarity !== "super"), from = common.length ? common : pool;
  return from[Math.floor(r() * from.length)].code;
}

// chụp xong: trả về { ok, why?, jobs, stars, hits, n (số món đang mặc), coins (xu mới), earned, gift (mã món|null), bonus (xu bù), owned, first3 }
// why: "today" (hôm nay đã chụp) | "locked" (chưa mở) | "off" (0 sao, không tính) | "gone" (không có buổi này)
export function finishShoot(jobs, id, t, look, catalog, coins, owned) {
  const shoot = shootById(id);
  const base = { jobs, stars: 0, hits: [], coins, earned: 0, gift: null, bonus: 0, owned, first3: false };
  if (!shoot) return { ok: false, why: "gone", ...base };
  if (shotToday(jobs, t)) return { ok: false, why: "today", ...base };
  if (!isUnlocked(jobs, id)) return { ok: false, why: "locked", ...base };
  const sc = scoreLook(look, shoot.theme, catalog);
  if (!sc.stars) return { ok: false, why: "off", ...base, hits: sc.hits };
  const old = starsOf(jobs, id), first3 = sc.stars === 3 && old < 3;
  const best = { ...jobs.best };
  if (sc.stars >= old) best[id] = { stars: sc.stars, look: JSON.parse(JSON.stringify(look)), day: t.day };
  let earned = STAR_COINS[sc.stars], gift = null, bonus = 0, o = owned;
  if (first3) {
    gift = giftForShoot(shoot, t.day, owned, catalog);
    if (gift) { o = new Set(owned); o.add(gift); } else bonus = GIFT_FALLBACK;
  }
  return { ok: true, jobs: { day: t.day, best }, isBest: sc.stars >= old, stars: sc.stars, hits: sc.hits, n: sc.n, coins: coins + earned + bonus, earned, gift, bonus, owned: o, first3 };
}

// lời Kai, hai thứ tiếng
export const KAI = {
  offer: { en: "Hey Lina, want to model for me? I've got a shoot today.", vi: "Ê Lina, làm mẫu cho tớ không? Hôm nay tớ có buổi chụp nè." },
  offerAgain: { en: "Want to redo one of our shoots? I'm free.", vi: "Chụp lại buổi nào không? Tớ đang rảnh." },
  allDone: { en: "We nailed every shoot. You're a pro now!", vi: "Buổi nào cũng đủ 3 sao rồi. Cậu thành dân chuyên rồi đó!" },
  tomorrow: { en: "That's a wrap for today. Same time tomorrow?", vi: "Hôm nay chụp vậy đủ rồi. Mai chụp tiếp nha?" },
  off: { en: "Hmm, that doesn't really say '{th}'. Want to change?", vi: "Hừm, bộ này chưa ra chất '{th}' lắm. Thay bộ khác nha?" },
  s1: { en: "Okay, I got a shot. We can do better next time!", vi: "Ok, có ảnh rồi. Lần sau mình làm tốt hơn nha!" },
  s2: { en: "Nice! That one's going on my wall.", vi: "Đẹp! Tấm này tớ treo tường luôn." },
  s3: { en: "PERFECT. Don't move. This is the cover shot!", vi: "HOÀN HẢO. Đứng yên. Tấm này lên bìa luôn!" },
};
