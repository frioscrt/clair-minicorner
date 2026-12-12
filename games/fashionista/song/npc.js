// NPC có giờ giấc (Mốc 4 cuộc sống). Chỉ là dữ liệu và phép tính, không vẽ gì, để kiểm bằng máy (song/kiem-gio.mjs).
// Thêm NPC = thêm một mục vào NPCS: tên, gu (style thích), 4 bộ đồ theo mùa, bảng giờ, lời thoại hai thứ tiếng.
// base.tall ("lo" | "hi" | "top") và base.build ("m" = dáng nam): xem TALL trong lina-hd.js. Clair duyệt danh sách chiều cao 08/12.
// Bảng giờ viết thành danh sách: { days?, from, to, at, x }. days bỏ trống = mọi ngày (0 = thứ Hai … 6 = Chủ nhật).
// at: "cafe" | "bench" | "sea" | "park" | "shopFront" (đứng trên phố, x là chỗ đứng) hoặc "shop" (trong cửa hàng, không đứng trên phố).
// Ngoài các khung giờ thì NPC ở nhà, không thấy trên phố. Lỡ gặp thì hôm sau vẫn gặp, không mất gì.
import { dateOf, seasonOf, eventOn } from "./lich.js";
import { talkPts } from "./than.js";
export { cleanFriends, MAX_HEARTS } from "./than.js";   // 5.3: độ thân nằm ở song/than.js

// đồ chung của mọi NPC (giống DEFAULT_LOOK nhưng trống phụ kiện), từng NPC chỉ ghi chỗ khác
const BASE = {
  skin: "#ffe1cf", eye: "#4f8fd8", hair: { id: "long", color: "#b9805a" },
  top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: { id: "sneakers" },
  hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null,
};
const L = (o) => ({ ...BASE, ...o });

// Bà Doris (10/12, NHÁP chờ Clair duyệt): chủ căn hộ Lina thuê, chỉ hiện khi Lina nợ tiền nhà (tin nhắn + gõ cửa buổi sáng, song/sinh-hoat.js).
// Không có tim, lịch, không nằm trong NPCS. Tóc kẹp càng cua bạc, kính tròn, áo len cardigan xanh rêu, váy xếp ly dài.
export const DORIS_LOOK = L({ skin: "#f3d2bd", eye: "#6a5a4a", hair: { id: "clawUp", color: "#c8bcc6" }, glasses: { id: "round", colors: ["#7a5a4a"] },
  top: { id: "cardigan", colors: ["#8a9a6a"] }, skirt: { id: "midiPleated", colors: ["#6a4a5a"] }, socks: { id: "sheerTights" }, shoes: { id: "pumps", colors: ["#4a3a3a"] } });

// Vex (C5.2 tờ 64, Clair chọn bản nữ 09/12; C5.3 phần 2 dời từ song/mo-dau-5.js): giám đốc sáng tạo Ne.On, chỉ xuất hiện trong cảnh
// (Chapter 5 Đoạn 6 buổi thử âm thanh) + tin nhắn nhánh C, chưa có tim, lịch, không nằm trong NPCS.
// Bob bạch kim cắt lệch, mắt xanh ngọc, kính một mắt xanh hiện số, áo khoác bạc cổ cao, quần lilac ôm, bốt đế cao trắng.
export const VEX_LOOK = L({ skin: "#f1d6c8", eye: "#3fb8c8", hair: { id: "asym", color: "#e6e6f2" },
  top: { id: "bomber", colors: ["#d8dcea", "#5a4a8a", "#7fe3ef"] }, bottom: { id: "slim", colors: ["#c9b6ff"] }, shoes: { id: "platformBoots", colors: ["#fdfdff", "#e6e6f2", "#7fe3ef"] },
  glasses: { id: "monocle", colors: ["#7fe3ef"] }, earrings: { id: "stud", colors: ["#d8dcea"] } });
// Lọn tóc xanh ngọc bên phải màn hình (tủ đồ chưa có tóc hai màu): tô lại điểm tóc bạch kim trong một dải chéo của hình drawLina(VEX_LOOK).
// buf = điểm ảnh RGBA rộng w; put(x, y, màu) tô một điểm (cảnh phim tô lên canvas, game tô lên hình nhân vật).
export function vexStreak(buf, w, put) {
  for (let y = 14; y < 64; y++) for (let x = 40; x < 56; x++) {
    const i = (y * w + x) * 4; if (!buf[i + 3]) continue;
    const r = buf[i], gg = buf[i + 1], b = buf[i + 2], d = x - 44 - (y - 14) * 0.12;
    if (d >= 0 && d < 2.2 && Math.abs(r - gg) < 24 && b > 150 && r > 150) put(x, y, r > 220 ? "#aef0f8" : "#7fe3ef");
  }
}

