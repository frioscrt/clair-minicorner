// Nhà riêng của Lina: Maple House (Mốc 6 cuộc sống). Toà "Coming soon" ở Maple Lane thành nhà rao bán;
// đủ xu thì mua, mua xong vào ở luôn. Căn hộ cũ vẫn giữ: ngủ ở đâu thì sáng dậy ở đó.
// Bên trong là một cảnh cuộn ngang (như phố) gồm 3 phòng, từ trái sang:
//   phòng thay đồ (0–440): cửa ra phố, cửa phòng may (song/may.js), cửa phòng trưng bày (song/trung-bay.js), gương soi, tủ lớn, 3 ma-nơ-canh;
//   phòng ngủ (BX–BX+360): bố cục y như căn hộ (10 chỗ đồ đạc của song/noi-that.js), đổi kiểu riêng bằng Decorate;
//   vườn (832–HW): luống hoa đổi theo mùa, bồn tắm chim, xích đu, cây.
// Đồ nội thất mua ở Lumi Home dùng chung cho cả hai nơi (home.own), mỗi nơi chọn kiểu riêng (house.use).
// Ván: house = { bought: ngày mua (0 = chưa mua), use: { [chỗ]: bộ } }.
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B, DX, WINDOW, seasonSky } from "./phong.js";
import { SLOTS, SETS } from "./noi-that.js";
import { R, pixText, pixWidth, tree, snowCap } from "./pho.js";
import { artOf } from "./ban-ve.js";
import { drawHouseNew } from "./nha-moi.js";

export const HOUSE_PRICE = 4500;   // L.4: Clair đổi 1.500 → 4.500 xu (07/12); ván đã mua nhà giữ nguyên
export const HW = 1100;
export const HOUSE_WALK = [24, HW - 24];
export const BX = 456;              // mép trái phòng ngủ
export const FO = BX - DX;          // dời hệ toạ độ căn hộ (dải BASE_W) sang phòng ngủ trong nhà
export const GX = 832;              // mép trái vườn
export const HOUSE_IN = 26;         // vào nhà thì đứng cạnh cửa
export const LANE_HOUSE = { x0: 60, x1: 288, y0: 0, y1: 160, go: 174 };   // toà nhà trên Maple Lane
export const MANNEQUINS = [312, 362, 412];
// vùng chạm trong nhà (toạ độ nhà); go = chỗ Lina đứng
export const HOUSE_SPOTS = {
  exit:     { x0: 2,   x1: 46,  y0: B - 104, go: HOUSE_IN },
  sewing:   { x0: 54,  x1: 92,  y0: B - 100, go: 73 },
  gallery:  { x0: 98,  x1: 136, y0: B - 100, go: 117 },
  mirror:   { x0: 144, x1: 180, y0: B - 116, go: 162 },
  closet:   { x0: 188, x1: 284, y0: B - 160, go: 236 },
  flowers:  { x0: 846, x1: 966, y0: B - 40,  go: 906 },
  birdbath: { x0: 972, x1: 998, y0: B - 46,  go: 985 },
  swing:    { x0: 1006, x1: 1058, y0: B - 120, go: 1032 },
};

// ---------- ván ----------
export const defaultHouse = () => ({ bought: 0, use: Object.fromEntries(SLOTS.map((s) => [s.id, "cozy"])) });
// own: danh sách kiểu đã mua (home.own); kiểu chưa có thì về Cozy
export function cleanHouse(h, own = []) {
  const d = defaultHouse();
  if (!h || typeof h !== "object") return d;
  const bought = Math.max(0, Math.floor(+h.bought || 0));
  const use = {};
  for (const s of SLOTS) { const k = h.use && h.use[s.id]; use[s.id] = SETS.includes(k) && (k === "cozy" || own.includes(`${s.id}/${k}`)) ? k : "cozy"; }
  return { bought, use };
}
// mua nhà: trả { ok, coins, house, why }; why = "owned" | "coins"
export function buyHouse(coins, house, day, price = HOUSE_PRICE) {
  if (house && house.bought) return { ok: false, coins, house, why: "owned" };
  if (coins < price) return { ok: false, coins, house, why: "coins" };
  return { ok: true, coins: coins - price, house: { ...defaultHouse(), bought: Math.max(1, Math.floor(day) || 1) } };
}
// "home" của phòng ngủ trong nhà, để dùng lại các hàm của noi-that.js
export const houseHome = (home, house) => ({ use: house.use, own: home.own });

