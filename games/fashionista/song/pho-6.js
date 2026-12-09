// Đợt 3 phiên 3.7a: phố Neon Y2K (mở ở cấp 5). Phố pop Y2K nhìn ngang, đi tới bằng bản đồ; đẹp nhất về đêm (biển neon sáng).
// Trái sang phải (theo prompt tờ 17): biển MAP crôm · cổng NEON Y2K + hàng bóng sao · toà LUMI CURL (salon của Suri, trước là
// điểm riêng trên bản đồ) · đèn đường hình sao · PIXEL POP (quần áo Y2K) · buồng chụp ảnh PHOTO · máy bán nước · quảng trường nhỏ
// có sân khấu dựng tạm TONIGHT (3.7b: sự kiện đêm) · xe đồ ăn có quả cầu disco · đèn sao. Biển quảng cáo trên mái phía sau.
// Vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md; có ảnh ChatGPT tờ 17 thì vẽ lại (giữ vùng chạm).
// Ống neon: ban ngày vẽ màu nhạt (tắt), ban đêm drawNeonLight phủ tối rồi vẽ lại ống neon màu sáng đặc (luật vẽ: không toả mờ).
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { snowCap, pixText, pixWidth } from "./pho.js";
import { R, P, E, ramp, box, inset, ball, glass, heart, put } from "./ve.js";
import { artOf } from "./ban-ve.js";
import { drawNeonNew, drawNeonLightNew } from "./pho-6-moi.js";
import { drawPopNew } from "./tiem-6-moi.js";

export const NYW = 1560;
export const NY_WALK = [24, NYW - 24];
export const NY_IN = 76;                             // đi bản đồ sang thì đứng ở đây (ngay sau biển MAP)
export const CURL_DOOR = 470, POP_DOOR = 846;
export const NY_SPOTS = {
  nmap:    { x0: 0,    x1: 46,   y0: 100, go: 40 },          // biển MAP: mở bản đồ
  capsule: { x0: 240,  x1: 312,  y0: 62,  go: 276 },         // 8.1 máy gacha thường Lumi Capsule (song/gacha-thuong-ve.js), xét trước salon
  salon:   { x0: 284,  x1: 524,  y0: 0,   go: CURL_DOOR },   // LUMI CURL (vào salon của Suri)
  nclothes:{ x0: 566,  x1: 894,  y0: 0,   go: POP_DOOR },    // PIXEL POP
  booth:   { x0: 904,  x1: 976,  y0: 50,  go: 940 },         // buồng chụp ảnh
  vending: { x0: 984,  x1: 1036, y0: 70,  go: 1010 },        // máy bán nước
  stage:   { x0: 1050, x1: 1262, y0: 40,  go: 1156 },        // sân khấu dựng tạm (3.7b: sự kiện đêm)
  truck:   { x0: 1276, x1: 1446, y0: 40,  go: 1360 },        // xe đồ ăn
};
export const BOOTH_X = 984, TRUCK_X = 1268, STAGE_X = 1212;   // chỗ Roxy đứng (sân khấu: cạnh loa phải, giữa sân khấu để Lina diễn)

const INDIGO = "#3a2f5a", DPURPLE = "#5a4a8a", LILAC = "#c9b6ff", HOT = "#ff6fae", BUBBLE = "#ffc2d1", CHROME = "#d8dcea",
  CYAN = "#7fe8ff", LIME = "#c8f07a", BUTTER = "#ffd86b", PLUM = "#5a3a4a", WHITE = "#fdfdff", CREAM = "#fff6ea", MINT = "#9fdcc0";

function at(g, x, y, fn) { g.save(); g.translate(x, y); fn(); g.restore(); }
function star(g, cx, cy, c) { const r = ramp(c); R(g, cx - 1, cy - 4, 3, 9, r.b); R(g, cx - 4, cy - 1, 9, 3, r.b); R(g, cx - 2, cy - 2, 5, 5, r.b); P(g, cx - 1, cy - 1, r.h); }

// ---------- dãy nhà phố phía sau: khối tím oải hương / hồng, cửa sổ ô vuông; biển quảng cáo trên mái ----------
const BLOCKS = [[0, 110, 34, LILAC], [100, 150, 12, "#e3d2ff"], [240, 70, 40, BUBBLE], [520, 60, 30, LILAC], [890, 170, 20, "#e3d2ff"],
  [1040, 120, 46, BUBBLE], [1150, 130, 6, LILAC], [1270, 180, 26, "#e3d2ff"], [1440, 120, 14, BUBBLE]];
