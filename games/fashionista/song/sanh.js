// Sảnh Lumi Runway (phiên 3.3a, Clair dặn 06/12: toà nào vào được cũng có sảnh).
// Vẽ lại theo tờ tham khảo 11 (tham-khao/canh/11-sanh-runway.png) và thiet-ke/luat-ve-chung.md.
// Trái sang phải: cửa EXIT ra phố · quầy lễ tân LUMI RUNWAY (chuông, bình hoa) với bảng áp phích 5 đối thủ phía trên
// (chữ VS + vương miện) · đèn chùm · tủ cúp (mỗi đối thủ đã thắng một cúp) · bảng STREET STARS 4 áp phích đối thủ khu (3.4b, thay cờ hồng) với sofa nhung bên dưới · cửa sân khấu STAGE
// có rèm, bóng đèn quanh khung, thảm đỏ và dây nhung.
// Chạm: áp phích = xem đối thủ đó · cửa STAGE = vào thi (bảng chọn đối thủ) · tủ cúp, quầy, sofa = Lina nói một câu · EXIT = ra phố.
import { R, P, E, box, inset, ball, ramp, put, glass, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { RH, B } from "./phong.js";

// Phiên 3.4b: thêm bảng áp phích thứ hai (đối thủ khu, 4 khung) giữa tủ cúp và cửa STAGE, thay chỗ cờ hồng;
// sofa dời vào giữa dưới bảng, chậu cây + đèn tường + cửa STAGE dời phải SH điểm ảnh, sảnh rộng thêm SH.
const SH = 104;
export const RUNW = 760 + SH;
export const RUN_WALK = [24, RUNW - 24];
export const RUN_IN = 40;                       // đứng cạnh cửa EXIT khi mới vào
export const RUN_SPOTS = {
  rexit:   { x0: 8,   x1: 62,  y0: B - 124, go: RUN_IN },
  desk:    { x0: 88,  x1: 212, y0: B - 62,  go: 150 },
  cabinet: { x0: 396, x1: 466, y0: B - 140, go: 432 },
  sofa:    { x0: 527, x1: 631, y0: B - 52,  go: 579 },
  stage:   { x0: 600 + SH, x1: 732 + SH, y0: B - 172, go: 664 + SH },
  board:   { x0: 100, x1: 364, y0: 8, y1: 118, go: 232 },
};
// áp phích: 5 khung đối thủ chính (số 0–4), mỗi khung 40×50, cách 8; bảng thứ hai 4 khung đối thủ khu (số 5–8)
const PX = 116, PY = 44, PW = 40, PH = 50, PG = 8, PX2 = 488, MAIN_N = 5, ZONE_N = 4;
export const POSTERS = MAIN_N + ZONE_N;
export const posterX = (i) => i < MAIN_N ? PX + i * (PW + PG) : PX2 + (i - MAIN_N) * (PW + PG);
export function posterAt(wx, y) {
  if (y < PY - 2 || y > PY + PH + 14) return -1;
  for (let i = 0; i < POSTERS; i++) if (wx >= posterX(i) - 2 && wx <= posterX(i) + PW + 2) return i;
  return -1;
}
export const posterGo = (i) => posterX(i) + (PW >> 1);

function at(g, x, y, w, h, fn, o) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }
const GOLD = "#ffd86b", PINK = "#ff8fab", CREAM = "#fff6ea";

