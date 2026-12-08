// Phiên 3.4b: bên trong nhà đấu giá AUCTION (Vintage Market). Cùng chất liệu với hai tiệm tờ 14 (song/tiem-3.js):
// tường sọc kem, ốp gỗ, sàn xương cá, đèn chao đồng, bảng tên đỏ rượu viền đồng.
// Trái sang phải: cửa ra phố · tranh khung vàng · hai hàng ghế nhung đỏ rượu (khách ngồi chờ) · giá vẽ đặt món của phiên
// (khăn nhung, bảng LOT) · bục gỗ có búa (người điều khiển Odette đứng sau) · rèm nhung vén + đồng hồ treo tường quả lắc + chậu cọ.
// Lớp back: tường, đồ sau người; lớp front: bục (che nửa người Odette). Món trên giá vẽ vẽ lúc chạy (drawLot).
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, glass, put } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { at, door } from "./tiem.js";
import { vShell, domeLamp, plaque } from "./tiem-3.js";
import { artOf } from "./ban-ve.js";
import { drawHallNew, drawPendulumNew } from "./nha-dau-gia-moi.js";   // bản vẽ lại tờ 43 (08/12)

export const AUW = 560;
export const AU_WALK = [24, 400];
export const AU_IN = 40;                    // mới vào: đứng cạnh cửa
export const BID_X = 300;                   // chỗ Lina đứng khi đấu (cạnh giá vẽ)
export const EASEL_X = 344, HOST_X = 432, HAZEL_X = 150;
export const SEATS = { finch: 198, plum: 246 };   // chỗ hai khách quen đứng cạnh ghế
export const AU_SPOTS = {
  aexit:    { x0: 2,   x1: 50,  y0: B - 128, go: AU_IN },
  frame:    { x0: 66,  x1: 146, y0: 28, y1: 100, go: 104 },   // rộng ra 08/12 cho tranh bản vẽ lại (64–148)
  chairs:   { x0: 140, x1: 268, y0: B - 46, go: 150 },
  easel:    { x0: 322, x1: 368, y0: B - 120, go: BID_X },
  podium:   { x0: 400, x1: 466, y0: B - 150, go: AU_WALK[1] },
  clock:    { x0: 488, x1: 528, y0: 24, y1: 120, go: AU_WALK[1] },
};
const WAL = "#7a4a30", BRASS = "#d9a441", BURG = "#8a3a4a", CREAM = "#fff3e0";