// ---------- vẽ ----------
function O(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }

// lớp tĩnh trong nhà: tường, sàn, cửa, gương, tủ, vườn. Ô kính cửa sổ phòng ngủ và trời trên vườn để trống.
// ver: "new" = bản vẽ lại 06/12 (song/nha-moi.js), "old" = bản cũ bên dưới (giữ nguyên, chọn ở Menu > Hình cảnh)
export function drawHouse(season = "spring", ver = artOf("house")) {
  if (ver === "new") return drawHouseNew(season, { HW, BX, GX, MANNEQUINS });
  const c = document.createElement("canvas"); c.width = HW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  // sàn gỗ sáng xương cá cho cả trong nhà
  R(g, 0, 162, GX, 4, "#fff6ee"); R(g, 0, 166, GX, 1, "#d9b48f");
  R(g, 0, 167, GX, RH - 167, "#dfb184");
  for (let y = 167, k = 0; y < RH; y += 6, k++) for (let x = (k % 2) * 8; x < GX; x += 16) { R(g, x, y, 8, 1, "#c99a6c"); R(g, x + 8, y, 1, 6, "#c99a6c"); }

  // ===== phòng thay đồ: tường tím lavender sọc, chân tường trắng =====
  R(g, 0, 0, 440, 162, "#efe4fb");
  for (let x = 4; x < 440; x += 14) R(g, x, 0, 6, 150, "#e6d8f7");
  R(g, 0, 0, 440, 6, "#d8c6f0"); R(g, 0, 150, 440, 12, "#f6efff"); R(g, 0, 150, 440, 1, "#d8c6f0");
  // cửa ra phố: khung gỗ trắng, cánh bạc hà, ô kính tròn, tay nắm vàng, thảm
  R(g, 4, B - 102, 40, 102, "#fffaf4"); R(g, 4, B - 102, 40, 2, "#ffffff");
  R(g, 8, B - 96, 32, 96, "#7fd3b8"); R(g, 8, B - 96, 32, 2, "#a8e4d2"); R(g, 38, B - 96, 2, 96, "#5fb79c");
  O(g, 24, B - 76, 9, 9, "#fffaf4"); O(g, 24, B - 76, 7, 7, "#cfeaf5"); R(g, 20, B - 81, 2, 4, "#f2fbff");
  R(g, 12, B - 56, 24, 22, "#6fc7ab"); R(g, 12, B - 24, 24, 18, "#6fc7ab");
  R(g, 32, B - 48, 4, 4, "#f2d36b"); R(g, 33, B - 47, 2, 2, "#fff4b0");
  R(g, 2, B - 2, 44, 4, "#c9b6ff"); for (let x = 5; x < 44; x += 5) R(g, x, B - 1, 2, 2, "#f6efff");
  // hai cửa phòng: phòng may (cánh hồng, ống chỉ + kéo trên cánh), phòng trưng bày ảnh (khung ảnh nhỏ trên cánh)
  for (const [x, name, col, dark] of [[54, "SEWING", "#ffc2d1", "#e88aa4"], [98, "GALLERY", "#ffe3a8", "#e0b050"]]) {
    R(g, x, B - 100, 38, 100, "#fffaf4"); R(g, x + 3, B - 96, 32, 96, col); R(g, x + 3, B - 96, 32, 2, "#ffffff");
    R(g, x + 6, B - 90, 26, 34, dark); R(g, x + 7, B - 89, 24, 32, col); R(g, x + 6, B - 50, 26, 40, dark); R(g, x + 7, B - 49, 24, 38, col);
    R(g, x + 29, B - 52, 3, 3, "#f2d36b");
    const tw = pixWidth(name, 1);
    R(g, x + 19 - tw / 2 - 3, B - 116, tw + 6, 11, "#5a3a4a"); R(g, x + 19 - tw / 2 - 2, B - 115, tw + 4, 9, "#fff6ea");
    pixText(g, name, Math.round(x + 19 - tw / 2), B - 113, "#9f8be0", 1);
    if (name === "SEWING") {   // ống chỉ đỏ có kim + kéo bạc trên cánh cửa
      R(g, x + 10, B - 86, 12, 3, "#f6e6d6"); R(g, x + 11, B - 83, 10, 14, "#e0485e"); R(g, x + 11, B - 83, 3, 14, "#ff8fab"); R(g, x + 10, B - 69, 12, 3, "#f6e6d6");
      R(g, x + 25, B - 88, 1, 18, "#b8bfcf"); R(g, x + 24, B - 89, 3, 2, "#8a90a4");
      R(g, x + 17, B - 80, 9, 1, "#e0485e");   // sợi chỉ xỏ kim
      R(g, x + 12, B - 64, 14, 1, "#8a90a4"); R(g, x + 12, B - 63, 14, 1, "#b8bfcf"); O(g, x + 28, B - 65, 2, 2, "#9f8be0"); O(g, x + 28, B - 61, 2, 2, "#9f8be0");
    } else {   // khung ảnh vàng nhỏ
      R(g, x + 9, B - 86, 20, 24, "#b98a22"); R(g, x + 10, B - 85, 18, 22, "#e9b949"); R(g, x + 12, B - 83, 14, 18, "#cfeaf5");
      R(g, x + 12, B - 71, 14, 6, "#9ed58a"); R(g, x + 17, B - 79, 4, 4, "#ffd36b"); R(g, x + 18, B - 76, 2, 6, "#ff9fb8");
    }
    // mũi tên "vào"
    R(g, x + 15, B - 40, 8, 2, "#c77dff"); R(g, x + 21, B - 42, 2, 6, "#c77dff"); R(g, x + 23, B - 40, 1, 2, "#c77dff");
  }
  // gương soi toàn thân khung vàng trên chân đế
  O(g, 162, B - 66, 17, 48, "#e9b949"); O(g, 162, B - 66, 14, 45, "#dff3fb");
  O(g, 162, B - 66, 10, 40, "#eaf8fd"); R(g, 154, B - 96, 3, 30, "#ffffff"); R(g, 158, B - 102, 2, 10, "#ffffff");
  O(g, 162, B - 116, 5, 4, "#e9b949"); R(g, 160, B - 120, 4, 3, "#ff9fb8");
  R(g, 150, B - 18, 3, 18, "#c9952e"); R(g, 171, B - 18, 3, 18, "#c9952e"); R(g, 146, B - 3, 32, 3, "#c9952e");
  // tủ lớn mở cửa: thanh treo đầy áo, kệ giày, hộp mũ (nhìn là biết chạm để thay đồ)
  R(g, 188, B - 160, 96, 160, "#fffaf4"); R(g, 186, B - 164, 100, 6, "#f6e6d6"); R(g, 186, B - 164, 100, 1, "#e0c8b0");
  R(g, 192, B - 154, 88, 150, "#f3e3ee");
  R(g, 192, B - 140, 88, 2, "#c9a27a");   // thanh treo
  const cl = ["#ff9fb8", "#9fd0f0", "#ffd86b", "#c9b6ff", "#3fae86", "#ff8a5a", "#fffaf2", "#5d84c8", "#ffc2d1", "#bfe3d0"];
  cl.forEach((col, i) => {
    const x = 195 + i * 8.4, long = i % 3 === 1;
    R(g, Math.round(x) + 2, B - 141, 2, 3, "#8a7a8a");
    R(g, Math.round(x), B - 138, 7, long ? 52 : 34, col); R(g, Math.round(x), B - 138, 7, 1, "#ffffff"); R(g, Math.round(x) + 6, B - 138, 1, long ? 52 : 34, "rgba(90,58,74,.18)");
  });
  R(g, 192, B - 80, 88, 3, "#e8d2c0"); R(g, 192, B - 77, 88, 1, "#c9a27a");   // kệ giữa
  // hộp mũ + túi trên kệ giữa
  O(g, 206, B - 86, 10, 6, "#ffd6e2"); R(g, 196, B - 92, 20, 6, "#ffd6e2"); O(g, 206, B - 92, 10, 3, "#ffe9f0"); R(g, 196, B - 89, 20, 2, "#e88aa4");
  R(g, 228, B - 92, 14, 12, "#9f8be0"); R(g, 231, B - 97, 8, 2, "#7a68c0"); R(g, 231, B - 97, 2, 5, "#7a68c0"); R(g, 237, B - 97, 2, 5, "#7a68c0");
  R(g, 252, B - 90, 20, 10, "#ffd86b"); R(g, 252, B - 90, 20, 1, "#fff4b0"); R(g, 260, B - 88, 4, 3, "#e0a030");
  // kệ giày dưới: 2 tầng
  for (const y of [B - 46, B - 22]) R(g, 192, y, 88, 2, "#e8d2c0");
  const shoe = (x, y, col) => { R(g, x, y - 6, 9, 6, col); R(g, x + 9, y - 3, 4, 3, col); R(g, x, y - 1, 13, 1, "#5a3a4a"); };
  ["#e0485e", "#5a4a7a", "#fffaf2", "#ff9fb8", "#6a4332"].forEach((col, i) => shoe(196 + i * 17, B - 46, col));
  ["#3fae86", "#ffd86b", "#2b2230", "#9fd0f0", "#c77dff"].forEach((col, i) => shoe(196 + i * 17, B - 22, col));
  R(g, 188, B - 4, 96, 4, "#f6e6d6");
  // dải đèn rọi + 3 bục ma-nơ-canh (ma-nơ-canh vẽ trong index.html theo bộ đã lưu)
  R(g, 292, 10, 140, 3, "#c9b6ff");
  MANNEQUINS.forEach((x, i) => {
    R(g, x - 4, 13, 8, 5, "#9f8be0"); R(g, x - 3, 18, 6, 2, "#fff4d0");
        O(g, x, B + 1, 22, 4, "#e6d8f7"); O(g, x, B, 20, 3, "#fffaf4");
    // thẻ số bộ gắn trước bục
    R(g, x - 5, B + 1, 11, 9, "#5a3a4a"); R(g, x - 4, B + 2, 9, 7, "#fff6ea"); pixText(g, String(i + 1), x - 1, B + 3, "#9f8be0", 1);
  });
  // đèn thả trần
  for (const x of [120, 262]) { R(g, x, 0, 1, 18, "#8a7aa8"); R(g, x - 7, 18, 15, 6, "#ffd6e2"); R(g, x - 7, 18, 15, 1, "#ffffff"); R(g, x - 3, 24, 7, 2, "#fff4d0"); }

  // vách ngăn có vòm giữa phòng thay đồ và phòng ngủ
  arch(g, 440);

  // ===== phòng ngủ: tường kem có chấm hồng, cửa sổ ở đúng chỗ như căn hộ =====
  R(g, BX, 0, 360, 162, "#fff3ea");
  for (let y = 12, k = 0; y < 146; y += 14, k++) for (let x = BX + 6 + (k % 2) * 9; x < BX + 360; x += 18) R(g, x, y, 2, 2, "#ffd6e2");
  R(g, BX, 0, 360, 6, "#f3d5c2"); R(g, BX, 150, 360, 12, "#ffeadd"); R(g, BX, 150, 360, 1, "#e8c3aa");
  const { y: wy, w: ww, h: wh } = WINDOW, wx = FO + WINDOW.x;
  R(g, wx - 5, wy - 5, ww + 10, wh + 10, "#fff6ee"); R(g, wx - 5, wy + wh + 5, ww + 10, 1, "#d9c3b0");
  R(g, wx - 8, wy + wh + 2, ww + 16, 5, "#fffaf4"); R(g, wx - 8, wy + wh + 7, ww + 16, 1, "#d9c3b0");
  g.clearRect(wx, wy, ww, wh);
  R(g, wx + ww / 2 - 1, wy, 2, wh, "#fff6ee"); R(g, wx, wy + 30, ww, 2, "#fff6ee");

  // vách có cửa kính mở ra vườn
  R(g, BX + 360, 0, 16, 167, "#fffaf4"); R(g, BX + 360, 0, 1, 167, "#e8d8c8"); R(g, BX + 375, 0, 1, 167, "#e8d8c8");
  R(g, BX + 362, 20, 12, 140, "#cfeaf5"); R(g, BX + 364, 24, 2, 40, "#ffffff"); R(g, BX + 362, 88, 12, 2, "#fffaf4");

  // ===== vườn: trời để trống phía trên, hàng rào, cỏ, lối đá =====
  // hàng rào gỗ trắng + bụi cây phía sau
  for (let x = GX; x < HW; x += 22) O(g, x + 11, 124, 16, 12, winter ? "#e6eef8" : "#5fb46a");
  for (let x = GX; x < HW; x += 22) O(g, x + 4, 128, 12, 9, winter ? "#ffffff" : "#7cc46a");
  for (let x = GX + 2; x < HW; x += 10) { R(g, x, 128, 7, 34, "#fffaf4"); R(g, x, 126, 7, 2, "#ffffff"); R(g, x + 2, 124, 3, 2, "#fffaf4"); R(g, x + 6, 128, 1, 34, "#e0d6cc"); }
  R(g, GX, 138, HW - GX, 3, "#f2ebe2"); R(g, GX, 152, HW - GX, 3, "#f2ebe2");
  if (winter) for (let x = GX + 2; x < HW; x += 10) R(g, x, 123, 7, 2, "#ffffff");
  // cỏ
  R(g, GX, 160, HW - GX, RH - 160, winter ? "#eef3fa" : "#8fd07a"); R(g, GX, 160, HW - GX, 2, winter ? "#ffffff" : "#a8e090");
  for (let x = GX + 3; x < HW; x += 7) R(g, x, 164 + (x % 5) * 6, 1, 3, winter ? "#d6e0ee" : "#6fbf62");
  // lối đá
  for (const [x, y] of [[GX + 8, 184], [GX + 40, 188], [GX + 78, 184], [GX + 118, 190], [GX + 160, 185], [GX + 200, 189]]) { O(g, x + 9, y, 10, 4, "#d8d2cc"); O(g, x + 8, y - 1, 8, 2, "#ece6e0"); }
  // luống hoa theo mùa
  R(g, 846, B - 14, 120, 14, "#a8704a"); R(g, 846, B - 14, 120, 2, "#c4895d"); R(g, 848, B - 12, 116, 8, "#7a4e30");
  const fl = { spring: [["#ff8fb8", "#ffd36b", "#ffffff"], "tulip"], summer: [["#ffd36b", "#ff9a3a", "#ffe9a0"], "sun"], autumn: [["#e0603a", "#f0a030", "#c77dff"], "mum"], winter: [["#e0485e", "#ffffff", "#e0485e"], "berry"] }[season];
  for (let i = 0; i < 10; i++) {
    const x = 852 + i * 11, col = fl[0][i % 3];
    if (fl[1] === "berry") { R(g, x, B - 22, 9, 8, "#2f7f62"); R(g, x, B - 24, 9, 3, "#ffffff"); R(g, x + 2, B - 18, 2, 2, col); R(g, x + 6, B - 20, 2, 2, col); continue; }
    const h = fl[1] === "sun" ? 34 + (i % 2) * 8 : 18 + (i % 3) * 4;
    R(g, x + 4, B - 14 - h, 2, h, "#3f9e55"); R(g, x + 1, B - 14 - h / 2, 4, 2, "#4fbf6a"); R(g, x + 6, B - 18 - h / 3, 4, 2, "#4fbf6a");
    if (fl[1] === "tulip") { R(g, x + 2, B - 20 - h, 6, 7, col); R(g, x + 2, B - 22 - h, 2, 3, col); R(g, x + 6, B - 22 - h, 2, 3, col); R(g, x + 3, B - 19 - h, 1, 4, "rgba(255,255,255,.6)"); }
    else if (fl[1] === "sun") { O(g, x + 5, B - 17 - h, 6, 6, col); O(g, x + 5, B - 17 - h, 3, 3, "#7a4e30"); }
    else { O(g, x + 5, B - 17 - h, 4, 4, col); R(g, x + 4, B - 18 - h, 2, 2, "#fff0c0"); }
  }
  if (season === "autumn") for (const [x, c2] of [[870, "#f0a030"], [930, "#e0603a"], [1000, "#ffd04a"], [1070, "#e0603a"]]) R(g, x, B - 2, 4, 2, c2);
  // bồn tắm chim
  R(g, 982, B - 30, 6, 30, "#d8d2cc"); R(g, 978, B - 4, 14, 4, "#c8c0b8");
  O(g, 985, B - 34, 13, 4, "#c8c0b8"); O(g, 985, B - 35, 10, 2, winter ? "#e6f2fa" : "#9fd0f0");
  // xích đu khung gỗ
  R(g, 1008, B - 118, 4, 118, "#a8704a"); R(g, 1052, B - 118, 4, 118, "#a8704a"); R(g, 1004, B - 122, 56, 5, "#8f5f3c"); R(g, 1004, B - 122, 56, 1, "#c4895d");
  R(g, 1020, B - 117, 1, 74, "#8f5f3c"); R(g, 1044, B - 117, 1, 74, "#8f5f3c");
  R(g, 1016, B - 44, 34, 5, "#ff9fb8"); R(g, 1016, B - 44, 34, 1, "#ffc2d1"); R(g, 1016, B - 40, 34, 1, "#e07a96");
  for (const x of [1018, 1026, 1034, 1042]) R(g, x, B - 120, 4, 3, winter ? "#ffffff" : "#ff8fb8");
  if (winter) snowCap(g, 1004, B - 121, 56);
  tree(g, 1088, 8, season, 1);
  // bảng tên nhà nhỏ cạnh cửa kính
  const nm = "MAPLE HOUSE", nw = pixWidth(nm, 1);
  R(g, GX + 6, 98, nw + 8, 13, "#5a3a4a"); R(g, GX + 7, 99, nw + 6, 11, "#fff6ea"); pixText(g, nm, GX + 10, 102, "#3fae86", 1);
  return c;
}
// vòm cửa giữa hai phòng: cột trắng hai bên, vòm trên
function arch(g, x) {
  R(g, x, 0, 16, 167, "#fffaf4"); R(g, x, 0, 1, 167, "#e8d8c8"); R(g, x + 15, 0, 1, 167, "#e8d8c8");
  R(g, x - 2, 160, 20, 7, "#f6e6d6");
}

