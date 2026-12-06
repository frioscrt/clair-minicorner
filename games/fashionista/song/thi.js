// Đợt 2 nhiệm vụ: đấu phối đồ với blogger đối thủ ở Lumi Runway (Maple Lane). Chỉ là dữ liệu và phép tính, không vẽ gì,
// để kiểm bằng máy (song/kiem-gio.mjs).
// Cách chơi (Claude chọn tạm 06/12, chờ Clair chốt): 5 đối thủ đấu lần lượt, mỗi người một style và một đề.
// Lina thay đồ theo đề rồi bước lên sàn diễn. Ba giám khảo Mira, Madame Rose, Kai mỗi người chấm 1–10 cho cả hai:
//   điểm đề (0–4): số món hợp đề / max(số món, 4) × 4 · điểm gu (0–6): số món hợp gu người chấm / max(số món, 4) × 6
//   (món = món đang mặc trừ tóc; mặc ít hơn 4 món thì không đủ điểm tối đa). Mỗi giám khảo ít nhất 1 điểm.
// Tổng của Lina lớn hơn tổng của đối thủ là thắng; bằng nhau là hoà. Điểm đối thủ cố định (tính từ bộ đồ của họ).
// Mỗi ngày trong game đấu được 1 trận. Đối thủ n+1 mở khi đã thắng đối thủ n. Đấu lại người cũ được.
// Thưởng: thắng được xu theo đối thủ; thắng lần đầu một đối thủ tặng 1 món đồ giới hạn chưa có (fantasy, theo mùa, Halloween:
// loại đồ không bán ở tiệm), hết món thì bù xu. Thua hay hoà vẫn được ít xu "tiền xe".
// Ván lưu: duels = { day: ngày đấu gần nhất, wins: { [id]: số trận thắng }, best: { [id]: điểm cao nhất của Lina } }.
import { isLimited } from "./cua-hang.js";
import { npcById } from "./npc.js";

export const JUDGES = ["mira", "rose", "kai"];
export const OPEN_RW = 10 * 60, CLOSE_RW = 20 * 60;
export const isOpenRW = (min) => { const m = ((min % 1440) + 1440) % 1440; return m >= OPEN_RW && m < CLOSE_RW; };
export const LOSE_COINS = 15;
export const PRIZE_FALLBACK = 200;

const BASE = {
  skin: "#ffe1cf", eye: "#4f8fd8", hair: { id: "long", color: "#b9805a" },
  top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: { id: "sneakers" },
  hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null,
};
const L = (o) => ({ ...BASE, ...o });

