// Đợt 6 · 6.1 + 6.2: Thành tựu + danh hiệu (Clair chốt danh sách 40 cái + Q1–Q4 ngày 10/12/2026, LO-TRINH.md Phần 4 "Đợt 6").
// Chỉ là dữ liệu + phép tính, không vẽ, để kiểm bằng máy (song/kiem-thanh-tuu.mjs). Chữ ở song/chu-thanh-tuu.js.
//
// Luật:
//   - 40 thành tựu, 5 nhóm + nhóm ẩn (hiện "???" tới khi đạt). Mỗi cái có 1–3 bậc; bậc là đồng / bạc / vàng (MED).
//   - Đạt bậc thì báo nhỏ; vào tab Thành tựu (Trang cá nhân) bấm Nhận mới có thưởng (giống nhiệm vụ). Đã đạt thì không mất (giữ bậc cao nhất).
//   - Thưởng mỗi bậc (Q2): đồng 50 xu + 20 follower, bạc 150 + 60, vàng 400 + 150. Thành tựu lớn thêm quà ở bậc cuối (BIG):
//     bản vẽ món rất hiếm (plan) · một món hiếm Lina chưa có (item) · món kỷ niệm để bày ở kệ kỷ niệm L.10 (keep, hình vẽ sau).
//   - Danh hiệu (Q1, giữ tiếng Anh ở cả bản Việt): mở khi nhận bậc cuối của thành tựu có `title`. Chọn một cái, hiện dưới tên Lina
//     ở Trang cá nhân và trên bài Innex. Chỉ để khoe, không cộng chỉ số.
//   - Ván cũ (Q4): cái đọc được từ ván (số món, tim, nhà, chapter, số ca, số trận thắng…) tính luôn; cái game chưa từng đếm thì đếm từ 0.
//
// Ba chỗ Claude chỉnh khi làm (10/12, báo Clair):
//   - (11) "chụp ảnh 5 sao": buổi chụp của Kai chỉ có tối đa 3 sao → tính "chụp ảnh trọn 3 sao".
//   - (27) "gặp 10 chuyện đời thường": game mới có 5 thẻ → TẠM bậc 3 thẻ / gặp hết; thêm đủ thẻ thì đổi `at` về 10.
//   - (40) "dạo phố lúc 2 giờ sáng": quá nửa đêm Lina tự ngủ → tính "còn ngoài phố từ 23:30".
//   - (33) "trọn sao trong một ca": chỉ Lumi Boutique và Lumi Curl có sao (mỗi khách tối đa 3 sao) nên chỉ hai tiệm này tính.
//
// Ván lưu: ach = { v: 1, c: { bộ đếm }, h: [id ẩn đã đạt], tried: [món quán đã thử], sewn: [mã món đã tự may],
//   day, drinks, shifts (đếm trong ngày `day`), lose (số trận Runway thua liền), got: { id: bậc đã đạt }, paid: { id: bậc đã nhận },
//   title: id thành tựu đang đeo danh hiệu ("" = không), keep: [món kỷ niệm đã nhận] }
import { SLOTS, CATALOG, SEW_ONLY } from "../kho.js";
import { SETS } from "../do/set/index.js";
import { ALL_RIVALS } from "./thi.js";
import { NPCS } from "./npc.js";
import { heartsOf, tasteOf } from "./than.js";
import { JOBS, jobLevel, statOf } from "./lam-them.js";
import { CARDS } from "./doi-thuong.js";
import { MENU, JUICE_IDS, isFood } from "./mon-quan.js";
import { winPlan, givePlan } from "./may.js";
import { isLimited } from "./cua-hang.js";
import { PARALLEL, parallelDone } from "./nhuom.js";

