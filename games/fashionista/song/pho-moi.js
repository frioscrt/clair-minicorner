// Bản vẽ lại phố chính Port Lumi theo tờ tham khảo 2 (tham-khao/canh/2-pho-chinh.png) và luật vẽ chung.
// Vẽ lại 06/12/2026; bản cũ là drawStreet trong song/pho.js, vẫn giữ nguyên (Clair chọn ở Menu > Hình cảnh).
// Giữ đúng mọi toạ độ của bản cũ: cửa nhà Lina 102–178, tiệm 334–656, quán 684–936, công viên 950–1240,
// cửa sổ và ô kính (đèn ban đêm vẽ đè đúng chỗ), đèn đường 312/956/1232, vỉa hè 160–190, biển MAPLE LN ở x 24.
// Trời và biển xa vẫn để trống (drawStreetSky vẽ phía sau).
import { R, P, E, box, inset, ball, ramp, put, glass, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { RH, B } from "./phong.js";

// vẽ vật fn trong khung w×h tại (x, y), tự viền mép ngoài
export function at(g, x, y, w, h, fn, o) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }

// ---------- vật nhỏ dùng nhiều lần ----------
// hoa tròn 3×3: cánh, nhuỵ
export function bloom(t, x, y, c) { const r = ramp(c); R(t, x, y + 1, 3, 1, r.b); R(t, x + 1, y, 1, 3, r.b); P(t, x, y, r.l); P(t, x + 2, y + 2, r.d); P(t, x + 1, y + 1, "#fff0a8"); }
// bậu hoa dưới cửa sổ: hộp gỗ, lá, hoa
export function flowerBox(t, x, y, w, col, winter) {
  const lf = ramp(winter ? "#3f8f72" : "#5cbf7a");
  for (let i = 0; i < w; i += 4) E(t, x + i + 2, y + 1, 3, 2.5, i % 8 ? lf.b : lf.d);
  for (let i = 1; i < w - 2; i += 5) bloom(t, x + i, y - 2 + (i % 2), winter ? "#e0485e" : col);
  if (winter) for (let i = 0; i < w; i += 3) R(t, x + i, y - 3, 2, 1, "#ffffff");
  box(t, x - 1, y + 2, w + 2, 5, ramp("#b07a50"));
}
// cửa sổ khung kem: kính có vệt sáng, song chữ thập, bậu đá, rèm tuỳ màu
export function windowF(t, x, y, w, h, curtain) {
  const fr = ramp("#fff6ee");
  box(t, x - 3, y - 3, w + 6, h + 6, fr);
  glass(t, x, y, w, h, "#bfe3f5");
  if (curtain) { const c = ramp(curtain); R(t, x, y, 5, h, c.b); R(t, x + 4, y, 1, h, c.d); R(t, x + w - 5, y, 5, h, c.b); R(t, x + w - 5, y, 1, h, c.d); R(t, x, y, w, 3, c.l); R(t, x, y + 3, w, 1, c.d); }
  R(t, x + (w >> 1) - 1, y, 3, h, fr.b); R(t, x + (w >> 1) + 1, y, 1, h, fr.d);
  R(t, x, y + (h >> 1) - 1, w, 3, fr.b); R(t, x, y + (h >> 1) + 1, w, 1, fr.d);
  R(t, x, y, w, 1, fr.dd); R(t, x, y, 1, h, fr.d);
}
// bụi cây tròn trong chậu (tờ: Potted Plant)
export function bushPot(g, x, y, w, winter, flowers) {
  at(g, x, y, w, 56 - 0, (t) => {
    const lf = ramp(winter ? "#3f8f72" : "#5cbf7a"), c = w >> 1;
    E(t, c, 18, w * 0.62, 17, lf.d); E(t, c - 1, 16, w * 0.58, 15, lf.b); E(t, c - 4, 11, w * 0.32, 8, lf.l);
    for (let i = 0; i < 5; i++) P(t, c - 6 + i * 3, 8 + (i % 2) * 2, lf.h);
    if (flowers) for (const [dx, dy] of [[-6, 8], [3, 6], [-2, 18], [5, 16], [-8, 20]]) bloom(t, c + dx, dy, "#ff8fb8");
    if (winter) { R(t, c - 8, 1, 14, 2, "#ffffff"); R(t, c - 10, 3, 4, 1, "#ffffff"); R(t, c + 4, 3, 5, 1, "#ffffff"); }
    const p = ramp("#f2c9a0");
    R(t, 0, 32, w, 4, p.l); R(t, 0, 35, w, 1, p.d);
    box(t, 2, 36, w - 4, 20, p); R(t, w - 5, 37, 2, 18, p.d); R(t, 4, 38, 1, 14, p.h);
  }, { floor: [2, w - 2] });
}
// mái hiên sọc có mép vỏ sò (tờ: Lumi Boutique, Lumis Café)
export function awning(g, x, y, w, h, c1, c2, rod) {
  at(g, x, y, w, h + 5, (t) => {
    const a = ramp(c1), b = ramp(c2), rr = ramp(rod);
    for (let i = 0; i < w; i += 16) {
      R(t, i, 3, 8, h - 3, a.b); R(t, i + 8, 3, 8, h - 3, b.b);
      R(t, i, 3, 8, 2, a.l); R(t, i + 8, 3, 8, 2, b.h);
      R(t, i, h - 3, 8, 2, a.d); R(t, i + 8, h - 3, 8, 2, b.d);
      E(t, i + 4, h - 1, 4, 4, a.b); E(t, i + 12, h - 1, 4, 4, b.b);
      R(t, i + 1, h + 1, 6, 1, a.d); R(t, i + 9, h + 1, 6, 1, b.d);
      R(t, i + 2, 6, 1, h - 10, a.l); R(t, i + 10, 6, 1, h - 10, b.h);
    }
    box(t, -2, 0, w + 4, 4, rr);
  }, { drop: true });
}
// tuyết đọng thành đụn tròn (tờ: Snow Cap)
export function snowLumps(g, x, y, w) {
  at(g, x - 2, y - 6, w + 4, 9, (t) => {
    const s = ramp("#f4f8ff");
    R(t, 0, 4, w + 4, 5, s.b);
    for (let i = 0; i < w + 4; i += 9) { E(t, i + 4, 4, 5, 4, s.b); E(t, i + 3, 3, 3, 2, "#ffffff"); }
    R(t, 1, 7, w + 2, 1, s.d); for (let i = 5; i < w; i += 9) R(t, i, 8, 2, 2, s.b);
  });
}
// đèn đường (tờ: Street Lamp): cột xanh mực, lồng đèn kính ấm; ô kính đúng x-6..x+6, y 8..20 (đèn đêm vẽ đè)
export function lampNew(g, x) {
  at(g, x - 9, 0, 18, B, (t) => {
    const p = ramp("#4b5280");
    box(t, 7, 22, 4, B - 22, p, { hi: false }); R(t, 7, 22, 1, B - 22, p.l);
    box(t, 5, 58, 8, 4, p); box(t, 6, 40, 6, 3, p);
    box(t, 3, B - 10, 12, 10, p); R(t, 2, B - 3, 14, 3, p.d);
    R(t, 4, 3, 10, 2, p.b); R(t, 1, 5, 16, 3, p.b); R(t, 1, 5, 16, 1, p.l); R(t, 7, 0, 4, 3, p.b);
    R(t, 3, 8, 12, 12, "#ffe7a6"); R(t, 4, 9, 4, 10, "#fff6d0"); R(t, 12, 9, 2, 11, "#f2c870"); R(t, 8, 8, 2, 12, p.d);
    box(t, 3, 20, 12, 3, p);
  });
}

