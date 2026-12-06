// Khu phố 2: Maple Lane (Mốc 5 cuộc sống). Đi qua biển chỉ đường ở đầu trái phố chính.
// Mốc 6: toà "Coming soon" thành nhà rao bán Maple House (song/nha.js).
// Clair chốt 06/12: nội thất mua ở một tiệm nội thất bên khu phố khác; các toà vẽ rõ chức năng bằng code
// (tủ kính bày đồ) để nhìn là biết chỗ nào chạm được. Toà chưa dùng thì đóng ván, treo bảng "Coming soon".
// Toạ độ như phố chính: rộng LW, cao RH, vỉa hè ở B. Trời, mây, biển xa dùng chung drawStreetSky.
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { R, win, lamp, tree, snowCap, pot, pixText, pixWidth, signpost } from "./pho.js";
import { drawHouseFront, HOUSE_FRONT_LIT } from "./nha.js";
import { artOf } from "./ban-ve.js";
import { drawLaneNew } from "./pho-2-moi.js";

export const LW = 1120;                          // Đợt 2: nới phố cho toà Lumi Runway (700–1000), biển chỉ đường dời ra cuối phố
export const LANE_WALK = [24, LW - 24];
export const LANE_SPOTS = {
  furni: { x0: 318, x1: 662, y0: 0, go: 572 },
  runway: { x0: 700, x1: 1000, y0: 0, go: 912 },  // Đợt 2: Lumi Runway, sàn đấu phối đồ
  back:  { x0: 1010, x1: LW,  y0: 120, go: LW - 30 },
};
export const LANE_IN = LW - 40;                 // đi từ phố chính sang thì đứng ở đây
export const RUNWAY_SIGN_X = 912;               // biển Open/Closed treo trên cửa Lumi Runway
export const FURNI_SIGN_X = 572;

// ver: "new" = bản vẽ lại 06/12 (song/pho-2-moi.js), "old" = bản cũ bên dưới (giữ nguyên, chọn ở Menu > Hình cảnh)
export function drawLane(season = "spring", bought = false, ver = artOf("lane")) {
  if (ver === "new") return drawLaneNew(season, bought);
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

  // ---- toà 60–288 (Mốc 6): nhà rao bán Maple House; mua rồi thì thành nhà của Lina (song/nha.js) ----
  drawHouseFront(g, season, bought);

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
  drawRunwayFront(g, season);
  signpost(g, LW - 36, "PORT LUMI", 1);
  return c;
}

