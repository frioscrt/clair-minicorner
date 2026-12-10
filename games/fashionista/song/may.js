// Phòng may trong Maple House (cách nhận đồ số 10: gom vải để may ra đồ). Cửa "SEWING" trong phòng thay đồ
// dẫn vào phòng may cuộn ngang: kệ vải, máy may, ma-nơ-canh may dở, bàn cắt có sổ mẫu, bàn ủi.
// Clair chốt 06/12 (1A 2* 3A 4A):
//   - 6 loại vải. Vải có từ: kệ vải trong phòng may (20 xu/tấm, mỗi ngày tối đa 6 tấm), thưởng sau buổi chụp
//     với Kai (số tấm = số sao, loại theo đề) và sau mỗi trận ở Lumi Runway (thắng 3 tấm, thua/hoà 1 tấm).
//   - May ra món CÓ SẴN trong kho mà Lina chưa có: áo, quần, chân váy, đồ liền, tất.
//   - 09/12 (Clair): MỌI món đều cần BẢN VẼ (trước đây chỉ món rất hiếm), sổ mẫu chỉ hiện món đã có bản vẽ.
//     Bản vẽ có từ: bộ khởi đầu 5 bản thường (mỗi ô 1, nhận lần đầu vào phòng may, cờ sew.kit; ván cũ cũng nhận);
//     bảng ghim phòng may mỗi ngày bày 3 bản: thường 80 · hiếm 250 · rất hiếm 1.000 xu (mỗi bậc mua 1 bản/ngày);
//     thắng Lumi Runway (bản rất hiếm, hết món rất hiếm thì sang hiếm rồi thường); lần đầu 3 sao buổi chụp Kai
//     (1 bản thường/hiếm hợp đề); sạp Wren (rất hiếm); mã quà tặng.
//     Đồ giới hạn (Clair chốt 10/12): may được 8 set theo mùa và đồ giới hạn lẻ; set máy Pearl (kind "special") không may được.
//   - Công thức tự tính: loại vải theo style đầu tiên của món, số tấm theo độ hiếm (thường 2, hiếm 4, rất hiếm 8).
//   - May tốn giờ trong game: thường 1 giờ, hiếm 2, rất hiếm 3.
// Ván: sew = { fabric: { [loại]: số tấm }, rackDay, rackN (số tấm đã mua ở kệ hôm rackDay), made (số món đã may),
//   plans: [mã món đã có bản vẽ, chưa may], planDay / planDayC / planDayR (ngày mua bản rất hiếm / thường / hiếm ở bảng ghim),
//   kit (1 = đã nhận bộ bản vẽ khởi đầu),
//   wDay, wBuy { loại: số tấm }, wPlanDay (L.5: số tấm đã mua ở sạp vải Wren hôm wDay, ngày mua bản vẽ của Wren; song/sap-vai.js) }.
import { norm } from "./dong-ho.js";
import { isLimited } from "./cua-hang.js";
import { SETS } from "../do/set/index.js";
import { RH, B } from "./phong.js";
import { R, pixText, pixWidth } from "./pho.js";
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { artOf } from "./ban-ve.js";
import { drawSewingNew } from "./may-moi.js";

export const FABRICS = ["cotton", "denim", "lace", "silk", "wool", "tulle"];
// màu tấm vải: [nền, đậm, sáng]
export const FAB_COL = {
  cotton: ["#fffaf2", "#e2d4bf", "#ffffff"],
  denim:  ["#5d84c8", "#3d5f9e", "#8fb0e6"],
  lace:   ["#ffd6e2", "#e88aa4", "#fff0f4"],
  silk:   ["#c9b6ff", "#9f8be0", "#ece4ff"],
  wool:   ["#e0a070", "#b8774a", "#f2c49a"],
  tulle:  ["#bfe3f0", "#86bcd6", "#e8f7fc"],
};
export const SEW_SLOTS = ["top", "bottom", "skirt", "dress", "socks"];
export const STYLE_FAB = {
  casual: ["cotton", "denim"], cute: ["cotton", "lace"], vintage: ["wool", "lace"], y2k: ["denim", "tulle"],
  office: ["wool", "silk"], boho: ["cotton", "lace"], elegant: ["silk", "tulle"], sporty: ["cotton"],
  street: ["denim", "wool"], fantasy: ["silk", "tulle"], seasonal: ["wool", "cotton"],
};
export const PIECES = { common: 2, rare: 4, super: 8 };
export const HOURS = { common: 1, rare: 2, super: 3 };
export const FAB_PRICE = 20, RACK_MAX = 6, PLAN_PRICE = 1000;   // bản vẽ rất hiếm ở bảng ghim: Clair muốn giá cực đắt
export const PLAN_PRICES = { common: 80, rare: 250, super: PLAN_PRICE };   // số tạm (09/12)
export const PLAN_TIERS = ["common", "rare", "super"];
const DAY_KEY = { common: "planDayC", rare: "planDayR", super: "planDay" };
export const KIT_N = 1;   // bộ khởi đầu: số bản thường mỗi ô
// set không may được: set máy Pearl (Clair chốt 10/12: phải quay mới có). Đồ giới hạn khác may được.
export const NO_SEW_SETS = SETS.filter((s) => s.kind === "special").map((s) => s.id);
// vải thưởng theo đề buổi chụp / trận đấu
export const THEME_FAB = {
  picnic: ["cotton", "lace"], school: ["cotton", "wool"], date: ["lace", "silk"], beach: ["cotton", "tulle"],
  travel: ["denim", "cotton"], concert: ["denim", "tulle"], party: ["silk", "tulle"], interview: ["wool", "silk"],
  sports: ["cotton", "denim"], wedding: ["silk", "lace"],
};
export const DUEL_FAB = { win: 3, draw: 1, lose: 1 };

