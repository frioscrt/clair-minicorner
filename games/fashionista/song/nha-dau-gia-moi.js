// Bên trong nhà đấu giá, bản vẽ lại theo ảnh ChatGPT tờ 43 (tham-khao/chapter-2/43-nha-dau-gia.jpg), 08/12/2026.
// Bản cũ (phiên 3.4b) vẫn ở song/nha-dau-gia.js; chọn bản ở Menu > Hình cảnh (cảnh "auction").
// Giữ nguyên toạ độ của bản cũ (vùng chạm, chỗ đứng, ô món LOT_BOX), chỉ đổi hình:
// cửa vòm đôi khung đá kem có búa đồng · tranh biển Port Lumi khung vàng chạm · tranh oval bà cụ đội mũ · hai hàng ghế nhung
// lưng tròn chân vàng, bảng số đặt trên ghế · giá vẽ phủ nhung đỏ rượu tua vàng, bảng LOT đồng · bục gỗ cột chạm, vòng nguyệt quế,
// búa + đế gỗ + chuông đồng · rèm nhung vén dây tua vàng · đồng hồ treo tường quả lắc · cây cọ chậu sứ kem · biển AUCTION có sao.
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, put } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { at } from "./tiem.js";
import { domeLamp } from "./tiem-3.js";

const AUW = 560, EASEL_X = 344, HOST_X = 432;
const BURG = "#8a3a4a", WAL = "#7a4e30", WOOD = "#c98d5e", BRASS = "#d9a441", CREAM = "#fff3e0", PLUM = "#5a3a4a";
const GOLDW = "#c9923e";   // gỗ thếp vàng (chân ghế, chân giá vẽ)

// nét dày: rải ô vuông w×w dọc đoạn thẳng
function thick(t, x0, y0, x1, y1, w, c) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) R(t, Math.round(x0 + (x1 - x0) * i / n - w / 2), Math.round(y0 + (y1 - y0) * i / n - w / 2), w, w, c);
}
// sao 4 cánh đồng
function star4(t, cx, cy, c, hi) { R(t, cx - 1, cy - 3, 3, 7, c); R(t, cx - 3, cy - 1, 7, 3, c); R(t, cx - 2, cy - 2, 5, 5, c); if (hi) P(t, cx, cy - 1, hi); }

// ---------- tường, gờ trần, ốp chân tường, sàn xương cá ----------
function shell(g) {
  const wall = "#fbead8", stripe = "#f3d6c4", bg = ramp(BURG), wd = ramp(WAL), wn = ramp("#93564e");
  R(g, 0, 0, AUW, 166, wall);
  for (let x = 0; x < AUW; x += 20) { R(g, x + 6, 16, 9, 102, stripe); R(g, x + 15, 16, 1, 102, ramp(stripe).d); R(g, x + 6, 16, 1, 102, ramp(stripe).l); }
  // gờ trần đỏ rượu + nẹp răng cưa gỗ
  R(g, 0, 0, AUW, 3, bg.dd); R(g, 0, 3, AUW, 7, bg.b); R(g, 0, 3, AUW, 1, bg.l); R(g, 0, 9, AUW, 1, bg.d);
  R(g, 0, 10, AUW, 5, ramp(WOOD).b); R(g, 0, 10, AUW, 1, ramp(WOOD).h);
  for (let x = 1; x < AUW; x += 6) R(g, x, 12, 3, 2, ramp(WOOD).d);
  R(g, 0, 15, AUW, 1, ramp(wall).dd);
  // nẹp ngang + ốp gỗ đỏ nâu có ô lõm
  R(g, 0, 116, AUW, 6, wd.b); R(g, 0, 116, AUW, 1, wd.h); R(g, 0, 117, AUW, 1, wd.l); R(g, 0, 121, AUW, 1, wd.dd);
  R(g, 0, 122, AUW, 36, wn.b);
  for (let x = 4; x < AUW; x += 38) { inset(g, x, 127, 32, 26, ramp(wn.d)); R(g, x + 3, 130, 26, 1, wn.d); R(g, x + 3, 130, 1, 20, wn.d); R(g, x + 28, 130, 1, 20, wn.l); R(g, x + 3, 149, 26, 1, wn.l); }
  R(g, 0, 156, AUW, 8, wd.d); R(g, 0, 156, AUW, 1, wd.l); R(g, 0, 157, AUW, 1, wd.b); R(g, 0, 164, AUW, 2, wd.o);
  // sàn gỗ xương cá cam nâu: cột 8 điểm, ván chéo đổi chiều mỗi cột
  const f = ramp("#d49a6e");
  R(g, 0, 166, AUW, RH - 166, f.b);
  for (let y = 166; y < RH; y++) for (let x = 0; x < AUW; x++) {
    const col = x >> 3, u = ((col & 1 ? x + y : x - y) % 8 + 8) % 8;
    if (u === 0) P(g, x, y, f.d); else if (u === 1) P(g, x, y, f.l);
  }
  for (let x = 0; x < AUW; x += 8) for (let y = 166; y < RH; y += 2) P(g, x, y, f.d);
  R(g, 0, 166, AUW, 2, f.dd);
}