export const MED = { b: { coins: 50, fans: 20 }, s: { coins: 150, fans: 60 }, g: { coins: 400, fans: 150 } };
export const GROUPS = ["collect", "fashion", "life", "friends", "work", "hidden"];
export const SEASON_SETS = ["fairy", "mermaid", "autumn", "snow"];
export const LIMITED_SETS = SETS.filter((s) => s.kind !== "special").map((s) => s.id);
export const CAFE_TRY = Object.keys(MENU).filter((k) => !JUICE_IDS.includes(k) && (MENU[k].group === "old" || MENU[k].group === "new"));   // 10 món quán quanh năm
export const OUTSIDE = ["street", "lane", "vmarket", "bbeach", "goffice", "neon", "fweek"];
export const LATE_NIGHT = 23 * 60 + 30;
export const STAR_JOBS = ["boutique", "curl"];
export const MONO_MIN = 4;   // toàn đồ một màu: ít nhất 4 món (không tính tóc)

const setCodes = (s) => Object.entries(s.mod || {}).flatMap(([slot, items]) => (items && typeof items === "object" ? Object.keys(items).map((k) => `${slot}/${k}`) : []));
const SET_CODES = Object.fromEntries(SETS.map((s) => [s.id, setCodes(s)]));
const ALL_ITEMS = [...CATALOG, ...SEW_ONLY];
const BY_CODE = new Map(ALL_ITEMS.map((c) => [c.code, c]));
const USED_SLOTS = SLOTS.map((s) => s.k).filter((k) => CATALOG.some((c) => c.slot === k));
const mainStyle = (c) => { const s = c.stats || {}; let best = null, v = 0; for (const k of ["sweet", "chic", "cool"]) if ((s[k] || 0) > v) { v = s[k]; best = k; } return best; };

