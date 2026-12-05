// Căn hộ đầu tiên của Lina, nhìn ngang (Mốc 1 cuộc sống). Vẽ pixel bằng canvas 2D, không đụng code vẽ đồ.
// Phòng cao RH = 200 điểm ảnh, rộng tuỳ màn hình (tối thiểu 360); đồ đạc nằm ở dải 360 giữa phòng.
// Lina (khung 72×144 từ drawLina) vẽ đúng cỡ 1:1 nên to gần bằng tủ quần áo.
import { skyAt, DAY } from "./dong-ho.js";
import { sunMin, SEASON_TINT } from "./lich.js";

// Mốc 3: phòng rộng thêm 40 về bên trái để có cửa ra phố; đồ đạc cũ dời sang phải DX (toạ độ cũ giữ nguyên + DX).
export const RH = 200, DX = 40, BASE_W = 360 + DX, B = 190;   // B: đường sàn dưới chân
export const roomWidth = (aspect) => Math.max(BASE_W, Math.min(440, Math.round(RH * aspect)));

// vùng chạm của đồ đạc (toạ độ trong dải 360); go = chỗ Lina đứng để dùng
export const SPOTS = {
  door:     { x0: 2,        x1: 44,        y0: B - 104, go: 26 },
  bed:      { x0: DX + 6,   x1: DX + 106, y0: B - 82,  go: DX + 70 },
  vanity:   { x0: DX + 216, x1: DX + 262, y0: B - 100, go: DX + 240 },
  wardrobe: { x0: DX + 266, x1: DX + 352, y0: B - 152, go: DX + 309 },
  window:   { x0: DX + 140, x1: DX + 212, y0: 30, y1: 116, go: DX + 176 },
};
export const WINDOW = { x: DX + 150, y: 38, w: 52, h: 70 };   // kính cửa sổ (toạ độ trong dải BASE_W)

function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }

