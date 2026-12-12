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
// Ván lưu: duels = { day: ngày đấu gần nhất, wins: { [id]: số trận thắng }, best: { [id]: điểm cao nhất của Lina },
//   lv: { [id]: cấp cao nhất của đối thủ đã thắng } (thêm ở 3.2) }.
// Phiên 3.2 (Clair chốt 06/12): thêm Sức hút (chỉ số `stat` trận đòi) và đối thủ lên cấp theo ngày (rivalLevel, rivalLook).
import { isLimited } from "./cua-hang.js";
import { wornAs } from "./nhuom.js";   // PR 2 nhuộm: món nhuộm tính chỉ số theo màu
import { npcById } from "./npc.js";

export const JUDGES = ["mira", "rose", "kai"];
export const OPEN_RW = 9 * 60, CLOSE_RW = 20 * 60;   // 07/12 Chapter 1: mở 9:00 (trước 10:00), số tạm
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
  { id: "coco", pts: 20, stat: "sweet", name: "Coco", style: "cute", theme: "picnic", coins: 80, prize: "seasonal",
    look: L({ tall: "lo", skin: "#ffe9dc", eye: "#e0485e", hair: { id: "twintail", color: "#ff9fc0" },
      dress: { id: "babydoll", colors: ["#ffd6e2"] }, socks: { id: "frilled" }, shoes: { id: "slides", colors: ["#ff9fb8"] }, bow: { id: "big", colors: ["#ff7aa0"] } }),
    tag: { en: "Sweet as candy. Has 40k followers.", vi: "Ngọt như kẹo. Có 40 nghìn người theo dõi." } },
  { id: "nina", pts: 26, stat: "sweet", name: "Nina", style: "boho", theme: "beach", coins: 100, prize: "seasonal",
    look: L({ skin: "#c98d5e", eye: "#3fae86", hair: { id: "long", color: "#e9c27a" },
      top: { id: "offshoulder", colors: ["#fff6ea"] }, skirt: { id: "tieredMidi", colors: ["#f2c6a0"] }, shoes: { id: "espadrilles" },
      hat: { id: "sunhat" }, earrings: { id: "dangle" }, bracelet: { id: "beaded" }, bag: { id: "rattan" } }),
    tag: { en: "Travels the coast with a rattan bag and a ukulele.", vi: "Đi khắp bờ biển với cái túi mây và cây ukulele." } },
  { id: "vivi", pts: 30, stat: "chic", name: "Vivi", style: "office", theme: "interview", coins: 120, prize: "fantasy",
    look: L({ tall: "hi", skin: "#ffe1cf", eye: "#33416e", hair: { id: "bob", color: "#2c2638" },
      top: { id: "blazer", colors: ["#3d4f86"] }, skirt: { id: "pencil", colors: ["#2b2230"] }, socks: { id: "sheerTights" }, shoes: { id: "ballet", colors: ["#2b2230"] },
      earrings: { id: "pearlStud" }, necklace: { id: "pearl" }, glasses: { id: "halfRim" }, bag: { id: "satchel" } }),
    tag: { en: "Fashion editor. Has a spreadsheet for her outfits.", vi: "Biên tập viên thời trang. Có cả bảng tính cho đồ mặc." } },
  { id: "jade", pts: 34, stat: "cool", name: "Jade", style: "y2k", theme: "party", coins: 140, prize: "fantasy",
    look: L({ skin: "#f2c6a0", eye: "#c77dff", hair: { id: "highPony", color: "#2c2638" },
      top: { id: "tube", colors: ["#c77dff"] }, skirt: { id: "asym", colors: ["#2b2230"] }, shoes: { id: "platformBoots", colors: ["#2b2230"] },
      earrings: { id: "gemStud" }, necklace: { id: "chokerCharm" }, clip: { id: "star" }, bracelet: { id: "chainB" } }),
    tag: { en: "Glitter, chains and platform boots. Never sleeps.", vi: "Kim tuyến, dây xích, bốt đế cao. Không bao giờ ngủ." } },
  { id: "bella", pts: 38, stat: "chic", name: "Bella", style: "elegant", theme: "wedding", coins: 160, prize: "halloween",
    look: L({ tall: "hi", skin: "#fff1e8", eye: "#8a4a7a", hair: { id: "bunLow", color: "#e9c27a" },
      dress: { id: "laceDress", colors: ["#fff6ea"] }, socks: { id: "laceCovers" }, shoes: { id: "ribbonHeels", colors: ["#fff6ea"] },
      hat: { id: "fascinator", colors: ["#ffd6e2"] }, earrings: { id: "drop" }, necklace: { id: "pearl" }, bracelet: { id: "pearlB" }, other: { id: "glovesShort", colors: ["#fff6ea"] } }),
    tag: { en: "Port Lumi's It Girl. Undefeated… so far.", vi: "It Girl của Port Lumi. Chưa thua ai… cho tới giờ." } },
];
// Đối thủ khu (phiên 3.4b, Clair chốt 06/12): mỗi khu một người, mở theo cấp Lina (`lv`), không cần thắng ai trước;
// không nằm trong chuỗi 5 người trên. Áp phích ở hàng thứ hai trong sảnh. Fashion Week (3.8) chỉ đấu 5 người mạnh nhất.
// Nối thêm vào cuối (ALL_RIVALS) để hạt giống quà/bản vẽ của 5 người cũ không đổi.
export const ZONE_RIVALS = [
  { id: "margaret", pts: 28, zone: "vmarket", lv: 2, stat: "chic", name: "Margaret", style: "vintage", theme: "date", coins: 110, prize: "seasonal", fans: 150,
    look: L({ skin: "#f6d2bd", eye: "#7a4a2e", hair: { id: "flip", color: "#a0482e" },
      top: { id: "ruffle", colors: ["#fff3e0"] }, skirt: { id: "highwaist", colors: ["#7a2e3a"] }, shoes: { id: "mjHeels", colors: ["#5a2a2a"] },
      hat: { id: "beret", colors: ["#7a2e3a"] }, earrings: { id: "pearlStud" } }),
    tag: { en: "Vintage Market's queen of tea dates. Owns 40 berets.", vi: "Nữ hoàng hẹn hò uống trà của Vintage Market. Có 40 cái mũ nồi." } },
  // phiên 3.5b: đối thủ khu Boho Beach (tên Claude đặt tạm, chờ Clair). Khác Nina (boho đi biển, Sweet): boho lễ hội, đề Concert, đòi Cool.
  { id: "sienna", pts: 32, zone: "bbeach", lv: 3, stat: "cool", name: "Sienna", style: "boho", theme: "concert", coins: 130, prize: "fantasy", fans: 200,
    look: L({ skin: "#d9a074", eye: "#5a8a3a", hair: { id: "shaggyMed", color: "#6a3a22" },
      top: { id: "crop", colors: ["#f4e2c6"] }, bottom: { id: "patchwork" }, shoes: { id: "western", colors: ["#8a5a32"] },
      hat: { id: "headchain" }, earrings: { id: "hoop" }, necklace: { id: "layered" }, bracelet: { id: "stacked" }, glasses: { id: "sunRound" } }),
    tag: { en: "Boho Beach's festival girl. Follows the music up and down the coast.", vi: "Cô nàng lễ hội của Boho Beach. Nhạc ở đâu trên bờ biển là có mặt ở đó." } },
  // phiên 3.6b: đối thủ khu Glass Office (tên Claude đặt tạm, chờ Clair). Khác Vivi (office, phỏng vấn, Chic): street sang trọng
  // của dân start-up hay bay công tác, đề Du lịch (chưa đối thủ nào ra đề này), đòi Cool.
  { id: "celeste", pts: 36, zone: "goffice", lv: 4, stat: "cool", name: "Shika", style: "street", theme: "travel", coins: 150, prize: "halloween", fans: 250,
    look: L({ tall: "hi", skin: "#f3d2b8", eye: "#3a3a5a", hair: { id: "sideBob", color: "#2c2638" },
      top: { id: "bomber", colors: ["#2b2230"] }, skirt: { id: "utilitySkirt", colors: ["#c8c8d8"] }, shoes: { id: "biker", colors: ["#2b2230"] },
      earrings: { id: "climber" }, bracelet: { id: "leather" }, glasses: { id: "sunClassic" }, bag: { id: "sling" } }),
    tag: { en: "Glass Office start-up founder. Three cities a week, one carry-on.", vi: "Sáng lập start-up ở Glass Office. Một tuần ba thành phố, một vali xách tay." } },
  // phiên 3.7b: đối thủ khu Neon Y2K (tên Claude đặt tạm, chờ Clair). Khác Jade (y2k tiệc, Cool): nữ hoàng trượt patin disco,
  // đồ thể thao Y2K, đề Ngày hội thể thao (chưa đối thủ nào ra đề này), đòi Sweet.
  { id: "nova", pts: 30, zone: "neon", lv: 5, stat: "sweet", name: "Nova", style: "sporty", theme: "sports", coins: 170, prize: "seasonal", fans: 300,
    look: L({ skin: "#e8b896", eye: "#d85a9a", hair: { id: "twintail", color: "#ff9fc6" },
      top: { id: "trackjacket", colors: ["#ff6fae", "#fdfdff"] }, bottom: { id: "trackShorts", colors: ["#c9b6ff", "#fdfdff"] }, socks: { id: "knee", colors: ["#fdfdff"] }, shoes: { id: "platformSneakers" },
      earrings: { id: "starE" }, headband: { id: "knotted", colors: ["#7fe8ff"] }, bag: { id: "miniBackpack" } }),
    tag: { en: "Neon Y2K's roller-disco queen. Skates to every party.", vi: "Nữ hoàng patin disco của Neon Y2K. Đi tiệc nào cũng trượt patin tới." } },
];
export const ZONE_SLOTS = 4;   // hàng áp phích thứ hai: Vintage, Boho, Glass Office, Neon (khu chưa làm thì để trống)
export const ALL_RIVALS = [...RIVALS, ...ZONE_RIVALS];
export const rivalById = (id) => ALL_RIVALS.find((r) => r.id === id) || null;