// Dòng giờ có điều kiện (L.6 bản đầu, C3.3 phần 3): need = tên cờ thế giới game bật qua setWorld (index.html gọi mỗi nhịp).
//   "sunset": đang làm Đoạn 9 Chapter 3 (Mira, Willow ngồi quầy nước ép từ 16:00) · "ch3": đã xong Chapter 3.
//   C4.3: "fubuki" = Lina đã quen Fubuki hoặc đã qua Chapter 4 (trước đó Fubuki không đi lại ngoài phố, để lần gặp đầu là cảnh Đoạn 2)
//   · "c4meet": đang làm Đoạn 2 Chapter 4 · "ch3fubuki": đã xong Chapter 3 và đã quen Fubuki.
//   · "c4shoot": đang chờ chụp cho Maison Pearl (Chapter 4 Đoạn 6), Kai đứng ở đài phun nước Glass Office 19:00–21:00.
//   · "c4launch" / "c4night": đang làm Đoạn 8 (đêm ra mắt, Fubuki ở sảnh Glassway) / Đoạn 9 (Fubuki ở đài phun nước).
//   C6.3: "c6lookS" = đang chờ chụp lookbook Chương 6 mà chưa có Maple House (có nhà thì index.html tự vẽ Kai trong vườn).
// Sau Chapter 3, mỗi thứ Bảy Mira với Willow ngồi quầy nước ép của Coral (giờ TẠM 16:00–18:00, lúc Coral còn đứng quầy).
// at "bar": đứng cạnh ghế đẩu trước quầy (index.html vẽ sau mặt quầy, không bị quầy che). Đặt đầu bảng giờ để thắng các dòng thường.
let world = {};
export const setWorld = (w) => { world = w || {}; };
export const BAR_SEAT = { mira: 1392, willow: 1528 };   // hai ghế đẩu trước quầy nước ép (JUICE_X 1460 − 60 / + 40, đứng lệch ra ngoài ghế)
const BAR_DAYS = {
  mira: [{ need: "sunset", from: 16 * 60, to: 19 * 60, at: "bar", x: BAR_SEAT.mira, street: "bbeach" },
    { need: "ch3", days: [5], from: 16 * 60, to: 18 * 60, at: "bar", x: BAR_SEAT.mira, street: "bbeach" }],
  willow: [{ need: "sunset", from: 16 * 60, to: 19 * 60, at: "bar", x: BAR_SEAT.willow, street: "bbeach" },
    { need: "ch3", days: [5], from: 16 * 60, to: 18 * 60, at: "bar", x: BAR_SEAT.willow, street: "bbeach" }],
};
// L.6 (08/12): mỗi người một lịch riêng, mở sau Chapter 3 (need "ch3"), giờ + chỗ TẠM chờ Clair duyệt. Đặt đầu bảng giờ để thắng dòng thường.
// days: 0 = thứ Hai … 6 = Chủ nhật. Mira + Willow đã có thứ Bảy ở quầy nước ép (BAR_DAYS).
export const SPECIAL = {
  kai: [{ need: "c4shoot", from: 19 * 60, to: 21 * 60, at: "fountain", x: 1334, street: "goffice" },             // C4.3 Đoạn 6: chờ Lina chụp cho Maison Pearl
    { need: "c6lookS", from: 17 * 60, to: 19 * 60, at: "shopFront", x: 640 },                                  // C6.3 Đoạn 5: chưa có Maple House, chờ chụp lookbook trước Lumi Boutique
    { need: "ch3", days: [6], from: 8 * 60, to: 12 * 60, at: "bsea", x: 760, street: "bbeach" }],          // CN sáng ra Boho chụp bình minh
  rose: [{ need: "ch3", days: [6], from: 8 * 60, to: 11 * 60, at: "sea", x: 1100 }],                          // CN sáng đi dạo biển, tiệm vẫn mở trưa
  hazel: [{ need: "ch3", days: [0], from: 9 * 60, to: 12 * 60, at: "cafe", x: 840 }],                         // thứ Hai sạp nghỉ: ghé quán Mira
  wren: [{ need: "ch3", days: [0], from: 15 * 60, to: 17 * 60, at: "hut", x: 260, street: "bbeach" }],        // thứ Hai sạp nghỉ: mua sợi ở chòi Willow
  coral: [{ need: "ch3", days: [4], from: 19 * 60, to: 21 * 60, at: "bonfire", x: 1240, street: "bbeach" }],  // tối thứ Sáu ngồi lửa trại với Willow
  audrey: [{ need: "c4meet", from: 7 * 60, to: 21 * 60, at: "kiosk", x: 1100, street: "goffice" },             // C4.3: Chapter 4 Đoạn 2, Fubuki chờ Lina ở quầy cà phê
    { need: "c4launch", from: 19 * 60, to: 22 * 60, at: "lobby", x: 1176, street: "goffice" },                 // C4.3 Đoạn 8: đêm ra mắt, đứng cạnh máy gacha trong sảnh
    { need: "c4night", from: 19 * 60, to: 24 * 60, at: "fountain", x: 1384, street: "goffice" },               // C4.3 Đoạn 9: ngồi thành đài phun nước sau buổi ra mắt
    { need: "ch3fubuki", days: [6], from: 9 * 60, to: 11 * 60, at: "shopFront", x: 690 }],                    // CN sáng ghé Lumi Boutique (khi đã quen Fubuki)
  roxy: [{ need: "ch3", days: [5], from: 10 * 60, to: 12 * 60, at: "fountain", x: 900, street: "vmarket" }],  // thứ Bảy săn đồ Y2K cũ ở chợ
};
export const NPCS = [
  {
    id: "mira", name: "Mira", likes: ["cute", "casual"],
    base: { tall: "lo", skin: "#f6cdb2", eye: "#7a4a2a", hair: { id: "doubleBuns", color: "#5a3428" } },
    looks: {
      spring: { top: { id: "striped", colors: ["#fff6ea", "#ff8fab"] }, skirt: { id: "aline", colors: ["#c98d5e"] }, socks: { id: "crew", colors: ["#ffffff"] }, shoes: { id: "maryjane", colors: ["#e0485e"] } },
      summer: { dress: { id: "sundress", colors: ["#ffd86b"] }, shoes: { id: "espadrilles" }, clip: { id: "flower" } },
      autumn: { top: { id: "cardigan", colors: ["#e0913a"] }, skirt: { id: "pleated", colors: ["#8a5a3c"] }, socks: { id: "knee", colors: ["#fff6ea"] }, shoes: { id: "loafers" } },
      winter: { top: { id: "duffel", colors: ["#ff9fb8"] }, skirt: { id: "aline", colors: ["#7a4e30"] }, socks: { id: "opaque", colors: ["#5a3a4a"] }, shoes: { id: "snow" }, other: { id: "muffler", colors: ["#fff6ea"] } },
    },
    // Mira phụ quán cà phê: sáng ở quán, chiều ngồi ghế công viên, chạng vạng ngắm biển
    schedule: [
      ...BAR_DAYS.mira,
      { from: 7 * 60, to: 15 * 60, at: "cafe", x: 772 },
      { from: 15 * 60, to: 18 * 60, at: "bench", x: 1150 },
      { from: 18 * 60, to: 20 * 60, at: "sea", x: 1000 },
    ],
  },
  {
    id: "rose", name: "Madame Rose", likes: ["elegant", "vintage"],
    base: { tall: "hi", skin: "#ffe1cf", eye: "#8a4a7a", hair: { id: "bunLow", color: "#d9c9d6" }, glasses: { id: "catEye" }, necklace: { id: "pearl" } },
    looks: {
      spring: { dress: { id: "wrapFormal", colors: ["#8a3a5a"] }, shoes: { id: "pumps", colors: ["#3a2a3a"] } },
      summer: { dress: { id: "sheath", colors: ["#fff6ea"] }, shoes: { id: "kitten", colors: ["#c0508a"] }, hat: { id: "sunhat" } },
      autumn: { top: { id: "blazer", colors: ["#8a3a5a"] }, skirt: { id: "pencil", colors: ["#3a2a3a"] }, socks: { id: "sheerTights" }, shoes: { id: "pumps", colors: ["#3a2a3a"] } },
      winter: { top: { id: "woolcoat", colors: ["#5a2a40"] }, skirt: { id: "midiPleated", colors: ["#3a2a3a"] }, socks: { id: "black" }, shoes: { id: "kneeHigh", colors: ["#3a2a3a"] }, other: { id: "glovesShort", colors: ["#3a2a3a"] } },
    },
    // chủ Lumi Boutique: sáng tưới hoa trước tiệm, trưa tới tối đứng quầy trong tiệm
    schedule: [
      { from: 8 * 60, to: 12 * 60, at: "shopFront", x: 636 },   // 07/12: tiệm mở 8:00 nên Rose ra tưới hoa từ 8:00
      { from: 12 * 60, to: 21 * 60, at: "shop" },
    ],
  },
  {
    id: "kai", name: "Kai", likes: ["street", "sporty"],
    base: { tall: "hi", build: "m", skin: "#f6cdb2", eye: "#9a6236", hair: { id: "pxKaiHead", color: "#4a3442" }, necklace: { id: "camera" }, bag: { id: "crossbody", colors: ["#9a6a40", "#ffd36b"] } },   // 08/12 theo tờ 19 + 53: da sáng, tóc nâu tím, băng cá nhân, máy ảnh, túi nâu
    looks: {
      spring: { top: { id: "oversizedhoodie", colors: ["#3aa3b0"] }, bottom: { id: "cargoPants", colors: ["#c9b07a"] }, shoes: { id: "chunky", colors: ["#3a4a6a"] }, hat: { id: "capBack" } },
      summer: { top: { id: "tee", colors: ["#fff6ea"] }, bottom: { id: "cargoShorts", colors: ["#6a6a5a"] }, socks: { id: "crew" }, shoes: { id: "highTop" }, hat: { id: "bucket", colors: ["#3aa3b0"] } },
      autumn: { top: { id: "bomber", colors: ["#4a5a3a"] }, bottom: { id: "jeans" }, shoes: { id: "combat" }, hat: { id: "capBack" } },
      winter: { top: { id: "puffer", colors: ["#3aa3b0"] }, bottom: { id: "jogger", colors: ["#3a3440"] }, shoes: { id: "chunky" }, other: { id: "muffler", colors: ["#ffd86b"] } },
    },
    // nhiếp ảnh gia đường phố: sáng chụp biển, trưa ngồi quán, chiều chụp hoàng hôn ở công viên; Chủ nhật ngồi quán cả chiều
    schedule: [
      { days: [0, 1, 2, 3, 4, 5], from: 8 * 60, to: 13 * 60, at: "sea", x: 1206 },   // 07/12 Chapter 1: ra biển từ 8:00 (trước 10:00), số tạm
      { days: [0, 1, 2, 3, 4, 5], from: 13 * 60, to: 15 * 60, at: "cafe", x: 706 },
      { days: [0, 1, 2, 3, 4, 5], from: 16 * 60, to: 20 * 60, at: "park", x: 1062 },
      { days: [6], from: 13 * 60, to: 18 * 60, at: "cafe", x: 706 },
    ],
  },
  // phiên 3.4: bạn mới ở Vintage Market (mở cấp 2). street: "vmarket" = đứng trên phố Vintage Market (song/pho-3.js), không phải phố chính.
  {
    id: "hazel", name: "Hazel", likes: ["vintage", "boho"], zone: "vmarket",
    base: { skin: "#f3d2b8", eye: "#3fae86", hair: { id: "curlyLong", color: "#c95a4a" }, hat: { id: "beret", colors: ["#8a3a4a"] }, glasses: { id: "round" } },
    looks: {
      spring: { top: { id: "peterpan", colors: ["#fff3e0"] }, skirt: { id: "midiAline", colors: ["#7f9a6a"] }, socks: { id: "ribbed", colors: ["#fff3e0"] }, shoes: { id: "maryjane", colors: ["#7a4e30"] } },
      summer: { dress: { id: "puffSleeveDress", colors: ["#e9c27a"] }, shoes: { id: "tStrap", colors: ["#7a4e30"] }, bag: { id: "rattan" } },
      autumn: { top: { id: "cardigan", colors: ["#c9803a"] }, skirt: { id: "kilt", colors: ["#8a3a4a"] }, socks: { id: "argyle" }, shoes: { id: "loafers" } },
      winter: { top: { id: "peacoat", colors: ["#7a4e30"] }, skirt: { id: "maxiStraight", colors: ["#4a3a3a"] }, socks: { id: "opaque", colors: ["#5a3a4a"] }, shoes: { id: "laceUp", colors: ["#3a2a2a"] }, other: { id: "scarf", colors: ["#8a3a4a"] } },
    },
    // bán sạp đồ cổ dưới cổng chợ; chiều tối ngồi cạnh đài phun nước. Thứ Hai chợ nghỉ: chỉ ra đài phun nước buổi chiều.
    schedule: [
      { days: [1, 2, 3, 4, 5, 6], from: 9 * 60, to: 18 * 60, at: "stall", x: 200, street: "vmarket" },
      { days: [1, 2, 3, 4, 5, 6], from: 18 * 60, to: 20 * 60, at: "fountain", x: 848, street: "vmarket" },
      { days: [0], from: 14 * 60, to: 18 * 60, at: "fountain", x: 848, street: "vmarket" },
    ],
  },
  // L.5 (08/12): Wren đứng sạp vải ở Vintage Market (tờ 41). Thân hình Lina; tóc búi thấp đen (đuôi nhuộm chàm vẽ thêm ở wrenExtra), trâm gỗ, khăn cổ cam gỉ, áo lanh trắng ngà, quần ống rộng chàm, guốc gỗ
  {
    id: "wren", name: "Wren", likes: ["boho", "vintage"], zone: "vmarket",
    base: { tall: "hi", skin: "#b07850", eye: "#4a2e20", hair: { id: "lowBunMed", color: "#26202e" }, hat: { id: "hairStick", colors: ["#b07a40", "#4a5aa8", "#fff3e0"] } },
    looks: {
      spring: { top: { id: "oversized", colors: ["#f6eedc", "#f6eedc"] }, bottom: { id: "wideLeg", colors: ["#4a5aa8"] }, shoes: { id: "mules", colors: ["#9a6a40", "#7a4e30", "#c98d5e"] }, other: { id: "scarf", colors: ["#c9603a", "#f2b48a"] } },
      summer: { top: { id: "oversized", colors: ["#f6eedc", "#f6eedc"] }, bottom: { id: "culottes", colors: ["#4a5aa8"] }, shoes: { id: "mules", colors: ["#9a6a40", "#7a4e30", "#c98d5e"] }, other: { id: "scarf", colors: ["#c9603a", "#f2b48a"] } },
      autumn: { top: { id: "oversized", colors: ["#f6eedc", "#f6eedc"] }, bottom: { id: "wideLeg", colors: ["#4a5aa8"] }, shoes: { id: "mules", colors: ["#9a6a40", "#7a4e30", "#c98d5e"] }, other: { id: "scarf", colors: ["#c9603a", "#f2b48a"] } },
      winter: { top: { id: "chunkycardi", colors: ["#e8dcc4"] }, bottom: { id: "wideLeg", colors: ["#4a5aa8"] }, shoes: { id: "mules", colors: ["#9a6a40", "#7a4e30", "#c98d5e"] }, other: { id: "muffler", colors: ["#c9603a"] } },
    },
    // đứng quầy trong sạp; thứ Hai chợ nghỉ. street "wren" = trong sạp (song/sap-vai.js), không đứng ngoài phố.
    schedule: [{ days: [1, 2, 3, 4, 5, 6], from: 9 * 60, to: 18 * 60, at: "stall", x: 548, street: "wren" }],
  },
  // phiên 3.5a: bạn mới ở Boho Beach (mở cấp 3), tên Claude đặt tạm. Làm dreamcatcher, vòng hạt bán ở chòi macramé dưới cổng biển.
  {
    id: "willow", name: "Willow", likes: ["boho", "casual"], zone: "bbeach",
    base: { skin: "#d9a07a", eye: "#5a8a6a", hair: { id: "wavyLong", color: "#e8c07a" }, necklace: { id: "coin" }, bracelet: { id: "beaded" } },
    looks: {
      spring: { top: { id: "offshoulder", colors: ["#fff3e0"] }, skirt: { id: "tiered", colors: ["#c9734a"] }, shoes: { id: "espadrilles" }, tie: { id: "flower" } },
      summer: { dress: { id: "sundress", colors: ["#ffe48a"] }, shoes: { id: "moccasins" }, hat: { id: "sunhat" }, bag: { id: "rattan" } },
      autumn: { top: { id: "chunkycardi", colors: ["#c9803a"] }, skirt: { id: "maxiFlared", colors: ["#8fae7a"] }, shoes: { id: "western" }, earrings: { id: "tassel" } },
      winter: { top: { id: "poncho", colors: ["#c9734a"] }, bottom: { id: "flare", colors: ["#7a5a3a"] }, shoes: { id: "slouchy" }, other: { id: "shawl", colors: ["#fff3e0"] } },
    },
    // ngày ở chòi dưới cổng; chiều nằm võng giữa hai cây dừa; tối nhóm lửa trại trên bãi. Chủ nhật dậy muộn, chòi mở trưa.
    schedule: [
      ...BAR_DAYS.willow,
      { days: [0, 1, 2, 3, 4, 5], from: 10 * 60, to: 17 * 60, at: "hut", x: 200, street: "bbeach" },
      { days: [6], from: 12 * 60, to: 17 * 60, at: "hut", x: 200, street: "bbeach" },
      { days: [0, 1, 2, 3, 4, 5, 6], from: 17 * 60, to: 19 * 60, at: "hammock", x: 690, street: "bbeach" },
      { days: [0, 1, 2, 3, 4, 5, 6], from: 19 * 60, to: 22 * 60, at: "bonfire", x: 1186, street: "bbeach" },
    ],
  },
  // C3.3 (08/12): Coral, chủ quầy nước ép ở Boho Beach (tờ 45, Chapter 3). Sáng sớm đi lướt sóng, 9:00–18:00 đứng sau quầy (CORAL_X ở song/pho-4.js).
  // Tạp dề xanh bạc hà vẽ chồng lên thân hình (coralApron ở song/mo-dau-3.js). Gu, bộ mùa thu/đông là TẠM, chờ Clair duyệt.
  {
    id: "coral", name: "Coral", likes: ["sporty", "boho"], zone: "bbeach",
    base: { skin: "#d9a070", eye: "#7a4a28", hair: { id: "bunHigh", color: "#4a3022" }, tie: { id: "scrunchie", colors: ["#ff8f7a"] }, necklace: { id: "pearl" } },
    looks: {
      spring: { top: { id: "tee", colors: ["#ff8f7a", "#ffffff"] }, bottom: { id: "denimShorts" }, shoes: { id: "slides", colors: ["#ff8f7a"] } },
      summer: { top: { id: "tee", colors: ["#ff8f7a", "#ffffff"] }, bottom: { id: "denimShorts" }, shoes: { id: "slides", colors: ["#ff8f7a"] } },
      autumn: { top: { id: "hoodie", colors: ["#4fb7c3"] }, bottom: { id: "denimShorts" }, shoes: { id: "slides", colors: ["#ff8f7a"] } },
      winter: { top: { id: "puffer", colors: ["#ff8f7a"] }, bottom: { id: "flare", colors: ["#5a7aa8"] }, shoes: { id: "sneakers" } },
    },
    schedule: [{ from: 9 * 60, to: 18 * 60, at: "juice", x: 1440, street: "bbeach" }],
  },
  // phiên 3.6a: bạn mới ở Glass Office (mở cấp 4), tên Claude đặt tạm. Làm PR cho nhãn hàng trong toà Glassway (3.6b: nhãn hàng gửi hộp quà).
  {
    id: "audrey", name: "Fubuki", likes: ["office", "elegant"], zone: "goffice",
    base: { tall: "hi", skin: "#e8b896", eye: "#4a5a8a", hair: { id: "sideBob", color: "#2a2030" }, earrings: { id: "pearlStud" }, bag: { id: "handbag", colors: ["#ffc2d1"] } },
    looks: {
      spring: { top: { id: "blazer", colors: ["#c9b6ff"] }, skirt: { id: "pencil", colors: ["#4a5a8a"] }, shoes: { id: "pointed" } },
      summer: { dress: { id: "sheath", colors: ["#bfe8ff"] }, shoes: { id: "mules" }, glasses: { id: "halfRim" } },
      autumn: { top: { id: "trench", colors: ["#e0c49a"] }, bottom: { id: "culottes", colors: ["#4a5a8a"] }, shoes: { id: "loafers" } },
      winter: { top: { id: "woolcoat", colors: ["#fdfdff"] }, bottom: { id: "slim", colors: ["#5a3a4a"] }, shoes: { id: "chelsea" }, other: { id: "scarf", colors: ["#ffc2d1"] } },
    },
    // ngày thường: sáng mua cà phê ở quầy, trưa ăn trên ghế dài, tối ngồi đài phun nước. Thứ Bảy dậy muộn; Chủ nhật đọc sách trên ghế.
    schedule: [
      { need: "fubuki", days: [0, 1, 2, 3, 4], from: 8 * 60, to: 10 * 60, at: "kiosk", x: 1100, street: "goffice" },
      { need: "fubuki", days: [0, 1, 2, 3, 4], from: 12 * 60, to: 14 * 60, at: "bench", x: 650, street: "goffice" },
      { need: "fubuki", days: [0, 1, 2, 3, 4], from: 18 * 60, to: 20 * 60, at: "fountain", x: 1392, street: "goffice" },
      { need: "fubuki", days: [5], from: 10 * 60, to: 13 * 60, at: "kiosk", x: 1100, street: "goffice" },
      { need: "fubuki", days: [5], from: 15 * 60, to: 19 * 60, at: "fountain", x: 1392, street: "goffice" },
      { need: "fubuki", days: [6], from: 11 * 60, to: 16 * 60, at: "bench", x: 650, street: "goffice" },
    ],
  },
  // phiên 3.7a: bạn mới ở Neon Y2K (mở cấp 5), tên Claude đặt tạm. DJ nghiệp dư, sống về đêm (3.7b: sân khấu sự kiện đêm).
  {
    id: "roxy", name: "Roxy", likes: ["y2k", "street"], zone: "neon",
    base: { tall: "lo", skin: "#d9a07a", eye: "#7a4ab8", hair: { id: "wolf", color: "#c9b6ff" }, earrings: { id: "hoop" }, necklace: { id: "chokerPlain", colors: ["#5a3a4a"] }, clip: { id: "star" } },
    looks: {
      spring: { top: { id: "crop", colors: ["#ff6fae"] }, bottom: { id: "baggy", colors: ["#d8dcea"] }, shoes: { id: "platformSneakers" } },
      summer: { top: { id: "halter", colors: ["#7fe8ff"] }, skirt: { id: "mini", colors: ["#c9b6ff"] }, shoes: { id: "platformHeels" }, glasses: { id: "sunClassic" } },
      autumn: { top: { id: "croppedhoodie", colors: ["#c8f07a", "#fdfdff"] }, skirt: { id: "cargoSkirt", colors: ["#5a4a8a"] }, socks: { id: "knee", colors: ["#fdfdff"] }, shoes: { id: "platformBoots" } },
      winter: { top: { id: "puffer", colors: ["#ff6fae"] }, bottom: { id: "trackPants", colors: ["#3a2f5a", "#fdfdff"] }, shoes: { id: "chunky" } },
    },
    // chiều ra buồng chụp ảnh, chạng vạng mua đồ ăn ở xe, tối tập DJ trên sân khấu. Cuối tuần ở sân khấu tới khuya.
    schedule: [
      { days: [0, 1, 2, 3, 4], from: 15 * 60, to: 18 * 60, at: "booth", x: 984, street: "neon" },
      { days: [0, 1, 2, 3, 4, 5, 6], from: 18 * 60, to: 20 * 60, at: "truck", x: 1268, street: "neon" },
      { days: [0, 1, 2, 3, 4], from: 20 * 60, to: 23 * 60, at: "stage", x: 1212, street: "neon" },
      { days: [5, 6], from: 13 * 60, to: 18 * 60, at: "booth", x: 984, street: "neon" },
      { days: [5, 6], from: 20 * 60, to: 24 * 60, at: "stage", x: 1212, street: "neon" },
    ],
  },
  // 10/12 (C6.3 điểm 8): Bella, It Girl của Port Lumi, thành bạn có tim sau Chương 6 (need "ch6"). Nhánh A, C quen ngay lúc chọn ở Đoạn 8;
  // nhánh B quen khi gặp lại ở quảng trường (lần chạm đầu nói câu intro). Dáng giống đối thủ Bella (song/thi.js); bộ thu/đông, gu, lịch là TẠM.
  // Thứ Hai–thứ Bảy: sáng chụp ảnh trước PHOTO WALL, chiều đứng dưới cổng hoa hồng. Chủ nhật ở hậu trường sàn diễn (không trên phố).
  {
    id: "bella", name: "Bella", likes: ["elegant", "vintage"], zone: "fweek",
    base: { tall: "hi", skin: "#fff1e8", eye: "#8a4a7a", hair: { id: "bunLow", color: "#e9c27a" }, hat: { id: "fascinator", colors: ["#ffd6e2"] },
      earrings: { id: "drop" }, necklace: { id: "pearl" }, bracelet: { id: "pearlB" } },
    looks: {
      spring: { dress: { id: "laceDress", colors: ["#fff6ea"] }, socks: { id: "laceCovers" }, shoes: { id: "ribbonHeels", colors: ["#fff6ea"] }, other: { id: "glovesShort", colors: ["#fff6ea"] } },
      summer: { dress: { id: "laceDress", colors: ["#fff6ea"] }, socks: { id: "laceCovers" }, shoes: { id: "ribbonHeels", colors: ["#fff6ea"] }, other: { id: "glovesShort", colors: ["#fff6ea"] } },
      autumn: { top: { id: "trench", colors: ["#f3e8dc"] }, skirt: { id: "pencil", colors: ["#c98aa0"] }, socks: { id: "sheerTights" }, shoes: { id: "pumps", colors: ["#fff6ea"] } },
      winter: { top: { id: "woolcoat", colors: ["#fdfdff"] }, skirt: { id: "midiPleated", colors: ["#e9c9d6"] }, socks: { id: "sheerTights" }, shoes: { id: "kneeHigh", colors: ["#fff6ea"] }, other: { id: "glovesShort", colors: ["#fff6ea"] } },
    },
    schedule: [
      { need: "ch6", days: [0, 1, 2, 3, 4, 5], from: 10 * 60, to: 13 * 60, at: "photo", x: 300, street: "fweek" },
      { need: "ch6", days: [0, 1, 2, 3, 4, 5], from: 16 * 60, to: 19 * 60, at: "arch", x: 1218, street: "fweek" },
    ],
  },
];
export const npcById = (id) => NPCS.find((n) => n.id === id) || null;

