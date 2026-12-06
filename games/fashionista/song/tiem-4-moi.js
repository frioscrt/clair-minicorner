// Bản vẽ lại bên trong DRIFTWOOD (tờ 15, tham-khao/canh-2/15-boho-beach.jpg) và SANDY TOES (tờ 15b, 15b-sandy-toes.png). Vẽ lại 07/12/2026.
// Bản cũ là drawDrift / drawSandy trong song/tiem-4.js, giữ nguyên (chọn ở Menu > Hình cảnh).
// Vùng chạm, chỗ đặt món trên giá giữ y như bản cũ (BT_SPOTS / SP_SPOTS); ở đây chỉ đổi phần nhìn.
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, glass, put, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { at, door, styleSign, garment, hanger, trinket, RARE_LV, BTW } from "./tiem.js";
import { SPW, shoeS, sockS, big, heelStand } from "./tiem-2.js";
import { rattanLamp, macrame, pampas, bambooRail, driftRack } from "./tiem-4.js";

const DRIFT = "#b9a388", BAMBOO = "#d9b06a", STRAW = "#d9b06a", TEAL = "#4fb7b0", CORAL = "#f08a7a", TERRA = "#c9734a", SAGE = "#8fae7a", CREAM = "#fff3e0", ROPE = "#c9a46a";

