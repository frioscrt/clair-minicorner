// Phiên 3.5a: bên trong hai tiệm khu Boho Beach (vẽ tạm bằng code; có ảnh ChatGPT tờ 15 thì vẽ lại, giữ vùng chạm).
// DRIFTWOOD (Marisol): tường ván quét vôi, mành macramé, giá tre, giá váy gỗ trôi dạt, rổ mây phụ kiện, quầy gỗ có vỏ sò.
// SANDY TOES (Kiki): tường ván xanh biển nhạt, kệ thùng gỗ 3 tầng, ghế mây, bục cát cho dép, cây treo tất bằng gỗ trôi dạt.
// Phép tính kệ, vùng chạm, chỗ đặt món giữ nguyên như Lumi Boutique (BT_SPOTS) và Lumi Sparkle (SP_SPOTS); ở đây chỉ vẽ.
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, glass, put } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { at, door, styleSign, mirror, garment, hanger, trinket, RARE_LV, BTW } from "./tiem.js";
import { SPW, shoeS, sockS, big, heelStand } from "./tiem-2.js";
import { artOf } from "./ban-ve.js";
import { drawDriftNew, drawSandyNew } from "./tiem-4-moi.js";

const DRIFT = "#b9a388", BAMBOO = "#c9a46a", STRAW = "#d9b06a", TEAL = "#3fa3a0", CORAL = "#f08a7a", TERRA = "#c9734a", SAGE = "#8fae7a", CREAM = "#fff3e0", ROPE = "#c9a46a";

// tường ván dọc + gờ trần gỗ trôi dạt + ốp chân tường đan mây + sàn gỗ sáng có thảm dệt
function bShell(g, w, wall) {
  const r = ramp(wall), dw = ramp(DRIFT);
  R(g, 0, 0, w, 162, r.b);
  for (let x = 0, k = 0; x < w; x += 10, k++) { R(g, x, 12, 1, 116, r.d); if (k % 4 === 1) R(g, x + 1, 12, 9, 116, r.l); }
  R(g, 0, 0, w, 8, dw.b); R(g, 0, 0, w, 1, dw.l); R(g, 0, 8, w, 2, dw.d);
  for (let x = 6; x < w; x += 40) { R(g, x, 10, 2, 3, ROPE); }
  // ốp chân tường đan mây
  const st = ramp(STRAW);
  R(g, 0, 122, w, 4, dw.b); R(g, 0, 122, w, 1, dw.l);
  R(g, 0, 126, w, 36, st.b);
  for (let y = 126; y < 162; y += 4) for (let x = (y / 4) % 2 ? 0 : 4; x < w; x += 8) { R(g, x, y, 4, 2, st.l); R(g, x + 4, y + 2, 4, 2, st.d); }
  R(g, 0, 156, w, 6, dw.b); R(g, 0, 156, w, 1, dw.l); R(g, 0, 162, w, 3, dw.d); R(g, 0, 165, w, 1, dw.o);
  // sàn gỗ sáng ván ngang
  R(g, 0, 166, w, RH - 166, "#e2c69e");
  for (let y = 166; y < RH; y += 7) { R(g, 0, y + 6, w, 1, "#c9a880"); for (let x = ((y / 7) % 3) * 37; x < w; x += 110) R(g, x, y, 1, 6, "#c9a880"); }
}
// thảm dệt sọc trên sàn
export function rug(g, x, w) {
  for (let i = 0; i < 4; i++) R(g, x + 6 - i * 2, 172 + i * 4, w - 12 + i * 4, 4, [TERRA, CREAM, TEAL, CREAM][i]);
  for (let xx = x; xx < x + w; xx += 3) { R(g, xx, 188, 1, 3, CREAM); }
}
// đèn mây treo trần (chao đan hình bầu)
export function rattanLamp(g, x) {
  R(g, x, 12, 1, 14, "#6a5040");
  at(g, x - 11, 24, () => put(g, 22, 18, (t) => {
    const s = ramp(STRAW); E(t, 11, 9, 11, 9, s.b);
    for (let y = 1; y < 18; y += 3) R(t, 2, y, 18, 1, s.d); for (let xx = 3; xx < 20; xx += 4) R(t, xx, 1, 1, 16, s.l);
    R(t, 7, 16, 8, 2, "#fff6d0");
  }, {}));
}
// bảng tên gỗ trôi dạt treo dây
function driftPlaque(g, cx, y, text, col) {
  const w = pixWidth(text, 2) + 26, x = Math.round(cx - w / 2), dw = ramp(DRIFT);
  for (let i = 12; i < y; i++) { P(g, cx - 28, i, ROPE); P(g, cx + 28, i, ROPE); }
  at(g, x, y, () => put(g, w, 26, (t) => {
    E(t, 0, 13, 4, 10, dw.b); E(t, w, 13, 4, 10, dw.b);
    box(t, 0, 0, w, 26, dw); for (let i = 7; i < w - 6; i += 15) R(t, i, 4 + (i % 5), 7, 1, dw.d);
    pixText(t, text, 13, 9, col, 2);
  }, { drop: true }));
}
// mành macramé treo tường
export function macrame(g, x, y, w, h) {
  at(g, x, y, () => put(g, w, h, (t) => {
    box(t, -4, 0, w + 8, 4, ramp(DRIFT));
    const c = ramp(CREAM);
    for (let i = 2; i < w; i += 4) for (let j = 4; j < h - 10; j++) { const zig = Math.round(Math.sin((j + i) / 4) * 1.5); P(t, i + zig, j, (j + i) % 6 < 2 ? c.d : c.b); }
    for (let j = 10; j < h - 14; j += 12) for (let i = 4; i < w - 4; i += 8) R(t, i, j + (i % 16 ? 6 : 0), 4, 3, c.b);
    for (let i = 2; i < w; i += 3) R(t, i, h - 10, 1, 8 + (i % 4), c.d);
  }, { drop: true }));
}
// chậu cỏ lau pampas
export function pampas(g) {
  put(g, 30, 70, (t) => {
    box(t, 7, 46, 16, 24, ramp(TERRA)); R(t, 5, 44, 20, 3, ramp(TERRA).l);
    for (let i = 0; i < 6; i++) { const x = 6 + i * 4, top = 4 + (i % 3) * 6; R(t, x, top + 8, 1, 46 - top - 8, "#b4a07a"); ball(t, x, top + 6, 3, 8, ramp("#efe0c4"), false); }
  }, { floor: [4, 26] });
}