// ---------- cây to 4 mùa (tờ: Spring/Summer/Autumn/Winter Tree) ----------
const LEAF = { spring: ["#ffb3cf", "#ff8fb8", "#fff0f6"], summer: ["#6cc96a", "#3f9f5a", "#b6ec88"], autumn: ["#f5a23a", "#e0603a", "#ffd04a"] };
export function treeNew(g, x, top, season, k = 1) {
  const S = (v) => Math.round(v * k), W = S(110), H = B - top;
  at(g, x - (W >> 1), top, W, H, (t) => {
    const c = W >> 1, br = ramp("#9a6644"), tw = S(12), ty = S(54);
    // thân, rễ loe, cành
    box(t, c - (tw >> 1), ty, tw, H - ty, br, { hi: false }); R(t, c - (tw >> 1) + 1, ty, 2, H - ty, br.l); R(t, c + (tw >> 1) - 3, ty, 2, H - ty, br.d);
    for (let i = 0; i < 6; i++) { R(t, c - (tw >> 1) - 1 - i, H - 6 + i, 2, 1, br.b); R(t, c + (tw >> 1) - 1 + i, H - 6 + i, 2, 1, br.d); }
    R(t, c - 3, ty + 16, 2, 10, br.d); R(t, c + 2, ty + 40, 1, 8, br.d);
    if (season === "winter") {
      const tt = S(14);
      box(t, c - 4, tt, 8, ty - tt + 2, br, { hi: false }); R(t, c - 3, tt, 2, ty - tt, br.l);
      // cành: [cao trên thân, hướng, dài, độ dốc]
      for (const [hy, dir, len, sl] of [[64, -1, 40, 0.8], [58, 1, 42, 0.7], [40, -1, 30, 1.0], [34, 1, 32, 1.1], [22, -1, 18, 1.3], [18, 1, 20, 1.2]]) {
        const by = S(hy) + top * 0, L = S(len);
        for (let i = 0; i < L; i++) { const xx = c + dir * (3 + i), yy = by - Math.round(i * sl * 0.8), th = i < L * 0.5 ? 3 : 2; R(t, xx, yy, 2, th, br.b); P(t, xx, yy + th - 1, br.d); }
        const ex = c + dir * (3 + L), ey = by - Math.round(L * sl * 0.8);
        for (let i = 0; i < 7; i++) { P(t, ex + dir * i, ey - Math.round(i * 0.4), br.b); P(t, ex - dir * (L >> 1) + dir * i, ey + Math.round(L * sl * 0.4) - 3 - i, br.b); }
        R(t, ex - (dir > 0 ? 6 : 1), ey - 2, 8, 2, "#ffffff"); R(t, c + dir * (L >> 1) - 3, by - Math.round((L >> 1) * sl * 0.8) - 2, 7, 2, "#ffffff");
      }
      for (let i = 0; i < 4; i++) P(t, c - 1 + i, tt - 1, br.b); R(t, c - 4, tt - 2, 8, 2, "#ffffff");
      E(t, c, H - 2, 22, 3, "#ffffff"); E(t, c - 4, H - 3, 12, 2, "#f4f8ff");
      return;
    }
    const [lc, dc, hc] = LEAF[season], L = ramp(lc), D = ramp(dc);
    const blobs = [[0, 26, 34, 28], [-30, 44, 24, 18], [30, 44, 24, 18], [-16, 10, 22, 16], [16, 12, 22, 16], [0, 54, 26, 14], [-38, 30, 14, 12], [38, 30, 14, 12]];
    for (const [dx, dy, rx, ry] of blobs) E(t, c + S(dx) + 1, S(dy) + 2, S(rx), S(ry), D.b);
    for (const [dx, dy, rx, ry] of blobs) E(t, c + S(dx) - 1, S(dy) - 1, S(rx) - 3, S(ry) - 3, L.b);
    for (const [dx, dy, rx, ry] of blobs) for (let j = 0; j < 5; j++) {   // chùm lá sáng ở nửa trên trái mỗi đám
      const a = Math.PI * (1.0 + j * 0.22), cx = c + S(dx) + Math.cos(a) * S(rx) * 0.55, cy = S(dy) + Math.sin(a) * S(ry) * 0.55;
      E(t, cx, cy, S(5), S(3), L.l); P(t, Math.round(cx - 2), Math.round(cy - 2), L.h);
    }
    // chùm lá nhỏ, chấm hoa/lóa rải đều
    for (let i = 0; i < 70; i++) {
      const a = i * 2.39996, rr = Math.sqrt(i / 70) * S(44), px = Math.round(c + Math.cos(a) * rr * 1.15), py = Math.round(S(32) + Math.sin(a) * rr * 0.62);
      if (i % 3 === 0) R(t, px, py, 3, 2, D.d); else if (i % 3 === 1) R(t, px, py, 2, 2, hc); else P(t, px, py, L.h);
    }
  });
}

