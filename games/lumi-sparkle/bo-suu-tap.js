// Lumi Sparkle: trend của ngày, quiz gom bộ sưu tập, tiền, cấp.
// Không vẽ gì, không đụng trang web: chạy được trong node (máy kiểm kiem.mjs) và để Fashionista import sau này
// (việc làm thêm ở tiệm giày của Lina). Đồ lấy từ kho Fashionista, chỉ đọc.
import { CATALOG } from "../fashionista/kho.js";

// ---------- ngẫu nhiên có hạt giống: cùng một ngày luôn ra cùng trend, cùng câu hỏi ----------
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pickOne = (r, a) => a[Math.floor(r() * a.length)];
export function shuffle(r, a) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// ---------- hàng trong tiệm: giày, tất, trang sức, túi, đồ cài đầu, kính ----------
// mỗi "ô" của bộ sưu tập là một câu hỏi; ô gom nhiều ô đồ của Fashionista (vd trang sức = khuyên tai + dây chuyền + vòng)
export const CATS = [
  { k: "shoes", slots: ["shoes"], emoji: "👟" },
  { k: "socks", slots: ["socks"], emoji: "🧦" },
  { k: "jewel", slots: ["earrings", "necklace", "bracelet"], emoji: "💍" },
  { k: "bag", slots: ["bag"], emoji: "👜" },
  { k: "head", slots: ["hat", "clip", "headband", "bow"], emoji: "🎀" },
  { k: "glasses", slots: ["glasses"], emoji: "🕶️" },
];
export const CAT = Object.fromEntries(CATS.map((c) => [c.k, c]));
// bỏ đồ fantasy / theo mùa / lễ hội: trong tiệm chỉ bán đồ đi chơi thường ngày
const OK = (it) => !it.styles.some((s) => s === "fantasy" || s === "seasonal") &&
  !it.themes.some((t) => ["halloween", "holiday", "wedding"].includes(t));
const BY_CODE = new Map(CATALOG.map((it) => [it.code, it]));
export const itemOf = (code) => BY_CODE.get(code) || null;
// hàng của tiệm theo cấp: cấp 1 chỉ đồ thường, từ cấp 2 có đồ hiếm, cấp 5 có đồ rất hiếm
export function stockFor(rarities = ["common"]) {
  const out = {};
  for (const c of CATS) out[c.k] = CATALOG.filter((it) => c.slots.includes(it.slot) && OK(it) && rarities.includes(it.rarity));
  return out;
}

// ---------- trend ----------
// trend là một nhãn: style (Boho, Y2K…) hoặc dịp (Đi biển, Hẹn hò…). Từ cấp 3 một bộ sưu tập mang hai nhãn cùng lúc.
export const TREND_STYLES = ["casual", "cute", "office", "sporty", "vintage", "boho", "street", "y2k", "elegant"];
export const TREND_THEMES = ["date", "beach", "party", "school", "picnic", "concert", "travel", "interview", "sports"];
export const EMOJI = { casual: "👕", cute: "🎀", office: "👔", sporty: "👟", vintage: "🎞️", boho: "🌻", street: "🧢", y2k: "💿", elegant: "💎",
  date: "💕", beach: "🏖️", party: "🎉", school: "🎒", picnic: "🧺", concert: "🎤", travel: "✈️", interview: "💼", sports: "⚽" };
const has = (it, tag) => it.styles.includes(tag) || it.themes.includes(tag);
// món hợp trend: mang đủ mọi nhãn của trend
export const fits = (it, tags) => tags.every((t) => has(it, t));
export const QUESTIONS = 4;         // mỗi bộ sưu tập 4 câu (4 ô)
export const OPTIONS = 4;           // mỗi câu bày 4 món
export const PASS = 3;              // đúng từ 3/4 câu là bộ đạt (Clair chốt 2A, chờ xác nhận)

// các ô làm được câu hỏi cho trend này: có ít nhất 1 món hợp và đủ món không hợp để làm món nhử
function catsFor(tags, st) {
  return CATS.filter((c) => st[c.k].filter((it) => fits(it, tags)).length >= 1 && st[c.k].filter((it) => !fits(it, tags)).length >= OPTIONS - 1);
}
// trend dùng được khi có đủ 4 ô làm câu hỏi, và đủ món hợp để bày lên bàn lật hình
export const usable = (tags, st, pairs = 6) =>
  catsFor(tags, st).length >= QUESTIONS && CATS.reduce((n, c) => n + st[c.k].filter((it) => fits(it, tags)).length, 0) >= pairs;

// món nhử: không hợp trend. Cấp thấp nhử "xa" (không chung style, dịp nào với món đúng) cho dễ nhận ra;
// trend hai nhãn thì nhử "gần" (hợp một nhãn, thiếu nhãn kia) cho khó hơn.
function decoys(r, cat, tags, answer, st, n) {
  const wrong = st[cat].filter((it) => !fits(it, tags));
  const shares = (it) => it.styles.some((s) => answer.styles.includes(s)) || it.themes.some((t) => answer.themes.includes(t));
  let pool;
  if (tags.length > 1) {
    const near = wrong.filter((it) => tags.some((t) => has(it, t)));
    pool = near.length >= n ? near : wrong;
  } else {
    const far = wrong.filter((it) => !shares(it) && !has(it, tags[0]));
    pool = far.length >= n ? far : wrong;
  }
  return shuffle(r, pool).slice(0, n);
}

