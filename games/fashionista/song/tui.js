// L.3 Túi đồ chung (Clair chốt 07/12): một túi cho mọi món dùng được: món quán cà phê bây giờ; hoa, hạt, quà tặng sau này.
// Vườn hoa (L.7), tặng quà (5.4) dùng lại túi này, không làm túi thứ hai: thêm loại món vào KINDS + ITEMS là xong.
// Chỉ dữ liệu + phép tính, không vẽ, để kiểm bằng máy (song/kiem-tui.mjs).
//
// Ván lưu: bag = { v: 1, open: đã từng có món (nút Túi hiện từ đó), items: [{ id, day }] } — mỗi món một dòng, day = ngày game nhận được.
// Món có hạn (món quán): nhận ngày d thì dùng được tới hết ngày d + SPOIL_DAYS − 1, sang ngày d + SPOIL_DAYS thì hỏng
// (Clair chốt 07/12 "để quá 3 ngày thì hỏng"; Mira dặn "đừng bỏ quên trong đó ba ngày"). Món hỏng chỉ bỏ đi được.
import { MENU } from "./mon-quan.js";
import { isFlower, isSeed } from "./vuon.js";

export const SPOIL_DAYS = 3;
// loại món: spoils = có hạn dùng
// gift: quà tặng không hỏng, không ăn uống được, chỉ để tặng (C3.3 phần 3: vòng hoa dại Willow kết, bản nhỏ của 5.4)
// flower: hoa hái ở vườn (L.7), tươi 3 ngày như món quán; seed: gói hạt, không hỏng, chỉ để gieo
export const KINDS = { cafe: { spoils: true }, gift: { spoils: false }, flower: { spoils: true }, seed: { spoils: false } };
export const GIFTS = ["wreath"];
export const kindOf = (id) => (MENU[id] ? "cafe" : GIFTS.includes(id) ? "gift" : isFlower(id) ? "flower" : isSeed(id) ? "seed" : null);
export const known = (id) => !!kindOf(id);

export const defaultBag = () => ({ v: 1, open: false, items: [] });
const int = (v) => (Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : 0);
export function cleanBag(x) {
  const out = defaultBag();
  if (!x || typeof x !== "object") return out;
  out.open = !!x.open;
  if (Array.isArray(x.items)) out.items = x.items.filter((it) => it && known(it.id)).map((it) => ({ id: it.id, day: int(it.day) }));
  if (out.items.length) out.open = true;
  return out;
}
// còn dùng được mấy ngày (tính cả hôm nay); 0 = hỏng; Infinity = không có hạn
export function daysLeft(it, today) {
  if (!KINDS[kindOf(it.id)]?.spoils) return Infinity;
  return Math.max(0, SPOIL_DAYS - (today - it.day));
}
export const spoiled = (it, today) => daysLeft(it, today) === 0;

export function addItem(bag, id, day, n = 1) {
  if (!known(id) || n < 1) return bag;
  return { ...bag, open: true, items: [...bag.items, ...Array.from({ length: n }, () => ({ id, day }))] };
}
// gộp thành ô để hiện: cùng món + cùng số ngày còn lại thì chung một ô. Món hỏng gộp riêng theo món, xếp cuối.
export function stacks(bag, today) {
  const map = new Map();
  for (const it of bag.items) {
    const left = daysLeft(it, today), key = it.id + ":" + left;
    const s = map.get(key) || { id: it.id, left, spoiled: left === 0, n: 0 };
    s.n++; map.set(key, s);
  }
  return [...map.values()].sort((a, b) => (a.spoiled - b.spoiled) || (a.left - b.left) || a.id.localeCompare(b.id));
}
export const count = (bag, id, today) => bag.items.filter((it) => it.id === id && !spoiled(it, today)).length;
// dùng một món còn tốt (món sắp hỏng dùng trước). Trả { ok, bag }
export function useItem(bag, id, today) {
  let best = -1;
  bag.items.forEach((it, i) => { if (it.id === id && !spoiled(it, today) && (best < 0 || it.day < bag.items[best].day)) best = i; });
  if (best < 0) return { ok: false, bag };
  return { ok: true, bag: { ...bag, items: bag.items.filter((_, i) => i !== best) } };
}
// bỏ hết món hỏng của một loại (id) hoặc mọi món hỏng (id bỏ trống). Trả { n: số món bỏ, bag }
export function tossSpoiled(bag, today, id = null) {
  const keep = bag.items.filter((it) => !(spoiled(it, today) && (!id || it.id === id)));
  return { n: bag.items.length - keep.length, bag: { ...bag, items: keep } };
}
// món sắp hỏng hôm nay (còn đúng 1 ngày): để nhắc lúc sáng
export const lastDay = (bag, today) => bag.items.filter((it) => daysLeft(it, today) === 1).length;
