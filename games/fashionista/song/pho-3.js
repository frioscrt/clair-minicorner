// Đợt 3 phiên 3.4: phố Vintage Market (mở ở cấp 2). Chợ đồ cũ nhìn ngang, đi tới bằng bản đồ.
// Trái sang phải: biển chỉ đường (mở bản đồ) · cổng chợ VINTAGE MARKET + sạp đồ cổ của Hazel · tiệm quần áo VELVET ATTIC
// · đài phun nước + ghế · tiệm giày TICK TOCK SHOES (đồng hồ to trên mái) · nhà đấu giá AUCTION (PR B mới mở) · cây.
// Vẽ lại 06/12 theo ảnh ChatGPT tờ 14 (tham-khao/canh/14-vintage-market.png), luật ở thiet-ke/luat-ve-chung.md; vùng chạm giữ nguyên.
// Toạ độ như phố chính: rộng VMW, cao RH, vỉa hè ở B. Trời, mây, biển xa dùng chung drawStreetSky.
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { R, tree, snowCap, pixText, pixWidth } from "./pho.js";
import { ramp, box, inset, ball, E, P, put } from "./ve.js";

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

const WAL = "#7a4e30", BURG = "#8a3a4a", CREAM = "#fff3e0", BRASS = "#d9a441", SAGE = "#7f9a6a", IRON = "#3e4658", LEAF = "#5f9a52";
const FLOWER = ["#ff9fb8", "#f07a9a", "#fff6ea", "#ffb8cc", "#e8607e"], WFLOWER = ["#ffffff", "#d94a5a", "#ffffff", "#e6eef8"];

