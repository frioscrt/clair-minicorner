// Đợt 7 · 7.1–7.2 + 8.2: khung sự kiện theo lịch + banner set lễ (Clair chốt 09/12: "1A 2A 3B 4A 5A").
// Chỉ là dữ liệu + phép tính, không vẽ, để kiểm bằng máy (song/kiem-su-kien.mjs). Chữ ở song/chu-su-kien.js.
//
// Luật:
//   - 4 sự kiện mỗi năm game, quanh 4 lễ trên lịch (EVENTS ở song/lich.js). Phiên đầu chỉ có Halloween; thêm lễ = thêm một dòng FESTS.
//   - Mỗi sự kiện FEST_DAYS = 3 ngày, NGÀY LỄ Ở GIỮA (Claude chọn 09/12, báo Clair): hôm trước lễ, ngày lễ, hôm sau.
//     Halloween (thu 7) vì vậy chạy thu 6 · thu 7 · đông 1. Tết (xuân 1) năm đầu chỉ còn 2 ngày vì ván bắt đầu đúng ngày 1.
//   - Điều kiện hiện sự kiện (`when`) dùng chung bộ điều kiện với chuyện đời thường (check() ở song/chuyen.js), không viết hai lần.
//     Ngược lại, thẻ đời thường / câu thoại cũng hỏi được "đang có sự kiện nào" bằng khoá { fest: "halloween" }.
//   - Vé: DÙNG CHUNG Vé Viên Nang của máy thường Lumi Capsule (Claude chọn 09/12, báo Clair). Mỗi sự kiện được khoảng 25 vé:
//       nhiệm vụ sự kiện (cộng 16 vé) + mặc đồ hợp đề khi đăng bài / đấu Runway / chụp ảnh (1 vé mỗi lần, tối đa WEAR_MAX_DAY lần mỗi ngày → 9 vé).
//     Trước cấp 5 máy chưa quay được nhưng sự kiện vẫn chạy, vé để dành (giống vé tặng của máy thường).
//   - Runway trong mấy ngày sự kiện: mọi trận ra đề `theme` của lễ (hoá trang = "halloween"), mặc ít hơn `dreamy` món Dreamy thì không thắng được.
//   - Banner set lễ trên máy Lumi Capsule (cạnh máy thường): mỗi lượt BANNER_ODDS.top% ra món đỉnh, BANNER_ODDS.set% ra một món khác của set
//     (chia đều món chưa có; đủ cả set rồi thì chia đều mọi món, trùng thì tủ +1 cái, Clair chốt 10/12), còn lại quay như máy thường. Bảo hiểm TOP_PITY lượt chắc ra món đỉnh (đếm riêng từng lễ, giữ qua năm).
//     Có món đỉnh rồi thì phần của nó nhập vào phần set. Có hết set thì quay như máy thường. Số đều TẠM, phiên 9.4 cân lại.
//
// Ván lưu: fest = { v: 1, key: "<lễ>-<năm>", done: [id nhiệm vụ], wDay, wN, got, seen, pity: { lễ: n }, pulls: { lễ: n } }
import { eventOn, dateOf, SEASON_DAYS } from "./lich.js";
import { freeLeft, isOpen } from "./gacha-thuong.js";
import { SETS } from "../do/set/index.js";

export const FEST_DAYS = 3, FEST_LEAD = 1;            // 3 ngày, bắt đầu 1 ngày trước lễ (lễ ở giữa)
export const WEAR_NEED = 2, WEAR_MAX_DAY = 3;          // mặc ≥ 2 món hợp đề (hoặc Dreamy) → +1 vé, tối đa 3 lần/ngày
export const BANNER_ODDS = { top: 2, set: 16 };        // % mỗi lượt trên banner set lễ
export const TOP_PITY = 40;
export const OUTDOOR = ["street", "lane", "vmarket", "bbeach", "goffice", "neon"];

// Nhiệm vụ: ev = loại việc qEvent báo · win: phải thắng · wear: phải mặc ≥ n món hợp đề · eve: chỉ ngày lễ · after: từ phút này · out: đang ở ngoài phố
// tickets = số vé thưởng. CHỈ THÊM VÀO CUỐI (id là khoá trong ván lưu).
export const FESTS = [
  { id: "halloween", lich: "halloween", set: "candy", top: "dress/candyPinafore", theme: "halloween", dreamy: 2,
    when: { chapter: 1 },
    banner: "icon/su-kien/halloween-banner.jpg", icon: "icon/su-kien/halloween-icon.png",
    quests: [
      { id: "post", ev: ["post"], wear: 2, tickets: 3 },     // đăng bài Innex mặc ≥ 2 món hoá trang
      { id: "duel", ev: ["duel"], win: true, tickets: 4 },   // thắng một trận Runway đề hoá trang
      { id: "shoot", ev: ["shoot"], tickets: 3 },            // làm một buổi chụp ảnh của Kai
      { id: "treat", ev: ["gift"], tickets: 3 },             // "kẹo hay ghẹo": tặng quà cho một người bạn
      { id: "night", ev: null, eve: true, after: 19 * 60, out: true, wear: 2, tickets: 3 },   // tối ngày lễ mặc đồ hoá trang ra phố
    ] },
];
export const festById = (id) => FESTS.find((f) => f.id === id) || null;
export const questTickets = (f) => f.quests.reduce((a, q) => a + q.tickets, 0);
export const maxTickets = (f) => questTickets(f) + WEAR_MAX_DAY * FEST_DAYS;

