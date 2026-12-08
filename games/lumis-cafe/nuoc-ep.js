// Ca ở quầy nước ép của Coral (Fashionista Chapter 3 "Barefoot Days", C3.3 phần 2, 08/12/2026).
// Chạy bằng chính game quán này ở chế độ ca: ?shift=1&bar=juice. Bản chốt: "cách chơi lấy lại ca ở quán Mira,
// khách chậm hơn, có khách thích tám chuyện (ông Fisher). Lương thấp hơn ca Rose."
// Chỉ dữ liệu + phép tính, không vẽ, không đọc ván (Fashionista nạp file này trong song/lam-them.js để tính cấp việc).
// Mọi con số là số TẠM chờ Clair chốt.

// 3 món của quầy (cùng món Lina gọi khi làm khách ở quầy, hình lấy từ Fashionista song/ve-mon.js):
// sinh tố xoài = ly cao + xoài + đá · nước ép dưa hấu = ly cao + dưa hấu · nước dừa = lấy một trái trong giỏ dừa
export const JUICE_MENU = ["mango", "melon", "coconut"];

// cấp việc theo tổng khách đã phục vụ ở quầy; ít khách hơn quán Mira (4 → 8)
export const LEVELS = [
  { at: 0, guests: 4 },
  { at: 12, guests: 5 },
  { at: 30, guests: 6 },
  { at: 55, guests: 7 },
  { at: 85, guests: 8 },
];
export function levelOf(served = 0) {
  let i = 0;
  while (i + 1 < LEVELS.length && served >= LEVELS[i + 1].at) i++;
  const next = LEVELS[i + 1] || null;
  return { level: i + 1, guests: LEVELS[i].guests, from: LEVELS[i].at, to: next ? next.at : null };
}

// nhịp khách chậm của bãi biển: khách đầu sau 3 giây, sau đó cách nhau 15–23 giây, hàng tối đa 2 người
// (quán Mira: 9–16 giây, hàng 3 người). Quầy trống thì khách kế tới trong 8 giây (quán Mira 3 giây): có lúc đứng nghe sóng. Khách đi bộ chậm hơn, chịu chờ lâu hơn trước khi bớt tip.
export const PACE = { first: 3, maxQ: 2, empty: 8, retry: 3, gap: (r) => 15 + r() * 8 };
export const TIP_STEPS = [25, 45, 65];
export const WALK = 45;   // điểm ảnh mỗi giây (quán Mira 70)

// ông Fisher: mỗi ca có một lần, là khách thứ FISHER_AT. Tới quầy thì ông kể chuyện chiếc thuyền trước,
// Lina chạm ông để nghe hết (trong lúc nghe mọi thứ dừng, khách không mất tim), rồi ông mới gọi đúng một ly và luôn tip đủ 3.
export const FISHER_AT = 2;
export const FISHER_TIP = 3;
// chuyện hôm nay: mỗi ca một chuyện, xoay vòng theo số ca đã làm (chữ ở chu.js "fisher.talks")
export const fisherTalk = (n, count) => ((n % count) + count) % count;
// món ông gọi: xoay vòng theo số ca (ca đầu sinh tố xoài)
export const fisherOrder = (n) => JUICE_MENU[((n % JUICE_MENU.length) + JUICE_MENU.length) % JUICE_MENU.length];