// ---------- mảnh vẽ dùng chung ----------
// tường gạch: hàng 6 điểm ảnh, mạch so le, thỉnh thoảng một viên sáng/tối hơn
function brick(g, x, y, w, h, base) {
  const r = ramp(base); R(g, x, y, w, h, r.b);
  for (let yy = y, k = 0; yy < y + h; yy += 6, k++) {
    R(g, x, yy + 5, w, 1, r.d);
    for (let xx = x + (k % 2) * 7; xx < x + w; xx += 14) { R(g, xx, yy, 1, 5, r.d); const n = (xx * 7 + yy * 13) % 11; if (n === 0) R(g, xx + 1, yy, 13, 5, r.l); else if (n === 5) R(g, xx + 1, yy, 13, 5, r.dd); }
  }
}
// chùm hoa: lá xanh đậm + bông hoa hồng/kem 2×2 dày (đông: lá thông + tuyết + quả đỏ)
function flowers(g, x, y, w, h, winter, seed = 1) {
  const cols = winter ? WFLOWER : FLOWER, lf = ramp(winter ? "#4f7f5a" : "#4a8a48");
  for (let i = 0; i < w; i += 4) ball(g, x + i + 2, y + h * 0.55 + ((i * seed) % 3), 3.5, Math.max(2, h * 0.45), lf, false);
  for (let i = 0, n = Math.round(w * h / 9); i < n; i++) {
    const fx = x + ((i * 37 * seed + i * i) % Math.max(1, w - 1)), fy = y + 1 + ((i * 23 + seed * 5) % Math.max(1, h - 4)), c = cols[(i * 3 + seed) % cols.length], r = ramp(c);
    R(g, fx, fy, 3, 2, r.b); R(g, fx + 1, fy - 1, 1, 4, r.b); P(g, fx + 1, fy, winter ? r.d : "#ffd86b");
  }
}
// dây thường xuân rủ dọc tường
function ivy(g, x, y0, y1, winter) {
  const lf = ramp(winter ? "#5a7a5a" : "#4f8a4a");
  for (let y = y0; y < y1; y += 4) { const dx = Math.round(Math.sin(y / 11) * 3); ball(g, x + dx - 2, y, 2.5, 2, lf, false); ball(g, x + dx + 2, y + 2, 2.5, 2, lf, false); if (y % 12 === 0) P(g, x + dx, y, lf.h); }
}
// mái bạt sọc có mép vỏ sò
function awning(g, x, y, w, a, b, winter) {
  const ra = ramp(a), rb = ramp(b);
  R(g, x - 2, y - 3, w + 4, 3, ra.o);
  for (let i = 0; i < w; i += 16) { R(g, x + i, y, 8, 12, ra.b); R(g, x + i + 8, y, 8, 12, rb.b); R(g, x + i, y, 8, 2, ra.l); R(g, x + i + 8, y, 8, 2, rb.l); R(g, x + i, y + 10, 16, 2, "rgba(60,20,30,.12)"); }
  for (let i = 0; i < w; i += 16) { E(g, x + i + 4, y + 12, 4, 3.5, ra.b); E(g, x + i + 12, y + 12, 4, 3.5, rb.d); }
  for (let i = 0; i < w; i += 8) P(g, x + i, y + 12, ra.o);
  if (winter) snowCap(g, x - 2, y - 2, w + 4);
}
// bảng hiệu đồng: nền màu, viền đồng hai lớp, đinh tán bốn góc, hai đầu cong
function plaque(g, cx, y, text, bg, fg = CREAM, k = 2) {
  const tw = pixWidth(text, k), w = tw + 24, h = 7 * k + 12, x = Math.round(cx - w / 2), r = ramp(bg), br = ramp(BRASS);
  R(g, x - 3, y - 3, w + 6, h + 6, br.o); R(g, x - 2, y - 2, w + 4, h + 4, br.b); R(g, x - 2, y - 2, w + 4, 1, br.h); R(g, x - 2, y + h + 1, w + 4, 1, br.d);
  for (const sx of [x - 7, x + w + 3]) { R(g, sx, y + h / 2 - 4, 4, 8, br.o); R(g, sx + (sx < x ? 1 : 0), y + h / 2 - 3, 3, 6, br.b); }
  R(g, x, y, w, h, r.b); R(g, x, y, w, 1, r.l); R(g, x, y + h - 1, w, 1, r.d);
  R(g, x + 3, y + 3, w - 6, 1, br.d); R(g, x + 3, y + h - 4, w - 6, 1, br.d);
  for (const [px, py] of [[x + 3, y + 5], [x + w - 5, y + 5], [x + 3, y + h - 7], [x + w - 5, y + h - 7]]) R(g, px, py, 2, 2, br.l);
  pixText(g, text, x + 12, y + 6, fg, k);
}
// cửa vòm: khung đá kem, cánh gỗ, ô kính vòm 2×2, tay nắm đồng
function archDoor(g, cx, top, w, col, frame = CREAM) {
  const r = ramp(col), fr = ramp(frame), hw = w / 2, rad = hw;
  for (let y = top - 5; y < 160; y++) { const dy = top + rad - y, k = dy > 0 ? Math.sqrt(Math.max(0, 1 - (dy / (rad + 5)) ** 2)) : 1, h = Math.round((hw + 5) * k); R(g, cx - h, y, h * 2, 1, y === top - 5 ? fr.o : fr.b); }
  for (let y = top - 5; y < 160; y++) { const dy = top + rad - y, k = dy > 0 ? Math.sqrt(Math.max(0, 1 - (dy / (rad + 5)) ** 2)) : 1, h = Math.round((hw + 5) * k); if (h > 0) { P(g, cx - h, y, fr.o); P(g, cx + h - 1, y, fr.o); } }
  R(g, cx - 2, top - 5, 4, 5, fr.h);    // đá khoá đỉnh vòm
  for (let y = top; y < 160; y++) { const dy = top + rad - y, k = dy > 0 ? Math.sqrt(Math.max(0, 1 - (dy / rad) ** 2)) : 1, h = Math.round(hw * k); if (h > 0) R(g, cx - h, y, h * 2, 1, r.b); }
  R(g, cx - hw, top + rad, 2, 160 - top - rad, r.l); R(g, cx + hw - 2, top + rad, 2, 160 - top - rad, r.d);
  // ô kính vòm
  const gr = rad - 5, gy = top + 5, gb = top + rad + 14;
  for (let y = gy; y < gb; y++) { const dy = gy + gr - y, k = dy > 0 ? Math.sqrt(Math.max(0, 1 - (dy / gr) ** 2)) : 1, h = Math.round(gr * k); if (h > 0) R(g, cx - h, y, h * 2, 1, y < gy + gr ? "#bfe0ea" : "#cfe8f0"); }
  R(g, cx - 1, gy, 2, gb - gy, r.b); R(g, cx - gr, gy + gr, gr * 2, 2, r.b); R(g, cx - gr + 3, gy + gr + 4, 3, 1, "#ffffff"); R(g, cx - gr + 3, gy + gr + 6, 2, 1, "#ffffff");
  inset(g, cx - hw + 5, gb + 6, w - 10, 160 - gb - 12, ramp(r.l));
  R(g, cx + hw - 9, gb + 2, 4, 3, ramp(BRASS).b); P(g, cx + hw - 9, gb + 2, ramp(BRASS).h);
}
// đồng hồ tròn mặt kem, kim chỉ 10:10
function clockFace(g, cx, cy, rad, rim = BRASS) {
  E(g, cx, cy, rad + 3, rad + 3, ramp(rim).o); E(g, cx, cy, rad + 2, rad + 2, ramp(rim).b); E(g, cx - 0.5, cy - 0.5, rad + 1, rad + 1, ramp(rim).l); E(g, cx, cy, rad, rad, CREAM);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; P(g, Math.round(cx + Math.cos(a) * (rad - 2)), Math.round(cy + Math.sin(a) * (rad - 2)), "#5a3a4a"); }
  g.strokeStyle = "#5a3a4a"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx - rad * 0.45, cy - rad * 0.3); g.moveTo(cx, cy); g.lineTo(cx + rad * 0.55, cy - rad * 0.45); g.stroke();
  R(g, cx - 1, cy - 1, 3, 3, BURG);
}
// dây đèn tròn vắt ngang (sáng khi tối ở drawVintageLight)
const BULBS = [];
function bulbs(g, x0, x1, y, sag) {
  g.strokeStyle = "#5a3a4a"; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); g.stroke();
  for (let x = x0 + 10; x < x1 - 6; x += 18) {
    const k = (x - x0) / (x1 - x0), yy = Math.round(y + 4 * sag * k * (1 - k)) + 1;
    R(g, x - 1, yy, 3, 2, "#8a6a3a"); ball(g, x, yy + 4, 2.5, 3, ramp("#ffe48a")); BULBS.push([x, yy + 2]);
  }
}
// đèn đường sắt kiểu cũ: chân loe, cột, lồng đèn kính (sáng ở drawVintageLight)
function vLamp(g, x, winter) {
  const ir = ramp(IRON);
  R(g, x - 7, B - 6, 14, 6, ir.o); R(g, x - 6, B - 6, 12, 5, ir.b); R(g, x - 4, B - 14, 8, 8, ir.b); R(g, x - 4, B - 14, 2, 8, ir.l);
  R(g, x - 2, 70, 4, B - 84, ir.b); R(g, x - 2, 70, 1, B - 84, ir.l);
  for (const y of [100, 130]) R(g, x - 3, y, 6, 3, ir.d);
  R(g, x - 5, 66, 10, 4, ir.b);
  R(g, x - 7, 48, 14, 18, ir.o); R(g, x - 6, 49, 12, 16, "#ffe6a0"); R(g, x - 6, 49, 12, 3, "#fff6d0"); R(g, x - 1, 49, 2, 16, ir.d);
  g.fillStyle = ir.b; g.beginPath(); g.moveTo(x - 10, 49); g.lineTo(x, 40); g.lineTo(x + 10, 49); g.fill(); R(g, x - 10, 48, 20, 2, ir.d);
  R(g, x - 1, 35, 2, 5, ir.b); R(g, x - 2, 33, 4, 3, ir.l);
  if (winter) R(g, x - 8, 45, 16, 2, "#ffffff");
}
// biển chỉ đường gỗ hình mũi tên (chạm thì mở bản đồ)
function woodSign(g, x, text) {
  const wd = ramp("#a8704a"), w = pixWidth(text, 2) + 16, bx = x - 12, y = 124;
  box(g, x - 2, y - 6, 5, B - y + 6, ramp("#8a5a3a")); R(g, x - 6, B - 4, 13, 4, "#6a4430");
  g.fillStyle = wd.o; g.beginPath(); g.moveTo(bx - 11, y + 10); g.lineTo(bx, y - 1); g.lineTo(bx + w + 1, y - 1); g.lineTo(bx + w + 1, y + 21); g.lineTo(bx, y + 21); g.fill();
  g.fillStyle = wd.b; g.beginPath(); g.moveTo(bx - 9, y + 10); g.lineTo(bx, y); g.lineTo(bx + w, y); g.lineTo(bx + w, y + 20); g.lineTo(bx, y + 20); g.fill();
  R(g, bx, y, w, 1, wd.l); R(g, bx, y + 19, w, 1, wd.d); R(g, bx + 2, y + 9, w - 4, 1, "rgba(90,50,30,.25)");
  pixText(g, text, bx + 6, y + 5, CREAM, 2);
}
// lan can sắt + bụi cây dọc bờ biển phía sau (nhà che gần hết, chỉ lộ ở khe giữa)
function seaRail(g, winter) {
  const ir = ramp("#4a5068");
  R(g, 0, 150, VMW, 10, "#c9bba4"); R(g, 0, 150, VMW, 1, "#ddd0ba");
  R(g, 0, 124, VMW, 3, ir.b); R(g, 0, 124, VMW, 1, ir.l); R(g, 0, 144, VMW, 2, ir.b);
  for (let x = 2; x < VMW; x += 5) R(g, x, 127, 1, 23, ir.d);
  for (let x = 10; x < VMW; x += 40) { R(g, x - 2, 120, 4, 30, ir.b); ball(g, x, 119, 2.5, 2.5, ir, false); for (let i = 0; i < 4; i++) P(g, x - 4 + i * 3, 134 + (i % 2), ir.l); }
  const hd = ramp(winter ? "#6f8f7a" : "#4f8a4a");
  for (let x = -6; x < VMW; x += 14) ball(g, x, 151 + ((x * 7) % 4), 9, 7, hd, false);
  if (winter) for (let x = -6; x < VMW; x += 14) R(g, x - 6, 144 + ((x * 7) % 4), 12, 2, "#ffffff");
}

