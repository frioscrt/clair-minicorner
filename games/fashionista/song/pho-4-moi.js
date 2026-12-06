// Bản vẽ lại phố Boho Beach theo tờ tham khảo 15 (tham-khao/canh-2/15-boho-beach.jpg) và 15b (15b-sandy-toes.png). Vẽ lại 07/12/2026.
// Bản cũ là drawBeach trong song/pho-4.js, giữ nguyên (chọn ở Menu > Hình cảnh). Dùng lại nền, cổng, chòi Willow, cây dừa, võng,
// lửa trại, ghế cứu hộ của bản cũ; vẽ mới hai mặt tiền DRIFTWOOD và SANDY TOES. Giữ đúng vùng chạm và ô sáng ban đêm
// (cửa sổ Driftwood 348,98,184,46; cửa sổ Sandy Toes 796,108,128,44; kính cửa Sandy Toes SANDY_DOOR±15, 103–125).
import { R, P, E, box, inset, ball, ramp, put, glass, heart } from "./ve.js";
import { pixText, pixWidth, snowCap } from "./pho.js";
import { RH, B } from "./phong.js";
import { BBW, DRIFT_SIGN_X, SANDY_SIGN_X, DRIFT_DOOR, SANDY_DOOR, LANTERNS, planks, thatch, lanterns, palm, driftSign, tiki, plantHanger, ground, beachGate, palms, beachEnd, dressForm } from "./pho-4.js";

const DRIFT = "#b9a388", STRAW = "#d9b06a", TEAL = "#3fa3a0", CORAL = "#f08a7a", TERRA = "#c9734a", SAGE = "#8fae7a", CREAM = "#fff3e0", ROPE = "#c9a46a";
function at(g, x, y, w, h, fn, o) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }

// vỏ sò quạt nhỏ (trang trí bảng tên)
function shell(t, x, y, c = "#f6b8a8") { const r = ramp(c); for (let i = 0; i < 7; i++) { const h = 4 + Math.round(Math.sin(i / 6 * Math.PI) * 3); R(t, x + i, y + 7 - h, 1, h, i % 2 ? r.b : r.l); } R(t, x + 2, y + 7, 3, 2, r.d); }
// bảng tên mép lượn có hai vỏ sò (tờ 15b: SANDY TOES)
function scallopSign(g, cx, y, text, col, base = "#fff3e6") {
  const tw = pixWidth(text, 2), w = tw + 40, x = Math.round(cx - w / 2);
  at(g, x, y, w, 24, (t) => {
    const c = ramp(base), co = ramp(col);
    box(t, 0, 0, w, 24, ramp(co.l)); box(t, 2, 2, w - 4, 20, c); E(t, 0, 12, 4, 9, ramp(co.l).b); E(t, w, 12, 4, 9, ramp(co.l).b);
    shell(t, 6, 7, col); shell(t, w - 13, 7, col);
    pixText(t, text, 20, 8, co.dd, 2); pixText(t, text, 20, 7, co.d, 2);
  }, { drop: true });
}
// chuông gió vỏ sò treo cạnh cửa sổ
function windChime(g, x, y) {
  at(g, x - 10, y, 20, 40, (t) => {
    const wd = ramp("#a8805a"); for (let i = 0; i < 10; i++) { P(t, 10 - i, i, wd.b); P(t, 10 + i, i, wd.b); } box(t, 0, 9, 20, 2, wd);
    for (const [dx, l] of [[3, 14], [8, 22], [13, 18], [17, 12]]) { R(t, dx, 11, 1, l, ROPE); ball(t, dx, 12 + l, 2.5, 2, ramp("#f6e0d0"), false); }
    E(t, 10, 20, 5, 4, "#fff6ea");
  });
}