// 5 đối thủ, mạnh dần. prize: loại đồ giới hạn tặng khi thắng lần đầu.
export const RIVALS = [
  { id: "coco", name: "Coco", style: "cute", theme: "picnic", coins: 80, prize: "seasonal",
    look: L({ skin: "#ffe9dc", eye: "#e0485e", hair: { id: "twintail", color: "#ff9fc0" },
      dress: { id: "babydoll", colors: ["#ffd6e2"] }, socks: { id: "frilled" }, shoes: { id: "slides", colors: ["#ff9fb8"] }, bow: { id: "big", colors: ["#ff7aa0"] } }),
    tag: { en: "Sweet as candy. Has 40k followers.", vi: "Ngọt như kẹo. Có 40 nghìn người theo dõi." } },
  { id: "nina", name: "Nina", style: "boho", theme: "beach", coins: 100, prize: "seasonal",
    look: L({ skin: "#c98d5e", eye: "#3fae86", hair: { id: "long", color: "#e9c27a" },
      top: { id: "offshoulder", colors: ["#fff6ea"] }, skirt: { id: "tieredMidi", colors: ["#f2c6a0"] }, shoes: { id: "espadrilles" },
      hat: { id: "sunhat" }, earrings: { id: "dangle" }, bracelet: { id: "beaded" }, bag: { id: "rattan" } }),
    tag: { en: "Travels the coast with a rattan bag and a ukulele.", vi: "Đi khắp bờ biển với cái túi mây và cây ukulele." } },
  { id: "vivi", name: "Vivi", style: "office", theme: "interview", coins: 120, prize: "fantasy",
    look: L({ skin: "#ffe1cf", eye: "#33416e", hair: { id: "bob", color: "#2c2638" },
      top: { id: "blazer", colors: ["#3d4f86"] }, skirt: { id: "pencil", colors: ["#2b2230"] }, socks: { id: "sheerTights" }, shoes: { id: "ballet", colors: ["#2b2230"] },
      earrings: { id: "pearlStud" }, necklace: { id: "pearl" }, glasses: { id: "halfRim" }, bag: { id: "satchel" } }),
    tag: { en: "Fashion editor. Has a spreadsheet for her outfits.", vi: "Biên tập viên thời trang. Có cả bảng tính cho đồ mặc." } },
  { id: "jade", name: "Jade", style: "y2k", theme: "party", coins: 140, prize: "fantasy",
    look: L({ skin: "#f2c6a0", eye: "#c77dff", hair: { id: "highPony", color: "#2c2638" },
      top: { id: "tube", colors: ["#c77dff"] }, skirt: { id: "asym", colors: ["#2b2230"] }, shoes: { id: "platformBoots", colors: ["#2b2230"] },
      earrings: { id: "gemStud" }, necklace: { id: "chokerCharm" }, clip: { id: "star" }, bracelet: { id: "chainB" } }),
    tag: { en: "Glitter, chains and platform boots. Never sleeps.", vi: "Kim tuyến, dây xích, bốt đế cao. Không bao giờ ngủ." } },
  { id: "bella", name: "Bella", style: "elegant", theme: "wedding", coins: 160, prize: "halloween",
    look: L({ skin: "#fff1e8", eye: "#8a4a7a", hair: { id: "bunLow", color: "#e9c27a" },
      dress: { id: "laceDress", colors: ["#fff6ea"] }, socks: { id: "laceCovers" }, shoes: { id: "ribbonHeels", colors: ["#fff6ea"] },
      hat: { id: "fascinator", colors: ["#ffd6e2"] }, earrings: { id: "drop" }, necklace: { id: "pearl" }, bracelet: { id: "pearlB" }, other: { id: "glovesShort", colors: ["#fff6ea"] } }),
    tag: { en: "Port Lumi's It Girl. Undefeated… so far.", vi: "It Girl của Port Lumi. Chưa thua ai… cho tới giờ." } },
];
export const rivalById = (id) => RIVALS.find((r) => r.id === id) || null;

export const defaultDuels = () => ({ day: 0, wins: {}, best: {} });
export function cleanDuels(d) {
  const out = defaultDuels();
  if (!d || typeof d !== "object") return out;
  out.day = Math.max(0, Math.floor(+d.day || 0));
  for (const r of RIVALS) {
    const w = Math.max(0, Math.floor(+(d.wins && d.wins[r.id]) || 0)); if (w) out.wins[r.id] = w;
    const b = Math.max(0, Math.min(30, Math.floor(+(d.best && d.best[r.id]) || 0))); if (b) out.best[r.id] = b;
  }
  return out;
}
export function unlockedRivals(duels) {
  let n = 1;
  while (n < RIVALS.length && duels.wins[RIVALS[n - 1].id]) n++;
  return n;
}
export const isRivalOpen = (duels, id) => { const i = RIVALS.findIndex((r) => r.id === id); return i >= 0 && i < unlockedRivals(duels); };
export const duelToday = (duels, t) => duels.day === t.day;
// đối thủ mời trước: người mới nhất chưa thắng; thắng hết thì null
export const nextRival = (duels) => RIVALS.find((r) => !duels.wins[r.id]) || null;
export const beaten = (duels) => RIVALS.filter((r) => duels.wins[r.id]).length;

