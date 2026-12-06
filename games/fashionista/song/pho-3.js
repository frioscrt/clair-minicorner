// Đợt 3 phiên 3.4: phố Vintage Market (mở ở cấp 2). Chợ đồ cũ nhìn ngang, đi tới bằng bản đồ.
// Trái sang phải: biển chỉ đường (mở bản đồ) · cổng chợ VINTAGE MARKET + sạp đồ cổ của Hazel · tiệm quần áo VELVET ATTIC
// · đài phun nước + ghế · tiệm giày TICK TOCK SHOES (đồng hồ to trên mái) · nhà đấu giá AUCTION (PR B mới mở) · cây.
// Bản vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md; khi Clair gửi ảnh ChatGPT tờ 14 thì vẽ lại, giữ đúng toạ độ vùng chạm.
// Toạ độ như phố chính: rộng VMW, cao RH, vỉa hè ở B. Trời, mây, biển xa dùng chung drawStreetSky.
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { R, lamp, tree, snowCap, pixText, pixWidth, signpost } from "./pho.js";
import { ramp, box, inset, ball, E, P } from "./ve.js";

export const VMW = 1320;
export const VM_WALK = [24, VMW - 24];
export const VM_IN = 76;                          // đi bản đồ sang thì đứng ở đây (ngay sau biển chỉ đường)
export const STALL_X = 196;                       // Hazel đứng sau sạp
export const ATTIC_SIGN_X = 486, TICK_SIGN_X = 900, AUCTION_X = 1180;
export const VM_SPOTS = {
  vmap:     { x0: 0,    x1: 46,   y0: 100, go: 40 },     // biển chỉ đường: mở bản đồ
  stall:    { x0: 110,  x1: 290,  y0: 60,  go: 150 },    // sạp đồ cổ (Hazel đứng thì nói chuyện, vắng thì Lina ngắm)
  vclothes: { x0: 334,  x1: 640,  y0: 0,   go: 590 },    // VELVET ATTIC
  fountain: { x0: 660,  x1: 760,  y0: 90,  go: 710 },
  vshoes:   { x0: 776,  x1: 1030, y0: 0,   go: 966 },    // TICK TOCK SHOES
  auction:  { x0: 1060, x1: 1290, y0: 0,   go: 1180 },   // nhà đấu giá (PR B)
};
export const CLOTHES_DOOR = 590, SHOES_DOOR = 966;

const WAL = "#7a4e30", BURG = "#8a3a4a", CREAM = "#fff3e0", BRASS = "#d9a441", SAGE = "#7f9a6a";

