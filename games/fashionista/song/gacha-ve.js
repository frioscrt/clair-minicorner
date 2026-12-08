// Hình máy gacha đặc biệt ở sảnh toà kính (luật ở song/gacha.js). Vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md:
// máy vỏ ngọc trai, đèn lồng nhỏ trên nóc, bầu kính chứa viên ngọc nhiều màu, thân xanh đêm viền vàng, tay quay + khe ra viên ngọc.
// Chưa mở khoá banner nào thì máy phủ tấm vải ngà (đúng cảnh mở đầu Chapter 4). Có tờ ChatGPT vẽ máy thì vẽ lại theo tờ.
// Một hình 18 × 30 dùng chung: ngoài phố vẽ đúng cỡ, đứng sau kính sảnh thay chậu cây; trong bảng máy phóng to.
import { R, P, E, ramp, put } from "./ve.js";

export const MW = 18, MH = 30;
export const MACHINE_X = 1150, MACHINE_FOOT = 156;   // góc trái, chân máy trên phố Glass Office (bản vẽ mới; chỗ chậu cây trong sảnh)
const GOLD = ramp("#f2c444"), AMBER = ramp("#ffc878"), NAVY = ramp("#3a4090"), PEARL = ramp("#e9ecff"), CLOTH = ramp("#f4ead8");
const PEARLS = ["#ff9fc0", "#6fd6d0", "#ffe27a", "#a58cff", "#ffffff"];

function body(t, lit) {
  // đèn lồng trên nóc
  R(t, 8, 0, 2, 1, GOLD.d); R(t, 7, 1, 4, 4, lit ? AMBER.l : AMBER.d); R(t, 7, 1, 4, 1, GOLD.b); R(t, 7, 4, 4, 1, GOLD.d);
  P(t, 8, 2, lit ? "#fff6d0" : AMBER.b);
  // bầu kính ngọc trai + viên ngọc
  E(t, 9, 11, 8, 6, PEARL.b);
  E(t, 9, 13, 7, 3, PEARL.d);
  [[4, 13], [8, 14], [13, 13], [6, 11], [11, 11], [10, 13], [15, 12]].forEach(([x, y], i) => { const c = ramp(PEARLS[i % PEARLS.length]); R(t, x, y, 2, 2, c.b); P(t, x, y, c.h); });
  R(t, 4, 7, 3, 1, "#ffffff"); P(t, 3, 8, "#ffffff");
  // vành vàng
  R(t, 0, 16, 18, 2, GOLD.b); R(t, 0, 16, 18, 1, GOLD.l);
  // thân xanh đêm
  R(t, 1, 18, 16, 10, NAVY.b); R(t, 1, 18, 1, 10, NAVY.l); R(t, 15, 18, 2, 10, NAVY.d);
  // màn LED nhỏ (banner)
  R(t, 3, 19, 12, 3, lit ? "#2e3274" : "#25235e"); if (lit) { R(t, 4, 20, 3, 1, AMBER.b); R(t, 8, 20, 2, 1, "#ff9fc0"); R(t, 11, 20, 3, 1, "#6fd6d0"); }
  // tay quay
  R(t, 3, 23, 4, 4, GOLD.d); R(t, 4, 24, 2, 2, GOLD.h); P(t, 3, 23, GOLD.b);
  // khe ra viên ngọc
  R(t, 9, 23, 6, 4, "#25235e"); R(t, 9, 26, 6, 1, PEARL.d); R(t, 9, 23, 6, 1, GOLD.d);
  // đế vàng
  R(t, 0, 28, 18, 2, GOLD.d); R(t, 0, 28, 18, 1, GOLD.b);
}
function cloth(t) {
  // tấm vải ngà phủ kín, nếp rủ, tua vàng
  E(t, 9, 11, 8, 7, CLOTH.b);
  R(t, 1, 12, 16, 18, CLOTH.b); R(t, 0, 26, 18, 4, CLOTH.b);
  for (const x of [4, 9, 13]) R(t, x, 9 + (x % 3), 1, 21 - (x % 3), CLOTH.d);
  R(t, 1, 12, 1, 18, CLOTH.l); R(t, 16, 12, 1, 18, CLOTH.dd);
  R(t, 7, 3, 4, 2, CLOTH.l);
  R(t, 0, 29, 18, 1, CLOTH.d);
  R(t, 8, 17, 3, 3, GOLD.b); P(t, 9, 20, GOLD.d); P(t, 9, 21, GOLD.d);   // tua vàng
}
const cache = new Map();
// hình máy (canvas, có viền tự động); covered: phủ vải; lit: đèn sáng (máy đang mở)
export function machineSprite(covered, lit) {
  const k = (covered ? "c" : "m") + (lit ? 1 : 0);
  if (cache.has(k)) return cache.get(k);
  const c = document.createElement("canvas"); c.width = MW + 4; c.height = MH + 4;
  const g = c.getContext("2d"); g.translate(2, 2);
  put(g, MW, MH, (t) => (covered ? cloth(t) : body(t, lit)), { M: 2 });
  cache.set(k, c); return c;
}
// vẽ ngoài phố (cam: camera của phố). Máy mở thì đèn lồng chớp + sao lấp lánh.
export function drawMachineStreet(g, cam, now, covered, lit) {
  const sx = MACHINE_X - cam;
  if (sx < -30 || sx > g.canvas.width + 30) return;
  g.drawImage(machineSprite(covered, lit && Math.floor(now / 600) % 2 === 0), sx - 2, MACHINE_FOOT - MH - 2);
  if (!lit) return;
  [[-2, 6], [MW + 1, 12], [MW - 1, -1]].forEach(([dx, dy], i) => {
    const p = ((now + i * 650) % 1950) / 1950, n = p < 0.4 ? Math.round(Math.sin((p / 0.4) * Math.PI) * 2) : 0;
    if (!n) return;
    const x = sx + dx, y = MACHINE_FOOT - MH + dy;
    g.fillStyle = "#fff6b0"; g.fillRect(x - n, y, n * 2 + 1, 1); g.fillRect(x, y - n, 1, n * 2 + 1);
  });
}
// vẽ phóng to lên một canvas (bảng máy)
export function paintMachine(cv, covered, lit, scale = 4) {
  const s = machineSprite(covered, lit);
  cv.width = s.width * scale; cv.height = s.height * scale;
  const g = cv.getContext("2d"); g.imageSmoothingEnabled = false; g.clearRect(0, 0, cv.width, cv.height);
  g.drawImage(s, 0, 0, cv.width, cv.height);
}