// vương miện vàng nhỏ (w lẻ), đá hồng ở giữa
function crown(t, x, y, w) {
  const go = ramp(GOLD), h = Math.round(w * 0.6), m = (w - 1) >> 1;
  // ba răng nhọn (trái, giữa, phải) mọc lên từ dải đế
  for (let i = 0; i < w; i++) {
    const d = Math.min(i, Math.abs(i - m), w - 1 - i), top = y + 1 + Math.min(h - 4, d * 2);
    R(t, x + i, top, 1, y + h - top, i < m ? go.l : go.b);
  }
  for (const px of [x, x + m, x + w - 1]) P(t, px, y, go.h);
  R(t, x, y + h - 3, w, 3, go.b); R(t, x, y + h - 1, w, 1, go.d);
  const gm = ramp("#ff5f8f"); P(t, x + m, y + h - 2, gm.b); P(t, x + 2, y + h - 2, gm.l); P(t, x + w - 3, y + h - 2, gm.l);
}
// cúp vàng cao h (cao ~ 1,2 rộng)
function cup(t, x, y, w, col = GOLD) {
  const go = ramp(col), h = Math.round(w * 1.25), c = x + (w >> 1);
  E(t, c, y + 3, w / 2, 3, go.d);
  for (let j = 0; j < Math.round(h * 0.45); j++) { const ww = Math.round(w * (1 - j / (h * 0.9))); R(t, c - (ww >> 1), y + 2 + j, ww, 1, j < 2 ? go.l : go.b); }
  R(t, c - (w >> 1) + 1, y + 3, 1, Math.round(h * 0.3), go.h);
  // quai
  R(t, x - 2, y + 3, 2, 1, go.b); R(t, x - 3, y + 4, 1, 3, go.b); R(t, x - 2, y + 7, 2, 1, go.d);
  R(t, x + w, y + 3, 2, 1, go.b); R(t, x + w + 2, y + 4, 1, 3, go.d); R(t, x + w, y + 7, 2, 1, go.d);
  // chân + đế
  R(t, c - 1, y + Math.round(h * 0.5), 2, Math.round(h * 0.2), go.d);
  R(t, c - (w >> 2) - 1, y + Math.round(h * 0.7), (w >> 1) + 2, 2, go.b);
  const ba = ramp("#8f5f3c"); box(t, c - (w >> 1) + 1, y + Math.round(h * 0.7) + 2, w - 2, Math.max(3, h - Math.round(h * 0.7) - 2), ba);
  P(t, c - 1, y + h - 2, GOLD); P(t, c, y + h - 2, GOLD);
}
// chậu cây lá to
function plantPot(g, x, h = 40) {
  at(g, x - 12, B - h, 24, h, (t) => {
    const lf = ramp("#5cbf7a");
    for (const [dx, dy, rx, ry] of [[-6, 8, 5, 9], [6, 6, 5, 10], [0, 3, 4, 9], [-9, 15, 5, 5], [9, 14, 5, 5]]) { E(t, 12 + dx, dy + 6, rx, ry, lf.b); E(t, 11 + dx, dy + 4, rx - 2, ry - 3, lf.l); }
    for (const [dx, dy] of [[-6, 6], [6, 4], [0, 1]]) R(t, 12 + dx, dy + 6, 1, 8, lf.d);
    const p = ramp(CREAM); box(t, 4, h - 16, 16, 16, p); R(t, 3, h - 17, 18, 3, p.l); R(t, 3, h - 14, 18, 1, p.d);
  }, { floor: [3, 20] });
}
// đèn tường: giá vàng, chụp kem
function wallLamp(g, x, y) {
  at(g, x - 8, y, 16, 24, (t) => {
    const go = ramp(GOLD), sh = ramp("#fff0d8");
    R(t, 7, 12, 2, 12, go.b); R(t, 4, 20, 8, 3, go.b); R(t, 4, 22, 8, 1, go.d);
    for (let j = 0; j < 11; j++) R(t, 4 - (j >> 2), j, 8 + (j >> 2) * 2, 1, j < 2 ? sh.h : sh.b);
    R(t, 2, 10, 12, 1, sh.d); R(t, 4, 2, 1, 6, sh.h);
  }, { drop: true });
}

// ---------- tường, sàn, trần ----------
function room(g) {
  const wall = ramp("#ecd3f0");
  R(g, 0, 0, RUNW, 162, wall.b);
  // sọc tường rất nhạt
  for (let x = 6; x < RUNW; x += 12) R(g, x, 14, 1, 106, wall.l);
  // trần: phào tím mận, chỉ vàng
  const cr = ramp("#b88bc8"), go = ramp(GOLD);
  R(g, 0, 0, RUNW, 10, cr.b); R(g, 0, 0, RUNW, 2, cr.d); R(g, 0, 8, RUNW, 2, cr.l);
  R(g, 0, 10, RUNW, 2, go.b); R(g, 0, 12, RUNW, 1, go.d);
  // trụ vàng mảnh trên tường
  for (const x of [72, 392, 470, 590 + SH]) { R(g, x, 13, 3, 107, go.b); R(g, x, 13, 1, 107, go.l); R(g, x + 2, 13, 1, 107, go.d); R(g, x - 1, 13, 5, 3, go.b); R(g, x - 1, 117, 5, 3, go.d); }
  // ốp chân tường tím mận có ô, nẹp vàng trên
  const wn = ramp("#a682b6");
  R(g, 0, 120, RUNW, 42, wn.b); R(g, 0, 120, RUNW, 2, go.b); R(g, 0, 122, RUNW, 1, go.d);
  for (let x = 6; x < RUNW; x += 46) { inset(g, x, 128, 38, 26, wn); R(g, x + 2, 130, 34, 1, wn.l); }
  R(g, 0, 158, RUNW, 4, wn.dd);
  // sàn caro hồng kem
  R(g, 0, 162, RUNW, 2, "#c9a0cf");
  const a = ramp("#ffd0dd"), b = ramp("#fff2f5");
  for (let y = 164, k = 0; y < RH; y += 9, k++) for (let x = -(k * 3) % 18, i = 0; x < RUNW; x += 18, i++) {
    const r = (i + k) % 2 ? a : b; R(g, x, y, 18, 9, r.b); R(g, x, y, 18, 1, r.l); R(g, x, y + 8, 18, 1, r.d);
  }
}

