// Màn chào đầu game (08/12/2026): cả màn hình là phố chính Port Lumi lúc hoàng hôn, máy quay trôi chậm dọc phố,
// Lina đứng giữa vỉa hè, chữ FASHIONISTA pixel to trên trời. Nút Bắt đầu / Chơi tiếp / đổi EN·VI là nút HTML (index.html),
// file này chỉ vẽ. Vẽ theo thiet-ke/luat-ve-chung.md: chữ tô khối theo sắc hồng, viền mận hồng (không đen).
import { ramp } from "./ve.js";
import { SW, drawStreet, drawStreetSky, drawStreetFall, drawStreetLight, drawShopSign, pixText, pixWidth } from "./pho.js";
import { RH, B } from "./phong.js";

export const CH = RH;            // cao 200 điểm ảnh như phòng và phố
const MIN = 18 * 60 + 25;        // 18:25 mùa xuân: trời chiều hồng cam, đèn phố đã bật
const SEASON = "spring";

let street = null, logo = null, logoK = 0;
const PINK = ramp("#ff8fab"), BUTTER = ramp("#ffd86b");

// chữ FASHIONISTA: nét chữ riêng 5 hàng (chữ O tròn 4 ô, chữ S, N rõ hơn bộ chữ bảng hiệu), mỗi ô 5 điểm ảnh.
// Tô khối: hàng trên sáng + lóa, giữa gốc, dưới bóng; viền mận hồng dày 2 điểm (không đen) + bóng đổ mận để đọc được trên mọi nền.
const GLYPH = {
  F: ["111", "100", "110", "100", "100"], A: ["0110", "1001", "1111", "1001", "1001"], S: ["0111", "1000", "0110", "0001", "1110"],
  H: ["1001", "1001", "1111", "1001", "1001"], I: ["111", "010", "010", "010", "111"], O: ["0110", "1001", "1001", "1001", "0110"],
  N: ["1001", "1101", "1011", "1001", "1001"], T: ["111", "010", "010", "010", "010"],
};
function makeLogo(k) {
  const s = "FASHIONISTA", gap = 1, O = 2;
  const w = [...s].reduce((n, ch) => n + (GLYPH[ch][0].length + gap) * k, 0) - gap * k, h = 5 * k, M = O + 3;
  const c = document.createElement("canvas"); c.width = w + 2 * M; c.height = h + 2 * M + 12;
  const g = c.getContext("2d");
  // mặt nạ chữ
  const m = document.createElement("canvas"); m.width = w; m.height = h; const mg = m.getContext("2d");
  let x = 0;
  for (const ch of s) { const G = GLYPH[ch]; G.forEach((row, y) => [...row].forEach((b, i) => { if (b === "1") { mg.fillStyle = "#000"; mg.fillRect(x + i * k, y * k, k, k); } })); x += (G[0].length + gap) * k; }
  const tint = (col) => { const t = document.createElement("canvas"); t.width = w; t.height = h; const tg = t.getContext("2d"); tg.drawImage(m, 0, 0); tg.globalCompositeOperation = "source-in"; tg.fillStyle = col; tg.fillRect(0, 0, w, h); return t; };
  const ink = tint("#7a2f58"), shadow = tint("#5a2846");
  // bóng đổ dưới phải, rồi viền dày O điểm quanh chữ
  for (let dy = -O; dy <= O + 2; dy++) for (let dx = -O; dx <= O + 2; dx++) if (dx > O || dy > O) g.drawImage(shadow, M + dx, M + dy);
  for (let dy = -O; dy <= O; dy++) for (let dx = -O; dx <= O; dx++) g.drawImage(ink, M + dx, M + dy);
  const f = tint(PINK.b), fg = f.getContext("2d");
  fg.globalCompositeOperation = "source-atop";
  fg.fillStyle = PINK.l; fg.fillRect(0, 0, w, k + 1);
  fg.fillStyle = PINK.h; fg.fillRect(0, 0, w, 2);
  fg.fillStyle = PINK.d; fg.fillRect(0, h - k + 1, w, k);
  fg.fillStyle = PINK.dd; fg.fillRect(0, h - 1, w, 1);
  g.drawImage(f, M, M);
  // dòng nhỏ PORT LUMI màu bơ dưới chữ lớn, hai ngôi sao bốn cánh hai bên, viền mận
  const sub = "PORT LUMI", sw = pixWidth(sub, 1), sx = M + Math.round((w - sw) / 2), sy = M + h + O + 4;
  const sm = document.createElement("canvas"); sm.width = c.width; sm.height = 9; const sg = sm.getContext("2d");
  pixText(sg, sub, sx, 2, BUTTER.l, 1);
  for (const px of [sx - 9, sx + sw + 4]) { sg.fillStyle = BUTTER.h; sg.fillRect(px + 2, 2, 1, 5); sg.fillRect(px, 4, 5, 1); }
  const so = document.createElement("canvas"); so.width = sm.width; so.height = 9; const sog = so.getContext("2d"); sog.drawImage(sm, 0, 0); sog.globalCompositeOperation = "source-in"; sog.fillStyle = "#7a2f58"; sog.fillRect(0, 0, so.width, 9);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1]]) g.drawImage(so, dx, sy - 2 + dy);
  g.drawImage(sm, 0, sy - 2);
  return { c, M, w };
}

// g: canvas W×CH; t: giây từ lúc mở; lina: { c, foot } hình Lina đứng (có thể null khi chưa vẽ xong)
export function drawTitle(g, W, t, lina) {
  if (!street) street = drawStreet(SEASON);
  const k = W >= 420 ? 5 : 4;   // màn hẹp (iPad, điện thoại nhỏ) chữ nhỏ lại một bậc cho khỏi đè nút ngôn ngữ
  if (!logo || logoK !== k) { logo = makeLogo(k); logoK = k; }
  const now = t * 1000;
  // máy quay trôi chậm qua lại giữa quán cà phê và công viên ven biển (có trời, có biển), mỗi lượt ~30 giây
  const a = 700, span = Math.max(0, SW - W - a), cam = Math.round(SW - W - span * (0.5 - 0.5 * Math.cos(t * Math.PI / 30)));
  g.clearRect(0, 0, W, CH);
  drawStreetSky(g, cam, W, MIN, SEASON, now);
  g.drawImage(street, -cam, 0);
  drawShopSign(g, cam, true);
  // Lina đứng bên trái giữa màn (bên phải chừa chỗ cho nút), nhún thở rất nhẹ
  if (lina) {
    const x = Math.round(W * 0.3), bob = Math.floor(t * 1.2) % 2;
    g.fillStyle = "rgba(60,30,20,.25)"; g.beginPath(); g.ellipse(x, B + 2, 15, 3, 0, 0, 7); g.fill();
    g.drawImage(lina.c, x - Math.round(lina.c.width / 2), B + 2 - lina.foot - bob);
  }
  drawStreetFall(g, W, SEASON, now, 0);
  drawStreetLight(g, cam, W, MIN, SEASON, true);
  // chữ trên trời, nhấp nhô 1 điểm ảnh
  const lx = Math.round((W - logo.w) / 2) - logo.M, ly = 8 - logo.M + (Math.floor(t * 0.8) % 2);
  g.drawImage(logo.c, lx, ly);
}