// ---------- DRIFTWOOD (334–640): nhà ván quét vôi, mái lá cọ dày, mái hiên sọc san hô, cửa sổ hai ma-nơ-canh ----------
function driftwoodNew(g, season) {
  const winter = season === "winter", tq = ramp(TEAL), wt = ramp("#fffaf2");
  planks(g, 334, 40, 306, 120, "#f8efe2");
  thatch(g, 324, 650, 4, 40, winter);
  // bảng tên gỗ trôi dạt có vỏ sò, treo dưới mái
  const s = "SUNNY DRIFTWOOD", sw = pixWidth(s, 2), w = sw + 30, x = Math.round(DRIFT_SIGN_X - w / 2);
  at(g, x, 44, w, 26, (t) => {
    const dw = ramp(DRIFT); box(t, 0, 2, w, 22, dw); E(t, 0, 13, 4, 9, dw.b); E(t, w, 13, 4, 9, dw.b);
    for (let i = 8; i < w - 6; i += 13) R(t, i, 6 + (i % 4), 6, 1, dw.d);
    pixText(t, s, 15, 9, "#2f6a68", 2); shell(t, 4, 9); shell(t, w - 11, 9);
  }, { drop: true });
  // mái hiên sọc san hô–kem mép lượn (tờ 15)
  at(g, 340, 78, 198, 18, (t) => {
    const a = ramp(CORAL), b = ramp(CREAM);
    for (let i = 0; i < 198; i += 16) { R(t, i, 3, 8, 11, a.b); R(t, i + 8, 3, 8, 11, b.b); R(t, i, 3, 8, 2, a.l); R(t, i + 8, 12, 8, 2, b.d); E(t, i + 4, 14, 4, 3, a.b); E(t, i + 12, 14, 4, 3, b.b); }
    box(t, -2, 0, 202, 4, ramp("#a8805a"));
  }, { drop: true });
  if (winter) snowCap(g, 340, 79, 198);
  // cửa sổ trưng bày khung gỗ trôi dạt: rèm ren kem, hai ma-nơ-canh (váy hoa san hô, váy tầng xanh lá), mũ rơm, chậu cây
  at(g, 344, 94, 192, 54, (t) => {
    const fr = ramp(DRIFT); box(t, 0, 0, 192, 54, fr); R(t, 4, 4, 184, 46, "#fbf1e2");
    for (let i = 0; i < 12; i++) for (let y = 4; y < 4 + (i < 6 ? 46 : 46 - (i - 6) * 5); y += 3) { P(t, 4 + i, y + (i % 2), i % 3 ? CREAM : "#e8d8c0"); P(t, 187 - i, y + (i % 2), i % 3 ? CREAM : "#e8d8c0"); }
    for (let i = 0; i < 14; i++) { P(t, 150 + i, 40 - i * 2, "#ffffff"); P(t, 151 + i, 40 - i * 2, "rgba(255,255,255,.6)"); }
  }, { drop: true });
  dressForm(g, 410, CORAL, CREAM); dressForm(g, 462, SAGE, "#ffe48a");
  for (let i = 0; i < 8; i++) R(g, 400 + (i * 7) % 22, 116 + (i * 5) % 16, 2, 2, "#fff6ea");   // hoa nhí trên váy san hô
  at(g, 492, 122, 26, 14, (t) => { const s2 = ramp(STRAW); E(t, 13, 10, 13, 3, s2.b); E(t, 13, 6, 7, 5, s2.b); R(t, 6, 7, 14, 2, CORAL); });
  R(g, 342, 146, 196, 4, ramp(DRIFT).b); R(g, 342, 146, 196, 1, ramp(DRIFT).l);
  for (const px of [352, 424, 498]) at(g, px, 140, 26, 20, (t) => { const lf = ramp(winter ? "#6f8f7a" : "#5f9a52"); ball(t, 13, 6, 12, 6, lf); if (!winter) for (let i = 0; i < 4; i++) R(t, 4 + i * 5, 3 + (i % 2), 2, 2, i % 2 ? "#ff9fb8" : "#ffe48a"); box(t, 3, 10, 20, 10, ramp(TERRA)); }, { floor: [3, 23] });
  // cửa vòm xanh ngọc có ô kính tròn, tay nắm vỏ sò
  at(g, DRIFT_DOOR - 26, 78, 52, 82, (t) => {
    const fr = ramp("#fffaf2"), c = 26;
    for (let y = 0; y < 82; y++) { const dy = 26 - y, hw = dy > 0 ? Math.round(Math.sqrt(Math.max(0, 1 - (dy / 26) ** 2)) * 26) : 26; R(t, c - hw, y, hw * 2, 1, fr.b); }
    for (let y = 6; y < 82; y++) { const dy = 27 - y, hw = dy > 0 ? Math.round(Math.sqrt(Math.max(0, 1 - (dy / 21) ** 2)) * 21) : 21; if (hw > 0) { R(t, c - hw, y, hw * 2, 1, (y - 6) % 9 === 8 ? tq.d : tq.b); P(t, c - hw, y, tq.l); P(t, c + hw - 1, y, tq.d); } }
    E(t, c, 22, 10, 10, ramp("#e9c060").b); E(t, c, 22, 8, 8, "#cfe8f0"); R(t, c - 1, 14, 2, 16, ramp("#e9c060").b); R(t, c - 8, 21, 16, 2, ramp("#e9c060").b); P(t, c - 5, 17, "#ffffff");
    ball(t, c + 14, 50, 2.5, 2, ramp("#f6c8b8"), false);
  });
  // ván lướt sóng dựng cạnh cửa
  for (let y = 76; y < 158; y++) { const k = (y - 76) / 82, hw2 = Math.round(7 * Math.sin(Math.min(1, k * 1.3) * Math.PI * 0.5 + 0.2)); R(g, 624 - hw2, y, hw2 * 2 + 1, 1, y % 30 < 4 ? CORAL : "#fff0d8"); P(g, 624 - hw2, y, "#b98a7a"); P(g, 624 + hw2, y, "#b98a7a"); }
  R(g, 624, 78, 1, 78, TEAL);
  plantHanger(g, 346, 44, 18); plantHanger(g, 630, 44, 22);
  R(g, 330, 156, 314, 4, ramp(DRIFT).d);
}

