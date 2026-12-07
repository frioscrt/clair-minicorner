// Đợt 3 phiên 3.5b: hình rương ẩn trên bãi Boho Beach (luật ở song/ruong.js). Vẽ thẳng lên cảnh mỗi khung hình (có chuyển động).
// Cát lấp lánh: ngôi sao 4 cánh chớp theo nhịp, Lina càng gần càng chớp nhanh và sáng. Rương gỗ đai vàng nhô lên khỏi cát, bật nắp.
// Vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md. 07/12: vẽ lại rương + ánh sáng theo hàng rương vùi / hé / mở của tờ 15
// (tham-khao/canh-2/15-boho-beach.jpg): nắp vòm ván dọc, đai và góc vàng, ổ khoá vàng, mở ra có khăn hồng, tia sáng vàng bằng điểm ảnh.
// Bản cũ giữ nguyên, đi theo dòng "beach" ở Menu > Hình cảnh.
import { ramp } from "./ve.js";
import { R } from "./pho.js";
import { artOf } from "./ban-ve.js";

export const SAND_Y = 195;                       // giữa dải cát dưới lối đi gỗ (B = 190, RH = 200)
const WOOD = ramp("#9a5a32"), GOLD = ramp("#e8b440"), SAND = ramp("#f1dcae");

// ngôi sao lấp lánh: s = độ to 0..1 (0 thì không vẽ)
function star(g, x, y, s, col) {
  if (s <= 0.05) return;
  const n = Math.max(1, Math.round(s * 6));
  g.fillStyle = col; g.fillRect(x - n, y, n * 2 + 1, 1); g.fillRect(x, y - n, 1, n * 2 + 1);
  if (n >= 3) { g.fillRect(x - 1, y - 1, 3, 3); }
  g.fillStyle = "#ffffff"; g.fillRect(x, y, 1, 1);
}
// cát lấp lánh ở chỗ vùi (sx: toạ độ trên màn), near 0..1: Lina càng gần càng mạnh
export function drawSparkle(g, sx, now, near = 0) {
  const period = 2600 - 1700 * near, p = (now % period) / period;
  // gò cát hơi nhô
  R(g, sx - 6, SAND_Y + 1, 13, 1, SAND.d); R(g, sx - 4, SAND_Y, 9, 1, SAND.l);
  // hạt cát lấp lánh lúc nào cũng có: 4 hạt thay nhau sáng
  const tw = Math.floor(now / (380 - 200 * near));
  [[-5, 2], [3, 1], [-1, 3], [6, 2]].forEach(([dx, dy], i) => { if ((tw + i) % 3 !== 0) { g.fillStyle = i % 2 ? "#fff6b0" : "#ffffff"; g.fillRect(sx + dx, SAND_Y + dy - 1, 1, 1); } });
  // chớp chính: phồng lên rồi tắt trong 35% đầu chu kỳ
  const k = p < 0.35 ? Math.sin((p / 0.35) * Math.PI) : 0;
  star(g, sx, SAND_Y - 1, k * (0.6 + 0.4 * near), "#fff6b0");
  // hai đốm phụ chớp lệch nhịp (chỉ khi đủ gần thì rõ)
  const a = (p + 0.5) % 1, k2 = a < 0.25 ? Math.sin((a / 0.25) * Math.PI) : 0;
  star(g, sx - 7, SAND_Y + 2, k2 * (0.25 + 0.5 * near), "#ffe27a");
  const b = (p + 0.75) % 1, k3 = b < 0.25 ? Math.sin((b / 0.25) * Math.PI) : 0;
  star(g, sx + 6, SAND_Y - 3, k3 * (0.2 + 0.5 * near), "#ffffff");
}
// rương: lift 0..1 (0 = còn vùi dưới cát, 1 = nằm hẳn trên cát), open 0..1 (nắp mở)
export function drawChest(g, sx, lift = 1, open = 0) {
  if (artOf("beach") === "new") return chestNew(g, sx, lift, open);
  const w = 18, h = 9, x = Math.round(sx - w / 2), base = SAND_Y + 3, y = Math.round(base - h * lift);
  g.save(); g.beginPath(); g.rect(x - 8, 0, w + 16, base); g.clip();   // phần dưới mặt cát bị che
  // thân
  R(g, x, y, w, h, WOOD.o); R(g, x + 1, y + 1, w - 2, h - 2, WOOD.b); R(g, x + 1, y + 1, w - 2, 1, WOOD.l);
  R(g, x + 1, y + 4, w - 2, 1, WOOD.d);
  R(g, x + 3, y, 2, h, GOLD.d); R(g, x + w - 5, y, 2, h, GOLD.d); R(g, x + 3, y + 1, 1, h - 2, GOLD.l); R(g, x + w - 5, y + 1, 1, h - 2, GOLD.l);
  // nắp: đóng thì là mái vòm trên thân; mở thì dựng ngược ra sau
  if (open < 0.5) {
    const ly = y - 5;
    R(g, x + 1, ly, w - 2, 1, WOOD.o); R(g, x, ly + 1, w, 5, WOOD.o); R(g, x + 1, ly + 1, w - 2, 4, WOOD.b); R(g, x + 2, ly + 1, w - 4, 1, WOOD.h);
    R(g, x + 3, ly, 2, 6, GOLD.d); R(g, x + w - 5, ly, 2, 6, GOLD.d);
    R(g, x + w / 2 - 2, ly + 3, 4, 4, GOLD.o); R(g, x + w / 2 - 1, ly + 4, 2, 2, GOLD.h);   // khoá
  } else {
    const ly = y - 9;
    R(g, x + 1, ly, w - 2, 8, WOOD.o); R(g, x + 2, ly + 1, w - 4, 6, WOOD.dd); R(g, x + 3, ly, 2, 8, GOLD.d); R(g, x + w - 5, ly, 2, 8, GOLD.d);
    R(g, x + 1, y, w - 2, 2, "#5a3018");   // lòng rương tối
    R(g, x + 4, y, w - 8, 1, GOLD.h);      // ánh vàng trong lòng
  }
  g.restore();
}
// cát bắn lên khi đào: t 0..1
export function drawSandBurst(g, sx, t) {
  for (let i = 0; i < 9; i++) {
    const side = i % 2 ? 1 : -1, sp = 0.6 + ((i * 37) % 10) / 10, ph = (t * 3 + i / 9) % 1;
    const px = sx + side * Math.round(ph * 16 * sp), py = SAND_Y - Math.round(Math.sin(ph * Math.PI) * 12 * sp);
    g.fillStyle = i % 3 ? SAND.b : SAND.d; g.fillRect(px, py, 2, 2);
  }
}
// ánh sáng toả lên khi mở nắp: k 0..1
export function drawGlow(g, sx, k) {
  if (k <= 0) return;
  if (artOf("beach") === "new") return glowNew(g, sx, k);
  g.save(); g.globalCompositeOperation = "lighter";
  const gr = g.createRadialGradient(sx, SAND_Y - 8, 1, sx, SAND_Y - 8, 34);
  gr.addColorStop(0, `rgba(255,220,120,${0.55 * k})`); gr.addColorStop(1, "rgba(255,220,120,0)");
  g.fillStyle = gr; g.fillRect(sx - 34, SAND_Y - 42, 68, 50);
  g.restore();
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + k * 2; star(g, Math.round(sx + Math.cos(a) * 14 * k), Math.round(SAND_Y - 10 - Math.sin(a) * 10 * k), 0.5 * (1 - k * 0.6), "#fff6b0"); }
}
// hố cát đã đào (cả ngày còn lại): rương mở nằm cạnh
export function drawDugSpot(g, sx) {
  R(g, sx - 9, SAND_Y + 1, 18, 2, SAND.d); R(g, sx - 6, SAND_Y + 1, 12, 1, SAND.dd);
  R(g, sx - 12, SAND_Y - 1, 4, 2, SAND.l); R(g, sx + 9, SAND_Y - 1, 4, 2, SAND.l);
  drawChest(g, sx, 1, 1);
}

