// Khu phố đầu tiên của Port Lumi, nhìn ngang (Mốc 3 cuộc sống). Vẽ pixel bằng canvas 2D, không đụng code vẽ đồ.
// Clair chốt 06/12: phố dài khoảng 2 màn, cuộn theo Lina: nhà Lina, cửa hàng quần áo, quán cà phê, góc công viên nhìn ra biển.
// Toạ độ phố: rộng SW, cao RH (như căn phòng), Lina đứng trên vỉa hè ở B. Màn hình chỉ thấy một khúc rộng bằng phòng, camera theo Lina.
import { skyAt, DAY } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B, seasonSky } from "./phong.js";

export const SW = 800;
export const WALK = [24, SW - 24];                 // Lina đi được trong khoảng này
// vùng chạm (toạ độ phố); go = chỗ Lina đứng để dùng
export const STREET_SPOTS = {
  home:  { x0: 76,  x1: 124, y0: 104, go: 100 },
  shop:  { x0: 236, x1: 428, y0: 58,  go: 372 },
  cafe:  { x0: 446, x1: 590, y0: 66,  go: 540 },
  bench: { x0: 706, x1: 778, y0: 140, go: 742 },
  sea:   { x0: 600, x1: 800, y0: 0, y1: 138, go: 650 },
};
export const HOME_X = 100, SHOP_X = 372;

// chữ pixel 3×5 cho bảng hiệu (chỉ các chữ cần dùng)
const FONT = {
  A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110", E: "111100110100111",
  F: "111100110100100", I: "111010010010111", L: "100100100100111", M: "1000111011101011000110001", N: "1000111001101011001110001",
  O: "010101101101010", P: "110101110100100", Q: "01101001100110110111", S: "011100010001110", T: "111010010010010",
  U: "101101101101111", R: "110101110101101", Y: "101101010010010", 1: "010110010010111", 2: "110001010100111", " ": "000000000000000",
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

function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }

