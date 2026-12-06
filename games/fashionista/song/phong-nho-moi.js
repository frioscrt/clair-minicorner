// Bản vẽ lại ba phông nhỏ sau lưng Lina theo tờ tham khảo 9 (tham-khao/canh-2/9-phong-nho.jpg) và luật vẽ chung.
// Vẽ lại 06/12/2026; bản cũ (bg, shopBg, nền trong paintRunway ở index.html) giữ nguyên, chọn ở Menu > Hình cảnh.
// Phòng thử đồ và trong Lumi Boutique: khung 96×152, Lina đứng giữa chân ở y ~145. Sân khấu Runway: khung 200×150,
// chỉ vẽ nền (đèn rọi, hai người, chữ VS vẽ sau trong paintRunway).
import { R, P, E, box, inset, ball, ramp, put, glass, heart } from "./ve.js";

function at(g, x, y, w, h, fn, o) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }
function mk(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
// rèm nhung xếp nếp (dải dọc 4 sắc), buộc dây vàng ở y tie
function curtain(g, x, w, h, col, dir, tie) {
  const r = ramp(col), gd = ramp("#e9b949");
  for (let i = 0; i < w; i++) {
    const xx = dir > 0 ? x + i : x - i, k = i / (w - 1), bot = h - Math.round(Math.sin(k * Math.PI) * 6);
    const pinch = Math.abs(k - 0.35) < 0.5 ? Math.round((1 - Math.abs((tie - 0) / h - 0.5)) * 0) : 0;
    R(g, xx, 0, 1, bot - pinch, [r.d, r.b, r.l, r.b][i % 4]);
  }
  for (let i = 0; i < w + 2; i++) { const xx = dir > 0 ? x + i : x - i - 1; R(g, xx, tie, 1, 3, i < 2 ? gd.l : gd.b); P(g, xx, tie + 3, gd.d); }
}
function valance(g, w, col) {
  const r = ramp(col); R(g, 0, 0, w, 6, r.b); R(g, 0, 0, w, 1, r.d); R(g, 0, 5, w, 1, r.l);
  for (let x = 0; x < w; x += 10) { E(g, x + 5, 7, 5, 4, r.b); R(g, x + 1, 9, 8, 1, r.d); E(g, x + 4, 5, 2, 1, r.h); }
  for (let x = 0; x < w; x += 10) R(g, x + 3, 11, 4, 2, "#fff6ea");
}

export function fitBgNew() {
  const c = mk(96, 152), g = c.getContext("2d");
  const w = ramp("#fff1e6"); R(g, 0, 0, 96, 152, w.b); for (let x = 2; x < 96; x += 8) { R(g, x, 0, 4, 118, "#ffe2e8"); R(g, x + 4, 0, 1, 118, "#f8d4dc"); }
  // gương vòm khung vàng, nơ hồng trên đỉnh
  at(g, 22, 16, 52, 102, (t) => {
    const gd = ramp("#e9b949");
    for (let y = 0; y < 102; y++) { const hw = y < 26 ? Math.round(Math.sqrt(Math.max(0, 1 - ((26 - y) / 26) ** 2)) * 26) : 26; R(t, 26 - hw, y, hw * 2, 1, gd.b); if (hw > 3) { R(t, 29 - hw, y, hw * 2 - 6, 1, y > 3 ? "#dff3fb" : gd.b); P(t, 26 - hw, y, gd.l); } }
    for (let i = 0; i < 22; i++) { P(t, 11 + Math.round(i * 0.4), 30 + i * 2, "#ffffff"); P(t, 15 + Math.round(i * 0.4), 26 + i * 2, "#f2fbff"); }
    R(t, 3, 96, 46, 6, gd.d);
  });
  at(g, 36, 6, 24, 14, (t) => { const p = ramp("#ff8fab"); E(t, 6, 7, 6, 5, p.b); E(t, 18, 7, 6, 5, p.b); E(t, 5, 6, 3, 2, p.l); E(t, 17, 6, 3, 2, p.l); ball(t, 12, 7, 3, 3, p); R(t, 8, 11, 2, 3, p.d); R(t, 14, 11, 2, 3, p.d); });
  curtain(g, 0, 15, 126, "#ff8fab", 1, 70); curtain(g, 95, 15, 126, "#ff8fab", -1, 70);
  valance(g, 96, "#ff8fab");
  // sàn caro hồng kem
  const a = ramp("#ffd3dd"), b = ramp("#fff6ea");
  for (let y = 118; y < 152; y += 6) for (let x = 0; x < 96; x += 6) { const r = ((x + y) / 6) % 2 ? a : b; R(g, x, y, 6, 6, r.b); R(g, x, y, 6, 1, r.l); }
  R(g, 0, 118, 96, 2, "rgba(150,70,90,.2)");
  // bục tròn tím viền vàng
  at(g, 18, 134, 60, 14, (t) => { const gd = ramp("#e9b949"), lv = ramp("#c9b6ff"); E(t, 30, 8, 30, 6, gd.d); E(t, 30, 7, 30, 6, gd.b); E(t, 30, 6, 27, 5, lv.b); E(t, 26, 5, 16, 2, lv.l); });
  return c;
}

export function shopBgNew() {
  const c = mk(96, 152), g = c.getContext("2d");
  const w = ramp("#e4f5ef"); R(g, 0, 0, 96, 152, w.b); for (let x = 3; x < 96; x += 8) { R(g, x, 0, 4, 118, w.l); R(g, x + 4, 0, 1, 118, w.d); }
  const tr = ramp("#4fb7c3"); R(g, 0, 0, 96, 4, tr.b); R(g, 0, 4, 96, 1, tr.dd);
  // đèn chùm vàng nhỏ
  at(g, 34, 4, 28, 20, (t) => { const gd = ramp("#e9b949"), sh = ramp("#fff6ea"); R(t, 13, 0, 2, 8, gd.b); box(t, 4, 8, 20, 3, gd); for (const x of [4, 12, 20]) { box(t, x - 1, 11, 6, 5, sh); R(t, x + 1, 16, 2, 2, "#fff4b0"); } });
  // gương bầu dục khung vàng giữa
  at(g, 28, 34, 40, 58, (t) => { const gd = ramp("#e9b949"); E(t, 20, 29, 18, 27, gd.b); E(t, 19, 28, 18, 27, gd.l); E(t, 20, 29, 15, 24, "#dff3fb"); for (let i = 0; i < 14; i++) P(t, 11 + Math.round(i * 0.3), 16 + i * 2, "#ffffff"); box(t, 17, 0, 6, 4, gd); });
  // hai giá gỗ hai bên: áo treo + quần áo gấp + hộp quà trên nóc, dây leo bên trái
  for (const [x0, cols, top] of [[0, ["#fff6ea", "#ff9fb8", "#c9b6ff"], "#c9b6ff"], [72, ["#9fd0f0", "#fff6ea", "#ffd86b"], "#ffd6e2"]]) {
    at(g, x0, 22, 24, 98, (t) => {
      const wd = ramp("#b07a50");
      box(t, 0, 10, 3, 88, wd, { hi: false }); box(t, 21, 10, 3, 88, wd, { hi: false }); box(t, 0, 16, 24, 3, wd); box(t, 0, 60, 24, 3, wd); box(t, 0, 94, 24, 4, wd);
      cols.forEach((col, i) => { const r = ramp(col), x = 2 + i * 7; R(t, x + 2, 19, 1, 2, "#8a7a8a"); box(t, x, 21, 6, 22, r); R(t, x, 21, 6, 2, r.l); });
      for (let k = 0; k < 3; k++) { const r = ramp(cols[(k + 1) % 3]); box(t, 3, 64 + k * 9, 18, 8, r); R(t, 3, 67 + k * 9, 18, 1, r.d); }
      const bx = ramp(top); box(t, 3, 0, 18, 10, bx); R(t, 11, 0, 3, 10, "#fff6ea"); E(t, 12, 0, 4, 2, ramp("#ff8fab").b);
    }, { floor: [0, 24] });
  }
  const lv = ramp("#5cbf7a"); for (let i = 0; i < 7; i++) E(g, 24 + (i % 2) * 3, 26 + i * 6, 3, 3, i % 2 ? lv.b : lv.d);
  // sàn gỗ mật ong + thảm bầu dục hồng
  const fl = ramp("#d9a77f"); R(g, 0, 120, 96, 32, fl.b); for (let y = 120; y < 152; y += 6) { R(g, 0, y, 96, 1, fl.l); R(g, 0, y + 5, 96, 1, fl.d); }
  R(g, 0, 120, 96, 2, "rgba(120,60,40,.22)");
  at(g, 14, 136, 68, 14, (t) => { const p = ramp("#ff9fb8"); E(t, 34, 7, 34, 7, p.b); E(t, 34, 7, 28, 5, "#ffd6e2"); E(t, 34, 7, 22, 3, p.l); }, { outline: false });
  return c;
}

// nền sân khấu Runway DW×DH: rèm hồng hai bên, tường sọc tím, viền bóng đèn, khiên VS có cành nguyệt quế, sàn catwalk hồng
export function runwayBgNew(g, DW, DH) {
  R(g, 0, 0, DW, DH, "#3a2a58");
  for (let x = 20; x < DW - 20; x += 12) { R(g, x, 0, 6, 112, "#433063"); R(g, x + 6, 0, 1, 112, "#2e2246"); }
  // bậc sân khấu phía sau
  const st = ramp("#5a4878"); R(g, 0, 100, DW, 12, st.b); R(g, 0, 100, DW, 1, st.l);
  curtain(g, 0, 26, 122, "#e0607e", 1, 76); curtain(g, DW - 1, 26, 122, "#e0607e", -1, 76);
  valance(g, DW, "#e0607e");
  for (let x = 30; x < DW - 30; x += 12) { at(g, x - 2, 14, 6, 6, (t) => ball(t, 2, 2, 2.5, 2.5, ramp("#ffe7a6"))); }
  // đèn rọi hai góc
  for (const [x, d] of [[34, 1], [DW - 34, -1]]) at(g, x - 8, 18, 16, 14, (t) => { const s = ramp("#6a6a88"); box(t, 2, 0, 12, 10, s); E(t, 8, 11, 5, 2, "#fff4d0"); });
  // sàn catwalk hồng thu nhỏ về phía sau, viền bóng đèn
  const p = ramp("#ffc2d1");
  for (let y = 112; y < DH; y++) { const k = (y - 112) / (DH - 112), hw = Math.round(60 + k * 44); R(g, DW / 2 - hw, y, hw * 2, 1, (y - 112) % 7 === 0 ? p.d : p.b); }
  R(g, DW / 2 - 60, 112, 120, 2, p.h);
  for (let y = 114; y < DH; y += 6) { const k = (y - 112) / (DH - 112), hw = Math.round(60 + k * 44); for (const xx of [DW / 2 - hw - 2, DW / 2 + hw - 1]) at(g, xx - 1, y - 1, 4, 4, (t) => ball(t, 1.5, 1.5, 1.8, 1.8, ramp("#ffe7a6"), false), { outline: false }); }
  // khiên VS hồng có nguyệt quế vàng (chữ VS vẽ sau)
  at(g, DW / 2 - 22, 50, 44, 40, (t) => {
    const lf = ramp("#e9b949");
    for (let i = 0; i < 8; i++) { const a = Math.PI * (0.55 + i * 0.1); E(t, 22 + Math.cos(a) * 19, 20 + Math.sin(a) * 15, 3, 2, lf.b); E(t, 22 - Math.cos(a) * 19, 20 + Math.sin(a) * 15, 3, 2, lf.d); }
  });
}