// mái bạt sọc (nâu–kem) có mép vỏ sò
function awning(g, x, y, w, a, b, winter) {
  R(g, x, y - 3, w, 3, ramp(a).o);
  for (let i = 0; i < w; i += 16) { R(g, x + i, y, 8, 12, a); R(g, x + i + 8, y, 8, 12, b); }
  for (let i = 0; i < w; i += 16) { g.fillStyle = a; g.beginPath(); g.arc(x + i + 4, y + 12, 4, 0, Math.PI); g.fill(); g.fillStyle = b; g.beginPath(); g.arc(x + i + 12, y + 12, 4, 0, Math.PI); g.fill(); }
  if (winter) snowCap(g, x, y - 2, w);
}
// bảng hiệu gỗ viền đồng, chữ pixel
function plaque(g, cx, y, text, bg, fg = CREAM, k = 2) {
  const tw = pixWidth(text, k), w = tw + 20, x = Math.round(cx - w / 2), r = ramp(bg);
  R(g, x - 2, y - 2, w + 4, 7 * k + 14, ramp(BRASS).d); R(g, x, y, w, 7 * k + 10, r.b); R(g, x, y, w, 2, r.l); R(g, x, y + 7 * k + 8, w, 2, r.d);
  for (const [px, py] of [[x + 3, y + 3], [x + w - 5, y + 3], [x + 3, y + 7 * k + 5], [x + w - 5, y + 7 * k + 5]]) R(g, px, py, 2, 2, BRASS);
  pixText(g, text, x + 10, y + 5, fg, k);
}
// cửa gỗ có ô kính vòm, tay nắm đồng
function shopDoor(g, x, y, w, h, col) {
  const r = ramp(col);
  R(g, x - 3, y - 3, w + 6, h + 3, ramp(col).o); R(g, x, y, w, h, r.b); R(g, x, y, 2, h, r.l); R(g, x + w - 2, y, 2, h, r.d);
  R(g, x + 5, y + 6, w - 10, Math.round(h * 0.42), "#cfe6f0"); R(g, x + 5, y + 6, w - 10, 3, "#e8f6fb"); R(g, Math.round(x + w / 2) - 1, y + 6, 2, Math.round(h * 0.42), r.b);
  inset(g, x + 5, y + Math.round(h * 0.56), w - 10, Math.round(h * 0.36), ramp(r.l));
  R(g, x + w - 8, y + Math.round(h * 0.52), 3, 4, BRASS);
}
// đồng hồ tròn mặt kem, kim chỉ 10:10
function clockFace(g, cx, cy, rad) {
  E(g, cx, cy, rad + 2, rad + 2, ramp(BRASS).d); E(g, cx, cy, rad, rad, CREAM);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; P(g, Math.round(cx + Math.cos(a) * (rad - 3)), Math.round(cy + Math.sin(a) * (rad - 3)), "#5a3a4a"); }
  g.strokeStyle = "#5a3a4a"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx - rad * 0.45, cy - rad * 0.3); g.moveTo(cx, cy); g.lineTo(cx + rad * 0.55, cy - rad * 0.45); g.stroke();
  R(g, cx - 1, cy - 1, 3, 3, BURG);
}
// dây đèn tròn vắt ngang (sáng khi tối ở drawVintageLight)
const BULBS = [];
function bulbs(g, x0, x1, y, sag) {
  g.strokeStyle = "#5a3a4a"; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); g.stroke();
  for (let x = x0 + 8; x < x1 - 4; x += 14) {
    const k = (x - x0) / (x1 - x0), yy = Math.round(y + 4 * sag * k * (1 - k)) + 2;
    R(g, x - 1, yy, 3, 4, "#fff1c4"); R(g, x - 1, yy, 3, 1, "#c9a050"); BULBS.push([x, yy]);
  }
}

// ---------- cổng chợ + sạp đồ cổ (60–300) ----------
function marketGate(g, season) {
  const winter = season === "winter", wd = ramp(WAL);
  for (const px of [62, 286]) { box(g, px, 30, 12, B - 30, wd); R(g, px - 3, B - 6, 18, 6, wd.d); R(g, px - 2, 28, 16, 4, wd.l); }
  box(g, 58, 18, 244, 16, wd); R(g, 58, 18, 244, 2, wd.h);
  const s = "VINTAGE MARKET", sw = pixWidth(s, 2);
  R(g, 180 - sw / 2 - 10, 2, sw + 20, 22, CREAM); R(g, 180 - sw / 2 - 12, 0, sw + 24, 2, wd.o); R(g, 180 - sw / 2 - 12, 24, sw + 24, 2, wd.o);
  R(g, 180 - sw / 2 - 12, 0, 2, 26, wd.o); R(g, 180 + sw / 2 + 10, 0, 2, 26, wd.o);
  pixText(g, s, Math.round(180 - sw / 2), 6, BURG, 2);
  if (winter) snowCap(g, 58, 18, 244);
  bulbs(g, 74, 286, 36, 7);
  // sạp: mái bạt sọc nâu–kem, bàn gỗ, đồ cổ
  awning(g, 96, 66, 200, "#b07a50", CREAM, winter);
  for (const x of [100, 288]) R(g, x, 78, 4, 46, wd.d);
  box(g, 92, 124, 208, 8, wd); box(g, 98, 132, 196, 28, ramp("#a8704a")); for (let x = 104; x < 290; x += 32) inset(g, x, 136, 26, 20, ramp("#94603f"));
  R(g, 92, 122, 208, 2, "#e8d6b8");   // khăn trải bàn ren
  for (let x = 94; x < 298; x += 6) R(g, x, 124, 3, 2, "#fff6ea");
  // đồ bày: máy hát loa kèn, đồng hồ để bàn, bình hoa, chồng sách, mũ, hộp nữ trang, máy ảnh cũ
  R(g, 112, 108, 18, 14, BURG); R(g, 112, 108, 18, 2, ramp(BURG).l); R(g, 119, 96, 2, 12, BRASS);
  g.fillStyle = BRASS; g.beginPath(); g.moveTo(120, 98); g.lineTo(138, 84); g.lineTo(142, 96); g.closePath(); g.fill(); R(g, 136, 84, 6, 12, ramp(BRASS).l);
  clockFace(g, 160, 112, 8); R(g, 154, 120, 13, 2, ramp(BRASS).d);
  E(g, 186, 116, 6, 6, "#9fc9c0"); R(g, 184, 102, 4, 9, "#9fc9c0"); for (const [x, y, c] of [[182, 96, "#ff9fb8"], [188, 94, "#ffd86b"], [186, 99, "#fff6ea"]]) E(g, x, y, 3, 3, c);
  for (const [y, c] of [[118, "#5d84c8"], [114, BURG], [110, SAGE]]) box(g, 202, y, 22, 4, ramp(c));
  E(g, 244, 117, 14, 4, "#c98d5e"); E(g, 244, 111, 8, 7, "#c98d5e"); R(g, 236, 113, 16, 2, BURG);
  box(g, 264, 112, 16, 10, ramp("#5a3a4a")); R(g, 270, 114, 5, 5, "#9fd0f0"); R(g, 266, 110, 5, 2, "#3a2a2a");
}

