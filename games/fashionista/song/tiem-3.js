// Phiên 3.4: bên trong hai tiệm khu Vintage Market, vẽ theo ảnh ChatGPT tờ 14 (tham-khao/canh/14-vintage-market.png).
// VELVET ATTIC (Yena): tường sọc kem, ốp gỗ óc chó, sàn gỗ xương cá, giá gỗ núm đồng, giá váy đồng, tủ kính gỗ, quầy gỗ có khăn ren.
// TICK TOCK SHOES (Daizy): tường sọc xanh rêu, kệ gỗ 3 tầng, đôn nhung đỏ rượu + gương đồng, bục kem, cây treo tất đồng,
// đồng hồ cúc cu sau quầy.
// Phép tính kệ, vùng chạm, chỗ đặt món giữ nguyên như Lumi Boutique (BT_SPOTS) và Lumi Sparkle (SP_SPOTS); ở đây chỉ vẽ.
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, glass, put } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { at, door, styleSign, mirror, garment, hanger, trinket, RARE_LV, BTW } from "./tiem.js";
import { SPW, shoeS, sockS, big, heelStand, sockTree } from "./tiem-2.js";

const WAL = "#7a4a30", WALL = "#9a6440", BRASS = "#d9a441", BURG = "#8a3a4a", CREAM = "#fff3e0", SAGE = "#6f8f62";

// tường sọc + gờ trần + ốp gỗ có ô + sàn gỗ xương cá nâu
export function vShell(g, w, wall, stripe, trim) {
  R(g, 0, 0, w, 162, wall);
  for (let x = 0; x < w; x += 22) { R(g, x, 12, 11, 116, stripe); R(g, x + 11, 12, 1, 116, ramp(stripe).d); }
  const tr = ramp(trim), wd = ramp(WALL);
  R(g, 0, 0, w, 7, tr.b); R(g, 0, 0, w, 1, tr.l); R(g, 0, 7, w, 1, tr.d);
  R(g, 0, 8, w, 4, wd.b); R(g, 0, 8, w, 1, wd.l); R(g, 0, 11, w, 1, wd.d);
  R(g, 0, 12, w, 1, ramp(wall).d);
  // ốp chân tường gỗ: nẹp trên, ô lõm
  R(g, 0, 122, w, 5, wd.b); R(g, 0, 122, w, 1, wd.h); R(g, 0, 126, w, 1, wd.d);
  R(g, 0, 127, w, 35, ramp("#b07a50").b);
  for (let x = 4; x < w; x += 34) inset(g, x, 132, 28, 24, ramp("#a06c46"));
  R(g, 0, 156, w, 6, wd.b); R(g, 0, 156, w, 1, wd.l);
  R(g, 0, 162, w, 3, wd.d); R(g, 0, 165, w, 1, wd.o);
  // sàn gỗ xương cá nâu ấm
  R(g, 0, 166, w, RH - 166, "#c48a5e");
  for (let y = 166, k = 0; y < RH; y += 6, k++) for (let x = (k % 2) * 12 - 12; x < w; x += 24) { R(g, x, y, 12, 1, "#a8704a"); R(g, x + 12, y + 1, 1, 5, "#a8704a"); R(g, x + 1, y + 1, 10, 1, "#d8a47a"); }
}
// đèn thả trần chao đồng hình chuông
export function domeLamp(g, x) {
  R(g, x, 12, 1, 12, "#5a3a2a");
  at(g, x - 10, 22, () => put(g, 20, 14, (t) => {
    const br = ramp(BRASS);
    R(t, 8, 0, 4, 3, br.d); for (let i = 0; i < 8; i++) R(t, 9 - i, 3 + i, 2 + i * 2, 1, i < 2 ? br.h : i < 5 ? br.l : br.b); R(t, 0, 11, 20, 1, br.d); R(t, 7, 12, 6, 2, "#fff6d0");
  }, {}));
}
// bảng tên đồng: nền màu, viền đồng, đinh tán, hai tai
export function plaque(g, cx, y, text, bg) {
  const w = pixWidth(text, 2) + 26, x = Math.round(cx - w / 2), r = ramp(bg), br = ramp(BRASS);
  R(g, cx - 30, 12, 1, 1, "#5a3a2a"); for (let i = 0; i < y - 12; i++) { P(g, cx - 30, 12 + i, "#5a3a2a"); P(g, cx + 30, 12 + i, "#5a3a2a"); }
  at(g, x, y, () => put(g, w, 26, (t) => {
    R(t, -5, 9, 6, 8, br.b); R(t, w - 1, 9, 6, 8, br.b);
    box(t, 0, 0, w, 26, br); R(t, 3, 3, w - 6, 20, r.b); R(t, 3, 3, w - 6, 1, r.l); R(t, 5, 5, w - 10, 1, br.d); R(t, 5, 20, w - 10, 1, br.d);
    for (const [px, py] of [[6, 8], [w - 8, 8], [6, 16], [w - 8, 16]]) R(t, px, py, 2, 2, br.l);
    pixText(t, text, 13, 7, CREAM, 2);
  }, { drop: true }));
}