// ---------- 40 thành tựu ----------
// at: mốc từng bậc · med: huy chương từng bậc (mặc định 3 bậc b/s/g, 2 bậc b/s, 1 bậc b; có danh hiệu thì bậc cuối là g)
// v(m): số hiện tại từ bảng đo m (measure) · title: danh hiệu mở ở bậc cuối · big: quà lớn bậc cuối · hidden: hiện "???" tới khi đạt
// CHỈ THÊM VÀO CUỐI NHÓM, ĐỪNG ĐỔI id (id là khoá trong ván lưu).
export const ACHS = [
  // Sưu tập
  { id: "closet", g: "collect", at: [50, 150, 300], v: (m) => m.owned, title: "Closet Queen" },
  { id: "limited", g: "collect", at: [1], v: (m) => m.setsFull, big: "plan", med: ["s"] },
  { id: "seasons", g: "collect", at: [4], v: (m) => m.seasonSets, title: "Four Seasons", big: "plan" },
  { id: "styles", g: "collect", at: [20], v: (m) => m.styleMin, med: ["s"] },
  { id: "slots", g: "collect", at: [USED_SLOTS.length], v: (m) => m.slots, med: ["s"] },
  { id: "rare", g: "collect", at: [1, 5, 15], v: (m) => m.super },
  { id: "spins", g: "collect", at: [10, 50, 150], v: (m) => m.spins, title: "Lucky Star", big: "item" },
  // PR 4 nhuộm đồ (Clair chốt 10/12): đủ cả set ở bản song song, mỗi set một cái, quà 3 vé Ngọc Trai
  { id: "parGala", g: "collect", at: [1], v: (m) => m.par.gala, big: "tickets", med: ["g"] },
  { id: "parVirtual", g: "collect", at: [1], v: (m) => m.par.virtual, big: "tickets", med: ["g"] },
  // Thời trang
  { id: "wins", g: "fashion", at: [1, 10, 50], v: (m) => m.wins },
  { id: "rivals", g: "fashion", at: [ALL_RIVALS.length], v: (m) => m.rivals, title: "Runway Queen", big: "plan" },
  { id: "fwChamp", g: "fashion", at: [1], v: (m) => m.fwTitles, title: "Fashion Week Star", big: "keep" },
  { id: "shoot3", g: "fashion", at: [1, 10, 30], v: (m) => m.shoot3 },
  { id: "fans", g: "fashion", at: [1000, 10000, 50000], v: (m) => m.followers, title: "Innex Icon", big: "item" },
  { id: "posts", g: "fashion", at: [10, 50, 150], v: (m) => m.posts },
  { id: "sewnWin", g: "fashion", at: [1], v: (m) => m.sewnWin, med: ["s"] },
  // Cuộc sống
  { id: "house", g: "life", at: [1], v: (m) => m.house, med: ["s"] },
  { id: "furni", g: "life", at: [10, 30], v: (m) => m.furni },
  { id: "flowers", g: "life", at: [10, 50, 150], v: (m) => m.flowers, title: "Green Thumb", big: "keep" },
  { id: "menu", g: "life", at: [CAFE_TRY.length], v: (m) => m.tried, title: "Coffee Addict", big: "keep" },
  { id: "sew", g: "life", at: [1, 10, 30], v: (m) => m.sewn },
  { id: "rich", g: "life", at: [10000], v: (m) => m.coins, med: ["s"] },
  { id: "auction", g: "life", at: [1, 10], v: (m) => m.auctions },
  // Bạn bè
  { id: "heart3", g: "friends", at: [3], v: (m) => m.maxHearts },
  { id: "heart10", g: "friends", at: [10], v: (m) => m.maxHearts, title: "Best Friend", big: "item" },
  { id: "heartAll", g: "friends", at: [NPCS.length], v: (m) => m.fiveHearts, med: ["s"] },
  { id: "loveGift", g: "friends", at: [10, 50], v: (m) => m.love },
  { id: "gift8", g: "friends", at: [1], v: (m) => m.gift8 },
  { id: "life", g: "friends", at: [3, CARDS.length], v: (m) => m.lifeCards },
  { id: "ch6", g: "friends", at: [1], v: (m) => m.ch6, title: "Port Lumi's Own", big: "keep" },
  // Làm thêm
  { id: "shift1", g: "work", at: [1], v: (m) => m.shifts },
  { id: "jobTop", g: "work", at: [1], v: (m) => m.jobsMax, med: ["s"] },
  { id: "jobAll", g: "work", at: [JOBS.length], v: (m) => m.jobsMax, title: "Port Lumi Pro", big: "plan" },
  { id: "shifts", g: "work", at: [10, 50, 150], v: (m) => m.shifts },
  { id: "perfect", g: "work", at: [1, 10], v: (m) => m.perfect },
  { id: "jobCoins", g: "work", at: [5000], v: (m) => m.jobCoins, med: ["s"] },
  { id: "double", g: "work", at: [1], v: (m) => m.double },
  // Ẩn
  { id: "overslept", g: "hidden", at: [1], v: (m) => m.h.overslept, hidden: true },
  { id: "drinks3", g: "hidden", at: [1], v: (m) => m.h.drinks3, hidden: true },
  { id: "lose3", g: "hidden", at: [1], v: (m) => m.h.lose3, hidden: true },
  { id: "night", g: "hidden", at: [1], v: (m) => m.h.night, hidden: true },
  // PR 4 nhuộm đồ (Clair 10/12): thay "Một màu" (mono, bỏ vì đồ không còn chọn màu tự do)
  { id: "dye1", g: "hidden", at: [1], v: (m) => m.h.dye1, hidden: true },
];
export const PAR_TICKETS = 3;   // quà thành tựu bản song song: vé Ngọc Trai
export const achById = (id) => ACHS.find((a) => a.id === id) || null;
export const HIDDEN = ACHS.filter((a) => a.hidden).map((a) => a.id);
// huy chương từng bậc
export function medsOf(a) {
  if (a.med && a.med.length === a.at.length) return a.med;
  const n = a.at.length, m = n === 3 ? ["b", "s", "g"] : n === 2 ? ["b", "s"] : ["b"];
  if (a.title) m[n - 1] = "g";
  return m;
}
// món kỷ niệm (bày ở kệ kỷ niệm L.10, hình vẽ sau): theo thành tựu
export const KEEPS = { fwChamp: "fwTrophy", flowers: "goldPot", menu: "coffeeBar", ch6: "lumiFrame" };