// ---------- VELVET ATTIC: gạch đỏ rượu, cửa sổ lồi có 2 ma-nơ-canh (330–644) ----------
function dressForm(g, mx, c1, c2) {
  R(g, mx - 1, 132, 3, 16, WAL); R(g, mx - 8, 146, 17, 3, WAL);
  R(g, mx - 4, 74, 9, 5, "#efe0cc"); R(g, mx - 2, 70, 5, 4, "#e0ccb4");
  R(g, mx - 8, 79, 17, 18, c1); R(g, mx - 8, 79, 17, 2, CREAM); for (let y = 83; y < 96; y += 4) R(g, mx, y, 1, 1, CREAM);
  g.fillStyle = c1; g.beginPath(); g.moveTo(mx - 8, 97); g.lineTo(mx + 9, 97); g.lineTo(mx + 18, 132); g.lineTo(mx - 17, 132); g.fill();
  R(g, mx - 8, 96, 17, 2, c2); R(g, mx - 17, 130, 35, 2, c2);
}
function attic(g, season) {
  const winter = season === "winter", br = ramp("#a24a52");
  R(g, 330, 4, 314, 156, br.b);
  for (let y = 8, k = 0; y < 156; y += 8, k++) { R(g, 330, y, 314, 1, br.d); for (let x = 330 + (k % 2) * 12; x < 644; x += 24) R(g, x, y - 7, 1, 7, br.d); }
  R(g, 330, 4, 314, 4, ramp(CREAM).d); R(g, 326, 0, 322, 6, CREAM); R(g, 326, 0, 322, 1, ramp(CREAM).o);
  R(g, 330, 152, 314, 8, "#6a3038");
  plaque(g, ATTIC_SIGN_X, 14, "VELVET ATTIC", BURG);
  awning(g, 336, 44, 300, BURG, CREAM, winter);
  // cửa sổ lồi: khung kem, rèm nhung, 2 ma-nơ-canh
  R(g, 340, 64, 196, 90, "#5a3a4a"); R(g, 344, 68, 188, 82, "#f6e6cf");
  R(g, 344, 68, 188, 6, BURG); for (let i = 0; i < 12; i++) { R(g, 344 + i, 74, 1, 40 - i * 2, BURG); R(g, 531 - i, 74, 1, 40 - i * 2, BURG); }
  dressForm(g, 400, "#4a5a3a", BRASS); dressForm(g, 470, "#c9a0b0", "#fff6ea");
  R(g, 506, 116, 18, 12, "#c98d5e"); R(g, 506, 116, 18, 2, "#e0a878"); E(g, 515, 112, 9, 3, "#3a2a2a"); R(g, 508, 108, 14, 4, "#3a2a2a");   // mũ trên hộp
  R(g, 344, 68, 188, 2, "#ffffff"); for (let i = 0; i < 4; i++) R(g, 516 - i * 4, 78 + i * 8, 2, 10, "rgba(255,255,255,.25)");
  R(g, 340, 150, 196, 6, CREAM); R(g, 342, 156, 192, 2, ramp(CREAM).d);
  for (let x = 346; x < 532; x += 9) { R(g, x, 146, 6, 5, SAGE); R(g, x + 2, 144, 2, 2, ["#ff9fb8", "#ffd86b", "#fff6ea"][(x / 9) % 3 | 0]); }
  shopDoor(g, 566, 64, 48, 96, BURG);
  R(g, 562, 60, 56, 4, CREAM);
}

