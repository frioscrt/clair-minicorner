// Căn hộ đầu tiên của Lina, nhìn ngang (Mốc 1 cuộc sống). Vẽ pixel bằng canvas 2D, không đụng code vẽ đồ.
// Phòng cao RH = 200 điểm ảnh, rộng tuỳ màn hình (tối thiểu 360); đồ đạc nằm ở dải 360 giữa phòng.
// Lina (khung 72×144 từ drawLina) vẽ đúng cỡ 1:1 nên to gần bằng tủ quần áo.
import { skyAt, DAY } from "./dong-ho.js";
import { sunMin, SEASON_TINT } from "./lich.js";
import { artOf } from "./ban-ve.js";
import { drawStaticNew } from "./phong-moi.js";

// Mốc 3: phòng rộng thêm 40 về bên trái để có cửa ra phố; đồ đạc cũ dời sang phải DX (toạ độ cũ giữ nguyên + DX).
export const RH = 200, DX = 40, BASE_W = 360 + DX, B = 190;   // B: đường sàn dưới chân
export const roomWidth = (aspect) => Math.max(BASE_W, Math.min(440, Math.round(RH * aspect)));

// vùng chạm cố định (toạ độ trong dải BASE_W); go = chỗ Lina đứng để dùng.
// Đồ đạc (giường, tủ, bàn trang điểm...) có vùng chạm riêng ở song/noi-that.js (slotAt).
export const SPOTS = {
  door:     { x0: 2,        x1: 44,        y0: B - 104, go: 26 },
  window:   { x0: DX + 140, x1: DX + 212, y0: 30, y1: 116, go: DX + 176 },
};
export const WINDOW = { x: DX + 150, y: 38, w: 52, h: 70 };   // kính cửa sổ (toạ độ trong dải BASE_W)

function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }

// lớp tĩnh: tường, sàn, đồ đạc; ô kính cửa sổ để trống cho trời vẽ phía sau
// ver: "new" = bản vẽ lại 06/12 (song/phong-moi.js), "old" = bản cũ bên dưới (giữ nguyên, Clair chọn ở Menu > Hình cảnh)
export function drawStatic(width, season = "spring", ver = artOf("room")) {
  const c = document.createElement("canvas"); c.width = width; c.height = RH;
  if (ver === "new") return drawStaticNew(c, width, { RH, DX, BASE_W, B, WINDOW });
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

  // cửa sổ: khung, bậu, rèm (ô kính trống)
  // (sửa 06/12: từ Mốc 3 khung cửa sổ bị lệch DX so với ô trời vì vẽ sau khi đã dịch DX)
  const { y: wy, w: ww, h: wh } = WINDOW, wx = WINDOW.x - DX;
  R(g, wx - 5, wy - 5, ww + 10, wh + 10, "#fff6ee"); R(g, wx - 5, wy + wh + 5, ww + 10, 1, "#d9c3b0");
  R(g, wx - 8, wy + wh + 2, ww + 16, 5, "#fffaf4"); R(g, wx - 8, wy + wh + 7, ww + 16, 1, "#d9c3b0");
  g.clearRect(wx, wy, ww, wh);
  R(g, wx + ww / 2 - 1, wy, 2, wh, "#fff6ee"); R(g, wx, wy + 30, ww, 2, "#fff6ee");
  // rèm và mọi đồ đạc giờ nằm ở song/noi-that.js (Mốc 5: đổi kiểu được)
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
  return d;   // đèn đầu giường vẽ ở song/noi-that.js (drawLamp)
}
