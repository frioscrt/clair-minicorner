// Khu phố đầu tiên của Port Lumi, nhìn ngang (Mốc 3 cuộc sống). Vẽ pixel bằng canvas 2D, không đụng code vẽ đồ.
// Clair chốt 06/12: phố dài khoảng 2 màn, cuộn theo Lina: nhà Lina, cửa hàng quần áo, quán cà phê, góc công viên nhìn ra biển.
// Toạ độ phố: rộng SW, cao RH (như căn phòng), Lina đứng trên vỉa hè ở B. Màn hình chỉ thấy một khúc rộng bằng phòng, camera theo Lina.
import { skyAt, DAY } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B, seasonSky } from "./phong.js";
import { artOf } from "./ban-ve.js";
import { drawStreetNew } from "./pho-moi.js";

// Clair chốt 06/12: nhà cửa to hơn Lina (cửa cao hơn đầu Lina), nên chỉ thấy tầng trệt, tầng trên ló một chút ở mép trên.
export const SW = 1240;
export const WALK = [24, SW - 24];                 // Lina đi được trong khoảng này
// vùng chạm (toạ độ phố); go = chỗ Lina đứng để dùng
export const STREET_SPOTS = {
  home:  { x0: 100,  x1: 180,  y0: 30,  go: 140 },
  shop:  { x0: 336,  x1: 654,  y0: 0,   go: 578 },
  menu:  { x0: 888,  x1: 934,  y0: 100, go: 900 },     // 5.1 (08/12): bảng phấn trước quán = quầy gọi món (đứng trước "cafe" để chạm trúng trước)
  cafe:  { x0: 686,  x1: 934,  y0: 0,   go: 856 },
  bench: { x0: 1104, x1: 1216, y0: 108, go: 1160 },
  sea:   { x0: 960,  x1: SW,   y0: 0, y1: 116, go: 1080 },
  lane:  { x0: 0,    x1: 90,   y0: 120, go: 30 },      // Mốc 5: biển chỉ đường sang Maple Lane (khu phố 2)
};
export const HOME_X = 140, SHOP_X = 578;

// chữ pixel 3×5 cho bảng hiệu (chỉ các chữ cần dùng)
const FONT = {
  A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110", E: "111100110100111",
  F: "111100110100100", I: "111010010010111", J: "001001001101010", L: "100100100100111", M: "1000111011101011000110001", N: "1000111001101011001110001",
  O: "010101101101010", P: "110101110100100", Q: "01101001100110110111", S: "011100010001110", T: "111010010010010",
  U: "101101101101111", H: "101101111101101", G: "011100101101011", W: "1000110001101011010101010", K: "101101110101101", V: "101101101101010", R: "110101110101101", X: "101101010101101", Y: "101101010010010", 1: "010110010010111", 2: "110001010100111", " ": "000000000000000",
  "+": "000010111010000", "'": "11000", "!": "11101", ",": "0000000110", 0: "111101101101111", 3: "111001011001111", 4: "101101111001001", 5: "111100111001111", 6: "111100111101111", 7: "111001010010010", 8: "111101111101111", 9: "111101111001111",
  "&": "0110010010011011001001101", ".": "00001",   // C4.3 (08/12): bảng CRISP & CO. (cùng nét với cảnh mở đầu Chapter 4)
};
export function pixText(g, s, x, y, col, k = 1) {
  g.fillStyle = col;
  for (const ch of s) {
    const f = FONT[ch] || FONT[" "], w = f.length / 5;
    for (let i = 0; i < f.length; i++) if (f[i] === "1") g.fillRect(x + (i % w) * k, y + Math.floor(i / w) * k, k, k);
    x += (w + 1) * k;
  }
}
export const pixWidth = (s, k = 1) => [...s].reduce((n, ch) => n + ((FONT[ch] || FONT[" "]).length / 5 + 1) * k, 0) - k;

export function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }

