// Máy gacha đặc biệt ở sảnh Glassway, phố Glass Office (Chapter 4 giới thiệu; Clair chốt cách mở + số 08/12, số vẫn là số TẠM).
// Chỉ là dữ liệu + phép tính, không vẽ, để kiểm bằng máy (song/kiem-gacha.mjs). Hình máy ở song/gacha-ve.js, chữ ở song/chu-gacha.js.
//
// Luật:
//   - Máy mở Chủ nhật đầu tiên mỗi tháng (tháng = 14 ngày, song/lich.js), 8:00–22:00. Truyện mở thêm ngày riêng được
//     (đêm ra mắt Chapter 4: launch()). Chưa mở khoá banner nào thì máy còn phủ vải.
//   - Mỗi banner là một set đặc biệt (kind "special" trong do/set/index.js). Banner mở khoá theo truyện (unlock()), người chơi chọn banner để quay.
//   - Vé Ngọc Trai: TICKET_PRICE xu/vé, chỉ mua ở máy lúc máy mở, tối đa TICKET_MAX_DAY vé mỗi ngày. Vé tặng (truyện, thành tựu) không tính vào giới hạn.
//   - Mỗi lượt: món trong set ODDS.set% (chia đều các món) · món hiếm trong kho ODDS.rare% · món thường ODDS.common% · quà nhỏ ODDS.gift%
//     (GIFT_COINS xu, hoặc 1 tấm vải hiếm). Món trong kho bốc từ mọi món (không lấy đồ giới hạn, không lấy tóc), kể cả món đã có:
//     trùng thì tủ +1 cái (loot.dup), không bù xu (PR 3 nhuộm đồ, Clair chốt 10/12).
//   - Bảo hiểm: lượt thứ PITY mà chưa ra món set thì chắc ra; ra món set thì đếm lại từ 0. Đếm riêng từng banner.
//   - Mảnh: món set ra trùng thành DUP_SHARDS mảnh; lượt không ra món set +MISS_SHARD mảnh. SHARD_COST mảnh đổi một món tự chọn trong set của banner đó;
//     món đã có thì đổi được thêm một cái (để nhuộm sang bản song song, PR 3 nhuộm đồ, Clair chốt 10/12).
//
//   - Viên ngọc của set (PR 4 nhuộm đồ, Clair chốt 10/12): cứ GEM_EVERY lượt quay một banner thì chắc chắn ra 1 viên ngọc của set đó
//     (đếm riêng từng banner, mọi lượt đều tính). Ngọc + 300 xu đổi một cái món set sang bản song song ở Wren (song/nhuom.js).
//
// Ván lưu: gacha = { v: 1, unlocked: [id banner], tickets, buyDay, buyN, extra: [ngày mở thêm], pity: { banner: n }, shards: { banner: n }, pulls: { banner: n }, gems: { banner: n }, gemN: { banner: lượt đếm tới viên sau } }
import { SETS } from "../do/set/index.js";
import { isLimited } from "./cua-hang.js";
import { isFirstSunday, nextFirstSunday } from "./lich.js";

export const TICKET_PRICE = 120, TICKET_MAX_DAY = 10;
export const PITY = 30, DUP_SHARDS = 10, MISS_SHARD = 1, SHARD_COST = 30;
export const GEM_EVERY = 20;
export const ODDS = { set: 4, rare: 16, common: 40, gift: 40 };   // tổng 100
export const GIFT_COINS = [30, 60];                                // quà nhỏ: 30–60 xu, bội 10
export const GIFT_FABRIC = 25;                                     // trong quà nhỏ: % ra 1 tấm vải hiếm thay vì xu (số tạm)
export const RARE_FABRICS = ["lace", "silk", "tulle"];             // vải "hiếm" trong 6 loại vải phòng may (song/may.js)
export const OPEN_MIN = 8 * 60, CLOSE_MIN = 22 * 60;
export const GACHA_LV = 4;                                         // khu Glass Office mở ở cấp 4

// banner theo thứ tự hiện trên máy. Thêm set đặc biệt mới = thêm một dòng (ảnh cắt từ tờ ref của set, để ở icon/gacha/).
export const BANNERS = [
  { id: "gala", set: "gala", banner: "icon/gacha/gala-banner.jpg", icon: "icon/gacha/gala-icon.png" },
  { id: "virtual", set: "virtual", banner: "icon/gacha/virtual-banner.jpg", icon: "icon/gacha/virtual-icon.png" },
];
export const bannerOf = (id) => BANNERS.find((b) => b.id === id) || null;
export const bannerOfSet = (setId) => BANNERS.find((b) => b.set === setId) || null;
export const setName = (id) => SETS.find((s) => s.id === bannerOf(id)?.set)?.name || id;
// mã các món của set một banner (chỉ món có trong kho)
export function setCodes(id, catalog) {
  const s = SETS.find((x) => x.id === bannerOf(id)?.set); if (!s) return [];
  const have = new Set(catalog.map((c) => c.code));
  return Object.entries(s.mod).flatMap(([slot, items]) => (items && typeof items === "object" ? Object.keys(items).map((k) => `${slot}/${k}`) : [])).filter((c) => have.has(c));
}