// cửa sổ có khung trắng, hai ô kính, rèm tuỳ màu
function win(g, x, y, w, h, curtain, box) {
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
function lamp(g, x) {
  R(g, x - 1, 70, 3, B - 70, "#3d4f86"); R(g, x - 3, B - 6, 7, 6, "#33416e");
  R(g, x - 5, 62, 11, 3, "#33416e"); R(g, x - 4, 65, 9, 8, "#fff4d0"); R(g, x - 4, 65, 9, 1, "#33416e"); R(g, x - 3, 73, 7, 2, "#33416e");
}
// cây to, tán đổi theo mùa
function tree(g, x, top, season) {
  R(g, x - 4, top + 50, 9, B - top - 50, "#8f5f3c"); R(g, x - 4, top + 50, 3, B - top - 50, "#a8704a");
  R(g, x - 10, B - 4, 21, 4, "#7a4e30");
  const col = { spring: ["#ffb3cf", "#ff8fb8", "#fff0f6"], summer: ["#4fbf6a", "#2f9e55", "#8fe08a"], autumn: ["#f0a030", "#e0603a", "#ffd04a"], winter: ["#8a6a5a", "#6e5040", "#ffffff"] }[season];
  const blobs = [[0, 18, 30], [-22, 36, 22], [22, 36, 22], [-10, 4, 18], [12, 8, 18], [0, 44, 24]];
  if (season === "winter") {
    for (const [dx, dy] of [[-14, 30], [12, 26], [-6, 14], [6, 10]]) R(g, x + dx, top + dy, 3, 24, col[1]);
    R(g, x - 16, top + 30, 33, 2, col[1]); R(g, x - 10, top + 14, 21, 2, col[1]);
    for (const [dx, dy] of [[-16, 29], [-10, 13], [10, 13], [12, 25], [-6, 13]]) R(g, x + dx, top + dy, 8, 2, col[2]);
    return;
  }
  for (const [dx, dy, r] of blobs) { g.fillStyle = col[1]; g.beginPath(); g.arc(x + dx, top + dy + 2, r, 0, 7); g.fill(); }
  for (const [dx, dy, r] of blobs) { g.fillStyle = col[0]; g.beginPath(); g.arc(x + dx - 1, top + dy, r - 2, 0, 7); g.fill(); }
  g.fillStyle = col[2];
  for (let i = 0; i < 22; i++) { const a = i * 2.4, rr = 6 + (i * 7) % 22; g.fillRect(Math.round(x + Math.cos(a) * rr), Math.round(top + 24 + Math.sin(a) * rr * 0.8), 2, 2); }
}
function snowCap(g, x, y, w) { R(g, x, y - 2, w, 3, "#ffffff"); R(g, x + 2, y + 1, w - 4, 1, "#e6eef8"); }

// lớp tĩnh của phố (trời để trống)
export function drawStreet(season = "spring") {
  const c = document.createElement("canvas"); c.width = SW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";

  // ---- vỉa hè, lòng đường ----
  R(g, 0, 160, SW, 30, "#e8dccb");
  for (let x = 0; x < SW; x += 16) R(g, x, 160, 1, 30, "#d6c7b2");
  R(g, 0, 160, SW, 2, "#d6c7b2"); R(g, 0, 174, SW, 1, "#d6c7b2");
  R(g, 0, 190, SW, 3, "#c9b9a2"); R(g, 0, 193, SW, RH - 193, "#7d7f8f");
  for (let x = 10; x < SW; x += 40) R(g, x, 197, 18, 2, "#f2efe6");
  if (winter) for (let x = 0; x < SW; x += 9) R(g, x, 189, 6 + (x % 4), 2, "#ffffff");

  // ---- nhà Lina (0–190): nhà gạch hồng đào 3 tầng ----
  R(g, 8, 28, 182, 132, "#f6b8a8");
  for (let y = 34; y < 160; y += 6) for (let x = 8 + ((y / 6) % 2) * 6; x < 190; x += 12) R(g, x, y, 10, 1, "#eaa392");
  R(g, 4, 22, 190, 7, "#d9826e"); R(g, 4, 22, 190, 2, "#e89a86"); R(g, 4, 29, 190, 2, "#b8655a");
  R(g, 8, 156, 182, 4, "#d9826e");
  if (winter) snowCap(g, 4, 22, 190);
  win(g, 22, 40, 26, 26, "#ffd86b"); win(g, 86, 40, 26, 26, null, "#ffd34a"); win(g, 150, 40, 26, 26, "#9fd0f0");
  // tầng 2: cửa sổ phòng Lina (rèm hồng như trong phòng) + bậu hoa
  win(g, 22, 82, 26, 26, null); win(g, 86, 82, 26, 26, "#ff8e9e", "#ff9fc0"); win(g, 150, 82, 26, 26, "#c9b6ff");
  // cửa chính: vòm, cửa xanh biển, mái hiên nhỏ, biển số 12
  R(g, 80, 108, 40, 52, "#fffaf2");
  g.fillStyle = "#fffaf2"; g.beginPath(); g.arc(100, 110, 20, Math.PI, 0); g.fill();
  R(g, 84, 112, 32, 48, "#3aa3b0"); g.fillStyle = "#3aa3b0"; g.beginPath(); g.arc(100, 112, 16, Math.PI, 0); g.fill();
  g.fillStyle = "#cfeaf5"; g.beginPath(); g.arc(100, 112, 11, Math.PI, 0); g.fill(); R(g, 99, 101, 2, 11, "#3aa3b0");
  R(g, 99, 112, 2, 48, "#2b7f8c"); R(g, 88, 120, 9, 14, "#2f8f9b"); R(g, 103, 120, 9, 14, "#2f8f9b"); R(g, 88, 140, 9, 14, "#2f8f9b"); R(g, 103, 140, 9, 14, "#2f8f9b");
  R(g, 94, 132, 3, 3, "#f2d36b"); R(g, 103, 132, 3, 3, "#f2d36b");
  R(g, 74, 156, 52, 4, "#d6c7b2"); R(g, 78, 152, 44, 4, "#e8dccb");
  R(g, 124, 116, 12, 10, "#fffaf2"); R(g, 125, 117, 10, 8, "#3d4f86"); pixText(g, "12", 127, 118, "#fff6ea");
  // hộp thư, chậu cây hai bên cửa
  R(g, 140, 128, 14, 10, "#e0485e"); R(g, 140, 128, 14, 2, "#ff7a8a"); R(g, 145, 138, 4, 22, "#8f5f3c"); R(g, 143, 132, 8, 1, "#9a2a3a");
  for (const px of [58, 132]) { R(g, px, 146, 12, 14, "#e86a3a"); R(g, px - 1, 144, 14, 3, "#ff8a5a"); R(g, px + 2, 132, 8, 12, winter ? "#2f7f62" : "#3fae86"); R(g, px + 4, 128, 4, 6, winter ? "#2f7f62" : "#3fae86"); }

  // ---- khoảng giữa: đèn đường + cây nhỏ ----
  lamp(g, 212);

  // ---- cửa hàng quần áo (230–430) ----
  R(g, 232, 56, 196, 104, "#bfe8dc");
  for (let x = 236; x < 428; x += 10) R(g, x, 56, 4, 40, "#b0dccf");
  R(g, 228, 50, 204, 7, "#3aa3b0"); R(g, 228, 50, 204, 2, "#6cc4cf"); R(g, 228, 57, 204, 2, "#2b7f8c");
  if (winter) snowCap(g, 228, 50, 204);
  win(g, 252, 62, 22, 20, "#ff8fab"); win(g, 386, 62, 22, 20, "#ff8fab");
  // bảng hiệu
  const sign = "LUMI BOUTIQUE", sw = pixWidth(sign);
  R(g, 290, 62, 80, 22, "#fff6ea"); R(g, 290, 62, 80, 2, "#ffffff"); R(g, 290, 82, 80, 2, "#e8b9c6");
  R(g, 288, 60, 84, 2, "#5a3a4a"); R(g, 288, 84, 84, 2, "#5a3a4a"); R(g, 288, 60, 2, 26, "#5a3a4a"); R(g, 370, 60, 2, 26, "#5a3a4a");
  pixText(g, sign, 330 - Math.floor(sw / 2), 68, "#e8607e");
  R(g, 300, 76, 60, 1, "#ffc2d1"); R(g, 327, 77, 6, 3, "#ff8fab");
  // mái hiên sọc hồng trắng, mép vỏ sò
  for (let x = 236; x < 428; x += 12) { R(g, x, 92, 6, 12, "#ff8fab"); R(g, x + 6, 92, 6, 12, "#fff6ea"); }
  R(g, 234, 90, 196, 3, "#e8607e");
  for (let x = 236; x < 428; x += 12) { g.fillStyle = "#ff8fab"; g.beginPath(); g.arc(x + 3, 104, 3, 0, Math.PI); g.fill(); g.fillStyle = "#fff6ea"; g.beginPath(); g.arc(x + 9, 104, 3, 0, Math.PI); g.fill(); }
  if (winter) for (let x = 236; x < 428; x += 6) R(g, x, 90, 5, 2, "#ffffff");
  // tủ kính trưng bày với 2 ma-nơ-canh mặc váy
  R(g, 240, 110, 100, 46, "#5a3a4a"); R(g, 242, 112, 96, 42, "#e6f6ff");
  R(g, 242, 112, 96, 3, "#ffffff"); for (let i = 0; i < 4; i++) R(g, 248 + i * 3, 118 + i * 6, 2, 8, "#ffffff");
  R(g, 242, 148, 96, 6, "#ffd6e2");
  for (const [mx, c1, c2] of [[270, "#ff9fb8", "#e0607e"], [310, "#c9b6ff", "#9f8be0"]]) {
    R(g, mx - 1, 140, 2, 8, "#8f5f3c"); R(g, mx - 4, 147, 8, 2, "#8f5f3c");
    R(g, mx - 3, 116, 6, 3, "#f4e6da"); R(g, mx - 4, 119, 8, 8, c1); R(g, mx - 2, 119, 1, 8, c2);
    g.fillStyle = c1; g.beginPath(); g.moveTo(mx - 4, 127); g.lineTo(mx + 4, 127); g.lineTo(mx + 9, 140); g.lineTo(mx - 9, 140); g.fill();
    R(g, mx - 9, 139, 18, 1, c2);
  }
  R(g, 290, 140, 10, 8, "#ffd86b"); R(g, 292, 138, 6, 2, "#e0a030");
  // cửa kính
  R(g, 352, 108, 40, 52, "#5a3a4a"); R(g, 355, 111, 34, 49, "#cfeaf5"); R(g, 371, 111, 2, 49, "#5a3a4a");
  R(g, 357, 113, 2, 20, "#ffffff"); R(g, 366, 134, 2, 6, "#f2d36b"); R(g, 376, 134, 2, 6, "#f2d36b");
  // chậu hoa hai bên cửa
  for (const px of [344, 396]) {
    R(g, px, 148, 10, 12, "#ffffff"); R(g, px - 1, 146, 12, 3, "#ffd6e2");
    for (const [dx, dy] of [[0, 140], [5, 138], [9, 141], [3, 143]]) { R(g, px + dx, dy, 3, 3, winter ? "#e0303e" : "#ff8fab"); R(g, px + dx + 1, dy + 1, 1, 1, "#fff0a8"); }
    R(g, px + 2, 143, 6, 3, "#3fae86");
  }

  // ---- quán cà phê (440–590) ----
  R(g, 444, 64, 148, 96, "#ffe7a6");
  R(g, 440, 58, 156, 7, "#c98d5e"); R(g, 440, 58, 156, 2, "#e0a87a"); R(g, 440, 65, 156, 2, "#8f5f3c");
  if (winter) snowCap(g, 440, 58, 156);
  win(g, 462, 72, 20, 18, "#fff6ea"); win(g, 556, 72, 20, 18, "#fff6ea");
  const cs = "CAFE", cw = pixWidth(cs, 2);
  R(g, 494, 70, 50, 18, "#3d4f86"); R(g, 494, 70, 50, 2, "#5d6fa6"); pixText(g, cs, 519 - Math.floor(cw / 2), 74, "#fff6ea", 2);
  for (let x = 448; x < 590; x += 14) { R(g, x, 96, 7, 10, "#3aa3b0"); R(g, x + 7, 96, 7, 10, "#fff6ea"); }
  R(g, 446, 94, 146, 3, "#2b7f8c");
  if (winter) for (let x = 448; x < 590; x += 6) R(g, x, 94, 5, 2, "#ffffff");
  // cửa sổ lớn: bánh trên kệ
  R(g, 452, 112, 62, 40, "#8f5f3c"); R(g, 455, 115, 56, 34, "#fff4e0");
  R(g, 455, 136, 56, 2, "#c98d5e");
  for (const [bx, c] of [[460, "#ff9fb8"], [474, "#c98d5e"], [488, "#ffd86b"], [500, "#ffffff"]]) { R(g, bx, 128, 8, 8, c); R(g, bx, 128, 8, 2, "#fff6ea"); R(g, bx + 3, 126, 2, 2, "#e0485e"); }
  R(g, 462, 142, 10, 6, "#f2d36b"); R(g, 478, 142, 10, 6, "#e9b949"); R(g, 494, 142, 10, 6, "#f2d36b");
  // cửa gỗ
  R(g, 530, 110, 30, 50, "#8f5f3c"); R(g, 533, 113, 24, 47, "#a8704a"); R(g, 536, 116, 18, 18, "#cfeaf5"); R(g, 552, 138, 3, 3, "#f2d36b");
  // bảng phấn + bàn ghế ngoài trời
  R(g, 566, 132, 18, 24, "#3a3440"); R(g, 568, 134, 14, 18, "#4a4450");
  R(g, 570, 137, 8, 1, "#fff6ea"); R(g, 570, 141, 10, 1, "#ffc2d1"); R(g, 570, 145, 6, 1, "#fff6ea");
  R(g, 566, 156, 2, 4, "#3a3440"); R(g, 582, 156, 2, 4, "#3a3440");
  R(g, 470, 168, 30, 3, "#fff6ea"); R(g, 484, 171, 2, 16, "#5a3a4a"); R(g, 478, 186, 14, 2, "#5a3a4a");
  R(g, 482, 162, 4, 6, "#ffffff"); R(g, 486, 164, 2, 2, "#ffffff");
  for (const [cx, dir] of [[458, 1], [508, -1]]) { R(g, cx, 172, 8, 2, "#3aa3b0"); R(g, cx + (dir > 0 ? 0 : 6), 160, 2, 12, "#3aa3b0"); R(g, cx, 174, 2, 14, "#2b7f8c"); R(g, cx + 6, 174, 2, 14, "#2b7f8c"); }

  // ---- góc công viên (600–800): hàng rào thấp, cây to, ghế, luống hoa, đèn ----
  lamp(g, 606);
  for (let x = 612; x < SW; x += 8) { R(g, x, 134, 3, 26, "#fffaf2"); R(g, x, 133, 3, 1, "#e8d8c8"); }
  R(g, 612, 140, SW - 612, 2, "#fffaf2"); R(g, 612, 152, SW - 612, 2, "#fffaf2");
  if (winter) for (let x = 612; x < SW; x += 8) R(g, x - 1, 131, 5, 2, "#ffffff");
  R(g, 612, 156, SW - 612, 4, winter ? "#f4f8ff" : "#7cc46a");
  tree(g, 670, 40, season);
  // luống hoa
  const fl = { spring: ["#ff8fb8", "#ffd34a"], summer: ["#ff6a5a", "#ffd34a"], autumn: ["#e0913a", "#c95a4a"], winter: ["#ffffff", "#e6eef8"] }[season];
  for (let x = 620; x < 650; x += 4) { R(g, x, 152, 3, 6, winter ? "#e6eef8" : "#3fae86"); R(g, x, 150 - (x % 3), 3, 3, fl[(x / 4) % 2]); }
  // ghế gỗ
  R(g, 712, 160, 60, 4, "#a8704a"); R(g, 712, 160, 60, 1, "#c4895d");
  R(g, 712, 146, 60, 3, "#a8704a"); R(g, 712, 151, 60, 3, "#a8704a");
  R(g, 716, 146, 3, 30, "#33416e"); R(g, 765, 146, 3, 30, "#33416e"); R(g, 714, 174, 7, 2, "#33416e"); R(g, 763, 174, 7, 2, "#33416e");
  if (winter) { R(g, 712, 158, 60, 2, "#ffffff"); R(g, 712, 144, 60, 2, "#ffffff"); }
  lamp(g, 790);
  return c;
}

// cửa sổ (toạ độ phố) sáng đèn ban đêm; cửa hàng chỉ sáng khi đang mở
const WINDOWS = [[22, 40, 26, 26], [150, 40, 26, 26], [86, 82, 26, 26], [22, 82, 26, 26], [86, 40, 26, 26], [462, 72, 20, 18], [556, 72, 20, 18], [252, 62, 22, 20], [386, 62, 22, 20]];
const SHOP_LIT = [[242, 112, 96, 42], [355, 111, 34, 49]];
const CAFE_LIT = [[455, 115, 56, 34], [536, 116, 18, 18]];
const LAMPS = [212, 606, 790];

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
    const gr = g.createRadialGradient(lx, 70, 2, lx, 120, 80);
    gr.addColorStop(0, `rgba(255,210,130,${0.45 * k})`); gr.addColorStop(1, "rgba(255,210,130,0)");
    g.fillStyle = gr; g.fillRect(lx - 80, 50, 160, 150);
  }
  g.restore();
  const lit = [...WINDOWS, ...(open ? SHOP_LIT : []), ...CAFE_LIT];
  lit.forEach(([x, y, w, h], i) => {
    if (i < WINDOWS.length && i % 3 === 2 && min > 23 * 60) return;   // khuya, vài nhà tắt đèn
    g.fillStyle = `rgba(255,214,130,${0.75 * k})`; g.fillRect(x - cam, y, w, h);
  });
  for (const x of LAMPS) { g.fillStyle = `rgba(255,244,190,${k})`; g.fillRect(x - cam - 4, 65, 9, 8); }
}

// biển treo cửa hàng: Open (mở) / Closed (đóng), vẽ đè lên lớp tĩnh
export function drawShopSign(g, cam, open) {
  const x = 359 - cam, y = 118, t = open ? "OPEN" : "CLOSED", w = pixWidth(t);
  g.fillStyle = "#5a3a4a"; g.fillRect(x + 7, y - 4, 1, 4); g.fillRect(x + w + 2, y - 4, 1, 4);
  g.fillStyle = open ? "#fff6ea" : "#5a3a4a"; g.fillRect(x, y, w + 10, 11);
  g.fillStyle = open ? "#3aa3b0" : "#ffd86b"; g.fillRect(x, y + 10, w + 10, 1);
  pixText(g, t, x + 5, y + 3, open ? "#e8607e" : "#fff6ea");
}