// ---------- cửa EXIT ----------
function exitDoor(g) {
  at(g, 14, B - 120, 44, 120, (t) => {
    const fr = ramp("#c9b6ff"), dr = ramp("#ddd0ff"), gl = "#e8f2ff";
    R(t, 0, 18, 44, 102, fr.b); E(t, 22, 20, 22, 20, fr.b);
    R(t, 0, 18, 2, 102, fr.l); R(t, 42, 18, 2, 102, fr.d);
    R(t, 5, 22, 34, 98, dr.b); E(t, 22, 23, 17, 16, dr.b);
    R(t, 21, 24, 2, 96, dr.dd);   // khe hai cánh
    for (const x0 of [8, 25]) { glass(t, x0, 30, 11, 36, gl); inset(t, x0, 72, 11, 40, dr); }
    R(t, 5, 22, 1, 98, dr.l);
    const go = ramp(GOLD); R(t, 17, 64, 2, 7, go.b); R(t, 25, 64, 2, 7, go.b); P(t, 17, 64, go.h);
    // biển EXIT trên vòm
    box(t, 9, 6, 26, 11, ramp(CREAM)); pixText(t, "EXIT", 14, 9, "#e0708f", 1);
  });
  R(g, 10, B - 2, 52, 3, "#b49ad6");   // thảm chùi chân
}

// ---------- quầy lễ tân ----------
function desk(g) {
  at(g, 92, B - 58, 116, 58, (t) => {
    const cr = ramp(CREAM), go = ramp(GOLD);
    // bình hoa + chuông trên mặt quầy
    const vs = ramp("#fff0f4"); box(t, 12, 2, 10, 12, vs); R(t, 13, 0, 8, 2, vs.l);
    const lf = ramp("#5cbf7a"); for (const [dx, dy] of [[-4, -4], [10, -3], [2, -8], [8, -9]]) E(t, 12 + dx, dy + 2, 4, 3, lf.b);
    for (const [dx, dy, c] of [[0, -10, "#ff8fab"], [8, -12, "#ffc2d1"], [14, -6, "#ff8fab"], [4, -5, "#fff6ea"], [-2, -4, "#ffc2d1"]]) ball(t, 10 + dx, dy + 2, 3, 3, ramp(c));
    E(t, 92, 9, 8, 7, go.b); E(t, 91, 8, 6, 5, go.l); P(t, 88, 5, go.h); R(t, 91, 0, 3, 3, go.d); R(t, 83, 9, 18, 3, go.d); R(t, 84, 9, 16, 1, go.b);
    // mặt quầy
    R(t, 0, 14, 116, 6, cr.l); R(t, 2, 14, 112, 1, cr.h); R(t, 0, 19, 116, 2, go.b); R(t, 0, 20, 116, 1, go.d);
    // thân cong: hai đầu tròn
    R(t, 4, 21, 108, 37, cr.b); E(t, 5, 39, 5, 18, cr.d); E(t, 111, 39, 5, 18, cr.d);
    R(t, 8, 22, 1, 34, cr.h); R(t, 104, 22, 3, 34, cr.d);
    R(t, 2, 52, 112, 4, go.b); R(t, 2, 52, 112, 1, go.l); R(t, 2, 55, 112, 1, go.d);
    R(t, 4, 56, 108, 2, cr.dd);
    // chữ LUMI / RUNWAY hồng, hai ngôi sao lấp lánh
    const tw1 = pixWidth("LUMI", 2), tw2 = pixWidth("RUNWAY", 2);
    pixText(t, "LUMI", 58 - (tw1 >> 1), 25, "#e0708f", 2);
    pixText(t, "RUNWAY", 58 - (tw2 >> 1), 38, "#e0708f", 2);
    for (const sx of [14, 100]) { R(t, sx - 3, 38, 7, 1, "#ff8fab"); R(t, sx, 35, 1, 7, "#ff8fab"); P(t, sx, 38, "#fff6ea"); }
  }, { floor: [2, 114] });
}