// vật đứng trước dãy nhà [x0, y0, x1, y1]: cửa sổ sau bị che thì ban đêm không sáng (kẻo đèn đè lên mặt tiền)
const FRONT = [[58, 14, 252, 60], [60, 14, 76, 200], [234, 14, 250, 200], [280, 36, 528, 200], [536, 28, 552, 200], [562, 34, 898, 200], [904, 54, 976, 200],
  [984, 74, 1036, 200], [1056, 42, 1264, 200], [1164, 10, 1268, 56], [1276, 40, 1450, 200], [1454, 28, 1470, 200]];
const hidden = (x, y) => FRONT.some(([a, b, c, d]) => x + 8 > a && x < c && y + 7 > b && y < d);
export const WINDOWS = [];   // ô cửa sổ sau không bị che (ban đêm sáng lấm tấm)
for (const [x, w, top] of BLOCKS) for (let y = top + 10; y < 150; y += 14) for (let xx = x + 8; xx < x + w - 10; xx += 16) if (!hidden(xx, y)) WINDOWS.push([xx, y]);
function blocks(g, season) {
  for (const [x, w, top, c] of BLOCKS) {
    const r = ramp(c);
    R(g, x - 1, top - 1, w + 2, 162 - top, r.o); R(g, x, top, w, 161 - top, r.b); R(g, x, top, w, 2, r.l);
    for (let y = top + 10; y < 150; y += 14) for (let xx = x + 8; xx < x + w - 10; xx += 16) { R(g, xx, y, 8, 7, r.d); R(g, xx + 1, y + 1, 6, 5, "#e9f4ff"); }
    if (season === "winter") R(g, x, top - 3, w, 3, "#ffffff");
  }
  // biển quảng cáo trên mái (khối 1150): khung crôm, ảnh thời trang: dáng người mặc đồ hồng trên nền xanh lơ
  const m = ramp(CHROME), bx = 1166, by = 12;
  for (const px of [bx + 12, bx + 84]) R(g, px, by + 40, 3, 8, m.d);
  box(g, bx, by, 100, 42, m); R(g, bx + 3, by + 3, 94, 36, CYAN);
  for (let i = 0; i < 6; i++) R(g, bx + 3 + i * 16, by + 3, 8, 36, "#a8f0ff");
  E(g, bx + 30, by + 12, 4, 4, "#f3d2b8"); R(g, bx + 25, by + 7, 10, 4, PLUM); box(g, bx + 24, by + 17, 13, 12, ramp(HOT)); R(g, bx + 25, by + 29, 4, 8, LILAC); R(g, bx + 32, by + 29, 4, 8, LILAC);
  pixText(g, "Y2K", bx + 52, by + 10, HOT, 2); pixText(g, "NEW DROP", bx + 48, by + 28, INDIGO, 1);
}

// ---------- vỉa hè tím nhạt lát ô + mép + đường ----------
function pavement(g, winter) {
  const tl = ramp("#e3dcf4");
  R(g, 0, 160, NYW, 30, tl.b);
  for (const [y0, off] of [[160, 0], [175, 12]]) for (let x = -off; x < NYW; x += 24) {
    R(g, x, y0, 24, 1, tl.h); R(g, x, y0, 1, 15, tl.l); R(g, x + 23, y0, 1, 15, tl.d); R(g, x, y0 + 14, 24, 1, tl.d);
    if ((x + y0) % 5 === 0) P(g, x + 11, y0 + 7, ramp(BUBBLE).b);
  }
  R(g, 0, 160, NYW, 2, "rgba(70,50,120,.18)");
  const cb = ramp(CHROME); R(g, 0, 189, NYW, 4, cb.b); R(g, 0, 189, NYW, 1, cb.h); R(g, 0, 192, NYW, 1, cb.dd);
  const rd = ramp("#7a7096"); R(g, 0, 193, NYW, RH - 193, rd.b); R(g, 0, 193, NYW, 1, rd.dd);
  for (let x = 10; x < NYW; x += 40) { R(g, x, 197, 18, 2, BUBBLE); R(g, x, 199, 18, 1, rd.d); }
  if (winter) for (let x = 0; x < NYW; x += 9) { R(g, x, 187, 7 + (x % 4), 2, "#ffffff"); R(g, x + 2, 186, 3, 1, "#ffffff"); }
}