// ---------- đài phun nước + ghế (650–770) ----------
function fountain(g, season) {
  const st = ramp("#d8d0c4"), winter = season === "winter";
  box(g, 668, 140, 84, 20, st); R(g, 668, 140, 84, 3, st.h); R(g, 672, 143, 76, 4, winter ? "#e6eef8" : "#7cc4dc");
  box(g, 704, 108, 12, 34, st); E(g, 710, 108, 16, 4, st.b); E(g, 710, 107, 14, 3, winter ? "#e6eef8" : "#7cc4dc");
  box(g, 707, 92, 6, 14, st); E(g, 710, 90, 5, 4, st.l);
  if (!winter) for (const s of [-1, 1]) for (let i = 0; i < 8; i++) R(g, 710 + s * (2 + i * 2), 92 + Math.round(i * i * 0.5), 2, 2, "#bfe8ff");
  // ghế sắt uốn
  const ir = ramp("#3a4a3a");
  for (const x of [756, 770]) R(g, x, 140, 2, 20, ir.b);
  R(g, 752, 138, 24, 3, ir.b); R(g, 752, 128, 2, 10, ir.b); for (let x = 755; x < 774; x += 4) R(g, x, 128, 1, 10, ir.l); R(g, 752, 127, 24, 2, ir.b);
}

// ---------- TICK TOCK SHOES: gỗ óc chó + xanh rêu, đồng hồ trên mái (776–1032) ----------
function tickTock(g, season) {
  const winter = season === "winter", wd = ramp("#8a5a3a");
  R(g, 776, 30, 256, 130, wd.b);
  for (let x = 776; x < 1032; x += 8) R(g, x, 30, 1, 130, wd.d);
  // mái tam giác + đồng hồ to
  g.fillStyle = ramp(SAGE).d; g.beginPath(); g.moveTo(770, 34); g.lineTo(904, 0); g.lineTo(1038, 34); g.closePath(); g.fill();
  g.fillStyle = SAGE; g.beginPath(); g.moveTo(778, 32); g.lineTo(904, 3); g.lineTo(1030, 32); g.closePath(); g.fill();
  if (winter) { g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(778, 30); g.lineTo(904, 1); g.lineTo(1030, 30); g.lineTo(1030, 33); g.lineTo(904, 5); g.lineTo(778, 33); g.fill(); }
  clockFace(g, 904, 22, 11);
  plaque(g, TICK_SIGN_X, 40, "TICK TOCK SHOES", "#4a6a4a");
  awning(g, 782, 68, 244, SAGE, CREAM, winter);
  // tủ kính: 3 kệ giày (bốt, oxford, giày búp bê)
  R(g, 788, 86, 140, 68, "#5a3a4a"); R(g, 792, 90, 132, 60, "#f6ead6");
  for (const y of [110, 130, 148]) R(g, 792, y, 132, 3, wd.l);
  const shoe = (x, y, c, boot) => { const r = ramp(c); if (boot) { R(g, x, y - 12, 6, 12, r.b); R(g, x, y - 12, 6, 1, r.l); } R(g, x, y - 5, 14, 5, r.b); R(g, x, y - 1, 14, 1, r.d); R(g, x + 1, y - 5, 4, 1, r.l); };
  [[800, 110, WAL, 1], [822, 110, BURG, 1], [848, 110, "#3a2a2a", 1], [874, 110, SAGE, 1], [898, 110, WAL, 1]].forEach(([x, y, c, b]) => shoe(x, y, c, b));
  [[800, 130, "#3a2a2a"], [824, 130, "#c98d5e"], [848, 130, BURG], [872, 130, "#fff3e0"], [896, 130, "#5d84c8"]].forEach(([x, y, c]) => shoe(x, y, c));
  [[806, 148, "#ff9fb8"], [834, 148, BRASS], [862, 148, "#3a2a2a"], [890, 148, "#c9a0b0"]].forEach(([x, y, c]) => shoe(x, y, c));
  R(g, 792, 90, 132, 2, "#ffffff");
  shopDoor(g, 942, 76, 48, 84, "#4a6a4a");
  R(g, 938, 72, 56, 4, CREAM);
  // bảng đứng trên vỉa hè
  R(g, 1000, 134, 22, 2, wd.d); g.fillStyle = "#3a3a3a"; g.beginPath(); g.moveTo(1002, 134); g.lineTo(1020, 134); g.lineTo(1024, 160); g.lineTo(998, 160); g.fill();
  for (let i = 0; i < 3; i++) R(g, 1004, 140 + i * 6, 14, 1, "#f6ead6");
}

