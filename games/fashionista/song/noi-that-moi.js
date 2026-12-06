// Bản vẽ lại 40 món nội thất (4 bộ × 10 chỗ) theo tờ tham khảo 5 (tham-khao/canh/5-noi-that.png) và luật vẽ chung
// (viền theo màu vật, tô khối, đèn trên trái). Vẽ lại 06/12/2026; bản cũ vẫn nằm nguyên ở song/noi-that.js,
// đổi qua lại bằng Menu > Hình cảnh (song/ban-ve.js). Mỗi món vẽ trong đúng khung `box` của chỗ đó (giữ vùng chạm),
// toạ độ từ góc trên trái của khung, sàn ở y = h. Đèn ngủ: `shade` là ô chụp đèn sáng lên khi tối.
import { R, P, E, box, inset, ball, heart, glass, ramp, put } from "./ve.js";

// ---------- bảng màu ----------
const C = {
  wood: ramp("#c98d5e"), woodD: ramp("#a8704a"), woodL: ramp("#d9a273"),
  cream: ramp("#fff6ea"), white: ramp("#fffaf4"), pink: ramp("#ff9fb8"), pinkL: ramp("#ffc2d1"), rose: ramp("#ff7aa0"),
  gold: ramp("#ffd86b"), brass: ramp("#e0b050"), mint: ramp("#8fd8c0"), mintL: ramp("#b8eadb"), teal: ramp("#4fb7c3"),
  gray: ramp("#d8dbe4"), steel: ramp("#a4aaba"), snow: ramp("#f4f6fa"),
  wal: ramp("#7a4e30"), walD: ramp("#5e3a24"), walL: ramp("#8f5f3c"), wine: ramp("#9a2f45"), green: ramp("#2f7f62"),
  lav: ramp("#c9b6ff"), sky: ramp("#9fd0f0"), leaf: ramp("#4fae6a"), cactus: ramp("#58b46a"), terra: ramp("#e2774a"),
  copper: ramp("#c98a4a"), ink: ramp("#7a5a6a"),
};
const SNOWC = "#ffffff";

// chai lọ nhỏ trên bàn: thân + nắp
function bottle(t, x, y, w, h, body, cap) { box(t, x, y + 2, w, h - 2, body); R(t, x + 1, y, w - 2, 2, cap.b); P(t, x + 1, y, cap.h); }
// hàng chấm thưa
function dots(t, x0, y0, x1, y1, sx, sy, c, s = 2) { let k = 0; for (let y = y0; y < y1; y += sy, k++) for (let x = x0 + (k % 2) * (sx >> 1); x < x1; x += sx) R(t, x, y, s, s, c); }
// chụp đèn hình thang: rộng w0 ở trên, w1 ở dưới
function lampShade(t, cx, y, h, w0, w1, r) {
  for (let i = 0; i < h; i++) { const w = Math.round(w0 + (w1 - w0) * i / (h - 1)), x = Math.round(cx - w / 2); R(t, x, y + i, w, 1, r.b); P(t, x, y + i, r.l); R(t, x + w - 2, y + i, 2, 1, r.d); }
  R(t, Math.round(cx - w1 / 2), y + h - 1, w1, 1, r.d);
}
// vạt rèm: rộng w ở trên, bóp lại ở dây buộc (y tie), xoè ra dưới; side 1 = vạt trái
function drape(t, x0, side, top, len, w, tie, cols) {
  for (let y = top; y < top + len; y++) {
    const k = y < tie ? 1 - (y - top) / (tie - top) * 0.35 : 0.65 + (y - tie) / (top + len - tie) * 0.4;
    const ww = Math.max(4, Math.round(w * Math.min(1, k)));
    for (let i = 0; i < ww; i++) { const x = side > 0 ? x0 + i : x0 - i - 1; P(t, x, y, cols[i % cols.length]); }
  }
}
const pleats = (r) => [r.l, r.b, r.d, r.b, r.l, r.b, r.d, r.b];
// kim đồng hồ
function hands(g, cx, cy, min, c, lh = 4, lm = 6) {
  const h = ((min / 60) % 12) / 12 * Math.PI * 2, m = (min % 60) / 60 * Math.PI * 2;
  g.fillStyle = c;
  for (let i = 0; i <= lh; i++) g.fillRect(Math.round(cx + Math.sin(h) * i) - 1, Math.round(cy - Math.cos(h) * i) - 1, 2, 2);
  for (let i = 0; i <= lm; i++) g.fillRect(Math.round(cx + Math.sin(m) * i), Math.round(cy - Math.cos(m) * i), 1, 1);
}
function ticks(t, cx, cy, r, c, all = false) {
  for (let k = 0; k < 12; k++) { if (!all && k % 3) continue; const a = k / 12 * Math.PI * 2; R(t, Math.round(cx + Math.sin(a) * r) - (k % 3 ? 0 : 1), Math.round(cy - Math.cos(a) * r) - (k % 3 ? 0 : 1), k % 3 ? 1 : 2, k % 3 ? 1 : 2, c); }
}
// lá cây hình giọt
function leafy(t, x, y, w, h, r) { E(t, x, y, w, h, r.b); E(t, x - w * 0.3, y - h * 0.3, w * 0.5, h * 0.5, r.l); P(t, Math.round(x - w * 0.4), Math.round(y - h * 0.5), r.h); }

