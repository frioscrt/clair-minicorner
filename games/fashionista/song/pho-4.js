// Đợt 3 phiên 3.5a: phố Boho Beach (mở ở cấp 3). Lối đi gỗ dọc bãi biển nhìn ngang, đi tới bằng bản đồ.
// Trái sang phải: biển chỉ đường gỗ trôi dạt (mở bản đồ) · cổng BOHO BEACH + chòi macramé của Willow · tiệm quần áo DRIFTWOOD
// · hai cây dừa + võng · tiệm giày SANDY TOES · bãi cát: đống lửa trại + ghế cứu hộ (3.5b: rương ẩn).
// Vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md; có ảnh ChatGPT tờ 15 thì vẽ lại (giữ vùng chạm).
// Toạ độ như phố Vintage: rộng BBW, cao RH, chân Lina ở B. Trời, mây, biển xa dùng chung drawStreetSky.
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { R, snowCap, pixText, pixWidth } from "./pho.js";
import { ramp, box, inset, ball, E, P, put } from "./ve.js";
import { artOf } from "./ban-ve.js";
import { drawBeachNew } from "./pho-4-moi.js";

// C3.3 (08/12): phố nới từ 1320 ra 1620 để đặt quầy nước ép của Coral sau ghế cứu hộ (tờ 46). Mọi toạ độ cũ giữ nguyên.
export const BBW = 1620;
export const JUICE_X = 1460, CORAL_X = 1440;     // giữa quầy nước ép · chỗ Coral đứng sau quầy (quầy vẽ ở song/mo-dau-3.js juiceBack/juiceFront)
export const BB_WALK = [24, BBW - 24];
export const BB_IN = 76;                          // đi bản đồ sang thì đứng ở đây (ngay sau biển chỉ đường)
export const HUT_X = 200;                         // Willow đứng sau chòi
export const DRIFT_SIGN_X = 486, SANDY_SIGN_X = 904, FIRE_X = 1150;
export const BB_SPOTS = {
  bmap:    { x0: 0,    x1: 46,   y0: 100, go: 40 },     // biển chỉ đường: mở bản đồ
  hut:     { x0: 100,  x1: 290,  y0: 60,  go: 150 },    // chòi macramé (Willow đứng thì nói chuyện, vắng thì Lina ngắm)
  bclothes:{ x0: 334,  x1: 640,  y0: 0,   go: 590 },    // DRIFTWOOD
  hammock: { x0: 660,  x1: 770,  y0: 60,  go: 715 },
  bshoes:  { x0: 776,  x1: 1030, y0: 0,   go: 966 },    // SANDY TOES
  bonfire: { x0: 1090, x1: 1210, y0: 110, go: 1110 },
  tower:   { x0: 1220, x1: 1300, y0: 0,   go: 1250 },
  juice:   { x0: 1336, x1: 1600, y0: 20,  go: 1440 },    // C3.3: quầy nước ép (Coral đứng quầy thì gọi món / nói chuyện)
};
export const DRIFT_DOOR = 590, SANDY_DOOR = 966;

const SAND = "#f1dcae", WOODW = "#efe6d6", DRIFT = "#b9a388", STRAW = "#d9b06a", TEAL = "#3fa3a0", CORAL = "#f08a7a", TERRA = "#c9734a", SAGE = "#8fae7a", CREAM = "#fff3e0", ROPE = "#c9a46a";