// ---------- biển MAP crôm ----------
function chromeSign(g, x, text) {
  const w = pixWidth(text, 2) + 16, bx = x - 12, y = 126, m = ramp(CHROME);
  box(g, x - 2, y - 6, 4, B - y + 6, m); box(g, x - 6, B - 3, 13, 3, ramp(LILAC));
  at(g, bx - 10, y, () => put(g, w + 22, 20, (t) => {
    const s = ramp(BUBBLE);
    t.fillStyle = s.b; t.beginPath(); t.moveTo(0, 10); t.lineTo(10, 0); t.lineTo(w + 10, 0); t.lineTo(w + 10, 20); t.lineTo(10, 20); t.fill();
    R(t, 10, 0, w, 1, s.h); R(t, 10, 17, w, 3, LILAC);
    pixText(t, text, 16, 5, PLUM, 2);
  }, { M: 2 }));
}

// ---------- ống neon (vẽ lại khi đêm xuống, on = sáng) ----------
// chữ neon: ống màu col khi sáng, khi tắt là màu nhạt pha trắng
const OFF = { [HOT]: "#f4b6d2", [CYAN]: "#c4eef6", [LIME]: "#e0f2c4", [BUTTER]: "#f6e6b8", [LILAC]: "#e0d6f6", [BUBBLE]: "#f6dce4" };
const tube = (c, on) => on ? c : OFF[c] || c;
function neonText(g, s, x, y, c, on, k = 2) { if (on) pixText(g, s, x + 1, y + 1, ramp(c).dd, k); pixText(g, s, x, y, tube(c, on), k); }
function neonHeart(g, x, y, c, on) { heart(g, x, y, 3, tube(c, on), on ? "#fff6ea" : null); }
// mọi ống neon của phố (toạ độ thế giới); gọi ở drawNeon (tắt) và drawNeonLight (bật)
function neonBits(g, on) {
  // cổng: chữ NEON Y2K + hàng bóng sao
  const s = "NEON Y2K", sw = pixWidth(s, 2);
  neonText(g, s, Math.round(155 - sw / 2), 40, HOT, on);
  for (let i = 0; i < 9; i++) star(g, 74 + i * 20, 26, tube(i % 2 ? CYAN : BUTTER, on));
  // LUMI CURL: tim + chữ
  neonHeart(g, 300, 58, HOT, on); neonHeart(g, 496, 58, HOT, on);
  // đèn sao
  for (const x of LAMP_X) star(g, x, 40, tube(BUTTER, on));
  // PIXEL POP: chữ bong bóng + bướm
  const p = "PIXEL POP", pw = pixWidth(p, 3);
  neonText(g, p, Math.round(718 - pw / 2), 52, HOT, on, 3);
  butterfly(g, 832, 54, tube(CYAN, on), tube(LILAC, on));
  // buồng chụp ảnh
  neonText(g, "PHOTO", 916, 62, LIME, on, 1);
  // sân khấu: chữ TONIGHT, dây đèn
  neonText(g, "TONIGHT", 1156 - Math.round(pixWidth("TONIGHT", 2) / 2), 58, BUTTER, on);
  for (let i = 0; i < 22; i++) { const x = 1060 + i * 9, y = 46 + Math.round(Math.sin(i / 21 * Math.PI) * 6); R(g, x, y, 2, 2, tube([HOT, CYAN, LIME, BUTTER][i % 4], on)); }
  // xe đồ ăn: bảng menu
  neonText(g, "SNACKS", 1312, 86, CYAN, on, 1);
}
function butterfly(g, x, y, c1, c2) {
  for (const s of [-1, 1]) { E(g, x + s * 5, y - 3, 4, 4, c1); E(g, x + s * 4, y + 4, 3, 3, c2); }
  R(g, x, y - 5, 1, 12, PLUM); P(g, x - 2, y - 8, PLUM); P(g, x + 2, y - 8, PLUM);
}