// ---------- cửa vòm đôi khung đá kem, búa đồng (cửa ra phố) ----------
function archDoor(g) {
  const st = ramp("#f1e0c4"), wd = ramp("#7a4630"), br = ramp(BRASS);
  at(g, 0, B - 140, () => put(g, 60, 140, (t) => {
    // khung đá: vòm + hai cột
    for (let y = 0; y < 140; y++) { const k = y < 30 ? Math.sqrt(Math.max(0, 1 - ((30 - y) / 30) ** 2)) : 1, hw = Math.round(30 * k); if (hw) R(t, 30 - hw, y, hw * 2, 1, y < 3 ? st.l : st.b); }
    R(t, 0, 30, 3, 110, st.l); R(t, 57, 30, 3, 110, st.d); R(t, 8, 30, 1, 110, st.d); R(t, 51, 30, 1, 110, st.l);
    box(t, -2, 128, 12, 12, st); box(t, 50, 128, 12, 12, st); box(t, -2, 26, 12, 6, st); box(t, 50, 26, 12, 6, st);
    box(t, 25, -3, 10, 10, st); R(t, 27, -1, 6, 1, st.h);                           // đá đỉnh vòm
    // lòng cửa gỗ óc chó
    for (let y = 8; y < 140; y++) { const k = y < 32 ? Math.sqrt(Math.max(0, 1 - ((32 - y) / 22) ** 2)) : 1, hw = Math.round(21 * k); if (hw) R(t, 30 - hw, y, hw * 2, 1, wd.b); }
    R(t, 29, 12, 2, 128, wd.dd); R(t, 10, 32, 1, 108, wd.l);
    for (const lx of [12, 33]) {                                                     // ô lõm mỗi cánh
      inset(t, lx, 42, 15, 34, ramp(wd.d)); inset(t, lx, 84, 15, 22, ramp(wd.d)); inset(t, lx, 112, 15, 22, ramp(wd.d));
      R(t, lx + 2, 44, 11, 1, wd.dd);
    }
    for (let y = 14; y < 34; y++) { const k = Math.sqrt(Math.max(0, 1 - ((34 - y) / 18) ** 2)), hw = Math.round(17 * k); if (hw) { R(t, 30 - hw, y, hw, 1, wd.d); R(t, 31, y, hw - 1, 1, wd.d); } }
    // tay nắm đồng dọc
    for (const hx of [25, 34]) { R(t, hx, 80, 2, 14, br.b); P(t, hx, 80, br.h); R(t, hx + 1, 92, 1, 2, br.d); }
    // búa đồng trên cửa: đầu búa chéo + cán
    thick(t, 22, 26, 34, 20, 5, br.b); thick(t, 21, 25, 33, 19, 2, br.l); P(t, 22, 23, br.h);
    thick(t, 30, 25, 40, 36, 2, br.d); thick(t, 29, 24, 39, 35, 1, br.b);
  }, { floor: [0, 60] }));
}

