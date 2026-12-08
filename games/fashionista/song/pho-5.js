// Đợt 3 phiên 3.6a: phố Glass Office (mở ở cấp 4). Phố công sở kính nhìn ngang, đi tới bằng bản đồ.
// Trái sang phải (theo prompt tờ 16): biển MAP kim loại · cổng GLASS OFFICE + đèn đường mảnh · toà LUMI SPARKLE (tiệm giày của Juno,
// trước là điểm riêng trên bản đồ) · bồn cây vuông + ghế dài · THE TAILORED (quần áo công sở, tầng trệt toà kính)
// · quầy cà phê dù xanh · sảnh toà Lumi Tower + tủ gửi đồ (3.6b: hộp quà nhãn hàng) · đài phun nước nơ ruy băng · trạm xe buýt.
// Vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md; có ảnh ChatGPT tờ 16 thì vẽ lại (giữ vùng chạm).
// Toạ độ như phố Boho: rộng GOW, cao RH, chân Lina ở B. Trời, mây dùng chung drawStreetSky (toà kính che biển xa).
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { snowCap, pixText, pixWidth } from "./pho.js";
import { R, P, E, ramp, box, inset, ball, glass, put } from "./ve.js";
import { artOf } from "./ban-ve.js";
import { drawGlassNew, lampsNew } from "./pho-5-moi.js";

export const GOW = 1500;
export const GO_WALK = [24, GOW - 24];
export const GO_IN = 76;                             // đi bản đồ sang thì đứng ở đây (ngay sau biển MAP)
export const SPARKLE_DOOR = 494, TAILOR_DOOR = 958;
export const GO_SPOTS = {
  gmap:      { x0: 0,    x1: 46,   y0: 100, go: 40 },      // biển MAP: mở bản đồ
  shoeshop:  { x0: 300,  x1: 548,  y0: 0,   go: SPARKLE_DOOR },   // LUMI SPARKLE (vào tiệm giày cũ)
  gbench:    { x0: 562,  x1: 690,  y0: 100, go: 626 },     // ghế dài giữa hai bồn cây (Audrey ăn trưa)
  gclothes:  { x0: 700,  x1: 1012, y0: 0,   go: TAILOR_DOOR },    // THE TAILORED
  kiosk:     { x0: 1024, x1: 1126, y0: 40,  go: 1074 },    // quầy cà phê (Audrey buổi sáng)
  locker:    { x0: 1248, x1: 1302, y0: 88,  go: 1214 },    // tủ gửi đồ (3.6b: hộp quà nhãn hàng); đứng trước "lobby" để chạm trúng tủ trước
  lobby:     { x0: 1136, x1: 1306, y0: 0,   go: 1220 },    // sảnh Lumi Tower + tủ gửi đồ
  gfountain: { x0: 1316, x1: 1404, y0: 90,  go: 1360 },    // đài phun nước (Audrey buổi tối)
  busstop:   { x0: 1412, x1: 1496, y0: 40,  go: 1452 },
};
export const KIOSK_X = 1100, BENCH_X = 650, FOUNTAIN_X = 1392;   // chỗ Audrey đứng

const WHITE = "#fdfdff", CREAM = "#fff6ea", SKY = "#bfe8ff", GLASS = "#8fc6e8", LAV = "#c9b6ff", GREY = "#c8c8d8", NAVY = "#4a5a8a",
  SILVER = "#d8dcea", PINK = "#ffc2d1", GOLD = "#ffd86b", PLUM = "#5a3a4a", LILAC = "#e3d2ff", PURPLE = "#9a6ad8", HEDGE = "#6fae7a";

// ---------- toà kính phía sau: lưới ô kính, vệt phản chiếu xanh trời / oải hương ----------
function tower(g, x, w, top, tint, season) {
  const r = ramp(tint), fr = ramp(SILVER);
  R(g, x - 1, top - 1, w + 2, 162 - top, fr.o); R(g, x, top, w, 161 - top, r.b);
  for (let y = top + 4; y < 160; y += 10) R(g, x, y, w, 1, fr.d);
  for (let xx = x + 8; xx < x + w; xx += 12) R(g, xx, top, 1, 160 - top, fr.d);
  // phản chiếu: vài dải chéo sáng, nửa trên ngả oải hương
  for (let i = 0; i < w; i += 23) for (let k = 0; k < 18; k++) { const yy = top + 8 + k * 3 + (i % 11); if (yy < 158) R(g, x + i + k, yy, 2, 2, k < 9 ? r.h : r.l); }
  R(g, x, top, w, 3, fr.b); R(g, x, top, w, 1, fr.h);
  if (season === "winter") R(g, x, top - 3, w, 3, "#ffffff");
}
function skyline(g, season) {
  for (const [x, w, top, c] of [[0, 120, 30, SKY], [108, 90, 8, LAV], [250, 140, 22, GLASS], [560, 140, 40, LAV], [660, 380, 0, SKY],
    [1040, 110, 26, LAV], [1130, 190, 4, GLASS], [1330, 90, 36, SKY], [1410, 90, 18, LAV]]) tower(g, x, w, top, c, season);
}