// trời trên vườn (toạ độ màn: cam = mép trái khung nhìn trong nhà)
export function drawGardenSky(g, cam, vw, min, season = "spring") {
  const x0 = GX - cam; if (x0 >= vw) return;
  const s = seasonSky(min, season);
  const gr = g.createLinearGradient(0, 0, 0, 140); gr.addColorStop(0, s.top); gr.addColorStop(1, s.bottom);
  g.fillStyle = gr; g.fillRect(Math.max(0, x0), 0, vw - Math.max(0, x0), 140);
  if (s.dark > 0.35) {
    g.fillStyle = `rgba(255,250,220,${Math.min(1, (s.dark - 0.35) * 4)})`;
    for (let i = 0; i < 16; i++) { const x = x0 + 10 + (i * 61) % (HW - GX - 20), y = 6 + (i * 37) % 80; if (x >= 0 && x < vw) g.fillRect(x, y, 1, 1); }
  }
  const cloud = s.dark > 0.3 ? "rgba(120,130,180,.5)" : "rgba(255,255,255,.9)";
  g.fillStyle = cloud;
  for (const [cx, cy] of [[40, 22], [150, 40], [230, 16]]) { const x = x0 + cx; g.fillRect(x, cy, 30, 6); g.fillRect(x + 6, cy - 4, 16, 4); }
}

