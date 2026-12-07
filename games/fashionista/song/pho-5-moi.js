// Bản vẽ lại phố Glass Office theo tờ tham khảo 16 (tham-khao/canh-2/16-glass-office.png). Vẽ lại 07/12/2026.
// Bản cũ là drawGlass trong song/pho-5.js, giữ nguyên (chọn ở Menu > Hình cảnh, dòng "goffice").
// Giữ đúng vùng chạm GO_SPOTS, cửa SPARKLE_DOOR / TAILOR_DOOR, tủ gửi đồ LOCKER và ba ô sáng ban đêm của bản cũ
// (cửa sổ Sparkle 316,106,142,46 · cửa sổ The Tailored 716,102,202,50 · cửa kính sảnh 1155,89,84,70).
// Trái sang phải như tờ: biển MAP mũi tên · cổng đá trắng GLASS OFFICE có kính · đèn lồng đen · LUMI SPARKLE (tím, kệ giày cao gót)
// · bồn cây + ghế trắng · THE TAILORED (toà kính, bảng navy viền vàng, mái hiên sọc kem, hai ma-nơ-canh, cửa xoay, đèn tường)
// · quầy cà phê dù sọc xanh + bảng menu đứng · sảnh Lumi Tower (đèn trần, cửa kính, tủ gửi đồ có màn hình) · đài phun nước tượng
// vòng ruy băng bạc · trạm xe buýt mái xám, áp phích váy tím.
import { R, P, E, ramp, box, inset, ball, glass, put } from "./ve.js";
import { pixText, pixWidth, snowCap } from "./pho.js";
import { RH, B } from "./phong.js";
import { GOW, SPARKLE_DOOR, TAILOR_DOOR, LOCKER } from "./pho-5.js";

const WHITE = "#fdfdff", CREAM = "#fff6ea", STONE = "#eceaf4", SKYG = "#a8d2f2", GLASSB = "#cfe6fa", LAV = "#c9b6ff", NAVY = "#3f4f7f",
  SILVER = "#d8dcea", PINK = "#ffc2d1", GOLD = "#e9c46a", LILAC = "#e6d8ff", PURPLE = "#8f62d0", HEDGE = "#79bf6a", IRON = "#3e4258", OAK = "#f3ead8";
function at(g, x, y, w, h, fn, o) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }
const bush = (w) => ramp(w ? "#8fae9a" : HEDGE);

// ---------- nền: toà kính xa (xanh nhạt, khung trắng), toà gần cao hơn, hàng cây xanh phía sau phố ----------
function farTower(g, x, w, top, tint) {
  const r = ramp(tint);
  R(g, x, top, w, 160 - top, r.l);
  for (let xx = x + 3; xx < x + w - 2; xx += 7) for (let y = top + 4; y < 160; y += 9) R(g, xx, y, 5, 6, r.b);
  R(g, x, top, w, 2, r.h); R(g, x + w - 2, top, 2, 160 - top, r.b);
}
function nearTower(g, x, w, top, tint) {
  const r = ramp(tint), fr = ramp(WHITE);
  R(g, x - 1, top - 1, w + 2, 161 - top, r.d); R(g, x, top, w, 160 - top, r.b);
  // ô kính to 14 × 22, khung trắng mảnh, vệt sáng chéo
  for (let xx = x; xx < x + w; xx += 16) R(g, xx, top, 2, 160 - top, fr.d);
  for (let y = top; y < 160; y += 24) R(g, x, y, w, 2, fr.d);
  for (let i = -160; i < w; i += 46) for (let k = 0; k < 160 - top; k++) { const xx = x + i + Math.round(k * 0.6); if (xx >= x && xx < x + w - 3) { R(g, xx, top + k, 3, 1, r.l); if (k % 3 === 0) P(g, xx + 1, top + k, r.h); } }
  R(g, x, top, w, 3, fr.b); R(g, x, top + 3, w, 1, r.d);
}
function treeClump(g, x, y, s, w) {
  const r = bush(w);
  ball(g, x, y, 12 * s, 10 * s, r); ball(g, x - 10 * s, y + 6 * s, 10 * s, 8 * s, r); ball(g, x + 11 * s, y + 5 * s, 10 * s, 9 * s, r);
  for (let i = 0; i < 6; i++) P(g, Math.round(x - 8 * s + i * 3 * s), Math.round(y - 4 * s + (i % 2) * 5), r.h);
  if (w) R(g, Math.round(x - 10 * s), Math.round(y - 9 * s), Math.round(20 * s), 2, "#ffffff");
}
function backdrop(g, season) {
  const w = season === "winter";
  for (const [x, wd, top, c] of [[0, 60, 22, "#c6dcf6"], [70, 46, 6, "#d2d6f6"], [150, 40, 30, "#c6dcf6"], [196, 54, 12, "#cfe0f8"], [258, 44, 34, "#d2d6f6"],
    [540, 60, 18, "#c6dcf6"], [1320, 50, 26, "#d2d6f6"], [1380, 46, 10, "#c6dcf6"], [1436, 64, 30, "#cfe0f8"]]) farTower(g, x, wd, top, c);
  // toà kính gần: sau The Tailored và sảnh Lumi Tower cao chạm trời (như tờ), vài toà thấp hơn giữa phố
  for (const [x, wd, top, c] of [[30, 70, 40, SKYG], [400, 120, 20, "#b8cdf2"], [580, 110, 44, SKYG], [1016, 120, 0, "#b4d6f4"], [1128, 186, 0, "#b8d8f6"]]) nearTower(g, x, wd, top, c);
  // hàng cây sau phố
  for (const [x, y, s] of [[14, 112, 1.2], [44, 124, 1], [262, 116, 1], [290, 128, 0.9], [560, 104, 1.1], [604, 112, 1.3], [650, 104, 1.1], [690, 120, 0.9],
    [1306, 106, 1.2], [1340, 118, 1], [1410, 110, 1.1], [1470, 104, 1.3], [1496, 118, 1]]) treeClump(g, x, y, s, w);
  // hàng giậu thấp sát vỉa hè
  const hd = bush(w);
  for (let x = 0; x < GOW; x += 10) ball(g, x + 5, 152 + ((x / 10) % 2), 7, 6, hd, false);
  if (w) for (let x = 0; x < GOW; x += 10) R(g, x + 1, 146 + ((x / 10) % 2), 8, 2, "#ffffff");
}