// ---------- các toà ----------
function linaHouse(g, winter) {
  const wall = ramp("#f6b8a8");
  at(g, 0, 0, 290, 160, (t) => {
    R(t, 0, 0, 290, 160, wall.b);
    for (let y = 27, k = 0; y < 154; y += 7, k++) {
      R(t, 0, y, 290, 1, "#fbd3c6");
      for (let x = (k % 2) * 7 - 7; x < 290; x += 14) { R(t, x, y + 1, 1, 6, "#fbd3c6"); if ((x * 3 + k * 5) % 5 === 0) R(t, x + 1, y + 1, 13, 6, wall.d); else if ((x + k) % 7 === 0) R(t, x + 1, y + 1, 13, 1, wall.l); }
    }
    t.clearRect(290, -8, 10, 176); t.clearRect(-8, -8, 8, 176);   // gạch so le lấn ra ngoài khung thì cắt
    R(t, 0, 27, 290, 2, "rgba(150,70,90,.16)");
    R(t, 288, 0, 2, 160, wall.d);
    // gờ ngăn tầng và chân tường đá
    const cr = ramp("#e89a86"); box(t, 0, 18, 290, 8, cr); R(t, 0, 22, 290, 1, cr.d);
    const st = ramp("#d9c3b4"); box(t, 0, 150, 290, 10, st); for (let x = 22; x < 290; x += 30) R(t, x, 151, 1, 8, st.d);
    // tầng trên: đáy ba cửa sổ có bậu hoa (cửa giữa là phòng Lina, rèm hồng)
    for (const [x, cur, fl] of [[26, "#ffd86b", "#ff8fb8"], [118, "#ff8e9e", "#ffd86b"], [210, "#9fd0f0", "#ff8fb8"]]) {
      const fr = ramp("#fff6ee"); R(t, x - 3, 0, 50, 12, fr.b); R(t, x + 47, 0, 1, 12, fr.d); glass(t, x, 0, 44, 9);
      const c = ramp(cur); R(t, x, 0, 6, 9, c.b); R(t, x + 38, 0, 6, 9, c.b); R(t, x + 5, 0, 1, 9, c.d); R(t, x + 38, 0, 1, 9, c.d); R(t, x + 21, 0, 2, 9, fr.b);
      flowerBox(t, x - 2, 11, 48, fl, winter);
    }
  });
  if (winter) snowLumps(g, 0, 18, 290);
  // cửa sổ tầng trệt có bậu hoa
  for (const [x, cur, fl] of [[24, "#ffd86b", "#ff8fb8"], [208, "#c9b6ff", "#ffd86b"]]) {
    at(g, x - 4, 44, 66, 84, (t) => {
      windowF(t, 4, 4, 58, 66, cur);
      const s = ramp("#fff6ee"); box(t, 0, 72, 66, 4, s);
      flowerBox(t, 2, 76, 62, fl, winter);
    }, { drop: true });
  }
  // cửa chính: khung vòm kem, hai cánh xanh biển, kính vòm có nan, tay nắm vàng
  at(g, 102, 30, 76, 130, (t) => {
    const fr = ramp("#fff6ee"), dr = ramp("#3aa3b0");
    E(t, 38, 38, 38, 38, fr.b); R(t, 0, 38, 76, 92, fr.b); R(t, 0, 38, 1, 92, fr.l); R(t, 75, 38, 1, 92, fr.d); E(t, 36, 36, 30, 30, fr.l); E(t, 38, 38, 30, 30, fr.b);
    E(t, 38, 40, 30, 30, dr.d); R(t, 8, 40, 60, 90, dr.b); E(t, 38, 40, 29, 29, dr.b);
    E(t, 38, 40, 22, 22, "#a8d8ea"); E(t, 38, 40, 21, 21, "#cfeaf5"); R(t, 16, 40, 45, 1, dr.d);
    for (let i = 0; i < 10; i++) P(t, 26 + i, 34 - i, "#ffffff");
    R(t, 37, 18, 2, 22, dr.b); for (let i = 0; i < 14; i++) { P(t, 36 - i, 39 - Math.round(i * 0.9), dr.b); P(t, 40 + i, 39 - Math.round(i * 0.9), dr.b); }
    R(t, 8, 40, 60, 3, dr.d); R(t, 37, 40, 2, 90, dr.dd);
    for (const px of [13, 43]) { inset(t, px, 50, 20, 30, dr); inset(t, px, 88, 20, 34, dr); }
    ball(t, 32, 84, 2, 3, ramp("#ffd86b")); ball(t, 44, 84, 2, 3, ramp("#ffd86b"));
    R(t, 8, 126, 60, 4, dr.dd);
  });
  // bậc thềm
  at(g, 96, 146, 88, 14, (t) => { const s = ramp("#efe0d0"); box(t, 4, 0, 80, 6, s); box(t, 0, 6, 88, 8, s); });
  // đèn tường hai bên cửa: kính đúng x-4..x+4, y 77..87
  for (const lx of [94, 186]) at(g, lx - 5, 70, 10, 21, (t) => {
    const p = ramp("#4b5280"); R(t, 3, 0, 4, 3, p.b); R(t, 0, 3, 10, 4, p.b); R(t, 0, 3, 10, 1, p.l);
    R(t, 1, 7, 8, 10, "#ffe7a6"); R(t, 2, 8, 3, 8, "#fff6d0"); R(t, 7, 7, 2, 10, "#f2c870"); R(t, 0, 17, 10, 3, p.b); R(t, 0, 19, 10, 1, p.d);
  }, { drop: true });
  // biển số nhà 12
  at(g, 186, 40, 22, 16, (t) => { box(t, 0, 0, 22, 16, ramp("#fff6ee")); pixText(t, "12", 4, 3, "#3d4f86", 2); }, { drop: true });
  // hộp thư đỏ (tờ: Mailbox)
  at(g, 234, 112, 28, 48, (t) => {
    const m = ramp("#e0485e"), w = ramp("#8f5f3c");
    box(t, 12, 20, 5, 28, w, { hi: false });
    E(t, 14, 6, 13, 6, m.b); R(t, 1, 6, 26, 16, m.b); R(t, 1, 20, 26, 2, m.d); R(t, 26, 6, 1, 16, m.d); E(t, 10, 4, 7, 3, m.l); R(t, 4, 3, 3, 1, m.h);
    R(t, 7, 11, 14, 1, m.dd); box(t, 9, 13, 10, 6, ramp("#fff6ee")); R(t, 10, 14, 8, 1, "#e8b9c6"); P(t, 13, 15, "#e8b9c6"); P(t, 14, 15, "#e8b9c6");
  }, { floor: [8, 20] });
  bushPot(g, 74, 104, 22, winter, false); bushPot(g, 186, 104, 22, winter, false);
}