// ---------- mảnh vẽ dùng chung ----------
// tường ván quét vôi trắng: ván dọc 8 điểm, mạch tối, thỉnh thoảng một ván ngả kem
export function planks(g, x, y, w, h, base = WOODW) {
  const r = ramp(base); R(g, x, y, w, h, r.b);
  for (let xx = x, k = 0; xx < x + w; xx += 8, k++) { R(g, xx, y, 1, h, r.d); if (k % 5 === 2) R(g, xx + 1, y, 7, h, r.l); if (k % 7 === 4) R(g, xx + 1, y, 7, h, shadeOf(base)); for (let yy = y + 6 + (k * 13) % 17; yy < y + h; yy += 29) P(g, xx + 4, yy, r.dd); }
}
const shadeOf = (c) => ramp(c).d;
// mái lá cọ khô: nhiều lớp tua so le, mép dưới lởm chởm
export function thatch(g, x0, x1, top, bottom, winter) {
  const s = ramp(STRAW);
  for (let y = top; y < bottom; y += 5) {
    const k = (y - top) / Math.max(1, bottom - top), ins = Math.round((1 - k) * 22);
    for (let x = x0 + ins; x < x1 - ins; x += 3) { const l = 6 + ((x * 7 + y) % 4); R(g, x, y, 3, l, (x + y) % 9 === 0 ? s.d : (x + y) % 5 === 0 ? s.l : s.b); P(g, x + 1, y + l - 1, s.d); }
  }
  for (let x = x0; x < x1; x += 2) R(g, x, bottom + 3, 1, 2 + ((x * 5) % 4), s.d);
  if (winter) for (let y = top; y < bottom; y += 10) { const k = (y - top) / Math.max(1, bottom - top), ins = Math.round((1 - k) * 22); R(g, x0 + ins + 2, y, x1 - x0 - ins * 2 - 4, 2, "#ffffff"); }
}
// cờ đuôi nheo vắt dây
function bunting(g, x0, x1, y, sag, cols) {
  g.strokeStyle = "#8a6a4a"; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); g.stroke();
  for (let x = x0 + 6, i = 0; x < x1 - 6; x += 14, i++) {
    const k = (x - x0) / (x1 - x0), yy = Math.round(y + 4 * sag * k * (1 - k)), c = ramp(cols[i % cols.length]);
    for (let j = 0; j < 8; j++) R(g, x - 4 + Math.ceil(j / 2), yy + j, 9 - Math.ceil(j / 2) * 2, 1, j < 2 ? c.l : c.b);
  }
}
// đèn lồng giấy tròn vắt dây (sáng khi tối ở drawBeachLight)
export const LANTERNS = [];
export function lanterns(g, x0, x1, y, sag) {
  g.strokeStyle = "#6a5040"; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); g.stroke();
  for (let x = x0 + 12, i = 0; x < x1 - 8; x += 22, i++) {
    const k = (x - x0) / (x1 - x0), yy = Math.round(y + 4 * sag * k * (1 - k)), c = ramp(["#ffe48a", "#ffb48a", "#fff0c8"][i % 3]);
    R(g, x, yy, 1, 3, "#6a5040"); ball(g, x, yy + 7, 4, 4, c); R(g, x - 3, yy + 4, 7, 1, c.d); R(g, x - 3, yy + 10, 7, 1, c.d); LANTERNS.push([x, yy + 7]);
  }
}
// cây dừa: thân cong từng đốt, tán lá rủ, trái dừa
export function palm(g, x, top, lean, season) {
  const tr = ramp("#a8805a"), winter = season === "winter";
  for (let y = B, i = 0; y > top; y -= 4, i++) { const k = (B - y) / (B - top), dx = Math.round(lean * k * k * 18); R(g, x + dx - 4, y - 4, 9, 4, i % 2 ? tr.b : tr.l); R(g, x + dx - 4, y - 1, 9, 1, tr.d); P(g, x + dx + 4, y - 3, tr.o); P(g, x + dx - 5, y - 3, tr.o); }
  const cx = x + Math.round(lean * 18), lf = ramp(winter ? "#5f8a6a" : season === "autumn" ? "#8aa04a" : "#4f9a52");
  for (const [a, l] of [[-2.7, 34], [-2.2, 30], [-1.6, 22], [-0.9, 30], [-0.4, 34], [0.2, 26], [2.9, 26]]) {
    for (let i = 0; i < l; i++) {
      const t = i / l, px = Math.round(cx + Math.cos(a) * i), py = Math.round(top + Math.sin(a) * i * 0.6 + t * t * 14);
      R(g, px - 1, py, 3, 2, lf.b); if (i % 3 === 0) { R(g, px - 2, py + 2, 1, 3 + Math.round(t * 3), lf.d); R(g, px + 2, py + 2, 1, 3 + Math.round(t * 3), lf.l); }
      if (winter && i % 4 === 0) P(g, px, py - 1, "#ffffff");
    }
  }
  for (const dx of [-3, 2, 6]) ball(g, cx + dx - 1, top + 5, 2.5, 2.5, ramp("#7a5a3a"));
}
// biển chỉ đường gỗ trôi dạt hình mũi tên, quấn dây thừng
export function driftSign(g, x, text) {
  const wd = ramp(DRIFT), w = pixWidth(text, 2) + 16, bx = x - 12, y = 124;
  box(g, x - 2, y - 8, 5, B - y + 8, ramp("#9a8268")); R(g, x - 6, B - 4, 13, 4, "#8a7258");
  g.fillStyle = wd.o; g.beginPath(); g.moveTo(bx - 11, y + 10); g.lineTo(bx, y - 1); g.lineTo(bx + w + 1, y - 1); g.lineTo(bx + w + 3, y + 10); g.lineTo(bx + w + 1, y + 21); g.lineTo(bx, y + 21); g.fill();
  g.fillStyle = wd.b; g.beginPath(); g.moveTo(bx - 9, y + 10); g.lineTo(bx, y); g.lineTo(bx + w, y); g.lineTo(bx + w + 2, y + 10); g.lineTo(bx + w, y + 20); g.lineTo(bx, y + 20); g.fill();
  R(g, bx, y, w, 1, wd.l); for (let i = 4; i < w; i += 9) R(g, bx + i, y + 3 + (i % 3), 5, 1, wd.d);
  R(g, x - 3, y + 2, 7, 2, ROPE); R(g, x - 3, y + 16, 7, 2, ROPE);
  pixText(g, text, bx + 6, y + 5, "#5a4a3a", 2);
  ball(g, x + 1, y - 10, 4, 3, ramp("#f6c8b8"));   // vỏ sò trên đầu cột
}
// đuốc tiki (sáng ở drawBeachLight)
export function tiki(g, x, winter) {
  const bm = ramp("#a8805a");
  R(g, x - 1, 60, 3, B - 60, bm.b); for (let y = 70; y < B; y += 10) R(g, x - 1, y, 3, 1, bm.d);
  box(g, x - 4, 50, 9, 12, ramp("#7a5a3a")); for (let y = 52; y < 62; y += 3) R(g, x - 4, y, 9, 1, ROPE);
  R(g, x - 2, 44, 5, 6, "#ffb04a"); R(g, x - 1, 41, 3, 4, "#ffe48a");
  if (winter) R(g, x - 4, 49, 9, 2, "#ffffff");
}
// dreamcatcher: vòng tròn, lưới, ba sợi lông vũ
function dreamcatcher(g, cx, cy, rr, col) {
  const c = ramp(col);
  for (let a = 0; a < 6.28; a += 0.2) P(g, Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr), c.d);
  for (let a = 0; a < 6.28; a += 1.05) for (let i = 1; i < rr; i += 2) P(g, Math.round(cx + Math.cos(a) * i), Math.round(cy + Math.sin(a) * i), "#e6d6b8");
  for (const dx of [-3, 0, 3]) { R(g, cx + dx, cy + rr, 1, 4 + Math.abs(dx), ROPE); E(g, cx + dx + 0.5, cy + rr + 7 + Math.abs(dx), 1.5, 3, c.l); }
}
// treo cây macramé: dây thắt nút, chậu cây rủ lá
export function plantHanger(g, x, y, len) {
  for (const dx of [-4, 0, 4]) for (let i = 0; i < len; i += 3) P(g, x + Math.round(dx * i / len), y + i, (i / 3) % 3 === 0 ? ramp(CREAM).d : CREAM);
  box(g, x - 6, y + len, 13, 9, ramp(TERRA)); ball(g, x, y + len - 2, 7, 4, ramp("#4f9a52"), false);
  for (let i = 0; i < 4; i++) R(g, x - 6 + i * 4, y + len + 6, 1, 4 + i * 2, "#3f8a48");
}