// ---------- cổng chợ + sạp đồ cổ (58–302) ----------
function marketGate(g, season) {
  const winter = season === "winter", wd = ramp("#9a6a44"), cr = ramp(CREAM);
  // hai cột gỗ có chân đá
  for (const px of [62, 286]) { box(g, px, 30, 12, B - 30, wd); for (let y = 40; y < B - 10; y += 16) R(g, px + 3, y, 1, 10, wd.d); box(g, px - 3, B - 12, 18, 12, ramp("#cfc2ae")); box(g, px - 2, 26, 16, 6, wd); }
  // vòm gỗ cong
  for (let x = 58; x < 302; x++) { const yy = Math.round(46 - Math.sin((x - 58) / 244 * Math.PI) * 18); R(g, x, yy - 1, 1, 9, wd.o); R(g, x, yy, 1, 7, wd.b); P(g, x, yy, wd.l); P(g, x, yy + 6, wd.d); }
  bulbs(g, 78, 282, 52, 6);
  // bảng tên cong nhẹ, nền kem viền đỏ rượu
  const s = "VINTAGE MARKET", sw = pixWidth(s, 2), bx = Math.round(180 - sw / 2 - 14), bw = sw + 28;
  for (let i = 0; i < bw; i++) { const yy = Math.round(12 - Math.sin(i / bw * Math.PI) * 4); R(g, bx + i, yy - 2, 1, 27, ramp(BURG).o); R(g, bx + i, yy - 1, 1, 25, BURG); R(g, bx + i, yy + 2, 1, 19, cr.b); }
  pixText(g, s, Math.round(180 - sw / 2), 13, BURG, 2);
  R(g, bx + 6, 31, bw - 12, 1, cr.d);
  if (winter) for (let i = 0; i < bw; i++) R(g, bx + i, Math.round(12 - Math.sin(i / bw * Math.PI) * 4) - 4, 1, 3, "#ffffff");
  // vòng hoa trên hai góc cổng và vắt dọc vòm
  flowers(g, 48, 22, 40, 20, winter, 3); flowers(g, 272, 22, 40, 20, winter, 5);
  flowers(g, 56, 42, 20, 24, winter, 7); flowers(g, 284, 42, 20, 24, winter, 2);
  // sạp: mái bạt đỏ rượu–kem, khăn ren, đồ cổ
  for (const x of [108, 280]) box(g, x, 78, 4, 82, wd);
  awning(g, 102, 72, 184, BURG, CREAM, winter);
  box(g, 104, 128, 180, 26, ramp("#a8704a")); for (let x = 110; x < 280; x += 34) inset(g, x, 134, 28, 16, ramp("#94603f"));
  // khăn ren rủ xuống, mép vỏ sò có lỗ ren
  R(g, 100, 124, 188, 4, cr.b); R(g, 100, 124, 188, 1, cr.h);
  for (let x = 100; x < 288; x += 12) { R(g, x, 128, 12, 10, cr.b); E(g, x + 6, 138, 6, 4, cr.b); R(g, x + 5, 131, 2, 2, cr.d); R(g, x + 2, 134, 1, 1, cr.d); R(g, x + 9, 134, 1, 1, cr.d); P(g, x, 138, cr.o); }
  R(g, 104, 154, 180, 6, ramp("#a8704a").d);
  // máy hát: hộp gỗ + loa kèn đồng
  box(g, 114, 110, 22, 14, ramp("#8a5a3a")); R(g, 114, 116, 22, 1, BRASS); R(g, 124, 98, 2, 12, ramp(BRASS).d);
  const br = ramp(BRASS); g.fillStyle = br.d; g.beginPath(); g.moveTo(124, 100); g.lineTo(140, 80); g.lineTo(150, 92); g.closePath(); g.fill();
  E(g, 145, 86, 6, 8, br.b); E(g, 146, 86, 4, 6, br.d); E(g, 147, 86, 2, 3, "#5a3a2a");
  // đồng hồ để bàn vòm gỗ
  box(g, 156, 106, 18, 18, ramp("#7a4e30")); E(g, 165, 106, 9, 5, "#7a4e30"); clockFace(g, 165, 112, 5);
  // bình hoa hồng
  box(g, 182, 112, 12, 12, ramp(CREAM)); flowers(g, 176, 96, 24, 16, winter, 4);
  // sách đứng
  for (const [x, h, c] of [[204, 22, "#5d84c8"], [209, 20, BURG], [214, 23, SAGE], [219, 19, "#7a4e30"], [224, 21, "#c98d5e"]]) { box(g, x, 124 - h, 5, h, ramp(c), { hi: false }); R(g, x + 1, 124 - h + 3, 3, 1, BRASS); }
  // hộp tròn + mũ rơm ruy băng
  box(g, 234, 110, 26, 14, ramp("#efc8cf")); R(g, 234, 114, 26, 2, BURG);
  E(g, 247, 108, 15, 3, "#d9b06a"); E(g, 247, 103, 8, 6, "#d9b06a"); R(g, 239, 105, 16, 2, BURG); ball(g, 254, 105, 2, 2, ramp("#f07a9a"), false);
  // máy ảnh cũ
  box(g, 264, 112, 16, 12, ramp("#4a4458")); R(g, 264, 115, 16, 1, "#7a7488"); E(g, 272, 118, 4, 4, "#d8d8e0"); E(g, 272, 118, 2.5, 2.5, "#5a7aa0"); P(g, 271, 117, "#ffffff"); R(g, 266, 110, 4, 2, "#4a4458");
  // chậu cẩm tú cầu dưới chân cổng
  box(g, 76, 146, 22, 14, ramp("#b07a50")); flowers(g, 72, 128, 30, 18, winter, 6);
}