export const NEW = {
  // ================= giường 102×86 =================
  bed: {
    cozy: { draw(g) { put(g, 102, 86, (t) => {
      // đầu giường gỗ có tấm lõm, đệm, gối, chăn hồng chấm bi, khung, chân; cuối giường đứng trước chăn
      box(t, 2, 8, 12, 77, C.wood); inset(t, 4, 16, 8, 34, C.woodD); R(t, 4, 56, 8, 1, C.wood.dd);
      box(t, 0, 3, 16, 6, C.woodD); P(t, 2, 4, C.woodD.h);
      box(t, 9, 56, 84, 14, C.wood); R(t, 10, 62, 82, 1, C.wood.d); R(t, 10, 63, 82, 1, C.wood.l);
      box(t, 12, 70, 6, 15, C.woodD); box(t, 82, 70, 6, 15, C.woodD);
      box(t, 12, 45, 80, 12, C.cream); R(t, 12, 55, 80, 1, C.cream.dd);
      E(t, 24, 40, 11, 6, C.white.d); E(t, 23, 39.5, 11, 5.5, C.white.b); R(t, 15, 37, 10, 1, C.white.h); R(t, 14, 43, 19, 1, C.white.dd);
      box(t, 36, 39, 56, 21, C.pink); R(t, 36, 39, 5, 21, C.pink.l); R(t, 40, 40, 1, 19, C.pink.d);
      R(t, 36, 57, 56, 3, C.pink.d); R(t, 36, 57, 56, 1, C.pink.b);
      dots(t, 45, 43, 88, 56, 9, 5, "#fff0f4");
      box(t, 88, 32, 10, 53, C.wood); inset(t, 90, 40, 6, 22, C.woodD); box(t, 86, 28, 14, 5, C.woodD); P(t, 88, 29, C.woodD.h);
    }, { floor: [6, 98] }); } },
    princess: { draw(g) { put(g, 102, 86, (t) => {
      // đầu giường vòm trắng viền vàng có tim, quả cầu vàng; chăn hồng có tim, mép ren; cuối giường thấp
      E(t, 10, 22, 10, 14, C.gold.d); E(t, 9.5, 21.5, 10, 14, C.gold.b); R(t, 0, 22, 20, 63, C.gold.b); R(t, 19, 22, 1, 63, C.gold.d);
      E(t, 10, 22, 7.5, 11.5, C.white.b); R(t, 3, 22, 14, 56, C.white.b); R(t, 15, 18, 2, 60, C.white.d);
      heart(t, 6, 15, 3, "#ff7aa0", "#ffd6e2"); R(t, 3, 44, 14, 1, C.pinkL.b); R(t, 3, 64, 14, 1, C.pinkL.b);
      ball(t, 10, 6, 3.5, 3.5, C.gold); ball(t, 1.5, 22, 2.5, 2.5, C.gold); ball(t, 18.5, 22, 2.5, 2.5, C.gold);
      box(t, 9, 58, 84, 13, C.white); R(t, 9, 61, 84, 1, C.gold.b); R(t, 9, 67, 84, 1, C.pinkL.b);
      box(t, 12, 71, 5, 10, C.white); box(t, 83, 71, 5, 10, C.white); ball(t, 14.5, 82, 3, 2.5, C.gold); ball(t, 85.5, 82, 3, 2.5, C.gold);
      box(t, 12, 47, 80, 12, C.cream);
      E(t, 23, 41.5, 11, 5.5, C.pinkL.d); E(t, 22.5, 41, 11, 5.5, C.pinkL.b); R(t, 14, 39, 9, 1, C.pinkL.h); R(t, 13, 45, 19, 1, C.pinkL.dd);
      box(t, 34, 40, 58, 20, ramp("#ff9fc0")); R(t, 34, 40, 4, 20, C.pinkL.b);
      for (let x = 42, k = 0; x < 88; x += 11, k++) heart(t, x, 44 + (k % 2) * 6, 2, "#fff0f6");
      for (let x = 35; x < 92; x += 4) { E(t, x + 1.5, 61, 2, 1.8, "#ffffff"); }
      box(t, 90, 32, 8, 53, C.white); R(t, 90, 40, 8, 1, C.gold.b); R(t, 90, 70, 8, 1, C.gold.b); ball(t, 94, 29, 3.5, 3.5, C.gold);
    }, { floor: [6, 98] }); } },
    mint: { draw(g) { put(g, 102, 86, (t) => {
      // đầu giường nệm xám bo tròn, bục trắng thấp, chăn mint có sọc trắng, hai gối trắng + xám
      E(t, 8, 24, 7, 6, C.gray.b); box(t, 1, 24, 14, 61, C.gray); R(t, 1, 24, 1, 61, C.gray.l); E(t, 7, 22, 4, 2, C.gray.l);
      for (const y of [32, 46, 60]) { P(t, 5, y, C.gray.dd); P(t, 10, y + 6, C.gray.dd); }
      box(t, 6, 62, 92, 16, C.snow); R(t, 6, 66, 92, 1, C.snow.d); box(t, 12, 78, 5, 7, C.steel); box(t, 86, 78, 5, 7, C.steel);
      box(t, 10, 49, 86, 13, C.white);
      E(t, 23, 44, 10, 5.5, C.white.d); E(t, 22.5, 43.5, 10, 5.5, C.white.b); R(t, 14, 41, 8, 1, C.white.h);
      E(t, 34, 45.5, 8, 4.5, C.gray.d); E(t, 33.5, 45, 8, 4.5, C.gray.b); R(t, 28, 43, 5, 1, C.gray.l);
      box(t, 40, 43, 56, 21, C.mint); R(t, 40, 43, 4, 21, C.mintL.b); R(t, 44, 51, 52, 3, "#ffffff"); R(t, 44, 54, 52, 1, C.mint.d);
    }, { floor: [6, 98] }); } },
    vintage: { draw(g) { put(g, 102, 86, (t) => {
      // gỗ óc chó: hai cột đầu giường có núm, tấm giữa khắc nụ vàng; chăn đỏ rượu hoa kem, viền vàng
      box(t, 1, 8, 6, 77, C.wal); box(t, 15, 12, 6, 73, C.wal); ball(t, 4, 5, 4, 4, C.walL); ball(t, 18, 9, 3.5, 3.5, C.walL);
      inset(t, 7, 16, 8, 44, C.walL); E(t, 11, 18, 4, 3, C.walL.b); ball(t, 11, 26, 2, 2, C.brass); R(t, 9, 40, 4, 1, C.brass.d);
      box(t, 7, 57, 88, 13, ramp("#6a4430")); R(t, 9, 61, 84, 1, ramp("#6a4430").dd); R(t, 9, 65, 84, 1, ramp("#6a4430").l);
      box(t, 11, 70, 5, 15, C.walD); box(t, 84, 70, 5, 15, C.walD); R(t, 10, 76, 7, 2, C.walL.b); R(t, 83, 76, 7, 2, C.walL.b);
      box(t, 13, 45, 80, 12, C.cream);
      E(t, 27, 40, 9, 5.5, C.cream.d); E(t, 26.5, 39.5, 9, 5.5, C.cream.b); R(t, 20, 37, 7, 1, C.cream.h);
      box(t, 36, 38, 56, 22, C.wine); R(t, 36, 38, 4, 22, C.wine.l); R(t, 36, 56, 56, 1, C.brass.b);
      for (let x = 46, k = 0; x < 88; x += 12, k++) { const y = 44 + (k % 2) * 5; R(t, x, y, 3, 1, "#f2dcb8"); R(t, x + 1, y - 1, 1, 3, "#f2dcb8"); P(t, x + 1, y, "#e0b050"); }
      box(t, 90, 30, 8, 55, C.wal); inset(t, 92, 38, 4, 24, C.walL); ball(t, 94, 27, 3.5, 3.5, C.walL);
    }, { floor: [6, 98] }); } },
  },

  // ================= tủ đầu giường + đèn 24×56 =================
  nightstand: {
    cozy: { shade: [6, 2, 12, 9], draw(g) { put(g, 24, 56, (t) => {
      box(t, 2, 26, 20, 29, C.wood); box(t, 0, 23, 24, 4, C.woodD);
      inset(t, 4, 30, 16, 10, C.woodL); box(t, 10, 33, 4, 3, C.gold); inset(t, 4, 42, 16, 10, C.woodL); box(t, 10, 45, 4, 3, C.gold);
      ball(t, 12, 20, 4, 2.5, C.cream); R(t, 11, 12, 2, 7, "#eadccb");
      lampShade(t, 12, 1, 12, 9, 16, C.pinkL); R(t, 6, 12, 12, 1, C.pink.b);
    }, { floor: [2, 22] }); } },
    princess: { shade: [6, 2, 12, 8], draw(g) { put(g, 24, 56, (t) => {
      box(t, 2, 26, 20, 29, C.white); E(t, 12, 24, 12, 2.5, C.pinkL.b); R(t, 0, 24, 24, 2, C.pinkL.b);
      inset(t, 5, 31, 14, 12, C.white); heart(t, 9, 35, 2, "#ffd86b"); R(t, 2, 50, 20, 1, C.gold.b);
      box(t, 3, 52, 3, 3, C.gold); box(t, 18, 52, 3, 3, C.gold);
      R(t, 11, 12, 2, 10, C.gold.b); ball(t, 12, 21, 4, 2, C.gold);
      lampShade(t, 12, 1, 11, 10, 17, C.pinkL);
      for (let x = 4; x < 21; x += 3) E(t, x + 1, 12.5, 1.6, 1.6, "#ffffff");
      heart(t, 10, 4, 1, "#ff7aa0");
    }, { floor: [2, 22] }); } },
    mint: { shade: [6, 3, 12, 7], draw(g) { put(g, 24, 56, (t) => {
      box(t, 2, 25, 20, 30, C.snow); inset(t, 4, 28, 16, 12, C.white); inset(t, 4, 41, 16, 12, C.white);
      R(t, 9, 33, 6, 2, C.mint.b); R(t, 9, 46, 6, 2, C.mint.b);
      R(t, 11, 12, 2, 12, C.steel.b); box(t, 7, 22, 10, 3, C.steel);
      E(t, 12, 9, 8, 7, C.white.b); R(t, 4, 9, 16, 4, C.white.b); R(t, 4, 12, 16, 1, C.white.dd); E(t, 10, 6, 4, 2.5, "#ffffff"); P(t, 8, 5, "#fffdf0");
    }, { floor: [2, 22] }); } },
    vintage: { shade: [5, 3, 14, 5], draw(g) { put(g, 24, 56, (t) => {
      box(t, 2, 24, 20, 27, ramp("#6a4430")); box(t, 0, 21, 24, 4, C.walL);
      inset(t, 4, 28, 16, 9, C.wal); box(t, 10, 31, 4, 2, C.brass); inset(t, 4, 39, 16, 9, C.wal); box(t, 10, 42, 4, 2, C.brass);
      box(t, 3, 51, 3, 4, C.walD); box(t, 18, 51, 3, 4, C.walD);
      R(t, 11, 9, 2, 10, C.brass.b); box(t, 6, 18, 12, 3, C.brass);
      E(t, 12, 6, 8, 4, C.green.b); R(t, 4, 6, 16, 3, C.green.b); R(t, 4, 8, 16, 1, C.green.dd); R(t, 7, 3, 7, 1, C.green.l); P(t, 6, 4, C.green.h);
    }, { floor: [2, 22] }); } },
  },

  // ================= chậu cây 24×52 =================
  plant: {
    cozy: { draw(g, season) { put(g, 24, 52, (t) => {
      // xương rồng trong chậu đất nung (tờ tham khảo); mùa nào trang trí mùa đó
      box(t, 4, 36, 16, 4, C.terra); for (let y = 40; y < 51; y++) { const w = 14 - Math.floor((y - 40) / 4); R(t, 12 - w / 2, y, w, 1, C.terra.b); P(t, 12 - w / 2, y, C.terra.l); R(t, 12 + w / 2 - 2, y, 2, 1, C.terra.d); }
      R(t, 6, 50, 12, 1, C.terra.dd); R(t, 5, 37, 14, 1, C.terra.l);
      const k = C.cactus;
      E(t, 12, 13, 4, 4, k.b); box(t, 8, 13, 8, 24, k, { hi: false }); R(t, 12, 12, 1, 24, k.d); R(t, 9, 12, 1, 24, k.l);
      box(t, 3, 18, 4, 10, k, { hi: false }); E(t, 5, 18, 2, 2, k.b); R(t, 5, 25, 4, 3, k.b);
      box(t, 17, 15, 4, 10, k, { hi: false }); E(t, 19, 15, 2, 2, k.b); R(t, 15, 22, 3, 3, k.b);
      for (const [x, y] of [[10, 16], [14, 20], [10, 26], [14, 31], [4, 22], [19, 19]]) P(t, x, y, "#e8f8d8");
      const fl = (x, y, a, b) => { R(t, x - 1, y, 3, 1, a); R(t, x, y - 1, 1, 3, a); P(t, x, y, b); };
      if (season === "spring") { fl(12, 8, "#ff9fc0", "#fff0a8"); fl(5, 15, "#ff9fc0", "#fff0a8"); fl(19, 12, "#ff9fc0", "#fff0a8"); }
      else if (season === "summer") { E(t, 12, 8, 3, 3, "#ffd34a"); P(t, 12, 8, "#e2774a"); fl(19, 12, "#ffd34a", "#fff6c0"); }
      else if (season === "autumn") { fl(12, 8, "#f0a030", "#ffd04a"); fl(5, 15, "#e0603a", "#ffd04a"); }
      else if (season === "winter") {
        R(t, 9, 9, 7, 2, SNOWC); R(t, 3, 15, 4, 2, SNOWC); R(t, 17, 12, 4, 2, SNOWC);
        R(t, 5, 41, 14, 3, "#e0303e"); box(t, 9, 39, 6, 6, ramp("#ff4a5a"));
      }
    }, { floor: [3, 21] }); } },
    princess: { draw(g) { put(g, 24, 52, (t) => {
      // bụi hồng trong chậu vàng có chân
      box(t, 5, 36, 14, 10, C.gold); box(t, 3, 34, 18, 3, C.gold); R(t, 5, 40, 14, 1, C.gold.d);
      R(t, 8, 46, 8, 2, C.gold.d); box(t, 6, 48, 3, 3, C.gold); box(t, 15, 48, 3, 3, C.gold);
      E(t, 12, 23, 10, 12, C.leaf.d); E(t, 11.5, 22.5, 9.5, 11.5, C.leaf.b); E(t, 9, 19, 5, 5, C.leaf.l);
      for (const [x, y] of [[7, 15], [15, 13], [18, 23], [8, 25], [13, 30], [4, 21], [12, 20]]) { ball(t, x, y, 3, 3, C.rose); P(t, x, y, "#e0587e"); }
    }, { floor: [3, 21] }); } },
    mint: { draw(g) { put(g, 24, 52, (t) => {
      // xương rồng cao trong chậu trắng tròn
      E(t, 12, 44, 9, 7, C.white.d); E(t, 11.5, 43.5, 9, 7, C.white.b); box(t, 3, 35, 18, 8, C.white); R(t, 3, 40, 18, 2, C.mint.b);
      const k = C.cactus;
      E(t, 12.5, 9, 3.5, 3, k.b); box(t, 9, 9, 7, 27, k, { hi: false }); R(t, 12, 8, 1, 27, k.d); R(t, 10, 8, 1, 27, k.l);
      box(t, 3, 19, 4, 11, k, { hi: false }); E(t, 5, 19, 2, 2, k.b); R(t, 5, 27, 5, 3, k.b);
      box(t, 18, 15, 4, 10, k, { hi: false }); E(t, 20, 15, 2, 2, k.b); R(t, 15, 22, 4, 3, k.b);
      for (const [x, y] of [[11, 14], [14, 20], [11, 27], [4, 23], [20, 18]]) P(t, x, y, "#e8f8d8");
      R(t, 11, 5, 3, 2, "#ff9fc0");
    }, { floor: [3, 21] }); } },
    vintage: { draw(g) { put(g, 24, 52, (t) => {
      // dương xỉ trong chậu đồng
      box(t, 6, 36, 12, 12, C.copper); box(t, 4, 33, 16, 4, C.brass); R(t, 6, 41, 12, 1, C.copper.dd); R(t, 8, 48, 8, 3, C.copper.d);
      const f = ramp("#4f8f3a");
      for (const [dx, len] of [[-1, 11], [1, 11], [-2, 9], [2, 9], [0, 13]]) for (let i = 0; i < len; i++) {
        const x = Math.round(12 + dx * i * 0.95), y = Math.round(33 - i * (dx ? 1.7 : 2.3) + (Math.abs(dx) > 1 ? i * i * 0.12 : 0));
        R(t, x - 1, y, 3, 2, i % 3 === 0 ? f.l : f.b); if (i % 2) P(t, x + (dx >= 0 ? 2 : -2), y + 1, f.d);
      }
    }, { floor: [3, 21] }); } },
  },

  // ================= bàn trang điểm 44×99 =================
  vanity: {
    cozy: { draw(g) { put(g, 44, 99, (t) => {
      // gương bầu dục viền trắng trên bàn trắng có ngăn kéo, chai lọ
      R(t, 20, 46, 4, 6, C.white.d);
      E(t, 22, 26, 15, 21, C.white.d); E(t, 21.5, 25.5, 15, 21, C.white.b); E(t, 22, 26, 11.5, 17.5, "#9fd0e8");
      E(t, 21.5, 25.5, 11, 17, "#bfe3f5"); for (let i = 0; i < 10; i++) { P(t, 14 + i, 30 - i * 2, "#ffffff"); P(t, 15 + i, 30 - i * 2, "#e6f6ff"); } R(t, 26, 30, 1, 4, "#e6f6ff");
      box(t, 0, 51, 44, 5, C.white); box(t, 3, 56, 38, 11, C.cream); inset(t, 6, 58, 32, 7, C.cream); box(t, 20, 60, 4, 2, C.gold);
      box(t, 3, 67, 4, 31, C.cream); box(t, 37, 67, 4, 31, C.cream);
      bottle(t, 3, 42, 5, 9, C.pink, C.gold); box(t, 9, 46, 4, 5, C.sky); bottle(t, 35, 43, 6, 8, C.lav, C.lav);
    }, { floor: [3, 41] }); } },
    princess: { draw(g) { put(g, 44, 99, (t) => {
      // gương vòm viền vàng có vương miện, bàn phủ váy ren hồng hai tầng
      E(t, 22, 24, 16, 20, C.gold.d); E(t, 21.5, 23.5, 16, 20, C.gold.b); R(t, 6, 24, 32, 26, C.gold.b); R(t, 37, 24, 1, 26, C.gold.d);
      E(t, 22, 24, 12, 16, "#bfe3f5"); R(t, 10, 24, 24, 24, "#bfe3f5"); for (let i = 0; i < 12; i++) { P(t, 13 + i, 32 - i * 2, "#ffffff"); P(t, 14 + i, 32 - i * 2, "#e6f6ff"); }
      R(t, 15, 1, 14, 5, C.gold.b); for (const x of [15, 21, 27]) R(t, x, -2, 2, 3, C.gold.b); R(t, 15, 5, 14, 1, C.gold.d); P(t, 22, 3, "#ff7aa0"); P(t, 17, 3, "#9fd0f0"); P(t, 27, 3, "#c9b6ff");
      box(t, 0, 50, 44, 5, C.white);
      box(t, 1, 55, 42, 20, C.pinkL); for (let x = 4; x < 42; x += 5) R(t, x, 56, 1, 18, C.pinkL.d);
      for (let x = 1; x < 43; x += 4) E(t, x + 2, 75, 2.2, 2, C.pinkL.b);
      box(t, 0, 76, 44, 22, ramp("#ffb3cb")); for (let x = 3; x < 42; x += 5) R(t, x, 77, 1, 20, ramp("#ffb3cb").d);
      for (let x = 0; x < 44; x += 4) E(t, x + 2, 97, 2.2, 1.6, "#ffffff");
      heart(t, 19, 61, 2, "#ff7aa0", "#ffd6e2");
      bottle(t, 4, 42, 5, 8, C.pink, C.gold); bottle(t, 34, 44, 6, 6, C.lav, C.gold);
    }, { floor: [1, 43] }); } },
    mint: { draw(g) { put(g, 44, 99, (t) => {
      // gương tròn trên chân, bàn trắng hai ngăn mint, chân kim loại mảnh
      ball(t, 22, 22, 14, 14, C.gray, false); E(t, 22, 22, 11.5, 11.5, "#bfe3f5"); for (let i = 0; i < 8; i++) { P(t, 15 + i, 26 - i * 2, "#ffffff"); P(t, 16 + i, 26 - i * 2, "#e6f6ff"); }
      R(t, 21, 36, 2, 13, C.steel.b); box(t, 15, 47, 14, 3, C.steel);
      box(t, 0, 50, 44, 5, C.white); box(t, 2, 55, 40, 10, C.snow); inset(t, 4, 56, 17, 8, C.mint); inset(t, 23, 56, 17, 8, C.mintL);
      R(t, 10, 59, 5, 1, "#ffffff"); R(t, 29, 59, 5, 1, "#ffffff");
      box(t, 4, 65, 3, 33, C.steel); box(t, 37, 65, 3, 33, C.steel);
      bottle(t, 34, 43, 5, 7, C.white, C.mint); box(t, 4, 46, 7, 4, C.leaf);
    }, { floor: [3, 41] }); } },
    vintage: { draw(g) { put(g, 44, 99, (t) => {
      // gương vòm khung gỗ tối, bàn chân cong, núm đồng
      E(t, 22, 14, 14, 11, C.walD.b); R(t, 8, 14, 28, 36, C.walD.b); R(t, 35, 14, 1, 36, C.walD.d);
      E(t, 22, 15, 11, 8, "#cfe2e0"); R(t, 11, 15, 22, 33, "#cfe2e0"); for (let i = 0; i < 12; i++) { P(t, 13 + i, 34 - i * 2, "#f2fbfa"); }
      ball(t, 22, 3, 2, 2, C.brass);
      box(t, 0, 50, 44, 5, C.wal); box(t, 3, 55, 38, 12, ramp("#6a4430")); inset(t, 6, 57, 14, 8, C.wal); inset(t, 24, 57, 14, 8, C.wal);
      box(t, 12, 60, 3, 2, C.brass); box(t, 29, 60, 3, 2, C.brass);
      for (const [x, d] of [[4, 1], [37, -1]]) for (let y = 67; y < 98; y++) { const xx = x + Math.round(Math.sin((y - 67) / 31 * Math.PI) * 3 * d); R(t, xx, y, 3, 1, C.walD.b); P(t, xx, y, C.walD.l); }
      bottle(t, 4, 43, 4, 7, C.cream, C.brass); box(t, 33, 46, 7, 4, C.wine);
    }, { floor: [3, 41] }); } },
  },

  // ================= tủ quần áo 90×170 =================
  wardrobe: {
    cozy: { draw(g) { put(g, 90, 170, (t) => {
      // tủ gỗ hai cánh, mỗi cánh hai tấm lõm, tay nắm vàng; hai hộp trên nóc
      box(t, 3, 22, 84, 138, C.wood);
      for (const dx of [6, 46]) { box(t, dx, 25, 38, 132, C.woodL); inset(t, dx + 4, 30, 30, 54, C.wood); inset(t, dx + 4, 90, 30, 62, C.wood); }
      R(t, 45, 25, 1, 132, C.wood.dd);
      box(t, 40, 84, 3, 12, C.gold); box(t, 47, 84, 3, 12, C.gold);
      box(t, 0, 15, 90, 8, C.woodD); R(t, 1, 22, 88, 1, C.wood.dd);
      box(t, 1, 157, 88, 9, C.woodD); box(t, 5, 166, 7, 3, C.woodD); box(t, 78, 166, 7, 3, C.woodD);
      box(t, 14, 3, 28, 12, C.pink); box(t, 12, 0, 32, 4, C.pinkL); R(t, 26, 0, 4, 15, "#fff0f4");
      box(t, 52, 6, 22, 9, C.sky); box(t, 51, 4, 24, 3, ramp("#bfe3f5"));
    }, { floor: [2, 88] }); } },
    princess: { draw(g) { put(g, 90, 170, (t) => {
      // tủ trắng viền vàng, tim hồng trên cánh, vương miện trên nóc
      box(t, 3, 22, 84, 138, C.white);
      for (const dx of [6, 46]) { box(t, dx, 25, 38, 132, ramp("#ffffff")); inset(t, dx + 4, 30, 30, 54, C.pinkL); inset(t, dx + 4, 90, 30, 62, C.pinkL); }
      R(t, 45, 25, 1, 132, C.white.dd);
      heart(t, 20, 50, 4, "#ff7aa0", "#ffc2d1"); heart(t, 60, 50, 4, "#ff7aa0", "#ffc2d1");
      ball(t, 41, 90, 2, 3, C.gold); ball(t, 49, 90, 2, 3, C.gold);
      box(t, 0, 15, 90, 8, C.gold); for (let x = 0; x < 90; x += 6) E(t, x + 3, 15, 3, 2, C.gold.b);
      box(t, 1, 157, 88, 9, C.gold); box(t, 5, 166, 7, 3, C.gold); box(t, 78, 166, 7, 3, C.gold);
      R(t, 33, 6, 24, 8, C.gold.b); for (const x of [33, 41, 49, 55]) R(t, x, 1, 2, 5, C.gold.b); ball(t, 45, 2, 2, 2, C.gold); R(t, 33, 13, 24, 1, C.gold.d);
      R(t, 37, 8, 3, 3, "#ff7aa0"); R(t, 44, 8, 3, 3, "#9fd0f0"); R(t, 51, 8, 3, 3, "#c9b6ff");
    }, { floor: [2, 88] }); } },
    mint: { draw(g) { put(g, 90, 170, (t) => {
      // khung trắng, cánh mint, tay nắm thanh dọc; chậu dây leo trên nóc rủ xuống
      box(t, 3, 20, 84, 142, C.snow);
      for (const dx of [6, 46]) { box(t, dx, 24, 38, 134, C.mint); R(t, dx + 3, 110, 32, 1, C.mint.d); }
      R(t, 45, 24, 1, 134, C.mint.dd);
      box(t, 39, 64, 3, 40, C.steel); box(t, 48, 64, 3, 40, C.steel);
      box(t, 0, 16, 90, 5, C.white); box(t, 2, 162, 86, 4, C.snow); box(t, 6, 166, 4, 3, C.steel); box(t, 80, 166, 4, 3, C.steel);
      box(t, 12, 6, 24, 10, C.white); R(t, 18, 9, 12, 2, C.mint.b);
      box(t, 60, 7, 12, 9, C.white);
      const v = ramp("#4fae6a");
      for (const [x, y] of [[62, 3], [66, 1], [70, 4], [74, 9], [77, 15], [79, 21], [81, 28], [80, 35], [82, 42]]) leafy(t, x, y, 3, 2.5, v);
    }, { floor: [2, 88] }); } },
    vintage: { draw(g) { put(g, 90, 170, (t) => {
      // gỗ óc chó, đỉnh vòm khắc có nụ vàng, cánh có ô vòm, hộp mũ đỏ rượu
      box(t, 3, 22, 84, 138, C.wal);
      for (const dx of [6, 46]) { box(t, dx, 25, 38, 132, C.walL); E(t, dx + 19, 46, 13, 12, C.wal.dd); E(t, dx + 19, 46, 12, 11, C.wal.b); R(t, dx + 7, 46, 24, 38, C.wal.b); inset(t, dx + 5, 92, 28, 60, C.wal); }
      R(t, 45, 25, 1, 132, C.walD.dd);
      ball(t, 42, 90, 2, 2, C.brass); ball(t, 48, 90, 2, 2, C.brass);
      E(t, 45, 16, 34, 9, C.walD.b); box(t, 0, 15, 90, 8, C.walD); ball(t, 45, 9, 4, 3, C.brass); R(t, 43, 4, 4, 3, C.brass.b);
      box(t, 1, 157, 88, 9, C.walD); box(t, 4, 166, 6, 3, C.walD); box(t, 80, 166, 6, 3, C.walD);
      box(t, 10, -1, 22, 10, C.wine); box(t, 8, -3, 26, 3, ramp("#b8485e")); R(t, 20, -1, 2, 10, "#f2dcb8");
    }, { floor: [2, 88] }); } },
  },

  // ================= tranh 40×36 =================
  picture: {
    cozy: { draw(g) { put(g, 40, 36, (t) => {
      box(t, 0, 0, 40, 36, C.wood); inset(t, 3, 3, 34, 30, C.wood);
      R(t, 4, 4, 32, 18, "#cfeef0"); R(t, 4, 22, 32, 10, "#4fb7c3"); R(t, 4, 22, 32, 1, "#fff1c9"); R(t, 6, 26, 10, 1, "#8fd8e0"); R(t, 20, 29, 12, 1, "#8fd8e0");
      E(t, 27, 15, 5, 5, "#ff9f7a"); E(t, 26, 14, 3, 3, "#ffbf9a");
      R(t, 10, 13, 3, 9, "#e2774a"); R(t, 10, 15, 3, 2, "#fff6ea"); R(t, 9, 12, 5, 1, "#a8506a");
    }, { drop: true }); } },
    princess: { draw(g) { put(g, 40, 36, (t) => {
      box(t, 0, 0, 40, 36, C.gold); for (const [x, y] of [[2, 2], [37, 2], [2, 33], [37, 33]]) ball(t, x, y, 3, 3, C.gold);
      inset(t, 4, 4, 32, 28, C.gold); R(t, 5, 5, 30, 26, "#dff2ff"); R(t, 5, 26, 30, 5, "#bfe8c8");
      box(t, 13, 14, 14, 13, C.pinkL); box(t, 9, 11, 6, 16, C.pink); box(t, 25, 11, 6, 16, C.pink);
      for (const x of [9, 25]) for (let i = 0; i < 5; i++) R(t, x + 3 - Math.ceil(i * 0.6), 6 + i, 1 + Math.ceil(i * 0.6) * 2, 1, "#c9b6ff");
      R(t, 18, 21, 4, 6, "#e07a9e"); R(t, 16, 16, 2, 2, "#ffffff"); R(t, 22, 16, 2, 2, "#ffffff");
    }, { drop: true }); } },
    mint: { draw(g) { put(g, 40, 36, (t) => {
      R(t, 0, 0, 40, 36, C.ink.b); R(t, 0, 0, 40, 1, C.ink.l); R(t, 2, 2, 36, 32, "#fffaf4"); R(t, 2, 2, 36, 1, "#efe6dc");
      t.save(); t.beginPath(); t.rect(2, 2, 36, 32); t.clip(); E(t, 28, 12, 4, 4, "#ffc28a"); E(t, 13, 33, 14, 9, C.mint.b); E(t, 30, 36, 14, 8, C.teal.b); R(t, 2, 33, 36, 1, C.teal.d); t.restore();
    }, { drop: true }); } },
    vintage: { draw(g) { put(g, 40, 36, (t) => {
      E(t, 20, 18, 18, 18, C.brass.d); E(t, 19.5, 17.5, 18, 18, C.brass.b); E(t, 17, 13, 10, 9, C.brass.l); E(t, 20, 18, 14, 14, "#4a3448");
      R(t, 16, 21, 8, 9, "#cfe2e0"); R(t, 16, 21, 2, 9, "#e6f2f0"); R(t, 15, 20, 10, 1, "#a8bcb8");
      for (const [x, y, c] of [[14, 11, "#e86a7a"], [20, 9, "#f2dcb8"], [25, 12, "#e86a7a"], [17, 16, "#ffd86b"], [23, 17, "#f2a0b0"]]) { ball(t, x, y, 3, 3, ramp(c)); }
      R(t, 12, 15, 2, 4, "#4f8f3a"); R(t, 27, 15, 2, 4, "#4f8f3a");
    }, { drop: true }); } },
  },

  // ================= kệ treo tường 30×13 =================
  shelf: {
    cozy: { draw(g) { put(g, 30, 13, (t) => {
      box(t, 3, 2, 7, 7, C.pink); R(t, 2, 1, 9, 2, C.pinkL.b); box(t, 12, 4, 6, 5, C.sky); bottle(t, 20, -1, 6, 10, C.lav, C.lav);
      box(t, 0, 9, 30, 3, C.woodD); box(t, 3, 12, 3, 2, C.woodD); box(t, 24, 12, 3, 2, C.woodD);
    }, { drop: true }); } },
    princess: { draw(g) { put(g, 30, 13, (t) => {
      R(t, 3, 4, 8, 5, C.gold.b); for (const x of [3, 6, 9]) R(t, x, 1, 2, 3, C.gold.b); P(t, 6, 6, "#ff7aa0"); R(t, 3, 8, 8, 1, C.gold.d);
      bottle(t, 14, 2, 5, 7, C.pinkL, C.lav); heart(t, 21, 3, 2, "#ff7aa0", "#ffc2d1");
      box(t, 0, 9, 30, 3, C.white); R(t, 0, 11, 30, 1, C.gold.b); box(t, 2, 12, 3, 2, C.gold); box(t, 25, 12, 3, 2, C.gold);
    }, { drop: true }); } },
    mint: { draw(g) { put(g, 30, 13, (t) => {
      box(t, 1, 2, 3, 7, C.mint); box(t, 4, 0, 3, 9, C.gray); box(t, 7, 1, 3, 8, ramp("#ffe7a6"));
      box(t, 17, 5, 7, 4, C.white); R(t, 19, -1, 1, 6, C.wood.d); R(t, 21, 0, 1, 5, C.wood.d); R(t, 23, -2, 1, 7, C.wood.d);
      box(t, 0, 9, 30, 3, C.snow);
    }, { drop: true }); } },
    vintage: { draw(g) { put(g, 30, 13, (t) => {
      box(t, 1, 1, 3, 8, C.wine); box(t, 4, 2, 3, 7, C.green); box(t, 7, 0, 3, 9, ramp("#c98a4a")); box(t, 10, 3, 3, 6, C.wine);
      bottle(t, 16, 3, 3, 6, C.cream, C.brass); P(t, 17, 2, "#ffb040"); box(t, 21, 2, 6, 7, C.brass); E(t, 24, 5, 2, 2, "#fff6e6");
      box(t, 0, 9, 30, 3, C.wal); box(t, 2, 12, 3, 2, C.walD); box(t, 25, 12, 3, 2, C.walD);
    }, { drop: true }); } },
  },

  // ================= đồng hồ treo tường 22×22 =================
  clock: {
    cozy: { draw(g) { put(g, 22, 22, (t) => {
      ball(t, 11, 11, 10.5, 10.5, C.wood, false); E(t, 11, 11, 8.5, 8.5, C.cream.b); E(t, 12, 12, 8, 8, C.cream.b); E(t, 10.5, 10.5, 7.5, 7.5, "#fffdf6");
      ticks(t, 11, 11, 7, C.wood.dd, true);
    }, { drop: true }); }, live(g, min) { hands(g, 11, 11, min, "#5a3a4a"); R(g, 10, 10, 2, 2, "#e2774a"); } },
    princess: { draw(g) { put(g, 22, 22, (t) => {
      heart(t, 0, 1, 10, "#ff9fc0"); heart(t, 3, 4, 7, "#fffaf4"); R(t, 4, 4, 2, 1, "#ffc2d1");
      ticks(t, 11, 11, 6, C.gold.d);
    }, { drop: true }); }, live(g, min) { hands(g, 11, 11, min, "#e0485e", 3, 5); } },
    mint: { draw(g) { put(g, 22, 22, (t) => {
      box(t, 1, 1, 20, 20, C.gray); R(t, 3, 3, 16, 16, "#ffffff"); R(t, 3, 3, 16, 1, C.gray.d);
      ticks(t, 11, 11, 6, C.steel.d);
    }, { drop: true }); }, live(g, min) { hands(g, 11, 11, min, "#5a4a5e", 4, 6); } },
    vintage: { draw(g) { put(g, 22, 22, (t) => {
      // đồng hồ treo tường có quả lắc (không phải đồng hồ cây): đỉnh vòm, mặt tròn, hộp kính quả lắc bên dưới
      E(t, 11, 1, 8, 4, C.wal.b); ball(t, 11, -3, 2, 2, C.brass);
      box(t, 2, 0, 18, 22, C.wal); E(t, 11, 11, 8, 8, C.brass.b); E(t, 11, 11, 6.5, 6.5, "#fff6e6"); ticks(t, 11, 11, 5, C.walD.b);
      box(t, 5, 22, 12, 16, C.wal); R(t, 7, 24, 8, 12, "#cfe2e0"); R(t, 7, 24, 8, 1, "#a8bcb8"); box(t, 4, 38, 14, 3, C.walD);
    }, { drop: true, M: 12 }); },
      live(g, min) {
        hands(g, 11, 11, min, "#3a2414", 3, 5);
        // quả lắc đung đưa sau kính
        const a = Math.sin(performance.now() / 500) * 0.35, bx = Math.round(11 + Math.sin(a) * 9), by = Math.round(24 + Math.cos(a) * 9);
        g.fillStyle = "#c08a3a"; for (let i = 0; i < 9; i++) g.fillRect(Math.round(11 + Math.sin(a) * i), 24 + Math.round(Math.cos(a) * i), 1, 1);
        g.fillStyle = "#e0b050"; g.fillRect(bx - 2, by - 1, 4, 3); g.fillStyle = "#fff0b0"; g.fillRect(bx - 1, by - 1, 1, 1);
      } },
  },

  // ================= thảm 64×6 =================
  rug: {
    cozy: { draw(g) { put(g, 64, 6, (t) => { box(t, 1, 0, 62, 5, ramp("#7fa8e0")); R(t, 3, 1, 58, 3, "#a8c8f0"); for (let x = 6; x < 58; x += 5) R(t, x, 2, 3, 1, "#ffffff"); }); } },
    princess: { draw(g) { put(g, 64, 6, (t) => {
      R(t, 2, 1, 60, 4, C.pinkL.b); for (let x = 2; x < 62; x += 6) { E(t, x + 3, 1.2, 3.2, 1.6, C.pinkL.b); E(t, x + 3, 4.8, 3.2, 1.5, C.pinkL.d); }
      for (let x = 8, k = 0; x < 58; x += 10, k++) R(t, x, 2, 2, 2, k % 2 ? "#ffffff" : "#ff7aa0");
    }); } },
    mint: { draw(g) { put(g, 64, 6, (t) => { box(t, 1, 0, 62, 5, C.snow); for (let x = 3; x < 61; x += 8) R(t, x, 1, 4, 3, C.mint.b); }); } },
    vintage: { draw(g) { put(g, 64, 6, (t) => {
      box(t, 3, 0, 58, 5, C.wine); R(t, 5, 1, 54, 3, C.wine.d); R(t, 6, 2, 52, 1, C.brass.b); R(t, 30, 1, 4, 3, "#f2dcb8");
      for (let y = 1; y < 5; y += 2) { R(t, 0, y, 3, 1, "#f2dcb8"); R(t, 61, y, 3, 1, "#f2dcb8"); }
    }, { skip: (k) => k === 0xf2dcb8 }); } },
  },

  // ================= rèm 80×92 (kính cửa sổ ở x 14–66 để trống) =================
  curtains: {
    cozy: { draw(g) { put(g, 80, 92, (t) => {
      drape(t, 0, 1, 3, 87, 13, 50, pleats(ramp("#ff8a9e"))); drape(t, 80, -1, 3, 87, 13, 50, pleats(ramp("#ff8a9e")));
      box(t, 0, 48, 10, 4, C.gold); box(t, 70, 48, 10, 4, C.gold);
      box(t, -2, 0, 84, 3, C.woodD); ball(t, -3, 1.5, 2.5, 2.5, C.woodD); ball(t, 83, 1.5, 2.5, 2.5, C.woodD);
    }); } },
    princess: { draw(g) { put(g, 80, 92, (t) => {
      const r = ramp("#ffd6e6");
      drape(t, 0, 1, 3, 88, 13, 52, pleats(r)); drape(t, 80, -1, 3, 88, 13, 52, pleats(r));
      for (let x = 0; x < 80; x += 8) { E(t, x + 4, 7, 4.5, 4, "#ffffff"); E(t, x + 4, 9, 3.5, 2, "#ffeef5"); }
      for (const x of [3, 73]) { heart(t, x, 48, 2, "#ff7aa0"); R(t, x + 1, 53, 1, 3, "#ff7aa0"); R(t, x + 3, 53, 1, 3, "#ff7aa0"); }
      box(t, -2, 0, 84, 3, C.gold); ball(t, -3, 1.5, 3, 3, C.gold); ball(t, 83, 1.5, 3, 3, C.gold);
    }); } },
    mint: { draw(g) { put(g, 80, 92, (t) => {
      const r = ramp("#a8e4d2");
      for (const [x0, s] of [[0, 1], [80, -1]]) for (let i = 0; i < 12; i++) R(t, s > 0 ? x0 + i : x0 - i - 1, 3, 1, 88, pleats(r)[i % 8]);
      for (let x = 1; x < 12; x += 3) { P(t, x, 4, "#ffffff"); P(t, 79 - x, 4, "#ffffff"); }
      box(t, -2, 0, 84, 3, C.snow); box(t, -3, -1, 3, 5, C.steel); box(t, 80, -1, 3, 5, C.steel);
    }); } },
    vintage: { draw(g) { put(g, 80, 92, (t) => {
      const r = ramp("#9a2f45");
      drape(t, 0, 1, 3, 88, 14, 52, pleats(r)); drape(t, 80, -1, 3, 88, 14, 52, pleats(r));
      box(t, -4, 2, 88, 9, r); for (let x = -4; x < 84; x += 11) E(t, x + 5.5, 11, 5.5, 2.5, r.b);
      for (let x = -4; x < 84; x += 2) R(t, x, 13, 1, 2, C.brass.b);
      for (const x of [3, 72]) { box(t, x, 50, 5, 3, C.brass); R(t, x + 2, 53, 1, 4, C.brass.b); box(t, x + 1, 57, 3, 3, C.brass); }
      box(t, -5, 0, 90, 3, C.brass); ball(t, -5, 1.5, 3, 3, C.brass); ball(t, 85, 1.5, 3, 3, C.brass);
    }); } },
  },
};