// bộ đồ NPC mặc hôm nay (theo mùa)
export function npcLook(npc, day) {
  const s = seasonOf(day);
  return L({ ...npc.base, ...(npc.looks[s] || npc.looks.spring) });
}

// NPC đang ở đâu lúc t = { day, min }: { at, x } hoặc null (ở nhà)
for (const n of NPCS) if (SPECIAL[n.id]) n.schedule.unshift(...SPECIAL[n.id]);
export function whereIs(npc, t) {
  const wd = dateOf(t.day).weekday, m = t.min;
  for (const s of npc.schedule) {
    if (s.days && !s.days.includes(wd)) continue;
    if (s.need && !world[s.need]) continue;
    if (m >= s.from && m < s.to) return { at: s.at, x: s.x ?? null, street: s.street || "street" };
  }
  return null;
}
// 12/12 (Clair: giờ giấc khó theo dõi): các khung giờ NPC có mặt trong ngày (ở đâu cũng được), đã gộp khung liền nhau: [{ from, to }]
export function hoursToday(npc, day) {
  const wd = dateOf(day).weekday;
  return npc.schedule.filter((s) => (!s.days || s.days.includes(wd)) && (!s.need || world[s.need])).map((s) => ({ from: s.from, to: s.to }));
}
// mọi NPC đang đứng trên phố `street` ("street" = phố chính, "vmarket" = Vintage Market, "bbeach" = Boho Beach): [{ npc, x }]
export function onStreet(t, street = "street") {
  return NPCS.map((npc) => ({ npc, w: whereIs(npc, t) })).filter((o) => o.w && o.w.at !== "shop" && o.w.street === street).map((o) => ({ npc: o.npc, x: o.w.x, at: o.w.at }));
}
export const inShop = (t) => NPCS.filter((npc) => whereIs(npc, t)?.at === "shop");

