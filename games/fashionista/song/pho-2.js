// Khu phố 2: Maple Lane (Mốc 5 cuộc sống). Đi qua biển chỉ đường ở đầu trái phố chính.
// Clair chốt 06/12: nội thất mua ở một tiệm nội thất bên khu phố khác; các toà vẽ rõ chức năng bằng code
// (tủ kính bày đồ) để nhìn là biết chỗ nào chạm được. Toà chưa dùng thì đóng ván, treo bảng "Coming soon".
// Toạ độ như phố chính: rộng LW, cao RH, vỉa hè ở B. Trời, mây, biển xa dùng chung drawStreetSky.
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { R, win, lamp, tree, snowCap, pot, pixText, pixWidth, signpost } from "./pho.js";

export const LW = 760;
export const LANE_WALK = [24, LW - 24];
export const LANE_SPOTS = {
  furni: { x0: 318, x1: 662, y0: 0, go: 572 },
  back:  { x0: 670, x1: LW,  y0: 120, go: 730 },
};
export const LANE_IN = 720;                     // đi từ phố chính sang thì đứng ở đây
export const FURNI_SIGN_X = 572;

export function drawLane(season = "spring") {
  const c = document.createElement("canvas"); c.width = LW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  // vỉa hè, lòng đường (như phố chính)
  R(g, 0, 160, LW, 30, "#e8dccb");
  for (let x = 0; x < LW; x += 20) R(g, x, 160, 1, 30, "#d6c7b2");
  R(g, 0, 160, LW, 2, "#d6c7b2"); R(g, 0, 175, LW, 1, "#d6c7b2");
  R(g, 0, 190, LW, 3, "#c9b9a2"); R(g, 0, 193, LW, RH - 193, "#7d7f8f");
  for (let x = 10; x < LW; x += 40) R(g, x, 197, 18, 2, "#f2efe6");
  if (winter) for (let x = 0; x < LW; x += 9) R(g, x, 189, 6 + (x % 4), 2, "#ffffff");

  // ---- góc cây đầu phố (0–56) ----
  R(g, 0, 118, 56, 42, winter ? "#e6eef8" : "#7cc46a"); R(g, 0, 118, 56, 2, winter ? "#ffffff" : "#9cd88a");
  tree(g, 22, 10, season, 1.2);

  // ---- toà chưa mở (60–288): tường tím nhạt, cửa sổ đóng ván, bảng Coming soon ----
  R(g, 60, 0, 228, 160, "#d9cdf2");
  for (let y = 26; y < 160; y += 7) for (let x = 60 + ((y / 7) % 2) * 7; x < 288; x += 14) R(g, x, y, 12, 1, "#cbbde8");
  R(g, 60, 18, 228, 7, "#a898d0"); R(g, 60, 18, 228, 2, "#bcaee0"); if (winter) snowCap(g, 60, 18, 228);
  for (const x of [72, 204]) {
    R(g, x - 2, 46, 66, 72, "#fffaf2"); R(g, x, 48, 62, 68, "#8a7aa8");
    for (const [y, t] of [[56, -1], [76, 1], [96, -1]]) { g.save(); g.translate(x + 31, y + 4); g.rotate(t * 0.12); R(g, -34, -5, 68, 10, "#c4895d"); R(g, -34, -5, 68, 2, "#d9a77f"); R(g, -30, -1, 2, 2, "#7a4e30"); R(g, 28, -1, 2, 2, "#7a4e30"); g.restore(); }
  }
  R(g, 146, 62, 56, 98, "#fffaf2"); R(g, 150, 66, 48, 94, "#8a7aa8");
  for (const y of [86, 120]) { R(g, 146, y, 56, 9, "#c4895d"); R(g, 146, y, 56, 2, "#d9a77f"); }
  // bảng Coming soon trên giá
  const cs1 = "COMING", cs2 = "SOON", bw = pixWidth(cs1, 2) + 14;
  R(g, 174 - bw / 2 - 2, 98, bw + 4, 34, "#5a3a4a"); R(g, 174 - bw / 2, 100, bw, 30, "#fff6ea");
  pixText(g, cs1, 174 - pixWidth(cs1, 2) / 2, 104, "#9f8be0", 2); pixText(g, cs2, 174 - pixWidth(cs2, 2) / 2, 118, "#9f8be0", 2);
  R(g, 160, 132, 3, 28, "#8f5f3c"); R(g, 185, 132, 3, 28, "#8f5f3c");

  lamp(g, 302);

  // ---- LUMI HOME, tiệm nội thất (318–662) ----
  R(g, 318, 0, 344, 160, "#fff1dc");
  for (let x = 318; x < 662; x += 43) R(g, x, 0, 5, 160, "#c98d5e");
  R(g, 318, 0, 344, 5, "#8f5f3c"); R(g, 318, 154, 344, 6, "#c98d5e");
  // bảng hiệu ngay trên cửa (như Lumi Boutique)
  const sign = "LUMI HOME", sw = pixWidth(sign, 2), sx = FURNI_SIGN_X;
  R(g, sx - 62, 8, 124, 28, "#3fae86"); R(g, sx - 62, 8, 124, 2, "#6fcca4"); R(g, sx - 62, 34, 124, 2, "#2b8a6a");
  for (const [x, y, w, h] of [[sx - 64, 6, 128, 2], [sx - 64, 36, 128, 2], [sx - 64, 6, 2, 32], [sx + 62, 6, 2, 32]]) R(g, x, y, w, h, "#5a3a4a");
  pixText(g, sign, sx - Math.floor(sw / 2), 14, "#fff6ea", 2);
  // mái nhà nhỏ trên chữ: hình ngôi nhà
  R(g, sx - 4, 27, 8, 6, "#fff6ea"); g.fillStyle = "#fff6ea"; g.beginPath(); g.moveTo(sx - 7, 28); g.lineTo(sx, 23); g.lineTo(sx + 7, 28); g.fill(); R(g, sx - 1, 30, 2, 3, "#3fae86");
  // mái hiên sọc xanh bạc hà
  R(g, 320, 40, 340, 3, "#2b8a6a");
  for (let x = 322; x < 658; x += 16) { R(g, x, 43, 8, 14, "#6fcca4"); R(g, x + 8, 43, 8, 14, "#fff6ea"); }
  for (let x = 322; x < 658; x += 16) { g.fillStyle = "#6fcca4"; g.beginPath(); g.arc(x + 4, 57, 4, 0, Math.PI); g.fill(); g.fillStyle = "#fff6ea"; g.beginPath(); g.arc(x + 12, 57, 4, 0, Math.PI); g.fill(); }
  if (winter) snowCap(g, 320, 41, 340);
  // tủ kính bày một góc phòng mẫu: tường hồng, tranh, đèn cây, sofa, cây, thảm
  R(g, 328, 66, 192, 86, "#5a3a4a"); R(g, 332, 70, 184, 78, "#ffe9ef");
  for (let x = 336; x < 516; x += 10) R(g, x, 70, 4, 56, "#ffdde6");
  R(g, 332, 126, 184, 22, "#d9a77f"); R(g, 332, 126, 184, 1, "#b27a4f"); for (let y = 132; y < 148; y += 5) R(g, 332, y, 184, 1, "#c98d5e");
  R(g, 352, 80, 26, 20, "#a8704a"); R(g, 354, 82, 22, 16, "#bfe3d0"); R(g, 354, 92, 22, 6, "#3aa3b0"); R(g, 366, 85, 4, 4, "#ff9f7a");
  // đèn cây
  R(g, 346, 84 + 20, 12, 10, "#fff1c9"); R(g, 351, 114, 2, 30, "#5a4a7a"); R(g, 347, 143, 10, 3, "#5a4a7a");
  // sofa
  R(g, 384, 112, 60, 18, "#8fd8c0"); R(g, 384, 112, 60, 2, "#b8eadb"); R(g, 380, 120, 8, 18, "#7cc8b0"); R(g, 440, 120, 8, 18, "#7cc8b0");
  R(g, 388, 128, 52, 8, "#a8e4d2"); R(g, 380, 136, 68, 3, "#5fae96"); R(g, 384, 139, 3, 5, "#8f5f3c"); R(g, 441, 139, 3, 5, "#8f5f3c");
  R(g, 392, 116, 12, 10, "#ffd36b"); R(g, 424, 116, 12, 10, "#ff9fb8");
  // cây
  R(g, 462, 128, 14, 16, "#fff6ee"); R(g, 461, 126, 16, 3, "#ffffff");
  for (const [x, y] of [[462, 104], [470, 98], [458, 114], [474, 112], [466, 118]]) { g.fillStyle = "#3fae86"; g.beginPath(); g.ellipse(x + 3, y + 3, 6, 5, 0, 0, 7); g.fill(); }
  // tủ nhỏ + bình hoa
  R(g, 486, 118, 24, 26, "#fffaf4"); R(g, 486, 118, 24, 2, "#ffffff"); R(g, 490, 124, 16, 8, "#ffd6e6"); R(g, 490, 134, 16, 8, "#ffd6e6"); R(g, 497, 127, 2, 2, "#f2d36b"); R(g, 497, 137, 2, 2, "#f2d36b");
  R(g, 494, 108, 8, 10, "#9fd0f0"); for (const [x, y] of [[492, 102], [498, 100], [501, 104]]) R(g, x, y, 4, 4, "#ff7aa0");
  R(g, 386, 145, 70, 3, "#ff9fb8");
  // vệt sáng kính
  R(g, 332, 70, 184, 3, "#ffffff"); for (let i = 0; i < 5; i++) R(g, 338 + i * 4, 76 + i * 8, 3, 12, "rgba(255,255,255,.75)");
  // cửa gỗ có kính
  R(g, 538, 62, 68, 98, "#5a3a4a"); R(g, 542, 66, 60, 94, "#a8704a"); R(g, 571, 66, 2, 94, "#5a3a4a");
  R(g, 546, 70, 22, 46, "#cfeaf5"); R(g, 576, 70, 22, 46, "#cfeaf5"); R(g, 549, 74, 3, 24, "#ffffff"); R(g, 579, 74, 3, 24, "#ffffff");
  R(g, 564, 122, 3, 12, "#f2d36b"); R(g, 577, 122, 3, 12, "#f2d36b");
  R(g, 534, 156, 76, 4, "#d6c7b2");
  // ghế đẩu + chậu cây cạnh cửa
  R(g, 618, 142, 22, 4, "#ffd36b"); R(g, 621, 146, 3, 14, "#a8704a"); R(g, 634, 146, 3, 14, "#a8704a");
  pot(g, 644, 14, winter);

  lamp(g, 680);
  signpost(g, 724, "PORT LUMI", 1);
  return c;
}