function piecesOf(look, catalog) {
  const out = [];
  for (const k in look) {
    if (k === "hair" || !look[k] || typeof look[k] !== "object" || !look[k].id) continue;
    const it = catalog.find((c) => c.slot === k && c.id === look[k].id);
    if (it) out.push(it);
  }
  return out;
}
// chấm một bộ đồ theo đề: { n, hits (số món hợp đề), judges: [{ id, theme, taste, score }], total }
export function judgeLook(look, theme, catalog) {
  const ps = piecesOf(look, catalog), n = ps.length, base = Math.max(n, 4);
  const h = ps.filter((p) => p.themes.includes(theme)).length, themePts = Math.round((4 * h) / base);
  const judges = JUDGES.map((id) => {
    const likes = npcById(id).likes, k = ps.filter((p) => p.styles.some((s) => likes.includes(s))).length;
    const taste = Math.round((6 * k) / base);
    return { id, theme: themePts, taste, score: Math.max(1, themePts + taste) };
  });
  return { n, hits: h, judges, total: judges.reduce((a, j) => a + j.score, 0) };
}
export const rivalScore = (rival, catalog) => judgeLook(rival.look, rival.theme, catalog);

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// món giới hạn tặng khi thắng lần đầu: đúng loại của đối thủ trước, hết thì loại giới hạn bất kỳ; cố định theo ngày + đối thủ
const kindOf = (c, k) => k === "halloween" ? (c.themes || []).includes("halloween") : (c.styles || []).includes(k);
export function prizeFor(rival, day, owned, catalog) {
  const all = catalog.filter((c) => isLimited(c) && c.slot !== "hair" && !owned.has(c.code));
  if (!all.length) return null;
  const mine = all.filter((c) => kindOf(c, rival.prize)), from = mine.length ? mine : all;
  const r = rng(day * 7919 + RIVALS.indexOf(rival) * 104729 + 31);
  return from[Math.floor(r() * from.length)].code;
}

// đấu xong: { ok, why?, duels, me (bảng điểm Lina), them (bảng điểm đối thủ), result: "win"|"draw"|"lose", coins, earned, prize, bonus, owned, first }
// why: "today" (hôm nay đã đấu) | "locked" | "gone" | "closed" (Lumi Runway đóng cửa)
export function finishDuel(duels, id, t, look, catalog, coins, owned) {
  const rival = rivalById(id);
  const base = { duels, me: null, them: null, result: null, coins, earned: 0, prize: null, bonus: 0, owned, first: false };
  if (!rival) return { ok: false, why: "gone", ...base };
  if (duelToday(duels, t)) return { ok: false, why: "today", ...base };
  if (!isRivalOpen(duels, id)) return { ok: false, why: "locked", ...base };
  if (!isOpenRW(t.min)) return { ok: false, why: "closed", ...base };
  const me = judgeLook(look, rival.theme, catalog), them = rivalScore(rival, catalog);
  const result = me.total > them.total ? "win" : me.total === them.total ? "draw" : "lose";
  const first = result === "win" && !duels.wins[id];
  const wins = { ...duels.wins }, best = { ...duels.best };
  if (result === "win") wins[id] = (wins[id] || 0) + 1;
  if (me.total > (best[id] || 0)) best[id] = me.total;
  let earned = result === "win" ? rival.coins : LOSE_COINS, prize = null, bonus = 0, o = owned;
  if (first) {
    prize = prizeFor(rival, t.day, owned, catalog);
    if (prize) { o = new Set(owned); o.add(prize); } else bonus = PRIZE_FALLBACK;
  }
  return { ok: true, duels: { day: t.day, wins, best }, me, them, result, coins: coins + earned + bonus, earned, prize, bonus, owned: o, first };
}