// ---------- VELVET ATTIC: nhà gạch mái ngói đỏ rượu có cửa mái, cửa sổ rèm nhung 2 ma-nơ-canh (330–644) ----------
function dressForm(g, mx, col, bow) {
  const r = ramp(col), sk = ramp("#efe0cc");
  R(g, mx - 1, 134, 3, 10, WAL); R(g, mx - 7, 143, 15, 3, WAL);
  R(g, mx - 2, 98, 5, 3, sk.d); E(g, mx, 96, 3, 2, sk.b);
  // áo thân trên, tay phồng
  box(g, mx - 7, 101, 15, 14, r); ball(g, mx - 8, 104, 3, 3, r, false); ball(g, mx + 8, 104, 3, 3, r, false); R(g, mx - 3, 101, 7, 2, CREAM);
  // chân váy xoè có nếp
  for (let i = 0; i < 20; i++) { const hw = 7 + Math.round(i * 0.55); R(g, mx - hw, 115 + i, hw * 2 + 1, 1, i % 6 === 0 ? r.l : r.b); }
  for (let x = mx - 15; x <= mx + 15; x += 5) R(g, x, 122, 1, 13, r.d);
  R(g, mx - 7, 114, 15, 2, bow); ball(g, mx - 3, 114, 2, 2, ramp(bow), false); ball(g, mx + 3, 114, 2, 2, ramp(bow), false);
}
function attic(g, season) {
  const winter = season === "winter", cr = ramp(CREAM), roof = ramp("#7a2e3c");
  brick(g, 334, 38, 306, 122, "#b4574a");
  // mái ngói + ống khói + cửa mái
  for (const cx of [378, 600]) { brick(g, cx - 8, 6, 16, 30, "#a04a42"); box(g, cx - 10, 4, 20, 4, ramp("#8a3a3a")); if (winter) snowCap(g, cx - 10, 4, 20); }
  g.fillStyle = roof.o; g.beginPath(); g.moveTo(330, 40); g.lineTo(350, 16); g.lineTo(624, 16); g.lineTo(644, 40); g.fill();
  g.fillStyle = roof.b; g.beginPath(); g.moveTo(333, 38); g.lineTo(352, 18); g.lineTo(622, 18); g.lineTo(641, 38); g.fill();
  for (let y = 22, k = 0; y < 38; y += 4, k++) { const ins = Math.round((38 - y) * 1.0); R(g, 333 + ins, y, 308 - ins * 2, 1, roof.d); for (let x = 336 + ins + (k % 2) * 4; x < 638 - ins; x += 8) P(g, x, y - 1, roof.l); }
  R(g, 352, 18, 270, 1, roof.l);
  // cửa mái giữa: mái tam giác nhỏ, cửa sổ vòm
  g.fillStyle = roof.o; g.beginPath(); g.moveTo(468, 14); g.lineTo(487, 0); g.lineTo(506, 14); g.fill();
  brick(g, 472, 12, 30, 24, "#b4574a"); R(g, 470, 12, 34, 2, roof.b);
  R(g, 478, 16, 18, 16, cr.b); R(g, 480, 18, 14, 12, "#bfe0ea"); R(g, 486, 18, 2, 12, cr.b); R(g, 480, 23, 14, 2, cr.b); R(g, 481, 19, 2, 1, "#ffffff");
  if (winter) { snowCap(g, 352, 18, 270); R(g, 474, 10, 26, 2, "#ffffff"); }
  // gờ mái kem có răng
  R(g, 330, 38, 314, 5, cr.b); R(g, 330, 38, 314, 1, cr.h); R(g, 330, 42, 314, 1, cr.d); for (let x = 332; x < 642; x += 6) R(g, x, 43, 3, 2, cr.d);
  // trụ góc
  for (const x of [334, 632]) { R(g, x, 45, 8, 115, "#9a4a40"); R(g, x, 45, 1, 115, "#c0685a"); }
  plaque(g, ATTIC_SIGN_X, 48, "VELVET ATTIC", BURG);
  // cửa sổ lớn: khung kem, rèm nhung buộc dây, hai ma-nơ-canh, hộp mũ
  awning(g, 342, 80, 192, BURG, CREAM, winter);
  R(g, 344, 94, 192, 54, cr.o); R(g, 346, 96, 188, 50, "#5a3a44");
  R(g, 348, 96, 184, 50, "#f4e2cc"); R(g, 348, 96, 184, 2, "#e6cdb2");
  for (const [x0, s] of [[348, 1], [531, -1]]) for (let i = 0; i < 18; i++) { const hh = i < 10 ? 50 : Math.round(50 - (i - 10) * 3); R(g, x0 + s * i, 96, 1, hh, i % 4 === 1 ? ramp(BURG).l : i % 4 === 3 ? ramp(BURG).d : BURG); }
  for (const x of [364, 516]) { R(g, x - 4, 120, 8, 2, BRASS); }
  dressForm(g, 410, "#8fae7a", "#5f8a52"); dressForm(g, 462, "#e9a9b8", "#c96a82");
  box(g, 494, 126, 22, 18, ramp("#e8d6b8")); R(g, 494, 130, 22, 2, BURG); E(g, 505, 126, 11, 3, ramp("#e8d6b8").l);
  for (let i = 0; i < 4; i++) R(g, 500 - i * 4, 102 + i * 9, 2, 8, "rgba(255,255,255,.3)");
  // bệ cửa + hộp hoa
  R(g, 342, 146, 196, 4, cr.b); R(g, 342, 146, 196, 1, cr.h);
  box(g, 346, 150, 188, 9, ramp("#8a5a3a"));
  flowers(g, 344, 138, 192, 14, winter, 3);
  archDoor(g, CLOTHES_DOOR, 82, 42, BURG);
  // thường xuân + hoa leo góc phải
  ivy(g, 626, 44, 158, winter); ivy(g, 638, 56, 150, winter);
  flowers(g, 600, 40, 40, 16, winter, 9);
  R(g, 330, 156, 314, 4, "#7a3a34");
}