// ---------- ván ----------
export const defaultGacha = () => ({ v: 1, unlocked: [], tickets: 0, buyDay: 0, buyN: 0, extra: [], pity: {}, shards: {}, pulls: {}, gems: {}, gemN: {} });
const int = (v, max = 1e9) => (Number.isFinite(+v) ? Math.max(0, Math.min(max, Math.floor(+v))) : 0);
const perBanner = (o) => { const out = {}; if (o && typeof o === "object") for (const b of BANNERS) if (int(o[b.id])) out[b.id] = int(o[b.id]); return out; };
export function cleanGacha(x) {
  const g = defaultGacha();
  if (!x || typeof x !== "object") return g;
  if (Array.isArray(x.unlocked)) g.unlocked = BANNERS.map((b) => b.id).filter((id) => x.unlocked.includes(id));
  g.tickets = int(x.tickets, 999); g.buyDay = int(x.buyDay); g.buyN = int(x.buyN, TICKET_MAX_DAY);
  if (Array.isArray(x.extra)) g.extra = [...new Set(x.extra.map((d) => int(d)).filter(Boolean))].sort((a, b) => a - b).slice(-8);
  g.pity = perBanner(x.pity); g.shards = perBanner(x.shards); g.pulls = perBanner(x.pulls);
  g.gems = perBanner(x.gems); g.gemN = perBanner(x.gemN); for (const k in g.gemN) g.gemN[k] = Math.min(GEM_EVERY - 1, g.gemN[k]);
  return g;
}
export const gachaUsed = (g) => !!g && (g.unlocked.length > 0 || g.tickets > 0 || g.extra.length > 0 || Object.keys(g.shards).length > 0 || Object.keys(g.gems || {}).length > 0);   // 09/12: mã quà tặng riêng mảnh cũng phải lưu

// ---------- truyện gọi ----------
// mở khoá một banner (Chapter 4: "gala", Chapter 5: "virtual")
export const unlock = (g, id) => (bannerOf(id) && !g.unlocked.includes(id) ? { ...g, unlocked: BANNERS.map((b) => b.id).filter((b) => b === id || g.unlocked.includes(b)) } : g);
// tặng vé (Fubuki tặng 1 vé đêm ra mắt; sau này thành tựu, quà sự kiện)
export const giveTickets = (g, n = 1) => ({ ...g, tickets: Math.min(999, g.tickets + int(n)) });
// máy mở thêm một ngày ngoài lịch (đêm ra mắt)
export const openExtra = (g, day) => (g.extra.includes(int(day)) ? g : { ...g, extra: [...g.extra, int(day)].sort((a, b) => a - b).slice(-8) });
// đêm ra mắt Chapter 4: mở banner Lantern Tide Gala + máy mở hôm nay + Fubuki tặng 1 vé
export function launch(g, day, { banner = "gala", tickets = 1 } = {}) {
  return giveTickets(openExtra(unlock(g, banner), day), tickets);
}

// ---------- lịch ----------
export const openDay = (g, day) => isFirstSunday(day) || g.extra.includes(int(day));
export const inHours = (min) => { const m = ((min % 1440) + 1440) % 1440; return m >= OPEN_MIN && m < CLOSE_MIN; };
// máy có quay được lúc này không: "covered" (chưa banner nào) · "closed" (không phải ngày mở) · "hours" (ngoài giờ) · "open"
export function status(g, t) {
  if (!g.unlocked.length) return "covered";
  if (!openDay(g, t.day)) return "closed";
  return inHours(t.min) ? "open" : "hours";
}
// ngày mở gần nhất từ hôm nay (kể cả hôm nay)
export function nextOpen(g, day) {
  const a = nextFirstSunday(day), b = g.extra.filter((d) => d >= day);
  return Math.min(a, ...b);
}

// ---------- vé ----------
export const boughtToday = (g, day) => (g.buyDay === day ? g.buyN : 0);
export const canBuy = (g, day) => TICKET_MAX_DAY - boughtToday(g, day);
// mua n vé: { ok, g, coins, why: "closed" | "limit" | "coins" }
export function buyTickets(g, t, n, coins) {
  n = int(n); if (n < 1) return { ok: false, g, coins, why: "limit" };
  if (status(g, t) !== "open") return { ok: false, g, coins, why: "closed" };
  if (canBuy(g, t.day) < n) return { ok: false, g, coins, why: "limit" };
  if (coins < n * TICKET_PRICE) return { ok: false, g, coins, why: "coins" };
  return { ok: true, g: { ...g, tickets: g.tickets + n, buyDay: t.day, buyN: boughtToday(g, t.day) + n }, coins: coins - n * TICKET_PRICE };
}