// cửa sổ có khung trắng, hai ô kính, rèm tuỳ màu
export function win(g, x, y, w, h, curtain, box) {
  R(g, x - 2, y - 2, w + 4, h + 4, "#fffaf2"); R(g, x, y, w, h, "#9fd0f0");
  R(g, x, y, w, Math.round(h * 0.4), "#bfe3f5"); R(g, x + 2, y + 2, 2, h - 6, "#e6f6ff");
  R(g, x + Math.floor(w / 2) - 1, y, 2, h, "#fffaf2"); R(g, x, y + Math.floor(h / 2) - 1, w, 2, "#fffaf2");
  if (curtain) { R(g, x, y, 4, h, curtain); R(g, x + w - 4, y, 4, h, curtain); R(g, x, y, w, 3, curtain); }
  R(g, x - 4, y + h + 2, w + 8, 3, "#e8d8c8");
  if (box) {
    R(g, x - 2, y + h + 5, w + 4, 6, "#a8704a"); R(g, x - 2, y + h + 5, w + 4, 1, "#c4895d");
    for (let i = 0; i < w; i += 5) { R(g, x + i, y + h + 1, 4, 4, "#3fae86"); R(g, x + i + 1, y + h, 2, 2, box); }
  }
}
export function lamp(g, x) {
  R(g, x - 2, 22, 4, B - 22, "#3d4f86"); R(g, x - 5, B - 8, 10, 8, "#33416e"); R(g, x - 3, 60, 6, 3, "#33416e");
  R(g, x - 8, 4, 16, 4, "#33416e"); R(g, x - 6, 8, 12, 12, "#fff4d0"); R(g, x - 6, 8, 12, 1, "#33416e"); R(g, x - 4, 20, 8, 3, "#33416e");
}
// cây to, tán đổi theo mùa (k: phóng to)
export function tree(g, x, top, season, k = 1) {
  const tw = Math.round(9 * k), ty = top + Math.round(50 * k);
  R(g, x - (tw >> 1), ty, tw, B - ty, "#8f5f3c"); R(g, x - (tw >> 1), ty, 3, B - ty, "#a8704a");
  R(g, x - tw, B - 5, tw * 2 + 1, 5, "#7a4e30");
  const col = { spring: ["#ffb3cf", "#ff8fb8", "#fff0f6"], summer: ["#4fbf6a", "#2f9e55", "#8fe08a"], autumn: ["#f0a030", "#e0603a", "#ffd04a"], winter: ["#8a6a5a", "#6e5040", "#ffffff"] }[season];
  const P = (v) => Math.round(v * k);
  if (season === "winter") {
    for (const [dx, dy, h] of [[-14, 30, 24], [12, 26, 28], [-6, 14, 20], [6, 10, 20]]) R(g, x + P(dx), top + P(dy), Math.max(3, P(3)), P(h), col[1]);
    R(g, x + P(-16), top + P(30), P(33), 3, col[1]); R(g, x + P(-10), top + P(14), P(21), 3, col[1]);
    for (const [dx, dy] of [[-16, 29], [-10, 13], [10, 13], [12, 25], [-6, 13]]) R(g, x + P(dx), top + P(dy) - 1, P(8), 3, col[2]);
    return;
  }
  const blobs = [[0, 18, 30], [-22, 36, 22], [22, 36, 22], [-10, 4, 18], [12, 8, 18], [0, 44, 24]];
  for (const [dx, dy, r] of blobs) { g.fillStyle = col[1]; g.beginPath(); g.arc(x + P(dx), top + P(dy) + 3, P(r), 0, 7); g.fill(); }
  for (const [dx, dy, r] of blobs) { g.fillStyle = col[0]; g.beginPath(); g.arc(x + P(dx) - 1, top + P(dy), P(r) - 3, 0, 7); g.fill(); }
  g.fillStyle = col[2];
  for (let i = 0; i < 40; i++) { const a = i * 2.4, rr = P(6 + (i * 7) % 26); g.fillRect(Math.round(x + Math.cos(a) * rr), Math.round(top + P(24) + Math.sin(a) * rr * 0.8), 3, 3); }
}
export function snowCap(g, x, y, w) { R(g, x, y - 3, w, 4, "#ffffff"); R(g, x + 2, y + 1, w - 4, 1, "#e6eef8"); }
// ma-nơ-canh mặc váy (to gần nửa Lina)
function mannequin(g, mx, c1, c2) {
  R(g, mx - 2, 132, 4, 16, "#8f5f3c"); R(g, mx - 9, 147, 18, 3, "#8f5f3c");
  R(g, mx - 5, 74, 10, 5, "#f4e6da"); R(g, mx - 3, 70, 6, 4, "#e8d6c6");
  R(g, mx - 9, 79, 18, 18, c1); R(g, mx - 4, 79, 2, 18, c2); R(g, mx - 9, 79, 18, 2, "#ffffff");
  R(g, mx - 9, 96, 18, 3, c2);
  g.fillStyle = c1; g.beginPath(); g.moveTo(mx - 9, 99); g.lineTo(mx + 9, 99); g.lineTo(mx + 20, 132); g.lineTo(mx - 20, 132); g.fill();
  R(g, mx - 20, 130, 40, 2, c2); for (let x = mx - 16; x < mx + 16; x += 8) R(g, x, 106 + ((x / 8) & 1) * 10, 3, 3, "#ffffff");
}
export function pot(g, x, w, winter) {
  R(g, x, 138, w, 22, "#e86a3a"); R(g, x - 2, 135, w + 4, 4, "#ff8a5a"); R(g, x + 2, 140, 3, 16, "#ff9f7a");
  const lf = winter ? "#2f7f62" : "#3fae86", c = x + (w >> 1);
  R(g, c - 2, 104, 5, 32, lf); R(g, c - 9, 112, 8, 5, lf); R(g, c + 2, 118, 9, 5, lf); R(g, c - 10, 124, 9, 5, lf); R(g, c + 3, 108, 7, 5, lf);
}