// ---------- cổng crôm NEON Y2K ----------
function gate(g, season) {
  const m = ramp(CHROME);
  for (const px of [64, 236]) { box(g, px, 20, 10, B - 20, m); R(g, px + 3, 34, 2, B - 54, m.h); box(g, px - 3, B - 6, 16, 6, ramp(LILAC)); }
  box(g, 60, 16, 190, 8, m);
  const bw = pixWidth("NEON Y2K", 2) + 24, bx = Math.round(155 - bw / 2);
  at(g, bx, 32, () => put(g, bw, 24, (t) => { box(t, 0, 0, bw, 24, ramp(INDIGO)); R(t, 3, 3, bw - 6, 1, ramp(INDIGO).l); }, { M: 2, drop: true }));
  for (const x of [bx + 6, bx + bw - 8]) R(g, x, 23, 2, 10, m.d);
  if (season === "winter") snowCap(g, 60, 16, 190);
  // hai chậu cây hình trái tim crôm
  for (const px of [88, 206]) { box(g, px, 160, 18, 12, ramp(BUBBLE)); R(g, px + 8, 146, 2, 14, "#7a5a4a"); heart(g, px + 1, 130, 4, ramp(season === "winter" ? "#8fae9a" : "#7fc89a").b, ramp("#7fc89a").h); }
}
const LAMP_X = [544, 1462];
function starLamp(g, x, winter) {
  const m = ramp(CHROME);
  box(g, x - 2, 46, 4, B - 46, m); box(g, x - 6, B - 4, 13, 4, ramp(LILAC));
  ball(g, x, 40, 9, 9, ramp(WHITE));
  if (winter) R(g, x - 6, 30, 12, 2, "#ffffff");
}

// ---------- LUMI CURL: mặt tiền hồng–trắng, bảng hồng tim, cửa sổ ghế salon + gương, cửa hồng (284–524) ----------
function curl(g, season) {
  const winter = season === "winter", pk = ramp(BUBBLE), hot = ramp(HOT), wt = ramp(WHITE);
  box(g, 288, 46, 232, 114, wt);
  for (let x = 292; x < 518; x += 12) R(g, x, 48, 6, 110, pk.b);   // sọc hồng–trắng
  box(g, 282, 38, 244, 10, ramp(BUBBLE)); if (winter) snowCap(g, 282, 38, 244);
  const s = "LUMI CURL", sw = pixWidth(s, 2), w = sw + 48, x = Math.round(398 - w / 2);
  at(g, x, 50, () => put(g, w, 22, (t) => { box(t, 0, 0, w, 22, hot); R(t, 3, 3, w - 6, 1, hot.l); pixText(t, s, 24, 7, CREAM, 2); }, { M: 2, drop: true }));
  // mái hiên vỏ sò hồng
  for (let i = 0; i < 140; i += 10) E(g, 301 + i, 90, 5, 4, i % 20 ? pk.b : hot.l);
  R(g, 296, 84, 144, 4, hot.d);
  // cửa sổ: ghế salon + gương tròn + máy sấy
  R(g, 298, 100, 140, 56, hot.o); R(g, 300, 102, 136, 52, wt.b); glass(g, 302, 104, 132, 48, "#fde6f0");
  for (const mx of [336, 398]) {
    ball(g, mx, 118, 11, 12, ramp(BUTTER)); E(g, mx, 118, 8, 9, "#e9f4ff");
    box(g, mx - 9, 132, 18, 6, ramp(HOT)); box(g, mx - 8, 124, 4, 10, ramp(HOT)); R(g, mx - 1, 138, 3, 10, ramp(CHROME).d); R(g, mx - 6, 147, 13, 2, ramp(CHROME).d);
  }
  ball(g, 368, 112, 6, 5, ramp(LILAC)); R(g, 367, 117, 2, 26, ramp(CHROME).d);
  // cửa hồng, nửa trên kính, tim
  R(g, CURL_DOOR - 23, 92, 46, 68, wt.b); box(g, CURL_DOOR - 20, 96, 40, 64, hot);
  glass(g, CURL_DOOR - 15, 101, 30, 26, "#fde6f0");
  R(g, CURL_DOOR + 12, 134, 3, 5, BUTTER);
  heart(g, CURL_DOOR - 6, 138, 2, pk.b, pk.h);
  for (const px of [444, 504]) { box(g, px, 148, 14, 12, ramp(LILAC)); ball(g, px + 7, 146, 8, 5, ramp(winter ? "#8fae9a" : "#7fc89a"), false); if (!winter) { P(g, px + 4, 143, HOT); P(g, px + 9, 142, BUTTER); } }
  R(g, 286, 158, 236, 2, ramp(WHITE).dd);
}