// ---------- bản vẽ lại 07/12 theo tờ 15 ----------
const PINK = ramp("#ffb6cc");
function chestNew(g, sx, lift, open) {
  const w = 20, h = 9, x = Math.round(sx - w / 2), base = SAND_Y + 3, y = Math.round(base - h * lift);
  g.save(); g.beginPath(); g.rect(x - 8, 0, w + 16, base); g.clip();
  // thân: ván dọc, mép dưới tối
  R(g, x, y, w, h, WOOD.o); R(g, x + 1, y + 1, w - 2, h - 2, WOOD.b); R(g, x + 1, y + 1, w - 2, 1, WOOD.l); R(g, x + 1, y + h - 2, w - 2, 1, WOOD.d);
  for (const px of [7, 12]) R(g, x + px, y + 1, 1, h - 2, WOOD.d);
  // đai vàng hai bên + góc vàng dưới
  for (const px of [2, w - 4]) { R(g, x + px, y, 2, h, GOLD.d); R(g, x + px, y + 1, 1, h - 2, GOLD.l); }
  R(g, x, y + h - 3, 3, 3, GOLD.b); R(g, x + w - 3, y + h - 3, 3, 3, GOLD.b); P_(g, x + 1, y + h - 2, GOLD.h);
  if (open < 0.5) {
    // nắp vòm: 6 hàng, ván dọc, vành vàng dưới nắp
    const ly = y - 6;
    R(g, x + 3, ly, w - 6, 1, WOOD.o); R(g, x + 1, ly + 1, w - 2, 1, WOOD.o); R(g, x, ly + 2, w, 4, WOOD.o);
    R(g, x + 3, ly + 1, w - 6, 1, WOOD.l); R(g, x + 1, ly + 2, w - 2, 3, WOOD.b); R(g, x + 2, ly + 2, w - 5, 1, WOOD.h);
    for (const px of [7, 12]) R(g, x + px, ly + 2, 1, 3, WOOD.d);
    for (const px of [2, w - 4]) { R(g, x + px, ly + 1, 2, 5, GOLD.d); R(g, x + px, ly + 2, 1, 3, GOLD.l); }
    R(g, x, ly + 5, w, 1, GOLD.d); R(g, x + 1, ly + 5, w - 2, 1, GOLD.b);
    // ổ khoá vàng có lỗ khoá
    R(g, x + w / 2 - 2, ly + 4, 4, 5, GOLD.o); R(g, x + w / 2 - 1, ly + 5, 2, 3, GOLD.b); P_(g, x + w / 2 - 1, ly + 5, GOLD.h); P_(g, x + w / 2, ly + 6, "#5a3018");
  } else {
    // nắp ngả ra sau (thấy mặt trong tối), vành vàng trên
    const ly = y - 9;
    R(g, x + 1, ly, w - 2, 9, WOOD.o); R(g, x + 2, ly + 1, w - 4, 7, WOOD.dd); R(g, x + 2, ly + 1, w - 4, 1, GOLD.b);
    for (const px of [2, w - 4]) R(g, x + px, ly + 1, 2, 8, GOLD.d);
    // lòng rương: khăn hồng nhô lên, đồng xu vàng
    R(g, x + 1, y, w - 2, 2, "#5a3018");
    R(g, x + 4, y - 2, 12, 3, PINK.o); R(g, x + 5, y - 3, 10, 3, PINK.b); R(g, x + 6, y - 3, 5, 1, PINK.l); P_(g, x + 7, y - 3, PINK.h); R(g, x + 9, y - 2, 1, 2, PINK.d);
    P_(g, x + 3, y, GOLD.h); P_(g, x + 16, y, GOLD.l); R(g, x + 1, y + 1, w - 2, 1, GOLD.b);
  }
  g.restore();
}
function P_(g, x, y, c) { R(g, x, y, 1, 1, c); }
// tia sáng vàng toả lên (điểm ảnh, không làm mờ) + sao nhỏ
function glowNew(g, sx, k) {
  const cy = SAND_Y - 12, L = Math.round(3 + 6 * k);
  const rays = [[-1, -1], [-0.45, -1], [0, -1], [0.45, -1], [1, -1], [-1.3, -0.4], [1.3, -0.4]];
  rays.forEach(([dx, dy], i) => {
    const n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n, r0 = 9 + Math.round(4 * k);
    for (let j = 0; j < L - (i % 2); j++) R(g, Math.round(sx + ux * (r0 + j)), Math.round(cy + uy * (r0 + j)), 1, 1, j < 2 ? "#fff6b0" : GOLD.l);
  });
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + k * 2; star(g, Math.round(sx + Math.cos(a) * 16 * k), Math.round(cy - 4 - Math.sin(a) * 8 * k), 0.45 * (1 - k * 0.5), "#fff6b0"); }
}
