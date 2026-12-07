// Bên trong THE TAILORED (khu Glass Office), vẽ theo ảnh ChatGPT tờ 16 (tham-khao/canh-2/16-glass-office.png). Vẽ 07/12/2026.
// Tường sọc xanh trời–trắng, ốp chân tường tím xám, sàn gỗ sáng, đèn cầu thả trần, bảng navy viền vàng, cửa kính đôi khung xám,
// hai giá inox (áo sơ mi, blazer… theo kệ của ngày), gương đứng khung bạc, giá dài (quần, chân váy, váy), tủ kính trắng phụ kiện,
// tủ kính vương miện cho đồ rất hiếm, quầy trắng ốp ô, máy tính tiền, chậu lan trắng, kệ tường có hộp quà nhãn hàng.
// Bản cũ (phòng Lumi Boutique đổi màu TAILOR_THEME) giữ nguyên, chọn ở Menu > Hình cảnh dòng "goffice".
// Vùng chạm, chỗ đặt món giữ y như Lumi Boutique (BT_SPOTS); ở đây chỉ vẽ.
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, glass, put } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { at, styleSign, garment, hanger, trinket, RARE_LV, BTW, drawBoutique } from "./tiem.js";
import { artOf } from "./ban-ve.js";
import { TAILOR_THEME } from "./pho-5.js";

const NAVY = "#3f4f7f", GOLD = "#e9c46a", CHROME = "#dfe3ee", WALL = "#d8e8fb", STRIPE = "#f4f8ff", WAINS = "#c9c6e0", CREAM = "#fff6ea";