// ---------- nền: đụn cát sau lưng, lối đi gỗ, bãi cát trước ----------
export function ground(g, season) {
  const winter = season === "winter", sd = ramp(winter ? "#ece6dc" : SAND);
  // đụn cát + cỏ biển phía sau (nhà che gần hết)
  for (let x = 0; x < BBW; x += 2) { const h = 8 + Math.round(Math.sin(x / 37) * 4 + Math.sin(x / 13) * 2); R(g, x, 160 - h, 2, h, sd.b); P(g, x, 160 - h, sd.l); }
  const gr = ramp(winter ? "#9aa88a" : "#8fae5a");
  for (let x = 4; x < BBW; x += 11) for (let i = 0; i < 4; i++) R(g, x + i * 2 - 3, 146 + ((x * 3) % 5) - i, 1, 8 + i, i % 2 ? gr.b : gr.d);
  // lối đi gỗ: ván ngang, đinh, mép trước có cột
  const wd = ramp("#c99a6e");
  R(g, 0, 160, BBW, 30, wd.b);
  for (let y = 160; y < 190; y += 6) { R(g, 0, y + 5, BBW, 1, wd.d); for (let x = ((y / 6) % 2) * 23; x < BBW; x += 46) { R(g, x, y, 1, 5, wd.dd); P(g, x + 3, y + 2, wd.o); P(g, x - 3, y + 2, wd.o); } }
  R(g, 0, 160, BBW, 1, wd.l);
  if (winter) for (let x = 0; x < BBW; x += 9) R(g, x, 186, 6 + (x % 4), 2, "#ffffff");
  R(g, 0, 190, BBW, 2, wd.o);
  for (let x = 6; x < BBW; x += 30) R(g, x, 190, 4, 4, wd.d);
  // bãi cát trước, vỏ sò, sao biển
  R(g, 0, 192, BBW, RH - 192, sd.b);
  for (let x = 0; x < BBW; x += 17) { R(g, x, 195 + (x % 3), 7, 1, sd.d); if (x % 85 === 0) { R(g, x + 9, 196, 3, 2, "#f6c8b8"); P(g, x + 10, 195, "#f6c8b8"); } if (x % 119 === 0) { R(g, x + 3, 196, 3, 1, CORAL); R(g, x + 4, 195, 1, 3, CORAL); } }
}