// ================= DRIFTWOOD =================
// giá tre: hai cột tre có đốt, thanh ngang, kệ dưới (áo: thêm khăn gấp)
export function bambooRail(g, w, items, kind) {
  const bm = ramp(BAMBOO);
  put(g, w, 112, (t) => {
    for (const x of [3, w - 7]) { R(t, x, 14, 5, 92, bm.b); R(t, x, 14, 1, 92, bm.l); for (let y = 24; y < 104; y += 18) R(t, x, y, 5, 2, bm.d); }
    R(t, 0, 15, w, 4, bm.b); R(t, 0, 15, w, 1, bm.l); R(t, 0, 18, w, 1, bm.d);
    box(t, 1, 104, w - 2, 5, ramp(DRIFT));
    if (kind === "tops") {
      box(t, 1, 84, w - 2, 4, ramp(DRIFT));
      [[CREAM, 8], [CORAL, 34], [SAGE, 60], [TERRA, 86]].forEach(([c, bx]) => { if (bx + 22 < w) for (let k = 0; k < 3; k++) box(t, bx, 98 - k * 5, 22, 5, ramp(k === 1 ? ramp(c).l : c), { hi: false }); });
    }
  }, { floor: [0, w] });
  const n = Math.max(1, items.length), step = Math.min(28, Math.floor((w - 30) / Math.max(1, n - 1))), x0 = Math.round((w - step * (n - 1)) / 2);
  items.forEach((it, i) => { const hx = x0 + i * step; hanger(g, hx - 1, 18); garment(g, it, hx - 14, 26); });
}
// giá váy bằng cành gỗ trôi dạt treo dây thừng từ trần
export function driftRack(g) {
  const dw = ramp(DRIFT);
  put(g, 126, 150, (t) => {
    for (const x of [8, 116]) for (let y = -30; y < 38; y += 2) P(t, x, y, ROPE);
    for (let x = 0; x < 126; x++) { const y = 36 + Math.round(Math.sin(x / 19) * 2); R(t, x, y, 1, 5, x % 17 === 0 ? dw.d : dw.b); P(t, x, y, dw.l); }
    E(t, 0, 38, 3, 4, dw.b); E(t, 126, 39, 3, 4, dw.b);
  }, {});
}
// rổ mây tầng cho phụ kiện: hai tầng rổ trên chân gỗ
function basketStand(g) {
  const dw = ramp(DRIFT), st = ramp(STRAW);
  put(g, 88, 118, (t) => {
    R(t, 4, 0, 4, 118, dw.b); R(t, 80, 0, 4, 118, dw.b); R(t, 4, 0, 1, 118, dw.l);
    for (const y of [20, 64]) { box(t, 0, y, 88, 30, st); for (let yy = y + 3; yy < y + 30; yy += 4) R(t, 1, yy, 86, 1, st.d); for (let x = 4; x < 86; x += 6) R(t, x, y, 1, 30, st.l); R(t, 0, y, 88, 2, st.h); }
    box(t, 0, 108, 88, 10, dw);
  }, { floor: [0, 88] });
}
// tủ đồ rất hiếm: tủ mây cửa kính, vòm hoa khô; khoá thì phủ khăn dệt + ổ khoá đồng
function rareRattan(g, open) {
  const st = ramp(STRAW), dw = ramp(DRIFT);
  put(g, 62, 108, (t) => {
    for (let i = 0; i < 5; i++) ball(t, 10 + i * 10, 6 + (i % 2) * 2, 4, 3, ramp([CORAL, "#ffe48a", CREAM, TEAL, "#f6c8b8"][i]), false);
    box(t, -2, 12, 66, 5, dw);
    box(t, 0, 16, 62, 76, st); for (let y = 18; y < 90; y += 4) R(t, 1, y, 60, 1, st.d);
    if (open) glass(t, 5, 20, 52, 66, "#f6efe2");
    else {
      for (let y = 14; y < 96; y++) { const sw = Math.min(33, 26 + y * 0.12); R(t, 31 - sw, y, sw * 2, 1, [TERRA, CREAM, TEAL, CREAM, CORAL][Math.floor(y / 6) % 5]); }
      for (let y = 18; y < 96; y += 3) { P(t, 2, y, CREAM); P(t, 59, y, CREAM); }
      const br = ramp("#d9a441"); R(t, 26, 48, 10, 2, br.d); R(t, 25, 50, 2, 4, br.d); R(t, 35, 50, 2, 4, br.d); box(t, 24, 54, 14, 10, br); R(t, 30, 57, 2, 4, br.o);
    }
    box(t, 0, 88, 62, 8, dw); box(t, 2, 96, 58, 6, st); box(t, 2, 102, 6, 6, dw); box(t, 54, 102, 6, 6, dw);
  }, { floor: [0, 62] });
}
// quầy gỗ trôi dạt mặt ván, trước quầy dán vỏ sò
function driftCounter(g) {
  const dw = ramp("#a8906e");
  put(g, 164, 62, (t) => {
    box(t, -2, 0, 168, 8, ramp(DRIFT)); box(t, 4, 8, 156, 54, dw);
    for (let x = 8; x < 156; x += 12) R(t, x, 10, 1, 46, dw.d);
    for (let i = 0; i < 9; i++) { const x = 16 + i * 16, y = 24 + (i % 2) * 10; ball(t, x, y, 3, 2.5, ramp(i % 3 === 0 ? "#f6c8b8" : i % 3 === 1 ? CREAM : "#ffe0b0"), false); R(t, x - 1, y - 2, 1, 4, "#d8a898"); }
    box(t, 2, 56, 160, 6, ramp("#8a7258"));
  }, { floor: [0, 164] });
}
// bình gốm cắm hoa khô + máy tính tiền gỗ nhỏ
function dryVase(g) {
  put(g, 26, 34, (t) => {
    const v = ramp(TERRA); box(t, 8, 20, 10, 14, v); R(t, 6, 18, 14, 3, v.l);
    for (const [x, y, c] of [[5, 6, "#efe0c4"], [12, 2, "#e8c07a"], [19, 6, "#efe0c4"], [9, 11, CORAL], [16, 11, "#e8c07a"]]) { R(t, x, y + 3, 1, 12, "#9a8a6a"); ball(t, x, y, 2.5, 4, ramp(c), false); }
  }, {});
}
function woodRegister(g) {
  put(g, 36, 30, (t) => {
    const dw = ramp("#a8805a");
    box(t, 0, 16, 36, 14, dw); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) R(t, 4 + i * 7, 19 + j * 4, 5, 2, ramp(CREAM).b);
    box(t, 4, 4, 28, 13, dw); R(t, 8, 7, 20, 6, "#e9f6f4"); R(t, 10, 8, 3, 1, "#3f6a6a"); R(t, 16, 8, 3, 1, "#3f6a6a");
    ball(t, 34, 6, 3, 2.5, ramp("#f6c8b8"), false);
  }, {});
}
// kệ treo tường sau quầy: mũ rơm, giỏ cói
function strawShelf(g) {
  put(g, 120, 40, (t) => {
    box(t, 0, 30, 120, 5, ramp(DRIFT)); for (const x of [8, 108]) R(t, x, 35, 3, 5, ramp(DRIFT).d);
    for (const [x, w] of [[8, 30], [76, 30]]) { E(t, x + w / 2, 28, w / 2, 3, ramp(STRAW).b); E(t, x + w / 2, 22, w / 4, 6, ramp(STRAW).b); R(t, x + w / 4, 23, w / 2, 2, CORAL); }
    box(t, 44, 14, 24, 16, ramp("#c9a46a")); for (let y = 16; y < 30; y += 3) R(t, 45, y, 22, 1, ramp("#c9a46a").d);
  }, { drop: true });
}