// C6.3 (09/12): món sewOnly (bộ sưu tập Port Lumi, CAT_ALL ở index.html) chỉ may được khi có bản vẽ truyện cho đúng món (sew.plans),
//   kể cả ô ngoài SEW_SLOTS (nơ, khác, giày). isSewable bỏ qua chúng nên bảng ghim / Wren / thắng Runway không bao giờ đưa bản vẽ này.
export const isSewable = (c) => !!c && !c.sewOnly && SEW_SLOTS.includes(c.slot) && (!isLimited(c) || !NO_SEW_SETS.includes(c.set));
export const needsPlan = (c) => !!c;   // 09/12: mọi món đều cần bản vẽ
export const hasPlan = (sew, c) => !!c && sew.plans.includes(c.code);
// công thức: { loại: số tấm }
export function recipeOf(c) {
  const f = STYLE_FAB[(c.styles || [])[0]] || ["cotton"], n = PIECES[c.rarity] ?? PIECES.common;
  if (f.length === 1) return { [f[0]]: n };
  return { [f[0]]: Math.ceil(n / 2), [f[1]]: Math.floor(n / 2) };
}
export const hoursOf = (c) => HOURS[c && c.rarity] ?? HOURS.common;
// thiếu bao nhiêu tấm mỗi loại ({} = đủ)
export function missing(sew, c) {
  const out = {}, rec = recipeOf(c);
  for (const k in rec) { const need = rec[k] - (sew.fabric[k] || 0); if (need > 0) out[k] = need; }
  return out;
}
export const canSew = (sew, c) => !Object.keys(missing(sew, c)).length;
// món may được (chưa có, không phải đồ giới hạn) của một ô
// sew: có thì chỉ lấy món đã có bản vẽ (09/12, kể cả món sewOnly C6.3); không có sew = mọi món may được (dùng cho kiểm)
export const patterns = (catalog, owned, slot, sew = null) => catalog.filter((c) => (sew ? sew.plans.includes(c.code) && (isSewable(c) || c.sewOnly) : isSewable(c)) && !owned.has(c.code) && (!slot || c.slot === slot));

// ---------- ván ----------
export const defaultSew = () => ({ fabric: Object.fromEntries(FABRICS.map((k) => [k, 0])), rackDay: 0, rackN: 0, made: 0, plans: [], planDay: 0, planDayC: 0, planDayR: 0, kit: 0, wDay: 0, wBuy: {}, wPlanDay: 0 });
export function cleanSew(s) {
  const d = defaultSew();
  if (!s || typeof s !== "object") return d;
  for (const k of FABRICS) d.fabric[k] = Math.max(0, Math.min(999, Math.floor(+(s.fabric && s.fabric[k]) || 0)));
  d.rackDay = Math.max(0, Math.floor(+s.rackDay || 0));
  d.rackN = Math.max(0, Math.min(RACK_MAX, Math.floor(+s.rackN || 0)));
  d.made = Math.max(0, Math.floor(+s.made || 0));
  d.plans = Array.isArray(s.plans) ? [...new Set(s.plans.filter((x) => typeof x === "string"))] : [];
  d.planDay = Math.max(0, Math.floor(+s.planDay || 0));
  d.planDayC = Math.max(0, Math.floor(+s.planDayC || 0)); d.planDayR = Math.max(0, Math.floor(+s.planDayR || 0));
  d.kit = s.kit ? 1 : 0;
  d.wDay = Math.max(0, Math.floor(+s.wDay || 0)); d.wPlanDay = Math.max(0, Math.floor(+s.wPlanDay || 0));
  for (const k of FABRICS) { const n = Math.floor(+(s.wBuy && s.wBuy[k]) || 0); if (n > 0) d.wBuy[k] = Math.min(9, n); }
  return d;
}
const copy = (s) => ({ ...s, fabric: { ...s.fabric }, plans: [...(s.plans || [])], wBuy: { ...(s.wBuy || {}) } });
export const rackLeft = (sew, day) => sew.rackDay === day ? Math.max(0, RACK_MAX - sew.rackN) : RACK_MAX;