// ---------- PIXEL POP: mặt tiền crôm–hồng, mái hiên sọc ánh hologram, cửa kính lớn hai ma-nơ-canh, cửa lùa dán tim (566–894) ----------
function dressForm(g, mx, top, bot, pants) {
  const t = ramp(top), b = ramp(bot);
  R(g, mx - 1, 140, 3, 8, "#8a8aa0"); R(g, mx - 7, 147, 15, 3, "#8a8aa0");
  E(g, mx, 100, 3, 2, "#efe0cc"); R(g, mx - 2, 102, 5, 3, "#d8c4a8");
  box(g, mx - 8, 105, 17, 11, t);
  if (pants) { box(g, mx - 8, 118, 8, 22, b); box(g, mx + 1, 118, 8, 22, b); R(g, mx - 7, 126, 3, 4, b.d); R(g, mx + 5, 126, 3, 4, b.d); R(g, mx - 9, 116, 19, 2, b.d); }
  else { box(g, mx - 9, 116, 19, 24, b); R(g, mx, 106, 1, 34, t.d); }
}
function pixelPop(g, season) {
  const winter = season === "winter", m = ramp(CHROME), pk = ramp(BUBBLE), wt = ramp(WHITE);
  box(g, 570, 44, 320, 116, pk);
  for (let y = 52; y < 160; y += 8) for (let x = 572 + (y % 16 ? 0 : 8); x < 888; x += 16) R(g, x, y, 8, 8, "#ffd6e2");   // ô bàn cờ
  box(g, 564, 36, 332, 10, m); if (winter) snowCap(g, 564, 36, 332);
  for (const px of [570, 882]) box(g, px, 46, 8, 114, m);
  // bảng tên: nền tím đêm để chữ neon nổi
  at(g, 610, 46, () => put(g, 236, 28, (t) => { box(t, 0, 0, 236, 28, ramp(INDIGO)); R(t, 3, 3, 230, 1, ramp(INDIGO).l); }, { M: 2, drop: true }));
  // mái hiên sọc ánh hologram
  const holo = [BUBBLE, LILAC, CYAN, LIME, BUTTER];
  for (let i = 0; i < 300; i += 10) { const c = ramp(holo[(i / 10) % 5]); R(g, 580 + i, 82, 10, 9, c.b); R(g, 580 + i, 82, 10, 1, c.h); E(g, 585 + i, 91, 5, 2, c.b); }
  R(g, 578, 80, 302, 2, ramp(DPURPLE).b);
  if (winter) R(g, 580, 78, 300, 2, "#ffffff");
  // cửa kính lớn: baby-tee + quần cargo cạp trễ; bộ nỉ nhung hồng
  R(g, 584, 98, 214, 58, m.o); R(g, 586, 100, 210, 54, m.b); glass(g, 588, 102, 206, 50, "#eef0ff");
  dressForm(g, 640, WHITE, "#b8a48a", true); dressForm(g, 712, HOT, "#ff9fc6", true);
  // kệ nhỏ: giày đế bánh mì + túi mini
  box(g, 748, 136, 40, 10, wt); box(g, 752, 128, 14, 8, ramp(LILAC)); R(g, 752, 135, 14, 2, wt.d); box(g, 770, 124, 12, 12, ramp(CYAN)); R(g, 773, 121, 6, 1, ramp(CYAN).d);
  for (let i = 0; i < 3; i++) R(g, 776 - i * 4, 104 + i * 9, 2, 8, "rgba(255,255,255,.5)");
  R(g, 584, 154, 214, 4, m.b); R(g, 584, 154, 214, 1, m.h);
  // cửa lùa kính dán tim
  const dx = POP_DOOR;
  R(g, dx - 28, 90, 56, 70, m.o); box(g, dx - 26, 92, 52, 68, m);
  glass(g, dx - 23, 95, 22, 64, "#eef0ff"); glass(g, dx + 1, 95, 22, 64, "#eef0ff");
  R(g, dx - 1, 95, 2, 64, m.d);
  for (const [hx, hy, c] of [[dx - 18, 108, HOT], [dx + 8, 118, LILAC], [dx - 14, 132, CYAN], [dx + 10, 140, HOT]]) heart(g, hx, hy, 1, c);
  R(g, 572, 158, 316, 2, pk.dd);
}