// tường sọc dọc + gờ trần gỗ + ốp chân tường đan mây + sàn gỗ sáng
function shell(g, w, c1, c2) {
  const a = ramp(c1), dw = ramp(DRIFT), st = ramp(STRAW);
  R(g, 0, 0, w, 162, a.b);
  for (let x = 0; x < w; x += 16) { R(g, x + 8, 0, 8, 122, c2); R(g, x + 8, 0, 1, 122, a.d); R(g, x + 15, 0, 1, 122, a.l); }
  R(g, 0, 0, w, 9, dw.b); R(g, 0, 0, w, 1, dw.l); R(g, 0, 8, w, 2, dw.d);
  R(g, 0, 122, w, 4, dw.b); R(g, 0, 122, w, 1, dw.l);
  R(g, 0, 126, w, 34, st.b);
  for (let y = 128; y < 158; y += 6) for (let x = ((y - 128) / 6 % 2) * 6; x < w; x += 12) { R(g, x, y, 6, 3, st.l); R(g, x + 6, y + 3, 6, 3, st.d); P(g, x + 2, y + 1, st.h); }
  R(g, 0, 158, w, 4, dw.b); R(g, 0, 162, w, 3, dw.d); R(g, 0, 165, w, 1, dw.o);
  const fl = ramp("#e8cba4"); R(g, 0, 166, w, RH - 166, fl.b);
  for (let y = 166; y < RH; y += 7) { R(g, 0, y, w, 1, fl.l); R(g, 0, y + 6, w, 1, fl.d); for (let x = ((y / 7) % 3) * 37; x < w; x += 110) R(g, x, y, 1, 6, fl.d); }
  R(g, 0, 166, w, 2, "rgba(120,80,50,.2)");
}
// vỏ sò quạt nhỏ
function shellS(t, x, y, c = "#f6b8a8", s = 1) { const r = ramp(c); for (let i = 0; i < 7 * s; i++) { const h = Math.round((4 + Math.sin(i / (7 * s - 1) * Math.PI) * 3) * s); R(t, x + i, y + 7 * s - h, 1, h, i % 2 ? r.b : r.l); } R(t, x + 2 * s, y + 7 * s, 3 * s, 2, r.d); }
// bảng tên mép lượn có vỏ sò hai đầu (tờ: SUNNY DRIFT / SANDY TOES)
function scallopSign(g, cx, y, text, col, pad = 40) {
  const tw = pixWidth(text, 2), w = tw + pad, x = Math.round(cx - w / 2);
  g.save(); g.translate(x, y);
  put(g, w, 24, (t) => {
    const c = ramp("#fff3e6"), co = ramp(col);
    box(t, 0, 0, w, 24, ramp(co.l)); box(t, 2, 2, w - 4, 20, c); E(t, 0, 12, 4, 9, ramp(co.l).b); E(t, w, 12, 4, 9, ramp(co.l).b);
    const sx = pad >= 40 ? 6 : 3; shellS(t, sx, 7, col); shellS(t, w - sx - 7, 7, col);
    pixText(t, text, pad / 2, 8, co.dd, 2); pixText(t, text, pad / 2, 7, co.d, 2);
  }, { drop: true });
  g.restore();
}
// gương đứng khung mây bầu dục
function rattanMirror(g) {
  put(g, 44, 128, (t) => {
    const st = ramp(STRAW);
    E(t, 22, 50, 20, 46, st.b); for (let a = 0; a < 6.28; a += 0.25) P(t, Math.round(22 + Math.cos(a) * 18), Math.round(50 + Math.sin(a) * 44), st.d);
    E(t, 22, 50, 15, 40, "#dff3fb"); for (let i = 0; i < 20; i++) { P(t, 13 + Math.round(i * 0.4), 30 + i * 2, "#ffffff"); P(t, 16 + Math.round(i * 0.4), 26 + i * 2, "#f2fbff"); }
    for (const x of [8, 36]) for (let y = 92; y < 124; y++) P(t, x + Math.round((y - 92) * (x < 20 ? -0.15 : 0.15)), y, st.d);
    box(t, 2, 122, 40, 6, st);
  }, { floor: [2, 42] });
}
// tủ đồ rất hiếm khung tre, vỏ sò + hoa trên nóc; khoá thì phủ khăn dệt + ổ khoá
function rareBamboo(g, open) {
  const bm = ramp(BAMBOO);
  put(g, 62, 108, (t) => {
    shellS(t, 22, -2, "#fff3e6", 2.4); ball(t, 12, 10, 4, 3, ramp(CORAL)); ball(t, 50, 10, 4, 3, ramp(CORAL)); ball(t, 8, 12, 3, 2, ramp("#5f9a52"), false); ball(t, 54, 12, 3, 2, ramp("#5f9a52"), false);
    box(t, 0, 14, 62, 6, bm);
    for (const x of [0, 56]) { box(t, x, 18, 6, 78, bm, { hi: false }); for (let y = 26; y < 96; y += 14) R(t, x, y, 6, 2, bm.d); }
    if (open) { glass(t, 6, 20, 50, 66, "#eaf6fa"); box(t, 10, 74, 42, 10, ramp("#ffc2d1")); }
    else {
      for (let y = 20; y < 92; y++) R(t, 6, y, 50, 1, [TERRA, CREAM, TEAL, CREAM, CORAL][Math.floor(y / 6) % 5]);
      const br = ramp("#d9a441"); R(t, 26, 48, 10, 2, br.d); R(t, 25, 50, 2, 4, br.d); R(t, 35, 50, 2, 4, br.d); box(t, 24, 54, 14, 10, br); R(t, 30, 57, 2, 4, br.o);
    }
    box(t, 0, 86, 62, 8, bm); box(t, 4, 94, 54, 8, ramp("#ffd6c8")); heart(t, 28, 96, 2, "#e0708f"); box(t, 2, 102, 6, 6, bm); box(t, 54, 102, 6, 6, bm);
  }, { floor: [0, 62] });
}
// máy tính tiền xanh ngọc + lọ vỏ sò
function tealRegister(g) {
  put(g, 44, 30, (t) => {
    const r = ramp(TEAL); box(t, 0, 14, 34, 16, r); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) R(t, 4 + i * 7, 18 + j * 5, 5, 3, r.l);
    box(t, 6, 2, 22, 13, r); R(t, 9, 5, 16, 6, "#e9f6f4");
    box(t, 36, 14, 8, 16, ramp("#eaf6fa")); R(t, 36, 12, 8, 3, ramp("#d9b06a").b); ball(t, 40, 24, 2.5, 2, ramp("#f6c8b8"), false);
  }, {});
}
function flowerVase(g) {
  put(g, 24, 32, (t) => { const v = ramp("#fff6ea"); box(t, 7, 18, 10, 14, v); for (const [x, y] of [[5, 6], [12, 2], [19, 7], [9, 12], [16, 12]]) { R(t, x, y + 3, 1, 10, "#5f9a52"); ball(t, x, y, 3, 3, ramp(CORAL)); P(t, x, y, "#ffe48a"); } }, {});
}

