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

// ================= Nâng cấp ca quầy (gói B, Clair chốt 08/12/2026) =================
// Giữ tinh thần "đừng vội": không thêm áp lực giờ, thêm thao tác tay (máy xay, chặt dừa), món theo cấp, đồ trang trí ly,
// việc nhỏ lúc quầy vắng (vỏ sò, lau quầy, xếp trái cây) và nhịp biển (đợt sóng đẹp, nắng dần về trưa). Mọi số là TẠM.

// món theo cấp việc: cấp 1 ba món gốc · cấp 2 thêm nước chanh dây · cấp 3 thêm sinh tố Hoàng hôn · cấp 4+ thêm dứa nguyên trái
export const JUICE_ALL = ["mango", "melon", "coconut", "passion", "sunset", "pine"];
const MENU_AT = [3, 4, 5, 6, 6];
export const juiceMenuAt = (level = 1) => JUICE_ALL.slice(0, MENU_AT[Math.max(1, Math.min(MENU_AT.length, level)) - 1]);
// trái cây phải xay (bỏ vào máy xay, giữ nút xay, rồi rót vào ly) · thứ cho thẳng vào ly · đồ đựng phải chặt trước (3 nhát)
export const BLENDED = ["mango", "melon"];
export const DIRECT = ["ice", "passion"];
export const CHOP_CUPS = { nut: "coconut", pine: "pine" };
export const CHOPS = 3;

// máy xay: giữ nút, kim chạy từ 0 tới 1 trong BLEND_MS; thả tay thì xem kim đang ở vùng nào.
// lợn cợn (< 0.38) · mịn (0.38–0.72) · loãng (> 0.72). Giữ quá lâu kim dừng ở cuối (loãng). Thả quá sớm (< 0.1) = chưa xay.
export const BLEND_MS = 2600, BLEND_MIN = 0.1;
export const ZONES = { smooth: [0.38, 0.72] };
export const blendAt = (ms) => Math.max(0, Math.min(1, ms / BLEND_MS));
export function blendZone(p) {
  if (p < BLEND_MIN) return null;
  if (p < ZONES.smooth[0]) return "chunky";
  if (p <= ZONES.smooth[1]) return "smooth";
  return "runny";
}
// ly có lớp xay chưa mịn thì bớt 1 tim tip (vẫn bán được). Ông Fisher không chê.
export const tipAfterBlend = (hearts, bad) => Math.max(0, hearts - (bad > 0 ? 1 : 0));

// đồ trang trí ly: từ cấp 2, khoảng 40% khách đòi thêm một thứ (hiện trong bong bóng). Ly có đồ trang trí mà khách không đòi thì vẫn nhận.
export const DECOS = ["umbrella", "lime", "mint"];
export const DECO_FROM = 2, DECO_CHANCE = 0.4;
export function pickDeco(r, level) {
  if (level < DECO_FROM) return null;
  if (r() >= DECO_CHANCE) return null;
  return DECOS[Math.floor(r() * DECOS.length)];
}
export const decoOk = (want, has) => !want || want === has;

// nắng dần về trưa: ca chia 3 khúc theo số khách đã tới (9:00 · 10:30 · 12:00). Khúc cuối khách gọi món có đá gấp đôi.
export const ICY = ["mango", "passion"];
export const sunPhase = (arrived, total) => (total <= 0 ? 0 : arrived * 3 < total ? 0 : arrived * 3 < total * 2 ? 1 : 2);
export const clockOf = (arrived, total) => 9 * 60 + Math.round(Math.min(1, total ? arrived / total : 0) * 180);   // phút trong ngày, cho dòng giờ
export function pickJuice(r, menu, phase = 0) {
  const w = menu.map((id) => (phase >= 2 && ICY.includes(id) ? 2 : 1)), sum = w.reduce((a, b) => a + b, 0);
  let x = r() * sum;
  for (let i = 0; i < menu.length; i++) { x -= w[i]; if (x < 0) return menu[i]; }
  return menu[menu.length - 1];
}

// đợt sóng đẹp: khi khách thứ WAVE_OF (tính theo nửa ca) vừa tới, Coral lướt gần bờ, khách kế tới nhanh (WAVE_GAP giây) rồi lại thưa
export const waveAt = (total) => Math.max(2, Math.ceil(total / 2));
export const WAVE_GAP = 5, WAVE_SHOW = 12;   // giây

// lúc quầy vắng: vỏ sò lấp lánh hiện trên cát (tối đa 2 cái, cách 6–11 giây), 1/8 là vỏ hiếm.
// Ly giao xong để lại vết nước trên quầy (lau), cứ 3 lần lấy trái cây thì một trái lăn ra (xếp lại). Không có tiền, chỉ cho vui;
// vỏ sò gom về Fashionista (đếm trong ván), dùng vào việc gì chốt sau.
export const SHELLS = ["scallop", "spiral", "cowrie", "dollar", "star", "glass", "conch"];
export const RARE_SHELLS = ["pearl", "rainbow"];
export const SHELL_MAX = 2, RARE_CHANCE = 1 / 8;
export const shellGap = (r) => 6 + r() * 5;
export function pickShell(r) { return r() < RARE_CHANCE ? RARE_SHELLS[Math.floor(r() * RARE_SHELLS.length)] : SHELLS[Math.floor(r() * SHELLS.length)]; }
export const MESSY_EVERY = 3;