// ---------- quay ----------
const kho = (catalog, rarity) => catalog.filter((c) => c.rarity === rarity && c.slot !== "hair" && !isLimited(c));
export const pityLeft = (g, id) => PITY - (g.pity[id] || 0);   // còn bao nhiêu lượt nữa thì chắc ra món set (1 = lượt tới chắc ra)
export const shardsOf = (g, id) => g.shards[id] || 0;
export const gemsOf = (g, id) => (g.gems && g.gems[id]) || 0;
export const gemLeft = (g, id) => GEM_EVERY - ((g.gemN && g.gemN[id]) || 0);   // còn bao nhiêu lượt nữa thì ra viên ngọc (1 = lượt tới)
// dùng n viên ngọc của banner: g mới, không đủ thì null
export const spendGems = (g, id, n = 1) => (gemsOf(g, id) < n ? null : { ...g, gems: { ...g.gems, [id]: gemsOf(g, id) - n } });
// một lượt (rnd: hàm số ngẫu nhiên 0..1, để máy kiểm thay được).
// Trả { ok, why?, g, owned, coins, fabric: { loại: số } | null, loot }
// gem: 1 nếu lượt này ra viên ngọc của set (kèm theo loot, không thay loot)
// loot: { kind: "set", code, dup, shards, pity: true/false } · { kind: "item", code, rarity, dup } · { kind: "coins", n } · { kind: "fabric", fab }
export function pull(g, id, t, owned, coins, catalog, rnd = Math.random) {
  if (!g.unlocked.includes(id)) return { ok: false, why: "banner", g, owned, coins };
  if (status(g, t) !== "open") return { ok: false, why: "closed", g, owned, coins };
  if (g.tickets < 1) return { ok: false, why: "ticket", g, owned, coins };
  const codes = setCodes(id, catalog);
  const n0 = g.pity[id] || 0, sure = n0 + 1 >= PITY, x = rnd() * 100;
  const kind = sure || x < ODDS.set ? "set" : x < ODDS.set + ODDS.rare ? "rare" : x < ODDS.set + ODDS.rare + ODDS.common ? "common" : "gift";
  const ng = { ...g, tickets: g.tickets - 1, pity: { ...g.pity }, shards: { ...g.shards }, pulls: { ...g.pulls, [id]: (g.pulls[id] || 0) + 1 }, gems: { ...(g.gems || {}) }, gemN: { ...(g.gemN || {}) } };
  // viên ngọc: lượt thứ GEM_EVERY của banner chắc ra 1 viên (PR 4)
  const gn = (ng.gemN[id] || 0) + 1, gem = gn >= GEM_EVERY ? 1 : 0;
  if (gem) { ng.gems[id] = (ng.gems[id] || 0) + 1; delete ng.gemN[id]; } else ng.gemN[id] = gn;
  const own = new Set(owned); let c = coins, fabric = null, loot;
  if (kind === "set" && codes.length) {
    const code = codes[Math.floor(rnd() * codes.length)], dup = own.has(code);
    ng.pity[id] = 0;
    if (dup) ng.shards[id] = (ng.shards[id] || 0) + DUP_SHARDS; else own.add(code);
    loot = { kind: "set", code, dup, shards: dup ? DUP_SHARDS : 0, pity: sure && x >= ODDS.set };
  } else {
    ng.pity[id] = n0 + 1;
    ng.shards[id] = (ng.shards[id] || 0) + MISS_SHARD;
    if (kind === "rare" || kind === "common") {
      const p = kho(catalog, kind), it = p[Math.floor(rnd() * p.length)];
      loot = { kind: "item", code: it.code, rarity: kind, dup: own.has(it.code) }; own.add(it.code);
    } else if (rnd() * 100 < GIFT_FABRIC) {
      const fab = RARE_FABRICS[Math.floor(rnd() * RARE_FABRICS.length)]; fabric = { [fab]: 1 }; loot = { kind: "fabric", fab };
    } else {
      const [a, b] = GIFT_COINS, n = a + 10 * Math.floor(rnd() * ((b - a) / 10 + 1)); c += n; loot = { kind: "coins", n };
    }
  }
  for (const k in ng.pity) if (!ng.pity[k]) delete ng.pity[k];
  return { ok: true, g: ng, owned: own, coins: c, fabric, loot, gem };
}
// đổi mảnh lấy một món set của banner: { ok, why: "banner" | "set" | "shards", g, owned, dup }
// dup = món đã có: game thêm 1 cái vào tủ (song/nhuom.js addCopy)
export function trade(g, id, code, owned, catalog) {
  if (!g.unlocked.includes(id)) return { ok: false, why: "banner", g, owned };
  if (!setCodes(id, catalog).includes(code)) return { ok: false, why: "set", g, owned };
  if (shardsOf(g, id) < SHARD_COST) return { ok: false, why: "shards", g, owned };
  const own = new Set(owned), dup = own.has(code); own.add(code);
  return { ok: true, g: { ...g, shards: { ...g.shards, [id]: shardsOf(g, id) - SHARD_COST } }, owned: own, dup };
}