// ================= DRIFTWOOD (bên trong) =================
// quầy trắng có mành macramé phía trước
function driftCounterNew(g) {
  put(g, 164, 62, (t) => {
    const w = ramp("#fbf3e8"), c = ramp(CREAM);
    box(t, -2, 0, 168, 8, ramp(DRIFT)); box(t, 4, 8, 156, 54, w); for (let x = 10; x < 156; x += 10) R(t, x, 10, 1, 46, w.d);
    for (let x = 20; x < 144; x += 4) for (let j = 12; j < 44; j++) { const zig = Math.round(Math.sin((j + x) / 4) * 1.5); if ((j + x) % 5 < 3) P(t, x + zig, j, (x + j) % 7 < 2 ? c.d : "#e8d8c0"); }
    for (let x = 20; x < 144; x += 3) R(t, x, 44, 1, 6 + (x % 4), "#d8c4a4");
    box(t, 2, 56, 160, 6, ramp("#d8c4a4"));
  }, { floor: [0, 164] });
}
// tủ gỗ mây: mũ rơm trên nóc, hai tầng để túi / phụ kiện
function driftCabinet(g) {
  put(g, 88, 118, (t) => {
    const wd = ramp("#c99a6e"), st = ramp(STRAW);
    box(t, 0, 10, 88, 108, wd); R(t, 5, 16, 78, 96, "#efdcc0");
    for (const y of [56, 100]) box(t, 3, y, 82, 4, wd);
    for (const [x, w2] of [[8, 30], [50, 30]]) { E(t, x + w2 / 2, 9, w2 / 2, 3, st.b); E(t, x + w2 / 2, 4, w2 / 4, 5, st.b); R(t, x + w2 / 4, 5, w2 / 2, 2, CORAL); }
    box(t, 0, 112, 88, 6, wd);
  }, { floor: [0, 88] });
}
export function drawDriftNew(byRack, lv, style = "") {
  const back = document.createElement("canvas"); back.width = BTW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, BTW, "#fbefe2", "#f6dccc");
  at(g, 300, 0, () => { const r = ramp("#efc8a8"); put(g, 200, RH, (t) => { E(t, 100, 182, 96, 9, r.b); E(t, 100, 182, 84, 6, ramp(CREAM).b); E(t, 100, 182, 70, 3, ramp(TERRA).l); }, { outline: false }); });
  at(g, 2, B - 128, () => door(g, 0, TEAL));
  for (const x of [150, 300, 700, 870]) rattanLamp(g, x);
  scallopSign(g, 605, 22, "SUNNY DRIFTWOOD", "#3f8a86", 30);
  macrame(g, 220, 22, 60, 60);
  if (style) styleSign(g, 326, 40, style);
  at(g, 62, B - 112, () => bambooRail(g, 120, byRack.tops || [], "tops"));
  at(g, 196, B - 112, () => bambooRail(g, 120, byRack.bottoms || [], "bottoms"));
  at(g, 336, B - 128, () => rattanMirror(g));
  at(g, 404, B - 150, () => driftRack(g));
  (byRack.dresses || []).forEach((it, i, a) => { const n = a.length, step = Math.min(30, Math.floor(84 / Math.max(1, n - 1))), hx = 467 - Math.round(step * (n - 1) / 2) + i * step; hanger(g, hx - 1, B - 110); garment(g, it, hx - 14, B - 102); });
  at(g, 546, B - 118, () => driftCabinet(g));
  const accs = byRack.acc || [], bigs = accs.filter((it) => ["bag", "other", "back"].includes(it.slot)), smalls = accs.filter((it) => !bigs.includes(it));
  bigs.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 90));
  smalls.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 46));
  const open = lv >= RARE_LV;
  at(g, 646, B - 108, () => rareBamboo(g, open));
  if (open) (byRack.rare || []).slice(0, 2).forEach((it, i, a) => { const hx = a.length > 1 ? 666 + i * 22 : 677; hanger(g, hx - 1, B - 88); garment(g, it, hx - 14, B - 80); });
  at(g, 790, 52, () => macrame(g, 0, 0, 50, 46));
  const front = document.createElement("canvas"); front.width = BTW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => driftCounterNew(f));
  at(f, 722, B - 92, () => tealRegister(f));
  at(f, 840, B - 94, () => flowerVase(f));
  at(f, 878, B - 70, () => pampas(f));
  return { back, front };
}