export function mannequinNew(t, mx, col) {
  const d = ramp(col), w = ramp("#8f5f3c"), sk = ramp("#f4e6da");
  box(t, mx - 2, 130, 4, 14, w, { hi: false }); box(t, mx - 9, 143, 18, 4, w);
  R(t, mx - 3, 70, 6, 4, sk.d); E(t, mx, 76, 7, 4, sk.b);
  // thân váy + chân váy xoè
  R(t, mx - 8, 78, 16, 18, d.b); R(t, mx - 8, 78, 16, 2, d.l); R(t, mx + 5, 80, 3, 16, d.d);
  for (let y = 96; y < 130; y++) { const k = (y - 96) / 34, hw = Math.round(8 + k * 13); R(t, mx - hw, y, hw * 2, 1, d.b); P(t, mx - hw, y, d.l); R(t, mx + hw - 3, y, 3, 1, d.d); }
  R(t, mx - 9, 95, 18, 3, d.dd); heart(t, mx - 2, 94, 2, ramp("#fff6ee").b);
  for (let x = mx - 17; x < mx + 17; x += 6) E(t, x + 3, 130, 3, 2, d.d);
  for (const [dx, dy] of [[-8, 106], [4, 112], [-3, 120], [8, 122], [-12, 124]]) R(t, mx + dx, dy, 2, 2, d.h);
}
function boutique(g, winter) {
  at(g, 334, 0, 322, 160, (t) => {
    const m = ramp("#a8ddd0");
    R(t, 0, 0, 322, 160, m.b);
    for (let x = 0; x < 322; x += 12) { R(t, x, 0, 1, 160, m.d); R(t, x + 1, 0, 1, 160, m.l); }
    R(t, 320, 0, 2, 160, m.d);
    box(t, -4, 0, 330, 5, ramp("#3aa3b0"));
    // cửa sổ tầng trên ló ở mép trên (như tờ)
    for (const x of [40, 270]) { const fr = ramp("#fff6ee"); R(t, x - 2, 0, 30, 6, fr.b); glass(t, x, 0, 26, 4); }
    const st = ramp("#d9c3b4"); box(t, 0, 152, 322, 8, st);
  });
  // bảng hiệu kem có nơ hồng
  at(g, 500, 6, 156, 34, (t) => {
    const c = ramp("#fff6ea"), p = ramp("#ff8fab");
    box(t, 0, 2, 156, 30, c); R(t, 3, 5, 150, 1, c.d); R(t, 3, 28, 150, 1, c.l);
    const s = "LUMI BOUTIQUE", sw = pixWidth(s, 2); pixText(t, s, 78 - (sw >> 1), 11, "#e8607e", 2);
    E(t, 70, 2, 7, 5, p.b); E(t, 86, 2, 7, 5, p.b); E(t, 68, 1, 3, 2, p.l); E(t, 84, 1, 3, 2, p.l); ball(t, 78, 2, 3, 3, p);
    R(t, 73, 6, 3, 5, p.d); R(t, 80, 6, 3, 5, p.d);
  }, { drop: true });
  awning(g, 336, 40, 318, 17, "#ff8fab", "#fff6ea", "#e0708f");
  if (winter) snowLumps(g, 336, 41, 318);
  // tủ kính trưng bày: khung kem, kính trong, bục hồng, hai ma-nơ-canh, hộp quà
  at(g, 344, 66, 186, 86, (t) => {
    const fr = ramp("#fff6ee");
    box(t, 0, 0, 186, 86, fr);
    R(t, 4, 4, 178, 78, "#eaf6fb"); R(t, 4, 4, 178, 2, "#d3ecf6"); R(t, 4, 4, 2, 78, "#d3ecf6");
    const pk = ramp("#ffd6e2"); box(t, 4, 72, 178, 10, pk);
    t.translate(0, -66); mannequinNew(t, 54, "#ff9fb8"); mannequinNew(t, 134, "#c9b6ff"); t.translate(0, 66);
    const y = ramp("#ffd86b"); box(t, 86, 56, 18, 16, y); R(t, 93, 56, 4, 16, "#fff6ea"); R(t, 84, 54, 22, 3, y.d); heart(t, 92, 50, 2, "#ff8fab");
    const b = ramp("#9fd0f0"); box(t, 156, 60, 16, 12, b); R(t, 155, 58, 18, 3, ramp("#5d84c8").b);
    for (let i = 0; i < 14; i++) { P(t, 10 + i, 30 - i * 2, "#ffffff"); P(t, 10 + i, 31 - i * 2, "#ffffff"); }
    for (let i = 0; i < 8; i++) P(t, 22 + i, 24 - i * 2, "#ffffff");
  }, { drop: true });
  // cửa kính đôi, tay nắm vàng
  at(g, 544, 62, 68, 98, (t) => {
    const fr = ramp("#fff6ee");
    box(t, 0, 0, 68, 98, fr); R(t, 33, 0, 2, 98, fr.d);
    glass(t, 4, 4, 28, 90, "#cfeaf5"); glass(t, 36, 4, 28, 90, "#cfeaf5");
    R(t, 4, 4, 28, 1, fr.dd); R(t, 36, 4, 28, 1, fr.dd);
    box(t, 26, 46, 3, 16, ramp("#ffd86b")); box(t, 39, 46, 3, 16, ramp("#ffd86b"));
    R(t, 4, 86, 60, 8, fr.l); R(t, 4, 86, 60, 1, fr.d);
  });
  at(g, 538, 155, 80, 5, (t) => box(t, 0, 0, 80, 5, ramp("#efe0d0")));
  // bồn hoa trắng cạnh cửa (tờ: hoa hồng trong bồn trắng)
  at(g, 618, 120, 30, 40, (t) => {
    const lf = ramp(winter ? "#3f8f72" : "#5cbf7a");
    E(t, 15, 16, 13, 7, lf.d); E(t, 14, 15, 12, 6, lf.b);
    for (const [dx, dy] of [[3, 8], [10, 5], [17, 8], [7, 13], [14, 12], [21, 13]]) bloom(t, dx, dy, winter ? "#e0485e" : "#ff8fb8");
    if (winter) R(t, 6, 6, 18, 2, "#ffffff");
    const w = ramp("#fff6ee"); box(t, 0, 20, 30, 4, w); box(t, 2, 24, 26, 16, w); R(t, 4, 28, 22, 1, w.d);
  }, { floor: [2, 26] });
}