export const defaultDuels = () => ({ day: 0, n: 0, wins: {}, best: {}, lv: {} });
// 12/12 (Clair): mỗi ngày đấu tối đa DUELS_DAY trận (trước là 1). n = số trận đã đấu trong ngày `day`.
export const DUELS_DAY = 3;
// Clair 12/12: trận 2, 3 trong ngày chỉ được nửa thưởng (xu, follower). Quà thắng lần đầu và bản vẽ giữ nguyên.
export const HALF_AFTER = 1;
export function cleanDuels(d) {
  const out = defaultDuels();
  if (!d || typeof d !== "object") return out;
  out.day = Math.max(0, Math.floor(+d.day || 0));
  out.n = out.day ? Math.max(1, Math.min(DUELS_DAY, Math.floor(+d.n || 1))) : 0;   // ván cũ chưa có n: ngày đã đấu tính 1 trận
  for (const r of ALL_RIVALS) {
    const w = Math.max(0, Math.floor(+(d.wins && d.wins[r.id]) || 0)); if (w) out.wins[r.id] = w;
    const b = Math.max(0, Math.min(99, Math.floor(+(d.best && d.best[r.id]) || 0))); if (b) out.best[r.id] = b;
    // lv: cấp cao nhất của đối thủ mà Lina đã thắng (ván trước 3.2 chưa có: ai đã thắng thì tính cấp 1)
    const l = Math.max(0, Math.min(RIVAL_MAX, Math.floor(+(d.lv && d.lv[r.id]) || (w ? 1 : 0)))); if (l) out.lv[r.id] = l;
  }
  return out;
}
export function unlockedRivals(duels) {
  let n = 1;
  while (n < RIVALS.length && duels.wins[RIVALS[n - 1].id]) n++;
  return n;
}
// đối thủ khu mở khi Lina tới cấp của khu; 5 người chính mở nối tiếp
export const zoneRivalOpen = (r, linaLv = 1) => !!r && !!r.zone && linaLv >= r.lv;
export const isRivalOpen = (duels, id, linaLv = 1) => {
  const z = ZONE_RIVALS.find((r) => r.id === id); if (z) return zoneRivalOpen(z, linaLv);
  const i = RIVALS.findIndex((r) => r.id === id); return i >= 0 && i < unlockedRivals(duels);
};
// đối thủ đang mở, theo thứ tự hiện trong bảng chọn: 5 người chính (đã mở) rồi đối thủ khu (đã tới cấp)
export const openRivals = (duels, linaLv = 1) => ALL_RIVALS.filter((r) => isRivalOpen(duels, r.id, linaLv));
export const duelsUsed = (duels, t) => duels.day === t.day ? (duels.n || 1) : 0;   // số trận đã đấu hôm nay
export const duelsLeft = (duels, t) => Math.max(0, DUELS_DAY - duelsUsed(duels, t));
export const duelToday = (duels, t) => duelsLeft(duels, t) <= 0;   // hôm nay hết lượt đấu
// đối thủ mời trước: người mới nhất chưa thắng; thắng hết thì null
export const nextRival = (duels) => RIVALS.find((r) => !duels.wins[r.id]) || null;
export const beaten = (duels) => RIVALS.filter((r) => duels.wins[r.id]).length;