function shell(g, w) {
  R(g, 0, 0, w, 162, WALL);
  for (let x = 0; x < w; x += 14) { R(g, x, 12, 6, 114, STRIPE); R(g, x + 6, 12, 1, 114, "#c8dcf4"); }
  // gờ trần trắng hai lớp
  const wt = ramp("#fbfbff");
  R(g, 0, 0, w, 8, wt.b); R(g, 0, 0, w, 1, wt.h); R(g, 0, 8, w, 2, wt.d); R(g, 0, 10, w, 2, "#eef2fb"); R(g, 0, 12, w, 1, ramp(WALL).d);
  // nẹp ngang + ốp chân tường tím xám có ô
  const ws = ramp(WAINS);
  R(g, 0, 124, w, 4, wt.b); R(g, 0, 124, w, 1, wt.h); R(g, 0, 127, w, 1, wt.d);
  R(g, 0, 128, w, 34, ws.b);
  for (let x = 4; x < w; x += 40) { R(g, x, 134, 34, 22, ws.d); R(g, x + 1, 135, 33, 21, ws.l); R(g, x + 1, 135, 32, 20, ws.b); }
  R(g, 0, 158, w, 4, wt.b); R(g, 0, 158, w, 1, wt.h);
  R(g, 0, 162, w, 3, "#b89a78"); R(g, 0, 165, w, 1, "#8a6e54");
  // sàn gỗ sáng ván dài
  const fl = ramp("#ead2ae"); R(g, 0, 166, w, RH - 166, fl.b);
  for (let y = 166, k = 0; y < RH; y += 6, k++) { R(g, 0, y, w, 1, fl.l); R(g, 0, y + 5, w, 1, fl.d); for (let x = (k % 3) * 46; x < w; x += 140) R(g, x, y, 1, 6, fl.d); }
  R(g, 0, 166, w, 2, "rgba(90,80,130,.16)");
}
// đèn cầu thả trần
function globeLamp(g, x) {
  R(g, x, 12, 2, 18, "#4a4e66");
  at(g, x - 9, 28, () => put(g, 20, 20, (t) => { R(t, 7, 0, 6, 3, "#c9a24a"); ball(t, 10, 11, 9, 8, ramp("#ffeeb0")); E(t, 8, 9, 4, 3, "#fff9e0"); }, { M: 3 }));
}
// bảng tên navy viền vàng, chữ kem, hai chấm vàng ở hai đầu
function navySign(g, cx, y, text) {
  const w = pixWidth(text, 2) + 30, x = Math.round(cx - w / 2), gd = ramp(GOLD), nv = ramp(NAVY);
  at(g, x, y, () => put(g, w, 24, (t) => { box(t, 0, 0, w, 24, gd); box(t, 2, 2, w - 4, 20, nv); R(t, 4, 4, w - 8, 1, nv.l); R(t, 6, 11, 2, 2, gd.b); R(t, w - 8, 11, 2, 2, gd.b); pixText(t, text, 15, 8, CREAM, 2); }, { drop: true }));
}
// cửa kính đôi khung xám đậm, nẹp trắng, tay nắm vàng; ngoài kính thấy cây xanh
function glassDoor(g) {
  put(g, 48, 130, (t) => {
    const cs = ramp("#fbfbff"), fr = ramp("#5a5e76");
    box(t, 0, 0, 48, 130, cs);
    box(t, 4, 6, 40, 124, fr);
    for (const x of [7, 25]) {
      glass(t, x, 9, 16, 118, "#d6ecfa");
      for (let i = 0; i < 4; i++) ball(t, x + 3 + i * 4, 64 + (i % 2) * 3, 4, 5, ramp("#8fcf86"), false);
      R(t, x, 30, 16, 1, fr.l);
    }
    R(t, 22, 56, 2, 18, GOLD); R(t, 25, 56, 2, 18, GOLD); R(t, 22, 56, 1, 18, "#fff1b8");
  }, { floor: [0, 48] });
}
// giá inox: thanh ngang bo tròn, hai chân, chân đế vàng
function chromeRail(g, w, items) {
  const c = ramp(CHROME), gd = ramp(GOLD);
  put(g, w, 112, (t) => {
    box(t, 2, 16, w - 4, 4, c); E(t, 4, 18, 3, 3, c.b); E(t, w - 4, 18, 3, 3, c.b);
    box(t, 2, 18, 4, 88, c); box(t, w - 6, 18, 4, 88, c); R(t, 3, 20, 1, 84, c.h);
    box(t, 2, 96, w - 4, 3, c);
    box(t, 0, 104, 8, 8, gd); box(t, w - 8, 104, 8, 8, gd);
  }, { floor: [0, w] });
  const n = Math.max(1, items.length), step = Math.min(28, Math.floor((w - 30) / Math.max(1, n - 1))), x0 = Math.round((w - step * (n - 1)) / 2);
  items.forEach((it, i) => { const hx = x0 + i * step; hanger(g, hx - 1, 18); garment(g, it, hx - 14, 26); });
}
// gương đứng khung bạc chữ nhật, chân đế xám
function steelMirror(g) {
  put(g, 50, 128, (t) => {
    const m = ramp("#e6e9f2");
    box(t, 6, 4, 38, 116, m); R(t, 4, 50, 2, 10, m.d); R(t, 44, 50, 2, 10, m.d);
    glass(t, 10, 8, 30, 108, "#cfe8fa");
    for (let i = 0; i < 20; i++) { P(t, 14 + Math.round(i * 0.6), 30 + i * 3, "#ffffff"); P(t, 15 + Math.round(i * 0.6), 30 + i * 3, "#ffffff"); P(t, 22 + Math.round(i * 0.6), 26 + i * 3, "#eef8ff"); }
    box(t, 2, 120, 46, 8, ramp("#5a5e76"));
  }, { floor: [2, 48] });
}
// tủ kính trắng phụ kiện: ba ngăn kính, hai ngăn kéo núm vàng (túi ở ngăn trên, đồ nhỏ ở ngăn giữa và dưới)
function whiteCabinet(g) {
  const wt = ramp("#fbfbff"), gd = ramp(GOLD);
  put(g, 88, 118, (t) => {
    box(t, 0, 0, 88, 8, wt); box(t, 2, 8, 84, 110, wt);
    for (const [y, h] of [[12, 34], [50, 30]]) { R(t, 5, y, 78, h, "#e6f1fc"); R(t, 5, y + h - 2, 78, 2, "#d0e2f4"); for (let i = 0; i < 8; i++) P(t, 70 + Math.round(i * 0.5), y + 3 + i * 3, "#ffffff"); }
    box(t, 3, 46, 82, 4, wt); box(t, 3, 80, 82, 4, wt);
    for (const dx of [5, 45]) { inset(t, dx, 88, 38, 22, ramp("#f2f3fa")); ball(t, dx + 19, 99, 2, 2, gd); }
    box(t, 0, 112, 88, 6, ramp("#e6e6f2"));
  }, { floor: [0, 88] });
}
// tủ kính trưng đồ rất hiếm: vương miện vàng trên nóc, tượng bán thân đeo chuỗi ngọc, đế trắng; khoá thì phủ khăn navy + ổ khoá vàng
function crownCase(g, open) {
  const gd = ramp(GOLD), wt = ramp("#fbfbff");
  put(g, 62, 108, (t) => {
    // vương miện
    R(t, 20, 8, 22, 6, gd.b); R(t, 20, 13, 22, 1, gd.d); for (const k of [0, 8, 16]) { R(t, 20 + k, 2, 5, 6, gd.b); R(t, 21 + k, 2, 2, 1, gd.h); } ball(t, 31, 10, 1.5, 1.5, ramp("#ff8fab"), false);
    box(t, 2, 14, 58, 6, wt);
    if (open) { glass(t, 5, 20, 52, 50, "#eaf4fc"); R(t, 5, 20, 1, 50, "#ffffff"); R(t, 56, 20, 1, 50, "#c8d8ea"); }
    else {
      const nv = ramp(NAVY); R(t, 3, 20, 56, 50, nv.b);
      for (let x = 6; x < 58; x += 8) R(t, x, 22, 2, 46, nv.l);
      for (let i = 0; i < 28; i++) R(t, 3 + i * 2, 68 + Math.round(Math.sin(i / 2) * 1.5), 2, 3, nv.d);
      box(t, 25, 38, 12, 10, gd); R(t, 27, 33, 2, 6, gd.d); R(t, 33, 33, 2, 6, gd.d); R(t, 27, 33, 8, 2, gd.d); R(t, 30, 42, 2, 3, gd.dd);
    }
    box(t, 2, 70, 58, 6, wt); box(t, 6, 76, 50, 26, wt); inset(t, 10, 80, 42, 18, ramp("#f2f3fa")); box(t, 4, 102, 54, 6, ramp("#e6e6f2"));
  }, { floor: [2, 60] });
}
// quầy trắng ốp ba ô (lớp trước, che chân người đứng sau quầy)
function counterFront(g) {
  const wt = ramp("#fbfbff");
  put(g, 164, 62, (t) => {
    box(t, 0, 0, 164, 8, wt); box(t, 4, 8, 156, 54, ramp("#f4f2f8"));
    for (const x of [10, 60, 110]) { inset(t, x, 16, 44, 36, ramp("#ecebf4")); R(t, x + 3, 19, 38, 30, "#f6f5fa"); }
    box(t, 4, 56, 156, 6, ramp("#dcdbe8"));
  }, { floor: [0, 164] });
}
// máy tính tiền màn hình tím nhạt
function register(g) {
  put(g, 40, 28, (t) => { const m = ramp("#e6e8f2"); box(t, 0, 18, 40, 10, m); R(t, 4, 21, 30, 2, m.d); box(t, 8, 0, 26, 16, ramp("#c8c4e0")); R(t, 11, 3, 20, 10, "#b4a8f0"); R(t, 12, 4, 6, 1, "#e2dcff"); R(t, 19, 16, 4, 2, m.d); }, {});
}
// chậu lan trắng
function orchid(g) {
  put(g, 26, 34, (t) => {
    box(t, 7, 22, 12, 12, ramp("#fbfbff"));
    R(t, 12, 6, 1, 16, "#5aa860"); ball(t, 6, 20, 5, 2, ramp("#6fbf5e"), false); ball(t, 19, 20, 5, 2, ramp("#6fbf5e"), false);
    for (const [x, y] of [[6, 6], [13, 3], [19, 7], [9, 12], [17, 13]]) { ball(t, x, y, 3, 3, ramp("#ffffff")); P(t, x, y, "#ffd86b"); }
  }, {});
}
// kệ tường trắng có hộp quà nhãn hàng (như hàng hộp quà ở cuối tờ: hồng nơ hồng, tím dấu vàng, kem nút vàng)
function giftShelf(g) {
  put(g, 124, 64, (t) => {
    const wt = ramp("#fbfbff");
    const giftB = (x, y, w, h, c, bow, seal) => {
      const r = ramp(c), bw = ramp(bow);
      box(t, x, y, w, h, r); R(t, x - 1, y, w + 2, 4, r.l); R(t, x - 1, y + 3, w + 2, 1, r.d);
      if (seal) { ball(t, x + w / 2, y + h / 2 + 2, 3, 3, ramp(GOLD)); }
      else { R(t, x + w / 2 - 1, y, 2, h, bw.b); R(t, x, y + h / 2 + 1, w, 2, bw.b); ball(t, x + w / 2 - 3, y - 2, 3, 2, bw, false); ball(t, x + w / 2 + 3, y - 2, 3, 2, bw, false); }
    };
    // kệ trên
    box(t, 0, 28, 124, 4, wt); R(t, 10, 32, 3, 5, wt.d); R(t, 110, 32, 3, 5, wt.d);
    giftB(6, 14, 26, 14, "#f4e6c8", GOLD, true); giftB(48, 10, 26, 18, "#c9b2f2", GOLD, false); giftB(90, 10, 26, 18, "#ffb8cc", "#ff8fab", false);
    // kệ dưới
    box(t, 40, 60, 84, 4, wt);
    giftB(50, 44, 26, 16, "#c9b2f2", "#f4e0a0", false); giftB(88, 46, 24, 14, "#f4e6c8", GOLD, true);
  }, { drop: true });
}