function cafe(g, winter) {
  at(g, 684, 0, 252, 160, (t) => {
    const y = ramp("#ffe7a6");
    R(t, 0, 0, 252, 160, y.b);
    for (let yy = 6; yy < 160; yy += 9) { R(t, 0, yy, 252, 1, y.d); R(t, 0, yy + 1, 252, 1, y.l); }
    R(t, 250, 0, 2, 160, y.d);
    box(t, -4, 0, 260, 6, ramp("#b07a50"));
    for (const x of [22, 206]) { const fr = ramp("#fff6ee"); R(t, x - 2, 0, 30, 7, fr.b); glass(t, x, 0, 26, 5); }
    const st = ramp("#d9c3b4"); box(t, 0, 152, 252, 8, st);
  });
  // bảng hiệu xanh mực có tách cà phê bốc khói (tờ)
  at(g, 786, 4, 140, 38, (t) => {
    const n = ramp("#3d4f86"), cup = ramp("#fff6ea");
    E(t, 70, 9, 16, 9, n.b); box(t, 0, 10, 140, 28, n); R(t, 2, 12, 136, 1, n.l); R(t, 2, 35, 136, 1, n.dd);
    R(t, 64, 8, 10, 6, cup.b); R(t, 64, 13, 10, 1, cup.d); R(t, 74, 9, 2, 3, cup.b); R(t, 62, 14, 14, 1, cup.l);
    for (const sx of [66, 70]) { P(t, sx, 5, cup.d); P(t, sx + 1, 4, cup.d); P(t, sx, 3, cup.d); }
    const s = "LUMIS CAFE", sw = pixWidth(s, 3); pixText(t, s, 70 - (sw >> 1), 16, "#fff6ea", 3);
  }, { drop: true });
  awning(g, 686, 44, 248, 15, "#3aa3b0", "#fff6ea", "#2b7f8c");
  if (winter) snowLumps(g, 686, 45, 248);
  // đèn tường bên trái mái hiên (tờ)
  at(g, 813, 66, 10, 22, (t) => { const p = ramp("#4b5280"); R(t, 3, 0, 4, 3, p.b); R(t, 0, 3, 10, 3, p.b); R(t, 1, 6, 8, 10, "#ffe7a6"); R(t, 2, 7, 2, 8, "#fff6d0"); R(t, 0, 16, 10, 3, p.b); });
  // cửa sổ lớn: kệ bánh kem, bánh su
  at(g, 698, 66, 112, 82, (t) => {
    const fr = ramp("#b07a50");
    box(t, 0, 0, 112, 82, fr);
    R(t, 4, 4, 104, 74, "#fff4e0"); R(t, 4, 4, 104, 2, "#f6e2c4");
    const sh = ramp("#c98d5e"); box(t, 4, 38, 104, 4, sh); box(t, 4, 66, 104, 4, sh);
    for (const [bx, cc] of [[10, "#ff9fb8"], [34, "#c98d5e"], [58, "#ffd86b"], [82, "#fff6ee"]]) {
      const c = ramp(cc); box(t, bx, 24, 16, 14, c); R(t, bx, 24, 16, 3, "#fff6ea"); R(t, bx, 26, 16, 1, c.l);
      ball(t, bx + 8, 21, 2.5, 2.5, ramp("#e0485e")); P(t, bx + 8, 18, "#5cbf7a");
    }
    for (const bx of [12, 36, 60, 84]) for (const dx of [0, 9]) { const c = ramp("#f2c070"); ball(t, bx + dx + 3, 61, 4, 3.5, c); }
    for (let i = 0; i < 10; i++) { P(t, 8 + i, 16 - i, "#ffffff"); }
  }, { drop: true });
  // cửa gỗ có ô kính
  at(g, 826, 62, 60, 98, (t) => {
    const fr = ramp("#8f5f3c"), d = ramp("#a8704a");
    box(t, 0, 0, 60, 98, fr); box(t, 4, 4, 52, 94, d);
    R(t, 8, 8, 44, 38, fr.d); glass(t, 10, 10, 40, 34, "#cfeaf5"); R(t, 29, 10, 2, 34, d.b); R(t, 10, 26, 40, 2, d.b);
    inset(t, 10, 52, 40, 40, d); ball(t, 47, 47, 2.5, 2.5, ramp("#ffd86b"));
  });
  at(g, 820, 155, 72, 5, (t) => box(t, 0, 0, 72, 5, ramp("#efe0d0")));
  // bảng phấn chữ A (tờ)
  at(g, 892, 108, 38, 52, (t) => {
    const w = ramp("#b07a50"), sl = ramp("#4a4458");
    R(t, 2, 0, 4, 52, w.b); R(t, 32, 0, 4, 52, w.d); box(t, 2, 0, 34, 4, w);
    box(t, 5, 4, 28, 36, w); R(t, 7, 6, 24, 32, sl.b); R(t, 7, 6, 24, 1, sl.d);
    R(t, 13, 12, 9, 6, "#fff6ea"); R(t, 22, 13, 2, 3, "#fff6ea"); R(t, 11, 18, 13, 1, "#fff6ea"); P(t, 15, 10, "#fff6ea"); P(t, 18, 9, "#fff6ea");
    R(t, 10, 24, 18, 1, "#ffc2d1"); R(t, 10, 28, 14, 1, "#fff6ea"); R(t, 10, 32, 10, 1, "#ffd86b");
    R(t, 4, 40, 3, 12, w.b); R(t, 31, 40, 3, 12, w.d);
  }, { floor: [2, 34] });
  // bàn tròn khăn kem, hai ghế xanh đệm hồng (tờ: Café Table & Two Chairs)
  at(g, 722, 134, 58, 50, (t) => {
    const c = ramp("#fff6ea"), l = ramp("#5a4a6a");
    E(t, 29, 14, 27, 4, c.b); R(t, 3, 14, 52, 7, c.b); R(t, 3, 20, 52, 1, c.d); E(t, 26, 13, 20, 2, c.l);
    for (let x = 5; x < 54; x += 8) R(t, x, 17, 3, 4, c.l);
    box(t, 27, 21, 4, 26, l, { hi: false }); box(t, 17, 46, 24, 3, l);
    // tách + bánh trên bàn
    const cp = ramp("#ffffff"); box(t, 18, 4, 8, 8, cp); R(t, 26, 6, 2, 3, cp.d);
    const pk = ramp("#ff9fb8"); box(t, 34, 6, 10, 6, pk); R(t, 34, 6, 10, 2, "#fff6ea"); ball(t, 39, 4, 1.5, 1.5, ramp("#e0485e"));
  }, { floor: [8, 50] });
  for (const [cx, dir] of [[700, 1], [788, -1]]) at(g, cx, 124, 18, 60, (t) => {
    const f = ramp("#3aa3b0"), s = ramp("#ff9fb8"), bx = dir > 0 ? 1 : 13;
    box(t, bx, 0, 4, 34, f, { hi: false });
    E(t, bx + 2, 2, 4, 3, f.b); R(t, bx - 1, 8, 6, 2, f.d); R(t, bx - 1, 16, 6, 2, f.d);
    box(t, 0, 32, 18, 5, s); R(t, 0, 37, 18, 2, f.b);
    box(t, 1, 39, 3, 21, f, { hi: false }); box(t, 14, 39, 3, 21, f, { hi: false });
  }, { floor: [0, 16] });
}