// ---- LUMI RUNWAY (700–1000), biển chỉ đường dời ra cuối phố, Đợt 2: sàn đấu phối đồ ----
// Tủ kính bày sàn catwalk có đèn rọi và dáng người mẫu, thảm đỏ + dây nhung trước cửa, bảng hiệu viền bóng đèn,
// tấm áp phích "VS" bên phải: nhìn là biết chỗ này chạm vào để thi đấu.
function drawRunwayFront(g, season) {
  const winter = season === "winter";
  R(g, 700, 0, 300, 160, "#e9dcff");
  for (let x = 700; x < 1000; x += 50) { R(g, x, 0, 6, 160, "#b9a2f0"); R(g, x + 1, 0, 1, 160, "#d6c8ff"); }
  R(g, 700, 0, 300, 5, "#6a4a9a"); R(g, 700, 152, 300, 8, "#b9a2f0"); R(g, 700, 152, 300, 1, "#8a6ac8");
  // bảng hiệu hồng viền bóng đèn
  const sign = "LUMI RUNWAY", sw = pixWidth(sign, 2), sx = 850;
  R(g, sx - 84, 6, 168, 32, "#5a3a4a"); R(g, sx - 82, 8, 164, 28, "#ff8fab"); R(g, sx - 82, 8, 164, 2, "#ffc2d1"); R(g, sx - 82, 34, 164, 2, "#e0607e");
  for (let x = sx - 80; x <= sx + 78; x += 8) { R(g, x, 9, 3, 3, "#fff1a8"); R(g, x, 32, 3, 3, "#fff1a8"); }
  pixText(g, sign, sx - Math.floor(sw / 2), 17, "#fff6ea", 2);
  for (const x of [sx - 94, sx + 88]) { R(g, x, 14, 6, 6, "#ffd86b"); R(g, x + 2, 12, 2, 10, "#ffd86b"); R(g, x - 2, 16, 10, 2, "#ffd86b"); }   // ngôi sao hai bên
  // mái hiên sọc tím trắng
  R(g, 702, 42, 296, 3, "#6a4a9a");
  for (let x = 704; x < 996; x += 16) { R(g, x, 45, 8, 12, "#b9a2f0"); R(g, x + 8, 45, 8, 12, "#fff6ea"); }
  for (let x = 704; x < 996; x += 16) { g.fillStyle = "#b9a2f0"; g.beginPath(); g.arc(x + 4, 57, 4, 0, Math.PI); g.fill(); g.fillStyle = "#fff6ea"; g.beginPath(); g.arc(x + 12, 57, 4, 0, Math.PI); g.fill(); }
  if (winter) snowCap(g, 702, 43, 296);
  // tủ kính: sân khấu, rèm, sàn catwalk, đèn rọi, người mẫu
  R(g, 710, 66, 150, 86, "#5a3a4a"); R(g, 714, 70, 142, 78, "#2e2240");
  for (let i = 0; i < 16; i++) { const c = i % 3 === 0 ? "#c0406a" : "#e0607e"; R(g, 714 + i, 70, 1, 64 - Math.round(Math.sin(i / 15 * Math.PI) * 6), c); R(g, 855 - i, 70, 1, 64 - Math.round(Math.sin(i / 15 * Math.PI) * 6), c); }
  R(g, 714, 70, 142, 4, "#c0406a"); for (let x = 716; x < 856; x += 6) R(g, x, 74, 4, 2, "#e0607e");
  // sàn catwalk thu nhỏ về phía sau
  g.fillStyle = "#ffd6e2"; g.beginPath(); g.moveTo(770, 112); g.lineTo(800, 112); g.lineTo(826, 148); g.lineTo(744, 148); g.fill();
  g.fillStyle = "#ffc2d1"; for (let y = 118; y < 148; y += 7) { const k = (y - 112) / 36; g.fillRect(Math.round(770 - 26 * k), y, Math.round(30 + 52 * k), 1); }
  for (let y = 116; y < 148; y += 6) { const k = (y - 112) / 36; R(g, Math.round(768 - 26 * k), y, 2, 2, "#fff1a8"); R(g, Math.round(801 + 26 * k), y, 2, 2, "#fff1a8"); }
  // đèn rọi (vệt sáng) + người mẫu nhỏ trên sàn
  g.fillStyle = "rgba(255,246,200,.35)"; g.beginPath(); g.moveTo(780, 76); g.lineTo(790, 76); g.lineTo(808, 128); g.lineTo(762, 128); g.fill();
  R(g, 781, 74, 8, 4, "#fff1a8");
  R(g, 783, 92, 5, 5, "#ffe1cf"); R(g, 782, 90, 7, 3, "#5a3428"); R(g, 787, 92, 2, 7, "#5a3428");   // đầu, tóc
  g.fillStyle = "#c9b6ff"; g.beginPath(); g.moveTo(783, 98); g.lineTo(788, 98); g.lineTo(792, 116); g.lineTo(779, 116); g.fill();   // váy
  R(g, 782, 98, 7, 2, "#ff8fab"); R(g, 782, 116, 2, 8, "#ffe1cf"); R(g, 787, 116, 2, 8, "#ffe1cf"); R(g, 781, 124, 3, 2, "#5a3a4a"); R(g, 787, 124, 3, 2, "#5a3a4a");
  // khán giả (bóng đầu) ở mép dưới tủ kính
  for (let x = 718; x < 852; x += 11) { if (x > 740 && x < 830) continue; g.fillStyle = "#1e1630"; g.beginPath(); g.arc(x + 4, 146, 5, Math.PI, 0); g.fill(); }
  for (let i = 0; i < 6; i++) { const x = 722 + ((i * 41) % 128), y = 82 + ((i * 23) % 26); R(g, x, y, 1, 3, "#fff1a8"); R(g, x - 1, y + 1, 3, 1, "#fff1a8"); }   // lấp lánh
  R(g, 714, 70, 142, 2, "#ffffff"); for (let i = 0; i < 4; i++) R(g, 840 - i * 4, 78 + i * 8, 2, 10, "rgba(255,255,255,.22)");
  // cửa đôi vàng có ngôi sao
  R(g, 876, 62, 72, 98, "#5a3a4a"); R(g, 880, 66, 64, 94, "#e9b949"); R(g, 911, 66, 2, 94, "#5a3a4a");
  R(g, 884, 70, 24, 52, "#fff1c9"); R(g, 916, 70, 24, 52, "#fff1c9"); R(g, 886, 72, 3, 30, "#ffffff"); R(g, 918, 72, 3, 30, "#ffffff");
  for (const cx of [896, 928]) { R(g, cx - 1, 136, 3, 9, "#b8892c"); R(g, cx - 4, 139, 9, 3, "#b8892c"); }
  R(g, 905, 124, 3, 12, "#fff6ea"); R(g, 916, 124, 3, 12, "#fff6ea");
  // thảm đỏ ra vỉa hè + cột dây nhung
  R(g, 884, 156, 56, 4, "#c0303e"); R(g, 880, 160, 64, 16, "#d8404e"); R(g, 880, 160, 64, 1, "#f06070"); R(g, 880, 175, 64, 1, "#a82838");
  for (const x of [868, 952]) { R(g, x - 1, 150, 3, 22, "#e9b949"); R(g, x - 3, 148, 7, 4, "#ffd86b"); R(g, x - 4, 171, 9, 3, "#b8892c"); }
  g.strokeStyle = "#a01838"; g.lineWidth = 2; for (const [a, b] of [[868, 876], [944, 952]]) { g.beginPath(); g.moveTo(a, 152); g.quadraticCurveTo((a + b) / 2, 160, b, 152); g.stroke(); }
  // áp phích VS bên phải cửa
  R(g, 956, 74, 36, 52, "#5a3a4a"); R(g, 958, 76, 32, 48, "#fff6ea"); R(g, 958, 76, 32, 12, "#ff8fab");
  pixText(g, "VS", 967, 79, "#fff6ea", 1);
  for (const [x, col] of [[962, "#c9b6ff"], [978, "#ffd86b"]]) { R(g, x + 2, 92, 5, 5, "#ffe1cf"); R(g, x + 1, 90, 7, 3, "#5a3428"); g.fillStyle = col; g.beginPath(); g.moveTo(x + 2, 98); g.lineTo(x + 7, 98); g.lineTo(x + 9, 114); g.lineTo(x, 114); g.fill(); }
  R(g, 972, 100, 4, 4, "#e0485e"); R(g, 970, 116, 8, 2, "#e9b949"); R(g, 966, 119, 16, 2, "#e9b949");
  lamp(g, 1016);
}

