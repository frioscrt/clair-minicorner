// Căn hộ đầu tiên của Lina, nhìn ngang (Mốc 1 cuộc sống). Vẽ pixel bằng canvas 2D, không đụng code vẽ đồ.
// Phòng cao RH = 200 điểm ảnh, rộng tuỳ màn hình (tối thiểu 360); đồ đạc nằm ở dải 360 giữa phòng.
// Lina (khung 72×144 từ drawLina) vẽ đúng cỡ 1:1 nên to gần bằng tủ quần áo.
import { skyAt, DAY } from "./dong-ho.js";

export const RH = 200, BASE_W = 360, B = 190;   // B: đường sàn dưới chân
export const roomWidth = (aspect) => Math.max(BASE_W, Math.min(440, Math.round(RH * aspect)));

// vùng chạm của đồ đạc (toạ độ trong dải 360); go = chỗ Lina đứng để dùng
export const SPOTS = {
  bed:      { x0: 6,   x1: 106, y0: B - 82,  go: 70 },
  vanity:   { x0: 216, x1: 262, y0: B - 100, go: 240 },
  wardrobe: { x0: 266, x1: 352, y0: B - 152, go: 309 },
  window:   { x0: 140, x1: 212, y0: 30, y1: 116, go: 176 },
};
export const WINDOW = { x: 150, y: 38, w: 52, h: 70 };   // kính cửa sổ

function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }

