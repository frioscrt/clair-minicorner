// 5.3 Độ thân thiết kiểu mới (Clair chốt 08/12, thay tim cũ "chào mỗi ngày +1 tim").
// Chỉ dữ liệu + phép tính, không vẽ, để kiểm bằng máy (song/kiem-than.mjs).
//
// - Vẫn hiện 10 tim, mỗi tim = 100 điểm thân (PER_HEART). Điểm ngầm, chạm tim mới thấy còn bao nhiêu tới tim sau.
// - Lên điểm (số TẠM), mỗi cách tính 1 lần/ngày/người: PTS bên dưới.
// - Không tụt khi lâu không gặp (Clair chọn A 08/12). Chỉ truyện / lựa chọn làm mất điểm (vd Willow ở Chapter 3).
// - Mốc: 3 tim hiện món họ thích · 5 tim +50 follower + giảm 10% ở tiệm họ · 8 tim họ tặng Lina một món đồ · 10 tim +150 follower.
// - Ván cũ (friends[id].hearts) đổi thành hearts × 100 điểm, giữ nguyên số tim đang thấy.
//
// friends = { [id]: { pts, met, days: { talk, taste, gift, buy, shift, shoot }: ngày game lần cuối được điểm, got8: đã nhận quà 8 tim } }
import { NPCS } from "./npc.js";
import { FLOWER } from "./doi-song-npc.js";
import { isFlower, isSeed, flowerOf } from "./vuon.js";

export const PER_HEART = 100, MAX_HEARTS = 10, MAX_PTS = PER_HEART * MAX_HEARTS;
export const PTS = { talk: 10, taste: 10, giftLove: 50, giftOk: 20, giftHate: -20, buy: 15, shift: 30, shoot: 20 };
export const MILESTONES = [3, 5, 8, 10];
export const MILE_FANS = { 5: 50, 10: 150 };
export const LIKES_AT = 3, OFF_AT = 5, OFF = 0.1, GIFT_AT = 8;

// món tặng được: mọi món trong túi (món quán, nước ép, vòng hoa; hoa vườn sau L.7). Mỗi người thích 2–3 món, ghét 1 món. Bảng TẠM chờ Clair duyệt.
export const TASTE = {
  mira: { love: ["cake", "matcha", "macaron"], hate: ["espresso"] },
  rose: { love: ["macaron", "peach", "latte"], hate: ["iced"] },
  kai: { love: ["espresso", "iced", "croissant"], hate: ["cake"] },
  hazel: { love: ["milktea", "croissant", "pumpkin"], hate: ["melon"] },
  wren: { love: ["peach", "milktea"], hate: ["macaron"] },
  willow: { love: ["coconut", "peach", "sakura"], hate: ["espresso"] },
  coral: { love: ["melon", "mango", "croissant"], hate: ["choco"] },
  audrey: { love: ["latte", "espresso"], hate: ["milktea"] },
  roxy: { love: ["milktea", "cake", "ginger"], hate: ["peach"] },
  bella: { love: ["macaron", "sakura", "matcha"], hate: ["choco"] },   // 10/12 TẠM
};
// quà 8 tim: món đầu tiên Lina chưa có; có hết thì GIFT8_COINS xu. Món hiếm hợp gu từng người (TẠM).
export const GIFT8 = {
  mira: ["top/capelet", "top/knitvest"], rose: ["top/lace", "bottom/palazzo"], kai: ["top/varsity", "bottom/parachute"],
  hazel: ["top/cable", "top/qipao"], wren: ["skirt/boho", "bottom/harem"], willow: ["top/poncho", "skirt/gypsy"],
  coral: ["top/puffer", "top/varsity"], audrey: ["top/trench", "bottom/paperbag"], roxy: ["bottom/chainPants", "skirt/layered"],
  bella: ["hat/fascinator", "other/glovesLong"],   // 10/12 TẠM
};
export const GIFT8_COINS = 300;
// tiệm của ai (giảm giá từ 5 tim, mua ở đó +PTS.buy): Lumis Café = Mira, quầy nước ép = Coral, Lumi Boutique = Rose, sạp vải = Wren,
// Hazel không có quầy bán: ngồi một phiên đấu giá ở Vintage Market (Hazel ngồi cạnh) tính là "mua ở chỗ Hazel".
export const SHOP_OWNER = { cafe: "mira", juice: "coral", boutique: "rose", wren: "wren", auction: "hazel" };