// ---------- bảng áp phích đối thủ ----------
// posters[i] = { img: canvas 72×144 (hình đối thủ) | null (chưa mở), won: bool, name, need: chữ trên bảng tên khi chưa mở ("LV 2") }
// first = số khung đầu (0 bảng chính, 5 bảng đối thủ khu), n = số khung, head: "vs" (chữ VS + vương miện) | "zone" (bảng STREET STARS)
function board(g, posters, first = 0, n = MAIN_N, head = "vs") {
  const X0 = posterX(first), BX = X0 - 10, BY = PY - 10, BW = n * PW + (n - 1) * PG + 20, BH = PH + 32;
  at(g, BX, BY, BW, BH, (t) => {
    const bd = ramp(CREAM), go = ramp(GOLD);
    box(t, 0, 0, BW, BH, go); box(t, 3, 3, BW - 6, BH - 6, bd);
    for (const [x, y] of [[5, 5], [BW - 8, 5], [5, BH - 8], [BW - 8, BH - 8]]) { R(t, x, y, 3, 3, go.b); P(t, x, y, go.h); }
    for (let i = 0; i < n; i++) {
      const x = posterX(first + i) - BX, y = PY - BY, p = posters[i] || {};
      box(t, x, y, PW, PH, go);
      const inner = ramp(p.img ? "#ffd6e2" : "#cdbdf0");
      R(t, x + 3, y + 3, PW - 6, PH - 6, inner.b);
      if (p.img) {
        for (let k = 0; k < 4; k++) P(t, x + 6 + k * 10, y + 6 + (k % 2) * 4, inner.h);
        t.drawImage(p.img, 36 - ((PW - 6) >> 1), 6, PW - 6, PH - 6, x + 3, y + 3, PW - 6, PH - 6);
      } else {   // chưa mở: bóng người tím
        const s = ramp("#a896d8");
        E(t, x + PW / 2, y + 20, 8, 9, s.b); E(t, x + PW / 2, y + PH - 3, 13, 13, s.b);
        R(t, x + 3, y + PH - 3, PW - 6, 3, s.b); E(t, x + PW / 2 - 3, y + 17, 3, 3, s.l);
      }
      R(t, x + 3, y + 3, PW - 6, 1, inner.dd); R(t, x + 3, y + 3, 1, PH - 6, inner.d);
      // bảng tên vàng
      const longName = p.img && p.name && pixWidth(p.name.toUpperCase(), 1) > PW - 10;   // tên dài (MARGARET): bảng tên rộng ra
      box(t, x + (longName ? 1 : 4), y + PH + 4, PW - (longName ? 2 : 8), 9, go);
      if (p.img && p.name) { const nm = p.name.toUpperCase(), w = pixWidth(nm, 1); pixText(t, nm, x + (PW >> 1) - (w >> 1), y + PH + 6, "#5a3a4a", 1); }
      else if (p.need) { const w = pixWidth(p.need, 1); pixText(t, p.need, x + (PW >> 1) - (w >> 1), y + PH + 6, "#8a6a9a", 1); }
      else for (let k = 0; k < 3; k++) R(t, x + PW / 2 - 5 + k * 4, y + PH + 8, 2, 1, go.dd);
      if (p.won) heart(t, x + PW - 12, y + 5, 3, "#ff5f8f", "#ffd6e2");
    }
  }, { drop: true });
  const cx = X0 + ((n * PW + (n - 1) * PG) >> 1);
  if (head === "zone") {   // bảng tên STREET STARS: kem viền vàng, chữ hồng, hai ngôi sao vàng hai bên
    const tx = "STREET STARS", tw = pixWidth(tx, 1), w = tw + 26;
    at(g, cx - (w >> 1), PY - 25, w, 15, (t) => {
      const pk = ramp(PINK), go = ramp(GOLD);
      box(t, 0, 0, w, 15, go); R(t, 2, 2, w - 4, 11, "#ffe6ec"); R(t, 2, 2, w - 4, 1, "#fff6ea");
      pixText(t, tx, (w >> 1) - (tw >> 1), 5, "#c94f72", 1);
      for (const sx of [6, w - 7]) { R(t, sx - 2, 7, 5, 1, go.b); R(t, sx, 5, 1, 5, go.b); P(t, sx, 7, go.h); }
      P(t, 1, 1, pk.l);
    }, { drop: true });
    return;
  }
  // chữ VS hồng + vương miện, hai ngôi sao
  at(g, cx - 19, PY - 33, 38, 24, (t) => {
    const pk = ramp(PINK); crown(t, 12, 0, 15);
    box(t, 0, 9, 38, 15, pk); R(t, 2, 11, 34, 1, pk.l);
    const w = pixWidth("VS", 2); pixText(t, "VS", 19 - (w >> 1), 12, CREAM, 2);
  }, { drop: true });
  for (const sx of [cx - 36, cx + 36]) { R(g, sx - 3, PY - 18, 7, 1, "#ff8fab"); R(g, sx, PY - 21, 1, 7, "#ff8fab"); P(g, sx, PY - 18, "#fff6ea"); }
}