// lớp tĩnh của phố (trời để trống)
// ver: "new" = bản vẽ lại 06/12 (song/pho-moi.js), "old" = bản cũ bên dưới (giữ nguyên, Clair chọn ở Menu > Hình cảnh)
export function drawStreet(season = "spring", ver = artOf("street")) {
  if (ver === "new") return drawStreetNew(season);
  const c = document.createElement("canvas"); c.width = SW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";

  // ---- vỉa hè, lòng đường ----
  R(g, 0, 160, SW, 30, "#e8dccb");
  for (let x = 0; x < SW; x += 20) R(g, x, 160, 1, 30, "#d6c7b2");
  R(g, 0, 160, SW, 2, "#d6c7b2"); R(g, 0, 175, SW, 1, "#d6c7b2");
  R(g, 0, 190, SW, 3, "#c9b9a2"); R(g, 0, 193, SW, RH - 193, "#7d7f8f");
  for (let x = 10; x < SW; x += 40) R(g, x, 197, 18, 2, "#f2efe6");
  if (winter) for (let x = 0; x < SW; x += 9) R(g, x, 189, 6 + (x % 4), 2, "#ffffff");

  // ---- nhà Lina (0–290): tầng trệt gạch hồng đào, tầng trên ló ở mép trên ----
  R(g, 0, 0, 290, 160, "#f6b8a8");
  for (let y = 26; y < 160; y += 7) for (let x = ((y / 7) % 2) * 7; x < 290; x += 14) R(g, x, y, 12, 1, "#eaa392");
  // tầng trên: đáy ba cửa sổ có bậu hoa (cửa giữa là phòng Lina, rèm hồng)
  for (const [x, cur] of [[26, "#ffd86b"], [118, "#ff8e9e"], [210, "#9fd0f0"]]) {
    R(g, x - 3, 0, 50, 13, "#fffaf2"); R(g, x, 0, 44, 10, "#9fd0f0"); R(g, x, 0, 6, 10, cur); R(g, x + 38, 0, 6, 10, cur); R(g, x + 21, 0, 2, 10, "#fffaf2");
    R(g, x - 4, 12, 52, 4, "#a8704a"); for (let i = 0; i < 44; i += 6) { R(g, x + i, 9, 5, 4, winter ? "#2f7f62" : "#3fae86"); R(g, x + i + 1, 8, 3, 3, winter ? "#e0303e" : "#ff9fc0"); }
  }
  R(g, 0, 18, 290, 7, "#d9826e"); R(g, 0, 18, 290, 2, "#e89a86"); R(g, 0, 25, 290, 2, "#b8655a");
  if (winter) snowCap(g, 0, 18, 290);
  R(g, 0, 154, 290, 6, "#d9826e");
  // cửa sổ tầng trệt có bậu hoa
  win(g, 24, 48, 58, 66, "#ffd86b", "#ffd34a"); win(g, 208, 48, 58, 66, "#c9b6ff", "#ff9fc0");
  // cửa chính: vòm cao hơn Lina, hai cánh xanh biển, kính vòm, đèn tường hai bên
  R(g, 102, 66, 76, 94, "#fffaf2"); g.fillStyle = "#fffaf2"; g.beginPath(); g.arc(140, 68, 38, Math.PI, 0); g.fill();
  R(g, 110, 70, 60, 90, "#3aa3b0"); g.fillStyle = "#3aa3b0"; g.beginPath(); g.arc(140, 70, 30, Math.PI, 0); g.fill();
  g.fillStyle = "#cfeaf5"; g.beginPath(); g.arc(140, 70, 22, Math.PI, 0); g.fill();
  R(g, 139, 48, 2, 22, "#3aa3b0"); R(g, 124, 52, 2, 18, "#3aa3b0"); R(g, 154, 52, 2, 18, "#3aa3b0"); R(g, 128, 54, 3, 10, "#e6f6ff");
  R(g, 110, 70, 60, 3, "#2f8f9b"); R(g, 139, 70, 2, 90, "#2b7f8c");
  for (const px of [115, 145]) { R(g, px, 80, 20, 30, "#2f8f9b"); R(g, px, 80, 20, 1, "#2b7f8c"); R(g, px, 118, 20, 34, "#2f8f9b"); R(g, px, 118, 20, 1, "#2b7f8c"); }
  R(g, 132, 112, 4, 6, "#f2d36b"); R(g, 144, 112, 4, 6, "#f2d36b");
  for (const lx of [94, 186]) { R(g, lx - 3, 74, 6, 3, "#33416e"); R(g, lx - 4, 77, 8, 10, "#fff4d0"); R(g, lx - 4, 87, 8, 2, "#33416e"); }
  R(g, 96, 152, 88, 8, "#d6c7b2"); R(g, 100, 147, 80, 5, "#e8dccb"); R(g, 100, 147, 80, 1, "#ffffff");
  R(g, 186, 40, 22, 16, "#fffaf2"); R(g, 188, 42, 18, 12, "#3d4f86"); pixText(g, "12", 190, 43, "#fff6ea", 2);
  // hộp thư, chậu cây
  R(g, 236, 116, 24, 16, "#e0485e"); R(g, 236, 116, 24, 3, "#ff7a8a"); R(g, 240, 124, 16, 1, "#9a2a3a"); R(g, 246, 132, 5, 28, "#8f5f3c");
  pot(g, 78, 16, winter); pot(g, 188, 16, winter);

  // ---- đèn đường giữa nhà và tiệm ----
  lamp(g, 312);

  // ---- cửa hàng quần áo (334–656) ----
  R(g, 334, 0, 322, 160, "#bfe8dc");
  for (let x = 338; x < 656; x += 14) R(g, x, 0, 6, 160, "#b0dccf");
  R(g, 330, 0, 330, 4, "#2b7f8c");
  // bảng hiệu
  const sign = "LUMI BOUTIQUE", sw = pixWidth(sign, 2), sx = 578;   // bảng hiệu ngay trên cửa: Lina đứng ở cửa thì bảng nằm giữa màn, không bị đồng hồ che
  R(g, sx - 76, 8, 152, 28, "#fff6ea"); R(g, sx - 76, 8, 152, 2, "#ffffff"); R(g, sx - 76, 34, 152, 2, "#e8b9c6");
  for (const [x, y, w, h] of [[sx - 78, 6, 156, 2], [sx - 78, 36, 156, 2], [sx - 78, 6, 2, 32], [sx + 76, 6, 2, 32]]) R(g, x, y, w, h, "#5a3a4a");
  pixText(g, sign, sx - Math.floor(sw / 2), 14, "#e8607e", 2);
  R(g, sx - 40, 27, 80, 1, "#ffc2d1"); R(g, sx - 4, 28, 8, 4, "#ff8fab");
  // mái hiên sọc hồng trắng, mép vỏ sò
  R(g, 336, 40, 318, 3, "#e8607e");
  for (let x = 338; x < 654; x += 16) { R(g, x, 43, 8, 14, "#ff8fab"); R(g, x + 8, 43, 8, 14, "#fff6ea"); }
  for (let x = 338; x < 654; x += 16) { g.fillStyle = "#ff8fab"; g.beginPath(); g.arc(x + 4, 57, 4, 0, Math.PI); g.fill(); g.fillStyle = "#fff6ea"; g.beginPath(); g.arc(x + 12, 57, 4, 0, Math.PI); g.fill(); }
  if (winter) snowCap(g, 336, 41, 318);
  // tủ kính trưng bày
  R(g, 344, 66, 186, 86, "#5a3a4a"); R(g, 348, 70, 178, 78, "#e6f6ff");
  R(g, 348, 70, 178, 4, "#ffffff"); for (let i = 0; i < 6; i++) R(g, 356 + i * 4, 78 + i * 8, 3, 12, "#ffffff");
  R(g, 348, 140, 178, 8, "#ffd6e2"); R(g, 348, 140, 178, 1, "#ffb8cc");
  mannequin(g, 398, "#ff9fb8", "#e0607e"); mannequin(g, 478, "#c9b6ff", "#9f8be0");
  R(g, 430, 124, 18, 16, "#ffd86b"); R(g, 428, 122, 22, 3, "#e0a030"); R(g, 437, 124, 4, 16, "#fff4b0");
  R(g, 500, 128, 16, 12, "#9fd0f0"); R(g, 499, 126, 18, 3, "#5d84c8");
  // cửa kính
  R(g, 544, 62, 68, 98, "#5a3a4a"); R(g, 548, 66, 60, 94, "#cfeaf5"); R(g, 577, 66, 2, 94, "#5a3a4a");
  R(g, 552, 70, 3, 36, "#ffffff"); R(g, 558, 70, 2, 18, "#ffffff");
  R(g, 570, 112, 3, 12, "#f2d36b"); R(g, 583, 112, 3, 12, "#f2d36b");
  R(g, 540, 156, 76, 4, "#d6c7b2");
  // chậu hoa cạnh cửa
  R(g, 622, 140, 22, 20, "#ffffff"); R(g, 620, 137, 26, 4, "#ffd6e2");
  for (const [dx, dy] of [[2, 126], [9, 122], [16, 127], [6, 131], [13, 133]]) { R(g, 622 + dx, dy, 5, 5, winter ? "#e0303e" : "#ff8fab"); R(g, 624 + dx, dy + 2, 1, 1, "#fff0a8"); }
  R(g, 626, 132, 14, 5, "#3fae86");

  // ---- quán cà phê (684–936) ----
  R(g, 684, 0, 252, 160, "#ffe7a6");
  for (let y = 8; y < 160; y += 10) R(g, 684, y, 252, 1, "#f6dc94");
  R(g, 680, 0, 260, 5, "#8f5f3c");
  // Clair đặt tên quán 06/12: Lumis Café (cũng là tên game quán cà phê riêng của Mira trên Mini Corner)
  const cs = "LUMIS CAFE", cw = pixWidth(cs, 3);
  R(g, 856 - 68, 8, 136, 32, "#3d4f86"); R(g, 856 - 68, 8, 136, 2, "#5d6fa6"); R(g, 856 - 68, 38, 136, 2, "#2a3560");
  pixText(g, cs, 856 - Math.floor(cw / 2), 17, "#fff6ea", 3);
  R(g, 686, 44, 248, 3, "#2b7f8c");
  for (let x = 688; x < 934; x += 16) { R(g, x, 47, 8, 13, "#3aa3b0"); R(g, x + 8, 47, 8, 13, "#fff6ea"); }
  R(g, 686, 60, 248, 2, "#2b7f8c");
  if (winter) snowCap(g, 686, 45, 248);
  // cửa sổ lớn: kệ bánh
  R(g, 694, 66, 116, 82, "#8f5f3c"); R(g, 698, 70, 108, 74, "#fff4e0");
  R(g, 698, 104, 108, 3, "#c98d5e"); R(g, 698, 132, 108, 3, "#c98d5e");
  for (const [bx, cc] of [[706, "#ff9fb8"], [728, "#c98d5e"], [750, "#ffd86b"], [772, "#ffffff"]]) { R(g, bx, 90, 14, 14, cc); R(g, bx, 90, 14, 3, "#fff6ea"); R(g, bx + 5, 86, 4, 4, "#e0485e"); }
  for (const bx of [708, 734, 760, 784]) { R(g, bx, 122, 16, 10, bx % 2 ? "#e9b949" : "#f2d36b"); R(g, bx, 122, 16, 2, "#fff4b0"); }
  R(g, 702, 74, 3, 24, "#ffffff");
  // cửa gỗ
  R(g, 826, 62, 60, 98, "#8f5f3c"); R(g, 830, 66, 52, 94, "#a8704a"); R(g, 836, 72, 40, 34, "#cfeaf5"); R(g, 840, 76, 3, 14, "#ffffff");
  R(g, 836, 114, 40, 36, "#9a6640"); R(g, 872, 104, 5, 5, "#f2d36b"); R(g, 822, 156, 68, 4, "#d6c7b2");
  // bảng phấn
  R(g, 894, 114, 34, 42, "#3a3440"); R(g, 897, 117, 28, 34, "#4a4450");
  R(g, 901, 122, 18, 2, "#fff6ea"); R(g, 901, 130, 20, 2, "#ffc2d1"); R(g, 901, 138, 14, 2, "#fff6ea"); R(g, 901, 145, 10, 2, "#ffd86b");
  R(g, 894, 156, 3, 4, "#3a3440"); R(g, 925, 156, 3, 4, "#3a3440");
  // bàn ghế ngoài trời trên vỉa hè
  R(g, 724, 146, 54, 4, "#fff6ea"); R(g, 724, 150, 54, 1, "#d6c7b2"); R(g, 749, 151, 4, 30, "#5a3a4a"); R(g, 739, 180, 24, 3, "#5a3a4a");
  R(g, 740, 136, 7, 10, "#ffffff"); R(g, 747, 139, 3, 3, "#ffffff"); R(g, 758, 140, 10, 6, "#ff9fb8");
  for (const [cx, dir] of [[700, 1], [790, -1]]) {
    R(g, cx, 156, 16, 4, "#3aa3b0"); R(g, cx + (dir > 0 ? 0 : 12), 128, 4, 28, "#3aa3b0");
    R(g, cx + 1, 160, 3, 24, "#2b7f8c"); R(g, cx + 12, 160, 3, 24, "#2b7f8c");
  }

  // ---- góc công viên (950–1240): hàng rào, cây to, luống hoa, ghế gỗ, đèn ----
  lamp(g, 956);
  for (let x = 968; x < SW; x += 11) { R(g, x, 118, 5, 42, "#fffaf2"); R(g, x, 116, 5, 2, "#e8d8c8"); R(g, x + 4, 118, 1, 42, "#e8d8c8"); }
  R(g, 968, 126, SW - 968, 3, "#fffaf2"); R(g, 968, 146, SW - 968, 3, "#fffaf2");
  if (winter) for (let x = 968; x < SW; x += 11) R(g, x - 1, 114, 7, 3, "#ffffff");
  R(g, 966, 155, SW - 966, 5, winter ? "#f4f8ff" : "#7cc46a");
  tree(g, 1040, -6, season, 1.5);
  const fl = { spring: ["#ff8fb8", "#ffd34a"], summer: ["#ff6a5a", "#ffd34a"], autumn: ["#e0913a", "#c95a4a"], winter: ["#ffffff", "#e6eef8"] }[season];
  for (let x = 1070; x < 1100; x += 5) { R(g, x, 146, 3, 12, winter ? "#e6eef8" : "#3fae86"); R(g, x - 1, 142 - (x % 3) * 2, 5, 5, fl[(x / 5) % 2]); }
  // ghế gỗ trên vỉa hè
  R(g, 1108, 114, 104, 6, "#a8704a"); R(g, 1108, 124, 104, 6, "#a8704a"); R(g, 1108, 134, 104, 6, "#a8704a");
  R(g, 1108, 114, 104, 1, "#c4895d"); R(g, 1108, 124, 104, 1, "#c4895d"); R(g, 1108, 134, 104, 1, "#c4895d");
  R(g, 1104, 150, 112, 7, "#a8704a"); R(g, 1104, 150, 112, 2, "#c4895d"); R(g, 1104, 157, 112, 2, "#7a4e30");
  for (const lx of [1112, 1204]) { R(g, lx, 110, 5, 76, "#33416e"); R(g, lx - 3, 184, 11, 3, "#33416e"); }
  if (winter) { R(g, 1104, 148, 112, 3, "#ffffff"); R(g, 1108, 112, 104, 3, "#ffffff"); }
  lamp(g, 1232);
  signpost(g, 24, "MAPLE LN", -1);
  return c;
}