function piecesOf(look, catalog, withHair = false) {
  const out = [];
  for (const k in look) {
    if ((k === "hair" && !withHair) || !look[k] || typeof look[k] !== "object" || !look[k].id) continue;
    const it = catalog.find((c) => c.slot === k && c.id === look[k].id);
    if (it) out.push(wornAs(it, look[k]));
  }
  return out;
}
// Cách chấm mới (Clair chốt 07/12): chỉ tính HỢP ĐỀ + CHỈ SỐ trận đòi. Ba giám khảo Mira, Rose, Kai chỉ để trang trí và nhận xét
// vài câu theo gu, không cho điểm. Mọi món đang mặc đều tính, cả tóc; mặc thêm món không bao giờ bị trừ điểm.
//   Hợp đề: mỗi món hợp đề THEME_PT điểm, tính tối đa THEME_CAP món.
//   Chỉ số: cộng điểm chỉ số trận đòi (Sweet/Chic/Cool) của mọi món.
// Trả về { n, hits (số món hợp đề), theme (điểm hợp đề), charm (điểm chỉ số), stat, total, judge (giám khảo nhận xét), likes }.
// (tên `charm` giữ cho khớp ván lưu/giao diện cũ; trên màn hình gọi là điểm chỉ số)
export const THEME_PT = 4, THEME_CAP = 6;
export const CHARM_DIV = 1;
export const charmOf = (ps, stat) => stat ? ps.reduce((a, p) => a + ((p.stats && p.stats[stat]) || 0), 0) : 0;
// giám khảo nhận xét: người có nhiều món hợp gu nhất (bằng nhau thì theo thứ tự Mira, Rose, Kai); likes = số món hợp gu người đó
export function judgeOf(ps) {
  let best = null;
  for (const id of JUDGES) {
    const likes = npcById(id).likes, k = ps.filter((p) => p.styles.some((s) => likes.includes(s))).length;
    if (!best || k > best.likes) best = { id, likes: k };
  }
  return best;
}
export function judgeLook(look, theme, catalog, stat = null) {
  const ps = piecesOf(look, catalog, true), n = ps.filter((p) => p.slot !== "hair").length;
  const h = ps.filter((p) => p.themes.includes(theme)).length, themePts = THEME_PT * Math.min(THEME_CAP, h);
  const charm = charmOf(ps, stat), j = judgeOf(ps);
  return { n, hits: h, theme: themePts, charm, stat, total: themePts + charm, judge: j.id, likes: j.likes };
}
// Điểm đối thủ (Clair chốt 07/12): mỗi người một mức điểm cố định `pts` (ghi trên áp phích), mỗi cấp cộng LV_PTS.
// Bộ đồ đối thủ chỉ để nhìn (lên cấp thì đổi đồ đẹp hơn), không dùng để tính điểm. Số là tạm, chờ Clair.
export const LV_PTS = 3;
export const rivalPts = (rival, lv = 1) => rival.pts + LV_PTS * (Math.max(1, Math.min(RIVAL_MAX, lv | 0)) - 1);
export const rivalScore = (rival, catalog, lv = 1) => ({ total: rivalPts(rival, lv), lv: Math.max(1, Math.min(RIVAL_MAX, lv | 0)) });
// điểm bộ đồ đối thủ theo cách chấm (chỉ để chọn đồ khi lên cấp)
const lookScore = (rival, lv, catalog) => judgeLook(rivalLook(rival, lv, catalog), rival.theme, catalog, rival.stat);
export { lookScore };