// mua 1 tấm ở kệ: { ok, sew, coins, why: "kind" | "sold" | "coins" }
export function buyFabric(sew, kind, coins, day) {
  if (!FABRICS.includes(kind)) return { ok: false, sew, coins, why: "kind" };
  if (rackLeft(sew, day) <= 0) return { ok: false, sew, coins, why: "sold" };
  if (coins < FAB_PRICE) return { ok: false, sew, coins, why: "coins" };
  const s = copy(sew);
  if (s.rackDay !== day) { s.rackDay = day; s.rackN = 0; }
  s.rackN++; s.fabric[kind]++;
  return { ok: true, sew: s, coins: coins - FAB_PRICE };
}
// cộng vải thưởng: gain = { loại: n }
export function addFabric(sew, gain) {
  const s = copy(sew);
  for (const k in gain) if (FABRICS.includes(k)) s.fabric[k] = Math.min(999, (s.fabric[k] || 0) + gain[k]);
  return s;
}
// chia n tấm luân phiên theo danh sách loại, bắt đầu lệch theo ngày (cố định theo ngày)
function spread(list, n, day) {
  const out = {};
  for (let i = 0; i < n; i++) { const k = list[(day + i) % list.length]; out[k] = (out[k] || 0) + 1; }
  return out;
}
export const shootFabric = (theme, stars, day) => spread(THEME_FAB[theme] || ["cotton"], Math.max(0, Math.min(3, stars | 0)), day | 0);
export const duelFabric = (theme, result, day) => spread(THEME_FAB[theme] || ["cotton"], DUEL_FAB[result] ?? 0, day | 0);

// ---------- bản vẽ món rất hiếm (bảng ghim) ----------
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const freePool = (sew, owned, catalog, rar) => catalog.filter((c) => isSewable(c) && c.rarity === rar && !owned.has(c.code) && !sew.plans.includes(c.code));
const SEED = { super: 13, common: 71, rare: 97 };
// bản vẽ của ngày ở bảng ghim theo bậc (mặc định rất hiếm): một món may được, Lina chưa có, chưa có bản vẽ (cố định theo ngày). null nếu hết.
export function planFor(day, sew, owned, catalog, rar = "super") {
  const pool = freePool(sew, owned, catalog, rar);
  if (!pool.length) return null;
  return pool[Math.floor(rng(day * 2246822519 + SEED[rar])() * pool.length)].code;
}
// bản vẽ thưởng khi thắng ở Lumi Runway: món rất hiếm khác với bản trên bảng ghim hôm đó (nếu còn);
// 09/12: hết món rất hiếm thì sang hiếm, rồi thường; null nếu hết hẳn
export function winPlan(day, sew, owned, catalog) {
  for (const rar of ["super", "rare", "common"]) {
    const board = planFor(day, sew, owned, catalog, rar), pool = freePool(sew, owned, catalog, rar);
    const rest = pool.length > 1 ? pool.filter((c) => c.code !== board) : pool;
    if (rest.length) return rest[Math.floor(rng(day * 3266489917 + 29)() * rest.length)].code;
  }
  return null;
}
// lần đầu 3 sao buổi chụp Kai: 1 bản thường/hiếm hợp đề (hết món hợp đề thì món bất kỳ), cố định theo ngày + đề; null nếu hết
export function shootPlan(day, theme, sew, owned, catalog) {
  const all = [...freePool(sew, owned, catalog, "common"), ...freePool(sew, owned, catalog, "rare")];
  const fit = all.filter((c) => (c.themes || []).includes(theme)), pool = fit.length ? fit : all;
  if (!pool.length) return null;
  return pool[Math.floor(rng(day * 2654435761 + (theme || "").length * 7 + 5)() * pool.length)].code;
}
export const givePlan = (sew, code) => { const s = copy(sew); if (code && !s.plans.includes(code)) s.plans.push(code); return s; };
export const boughtPlan = (sew, day, rar = "super") => sew[DAY_KEY[rar]] === day;
// mua bản vẽ của ngày (theo bậc): { ok, sew, coins, code, why: "today" | "none" | "coins" }
export function buyPlan(sew, day, coins, owned, catalog, rar = "super") {
  if (!DAY_KEY[rar] || boughtPlan(sew, day, rar)) return { ok: false, sew, coins, why: "today" };
  const code = planFor(day, sew, owned, catalog, rar);
  if (!code) return { ok: false, sew, coins, why: "none" };
  if (coins < PLAN_PRICES[rar]) return { ok: false, sew, coins, why: "coins" };
  const s = copy(sew); s.plans.push(code); s[DAY_KEY[rar]] = day;
  return { ok: true, sew: s, coins: coins - PLAN_PRICES[rar], code };
}
// bộ bản vẽ khởi đầu (một lần): mỗi ô KIT_N món thường Lina chưa có (lấy theo thứ tự mã, cố định).
// Ván cũ nhận y như ván mới; món đã có bản vẽ / đã có thì bỏ qua. { sew, codes }
export function giveKit(sew, owned, catalog) {
  if (sew.kit) return { sew, codes: [] };
  const s = copy(sew), codes = [];
  for (const slot of SEW_SLOTS) {
    const pool = catalog.filter((c) => isSewable(c) && c.slot === slot && c.rarity === "common" && !owned.has(c.code) && !s.plans.includes(c.code))
      .sort((a, b) => a.code.localeCompare(b.code));
    for (const c of pool.slice(0, KIT_N)) { s.plans.push(c.code); codes.push(c.code); }
  }
  s.kit = 1;
  return { sew: s, codes };
}