// bóng tối theo giờ (trừ ô kính phòng ngủ) + đèn trần phòng thay đồ, đèn lồng vườn; trả độ tối
export function drawHouseLight(g, cam, vw, min, season = "spring") {
  const d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return 0;
  const { x, y, w, h } = WINDOW, wx = FO + x - cam;
  g.save(); g.beginPath(); g.rect(0, 0, vw, RH); g.rect(wx + w, y, -w, h); g.clip("evenodd");
  g.fillStyle = `rgba(22,26,66,${d * 0.92})`; g.fillRect(0, 0, vw, RH);
  g.restore();
  if (d < 0.2) return d;
  const k = Math.min(1, (d - 0.2) * 3);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [lx, ly, r] of [[120, 26, 90], [262, 26, 90], [312, 20, 40], [362, 20, 40], [412, 20, 40]]) {
    const sx = lx - cam; if (sx < -r || sx > vw + r) continue;
    const gr = g.createRadialGradient(sx, ly, 2, sx, ly + 40, r);
    gr.addColorStop(0, `rgba(255,214,150,${0.42 * k})`); gr.addColorStop(1, "rgba(255,214,150,0)");
    g.fillStyle = gr; g.fillRect(sx - r, ly - 10, r * 2, r * 2);
  }
  // dây đèn trên xích đu
  for (const lx of [1020, 1028, 1036, 1044]) {
    const sx = lx - cam; if (sx < -20 || sx > vw + 20) continue;
    const gr = g.createRadialGradient(sx, B - 119, 1, sx, B - 119, 18);
    gr.addColorStop(0, `rgba(255,200,140,${0.5 * k})`); gr.addColorStop(1, "rgba(255,200,140,0)");
    g.fillStyle = gr; g.fillRect(sx - 18, B - 137, 36, 36);
  }
  g.restore();
  g.fillStyle = `rgba(255,240,190,${k})`;
  for (const lx of [120, 262]) g.fillRect(lx - 3 - cam, 24, 7, 2);
  for (const lx of MANNEQUINS) g.fillRect(lx - 3 - cam, 18, 6, 2);
  for (const lx of [1018, 1026, 1034, 1042]) g.fillRect(lx - cam, B - 120, 4, 3);
  return d;
}

