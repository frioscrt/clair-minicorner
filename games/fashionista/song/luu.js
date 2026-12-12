// Ván lưu chung của Fashionista (Mốc 1 cuộc sống).
// v1, v2: chỉ có { look, closet } của phòng thử đồ. v3 (Mốc 1): thêm life = { day, min, lastMorning }.
// v4 (Mốc 2): thêm coins (xu), owned (mã món đã có, "ô/tên").
// v5 (Mốc 3): thêm place (Lina đang ở "home" hay "street", và đứng ở x nào) và shop (kệ cửa hàng của ngày: { day, style, codes }).
// v6 (Mốc 4): thêm friends (tim thân thiết với từng NPC). Từ 5.3 (08/12, vẫn v12): { [id]: { pts, met, days, got8 } }, xem song/than.js; ván cũ { hearts } tự đổi hearts × 100 điểm.
// v7 (Mốc 5): thêm home (kiểu đồ đạc trong căn hộ: { use: {chỗ: bộ}, own: ["chỗ/bộ"] }, xem song/noi-that.js);
//   place.where có thêm "lane" (khu phố 2, Maple Lane).
// v8 (Mốc 6): thêm house (nhà riêng: { bought: ngày mua, 0 = chưa; use: {chỗ: bộ} }, xem song/nha.js);
//   place.where có thêm "house".
// v9 (Đợt 1 nhiệm vụ): thêm jobs (buổi chụp với Kai: { day, best: { [id]: { stars, look, day? } } }, xem song/viec.js).
//   Sau đó (phòng trưng bày, vẫn v9): place.where có thêm "gallery" (phòng trưng bày trong nhà riêng).
// v10 (Đợt 2 nhiệm vụ): thêm duels (đấu với đối thủ ở Lumi Runway: { day, wins: { [id]: n }, best: { [id]: điểm } }, xem song/thi.js).
// v11 (phòng may): thêm sew (vải và kệ vải: { fabric: { [loại]: n }, rackDay, rackN, made }, xem song/may.js);
//   place.where có thêm "sewing" (phòng may trong nhà riêng).
// v12 (Đợt 3, phiên 3.1): thêm social (follower, cấp đã chúc mừng, ngày đăng bài, bài đã đăng, ngày đăng gần nhất của từng món; xem song/mang.js).
//   Phiên 3.2 (vẫn v12): duels có thêm lv ({ [id]: cấp cao nhất của đối thủ đã thắng }); ván cũ thiếu thì tự tính.
// Đọc ván cũ thì giữ look và tủ look, đồng hồ bắt đầu từ 8:00 sáng ngày 1 (v1, v2);
// ván v1–v3 chưa có owned thì trả owned = null, người gọi tự tính từ đồ khởi đầu + look + tủ look (song/qua.js).
import { START, norm } from "./dong-ho.js";
import { cleanFriends } from "./than.js";
import { cleanHome } from "./noi-that.js";
import { cleanHouse } from "./nha.js";
import { cleanJobs } from "./viec.js";
import { cleanDuels } from "./thi.js";
import { cleanSew } from "./may.js";
import { cleanSocial } from "./mang.js";
import { cleanWork } from "./lam-them.js";
import { cleanAuction } from "./dau-gia.js";
import { cleanChest } from "./ruong.js";
import { cleanNight } from "./dem-dien.js";
import { cleanFw, fwUsed } from "./tuan-le.js";
import { cleanBrand, brandUsed } from "./nhan-hang.js";
import { cleanUsed } from "../../chung/ma-qua.js";
import { cleanQuests } from "./nhiem-vu.js";
import { cleanStory, storyUsed } from "./chuyen.js";
import { cleanBag } from "./tui.js";
import { cleanBuffs, buffsUsed } from "./buff.js";
import { cleanFavor, favorUsed } from "./nho-mua.js";
import { cleanGarden } from "./vuon.js";   // L.7 vườn hoa
import { cleanGacha, gachaUsed } from "./gacha.js";   // máy gacha đặc biệt Glass Office
import { cleanCapsule, capsuleUsed } from "./gacha-thuong.js";   // 8.1 máy gacha thường Neon Y2K
import { cleanMoney } from "./sinh-hoat.js";   // 10/12 chi phí sinh hoạt
import { cleanFest, festUsed } from "./su-kien.js";             // 7.1 sự kiện theo lịch
import { cleanAch } from "./thanh-tuu.js";                    // 6.1 thành tựu + danh hiệu