// ---------- tranh biển Port Lumi, khung vàng chạm ----------
function seaPainting(g) {
  const go = ramp(BRASS);
  at(g, 64, 30, () => put(g, 84, 52, (t) => {
    box(t, 0, 0, 84, 52, go); R(t, 2, 2, 80, 1, go.h); R(t, 3, 3, 78, 2, go.d); R(t, 3, 47, 78, 1, go.l);
    // gờ chạm: bốn góc + giữa trên dưới
    for (const [cx, cy] of [[2, 2], [81, 2], [2, 49], [81, 49]]) { ball(t, cx, cy, 4, 4, go); }
    E(t, 42, 0, 8, 3, go.b); E(t, 42, -1, 5, 2, go.l); P(t, 40, -2, go.h); E(t, 42, 52, 6, 2, go.b);
    E(t, 0, 26, 2, 5, go.b); E(t, 84, 26, 2, 5, go.d);
    const ix = 6, iy = 6, iw = 72, ih = 40;
    R(t, ix, iy, iw, ih, "#bfe8ff"); R(t, ix, iy, iw, 6, "#a9dcf6");
    E(t, ix + 14, iy + 10, 7, 2.5, "#ffffff"); E(t, ix + 19, iy + 8, 5, 2.5, "#ffffff"); E(t, ix + 40, iy + 7, 5, 2, "#fff6ea");
    R(t, ix, iy + 22, iw, ih - 22, "#5fa8cc"); R(t, ix, iy + 22, iw, 1, "#a7d8ec");
    for (const [sx, sy] of [[4, 26], [20, 30], [8, 34], [30, 27], [14, 37]]) R(t, ix + sx, iy + sy, 5, 1, "#8cc8e2");
    // thuyền buồm trắng
    for (let i = 0; i < 9; i++) R(t, ix + 20 - Math.floor(i / 2), iy + 12 + i, 1 + Math.floor(i / 2), 1, "#ffffff");
    R(t, ix + 20, iy + 11, 1, 11, "#8a6a5a"); R(t, ix + 14, iy + 22, 11, 2, "#8a4a3a");
    // đồi, phố nhà mái ngói, hải đăng bên phải
    E(t, ix + 58, iy + 30, 18, 9, "#86b56a"); E(t, ix + 66, iy + 26, 10, 8, "#86b56a"); R(t, ix + 42, iy + 32, 30, 8, "#e8cf9e");
    for (const [hx, hy, hw, hh, roof] of [[42, 22, 8, 8, "#d9705a"], [49, 19, 7, 10, "#e08a62"], [55, 22, 8, 8, "#c9604f"], [62, 17, 7, 12, "#d9705a"], [46, 27, 9, 6, "#e08a62"], [56, 28, 10, 5, "#c9604f"]]) {
      R(t, ix + hx, iy + hy, hw, hh, "#fff3e0"); R(t, ix + hx + hw - 1, iy + hy, 1, hh, "#e8d6c0");
      for (let r = 0; r < 3; r++) R(t, ix + hx - 1 + r, iy + hy - 3 + r, hw + 2 - 2 * r, 1, roof);
      P(t, ix + hx + 2, iy + hy + 3, "#6aa8c8");
    }
    R(t, ix + 66, iy + 4, 4, 14, "#fff6ea"); R(t, ix + 66, iy + 8, 4, 2, "#e0485e"); R(t, ix + 66, iy + 13, 4, 2, "#e0485e");
    R(t, ix + 65, iy + 2, 6, 2, "#c94a56"); R(t, ix + 67, iy, 2, 2, "#c94a56"); P(t, ix + 67, iy + 5, "#ffe7a6");
  }, { drop: true }));
}
// tranh oval nhỏ: bà cụ đội mũ (giữ câu thoại cũ)
function ladyOval(g, x, y) {
  const go = ramp(BRASS);
  at(g, x, y, () => put(g, 24, 30, (t) => {
    E(t, 12, 15, 12, 15, go.b); E(t, 11, 14, 11, 14, go.l); E(t, 12, 15, 9, 12, go.d); E(t, 12, 15, 8.5, 11.5, "#6a5048");
    E(t, 12, 24, 7, 5, "#8a3a4a"); E(t, 12, 15, 4, 4.5, "#f2c6a0"); P(t, 10, 15, PLUM); P(t, 13, 15, PLUM);
    E(t, 12, 10, 8, 2, "#3a2a3a"); R(t, 8, 6, 8, 4, "#3a2a3a"); R(t, 8, 9, 8, 1, "#c9604f");
    E(t, 12, 21, 4, 1.5, "#fff6ea"); P(t, 4, 6, go.h);
  }, { drop: true }));
}