// ---------- vỉa hè đá lát xám tím nhạt, bó vỉa trắng, đường nhựa có vạch ----------
function pavement(g, winter) {
  const tl = ramp("#e8e6f0");
  R(g, 0, 160, GOW, 30, tl.b);
  for (const [y0, off] of [[160, 0], [175, 14]]) for (let x = -off; x < GOW; x += 28) {
    R(g, x, y0, 28, 1, tl.h); R(g, x, y0, 1, 15, tl.l); R(g, x + 27, y0, 1, 15, tl.d); R(g, x, y0 + 14, 28, 1, tl.d);
  }
  R(g, 0, 160, GOW, 2, "rgba(70,70,120,.16)");
  const cb = ramp("#dcd8ea"); R(g, 0, 188, GOW, 5, cb.b); R(g, 0, 188, GOW, 1, cb.h); for (let x = 0; x < GOW; x += 20) R(g, x, 189, 1, 4, cb.d); R(g, 0, 192, GOW, 1, cb.dd);
  const rd = ramp("#7c8098"); R(g, 0, 193, GOW, RH - 193, rd.b); R(g, 0, 193, GOW, 1, rd.dd);
  for (let x = 12; x < GOW; x += 44) R(g, x, 197, 22, 2, "#f2f2f8");
  if (winter) for (let x = 0; x < GOW; x += 9) { R(g, x, 186, 7 + (x % 4), 2, "#ffffff"); R(g, x + 2, 185, 3, 1, "#ffffff"); }
}

// ---------- biển MAP: bảng mũi tên kem viền navy, cột đen ----------
function mapSign(g) {
  const iron = ramp(IRON);
  box(g, 20, 116, 4, B - 116, iron); box(g, 16, B - 4, 12, 4, iron); ball(g, 22, 115, 2.5, 2.5, iron, false);
  const t = "MAP", w = pixWidth(t, 2) + 12;
  at(g, 6, 122, w + 10, 20, (c) => {
    const s = ramp(CREAM);
    c.fillStyle = s.b; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w + 10, 10); c.lineTo(w, 20); c.lineTo(0, 20); c.fill();
    R(c, 1, 1, w - 1, 1, s.h); R(c, 1, 18, w - 1, 1, s.d);
    pixText(c, t, 6, 5, NAVY, 2);
  }, { M: 2, drop: true });
}

