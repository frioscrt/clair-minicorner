// Bản vẽ lại sáu phông ảnh chụp với Kai theo tờ tham khảo 10 (tham-khao/canh-2/10-phong-anh-chup.jpg) và luật vẽ chung.
// Vẽ lại 06/12/2026; bản cũ là SCENES trong song/anh.js, giữ nguyên (chọn ở Menu > Hình cảnh).
// Khung PW×PH (120×150), Lina 72×144 đứng giữa, chân ở y 142: giữa khung để thoáng, đồ trang trí dồn hai bên.
import { R, P, E, box, inset, ball, ramp, put, glass, heart } from "./ve.js";

const W = 120, H = 150;
function at(g, x, y, w, h, fn, o) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }
function sky(g, y1, top = "#a8dcf5", bot = "#d8f0fb") { const a = ramp(top), n = 4; for (let i = 0; i < n; i++) R(g, 0, Math.round(i * y1 / n), W, Math.ceil(y1 / n) + 1, [top, a.l, a.h, bot][i]); }
function cloud(g, x, y) { at(g, x, y, 26, 10, (t) => { const c = ramp("#ffffff"); E(t, 6, 6, 6, 4, c.b); E(t, 13, 4, 7, 5, c.b); E(t, 20, 6, 6, 4, c.b); R(t, 2, 6, 22, 4, c.b); R(t, 3, 9, 20, 1, "#e6eef8"); }); }
function bloom(t, x, y, c) { const r = ramp(c); R(t, x, y + 1, 3, 1, r.b); R(t, x + 1, y, 1, 3, r.b); P(t, x + 1, y + 1, "#fff0a8"); }
const LEAF = { spring: "#ffb3cf", summer: "#6cc96a", autumn: "#f5a23a", winter: "#e6eef8" };
// cây tán tròn kiểu tờ (anh đào mùa xuân)
function puffTree(g, x, y, se, k = 1) {
  at(g, x - 24 * k, y, 48 * k, 70 * k, (t) => {
    const br = ramp("#9a6644"), L = ramp(LEAF[se] || LEAF.spring), c = 24 * k;
    box(t, c - 3, 30 * k, 6, 40 * k, br, { hi: false }); R(t, c - 2, 30 * k, 2, 40 * k, br.l);
    if (se === "winter") { for (const [dx, dy] of [[-10, 20], [10, 18], [-4, 10], [6, 8]]) R(t, c + dx, dy * k, 8, 2, br.b); R(t, c - 12, 18 * k, 24, 2, "#ffffff"); return; }
    for (const [dx, dy, r] of [[0, 18, 18], [-14, 26, 12], [14, 26, 12], [-8, 8, 11], [8, 9, 11]]) E(t, c + dx * k + 1, dy * k + 1, r * k, r * k * 0.85, L.d);
    for (const [dx, dy, r] of [[0, 18, 18], [-14, 26, 12], [14, 26, 12], [-8, 8, 11], [8, 9, 11]]) E(t, c + dx * k - 1, dy * k - 1, r * k - 2, r * k * 0.85 - 2, L.b);
    for (let i = 0; i < 26; i++) { const a = i * 2.4, rr = Math.sqrt(i / 26) * 18 * k; R(t, Math.round(c + Math.cos(a) * rr * 1.2), Math.round(18 * k + Math.sin(a) * rr * 0.8), 2, 2, i % 2 ? L.l : L.h); }
  });
}
function picketRow(g, y, w0, w1, se) {
  at(g, w0, y, w1 - w0, 22, (t) => {
    const r = ramp("#fffaf2"); box(t, 0, 7, w1 - w0, 3, r); box(t, 0, 15, w1 - w0, 3, r);
    for (let x = 1; x < w1 - w0 - 3; x += 8) { box(t, x, 3, 6, 19, r); R(t, x + 1, 1, 4, 2, r.b); P(t, x + 2, 0, r.b); if (se === "winter") R(t, x, 1, 6, 2, "#ffffff"); }
  });
}

