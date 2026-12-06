// Bản đồ Port Lumi: chia theo khu phố, mỗi khu liệt kê các địa điểm.
// Thêm khu phố mới = thêm một mục vào DISTRICTS; thêm chỗ mới = thêm một dòng vào places.
// Mỗi địa điểm: where = cảnh Lina sẽ đứng ("home" căn hộ, "street" phố chính, "lane" Maple Lane,
// "house" Maple House, "gallery" phòng trưng bày), x = chỗ đứng trong cảnh đó,
// need = điều kiện mở (tên khoá trong NEEDS ở index.html), icon = hình vẽ ở ICONS bên dưới.

export const DISTRICTS = [
  {
    id: "main", color: "#ffe0e8",
    name: { en: "Main Street", vi: "Phố chính" },
    note: { en: "Where Lina's story starts", vi: "Nơi Lina bắt đầu" },
    places: [
      { id: "apt",    icon: "home",  where: "home",   x: 230,  name: { en: "Lina's apartment", vi: "Căn hộ của Lina" } },
      { id: "shop",   icon: "dress", where: "street", x: 578,  name: { en: "Lumi Boutique", vi: "Lumi Boutique" } },
      { id: "cafe",   icon: "cup",   where: "street", x: 856,  name: { en: "Lumis Café", vi: "Lumis Café" } },
      { id: "sea",    icon: "wave",  where: "street", x: 1120, name: { en: "Seaside park", vi: "Công viên bờ biển" } },
    ],
  },
  {
    id: "maple", color: "#fff1c9",
    name: { en: "Maple Lane", vi: "Maple Lane" },
    note: { en: "The street next door", vi: "Khu phố bên cạnh" },
    places: [
      { id: "house",  icon: "heart", where: "lane", x: 174, name: { en: "Maple House", vi: "Maple House" }, forSale: true },
      { id: "furni",  icon: "sofa",  where: "lane", x: 572, name: { en: "Lumi Home", vi: "Lumi Home" } },
      { id: "runway", icon: "star",  where: "lane", x: 912, name: { en: "Lumi Runway", vi: "Lumi Runway" } },
    ],
  },
  {
    id: "home2", color: "#dff3ee", need: "house",
    name: { en: "Inside Maple House", vi: "Trong Maple House" },
    note: { en: "Lina's own home", vi: "Nhà riêng của Lina" },
    places: [
      { id: "dress",   icon: "hanger", where: "house",   x: 236,  name: { en: "Dressing room", vi: "Phòng thay đồ" } },
      { id: "bed",     icon: "bed",    where: "house",   x: 640,  name: { en: "Bedroom", vi: "Phòng ngủ" } },
      { id: "garden",  icon: "flower", where: "house",   x: 930,  name: { en: "Garden", vi: "Khu vườn" } },
      { id: "gallery", icon: "frame",  where: "gallery", x: 28,   name: { en: "Photo gallery", vi: "Phòng trưng bày" } },
      { id: "sewing",  icon: "needle", where: "sewing",  x: 28,   name: { en: "Sewing room", vi: "Phòng may" } },
    ],
  },
];

export const MAP_T = {
  en: { map: "Map", mapP: "Tap a place to go there.", here: "You're here", locked: "Buy Maple House to unlock", sale: "For sale", go: "Off to {p}!", close: "Close" },
  vi: { map: "Bản đồ", mapP: "Chạm một địa điểm để tới đó.", here: "Đang ở đây", locked: "Mua Maple House để mở", sale: "Đang rao bán", go: "Đi tới {p}!", close: "Đóng" },
};

// chỗ Lina đang đứng gần nhất trên bản đồ (cùng cảnh, x gần nhất)
export function hereId(where, x) {
  let best = null, d = Infinity;
  for (const dt of DISTRICTS) for (const p of dt.places) {
    if (p.where !== where) continue;
    const k = Math.abs(p.x - x);
    if (k < d) { d = k; best = p.id; }
  }
  return best;
}
export const placeById = (id) => { for (const dt of DISTRICTS) for (const p of dt.places) if (p.id === id) return [dt, p]; return []; };