// ---------- cổng GLASS OFFICE: hai trụ đá trắng, dầm trên, bảng xanh chữ trắng, ô kính nhìn vào sân trong ----------
function gate(g, season) {
  const w = season === "winter", st = ramp(STONE);
  // sân trong qua cổng: lối lát đá + cây + mặt kính toà phía sau
  glass(g, 96, 56, 134, 104, "#d6e8fa");
  for (let x = 104; x < 230; x += 24) R(g, x, 56, 2, 104, "#bcd2ee");
  R(g, 160, 120, 3, 34, "#8a6a5a"); treeClump(g, 162, 112, 1.3, w);
  for (let y = 146; y < 160; y += 2) R(g, 120 + (160 - y) * 2, y, 86 - (160 - y) * 4, 1, y % 4 ? "#e4e2ee" : "#d4d2e2");
  // trụ + dầm
  for (const px of [82, 230]) { box(g, px, 40, 16, 120, st); R(g, px + 3, 46, 2, 108, st.h); R(g, px + 11, 46, 2, 108, st.d); box(g, px - 3, 36, 22, 6, st); box(g, px - 2, 154, 20, 6, st); }
  box(g, 78, 30, 172, 10, st); R(g, 78, 40, 172, 2, st.dd);
  // vòm thấp trên dầm
  at(g, 118, 14, 92, 18, (t) => { for (let i = 0; i < 92; i++) { const h = Math.round(Math.sin(i / 91 * Math.PI) * 10) + 6; R(t, i, 18 - h, 1, h, i < 4 || i > 87 ? st.d : st.b); } R(t, 4, 16, 84, 1, st.d); }, { M: 2 });
  if (w) snowCap(g, 78, 30, 172);
  const s = "GLASS OFFICE", sw = pixWidth(s, 2), bw = sw + 22, bx = Math.round(164 - bw / 2);
  at(g, bx, 40, bw, 22, (t) => { const bl = ramp("#5a9fe6"); box(t, 0, 0, bw, 22, bl); R(t, 2, 2, bw - 4, 1, bl.l); R(t, 2, 19, bw - 4, 1, bl.d); pixText(t, s, 11, 7, "#ffffff", 2); }, { M: 2, drop: true });
  // hai chậu cây cầu trước trụ
  for (const px of [64, 264]) topiary(g, px, w);
}
function topiary(g, x, w) {
  at(g, x - 14, 128, 28, 32, (t) => { const pt = ramp(STONE), hd = bush(w); box(t, 2, 14, 24, 18, pt); R(t, 2, 18, 24, 1, pt.d); ball(t, 14, 9, 13, 10, hd); for (let i = 0; i < 5; i++) P(t, 6 + i * 4, 6 + (i % 2) * 5, hd.h); if (w) R(t, 4, 0, 20, 2, "#ffffff"); }, { floor: [2, 26] });
}
// đèn lồng cột đen kiểu cổ điển (tờ 16)
function lantern(g, x, winter) {
  const iron = ramp(IRON);
  box(g, x - 2, 58, 4, B - 58, iron); box(g, x - 5, B - 8, 10, 8, iron); R(g, x - 4, 100, 8, 2, iron.l);
  at(g, x - 8, 34, 16, 26, (t) => {
    box(t, 2, 0, 12, 3, iron); R(t, 6, -3, 4, 3, iron.b);
    R(t, 0, 3, 16, 2, iron.b); R(t, 2, 5, 12, 15, "#ffe9a8"); R(t, 3, 6, 4, 13, "#fff6d0"); R(t, 7, 5, 2, 15, iron.b);
    R(t, 0, 20, 16, 2, iron.b); R(t, 4, 22, 8, 4, iron.b);
  }, { M: 3 });
  if (winter) R(g, x - 7, 31, 14, 2, "#ffffff");
}