// ---------- ghế nhung lưng tròn chân vàng, bảng số trên ghế ----------
function chair(g, x, n) {
  const vv = ramp(BURG), gw = ramp(GOLDW), cr = ramp("#fff0d8");
  at(g, x, B - 64, () => put(g, 32, 64, (t) => {
    // lưng ghế: khung vàng tròn đầu, nệm nhung có nút
    for (let y = 0; y < 38; y++) { const k = y < 8 ? Math.sqrt(Math.max(0, 1 - ((8 - y) / 8) ** 2)) : 1, hw = Math.round(12 * k); if (hw) R(t, 12 - hw, y, hw * 2, 1, gw.b); }
    for (let y = 3; y < 36; y++) { const k = y < 10 ? Math.sqrt(Math.max(0, 1 - ((10 - y) / 7) ** 2)) : 1, hw = Math.round(9 * k); if (hw) R(t, 12 - hw, y, hw * 2, 1, y < 6 ? vv.l : vv.b); }
    R(t, 4, 9, 2, 25, vv.l); R(t, 18, 9, 2, 26, vv.d); P(t, 7, 6, vv.h); P(t, 8, 5, vv.h);
    for (const [bx, by] of [[8, 13], [16, 13], [12, 19], [8, 25], [16, 25]]) { P(t, bx, by, vv.dd); P(t, bx - 1, by - 1, vv.l); }
    R(t, 0, 9, 1, 27, gw.l); R(t, 10, 0, 4, 1, gw.h);
    // đệm ngồi nhô sang phải + viền vàng
    box(t, 2, 34, 30, 10, vv); R(t, 4, 35, 24, 1, vv.h); R(t, 3, 42, 28, 1, vv.d);
    R(t, 2, 44, 30, 3, gw.b); R(t, 2, 44, 30, 1, gw.l); R(t, 3, 46, 29, 1, gw.d);
    // chân cong
    for (const [lx, dir] of [[3, -1], [27, 1]]) for (let y = 47; y < 64; y++) { const k = (y - 47) / 17, ox = Math.round(dir * Math.sin(k * Math.PI) * 1.5); R(t, lx + ox, y, 3, 1, dir < 0 ? gw.b : gw.d); P(t, lx + ox, y, dir < 0 ? gw.l : gw.b); }
    R(t, 13, 47, 2, 13, gw.dd);
    // bảng số dựa vào lưng ghế
    if (n) {
      thick(t, 20, 32, 25, 43, 2, ramp(WOOD).d);
      E(t, 18, 26, 8, 7, cr.d); E(t, 17.5, 25.5, 7.5, 6.5, cr.b); E(t, 15, 23, 3, 2, cr.h);
      const s = String(n), w = pixWidth(s, 1); pixText(t, s, 18 - (w >> 1), 24, BURG, 1);
    }
  }, { floor: [0, 32] }));
}