export const KEY = "fashionista";
export const BACKUP_AT = "fashionista:backup-at";
export const V = 12;
export const INSIDE = ["house", "gallery", "sewing"];   // chỗ trong nhà riêng: chưa mua nhà thì ra Maple Lane
// phiên 3.3a: thêm "runway" (sảnh Lumi Runway). Phiên 3.3 (vẫn v12): thêm "boutique" (trong Lumi Boutique), "homeshop" (trong Lumi Home);
//   shop thêm lv (cấp lúc xếp kệ) và dug (các giá đã lục hôm nay).
// phiên 3.3c PR 2 (vẫn v12): thêm work = việc làm thêm { jobs: { [tiệm]: { n, served, late, miss } }, shift: ca đã nhận } (song/lam-them.js);
//   chỉ ghi khi đã từng nhận ca (ván cũ giữ y như trước).
const withWork = (out, w) => { const v = cleanWork(w); if (v.shift || Object.keys(v.jobs).length) out.work = v; return out; };
// phiên 3.4b (vẫn v12): auction = { day, won, hazel } (nhà đấu giá, song/dau-gia.js); chỉ ghi khi đã từng vào phiên.
const withAuction = (out, a) => { const v = cleanAuction(a); if (v.day || v.won.length || v.hazel) out.auction = v; return out; };
// phiên 3.5b (vẫn v12): chest = { day } (rương ẩn trên bãi Boho Beach, song/ruong.js); chỉ ghi khi đã từng đào.
const withChest = (out, c) => { const v = cleanChest(c); if (v.day) out.chest = v; return out; };
// phiên 3.6b (vẫn v12): brand = lời nhờ đăng bài + hộp quà nhãn hàng (song/nhan-hang.js); chỉ ghi khi đã có lời nhờ đầu tiên.
// phiên 3.7b (vẫn v12): night = { day } (đêm diễn gần nhất ở sân khấu Neon Y2K, song/dem-dien.js); chỉ ghi khi đã từng diễn.
const withNight = (out, n) => { const v = cleanNight(n); if (v.day) out.night = v; return out; };
// phiên 3.8 (vẫn v12): fw = { day, won, done, encore } (Fashion Week, song/tuan-le.js); chỉ ghi khi đã đấu ít nhất một vòng.
const withFw = (out, f) => { const v = cleanFw(f); if (fwUsed(v)) out.fw = v; return out; };
// 07/12 (vẫn v12): gifts = các code tặng quà đã dùng trong ván (16 ký tự đầu của băm, song/ma-qua.js); chỉ ghi khi đã nhập ít nhất một code.
const withGifts = (out, g) => { const v = cleanUsed(g); if (v.length) out.gifts = v; return out; };
// Đợt 4 (4.1, vẫn v12): quests = nhiệm vụ (song/nhiem-vu.js). Ván cũ chưa có trường này thì đọc ra null: game tự cho main quest
//   các cấp đã qua xong + quà bù một lần, rồi từ đó luôn ghi (để khỏi bù lần nữa).
const withQuests = (out, q) => { const v = cleanQuests(q); if (v) out.quests = v; return out; };
// 07/12 (vẫn v12): story = cờ nhớ chuyện (song/chuyen.js, L.1 + Chapter 1); chỉ ghi khi đã bật ít nhất một cờ.
const withStory = (out, s) => { const v = cleanStory(s); if (storyUsed(v)) out.story = v; return out; };
// 08/12 (vẫn v12): bag = túi đồ chung (L.3, song/tui.js); chỉ ghi khi túi đã mở (đã từng có món).
const withBag = (out, b) => { const v = cleanBag(b); if (v.open) out.bag = v; return out; };
// 08/12 (vẫn v12): buffs = buff trong ngày (5.2, song/buff.js); chỉ ghi khi đã từng có buff hoặc đã làm ca thêm.
// 08/12 (vẫn v12): garden = vườn hoa Maple House (L.7, song/vuon.js); chỉ ghi khi đã gieo ít nhất một lần hoặc Willow đã nhắn.
const withGarden = (out, g) => { const v = cleanGarden(g); if (v.willow || v.plots.some(Boolean)) out.garden = v; return out; };
const withBuffs = (out, b) => { const v = cleanBuffs(b); if (buffsUsed(v)) out.buffs = v; return out; };
// 08/12 (vẫn v12): favor = NPC nhờ mua giùm (5.4, song/nho-mua.js); chỉ ghi khi đã có lời nhờ đầu tiên.
const withFavor = (out, f) => { const v = cleanFavor(f); if (favorUsed(v)) out.favor = v; return out; };
const withGacha = (out, g) => { const v = cleanGacha(g); if (gachaUsed(v)) out.gacha = v; return out; };
// 09/12 (vẫn v12): capsule = máy gacha thường Neon Y2K (8.1); chỉ ghi khi đã có vé hoặc đã quay.
const withCapsule = (out, g) => { const v = cleanCapsule(g); if (capsuleUsed(v)) out.capsule = v; return out; };
// 09/12 (vẫn v12): fest = sự kiện theo lịch (7.1: nhiệm vụ, vé đã nhận, bảo hiểm banner set lễ); chỉ ghi khi đã gặp một sự kiện.
const withFest = (out, f) => { const v = cleanFest(f); if (festUsed(v)) out.fest = v; return out; };
// 10/12 (vẫn v12): ach = thành tựu + danh hiệu (6.1, song/thanh-tuu.js); ván chưa có thì game tự tạo khi nạp (đọc được gì từ ván thì tính luôn).
const withAch = (out, a) => { const v = cleanAch(a); if (v) out.ach = v; return out; };
// 10/12 (vẫn v12): money = sổ thu chi trong ngày + hoá đơn tối + nợ (song/sinh-hoat.js); ván cũ chưa có thì game tạo khi nạp (ngày đầu ghi "chưa ghi").
//   Xu được âm từ 10/12 (âm = nợ).
const withMoney = (out, m) => { if (m && typeof m === "object") out.money = cleanMoney(m); return out; };
const withBrand = (out, b) => { const v = cleanBrand(b); if (brandUsed(v)) out.brand = v; return out; };
// phiên 3.3b (vẫn v12): thêm "shoeshop" (trong Lumi Sparkle), "salon" (trong Lumi Curl); shops = kệ của ngày hai tiệm đó { shoes, salon }.
// phiên 3.4b (vẫn v12): thêm "auction" (trong nhà đấu giá).
// phiên 3.4 (vẫn v12): thêm "vmarket" (phố Vintage Market), "vclothes" (VELVET ATTIC), "vshoes" (TICK TOCK SHOES); shops thêm vclothes, vshoes.
// phiên 3.5a (vẫn v12): thêm "bbeach" (phố Boho Beach), "bclothes" (DRIFTWOOD), "bshoes" (SANDY TOES); shops thêm bclothes, bshoes.
export const PLACES = ["home", "street", "lane", "house", "gallery", "sewing", "runway", "boutique", "homeshop", "shoeshop", "salon", "vmarket", "vclothes", "vshoes", "auction", "bbeach", "bclothes", "bshoes", "goffice", "gclothes", "neon", "nclothes", "fweek", "fwhall", "wren", "cafein"];
// 08/12 (vẫn v12): thêm "cafein" (bên trong Lumis Café, 5.1b).
// 08/12 (vẫn v12): thêm "wren" (trong sạp vải của Wren, L.5); trước đó lưu trong sạp thì mở lại ở căn hộ.
// phiên 3.8 (vẫn v12): thêm "fweek" (quảng trường Fashion Week), "fwhall" (sảnh sàn diễn lớn).
// phiên 3.7a (vẫn v12): thêm "neon" (phố Neon Y2K), "nclothes" (PIXEL POP); shops thêm nclothes. Salon Lumi Curl ("salon") nay đứng trên phố này.
// phiên 3.6a (vẫn v12): thêm "goffice" (phố Glass Office), "gclothes" (THE TAILORED); shops thêm gclothes. Tiệm giày ở Glass Office là Lumi Sparkle cũ ("shoeshop").
export const SHOP_KEYS = ["shoes", "salon", "vclothes", "vshoes", "bclothes", "bshoes", "gclothes", "nclothes"];
const cleanShops = (s) => Object.fromEntries(SHOP_KEYS.map((k) => [k, cleanShop(s && s[k])]));
// chỉ ghi shops khi đã vào một trong các tiệm đó (ván cũ giữ y như trước)
const withShops = (out, s) => { const v = cleanShops(s); if (SHOP_KEYS.some((k) => v[k])) out.shops = v; return out; };