// ---------- LUMI SPARKLE (300–548): mặt tiền tím nhạt, bảng tím viền trắng hai sao vàng, cửa sổ kệ giày cao gót, cửa tím ô kính ----------
function star(g, cx, cy, c) { const r = ramp(c); R(g, cx - 1, cy - 4, 3, 9, r.b); R(g, cx - 4, cy - 1, 9, 3, r.b); R(g, cx - 2, cy - 2, 5, 5, r.b); P(g, cx - 1, cy - 1, r.h); }
function heel(t, x, y, c) {
  const k = document.createElement("canvas"); k.width = 16; k.height = 10; heelS(k.getContext("2d"), 0, 1, c);
  t.save(); t.imageSmoothingEnabled = false; t.drawImage(k, x, y - 10, 32, 20); t.restore();
}
// giày cao gót nhìn nghiêng 16 × 10: mũi bên trái, gót nhọn bên phải
const HEEL = [
  "............lll.",
  "...........lbbbd",
  "..........lbbbbd",
  ".........lbbb.bd",
  "llll....lbbb..bd",
  "bbbbbbbbbbb...dd",
  "ddddddddddd...d.",
  ".............d..",
  ".............d..",
  "............dd..",
];
function heelS(t, x, y, c) {
  const r = ramp(c), col = { l: r.l, b: r.b, d: r.dd };
  HEEL.forEach((row, j) => [...row].forEach((ch, i) => { if (col[ch]) P(t, x + i, y + j, col[ch]); }));
}
function sparkle(g, season) {
  const winter = season === "winter", lf = ramp(LILAC), pu = ramp(PURPLE), wt = ramp(WHITE);
  box(g, 302, 42, 244, 118, lf);
  for (let x = 306; x < 544; x += 12) R(g, x, 74, 1, 84, lf.l);
  // gờ mái trắng + bảng tên
  box(g, 296, 34, 256, 10, wt); R(g, 296, 44, 256, 2, lf.dd); if (winter) snowCap(g, 296, 34, 256);
  const s = "LUMI SPARKLE", sw = pixWidth(s, 2), w = sw + 46, x = Math.round(424 - w / 2);
  at(g, x, 50, w, 22, (t) => { box(t, 0, 0, w, 22, ramp(WHITE)); box(t, 2, 2, w - 4, 18, pu); R(t, 4, 4, w - 8, 1, pu.l); pixText(t, s, 23, 7, "#fff6ea", 2); star(t, 11, 11, "#ffd86b"); star(t, w - 12, 11, "#ffd86b"); }, { M: 2, drop: true });
  R(g, 302, 76, 244, 3, wt.b); R(g, 302, 79, 244, 1, lf.d);
  // cửa sổ trưng bày (ô sáng ban đêm 316,106,142,46): khung trắng, nền tím hồng nhạt, bục hai tầng, bốn đôi giày cao gót
  at(g, 310, 84, 156, 74, (t) => {
    box(t, 0, 0, 156, 74, ramp(WHITE));
    const bg = ramp("#f1e6ff"); R(t, 5, 5, 146, 64, bg.b);
    for (let i = 0; i < 6; i++) R(t, 5, 5 + i * 4, 146, 2, i % 2 ? "#ebdcff" : "#f6eeff");   // rèm sáng phía trên
    // bục trắng hai tầng có ánh tím
    box(t, 18, 50, 120, 8, ramp(WHITE)); box(t, 38, 36, 80, 6, ramp(WHITE)); R(t, 70, 42, 16, 8, "#e6d8ff");
    heel(t, 26, 42, "#c8a8f8"); heel(t, 58, 42, "#ffb8cc"); heel(t, 92, 42, "#a8c8ff");
    heel(t, 46, 28, "#e2c8ff"); heel(t, 80, 28, "#ffd0e0");
    for (let i = 0; i < 16; i++) { P(t, 126 + Math.round(i * 0.6), 8 + i * 3, "#ffffff"); P(t, 130 + Math.round(i * 0.6), 8 + i * 3, "rgba(255,255,255,.6)"); }
    R(t, 5, 64, 146, 5, ramp(LAV).b);
  }, { M: 2 });
  // cửa tím, ô kính 2 × 3, tay nắm vàng
  at(g, SPARKLE_DOOR - 24, 84, 48, 76, (t) => {
    box(t, 0, 0, 48, 76, ramp(WHITE)); box(t, 4, 4, 40, 72, pu);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { glass(t, 9 + c * 16, 9 + r * 13, 14, 11, "#e9f0ff"); }
    inset(t, 9, 50, 30, 20, ramp(pu.l)); R(t, 37, 44, 3, 8, "#ffd86b");
  }, { M: 2 });
  star(g, SPARKLE_DOOR, 79, "#ffd86b");
  R(g, 300, 158, 248, 2, lf.dd);
}

// ---------- bồn cây vuông + ghế trắng chân sắt (556–694) ----------
function planters(g, season) {
  const winter = season === "winter";
  topiary(g, 572, winter); topiary(g, 680, winter);
  at(g, 592, 128, 72, 34, (t) => {
    const s = ramp(OAK), ir = ramp(IRON);
    box(t, 4, 0, 64, 12, s); R(t, 6, 5, 60, 1, s.d);   // tựa lưng
    box(t, 2, 16, 68, 6, s);                         // mặt ghế
    box(t, 0, 4, 4, 30, ir); box(t, 68, 4, 4, 30, ir); R(t, 0, 20, 72, 2, ir.b);
  }, { floor: [0, 72] });
  if (winter) R(g, 594, 142, 68, 2, "#ffffff");
}