// ---------- đài phun nước 2 tầng + ghế gỗ chân sắt (660–776) ----------
function fountain(g, season) {
  const st = ramp("#e2d8c8"), winter = season === "winter", wt = winter ? "#e6eef8" : "#7cc4dc", cx = 702;
  flowers(g, 660, 144, 16, 14, winter, 4);
  E(g, cx, 142, 36, 6, st.o); box(g, cx - 35, 142, 70, 18, st); R(g, cx - 35, 142, 70, 3, st.h); E(g, cx, 143, 31, 3, wt);
  for (let x = cx - 30; x < cx + 30; x += 10) R(g, x, 148, 1, 10, st.d);
  box(g, cx - 5, 118, 10, 24, st); R(g, cx - 7, 136, 14, 4, st.l);
  E(g, cx, 118, 21, 6, st.o); E(g, cx, 117, 20, 5, st.b); E(g, cx, 115, 17, 2.5, wt); R(g, cx - 18, 120, 36, 2, st.d);
  box(g, cx - 3, 100, 6, 16, st); E(g, cx, 100, 10, 3, st.o); E(g, cx, 99, 9, 3, st.b); E(g, cx, 98, 7, 1.5, wt);
  ball(g, cx, 92, 3, 3, st); R(g, cx - 1, 87, 2, 3, st.l);
  if (!winter) {
    for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) R(g, cx + s * (3 + i * 2), 89 + Math.round(i * i * 0.35), 2, 2, "#cfeeff"); for (let i = 0; i < 5; i++) R(g, cx + s * (9 + i), 99 + i * 3, 1, 3, "#bfe8ff"); for (let i = 0; i < 6; i++) R(g, cx + s * (19 + i * 0.7), 120 + i * 3, 1, 3, "#bfe8ff"); }
  } else R(g, cx - 3, 86, 6, 2, "#ffffff");
  // ghế gỗ chân sắt uốn
  const ir = ramp(IRON), wd = ramp("#a8704a");
  for (const x of [744, 772]) { R(g, x, 126, 3, 34, ir.b); for (let i = 0; i < 4; i++) P(g, x + (x < 760 ? -1 - (i % 2) : 3 + (i % 2)), 146 + i * 3, ir.l); }
  for (let i = 0; i < 3; i++) box(g, 742, 125 + i * 5, 34, 3, wd, { hi: false });
  box(g, 740, 141, 38, 4, wd); R(g, 742, 145, 34, 1, ir.b);
  ball(g, 745, 124, 2, 2, ir, false); ball(g, 773, 124, 2, 2, ir, false);
  if (winter) R(g, 740, 139, 38, 2, "#ffffff");
}