// ---------- đèn chùm ----------
function chandelier(g, cx) {
  const ch = ramp(GOLD); for (let y = 13; y < 26; y += 2) { R(g, cx - 1, y, 2, 1, ch.d); P(g, cx, y + 1, ch.b); }
  at(g, cx - 26, 26, 52, 30, (t) => {
    const go = ramp(GOLD), cd = ramp(CREAM), cy = ramp("#e8f2ff");
    R(t, 25, 0, 2, 8, go.d);
    E(t, 26, 12, 22, 4, go.b); E(t, 26, 11, 20, 2, go.l); R(t, 6, 13, 40, 1, go.d);
    for (let i = 0; i < 7; i++) {
      const x = 5 + i * 7;
      box(t, x, 3 + (i % 2), 3, 7, cd, { hi: false }); P(t, x + 1, 1 + (i % 2), "#ffd86b"); P(t, x + 1, (i % 2), "#ffb347");
      for (let j = 0; j < 3 + (i % 3); j++) P(t, x + 1, 16 + j * 2, j % 2 ? cy.l : cy.b);
      P(t, x + 1, 17 + (3 + (i % 3)) * 2, cy.h);
    }
    E(t, 26, 22, 4, 5, go.b); P(t, 25, 20, go.h); R(t, 25, 27, 2, 3, go.d);
  });
}

// ---------- tủ cúp: 5 chỗ, mỗi đối thủ đã thắng một cúp (đối thủ cuối là vương miện) ----------
function cabinet(g, wins) {
  at(g, 398, B - 132, 64, 132, (t) => {
    const fr = ramp(CREAM), go = ramp(GOLD);
    crown(t, 24, 0, 17);
    box(t, 0, 10, 64, 122, fr);
    R(t, 2, 12, 60, 2, go.b);
    glass(t, 5, 16, 54, 84, "#e4dcff");
    const shelf = (y) => { R(t, 5, y, 54, 2, fr.b); R(t, 5, y + 2, 54, 1, fr.d); };
    shelf(44); shelf(72); shelf(98);
    R(t, 31, 16, 2, 84, fr.d);   // khung giữa hai cánh kính
    const slots = [[10, 30], [38, 30], [10, 58], [38, 58], [22, 86]];
    slots.forEach(([x, by], i) => {
      if (!wins[i]) { R(t, x + 3, by - 2, 10, 2, "#cfc4ee"); return; }   // chỗ trống: đế mờ
      if (i === 4) { crown(t, x + 3, by - 12, 15); const st = ramp("#8f5f3c"); box(t, x + 3, by - 3, 15, 3, st); }
      else cup(t, x + 2, by - 15, 10);
    });
    // ngăn kéo dưới có ngôi sao vàng
    inset(t, 5, 104, 54, 22, fr); R(t, 31, 110, 1, 9, go.b); R(t, 27, 114, 9, 1, go.b); P(t, 31, 114, go.h);
    R(t, 4, 128, 56, 4, go.d);
  }, { floor: [2, 62] });
}