// ---------- lịch ----------
// sự kiện đang chạy hôm nay (chưa xét điều kiện when): { fest, idx (0..2, 1 = ngày lễ), eve (ngày lễ), holiday (ngày lễ), year, key, left (còn mấy ngày kể cả hôm nay) }
export function festOn(day, len = SEASON_DAYS) {
  day = Math.max(1, Math.floor(+day || 1));
  for (const f of FESTS) for (let i = 0; i < FEST_DAYS; i++) {
    const h = day - i + FEST_LEAD;   // hôm nay là ngày thứ i của sự kiện → ngày lễ là h
    const e = eventOn(h, len);
    if (e && e.id === f.lich) return { fest: f, idx: i, eve: i === FEST_LEAD, holiday: h, year: dateOf(h, len).year, key: f.id + "-" + dateOf(h, len).year, left: FEST_DAYS - i };
  }
  return null;
}
// sự kiện đang chạy và đủ điều kiện hiện (check = check() của song/chuyen.js, ctx = storyCtx của game)
export function festNow(day, check, ctx) {
  const r = festOn(day);
  return r && (!check || check(r.fest.when, ctx)) ? r : null;
}
// sự kiện gần nhất từ hôm nay (để lịch báo trước): { fest, inDays } (0 = đang chạy)
export function nextFest(day, len = SEASON_DAYS) {
  for (let k = 0; k < 4 * len + FEST_DAYS; k++) { const r = festOn(day + k, len); if (r) return { fest: r.fest, inDays: k, idx: r.idx }; }
  return null;
}

// ---------- ván ----------
export const defaultFest = () => ({ v: 1, key: "", done: [], wDay: 0, wN: 0, got: 0, seen: "", pity: {}, pulls: {} });
const int = (v, max = 1e9) => (Number.isFinite(+v) ? Math.max(0, Math.min(max, Math.floor(+v))) : 0);
const perFest = (o) => { const out = {}; if (o && typeof o === "object") for (const f of FESTS) if (int(o[f.id])) out[f.id] = int(o[f.id]); return out; };
const KEY_RE = /^[a-z]+-\d{1,4}$/;
export function cleanFest(x) {
  const s = defaultFest();
  if (!x || typeof x !== "object") return s;
  if (typeof x.key === "string" && KEY_RE.test(x.key) && festById(x.key.split("-")[0])) {
    s.key = x.key;
    const f = festById(x.key.split("-")[0]);
    if (Array.isArray(x.done)) s.done = f.quests.map((q) => q.id).filter((id) => x.done.includes(id));
    s.got = int(x.got, 999);
  }
  s.wDay = int(x.wDay); s.wN = int(x.wN, WEAR_MAX_DAY);
  if (typeof x.seen === "string" && KEY_RE.test(x.seen)) s.seen = x.seen;
  s.pity = perFest(x.pity); s.pulls = perFest(x.pulls);
  for (const k in s.pity) s.pity[k] = Math.min(s.pity[k], TOP_PITY - 1);
  return s;
}
export const festUsed = (s) => !!s && (!!s.key || !!s.seen || Object.keys(s.pulls).length > 0);
// sang sự kiện mới (năm mới / lễ khác) thì xoá tiến độ nhiệm vụ, giữ bảo hiểm banner
export const forKey = (s, key) => (s.key === key ? s : { ...s, key, done: [], got: 0 });

// ---------- nhiệm vụ + vé ----------
// số món đang mặc hợp đề lễ hoặc Dreamy (pieces: món đang mặc từ kho, không tính tóc)
export const wearCount = (f, pieces) => pieces.filter((p) => p && p.slot !== "hair" && (p.dreamy || (p.themes || []).includes(f.theme))).length;
export const wearLeft = (s, day) => WEAR_MAX_DAY - (s.wDay === day ? s.wN : 0);
const WEAR_EV = ["post", "duel", "shoot"];