// ---------- cổng BOHO BEACH + chòi macramé của Willow (58–302) ----------
export function beachGate(g, season) {
  const winter = season === "winter", dw = ramp(DRIFT);
  // hai cột gỗ trôi dạt cong cong
  for (const px of [62, 286]) { for (let y = 26; y < B; y += 2) { const dx = Math.round(Math.sin(y / 23 + px) * 2); R(g, px + dx, y, 10, 2, (y / 2) % 9 === 0 ? dw.d : dw.b); P(g, px + dx, y, dw.l); } }
  // tấm ván lướt sóng làm bảng tên, buộc dây lên hai cột
  const s = "BOHO BEACH", sw = pixWidth(s, 2), bw = sw + 40, bx = Math.round(180 - bw / 2), by = 8;
  const sb = ramp("#fff0d8");
  E(g, bx + 10, by + 12, 12, 11, sb.o); E(g, bx + bw - 10, by + 12, 12, 11, sb.o); R(g, bx + 8, by, bw - 16, 24, sb.o);
  E(g, bx + 10, by + 12, 11, 10, sb.b); E(g, bx + bw - 10, by + 12, 11, 10, sb.b); R(g, bx + 8, by + 1, bw - 16, 22, sb.b);
  R(g, bx + 6, by + 3, bw - 12, 2, TEAL); R(g, bx + 6, by + 19, bw - 12, 2, CORAL);
  pixText(g, s, Math.round(180 - sw / 2), by + 8, TERRA, 2);
  for (const x of [bx + 2, bx + bw - 4]) { R(g, x, by + 14, 3, 12, ROPE); }
  if (winter) R(g, bx + 8, by - 2, bw - 16, 3, "#ffffff");
  bunting(g, 70, 292, 38, 7, [CORAL, "#ffe48a", TEAL, "#f6c8b8", SAGE]);
  // chòi: bốn cột tre, mái lá, bàn gỗ, giỏ đan, dreamcatcher, chậu treo
  const bm = ramp("#c9a46a");
  for (const x of [108, 278]) { R(g, x, 70, 4, 90, bm.b); for (let y = 76; y < 160; y += 12) R(g, x, y, 4, 1, bm.d); }
  thatch(g, 98, 292, 56, 74, winter);
  for (const [x, c] of [[130, TEAL], [170, CORAL], [212, SAGE], [252, TERRA]]) dreamcatcher(g, x, 92, 7, c);
  box(g, 104, 128, 180, 26, ramp("#b48a62")); for (let x = 110; x < 280; x += 34) inset(g, x, 134, 28, 16, ramp("#a07a52"));
  // khăn dệt sọc phủ bàn
  R(g, 100, 124, 188, 5, "#e8d6b8"); for (let x = 100; x < 288; x += 6) R(g, x, 124, 3, 5, [CORAL, TEAL, "#ffe48a"][(x / 6) % 3 | 0]);
  for (let x = 100; x < 288; x += 4) R(g, x, 129, 1, 4, "#e8d6b8");
  R(g, 104, 154, 180, 6, ramp("#b48a62").d);
  // giỏ đan, vòng tay hạt, chậu xương rồng, vỏ ốc to
  for (const [x, w, h, c] of [[114, 26, 14, "#c9a46a"], [146, 20, 18, "#b48a5a"]]) { box(g, x, 124 - h, w, h, ramp(c)); for (let y = 124 - h + 2; y < 124; y += 3) R(g, x + 1, y, w - 2, 1, ramp(c).d); for (let xx = x + 3; xx < x + w; xx += 4) R(g, xx, 124 - h, 1, h, ramp(c).l); }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) P(g, 176 + j * 2, 116 + i * 2 + (j % 2), [CORAL, TEAL, "#ffe48a", CREAM][(i + j) % 4]);
  box(g, 196, 114, 12, 10, ramp(TERRA)); box(g, 199, 102, 6, 12, ramp("#5f9a52")); R(g, 196, 104, 3, 5, "#5f9a52"); R(g, 205, 106, 3, 5, "#5f9a52"); P(g, 201, 101, "#ff9fb8");
  ball(g, 232, 116, 12, 8, ramp("#f6c8b8")); for (let i = 0; i < 4; i++) R(g, 224 + i * 5, 112 + i, 1, 8 - i, "#e8a898");
  box(g, 254, 108, 22, 16, ramp("#e8d6b8")); R(g, 254, 112, 22, 2, TEAL); R(g, 254, 117, 22, 2, CORAL);   // khăn gấp
  plantHanger(g, 96, 74, 26); plantHanger(g, 292, 74, 22);
  // chậu pampas dưới chân cổng
  box(g, 76, 144, 18, 16, ramp(TERRA)); for (let i = 0; i < 6; i++) { R(g, 78 + i * 3, 114 + (i % 2) * 6, 1, 30, "#c9b48a"); ball(g, 78 + i * 3, 116 + (i % 2) * 6, 2.5, 6, ramp(winter ? "#ffffff" : "#efe0c4"), false); }
}