// ================= SANDY TOES (bên trong, tờ 15b) =================
// kệ gỗ 3 tầng màu gỗ ấm (giày đặt như Lumi Sparkle)
function crateShelfNew(g, w, items, kind) {
  const wd = ramp("#b07a50");
  put(g, w, 128, (t) => {
    box(t, 0, 0, w, 128, wd); R(t, 5, 5, w - 10, 118, "#e6c8a0"); R(t, 5, 5, w - 10, 2, ramp("#e6c8a0").dd); R(t, 5, 5, 2, 118, ramp("#e6c8a0").d);
    for (const y of [38, 78, 118]) { box(t, 2, y, w - 4, 5, wd); }
    box(t, -2, 122, w + 4, 6, wd);
  }, { floor: [0, w] });
  items.forEach((it, i) => {
    const tier = i % 3, col2 = Math.floor(i / 3), n = Math.ceil(items.length / 3);
    const x = Math.round(w / 2 - (n * 34) / 2 + col2 * 34) + 2, y = 38 + tier * 40 - 24;
    big(g, x, y, 16, 12, (t) => shoeS(t, it, kind));
  });
}
// ghế mây tròn có gối hồng + gương đứng khung mây
function rattanChairNew(g) {
  put(g, 70, 90, (t) => {
    const st = ramp(STRAW);
    E(t, 58, 30, 10, 22, st.b); E(t, 58, 30, 7, 19, "#dff3fb"); for (let i = 0; i < 9; i++) P(t, 55 + Math.round(i * 0.4), 18 + i * 2, "#ffffff");
    for (const x of [52, 63]) R(t, x, 50, 2, 34, st.d); box(t, 48, 82, 20, 4, st);
    E(t, 24, 46, 23, 26, st.b); for (let a = 0; a < 6.28; a += 0.22) P(t, Math.round(24 + Math.cos(a) * 19), Math.round(46 + Math.sin(a) * 21), st.d); E(t, 24, 46, 15, 16, st.l);
    const p = ramp("#ffb3c6"); box(t, 13, 36, 22, 16, p); for (let x = 15; x < 33; x += 4) for (let y = 38; y < 50; y += 4) P(t, x + (y % 8 ? 2 : 0), y, "#fff6ea");
    box(t, 6, 62, 36, 8, ramp(CREAM));
    for (const [x, d] of [[8, -1], [38, 1]]) for (let y = 70; y < 88; y++) P(t, x + Math.round((y - 70) * 0.2 * d), y, st.d);
  }, { floor: [0, 66] });
}
// cây treo tất bằng cành gỗ trôi dạt có nhánh
function branchTree(g, items) {
  const dw = ramp("#a8805a");
  put(g, 88, 136, (t) => {
    box(t, 41, 10, 6, 118, dw, { hi: false }); R(t, 42, 10, 2, 118, dw.l);
    for (const [y, d, l] of [[26, -1, 34], [26, 1, 34], [66, -1, 36], [66, 1, 36], [102, -1, 26], [102, 1, 26]]) for (let i = 0; i < l; i++) R(t, 44 + d * (3 + i), y - Math.round(i * 0.35), 2, i < l / 2 ? 3 : 2, i % 9 === 0 ? dw.d : dw.b);
    for (const [x, y] of [[40, 4], [46, 2]]) R(t, x, y, 2, 8, dw.b);
    E(t, 44, 131, 22, 4, dw.b); E(t, 44, 130, 16, 2, dw.l);
  }, { floor: [20, 68] });
  const spots = [[4, 28], [24, 28], [52, 28], [70, 28], [4, 68], [24, 68], [52, 68], [70, 68], [14, 104], [62, 104]];
  items.slice(0, spots.length).forEach((it, i) => big(g, spots[i][0], spots[i][1], 12, 17, (t) => sockS(t, it), 1.5));
}
// quầy gỗ ván có dây hạt và vỏ sò to phía trước
function shellCounter(g) {
  put(g, 164, 62, (t) => {
    const wd = ramp("#a8805a");
    box(t, -2, 0, 168, 8, ramp("#c99a6e")); box(t, 4, 8, 156, 54, wd);
    for (const y of [22, 38]) R(t, 6, y, 152, 1, wd.d);
    for (let x = 10; x < 154; x++) { const y = 14 + Math.round(Math.abs(Math.sin((x - 10) / 144 * Math.PI * 2)) * 10); P(t, x, y, ramp(CREAM).d); if (x % 6 === 0) ball(t, x, y, 1.5, 1.5, ramp("#fff3e6"), false); }
    shellS(t, 70, 22, "#fff3e6", 3);
    box(t, 2, 56, 160, 6, ramp("#8a6a4a"));
  }, { floor: [0, 164] });
}
export function drawSandyNew(byRack, lv, style = "") {
  const back = document.createElement("canvas"); back.width = SPW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, SPW, "#eaf7f5", "#cfeeea");
  at(g, 2, B - 128, () => door(g, 0, TEAL));
  for (const x of [150, 300, 520, 700]) rattanLamp(g, x);
  scallopSign(g, 790, 24, "SANDY TOES", CORAL);
  if (style) styleSign(g, 330, 40, style);
  at(g, 62, B - 128, () => crateShelfNew(g, 120, byRack.sneak || [], 0));
  at(g, 196, B - 128, () => crateShelfNew(g, 120, byRack.boots || [], 1));
  at(g, 330, B - 90, () => rattanChairNew(g));
  at(g, 410, B - 96, () => heelStand(g, byRack.heels || [], "#fff3e6"));
  at(g, 546, B - 136, () => branchTree(g, byRack.socks || []));
  const open = lv >= RARE_LV;
  at(g, 646, B - 108, () => rareBamboo(g, open));
  if (open) (byRack.srare || []).slice(0, 2).forEach((it, i, a) => { const x = a.length > 1 ? 652 + i * 26 : 664; big(g, x, B - 76, it.slot === "socks" ? 12 : 16, it.slot === "socks" ? 17 : 12, (t) => it.slot === "socks" ? sockS(t, it) : shoeS(t, it, 0), 1.5); });
  const front = document.createElement("canvas"); front.width = SPW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => shellCounter(f));
  at(f, 722, B - 92, () => tealRegister(f));
  at(f, 836, B - 94, () => flowerVase(f));
  return { back, front };
}