// Game báo một việc (ev như qEvent: { type, win/won, ... }). at = { day, min, place, pieces } lúc đó, now = festNow(...) (null thì bỏ qua).
// Trả { s, tickets (tổng vé vừa được), quests: [id nhiệm vụ vừa xong], wear: số vé mặc đồ vừa được }
export function festReport(s, now, ev, at) {
  const none = { s, tickets: 0, quests: [], wear: 0 };
  if (!now) return none;
  const f = now.fest; s = forKey(s, now.key);
  const n = wearCount(f, at.pieces || []), won = !!(ev && (ev.win ?? ev.won));
  const fits = (q) => (!q.ev || (ev && q.ev.includes(ev.type))) && (!q.win || won) && (!q.wear || n >= q.wear) && (!q.eve || now.eve)
    && (!q.after || at.min >= q.after) && (!q.out || OUTDOOR.includes(at.place));
  const got = f.quests.filter((q) => !s.done.includes(q.id) && fits(q));
  let tickets = got.reduce((a, q) => a + q.tickets, 0), wear = 0;
  s = { ...s, done: [...s.done, ...got.map((q) => q.id)] };
  if (ev && WEAR_EV.includes(ev.type) && n >= WEAR_NEED && wearLeft(s, at.day) > 0) {
    wear = 1; s = { ...s, wDay: at.day, wN: (s.wDay === at.day ? s.wN : 0) + 1 };
  }
  tickets += wear;
  if (tickets) s = { ...s, got: s.got + tickets };
  return { s, tickets, quests: got.map((q) => q.id), wear };
}

// ---------- Runway trong sự kiện ----------
// đề của trận: đang sự kiện thì đề lễ, không thì đề của đối thủ
export const duelTheme = (now, rival) => (now ? now.fest.theme : rival.theme);
// số món Dreamy đang mặc (không tính tóc)
export const dreamyCount = (pieces) => pieces.filter((p) => p && p.slot !== "hair" && p.dreamy).length;
// kết quả sau luật Dreamy: thiếu món Dreamy thì thắng / hoà thành thua
export const dreamyGate = (now, result, pieces) => (now && now.fest.dreamy && dreamyCount(pieces) < now.fest.dreamy && result !== "lose" ? "lose" : result);

// ---------- banner set lễ trên máy Lumi Capsule ----------
// mã các món của set (chỉ món có trong kho)
export function setCodes(f, catalog) {
  const st = SETS.find((x) => x.id === f.set); if (!st) return [];
  const have = new Set(catalog.map((c) => c.code));
  return Object.entries(st.mod).flatMap(([slot, items]) => (items && typeof items === "object" ? Object.keys(items).map((k) => `${slot}/${k}`) : [])).filter((c) => have.has(c));
}
export const topPityLeft = (s, f) => TOP_PITY - (s.pity[f.id] || 0);
// một lượt trên banner lễ. cap = ván máy thường (song/gacha-thuong.js), regular = hàm pull() của máy thường (truyền vào để máy kiểm thay được).
// Trả { ok, why?, cap, s, owned, coins, loot }  · loot như máy thường, thêm set: true (món set) / top: true (món đỉnh) / tpity: true (do bảo hiểm)
export function festPull(cap, s, f, t, lv, owned, coins, catalog, regular, rnd = Math.random) {
  if (!isOpen(lv)) return { ok: false, why: "closed", cap, s, owned, coins };
  const free = freeLeft(cap, t.day, lv) > 0;
  if (!free && cap.tickets < 1) return { ok: false, why: "ticket", cap, s, owned, coins };
  const codes = setCodes(f, catalog), hasTop = owned.has(f.top) || !codes.includes(f.top);
  const full = codes.length > 0 && codes.every((c) => owned.has(c));
  const rest = full ? codes : codes.filter((c) => c !== f.top && !owned.has(c));
  const p0 = s.pity[f.id] || 0, sure = !hasTop && p0 + 1 >= TOP_PITY;
  const x = rnd() * 100, topP = hasTop ? 0 : BANNER_ODDS.top, setP = BANNER_ODDS.set + (hasTop ? BANNER_ODDS.top : 0);
  let code = null, top = false;
  if (sure || x < topP) { code = f.top; top = true; }
  else if (x < topP + setP && rest.length) code = rest[Math.floor(rnd() * rest.length)];
  const pity = { ...s.pity }, pulls = { ...s.pulls, [f.id]: (s.pulls[f.id] || 0) + 1 };
  if (top) delete pity[f.id]; else if (!hasTop) pity[f.id] = p0 + 1;
  const ns = { ...s, pity, pulls };
  if (!code) {   // không trúng set: quay như máy thường
    const r = regular(cap, t, lv, owned, coins, catalog, rnd);
    return r.ok ? { ok: true, cap: r.g, s: ns, owned: r.owned, coins: r.coins, loot: r.loot } : { ok: false, why: r.why, cap, s, owned, coins };
  }
  const it = catalog.find((c) => c.code === code), own = new Set(owned), dup = own.has(code); own.add(code);
  const nc = { ...cap, pulls: cap.pulls + 1, pity: 0 };
  if (free) nc.freeDay = t.day; else nc.tickets = cap.tickets - 1;
  return { ok: true, cap: nc, s: ns, owned: own, coins, loot: { rarity: top ? "super" : (it && it.rarity === "super" ? "super" : "rare"), code, free, set: true, top, tpity: top && sure, dup } };
}