// ---------- vỉa hè lát đá xám nhạt + mép + đường nhựa ----------
function pavement(g, winter) {
  const tl = ramp("#e6e6ef");
  R(g, 0, 160, GOW, 30, tl.b);
  for (const [y0, off] of [[160, 0], [175, 16]]) for (let x = -off; x < GOW; x += 32) {
    R(g, x, y0, 32, 1, tl.h); R(g, x, y0, 1, 15, tl.l); R(g, x + 31, y0, 1, 15, tl.d); R(g, x, y0 + 14, 32, 1, tl.d);
    if ((x + y0) % 7 === 0) R(g, x + 9, y0 + 7, 4, 1, tl.d);
  }
  R(g, 0, 160, GOW, 2, "rgba(80,80,130,.16)");
  const cb = ramp(WHITE); R(g, 0, 189, GOW, 4, cb.b); R(g, 0, 189, GOW, 1, cb.h); R(g, 0, 192, GOW, 1, cb.dd);
  const rd = ramp("#868aa2"); R(g, 0, 193, GOW, RH - 193, rd.b); R(g, 0, 193, GOW, 1, rd.dd);
  for (let x = 10; x < GOW; x += 40) { R(g, x, 197, 18, 2, "#f6f6fb"); R(g, x, 199, 18, 1, rd.d); }
  if (winter) for (let x = 0; x < GOW; x += 9) { R(g, x, 187, 7 + (x % 4), 2, "#ffffff"); R(g, x + 2, 186, 3, 1, "#ffffff"); }
}

// ---------- biển MAP: cột kim loại mảnh, bảng mũi tên trắng chữ xanh ----------
function metalSign(g, x, text) {
  const w = pixWidth(text, 2) + 16, bx = x - 12, y = 126, m = ramp(SILVER);
  box(g, x - 2, y - 6, 4, B - y + 6, m); box(g, x - 6, B - 3, 13, 3, ramp(GREY));
  at(g, bx - 10, y, () => put(g, w + 22, 20, (t) => {
    const s = ramp(WHITE);
    t.fillStyle = s.b; t.beginPath(); t.moveTo(0, 10); t.lineTo(10, 0); t.lineTo(w + 10, 0); t.lineTo(w + 10, 20); t.lineTo(10, 20); t.fill();
    R(t, 10, 0, w, 1, s.h); R(t, 10, 17, w, 3, SKY);
    pixText(t, text, 16, 5, NAVY, 2);
  }, { M: 2 }));
}
function at(g, x, y, fn) { g.save(); g.translate(x, y); fn(); g.restore(); }

// ---------- cổng GLASS OFFICE: khung trắng thanh mảnh, bảng xanh trời; đèn đường hiện đại ----------
function gate(g, season) {
  const wt = ramp(WHITE);
  for (const px of [64, 236]) { box(g, px, 26, 10, B - 26, wt); R(g, px + 3, 40, 2, B - 60, wt.h); box(g, px - 3, B - 6, 16, 6, ramp(GREY)); }
  box(g, 60, 22, 190, 10, wt);
  const s = "GLASS OFFICE", sw = pixWidth(s, 2), bw = sw + 24, bx = Math.round(155 - bw / 2);
  at(g, bx, 34, () => put(g, bw, 22, (t) => { box(t, 0, 0, bw, 22, ramp(SKY)); R(t, 3, 3, bw - 6, 1, ramp(SKY).h); pixText(t, s, 12, 7, NAVY, 2); }, { M: 2, drop: true }));
  for (const x of [bx + 6, bx + bw - 8]) R(g, x, 31, 2, 4, wt.d);
  if (season === "winter") snowCap(g, 60, 22, 190);
  // hai chậu cây cắt tỉa hình cầu hai bên chân cổng
  for (const px of [88, 206]) { box(g, px, 160, 18, 14, ramp(WHITE)); R(g, px + 8, 140, 2, 20, "#7a5a4a"); ball(g, px + 9, 138, 10, 10, ramp(season === "winter" ? "#8fae9a" : HEDGE)); if (season === "winter") R(g, px + 2, 129, 14, 2, "#ffffff"); }
}
function modernLamp(g, x, winter) {
  const m = ramp(SILVER);
  box(g, x - 2, 44, 4, B - 44, m); box(g, x - 5, B - 4, 11, 4, ramp(GREY));
  box(g, x - 2, 40, 20, 4, m); box(g, x + 10, 44, 12, 4, ramp(WHITE)); R(g, x + 11, 48, 10, 1, "#fff1a8");
  if (winter) R(g, x - 2, 38, 20, 2, "#ffffff");
}