// ---------- gu ăn mặc ----------
// Đếm các món Lina đang mặc (bỏ tóc) có style NPC thích. love: từ một nửa trở lên và ít nhất 2 món; like: có ít nhất 1 món.
export function tasteOf(npc, look, catalog) {
  let n = 0, hit = 0;
  for (const k in look) {
    if (k === "hair" || !look[k] || typeof look[k] !== "object" || !look[k].id) continue;
    const it = catalog.find((c) => c.slot === k && c.id === look[k].id);
    if (!it) continue;
    n++; if (it.styles.some((s) => npc.likes.includes(s))) hit++;
  }
  return { n, hit, verdict: hit >= 2 && hit * 2 >= n ? "love" : hit >= 1 ? "like" : "meh" };
}

// ---------- độ thân (5.3, song/than.js) ----------
// Nói chuyện với NPC: trả về { friends (bản mới), first (lần đầu gặp), again (đã nói hôm nay), gained (điểm thân được), verdict, hearts,
//   crossed (mốc tim vừa vượt), milestone (mốc lớn nhất vừa vượt, để chọn câu m5/m10) }
export function talk(friends, id, t, look, catalog) {
  const verdict = tasteOf(npcById(id), look, catalog).verdict, r = talkPts(friends, id, t.day, verdict);
  return { ...r, verdict, milestone: r.crossed.length ? Math.max(...r.crossed) : 0 };
}