// lời thoại hai thứ tiếng
export const DUEL_LINES = {
  coco: {
    hi: { en: "Hiii! A picnic battle? I was BORN for this!", vi: "Chào nhaaa! Đấu đồ dã ngoại hả? Tớ sinh ra để làm việc này đó!" },
    win: { en: "Waaah, you beat me! Okay, okay… you're really cute.", vi: "Huhu, cậu thắng rồi! Thôi được… cậu dễ thương thật." },
    lose: { en: "Hehe, sweetness wins again! Try again tomorrow?", vi: "Hihi, ngọt ngào lại thắng! Mai đấu nữa nha?" },
  },
  jade: {
    hi: { en: "Party theme? Hope you brought some sparkle, newbie.", vi: "Đề đi tiệc hả? Mong là cậu có mang kim tuyến theo, lính mới." },
    win: { en: "No way. Okay, that look was a total vibe.", vi: "Không thể nào. Thôi được, bộ đó chất thật." },
    lose: { en: "The disco ball has spoken! Better luck next time.", vi: "Quả cầu disco đã phán rồi! Lần sau may mắn hơn nha." },
  },
  nina: {
    hi: { en: "Beach day! Let the sea breeze pick the winner.", vi: "Ngày đi biển! Để gió biển chọn người thắng nhé." },
    win: { en: "You flow like the tide, Lina. Well played.", vi: "Cậu nhẹ nhàng như sóng vậy, Lina. Chơi đẹp lắm." },
    lose: { en: "The ocean chose me today. Come back with the tide!", vi: "Hôm nay biển chọn tớ rồi. Mai nước lên lại tới nhé!" },
  },
  vivi: {
    hi: { en: "Interview looks. I've prepared a checklist. Have you?", vi: "Đề đi phỏng vấn. Tớ có sẵn danh sách kiểm rồi. Cậu thì sao?" },
    win: { en: "…Impressive. I'm adding you to my 'ones to watch' list.", vi: "…Ấn tượng đó. Tớ ghi cậu vào danh sách 'đáng để ý' rồi." },
    lose: { en: "Neat, tidy, on time. That's how you win. See you.", vi: "Gọn, chỉn chu, đúng giờ. Thắng là vậy đó. Hẹn gặp lại." },
  },
  bella: {
    hi: { en: "So you're the girl everyone's talking about. Let's see.", vi: "Vậy ra cậu là cô gái cả phố đang bàn tán. Để xem nào." },
    win: { en: "…You beat me. Port Lumi has a new It Girl. Congratulations.", vi: "…Cậu thắng tớ rồi. Port Lumi có It Girl mới. Chúc mừng cậu." },
    lose: { en: "Elegance takes years, darling. Come back when you're ready.", vi: "Thanh lịch cần nhiều năm đấy, cưng. Khi nào sẵn sàng thì quay lại." },
  },
};
// giám khảo nhận xét theo điểm: hi (≥8), mid (5–7), lo (≤4)
export const JUDGE_LINES = {
  mira: { hi: { en: "So cute I could cry!", vi: "Dễ thương muốn khóc luôn!" }, mid: { en: "Cute! A bit more sweetness?", vi: "Xinh! Ngọt thêm chút nữa?" }, lo: { en: "Hmm, not really my cup of tea.", vi: "Hừm, không hẳn gu tớ." } },
  rose: { hi: { en: "Magnifique. Truly.", vi: "Magnifique. Thật đấy." }, mid: { en: "Promising, darling.", vi: "Có triển vọng đó, cưng." }, lo: { en: "Where is the elegance?", vi: "Thanh lịch đâu rồi?" } },
  kai: { hi: { en: "That's a cover shot.", vi: "Tấm này lên bìa được." }, mid: { en: "Nice. Could be bolder.", vi: "Được. Chơi mạnh tay hơn nữa." }, lo: { en: "Not feeling it.", vi: "Chưa thấy cháy." } },
};
export const judgeLine = (id, score) => JUDGE_LINES[id][score >= 8 ? "hi" : score >= 5 ? "mid" : "lo"];