// ================= VELVET ATTIC =================
// giá treo gỗ óc chó núm đồng (áo: kệ dưới có đồ len gấp; quần/chân váy: chỉ thanh chân)
function woodRail(g, w, items, kind) {
  const wd = ramp(WALL), br = ramp(BRASS);
  put(g, w, 112, (t) => {
    box(t, 0, 16, w, 4, wd); R(t, 3, 20, 4, 86, wd.b); R(t, 3, 20, 1, 86, wd.l); R(t, w - 7, 20, 4, 86, wd.d);
    ball(t, 5, 15, 3, 3, br); ball(t, w - 5, 15, 3, 3, br);
    box(t, 1, 104, w - 2, 5, wd); R(t, 2, 109, 6, 3, wd.d); R(t, w - 8, 109, 6, 3, wd.d);
    if (kind === "tops") {
      box(t, 1, 84, w - 2, 4, wd);
      [["#fff3e0", 8], ["#efb8c4", 34], ["#9fbf8a", 60], ["#9a4a58", 86]].forEach(([c, bx]) => { if (bx + 22 < w) for (let k = 0; k < 3; k++) box(t, bx, 98 - k * 5, 22, 5, ramp(k === 1 ? ramp(c).l : c), { hi: false }); });
    }
  }, { floor: [0, w] });
  const n = Math.max(1, items.length), step = Math.min(28, Math.floor((w - 30) / Math.max(1, n - 1))), x0 = Math.round((w - step * (n - 1)) / 2);
  items.forEach((it, i) => { const hx = x0 + i * step; hanger(g, hx - 1, 18); garment(g, it, hx - 14, 26); });
}
// giá váy đồng thanh thẳng, chóp tròn, chân loe
function brassRack(g) {
  const br = ramp(BRASS);
  put(g, 126, 150, (t) => {
    box(t, 4, 40, 5, 104, br); box(t, 117, 40, 5, 104, br);
    box(t, 0, 36, 126, 5, br); ball(t, 3, 37, 4, 4, br); ball(t, 123, 37, 4, 4, br); ball(t, 6, 30, 3, 3, br); ball(t, 120, 30, 3, 3, br);
    for (const x of [0, 112]) { box(t, x, 142, 14, 4, br); R(t, x + 1, 146, 3, 3, br.d); R(t, x + 10, 146, 3, 3, br.d); }
  }, { floor: [0, 126] });
}
// tủ kính gỗ: hai ngăn kính, hai ngăn kéo núm đồng
function woodCase(g) {
  const wd = ramp(WAL), br = ramp(BRASS);
  put(g, 88, 118, (t) => {
    box(t, -2, 0, 92, 7, ramp(WALL)); R(t, 0, 7, 88, 2, wd.d);
    box(t, 0, 8, 88, 110, wd);
    glass(t, 5, 13, 78, 34, "#f2e6d6"); glass(t, 5, 51, 78, 30, "#f2e6d6");
    box(t, 3, 47, 82, 4, ramp(WALL)); box(t, 3, 81, 82, 4, ramp(WALL));
    for (const dx of [6, 46]) { inset(t, dx, 88, 36, 20, ramp(WALL)); R(t, dx + 15, 97, 6, 2, br.b); }
    box(t, -2, 112, 92, 6, wd);
  }, { floor: [0, 88] });
}
// tủ đồ rất hiếm: tủ gỗ có vương miện đồng, kính; khoá thì phủ khăn nhung đỏ rượu + ổ khoá đồng
function crown(t, x, y, br) { R(t, x, y + 5, 18, 5, br.b); R(t, x, y + 9, 18, 1, br.d); for (const k of [0, 7, 14]) { R(t, x + k, y, 4, 5, br.b); R(t, x + k + 1, y, 2, 1, br.h); } ball(t, x + 9, y + 7, 1.5, 1.5, ramp("#c94a5a"), false); }
function rareWood(g, open) {
  const wd = ramp(WAL), br = ramp(BRASS);
  put(g, 62, 108, (t) => {
    crown(t, 22, 0, br);
    box(t, -2, 12, 66, 5, ramp(WALL));
    box(t, 0, 16, 62, 76, wd);
    if (open) glass(t, 5, 20, 52, 66, "#f6ecdf");
    else {
      const vb = ramp(BURG);
      for (let y = 14; y < 96; y++) { const sw = Math.min(33, 26 + y * 0.12), sag = Math.round(Math.sin(y / 7) * 1.5); R(t, 31 - sw + sag, y, sw * 2 - sag * 2, 1, y % 9 < 2 ? vb.l : vb.b); }
      for (let y = 22; y < 96; y += 2) { R(t, 12 + (y % 6), y, 1, 2, vb.d); R(t, 48 - (y % 6), y, 1, 2, vb.d); }
      for (let i = 0; i < 25; i++) P(t, 6 + i * 2, 44 + Math.round(Math.sin(i / 24 * Math.PI) * 10), br.d);
      R(t, 26, 48, 10, 2, br.d); R(t, 25, 50, 2, 4, br.d); R(t, 35, 50, 2, 4, br.d); box(t, 24, 54, 14, 10, br); R(t, 30, 57, 2, 4, br.o);
    }
    box(t, 0, 88, 62, 8, ramp(WALL)); inset(t, 6, 90, 50, 5, ramp(WAL)); R(t, 29, 92, 4, 1, br.b);
    box(t, 2, 96, 58, 6, wd); box(t, 2, 102, 6, 6, wd); box(t, 54, 102, 6, 6, wd);
  }, { floor: [0, 62] });
}
// quầy gỗ: mặt sáng, ba ô nổi, khăn ren rủ góc phải
function woodCounter(g) {
  const wd = ramp("#8a5636"), cr = ramp(CREAM);
  put(g, 164, 62, (t) => {
    box(t, -2, 0, 168, 8, ramp(WALL)); box(t, 4, 8, 156, 54, wd);
    for (const x of [12, 62, 112]) { inset(t, x, 16, 40, 34, ramp(wd.l)); R(t, x + 4, 20, 32, 26, wd.b); R(t, x + 4, 20, 32, 1, wd.l); }
    box(t, 2, 56, 160, 6, ramp("#6a4028"));
    // khăn ren
    R(t, 112, 0, 46, 3, cr.b); for (let x = 112; x < 158; x += 6) { E(t, x + 3, 5, 3, 3, cr.b); P(t, x + 3, 4, cr.d); }
    for (let i = 0; i < 12; i++) R(t, 146 + i % 4, 3 + i, 12 - i, 1, cr.b);
  }, { floor: [0, 164] });
}
// máy tính tiền đồng kiểu cổ
function register(g) {
  const br = ramp(BRASS);
  put(g, 36, 30, (t) => {
    box(t, 0, 16, 36, 14, br); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) R(t, 4 + i * 7, 19 + j * 4, 5, 2, br.d);
    box(t, 4, 4, 28, 13, br); R(t, 8, 7, 20, 6, "#fff6d0"); R(t, 10, 8, 3, 1, "#5a3a2a"); R(t, 16, 8, 3, 1, "#5a3a2a"); R(t, 22, 8, 3, 1, "#5a3a2a");
    for (let x = 6; x < 32; x += 4) P(t, x, 2, br.l); R(t, 6, 3, 24, 1, br.d);
    R(t, 34, 8, 4, 2, br.d); ball(t, 39, 9, 2, 2, ramp("#c94a5a"), false);
  }, {});
}
// bình sứ kem cắm hoa hồng
function rosesVase(g) {
  put(g, 26, 34, (t) => {
    const v = ramp("#f6eee2"); box(t, 8, 20, 10, 14, v); R(t, 6, 18, 14, 3, v.l);
    for (const [x, y] of [[5, 9], [12, 4], [19, 8], [9, 14], [16, 14], [13, 10]]) { R(t, x, y + 3, 1, 6, "#4a8a48"); ball(t, x, y, 3.5, 3, ramp(["#e9a9b8", "#ffc2d1", "#d97a92"][(x + y) % 3])); }
    ball(t, 3, 16, 2, 1.5, ramp("#5f9a52"), false); ball(t, 23, 15, 2, 1.5, ramp("#5f9a52"), false);
  }, {});
}
// kệ treo tường sau quầy: hộp mũ sọc + hộp tròn
function hatShelf(g) {
  put(g, 120, 40, (t) => {
    box(t, 0, 30, 120, 5, ramp(WALL)); for (const x of [8, 108]) R(t, x, 35, 3, 5, ramp(WALL).d);
    for (const [x, c, h, w] of [[6, "#efc8cf", 18, 26], [36, "#e8d6b8", 14, 22], [62, "#9fbf8a", 20, 24], [90, "#c98d5e", 12, 22]]) {
      box(t, x, 30 - h, w, h, ramp(c)); R(t, x, 30 - h + 3, w, 2, BURG); E(t, x + w / 2, 30 - h, w / 2, 2, ramp(c).l);
    }
  }, { drop: true });
}

