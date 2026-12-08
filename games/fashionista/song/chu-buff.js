// Chữ buff trong ngày (5.2). Nạp SAU chu-mon-quan.js: trộn vào các bảng chữ đã có.
// Câu nào cũng là câu TẠM Claude viết (08/12), chờ Clair duyệt. Tên buff theo tờ 27 (Fast Walk, Quick Browse, More Followers, Double Shift).
import { STRINGS } from "./chu.js";

const en = {
  buffN: { walk: "Fast Walk", browse: "Quick Browse", fans: "More Followers", shift: "Double Shift" },
  buffD: { walk: "Lina walks faster", browse: "Browsing a rack takes half the time", fans: "+30% followers from today's post", shift: "One extra shift today, no booking needed" },
  buffGot: "{name} buff until bedtime!",
  buffSame: "I already have {name} today. I'll save this for tomorrow!",
  buffFull: "I already have two buffs today. I'll save this for tomorrow!",
  buffHud: "Today's buffs (until bedtime)",
  buffNone: "No buff",
  postBoost: "+{n} thanks to More Followers",
  extraTtl: "Double Shift",
  extraQ: "Work an extra shift at {shop}?",
  extraP: "Double Shift lets me start right now, no booking. {h} hours, done at {t}.",
  extraLate: "Too late for an extra shift today: it has to end by 9:00 PM.",
  extraBooked: "I should do my booked shift at {shop} first.",
  payExtra: "Extra shift (Double Shift)",
};
const vi = {
  buffN: { walk: "Đi nhanh", browse: "Lục nhanh", fans: "Thêm follower", shift: "Ca đôi" },
  buffD: { walk: "Lina đi nhanh hơn", browse: "Lục một kệ chỉ mất nửa thời gian", fans: "Bài đăng hôm nay thêm 30% follower", shift: "Làm thêm một ca trong ngày, không cần hẹn" },
  buffGot: "Có buff {name} tới lúc đi ngủ!",
  buffSame: "Hôm nay mình có {name} rồi. Để dành mai nha!",
  buffFull: "Hôm nay có đủ 2 buff rồi. Món này để dành mai nha!",
  buffHud: "Buff hôm nay (tới lúc đi ngủ)",
  buffNone: "Không có buff",
  postBoost: "+{n} nhờ buff Thêm follower",
  extraTtl: "Ca đôi",
  extraQ: "Làm thêm một ca ở {shop} không?",
  extraP: "Có Ca đôi nên vào ca luôn, không cần hẹn. Làm {h} tiếng, xong lúc {t}.",
  extraLate: "Giờ này làm thêm ca thì quá 9 giờ tối mất. Thôi để hôm khác.",
  extraBooked: "Làm ca đã hẹn ở {shop} trước đã.",
  payExtra: "Ca thêm (Ca đôi)",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
