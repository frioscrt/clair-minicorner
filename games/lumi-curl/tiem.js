// Vẽ tiệm tóc Lumi Curl bằng canvas 2D, pixel, nhìn ngang (khung QW × QH như Lumi Boutique).
// Trái: quầy lễ tân có Suri. Giữa: gương lớn + ghế cắt, Lina đứng cạnh. Phải: bồn gội, kệ chai lọ, cửa.
// Mượn bảng màu và hàm vẽ khối của Lumi Boutique (chỉ đọc, không sửa file bên đó).
import { R, pixText, pixWidth, P, block, shade, heartPx, sparkle, ellipse, drawFloat, starPx } from "../lumi-boutique/tiem.js";
export { drawFloat, starPx };

export const QW = 480, QH = 270;
export const FLOOR = 264, WALL_B = 192;
export const SURI_X = 14, LINA_X = 112, SPOT_X = 190, DOOR_X = 420;

export function drawRoom(g) {
  // tường bạc hà có sọc, chấm hoa nhỏ
  R(g, 0, 0, QW, WALL_B, "#e4f7f0");
  for (let x = 0; x < QW; x += 16) R(g, x, 0, 8, WALL_B, "#d6f1e8");
  for (let y = 28; y < 140; y += 24) for (let x = (y / 24) % 2 ? 4 : 12; x < QW; x += 16) { R(g, x + 1, y, 1, 1, "#ffc2d1"); R(g, x, y + 1, 3, 1, "#ffc2d1"); R(g, x + 1, y + 2, 1, 1, "#ffc2d1"); }
  block(g, -2, 0, QW + 4, 10, P.cream); R(g, 0, 10, QW, 2, "#bfe4d6");
  block(g, -2, 146, QW + 4, 6, P.cream);
  R(g, 0, 152, QW, WALL_B - 152, P.cream.s);
  for (let x = 4; x < QW; x += 40) { block(g, x, 156, 34, 32, P.cream, true); R(g, x + 3, 159, 28, 1, P.cream.h); }
  R(g, 0, WALL_B - 3, QW, 3, P.cream.d);
  // sàn gỗ sáng, ván xa nhỏ hơn
  let y = WALL_B;
  for (let row = 0, h = 8; y < QH; row++, h += 2) {
    R(g, 0, y, QW, h, row % 2 ? P.honey.l : P.honey.h);
    for (let x = (row % 3) * 22; x < QW; x += 66) R(g, x, y, 1, h, P.honey.s);
    R(g, 0, y + h - 1, QW, 1, P.honey.b); y += h;
  }
  // biển hiệu
  block(g, 168, 18, 144, 26, P.pink); R(g, 170, 20, 140, 2, P.pink.l);
  const s = "LUMI CURL", w = pixWidth(s, 3); pixText(g, s, 240 - (w >> 1) + 1, 25, P.pink.o, 3); pixText(g, s, 240 - (w >> 1), 24, "#fff6ea", 3);
  heartPx(g, 174, 26, "#fff6ea", P.pink.o); heartPx(g, 298, 26, "#fff6ea", P.pink.o);
  mirror(g, 196, 58);
  chair(g, 202, 178);
  basin(g, 300, 150);
  shelf(g, 290, 70);
  plant(g, 392, 150);
  door(g, 426, 70);
}
// gương to khung vàng, hình bầu dục trên đỉnh
function mirror(g, x, y) {
  block(g, x, y + 10, 64, 98, P.brass);
  block(g, x + 6, y, 52, 18, P.brass);
  R(g, x + 5, y + 14, 54, 90, P.glass.b); R(g, x + 11, y + 4, 42, 12, P.glass.b);
  for (let i = 0; i < 40; i += 1) { R(g, x + 12 + i, y + 22 + Math.floor(i * 1.3), 2, 1, P.glass.h); R(g, x + 22 + i * 0.7, y + 40 + i, 1, 1, P.glass.l); }
  sparkle(g, x + 48, y + 22, "#ffffff");
  for (const [dx, dy] of [[-2, 30], [-2, 60], [-2, 90], [62, 30], [62, 60], [62, 90]]) R(g, x + dx, y + dy, 4, 4, "#fff6d6");
}
// ghế cắt tóc: nệm hồng, chân trụ bạc
function chair(g, x, y) {
  block(g, x + 4, y - 44, 44, 34, P.pink); R(g, x + 8, y - 40, 36, 3, P.pink.l);
  block(g, x, y - 14, 52, 14, P.pink); R(g, x + 3, y - 12, 46, 2, P.pink.l);
  block(g, x - 4, y - 22, 8, 16, P.pink); block(g, x + 48, y - 22, 8, 16, P.pink);
  block(g, x + 22, y, 8, 22, P.steel); block(g, x + 6, y + 22, 40, 6, P.steel);
}
// bồn gội đầu sứ trắng + ghế ngả
function basin(g, x, y) {
  block(g, x, y + 12, 26, 40, P.lav); R(g, x + 3, y + 15, 20, 3, P.lav.l);
  block(g, x + 22, y + 26, 60, 18, P.lav);
  block(g, x + 54, y + 4, 40, 26, P.cream); R(g, x + 58, y + 8, 32, 6, P.glass.l);
  block(g, x + 66, y + 30, 14, 22, P.cream);
  block(g, x + 84, y - 10, 4, 18, P.steel); R(g, x + 76, y - 12, 12, 3, P.steel.b);
  shade(g, x, y + 52, 96, 4);
}
// kệ chai lọ trên tường
function shelf(g, x, y) {
  const bottle = (bx, by, p, h) => { block(g, bx, by - h, 8, h, p); R(g, bx + 2, by - h + 2, 2, h - 4, p.h); block(g, bx + 2, by - h - 4, 4, 5, P.steel); };
  for (const [k, yy] of [[0, 30], [1, 62]]) {
    block(g, x, y + yy, 92, 5, P.wood); R(g, x + 2, y + yy + 5, 3, 6, P.wood.d); R(g, x + 87, y + yy + 5, 3, 6, P.wood.d);
    const cs = k ? [P.mint, P.butter, P.sky, P.pink, P.lav] : [P.pink, P.lav, P.mint, P.butter, P.sky];
    cs.forEach((p, i) => bottle(x + 6 + i * 17, y + yy, p, 14 + ((i + k) % 3) * 4));
  }
}
function plant(g, x, y) {
  block(g, x, y + 22, 20, 20, P.honey);
  for (let i = 0; i < 6; i++) { ellipse(g, x + 4 + (i % 3) * 6, y + 6 + Math.floor(i / 3) * 8, 6, 8, P.leaf.b); R(g, x + 5 + (i % 3) * 6, y + 4 + Math.floor(i / 3) * 8, 2, 4, P.leaf.l); }
}
function door(g, x, y) {
  block(g, x, y, 50, WALL_B - y + 2, P.wood);
  R(g, x + 4, y + 4, 42, WALL_B - y - 6, P.wood.b);
  block(g, x + 9, y + 10, 32, 40, P.glass); R(g, x + 13, y + 14, 10, 2, P.glass.h);
  R(g, x + 38, y + 70, 4, 4, P.brass.b);
}
// quầy lễ tân trước Suri
export function drawCounter(g) {
  block(g, 4, 180, 100, 84, P.lav); R(g, 8, 184, 92, 3, P.lav.l);
  block(g, 0, 174, 108, 10, P.cream);
  for (let x = 14; x < 96; x += 22) heartPx(g, x, 214, P.pink.b, P.pink.o);
  // lọ hoa + sổ hẹn
  block(g, 12, 160, 10, 14, P.glass); ellipse(g, 17, 156, 6, 5, P.pink.b); R(g, 15, 154, 2, 2, P.pink.h);
  block(g, 70, 166, 24, 8, P.butter); R(g, 82, 166, 1, 8, P.butter.o);
}