// biển chỉ đường (Mốc 5): cột gỗ, tấm bảng mũi tên; dir = -1 chỉ trái, 1 chỉ phải
export function signpost(g, x, text, dir, y = 128) {
  const w = pixWidth(text, 2) + 16, bx = dir < 0 ? x - 12 : x - w + 12;
  R(g, x - 2, y - 4, 5, B - y + 4, "#8f5f3c"); R(g, x - 2, y - 4, 2, B - y + 4, "#a8704a"); R(g, x - 6, B - 4, 13, 4, "#7a4e30");
  R(g, bx - 1, y - 1, w + 2, 20, "#5a3a4a");
  R(g, bx, y, w, 18, "#fff6ea"); R(g, bx, y + 16, w, 2, "#e8b9c6");
  g.fillStyle = "#5a3a4a"; g.beginPath();
  if (dir < 0) { g.moveTo(bx, y - 1); g.lineTo(bx - 10, y + 9); g.lineTo(bx, y + 19); } else { g.moveTo(bx + w, y - 1); g.lineTo(bx + w + 10, y + 9); g.lineTo(bx + w, y + 19); }
  g.fill();
  g.fillStyle = "#fff6ea"; g.beginPath();
  if (dir < 0) { g.moveTo(bx, y); g.lineTo(bx - 8, y + 9); g.lineTo(bx, y + 18); } else { g.moveTo(bx + w, y); g.lineTo(bx + w + 8, y + 9); g.lineTo(bx + w, y + 18); }
  g.fill();
  pixText(g, text, bx + 8, y + 4, "#3aa3b0", 2);
}