export const SCENES_NEW = {
  park(g, se) {
    sky(g, 100); cloud(g, 10, 14); cloud(g, 78, 22);
    const bush = ramp(se === "winter" ? "#e6eef8" : "#6cc96a");
    for (let x = -6; x < W; x += 16) { E(g, x + 8, 92, 11, 8, bush.d); E(g, x + 7, 90, 9, 6, bush.b); E(g, x + 4, 87, 4, 3, bush.l); }
    picketRow(g, 84, 0, W, se);
    const gr = ramp(se === "winter" ? "#eef3fa" : "#8fd07a"); R(g, 0, 104, W, H - 104, gr.b); R(g, 0, 104, W, 2, gr.l);
    for (let x = 3; x < W; x += 7) R(g, x, 110 + (x % 5) * 7, 1, 3, gr.d);
    puffTree(g, 12, 34, se, 1.1); puffTree(g, 110, 30, se, 1.1);
    // khăn picnic caro hồng + giỏ có nơ
    at(g, 6, 128, 60, 14, (t) => { for (let y = 0; y < 3; y++) for (let x = 0; x < 8; x++) R(t, x * 7 + y * 2, y * 4 + 2, 7, 4, (x + y) % 2 ? "#fff6ee" : "#ff9fb8"); R(t, 0, 13, 62, 1, "#e0708f"); }, { outline: false });
    at(g, 88, 116, 26, 22, (t) => { const b = ramp("#d9a066"), p = ramp("#ff8fab"); for (let i = 0; i < 16; i++) P(t, 5 + i, 6 - Math.round(Math.sin(i / 15 * Math.PI) * 6), b.d); box(t, 0, 8, 26, 14, b); for (let x = 3; x < 24; x += 4) R(t, x, 10, 1, 11, b.d); E(t, 9, 9, 4, 3, p.b); E(t, 17, 9, 4, 3, p.b); ball(t, 13, 9, 2, 2, p); });
    if (se !== "winter") for (const [x, y, c] of [[8, 112, "#ff9fb8"], [112, 112, "#fff6ee"], [70, 118, "#ffd36b"], [30, 120, "#c9b6ff"], [100, 146, "#ff9fb8"]]) bloom(g, x, y, c);
  },
  street(g, se) {
    sky(g, 60); cloud(g, 60, 6);
    // ba toà: kem đào, xanh bạc hà, tím
    at(g, 0, 16, 40, 104, (t) => { const w = ramp("#ffd6b8"); R(t, 0, 0, 40, 104, w.b); for (let y = 6; y < 104; y += 6) R(t, 0, y, 40, 1, w.d); for (const y of [12, 48]) { box(t, 6, y, 12, 18, ramp("#fffaf2")); R(t, 8, y + 2, 8, 14, "#bfe3f5"); box(t, 24, y, 12, 18, ramp("#fffaf2")); R(t, 26, y + 2, 8, 14, "#bfe3f5"); } box(t, 4, 32, 34, 4, ramp("#b07a50")); for (let i = 6; i < 36; i += 6) bloom(t, i, 29, "#ff8fb8"); });
    at(g, 40, 6, 44, 114, (t) => { const w = ramp("#a8ddd0"); R(t, 0, 0, 44, 114, w.b); for (let x = 0; x < 44; x += 6) R(t, x, 0, 1, 114, w.d); box(t, -2, 0, 48, 6, ramp("#3aa3b0")); for (const x of [6, 26]) { box(t, x, 14, 12, 18, ramp("#fffaf2")); R(t, x + 2, 16, 8, 14, "#bfe3f5"); } box(t, 6, 64, 32, 50, ramp("#fffaf2")); glass(t, 9, 68, 14, 30, "#cfeaf5"); box(t, 25, 70, 10, 44, ramp("#4fb7c3")); for (let i = 0; i < 48; i += 8) { R(t, -2 + i, 52, 4, 8, "#ff8fab"); R(t, 2 + i, 52, 4, 8, "#fff6ea"); E(t, i, 60, 2, 2, "#ff8fab"); E(t, i + 4, 60, 2, 2, "#fff6ea"); } });
    at(g, 84, 22, 36, 98, (t) => { const w = ramp("#ddd0f6"); R(t, 0, 0, 36, 98, w.b); for (let y = 6; y < 98; y += 6) R(t, 0, y, 36, 1, w.d); for (const y of [10, 44]) { box(t, 6, y, 10, 16, ramp("#fffaf2")); R(t, 8, y + 2, 6, 12, "#bfe3f5"); box(t, 22, y, 10, 16, ramp("#fffaf2")); R(t, 24, y + 2, 6, 12, "#bfe3f5"); } });
    // vỉa hè, đèn đường, bảng menu, chậu cây
    const tl = ramp("#d8d2de"); R(g, 0, 120, W, 30, tl.b); for (let y = 120; y < H; y += 8) for (let x = (y / 8 % 2) * 8; x < W; x += 16) { R(g, x, y, 16, 1, tl.l); R(g, x + 15, y, 1, 8, tl.d); }
    R(g, 0, 120, W, 2, "rgba(90,80,110,.25)");
    at(g, 100, 46, 14, 96, (t) => { const p = ramp("#4b5280"); box(t, 5, 16, 4, 76, p, { hi: false }); box(t, 2, 90, 10, 6, p); box(t, 1, 4, 12, 4, p); R(t, 2, 8, 10, 10, "#ffe7a6"); R(t, 3, 9, 3, 8, "#fff6d0"); box(t, 2, 18, 10, 2, p); });
    at(g, 4, 114, 18, 26, (t) => { const lf = ramp("#5cbf7a"); ball(t, 9, 8, 8, 7, lf); const p = ramp("#fff6ee"); box(t, 2, 14, 14, 12, p); }, { floor: [2, 16] });
    at(g, 22, 120, 16, 20, (t) => { const wd = ramp("#a8704a"); for (let i = 0; i < 20; i++) { P(t, 2 + Math.round(i * 0.1), i, wd.b); P(t, 13 - Math.round(i * 0.1), i, wd.d); } box(t, 1, 0, 14, 13, ramp("#4a4458")); R(t, 4, 3, 8, 1, "#fff6ea"); R(t, 4, 6, 6, 1, "#fff6ea"); });
  },
  cafe(g) {
    // tường sọc kem hồng, ốp gỗ dưới, sàn gỗ
    const w = ramp("#ffe6dc"); R(g, 0, 0, W, 104, w.b); for (let x = 0; x < W; x += 10) { R(g, x, 0, 5, 104, w.l); R(g, x + 5, 0, 1, 104, w.d); }
    const wd = ramp("#b07a50"); R(g, 0, 80, W, 30, wd.b); R(g, 0, 80, W, 2, wd.l); for (let x = 0; x < W; x += 14) { R(g, x, 84, 1, 24, wd.d); R(g, x + 1, 84, 1, 24, wd.l); }
    const fl = ramp("#e2b486"); R(g, 0, 110, W, 40, fl.b); for (let y = 110; y < H; y += 6) R(g, 0, y, W, 1, fl.d); R(g, 0, 110, W, 2, "rgba(120,60,40,.25)");
    // dây đèn tròn + dây leo góc trái
    g.strokeStyle = "#8a6a5a"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 6); g.quadraticCurveTo(60, 20, 120, 6); g.stroke();
    for (let i = 0; i < 6; i++) { const x = 8 + i * 21, y = 9 + Math.round(Math.sin((x / 120) * Math.PI) * 6); at(g, x - 3, y, 7, 8, (t) => { ball(t, 3, 4, 3, 3.5, ramp("#ffe7a6")); }); }
    const lv = ramp("#5cbf7a"); for (let i = 0; i < 9; i++) { E(g, 4 + (i % 2) * 4, 4 + i * 8, 4, 3, i % 2 ? lv.b : lv.d); }
    // cửa sổ vòm gỗ
    at(g, 18, 18, 40, 52, (t) => { const fr = ramp("#a8704a"); E(t, 20, 14, 20, 14, fr.b); box(t, 0, 14, 40, 38, fr); E(t, 20, 15, 16, 11, "#cfeaf5"); glass(t, 4, 15, 32, 33, "#cfeaf5"); R(t, 19, 4, 3, 44, fr.b); R(t, 4, 28, 32, 2, fr.b); box(t, -3, 48, 46, 4, fr); });
    // bảng đen menu có cốc
    at(g, 86, 22, 30, 36, (t) => { const fr = ramp("#a8704a"); box(t, 0, 0, 30, 36, fr); R(t, 3, 3, 24, 30, "#4a4458"); box(t, 9, 9, 10, 8, ramp("#fff6ea")); R(t, 19, 11, 3, 4, "#fff6ea"); R(t, 6, 22, 18, 1, "#fff6ea"); R(t, 6, 26, 12, 1, "#fff6ea"); heart(t, 20, 26, 1, "#ff8fab"); });
    // ghế mây hồng + bàn tròn có tách trà và bình hoa
    at(g, 52, 92, 30, 50, (t) => { const r = ramp("#ffb3c6"), m = ramp("#d9a066"); E(t, 15, 10, 13, 10, r.b); for (let y = 4; y < 18; y += 4) R(t, 5, y, 20, 1, r.d); box(t, 3, 20, 24, 6, r); for (const x of [4, 24]) { box(t, x, 26, 2, 24, m, { hi: false }); } R(t, 4, 38, 22, 2, m.d); }, { floor: [3, 27] });
    at(g, 86, 98, 34, 44, (t) => { const m = ramp("#e9c48a"); E(t, 17, 6, 16, 4, m.b); R(t, 1, 6, 32, 3, m.d); box(t, 15, 9, 4, 30, m, { hi: false }); box(t, 9, 39, 16, 4, m); box(t, 4, -2, 9, 6, ramp("#ffc2d1")); R(t, 12, -1, 2, 3, "#ffc2d1"); box(t, 20, -4, 6, 8, ramp("#fffaf2")); for (const [x, y] of [[18, -9], [23, -10], [26, -7], [21, -6]]) bloom(t, x, y, "#ff9fb8"); }, { floor: [8, 26] });
  },
  sea(g) {
    sky(g, 74); cloud(g, 66, 12);
    at(g, 10, 6, 24, 24, (t) => { const s = ramp("#ffd86b"); ball(t, 12, 12, 7, 7, s); for (const [x, y] of [[12, 0], [12, 21], [0, 12], [21, 12], [3, 3], [19, 3], [3, 19], [19, 19]]) R(t, x, y, 3, 3, s.l); });
    const sea = ramp("#4fb7c3"); R(g, 0, 74, W, 34, sea.b); R(g, 0, 74, W, 2, sea.d); for (let y = 80; y < 108; y += 6) for (let x = (y % 12) * 2; x < W; x += 20) R(g, x, y, 8, 1, sea.h);
    for (let x = 0; x < W; x += 12) { E(g, x + 6, 108, 7, 3, "#ffffff"); }
    const sd = ramp("#f1dcae"); R(g, 0, 110, W, 40, sd.b); for (let i = 0; i < 40; i++) P(g, (i * 37) % W, 114 + (i * 13) % 34, i % 2 ? sd.d : sd.h);
    // ô dù sọc hồng + ghế bố sọc
    at(g, -14, 36, 64, 76, (t) => { const p = ramp("#ff9fb8"), c = ramp("#fff6ea"); for (let j = 0; j < 20; j++) { const hw = 6 + j * 1.4; for (let x = Math.round(32 - hw); x < Math.round(32 + hw); x++) P(t, x, j, Math.floor((x - 32 + 40) / 8) % 2 ? p.b : c.b); } R(t, 3, 20, 58, 2, p.d); box(t, 30, 20, 3, 56, ramp("#c98d5e"), { hi: false }); });
    at(g, 6, 108, 46, 34, (t) => { const wd = ramp("#c98d5e"), p = ramp("#ff9fb8"); for (let i = 0; i < 30; i++) { R(t, 6 + i, 4 + Math.round(i * 0.6), 1, 3, wd.b); R(t, 14 + i, 30 - Math.round(i * 0.7), 2, 1, wd.d); } for (let i = 0; i < 22; i++) R(t, 8 + i, 6 + Math.round(i * 0.6), 1, 12, Math.floor(i / 4) % 2 ? p.b : "#fff6ea"); R(t, 30, 24, 14, 2, wd.b); });
    at(g, 92, 132, 14, 10, (t) => { const s = ramp("#ffc2b0"); for (let i = 0; i < 7; i++) R(t, 1 + i, 9 - Math.round(Math.sin(i / 6 * Math.PI) * 8), 1, Math.round(Math.sin(i / 6 * Math.PI) * 8) + 1, s.b); for (let i = 0; i < 7; i++) R(t, 7 + i, 9 - Math.round(Math.sin(i / 6 * Math.PI) * 8), 1, Math.round(Math.sin(i / 6 * Math.PI) * 8) + 1, s.l); for (let i = 2; i < 13; i += 3) R(t, i, 4, 1, 6, s.d); });
  },
  night(g) {
    // sân khấu tím: khung giàn, dây cờ, đèn rọi, sàn caro, bóng đèn mép sân khấu
    R(g, 0, 0, W, 112, "#3a2a58"); for (let x = 0; x < W; x += 12) R(g, x, 18, 6, 94, "#433063");
    const tr = ramp("#7a6a98"); box(g, 0, 0, W, 8, tr); box(g, 0, 8, 6, 104, tr); box(g, W - 6, 8, 6, 104, tr); for (let x = 2; x < W; x += 8) { P(g, x, 3, tr.dd); P(g, x + 4, 5, tr.dd); }
    for (let i = 0; i < 6; i++) at(g, 6 + i * 19, 1, 6, 6, (t) => ball(t, 3, 3, 2.5, 2.5, ramp("#ffe7a6")));
    for (let x = 8; x < W - 8; x += 13) { const col = ["#ffd36b", "#ff9fb8", "#c9b6ff", "#ffb38a"][(x / 13 | 0) % 4], r = ramp(col); for (let j = 0; j < 7; j++) R(g, x + j, 10 + j, 12 - 2 * j, 1, j < 2 ? r.l : r.b); }
    g.save(); g.globalAlpha = 0.28; g.fillStyle = "#e8d0ff";
    for (const [x0, x1, x2] of [[22, 4, 52], [60, 34, 86], [98, 70, 116]]) { g.beginPath(); g.moveTo(x0 - 3, 22); g.lineTo(x0 + 3, 22); g.lineTo(x2, 112); g.lineTo(x1, 112); g.fill(); }
    g.restore();
    for (const x of [22, 60, 98]) at(g, x - 6, 14, 12, 12, (t) => { const s = ramp("#9a8ac8"); box(t, 2, 0, 8, 9, s); E(t, 6, 10, 4, 2, "#fff4d0"); });
    for (const [x, y] of [[18, 52], [100, 40], [86, 70], [30, 80]]) { R(g, x, y - 2, 1, 5, "#fff1a8"); R(g, x - 2, y, 5, 1, "#fff1a8"); }
    const a = ramp("#c9a8f0"), b2 = ramp("#a888e0"); for (let y = 112, k = 0; y < 142; y += 6, k++) for (let x = (k % 2) * 12 - 12; x < W; x += 24) { R(g, x, y, 12, 6, a.b); R(g, x + 12, y, 12, 6, b2.b); R(g, x, y, 12, 1, a.l); }
    R(g, 0, 140, W, 10, "#2e2240"); for (let x = 6; x < W; x += 16) at(g, x, 140, 7, 7, (t) => ball(t, 3, 3, 3, 3, ramp("#ffe7a6")));
  },
  garden(g, se) {
    sky(g, 96); cloud(g, 4, 10); cloud(g, 86, 16);
    const bush = ramp(se === "winter" ? "#e6eef8" : "#5cbf7a"); for (let x = -6; x < W; x += 14) { E(g, x + 7, 94, 10, 9, bush.d); E(g, x + 6, 92, 8, 7, bush.b); }
    picketRow(g, 86, 0, 30, se); picketRow(g, 86, 90, W, se);
    const gr = ramp(se === "winter" ? "#eef3fa" : "#8fd07a"); R(g, 0, 104, W, H - 104, gr.b); R(g, 0, 104, W, 2, gr.l);
    // lối đá kem thu dần về phía sau
    const st = ramp("#f2e4d8"); for (let y = 104, k = 0; y < H; y += 6, k++) { const hw = 14 + (y - 104) * 0.5; for (let x = Math.round(60 - hw); x < 60 + hw; x += 10) { R(g, x + (k % 2) * 5, y, 9, 5, st.b); R(g, x + (k % 2) * 5, y, 9, 1, st.l); R(g, x + (k % 2) * 5 + 8, y, 1, 5, st.d); } }
    // vòm hoa hồng có voan kem
    at(g, 14, 20, 92, 92, (t) => {
      const v = ramp("#fff1e6"), lf = ramp("#5cbf7a");
      for (let i = 0; i <= 40; i++) { const a = Math.PI * i / 40, x = Math.round(46 - Math.cos(a) * 40), y = Math.round(36 - Math.sin(a) * 32); R(t, x - 2, y, 5, 4, "#fffaf2"); }
      box(t, 4, 36, 5, 56, ramp("#fffaf2"), { hi: false }); box(t, 83, 36, 5, 56, ramp("#fffaf2"), { hi: false });
      for (let i = 0; i < 18; i++) { R(t, 10 + Math.round(Math.sin(i / 3) * 3), 34 + i * 3, 8, 3, i % 3 ? v.b : v.d); R(t, 74 - Math.round(Math.sin(i / 3) * 3), 34 + i * 3, 8, 3, i % 3 ? v.b : v.d); }
      for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14, x = 46 - Math.cos(a) * 40, y = 36 - Math.sin(a) * 32; E(t, x, y, 5, 4, lf.b); }
      for (let i = 0; i <= 10; i++) { const a = Math.PI * (i + 0.5) / 11, x = 46 - Math.cos(a) * 40, y = 36 - Math.sin(a) * 32; ball(t, x, y - 1, 4, 3.5, ramp(i % 3 ? "#ff9fb8" : "#ffc2d1")); }
    });
    for (const x of [6, 112]) at(g, x - 8, 118, 16, 22, (t) => { const lf = ramp("#5cbf7a"); ball(t, 8, 10, 8, 9, lf); for (const [dx, dy] of [[3, 6], [9, 4], [6, 12]]) bloom(t, dx, dy, "#fff6ee"); }, {});
    for (const [x, y] of [[48, 128], [70, 138], [56, 146]]) R(g, x, y, 2, 1, "#ffb3cf");
  },
};
