// Bản vẽ lại Maple Lane theo tờ tham khảo 3 (tham-khao/canh-2/3-maple-lane.jpg) và luật vẽ chung. Vẽ lại 06/12/2026.
// Bản cũ là drawLane trong song/pho-2.js (kèm drawHouseFront ở song/nha.js), vẫn giữ nguyên; Clair chọn ở Menu > Hình cảnh.
// Giữ đúng toạ độ bản cũ: nhà Maple House 60–288 (cửa sổ 74/216 y48 58×62, ô kính trên cửa 152,72,44,10),
// Lumi Home 318–662 (tủ kính 332,70,184,78; ô kính cửa 546/576 y70 22×46), Lumi Runway 700–1000
// (tủ kính 714,70,142,78; ô cửa 884/916 y70 24×52; áp phích 958,76,32,48; bóng đèn bảng x 770–928 bước 8, y 9 và 32),
// đèn đường 302/680/1016, biển PORT LUMI ở LW-36. Trời để trống (drawStreetSky vẽ phía sau).
import { R, P, E, box, inset, ball, ramp, glass, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { RH, B } from "./phong.js";
import { at, bloom, flowerBox, bushPot, awning, snowLumps, lampNew, treeNew, signpostNew, pavement, mannequinNew } from "./pho-moi.js";
import { HOUSE_PRICE } from "./nha.js";

const LW = 1120;

// tường ván gỗ ngang (siding): mỗi tấm sáng mép trên, tối mép dưới
function siding(t, w, h, base) {
  const r = ramp(base);
  R(t, 0, 0, w, h, r.b);
  for (let y = 26; y < h; y += 6) { R(t, 0, y, w, 1, r.l); R(t, 0, y + 5, w, 1, r.d); }
}
// cửa sổ khung trắng, song chữ thập
function frameWin(t, x, y, w, h, glassC = "#bfe3f5") {
  const fr = ramp("#fffaf2");
  box(t, x - 3, y - 3, w + 6, h + 6, fr);
  glass(t, x, y, w, h, glassC);
  R(t, x + (w >> 1) - 1, y, 3, h, fr.b); R(t, x + (w >> 1) + 1, y, 1, h, fr.d);
  R(t, x, y + (h >> 1) - 1, w, 3, fr.b); R(t, x, y + (h >> 1) + 1, w, 1, fr.d);
  R(t, x, y, w, 1, fr.dd);
}
// tấm ván đóng chéo (nhà rao bán)
function plank(t, cx, cy, len, tilt) {
  const r = ramp("#c4895d");
  for (let i = 0; i < len; i++) {
    const x = Math.round(cx - len / 2 + i), y = Math.round(cy + (i - len / 2) * tilt);
    R(t, x, y, 1, 8, r.b); P(t, x, y, r.l); P(t, x, y + 1, r.l); P(t, x, y + 7, r.d);
  }
  for (const k of [0.12, 0.88]) { const x = Math.round(cx - len / 2 + len * k), y = Math.round(cy + (len * k - len / 2) * tilt); R(t, x, y + 3, 2, 2, ramp("#7a4e30").b); }
}
// hàng rào gỗ trắng thấp
function picket(g, x, w, winter) {
  at(g, x, 138, w, 22, (t) => {
    const r = ramp("#fffaf2");
    box(t, 0, 9, w, 3, r); box(t, 0, 16, w, 3, r);
    for (let i = 1; i < w - 3; i += 7) { box(t, i, 3, 5, 19, r); R(t, i + 1, 1, 3, 2, r.b); P(t, i + 2, 0, r.b); if (winter) R(t, i, 1, 5, 2, "#ffffff"); }
  }, { floor: [0, w] });
}

// ---------- Maple House: rao bán / của Lina ----------
function houseFront(g, season, bought, price) {
  const winter = season === "winter";
  if (!bought) {
    at(g, 60, 0, 228, 160, (t) => {
      siding(t, 228, 160, "#cdbcef");
      const tr = ramp("#9c86d0"); box(t, -2, 17, 232, 8, tr); R(t, 0, 21, 228, 1, tr.d);
      // hai cửa sổ đóng ván
      for (const x of [14, 156]) {
        frameWin(t, x, 48, 58, 62, "#8a7aa8"); R(t, x, 48, 58, 62, "#7d6c9c"); R(t, x, 48, 58, 3, "#6a5a88");
        plank(t, x + 29, 60, 64, -0.12); plank(t, x + 29, 82, 64, 0.1); plank(t, x + 29, 100, 64, -0.08);
      }
      // cửa tím trong khung vòm trắng
      const fr = ramp("#fffaf2"), d = ramp("#9a80d0");
      E(t, 114, 72, 27, 14, fr.b); R(t, 87, 72, 54, 88, fr.b); R(t, 87, 72, 1, 88, fr.l);
      E(t, 114, 74, 23, 11, "#8a7aa8"); R(t, 91, 74, 46, 8, "#8a7aa8");
      box(t, 94, 84, 40, 76, d); inset(t, 98, 90, 14, 26, d); inset(t, 116, 90, 14, 26, d); inset(t, 98, 122, 14, 30, d); inset(t, 116, 122, 14, 30, d);
      box(t, 128, 118, 3, 5, ramp("#ffd86b"));
      plank(t, 114, 104, 50, 0.16);
      const st = ramp("#d9c3b4"); box(t, -2, 154, 232, 6, st);
      if (winter) { const s = ramp("#f4f8ff"); R(t, 0, 15, 228, 3, s.b); R(t, 0, 15, 228, 1, "#ffffff"); }
    });
    // bảng FOR SALE trên cọc, có giá và đồng xu
    const t1 = "FOR SALE", t2 = String(price), bw = Math.max(pixWidth(t1, 2), pixWidth(t2, 2) + 12) + 16;
    at(g, 174 - (bw >> 1), 94, bw, 66, (t) => {
      const wd = ramp("#a8704a"), c = ramp("#fff6ea"), y = ramp("#ffd86b");
      box(t, 12, 36, 4, 30, wd, { hi: false }); box(t, bw - 16, 36, 4, 30, wd, { hi: false });
      box(t, 0, 2, bw, 38, wd); box(t, 3, 5, bw - 6, 32, c);
      pixText(t, t1, (bw - pixWidth(t1, 2)) >> 1, 10, "#e0485e", 2);
      const cx = (bw - pixWidth(t2, 2) - 12) >> 1;
      ball(t, cx + 4, 28, 4.5, 4.5, y); R(t, cx + 3, 26, 2, 4, y.d);
      pixText(t, t2, cx + 12, 24, "#5a3a4a", 2);
      // mũi tên "chạm vào đây"
      const pk = ramp("#ff7aa0"); R(t, (bw >> 1) - 2, -8, 4, 6, pk.b); R(t, (bw >> 1) - 5, -3, 10, 2, pk.b); R(t, (bw >> 1) - 3, -1, 6, 1, pk.b);
    }, { floor: [8, bw - 8] });
    picket(g, 62, 24, winter); picket(g, 262, 26, winter);
    bushPot(g, 236, 106, 22, winter, true);
    return;
  }
  const flower = { spring: "#ff8fb8", summer: "#ffd36b", autumn: "#f0a030", winter: "#e0485e" }[season];
  at(g, 60, 0, 228, 160, (t) => {
    siding(t, 228, 160, "#ffc8d6");
    const tr = ramp("#fffaf2"); box(t, -2, 17, 232, 8, tr); R(t, 0, 21, 228, 1, tr.d);
    // hai cửa sổ khung trắng, kính xanh, hộp hoa dưới bậu
    for (const x of [14, 156]) {
      frameWin(t, x, 48, 58, 62);
      flowerBox(t, x + 2, 108, 54, flower, winter);
    }
    // cửa hồng trong vòm trắng, ô kính bán nguyệt, vòng hoa
    const fr = ramp("#fffaf2"), d = ramp("#ef7f9c");
    E(t, 114, 72, 27, 14, fr.b); R(t, 87, 72, 54, 88, fr.b); R(t, 87, 72, 1, 88, fr.l); R(t, 140, 72, 1, 88, fr.d);
    E(t, 114, 74, 23, 11, "#cfeaf5"); R(t, 91, 74, 46, 8, "#cfeaf5"); R(t, 114, 63, 1, 19, fr.b); R(t, 98, 70, 1, 12, fr.b); R(t, 130, 70, 1, 12, fr.b);
    box(t, 94, 84, 40, 76, d); inset(t, 98, 122, 14, 30, d); inset(t, 116, 122, 14, 30, d);
    box(t, 127, 116, 3, 6, ramp("#ffd86b"));
    const lf = ramp(winter ? "#2f7f62" : "#4fb37a");
    for (let a = 0; a < 16; a++) { const x = Math.round(114 + Math.cos(a / 16 * 6.283) * 9), y = Math.round(101 + Math.sin(a / 16 * 6.283) * 9); R(t, x - 1, y - 1, 3, 3, a % 2 ? lf.b : lf.d); }
    for (const a of [0, 1.6, 3.1, 4.7, 2.3, 5.5]) bloom(t, Math.round(113 + Math.cos(a) * 9) - 1, Math.round(100 + Math.sin(a) * 9) - 1, flower);
    // biển tên MAPLE HOUSE
    const nm = "MAPLE HOUSE", nw = pixWidth(nm, 1), c = ramp("#fff6ea");
    box(t, 114 - (nw >> 1) - 5, 38, nw + 10, 12, c); pixText(t, nm, 114 - (nw >> 1), 41, "#e0485e", 1);
    const st = ramp("#d9c3b4"); box(t, -2, 154, 232, 6, st);
    if (winter) { const s = ramp("#f4f8ff"); R(t, 0, 15, 228, 3, s.b); R(t, 0, 15, 228, 1, "#ffffff"); }
  });
  at(g, 140, 150, 68, 10, (t) => { const s = ramp("#efe4d8"); box(t, 4, 0, 60, 5, s); box(t, 0, 5, 68, 5, s); });
  // hộp thư đỏ ghi LINA
  at(g, 108, 122, 32, 38, (t) => {
    const wd = ramp("#a8704a"), m = ramp("#e05a6e");
    box(t, 13, 14, 4, 24, wd, { hi: false });
    box(t, 2, 2, 28, 14, m); E(t, 16, 3, 14, 3, m.b); R(t, 4, 2, 24, 1, m.l);
    pixText(t, "LINA", 5, 7, "#fff6ea", 1);
    box(t, 27, -4, 2, 9, ramp("#ffd86b")); box(t, 27, -4, 6, 3, ramp("#ffd86b"));
  }, { floor: [10, 22] });
  picket(g, 62, 24, winter); picket(g, 262, 26, winter);
}

// ---------- LUMI HOME (318–662): nhà khung gỗ, bảng xanh, mái hiên bạc hà, tủ kính góc phòng mẫu ----------
function lumiHome(g, winter) {
  at(g, 318, 0, 344, 160, (t) => {
    const w = ramp("#fff1dc"), bm = ramp("#a8704a");
    R(t, 0, 0, 344, 160, w.b);
    for (let x = 0; x < 344; x += 43) { R(t, x, 0, 6, 160, bm.b); R(t, x, 0, 1, 160, bm.l); R(t, x + 5, 0, 1, 160, bm.d); }
    box(t, -2, 0, 348, 6, bm);
    // xà chéo hai bên bảng hiệu (kiểu nhà khung gỗ)
    for (const [x0, dir] of [[8, 1], [336, -1]]) for (let i = 0; i < 34; i++) R(t, x0 + dir * i, 6 + i, 3, 1, i % 6 ? bm.b : bm.d);
    const st = ramp("#d9c3b4"); box(t, -2, 152, 348, 8, st);
  });
  // bảng hiệu xanh lá có ngôi nhà nhỏ
  at(g, 572 - 66, 4, 132, 34, (t) => {
    const s = ramp("#4fa77a"), c = ramp("#fff6ea");
    box(t, 0, 2, 132, 30, s); R(t, 3, 5, 126, 1, s.d); R(t, 3, 28, 126, 1, s.l);
    const tx = "LUMI HOME", tw = pixWidth(tx, 2); pixText(t, tx, 66 - (tw >> 1), 12, s.dd, 2); pixText(t, tx, 66 - (tw >> 1), 11, c.b, 2);
    for (let i = 0; i < 6; i++) R(t, 66 - i, -4 + i, i * 2 + 1, 1, c.b); R(t, 62, 2, 9, 5, c.b); R(t, 65, 4, 3, 3, s.b);
  }, { drop: true });
  awning(g, 320, 40, 340, 17, "#6fcca4", "#fff6ea", "#2b8a6a");
  if (winter) snowLumps(g, 320, 41, 340);
  // tủ kính: phòng mẫu với tường sọc hồng, tranh biển, đèn cây, sofa bạc hà có gối, cây, tủ nhỏ, bình hoa, thảm
  at(g, 328, 66, 192, 86, (t) => {
    const fr = ramp("#c98d5e");
    box(t, 0, 0, 192, 86, fr);
    R(t, 4, 4, 184, 78, "#ffe9ef"); for (let x = 8; x < 188; x += 10) R(t, x, 4, 4, 56, "#ffdbe5");
    const fl = ramp("#d9a77f"); R(t, 4, 60, 184, 22, fl.b); R(t, 4, 60, 184, 1, fl.d); for (let y = 66; y < 82; y += 5) R(t, 4, y, 184, 1, fl.l);
    // tranh biển khung vàng
    const gd = ramp("#e9b949"); box(t, 24, 14, 28, 22, gd); R(t, 27, 17, 22, 9, "#bfe8ff"); R(t, 27, 26, 22, 7, "#4fb7c3"); R(t, 38, 19, 2, 7, "#fff6ea"); R(t, 36, 23, 6, 2, "#ff8fab");
    // đèn cây
    const sh = ramp("#fff1c9"); box(t, 16, 36, 14, 11, sh); R(t, 22, 47, 2, 28, "#7a6a8a"); R(t, 18, 75, 10, 3, "#7a6a8a");
    // sofa bạc hà
    const so = ramp("#8fd8c0");
    box(t, 56, 44, 64, 18, so); box(t, 52, 52, 10, 20, so); box(t, 114, 52, 10, 20, so); box(t, 58, 60, 58, 10, so);
    R(t, 58, 70, 3, 5, "#8f5f3c"); R(t, 114, 70, 3, 5, "#8f5f3c");
    box(t, 64, 48, 13, 11, ramp("#ffd86b")); box(t, 98, 48, 13, 11, ramp("#ff9fb8"));
    // cây trong chậu trắng
    const lf = ramp("#4fb37a"); for (const [x, y] of [[134, 38], [142, 32], [130, 48], [146, 46], [138, 52]]) ball(t, x, y, 6, 5, lf);
    box(t, 132, 58, 14, 16, ramp("#fff6ee"));
    // tủ nhỏ trắng + bình hoa
    const ws = ramp("#fffaf4"); box(t, 156, 50, 24, 26, ws); inset(t, 159, 54, 18, 9, ramp("#ffd6e6")); inset(t, 159, 65, 18, 9, ramp("#ffd6e6"));
    box(t, 165, 40, 7, 10, ramp("#9fd0f0")); for (const [x, y] of [[162, 34], [168, 32], [171, 36]]) bloom(t, x, y, "#ff7aa0");
    E(t, 92, 79, 40, 3, "#ff9fb8");
    // vệt sáng kính
    for (let i = 0; i < 16; i++) { P(t, 8 + i, 34 - i * 2, "#ffffff"); P(t, 9 + i, 34 - i * 2, "rgba(255,255,255,.7)"); }
  }, { drop: true });
  // cửa đôi gỗ có ô kính vòm
  at(g, 538, 62, 68, 98, (t) => {
    const fr = ramp("#8f5f3c"), d = ramp("#b07a50");
    box(t, 0, 0, 68, 98, fr);
    box(t, 4, 4, 29, 94, d); box(t, 35, 4, 29, 94, d);
    E(t, 19, 16, 11, 8, "#cfeaf5"); E(t, 49, 16, 11, 8, "#cfeaf5");
    glass(t, 8, 16, 22, 40, "#cfeaf5"); glass(t, 38, 16, 22, 40, "#cfeaf5");
    inset(t, 8, 64, 22, 26, d); inset(t, 38, 64, 22, 26, d);
    box(t, 27, 58, 3, 10, ramp("#ffd86b")); box(t, 38, 58, 3, 10, ramp("#ffd86b"));
  });
  at(g, 532, 155, 80, 5, (t) => box(t, 0, 0, 80, 5, ramp("#efe0d0")));
  // ghế đẩu + chậu cây cạnh cửa
  at(g, 616, 138, 26, 22, (t) => { const y = ramp("#ffd86b"), w = ramp("#a8704a"); box(t, 0, 0, 26, 5, y); box(t, 3, 5, 3, 17, w, { hi: false }); box(t, 20, 5, 3, 17, w, { hi: false }); }, { floor: [2, 24] });
  bushPot(g, 640, 108, 20, winter, false);
}

// ---------- LUMI RUNWAY (700–1000): toà tím, mái vòm, bảng hiệu bóng đèn, tủ kính sân khấu, cửa đôi ngôi sao ----------
function runway(g, winter) {
  at(g, 700, 0, 300, 160, (t) => {
    const w = ramp("#e4d6ff"), pl = ramp("#b9a2f0");
    R(t, 0, 0, 300, 160, w.b);
    for (let x = 0; x < 300; x += 50) { box(t, x, 0, 8, 160, pl, { hi: false }); R(t, x + 1, 0, 1, 160, pl.l); }
    box(t, -2, 0, 304, 6, ramp("#7a5ab0"));
    const st = ramp("#b9a2f0"); box(t, -2, 152, 304, 8, st);
  });
  // bảng hiệu tím viền vàng, hàng bóng đèn trên dưới, sao hai bên
  at(g, 766, 6, 168, 32, (t) => {
    const p = ramp("#8a5ab8"), y = ramp("#e9b949");
    box(t, 0, 0, 168, 32, y); box(t, 3, 3, 162, 26, p);
    for (let x = 4; x <= 162; x += 8) { R(t, x, 3, 3, 3, "#fff1a8"); R(t, x, 26, 3, 3, "#fff1a8"); }
    const tx = "LUMI RUNWAY", tw = pixWidth(tx, 2); pixText(t, tx, 84 - (tw >> 1), 12, p.dd, 2); pixText(t, tx, 84 - (tw >> 1), 11, "#fff6ea", 2);
  }, { drop: true });
  for (const x of [756, 938]) at(g, x - 5, 11, 11, 11, (t) => { const y = ramp("#ffd86b"); R(t, 4, 0, 3, 11, y.b); R(t, 0, 4, 11, 3, y.b); R(t, 2, 2, 7, 7, y.b); R(t, 3, 3, 3, 3, y.h); });
  awning(g, 702, 42, 296, 15, "#b9a2f0", "#fff6ea", "#6a4a9a");
  if (winter) snowLumps(g, 702, 43, 296);
  // tủ kính: rèm nhung đỏ, sàn hồng, đèn rọi, ma-nơ-canh váy hồng
  at(g, 710, 66, 150, 86, (t) => {
    const fr = ramp("#fff6ee"); box(t, 0, 0, 150, 86, fr);
    R(t, 4, 4, 142, 78, "#3a2a50"); R(t, 4, 4, 142, 78, "#433060");
    const cu = ramp("#d8486a");
    for (let i = 0; i < 24; i++) { const h = 70 - Math.round(Math.sin(i / 23 * Math.PI) * 10), c = i % 4 === 0 ? cu.d : i % 4 === 2 ? cu.l : cu.b; R(t, 4 + i, 4, 1, h, c); R(t, 145 - i, 4, 1, h, c); }
    box(t, 4, 4, 142, 6, cu); for (let x = 6; x < 146; x += 7) E(t, x + 3, 10, 3, 2, cu.d);
    box(t, 22, 25 + 46, 8, 4, ramp("#e9b949")); box(t, 120, 71, 8, 4, ramp("#e9b949"));
    const fl = ramp("#ffc2d1"); box(t, 30, 70, 90, 12, fl);
    t.fillStyle = "rgba(255,246,200,.30)"; t.beginPath(); t.moveTo(70, 12); t.lineTo(80, 12); t.lineTo(104, 72); t.lineTo(46, 72); t.fill();
    box(t, 71, 10, 8, 4, ramp("#fff1a8"));
    t.translate(0, -70); mannequinNew(t, 75, "#ff9fb8"); t.translate(0, 70);
    for (let i = 0; i < 6; i++) { const x = 36 + ((i * 41) % 80), y = 18 + ((i * 23) % 30); R(t, x, y, 1, 3, "#fff1a8"); R(t, x - 1, y + 1, 3, 1, "#fff1a8"); }
    for (let i = 0; i < 12; i++) P(t, 130 - i, 20 + i * 3, "rgba(255,255,255,.35)");
  }, { drop: true });
  // cửa đôi vàng có ô kính, ngôi sao
  at(g, 876, 62, 72, 98, (t) => {
    const fr = ramp("#c99a3a"), d = ramp("#f0c860");
    box(t, 0, 0, 72, 98, fr); box(t, 4, 4, 31, 94, d); box(t, 37, 4, 31, 94, d);
    glass(t, 8, 8, 24, 52, "#fff1c9"); glass(t, 40, 8, 24, 52, "#fff1c9");
    for (const cx of [20, 52]) { const s = ramp("#e9b949"); R(t, cx - 1, 68, 3, 11, s.d); R(t, cx - 5, 72, 11, 3, s.d); R(t, cx - 3, 70, 7, 7, s.d); R(t, cx - 1, 72, 2, 2, s.h); }
    box(t, 29, 62, 3, 12, ramp("#fff6ea")); box(t, 40, 62, 3, 12, ramp("#fff6ea"));
  });
  // thảm đỏ + cột dây nhung vàng
  at(g, 880, 156, 64, 20, (t) => { const r = ramp("#d8404e"); R(t, 4, 0, 56, 4, r.d); box(t, 0, 4, 64, 16, r); }, {});
  for (const x of [868, 952]) at(g, x - 4, 147, 9, 28, (t) => { const y = ramp("#e9b949"); box(t, 3, 2, 3, 22, y, { hi: false }); ball(t, 4, 2, 3, 2.5, y); box(t, 0, 24, 9, 4, y); }, { floor: [0, 8] });
  g.strokeStyle = ramp("#b0203e").b; g.lineWidth = 2; for (const [a, b] of [[868, 876], [944, 952]]) { g.beginPath(); g.moveTo(a, 152); g.quadraticCurveTo((a + b) / 2, 160, b, 152); g.stroke(); }
  // áp phích VS trên giá vẽ
  at(g, 954, 72, 40, 88, (t) => {
    const wd = ramp("#a8704a"), c = ramp("#fff6ea"), p = ramp("#ff8fab");
    for (let i = 0; i < 36; i++) { P(t, 8 - Math.round(i * 0.16), 50 + i, wd.b); P(t, 32 + Math.round(i * 0.16), 50 + i, wd.d); }
    box(t, 2, 2, 36, 52, wd); box(t, 4, 4, 32, 48, c); R(t, 4, 4, 32, 12, p.b);
    pixText(t, "VS", 13, 7, "#fff6ea", 1);
    for (const [x, col] of [[8, "#c9b6ff"], [24, "#ffd86b"]]) { E(t, x + 4, 22, 3, 3, "#ffe1cf"); R(t, x + 1, 18, 7, 3, "#7a4a38"); const r = ramp(col); for (let y = 26; y < 44; y++) { const hw = 2 + Math.round((y - 26) / 5); R(t, x + 4 - hw, y, hw * 2, 1, r.b); } }
    heart(t, 18, 28, 2, "#e0485e");
  }, { floor: [6, 34] });
}

export function drawLaneNew(season = "spring", bought = false, price = HOUSE_PRICE) {
  const c = document.createElement("canvas"); c.width = LW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  pavement(g, LW, winter);
  // góc cây đầu phố: bãi cỏ, bồn đá trắng, cây to
  at(g, 0, 118, 58, 42, (t) => { const gr = ramp(winter ? "#e6eef8" : "#7cc46a"); R(t, 0, 0, 58, 42, gr.b); R(t, 0, 0, 58, 2, gr.l); for (let x = 3; x < 56; x += 7) P(t, x, 4 + (x % 3), gr.h); }, { outline: false });
  treeNew(g, 24, 22, season, 0.92);
  houseFront(g, season, bought, price);
  lampNew(g, 302);
  lumiHome(g, winter);
  lampNew(g, 680);
  runway(g, winter);
  lampNew(g, 1016);
  signpostNew(g, LW - 36, "PORT LUMI", 1);
  const ly = { spring: "#ffb3cf", autumn: "#f0a030" }[season];
  if (ly) for (let i = 0; i < 20; i++) { const x = (i * 197) % LW, y = 164 + (i * 37) % 22; R(g, x, y, 2, 1, ly); P(g, x + 1, y + 1, ramp(ly).d); }
  return c;
}