// ---------- TICK TOCK SHOES: mái ngói xanh rêu nhọn có đồng hồ to, mặt tiền gạch cam (780–1032) ----------
function tickTock(g, season) {
  const winter = season === "winter", rf = ramp("#6f9a62"), wd = ramp("#8a5a3a"), cr = ramp(CREAM);
  brick(g, 782, 40, 246, 120, "#c07250");
  for (const x of [782, 1020]) { R(g, x, 40, 8, 120, wd.b); R(g, x, 40, 2, 120, wd.l); }
  // mái nhọn ngói vảy cá
  g.fillStyle = rf.o; g.beginPath(); g.moveTo(770, 46); g.lineTo(904, -6); g.lineTo(1038, 46); g.lineTo(1030, 46); g.lineTo(904, 6); g.lineTo(778, 46); g.fill();
  for (let y = 0; y < 46; y++) { const hw = Math.round((y + 6) / 52 * 134), iw = Math.max(0, Math.round((y - 6) / 40 * 126)); R(g, 904 - hw, y, hw - iw, 1, y % 5 === 0 ? rf.d : rf.b); R(g, 904 + iw, y, hw - iw, 1, y % 5 === 0 ? rf.d : rf.b); for (let x = 904 - hw + (y % 10 < 5 ? 0 : 3); x < 904 - iw; x += 6) if (y % 5 === 4) P(g, x, y, rf.l); for (let x = 904 + iw + (y % 10 < 5 ? 0 : 3); x < 904 + hw; x += 6) if (y % 5 === 4) P(g, x, y, rf.l); }
  // đầu hồi gạch + đồng hồ to
  for (let y = 6; y < 46; y++) { const iw = Math.max(0, Math.round((y - 6) / 40 * 126)); if (iw > 0) R(g, 904 - iw, y, iw * 2, 1, ((y / 6) | 0) % 2 ? "#c07250" : "#b86a48"); }
  for (let y = 12; y < 46; y += 6) { const iw = Math.round((y - 6) / 40 * 126); R(g, 904 - iw, y, iw * 2, 1, ramp("#c07250").d); }
  clockFace(g, 904, 30, 12, "#7a4e30");
  if (winter) { g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(772, 44); g.lineTo(904, -4); g.lineTo(1036, 44); g.lineTo(1030, 44); g.lineTo(904, 2); g.lineTo(778, 44); g.fill(); }
  R(g, 776, 46, 258, 3, wd.d);
  plaque(g, TICK_SIGN_X, 54, "TICK TOCK SHOES", "#3f5f45");
  awning(g, 788, 86, 208, "#5f8a5a", CREAM, winter);
  // tủ kính: khung gỗ, 3 tầng kệ gỗ, giày cỡ to
  R(g, 790, 100, 140, 56, wd.o); R(g, 792, 102, 136, 52, wd.b); R(g, 796, 104, 128, 46, "#f6ead6");
  for (const y of [119, 134, 149]) { R(g, 796, y, 128, 3, wd.l); R(g, 796, y + 3, 128, 1, wd.d); }
  const shoe = (x, y, c, kind) => { const r = ramp(c); g.save(); g.translate(x, y - 16); put(g, 22, 16, (t) => {
    if (kind === 1) { R(t, 1, 0, 8, 11, r.b); R(t, 1, 0, 2, 11, r.l); R(t, 1, 1, 8, 1, r.d); }
    R(t, 0, 9, 7, 5, r.b); R(t, 5, 11, 13, 3, r.b); E(t, 17, 12.5, 4, 2.5, r.b); R(t, 1, 9, 3, 1, r.l); R(t, 8, 11, 6, 1, r.l);
    if (kind === 2) { R(t, 7, 10, 1, 2, r.dd); R(t, 3, 9, 10, 1, r.d); } else if (kind === 0) R(t, 6, 10, 5, 1, r.dd);
    R(t, 0, 14, 21, 2, kind === 1 ? "#4a3428" : "#6a4430"); R(t, 0, 14, 4, 2, "#4a3428");
  }, { M: 2 }); g.restore(); };
  [[800, 119, "#8a5a3a", 1], [826, 119, "#5a3a2a", 1], [866, 119, "#b07a50", 1], [894, 119, "#7a2e3c", 1]].forEach(([x, y, c, b]) => shoe(x, y, c, b));
  [[800, 134, "#4a3a3a", 0], [830, 134, "#c98d5e", 0], [864, 134, "#fff3e0", 0], [896, 134, "#7a4e30", 0]].forEach(([x, y, c, b]) => shoe(x, y, c, b));
  [[802, 149, "#e9a9b8", 2], [832, 149, "#8a3a4a", 2], [862, 149, "#e9a9b8", 2], [894, 149, "#4a3a3a", 2]].forEach(([x, y, c, b]) => shoe(x, y, c, b));
  R(g, 796, 104, 128, 1, "#ffffff"); for (let i = 0; i < 3; i++) R(g, 916 - i * 4, 106 + i * 7, 2, 6, "rgba(255,255,255,.35)");
  R(g, 788, 154, 144, 4, cr.b); R(g, 788, 154, 144, 1, cr.h);
  archDoor(g, SHOES_DOOR, 96, 42, "#4a7a52", "#e8dcc4");
  // bảng phấn chữ A vẽ chiếc giày
  const ch = ramp("#8a5a3a");
  g.fillStyle = ch.o; g.beginPath(); g.moveTo(1000, 128); g.lineTo(1022, 128); g.lineTo(1028, 160); g.lineTo(994, 160); g.fill();
  g.fillStyle = ch.b; g.beginPath(); g.moveTo(1001, 129); g.lineTo(1021, 129); g.lineTo(1026, 159); g.lineTo(996, 159); g.fill();
  R(g, 1002, 132, 18, 22, "#3e4a44"); R(g, 1006, 144, 10, 3, "#f6ead6"); R(g, 1006, 140, 4, 4, "#f6ead6"); R(g, 1005, 136, 12, 1, "#cfe0c8"); P(g, 1014, 142, "#f6ead6");
  R(g, 778, 156, 256, 4, ramp("#c07250").dd);
}