const int = (v) => (Number.isFinite(+v) ? Math.floor(+v) : 0);
const clampPts = (n) => Math.max(0, Math.min(MAX_PTS, n));
export const heartsOf = (f) => Math.floor(clampPts(int(f?.pts)) / PER_HEART);
export const toNext = (f) => (heartsOf(f) >= MAX_HEARTS ? 0 : PER_HEART - (clampPts(int(f?.pts)) % PER_HEART));
export const known = (id) => NPCS.some((n) => n.id === id);
export const blank = () => ({ pts: 0, met: false, days: {}, got8: false });

const PTS_DAY = { talk: 1, taste: 1, gift: 1, buy: 1, shift: 1, shoot: 1 };
export function cleanFriends(x) {
  const out = {};
  if (!x || typeof x !== "object") return out;
  for (const n of NPCS) {
    const v = x[n.id]; if (!v || typeof v !== "object") continue;
    const old = v.pts === undefined;   // ván trước 5.3: { hearts, met, talkDay, likeDay }
    const days = {};
    if (old) { if (v.talkDay) days.talk = int(v.talkDay); if (v.likeDay) days.taste = int(v.likeDay); }
    else if (v.days && typeof v.days === "object") for (const k of Object.keys(PTS_DAY)) if (v.days[k]) days[k] = Math.max(0, int(v.days[k]));
    out[n.id] = { pts: clampPts(old ? int(v.hearts) * PER_HEART : int(v.pts)), met: !!v.met, days, got8: !!v.got8 };
  }
  return out;
}
/** Cộng/trừ điểm. key = cách được điểm (mỗi key 1 lần/ngày); key null = truyện, không giới hạn. meet = đánh dấu đã gặp.
 *  Trả { friends, gained (điểm thật đổi), before, hearts, crossed: [mốc tim vừa vượt lên] } */
export function addPts(friends, id, n, key, day, meet = false) {
  if (!known(id)) return { friends, gained: 0, before: 0, hearts: 0, crossed: [] };
  const old = friends[id] || blank();
  if (key && old.days?.[key] === day) return { friends, gained: 0, before: heartsOf(old), hearts: heartsOf(old), crossed: [] };
  const f = { ...old, days: { ...(old.days || {}) } };
  if (key) f.days[key] = day;
  if (meet) f.met = true;
  const b = heartsOf(f), p0 = f.pts;
  f.pts = clampPts(f.pts + n);
  const h = heartsOf(f);
  return { friends: { ...friends, [id]: f }, gained: f.pts - p0, before: b, hearts: h, crossed: MILESTONES.filter((m) => b < m && h >= m) };
}
// đã được điểm cách `key` hôm nay chưa
export const doneToday = (friends, id, key, day) => friends[id]?.days?.[key] === day;

// tặng món: điểm theo gu. Willow không nhận vòng hoa của chính mình.
export function tasteOf(id, item) {
  if (isFlower(item)) return FLOWER[id] === flowerOf(item) ? "love" : "ok";   // L.7: hoa vườn, mỗi người thích một loại, không ai ghét hoa
  const t = TASTE[id]; if (!t) return "ok";
  return t.love.includes(item) ? "love" : t.hate.includes(item) ? "hate" : "ok";
}
export const giftPts = (id, item) => ({ love: PTS.giftLove, ok: PTS.giftOk, hate: PTS.giftHate })[tasteOf(id, item)];
export const accepts = (id, item) => !(id === "willow" && item === "wreath") && !isSeed(item);   // gói hạt không tặng

// quà 8 tim: { code } hoặc { coins }
export function gift8(id, owned) {
  const code = (GIFT8[id] || []).find((c) => !owned.has(c));
  return code ? { code } : { coins: GIFT8_COINS };
}
// tỉ lệ giảm giá ở tiệm `shop` (khoá trong SHOP_OWNER)
export const offAt = (friends, shop) => { const o = SHOP_OWNER[shop]; return o && heartsOf(friends[o]) >= OFF_AT ? OFF : 0; };
export const cut = (price, off) => (off ? Math.round(price * (1 - off)) : price);

// Nói chuyện: lần đầu trong ngày +PTS.talk, bộ đồ hợp gu (verdict "love") +PTS.taste. Trả như addPts + { first, again }.
export function talkPts(friends, id, day, verdict) {
  const first = !friends[id]?.met, again = doneToday(friends, id, "talk", day);
  let r = addPts(friends, id, PTS.talk, "talk", day, true);
  let gained = r.gained, crossed = r.crossed;
  if (verdict === "love") { const r2 = addPts(r.friends, id, PTS.taste, "taste", day); gained += r2.gained; crossed = [...crossed, ...r2.crossed]; r = r2; }
  return { friends: r.friends, gained, hearts: heartsOf(r.friends[id]), crossed, first, again };
}