// ---------- lời thoại ----------
// Mỗi câu có en/vi. {name} = Lina. Chọn câu theo: lần đầu gặp / đã nói hôm nay / lễ / mùa / giờ, rồi nhận xét bộ đồ, rồi mốc tim.
export const LINES = {
  mira: {
    // 07/12 Chapter 1: Mira là bạn quen qua Innex, gặp ngoài đời lần đầu (Clair chốt), không chào như người lạ nữa
    intro: { en: ["LINA! It's me, Mira from Innex! You look exactly like your posts!", "I make the drinks at this café. Come by any morning, okay?"], vi: ["LINAAA! Tớ là Mira trên Innex nè! Ngoài đời y chang trên Innex luôn!", "Tớ pha nước ở quán cà phê này. Sáng nào cũng ghé nha!"] },
    morning: { en: ["Morning, Lina! Want a strawberry latte?", "The croissants just came out of the oven!"], vi: ["Chào buổi sáng, Lina! Uống latte dâu không?", "Bánh sừng bò vừa ra lò nè!"] },
    afternoon: { en: ["My shift's over! Time to sit and watch the sea.", "This bench is my favourite spot in Port Lumi."], vi: ["Hết ca rồi! Ra ngồi ngắm biển thôi.", "Cái ghế này là chỗ tớ thích nhất Port Lumi đó."] },
    evening: { en: ["Look at the sunset! It's like a peach smoothie.", "I come here every evening to watch the boats."], vi: ["Nhìn hoàng hôn kìa! Như sinh tố đào vậy.", "Chiều nào tớ cũng ra đây ngắm thuyền."] },
    spring: { en: ["Spring is the best for cherry-blossom drinks!"], vi: ["Mùa xuân là mùa nước hoa anh đào đó!"] },
    summer: { en: ["It's sooo hot. Iced tea for everyone!"], vi: ["Nóng quááá. Trà đá cho cả phố!"] },
    autumn: { en: ["Pumpkin spice season is here!"], vi: ["Mùa bánh bí ngô tới rồi!"] },
    winter: { en: ["Hot chocolate weather! Stay warm, Lina."], vi: ["Trời này phải uống sô-cô-la nóng. Giữ ấm nha Lina."] },
    newYear: { en: ["Happy New Year! I made lucky cookies!"], vi: ["Chúc mừng năm mới! Tớ làm bánh may mắn nè!"] },
    beachDay: { en: ["Beach Day! I'm bringing lemonade to the beach!"], vi: ["Beach Day! Tớ mang nước chanh ra biển nè!"] },
    halloween: { en: ["Happy Halloween! Trick or treat… or latte?"], vi: ["Halloween vui vẻ! Cho kẹo hay… cho latte?"] },
    christmas: { en: ["Merry Christmas, Lina! Gingerbread is on me!"], vi: ["Giáng sinh vui vẻ, Lina! Bánh gừng tớ bao!"] },
    love: { en: ["Your outfit is SO cute! I want one too!", "Aww, you look like a strawberry cake!"], vi: ["Bộ đồ cậu dễ thương QUÁ! Tớ cũng muốn một bộ!", "Ui, nhìn cậu như bánh kem dâu vậy!"] },
    like: { en: ["Ooh, that's a nice piece you're wearing.", "Cute! Maybe add something a little sweeter?"], vi: ["Ồ, món cậu đang mặc xinh ghê.", "Xinh đó! Thêm món gì ngọt ngào nữa thì hết sẩy?"] },
    meh: { en: ["Wow, that's a bold look! Very… you.", "Hmm, I like cozy and cute stuff more!"], vi: ["Woa, bộ này chất ghê! Rất… là cậu.", "Hmm, tớ thích đồ dễ thương, thoải mái hơn á!"] },
    again: { en: ["Back again? Hehe, I'm happy to see you!", "Don't forget to drink water, okay?"], vi: ["Lại gặp nữa nè? Hihi, vui ghê!", "Nhớ uống nước nha!"] },
    m5: { en: ["You know what? You're my best friend in Port Lumi."], vi: ["Biết gì không? Cậu là bạn thân nhất của tớ ở Port Lumi đó."] },
    m10: { en: ["Let's go to the beach together someday. Promise!"], vi: ["Hôm nào mình đi biển chung nha. Hứa đó!"] },
  },
  rose: {
    intro: { en: ["Ah, a new face. Welcome to Lumi Boutique, darling.", "I'm Madame Rose. Fashion is a language. Let's see what you say."], vi: ["À, gương mặt mới. Chào mừng tới Lumi Boutique, cưng.", "Ta là Madame Rose. Thời trang là một ngôn ngữ. Để xem cưng nói gì nào."] },
    morning: { en: ["My roses need their water before the shop opens.", "Good morning. A lady starts her day with flowers."], vi: ["Hoa hồng của ta cần tưới trước giờ mở tiệm.", "Chào buổi sáng. Quý cô bắt đầu ngày mới bằng hoa."] },
    afternoon: { en: ["Take your time, darling. Good clothes deserve patience.", "Today's shelf is lovely, if I say so myself."], vi: ["Cứ từ từ, cưng. Đồ đẹp đáng để kiên nhẫn.", "Kệ hôm nay xinh lắm, ta tự khen đó."] },
    evening: { en: ["Almost closing time. Did you find something you love?"], vi: ["Sắp đóng cửa rồi. Cưng tìm được món ưng ý chưa?"] },
    spring: { en: ["Spring calls for soft colours and light fabrics."], vi: ["Mùa xuân hợp màu nhạt, vải nhẹ."] },
    summer: { en: ["In summer, a good hat is a lady's best friend."], vi: ["Mùa hè, một chiếc mũ đẹp là bạn thân của quý cô."] },
    autumn: { en: ["Autumn is the season of tailoring. I adore it."], vi: ["Mùa thu là mùa của đồ may đo. Ta mê lắm."] },
    winter: { en: ["Wool, darling. Always wool in winter."], vi: ["Len, cưng à. Mùa đông thì luôn là len."] },
    newYear: { en: ["A new year, a new wardrobe. Happy New Year!"], vi: ["Năm mới, tủ đồ mới. Chúc mừng năm mới!"] },
    beachDay: { en: ["Beach Day. Do protect your skin, darling."], vi: ["Beach Day. Nhớ che nắng nhé, cưng."] },
    halloween: { en: ["Halloween… I was a stunning witch in my youth."], vi: ["Halloween… hồi trẻ ta hoá phù thuỷ đẹp lắm đấy."] },
    christmas: { en: ["Merry Christmas. Velvet and pearls tonight, I think."], vi: ["Giáng sinh vui vẻ. Tối nay ta diện nhung với ngọc trai."] },
    love: { en: ["Magnifique! Now THAT is style.", "Elegant, timeless. You have a good eye, darling."], vi: ["Magnifique! Thế mới gọi là phong cách.", "Thanh lịch, không lỗi mốt. Cưng có mắt nhìn đấy."] },
    like: { en: ["Not bad. One more classic piece and it would sing.", "I see potential in that outfit."], vi: ["Không tệ. Thêm một món cổ điển nữa là hoàn hảo.", "Ta thấy bộ này có tiềm năng."] },
    meh: { en: ["Hmm. Bold. Very… modern.", "Darling, have you considered a little elegance?"], vi: ["Hừm. Táo bạo. Rất… hiện đại.", "Cưng à, thử thêm chút thanh lịch xem?"] },
    again: { en: ["Back so soon? The shelf hasn't changed, darling.", "Still here? I like your enthusiasm."], vi: ["Quay lại sớm vậy? Kệ chưa đổi đâu, cưng.", "Vẫn còn đây à? Ta thích sự hăng hái của cưng."] },
    m5: { en: ["You remind me of myself when I first came to Port Lumi."], vi: ["Cưng làm ta nhớ hồi ta mới tới Port Lumi."] },
    m10: { en: ["Darling, one day you'll have your own boutique. I'm sure of it."], vi: ["Cưng à, sẽ có ngày cưng mở tiệm riêng. Ta chắc chắn đấy."] },
  },
  kai: {
    intro: { en: ["Oh, hey. Sorry, was I in your way? I'm Kai.", "I take photos of Port Lumi. Street style, the sea, people like you."], vi: ["Ơ, chào. Xin lỗi, tớ đứng chắn đường hả? Tớ là Kai.", "Tớ chụp ảnh Port Lumi. Phong cách đường phố, biển, người như cậu."] },
    morning: { en: ["The morning light on the water is perfect for photos.", "Shh… there's a seagull. Don't move."], vi: ["Nắng sáng trên mặt nước chụp đẹp nhất.", "Suỵt… có con hải âu. Đừng nhúc nhích."] },
    afternoon: { en: ["Coffee break. Editing photos on my phone.", "This café has the best people-watching spot."], vi: ["Nghỉ uống cà phê. Đang chỉnh ảnh trên điện thoại.", "Quán này ngồi ngắm người qua lại là nhất."] },
    evening: { en: ["Golden hour! Everything looks better now.", "The sunset from this park? Unbeatable."], vi: ["Giờ vàng! Lúc này cái gì cũng đẹp.", "Hoàng hôn ở công viên này? Hết nước chấm."] },
    spring: { en: ["Cherry blossoms make every shot look like a film."], vi: ["Hoa anh đào làm tấm nào cũng như phim."] },
    summer: { en: ["Summer light is harsh. I shoot early or late."], vi: ["Nắng hè gắt. Tớ chụp sớm hoặc chụp muộn."] },
    autumn: { en: ["Autumn colours. My camera loves this season."], vi: ["Màu mùa thu. Máy ảnh tớ mê mùa này."] },
    winter: { en: ["Snow on the rooftops. Moody shots, perfect."], vi: ["Tuyết trên mái nhà. Ảnh buồn buồn, đẹp."] },
    newYear: { en: ["New Year fireworks tonight. I've got my spot."], vi: ["Tối nay có pháo hoa năm mới. Tớ giữ chỗ rồi."] },
    beachDay: { en: ["Beach Day! So many outfits to shoot."], vi: ["Beach Day! Bao nhiêu bộ đồ để chụp."] },
    halloween: { en: ["Halloween costumes are the best street style of the year."], vi: ["Đồ Halloween là street style đỉnh nhất năm."] },
    christmas: { en: ["Merry Christmas. The street lights look amazing."], vi: ["Giáng sinh vui vẻ. Đèn đường đẹp ghê."] },
    love: { en: ["Wait, don't move. That fit is fire. Can I take a photo?", "Now that's street style. Nice."], vi: ["Khoan, đứng yên. Bộ này cháy quá. Cho tớ chụp một tấm nha?", "Đúng chất đường phố. Đỉnh."] },
    like: { en: ["Cool piece. The rest could be a bit more relaxed.", "I like that. Very easy-going."], vi: ["Món đó ngầu đó. Mấy món kia thoải mái hơn chút thì hay.", "Tớ thích. Nhìn thoải mái."] },
    meh: { en: ["Fancy. Not really my thing, but you do you.", "Looks nice. Hard to run in, though."], vi: ["Sang ghê. Không hẳn gu tớ, nhưng cậu thích là được.", "Đẹp đó. Mà chạy chắc hơi khó."] },
    again: { en: ["Hey again. Want to see the shot I just took?", "You're everywhere today, huh?"], vi: ["Lại gặp. Xem tấm tớ vừa chụp không?", "Hôm nay đi đâu cũng gặp cậu nhỉ?"] },
    m5: { en: ["I've got a lot of photos of you. You're a natural."], vi: ["Tớ có nhiều ảnh cậu lắm rồi. Cậu ăn ảnh thật."] },
    m10: { en: ["Someday I want to do a whole photo series with you. Deal?"], vi: ["Mai mốt tớ muốn chụp nguyên bộ ảnh với cậu. Chịu không?"] },
  },
};

LINES.hazel = {
  intro: { en: ["Oh! A new customer? Hi, I'm Hazel.", "Everything on this stall has a story. Ask me about any of it!"], vi: ["Ơ! Khách mới hả? Chào cậu, tớ là Hazel.", "Món nào trên sạp này cũng có một câu chuyện. Cậu hỏi món nào tớ kể món đó!"] },
  morning: { en: ["I come early to get the best finds before anyone else.", "This clock is a hundred years old and it still ticks!"], vi: ["Tớ ra sớm để giành đồ đẹp trước mọi người.", "Cái đồng hồ này trăm tuổi rồi mà vẫn chạy tích tắc!"] },
  afternoon: { en: ["Someone sold me a whole trunk of old hats today!", "The gramophone only plays one song. I love that song."], vi: ["Hôm nay có người bán cho tớ nguyên một rương mũ cũ!", "Cái máy hát chỉ chơi được một bài. Mà tớ mê bài đó."] },
  evening: { en: ["Market's closed. I like listening to the fountain now.", "The string lights make the old street feel like a film."], vi: ["Chợ đóng rồi. Giờ này tớ thích ngồi nghe tiếng đài phun nước.", "Dây đèn làm con phố cũ như trong phim vậy."] },
  spring: { en: ["Spring cleaning season! People sell the best things."], vi: ["Mùa dọn nhà đầu xuân! Người ta bán ra toàn đồ quý."] },
  summer: { en: ["Linen and straw. Summer done the old way."], vi: ["Vải lanh với mũ cói. Mùa hè kiểu ngày xưa."] },
  autumn: { en: ["Tweed weather! My favourite season, hands down."], vi: ["Trời mặc vải tweed! Mùa tớ thích nhất luôn."] },
  winter: { en: ["Wool coats from the attic smell like cedar. Cozy."], vi: ["Áo khoác len lấy trên gác xép thơm mùi gỗ tuyết tùng. Ấm ghê."] },
  newYear: { en: ["Happy New Year! Old things, new luck!"], vi: ["Chúc mừng năm mới! Đồ cũ, may mới!"] },
  beachDay: { en: ["Beach Day! I found a 1950s swimsuit for it."], vi: ["Beach Day! Tớ tìm được bộ đồ bơi kiểu thập niên 50 nè."] },
  halloween: { en: ["Halloween! I'm going as a ghost from a Victorian painting."], vi: ["Halloween! Tớ hoá thành con ma trong tranh thời Victoria."] },
  christmas: { en: ["Merry Christmas! I wrapped gifts in old sheet music."], vi: ["Giáng sinh vui vẻ! Tớ gói quà bằng giấy nhạc cũ đó."] },
  love: { en: ["Oh my, that outfit belongs in an old photo album. I mean it nicely!", "You wear old things like they were made for you."], vi: ["Trời ơi, bộ này đáng lên album ảnh xưa luôn. Khen thật đó!", "Cậu mặc đồ xưa mà như may riêng cho cậu vậy."] },
  like: { en: ["Cute! Add one old-fashioned piece and it's perfect.", "I spy something vintage. Good eye!"], vi: ["Xinh đó! Thêm một món cổ cổ nữa là hoàn hảo.", "Tớ thấy có món vintage nha. Mắt tinh đó!"] },
  meh: { en: ["Very new and shiny! The opposite of my stall, haha.", "Hmm, have you tried a beret? Everyone looks good in a beret."], vi: ["Mới tinh, bóng loáng! Ngược hẳn với sạp tớ, haha.", "Hừm, cậu thử đội mũ nồi chưa? Ai đội mũ nồi cũng xinh."] },
  again: { en: ["Back already? I haven't found anything new yet!", "Want to hear the gramophone again?"], vi: ["Quay lại rồi hả? Tớ chưa kịp tìm thêm món mới!", "Nghe lại cái máy hát không?"] },
  m5: { en: ["I saved this old brooch for you. Just kidding… or am I?"], vi: ["Tớ để dành cái ghim cài áo cổ này cho cậu. Đùa thôi… mà chắc không đùa đâu."] },
  // Chapter 2: Hazel đã dẫn Lina đi phiên đầu nên câu cũ ("khi nào nhà đấu giá mở…") đổi. Câu TẠM, chờ Clair duyệt.
  m10: { en: ["Remember your first auction? I still laugh thinking about Miss Finch's face."], vi: ["Còn nhớ phiên đấu giá đầu tiên không? Nghĩ tới mặt Miss Finch là tớ vẫn còn cười."] },
};