// lớp tĩnh: tường, sàn, đồ đạc; ô kính cửa sổ để trống cho trời vẽ phía sau
export function drawStatic(width, season = "spring") {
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

  // cửa ra phố (Mốc 3): khung gỗ, cánh cửa xanh biển có ô kính tròn, tay nắm vàng, thảm chùi chân
  R(g, 4, B - 102, 40, 102, "#a8704a"); R(g, 4, B - 102, 40, 2, "#c4895d");
  R(g, 8, B - 96, 32, 96, "#3aa3b0"); R(g, 8, B - 96, 32, 2, "#6cc4cf"); R(g, 38, B - 96, 2, 96, "#2b7f8c");
  R(g, 12, B - 56, 24, 22, "#2f8f9b"); R(g, 12, B - 56, 24, 1, "#2b7f8c"); R(g, 12, B - 24, 24, 18, "#2f8f9b");
  g.fillStyle = "#fff6ee"; g.beginPath(); g.arc(24, B - 76, 9, 0, 7); g.fill();
  g.fillStyle = "#cfeaf5"; g.beginPath(); g.arc(24, B - 76, 7, 0, 7); g.fill();
  R(g, 20, B - 81, 2, 4, "#f2fbff");
  R(g, 32, B - 48, 4, 4, "#f2d36b"); R(g, 33, B - 47, 2, 2, "#fff4b0");
  R(g, 2, B - 2, 44, 4, "#ff9fb8"); for (let x = 5; x < 44; x += 5) R(g, x, B - 1, 2, 2, "#fff0f4");
  // móc treo túi cạnh cửa
  R(g, 46, B - 92, 2, 6, "#8f5f3c"); R(g, 44, B - 86, 8, 10, "#ffd86b"); R(g, 44, B - 86, 8, 1, "#e0a030"); R(g, 46, B - 90, 4, 1, "#e0a030");
  g.translate(DX, 0);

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
  // lá đổi màu theo mùa; xuân nở hoa hồng, hè hoa vàng, đông có quả đỏ và nơ đỏ trên chậu
  const leaf = { spring: "#3fae86", summer: "#2f9e6a", autumn: "#e0913a", winter: "#2f7f62" }[season] || "#3fae86";
  g.fillStyle = leaf;
  for (const [x, y, w, h] of [[134, B - 44, 4, 26], [128, B - 36, 6, 4], [138, B - 40, 6, 4], [126, B - 28, 8, 4], [138, B - 30, 8, 4], [131, B - 48, 3, 6]]) g.fillRect(x, y, w, h);
  if (season === "summer") for (const [x, y, w, h] of [[124, B - 42, 6, 4], [142, B - 46, 6, 4], [140, B - 22, 6, 3]]) g.fillRect(x, y, w, h);
  R(g, 135, B - 40, 1, 20, season === "autumn" ? "#a85a24" : "#2b8a6a");
  if (season === "autumn") { g.fillStyle = "#f2c34a"; for (const [x, y] of [[129, B - 35], [141, B - 39], [127, B - 27], [131, B - 47]]) g.fillRect(x, y, 2, 2); R(g, 145, B - 2, 3, 2, "#e0913a"); }
  if (season === "spring") for (const [x, y] of [[131, B - 50], [126, B - 38], [143, B - 42], [125, B - 30], [145, B - 32]]) { R(g, x, y, 3, 3, "#ff9fc0"); R(g, x + 1, y + 1, 1, 1, "#fff0a8"); }
  if (season === "summer") { R(g, 131, B - 52, 5, 5, "#ffd34a"); R(g, 133, B - 50, 1, 1, "#e86a3a"); }
  if (season === "winter") {
    for (const [x, y] of [[128, B - 38], [143, B - 42], [126, B - 30], [145, B - 32], [132, B - 49]]) R(g, x, y, 2, 2, "#e0303e");
    R(g, 129, B - 13, 14, 3, "#e0303e"); R(g, 133, B - 15, 6, 6, "#ff4a5a"); R(g, 135, B - 13, 2, 2, "#b0202e");
  }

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
// trời theo mùa: giờ mọc/lặn của mùa (sunMin) + sắc trời ban ngày của mùa
export function seasonSky(min, season = "spring") {
  const s = skyAt(sunMin(min, season)), t = SEASON_TINT[season];
  if (!t) return s;
  const k = t.k * Math.max(0, 1 - s.dark * 3);
  return { top: mix(s.top, t.top, k), bottom: mix(s.bottom, t.bottom, k), dark: s.dark };
}
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => "#" + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * k).toString(16).padStart(2, "0")).join("");

// now: thời gian thật (ms) cho cánh hoa, lá, tuyết rơi ngoài cửa sổ
export function drawSky(g, ox, min, season = "spring", now = 0) {
  const { x, y, w, h } = WINDOW, s = seasonSky(min, season), m = sunMin(min, season);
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
  const ROOFS = [[0, 14, 10], [12, 10, 16], [22, 16, 8], [36, 16, 13]];
  g.fillStyle = s.dark > 0.3 ? "#2a2f55" : "#e8a07a";
  for (const [bx, bw, bh] of ROOFS) g.fillRect(ox + x + bx, y + h - bh, bw, bh);
  if (season === "winter") { g.fillStyle = s.dark > 0.3 ? "#9aa6cc" : "#ffffff"; for (const [bx, bw, bh] of ROOFS) g.fillRect(ox + x + bx, y + h - bh, bw, 2); }
  if (s.dark > 0.3) { g.fillStyle = "#ffd36b"; for (const [lx, ly] of [[4, 6], [15, 10], [17, 5], [40, 8], [45, 4]]) g.fillRect(ox + x + lx, y + h - ly, 2, 2); }
  drawSeasonWindow(g, ox, season, now, s.dark);
}

