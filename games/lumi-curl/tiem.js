// Vẽ tiệm tóc Lumi Curl bằng canvas 2D, pixel, nhìn ngang (khung QW × QH như Lumi Boutique).
// Trái: quầy lễ tân có Suri. Giữa: gương lớn + ghế cắt, Lina đứng cạnh. Phải: bồn gội, kệ chai lọ, cửa.
// Mượn bảng màu và hàm vẽ khối của Lumi Boutique (chỉ đọc, không sửa file bên đó).
import { R, pixText, pixWidth, P, block, shape, shade, heartPx, sparkle, ellipse, drawFloat, starPx } from "../lumi-boutique/tiem.js";
export { drawFloat, starPx };

export const QW = 480, QH = 270;
export const FLOOR = 264, WALL_B = 192;
export const SURI_X = 14, LINA_X = 112, SPOT_X = 190, DOOR_X = 420;

// decor = đồ trang trí đang đặt { wall, floor, lamp, frame, plant, curtain, rug } (danh mục ở goc.js); ups = nâng cấp đã mua (có hình trong tiệm)
export function drawRoom(g, decor = {}, ups = []) {
  wallpaper(g, decor.wall);
  block(g, -2, 0, QW + 4, 10, P.cream); R(g, 0, 10, QW, 2, "#bfe4d6");
  block(g, -2, 146, QW + 4, 6, P.cream);
  R(g, 0, 152, QW, WALL_B - 152, P.cream.s);
  for (let x = 4; x < QW; x += 40) { block(g, x, 156, 34, 32, P.cream, true); R(g, x + 3, 159, 28, 1, P.cream.h); }
  R(g, 0, WALL_B - 3, QW, 3, P.cream.d);
  floor(g, decor.floor);
  rug(g, decor.rug);
  // biển hiệu
  block(g, 168, 18, 144, 26, P.pink); R(g, 170, 20, 140, 2, P.pink.l);
  const s = "LUMI CURL", w = pixWidth(s, 3); pixText(g, s, 240 - (w >> 1) + 1, 25, P.pink.o, 3); pixText(g, s, 240 - (w >> 1), 24, "#fff6ea", 3);
  heartPx(g, 174, 26, "#fff6ea", P.pink.o); heartPx(g, 298, 26, "#fff6ea", P.pink.o);
  mirror(g, 196, 58);
  chair(g, 202, 178, ups.includes("comfyChair"));
  basin(g, 300, 150, ups.includes("showerFoam"));
  shelf(g, 290, 70);
  plant(g, 392, 150, decor.plant);
  door(g, 426, 70);
  curtain(g, 426, 70, decor.curtain);
  frame(g, decor.frame);
  lamp(g, decor.lamp);
}