export function drawAttic(byRack, lv, style = "") {
  const back = document.createElement("canvas"); back.width = BTW; back.height = RH;
  const g = back.getContext("2d");
  vShell(g, BTW, "#f6e9d8", "#ead6bf", BURG);
  at(g, 2, B - 128, () => door(g, 0, WAL));
  for (const x of [150, 300, 700, 870]) domeLamp(g, x);
  plaque(g, 560, 18, "VELVET ATTIC", BURG);
  if (style) styleSign(g, 326, 40, style);
  at(g, 62, B - 112, () => woodRail(g, 120, byRack.tops || [], "tops"));
  at(g, 196, B - 112, () => woodRail(g, 120, byRack.bottoms || [], "bottoms"));
  at(g, 336, B - 128, () => mirror(g));
  at(g, 404, B - 150, () => brassRack(g));
  (byRack.dresses || []).forEach((it, i, a) => { const n = a.length, step = Math.min(30, Math.floor(84 / Math.max(1, n - 1))), hx = 467 - Math.round(step * (n - 1) / 2) + i * step; hanger(g, hx - 1, B - 110); garment(g, it, hx - 14, B - 102); });
  at(g, 546, B - 118, () => woodCase(g));
  const accs = byRack.acc || [], bigs = accs.filter((it) => ["bag", "other", "back"].includes(it.slot)), smalls = accs.filter((it) => !bigs.includes(it));
  bigs.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 90));
  smalls.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 46));
  const open = lv >= RARE_LV;
  at(g, 646, B - 108, () => rareWood(g, open));
  if (open) (byRack.rare || []).slice(0, 2).forEach((it, i, a) => { const hx = a.length > 1 ? 666 + i * 22 : 677; hanger(g, hx - 1, B - 88); garment(g, it, hx - 14, B - 80); });
  at(g, 744, 46, () => hatShelf(g));
  const front = document.createElement("canvas"); front.width = BTW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => woodCounter(f));
  at(f, 722, B - 92, () => register(f));
  at(f, 836, B - 96, () => rosesVase(f));
  return { back, front };
}