// ---------- buồng chụp ảnh: rèm hồng, bảng PHOTO (904–976) ----------
function photoBooth(g, season) {
  const m = ramp(CHROME), lv = ramp(LILAC);
  box(g, 906, 56, 68, 104, lv); R(g, 906, 56, 68, 2, lv.h);
  at(g, 910, 58, () => put(g, 44, 14, (t) => { box(t, 0, 0, 44, 14, ramp(INDIGO)); }, { M: 1 }));
  // rèm hồng có nếp
  const cu = ramp(HOT); R(g, 912, 76, 36, 2, m.d);
  for (let x = 912; x < 948; x += 6) { R(g, x, 78, 6, 70, cu.b); R(g, x, 78, 1, 70, cu.l); R(g, x + 5, 78, 1, 70, cu.d); }
  // khe ra ảnh + dải ảnh
  inset(g, 954, 96, 14, 30, m); R(g, 957, 112, 8, 20, WHITE); for (let i = 0; i < 3; i++) R(g, 958, 113 + i * 6, 6, 5, [BUBBLE, CYAN, BUTTER][i]);
  if (season === "winter") R(g, 906, 54, 68, 3, "#ffffff");
}

// ---------- máy bán nước: thân cyan, hàng lon màu (984–1036) ----------
function vending(g, season) {
  const cy = ramp(CYAN), m = ramp(CHROME);
  box(g, 986, 76, 48, 84, cy);
  glass(g, 990, 82, 28, 52, "#eef8ff");
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) box(g, 992 + c * 9, 85 + r * 12, 6, 9, ramp([HOT, LIME, BUTTER, LILAC, BUBBLE, MINT][(r * 3 + c) % 6]));
  for (let i = 0; i < 4; i++) R(g, 1022, 88 + i * 8, 8, 5, m.b);
  inset(g, 992, 140, 26, 10, ramp(INDIGO));
  if (season === "winter") R(g, 986, 74, 48, 3, "#ffffff");
}

// ---------- sân khấu dựng tạm: bục thấp, phông sao, hai loa (1050–1262) ----------
export const STAGE_TOP = 130;   // mặt sân khấu (3.7b: Lina đứng lên diễn)
function stage(g, season) {
  const winter = season === "winter", dp = ramp(DPURPLE), m = ramp(CHROME), lv = ramp(LILAC);
  // khung dây đèn
  for (const px of [1058, 1254]) box(g, px, 44, 4, 90, m);
  // phông sao: tấm tím có sao vàng
  box(g, 1076, 64, 160, 66, dp);
  for (const [sx, sy] of [[1094, 80], [1130, 74], [1170, 84], [1210, 76], [1112, 104], [1196, 108], [1150, 116]]) star(g, sx, sy, BUTTER);
  // bảng TONIGHT (nền tím đêm, chữ neon vẽ ở neonBits)
  at(g, 1106, 52, () => put(g, 100, 18, (t) => { box(t, 0, 0, 100, 18, ramp(INDIGO)); }, { M: 1, drop: true }));
  // bục
  box(g, 1068, STAGE_TOP, 176, 12, lv); R(g, 1070, STAGE_TOP + 2, 172, 1, lv.h);
  box(g, 1072, STAGE_TOP + 12, 168, 18, ramp("#9a8ac8"));
  for (let x = 1080; x < 1236; x += 20) R(g, x, STAGE_TOP + 14, 1, 14, ramp("#9a8ac8").d);
  // hai loa
  for (const px of [1060, 1226]) { box(g, px, 104, 24, 38, ramp(INDIGO)); ball(g, px + 12, 114, 6, 6, ramp("#7a6aa8")); ball(g, px + 12, 130, 8, 8, ramp("#7a6aa8")); P(g, px + 12, 130, CYAN); }
  if (winter) { R(g, 1068, STAGE_TOP - 2, 176, 2, "#ffffff"); R(g, 1076, 62, 160, 2, "#ffffff"); }
}