// tranh khung vàng: phong cảnh biển Port Lumi hoặc chân dung bà cụ đội mũ
function painting(g, x, y, w, h, kind) {
  const go = ramp(BRASS);
  at(g, x, y, () => put(g, w, h, (t) => {
    box(t, 0, 0, w, h, go); R(t, 2, 2, w - 4, 1, go.h);
    for (const [px, py] of [[1, 1], [w - 3, 1], [1, h - 3], [w - 3, h - 3]]) R(t, px, py, 2, 2, go.l);
    const ix = 4, iy = 4, iw = w - 8, ih = h - 8;
    if (kind === "sea") {
      R(t, ix, iy, iw, ih, "#f6d9b0"); R(t, ix, iy, iw, ih >> 2, "#f2c0a0");
      E(t, ix + iw - 9, iy + 9, 4, 4, "#ffb36b");
      R(t, ix, iy + (ih >> 1) + 2, iw, ih - (ih >> 1) - 2, "#6fa6b8"); for (let k = 0; k < iw; k += 5) P(t, ix + k, iy + (ih >> 1) + 5, "#a7d4e0");
      R(t, ix + 6, iy + (ih >> 1) - 8, 3, 10, "#fff6ea"); R(t, ix + 6, iy + (ih >> 1) - 9, 3, 1, "#e0485e");
    } else {
      R(t, ix, iy, iw, ih, "#5a4a3a"); E(t, ix + (iw >> 1), iy + ih - 2, 10, 9, "#7a3a4a");
      E(t, ix + (iw >> 1), iy + 14, 6, 7, "#f2c6a0"); E(t, ix + (iw >> 1), iy + 9, 9, 3, "#3a2a3a"); R(t, ix + (iw >> 1) - 4, iy + 4, 8, 4, "#3a2a3a");
      E(t, ix + (iw >> 1), iy + 22, 6, 2, "#fff6ea");
    }
  }, { drop: true }));
}
// ghế gỗ nệm nhung đỏ rượu nhìn nghiêng, quay về phía bục (phải)
function chair(g, x) {
  const wd = ramp(WAL), vv = ramp(BURG);
  at(g, x, B - 46, () => put(g, 26, 46, (t) => {
    R(t, 0, 0, 4, 46, wd.b); R(t, 0, 0, 1, 46, wd.l); E(t, 2, 1, 3, 2, wd.l);   // lưng ghế (bên trái)
    box(t, 1, 6, 6, 16, vv); P(t, 3, 9, vv.h);                                  // đệm lưng
    box(t, 0, 22, 26, 6, vv); R(t, 2, 22, 22, 1, vv.h);                          // đệm ngồi
    R(t, 0, 28, 26, 3, wd.b); R(t, 0, 30, 26, 1, wd.d);
    R(t, 1, 31, 3, 15, wd.b); R(t, 22, 31, 3, 15, wd.d); R(t, 3, 38, 20, 2, wd.d);
  }, { floor: [0, 26] }));
}
// giá vẽ gỗ, khăn nhung vắt, bảng LOT đồng (món đặt lên lúc chạy)
function easel(g) {
  const wd = ramp("#9a6440"), vv = ramp(BURG), br = ramp(BRASS);
  at(g, EASEL_X - 24, B - 118, () => put(g, 48, 118, (t) => {
    // ba chân
    for (let y = 0; y < 118; y++) { const k = y / 118; R(t, Math.round(22 - k * 16), y, 3, 1, wd.b); R(t, Math.round(24 + k * 16), y, 3, 1, wd.d); }
    R(t, 23, 10, 2, 108, wd.d);
    // khung tranh: nền kem cho món
    box(t, 4, 14, 40, 46, br); R(t, 7, 17, 34, 40, "#fff8ec"); R(t, 7, 17, 34, 1, "#ffffff");
    // gờ đỡ + khăn nhung rủ
    box(t, 2, 60, 44, 5, wd); for (let i = 0; i < 14; i++) R(t, 6 + Math.floor(i / 3), 65 + i, 36 - 2 * Math.floor(i / 3), 1, i % 4 ? vv.b : vv.l);
    R(t, 11, 79, 26, 2, vv.d); for (const fx of [12, 18, 24, 30, 35]) R(t, fx, 81, 1, 3, br.b);
    // bảng LOT
    box(t, 12, 2, 24, 11, br); R(t, 14, 4, 20, 7, BURG); pixText(t, "LOT", 24 - (pixWidth("LOT", 1) >> 1), 5, CREAM, 1);
  }, { floor: [6, 42] }));
}
export const LOT_BOX = { x: EASEL_X - 17, y: B - 101, w: 34, h: 40 };   // ô kem trên giá vẽ (toạ độ thế giới)
// bục gỗ có búa đấu giá; lớp trước (che chân Odette)
function podium(g) {
  const wd = ramp("#8a5636"), br = ramp(BRASS), vv = ramp(BURG);
  at(g, HOST_X - 30, B - 66, () => put(g, 60, 66, (t) => {
    box(t, 0, 0, 60, 8, wd); R(t, 2, 1, 56, 1, wd.h);                 // mặt bục
    R(t, 4, 8, 52, 54, wd.b); R(t, 4, 8, 2, 54, wd.l); R(t, 54, 8, 2, 54, wd.d);
    inset(t, 10, 14, 40, 40, wd);
    box(t, 12, 24, 36, 14, br); R(t, 14, 26, 32, 10, vv.b);           // biển AUCTION
    pixText(t, "AUCTION", 30 - (pixWidth("AUCTION", 1) >> 1), 28, CREAM, 1);
    box(t, 0, 60, 60, 6, wd);
    // búa gỗ + đế tròn
    E(t, 46, -1, 6, 2, wd.d); R(t, 36, -6, 12, 5, wd.l); R(t, 36, -6, 12, 1, wd.h); R(t, 47, -5, 8, 2, wd.d);
  }, { floor: [0, 60] }));
}
// rèm nhung vén hai bên + dây đồng
function drape(g, x, w) {
  const vv = ramp(BURG), br = ramp(BRASS);
  R(g, x - 2, 12, w + 4, 4, br.b); R(g, x - 2, 12, w + 4, 1, br.h);
  for (const side of [0, 1]) for (let y = 16; y < 160; y++) {
    const tie = 92, wv = y < tie ? 18 - Math.round((y - 16) / (tie - 16) * 10) : 8 + Math.round((y - tie) / (160 - tie) * 10), xx = side ? x + w - wv : x;
    R(g, xx, y, wv, 1, vv.b); for (let s = 3; s < wv; s += 5) P(g, side ? xx + wv - 1 - s : xx + s, y, vv.d); P(g, side ? xx : xx + wv - 1, y, side ? vv.l : vv.dd);
  }
  for (const bx of [x + 4, x + w - 12]) { R(g, bx, 90, 8, 4, br.b); P(g, bx + 1, 90, br.h); }
}
// đồng hồ treo tường có quả lắc (như đồng hồ Vintage của Clair dặn)
function wallClock(g, x) {
  const wd = ramp(WAL), br = ramp(BRASS);
  at(g, x - 16, 26, () => put(g, 32, 92, (t) => {
    E(t, 16, 6, 12, 6, wd.b); box(t, 4, 6, 24, 82, wd); R(t, 6, 8, 2, 78, wd.l);
    E(t, 16, 22, 10, 10, br.d); E(t, 16, 22, 9, 9, "#fff6ea");
    for (let i = 0; i < 12; i++) P(t, 16 + Math.round(Math.cos(i / 6 * Math.PI) * 7), 22 + Math.round(Math.sin(i / 6 * Math.PI) * 7), "#5a3a2a");
    R(t, 16, 16, 1, 6, "#3a2a2a"); R(t, 16, 22, 5, 1, "#3a2a2a");
    glass(t, 9, 38, 14, 44, "#e8dcc8");
  }, { drop: true }));
}
// quả lắc đung đưa (vẽ lúc chạy)
export function drawPendulum(g, cam, now, ver = artOf("auction")) {
  if (ver === "new") return drawPendulumNew(g, cam, now);
  const x = 508 - cam, a = Math.sin(now / 520) * 0.35, L = 28, px = x + Math.round(Math.sin(a) * L), py = 66 + Math.round(Math.cos(a) * L);
  for (let i = 0; i < L; i += 2) P(g, x + Math.round(Math.sin(a) * i), 66 + Math.round(Math.cos(a) * i), "#b07a30");
  g.fillStyle = "#d9a441"; g.beginPath(); g.arc(px, py, 4, 0, 7); g.fill(); g.fillStyle = "#fff1a8"; g.fillRect(px - 2, py - 2, 2, 2);
}
function palm(g, x) {
  at(g, x - 16, B - 62, () => put(g, 32, 62, (t) => {
    const lf = ramp("#5c9f6a"), pt = ramp("#c4704a");
    for (const [dx, dy, rx, ry] of [[-8, 14, 6, 12], [8, 12, 6, 13], [0, 6, 5, 12], [-12, 24, 6, 6], [12, 23, 6, 6], [-4, 18, 4, 8], [5, 20, 4, 8]]) { E(t, 16 + dx, dy + 4, rx, ry, lf.b); E(t, 15 + dx, dy + 2, rx - 2, ry - 4, lf.l); }
    for (const [dx, dy] of [[-8, 8], [8, 6], [0, 2]]) R(t, 16 + dx, dy + 6, 1, 10, lf.d);
    box(t, 7, 42, 18, 20, pt); R(t, 6, 41, 20, 3, pt.l); R(t, 6, 44, 20, 1, pt.d);
  }, { floor: [6, 26] }));
}