// một bộ sưu tập: 4 câu, mỗi câu một ô (giày luôn có nếu được), 4 món, 1 món đúng
export function makeCollection(tags, st, r) {
  const cs = catsFor(tags, st).map((c) => c.k);
  const rest = shuffle(r, cs.filter((k) => k !== "shoes"));
  const picked = (cs.includes("shoes") ? ["shoes", ...rest] : rest).slice(0, QUESTIONS);
  // xếp lại theo thứ tự cố định trong CATS cho dễ theo dõi (giày → tất → trang sức → …)
  picked.sort((a, b) => CATS.findIndex((c) => c.k === a) - CATS.findIndex((c) => c.k === b));
  const used = new Set();
  const qs = picked.map((cat) => {
    const right = shuffle(r, st[cat].filter((it) => fits(it, tags) && !used.has(it.code)));
    const answer = right[0];
    used.add(answer.code);
    const opts = shuffle(r, [answer, ...decoys(r, cat, tags, answer, st, OPTIONS - 1)]);
    return { cat, options: opts.map((it) => it.code), answer: answer.code };
  });
  return { tags, questions: qs };
}

// ---------- một ngày: bảng trend 3 nhãn, mỗi nhãn một bộ sưu tập ----------
export const COLLECTIONS = 3;
// cặp nhãn gần như trùng nghĩa, ghép lại thành trend hai nhãn thì vô nghĩa
const SAME = new Set([["sporty", "sports"], ["interview", "office"]].map((p) => p.sort().join("+")));
export function dayPlan(day, lv) {
  const L = typeof lv === "number" ? levelInfo(lv) : lv;
  const st = stockFor(L.rarities), r = rng(day * 7919 + 13);
  const singles = [...TREND_STYLES, ...TREND_THEMES].filter((t) => usable([t], st, L.pairs));
  // nhãn trên bảng: 3 nhãn khác nhau, cố cho có cả style lẫn dịp
  let board = [];
  for (let k = 0; k < 20 && board.length < COLLECTIONS; k++) {
    const t = pickOne(r, singles);
    if (board.includes(t)) continue;
    const nS = board.filter((x) => TREND_STYLES.includes(x)).length, isS = TREND_STYLES.includes(t);
    if (board.length === 2 && (isS ? nS === 2 : nS === 0)) continue;
    board.push(t);
  }
  for (const t of singles) if (board.length < COLLECTIONS && !board.includes(t)) board.push(t);
  const cols = board.map((t) => {
    let tags = [t];
    if (L.two) {
      // thêm nhãn thứ hai khác loại (style + dịp) sao cho vẫn làm được bộ
      const other = (TREND_STYLES.includes(t) ? TREND_THEMES : TREND_STYLES).filter((x) => !SAME.has([t, x].sort().join("+")) && usable([t, x], st, L.pairs));
      if (other.length) tags = [t, pickOne(r, other)];
    }
    return makeCollection(tags, st, r);
  });
  return { day, board, collections: cols, seed: Math.floor(r() * 1e9) };
}

// chấm một bộ: answers = mã món Lina chọn ở từng câu
export function grade(col, answers) {
  const right = col.questions.filter((q, i) => answers[i] === q.answer).length;
  return { right, of: col.questions.length, pass: right >= PASS };
}

// ---------- tiền (Clair: không đạt bộ nào thì chỉ 50 xu tiền công, không hoa hồng) ----------
export const WAGE = 50;             // tiền công ngày nào cũng có
export const PER_AD = 50;           // hoa hồng mỗi màn quảng cáo làm xong (chờ Clair chốt 4A)
export const ALL_BONUS = 30;        // xong cả 3 màn thưởng thêm
// chế độ ca bên Fashionista (3.3c): lương ca do Fashionista trả theo cấp việc; game nhỏ chỉ tính thưởng mỗi màn quảng cáo (tớ đặt tạm)
export const SHIFT_PER_AD = 20, SHIFT_ALL = 10;
export const shiftBonus = (ads) => ads * SHIFT_PER_AD + (ads >= COLLECTIONS ? SHIFT_ALL : 0);
export function payFor(adsDone, adsTotal = COLLECTIONS) {
  const commission = adsDone * PER_AD, bonus = adsDone >= adsTotal && adsTotal === COLLECTIONS ? ALL_BONUS : 0;
  return { wage: WAGE, commission, bonus, total: WAGE + commission + bonus };
}

// ---------- cấp: theo tổng màn quảng cáo đã xong (mốc tạm, Clair chỉnh) ----------
// pairs: số cặp thẻ khi lật hình; miss: số lần lật sai được phép (máy mô phỏng: người nhớ được 60% thẻ đã thấy
// sai trung vị 5 lần với 6 cặp, 7 với 8 cặp, 8 với 10 cặp, nên mốc dưới đây còn dễ, cố ý cho game nhẹ nhàng); two: trend hai nhãn; rarities: hàng trong tiệm
export const LEVELS = [
  { xp: 0, pairs: 6, miss: 10, two: false, rarities: ["common"] },
  { xp: 6, pairs: 6, miss: 9, two: false, rarities: ["common", "rare"] },
  { xp: 15, pairs: 8, miss: 11, two: true, rarities: ["common", "rare"] },
  { xp: 30, pairs: 8, miss: 9, two: true, rarities: ["common", "rare"] },
  { xp: 50, pairs: 10, miss: 12, two: true, rarities: ["common", "rare", "super"] },
];
export function levelInfo(level) { const i = Math.max(1, Math.min(LEVELS.length, level)) - 1; return { level: i + 1, ...LEVELS[i] }; }
export function levelOf(xp) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].xp) i++;
  const next = LEVELS[i + 1] || null;
  return { ...levelInfo(i + 1), from: LEVELS[i].xp, to: next ? next.xp : null };
}
