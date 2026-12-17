// Danh mục code tặng quà của Fashionista (07/12/2026, 09/12 mở rộng: tặng được mọi thứ). Logic chung ở ../../chung/ma-qua.js.
// Mỗi dòng: h = băm của code (không ghi code thật ở đây), gift = quà, until/from = hạn dùng theo ngày thật (tính cả ngày đó).
// Quà (bỏ trống loại nào thì không tặng loại đó):
//   coins: xu · fans: người theo dõi
//   items: ["ô/tên", ...] trang phục trong kho.js, kể cả đồ giới hạn (món đã có thì bù ITEM_OWNED_COINS xu)
//   pearl: vé máy đặc biệt Maison Pearl · capsule: vé máy thường Lumi Capsule
//   shards: { gala: 10 } mảnh của set trên máy đặc biệt (id banner trong song/gacha.js)
//   plans: ["ô/tên", ...] bản vẽ món may được (09/12: mọi bậc; món đã có / đã có bản vẽ thì bù xu)
//   fabric: { lace: 3 } vải phòng may (cotton, denim, lace, silk, wool, tulle)
//   bag: { sd_rose: 5 } món vào túi: hạt "sd_<hoa>", hoa "fl_<hoa>", món quán (latte...), quà tặng (wreath)
// Thêm code mới: mở games/chung/tao-ma-qua.html, gõ code + chọn quà, chép dòng nó in ra vào danh sách dưới (hướng dẫn: games/chung/HUONG-DAN-MA-QUA.md).
// Ghi chú cho người làm (không phải code): "note" chỉ để nhớ code này phát cho dịp nào.
import { checkCode, cleanUsed } from "../../chung/ma-qua.js";
import { FABRICS, isSewable, addFabric, givePlan } from "./may.js";
import { known, addItem } from "./tui.js";
import { bannerOf, giveTickets as givePearl } from "./gacha.js";
import { giveTickets as giveCapsule } from "./gacha-thuong.js";

export const GAME = "fashionista";
export const ITEM_OWNED_COINS = 100;   // tạm, chờ Clair

export const CODES = [
  { note: "mẫu: quà chào bạn mới", h: "030e8a2d4f9c81a21dae7b7bdeb1ff41d2e04bf4256521316ae6f89134c6b345", gift: { coins: 500, items: ["dress/idolDress"] } },
  { note: "mẫu: Noel 2026", h: "554e6992b0b23dbe9d6ca79b917e1baef36096cf5aa66ec3d7b75db60e76afd7", gift: { coins: 300, fans: 1000, items: ["dress/fairyDress"] }, until: "2026-12-31" },
  { note: "mã test", h: "da1d416f3f47da4f626c31f47ccda02eb636e97e334605062f87dacdf9af7f4e", gift: {coins: 2000, fans: 500}, until: "2026-12-08" },
  { note: "mã test", h: "64fb88476daa081bd77ca155f4e814246769a87a1b7b768fafa2924fc60d52e0", gift: {coins: 2000, fans: 2000, items: ["dress/fantasyDress","shoes/fantasy","hat/veilLong"]}, until: "2026-12-08" },
  { note: "mã test", h: "984aa37f5ec0d09e9c9dcd9b435ec9f0b48297acd02ce7636425e5141a792b45", gift: {fans: 10000}, until: "2026-12-08" },
  { note: "Mã test để Clair tự test game", h: "e01980cd2900ebcd9be0f374bb8aa33177619cef79f5be04e5974e3d71ab4eb1", gift: {"coins":4500,"fans":10000,"pearl":50,"capsule":50,"shards":{"gala":9,"virtual":9}}, from: "2026-12-09", until: "2026-12-12" },
    { note: "support", h: "cbac975eed926956271b8af9c25b1a6ea29b67391d33d5f992fd499db8c999c7", gift: {"coins":10000} }, 
    { note: "support", h: "bc5f66b2191ee362679f0dd7348415599c9f451efe2058b5d2bb7b83d025f4f0", gift: {"coins":10000,"items":["hair/wolf","socks/crossGarter"]} },
  { note: "17/12 vé quay cả hai máy", h: "933c2be4ea69591883979b4e063fcae584bca3824d824d3d3617cb3a537071cc", gift: { pearl: 10, capsule: 10 } },
  { note: "17/12 vé máy đặc biệt Maison Pearl", h: "c137e32290504a695b7d88e637fc58649b323f5c728c45de40fdcee826a5a3e7", gift: { pearl: 30 } },
  { note: "17/12 vé máy thường Lumi Capsule", h: "05d7bdfed645f2fcad55d890cd16ff38b14e4589debeea48b4246b058d050c8f", gift: { capsule: 30 } },
];

export { cleanUsed };
export const checkGift = (code, used, date) => checkCode(GAME, code, CODES, used, date);

// Tính quà thật sự nhận. st = { owned, sew, bag, gacha, capsule, day } (ván hiện tại, không sửa tại chỗ).
// Món/bản vẽ đã có (hoặc mã sai) thì đổi ra xu; loại vải, món túi, banner không có thì bỏ qua.
// Trả { coins, fans, items: [mã mới], plans: [mã], pearl, capsule, shards: {banner: n}, fabric: {vải: n}, bag: {món: n},
//       swapped: số món đổi ra xu, state: { owned, sew, bag, gacha, capsule } mới }
const num = (v, max = 1e6) => (Number.isFinite(+v) ? Math.max(0, Math.min(max, Math.floor(+v))) : 0);
const pairs = (o) => (o && typeof o === "object" && !Array.isArray(o) ? Object.entries(o).map(([k, v]) => [k, num(v, 999)]).filter(([, n]) => n > 0) : []);
export function giftResult(gift, st, catalog) {
  const byCode = new Map(catalog.map((c) => [c.code, c])), own = new Set(st.owned), items = [], plans = [];
  let { sew, bag, gacha, capsule } = st, coins = num(gift.coins), swapped = 0;
  for (const code of gift.items || []) {
    if (byCode.has(code) && !own.has(code)) { own.add(code); items.push(code); }
    else { coins += ITEM_OWNED_COINS; swapped++; }
  }
  for (const code of gift.plans || []) {
    const c = byCode.get(code);
    if (c && isSewable(c) && !own.has(code) && !sew.plans.includes(code)) { sew = givePlan(sew, code); plans.push(code); }
    else { coins += ITEM_OWNED_COINS; swapped++; }
  }
  const fabric = Object.fromEntries(pairs(gift.fabric).filter(([k]) => FABRICS.includes(k)));
  if (Object.keys(fabric).length) sew = addFabric(sew, fabric);
  const bagGot = Object.fromEntries(pairs(gift.bag).filter(([k]) => known(k)));
  for (const [id, n] of Object.entries(bagGot)) bag = addItem(bag, id, st.day, n);
  const pearl = num(gift.pearl, 999), cap = num(gift.capsule, 999);
  if (pearl) gacha = givePearl(gacha, pearl);
  if (cap) capsule = giveCapsule(capsule, cap);
  const shards = Object.fromEntries(pairs(gift.shards).filter(([k]) => bannerOf(k)));
  if (Object.keys(shards).length) gacha = { ...gacha, shards: { ...gacha.shards, ...Object.fromEntries(Object.entries(shards).map(([k, n]) => [k, Math.min(9999, (gacha.shards[k] || 0) + n)])) } };
  return { coins, fans: num(gift.fans), items, plans, pearl, capsule: cap, shards, fabric, bag: bagGot, swapped,
    state: { owned: own, sew, bag, gacha, capsule } };
}