// ---------- SANDY TOES (780–1032) theo tờ 15b: tường sọc san hô–trắng, mái tôn xanh ngọc, bảng lượn vỏ sò, mái hiên sọc,
// cửa sổ thùng gỗ đầy giày dép, chuông gió vỏ sò, cửa vòm xanh ngọc ô kính tròn, chậu cây cói ----------
function sandyToesNew(g, season) {
  const winter = season === "winter", cr = ramp(CORAL), wt = ramp("#fffaf2");
  at(g, 782, 40, 246, 120, (t) => {
    for (let x = 0; x < 246; x += 16) { R(t, x, 0, 8, 120, cr.l); R(t, x + 8, 0, 8, 120, wt.b); R(t, x + 7, 0, 1, 120, cr.b); R(t, x + 15, 0, 1, 120, wt.d); }
    box(t, 0, 112, 246, 8, ramp("#e8d8c8"));
  }, { outline: false });
  // mái tôn sóng xanh ngọc
  at(g, 770, 8, 270, 42, (t) => {
    const rf = ramp("#4fb7b0");
    for (let y = 2; y < 38; y++) { const ins = Math.round((38 - y) * 0.7); R(t, ins, y, 270 - ins * 2, 1, rf.b); }
    for (let x = 4; x < 266; x += 7) for (let y = 3; y < 38; y++) { const ins = Math.round((38 - y) * 0.7); if (x > ins && x < 270 - ins) { P(t, x, y, rf.l); P(t, x + 3, y, rf.d); } }
    box(t, -2, 36, 274, 6, wt);
  });
  if (winter) snowCap(g, 798, 9, 214);
  scallopSign(g, SANDY_SIGN_X, 52, "SANDY TOES", CORAL);
  // mái hiên sọc san hô–kem mép lượn
  at(g, 788, 82, 146, 20, (t) => {
    const a = ramp(CORAL), b = ramp("#fff3e6");
    for (let i = 0; i < 146; i += 16) { R(t, i, 3, 8, 12, a.b); R(t, i + 8, 3, 8, 12, b.b); R(t, i, 3, 8, 2, a.l); E(t, i + 4, 15, 4, 3, a.b); E(t, i + 12, 15, 4, 3, b.b); R(t, i + 9, 13, 6, 1, b.d); }
    box(t, -2, 0, 150, 4, ramp("#a8805a"));
  }, { drop: true });
  if (winter) snowCap(g, 788, 83, 146);
  // cửa sổ trưng bày: khung gỗ, hai tầng thùng gỗ, giày dép
  at(g, 792, 104, 136, 52, (t) => {
    const fr = ramp("#a8805a"), cb = ramp("#c99a6e");
    box(t, 0, 0, 136, 52, fr); R(t, 4, 4, 128, 44, "#f0e2cc");
    for (const y of [22, 44]) { box(t, 4, y, 128, 4, cb); for (const x of [46, 90]) box(t, x, y - 18, 3, 18, cb, { hi: false }); }
    const kinds = [["#fff6ea", 0], [CORAL, 1], ["#9fdcd2", 1], ["#e8c08a", 2], ["#f6c8b8", 2], ["#e8c08a", 0]];
    kinds.forEach(([c, k], i) => { const row = i < 3 ? 0 : 1, x = 10 + (i % 3) * 44, y = row ? 34 : 12, r = ramp(c);
      for (const dx of [0, 14]) { if (k === 0) { R(t, x + dx, y + 4, 12, 4, r.b); R(t, x + dx, y + 2, 6, 3, r.b); R(t, x + dx, y + 7, 12, 2, "#fffaf2"); R(t, x + dx + 1, y + 3, 3, 1, r.l); }
        else if (k === 1) { R(t, x + dx, y + 7, 12, 2, "#a8805a"); R(t, x + dx + 2, y + 3, 2, 4, r.b); R(t, x + dx + 7, y + 3, 2, 4, r.b); R(t, x + dx + 2, y + 3, 7, 2, r.b); }
        else { R(t, x + dx, y + 5, 12, 3, "#d9b06a"); R(t, x + dx, y + 7, 12, 1, "#b08a4a"); R(t, x + dx + 1, y + 2, 9, 3, r.b); R(t, x + dx + 1, y + 2, 9, 1, r.l); } } });
    for (let i = 0; i < 12; i++) P(t, 116 + Math.round(i * 0.5), 6 + i * 3, "rgba(255,255,255,.6)");
  }, { drop: true });
  windChime(g, 780, 64);
  // cửa vòm xanh ngọc, ô kính tròn khung vàng, tay nắm vàng
  at(g, SANDY_DOOR - 26, 90, 52, 70, (t) => {
    const fr = ramp("#fffaf2"), tq = ramp("#4fb7b0"), gd = ramp("#e9c060"), c = 26;
    for (let y = 0; y < 70; y++) { const dy = 24 - y, hw = dy > 0 ? Math.round(Math.sqrt(Math.max(0, 1 - (dy / 24) ** 2)) * 26) : 26; R(t, c - hw, y, hw * 2, 1, fr.b); }
    for (let y = 5; y < 70; y++) { const dy = 25 - y, hw = dy > 0 ? Math.round(Math.sqrt(Math.max(0, 1 - (dy / 20) ** 2)) * 21) : 21; if (hw > 0) { R(t, c - hw, y, hw * 2, 1, (y - 5) % 8 === 7 ? tq.d : tq.b); P(t, c - hw, y, tq.l); P(t, c + hw - 1, y, tq.d); } }
    E(t, c, 24, 11, 11, gd.b); E(t, c, 24, 9, 9, "#cfe8f0"); R(t, c - 1, 15, 2, 18, gd.b); R(t, c - 9, 23, 18, 2, gd.b); P(t, c - 5, 19, "#ffffff"); P(t, c - 4, 18, "#ffffff");
    for (const y of [42, 54]) R(t, c - 15, y, 30, 1, tq.d);
    ball(t, c + 15, 46, 2.5, 2.5, gd);
  });
  // chậu cây cói cạnh cửa + dây leo bên trái
  at(g, 932, 130, 24, 30, (t) => { const lf = ramp("#5f9a52"), b = ramp("#d9b06a"); for (const [x, y] of [[6, 6], [12, 2], [18, 6], [9, 10], [15, 10]]) { R(t, x, y, 2, 10, lf.b); P(t, x, y, lf.l); } box(t, 3, 14, 18, 16, b); for (let y = 16; y < 30; y += 3) R(t, 4, y, 16, 1, b.d); }, { floor: [3, 21] });
  const lv = ramp(winter ? "#7a9a8a" : "#5f9a52"); for (let i = 0; i < 9; i++) E(g, 790 + (i % 2) * 4, 52 + i * 5, 4, 3, i % 2 ? lv.b : lv.d);
  R(g, 778, 156, 256, 4, ramp("#e8b0a0").dd);
}

export function drawBeachNew(season = "spring") {
  LANTERNS.length = 0;
  const c = document.createElement("canvas"); c.width = BBW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  ground(g, season);
  driftSign(g, 22, "MAP");
  beachGate(g, season);
  tiki(g, 314, winter);
  driftwoodNew(g, season);
  palms(g, season);
  lanterns(g, 672, 758, 52, 8);
  sandyToesNew(g, season);
  tiki(g, 1044, winter);
  beachEnd(g, season);
  palm(g, 1070, 46, 0.4, season);
  return c;
}