// cửa sổ sáng ban đêm; tiệm sáng khi đang mở
const LANE_LIT = [[332, 70, 184, 78], [546, 70, 22, 46], [576, 70, 22, 46]];
const RUNWAY_LIT = [[884, 70, 24, 52], [916, 70, 24, 52], [958, 76, 32, 48]];
const LANE_LAMPS = [302, 680, 1016];
export function drawLaneLight(g, cam, vw, min, season, open, bought = false, rwOpen = false) {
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
  if (bought) for (const [x, y, w, h] of HOUSE_FRONT_LIT) { g.fillStyle = `rgba(255,214,130,${0.6 * k})`; g.fillRect(x - cam, y, w, h); }
  if (open) for (const [x, y, w, h] of LANE_LIT) { g.fillStyle = `rgba(255,214,130,${0.6 * k})`; g.fillRect(x - cam, y, w, h); }
  if (rwOpen) {   // Lumi Runway mở: cửa sáng, tủ kính sân khấu sáng rõ, bóng đèn bảng hiệu sáng
    for (const [x, y, w, h] of RUNWAY_LIT) { g.fillStyle = `rgba(255,214,150,${0.6 * k})`; g.fillRect(x - cam, y, w, h); }
    g.fillStyle = `rgba(255,190,220,${0.35 * k})`; g.fillRect(714 - cam, 70, 142, 78);
    g.fillStyle = `rgba(255,241,168,${k})`; for (let x = 770; x <= 928; x += 8) { g.fillRect(x - cam, 9, 3, 3); g.fillRect(x - cam, 32, 3, 3); }
  }
  for (const x of LANE_LAMPS) { g.fillStyle = `rgba(255,244,190,${k})`; g.fillRect(x - cam - 6, 8, 12, 12); }
}