// lớp tĩnh: tường, sàn, đồ đạc; ô kính cửa sổ để trống cho trời vẽ phía sau
export function drawStatic(width) {
  const c = document.createElement("canvas"); c.width = width; c.height = RH;
  const g = c.getContext("2d"), ox = Math.round((width - BASE_W) / 2);
  // tường
  R(g, 0, 0, width, RH, "#ffe6d3");
  for (let x = (ox % 12 + 12) % 12; x < width; x += 12) R(g, x, 0, 5, 162, "#ffdcc6");
  R(g, 0, 0, width, 6, "#f3c9ae");
  R(g, 0, 150, width, 12, "#f6d2bb"); R(g, 0, 150, width, 1, "#e8b99c");
  // chân tường, sàn gỗ
  R(g, 0, 162, width, 4, "#fff6ee"); R(g, 0, 166, width, 1, "#d9a77f");
  R(g, 0, 167, width, RH - 167, "#c98d5e");
  for (let y = 172; y < RH; y += 6) R(g, 0, y, width, 1, "#b27a4f");
  for (let y = 167, k = 0; y < RH; y += 6, k++) for (let x = (k * 23) % 47; x < width; x += 47) R(g, x, y, 1, 6, "#b27a4f");
  g.translate(ox, 0);

  // tranh treo tường
  R(g, 38, 44, 40, 36, "#8f5f3c"); R(g, 41, 47, 34, 30, "#bfe3d0");
  R(g, 41, 66, 34, 11, "#3aa3b0"); R(g, 41, 64, 34, 2, "#fff1c9");
  g.fillStyle = "#ff9f7a"; g.beginPath(); g.arc(64, 58, 5, 0, 7); g.fill();
  R(g, 48, 58, 2, 8, "#e86a3a"); R(g, 47, 57, 4, 1, "#fff4e6");
  // kệ nhỏ trên giường
  R(g, 18, 96, 30, 3, "#a8704a"); R(g, 22, 88, 6, 8, "#ff9fb8"); R(g, 30, 90, 5, 6, "#9fd0f0"); R(g, 38, 86, 4, 10, "#c77dff");

  // giường
  R(g, 8, B - 82, 9, 82, "#8f5f3c"); R(g, 6, B - 86, 13, 6, "#a8704a"); R(g, 10, B - 78, 5, 70, "#a8704a");
  R(g, 98, B - 54, 7, 54, "#8f5f3c"); R(g, 96, B - 57, 11, 5, "#a8704a");
  R(g, 16, B - 30, 82, 16, "#a8704a"); R(g, 16, B - 30, 82, 2, "#c4895d"); R(g, 16, B - 16, 82, 2, "#7a4e30");
  R(g, 20, B - 14, 4, 14, "#7a4e30"); R(g, 90, B - 14, 4, 14, "#7a4e30");
  R(g, 16, B - 44, 82, 14, "#fff8f0"); R(g, 16, B - 32, 82, 2, "#efe0d0");
  R(g, 18, B - 52, 22, 10, "#ffffff"); R(g, 18, B - 44, 22, 2, "#e6d8ca"); R(g, 19, B - 53, 20, 1, "#f4ece2");
  R(g, 40, B - 48, 58, 22, "#ff9fb8"); R(g, 40, B - 48, 58, 2, "#ffc0d0"); R(g, 40, B - 28, 58, 2, "#e07a96");
  for (let x = 46; x < 96; x += 10) for (let y = B - 43; y < B - 30; y += 7) R(g, x + ((y >> 2) & 4), y, 2, 2, "#fff0f4");
  R(g, 96, B - 48, 2, 26, "#e07a96");

  // tủ đầu giường + đèn
  R(g, 108, B - 34, 20, 34, "#a8704a"); R(g, 106, B - 36, 24, 3, "#c4895d");
  R(g, 111, B - 28, 14, 10, "#c4895d"); R(g, 116, B - 24, 4, 2, "#f2d36b");
  R(g, 115, B - 44, 6, 8, "#fff4e6"); R(g, 117, B - 48, 2, 4, "#d9c8b8");

  // chậu cây
  R(g, 130, B - 16, 12, 16, "#e86a3a"); R(g, 129, B - 18, 14, 3, "#ff8a5a");
  g.fillStyle = "#3fae86";
  for (const [x, y, w, h] of [[134, B - 44, 4, 26], [128, B - 36, 6, 4], [138, B - 40, 6, 4], [126, B - 28, 8, 4], [138, B - 30, 8, 4], [131, B - 48, 3, 6]]) g.fillRect(x, y, w, h);
  R(g, 135, B - 40, 1, 20, "#2b8a6a");

  // cửa sổ: khung, bậu, rèm (ô kính trống)
  const { x: wx, y: wy, w: ww, h: wh } = WINDOW;
  R(g, wx - 5, wy - 5, ww + 10, wh + 10, "#fff6ee"); R(g, wx - 5, wy + wh + 5, ww + 10, 1, "#d9c3b0");
  R(g, wx - 8, wy + wh + 2, ww + 16, 5, "#fffaf4"); R(g, wx - 8, wy + wh + 7, ww + 16, 1, "#d9c3b0");
  g.clearRect(wx, wy, ww, wh);
  R(g, wx + ww / 2 - 1, wy, 2, wh, "#fff6ee"); R(g, wx, wy + 30, ww, 2, "#fff6ee");
  R(g, wx - 14, wy - 10, ww + 28, 3, "#8f5f3c");
  for (const [x0, dir] of [[wx - 14, 1], [wx + ww + 14, -1]]) {
    for (let i = 0; i < 12; i++) {
      const x = x0 + dir * i, len = wh + 18 - Math.abs(i - 6) * 0;
      R(g, dir > 0 ? x : x - 1, wy - 7, 1, len, i % 3 === 0 ? "#e8586e" : i % 3 === 1 ? "#ff7a8c" : "#ff8e9e");
    }
    R(g, dir > 0 ? x0 : x0 - 12, wy + 40, 12, 3, "#f2d36b");
  }

  // bàn trang điểm + gương
  g.fillStyle = "#fff6ee"; g.beginPath(); g.ellipse(240, B - 76, 16, 23, 0, 0, 7); g.fill();
  g.fillStyle = "#cfeaf5"; g.beginPath(); g.ellipse(240, B - 76, 12, 19, 0, 0, 7); g.fill();
  R(g, 232, B - 90, 3, 12, "#eaf7fc"); R(g, 236, B - 94, 2, 6, "#eaf7fc");
  R(g, 218, B - 46, 44, 5, "#fffaf4"); R(g, 218, B - 41, 44, 1, "#d9c3b0");
  R(g, 222, B - 41, 36, 10, "#fff6ee"); R(g, 238, B - 37, 4, 2, "#f2d36b");
  R(g, 222, B - 31, 3, 31, "#fff6ee"); R(g, 255, B - 31, 3, 31, "#fff6ee");
  R(g, 222, B - 54, 5, 8, "#ff9fb8"); R(g, 223, B - 56, 3, 2, "#f2d36b");
  R(g, 252, B - 52, 6, 6, "#c77dff"); R(g, 228, B - 50, 3, 4, "#9fd0f0");

  // tủ quần áo
  R(g, 268, B - 150, 82, 150, "#c4895d");
  R(g, 264, B - 156, 90, 7, "#a8704a"); R(g, 264, B - 149, 90, 1, "#7a4e30");
  R(g, 268, B - 8, 82, 8, "#a8704a"); R(g, 272, B - 2, 6, 2, "#7a4e30"); R(g, 340, B - 2, 6, 2, "#7a4e30");
  for (const dx of [272, 310]) {
    R(g, dx, B - 144, 36, 132, "#d49a6c"); R(g, dx, B - 144, 36, 1, "#e4b088");
    R(g, dx + 4, B - 138, 28, 52, "#c98d5e"); R(g, dx + 4, B - 80, 28, 62, "#c98d5e");
    R(g, dx + 4, B - 138, 28, 1, "#b27a4f"); R(g, dx + 4, B - 80, 28, 1, "#b27a4f");
  }
  R(g, 309, B - 144, 1, 132, "#8f5f3c");
  R(g, 302, B - 88, 3, 8, "#f2d36b"); R(g, 313, B - 88, 3, 8, "#f2d36b");
  // hộp mũ trên nóc tủ
  R(g, 280, B - 168, 26, 12, "#ff9fb8"); R(g, 278, B - 170, 30, 3, "#ffc0d0"); R(g, 290, B - 168, 4, 12, "#fff0f4");
  R(g, 318, B - 164, 20, 8, "#9fd0f0"); R(g, 317, B - 165, 22, 2, "#bfe3f0");

  // thảm
  R(g, 150, B - 3, 64, 6, "#5d84c8"); R(g, 152, B - 2, 60, 4, "#9fd0f0");
  for (let x = 156; x < 210; x += 6) R(g, x, B - 1, 2, 2, "#fff4e6");
  g.setTransform(1, 0, 0, 1, 0, 0);
  return c;
}