export function drawDrift(byRack, lv, style = "", ver = artOf("bshops")) {
  if (ver === "new") return drawDriftNew(byRack, lv, style);
  const back = document.createElement("canvas"); back.width = BTW; back.height = RH;
  const g = back.getContext("2d");
  bShell(g, BTW, "#f6f0e6");
  rug(g, 300, 200);
  at(g, 2, B - 128, () => door(g, 0, TEAL));
  for (const x of [150, 300, 700, 870]) rattanLamp(g, x);
  driftPlaque(g, 604, 18, "SUNNY DRIFTWOOD", "#3f6a6a");
  macrame(g, 220, 22, 60, 60);
  if (style) styleSign(g, 326, 40, style);
  at(g, 62, B - 112, () => bambooRail(g, 120, byRack.tops || [], "tops"));
  at(g, 196, B - 112, () => bambooRail(g, 120, byRack.bottoms || [], "bottoms"));
  at(g, 336, B - 128, () => mirror(g));
  at(g, 404, B - 150, () => driftRack(g));
  (byRack.dresses || []).forEach((it, i, a) => { const n = a.length, step = Math.min(30, Math.floor(84 / Math.max(1, n - 1))), hx = 467 - Math.round(step * (n - 1) / 2) + i * step; hanger(g, hx - 1, B - 110); garment(g, it, hx - 14, B - 102); });
  at(g, 546, B - 118, () => basketStand(g));
  const accs = byRack.acc || [], bigs = accs.filter((it) => ["bag", "other", "back"].includes(it.slot)), smalls = accs.filter((it) => !bigs.includes(it));
  bigs.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 90));
  smalls.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 46));
  const open = lv >= RARE_LV;
  at(g, 646, B - 108, () => rareRattan(g, open));
  if (open) (byRack.rare || []).slice(0, 2).forEach((it, i, a) => { const hx = a.length > 1 ? 666 + i * 22 : 677; hanger(g, hx - 1, B - 88); garment(g, it, hx - 14, B - 80); });
  at(g, 744, 46, () => strawShelf(g));
  const front = document.createElement("canvas"); front.width = BTW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => driftCounter(f));
  at(f, 722, B - 92, () => woodRegister(f));
  at(f, 836, B - 96, () => dryVase(f));
  at(f, 878, B - 70, () => pampas(f));
  return { back, front };
}