// cửa sổ (toạ độ phố) sáng đèn ban đêm; cửa hàng chỉ sáng khi đang mở
const WINDOWS = [[24, 48, 58, 66], [208, 48, 58, 66], [26, 0, 44, 10], [118, 0, 44, 10], [210, 0, 44, 10]];
const SHOP_LIT = [[348, 70, 178, 78], [548, 66, 60, 94]];
const CAFE_LIT = [[698, 70, 108, 74], [836, 72, 40, 34]];
const LAMPS = [312, 956, 1232];

// trời, mặt trời/trăng, mây, biển xa (cuộn chậm hơn phố cho có chiều sâu)
export function drawStreetSky(g, cam, vw, min, season = "spring", now = 0) {
  const s = seasonSky(min, season), m = sunMin(min, season);
  const gr = g.createLinearGradient(0, 0, 0, 160); gr.addColorStop(0, s.top); gr.addColorStop(1, s.bottom);
  g.fillStyle = gr; g.fillRect(0, 0, vw, 160);
  if (s.dark > 0.35) {
    g.fillStyle = `rgba(255,250,220,${Math.min(1, (s.dark - 0.35) * 4)})`;
    for (let i = 0; i < 40; i++) { const x = ((i * 97 - cam * 0.1) % vw + vw) % vw, y = (i * 53) % 90; g.fillRect(Math.round(x), y + 4, 1, 1); }
  }
  // mặt trời 6:00–19:00 / trăng 19:00–6:00 đi qua bầu trời
  const arc = (k) => [20 + k * (vw - 40), 96 - Math.sin(k * Math.PI) * 80];
  if (m >= 360 && m <= 1140) {
    const [cx, cy] = arc((m - 360) / 780);
    g.fillStyle = m < 420 || m > 1080 ? "#ffb070" : "#fff1a8"; g.beginPath(); g.arc(Math.round(cx), Math.round(cy), 8, 0, 7); g.fill();
  } else {
    const [cx, cy] = arc(((m - 1140 + DAY) % DAY) / 660);
    g.fillStyle = "#f4f1ec"; g.beginPath(); g.arc(Math.round(cx), Math.round(cy), 6, 0, 7); g.fill();
    g.fillStyle = s.top; g.beginPath(); g.arc(Math.round(cx) + 3, Math.round(cy) - 2, 5, 0, 7); g.fill();
  }
  // mây trôi
  const cloud = s.dark > 0.3 ? "rgba(120,130,180,.5)" : "rgba(255,255,255,.9)";
  g.fillStyle = cloud;
  for (let i = 0; i < 5; i++) {
    const w = 600, x = ((i * 157 + now / 400 - cam * 0.3) % w + w) % w - 60, y = 14 + (i * 23) % 40;
    g.fillRect(Math.round(x), y, 34, 6); g.fillRect(Math.round(x) + 6, y - 4, 18, 4); g.fillRect(Math.round(x) + 20, y - 2, 10, 2);
  }
  // biển xa phía sau (chỉ thấy rõ ở góc công viên)
  const sea = s.dark > 0.3 ? "#2a3a6a" : season === "winter" ? "#6aa0c8" : "#4fb6d0";
  g.fillStyle = sea; g.fillRect(0, 118, vw, 42);
  g.fillStyle = s.dark > 0.3 ? "#3a4a80" : "#8fdcea";
  for (let i = 0; i < 30; i++) { const x = ((i * 61 - cam * 0.5 + now / 300) % vw + vw) % vw; g.fillRect(Math.round(x), 122 + (i * 7) % 30, 6, 1); }
  g.fillStyle = s.dark > 0.3 ? "#4a5a90" : "#c8f0f6"; g.fillRect(0, 118, vw, 1);
  // cánh buồm nhỏ
  const bx = ((300 - cam * 0.5 + now / 2000) % (vw + 40) + vw + 40) % (vw + 40) - 20;
  g.fillStyle = "#fffaf2"; g.beginPath(); g.moveTo(bx, 128); g.lineTo(bx + 8, 128); g.lineTo(bx + 4, 116); g.fill();
  g.fillStyle = "#e0485e"; g.fillRect(Math.round(bx) - 1, 128, 11, 2);
}

