// Đợt 3 phiên 3.8: Port Lumi Fashion Week (mở ở cấp 6). Chỉ là dữ liệu và phép tính, không vẽ gì, để kiểm bằng máy (song/kiem-gio.mjs).
// Clair chốt 07/12: Fashion Week diễn ra MỖI TUẦN vào CHỦ NHẬT trong game, 3 vòng. Lina thắng cả 3 vòng thì tuần sau được lên tin tức,
// tạp chí, nhận tiền giải thưởng. Thua thì tuần sau tin tức, áp phích, cờ banner, tạp chí hiện tên đối thủ thắng.
// (Clair chốt 06/12: Fashion Week chỉ đấu 5 người mạnh nhất trong các đối thủ.)
// Claude đặt mặc định (chờ Clair xác nhận):
//   - Chủ nhật sảnh sàn diễn mở 12:00–22:00, đấu liền 3 vòng trong ngày (thay đồ giữa các vòng). Ngày thường vào xem, không đấu.
//   - 3 đối thủ mỗi tuần lấy từ 5 người mạnh nhất, xoay theo tuần (10 cách chọn 3 trong 5), đấu từ người yếu tới người mạnh.
//   - Thua (hay hoà) vòng nào thì đối thủ vòng đó là quán quân tuần, Lina dừng ở đó. Không đi thi hay bỏ dở thì người mạnh nhất
//     còn lại (chưa bị Lina thắng) trong 3 người là quán quân.
//   - Quán quân tuần w hiện suốt tuần w + 1 (thứ Hai tới Chủ nhật, tới khi có kết quả mới). Lina là quán quân thì sáng thứ Hai
//     nhận tiền giải + xem bìa tạp chí LUMI (cảnh đầy màn hình, pháo hoa).
//   - "5 người mạnh nhất" tính bằng máy: điểm bộ đồ ở cấp RIVAL_MAX, bằng nhau thì xét điểm cấp 1, rồi thứ tự trong ALL_RIVALS.
// Ván lưu: fw = { week: tuần đang/đã đấu gần nhất, won: số vòng Lina đã thắng tuần đó (0–3), lost: id đối thủ thắng Lina tuần đó
//   ("" = chưa thua), titles: số lần Lina vô địch, paid: tuần gần nhất đã nhận giải, champs: { [tuần]: id quán quân } (chỉ giữ vài tuần gần nhất) }.
// Mọi con số (giờ mở cửa, xu, follower) là tạm của Claude, chờ Clair.
import { ALL_RIVALS, RIVAL_MAX, rivalScore, judgeLook, rivalById, THEME_PT, THEME_CAP } from "./thi.js";
import { dateOf } from "./lich.js";

export const FW_LV = 6;                       // cấp Lina mở Fashion Week (6 Port Lumi Icon)
export const FW_RIVAL_LV = RIVAL_MAX;         // đối thủ mặc bộ đẹp nhất
export const ROUNDS = 3, POOL = 5;
// 12/12 (Clair): mỗi Chủ nhật được thua tối đa FW_TRIES − 1 lần; thua (hay hoà) thì đấu lại đúng vòng đó, thua lần thứ FW_TRIES mới dừng cả tuần.
export const FW_TRIES = 3;
export const FW_OPEN = 12 * 60, FW_CLOSE = 22 * 60;   // Chủ nhật sảnh sàn diễn mở 12:00–22:00
export const isOpenFW = (min) => { const m = ((min % 1440) + 1440) % 1440; return m >= FW_OPEN && m < FW_CLOSE; };
export const ROUND_COINS = [60, 80, 100], ROUND_FANS = [300, 400, 500];   // thắng từng vòng: nhận ngay
export const PRIZE_COINS = 1000, PRIZE_FANS = 1500;                        // vô địch: sáng thứ Hai tuần sau
export const LOSE_COINS = 20, LOSE_FANS = 50;
export const LINA = "lina";
const KEEP = 6;   // số tuần giữ trong champs

// ---------- lịch ----------
export const isFwDay = (day) => dateOf(day).weekday === 6;        // Chủ nhật
export const weekOf = (day) => Math.floor((Math.max(1, day) - 1) / 7) + 1;   // tuần 1 = ngày 1–7
export const sundayOf = (week) => week * 7;
export const nextFwDay = (day) => { let d = Math.max(1, day); while (!isFwDay(d)) d++; return d; };

// ---------- đối thủ ----------
const cache = new Map();
// 5 người mạnh nhất, xếp từ yếu tới mạnh
export function fwPool(catalog) {
  if (cache.has(catalog)) return cache.get(catalog);
  const rated = ALL_RIVALS.map((r, i) => ({ r, i, top: rivalScore(r, catalog, FW_RIVAL_LV).total, base: rivalScore(r, catalog, 1).total }));
  rated.sort((a, b) => b.top - a.top || b.base - a.base || a.i - b.i);
  const list = rated.slice(0, POOL).reverse().map((x) => x.r);
  cache.set(catalog, list); return list;
}
// 10 cách chọn 3 trong 5 (theo vị trí trong fwPool), xáo cố định để tuần liền nhau khác hẳn nhau
const COMBOS = [[0, 2, 4], [1, 3, 4], [0, 1, 2], [2, 3, 4], [0, 1, 4], [1, 2, 3], [0, 3, 4], [0, 2, 3], [1, 2, 4], [0, 1, 3]];
export const weekRivals = (week, catalog) => { const p = fwPool(catalog); return COMBOS[((week - 1) % COMBOS.length + COMBOS.length) % COMBOS.length].map((i) => p[i]); };
export const fwScore = (rival, catalog) => rivalScore(rival, catalog, FW_RIVAL_LV);