// ---------- THE TAILORED (700–1014): toà kính cao, khung đá trắng, bảng navy viền vàng, mái hiên sọc kem, hai ma-nơ-canh,
// đèn tường đồng hai bên, cửa xoay kính ----------
function form(t, mx, y, top, low, trousers) {
  const tp = ramp(top), lw = ramp(low), gd = ramp(GOLD);
  R(t, mx - 1, y + 54, 2, 14, gd.d); R(t, mx - 6, y + 67, 12, 2, gd.b);
  ball(t, mx, y + 2, 3, 3, ramp("#f4e6d6"), false); R(t, mx - 1, y + 5, 2, 3, "#e6d2bc");
  // vai + áo
  box(t, mx - 10, y + 8, 20, 24, tp); R(t, mx - 12, y + 10, 3, 18, tp.d); R(t, mx + 9, y + 10, 3, 18, tp.d);
  R(t, mx, y + 9, 1, 22, tp.dd); R(t, mx - 4, y + 9, 3, 7, tp.l); R(t, mx + 2, y + 9, 3, 7, tp.l); P(t, mx - 2, y + 20, gd.b); P(t, mx - 2, y + 25, gd.b);
  if (trousers) { box(t, mx - 8, y + 32, 7, 24, lw); box(t, mx + 1, y + 32, 7, 24, lw); R(t, mx - 9, y + 52, 8, 3, lw.b); R(t, mx + 1, y + 52, 8, 3, lw.b); }
  else { for (let i = 0; i < 20; i++) R(t, mx - 8 - Math.floor(i / 7), y + 32 + i, 16 + 2 * Math.floor(i / 7), 1, i % 6 ? lw.b : lw.l); }
}
function tailored(g, season) {
  const winter = season === "winter", st = ramp(STONE), nv = ramp(NAVY), gd = ramp(GOLD), cr = ramp(CREAM);
  // tầng trên: mặt kính xanh của toà (nối lên toà gần phía sau)
  R(g, 700, 0, 316, 44, "#b4d6f4");
  for (let x = 700; x < 1016; x += 20) R(g, x, 0, 2, 44, "#e8f2fc");
  for (const y of [14, 30]) R(g, 700, y, 316, 2, "#e8f2fc");
  for (let i = 0; i < 6; i++) for (let k = 0; k < 40; k++) { const xx = 712 + i * 52 + Math.round(k * 0.6); P(g, xx, 2 + k, "#d6ecfc"); P(g, xx + 1, 2 + k, "#d6ecfc"); }
  // khung đá tầng trệt
  box(g, 700, 44, 316, 116, st);
  box(g, 694, 40, 328, 8, ramp(WHITE)); if (winter) snowCap(g, 694, 40, 328);
  for (const px of [700, 930, 1004]) { box(g, px, 48, 12, 112, st); R(g, px + 3, 52, 2, 104, st.h); }
  // bảng tên navy viền vàng
  const s = "THE TAILORED", sw = pixWidth(s, 2), w = sw + 30, x = Math.round(820 - w / 2);
  at(g, x, 52, w, 22, (t) => { box(t, 0, 0, w, 22, gd); box(t, 2, 2, w - 4, 18, nv); R(t, 4, 4, w - 8, 1, nv.l); for (const [a, b] of [[5, 10], [w - 7, 10]]) { R(t, a, b, 2, 2, gd.b); } pixText(t, s, 15, 7, CREAM, 2); }, { M: 2, drop: true });
  // mái hiên sọc kem–nâu nhạt, mép lượn
  at(g, 714, 80, 212, 16, (t) => {
    const a = ramp("#e9d3b8"), b = ramp(CREAM);
    for (let i = 0; i < 212; i += 14) { R(t, i, 2, 7, 10, a.b); R(t, i + 7, 2, 7, 10, b.b); R(t, i, 2, 14, 1, a.l); E(t, i + 3.5, 12, 3.5, 3, a.b); E(t, i + 10.5, 12, 3.5, 3, b.b); }
    box(t, -2, 0, 216, 3, ramp("#c8a880"));
  }, { drop: true });
  if (winter) snowCap(g, 714, 81, 212);
  // cửa sổ trưng bày (ô sáng 716,102,202,50): kính, hai ma-nơ-canh trên chân vàng
  at(g, 712, 96, 212, 62, (t) => {
    box(t, 0, 0, 212, 62, ramp(WHITE)); glass(t, 4, 4, 204, 54, "#e3f0fc");
    for (let i = 0; i < 4; i++) R(t, 4, 4 + i * 3, 204, 1, "#eef6fe");
    form(t, 60, -4, "#b9a2f0", "#3f4f7f", false);
    form(t, 120, -4, "#fbf1e0", "#9a8670", true);
    // khăn gấp + túi nhỏ trên bục
    box(t, 150, 46, 46, 10, ramp(WHITE)); box(t, 156, 36, 14, 10, ramp(PINK)); R(t, 159, 33, 8, 1, ramp(PINK).d); box(t, 176, 40, 14, 6, ramp(LAV));
    for (let i = 0; i < 14; i++) { P(t, 186 + Math.round(i * 0.5), 6 + i * 3, "#ffffff"); }
  }, { M: 2 });
  // đèn tường đồng
  for (const lx of [924, 998]) at(g, lx, 98, 10, 20, (t) => { const b = ramp("#d9a441"); box(t, 2, 0, 6, 20, b); R(t, 3, 3, 4, 13, "#fff1b8"); R(t, 3, 3, 2, 13, "#fffbe0"); }, { M: 2 });
  // cửa xoay kính: mái tròn bạc, ba cánh kính, tay nắm vàng
  const dx = TAILOR_DOOR;
  at(g, dx - 30, 86, 60, 74, (t) => {
    const m = ramp(SILVER);
    box(t, 0, 4, 60, 8, m); E(t, 30, 5, 30, 5, m.b); R(t, 2, 2, 56, 1, m.l);
    box(t, 2, 12, 56, 62, ramp("#c9d6ea"));
    for (const [ox, wd] of [[4, 16], [22, 16], [40, 16]]) glass(t, ox, 14, wd, 58, "#d8eefc");
    R(t, 21, 14, 1, 58, m.d); R(t, 39, 14, 1, 58, m.d);
    R(t, 26, 38, 2, 10, gd.b); R(t, 32, 38, 2, 10, gd.b);
    R(t, 0, 72, 60, 2, m.d);
  }, { M: 2 });
  topiary(g, 714, winter); topiary(g, 990, winter);
  R(g, 700, 158, 316, 2, st.dd);
}