// ---------- đồ trang trí (góc Nâng cấp & trang trí) ----------
function wallpaper(g, id = "wallMint") {
  const W = { wallMint: ["#e4f7f0", "#d6f1e8", "#ffc2d1"], wallPink: ["#ffeef3", "#ffe0ea", "#ffffff"], wallDots: ["#fff8ec", "#fff8ec", "#c9b6ff"], wallSky: ["#e4f2ff", "#e4f2ff", "#ffffff"] }[id] || ["#e4f7f0", "#d6f1e8", "#ffc2d1"];
  R(g, 0, 0, QW, WALL_B, W[0]);
  if (id === "wallDots") {
    for (let y = 20; y < 146; y += 14) for (let x = (y / 14) % 2 ? 2 : 9; x < QW; x += 14) { R(g, x, y, 3, 3, W[2]); R(g, x, y, 1, 1, "#ece4ff"); }
  } else if (id === "wallSky") {
    for (const [cx, cy] of [[30, 40], [120, 96], [200, 60], [330, 30], [440, 110], [270, 120], [70, 128], [400, 50]]) {
      R(g, cx, cy, 20, 5, W[2]); R(g, cx + 4, cy - 3, 9, 3, W[2]); R(g, cx + 11, cy - 5, 6, 5, W[2]); R(g, cx + 1, cy + 5, 18, 1, "#cfe2fa");
    }
  } else {
    for (let x = 0; x < QW; x += 16) R(g, x, 0, 8, WALL_B, W[1]);
    for (let y = 28; y < 140; y += 24) for (let x = (y / 24) % 2 ? 4 : 12; x < QW; x += 16) { R(g, x + 1, y, 1, 1, W[2]); R(g, x, y + 1, 3, 1, W[2]); R(g, x + 1, y + 2, 1, 1, W[2]); }
  }
}
// sàn, hàng xa nhỏ hơn hàng gần
function floor(g, id = "floorWood") {
  let y = WALL_B;
  for (let row = 0, h = 8; y < QH; row++, h += 2) {
    if (id === "floorCheck") {
      const tw = h * 2 + 4;
      for (let x = -((row * 7) % tw), k = 0; x < QW; x += tw, k++) R(g, x, y, tw, h, (k + row) % 2 ? "#ffd3de" : "#fff6ea");
      R(g, 0, y + h - 1, QW, 1, "#f6b6c6");
    } else if (id === "floorMint") {
      R(g, 0, y, QW, h, row % 2 ? "#ccf4e2" : "#bfeedc");
      const tw = h * 3;
      for (let x = (row % 2) * (tw >> 1); x < QW; x += tw) R(g, x, y, 1, h, "#ffffff");
      R(g, 0, y + h - 1, QW, 1, "#ffffff");
    } else {
      R(g, 0, y, QW, h, row % 2 ? P.honey.l : P.honey.h);
      for (let x = (row % 3) * 22; x < QW; x += 66) R(g, x, y, 1, h, P.honey.s);
      R(g, 0, y + h - 1, QW, 1, P.honey.b);
    }
    y += h;
  }
}
function rug(g, id) {
  if (id === "rugRound") {
    ellipse(g, 232, 250, 86, 13, P.pink.o); ellipse(g, 232, 250, 84, 11, "#ffffff"); ellipse(g, 232, 250, 78, 9, P.pink.b); ellipse(g, 232, 250, 60, 6, P.pink.l);
    for (let i = -3; i <= 3; i++) heartPx(g, 229 + i * 18, 247, "#ffffff", P.pink.s);
  } else if (id === "rugStripe") {
    R(g, 150, 238, 164, 24, P.lav.o);
    for (let i = 0; i < 162; i += 1) R(g, 151 + i, 239, 1, 22, Math.floor(i / 9) % 2 ? P.lav.l : "#fff6ea");
    for (let j = 240; j < 261; j += 3) { R(g, 146, j, 4, 1, "#fff6ea"); R(g, 314, j, 4, 1, "#fff6ea"); }
  }
}
function lamp(g, id) {
  if (id === "lampBulb") {
    R(g, 123, 10, 2, 26, P.steel.o);
    shape(g, 112, 34, [[8, 16], [5, 19], [3, 21], [2, 22], [1, 23], [0, 24], [0, 24]], P.butter);
    ellipse(g, 124, 43, 5, 2, "#fff6c8"); R(g, 121, 44, 6, 2, "#ffffff");
    g.globalAlpha = 0.18; ellipse(g, 124, 58, 18, 10, "#fff6c8"); g.globalAlpha = 1;
  } else if (id === "lampChand") {
    R(g, 123, 10, 2, 14, P.brass.o);
    block(g, 118, 22, 12, 8, P.brass);
    R(g, 104, 34, 40, 2, P.brass.s); R(g, 104, 36, 40, 1, P.brass.o);
    for (const x of [102, 113, 124, 135, 146]) { R(g, x - 1, 28, 2, 6, P.brass.b); block(g, x - 3, 24, 6, 5, P.brass); R(g, x - 1, 19, 2, 4, "#fff6c8"); R(g, x, 18, 1, 1, "#ffffff"); }
    R(g, 123, 30, 2, 4, P.brass.d);
    for (const [x, y] of [[108, 40], [116, 44], [124, 46], [132, 44], [140, 40]]) { R(g, x, y - 3, 1, 3, P.glass.d); R(g, x - 1, y, 3, 3, P.glass.h); R(g, x, y + 3, 1, 1, P.glass.d); }
    sparkle(g, 130, 14, "#ffffff");
  }
}
function frame(g, id) {
  if (id === "framePoster") {
    block(g, 32, 30, 50, 58, P.wood); R(g, 36, 34, 42, 50, P.blush.b);
    ellipse(g, 57, 56, 13, 15, "#8a5a3c"); ellipse(g, 57, 54, 7, 8, "#ffe1cf"); R(g, 44, 58, 6, 18, "#8a5a3c"); R(g, 64, 58, 6, 18, "#8a5a3c");
    R(g, 47, 41, 20, 5, "#8a5a3c"); heartPx(g, 66, 38, P.pink.b, P.pink.o);
    R(g, 40, 78, 34, 2, P.pink.s);
  } else if (id === "frameClock") {
    ellipse(g, 57, 56, 20, 20, P.pink.o); ellipse(g, 57, 56, 18, 18, P.pink.b); ellipse(g, 57, 56, 14, 14, "#fff6ea");
    for (const [dx, dy] of [[0, -12], [12, 0], [0, 12], [-12, 0]]) R(g, 56 + dx, 55 + dy, 2, 2, P.pink.o);
    R(g, 56, 47, 2, 9, "#5a3a4a"); R(g, 57, 55, 7, 2, "#5a3a4a"); R(g, 56, 55, 2, 2, P.pink.d);
    heartPx(g, 54, 30, P.pink.b, P.pink.o);
  } else if (id === "frameNeon") {
    R(g, 26, 40, 66, 34, "#5a3a5a"); R(g, 27, 41, 64, 32, "#3a2240");
    g.globalAlpha = 0.35; pixText(g, "SALON", 33, 47, "#ff9fb8", 2); g.globalAlpha = 1;
    pixText(g, "SALON", 32, 46, "#ffd3de", 2);
    heartPx(g, 55, 62, "#ffd3de", "#ff6f9a");
    R(g, 40, 38, 1, 3, P.steel.o); R(g, 78, 38, 1, 3, P.steel.o);
  }
}
function curtain(g, x, y, id) {
  if (id === "curtainLace") {
    R(g, x + 6, y + 28, 38, 2, P.brass.o);
    for (let i = 0; i < 32; i++) { const h = 18 + (i % 4 === 1 || i % 4 === 2 ? 2 : 0); R(g, x + 9 + i, y + 30, 1, h, i % 2 ? "#fff6ea" : "#ffffff"); }
    for (let i = 0; i < 32; i += 4) R(g, x + 10 + i, y + 50, 2, 1, "#efe0d0");
  } else if (id === "curtainPink") {
    shape(g, x - 2, y - 8, Array.from({ length: 10 }, (_, j) => [0, 54 - (j > 6 ? (j - 6) * 3 : 0)]), P.pink, false);
    for (let i = 0; i < 54; i += 9) R(g, x - 2 + i, y + 1, 1, 1, P.pink.d);
    for (const side of [0, 1]) {
      const sx = side ? x + 40 : x + 2;
      shape(g, sx, y + 2, Array.from({ length: 40 }, (_, j) => (j < 22 ? [0, 8] : j < 26 ? [side ? 2 : 0, side ? 8 : 6] : [0, 8])), P.pink);
      R(g, sx, y + 23, 8, 2, P.butter.b);
    }
    heartPx(g, x + 21, y - 6, "#fff6ea", P.pink.o);
  }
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
// ghế cắt tóc: nệm hồng, chân trụ bạc; ghế êm (nâng cấp) có nệm dày, nút bọc và gối tựa đầu
function chair(g, x, y, comfy = false) {
  if (comfy) { block(g, x + 14, y - 54, 24, 12, P.blush); R(g, x + 17, y - 51, 18, 2, "#ffffff"); }
  block(g, x + 4, y - 44, 44, 34, P.pink); R(g, x + 8, y - 40, 36, 3, P.pink.l);
  if (comfy) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) R(g, x + 13 + i * 12, y - 34 + j * 12, 2, 2, P.pink.d);
  block(g, x, y - 14, 52, 14, P.pink); R(g, x + 3, y - 12, 46, 2, P.pink.l);
  block(g, x - 4, y - 22, 8, 16, P.pink); block(g, x + 48, y - 22, 8, 16, P.pink);
  block(g, x + 22, y, 8, 22, P.steel); block(g, x + 6, y + 22, 40, 6, P.steel);
}
// bồn gội đầu sứ trắng + ghế ngả; vòi tạo bọt (nâng cấp) có bọt xà phòng trong bồn
function basin(g, x, y, foam = false) {
  block(g, x, y + 12, 26, 40, P.lav); R(g, x + 3, y + 15, 20, 3, P.lav.l);
  block(g, x + 22, y + 26, 60, 18, P.lav);
  block(g, x + 54, y + 4, 40, 26, P.cream); R(g, x + 58, y + 8, 32, 6, P.glass.l);
  block(g, x + 66, y + 30, 14, 22, P.cream);
  block(g, x + 84, y - 10, 4, 18, P.steel); R(g, x + 76, y - 12, 12, 3, P.steel.b);
  shade(g, x, y + 52, 96, 4);
  if (foam) {
    for (const [dx, dy, r] of [[62, 6, 3], [68, 3, 4], [75, 5, 3], [82, 4, 3], [71, 0, 2], [86, 1, 2]]) { ellipse(g, x + dx, y + dy, r, r, "#ffffff"); R(g, x + dx - 1, y + dy - r + 1, 1, 1, P.glass.d); }
    R(g, x + 84, y - 14, 6, 4, P.sky.b); R(g, x + 85, y - 13, 2, 1, "#ffffff");
  }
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
function plant(g, x, y, id = "plantBush") {
  if (id === "plantMonstera") {
    block(g, x - 2, y + 18, 24, 24, P.mint); R(g, x + 1, y + 21, 18, 2, P.mint.l);
    R(g, x + 9, y - 10, 2, 30, P.leaf.d); R(g, x + 4, y + 2, 2, 18, P.leaf.d); R(g, x + 15, y - 2, 2, 22, P.leaf.d);
    for (const [cx, cy, rx, ry] of [[10, -22, 10, 10], [0, -6, 9, 8], [20, -10, 9, 9], [4, 8, 7, 6], [17, 6, 7, 6]]) {
      ellipse(g, x + cx, y + cy, rx, ry, P.leaf.s); ellipse(g, x + cx - 1, y + cy - 1, rx - 2, ry - 2, P.leaf.b);
      for (let k = -ry + 3; k < ry - 2; k += 4) R(g, x + cx + (cx > 10 ? 1 : -rx + 1), y + cy + k, Math.ceil(rx / 2), 1, P.leaf.s);
      R(g, x + cx - 2, y + cy - ry + 2, 2, 2, P.leaf.l);
    }
    return;
  }
  if (id === "plantRose") {
    block(g, x, y + 22, 20, 20, P.pink); R(g, x + 3, y + 25, 14, 2, P.pink.l); heartPx(g, x + 7, y + 30, "#fff6ea", P.pink.o);
    for (let i = 0; i < 5; i++) ellipse(g, x + 2 + i * 4, y + 14 + (i % 2) * 3, 4, 4, P.leaf.b);
    for (const [dx, dy] of [[2, 4], [10, 0], [17, 5], [6, 10], [14, 11]]) { ellipse(g, x + dx, y + dy, 3, 3, P.pink.d); R(g, x + dx - 1, y + dy - 1, 2, 2, P.pink.b); R(g, x + dx, y + dy - 2, 1, 1, P.pink.h); }
    return;
  }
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
export function drawCounter(g, ups = []) {
  block(g, 4, 180, 100, 84, P.lav); R(g, 8, 184, 92, 3, P.lav.l);
  block(g, 0, 174, 108, 10, P.cream);
  for (let x = 14; x < 96; x += 22) heartPx(g, x, 214, P.pink.b, P.pink.o);
  // lọ hoa + sổ hẹn
  block(g, 12, 160, 10, 14, P.glass); ellipse(g, 17, 156, 6, 5, P.pink.b); R(g, 15, 154, 2, 2, P.pink.h);
  block(g, 70, 166, 24, 8, P.butter); R(g, 82, 166, 1, 8, P.butter.o);
  // góc trà mời khách (nâng cấp): ấm trà + hai tách
  if (ups.includes("teaCorner")) {
    const tx = 98;
    ellipse(g, tx, 167, 6, 5, P.mint.o); ellipse(g, tx, 167, 5, 4, P.mint.b); R(g, tx - 3, 164, 3, 2, P.mint.h);
    R(g, tx - 1, 161, 3, 2, P.mint.o); R(g, tx + 6, 164, 3, 2, P.mint.o); R(g, tx + 8, 162, 2, 2, P.mint.o); R(g, tx - 8, 165, 2, 4, P.mint.o);
    const cx = 86; R(g, cx - 3, 169, 7, 5, "#fff6ea"); R(g, cx - 3, 169, 7, 1, P.cream.o); R(g, cx - 4, 174, 9, 1, P.cream.o); R(g, cx + 4, 170, 2, 2, P.cream.o); R(g, cx - 2, 170, 5, 1, "#c98d5e");
    g.globalAlpha = 0.6; R(g, cx, 163, 1, 3, "#ffffff"); R(g, cx + 1, 160, 1, 3, "#ffffff"); g.globalAlpha = 1;
  }
}