// ---------- ván lưu ----------
export const defaultFw = () => ({ week: 0, won: 0, lost: "", fails: 0, titles: 0, paid: 0, champs: {} });
export const triesLeft = (fw, w) => FW_TRIES - (fw.week === w ? fw.fails || (fw.lost ? FW_TRIES : 0) : 0);
export function cleanFw(f) {
  if (!f || typeof f !== "object") return undefined;
  const n = (v, mx = 1e6) => Math.max(0, Math.min(mx, Math.floor(+v || 0)));
  const out = { week: n(f.week), won: n(f.won, ROUNDS), lost: rivalById(f.lost) ? f.lost : "", fails: n(f.fails, FW_TRIES), titles: n(f.titles), paid: n(f.paid), champs: {} };
  if (f.champs && typeof f.champs === "object") for (const k of Object.keys(f.champs)) {
    const w = n(k), id = f.champs[k]; if (w && (id === LINA || rivalById(id))) out.champs[w] = id;
  }
  if (out.lost && out.won >= ROUNDS) out.lost = "";
  if (out.lost) out.fails = FW_TRIES;   // ván trước 12/12: thua là dừng
  return out;
}
export const fwUsed = (f) => !!f && (f.week > 0 || f.titles > 0 || Object.keys(f.champs || {}).length > 0);

// tuần w đã có kết quả chưa (đã qua 22:00 Chủ nhật, hoặc Lina đã thắng hết / đã thua trong ngày)
const settled = (fw, w, t) => t.day > sundayOf(w) || (t.day === sundayOf(w) && t.min >= FW_CLOSE) || (fw.week === w && (fw.won >= ROUNDS || !!fw.lost));
// quán quân tuần w (null = chưa có kết quả)
export function champOf(fw, w, t, catalog) {
  if (w < 1 || !settled(fw, w, t)) return null;
  if (fw.champs && fw.champs[w]) return fw.champs[w];
  const rv = weekRivals(w, catalog);
  if (fw.week === w) { if (fw.won >= ROUNDS) return LINA; if (fw.lost) return fw.lost; return rv[ROUNDS - 1].id; }
  return rv[ROUNDS - 1].id;   // Lina không đi thi: người mạnh nhất trong 3 người
}
// quán quân đang được đưa tin (hiện trên áp phích, cờ, tạp chí, tin Innex): tuần mới nhất đã có kết quả
export function shownChamp(fw, t, catalog) {
  const w = weekOf(t.day);
  for (const k of [w, w - 1]) { const c = champOf(fw, k, t, catalog); if (c) return { week: k, id: c }; }
  return null;
}

// ---------- C6.3 phần 3: tuần truyện Chương 6 (cot-truyen/nhap-chapter-6.md Đoạn 7–8) ----------
// story = null (luật thường) | { lock: true } (cấp 6, Chương 6 chưa xong, chưa tới vòng truyện: sảnh chỉ xem, Clair chốt điểm 9)
//   | { rivals: STORY6, final: điểm cộng thêm cho Bella ở vòng cuối (lựa chọn Đoạn 8, chỉ tuần chọn) }.
// Đề tuần truyện (Clair chọn B 12/12, thay luật "Made in Port Lumi" cũ: bắt mặc đủ 3 món bộ sưu tập, khó quá, không biết món nào tính):
//   mỗi vòng một đề quen, chấm như Lumi Runway (món hợp đề × THEME_PT, tối đa THEME_CAP + chỉ số vòng đòi).
//   Vòng 1 Concert (Cool), bán kết Travel (Cool), chung kết Party (Chic). Mỗi món bộ sưu tập Port Lumi (sewOnly) đang mặc cộng thêm PL_PT,
//   không bắt mặc đủ số món. Chung kết vẫn bắt buộc đầm Hải Đăng (truyện).
export const STORY6 = ["sienna", "celeste", "bella"];   // Sienna → Shika → Bella, cố định
export const STORY_THEMES = [{ theme: "concert", stat: "cool" }, { theme: "travel", stat: "cool" }, { theme: "party", stat: "chic" }];
export const PL_PT = 3, PL_DRESS = "plLighthouse";
export const isPl = (c) => !!c && !!c.sewOnly && /^pl[A-Z]/.test(c.id);
export const plWorn = (look, catalog) => Object.keys(look || {}).filter((k) => look[k] && look[k].id && isPl(catalog.find((c) => c.slot === k && c.id === look[k].id))).length;
export const storyRule = (round) => STORY_THEMES[Math.max(0, Math.min(ROUNDS - 1, round | 0))];
// mặc đúng luật vòng truyện chưa: null = được; "dress" = chung kết chưa mặc đầm Hải Đăng
export function storyLookWhy(look, catalog, round) {
  if (round === ROUNDS - 1 && look?.dress?.id !== PL_DRESS) return "dress";
  return null;
}
// điểm Lina ở vòng truyện: như Runway với đề + chỉ số của vòng, cộng PL_PT mỗi món Port Lumi (pl = số món, plPts = điểm cộng)
export function storyJudge(look, round, catalog) {
  const { theme, stat } = storyRule(round), j = judgeLook(look, theme, catalog, stat), pl = plWorn(look, catalog), plPts = PL_PT * pl;
  return { ...j, pl, plPts, total: j.total + plPts };
}
const rivalsFor = (w, catalog, story) => (story && story.rivals ? story.rivals.map((id) => rivalById(id)) : weekRivals(w, catalog));