// ---------- giá vẽ phủ nhung, bảng LOT đồng (món đặt lên lúc chạy) ----------
function easel(g) {
  const wd = ramp(GOLDW), vv = ramp(BURG), br = ramp(BRASS), cr = ramp("#fff8ec");
  at(g, EASEL_X - 26, B - 122, () => put(g, 52, 122, (t) => {
    // chân giá chữ A + thanh ngang
    for (let y = 92; y < 122; y++) { const k = (y - 92) / 30; R(t, Math.round(22 - k * 16), y, 3, 1, wd.b); P(t, Math.round(22 - k * 16), y, wd.l); R(t, Math.round(27 + k * 16), y, 3, 1, wd.d); }
    R(t, 25, 92, 2, 30, wd.dd); box(t, 10, 110, 32, 3, wd);
    R(t, 25, 0, 2, 20, wd.d);
    // bảng kem viền đồng (ô món)
    box(t, 6, 17, 40, 48, br); R(t, 8, 20, 36, 43, cr.b); R(t, 8, 20, 36, 1, cr.h); R(t, 43, 20, 1, 43, cr.d);
    // diềm nhung trên + hai vạt rủ hai bên
    for (let x = 4; x < 48; x++) { const d = 3 + (Math.floor((x - 4) / 6) % 2); R(t, x, 15, 1, d, x % 6 === 0 ? vv.d : vv.b); }
    R(t, 4, 15, 44, 1, vv.l);
    for (let y = 16; y < 66; y++) { const w = 3 + Math.floor((y - 16) / 18); R(t, 3, y, w, 1, vv.b); P(t, 3, y, vv.l); R(t, 49 - w, y, w, 1, vv.d); }
    // khăn nhung phủ dưới bảng, nếp gấp, tua vàng
    for (let y = 64; y < 98; y++) { const k = (y - 64) / 34, l = Math.round(4 - k * 3), r = Math.round(48 + k * 3);
      R(t, l, y, r - l, 1, vv.b);
      for (const f of [0.18, 0.42, 0.66, 0.86]) P(t, Math.round(l + f * (r - l)), y, vv.d);
      for (const f of [0.3, 0.55]) P(t, Math.round(l + f * (r - l)), y, vv.l);
      P(t, l, y, vv.l); P(t, r - 1, y, vv.dd);
    }
    R(t, 1, 97, 50, 3, br.b); R(t, 1, 97, 50, 1, br.l);
    for (let x = 1; x < 51; x += 2) R(t, x, 100, 1, 3, x % 4 === 1 ? br.b : br.d);
    // bảng LOT đồng mặt kem
    box(t, 13, 2, 26, 12, br); R(t, 15, 4, 22, 8, "#fff0d0"); R(t, 15, 4, 22, 1, "#fff8e8");
    pixText(t, "LOT", 26 - (pixWidth("LOT", 1) >> 1), 6, "#7a3a3a", 1);
    ball(t, 26, -1, 2, 2, br);
  }, { floor: [4, 48] }));
}

// ---------- bục gỗ: cột chạm, vòng nguyệt quế, búa + đế + chuông (lớp trước, che chân Odette) ----------
function podium(g) {
  const wd = ramp("#8a5032"), br = ramp(BRASS), dk = ramp("#6a3a28");
  at(g, HOST_X - 34, B - 70, () => put(g, 68, 70, (t) => {
    box(t, 0, 8, 68, 8, wd); R(t, 2, 9, 64, 1, wd.h); R(t, 1, 14, 66, 1, wd.dd);
    R(t, 3, 16, 62, 46, wd.b); R(t, 3, 16, 62, 2, wd.dd);
    for (const px of [5, 55]) {                                                       // hai cột chạm
      box(t, px - 1, 18, 10, 4, wd); box(t, px, 22, 8, 36, ramp(wd.l)); R(t, px + 2, 24, 1, 32, wd.h); R(t, px + 5, 24, 1, 32, wd.b); box(t, px - 1, 56, 10, 4, wd);
    }
    inset(t, 17, 22, 34, 36, dk); R(t, 20, 25, 28, 1, br.d); R(t, 20, 54, 28, 1, br.d); R(t, 20, 25, 1, 30, br.d); R(t, 47, 25, 1, 30, br.d);
    // vòng nguyệt quế vàng
    for (let i = 0; i < 7; i++) {
      const a = (110 + i * 22) * Math.PI / 180, lx = Math.round(34 + Math.cos(a) * 9), ly = Math.round(41 + Math.sin(a) * 9) - 2;
      R(t, lx - 1, ly, 2, 2, br.b); P(t, lx - 1, ly, br.h); R(t, 68 - lx - 1, ly, 2, 2, br.b); P(t, 68 - lx, ly, br.l);
    }
    R(t, 32, 47, 4, 2, br.b); P(t, 33, 47, br.h);
    box(t, 0, 62, 68, 8, wd); R(t, 2, 63, 64, 1, wd.l);
    // đế gỗ + búa
    E(t, 18, 7, 8, 2.5, wd.d); E(t, 18, 6, 8, 2, wd.l); R(t, 11, 6, 14, 2, wd.b);
    thick(t, 22, 2, 34, 7, 2, ramp(WOOD).b); P(t, 33, 6, ramp(WOOD).d);
    thick(t, 15, 4, 21, 0, 5, ramp(WOOD).b); thick(t, 14, 3, 20, -1, 2, ramp(WOOD).l); P(t, 15, 1, ramp(WOOD).h);
    // chuông đồng
    E(t, 54, 4, 4.5, 4, br.b); E(t, 53, 3, 2.5, 2, br.l); P(t, 52, 2, br.h); R(t, 49, 7, 11, 1, br.d); ball(t, 54, -1, 1.5, 1.5, br);
  }, { floor: [0, 68] }));
}

