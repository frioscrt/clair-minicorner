// Lumi Sparkle: màn làm quảng cáo = lật hình tìm cặp. Không vẽ gì, chạy được trong node; Fashionista import lại được.
// Thẻ là ảnh các món của bộ sưu tập vừa gom (4 món Lina chọn đúng) + món hợp trend khác cho đủ số cặp.
import { CATS, fits, shuffle, rng } from "./bo-suu-tap.js";

// chọn món cho thẻ: món đúng của bộ trước, thiếu thì lấy thêm món hợp trend trong tiệm
export function cardItems(col, st, pairs, seed) {
  const r = rng(seed), out = [...new Set(col.questions.map((q) => q.answer))];
  const more = shuffle(r, CATS.flatMap((c) => st[c.k]).filter((it) => fits(it, col.tags) && !out.includes(it.code)));
  for (const it of more) { if (out.length >= pairs) break; out.push(it.code); }
  return out.slice(0, pairs);
}
// bàn lật: mỗi món hai thẻ, xáo trộn
export function newBoard(codes, miss, seed) {
  const r = rng(seed);
  const cards = shuffle(r, codes.flatMap((c) => [c, c])).map((code) => ({ code, open: false, done: false }));
  return { cards, miss, missed: 0, first: null, second: null, pairs: codes.length, found: 0, state: "play" };
}
// lật thẻ i. Trả về việc vừa xảy ra:
//   "open" mở thẻ đầu · "pair" đúng cặp · "wrong" sai (hai thẻ còn mở, gọi hide() để úp lại)
//   "win" đủ cặp · "lose" hết lượt sai · null không làm gì (thẻ đã mở, đang chờ úp, ván đã xong)
export function flip(b, i) {
  const c = b.cards[i];
  if (b.state !== "play" || !c || c.open || c.done || b.second != null) return null;
  c.open = true;
  if (b.first == null) { b.first = i; return "open"; }
  const a = b.cards[b.first];
  if (a.code === c.code) {
    a.done = c.done = true; b.first = null; b.found++;
    if (b.found >= b.pairs) { b.state = "win"; return "win"; }
    return "pair";
  }
  b.second = i; b.missed++;
  if (b.missed >= b.miss) { b.state = "lose"; return "lose"; }
  return "wrong";
}
// úp lại hai thẻ sai
export function hide(b) {
  if (b.second == null) return;
  b.cards[b.first].open = false; b.cards[b.second].open = false; b.first = null; b.second = null;
}
// lưới bày thẻ: 6 cặp 4×3, 8 cặp 4×4, 10 cặp 5×4
export const gridFor = (pairs) => (pairs <= 6 ? [4, 3] : pairs <= 8 ? [4, 4] : [5, 4]);