// ---------- sofa nhung hồng ----------
function sofa(g) {
  at(g, 531, B - 48, 98, 48, (t) => {
    const pk = ramp(PINK), lt = ramp("#ffc2d1"), wd = ramp("#8f5f3c");
    // lưng sofa: ba vòm tròn
    for (const cx of [26, 49, 72]) E(t, cx, 12, 16, 12, pk.b);
    R(t, 10, 12, 78, 18, pk.b);
    for (const cx of [26, 49, 72]) { E(t, cx - 2, 9, 10, 6, pk.l); P(t, cx - 6, 5, pk.h); }
    R(t, 37, 4, 1, 22, pk.d); R(t, 60, 4, 1, 22, pk.d);
    // nệm ngồi
    box(t, 12, 28, 37, 10, lt); box(t, 49, 28, 37, 10, lt);
    // tay vịn tròn
    for (const cx of [9, 89]) { E(t, cx, 24, 9, 8, pk.b); R(t, cx - 9, 24, 18, 16, pk.b); E(t, cx - 2, 21, 5, 4, pk.l); }
    R(t, 0, 36, 98, 6, pk.d); R(t, 0, 40, 98, 2, pk.dd);
    // gối tròn có xoắn
    for (const cx of [30, 68]) { ball(t, cx, 20, 8, 8, lt); E(t, cx, 20, 4, 4, lt.d); E(t, cx, 20, 2, 2, lt.l); P(t, cx, 20, pk.b); }
    // chân gỗ
    for (const x of [6, 88]) { R(t, x, 42, 4, 6, wd.b); R(t, x + 3, 42, 1, 6, wd.d); }
  }, { floor: [2, 96] });
}

// ---------- cửa sân khấu STAGE: khung bóng đèn, rèm buộc, thảm đỏ, dây nhung ----------
const DX0 = 616 + SH, DW = 96, DTOP = B - 152;
export const BULBS = (() => {
  const out = [];
  for (let y = DTOP + 30; y < B - 6; y += 11) { out.push([DX0 + 5, y]); out.push([DX0 + DW - 5, y]); }
  for (let x = DX0 + 16; x < DX0 + DW - 10; x += 12) out.push([x, DTOP + 22]);
  return out;
})();
function stageDoor(g) {
  // thảm đỏ trên sàn: từ cửa loe ra phía trước
  const cp = ramp("#e0485e"), go = ramp(GOLD);
  for (let y = 162; y < RH; y++) {
    const k = (y - 162) / (RH - 162), x0 = Math.round(DX0 + 14 - k * 22), x1 = Math.round(DX0 + DW - 14 + k * 10);
    R(g, x0, y, x1 - x0, 1, cp.b); P(g, x0, y, go.b); P(g, x0 + 1, y, go.d); P(g, x1 - 1, y, go.b); P(g, x1 - 2, y, go.d);
    if (y % 6 === 0) R(g, x0 + 3, y, x1 - x0 - 6, 1, cp.d);
  }
  at(g, DX0, DTOP, DW, B - DTOP, (t) => {
    const fr = ramp(GOLD), dk = ramp("#4a2f5a"), cu = ramp(PINK), H = B - DTOP;
    // khung vàng
    box(t, 0, 18, DW, H - 18, fr);
    R(t, 10, 30, DW - 20, H - 30, dk.b);
    // trong sân khấu tối: vệt đèn rọi + thảm đỏ chạy vào
    for (let j = 0; j < 40; j++) R(t, DW / 2 - 4 - (j >> 2), 30 + j, 8 + (j >> 2) * 2, 1, dk.l);
    R(t, 10, 30, DW - 20, 2, dk.dd);
    for (let j = 0; j < 30; j++) { const w = 20 + j; R(t, DW / 2 - (w >> 1), H - 30 + j, w, 1, cp.d); }
    // rèm hai bên buộc nơ vàng
    for (const side of [0, 1]) {
      for (let y = 30; y < H; y++) {
        const tie = H * 0.45, wv = y < tie ? 14 + Math.round((y - 30) / (tie - 30) * -6) : 8 + Math.round((y - tie) / (H - tie) * 12);
        const x = side ? DW - 10 - wv : 10;
        R(t, x, y, wv, 1, cu.b);
        for (let s = 3; s < wv; s += 5) P(t, side ? x + wv - 1 - s : x + s, y, cu.d);
        P(t, side ? x : x + wv - 1, y, side ? cu.l : cu.d);
      }
      const bx = side ? DW - 22 : 12, by = Math.round(H * 0.45);
      R(t, bx, by, 10, 3, fr.b); E(t, bx + 2, by + 1, 3, 2, fr.l); E(t, bx + 8, by + 1, 3, 2, fr.b); R(t, bx + 4, by + 3, 2, 4, fr.d);
    }
    // diềm rèm trên có mép tròn
    R(t, 10, 30, DW - 20, 6, cu.b); for (let x = 10; x < DW - 10; x += 8) E(t, x + 4, 36, 4, 3, cu.b);
    R(t, 10, 30, DW - 20, 1, cu.l);
    // bóng đèn quanh khung (đèn sáng nhấp nháy vẽ ở drawLobbyLight)
    for (const [bx, by] of BULBS) { E(t, bx - DX0, by - DTOP, 3.5, 3.5, fr.dd); E(t, bx - DX0, by - DTOP, 2.5, 2.5, "#fff0c0"); P(t, bx - DX0 - 1, by - DTOP - 1, "#ffffff"); }
    // bảng STAGE + vương miện
    crown(t, DW / 2 - 8, 0, 17);
    box(t, 14, 8, DW - 28, 16, ramp(CREAM)); R(t, 16, 10, DW - 32, 12, "#ffe6ec");
    const w = pixWidth("STAGE", 2); pixText(t, "STAGE", (DW >> 1) - (w >> 1), 11, "#c94f72", 2);
  });
  // cột dây nhung hai bên thảm
  for (const [px, rx] of [[DX0 - 8, DX0 + 2], [DX0 + DW + 10, DX0 + DW - 2]]) {
    at(g, px - 4, B - 34, 8, 34, (t) => { const gp = ramp(GOLD); ball(t, 4, 3, 3, 3, gp); box(t, 3, 5, 2, 25, gp, { hi: false }); E(t, 4, 32, 4, 2, gp.b); R(t, 0, 31, 8, 3, gp.d); });
    const rp = ramp("#c0304a");
    for (let i = 0; i <= Math.abs(rx - px); i++) { const k = i / Math.abs(rx - px), y = B - 30 + Math.round(Math.sin(k * Math.PI) * 6); R(g, Math.min(px, rx) + i, y, 1, 2, rp.b); P(g, Math.min(px, rx) + i, y + 1, rp.d); }
  }
}