// ================= SANDY TOES =================
// kệ thùng gỗ xếp 3 tầng (giày đặt trên từng tầng, chỗ đặt như Lumi Sparkle)
function crateShelf(g, w, items, kind) {
  const cr = ramp("#c99a6e");
  put(g, w, 128, (t) => {
    for (const y of [0, 40, 80]) { box(t, 0, y + 2, w, 40, cr); inset(t, 4, y + 6, w - 8, 32, ramp("#e6c8a0")); R(t, 0, y + 20, 4, 2, cr.d); R(t, w - 4, y + 20, 4, 2, cr.d); }
    box(t, -2, 120, w + 4, 8, cr);
  }, { floor: [0, w] });
  items.forEach((it, i) => {
    const tier = i % 3, col2 = Math.floor(i / 3), n = Math.ceil(items.length / 3);
    const x = Math.round(w / 2 - (n * 34) / 2 + col2 * 34) + 2, y = 38 + tier * 40 - 24;
    big(g, x, y, 16, 12, (t) => shoeS(t, it, kind));
  });
}
// ghế mây lưng tròn có gối sọc + gương soi chân khung gỗ trôi dạt
function rattanChair(g) {
  put(g, 70, 90, (t) => {
    const st = ramp(STRAW), dw = ramp(DRIFT);
    E(t, 58, 26, 9, 16, dw.b); E(t, 58, 26, 7, 14, "#dff3fb"); for (let i = 0; i < 7; i++) P(t, 55 + i * 0.5, 18 + i * 2, "#ffffff");
    R(t, 57, 42, 3, 40, dw.d); box(t, 50, 82, 16, 4, dw);
    E(t, 23, 40, 23, 26, st.b); for (let a = 0; a < 6.28; a += 0.3) P(t, Math.round(23 + Math.cos(a) * 18), Math.round(40 + Math.sin(a) * 20), st.d);
    for (let y = 22; y < 62; y += 4) R(t, 8, y, 30, 1, st.l);
    R(t, 4, 60, 40, 12, ramp(TEAL).b); for (let x = 6; x < 42; x += 6) R(t, x, 60, 3, 12, CREAM);
    R(t, 6, 72, 3, 14, st.d); R(t, 38, 72, 3, 14, st.d);
  }, { floor: [0, 66] });
}
// cây treo tất bằng cành gỗ trôi dạt
function driftTree(g, items) {
  const dw = ramp(DRIFT);
  put(g, 88, 136, (t) => {
    box(t, 41, 8, 6, 120, dw); ball(t, 44, 6, 4, 4, dw); box(t, 22, 128, 44, 6, dw);
    for (const y of [24, 64, 100]) for (let x = 6; x < 82; x++) R(t, x, y + Math.round(Math.sin(x / 9 + y) * 1), 1, 3, x % 13 === 0 ? dw.d : dw.b);
  }, { floor: [20, 68] });
  const spots = [[4, 28], [24, 28], [52, 28], [70, 28], [4, 68], [24, 68], [52, 68], [70, 68], [14, 104], [62, 104]];
  items.slice(0, spots.length).forEach((it, i) => big(g, spots[i][0], spots[i][1], 12, 17, (t) => sockS(t, it), 1.5));
}
// vỏ ốc + sao biển treo tường sau quầy
function shellWall(g) {
  put(g, 60, 70, (t) => {
    box(t, 0, 0, 60, 70, ramp(DRIFT)); R(t, 4, 4, 52, 62, "#e9f6f4");
    ball(t, 18, 20, 9, 7, ramp("#f6c8b8")); for (let i = 0; i < 4; i++) R(t, 11 + i * 4, 15 + i, 1, 9 - i, "#e8a898");
    for (const [x, y] of [[42, 18], [30, 46]]) { R(t, x - 6, y, 13, 3, "#ffb04a"); R(t, x - 1, y - 5, 3, 13, "#ffb04a"); P(t, x, y + 1, "#ffe48a"); }
    ball(t, 46, 50, 5, 4, ramp(CREAM));
  }, { drop: true });
}