// ---------- đối thủ lên cấp (phiên 3.2) ----------
// Cứ 7 ngày trong game đối thủ lên 1 cấp (ngày 1–7 cấp 1, 8–14 cấp 2…), không vượt cấp Lina + 1, tối đa 6.
export const RIVAL_DAYS = 7, RIVAL_MAX = 6;
export const rivalLevel = (day, linaLv = 1) => Math.max(1, Math.min(RIVAL_MAX, linaLv + 1, 1 + Math.floor((Math.max(1, day) - 1) / RIVAL_DAYS)));
// Bộ đồ ở cấp lv: điểm mục tiêu = điểm cấp 1 + STEP_GAIN × (cấp − 1). Lấy bộ cấp trước, đổi lần lượt từng chỗ (thay 1 món
// cùng ô, hoặc đeo thêm 1 món ở ô còn trống) cho tới khi đủ điểm mục tiêu; mỗi lần chọn cách đổi tăng vừa đủ, không nhảy vọt.
// Món mới (kể cả kiểu tóc, giữ màu tóc) phải đúng style hoặc đúng đề của đối thủ, không phải đồ giới hạn; cấp 2–3 dùng tới đồ hiếm, từ cấp 4 cả đồ rất hiếm.
// Bộ mới tính bằng máy, cố định theo cấp; không tìm được món mạnh hơn thì giữ điểm cao nhất tìm được.
const RANK = { common: 0, rare: 1, super: 2 };
const EXTRA = ["earrings", "necklace", "bracelet", "bag", "clip", "headband", "glasses", "hat", "socks", "bow", "other"];
export const STEP_GAIN = 2;
const lookCache = new Map();
const pieceOf = (look, c) => c.slot === "hair" ? { id: c.id, color: look.hair && look.hair.color } : { id: c.id };
export function rivalLook(rival, lv, catalog) {
  lv = Math.max(1, Math.min(RIVAL_MAX, lv | 0));
  if (lv === 1) return rival.look;
  const key = rival.id + "|" + lv, hit = lookCache.get(key);
  if (hit && hit.cat === catalog) return hit.look;
  const cap = lv >= 4 ? 2 : 1;
  // từ cấp 5 lấy thêm món hợp gu giám khảo (mặc toàn style của mình thì tới cấp 5 đã hết món mạnh hơn)
  const liked = lv >= 5 ? JUDGES.flatMap((id) => npcById(id).likes) : [];
  // quần áo chính và tóc phải đúng style đối thủ (giữ dáng nhân vật); phụ kiện thì đúng đề hoặc hợp gu cũng được
  const MAIN = ["hair", "top", "bottom", "skirt", "dress", "shoes"];
  const fit = (c) => !isLimited(c) && !c.sewOnly && RANK[c.rarity] <= cap && (c.styles.includes(rival.style) || (!MAIN.includes(c.slot) && (c.themes.includes(rival.theme) || c.styles.some((s) => liked.includes(s)))));
  const pool = catalog.filter(fit);
  const rate = (l) => { const j = judgeLook(l, rival.theme, catalog, rival.stat); return { t: j.total, raw: piecesOf(l, catalog, true).reduce((a, p) => a + ((p.stats && p.stats[rival.stat]) || 0), 0) }; };
  const target = judgeLook(rival.look, rival.theme, catalog, rival.stat).total + STEP_GAIN * (lv - 1);
  let look = rivalLook(rival, lv - 1, catalog), now = rate(look);
  for (let i = 0; i < 20 && now.t < target; i++) {
    const need = target - now.t;
    let up = null, side = null;
    for (const c of pool) {
      const cur = look[c.slot];
      if (cur && cur.id === c.id) continue;
      if (!cur && !EXTRA.includes(c.slot)) continue;
      const l = { ...look, [c.slot]: pieceOf(look, c) }, r = rate(l), g = r.t - now.t, gr = r.raw - now.raw;
      if (g >= 1) {
        // ưu tiên tăng gần đủ mà không vượt mục tiêu; không có thì lấy cách tăng ít nhất
        const k = g <= need ? need - g : 100 + g;
        if (!up || k < up.k || (k === up.k && c.code < up.code)) up = { k, code: c.code, look: l, r };
      } else if (g === 0 && gr > 0 && (!side || gr > side.gr || (gr === side.gr && c.code < side.code))) side = { gr, code: c.code, look: l, r };
    }
    const pick = up || side;
    if (!pick) break;
    look = pick.look; now = pick.r;
  }
  // kẹt (không còn cách đổi nhỏ nào tăng điểm): dựng lại từ bộ gốc, mỗi bước lấy cách đổi tăng nhiều nhất
  const prevT = rate(rivalLook(rival, lv - 1, catalog)).t;
  if (now.t <= prevT) {
    let l2 = rival.look, n2 = rate(l2);
    for (let i = 0; i < 20; i++) {
      let up = null;
      for (const c of pool) {
        const cur = l2[c.slot];
        if ((cur && cur.id === c.id) || (!cur && !EXTRA.includes(c.slot))) continue;
        const l = { ...l2, [c.slot]: pieceOf(l2, c) }, r = rate(l);
        if (r.t > n2.t || (r.t === n2.t && r.raw > n2.raw)) if (!up || r.t > up.r.t || (r.t === up.r.t && (r.raw > up.r.raw || (r.raw === up.r.raw && c.code < up.code)))) up = { code: c.code, look: l, r };
      }
      if (!up) break;
      l2 = up.look; n2 = up.r;
    }
    if (n2.t > now.t) { look = l2; now = n2; }
  }
  lookCache.set(key, { cat: catalog, look });
  return look;
}

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// món giới hạn tặng khi thắng lần đầu: đúng loại của đối thủ trước, hết thì loại giới hạn bất kỳ; cố định theo ngày + đối thủ
const kindOf = (c, k) => k === "halloween" ? (c.themes || []).includes("halloween") : (c.styles || []).includes(k);
export function prizeFor(rival, day, owned, catalog) {
  const all = catalog.filter((c) => isLimited(c) && !c.sewOnly && c.slot !== "hair" && !owned.has(c.code));
  if (!all.length) return null;
  const mine = all.filter((c) => kindOf(c, rival.prize)), from = mine.length ? mine : all;
  const r = rng(day * 7919 + ALL_RIVALS.indexOf(rival) * 104729 + 31);
  return from[Math.floor(r() * from.length)].code;
}