// ---------- ván ----------
const int = (v) => (Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : 0);
const COUNTERS = ["posts", "shoot3", "flowers", "love", "perfect", "jobCoins", "double", "sewnWin"];
export const defaultAch = () => ({ v: 1, c: {}, h: [], tried: [], sewn: [], day: 0, drinks: 0, shifts: 0, lose: 0, got: {}, paid: {}, title: "", keep: [] });
export function cleanAch(x) {
  if (!x || typeof x !== "object") return null;
  const a = defaultAch();
  if (x.c && typeof x.c === "object") for (const k of COUNTERS) if (int(x.c[k])) a.c[k] = int(x.c[k]);
  if (Array.isArray(x.h)) a.h = HIDDEN.filter((id) => x.h.includes(id));
  if (Array.isArray(x.tried)) a.tried = CAFE_TRY.filter((id) => x.tried.includes(id));
  if (Array.isArray(x.sewn)) a.sewn = [...new Set(x.sewn.filter((c) => typeof c === "string" && BY_CODE.has(c)))];
  a.day = int(x.day); a.drinks = int(x.drinks); a.shifts = int(x.shifts); a.lose = int(x.lose);
  for (const k of ["got", "paid"]) if (x[k] && typeof x[k] === "object") for (const ac of ACHS) { const n = Math.min(ac.at.length, int(x[k][ac.id])); if (n) a[k][ac.id] = n; }
  for (const ac of ACHS) if ((a.paid[ac.id] || 0) > (a.got[ac.id] || 0)) a.paid[ac.id] = a.got[ac.id] || 0;
  a.title = typeof x.title === "string" && titleOpen(a, x.title) ? x.title : "";
  if (Array.isArray(x.keep)) a.keep = Object.values(KEEPS).filter((k) => x.keep.includes(k));
  return a;
}
// ván cũ chưa có thành tựu: lấy những bộ đếm đọc được từ ván (số bài còn giữ, số buổi chụp đã trọn 3 sao)
export function seedAch(G) {
  const a = defaultAch();
  const posts = int(G.social?.posts?.length), shoot3 = Object.values(G.jobs?.best || {}).filter((b) => b && b.stars >= 3).length;
  if (posts) a.c.posts = posts; if (shoot3) a.c.shoot3 = shoot3;
  return a;
}