// cánh hoa / lá / tuyết rơi khắp màn
export function drawStreetFall(g, vw, season, now, dark) {
  const fall = { spring: ["#ffb3cf", 2, 22], autumn: ["#f0a030", 2, 22], winter: ["#ffffff", 2, 40] }[season];
  if (!fall) return;
  const [c, sz, n] = fall, t = now / 1000;
  g.globalAlpha = 1 - Math.min(0.6, dark);
  for (let i = 0; i < n; i++) {
    const sp = season === "winter" ? 12 + (i % 3) * 4 : 8 + (i % 4) * 2;
    const fy = (i * 41 + t * sp) % (RH + 6) - 3, fx = ((i * 67 + t * (season === "winter" ? 3 : 8)) % vw) + Math.sin(t * 1.3 + i) * 3;
    g.fillStyle = season === "autumn" && i % 2 ? "#e0603a" : c;
    g.fillRect(Math.round(fx), Math.round(fy), sz, season === "winter" ? sz : 1 + (i % 2));
  }
  g.globalAlpha = 1;
}

// bóng tối theo giờ + đèn đường, cửa sổ sáng
export function drawStreetLight(g, cam, vw, min, season, open) {
  const d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return;
  g.fillStyle = `rgba(22,26,66,${d * 0.9})`; g.fillRect(0, 0, vw, RH);
  if (d < 0.2) return;
  const k = Math.min(1, (d - 0.2) * 3);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const x of LAMPS) {
    const lx = x - cam; if (lx < -80 || lx > vw + 80) continue;
    const gr = g.createRadialGradient(lx, 14, 2, lx, 90, 100);
    gr.addColorStop(0, `rgba(255,210,130,${0.45 * k})`); gr.addColorStop(1, "rgba(255,210,130,0)");
    g.fillStyle = gr; g.fillRect(lx - 100, 0, 200, 200);
  }
  g.restore();
  const lit = [...WINDOWS, ...(open ? SHOP_LIT : []), ...CAFE_LIT];
  lit.forEach(([x, y, w, h], i) => {
    if (i < WINDOWS.length && i % 3 === 2 && min > 23 * 60) return;   // khuya, vài nhà tắt đèn
    g.fillStyle = `rgba(255,214,130,${0.75 * k})`; g.fillRect(x - cam, y, w, h);
  });
  for (const x of LAMPS) { g.fillStyle = `rgba(255,244,190,${k})`; g.fillRect(x - cam - 6, 8, 12, 12); }
  // đèn tường hai bên cửa nhà Lina
  for (const x of [94, 186]) { g.fillStyle = `rgba(255,244,190,${k})`; g.fillRect(x - cam - 4, 77, 8, 10); }
}