// ---------- DRIFTWOOD: nhà ván quét vôi mái lá, cửa sổ tròn, ma-nơ-canh váy boho (330–644) ----------
export function dressForm(g, mx, col, trim) {
  const r = ramp(col), sk = ramp("#efe0cc");
  R(g, mx - 1, 134, 3, 10, "#8a6a4a"); R(g, mx - 7, 143, 15, 3, "#8a6a4a");
  R(g, mx - 2, 98, 5, 3, sk.d); E(g, mx, 96, 3, 2, sk.b);
  box(g, mx - 8, 101, 17, 12, r); R(g, mx - 9, 101, 19, 3, ramp(trim).b);   // áo trễ vai
  for (let i = 0; i < 22; i++) { const hw = 7 + Math.round(i * 0.5); R(g, mx - hw, 113 + i, hw * 2 + 1, 1, i === 7 || i === 15 ? ramp(trim).b : r.b); }   // váy tầng
  for (let x = mx - 14; x <= mx + 14; x += 6) R(g, x, 121, 1, 13, r.d);
  R(g, mx - 7, 112, 15, 1, "#8a6a4a");
}
function driftwood(g, season) {
  const winter = season === "winter", tq = ramp(TEAL);
  planks(g, 334, 40, 306, 120);
  thatch(g, 326, 648, 6, 38, winter);
  R(g, 334, 40, 306, 3, ramp(WOODW).d);
  // cửa sổ tròn trên mái
  E(g, 487, 22, 10, 10, ramp(DRIFT).o); E(g, 487, 22, 9, 9, ramp(DRIFT).b); E(g, 487, 22, 6, 6, "#bfe0ea"); R(g, 486, 16, 2, 13, ramp(DRIFT).b); R(g, 481, 21, 13, 2, ramp(DRIFT).b); P(g, 484, 19, "#ffffff");
  // bảng tên trên tấm gỗ trôi dạt
  const s = "DRIFTWOOD", sw = pixWidth(s, 2), w = sw + 24, x = Math.round(DRIFT_SIGN_X - w / 2), dw = ramp(DRIFT);
  R(g, x - 2, 48, w + 4, 22, dw.o); R(g, x, 49, w, 20, dw.b); R(g, x, 49, w, 1, dw.l); for (let i = 6; i < w; i += 13) R(g, x + i, 54 + (i % 4), 6, 1, dw.d);
  E(g, x - 3, 59, 4, 8, dw.b); E(g, x + w + 3, 59, 4, 8, dw.b);
  pixText(g, s, x + 12, 53, "#3f6a6a", 2);
  for (const sx of [x + 4, x + w - 7]) ball(g, sx, 51, 2, 2, ramp("#f6c8b8"), false);
  // mái hiên vải trắng tua rua + cửa sổ ma-nơ-canh
  R(g, 340, 80, 196, 6, ramp(CREAM).b); for (let i = 340; i < 536; i += 4) R(g, i, 86, 1, 4 + (i % 3), ramp(CREAM).d);
  R(g, 344, 94, 192, 54, ramp(DRIFT).o); R(g, 346, 96, 188, 50, ramp(DRIFT).b);
  R(g, 348, 98, 184, 46, "#f8ecd8");
  // rèm macramé hai bên
  for (const [x0, s2] of [[348, 1], [531, -1]]) for (let i = 0; i < 14; i++) { const hh = i < 7 ? 46 : 46 - (i - 7) * 4; for (let y = 98; y < 98 + hh; y += 3) P(g, x0 + s2 * i, y + (i % 2), i % 3 === 0 ? ramp(CREAM).d : CREAM); }
  dressForm(g, 410, TERRA, CREAM); dressForm(g, 462, SAGE, "#ffe48a");
  // giỏ mũ rơm
  E(g, 505, 132, 13, 3, ramp(STRAW).b); E(g, 505, 128, 7, 5, ramp(STRAW).b); R(g, 498, 129, 14, 2, CORAL);
  for (let i = 0; i < 3; i++) R(g, 500 - i * 4, 104 + i * 9, 2, 8, "rgba(255,255,255,.3)");
  R(g, 342, 146, 196, 4, ramp(DRIFT).b); R(g, 342, 146, 196, 1, ramp(DRIFT).l);
  // chậu cây dưới cửa sổ
  for (const px of [356, 420, 484]) { box(g, px, 150, 22, 9, ramp(TERRA)); ball(g, px + 11, 147, 12, 6, ramp(winter ? "#6f8f7a" : "#5f9a52"), false); if (!winter && px !== 420) for (let i = 0; i < 4; i++) R(g, px + 4 + i * 5, 143 + (i % 2), 2, 2, i % 2 ? "#ff9fb8" : "#ffe48a"); }
  // cửa xanh ngọc vòm, ván ngang, tay nắm vỏ sò
  const top = 84, hw = 21;
  for (let y = top - 4; y < 160; y++) { const dy = top + hw - y, k = dy > 0 ? Math.sqrt(Math.max(0, 1 - (dy / (hw + 4)) ** 2)) : 1, h = Math.round((hw + 4) * k); R(g, DRIFT_DOOR - h, y, h * 2, 1, ramp(DRIFT).b); }
  for (let y = top; y < 160; y++) { const dy = top + hw - y, k = dy > 0 ? Math.sqrt(Math.max(0, 1 - (dy / hw) ** 2)) : 1, h = Math.round(hw * k); if (h > 0) { R(g, DRIFT_DOOR - h, y, h * 2, 1, (y - top) % 9 === 8 ? tq.d : tq.b); P(g, DRIFT_DOOR - h, y, tq.l); } }
  E(g, DRIFT_DOOR, top + 14, 9, 8, "#cfe8f0"); R(g, DRIFT_DOOR - 1, top + 6, 2, 16, tq.b); P(g, DRIFT_DOOR - 5, top + 10, "#ffffff");
  ball(g, DRIFT_DOOR + 13, 124, 2.5, 2, ramp("#f6c8b8"), false);
  // ván lướt sóng dựng cạnh cửa + đèn lồng mây
  for (let y = 76; y < 158; y++) { const k = (y - 76) / 82, hw2 = Math.round(7 * Math.sin(Math.min(1, k * 1.3) * Math.PI * 0.5 + 0.2)); R(g, 622 - hw2, y, hw2 * 2 + 1, 1, y % 30 < 4 ? CORAL : "#fff0d8"); }
  R(g, 622, 78, 1, 78, TEAL);
  plantHanger(g, 346, 44, 18); plantHanger(g, 628, 44, 22);
  R(g, 330, 156, 314, 4, ramp(DRIFT).d);
}