// ---------- nhà đấu giá AUCTION: đá kem, trán tường có hoa văn, cột, cửa vòm gỗ đôi, bậc thềm (1056–1296) ----------
function auctionHouse(g, season) {
  const winter = season === "winter", st = ramp("#efe3cf"), wd = ramp("#7a4a34"), br = ramp(BRASS);
  R(g, 1060, 30, 232, 130, st.b);
  for (let y = 36; y < 150; y += 8) R(g, 1060, y, 232, 1, st.d);
  // trán tường tam giác + hoa văn cuộn
  g.fillStyle = st.o; g.beginPath(); g.moveTo(1052, 26); g.lineTo(AUCTION_X, -2); g.lineTo(1308, 26); g.fill();
  g.fillStyle = st.b; g.beginPath(); g.moveTo(1058, 24); g.lineTo(AUCTION_X, 1); g.lineTo(1302, 24); g.fill();
  g.fillStyle = st.l; g.beginPath(); g.moveTo(1072, 22); g.lineTo(AUCTION_X, 5); g.lineTo(1288, 22); g.fill();
  for (const s of [-1, 1]) { for (let i = 0; i < 14; i++) P(g, AUCTION_X + s * (4 + i), 16 - Math.round(Math.sin(i / 13 * Math.PI) * 4), st.d); E(g, AUCTION_X + s * 19, 17, 2, 2, st.d); }
  E(g, AUCTION_X, 15, 4, 4, st.d); E(g, AUCTION_X, 14, 2.5, 2.5, st.h);
  if (winter) { g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(1052, 25); g.lineTo(AUCTION_X, -3); g.lineTo(1308, 25); g.lineTo(1308, 27); g.lineTo(AUCTION_X, 0); g.lineTo(1052, 27); g.fill(); }
  box(g, 1052, 24, 256, 6, st); for (let x = 1054; x < 1306; x += 6) R(g, x, 30, 3, 2, st.d);
  // trụ hai bên + hai cột tròn cạnh cửa
  for (const x of [1068, 1284]) { box(g, x - 8, 32, 16, 120, st); R(g, x - 10, 32, 20, 4, st.l); for (let y = 40; y < 148; y += 9) R(g, x - 3, y, 1, 7, st.d); R(g, x + 2, 40, 1, 108, st.d); }
  for (const x of [1120, 1240]) { box(g, x - 6, 40, 12, 112, st); R(g, x - 8, 36, 16, 5, st.l); R(g, x - 8, 148, 16, 4, st.d); R(g, x - 2, 44, 1, 104, st.d); R(g, x + 3, 44, 1, 104, st.l); }
  plaque(g, AUCTION_X, 38, "AUCTION", BURG);
  // vòm cửa đá có đá khoá, cánh gỗ đôi, búa đấu giá đồng phía trên
  const top = 70, rad = 30;
  for (let y = top - 6; y < 156; y++) { const dy = top + rad - y, k = dy > 0 ? Math.sqrt(Math.max(0, 1 - (dy / (rad + 6)) ** 2)) : 1, h = Math.round((rad + 6) * k); R(g, AUCTION_X - h, y, h * 2, 1, st.d); }
  R(g, AUCTION_X - 4, top - 8, 8, 8, st.h); R(g, AUCTION_X - 4, top - 8, 8, 1, st.o);
  for (let y = top; y < 156; y++) { const dy = top + rad - y, k = dy > 0 ? Math.sqrt(Math.max(0, 1 - (dy / rad) ** 2)) : 1, h = Math.round(rad * k); if (h > 0) { R(g, AUCTION_X - h, y, h * 2, 1, wd.b); P(g, AUCTION_X - h, y, wd.o); P(g, AUCTION_X + h - 1, y, wd.o); } }
  R(g, AUCTION_X - 1, top + 4, 2, 152 - top, wd.o);
  for (const s of [-1, 1]) { inset(g, AUCTION_X + (s < 0 ? -24 : 5), top + 30, 19, 22, ramp(wd.l)); inset(g, AUCTION_X + (s < 0 ? -24 : 5), top + 58, 19, 24, ramp(wd.l)); }
  R(g, AUCTION_X - 5, top + 56, 3, 6, br.b); R(g, AUCTION_X + 2, top + 56, 3, 6, br.b);
  g.save(); g.translate(AUCTION_X - 2, top + 14); g.rotate(-0.5); R(g, -8, -4, 14, 7, br.d); R(g, -8, -4, 14, 2, br.l); R(g, -2, 3, 3, 14, br.b); g.restore();
  // chậu đồng cây cắt tỉa hình nón
  for (const x of [1094, 1266]) {
    box(g, x - 9, 148, 18, 6, br); E(g, x, 142, 10, 7, br.d); E(g, x, 141, 9, 6, br.b); R(g, x - 10, 135, 20, 3, br.l); box(g, x - 5, 152, 10, 8, br);
    const tr = ramp(winter ? "#6f8f7a" : "#4f9a5a"); ball(g, x, 122, 11, 13, tr); ball(g, x, 104, 8, 9, tr); ball(g, x, 92, 4, 4, tr);
    if (winter) { R(g, x - 6, 110, 12, 2, "#ffffff"); R(g, x - 3, 88, 6, 2, "#ffffff"); }
  }
  // bậc thềm 3 bậc
  for (let i = 0; i < 3; i++) box(g, AUCTION_X - 38 - i * 6, 148 + i * 4, 76 + i * 12, 4, st, { hi: false });
}