// ---------- đo ----------
// G = ảnh chụp ván: { stock (song/nhuom.js), owned (Set hoặc mảng mã), coins, social, duels, fw, jobs, house, home, sew, auction, friends, story, work, capsule, gacha }
export function measure(a, G) {
  const owned = G.owned instanceof Set ? G.owned : new Set(G.owned || []);
  const items = [...owned].map((c) => BY_CODE.get(c)).filter(Boolean);
  const st = { sweet: 0, chic: 0, cool: 0 }; for (const c of items) { const k = mainStyle(c); if (k) st[k]++; }
  const slots = new Set(items.map((c) => c.slot));
  const full = (id) => SET_CODES[id].length > 0 && SET_CODES[id].every((c) => owned.has(c));
  const fr = G.friends || {}, hearts = NPCS.map((n) => heartsOf(fr[n.id]));
  const work = G.work || { jobs: {} }, story = G.story?.g || {};
  return {
    owned: owned.size,
    setsFull: LIMITED_SETS.filter(full).length,
    seasonSets: SEASON_SETS.filter(full).length,
    styleMin: Math.min(st.sweet, st.chic, st.cool),
    slots: USED_SLOTS.filter((k) => slots.has(k)).length,
    super: items.filter((c) => c.rarity === "super").length,
    spins: int(G.capsule?.pulls) + Object.values(G.gacha?.pulls || {}).reduce((s, n) => s + int(n), 0),
    wins: Object.values(G.duels?.wins || {}).reduce((s, n) => s + int(n), 0),
    rivals: ALL_RIVALS.filter((r) => int(G.duels?.wins?.[r.id]) > 0).length,
    fwTitles: int(G.fw?.titles),
    shoot3: int(a.c.shoot3),
    followers: int(G.social?.followers),
    posts: int(a.c.posts),
    sewnWin: int(a.c.sewnWin),
    house: G.house?.bought ? 1 : 0,
    furni: (G.home?.own || []).length,
    flowers: int(a.c.flowers),
    tried: a.tried.length,
    sewn: int(G.sew?.made),
    coins: int(G.coins),
    auctions: (G.auction?.won || []).length,
    maxHearts: Math.max(0, ...hearts),
    fiveHearts: hearts.filter((h) => h >= 5).length,
    love: int(a.c.love),
    gift8: NPCS.some((n) => fr[n.id]?.got8) ? 1 : 0,
    lifeCards: CARDS.filter((c) => story["dt_" + c.id]).length,
    ch6: story.ch6 ? 1 : 0,
    shifts: JOBS.reduce((s, j) => s + statOf(work, j.id).n, 0),
    jobsMax: JOBS.filter((j) => jobLevel(work, j.id).to == null).length,
    perfect: int(a.c.perfect),
    jobCoins: int(a.c.jobCoins),
    double: int(a.c.double),
    par: Object.fromEntries(Object.keys(PARALLEL).map((id) => [id, SET_CODES[id] && parallelDone(G.stock || {}, id, SET_CODES[id]) ? 1 : 0])),
    h: Object.fromEntries(HIDDEN.map((id) => [id, a.h.includes(id) ? 1 : 0])),
  };
}
// bậc đã đạt theo số hiện tại (chưa tính bậc giữ từ trước)
export const tierOf = (ac, v) => ac.at.filter((x) => v >= x).length;

// so số hiện tại với bậc đã ghi: bậc mới đạt → fresh [{ id, tier (1..n), med }]. Bậc đã đạt không bao giờ tụt.
export function reach(a, G) {
  const m = measure(a, G), got = { ...a.got }, fresh = [];
  for (const ac of ACHS) {
    const n = tierOf(ac, ac.v(m)), old = got[ac.id] || 0;
    if (n > old) { got[ac.id] = n; for (let t = old + 1; t <= n; t++) fresh.push({ id: ac.id, tier: t, med: medsOf(ac)[t - 1] }); }
  }
  return { a: fresh.length ? { ...a, got } : a, fresh, m };
}