// L.5 (08/12): Wren, cô bạn tự nhuộm vải (tờ 41: ít nói mà ấm). Câu intro lấy từ Đoạn 9 đã chốt; còn lại TẠM, chờ Clair duyệt.
LINES.wren = {
  intro: { en: ["Hi! I dye all my own fabric. Rare colors, and one new pattern a day.", "When it's gone, it's gone."], vi: ["Chào cậu! Vải ở đây tớ tự nhuộm hết. Màu hiếm, mỗi ngày một bản vẽ mới.", "Hết là hết nha."] },
  morning: { en: ["The indigo vat woke up before me today.", "Morning light is best for checking colours."], vi: ["Sáng nay thùng chàm dậy sớm hơn cả tớ.", "Nắng sáng là lúc soi màu chuẩn nhất."] },
  afternoon: { en: ["Hazel keeps trying to trade me a clock for a scarf.", "This saffron took three tries. Worth it."], vi: ["Hazel cứ đòi đổi cái đồng hồ lấy một cái khăn của tớ.", "Màu nghệ này nhuộm ba lần mới được. Mà đáng."] },
  evening: { en: ["Almost time to cover the stall.", "Tomorrow's colour is a secret. Even from me."], vi: ["Sắp tới giờ phủ bạt rồi.", "Màu ngày mai là bí mật. Tớ cũng chưa biết."] },
  spring: { en: ["Spring rain makes the dye go soft. I like it."], vi: ["Mưa xuân làm màu nhuộm dịu đi. Tớ thích vậy."] },
  summer: { en: ["Summer dries a whole rack in an hour."], vi: ["Nắng hè phơi khô nguyên giá vải trong một tiếng."] },
  autumn: { en: ["Autumn colours are just… better. Rust, moss, plum."], vi: ["Màu mùa thu cứ… đẹp hơn sao á. Gỉ sắt, rêu, mận."] },
  winter: { en: ["Cold hands, warm colours."], vi: ["Tay lạnh, màu ấm."] },
  newYear: { en: ["New year, new vat of indigo."], vi: ["Năm mới, thùng chàm mới."] },
  beachDay: { en: ["Beach Day! Salt water is a dye trick, you know."], vi: ["Beach Day! Nước biển cũng là một mẹo nhuộm đó."] },
  halloween: { en: ["I dyed a cape the colour of midnight. Want to see?"], vi: ["Tớ nhuộm cái áo choàng màu nửa đêm. Xem không?"] },
  christmas: { en: ["Merry Christmas. I wrapped your gift in shibori."], vi: ["Giáng sinh vui vẻ. Quà của cậu tớ gói bằng vải shibori đó."] },
  love: { en: ["Those colours together… you have a good eye.", "That outfit looks hand-made. Highest compliment."], vi: ["Mấy màu đó đi chung với nhau… cậu có mắt ghê.", "Bộ này nhìn như đồ tự may. Khen cao nhất của tớ đó."] },
  like: { en: ["Nice. A hand-dyed scarf would finish it.", "I like the texture on that one."], vi: ["Xinh. Thêm cái khăn nhuộm tay là trọn.", "Tớ thích chất vải món đó."] },
  meh: { en: ["Very… factory. No offence.", "Hmm. Too many colours from the same bottle."], vi: ["Nhìn… đồ nhà máy quá. Đừng giận nha.", "Hừm. Nhiều màu mà cùng một lọ."] },
  again: { en: ["Back for the blue?", "Still here. Still dyeing."], vi: ["Quay lại vì màu xanh hả?", "Vẫn ở đây. Vẫn nhuộm."] },
  m5: { en: ["I saved a little offcut for you. Same blue you liked."], vi: ["Tớ để dành cho cậu một mẩu vải. Đúng màu xanh cậu thích."] },
  m10: { en: ["One day let's dye a whole collection together. Your designs, my colours."], vi: ["Mai mốt mình nhuộm nguyên một bộ sưu tập nha. Cậu thiết kế, tớ lên màu."] },
};

LINES.willow = {
  intro: { en: ["Hey hey! New face on the beach? I'm Willow.", "I knot dreamcatchers and bead bracelets. Sit, stay, listen to the waves!"], vi: ["Ê ê! Mặt mới trên bãi hả? Tớ là Willow.", "Tớ thắt dreamcatcher với xâu vòng hạt. Ngồi chơi đi, nghe sóng biển nè!"] },
  morning: { en: ["I found the prettiest shells at low tide this morning.", "Sea breeze, bare feet, coconut water. Perfect start."], vi: ["Sáng nay nước ròng, tớ nhặt được mấy vỏ sò xinh xỉu.", "Gió biển, chân trần, nước dừa. Mở đầu ngày hoàn hảo."] },
  afternoon: { en: ["This hammock is the best seat in Port Lumi. Don't tell Mira.", "The sun makes everything slow and golden."], vi: ["Cái võng này là chỗ ngồi xịn nhất Port Lumi. Đừng mách Mira nha.", "Nắng làm mọi thứ chậm lại, vàng ươm."] },
  evening: { en: ["Bonfire time! Come sit, the logs are warm.", "Look, the sparks look like tiny stars going home."], vi: ["Tới giờ lửa trại! Ngồi đi, khúc gỗ ấm lắm.", "Nhìn kìa, tàn lửa bay lên như sao nhỏ đi về nhà."] },
  spring: { en: ["Spring tides bring the best driftwood."], vi: ["Triều mùa xuân dạt vào toàn gỗ đẹp."] },
  summer: { en: ["Summer! Flower crowns are mandatory, sorry not sorry."], vi: ["Mùa hè! Vòng hoa đội đầu là bắt buộc, xin lỗi nha."] },
  autumn: { en: ["Autumn beach is quiet. Just me, the gulls and a big cardigan."], vi: ["Biển mùa thu vắng ghê. Chỉ có tớ, hải âu với cái áo len to sụ."] },
  winter: { en: ["Even in winter I come here. The sea doesn't take days off."], vi: ["Mùa đông tớ vẫn ra đây. Biển có nghỉ ngày nào đâu."] },
  newYear: { en: ["Happy New Year! I wished on a shell. Can't tell you what!"], vi: ["Chúc mừng năm mới! Tớ ước với vỏ sò rồi. Không kể đâu!"] },
  beachDay: { en: ["BEACH DAY! My favourite day of the whole year!", "Everyone's on my beach today. I love it!"], vi: ["BEACH DAY! Ngày tớ thích nhất cả năm!", "Hôm nay cả phố ra bãi của tớ. Mê ghê!"] },
  halloween: { en: ["Halloween! I'm a mermaid who lost her tail."], vi: ["Halloween! Tớ hoá nàng tiên cá bị mất đuôi."] },
  christmas: { en: ["Merry Christmas! I hung shells on a palm tree. Beach Christmas!"], vi: ["Giáng sinh vui vẻ! Tớ treo vỏ sò lên cây dừa. Noel bãi biển nè!"] },
  love: { en: ["Okay that outfit is pure sunshine. I love it!", "You look like you just walked out of a summer festival!"], vi: ["Trời, bộ này như nắng luôn á. Tớ mê!", "Nhìn cậu như vừa đi lễ hội mùa hè về vậy!"] },
  like: { en: ["Cute! Add something flowy and you're a beach queen.", "Ooh, comfy and pretty. Good vibes."], vi: ["Xinh nè! Thêm món gì bay bay là thành nữ hoàng bãi biển.", "Ồ, thoải mái mà xinh. Vibe tốt đó."] },
  meh: { en: ["So sharp! Aren't you warm though?", "Hmm, try some beads and sandals. Trust me!"], vi: ["Gọn gàng ghê! Mà cậu không nóng hả?", "Hừm, thử đeo vòng hạt với mang xăng-đan xem. Tin tớ!"] },
  again: { en: ["Back already? The waves missed you.", "Want to help me sort shells by colour?"], vi: ["Quay lại rồi hả? Sóng nhớ cậu đó.", "Phụ tớ xếp vỏ sò theo màu không?"] },
  m5: { en: ["I made you a bracelet. Same colour as the sea at 6 pm."], vi: ["Tớ làm cho cậu cái vòng tay nè. Màu y như biển lúc 6 giờ chiều."] },
  // C3.3: Willow đã chỉ chỗ đào ngay ở Chapter 3 nên câu cũ ("hôm nào tớ chỉ cậu chỗ đào") đổi. Câu TẠM, chờ Clair duyệt.
  m10: { en: ["Remember your first day here? Shoes in your hand, sand on your nose. Look at you now."], vi: ["Nhớ hôm đầu cậu ra đây không? Tay xách giày, mũi dính cát. Giờ nhìn cậu xem."] },
};