// trời ngoài cửa sổ theo phút trong ngày
export function drawSky(g, ox, min) {
  const { x, y, w, h } = WINDOW, s = skyAt(min), m = ((min % DAY) + DAY) % DAY;
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, s.top); gr.addColorStop(1, s.bottom);
  g.fillStyle = gr; g.fillRect(ox + x, y, w, h);
  // sao ban đêm
  if (s.dark > 0.35) {
    g.fillStyle = `rgba(255,250,220,${Math.min(1, (s.dark - 0.35) * 4)})`;
    for (const [sx, sy] of [[6, 6], [18, 14], [36, 5], [44, 20], [10, 26], [29, 22], [40, 40], [4, 46]]) g.fillRect(ox + x + sx, y + sy, 1, 1);
  }
  // mặt trời đi từ 6:00 tới 19:00, mặt trăng từ 19:00 tới 6:00 (vòng cung qua khung cửa)
  const arc = (k) => [ox + x + 4 + k * (w - 8), y + h - 8 - Math.sin(k * Math.PI) * (h - 20)];
  if (m >= 360 && m <= 1140) {
    const [cx, cy] = arc((m - 360) / 780);
    g.fillStyle = m < 420 || m > 1080 ? "#ffb070" : "#fff1a8"; g.beginPath(); g.arc(Math.round(cx), Math.round(cy), 5, 0, 7); g.fill();
  } else {
    const k = ((m - 1140 + DAY) % DAY) / 660, [cx, cy] = arc(k);
    g.fillStyle = "#f4f1ec"; g.beginPath(); g.arc(Math.round(cx), Math.round(cy), 4, 0, 7); g.fill();
    g.fillStyle = s.top; g.beginPath(); g.arc(Math.round(cx) + 2, Math.round(cy) - 1, 3.5, 0, 7); g.fill();
  }
  // mái nhà phố xa
  g.fillStyle = s.dark > 0.3 ? "#2a2f55" : "#e8a07a";
  for (const [bx, bw, bh] of [[0, 14, 10], [12, 10, 16], [22, 16, 8], [36, 16, 13]]) g.fillRect(ox + x + bx, y + h - bh, bw, bh);
  if (s.dark > 0.3) { g.fillStyle = "#ffd36b"; for (const [lx, ly] of [[4, 6], [15, 10], [17, 5], [40, 8], [45, 4]]) g.fillRect(ox + x + lx, y + h - ly, 2, 2); }
}

// phủ tối cả phòng (trừ ô kính) theo giờ, kèm đèn ngủ toả sáng khi tối
export function drawLight(g, width, ox, min) {
  const { x, y, w, h } = WINDOW, d = skyAt(min).dark;
  if (d <= 0) return;
  g.save();
  g.beginPath(); g.rect(0, 0, width, RH); g.rect(ox + x + w, y, -w, h); g.clip("evenodd");
  g.fillStyle = `rgba(22,26,66,${d})`; g.fillRect(0, 0, width, RH);
  g.restore();
  if (d > 0.2) {
    const lx = ox + 118, ly = B - 50, k = Math.min(1, (d - 0.2) * 3);
    g.save(); g.globalCompositeOperation = "lighter";
    const gr = g.createRadialGradient(lx, ly, 2, lx, ly, 70);
    gr.addColorStop(0, `rgba(255,190,110,${0.42 * k})`); gr.addColorStop(1, "rgba(255,190,110,0)");
    g.fillStyle = gr; g.fillRect(lx - 70, ly - 70, 140, 140);
    g.restore();
    g.fillStyle = `rgba(255,236,170,${k})`; g.fillRect(ox + 111, B - 56, 14, 12);
  }
}
// chụp đèn (vẽ trước lớp tối, để ban ngày đèn tắt)
export function drawLampShade(g, ox) {
  g.fillStyle = "#ffd6e2"; g.fillRect(ox + 111, B - 56, 14, 12);
  g.fillStyle = "#ffb8cc"; g.fillRect(ox + 111, B - 45, 14, 1);
}