// ---------- rèm nhung vén, dây tua vàng ----------
function drape(g) {
  const vv = ramp(BURG), br = ramp(BRASS);
  at(g, 462, 14, () => put(g, 40, 152, (t) => {
    const edge = (y) => y < 84 ? [Math.round(20 * (y / 84) ** 1.4), 36] : [Math.round(20 - (y - 84) / 68 * 18), Math.round(34 + (y - 84) / 68 * 5)];
    for (let y = 0; y < 148; y++) {
      const [l, r] = edge(y); R(t, l, y, r - l, 1, vv.b);
      for (const f of [0.15, 0.4, 0.65, 0.88]) P(t, Math.round(l + f * (r - l)), y, vv.d);
      for (const f of [0.27, 0.52, 0.76]) P(t, Math.round(l + f * (r - l)), y, vv.l);
      P(t, l, y, vv.l); P(t, r - 1, y, vv.dd);
    }
    for (let y = 148; y < 152; y++) { const [l, r] = edge(y); for (let x = l; x < r; x += 2) R(t, x, y, 1, 1, br.b); R(t, l, 147, r - l, 1, br.l); }
    // dây buộc + tua
    R(t, 18, 82, 19, 4, br.b); R(t, 18, 82, 19, 1, br.h); for (let x = 19; x < 37; x += 3) P(t, x, 84, br.d);
    R(t, 31, 86, 2, 8, br.b); E(t, 32, 95, 3, 2.5, br.l);
    for (let y = 97; y < 110; y++) { const w = 3 + Math.floor((y - 97) / 4); R(t, 32 - w, y, w * 2, 1, br.b); P(t, 32 - w, y, br.l); P(t, 31 + w, y, br.d); }
    for (let x = 27; x < 38; x += 2) P(t, x, 110, br.d);
  }, {}));
}

// ---------- đồng hồ treo tường quả lắc (quả lắc vẽ lúc chạy: drawPendulumNew) ----------
export const CLOCK_PIVOT = [508, 60];
function wallClock(g) {
  const wd = ramp("#8a5032"), br = ramp(BRASS);
  at(g, 491, 18, () => put(g, 34, 104, (t) => {
    for (let y = 0; y < 8; y++) R(t, 17 - y * 2 - 2, y, (y * 2 + 2) * 2 + 1, 1, y < 2 ? wd.l : wd.b);   // mái nhọn
    ball(t, 17, -2, 2, 2, br);
    box(t, 1, 7, 32, 28, wd); R(t, 3, 9, 1, 24, wd.h);
    E(t, 17, 21, 11, 11, br.d); E(t, 16.5, 20.5, 10.5, 10.5, br.b); E(t, 16.5, 20.5, 8.5, 8.5, "#fff8ec"); P(t, 12, 15, "#ffffff");
    for (let i = 0; i < 12; i++) P(t, 17 + Math.round(Math.cos(i / 6 * Math.PI) * 7), 21 + Math.round(Math.sin(i / 6 * Math.PI) * 7), "#7a5a4a");
    R(t, 17, 15, 1, 6, PLUM); R(t, 17, 21, 5, 1, PLUM); P(t, 17, 21, br.d);
    box(t, 4, 35, 26, 4, wd);
    box(t, 6, 39, 22, 58, wd); R(t, 7, 40, 1, 56, wd.l);
    inset(t, 9, 41, 16, 50, ramp("#efe0c6")); R(t, 10, 43, 2, 1, "#ffffff"); R(t, 10, 44, 1, 3, "#ffffff");
    box(t, 3, 96, 28, 6, wd); E(t, 17, 103, 6, 2, wd.d);
  }, { drop: true }));
}
export function drawPendulumNew(g, cam, now) {
  const [x0, y0] = CLOCK_PIVOT, x = x0 - cam, a = Math.sin(now / 520) * 0.22, L = 24;
  for (let i = 0; i < L; i++) P(g, x + Math.round(Math.sin(a) * i), y0 + Math.round(Math.cos(a) * i), i % 2 ? "#b07a30" : "#d9a441");
  const px = x + Math.round(Math.sin(a) * L), py = y0 + Math.round(Math.cos(a) * L);
  E(g, px + 0.5, py + 0.5, 5, 5, "#a06a28"); E(g, px, py, 4.5, 4.5, "#d9a441"); E(g, px - 1, py - 1, 2.5, 2.5, "#f0c868"); R(g, px - 2, py - 3, 2, 1, "#fff1a8");
}