// ---------- LUMI SPARKLE: mặt tiền tím nhạt, bảng tím hai sao vàng, cửa sổ bậc giày, cửa tím ----------
function star(g, cx, cy, c) { const r = ramp(c); R(g, cx - 1, cy - 4, 3, 9, r.b); R(g, cx - 4, cy - 1, 9, 3, r.b); R(g, cx - 2, cy - 2, 5, 5, r.b); P(g, cx - 1, cy - 1, r.h); }
function sparkle(g, season) {
  const winter = season === "winter", lf = ramp(LILAC), pu = ramp(PURPLE), wt = ramp(WHITE);
  box(g, 304, 46, 240, 114, lf);
  for (let y = 54; y < 160; y += 8) R(g, 306, y, 236, 1, lf.d);
  // mái phẳng viền trắng, bảng tên tím hai sao vàng
  box(g, 298, 38, 252, 10, wt); if (winter) snowCap(g, 298, 38, 252);
  const s = "LUMI SPARKLE", sw = pixWidth(s, 2), w = sw + 44, x = Math.round(424 - w / 2);
  at(g, x, 54, () => put(g, w, 22, (t) => { box(t, 0, 0, w, 22, pu); R(t, 3, 3, w - 6, 1, pu.l); pixText(t, s, 22, 7, CREAM, 2); star(t, 10, 11, GOLD); star(t, w - 11, 11, GOLD); }, { M: 2, drop: true }));
  // mái hiên sọc tím–trắng
  for (let i = 0; i < 150; i += 12) { R(g, 312 + i, 86, 6, 10, pu.l); R(g, 318 + i, 86, 6, 10, wt.b); E(g, 315 + i, 96, 3, 2, pu.l); E(g, 321 + i, 96, 3, 2, wt.d); }
  R(g, 310, 84, 154, 2, pu.d);
  // cửa sổ trưng bày: bậc thang trắng, giày các màu
  R(g, 312, 102, 150, 54, pu.o); R(g, 314, 104, 146, 50, wt.b); glass(g, 316, 106, 142, 46, "#e9f4ff");
  for (const [sx, sy, sw2] of [[322, 140, 130], [338, 128, 98], [356, 116, 62]]) box(g, sx, sy, sw2, 6, wt);
  const shoe = (x2, y2, c, heel) => { const r = ramp(c); R(g, x2, y2 - 4, 12, 4, r.b); R(g, x2, y2 - 4, 12, 1, r.l); R(g, x2 + 9, y2 - 7, 4, 4, r.b); if (heel) R(g, x2, y2, 2, 3, r.d); R(g, x2, y2 - 1, 13, 1, r.d); };
  [[328, 140, PINK, 1], [350, 140, SKY, 0], [372, 140, GOLD, 1], [396, 140, LAV, 0], [420, 140, "#9fdcc0", 1], [344, 128, PURPLE, 1], [370, 128, CREAM, 0], [394, 128, "#ff9fb8", 0], [416, 128, NAVY, 1], [364, 116, "#f08a7a", 1], [388, 116, WHITE, 0]].forEach(([a, b, c, h]) => shoe(a, b, c, h));
  // cửa tím, nửa trên kính, tay nắm vàng
  R(g, SPARKLE_DOOR - 23, 92, 46, 68, wt.b); box(g, SPARKLE_DOOR - 20, 96, 40, 64, pu);
  glass(g, SPARKLE_DOOR - 15, 101, 30, 26, "#e9f4ff");
  for (let y = 132; y < 156; y += 6) R(g, SPARKLE_DOOR - 16, y, 32, 1, pu.d);
  R(g, SPARKLE_DOOR + 12, 134, 3, 5, GOLD);
  star(g, SPARKLE_DOOR, 86, GOLD);
  // chậu hoa hai bên cửa
  for (const px of [470, 522]) { box(g, px, 148, 14, 12, ramp(WHITE)); ball(g, px + 7, 146, 8, 5, ramp(winter ? "#8fae9a" : HEDGE), false); if (!winter) { P(g, px + 4, 143, PINK); P(g, px + 9, 142, LAV); } }
  R(g, 302, 158, 244, 2, lf.dd);
}