// ---------- quầy cà phê dù sọc xanh–trắng, lọ siro tím, bảng menu, bảng đứng chữ A (1024–1126) ----------
function kiosk(g, season) {
  const winter = season === "winter";
  R(g, 1074, 50, 2, 70, ramp(SILVER).d);
  at(g, 1028, 26, 94, 30, (t) => {
    const bl = ramp("#9cc8f4"), wt = ramp(WHITE);
    for (let y = 0; y < 22; y++) { const hw = Math.round(6 + y * 2); for (let x = 47 - hw; x < 47 + hw; x++) { const k = Math.floor((x - 47 + 60) / 10) % 2; P(t, x, y, k ? bl.b : wt.b); } }
    for (let i = 0; i < 9; i++) E(t, 5 + i * 10.5, 23, 5.5, 4, i % 2 ? wt.b : bl.b);
    R(t, 45, -3, 4, 4, ramp(SILVER).b);
  }, { M: 3 });
  if (winter) R(g, 1046, 26, 58, 3, "#ffffff");
  // xe quầy kem, ly cà phê vẽ trên thân
  at(g, 1034, 112, 82, 48, (t) => {
    const c = ramp("#f6ecd8"), wd = ramp("#c99a6e");
    box(t, 0, 0, 82, 6, wd); box(t, 2, 6, 78, 42, c);
    R(t, 30, 20, 16, 12, "#fffaf2"); R(t, 30, 20, 16, 1, "#b08a6a"); R(t, 30, 31, 16, 1, "#b08a6a"); R(t, 30, 20, 1, 12, "#b08a6a"); R(t, 45, 20, 1, 12, "#b08a6a"); R(t, 46, 23, 3, 1, "#b08a6a"); R(t, 48, 23, 1, 5, "#b08a6a"); R(t, 46, 27, 3, 1, "#b08a6a"); R(t, 28, 33, 20, 1, "#b08a6a");
    R(t, 2, 44, 78, 4, c.d);
  }, { floor: [0, 82] });
  // lọ siro tím + máy pha + menu nhỏ trên quầy
  for (const [jx, c] of [[1040, "#c9b6ff"], [1050, "#b49ae8"]]) box(g, jx, 98, 8, 14, ramp(c));
  for (let i = 0; i < 3; i++) box(g, 1062 + i * 9, 104, 7, 8, ramp(i === 1 ? PINK : CREAM));
  at(g, 1094, 88, 22, 22, (t) => { box(t, 0, 0, 22, 18, ramp(IRON)); for (let i = 0; i < 3; i++) R(t, 3, 4 + i * 4, 10 + (i % 2) * 4, 1, CREAM); R(t, 9, 18, 4, 4, ramp(IRON).b); }, { M: 2 });
  // bảng đứng chữ A
  at(g, 1118, 136, 20, 26, (t) => { const wd = ramp("#c99a6e"); box(t, 0, 0, 20, 24, wd); R(t, 3, 3, 14, 17, "#3e4258"); for (let i = 0; i < 4; i++) R(t, 5, 6 + i * 4, 8 + (i % 2) * 2, 1, "#f6f0e0"); R(t, 1, 24, 3, 2, wd.d); R(t, 16, 24, 3, 2, wd.d); }, { floor: [0, 20] });
}