// ================= TICK TOCK SHOES =================
// kệ gỗ 3 tầng có mái gờ (giày đặt trên từng tầng, chỗ đặt như Lumi Sparkle)
function woodShelf(g, w, items, kind) {
  const wd = ramp(WALL), bk = ramp("#c99a6e");
  put(g, w, 128, (t) => {
    box(t, -3, 0, w + 6, 6, wd); box(t, 0, 5, w, 123, wd); inset(t, 5, 8, w - 10, 116, bk);
    for (let x = 8; x < w - 8; x += 12) R(t, x, 9, 1, 114, bk.d);
    for (const y of [38, 78, 118]) { box(t, 3, y, w - 6, 5, wd); R(t, 3, y + 5, w - 6, 1, wd.dd); }
  }, { floor: [0, w] });
  items.forEach((it, i) => {
    const tier = i % 3, col2 = Math.floor(i / 3), n = Math.ceil(items.length / 3);
    const x = Math.round(w / 2 - (n * 34) / 2 + col2 * 34) + 2, y = 38 + tier * 40 - 24;
    big(g, x, y, 16, 12, (t) => shoeS(t, it, kind));
  });
}
// đôn nhung đỏ rượu có nút bấm + gương bầu dục đồng trên chân
function tuftBench(g) {
  put(g, 70, 90, (t) => {
    const br = ramp(BRASS), cu = ramp(BURG), wd = ramp(WAL);
    E(t, 58, 26, 9, 16, br.b); E(t, 58, 26, 7, 14, "#dff3fb"); for (let i = 0; i < 7; i++) P(t, 55 + i * 0.5, 18 + i * 2, "#ffffff");
    R(t, 57, 42, 3, 40, br.d); box(t, 50, 82, 16, 4, br);
    ball(t, 23, 62, 23, 6, cu); R(t, 0, 62, 46, 14, cu.b); R(t, 0, 62, 46, 2, cu.l); R(t, 0, 74, 46, 2, cu.d);
    for (let x = 6; x < 44; x += 8) for (const y of [63, 69]) { P(t, x + (y === 69 ? 4 : 0), y, cu.dd); P(t, x + (y === 69 ? 4 : 0), y - 1, cu.h); }
    box(t, 0, 76, 46, 4, wd); box(t, 2, 80, 5, 8, wd); box(t, 39, 80, 5, 8, wd);
  }, { floor: [0, 66] });
}
// đồng hồ cúc cu: mái nhọn, mặt tròn, quả lắc thông
function cuckoo(g) {
  put(g, 40, 70, (t) => {
    const wd = ramp("#8a5636");
    for (let i = 0; i < 12; i++) R(t, 20 - i * 2 - 2, i, 4 + i * 4, 1, ramp(WAL).b);
    box(t, 4, 11, 32, 30, wd); R(t, 16, 13, 8, 6, "#5a3a2a"); P(t, 19, 15, "#ffd86b");
    E(t, 20, 29, 9, 9, ramp(BRASS).b); E(t, 20, 29, 7, 7, CREAM); R(t, 20, 24, 1, 5, "#5a3a2a"); R(t, 20, 29, 4, 1, "#5a3a2a");
    for (const [x, l] of [[14, 14], [26, 22]]) { R(t, x, 41, 1, l, "#5a3a2a"); E(t, x + 0.5, 42 + l, 2.5, 4, ramp("#6a4028").b); }
    R(t, 19, 41, 2, 10, ramp(BRASS).d); E(t, 20, 53, 3, 3, ramp(BRASS).b);
    for (const x of [6, 30]) ball(t, x, 36, 3, 2, ramp("#5f9a52"), false);
  }, { drop: true });
}