// ---------- cây cọ chậu sứ kem ----------
function palm(g) {
  const lf = ramp("#6fae5f"), cr = ramp("#f3e6d0");
  at(g, 518, B - 72, () => put(g, 44, 72, (t) => {
    const fr = [[-168, 22], [-148, 26], [-125, 24], [-102, 26], [-80, 25], [-56, 26], [-34, 24], [-12, 21], [-140, 15], [-70, 16], [-40, 15]];
    for (const [deg, len] of fr) {
      const a = deg * Math.PI / 180;
      for (let i = 2; i < len; i++) {
        const k = i / len, droop = k * k * 6, x = 22 + Math.cos(a) * i, y = 44 + Math.sin(a) * i + droop, w = Math.max(1, Math.round(3.2 * Math.sin(k * Math.PI)));
        R(t, Math.round(x - w / 2), Math.round(y - w / 2), w, w, k < 0.5 ? lf.b : lf.l);
        if (i % 3 === 0 && w > 1) P(t, Math.round(x), Math.round(y), lf.d);
      }
    }
    // chậu sứ: miệng, thân tròn, cổ, đế
    box(t, 9, 44, 26, 3, cr);
    for (let y = 47; y < 58; y++) { const k = (y - 47) / 11, hw = Math.round(12 - k * k * 7); R(t, 22 - hw, y, hw * 2, 1, cr.b); P(t, 22 - hw, y, cr.l); P(t, 21 + hw, y, cr.d); }
    R(t, 13, 49, 2, 5, cr.h); R(t, 18, 51, 8, 1, ramp("#d9b98a").b);
    R(t, 19, 58, 6, 6, cr.b); R(t, 23, 58, 2, 6, cr.d); box(t, 13, 64, 18, 6, cr); R(t, 12, 69, 20, 3, cr.d);
  }, { floor: [10, 34] }));
}

// ---------- biển AUCTION đỏ rượu viền đồng, hai sao ----------
function sign(g, cx, y) {
  const text = "AUCTION", tw = pixWidth(text, 2), w = tw + 40, h = 24, x = Math.round(cx - w / 2), vv = ramp(BURG), br = ramp(BRASS);
  at(g, x, y, () => put(g, w, h, (t) => {
    for (let j = 0; j < h; j++) { const cut = Math.round(Math.abs(j - (h - 1) / 2) / 2.2); R(t, cut, j, w - cut * 2, 1, br.b); }
    for (let j = 2; j < h - 2; j++) { const cut = Math.round(Math.abs(j - (h - 1) / 2) / 2.2) + 2; R(t, cut, j, w - cut * 2, 1, j < 4 ? vv.l : j > h - 5 ? vv.d : vv.b); }
    R(t, 6, 1, w - 12, 1, br.h); R(t, 6, h - 2, w - 12, 1, br.d);
    star4(t, 12, 12, br.b, br.h); star4(t, w - 13, 12, br.b, br.h);
    pixText(t, text, 20, 7, CREAM, 2);
  }, { drop: true }));
}

export function drawHallNew() {
  const back = document.createElement("canvas"); back.width = AUW; back.height = RH;
  const g = back.getContext("2d");
  shell(g);
  for (const x of [190, 344]) domeLamp(g, x);
  sign(g, 408, 22);
  archDoor(g);
  seaPainting(g);
  ladyOval(g, 280, 26);   // cao lên cho khỏi bị đầu khách quen che
  drape(g);
  wallClock(g);
  // hai cặp ghế so le như tờ 43: ghế sau ở lớp này, ghế trước ở lớp front (che chân khách quen)
  chair(g, 138, 7); chair(g, 206, 18);
  easel(g);
  palm(g);
  const front = document.createElement("canvas"); front.width = AUW; front.height = RH;
  const fg = front.getContext("2d");
  podium(fg);
  chair(fg, 162, 12); chair(fg, 230, 25);
  return { back, front };
}