export function drawHall(ver = artOf("auction")) {
  if (ver === "new") return drawHallNew();
  const back = document.createElement("canvas"); back.width = AUW; back.height = RH;
  const g = back.getContext("2d");
  vShell(g, AUW, "#f3e4d0", "#e8d4bc", BURG);
  at(g, 2, B - 128, () => door(g, 0, WAL));
  for (const x of [150, 300, 470]) domeLamp(g, x);
  plaque(g, 280, 18, "AUCTION", BURG);
  painting(g, 72, 38, 44, 34, "sea");
  painting(g, 214, 50, 30, 38, "lady");
  drape(g, 474, 70);
  wallClock(g, 508);
  for (const x of [136, 186, 236]) chair(g, x);
  easel(g);
  palm(g, 538);
  const front = document.createElement("canvas"); front.width = AUW; front.height = RH;
  podium(front.getContext("2d"));
  // hàng ghế trước (che chân khách ngồi chờ)
  for (const x of [160, 210]) chair(front.getContext("2d"), x);
  return { back, front };
}

// món của phiên trên giá vẽ: ảnh icon món thu nhỏ vào ô kem
const iconCache = new Map();
export function drawLot(g, cam, code, sold) {
  let im = iconCache.get(code);
  if (!im) { im = new Image(); im.src = "icon/hinh/" + code + ".png"; iconCache.set(code, im); }
  const b = LOT_BOX, x = b.x - cam, y = b.y;
  if (im.complete && im.naturalWidth) {
    g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(im, x + 1, y + 4, b.w - 2, b.w - 2); g.restore();
  }
  if (sold) {   // dấu SOLD đỏ ngang giữa khung (không xoay để chữ pixel còn nét)
    const w = pixWidth("SOLD", 2) + 10, sx = Math.round(x + b.w / 2 - w / 2), sy = Math.round(y + b.h / 2 - 7);
    g.fillStyle = "#8a2030"; g.fillRect(sx - 1, sy - 1, w + 2, 16); g.fillStyle = "#e0485e"; g.fillRect(sx, sy, w, 14);
    pixText(g, "SOLD", sx + 5, sy + 2, "#fff6ea", 2);
  }
}
// bảng số giơ lên trên tay (người vừa trả giá): cán gỗ + mặt tròn kem có số
export function drawPaddle(g, x, y, n, col = "#8a3a4a") {
  g.fillStyle = "#8a5636"; g.fillRect(x - 1, y + 8, 2, 14);
  g.fillStyle = "#5a3a2a"; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill();
  g.fillStyle = "#fff6ea"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill();
  const s = String(n), w = pixWidth(s, 1); pixText(g, s, x - (w >> 1), y - 2, col, 1);
}