// ---------- bồn cây vuông + ghế dài hiện đại (556–694) ----------
function planters(g, season) {
  const winter = season === "winter", wt = ramp(WHITE), hd = ramp(winter ? "#8fae9a" : HEDGE);
  for (const px of [558, 664]) { box(g, px, 140, 28, 22, wt); R(g, px + 2, 144, 24, 1, wt.d); box(g, px + 2, 124, 24, 18, hd); for (let i = 0; i < 5; i++) P(g, px + 5 + i * 4, 128 + (i % 2) * 6, hd.l); if (winter) R(g, px + 2, 122, 24, 3, "#ffffff"); }
  // ghế: mặt gỗ sồi, chân kim loại
  const oak = ramp("#e0c49a"), m = ramp(SILVER);
  box(g, 594, 150, 64, 6, oak); box(g, 594, 132, 64, 5, oak); R(g, 594, 142, 64, 4, oak.d);
  for (const lx of [598, 650]) { box(g, lx, 137, 3, 13, m); box(g, lx, 156, 3, 6, m); }
  if (winter) R(g, 594, 148, 64, 2, "#ffffff");
}

// ---------- THE TAILORED: tầng trệt toà kính, bảng navy chữ kem, mái hiên kem, ma-nơ-canh, cửa xoay kính (700–1014) ----------
function dressForm(g, mx, top, skirt, trousers) {
  const t = ramp(top), b = ramp(skirt), sk = ramp("#efe0cc");
  R(g, mx - 1, 138, 3, 10, "#8a8aa0"); R(g, mx - 7, 147, 15, 3, "#8a8aa0");
  R(g, mx - 2, 102, 5, 3, sk.d); E(g, mx, 100, 3, 2, sk.b);
  box(g, mx - 9, 105, 19, 16, t); R(g, mx, 106, 1, 15, t.d); R(g, mx - 4, 106, 2, 6, t.l); R(g, mx + 3, 106, 2, 6, t.l);   // áo blazer ve áo
  if (trousers) { box(g, mx - 8, 121, 7, 24, b); box(g, mx + 1, 121, 7, 24, b); }
  else { box(g, mx - 7, 121, 15, 18, b); R(g, mx, 132, 1, 7, b.d); }
}
function tailored(g, season) {
  const winter = season === "winter", cr = ramp(CREAM), nv = ramp(NAVY), wt = ramp(WHITE), m = ramp(SILVER);
  // khung tầng trệt: cột kim loại bạc, dải trắng trên
  box(g, 700, 44, 314, 116, ramp("#eef0f8"));
  box(g, 696, 38, 322, 10, wt); if (winter) snowCap(g, 696, 38, 322);
  for (const px of [700, 1006]) box(g, px, 48, 8, 112, m);
  // bảng tên navy chữ kem
  const s = "CRISP & CO.", sw = pixWidth(s, 2), w = sw + 28, x = Math.round(856 - w / 2);
  at(g, x, 52, () => put(g, w, 22, (t) => { box(t, 0, 0, w, 22, nv); R(t, 3, 3, w - 6, 1, nv.l); R(t, 3, 18, w - 6, 1, cr.d); pixText(t, s, 14, 7, CREAM, 2); }, { M: 2, drop: true }));
  // mái hiên kem phẳng, mép vỏ sò
  R(g, 712, 82, 214, 8, cr.b); R(g, 712, 82, 214, 1, cr.h); for (let i = 0; i < 214; i += 10) E(g, 717 + i, 90, 5, 3, cr.d);
  R(g, 710, 80, 218, 2, nv.b);
  if (winter) snowCap(g, 712, 82, 214);
  // cửa kính lớn, hai ma-nơ-canh: blazer oải hương + chân váy bút chì; sơ mi kem + quần ống rộng
  R(g, 712, 98, 210, 58, m.o); R(g, 714, 100, 206, 54, m.b); glass(g, 716, 102, 202, 50, "#e9f4ff");
  dressForm(g, 770, LAV, NAVY, false); dressForm(g, 830, CREAM, "#c8c8d8", true);
  // giá nhỏ: túi xách + khăn gấp
  box(g, 868, 136, 40, 12, wt); box(g, 874, 124, 14, 12, ramp(PINK)); R(g, 877, 120, 8, 1, ramp(PINK).d); R(g, 876, 121, 1, 3, ramp(PINK).d); R(g, 885, 121, 1, 3, ramp(PINK).d);
  box(g, 892, 128, 12, 8, ramp(SKY));
  for (let i = 0; i < 3; i++) R(g, 910 - i * 4, 106 + i * 9, 2, 8, "rgba(255,255,255,.5)");
  R(g, 712, 154, 210, 4, wt.b); R(g, 712, 154, 210, 1, wt.h);
  // cửa xoay kính: khung bạc tròn trên, ba cánh kính
  const dx = TAILOR_DOOR;
  R(g, dx - 30, 88, 60, 72, m.o); box(g, dx - 28, 90, 56, 70, m); E(g, dx, 92, 28, 6, m.l);
  for (const [ox, wd] of [[-25, 16], [-8, 16], [9, 16]]) glass(g, dx + ox, 98, wd, 60, "#d8eefc");
  R(g, dx - 9, 98, 1, 60, m.d); R(g, dx + 8, 98, 1, 60, m.d);
  R(g, dx - 26, 126, 52, 2, m.b);
  pixText(g, "IN", dx - 4, 112, NAVY, 1);
  R(g, 704, 158, 306, 2, ramp("#eef0f8").dd);
}