// C3.3 (08/12): Coral (Chapter 3). Lần đầu gặp trong chuỗi Chapter 3 thì nói lời của truyện (chu-chapter-3.js); câu dưới đây TẠM, chờ Clair duyệt.
LINES.coral = {
  intro: { en: ["Hi hi! I'm Coral. Mango, coconut, watermelon.", "I surf in the morning and squeeze fruit the rest of the day."], vi: ["Chào chào! Tớ là Coral. Xoài, dừa, dưa hấu.", "Sáng tớ lướt sóng, cả ngày còn lại thì ép trái cây."] },
  morning: { en: ["Salt in my hair, mango on my hands. Good morning!", "The waves were glassy today. Pure magic."], vi: ["Tóc còn mặn, tay dính xoài. Chào buổi sáng!", "Sáng nay sóng phẳng như gương. Đã gì đâu."] },
  afternoon: { en: ["Afternoon rush! Everyone wants something cold.", "Coconut? Watermelon? Both? Both is allowed."], vi: ["Giờ đông khách nè! Ai cũng muốn cái gì mát mát.", "Dừa? Dưa hấu? Cả hai? Cả hai cũng được luôn."] },
  evening: { en: ["Closing soon. The sunset is my last customer.", "Last juice of the day tastes the best. Science."], vi: ["Sắp dọn quầy rồi. Khách cuối là hoàng hôn.", "Ly cuối ngày luôn ngon nhất. Khoa học đó."] },
  spring: { en: ["Spring swell is coming. I can feel it."], vi: ["Sóng xuân sắp tới rồi. Tớ cảm được."] },
  summer: { en: ["Summer! The bar never sleeps. Well, I do. At six."], vi: ["Mùa hè! Quầy không bao giờ ngủ. À, tớ thì ngủ. Lúc 6 giờ."] },
  autumn: { en: ["Autumn water's cold, but the waves are worth it."], vi: ["Nước mùa thu lạnh, mà sóng thì đáng lắm."] },
  winter: { en: ["Winter wetsuit, hot ginger juice. That's the deal."], vi: ["Mùa đông mặc đồ lặn dày, uống nước gừng nóng. Vậy đó."] },
  newYear: { en: ["Happy New Year! First wave of the year, caught it!"], vi: ["Chúc mừng năm mới! Con sóng đầu năm, tớ bắt được rồi!"] },
  beachDay: { en: ["BEACH DAY! I squeezed two hundred mangoes. Help."], vi: ["BEACH DAY! Tớ ép hai trăm trái xoài rồi. Cứu."] },
  halloween: { en: ["Halloween special: zombie juice. It's just kiwi."], vi: ["Món Halloween: nước ép xác sống. Thật ra là kiwi."] },
  christmas: { en: ["Merry Christmas! Santa surfs, you know."], vi: ["Giáng sinh vui vẻ! Ông già Noel cũng lướt sóng đó nha."] },
  love: { en: ["That outfit could ride a wave. Love it!", "Comfy, bright, ready for sand. Perfect."], vi: ["Bộ này lướt sóng được luôn. Mê!", "Thoải mái, tươi sáng, sẵn sàng ra cát. Chuẩn."] },
  like: { en: ["Cute! Swap the shoes for sandals and you're one of us.", "Nice. Very sunny."], vi: ["Xinh nè! Đổi giày sang dép là thành dân biển.", "Xinh. Nhìn nắng ghê."] },
  meh: { en: ["So fancy! Careful, sand gets everywhere.", "Hmm, can you run on the beach in that?"], vi: ["Sang chảnh ghê! Coi chừng cát vô hết đó.", "Hừm, mặc vậy chạy trên cát được không?"] },
  again: { en: ["Back for a refill?", "You again! Sit, sit."], vi: ["Quay lại lấy ly nữa hả?", "Lại là cậu! Ngồi đi, ngồi đi."] },
  m5: { en: ["I saved you the ripest mango. Don't tell the others."], vi: ["Tớ để dành cho cậu trái xoài chín nhất. Đừng nói ai nha."] },
  m10: { en: ["One morning I'm teaching you to surf. No excuses."], vi: ["Sáng nào đó tớ dạy cậu lướt sóng. Cấm kiếm cớ."] },
};