// ---------- nhà đấu giá AUCTION: đá kem, cột, cửa vòm (1056–1296) ----------
function auctionHouse(g, season) {
  const winter = season === "winter", st = ramp("#efe3cf");
  R(g, 1056, 14, 240, 146, st.b);
  g.fillStyle = st.d; g.beginPath(); g.moveTo(1050, 20); g.lineTo(AUCTION_X, 0); g.lineTo(1302, 20); g.closePath(); g.fill();
  g.fillStyle = st.l; g.beginPath(); g.moveTo(1060, 18); g.lineTo(AUCTION_X, 3); g.lineTo(1292, 18); g.closePath(); g.fill();
  if (winter) snowCap(g, 1056, 20, 240);
  R(g, 1052, 20, 248, 6, st.d);
  for (const x of [1066, 1110, 1238, 1282]) { box(g, x - 6, 30, 12, 124, st); R(g, x - 8, 28, 16, 4, st.l); R(g, x - 8, 150, 16, 4, st.d); for (let y = 36; y < 150; y += 10) R(g, x - 2, y, 1, 8, st.d); }
  plaque(g, AUCTION_X, 34, "AUCTION", BURG);
  // cửa vòm gỗ lớn, búa đấu giá vẽ trên kính
  const r = ramp(WAL);
  for (let y = 0; y < 98; y++) { const k = y < 24 ? Math.sqrt(1 - ((24 - y) / 24) ** 2) : 1, hw = Math.round(30 * k); R(g, AUCTION_X - hw - 3, 62 + y, (hw + 3) * 2, 1, r.o); R(g, AUCTION_X - hw, 62 + y + 3, hw * 2, 1, y % 24 === 0 ? r.l : r.b); }
  R(g, AUCTION_X - 1, 74, 2, 86, r.d);
  R(g, AUCTION_X - 18, 84, 12, 6, BRASS); R(g, AUCTION_X - 13, 90, 2, 12, BRASS);   // búa
  E(g, AUCTION_X + 12, 96, 7, 3, BRASS);
  // hai chậu cây cắt tỉa
  for (const x of [1088, 1260]) { box(g, x - 8, 140, 16, 20, ramp("#c98d5e")); ball(g, x, 128, 10, 12, ramp(winter ? "#7fae8a" : "#4f9a5a")); }
  // bậc thềm
  box(g, AUCTION_X - 44, 156, 88, 4, st);
}

export function drawVintage(season = "spring") {
  BULBS.length = 0;
  const c = document.createElement("canvas"); c.width = VMW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  // vỉa hè lát đá cuội nâu, lòng đường
  R(g, 0, 160, VMW, 30, "#e2d2bc");
  for (let y = 162, k = 0; y < 190; y += 7, k++) for (let x = (k % 2) * 8; x < VMW; x += 16) { R(g, x, y, 14, 5, "#d8c6ae"); R(g, x, y, 14, 1, "#ecdfcc"); }
  R(g, 0, 160, VMW, 2, "#c9b49a");
  R(g, 0, 190, VMW, 3, "#bba68a"); R(g, 0, 193, VMW, RH - 193, "#7d7f8f");
  for (let x = 10; x < VMW; x += 40) R(g, x, 197, 18, 2, "#f2efe6");
  if (winter) for (let x = 0; x < VMW; x += 9) R(g, x, 189, 6 + (x % 4), 2, "#ffffff");
  signpost(g, 22, "MAP", -1);
  marketGate(g, season);
  lamp(g, 314);
  attic(g, season);
  fountain(g, season);
  tickTock(g, season);
  lamp(g, 1044);
  auctionHouse(g, season);
  tree(g, 1310, 14, season, 0.9);
  return c;
}