// ---------- quầy cà phê dù xanh (1024–1126) ----------
function kiosk(g, season) {
  const winter = season === "winter", sk = ramp(SKY), wt = ramp(WHITE), oak = ramp("#e0c49a");
  // dù tròn sọc xanh trắng
  R(g, 1074, 46, 2, 110, ramp(SILVER).d);
  for (let i = 0; i < 18; i++) { const hw = 6 + i * 3; R(g, 1075 - hw, 34 + i, hw * 2, 1, sk.b); }
  for (let k = -3; k <= 3; k += 2) for (let i = 0; i < 18; i++) { const x = 1075 + Math.round(k * (6 + i * 3) / 3); R(g, x - 2, 34 + i, 5, 1, wt.b); }
  for (let x = 1023; x < 1128; x += 8) E(g, x + 4, 52, 4, 3, sk.d);
  R(g, 1022, 51, 106, 1, sk.o);
  if (winter) R(g, 1046, 30, 58, 3, "#ffffff");
  // xe quầy: gỗ sồi, mặt trắng, máy pha + ly, bảng menu nhỏ
  box(g, 1034, 120, 82, 40, oak); for (let x = 1040; x < 1110; x += 12) R(g, x, 124, 1, 32, oak.d);
  box(g, 1030, 114, 90, 7, wt);
  box(g, 1042, 96, 20, 18, ramp(SILVER)); R(g, 1046, 100, 12, 4, NAVY); R(g, 1050, 108, 2, 5, PLUM);
  for (const [cx, c] of [[1072, CREAM], [1082, PINK], [1092, SKY]]) { box(g, cx, 106, 7, 8, ramp(c)); R(g, cx + 1, 105, 5, 1, "#8a6a5a"); }
  at(g, 1100, 92, () => put(g, 18, 16, (t) => { box(t, 0, 0, 18, 16, ramp(NAVY)); for (let i = 0; i < 3; i++) R(t, 3, 4 + i * 4, 8 + (i % 2) * 4, 1, CREAM); }, { M: 2 }));
  for (const wx of [1040, 1108]) { E(g, wx, 161, 5, 5, ramp(GREY).d); E(g, wx, 161, 2, 2, ramp(SILVER).b); }
}