// ---- hình nhỏ 16×16 vẽ bằng ô vuông: mỗi dòng [màu, x, y, rộng, cao] ----
const K = "#5a3a4a";
export const ICONS = {
  home:   [["#e58a7a", 2, 6, 12, 9], [K, 1, 5, 14, 2], [K, 3, 3, 10, 2], [K, 5, 1, 6, 2], ["#3aa3b0", 6, 9, 4, 6], ["#ffd86b", 3, 8, 2, 2], ["#ffd86b", 11, 8, 2, 2]],
  dress:  [[K, 7, 1, 2, 2], ["#ff8fab", 6, 3, 4, 4], ["#ff8fab", 4, 7, 8, 3], ["#ff8fab", 3, 10, 10, 4], ["#fff", 5, 11, 1, 1], ["#fff", 9, 12, 1, 1], ["#ffc2d1", 6, 7, 4, 1]],
  cup:    [["#fff6ea", 3, 5, 9, 8], [K, 3, 13, 9, 1], ["#a0684a", 4, 5, 7, 2], [K, 12, 7, 2, 4], [K, 2, 14, 12, 1], ["#c9b6ff", 5, 1, 1, 3], ["#c9b6ff", 8, 1, 1, 3]],
  wave:   [["#8fd3e8", 0, 8, 16, 8], ["#3aa3b0", 0, 11, 16, 5], ["#fff", 2, 8, 3, 1], ["#fff", 9, 9, 4, 1], ["#ffd86b", 10, 1, 4, 4], ["#fff", 2, 3, 1, 3], ["#ff8fab", 3, 2, 3, 2]],
  heart:  [["#ff8fab", 2, 3, 5, 5], ["#ff8fab", 9, 3, 5, 5], ["#ff8fab", 3, 8, 10, 3], ["#ff8fab", 5, 11, 6, 2], ["#ff8fab", 7, 13, 2, 1], ["#fff", 4, 4, 2, 2]],
  sofa:   [["#3aa3b0", 2, 4, 12, 6], ["#2b7f8c", 1, 8, 3, 5], ["#2b7f8c", 12, 8, 3, 5], ["#7fd0c8", 4, 9, 8, 3], [K, 2, 13, 2, 2], [K, 12, 13, 2, 2]],
  star:   [["#ffd86b", 7, 1, 2, 3], ["#ffd86b", 1, 5, 14, 3], ["#ffd86b", 3, 8, 10, 2], ["#ffd86b", 4, 10, 3, 3], ["#ffd86b", 9, 10, 3, 3], ["#ffd86b", 5, 4, 6, 1], ["#fff", 6, 6, 2, 1]],
  hanger: [[K, 7, 1, 2, 1], [K, 8, 2, 1, 3], [K, 6, 5, 4, 1], [K, 4, 6, 2, 1], [K, 10, 6, 2, 1], [K, 2, 7, 12, 1], ["#c9b6ff", 3, 8, 10, 6], ["#fff", 5, 9, 1, 4]],
  bed:    [["#a0684a", 1, 4, 2, 11], ["#a0684a", 13, 7, 2, 8], ["#fff", 3, 7, 4, 3], ["#ff8fab", 3, 10, 10, 3], ["#ffc2d1", 7, 9, 6, 1], [K, 3, 13, 10, 1]],
  flower: [["#5bb06a", 7, 8, 2, 7], ["#5bb06a", 4, 11, 3, 2], ["#ff8fab", 5, 2, 6, 6], ["#ffd86b", 7, 4, 2, 2], ["#ff8fab", 10, 9, 3, 3], ["#c9b6ff", 2, 7, 3, 3]],
  frame:  [["#e0a030", 1, 2, 14, 12], ["#8fd3e8", 3, 4, 10, 8], ["#5bb06a", 3, 9, 10, 3], ["#fff", 9, 5, 2, 2], [K, 6, 0, 4, 2]],
  needle: [["#ff8fab", 2, 6, 8, 8], ["#ffc2d1", 3, 7, 6, 6], [K, 5, 6, 1, 8], [K, 3, 9, 6, 1], ["#c9c9d6", 11, 1, 2, 11], [K, 11, 1, 2, 1], ["#3aa3b0", 9, 3, 2, 1], ["#3aa3b0", 8, 4, 1, 3]],
  lock:   [[K, 5, 1, 6, 2], [K, 4, 2, 2, 5], [K, 10, 2, 2, 5], ["#ffd86b", 3, 7, 10, 8], [K, 7, 9, 2, 3]],
};
export function drawIcon(cv, kind, grey = false) {
  const g = cv.getContext("2d"), s = cv.width / 16;
  g.clearRect(0, 0, cv.width, cv.height);
  for (const [c, x, y, w, h] of ICONS[kind] || []) { g.fillStyle = c; g.fillRect(x * s, y * s, w * s, h * s); }
  if (grey) { g.globalCompositeOperation = "saturation"; g.fillStyle = "#888"; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = "source-over"; }
}