// ---------- sảnh Lumi Tower (1136–1306): khung đá, mái che, đèn trần ấm, cửa kính đôi tay nắm vàng, cây trong sảnh, tủ gửi đồ ----------
function lobby(g, season) {
  const winter = season === "winter", st = ramp(STONE), m = ramp(SILVER);
  box(g, 1132, 30, 180, 130, st);
  box(g, 1126, 26, 192, 8, ramp(WHITE)); if (winter) snowCap(g, 1126, 26, 192);
  pixText(g, "LUMI TOWER", Math.round(1222 - pixWidth("LUMI TOWER", 1)), 42, NAVY, 2);
  R(g, 1140, 58, 164, 2, st.d);
  // khung cửa sảnh: trần sáng có hai đèn
  at(g, 1146, 70, 100, 90, (t) => {
    box(t, 0, 0, 100, 90, ramp(WHITE)); R(t, 4, 4, 92, 14, "#fff6dc");
    for (const lx of [20, 64]) { R(t, lx, 8, 18, 3, "#ffe08a"); R(t, lx + 2, 11, 14, 1, "#fff1b8"); }
    // sảnh trong: tường kính nhạt + cây chậu
    glass(t, 4, 18, 92, 72, "#e2eefa");
    ball(t, 13, 64, 7, 9, ramp(HEDGE)); box(t, 8, 72, 10, 12, ramp(STONE));
    // cửa kính đôi (ô sáng 1155,89,84,70)
    R(t, 22, 18, 58, 72, "#9fb4d4");
    glass(t, 24, 20, 26, 70, "#d8eefc"); glass(t, 52, 20, 26, 70, "#d8eefc");
    R(t, 46, 46, 2, 12, "#e9c46a"); R(t, 54, 46, 2, 12, "#e9c46a");
  }, { M: 2 });
  // tủ gửi đồ: thân trắng xám, hai cột ngăn, màn hình xanh (góc trên trái LOCKER, rộng 50 cao 62)
  const [lx, ly] = LOCKER;
  at(g, lx, ly, 50, 62, (t) => {
    box(t, 0, 0, 50, 62, ramp("#e6e8f0"));
    for (let r = 0; r < 5; r++) inset(t, 3, 3 + r * 11, 20, 10, ramp("#f4f5fa"));
    for (let r = 0; r < 2; r++) inset(t, 26, 3 + r * 11, 21, 10, ramp("#f4f5fa"));
    box(t, 27, 26, 19, 14, ramp("#c8ccdc")); R(t, 30, 29, 13, 8, "#8fd0e8"); R(t, 31, 30, 4, 1, "#d8f4ff");
    for (let r = 0; r < 2; r++) inset(t, 26, 42 + r * 9, 21, 8, ramp("#f4f5fa"));
    for (let r = 0; r < 5; r++) R(t, 18, 7 + r * 11, 3, 1, m.dd);
  }, { M: 2, floor: [0, 50] });
  R(g, 1136, 158, 172, 2, st.dd);
}