// ---------- sảnh Lumi Tower: cửa kính lùa, tủ gửi đồ, hộp quà chờ trên bậc (1136–1306) ----------
export const LOCKER = [1250, 98];   // góc trên trái tủ gửi đồ (3.6b vẽ hộp quà ở đây)
function lobby(g, season) {
  const winter = season === "winter", m = ramp(SILVER), wt = ramp(WHITE), nv = ramp(NAVY);
  box(g, 1136, 40, 170, 120, ramp("#eef0f8"));
  box(g, 1130, 34, 182, 10, wt); if (winter) snowCap(g, 1130, 34, 182);
  // tên toà
  const s = "GLASSWAY", sw = pixWidth(s, 1) * 2;
  pixText(g, s, Math.round(1196 - sw / 2), 52, NAVY, 2);
  R(g, 1144, 66, 104, 1, m.d);
  // mái che kính + cửa kính lùa
  R(g, 1140, 74, 116, 4, m.b); R(g, 1140, 78, 116, 1, m.dd);
  R(g, 1150, 84, 94, 76, m.o); box(g, 1152, 86, 90, 74, m);
  glass(g, 1155, 89, 41, 70, "#d8eefc"); glass(g, 1198, 89, 41, 70, "#d8eefc");
  R(g, 1196, 89, 2, 70, m.d); R(g, 1190, 120, 3, 10, m.dd); R(g, 1201, 120, 3, 10, m.dd);
  // thảm trước cửa + bậc
  box(g, 1146, 158, 102, 4, ramp(GREY));
  // tủ gửi đồ: 3 × 4 ô bạc, số nhỏ, đèn xanh
  const [lx, ly] = LOCKER;
  box(g, lx, ly, 50, 62, ramp(GREY));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { inset(g, lx + 3 + c * 15, ly + 3 + r * 14, 14, 13, m); P(g, lx + 13 + c * 15, ly + 9 + r * 14, m.dd); }
  R(g, lx + 18, ly - 6, 14, 5, nv.b); P(g, lx + 30, ly - 4, "#7af0b0");
  R(g, 1140, 158, 168, 2, ramp("#eef0f8").dd);
}

// ---------- đài phun nước tròn + tượng vòng ruy băng (1316–1404) ----------
function fountain(g, season) {
  const winter = season === "winter", wt = ramp(WHITE), wa = ramp(winter ? "#dcecf6" : "#9fd8f0");
  box(g, 1318, 146, 84, 16, wt); R(g, 1322, 146, 76, 3, wa.b); R(g, 1322, 146, 76, 1, wa.h);
  box(g, 1356, 132, 8, 14, wt);
  // tượng vòng ruy băng hồng
  const rb = ramp(PINK);
  for (let a = 0; a < 6.28; a += 0.12) { const x = Math.round(1360 + Math.sin(a) * 12 + Math.sin(a * 2) * 3), y = Math.round(112 + Math.cos(a) * 16); R(g, x - 1, y, 3, 2, a < 3.1 ? rb.l : rb.b); }
  R(g, 1352, 128, 4, 6, rb.d); R(g, 1364, 128, 4, 6, rb.d);
  if (!winter) for (const [x, h] of [[1336, 10], [1384, 10]]) { R(g, x, 146 - h, 1, h, wa.l); P(g, x - 1, 146 - h, wa.h); P(g, x + 1, 146 - h, wa.h); }
  if (winter) R(g, 1318, 144, 84, 2, "#ffffff");
}

// ---------- trạm xe buýt: mái kính, ghế, áp phích thời trang (1412–1496) ----------
function busStop(g, season) {
  const winter = season === "winter", m = ramp(SILVER);
  box(g, 1414, 64, 80, 6, m); if (winter) R(g, 1414, 62, 80, 2, "#ffffff");
  for (const px of [1416, 1488]) box(g, px, 70, 4, 92, m);
  glass(g, 1422, 74, 30, 70, "#e9f4ff");
  // áp phích: Lina-style dáng người đơn giản trên nền hồng
  box(g, 1456, 76, 30, 50, ramp(PINK)); R(g, 1459, 79, 24, 44, CREAM);
  E(g, 1471, 88, 4, 4, "#f3d2b8"); R(g, 1467, 84, 9, 3, PLUM); box(g, 1466, 93, 11, 14, ramp(LAV)); R(g, 1467, 107, 3, 12, NAVY); R(g, 1473, 107, 3, 12, NAVY);
  pixText(g, "NEW", 1462, 80, PURPLE, 1);
  box(g, 1428, 146, 56, 4, ramp("#e0c49a")); R(g, 1432, 150, 2, 10, m.d); R(g, 1478, 150, 2, 10, m.d);
  // biển trạm
  box(g, 1498, 60, 2, 100, m); ball(g, 1499, 58, 6, 6, ramp(SKY)); pixText(g, "B", 1497, 55, NAVY, 1);
}