export function drawVintage(season = "spring") {
  BULBS.length = 0;
  const c = document.createElement("canvas"); c.width = VMW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  seaRail(g, winter);
  // vỉa hè lát đá kem có viền gạch, lòng đường
  R(g, 0, 160, VMW, 30, "#e6d8c2");
  for (let y = 162, k = 0; y < 186; y += 8, k++) for (let x = (k % 2) * 10; x < VMW; x += 20) { R(g, x, y, 18, 6, "#dccab0"); R(g, x, y, 18, 1, "#f0e4d2"); R(g, x + 18, y, 2, 7, "#cdb898"); }
  R(g, 0, 160, VMW, 2, "#c9b49a");
  for (let x = 0; x < VMW; x += 10) { R(g, x, 186, 9, 4, "#b8735a"); R(g, x, 186, 9, 1, "#cc8a70"); }
  R(g, 0, 190, VMW, 3, "#a89478"); R(g, 0, 193, VMW, RH - 193, "#7d7f8f");
  for (let x = 10; x < VMW; x += 40) R(g, x, 197, 18, 2, "#f2efe6");
  if (winter) for (let x = 0; x < VMW; x += 9) R(g, x, 185, 6 + (x % 4), 2, "#ffffff");
  woodSign(g, 22, "MAP");
  marketGate(g, season);
  vLamp(g, 314, winter);
  attic(g, season);
  fountain(g, season);
  tickTock(g, season);
  vLamp(g, 1044, winter);
  auctionHouse(g, season);
  tree(g, 1310, 14, season, 0.9);
  return c;
}

// ánh sáng ban đêm: cửa sổ tiệm sáng khi mở, dây đèn cổng chợ, đèn đường
const LIT = [[348, 96, 184, 50], [575, 92, 30, 24], [796, 104, 128, 46], [951, 106, 30, 24]];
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
    const gr = g.createRadialGradient(lx, 56, 2, lx, 110, 100);
    gr.addColorStop(0, `rgba(255,210,130,${0.45 * k})`); gr.addColorStop(1, "rgba(255,210,130,0)");
    g.fillStyle = gr; g.fillRect(lx - 100, 0, 200, 200);
  }
  g.restore();
  if (open) for (const [x, y, w, h] of LIT) { g.fillStyle = `rgba(255,214,130,${0.6 * k})`; g.fillRect(x - cam, y, w, h); }
  g.fillStyle = `rgba(255,236,170,${k})`;
  for (const [x, y] of BULBS) g.fillRect(x - cam - 1, y, 3, 4);
  for (const x of VM_LAMPS) { g.fillStyle = `rgba(255,244,190,${k})`; g.fillRect(x - cam - 6, 49, 12, 16); }
}

// ---------- hai tiệm bên trong: vẽ ở song/tiem-3.js (drawAttic, drawTick) ----------
// chủ hai tiệm (Clair đặt tên 06/12): Yena ở Velvet Attic, Daizy ở Tick Tock Shoes; vẽ bằng drawLina như chủ Lumi Home
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
export const ATTIC_KEEPER = { ...BLANK, skin: "#ffe1cf", eye: "#6b4433", hair: { id: "bunLow", color: "#2c2638" },
  dress: { id: "laceDress", colors: ["#8a3a4a"] }, socks: { id: "opaque", colors: ["#3a2a3a"] }, shoes: { id: "mjHeels", colors: ["#3a2a2a"] }, necklace: { id: "pearl" }, earrings: { id: "pearlStud" } };
export const TICK_KEEPER = { ...BLANK, skin: "#c98d5e", eye: "#3a2a1a", hair: { id: "flip", color: "#4a3328" },
  top: { id: "sweatervest", colors: ["#7f9a6a"] }, bottom: { id: "wideLeg", colors: ["#7a4e30"] }, shoes: { id: "oxford" }, hat: { id: "newsboy", colors: ["#7a4e30"] }, glasses: { id: "oval" } };