export function drawTick(byRack, lv, style = "") {
  const back = document.createElement("canvas"); back.width = SPW; back.height = RH;
  const g = back.getContext("2d");
  vShell(g, SPW, "#eef0e0", "#dfe6cc", "#4a6a4a");
  // ốp chân tường xanh rêu thay cho gỗ (như ảnh tham khảo)
  R(g, 0, 127, SPW, 29, SAGE); for (let x = 4; x < SPW; x += 34) inset(g, x, 132, 28, 22, ramp("#668658"));
  at(g, 2, B - 128, () => door(g, 0, "#4a7a52"));
  for (const x of [150, 300, 700]) domeLamp(g, x);
  plaque(g, 560, 18, "TICK TOCK SHOES", "#3f5f45");
  if (style) styleSign(g, 330, 40, style);
  at(g, 62, B - 128, () => woodShelf(g, 120, byRack.sneak || [], 0));
  at(g, 196, B - 128, () => woodShelf(g, 120, byRack.boots || [], 1));
  at(g, 330, B - 90, () => tuftBench(g));
  at(g, 410, B - 96, () => heelStand(g, byRack.heels || [], "#e8dcc4"));
  at(g, 546, B - 136, () => sockTree(g, byRack.socks || []));
  const open = lv >= RARE_LV;
  at(g, 646, B - 108, () => rareWood(g, open));
  if (open) (byRack.srare || []).slice(0, 2).forEach((it, i, a) => { const x = a.length > 1 ? 652 + i * 26 : 664; big(g, x, B - 76, it.slot === "socks" ? 12 : 16, it.slot === "socks" ? 17 : 12, (t) => it.slot === "socks" ? sockS(t, it) : shoeS(t, it, 0), 1.5); });
  at(g, 836, 24, () => cuckoo(g));
  const front = document.createElement("canvas"); front.width = SPW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => woodCounter(f));
  at(f, 722, B - 92, () => register(f));
  return { back, front };
}