export function makeSave(look, closet, life, extra = {}) {
  const t = norm(life);
  const out = {
    v: V, look, closet, life: { day: t.day, min: Math.round(t.min * 100) / 100, lastMorning: life?.lastMorning || 0 },
    coins: Math.floor(+extra.coins || 0), owned: [...(extra.owned || [])].sort(),
    place: cleanPlace(extra.place), shop: cleanShop(extra.shop), friends: cleanFriends(extra.friends), home: cleanHome(extra.home), jobs: cleanJobs(extra.jobs),
  };
  out.house = cleanHouse(extra.house, out.home.own);
  out.duels = cleanDuels(extra.duels);
  out.sew = cleanSew(extra.sew);
  out.social = cleanSocial(extra.social);
  withShops(out, extra.shops);
  withWork(out, extra.work);
  withAuction(out, extra.auction);
  withChest(out, extra.chest);
  withBrand(out, extra.brand);
  withNight(out, extra.night);
  withFw(out, extra.fw);
  withGifts(out, extra.gifts);
  withQuests(out, extra.quests);
  withStory(out, extra.story);
  withBag(out, extra.bag);
  withBuffs(out, extra.buffs);
  withFavor(out, extra.favor);
  withGarden(out, extra.garden);
  withGacha(out, extra.gacha);
  withCapsule(out, extra.capsule);
  withFest(out, extra.fest);
  withAch(out, extra.ach);
  withMoney(out, extra.money);
  if (extra.stock && Object.keys(extra.stock).length) out.stock = extra.stock;   // PR 2 nhuộm (10/12): số cái + màu nhuộm từng cái; ván cũ chưa có thì mỗi món 1 cái màu gốc
  if (extra.moveKit) out.moveKit = true;   // 09/12: người chơi đã chọn set Comfy Move (bo-di-chuyen.js) ít nhất một lần, hiện nút đổi lại
  if (out.place.where === "home" && out.house.bought) out.place = { where: "house", x: null };   // 12/12 (Clair): có Maple House thì đã trả phòng trọ
  if (INSIDE.includes(out.place.where) && !out.house.bought) out.place = out.place.where === "sewing" && out.story?.g?.c6Room ? { where: "boutique", x: null } : { where: "lane", x: null };   // C6.3: phòng may mượn sau Lumi Boutique (Chapter 6) thì nạp lại ở tiệm
  return out;
}