function park(g, season) {
  const winter = season === "winter";
  lampNew(g, 956);
  // hàng rào cọc trắng đầu tròn
  at(g, 966, 112, 274, 48, (t) => {
    const w = ramp("#fff6ee");
    for (let x = 2; x < 274; x += 11) { E(t, x + 2.5, 5, 2.5, 3, w.b); R(t, x, 5, 5, 39, w.b); R(t, x, 5, 1, 39, w.h); R(t, x + 4, 5, 1, 39, w.d); }
    box(t, 0, 14, 274, 3, w); box(t, 0, 34, 274, 3, w);
    const gr = ramp(winter ? "#f4f8ff" : "#7cc46a"); R(t, 0, 42, 274, 6, gr.b); R(t, 0, 42, 274, 1, gr.l);
    if (!winter) for (let x = 1; x < 274; x += 4) R(t, x, 40 + (x % 3), 1, 3, gr.d);
    if (winter) for (let x = 1; x < 274; x += 11) E(t, x + 3, 2, 4, 2, "#ffffff");
  });
  treeNew(g, 1040, -6, season, 1.5);
  // luống tulip (tờ: Seaside Park Corner)
  const fl = { spring: ["#ff8fb8", "#ffd34a"], summer: ["#ff6a5a", "#ffd34a"], autumn: ["#e0913a", "#c95a4a"], winter: null }[season];
  at(g, 1066, 132, 38, 28, (t) => {
    const lf = ramp(winter ? "#3f8f72" : "#5cbf7a"), bd = ramp("#fff6ee");
    if (fl) for (let i = 0; i < 6; i++) {
      const x = 3 + i * 6, h = 8 + (i % 3) * 2, c = ramp(fl[i % 2]);
      R(t, x + 1, 18 - h + 4, 1, h, lf.d); R(t, x - 1, 16, 2, 3, lf.b); R(t, x + 2, 15, 2, 3, lf.b);
      R(t, x - 1, 14 - h + 4, 4, 4, c.b); P(t, x - 1, 14 - h + 4, c.l); P(t, x + 1, 14 - h + 4, c.l); R(t, x - 1, 17 - h + 4, 4, 1, c.d);
    } else { E(t, 19, 18, 16, 3, "#ffffff"); for (let i = 0; i < 6; i++) R(t, 4 + i * 6, 14, 2, 4, lf.d); }
    box(t, 0, 20, 38, 8, bd); R(t, 2, 23, 34, 1, bd.d);
  }, { floor: [0, 36] });
  // ghế gỗ dài (tờ): tựa ba thanh, mặt ghế, chân xanh mực
  at(g, 1102, 108, 116, 80, (t) => {
    const w = ramp("#b07a50"), l = ramp("#4b5280");
    for (const x of [8, 100]) { box(t, x, 0, 6, 78, l, { hi: false }); R(t, x - 3, 76, 12, 3, l.b); }
    for (const y of [4, 15, 26]) { box(t, 2, y, 112, 7, w); R(t, 2, y + 6, 112, 1, w.dd); for (let x = 16; x < 110; x += 23) R(t, x, y + 3, 4, 1, w.d); }
    box(t, 0, 42, 116, 8, w); R(t, 0, 49, 116, 1, w.dd);
    for (const x of [4, 108]) { box(t, x, 36, 5, 8, l); }
    if (winter) { R(t, 2, 2, 112, 3, "#ffffff"); E(t, 30, 2, 6, 2, "#ffffff"); E(t, 80, 2, 8, 2, "#ffffff"); R(t, 0, 40, 116, 3, "#ffffff"); E(t, 58, 40, 10, 2, "#ffffff"); }
  }, { floor: [4, 112] });
  lampNew(g, 1232);
}