// cửa sổ sáng ban đêm; tiệm sáng khi đang mở
const LANE_LIT = [[332, 70, 184, 78], [546, 70, 22, 46], [576, 70, 22, 46]];
const LANE_LAMPS = [302, 680];
export function drawLaneLight(g, cam, vw, min, season, open) {
  const d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return;
  g.fillStyle = `rgba(22,26,66,${d * 0.9})`; g.fillRect(0, 0, vw, RH);
  if (d < 0.2) return;
  const k = Math.min(1, (d - 0.2) * 3);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const x of LANE_LAMPS) {
    const lx = x - cam; if (lx < -80 || lx > vw + 80) continue;
    const gr = g.createRadialGradient(lx, 14, 2, lx, 90, 100);
    gr.addColorStop(0, `rgba(255,210,130,${0.45 * k})`); gr.addColorStop(1, "rgba(255,210,130,0)");
    g.fillStyle = gr; g.fillRect(lx - 100, 0, 200, 200);
  }
  g.restore();
  if (open) for (const [x, y, w, h] of LANE_LIT) { g.fillStyle = `rgba(255,214,130,${0.6 * k})`; g.fillRect(x - cam, y, w, h); }
  for (const x of LANE_LAMPS) { g.fillStyle = `rgba(255,244,190,${k})`; g.fillRect(x - cam - 6, 8, 12, 12); }
}