// ánh sáng ban đêm: cửa sổ tiệm sáng khi mở, dây đèn cổng chợ, đèn đường
const LIT = [[344, 68, 188, 82], [570, 70, 40, 40], [792, 90, 132, 60], [946, 82, 40, 34]];
const VM_LAMPS = [314, 1044];
export function drawVintageLight(g, cam, vw, min, season, open) {
  const d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return;
  g.fillStyle = `rgba(22,26,66,${d * 0.9})`; g.fillRect(0, 0, vw, RH);
  if (d < 0.2) return;
  const k = Math.min(1, (d - 0.2) * 3);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const x of VM_LAMPS) {
    const lx = x - cam; if (lx < -80 || lx > vw + 80) continue;
    const gr = g.createRadialGradient(lx, 14, 2, lx, 90, 100);
    gr.addColorStop(0, `rgba(255,210,130,${0.45 * k})`); gr.addColorStop(1, "rgba(255,210,130,0)");
    g.fillStyle = gr; g.fillRect(lx - 100, 0, 200, 200);
  }
  g.restore();
  if (open) for (const [x, y, w, h] of LIT) { g.fillStyle = `rgba(255,214,130,${0.6 * k})`; g.fillRect(x - cam, y, w, h); }
  g.fillStyle = `rgba(255,236,170,${k})`;
  for (const [x, y] of BULBS) g.fillRect(x - cam - 1, y, 3, 4);
  for (const x of VM_LAMPS) { g.fillStyle = `rgba(255,244,190,${k})`; g.fillRect(x - cam - 6, 8, 12, 12); }
}

// ---------- hai tiệm bên trong: dùng lại phòng Lumi Boutique / Lumi Sparkle, đổi màu theo khu (giữ vùng chạm) ----------
export const ATTIC_THEME = { wall: "#f6e9d8", stripe: "#ead6bf", trim: "#8a3a4a", wains: "#d9b49a", door: "#7a4e30", sign: "VELVET ATTIC", signCol: "#8a3a4a", signX: 524,
  counter: "#c98d5e", counterD: "#7a4e30", mark: "#8a3a4a" };
export const TICK_THEME = { wall: "#eef0e2", stripe: "#dfe3cc", trim: "#4a6a4a", wains: "#cdd5b8", door: "#4a6a4a", sign: "TICK TOCK SHOES", signCol: "#4a6a4a", signX: 470,
  shelf1: "#d9b49a", shelf2: "#c9a0b0", counter: "#a8704a", counterD: "#4a6a4a", bench: "#8a3a4a", heel: "#e8d6b8" };
// chủ hai tiệm (Clair đặt tên 06/12): Yena ở Velvet Attic, Daizy ở Tick Tock Shoes; vẽ bằng drawLina như chủ Lumi Home
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
export const ATTIC_KEEPER = { ...BLANK, skin: "#ffe1cf", eye: "#6b4433", hair: { id: "bunLow", color: "#2c2638" },
  dress: { id: "laceDress", colors: ["#8a3a4a"] }, socks: { id: "opaque", colors: ["#3a2a3a"] }, shoes: { id: "mjHeels", colors: ["#3a2a2a"] }, necklace: { id: "pearl" }, earrings: { id: "pearlStud" } };
export const TICK_KEEPER = { ...BLANK, skin: "#c98d5e", eye: "#3a2a1a", hair: { id: "flip", color: "#4a3328" },
  top: { id: "sweatervest", colors: ["#7f9a6a"] }, bottom: { id: "wideLeg", colors: ["#7a4e30"] }, shoes: { id: "oxford" }, hat: { id: "newsboy", colors: ["#7a4e30"] }, glasses: { id: "oval" } };