// biển treo cửa hàng: Open (mở) / Closed (đóng), vẽ đè lên lớp tĩnh
export function drawShopSign(g, cam, open, at = 578) {
  const t = open ? "OPEN" : "CLOSED", w = pixWidth(t, 2), x = at - cam - Math.floor((w + 12) / 2), y = 98;
  g.fillStyle = "#5a3a4a"; g.fillRect(x + 8, y - 6, 2, 6); g.fillRect(x + w + 2, y - 6, 2, 6);
  g.fillStyle = open ? "#fff6ea" : "#5a3a4a"; g.fillRect(x, y, w + 12, 16);
  g.fillStyle = open ? "#3aa3b0" : "#ffd86b"; g.fillRect(x, y + 14, w + 12, 2);
  pixText(g, t, x + 6, y + 3, open ? "#e8607e" : "#fff6ea", 2);
}
// 12/12 (Clair): Lina có Maple House thì trả phòng trọ; cửa căn hộ treo bảng FOR RENT (cửa khoá)
export function drawRentSign(g, cam, at = 140) {
  const t = "FOR RENT", w = pixWidth(t, 2), x = at - cam - Math.floor((w + 12) / 2), y = 92;
  g.fillStyle = "#5a3a4a"; g.fillRect(x + 8, y - 6, 2, 6); g.fillRect(x + w + 2, y - 6, 2, 6);
  g.fillStyle = "#fff6ea"; g.fillRect(x, y, w + 12, 16);
  g.fillStyle = "#e8607e"; g.fillRect(x, y + 14, w + 12, 2);
  pixText(g, t, x + 6, y + 3, "#5a3a4a", 2);
}