// ---------- hai cây dừa + võng (656–776) ----------
export function palms(g, season) {
  palm(g, 668, 34, 0.6, season); palm(g, 760, 40, -0.5, season);
  // võng sọc buộc hai thân
  const y0 = 112, x0 = 676, x1 = 752, cols = [CORAL, CREAM, TEAL, "#ffe48a"];
  for (let x = x0; x <= x1; x++) { const k = (x - x0) / (x1 - x0), y = Math.round(y0 + Math.sin(k * Math.PI) * 18); R(g, x, y, 1, 5, ramp(cols[Math.floor(x / 5) % 4]).b); P(g, x, y + 5, ramp(cols[Math.floor(x / 5) % 4]).d); if (x % 3 === 0) R(g, x, y + 6, 1, 3, ROPE); }
  for (const [ax, bx2] of [[670, x0], [x1, 755]]) { g.strokeStyle = ROPE; g.lineWidth = 1; g.beginPath(); g.moveTo(ax, y0 - 6); g.lineTo(bx2, y0 + 1); g.stroke(); }
  if (season !== "winter") { box(g, 704, 156, 16, 4, ramp("#c99a6e")); ball(g, 712, 153, 4, 3, ramp("#7a5a3a")); R(g, 713, 147, 1, 5, "#5f9a52"); }   // dừa trên ván
}

// ---------- SANDY TOES: nhà gỗ hồng san hô viền trắng, mái hiên sọc, kệ dép trong cửa sổ (780–1032) ----------
function sandyToes(g, season) {
  const winter = season === "winter", cr = ramp(CORAL), wt = ramp("#fffaf2");
  planks(g, 782, 44, 246, 116, "#f6b0a0");
  // mái tôn sóng xanh ngọc, viền trắng
  const rf = ramp(TEAL);
  g.fillStyle = rf.o; g.beginPath(); g.moveTo(772, 48); g.lineTo(800, 10); g.lineTo(1010, 10); g.lineTo(1038, 48); g.fill();
  for (let y = 12; y < 47; y++) { const ins = Math.round((47 - y) * 0.74); R(g, 774 + ins, y, 262 - ins * 2, 1, rf.b); }
  for (let x = 790; x < 1024; x += 6) R(g, x, 14, 2, 33, rf.l);
  R(g, 770, 46, 270, 4, wt.b); R(g, 770, 49, 270, 1, wt.d);
  if (winter) snowCap(g, 800, 11, 210);
  for (const x of [782, 1020]) { R(g, x, 50, 8, 110, wt.b); R(g, x, 50, 2, 110, wt.h); }
  // bảng tên: tấm ván trắng chữ san hô, sao biển hai đầu
  const s = "SANDY TOES", sw = pixWidth(s, 2), w = sw + 28, x = Math.round(SANDY_SIGN_X - w / 2);
  box(g, x, 56, w, 22, wt); R(g, x + 2, 58, w - 4, 1, cr.l); R(g, x + 2, 75, w - 4, 1, cr.l);
  pixText(g, s, x + 14, 63, cr.d, 2);
  for (const sx of [x - 5, x + w + 1]) { R(g, sx, 64, 7, 2, "#ffb04a"); R(g, sx + 2, 61, 3, 9, "#ffb04a"); P(g, sx + 3, 64, "#ffe48a"); }
  // mái hiên sọc san hô–trắng mép sóng
  for (let i = 0; i < 208; i += 16) { R(g, 788 + i, 86, 8, 12, cr.b); R(g, 796 + i, 86, 8, 12, wt.b); E(g, 792 + i, 98, 4, 3, cr.b); E(g, 800 + i, 98, 4, 3, wt.d); }
  R(g, 786, 83, 212, 3, cr.o);
  if (winter) snowCap(g, 786, 84, 212);
  // cửa sổ trưng bày: thùng gỗ xếp tầng, dép, xăng-đan, giày cói
  R(g, 790, 104, 140, 52, wt.o); R(g, 792, 106, 136, 48, wt.b); R(g, 796, 108, 128, 44, "#e9f6f4");
  const crate = ramp("#c99a6e");
  for (const [cx2, cy, cw] of [[798, 134, 58], [862, 134, 58], [818, 116, 84]]) { box(g, cx2, cy, cw, 16, crate); R(g, cx2 + 2, cy + 7, cw - 4, 1, crate.d); }
  const sandal = (x2, y2, c, kind) => { const r = ramp(c); g.save(); g.translate(x2, y2 - 10); put(g, 18, 10, (t) => {
    R(t, 0, 7, 17, 3, kind === 2 ? "#c9a46a" : "#8a6a4a"); R(t, 0, 7, 17, 1, kind === 2 ? "#e0c48a" : "#a8805a");
    if (kind === 0) { R(t, 3, 4, 2, 3, r.b); R(t, 9, 3, 2, 4, r.b); R(t, 3, 3, 8, 2, r.b); }
    else if (kind === 1) { R(t, 2, 5, 13, 2, r.b); R(t, 5, 2, 2, 5, r.b); R(t, 11, 2, 2, 5, r.b); }
    else { R(t, 1, 2, 14, 5, r.b); E(t, 14, 5, 3, 2.5, r.b); R(t, 1, 2, 14, 1, r.l); }
  }, { M: 2 }); g.restore(); };
  [[802, 134, CORAL, 0], [826, 134, TEAL, 1], [866, 134, "#ffe48a", 0], [892, 134, SAGE, 1], [824, 116, CREAM, 2], [850, 116, TERRA, 2], [876, 116, "#f6c8b8", 2]].forEach(([a, b, c, k]) => sandal(a, b, c, k));
  for (let i = 0; i < 3; i++) R(g, 916 - i * 4, 110 + i * 7, 2, 6, "rgba(255,255,255,.4)");
  R(g, 788, 154, 144, 4, wt.b); R(g, 788, 154, 144, 1, wt.h);
  // cửa gỗ xanh ngọc, nửa trên kính
  const tq = ramp(TEAL);
  R(g, SANDY_DOOR - 23, 94, 46, 66, wt.b); box(g, SANDY_DOOR - 20, 98, 40, 62, tq);
  R(g, SANDY_DOOR - 15, 103, 30, 22, "#cfe8f0"); R(g, SANDY_DOOR - 1, 103, 2, 22, tq.b); P(g, SANDY_DOOR - 12, 106, "#ffffff");
  for (let y = 130; y < 156; y += 6) R(g, SANDY_DOOR - 17, y, 34, 1, tq.d);
  R(g, SANDY_DOOR + 13, 132, 3, 4, "#ffe48a");
  // dép tông treo dây cạnh cửa
  R(g, 1000, 92, 1, 40, ROPE);
  for (let i = 0; i < 3; i++) { const c = ramp([CORAL, TEAL, "#ffe48a"][i]); E(g, 1004, 100 + i * 14, 3.5, 6, c.b); R(g, 1003, 97 + i * 14, 2, 4, "#fffaf2"); }
  R(g, 778, 156, 256, 4, ramp("#f6b0a0").dd);
}

