// Chữ kệ kỷ niệm L.10 (10/12/2026) + đổi bộ cho ma-nơ-canh. Nạp sau chu-thanh-tuu.js. Luật + hình ở song/ke-ky-niem.js.
import { STRINGS } from "./chu.js";

const ZONE = { vmarket: "Vintage Market", bbeach: "Boho Beach", goffice: "Glass Office", neon: "Neon Y2K" };
const en = {
  kkCup: "{name}'s trophy",
  kkCupHave: "Won the first time Lina beat {name}.",
  kkCupHow: "Beat {name} in a Runway battle at {where}.",
  kkCupWins: "Wins against {name}: {n}",
  kkRunway: "Lumi Runway", kkZone: ZONE,
  kkCover: "LUMI cover",
  kkCoverHave: "Lina on the cover of LUMI after winning Port Lumi Fashion Week.",
  kkCoverHow: "Win Port Lumi Fashion Week to make the cover of LUMI.",
  kkFwHave: "Port Lumi Fashion Week champion. Titles: {n}",
  kkFwKeep: "Reward for the achievement {ach}.",
  kkFwHow: "Win Port Lumi Fashion Week to take this trophy home.",
  kkKeepHave: "Reward for the gold tier of the achievement {ach}.",
  kkKeepHow: "Reach the top tier of the achievement {ach} to get this.",
  kkLocked: "Not yet",
  kkBoardSay: "Achievements done: {d}/{n}",
  mqPick: "Change look", mqPickTtl: "Mannequin {n}: pick a look", mqPickP: "Pick any look from My closet. Lina won't change clothes.",
  galleryLabel: "Lina's photo gallery: the best photo from each shoot with Kai, and the memory shelf at the end. Tap a frame or a trophy to look closer.",
  hintGallery: "Tap a frame to see the photo · Kai's camera opens Photo shoots · walk on to the memory shelf · yellow door to go back",
  mqDefault: "Back to look {n}", mqSet: "Mannequin {n} is wearing that look now.", mqNone: "Save looks in My closet first.",
};
const vi = {
  kkCup: "Cúp {name}",
  kkCupHave: "Có được khi Lina thắng {name} lần đầu.",
  kkCupHow: "Thắng {name} ở trận Runway tại {where}.",
  kkCupWins: "Số trận thắng {name}: {n}",
  kkRunway: "Lumi Runway", kkZone: ZONE,
  kkCover: "Bìa tạp chí LUMI",
  kkCoverHave: "Lina lên bìa LUMI sau khi vô địch Port Lumi Fashion Week.",
  kkCoverHow: "Vô địch Port Lumi Fashion Week thì được lên bìa LUMI.",
  kkFwHave: "Vô địch Port Lumi Fashion Week. Số lần vô địch: {n}",
  kkFwKeep: "Phần thưởng thành tựu {ach}.",
  kkFwHow: "Vô địch Port Lumi Fashion Week thì mang cúp này về.",
  kkKeepHave: "Phần thưởng bậc vàng của thành tựu {ach}.",
  kkKeepHow: "Đạt bậc cao nhất của thành tựu {ach} thì có món này.",
  kkLocked: "Chưa có",
  kkBoardSay: "Thành tựu đã đạt: {d}/{n}",
  mqPick: "Đổi bộ", mqPickTtl: "Ma-nơ-canh {n}: chọn bộ", mqPickP: "Chọn bộ nào trong Bộ đã lưu cũng được. Lina không thay đồ.",
  galleryLabel: "Phòng trưng bày ảnh của Lina: ảnh đẹp nhất của mỗi buổi chụp với Kai, cuối phòng là kệ kỷ niệm. Chạm khung ảnh hay cúp để xem kỹ.",
  hintGallery: "Chạm khung để xem ảnh · máy ảnh của Kai mở Buổi chụp · đi tiếp tới kệ kỷ niệm · cửa vàng để quay lại",
  mqDefault: "Về bộ {n}", mqSet: "Ma-nơ-canh {n} đã mặc bộ đó.", mqNone: "Lưu bộ đồ vào Bộ đã lưu trước đã.",
  acKeep: "Món kỷ niệm: {item} (đã bày ở kệ kỷ niệm trong phòng trưng bày)",
};
en.acKeep = "Keepsake: {item} (now on the memory shelf in the gallery)";

for (const [L, add] of [["en", en], ["vi", vi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
}