export function drawSandy(byRack, lv, style = "", ver = artOf("bshops")) {
  if (ver === "new") return drawSandyNew(byRack, lv, style);
  const back = document.createElement("canvas"); back.width = SPW; back.height = RH;
  const g = back.getContext("2d");
  bShell(g, SPW, "#e6f4f2");
  rug(g, 420, 140);
  at(g, 2, B - 128, () => door(g, 0, TEAL));
  for (const x of [150, 300, 700]) rattanLamp(g, x);
  driftPlaque(g, 560, 18, "SANDY TOES", "#d0605a");
  if (style) styleSign(g, 330, 40, style);
  at(g, 62, B - 128, () => crateShelf(g, 120, byRack.sneak || [], 0));
  at(g, 196, B - 128, () => crateShelf(g, 120, byRack.boots || [], 1));
  at(g, 330, B - 90, () => rattanChair(g));
  at(g, 410, B - 96, () => heelStand(g, byRack.heels || [], "#f1dcae"));
  at(g, 546, B - 136, () => driftTree(g, byRack.socks || []));
  const open = lv >= RARE_LV;
  at(g, 646, B - 108, () => rareRattan(g, open));
  if (open) (byRack.srare || []).slice(0, 2).forEach((it, i, a) => { const x = a.length > 1 ? 652 + i * 26 : 664; big(g, x, B - 76, it.slot === "socks" ? 12 : 16, it.slot === "socks" ? 17 : 12, (t) => it.slot === "socks" ? sockS(t, it) : shoeS(t, it, 0), 1.5); });
  at(g, 822, 30, () => shellWall(g));
  const front = document.createElement("canvas"); front.width = SPW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => driftCounter(f));
  at(f, 722, B - 92, () => woodRegister(f));
  return { back, front };
}