// ---------- bãi cát: đống lửa trại, khúc gỗ ngồi, ghế cứu hộ (1040–1320) ----------
export function beachEnd(g, season) {
  const winter = season === "winter", dw = ramp(DRIFT);
  // khúc gỗ ngồi hai bên đống lửa
  for (const [x, w] of [[1092, 36], [1172, 36]]) { box(g, x, 168, w, 9, dw); E(g, x + w, 172, 3, 4.5, ramp("#d8c4a6").b); for (let i = 4; i < w - 2; i += 7) R(g, x + i, 170, 4, 1, dw.d); }
  // vòng đá + củi
  for (let i = 0; i < 9; i++) ball(g, FIRE_X - 18 + i * 4.5, 180 + (i % 2), 3, 2.5, ramp("#a8a098"), false);
  for (const [dx, dy, l, a] of [[-10, 172, 20, 0.5], [-8, 168, 18, -0.5]]) { g.save(); g.translate(FIRE_X + dx + 9, dy); g.rotate(a); box(g, -l / 2, -2, l, 4, ramp("#7a5a3a")); g.restore(); }
  if (winter) R(g, FIRE_X - 16, 176, 32, 2, "#ffffff");
  // ghế cứu hộ trắng–đỏ, phao tròn
  const wt = ramp("#fffaf2"), rd = ramp("#e0485e");
  for (const x of [1232, 1272]) { R(g, x, 70, 4, 120, wt.b); R(g, x, 70, 1, 120, wt.d); }
  for (const y of [100, 130, 160]) R(g, 1232, y, 44, 3, wt.d);
  box(g, 1226, 58, 56, 14, rd); R(g, 1226, 63, 56, 3, wt.b);
  box(g, 1228, 30, 4, 28, wt); box(g, 1276, 30, 4, 28, wt); box(g, 1224, 22, 60, 10, ramp(TEAL)); R(g, 1224, 26, 60, 2, wt.b);
  E(g, 1254, 92, 9, 9, rd.b); E(g, 1254, 92, 4, 4, "#e9f6f4");   // phao tròn
  for (const [a, b] of [[1246, 90], [1259, 90]]) R(g, a, b, 3, 4, wt.b);
  if (winter) { R(g, 1224, 20, 60, 3, "#ffffff"); R(g, 1226, 56, 56, 2, "#ffffff"); }
  // xô xẻng, lâu đài cát nhỏ
  box(g, 1196, 182, 10, 8, ramp("#ffe48a")); R(g, 1198, 180, 6, 1, "#8a6a4a");
  box(g, 1290, 178, 18, 12, ramp(winter ? "#ece6dc" : "#e8cc96")); R(g, 1290, 174, 4, 4, ramp("#e8cc96").b); R(g, 1297, 172, 4, 6, ramp("#e8cc96").b); R(g, 1304, 174, 4, 4, ramp("#e8cc96").b); R(g, 1298, 166, 1, 6, "#8a6a4a"); R(g, 1299, 166, 4, 3, CORAL);
}