// biển chỉ đường (tờ: Signpost): cột gỗ, tấm bảng xanh bạc hà hình mũi tên, chữ kem; dir = -1 chỉ trái, 1 chỉ phải
export function signpostNew(g, x, text, dir, y = 128) {
  const w = pixWidth(text, 2) + 16, bx = dir < 0 ? x - 12 : x - w + 12;
  at(g, Math.min(bx - 11, x - 7), y - 8, w + 24, B - y + 8, (t) => {
    const ox = Math.min(bx - 11, x - 7), X = bx - ox, px = x - ox, wd = ramp("#a8704a"), s = ramp("#4fb7c3");
    box(t, px - 2, 0, 6, B - y + 8, wd, { hi: false }); R(t, px - 2, 0, 2, B - y + 8, wd.l); E(t, px + 1, 1, 3, 2, wd.b);
    R(t, px - 6, B - y + 4, 14, 4, wd.d);
    R(t, X, 6, w, 20, s.b); R(t, X, 6, w, 2, s.l); R(t, X, 24, w, 2, s.d);
    for (let i = 0; i <= 10; i++) { const xx = dir < 0 ? X - i : X + w - 1 + i; R(t, xx, 6 + i, 1, 20 - i * 2, i < 2 ? s.l : s.b); P(t, xx, 25 - i, s.d); }
    pixText(t, text, X + 8, 11, s.dd, 2); pixText(t, text, X + 8, 10, "#fff6ea", 2);
  }, { floor: [x - Math.min(bx - 11, x - 7) - 6, x - Math.min(bx - 11, x - 7) + 6] });
}