// ---------- đài phun nước tròn hai tầng + tượng vòng ruy băng bạc hình số 8 (1316–1404) ----------
function fountain(g, season) {
  const winter = season === "winter", wa = ramp(winter ? "#dcecf6" : "#9fd4f2");
  at(g, 1316, 82, 90, 82, (t) => {
    const st = ramp("#e8e8f2"), sv = ramp("#c4c8da");
    // tượng ruy băng bạc: hai vòng chéo nhau
    for (let a = 0; a < 6.3; a += 0.05) {
      const x = Math.round(45 + Math.sin(a) * 11), y = Math.round(26 + Math.sin(a * 2) * 0 + Math.cos(a) * 24 * (a < 3.15 ? 1 : 1));
      const yy = Math.round(28 - Math.cos(a) * 22), xx = Math.round(45 + Math.sin(2 * a) * 12);
      R(t, xx - 2, yy - 2, 5, 4, a < 1.6 || (a > 3.1 && a < 4.7) ? sv.l : sv.b);
      void x; void y;
    }
    for (let a = 0; a < 6.3; a += 0.2) { const yy = Math.round(28 - Math.cos(a) * 22), xx = Math.round(45 + Math.sin(2 * a) * 12); P(t, xx - 1, yy - 1, sv.h); }
    box(t, 39, 48, 12, 10, st);
    // bồn trên
    E(t, 45, 60, 22, 5, st.b); E(t, 45, 59, 19, 3, wa.b);
    box(t, 23, 60, 44, 6, st);
    // bồn dưới
    E(t, 45, 70, 44, 6, st.l); E(t, 45, 69, 40, 4, wa.b); R(t, 10, 68, 70, 1, wa.h);
    box(t, 1, 70, 88, 12, st); R(t, 3, 74, 84, 1, st.d);
    if (!winter) for (const [x, h, d] of [[30, 16, -1], [60, 16, 1], [45, 10, 0]]) for (let k = 0; k < h; k++) { P(t, x + Math.round(d * k * 0.2), 58 - k, k % 3 ? wa.l : wa.h); }
  }, { floor: [0, 90] });
  if (winter) R(g, 1318, 150, 86, 2, "#ffffff");
}

// ---------- trạm xe buýt: mái xám đậm, kính, ghế kem, áp phích váy tím trên nền hồng (1412–1496) ----------
function busStop(g, season) {
  const winter = season === "winter";
  at(g, 1410, 66, 90, 96, (t) => {
    const rf = ramp("#7a7e98"), m = ramp(SILVER), ir = ramp(IRON);
    box(t, 0, 0, 90, 8, rf); R(t, 2, 8, 86, 2, rf.dd);
    box(t, 2, 10, 4, 86, ir); box(t, 84, 10, 4, 86, ir); box(t, 56, 10, 3, 86, ir);
    glass(t, 6, 12, 50, 62, "#e2f0fc"); R(t, 6, 40, 50, 1, m.d);
    // áp phích
    box(t, 60, 14, 24, 56, ramp("#ffd6e6")); R(t, 63, 17, 18, 50, "#ffe8f0");
    const dr = ramp("#b59af0"); E(t, 72, 24, 3, 3, dr.d); R(t, 71, 21, 2, 2, "#8f8fa0"); box(t, 68, 26, 8, 10, dr); for (let i = 0; i < 18; i++) R(t, 68 - Math.floor(i / 4), 36 + i, 8 + 2 * Math.floor(i / 4), 1, i % 4 ? dr.b : dr.l);
    // ghế
    box(t, 12, 70, 40, 6, ramp(OAK)); box(t, 12, 62, 40, 5, ramp(OAK)); box(t, 14, 76, 3, 18, ir); box(t, 47, 76, 3, 18, ir);
  }, { floor: [0, 90] });
  if (winter) R(g, 1410, 64, 90, 2, "#ffffff");
}

export function drawGlassNew(season = "spring") {
  const c = document.createElement("canvas"); c.width = GOW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  backdrop(g, season);
  pavement(g, winter);
  gate(g, season);
  mapSign(g);
  lantern(g, 286, winter);
  sparkle(g, season);
  planters(g, season);
  tailored(g, season);
  kiosk(g, season);
  lobby(g, season);
  fountain(g, season);
  busStop(g, season);
  return c;
}

// đèn ban đêm của bản mới: một đèn lồng ở x 286, quầng sáng quanh chao đèn (y ≈ 46), hai đèn tường The Tailored
export const NEW_LAMPS = [[286, 46, 90], [929, 108, 40], [1003, 108, 40]];
export function lampsNew(g, cam, vw, k) {
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [x, y, r] of NEW_LAMPS) {
    const lx = x - cam; if (lx < -r || lx > vw + r) continue;
    const gr = g.createRadialGradient(lx, y, 2, lx, y, r);
    gr.addColorStop(0, `rgba(255,236,180,${0.5 * k})`); gr.addColorStop(1, "rgba(255,236,180,0)");
    g.fillStyle = gr; g.fillRect(lx - r, y - r, r * 2, r * 2);
  }
  g.restore();
  g.fillStyle = `rgba(255,236,160,${k})`; const lx = 286 - cam; g.fillRect(lx - 5, 39, 10, 15);
}