// tình hình hôm nay: { open (Chủ nhật, trong giờ), round (0–2 vòng tới; null = hết lượt), rival, rivals, why }
// why khi không đấu được: "lv" | "notSunday" | "early" | "late" | "won" (đã thắng cả 3) | "out" (đã thua) | "story" (sảnh chỉ xem, C6.3)
export function fwStatus(fw, t, linaLv, catalog, story = null) {
  const w = weekOf(t.day), rivals = rivalsFor(w, catalog, story), cur = fw.week === w ? fw : { ...defaultFw(), week: w };
  const base = { week: w, rivals, won: cur.won, lost: cur.lost, left: triesLeft(fw, w), round: null, rival: null, why: null };
  if (linaLv < FW_LV) return { ...base, why: "lv" };
  if (story && story.lock) return { ...base, why: "story" };
  if (!isFwDay(t.day)) return { ...base, why: "notSunday" };
  if (cur.won >= ROUNDS) return { ...base, why: "won" };
  if (cur.lost) return { ...base, why: "out" };
  if (t.min < FW_OPEN) return { ...base, why: "early" };
  if (t.min >= FW_CLOSE) return { ...base, why: "late" };
  return { ...base, round: cur.won, rival: rivals[cur.won] };
}

// đấu xong một vòng: { ok, why?, fw, rival, round, me, them, result, earned, fans, coins, final, lv, left (thua: còn mấy lượt đấu lại hôm nay) }
export function finishRound(fw, t, look, catalog, coins, linaLv, story = null) {
  const st = fwStatus(fw, t, linaLv, catalog, story);
  const base = { fw, rival: st.rival, round: st.round, me: null, them: null, result: null, earned: 0, fans: 0, coins, final: false, lv: FW_RIVAL_LV };
  if (st.why) return { ok: false, why: st.why, ...base };
  const rival = st.rival, i = st.round;
  const me = story ? storyJudge(look, i, catalog) : judgeLook(look, rival.theme, catalog, rival.stat), them0 = fwScore(rival, catalog);
  const them = story && story.final && i === ROUNDS - 1 ? { ...them0, total: them0.total + story.final } : them0;
  const result = me.total > them.total ? "win" : me.total === them.total ? "draw" : "lose";
  const cur = fw.week === st.week ? fw : { ...fw, week: st.week, won: 0, lost: "", fails: 0 };
  const next = { ...cur, champs: { ...(fw.champs || {}) } };
  const out = { ...base, ok: true, me, them, result };
  if (result === "win") {
    next.won = cur.won + 1; out.earned = ROUND_COINS[i]; out.fans = ROUND_FANS[i];
    if (next.won >= ROUNDS) { out.final = true; next.titles = cur.titles + 1; next.champs[st.week] = LINA; }
  } else {
    next.fails = (cur.fails || 0) + 1; out.earned = LOSE_COINS; out.fans = LOSE_FANS; out.left = FW_TRIES - next.fails;
    if (out.left <= 0) { next.lost = rival.id; next.champs[st.week] = rival.id; }   // hết lượt: người vừa thắng Lina là quán quân
  }
  // chỉ giữ vài tuần gần nhất
  for (const k of Object.keys(next.champs)) if (+k < st.week - KEEP) delete next.champs[k];
  out.fw = next; out.coins = coins + out.earned;
  return out;
}

// từ sáng thứ Hai sau tuần Lina vô địch (lần đầu tới ngày đó): nhận giải một lần.
// { pay: bool, week, fw, coins }
export function collectPrize(fw, t, coins) {
  const w = fw.week;
  if (!w || fw.paid >= w || !fw.champs || fw.champs[w] !== LINA || t.day <= sundayOf(w)) return { pay: false, week: w, fw, coins };
  return { pay: true, week: w, fw: { ...fw, paid: w }, coins: coins + PRIZE_COINS };
}

export const ROUND_NAMES = [{ en: "Round 1", vi: "Vòng 1" }, { en: "Semi-final", vi: "Bán kết" }, { en: "Final", vi: "Chung kết" }];