// ---------- xe đồ ăn: thân hồng, ô cửa bán, bảng menu, quả cầu disco trên nóc (1276–1446) ----------
function truck(g, season) {
  const winter = season === "winter", pk = ramp(BUBBLE), wt = ramp(WHITE), m = ramp(CHROME);
  box(g, 1280, 70, 150, 80, pk); R(g, 1280, 110, 150, 6, ramp(HOT).b);
  box(g, 1430, 96, 18, 54, pk); glass(g, 1432, 100, 12, 18, "#e9f4ff");   // đầu xe
  // ô bán + bảng menu (chữ neon ở neonBits)
  R(g, 1300, 80, 70, 28, pk.o); R(g, 1302, 82, 66, 24, "#fff1d8"); R(g, 1300, 78, 74, 3, ramp(LIME).b);
  for (const [cx, c] of [[1310, BUTTER], [1324, HOT], [1338, LILAC]]) { box(g, cx, 94, 8, 10, ramp(c)); E(g, cx + 4, 92, 4, 3, wt.b); }
  box(g, 1376, 82, 46, 24, ramp(INDIGO));
  // bánh xe
  for (const wx of [1310, 1410]) { E(g, wx, 152, 10, 10, ramp(INDIGO).d); E(g, wx, 152, 4, 4, m.b); }
  // quả cầu disco
  R(g, 1354, 56, 2, 14, m.d); ball(g, 1355, 50, 9, 9, m);
  for (let y = 43; y < 58; y += 3) for (let x = 1348; x < 1363; x += 3) if ((x + y) % 2) P(g, x, y, m.h);
  if (winter) R(g, 1280, 68, 150, 3, "#ffffff");
}

// ver: "new" = bản vẽ lại 07/12 theo tờ 17 (song/pho-6-moi.js), "old" = bản cũ bên dưới (giữ nguyên, chọn ở Menu > Hình cảnh)
export function drawNeon(season = "spring", ver = artOf("neon")) {
  if (ver === "new") return drawNeonNew(season);
  const c = document.createElement("canvas"); c.width = NYW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  blocks(g, season);
  pavement(g, winter);
  chromeSign(g, 22, "MAP");
  gate(g, season);
  curl(g, season);
  for (const x of LAMP_X) starLamp(g, x, winter);
  pixelPop(g, season);
  photoBooth(g, season);
  vending(g, season);
  stage(g, season);
  truck(g, season);
  neonBits(g, false);
  return c;
}

// ban đêm: phủ tím đêm, cửa sổ sáng lấm tấm, cửa kính tiệm sáng khi mở, rồi ống neon bật màu sáng đặc (không toả mờ)
const LIT = [[302, 104, 132, 48], [588, 102, 206, 50], [990, 82, 28, 52], [1302, 82, 66, 24]];
export function drawNeonLight(g, cam, vw, min, season, open, ver = artOf("neon")) {
  if (ver === "new") return drawNeonLightNew(g, cam, vw, min, season, open);
  const d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return;
  g.fillStyle = `rgba(40,24,80,${d * 0.85})`; g.fillRect(0, 0, vw, RH);
  if (d < 0.2) return;
  const k = Math.min(1, (d - 0.2) * 3);
  g.fillStyle = `rgba(255,226,190,${0.7 * k})`;
  WINDOWS.forEach(([x, y], i) => { const lx = x - cam; if ((i * 7) % 3 && lx > -10 && lx < vw) g.fillRect(lx + 1, y + 1, 6, 5); });
  for (const [x, y, w, h] of LIT) { g.fillStyle = `rgba(255,214,236,${(open ? 0.55 : 0.2) * k})`; g.fillRect(x - cam, y, w, h); }
  g.save(); g.globalAlpha = k; g.translate(-cam, 0); neonBits(g, true); g.restore();
}

// ---------- chủ Pixel Pop (tên Claude đặt tạm, Clair đổi được) ----------
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
// Momo ở PIXEL POP
export const POP_KEEPER = { ...BLANK, skin: "#f6cdb2", eye: "#7a4ab8", hair: { id: "sidePony", color: "#ff9fc6" },
  top: { id: "crop", colors: ["#c9b6ff"] }, bottom: { id: "baggy", colors: ["#fdfdff"] }, shoes: { id: "platformSneakers" }, clip: { id: "butterfly" }, earrings: { id: "hoop" } };

// phòng PIXEL POP: dùng lại phòng Lumi Boutique (giữ vùng chạm BT_SPOTS), đổi màu Y2K; có ảnh tờ 17 thì vẽ riêng như tờ 14
export const POP_THEME = { wall: "#ffd6e2", stripe: "#e3d2ff", trim: "#d8dcea", wains: "#c9b6ff", door: "#7fe8ff", sign: "PIXEL POP", signCol: HOT, signX: 520,
  counter: "#e3d2ff", counterD: "#9a8ac8", mark: HOT,
  draw: (byRack, lv, style) => artOf("neon") === "new" ? drawPopNew(byRack, lv, style) : null };   // bản vẽ lại tờ 17: phòng riêng (song/tiem-6-moi.js)