// may: { ok, sew, owned, t (giờ sau khi may), hours, why: "none" | "owned" | "limited" | "plan" | "fabric" }
export function sewItem(sew, code, owned, catalog, t) {
  const c = catalog.find((x) => x.code === code);
  if (!c || !(SEW_SLOTS.includes(c.slot) || c.sewOnly)) return { ok: false, sew, owned, why: "none" };
  if (owned.has(code)) return { ok: false, sew, owned, why: "owned" };
  if (!isSewable(c) && !c.sewOnly) return { ok: false, sew, owned, why: "limited" };
  if (!hasPlan(sew, c)) return { ok: false, sew, owned, why: "plan" };
  if (!canSew(sew, c)) return { ok: false, sew, owned, why: "fabric" };
  const s = copy(sew), rec = recipeOf(c), hours = hoursOf(c);
  for (const k in rec) s.fabric[k] -= rec[k];
  s.made++; s.plans = s.plans.filter((x) => x !== code);
  const own = new Set(owned); own.add(code);
  const n = norm(t);
  return { ok: true, sew: s, owned: own, hours, t: norm({ day: n.day, min: n.min + hours * 60 }) };
}

// ---------- vẽ phòng ----------
export const SEWW = 660;
export const SEW_WALK = [24, SEWW - 24];
export const SEW_IN = 28;
export const SEW_SPOTS = {
  sexit:   { x0: 2,   x1: 46,  y0: B - 104, go: SEW_IN },
  rack:    { x0: 60,  x1: 190, y0: B - 150, go: 126 },
  machine: { x0: 206, x1: 330, y0: B - 112, go: 268 },
  form:    { x0: 352, x1: 396, y0: B - 132, go: 342 },
  board:   { x0: 428, x1: 502, y0: 26, y1: 82, go: 465 },
  table:   { x0: 420, x1: 548, y0: B - 92,  go: 484 },
  iron:    { x0: 570, x1: 646, y0: B - 70,  go: 606 },
};
function O(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
function sign(g, text, cx, y, col = "#e8607e") {
  const tw = pixWidth(text, 1);
  R(g, cx - tw / 2 - 4, y, tw + 8, 13, "#5a3a4a"); R(g, cx - tw / 2 - 3, y + 1, tw + 6, 11, "#fff6ea");
  pixText(g, text, Math.round(cx - tw / 2), y + 4, col, 1);
}
// cuộn vải nằm ngang trên kệ (x, y = góc trên trái), có hoạ tiết theo loại
export function bolt(g, kind, x, y, w = 50, h = 16) {
  const [c, d, l] = FAB_COL[kind];
  R(g, x, y, w, h, c); R(g, x, y, w, 2, l); R(g, x, y + h - 2, w, 2, d);
  if (kind === "denim") for (let i = 2; i < w; i += 4) R(g, x + i, y + 3, 1, h - 6, d);
  if (kind === "lace") for (let i = 3; i < w - 2; i += 6) { O(g, x + i + 1, y + h / 2, 2, 2, l); R(g, x + i + 1, y + h / 2, 1, 1, d); }
  if (kind === "silk") { R(g, x + 4, y + 4, w - 10, 1, l); R(g, x + 8, y + 7, w - 18, 1, l); }
  if (kind === "wool") for (let i = 1; i < w; i += 3) R(g, x + i, y + 4 + (i % 2) * 4, 2, 2, d);
  if (kind === "tulle") for (let j = 4; j < h - 3; j += 3) for (let i = 2 + (j % 2); i < w; i += 3) R(g, x + i, y + j, 1, 1, "#ffffff");
  if (kind === "cotton") for (let i = 4; i < w - 2; i += 8) R(g, x + i, y + 6, 3, 3, "#ffc2d1");
  // đầu cuộn tròn bên phải + lõi
  O(g, x + w, y + h / 2, 4, h / 2, d); O(g, x + w, y + h / 2, 2, 3, "#8a6a52");
}
// chậu cây nhỏ trên sàn
function plant(g, x) {
  R(g, x - 7, B - 14, 14, 14, "#ffb38a"); R(g, x - 8, B - 16, 16, 3, "#ff9a6a");
  for (const [dx, dy, r] of [[-5, -22, 6], [4, -26, 7], [0, -34, 6], [-3, -29, 5]]) O(g, x + dx, B + dy, r, r, "#6fbf8a");
  O(g, x + 3, B - 30, 3, 3, "#9ed58a");
}

// lớp tĩnh của phòng may
// ver: "new" = bản vẽ lại 06/12 (song/may-moi.js), "old" = bản cũ bên dưới (giữ nguyên, chọn ở Menu > Hình cảnh)
export function drawSewing(ver = artOf("sewing")) {
  if (ver === "new") return drawSewingNew(SEWW);
  const c = document.createElement("canvas"); c.width = SEWW; c.height = RH;
  const g = c.getContext("2d");
  // sàn gỗ xương cá như trong nhà + thảm tròn hồng
  R(g, 0, 162, SEWW, 4, "#fff6ee"); R(g, 0, 166, SEWW, 1, "#d9b48f");
  R(g, 0, 167, SEWW, RH - 167, "#dfb184");
  for (let y = 167, k = 0; y < RH; y += 6, k++) for (let x = (k % 2) * 8; x < SEWW; x += 16) { R(g, x, y, 8, 1, "#c99a6c"); R(g, x + 8, y, 1, 6, "#c99a6c"); }
  O(g, 268, B + 2, 70, 7, "#ffd6e2"); O(g, 268, B + 2, 62, 5, "#ffe6ec");
  // tường hồng chấm bi, nẹp trên, ốp chân tường kem
  R(g, 0, 0, SEWW, 162, "#ffeaf0");
  for (let y = 22, k = 0; y < 146; y += 16, k++) for (let x = 8 + (k % 2) * 12; x < SEWW; x += 24) R(g, x, y, 2, 2, "#ffd0dc");
  R(g, 0, 0, SEWW, 6, "#e88aa4"); R(g, 0, 6, SEWW, 1, "#c96a86");
  R(g, 0, 150, SEWW, 12, "#fff6ea"); R(g, 0, 150, SEWW, 1, "#efc2cf");
  // dây cờ đuôi nheo trên trần
  for (let x = 60; x < SEWW - 10; x += 14) {
    const col = ["#ffd36b", "#9fd0f0", "#c9b6ff", "#7fd3b8", "#ff9fb8"][(x / 14) % 5 | 0], yy = 10 + Math.round(Math.sin(x / 40) * 2);
    R(g, x, yy, 12, 1, "#c96a86"); for (let j = 0; j < 6; j++) R(g, x + 1 + j, yy + 1 + j, 10 - 2 * j, 1, col);
  }

  // cửa về phòng thay đồ (cánh hồng như cửa SEWING bên kia) + bảng tên phòng
  R(g, 4, B - 102, 40, 102, "#fffaf4"); R(g, 4, B - 102, 40, 2, "#ffffff");
  R(g, 8, B - 96, 32, 96, "#ffc2d1"); R(g, 8, B - 96, 32, 2, "#ffe6ec"); R(g, 38, B - 96, 2, 96, "#e88aa4");
  R(g, 11, B - 90, 26, 34, "#e88aa4"); R(g, 12, B - 89, 24, 32, "#ffc2d1"); R(g, 11, B - 50, 26, 40, "#e88aa4"); R(g, 12, B - 49, 24, 38, "#ffc2d1");
  R(g, 33, B - 52, 3, 3, "#f2d36b");
  R(g, 18, B - 74, 12, 2, "#c77dff"); R(g, 18, B - 76, 2, 6, "#c77dff"); R(g, 16, B - 74, 2, 2, "#c77dff");   // mũi tên "ra"
  R(g, 2, B - 2, 44, 4, "#c9b6ff");
  sign(g, "SEWING", 24, B - 120, "#e8607e");

  // ===== kệ vải gỗ 3 tầng, mỗi tầng 2 cuộn (6 loại vải) =====
  const KX = 64, KW = 122;
  R(g, KX - 2, B - 134, KW + 4, 134, "#a8704a"); R(g, KX, B - 132, KW, 130, "#f6e6d6");
  R(g, KX, B - 132, KW, 2, "#fffaf4");
  FABRICS.forEach((k, i) => {
    const row = Math.floor(i / 2), col = i % 2, y = B - 128 + row * 38, x = KX + 6 + col * 58;
    bolt(g, k, x, y + 4, 46, 18);
    // vải buông xuống một khúc như đang kéo ra
    const [cc, dd] = FAB_COL[k];
    R(g, x + 8, y + 22, 18, 10, cc); R(g, x + 8, y + 31, 18, 1, dd); R(g, x + 25, y + 22, 1, 10, dd);
  });
  for (let r = 0; r < 3; r++) { R(g, KX - 2, B - 98 + r * 38 - 2, KW + 4, 4, "#c9895a"); R(g, KX - 2, B - 98 + r * 38 + 2, KW + 4, 1, "#7a4e30"); }
  sign(g, "FABRIC", KX + 44, B - 150, "#3d8f7a");
  // bảng giá treo cạnh biển
  R(g, KX + 96, B - 144, 1, 4, "#8a7a8a"); R(g, KX + 88, B - 140, 18, 10, "#ffd36b"); R(g, KX + 88, B - 140, 18, 1, "#fff4b0");
  pixText(g, "20", KX + 91, B - 138, "#5a3a4a", 1);
  // giỏ vải vụn dưới chân kệ
  R(g, 192, B - 18, 22, 18, "#c9895a"); for (let x = 193; x < 213; x += 4) R(g, x, B - 17, 2, 16, "#a8704a");
  for (const [dx, k] of [[0, "lace"], [6, "denim"], [12, "silk"]]) { const [cc, dd] = FAB_COL[k]; R(g, 194 + dx, B - 24, 7, 7, cc); R(g, 194 + dx, B - 18, 7, 1, dd); }

  // ===== giá treo ống chỉ trên tường + máy may trên bàn =====
  R(g, 218, 26, 100, 40, "#c9895a"); R(g, 220, 28, 96, 36, "#e8b88a");
  const spools = ["#e0485e", "#ff9fb8", "#ffd36b", "#7fd3b8", "#5d84c8", "#c77dff", "#fffaf2", "#3fae86", "#ff8a5a", "#9f8be0", "#2b2230", "#9fd0f0"];
  spools.forEach((col, i) => {
    const x = 224 + (i % 6) * 15, y = 31 + Math.floor(i / 6) * 17;
    R(g, x + 4, y - 1, 2, 2, "#7a4e30"); R(g, x, y + 1, 10, 2, "#f6e6d6"); R(g, x + 1, y + 3, 8, 9, col); R(g, x + 1, y + 3, 2, 9, "rgba(255,255,255,.35)"); R(g, x, y + 12, 10, 2, "#f6e6d6");
  });
  // bàn may
  R(g, 206, B - 50, 124, 6, "#fffaf4"); R(g, 206, B - 44, 124, 2, "#e8d2c0");
  R(g, 212, B - 44, 4, 44, "#e8d2c0"); R(g, 320, B - 44, 4, 44, "#e8d2c0"); R(g, 214, B - 24, 108, 2, "#e8d2c0");
  // ngăn kéo có tay nắm
  R(g, 290, B - 42, 28, 12, "#fff6ea"); R(g, 290, B - 42, 28, 1, "#ffffff"); R(g, 302, B - 37, 4, 2, "#f2d36b");
  // máy may hồng: đế, thân đứng bên phải, cần ngang, đầu kim bên trái, bánh xe
  const MX = 228, MY = B - 50;
  R(g, MX, MY - 8, 80, 8, "#ff9fb8"); R(g, MX, MY - 8, 80, 1, "#ffd6e2"); R(g, MX, MY - 1, 80, 1, "#c96a86");
  R(g, MX + 56, MY - 44, 22, 36, "#ffb3c6"); R(g, MX + 56, MY - 44, 22, 2, "#ffe6ec"); R(g, MX + 76, MY - 44, 2, 36, "#e88aa4");
  R(g, MX + 6, MY - 46, 72, 14, "#ffb3c6"); R(g, MX + 6, MY - 46, 72, 2, "#ffe6ec"); R(g, MX + 6, MY - 33, 72, 1, "#e88aa4");
  R(g, MX + 6, MY - 46, 14, 26, "#ffb3c6"); R(g, MX + 6, MY - 20, 14, 1, "#e88aa4");
  R(g, MX + 12, MY - 20, 2, 8, "#b8bfcf"); R(g, MX + 12, MY - 13, 2, 2, "#8a90a4");    // kim
  O(g, MX + 82, MY - 30, 6, 10, "#e88aa4"); O(g, MX + 82, MY - 30, 4, 8, "#ffd6e2"); R(g, MX + 81, MY - 31, 2, 2, "#c96a86");   // bánh xe
  R(g, MX + 26, MY - 42, 24, 6, "#fff6ea"); pixText(g, "LUMI", MX + 30, MY - 41, "#e8607e", 1);   // nhãn máy
  R(g, MX + 40, MY - 54, 2, 8, "#b8bfcf"); R(g, MX + 36, MY - 58, 10, 4, "#e0485e"); R(g, MX + 36, MY - 58, 10, 1, "#ff8fab");   // ống chỉ trên nóc
  // mảnh vải dưới chân kim + đường may chấm
  R(g, MX - 4, MY - 12, 34, 4, "#9fd0f0"); for (let x = MX; x < MX + 13; x += 3) R(g, x, MY - 11, 2, 1, "#ffffff");
  // gối cắm kim + kéo trên bàn
  O(g, 318, MY - 4, 6, 4, "#e0485e"); for (const [dx, dy, cc] of [[-3, -7, "#ffd36b"], [1, -8, "#9fd0f0"], [4, -6, "#ffffff"]]) { R(g, 318 + dx, MY + dy, 1, 4, "#b8bfcf"); R(g, 318 + dx, MY + dy - 1, 2, 2, cc); }
  R(g, 210, MY - 3, 10, 1, "#8a90a4"); R(g, 210, MY - 2, 10, 1, "#b8bfcf"); O(g, 222, MY - 3, 2, 2, "#e0485e"); O(g, 222, MY, 2, 2, "#e0485e");
  // ghế đẩu
  R(g, 254, B - 26, 28, 5, "#ffd36b"); R(g, 254, B - 26, 28, 1, "#fff4b0"); R(g, 258, B - 21, 3, 21, "#c9895a"); R(g, 275, B - 21, 3, 21, "#c9895a");
  // đèn kẹp bàn
  R(g, 214, MY - 30, 2, 30, "#9f8be0"); R(g, 214, MY - 30, 12, 2, "#9f8be0"); R(g, 222, MY - 34, 10, 6, "#c9b6ff"); R(g, 223, MY - 28, 8, 1, "#fff4d0");

  // ===== bảng ghim phác thảo trên tường =====
  R(g, 432, 30, 66, 46, "#c9895a"); R(g, 434, 32, 62, 42, "#e8c9a8");
  for (let x = 436; x < 496; x += 5) R(g, x, 33 + ((x / 5) % 3), 1, 1, "#d2ad88");
  const sketch = (x, y, col, kind) => {
    R(g, x, y, 16, 22, "#fffaf2"); R(g, x + 7, y - 1, 2, 2, "#e0485e");
    O(g, x + 8, y + 4, 2, 2, "#c9b6c9");
    if (kind === 0) { R(g, x + 6, y + 7, 4, 5, col); for (let j = 0; j < 7; j++) R(g, x + 6 - (j >> 1), y + 12 + j, 4 + (j & ~1), 1, col); }
    else if (kind === 1) { R(g, x + 5, y + 7, 6, 6, col); R(g, x + 5, y + 13, 2, 7, "#5d84c8"); R(g, x + 9, y + 13, 2, 7, "#5d84c8"); }
    else { R(g, x + 6, y + 7, 4, 13, col); R(g, x + 4, y + 7, 2, 6, col); R(g, x + 10, y + 7, 2, 6, col); }
  };
  sketch(438, 38, "#ff9fb8", 0); sketch(458, 42, "#7fd3b8", 1);
  // bản vẽ xanh (blueprint) của ngày, ghim nổi bật bên phải, có ngôi sao vàng = món rất hiếm
  R(g, 476, 34, 20, 26, "#3d6fb8"); R(g, 477, 35, 18, 24, "#5d8fd8"); R(g, 485, 33, 2, 2, "#ffd36b");
  for (let y = 38; y < 58; y += 4) R(g, 478, y, 16, 1, "#7fa8e6");
  for (let j = 0; j < 12; j++) R(g, 486 - (j >> 1), 41 + j, 2 + (j >> 1) * 2, 1, j < 4 ? "#ffffff" : "#e8f2ff");
  R(g, 489, 52, 5, 5, "#ffd36b"); R(g, 490, 51, 3, 7, "#ffd36b"); R(g, 488, 53, 7, 3, "#ffd36b");
  sign(g, "PATTERN", 465, 80, "#3d6fb8");

  // ===== ma-nơ-canh may dở: váy hồng có ghim, thước dây quàng cổ =====
  const FX = 374;
  R(g, FX - 1, B - 54, 3, 52, "#a8704a"); R(g, FX - 12, B - 3, 25, 3, "#a8704a"); R(g, FX - 4, B - 4, 9, 1, "#a8704a");
  const body = (cc, k) => { O(g, FX, B - 106, 13 + k, 15 + k, cc); O(g, FX, B - 74, 14 + k, 12 + k, cc); R(g, FX - 9 - k, B - 104, 18 + 2 * k, 26, cc); };
  body("#cbb79f", 1); body("#f3e7d9", 0);
  R(g, FX - 3, B - 127, 7, 6, "#cbb79f"); R(g, FX - 1, B - 132, 3, 5, "#a8704a");
  // thân váy: áo ôm + chân váy xoè dang dở
  O(g, FX, B - 108, 14, 13, "#ff9fb8"); R(g, FX - 12, B - 108, 24, 22, "#ff9fb8"); R(g, FX - 6, B - 121, 12, 2, "#ffd6e2");
  R(g, FX - 4, B - 120, 8, 4, "#f3e7d9");   // cổ khoét
  for (let j = 0; j < 22; j++) R(g, FX - 12 - (j >> 1), B - 86 + j, 24 + (j >> 1) * 2, 1, j % 6 === 5 ? "#e88aa4" : "#ffb3c6");
  for (let x = FX - 20; x < FX + 20; x += 4) R(g, x, B - 64, 2, 1, "#ffffff");   // đường lược chấm
  for (const [dx, dy] of [[-8, -100], [6, -96], [-2, -80], [9, -74]]) { R(g, FX + dx, B + dy, 1, 4, "#b8bfcf"); R(g, FX + dx, B + dy - 1, 2, 2, "#ffd36b"); }
  R(g, FX - 9, B - 116, 2, 20, "#ffd36b"); R(g, FX + 8, B - 116, 2, 14, "#ffd36b"); R(g, FX - 9, B - 117, 19, 2, "#ffd36b");   // thước dây
  for (let y = B - 114; y < B - 96; y += 3) R(g, FX - 9, y, 1, 1, "#5a3a4a");

  // ===== bàn cắt: giấy mẫu, sổ mẫu mở, kéo, thước =====
  R(g, 420, B - 52, 128, 6, "#c9895a"); R(g, 420, B - 52, 128, 1, "#e8b88a"); R(g, 420, B - 46, 128, 2, "#7a4e30");
  R(g, 426, B - 46, 5, 46, "#a8704a"); R(g, 537, B - 46, 5, 46, "#a8704a");
  R(g, 431, B - 20, 106, 3, "#a8704a");
  // cuộn vải gấp dưới gầm bàn
  for (const [i, k] of [[0, "denim"], [1, "lace"], [2, "wool"]]) { const [cc, dd, ll] = FAB_COL[k]; R(g, 440 + i * 30, B - 17 - 0, 26, 10, cc); R(g, 440 + i * 30, B - 17, 26, 1, ll); R(g, 440 + i * 30, B - 8, 26, 1, dd); R(g, 440 + i * 30, B - 7, 26, 7, cc); R(g, 440 + i * 30, B - 1, 26, 1, dd); }
  // giấy mẫu nâu nhạt với đường cắt nét đứt
  R(g, 428, B - 58, 50, 6, "#f2dcb4"); for (let x = 431; x < 476; x += 4) R(g, x, B - 56, 2, 1, "#c0503a");
  // sổ mẫu mở (chạm để mở Sổ mẫu)
  R(g, 482, B - 66, 48, 14, "#fffaf2"); R(g, 505, B - 66, 2, 14, "#e88aa4"); R(g, 480, B - 54, 52, 2, "#e88aa4");
  for (let y = B - 63; y < B - 55; y += 3) { R(g, 485, y, 16, 1, "#d8c6f0"); R(g, 510, y, 16, 1, "#d8c6f0"); }
  R(g, 488, B - 64, 6, 7, "#ff9fb8"); R(g, 515, B - 64, 6, 7, "#7fd3b8");
  sign(g, "PATTERNS", 506, B - 84, "#9f8be0");
  // kéo to + thước gỗ
  R(g, 534, B - 56, 12, 1, "#8a90a4"); R(g, 534, B - 55, 12, 1, "#b8bfcf"); O(g, 549, B - 57, 3, 2, "#e0485e"); O(g, 549, B - 53, 3, 2, "#e0485e");
  R(g, 424, B - 54, 40, 2, "#ffd36b"); for (let x = 426; x < 464; x += 4) R(g, x, B - 54, 1, 1, "#5a3a4a");

  // ===== bàn ủi + bàn là =====
  const IX = 572;
  for (let i = 0; i < 70; i++) R(g, IX + i, B - 58 + (i < 10 ? 10 - i : 0) / 2, 1, 6, i < 2 ? "#e88aa4" : "#cfeaf5");
  R(g, IX + 2, B - 53, 66, 1, "#9fd0f0");
  for (let x = IX + 8; x < IX + 66; x += 8) R(g, x, B - 56, 3, 3, "#ffffff");
  R(g, IX + 20, B - 52, 3, 52, "#b8bfcf"); R(g, IX + 46, B - 52, 3, 52, "#b8bfcf"); R(g, IX + 14, B - 2, 14, 2, "#8a90a4"); R(g, IX + 40, B - 2, 14, 2, "#8a90a4");
  R(g, IX + 48, B - 66, 18, 8, "#7fd3b8"); R(g, IX + 46, B - 62, 22, 4, "#5fb79c"); R(g, IX + 52, B - 70, 10, 4, "#5fb79c"); R(g, IX + 50, B - 70, 2, 2, "#5fb79c");
  for (const [dx, dy] of [[54, -76], [58, -80], [55, -84]]) R(g, IX + dx, B + dy, 2, 2, "rgba(255,255,255,.8)");   // hơi nước
  plant(g, SEWW - 14);
  return c;
}

// ánh sáng: tối nhẹ ban đêm, đèn bàn may và đèn trần vàng ấm
export function drawSewingLight(g, cam, vw, min, season) {
  const d = skyAt(sunMin(min, season)).dark;
  if (d > 0) { g.fillStyle = `rgba(22,26,66,${d * 0.4})`; g.fillRect(0, 0, vw, RH); }
  const k = 0.35 + Math.min(1, d * 2) * 0.65;
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [x, y, r, a] of [[227, B - 78, 60, 0.45], [126, 20, 90, 0.18], [484, 20, 90, 0.18]]) {
    const cx = x - cam; if (cx < -r || cx > vw + r) continue;
    const gr = g.createRadialGradient(cx, y, 2, cx, y + r / 3, r);
    gr.addColorStop(0, `rgba(255,226,170,${a * k})`); gr.addColorStop(1, "rgba(255,226,170,0)");
    g.fillStyle = gr; g.fillRect(cx - r, y - r / 2, r * 2, r * 2);
  }
  g.restore();
  return d;
}