// chọn câu (hàm r(n) trả số ngẫu nhiên 0..n-1, để máy kiểm cố định được). Trả về mảng câu theo ngôn ngữ lang.
LINES.audrey = {
  intro: { en: ["Oh hi! You must be Lina, the blogger everyone posts about. I'm Fubuki.", "I do PR for fashion brands up in Glassway. Brands love new faces, you know!"], vi: ["Ồ chào! Chắc cậu là Lina, blogger ai cũng đăng về đó. Tớ là Fubuki.", "Tớ làm PR cho mấy nhãn thời trang trên toà Glassway. Nhãn hàng mê gương mặt mới lắm nha!"] },
  morning: { en: ["Oat latte, extra foam. Then twelve emails. Then another latte.", "Morning! The tower looks so pretty when the sun hits the glass."], vi: ["Latte yến mạch, nhiều bọt. Rồi mười hai cái email. Rồi thêm ly latte nữa.", "Chào buổi sáng! Nắng chiếu lên kính toà nhà đẹp ghê."] },
  afternoon: { en: ["Lunch break! Ten minutes of sunshine before the next meeting.", "My boss wants a campaign by Friday. It's Monday. Help."], vi: ["Nghỉ trưa! Mười phút nắng trước cuộc họp tiếp theo.", "Sếp muốn chiến dịch xong trước thứ Sáu. Nay mới thứ Hai. Cứu."] },
  evening: { en: ["Shoes off, feet in the breeze. Office life is done for today.", "The fountain lights up at night. Best part of my day."], vi: ["Cởi giày, cho chân hóng gió. Hết giờ làm rồi.", "Tối đài phun nước lên đèn. Khúc đẹp nhất trong ngày của tớ."] },
  spring: { en: ["Spring collections everywhere! My inbox is all pastel."], vi: ["Đâu đâu cũng bộ sưu tập xuân! Hộp thư tớ toàn màu pastel."] },
  summer: { en: ["Summer in a blazer? Only if it's linen."], vi: ["Mùa hè mặc blazer hả? Chỉ khi là vải lanh."] },
  autumn: { en: ["Trench coat season. My favourite season, obviously."], vi: ["Mùa áo trench. Mùa tớ thích nhất, khỏi nói."] },
  winter: { en: ["Winter means scarves, and scarves mean I can wear pink to work."], vi: ["Mùa đông là có khăn, có khăn là được đeo màu hồng đi làm."] },
  newYear: { en: ["Happy New Year! My resolution: answer emails before lunch."], vi: ["Chúc mừng năm mới! Quyết tâm năm nay: trả lời email trước giờ trưa."] },
  beachDay: { en: ["Beach Day? I'll be at my desk. In sunglasses, though."], vi: ["Beach Day hả? Tớ vẫn ngồi bàn làm việc. Nhưng đeo kính râm."] },
  halloween: { en: ["Halloween! I'm going as a very scary deadline."], vi: ["Halloween! Tớ hoá trang thành cái deadline đáng sợ."] },
  christmas: { en: ["Merry Christmas! The lobby tree is taller than me this year."], vi: ["Giáng sinh vui vẻ! Cây thông ở sảnh năm nay cao hơn tớ."] },
  love: { en: ["Okay, that is a campaign look. Can I send your photo to my team?", "Polished and pretty. You'd walk into any meeting and own it!"], vi: ["Trời, bộ này lên chiến dịch được luôn. Cho tớ gửi ảnh cậu cho team nha?", "Gọn mà xinh. Cậu vào cuộc họp nào cũng làm chủ luôn!"] },
  like: { en: ["Nice! Add a blazer and you're ready for a pitch.", "Cute and neat. Good choice!"], vi: ["Xinh nè! Thêm cái blazer là đi thuyết trình được.", "Dễ thương mà gọn. Chọn hay đó!"] },
  meh: { en: ["Fun outfit! Not sure my boss would get it, though.", "Hmm, try something with sharp lines. Trust me, it works here."], vi: ["Bộ vui ghê! Mà chắc sếp tớ không hiểu đâu.", "Hừm, thử đồ có đường cắt gọn xem. Tin tớ, ở đây hợp lắm."] },
  again: { en: ["Back again? Want to hear about my terrible meeting?", "I have five minutes. Let's chat!"], vi: ["Quay lại hả? Muốn nghe kể cuộc họp tệ hại của tớ không?", "Tớ có năm phút. Nói chuyện chút đi!"] },
  m5: { en: ["I showed your posts to my team. They said 'who is she?' In a good way!"], vi: ["Tớ cho team xem bài của cậu. Họ hỏi 'cô ấy là ai vậy?'. Theo nghĩa tốt nha!"] },
  m10: { en: ["Between us: a few brands are asking about you. Keep an eye on the lockers in my lobby!"], vi: ["Nói nhỏ nè: vài nhãn hàng đang hỏi về cậu đó. Để ý tủ gửi đồ ở sảnh toà tớ nha!"] },
};
LINES.roxy = {
  intro: { en: ["Whoa, Lina?! The Lina from Innex? I'm Roxy!", "I DJ at the little stage down the street. Neon Y2K never sleeps, so neither do I!"], vi: ["Ủa, Lina?! Lina trên Innex đó hả? Tớ là Roxy nè!", "Tớ làm DJ ở cái sân khấu nhỏ cuối phố. Neon Y2K không ngủ, nên tớ cũng không!"] },
  morning: { en: ["Morning? I just woke up. Is that allowed?", "Ugh, sunlight. My neon is so much prettier at night."], vi: ["Buổi sáng hả? Tớ mới dậy á. Vậy có được không?", "Ui, nắng. Đèn neon của tớ ban đêm xinh hơn nhiều."] },
  afternoon: { en: ["Photo booth time! Four poses, zero regrets.", "I'm hunting for a new playlist. Something sparkly."], vi: ["Tới giờ chụp photobooth! Bốn dáng, không hối hận.", "Tớ đang tìm playlist mới. Kiểu gì lấp lánh lấp lánh ấy."] },
  evening: { en: ["The neon's on! Now the street finally wakes up.", "Practising my set. Tell me if the bass is too loud!"], vi: ["Neon lên đèn rồi! Giờ phố mới thật sự thức dậy.", "Tớ đang tập set nhạc. Bass to quá thì nói tớ nha!"] },
  spring: { en: ["Spring means pastel everything. Pastel nails, pastel hair, pastel beats."], vi: ["Mùa xuân là pastel hết. Móng pastel, tóc pastel, nhạc cũng pastel."] },
  summer: { en: ["Summer nights are the best nights. The stage is packed!"], vi: ["Đêm hè là đêm đỉnh nhất. Sân khấu đông nghẹt!"] },
  autumn: { en: ["Hoodie weather! Cropped, obviously."], vi: ["Trời mặc hoodie rồi! Hoodie lửng, khỏi nói."] },
  winter: { en: ["Cold out here, but my puffer is pink so it's fine."], vi: ["Ngoài này lạnh ghê, mà áo phao tớ màu hồng nên không sao."] },
  newYear: { en: ["Happy New Year! I'm playing the countdown set!"], vi: ["Chúc mừng năm mới! Tớ chơi set đếm ngược đó!"] },
  beachDay: { en: ["Beach Day? I'll bring the speakers!"], vi: ["Beach Day hả? Tớ mang loa ra!"] },
  halloween: { en: ["Halloween! I'm going as a disco ball. Obviously."], vi: ["Halloween! Tớ hoá trang thành quả cầu disco. Hiển nhiên."] },
  christmas: { en: ["Merry Christmas! I wrapped the speakers in tinsel."], vi: ["Giáng sinh vui vẻ! Tớ quấn dây kim tuyến quanh loa rồi."] },
  love: { en: ["Okay, that fit is giving main character. Total Y2K icon!", "Stop it, that look belongs on the billboard!"], vi: ["Trời, bộ này ra dáng nhân vật chính luôn. Biểu tượng Y2K!", "Thôi đi, bộ này phải lên biển quảng cáo kìa!"] },
  like: { en: ["Cute! Add something shiny and it's a party look.", "Nice! A butterfly clip would finish it."], vi: ["Xinh nè! Thêm món gì lấp lánh là thành đồ đi tiệc.", "Đẹp đó! Thêm cái kẹp bướm là chuẩn."] },
  meh: { en: ["Very... calm. Where's the sparkle, Lina?", "Hmm, try low-rise and platforms. Trust the year 2000."], vi: ["Bộ này... hiền ghê. Lấp lánh đâu rồi Lina?", "Hừm, thử quần cạp trễ với giày đế bánh mì xem. Tin năm 2000 đi."] },
  again: { en: ["Back already? Wanna hear my new remix?", "You again! Best surprise of the night."], vi: ["Quay lại rồi hả? Nghe bản remix mới của tớ không?", "Lại là cậu! Bất ngờ vui nhất tối nay."] },
  m5: { en: ["I made a song with your name in it. It's called 'Lina, Lina, Neon'. Don't laugh."], vi: ["Tớ làm một bài có tên cậu trong đó. Tên là 'Lina, Lina, Neon'. Đừng cười."] },
  m10: { en: ["Psst. Some nights the stage throws a special show. Keep an eye on the TONIGHT sign!"], vi: ["Nói nhỏ nè. Có đêm sân khấu có show đặc biệt đó. Để ý tấm bảng TONIGHT nha!"] },
};
// 10/12: Bella (sau Chương 6). Nói chậm, lịch sự, không lóng, xưng tôi – cô như trong truyện. Câu TẠM, chờ Clair duyệt.
// intro: chỉ nghe ở nhánh B (A, C đã quen từ Đoạn 8), là lần gặp lại sau trận chung kết.
LINES.bella = {
  intro: { en: ["Lina. I wondered when you'd walk past this wall.", "No hard feelings. Well. Some. Here, take my number anyway."], vi: ["Lina. Tôi cứ đoán xem bao giờ cô mới đi ngang bức tường này.", "Không giận đâu. À, giận chút. Nhưng số tôi đây, cầm lấy."] },
  morning: { en: ["Morning light is honest. That's why I shoot here at ten.", "I've changed my gloves three times. The second pair was right."], vi: ["Nắng sáng không biết nói dối. Nên tôi chụp ở đây lúc mười giờ.", "Tôi đổi găng ba lần rồi. Đôi thứ hai mới đúng."] },
  afternoon: { en: ["People stop under this arch to take photos. I stop to be in them.", "Vivi wants an interview. I said only if the light is good."], vi: ["Người ta dừng dưới cổng này để chụp ảnh. Tôi dừng để có mặt trong ảnh.", "Vivi muốn phỏng vấn. Tôi bảo chỉ khi nắng đẹp."] },
  evening: { en: ["The roses close at night. So do I, mostly.", "Tomorrow I'll wear something you haven't seen. You'll see."], vi: ["Tối hoa hồng khép lại. Tôi cũng vậy, phần lớn thời gian.", "Mai tôi mặc món cô chưa thấy bao giờ. Rồi cô sẽ thấy."] },
  spring: { en: ["Spring. Everyone wears pastel. I wear white. Someone has to."], vi: ["Mùa xuân. Ai cũng mặc pastel. Tôi mặc trắng. Phải có người làm vậy."] },
  summer: { en: ["Summer lace is a risk. I take it every year."], vi: ["Ren mùa hè là liều. Năm nào tôi cũng liều."] },
  autumn: { en: ["A good trench coat forgives a bad day."], vi: ["Một cái áo trench đẹp tha thứ được cho một ngày tệ."] },
  winter: { en: ["Cold weather is just another reason to wear gloves."], vi: ["Trời lạnh chỉ là thêm một lý do để đeo găng."] },
  newYear: { en: ["Happy New Year, Lina. I've already planned my first outfit."], vi: ["Chúc mừng năm mới, Lina. Bộ đồ đầu năm tôi chọn xong rồi."] },
  beachDay: { en: ["Beach Day. I'll go at sunset, with a hat the size of a table."], vi: ["Beach Day. Tôi ra biển lúc hoàng hôn, đội cái mũ to bằng cái bàn."] },
  halloween: { en: ["Halloween. I'm going as myself, ten years from now. Terrifying."], vi: ["Halloween. Tôi hoá trang thành tôi của mười năm nữa. Đáng sợ lắm."] },
  christmas: { en: ["Merry Christmas. I wrapped your gift in lace. Of course I did."], vi: ["Giáng sinh vui vẻ. Quà của cô tôi gói bằng ren. Tất nhiên rồi."] },
  love: { en: ["…That's good. I'm not saying it twice.", "Clean lines, nothing extra. You're learning, or you always knew."], vi: ["…Bộ này đẹp. Tôi không nói lần hai đâu.", "Đường nét gọn, không thừa món nào. Cô đang học, hoặc cô vốn đã biết."] },
  like: { en: ["Close. Take one thing off and it's there.", "Nice. A pair of gloves would finish it."], vi: ["Gần rồi. Bỏ bớt một món là tới.", "Đẹp. Thêm đôi găng là trọn."] },
  meh: { en: ["Brave. I'll leave it at brave.", "Hmm. Did you dress in the dark, or on purpose?"], vi: ["Gan đấy. Tôi chỉ nói vậy thôi.", "Hừm. Cô mặc lúc tắt đèn, hay cố ý?"] },
  again: { en: ["Again? People will say we're friends.", "I'm still here. The light isn't."], vi: ["Lại nữa à? Người ta sẽ bảo mình là bạn đấy.", "Tôi vẫn ở đây. Nắng thì không."] },
  m5: { en: ["I kept the dress you saw backstage. I wear it on days I need to be brave."], vi: ["Tôi giữ cái váy hôm ở cánh gà. Ngày nào cần gan thì tôi mặc."] },
  m10: { en: ["Next Fashion Week, I want you in the front row. Or beside me on the runway. Your choice."], vi: ["Fashion Week năm sau, tôi muốn cô ngồi hàng đầu. Hoặc đi cạnh tôi trên sàn diễn. Cô chọn."] },
};
export function dialog(id, res, t, lang = "en", r = (n) => Math.floor(Math.random() * n)) {
  const S = LINES[id], g = (k) => (S[k] && (S[k][lang] || S[k].en)) || [], one = (k) => { const a = g(k); return a.length ? a[r(a.length)] : null; };
  const out = [];
  if (res.first) out.push(...g("intro"));
  else if (res.again) out.push(one("again"));
  else {
    const ev = eventOn(t.day);
    if (ev && S[ev.id]) out.push(one(ev.id));
    else if (r(3) === 0) out.push(one(seasonOf(t.day)));
    else out.push(one(t.min < 12 * 60 ? "morning" : t.min < 17 * 60 ? "afternoon" : "evening"));
  }
  if (!res.again || res.gained) out.push(one(res.verdict));
  if (res.milestone) out.push(one("m" + res.milestone));
  return out.filter(Boolean);
}