// ---------- việc vừa làm (qEvent) → bộ đếm ----------
// ctx = { day, min, place, look, catalog (để tra món đang mặc) }. Trả ván mới (không đổi thì trả đúng ván cũ).
const has = (arr, x) => arr.includes(x);
export function note(a, ev, ctx = {}) {
  if (!ev || typeof ev !== "object") return a;
  let b = a;
  const day = int(ctx.day);
  const nb = () => { if (b === a) b = { ...a, c: { ...a.c }, h: [...a.h], tried: [...a.tried], sewn: [...a.sewn] }; return b; };
  const add = (k, n = 1) => { nb().c[k] = int(b.c[k]) + n; };
  const hide = (id) => { if (!has(b.h, id)) nb().h.push(id); };
  const today = () => { if (b.day !== day) { nb(); b.day = day; b.drinks = 0; b.shifts = 0; } };
  switch (ev.type) {
    case "post": add("posts"); break;
    case "shoot": if (int(ev.stars) >= 3) add("shoot3"); break;
    case "pick": add("flowers", Math.max(1, int(ev.n))); break;
    case "gift": case "give": if (ev.npc && ev.item && tasteOf(ev.npc, ev.item) === "love") add("love"); break;
    case "eat": {
      if (has(CAFE_TRY, ev.item) && !has(b.tried, ev.item)) nb().tried.push(ev.item);
      if (ev.item && MENU[ev.item] && !isFood(ev.item)) { today(); nb().drinks = b.drinks + 1; if (b.drinks >= 3) hide("drinks3"); }
      break;
    }
    case "sew": if (ev.code && BY_CODE.has(ev.code) && !has(b.sewn, ev.code)) nb().sewn.push(ev.code); break;
    case "shift": {
      today(); nb().shifts = b.shifts + 1; if (b.shifts >= 2) { if (!int(b.c.double)) add("double"); }
      if (int(ev.pay) > 0) add("jobCoins", int(ev.pay));
      if (has(STAR_JOBS, ev.job) && int(ev.served) > 0 && int(ev.stars) >= 3 * int(ev.served)) add("perfect");
      break;
    }
    case "noshow": hide("overslept"); break;
    case "dye": hide("dye1"); break;
    case "duel": {
      if (ev.win) {
        if (b.lose) nb().lose = 0;
        if (!int(b.c.sewnWin) && onlySewn(b, ctx.look, ctx.catalog)) add("sewnWin");
      } else if (ev.result === "lose" || (ev.result == null && ev.win === false)) { nb().lose = b.lose + 1; if (b.lose >= 3) hide("lose3"); }
      break;
    }
  }
  return look(b, ctx);
}
// nhìn ván lúc này (gọi cả khi đồng hồ chạy): mặc toàn đồ một màu, còn ngoài phố từ 23:30
export function look(a, ctx = {}) {
  let b = a;
  const hide = (id) => { if (!has(b.h, id)) { if (b === a) b = { ...a, h: [...a.h] }; b.h.push(id); } };
  if (ctx.place && OUTSIDE.includes(ctx.place) && (int(ctx.min) % 1440) >= LATE_NIGHT) hide("night");
  return b;
}
// món đang mặc (không tính tóc): [{ code, color }]
export function piecesOf(lk, catalog = ALL_ITEMS) {
  const by = catalog === ALL_ITEMS ? BY_CODE : new Map(catalog.map((c) => [c.code, c])), out = [];
  if (!lk) return out;
  for (const k of Object.keys(lk)) {
    if (k === "hair") continue;
    const v = lk[k]; if (!v || typeof v !== "object" || !v.id) continue;
    const it = by.get(`${k}/${v.id}`); if (!it) continue;
    out.push({ code: it.code, color: (Array.isArray(v.colors) && v.colors[0]) || v.color || (it.colors || [])[0] || null });
  }
  return out;
}
export function onlySewn(a, lk, catalog) {
  const p = piecesOf(lk, catalog);
  return p.length > 0 && p.every((x) => a.sewn.includes(x.code));
}
// họ màu của một mã màu: trắng, đen, xám, đỏ, cam, vàng, xanh lá, xanh dương, tím, hồng
export function colorFamily(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim()); if (!m) return null;
  const n = parseInt(m[1], 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, bl = (n & 255) / 255;
  const mx = Math.max(r, g, bl), mn = Math.min(r, g, bl), l = (mx + mn) / 2, d = mx - mn;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (s < 0.18 || d < 0.08) return l > 0.82 ? "white" : l < 0.22 ? "black" : "gray";
  let h = mx === r ? ((g - bl) / d) % 6 : mx === g ? (bl - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
  if (h < 15 || h >= 345) return l > 0.72 ? "pink" : "red";
  if (h < 42) return l < 0.35 ? "brown" : "orange";
  if (h < 70) return "yellow";
  if (h < 170) return "green";
  if (h < 255) return "blue";
  if (h < 290) return "purple";
  return "pink";
}
export function monoLook(lk, catalog = ALL_ITEMS) {
  const p = piecesOf(lk, catalog);
  if (p.length < MONO_MIN) return false;
  const fam = p.map((x) => colorFamily(x.color));
  return fam.every((f) => f && f === fam[0]);
}

// ---------- nhận thưởng ----------
export const claimable = (a) => ACHS.filter((ac) => (a.got[ac.id] || 0) > (a.paid[ac.id] || 0)).map((ac) => ac.id);
// món hiếm Lina chưa có (không lấy đồ giới hạn, không lấy tóc), cố định theo ngày + thành tựu
function rareFor(owned, day, id) {
  const pool = CATALOG.filter((c) => c.rarity === "rare" && c.slot !== "hair" && !isLimited(c) && !owned.has(c.code));
  if (!pool.length) return null;
  let h = day * 2654435761 >>> 0; for (const ch of id) h = (Math.imul(h ^ ch.charCodeAt(0), 16777619)) >>> 0;
  return pool[h % pool.length].code;
}
// nhận một bậc (bậc thấp nhất chưa nhận). G cần owned, sew, day. Trả { ok, a, coins, fans, med, tier, plan, item, keep, title, sew, owned }
export function claim(a, id, G) {
  const ac = achById(id), got = a.got[id] || 0, paid = a.paid[id] || 0;
  if (!ac || got <= paid) return { ok: false, a };
  const tier = paid + 1, med = medsOf(ac)[tier - 1], last = tier === ac.at.length;
  const out = { ok: true, tier, med, coins: MED[med].coins, fans: MED[med].fans, plan: null, item: null, keep: null, tickets: last && ac.big === "tickets" ? PAR_TICKETS : 0, title: last && ac.title ? ac.title : null };
  const b = { ...a, paid: { ...a.paid, [id]: tier }, keep: [...a.keep] };
  let owned = G.owned instanceof Set ? new Set(G.owned) : new Set(G.owned || []), sew = G.sew;
  if (last && ac.big === "plan" && sew) { const code = winPlan(int(G.day) + ACHS.indexOf(ac), sew, owned, CATALOG); if (code) { out.plan = code; sew = givePlan(sew, code); } else out.coins += MED.g.coins; }
  if (last && ac.big === "item") { const code = rareFor(owned, int(G.day), id); if (code) { out.item = code; owned.add(code); } else out.coins += MED.g.coins; }
  if (last && ac.big === "keep" && KEEPS[id] && !b.keep.includes(KEEPS[id])) { out.keep = KEEPS[id]; b.keep.push(KEEPS[id]); }
  if (out.title && !b.title) b.title = id;   // danh hiệu đầu tiên tự đeo
  return { ...out, a: b, sew, owned };
}
// danh hiệu: mở khi đã nhận bậc cuối của thành tựu có title
export const titleOpen = (a, id) => { const ac = achById(id); return !!ac && !!ac.title && (a.paid[id] || 0) >= ac.at.length; };
export const titles = (a) => ACHS.filter((ac) => titleOpen(a, ac.id)).map((ac) => ({ id: ac.id, name: ac.title }));
export const titleName = (a) => (a && a.title && titleOpen(a, a.title) ? achById(a.title).title : "");
export const wearTitle = (a, id) => (id === "" ? { ...a, title: "" } : titleOpen(a, id) ? { ...a, title: id } : a);

// ---------- bảng cho tab Thành tựu ----------
// [{ g, done, total, rows: [{ id, hidden (đang giấu), tier, n, meds, paid, value, goal, claim }] }]
export function board(a, G) {
  const m = measure(a, G);
  return GROUPS.map((g) => {
    const rows = ACHS.filter((ac) => ac.g === g).map((ac) => {
      const tier = a.got[ac.id] || 0, n = ac.at.length, v = ac.v(m);
      return { id: ac.id, hidden: !!ac.hidden && !tier, tier, n, meds: medsOf(ac), paid: a.paid[ac.id] || 0, value: Math.min(v, ac.at[n - 1]),
        goal: ac.at[Math.min(tier, n - 1)], at: ac.at, title: ac.title || null, big: ac.big || null, claim: tier > (a.paid[ac.id] || 0) };
    });
    return { g, rows, done: rows.filter((r) => r.tier >= r.n).length, total: rows.length };
  });
}
export const achUsed = (a) => !!a;