// lớp sau (tường, giá, đồ trên giá) và lớp trước (quầy); byRack, lv, style như drawBoutique
export function drawTailor(byRack, lv, style = "", ver = artOf("goffice")) {
  if (ver !== "new") return drawBoutique(byRack, lv, style, TAILOR_THEME);
  const back = document.createElement("canvas"); back.width = BTW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, BTW);
  at(g, 0, B - 130, () => glassDoor(g));
  for (const x of [150, 300, 600, 704]) globeLamp(g, x);
  navySign(g, 470, 20, "THE TAILORED");
  if (style) styleSign(g, 326, 40, style);
  at(g, 62, B - 112, () => chromeRail(g, 120, byRack.tops || []));
  at(g, 196, B - 112, () => chromeRail(g, 120, byRack.bottoms || []));
  at(g, 336, B - 128, () => steelMirror(g));
  at(g, 404, B - 112, () => chromeRail(g, 126, []));
  (byRack.dresses || []).forEach((it, i, a) => { const n = a.length, step = Math.min(30, Math.floor(84 / Math.max(1, n - 1))), hx = 467 - Math.round(step * (n - 1) / 2) + i * step; hanger(g, hx - 1, B - 94); garment(g, it, hx - 14, B - 86); });
  at(g, 546, B - 118, () => whiteCabinet(g));
  const accs = byRack.acc || [], bigs = accs.filter((it) => ["bag", "other", "back"].includes(it.slot)), smalls = accs.filter((it) => !bigs.includes(it));
  bigs.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 90));
  smalls.slice(0, 3).forEach((it, i) => trinket(g, it, 560 + i * 26, B - 50));
  const open = lv >= RARE_LV;
  at(g, 645, B - 108, () => crownCase(g, open));
  if (open) (byRack.rare || []).slice(0, 2).forEach((it, i, a) => { const hx = a.length > 1 ? 665 + i * 22 : 676; hanger(g, hx - 1, B - 88); garment(g, it, hx - 14, B - 80); });
  at(g, 750, 18, () => giftShelf(g));
  const front = document.createElement("canvas"); front.width = BTW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => counterFront(f));
  at(f, 812, B - 90, () => register(f));
  at(f, 724, B - 96, () => orchid(f));
  return { back, front };
}