// ver: "new" = bản vẽ lại 07/12 (song/pho-4-moi.js), "old" = bản cũ bên dưới (giữ nguyên, chọn ở Menu > Hình cảnh)
export function drawBeach(season = "spring", ver = artOf("beach")) {
  if (ver === "new") return drawBeachNew(season);
  LANTERNS.length = 0;
  const c = document.createElement("canvas"); c.width = BBW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  ground(g, season);
  driftSign(g, 22, "MAP");
  beachGate(g, season);
  tiki(g, 314, winter);
  driftwood(g, season);
  palms(g, season);
  lanterns(g, 672, 758, 52, 8);
  sandyToes(g, season);
  tiki(g, 1044, winter);
  beachEnd(g, season);
  palm(g, 1070, 46, 0.4, season);
  return c;
}

// ánh sáng ban đêm: cửa sổ tiệm sáng khi mở, đèn lồng, đuốc tiki, đống lửa trại (chập chờn theo now)
const LIT = [[348, 98, 184, 46], [796, 108, 128, 44], [SANDY_DOOR - 15, 103, 30, 22]];
const TIKI = [314, 1044];
export function drawBeachLight(g, cam, vw, min, season, open, now = 0) {
  const d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return;
  g.fillStyle = `rgba(22,26,66,${d * 0.9})`; g.fillRect(0, 0, vw, RH);
  if (d < 0.2) return;
  const k = Math.min(1, (d - 0.2) * 3), fl = 0.85 + Math.sin(now / 90) * 0.1 + Math.sin(now / 37) * 0.05;
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [x, y, r, a] of [...TIKI.map((x) => [x, 46, 80, 0.4]), [FIRE_X, 170, 110, 0.55]]) {
    const lx = x - cam; if (lx < -r || lx > vw + r) continue;
    const gr = g.createRadialGradient(lx, y, 2, lx, y, r);
    gr.addColorStop(0, `rgba(255,170,80,${a * k * fl})`); gr.addColorStop(1, "rgba(255,170,80,0)");
    g.fillStyle = gr; g.fillRect(lx - r, y - r, r * 2, r * 2);
  }
  g.restore();
  if (open) for (const [x, y, w, h] of LIT) { g.fillStyle = `rgba(255,214,130,${0.6 * k})`; g.fillRect(x - cam, y, w, h); }
  for (const [x, y] of LANTERNS) { g.fillStyle = `rgba(255,230,160,${k})`; g.fillRect(x - cam - 3, y - 3, 7, 7); }
  for (const x of TIKI) { g.fillStyle = `rgba(255,200,90,${k})`; g.fillRect(x - cam - 2, 42, 5, 8); }
  // lửa trại: ngọn lửa nhảy
  const fx = FIRE_X - cam;
  if (fx > -30 && fx < vw + 30) for (let i = 0; i < 6; i++) {
    const h = 8 + Math.round((Math.sin(now / 80 + i * 1.7) + 1) * 4), x = Math.round(fx - 9 + i * 3);
    g.fillStyle = `rgba(255,${120 + i * 15},60,${k})`; g.fillRect(x, 172 - h, 3, h);
    g.fillStyle = `rgba(255,230,140,${k})`; g.fillRect(x + 1, 172 - Math.round(h / 2), 1, Math.round(h / 2));
  }
}

// ---------- chủ hai tiệm: vẽ bằng drawLina như chủ Velvet Attic (tên Claude đặt tạm, Clair đổi được) ----------
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
// Marisol ở DRIFTWOOD
export const DRIFT_KEEPER = { ...BLANK, skin: "#a86a48", eye: "#3a2a1a", hair: { id: "layeredLong", color: "#2a1a14" },
  dress: { id: "offShoulderDress", colors: ["#c9734a"] }, shoes: { id: "espadrilles" }, necklace: { id: "layered" }, earrings: { id: "hoop" }, bracelet: { id: "stacked" } };
// Kiki ở SANDY TOES
export const SANDY_KEEPER = { ...BLANK, tall: "lo", skin: "#f0c8a8", eye: "#3f6a6a", hair: { id: "sideBraid", color: "#c9803a" },
  dress: { id: "smockedDress", colors: ["#9fc7c0"] }, shoes: { id: "moccasins" }, hat: { id: "sunhat" }, bracelet: { id: "beaded" } };