// cành cây ló vào góc trên cửa sổ + cánh hoa / lá / tuyết rơi
function drawSeasonWindow(g, ox, season, now, dark) {
  const { x, y, w, h } = WINDOW, X = ox + x, nightK = 1 - Math.min(0.6, dark);
  const shade = (c) => dark > 0.3 ? mix(c, "#1c2148", Math.min(0.7, dark)) : c;
  g.save(); g.beginPath(); g.rect(X, y, w, h); g.clip();
  // cành
  g.fillStyle = shade("#7a4a2e");
  g.fillRect(X + w - 22, y, 3, 8); g.fillRect(X + w - 30, y + 6, 12, 2); g.fillRect(X + w - 36, y + 9, 8, 2); g.fillRect(X + w - 14, y + 3, 14, 2);
  const tufts = [[w - 42, 9], [w - 34, 3], [w - 25, 10], [w - 17, 1], [w - 8, 6], [w - 30, 15], [w - 2, 13]];
  if (season === "winter") {
    g.fillStyle = shade("#ffffff");
    g.fillRect(X + w - 30, y + 5, 12, 1); g.fillRect(X + w - 36, y + 8, 8, 1); g.fillRect(X + w - 14, y + 2, 14, 1);
  } else {
    const col = { spring: ["#ffb3cf", "#ff8fb8", "#fff0f6"], summer: ["#4fbf6a", "#2f9e55", "#8fe08a"], autumn: ["#f0a030", "#e0603a", "#ffd04a"] }[season];
    tufts.forEach(([tx, ty], i) => {
      g.fillStyle = shade(col[i % 2]); g.fillRect(X + tx - 5, y + ty - 3, 11, 7); g.fillRect(X + tx - 3, y + ty - 5, 7, 11);
      g.fillStyle = shade(col[2]); g.fillRect(X + tx - 2, y + ty - 2, 2, 2); g.fillRect(X + tx + 1, y + ty + 1, 2, 2);
    });
  }
  // rơi: xuân cánh hoa, thu lá, đông tuyết; hè không rơi gì
  const fall = { spring: ["#ffb3cf", 2, 9], autumn: ["#f0a030", 2, 11], winter: ["#ffffff", 1, 7] }[season];
  if (fall) {
    const [c, sz, n] = fall, t = now / 1000;
    g.globalAlpha = nightK;
    for (let i = 0; i < n; i++) {
      const sp = season === "winter" ? 7 + (i % 3) * 2 : 5 + (i % 4);
      const fy = (i * 23 + t * sp) % (h + 6) - 3;
      const fx = ((i * 37 + t * (season === "winter" ? 1.5 : 4)) % w) + Math.sin(t * 1.3 + i) * 2;
      g.fillStyle = season === "autumn" && i % 2 ? "#e0603a" : c;
      g.fillRect(Math.round(X + fx), Math.round(y + fy), sz, sz === 2 && season !== "winter" ? 1 + (i % 2) : sz);
    }
    g.globalAlpha = 1;
  }
  g.restore();
}

// phủ tối cả phòng (trừ ô kính) theo giờ, kèm đèn ngủ toả sáng khi tối
export function drawLight(g, width, ox, min, season = "spring") {
  const { x, y, w, h } = WINDOW, d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return;
  g.save();
  g.beginPath(); g.rect(0, 0, width, RH); g.rect(ox + x + w, y, -w, h); g.clip("evenodd");
  g.fillStyle = `rgba(22,26,66,${d})`; g.fillRect(0, 0, width, RH);
  g.restore();
  if (d > 0.2) {
    const lx = ox + DX + 118, ly = B - 50, k = Math.min(1, (d - 0.2) * 3);
    g.save(); g.globalCompositeOperation = "lighter";
    const gr = g.createRadialGradient(lx, ly, 2, lx, ly, 70);
    gr.addColorStop(0, `rgba(255,190,110,${0.42 * k})`); gr.addColorStop(1, "rgba(255,190,110,0)");
    g.fillStyle = gr; g.fillRect(lx - 70, ly - 70, 140, 140);
    g.restore();
    g.fillStyle = `rgba(255,236,170,${k})`; g.fillRect(ox + DX + 111, B - 56, 14, 12);
  }
}
// chụp đèn (vẽ trước lớp tối, để ban ngày đèn tắt)
export function drawLampShade(g, ox) {
  g.fillStyle = "#ffd6e2"; g.fillRect(ox + DX + 111, B - 56, 14, 12);
  g.fillStyle = "#ffb8cc"; g.fillRect(ox + DX + 111, B - 45, 14, 1);
}