function cleanPlace(p) {
  const where = p && PLACES.includes(p.where) ? p.where : "home";
  return { where, x: p && p.x != null && Number.isFinite(+p.x) ? Math.round(+p.x) : null };
}
function cleanShop(s) {
  if (!s || !Number.isFinite(+s.day) || !Array.isArray(s.codes)) return null;
  const out = { day: Math.floor(+s.day), style: typeof s.style === "string" ? s.style : "", codes: s.codes.filter((c) => typeof c === "string") };
  if (Number.isFinite(+s.lv)) out.lv = Math.floor(+s.lv);
  if (typeof s.kind === "string") out.kind = s.kind;
  if (Array.isArray(s.dug)) out.dug = s.dug.filter((c) => typeof c === "string");
  return out;
}

// Trả về { look, closet, life } hoặc null nếu không phải ván Fashionista. look/closet còn thô: người gọi tự migrateLook.
export function readSave(d) {
  if (!d || typeof d !== "object" || ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].includes(d.v)) return null;
  if (d.look != null && typeof d.look !== "object") return null;
  const life = d.v >= 3 && d.life ? { ...norm(d.life), lastMorning: +d.life.lastMorning || 0 } : { ...START, lastMorning: 0 };
  const owned = d.v >= 4 && Array.isArray(d.owned) ? d.owned.filter((c) => typeof c === "string") : null;
  const out = { look: d.look || null, closet: Array.isArray(d.closet) ? d.closet : [], life, coins: Math.floor(+d.coins || 0) || 0, owned,
    place: cleanPlace(d.v >= 5 ? d.place : null), shop: d.v >= 5 ? cleanShop(d.shop) : null,
    friends: d.v >= 6 ? cleanFriends(d.friends) : {}, home: cleanHome(d.v >= 7 ? d.home : null), jobs: cleanJobs(d.v >= 9 ? d.jobs : null) };
  out.house = cleanHouse(d.v >= 8 ? d.house : null, out.home.own);
  out.duels = cleanDuels(d.v >= 10 ? d.duels : null);
  out.sew = cleanSew(d.v >= 11 ? d.sew : null);
  out.social = cleanSocial(d.v >= 12 ? d.social : null);
  withShops(out, d.v >= 12 ? d.shops : null);
  withWork(out, d.v >= 12 ? d.work : null);
  withAuction(out, d.v >= 12 ? d.auction : null);
  withChest(out, d.v >= 12 ? d.chest : null);
  withBrand(out, d.v >= 12 ? d.brand : null);
  withNight(out, d.v >= 12 ? d.night : null);
  withFw(out, d.v >= 12 ? d.fw : null);
  withGifts(out, d.v >= 12 ? d.gifts : null);
  withQuests(out, d.v >= 12 ? d.quests : null);
  withStory(out, d.v >= 12 ? d.story : null);
  withBag(out, d.v >= 12 ? d.bag : null);
  withBuffs(out, d.v >= 12 ? d.buffs : null);
  withFavor(out, d.v >= 12 ? d.favor : null);
  withGarden(out, d.v >= 12 ? d.garden : null);
  withGacha(out, d.v >= 12 ? d.gacha : null);
  withCapsule(out, d.v >= 12 ? d.capsule : null);
  withFest(out, d.v >= 12 ? d.fest : null);
  withAch(out, d.v >= 12 ? d.ach : null);
  withMoney(out, d.v >= 12 ? d.money : null);
  if (d.moveKit === true) out.moveKit = true;   // chỉ ghi khi có, để ván cũ đọc ra y như trước (kiem-gio.mjs)
  if (d.stock && typeof d.stock === "object" && !Array.isArray(d.stock)) out.stock = d.stock;   // PR 2 nhuộm: từng cái của mỗi món (index.html lọc lại bằng cleanStock)
  if (out.place.where === "home" && out.house.bought) out.place = { where: "house", x: null };   // 12/12 (Clair): có Maple House thì đã trả phòng trọ
  if (INSIDE.includes(out.place.where) && !out.house.bought) out.place = out.place.where === "sewing" && out.story?.g?.c6Room ? { where: "boutique", x: null } : { where: "lane", x: null };   // C6.3: phòng may mượn sau Lumi Boutique (Chapter 6) thì nạp lại ở tiệm
  return out;
}

// ---------- sao lưu ra file / mở file (cách làm lấy từ Sunny Farm) ----------
export function backupName(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `fashionista-backup-${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}.json`;
}
export const backupText = (save) => JSON.stringify({ game: "fashionista", ...save }, null, 1);

// đọc chữ trong file sao lưu; không đúng thì trả null
export function parseBackup(text) {
  try {
    const d = JSON.parse(text);
    if (d && d.game && d.game !== "fashionista") return null;
    return readSave(d);
  } catch (e) { return null; }
}

export function backupNote(now = Date.now(), at = 0) {
  if (!at) return "No backup yet.";
  const d = Math.floor((now - at) / 864e5);
  return `Last backup: ${d <= 0 ? "today" : d === 1 ? "yesterday" : d + " days ago"}${d >= 7 ? " · time for a new one" : ""}.`;
}