// đấu xong: { ok, why?, duels, me (bảng điểm Lina), them (bảng điểm đối thủ), result: "win"|"draw"|"lose", coins, earned, prize, bonus, owned,
//   first, lv (cấp đối thủ trận này), newLv (thắng lại ở cấp cao hơn lần thắng trước), plan (true = được bản vẽ rất hiếm) }
// why: "today" (hôm nay hết DUELS_DAY lượt) | "locked" | "gone" | "closed" (Lumi Runway đóng cửa)
// Thưởng (phiên 3.2): thắng lần đầu như cũ (xu + 1 món giới hạn + chắc chắn 1 bản vẽ). Thắng lại: xu như cũ, không ra lại quà
// đồ giới hạn; thắng ở cấp mới cộng thêm LV_COINS × (cấp − 1) xu (follower nhân thêm FANS_LV, tính ở index.html);
// mỗi trận thắng lại có PLAN_ODDS = 15% ra bản vẽ rất hiếm (cố định theo ngày + đối thủ, mở lại ván không đổi).
export const LV_COINS = 40, FANS_LV = 0.5, PLAN_ODDS = 0.15;
export const planRoll = (day, id) => rng(day * 2654435761 + ALL_RIVALS.findIndex((r) => r.id === id) * 97 + 5)() < PLAN_ODDS;
// ev (7.1 sự kiện theo lịch, song/su-kien.js): { theme: đề thay cho đề của đối thủ, gate(result): luật thêm (thiếu món Dreamy thì thua) }
export function finishDuel(duels, id, t, look, catalog, coins, owned, linaLv = 1, ev = null) {
  const rival = rivalById(id);
  const base = { duels, me: null, them: null, result: null, coins, earned: 0, prize: null, bonus: 0, owned, first: false, lv: 1, newLv: false, plan: false };
  if (!rival) return { ok: false, why: "gone", ...base };
  if (duelToday(duels, t)) return { ok: false, why: "today", ...base };
  if (!isRivalOpen(duels, id, linaLv)) return { ok: false, why: "locked", ...base };
  if (!isOpenRW(t.min)) return { ok: false, why: "closed", ...base };
  const lv = rivalLevel(t.day, linaLv);
  const me = judgeLook(look, (ev && ev.theme) || rival.theme, catalog, rival.stat), them = rivalScore(rival, catalog, lv);
  const raw = me.total > them.total ? "win" : me.total === them.total ? "draw" : "lose", result = ev && ev.gate ? ev.gate(raw) : raw;
  const first = result === "win" && !duels.wins[id];
  const newLv = result === "win" && !first && lv > (duels.lv[id] || 0);
  const wins = { ...duels.wins }, best = { ...duels.best }, lvs = { ...duels.lv };
  if (result === "win") { wins[id] = (wins[id] || 0) + 1; lvs[id] = Math.max(lvs[id] || 0, lv); }
  if (me.total > (best[id] || 0)) best[id] = me.total;
  const half = duelsUsed(duels, t) >= HALF_AFTER;
  let earned = result === "win" ? rival.coins + (newLv ? LV_COINS * (lv - 1) : 0) : LOSE_COINS, prize = null, bonus = 0, o = owned;
  if (half) earned = Math.round(earned / 2);
  if (first) {
    prize = prizeFor(rival, t.day, owned, catalog);
    if (prize) { o = new Set(owned); o.add(prize); } else bonus = PRIZE_FALLBACK;
  }
  const plan = result === "win" && (first || planRoll(t.day, id));
  return { ok: true, duels: { day: t.day, n: duelsUsed(duels, t) + 1, wins, best, lv: lvs }, me, them, result, coins: coins + earned + bonus, earned, prize, bonus, owned: o, first, lv, newLv, plan, half };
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
  celeste: {
    hi: { en: "A travel look? I've packed for three cities this month. Let's go, Lina.", vi: "Đồ đi du lịch hả? Tháng này tớ xếp vali đi ba thành phố rồi. Bắt đầu thôi, Lina." },
    win: { en: "Okay… that's a first-class look. I'll take notes on the plane.", vi: "Được đấy… bộ này đúng hạng thương gia. Lên máy bay tớ ghi chép lại." },
    lose: { en: "Nice try. Boarding closes in five. See you next trip!", vi: "Cũng được đấy. Năm phút nữa đóng cửa lên máy bay rồi. Hẹn chuyến sau nha!" },
  },
  sienna: {
    hi: { en: "Festival look? Easy. I live in one. Let's dance, Lina!", vi: "Đồ đi lễ hội hả? Dễ ợt. Tớ mặc vậy quanh năm mà. Quẩy thôi, Lina!" },
    win: { en: "Whoa, you stole the stage. Come jam by the bonfire sometime.", vi: "Ui, cậu cướp sân khấu luôn rồi. Hôm nào ra lửa trại quẩy chung nha." },
    lose: { en: "Good vibes, but the crowd's still mine. Next song!", vi: "Vibe được đó, mà khán giả vẫn là của tớ. Bài tiếp theo nha!" },
  },
  nova: {
    hi: { en: "Sports day? I skated here, so I'm already warmed up. Ready, Lina?", vi: "Ngày hội thể thao hả? Tớ trượt patin tới đây nên khởi động xong rồi. Sẵn sàng chưa, Lina?" },
    win: { en: "Whoa, you outskated me without skates! Rematch at the disco?", vi: "Trời, cậu thắng tớ mà chẳng cần patin! Tái đấu ở sàn disco nha?" },
    lose: { en: "Good try! But the rink is still mine. Next lap!", vi: "Cố lắm đó! Mà sân trượt vẫn là của tớ. Vòng sau nha!" },
  },
  margaret: {
    hi: { en: "A tea date look? Pour yourself a cup, dear. This won't take long.", vi: "Đồ đi hẹn uống trà hả? Rót cho mình tách trà đi, cưng. Nhanh thôi mà." },
    win: { en: "Oh my. Old pieces, new eyes… You've earned my beret salute.", vi: "Ôi chà. Đồ cũ mà mắt nhìn mới… Tớ ngả mũ nồi chào cậu đấy." },
    lose: { en: "Good taste is like good tea, dear. It needs time to steep.", vi: "Gu đẹp cũng như trà ngon, cưng ạ. Phải có thời gian để ngấm." },
  },
};
// giám khảo nhận xét theo số món hợp gu: hi (≥3), mid (1–2), lo (0)
export const JUDGE_LINES = {
  mira: { hi: { en: "So cute I could cry!", vi: "Dễ thương muốn khóc luôn!" }, mid: { en: "Cute! A bit more sweetness?", vi: "Xinh! Ngọt thêm chút nữa?" }, lo: { en: "Hmm, not really my cup of tea.", vi: "Hừm, không hẳn gu tớ." } },
  rose: { hi: { en: "Magnifique. Truly.", vi: "Magnifique. Thật đấy." }, mid: { en: "Promising, darling.", vi: "Có triển vọng đó, cưng." }, lo: { en: "Where is the elegance?", vi: "Thanh lịch đâu rồi?" } },
  kai: { hi: { en: "That's a cover shot.", vi: "Tấm này lên bìa được." }, mid: { en: "Nice. Could be bolder.", vi: "Được. Chơi mạnh tay hơn nữa." }, lo: { en: "Not feeling it.", vi: "Chưa thấy cháy." } },
};
export const judgeLine = (id, likes) => JUDGE_LINES[id][likes >= 3 ? "hi" : likes >= 1 ? "mid" : "lo"];