// lớp tĩnh của sảnh; posters: 9 phần tử { img, won, name, need } (0–4 đối thủ chính, 5–8 đối thủ khu), wins: [bool ×5] (tủ cúp)
export function drawLobby(posters, wins) {
  const c = document.createElement("canvas"); c.width = RUNW; c.height = RH;
  const g = c.getContext("2d");
  room(g);
  wallLamp(g, 84, 46); wallLamp(g, 600 + SH, 46);
  exitDoor(g);
  plantPot(g, 74);
  board(g, posters.slice(0, MAIN_N));
  board(g, posters.slice(MAIN_N, POSTERS), MAIN_N, ZONE_N, "zone");
  desk(g);
  chandelier(g, 432);
  cabinet(g, wins);
  sofa(g);
  plantPot(g, 588 + SH, 44);
  stageDoor(g);
  return c;
}
// ánh đèn: quầng đèn chùm, đèn tường; bóng đèn quanh cửa STAGE sáng xen kẽ
export function drawLobbyLight(g, cam, vw, now) {
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [x, y, r, a] of [[432, 44, 80, 0.22], [84, 52, 34, 0.25], [600 + SH, 52, 34, 0.25], [664 + SH, 90, 70, 0.14]]) {
    const cx = x - cam; if (cx < -r || cx > vw + r) continue;
    const gr = g.createRadialGradient(cx, y, 2, cx, y, r);
    gr.addColorStop(0, `rgba(255,226,170,${a})`); gr.addColorStop(1, "rgba(255,226,170,0)");
    g.fillStyle = gr; g.fillRect(cx - r, y - r, r * 2, r * 2);
  }
  g.restore();
  const on = Math.floor(now / 500) % 2;
  BULBS.forEach(([x, y], i) => {
    if ((i + on) % 2) return;
    const X = x - cam; if (X < -4 || X > vw + 4) return;
    g.fillStyle = "rgba(255,236,150,.35)"; g.fillRect(X - 3, y - 3, 6, 6);
    g.fillStyle = "#fff6b0"; g.fillRect(X - 1, y - 2, 3, 5); g.fillRect(X - 2, y - 1, 5, 3);
  });
}