// vỉa hè lát gạch hai hàng so le, bó vỉa, lòng đường (tờ: Sidewalk Tile & Road Strip); dùng chung cho các phố vẽ lại
export function pavement(g, SW, winter) {
  const tl = ramp("#ead8c0");
  R(g, 0, 160, SW, 30, tl.b);
  for (const [y0, off] of [[160, 0], [175, 12]]) for (let x = -off; x < SW; x += 24) {
    R(g, x, y0, 24, 1, tl.l); R(g, x, y0, 1, 15, tl.l); R(g, x + 23, y0, 1, 15, tl.d); R(g, x, y0 + 14, 24, 1, tl.d); P(g, x + 2, y0 + 2, tl.h);
    if ((x + y0) % 5 === 0) R(g, x + 6, y0 + 6, 3, 1, tl.d);
  }
  R(g, 0, 160, SW, 2, "rgba(120,70,80,.16)");
  const cb = ramp("#d9c8b4"); R(g, 0, 189, SW, 4, cb.b); R(g, 0, 189, SW, 1, cb.l); R(g, 0, 192, SW, 1, cb.dd);
  const rd = ramp("#7d7f95"); R(g, 0, 193, SW, RH - 193, rd.b); R(g, 0, 193, SW, 1, rd.dd);
  for (let x = 10; x < SW; x += 40) { R(g, x, 197, 18, 2, "#f2efe6"); R(g, x, 199, 18, 1, rd.d); }
  if (winter) for (let x = 0; x < SW; x += 9) { R(g, x, 187, 7 + (x % 4), 2, "#ffffff"); R(g, x + 2, 186, 3, 1, "#ffffff"); }
}

// lớp tĩnh của phố, bản mới (trời để trống)
export function drawStreetNew(season = "spring") {
  const c = document.createElement("canvas"), SW = 1240; c.width = SW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  pavement(g, SW, winter);
  linaHouse(g, winter);
  lampNew(g, 312);
  boutique(g, winter);
  cafe(g, winter);
  park(g, season);
  signpostNew(g, 24, "MAPLE LN", -1);
  // vài cánh hoa / lá rơi nằm trên vỉa hè (tờ: Falling Petals / Leaves)
  const ly = { spring: "#ffb3cf", autumn: "#f0a030" }[season];
  if (ly) for (let i = 0; i < 26; i++) { const x = (i * 197) % SW, y = 164 + (i * 37) % 22; R(g, x, y, 2, 1, ly); P(g, x + 1, y + 1, ramp(ly).d); }
  return c;
}