// ver: "new" = bản vẽ lại 07/12 theo tờ 16 (song/pho-5-moi.js), "old" = bản cũ bên dưới (giữ nguyên, chọn ở Menu > Hình cảnh)
export function drawGlass(season = "spring", ver = artOf("goffice")) {
  if (ver === "new") return drawGlassNew(season);
  const c = document.createElement("canvas"); c.width = GOW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  skyline(g, season);
  pavement(g, winter);
  metalSign(g, 22, "MAP");
  gate(g, season);
  modernLamp(g, 276, winter);
  sparkle(g, season);
  planters(g, season);
  tailored(g, season);
  kiosk(g, season);
  lobby(g, season);
  fountain(g, season);
  busStop(g, season);
  modernLamp(g, 1308, winter);
  return c;
}

// ánh sáng ban đêm: toà kính sáng lấm tấm, cửa sổ tiệm sáng khi mở, đèn đường
const LIT = [[316, 106, 142, 46], [716, 102, 202, 50], [1155, 89, 84, 70]];
const LAMPS = [276, 1308];
const OFFICE = []; for (let i = 0; i < 70; i++) OFFICE.push([(i * 131) % GOW, 10 + ((i * 47) % 30) * 4]);
export function drawGlassLight(g, cam, vw, min, season, open, ver = artOf("goffice")) {
  const d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return;
  g.fillStyle = `rgba(22,26,66,${d * 0.9})`; g.fillRect(0, 0, vw, RH);
  if (d < 0.2) return;
  const k = Math.min(1, (d - 0.2) * 3);
  g.fillStyle = `rgba(255,236,170,${0.7 * k})`;
  for (const [x, y] of OFFICE) { const lx = x - cam; if (lx > -12 && lx < vw) g.fillRect(lx, y, 7, 3); }
  if (ver === "new") { lampsNew(g, cam, vw, k); if (open) for (const [x, y, w, h] of LIT) { g.fillStyle = `rgba(255,224,150,${0.55 * k})`; g.fillRect(x - cam, y, w, h); } return; }
  g.save(); g.globalCompositeOperation = "lighter";
  for (const x of LAMPS) {
    const lx = x + 16 - cam; if (lx < -90 || lx > vw + 90) continue;
    const gr = g.createRadialGradient(lx, 50, 2, lx, 50, 90);
    gr.addColorStop(0, `rgba(255,240,190,${0.45 * k})`); gr.addColorStop(1, "rgba(255,240,190,0)");
    g.fillStyle = gr; g.fillRect(lx - 90, -40, 180, 180);
  }
  g.restore();
  if (open) for (const [x, y, w, h] of LIT) { g.fillStyle = `rgba(255,224,150,${0.55 * k})`; g.fillRect(x - cam, y, w, h); }
  for (const x of LAMPS) { g.fillStyle = `rgba(255,241,168,${k})`; g.fillRect(x + 11 - cam, 48, 10, 2); }
}

// ---------- cô Ivy, chủ Crisp & Co. (Chapter 4: thợ cắt vest 40 năm, tóc bạc, cùng dáng cảnh mở đầu tờ 55) ----------
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
export const IVY_LOOK = { ...BLANK, skin: "#f3d2b8", eye: "#4a5a8a", hair: { id: "lowBunMed", color: "#c8c8d8" },
  top: { id: "blazer", colors: ["#3f4f7f"] }, skirt: { id: "pencil", colors: ["#3f4f7f"] }, shoes: { id: "pumps" }, earrings: { id: "pearlStud" }, glasses: { id: "halfRim" } };
export const TAILOR_KEEPER = IVY_LOOK;

// phòng CRISP & CO. (id cũ "gclothes", trước tên The Tailored): dùng lại phòng Lumi Boutique (giữ vùng chạm BT_SPOTS), đổi màu công sở; có ảnh tờ 16 thì vẽ riêng như tờ 14
export const TAILOR_THEME = { wall: "#e6f4ff", stripe: "#fdfdff", trim: NAVY, wains: "#dcdce8", door: GLASS, sign: "CRISP & CO.", signCol: NAVY, signX: 520,
  counter: "#fdfdff", counterD: "#c8c8d8", mark: NAVY };
