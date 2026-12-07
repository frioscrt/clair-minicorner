// Danh mục code tặng quà của Fashionista (07/12/2026). Logic chung ở ../../chung/ma-qua.js.
// Mỗi dòng: h = băm của code (không ghi code thật ở đây), gift = quà, until/from = hạn dùng theo ngày thật (tính cả ngày đó).
//   gift.coins: xu · gift.fans: người theo dõi · gift.items: mã món "ô/tên" trong kho.js (món đã có thì bù ITEM_OWNED_COINS xu).
// Thêm code mới: mở games/chung/tao-ma-qua.html, gõ code + quà, chép dòng nó in ra vào danh sách dưới.
// Ghi chú cho người làm (không phải code): "note" chỉ để nhớ code này phát cho dịp nào.
import { checkCode, cleanUsed } from "../../chung/ma-qua.js";

export const GAME = "fashionista";
export const ITEM_OWNED_COINS = 100;   // tạm, chờ Clair

export const CODES = [
  { note: "mẫu: quà chào bạn mới", h: "030e8a2d4f9c81a21dae7b7bdeb1ff41d2e04bf4256521316ae6f89134c6b345", gift: { coins: 500, items: ["dress/idolDress"] } },
  { note: "mẫu: Noel 2026", h: "554e6992b0b23dbe9d6ca79b917e1baef36096cf5aa66ec3d7b75db60e76afd7", gift: { coins: 300, fans: 1000, items: ["dress/fairyDress"] }, until: "2026-12-31" },
  { note: "mã test", h: "da1d416f3f47da4f626c31f47ccda02eb636e97e334605062f87dacdf9af7f4e", gift: {coins: 2000, fans: 500}, until: "2026-12-08" },
  { note: "mã test", h: "64fb88476daa081bd77ca155f4e814246769a87a1b7b768fafa2924fc60d52e0", gift: {coins: 2000, fans: 2000, items: ["dress/fantasyDress","shoes/fantasy","hat/veilLong"]}, until: "2026-12-08" },
  { note: "mã test", h: "984aa37f5ec0d09e9c9dcd9b435ec9f0b48297acd02ce7636425e5141a792b45", gift: {fans: 10000}, until: "2026-12-08" },
];

export { cleanUsed };
export const checkGift = (code, used, date) => checkCode(GAME, code, CODES, used, date);

// Tính quà thật sự nhận: món chưa có thì vào tủ, món đã có (hoặc mã sai) thì đổi ra xu. Không sửa owned cũ.
// Trả { coins, fans, items: [mã mới], swapped: số món đổi ra xu, owned: Set mới }
export function giftResult(gift, owned, catalog) {
  const real = new Set(catalog.map((c) => c.code)), own = new Set(owned), items = [];
  let coins = Math.max(0, Math.floor(+gift.coins || 0)), swapped = 0;
  for (const code of gift.items || []) {
    if (real.has(code) && !own.has(code)) { own.add(code); items.push(code); }
    else { coins += ITEM_OWNED_COINS; swapped++; }
  }
  return { coins, fans: Math.max(0, Math.floor(+gift.fans || 0)), items, swapped, owned: own };
}