// ---------- mặt tiền trên Maple Lane (toạ độ phố 2, toà 60–288) ----------
// chưa mua: cửa sổ đóng ván, bảng FOR SALE ghi giá; đã mua: nhà xinh có cửa sổ hoa, hộp thư tên Lina
export function drawHouseFront(g, season, bought, price = HOUSE_PRICE) {
  const winter = season === "winter";
  if (!bought) {
    R(g, 60, 0, 228, 160, "#d9cdf2");
    for (let y = 26; y < 160; y += 7) for (let x = 60 + ((y / 7) % 2) * 7; x < 288; x += 14) R(g, x, y, 12, 1, "#cbbde8");
    R(g, 60, 18, 228, 7, "#a898d0"); R(g, 60, 18, 228, 2, "#bcaee0"); if (winter) snowCap(g, 60, 18, 228);
    for (const x of [72, 204]) {
      R(g, x - 2, 46, 66, 72, "#fffaf2"); R(g, x, 48, 62, 68, "#8a7aa8");
      for (const [y, t] of [[56, -1], [76, 1], [96, -1]]) { g.save(); g.translate(x + 31, y + 4); g.rotate(t * 0.12); R(g, -34, -5, 68, 10, "#c4895d"); R(g, -34, -5, 68, 2, "#d9a77f"); R(g, -30, -1, 2, 2, "#7a4e30"); R(g, 28, -1, 2, 2, "#7a4e30"); g.restore(); }
    }
    R(g, 146, 62, 56, 98, "#fffaf2"); R(g, 150, 66, 48, 94, "#8a7aa8");
    for (const y of [86, 120]) { R(g, 146, y, 56, 9, "#c4895d"); R(g, 146, y, 56, 2, "#d9a77f"); }
    // bảng FOR SALE trên cọc, ghi giá + hình đồng xu
    const t1 = "FOR SALE", t2 = String(price), bw = Math.max(pixWidth(t1, 2), pixWidth(t2, 2) + 12) + 14;
    R(g, 174 - bw / 2 - 2, 96, bw + 4, 38, "#5a3a4a"); R(g, 174 - bw / 2, 98, bw, 34, "#fff6ea"); R(g, 174 - bw / 2, 98, bw, 3, "#ff9fb8");
    pixText(g, t1, 174 - pixWidth(t1, 2) / 2, 104, "#e0485e", 2);
    const cx = 174 - (pixWidth(t2, 2) + 12) / 2;
    O(g, cx + 4, 123, 5, 5, "#e0a030"); O(g, cx + 4, 123, 4, 4, "#ffd36b"); R(g, cx + 3, 121, 2, 4, "#e0a030");
    pixText(g, t2, cx + 12, 118, "#5a3a4a", 2);
    R(g, 160, 134, 3, 26, "#8f5f3c"); R(g, 185, 134, 3, 26, "#8f5f3c");
    // mũi tên nhỏ "chạm vào đây" trên bảng
    R(g, 172, 86, 4, 6, "#ff7aa0"); R(g, 169, 91, 10, 2, "#ff7aa0"); R(g, 171, 93, 6, 2, "#ff7aa0"); R(g, 173, 95, 2, 1, "#ff7aa0");
    return;
  }
  // đã mua: tường hồng phấn, ốp gỗ trắng, mái hiên, 2 cửa sổ có hộp hoa, cửa trắng có vòng hoa
  R(g, 60, 0, 228, 160, "#ffe1e8");
  for (let x = 64; x < 288; x += 12) R(g, x, 0, 2, 160, "#ffd3de");
  R(g, 60, 18, 228, 7, "#fffaf4"); R(g, 60, 18, 228, 2, "#ffffff"); R(g, 60, 25, 228, 1, "#e8c3cc"); if (winter) snowCap(g, 60, 18, 228);
  const flower = { spring: "#ff8fb8", summer: "#ffd36b", autumn: "#f0a030", winter: "#e0485e" }[season];
  for (const x of [74, 216]) {
    R(g, x - 6, 42, 70, 4, "#fffaf4");
    R(g, x - 2, 46, 62, 66, "#fffaf2"); R(g, x, 48, 58, 62, "#9fd0f0"); R(g, x, 48, 58, 24, "#bfe3f5");
    R(g, x + 28, 48, 2, 62, "#fffaf2"); R(g, x, 78, 58, 2, "#fffaf2"); R(g, x + 3, 51, 2, 22, "#e6f6ff");
    R(g, x, 48, 8, 62, "#ffc2d1"); R(g, x + 50, 48, 8, 62, "#ffc2d1"); R(g, x, 48, 58, 4, "#ffc2d1");
    R(g, x - 4, 112, 66, 10, "#a8704a"); R(g, x - 4, 112, 66, 2, "#c4895d");
    for (let i = 0; i < 62; i += 6) { R(g, x - 2 + i, 106, 5, 6, winter ? "#2f7f62" : "#3fae86"); R(g, x - 1 + i, 105, 3, 3, winter ? "#ffffff" : flower); }
  }
  // cửa: vòm trắng, cánh hồng đậm, ô kính, tay nắm, số nhà, bậc thềm
  O(g, 174, 70, 26, 16, "#fffaf4"); R(g, 148, 70, 52, 90, "#fffaf4");
  O(g, 174, 72, 22, 13, "#cfeaf5"); R(g, 152, 72, 44, 10, "#cfeaf5");
  R(g, 154, 84, 40, 76, "#e8607e"); R(g, 154, 84, 40, 2, "#ff8fa8"); R(g, 173, 84, 2, 76, "#c84868");
  R(g, 158, 90, 12, 26, "#ff8fa8"); R(g, 178, 90, 12, 26, "#ff8fa8"); R(g, 158, 124, 12, 28, "#ff8fa8"); R(g, 178, 124, 12, 28, "#ff8fa8");
  R(g, 168, 118, 3, 4, "#f2d36b"); R(g, 177, 118, 3, 4, "#f2d36b");
  // vòng hoa trên cửa (đông: vòng thông đỏ)
  g.strokeStyle = winter ? "#2f7f62" : "#3fae86"; g.lineWidth = 3; g.beginPath(); g.arc(174, 100, 8, 0, 7); g.stroke();
  for (const a of [0, 1.6, 3.1, 4.7]) R(g, Math.round(174 + Math.cos(a) * 8) - 1, Math.round(100 + Math.sin(a) * 8) - 1, 3, 3, flower);
  R(g, 140, 156, 68, 4, "#e8d8c8"); R(g, 144, 152, 60, 4, "#f2ebe2");
  // biển tên + hộp thư "LINA"
  const nm = "MAPLE HOUSE", nw = pixWidth(nm, 1);
  R(g, 174 - nw / 2 - 5, 40, nw + 10, 11, "#5a3a4a"); R(g, 174 - nw / 2 - 4, 41, nw + 8, 9, "#fff6ea");
  pixText(g, nm, Math.round(174 - nw / 2), 43, "#e0485e", 1);
  R(g, 122, 140, 3, 20, "#8f5f3c"); R(g, 112, 127, 24, 14, "#3fae86"); R(g, 112, 127, 24, 2, "#6fcca4"); R(g, 134, 123, 2, 8, "#e0485e"); R(g, 134, 123, 6, 3, "#e0485e");
  pixText(g, "LINA", 115, 132, "#fff6ea", 1);
}
// cửa sổ nhà sáng đèn ban đêm (chỉ khi đã mua)
export const HOUSE_FRONT_LIT = [[74, 48, 58, 62], [216, 48, 58, 62], [152, 72, 44, 10]];
