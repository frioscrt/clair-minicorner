// Bản vẽ lại bên trong Maple House (phòng thay đồ, phòng ngủ, vườn) theo tờ tham khảo 6
// (tham-khao/canh-2/6-maple-house.jpg) và luật vẽ chung. Vẽ lại 06/12/2026; bản cũ là drawHouse trong song/nha.js, giữ nguyên.
// Giữ đúng toạ độ bản cũ: cửa ra phố 4–44, cửa SEWING 54–92, GALLERY 98–136, gương 144–180, tủ 188–284,
// 3 bục ma-nơ-canh 312/362/412, đèn thả 120/262, vòm 440–456, phòng ngủ BX–BX+360 (ô kính cửa sổ để trống),
// cửa kính ra vườn BX+360–BX+376, vườn GX–HW (trời để trống), luống hoa 846–966, bồn tắm chim 972–998, xích đu 1006–1058.
import { R, P, E, box, inset, ball, ramp, put, glass, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { RH, B, DX, WINDOW } from "./phong.js";
import { treeNew, bloom } from "./pho-moi.js";

export function at(g, x, y, w, h, fn, o) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }

// sàn gỗ xương cá (tờ: herringbone sáng)
export function herring(g, x0, x1) {
  const a = ramp("#e2b486"), b = ramp("#d6a273");
  R(g, x0, 167, x1 - x0, RH - 167, a.b);
  for (let y = 167, k = 0; y < RH; y += 6, k++) for (let x = x0 - 16 + (k % 2) * 8; x < x1; x += 16) {
    R(g, x, y, 8, 6, a.b); R(g, x, y, 8, 1, a.l); R(g, x + 8, y, 8, 6, b.b); R(g, x + 8, y + 5, 8, 1, b.d); R(g, x + 15, y, 1, 6, b.d);
    if ((x + k) % 5 === 0) P(g, x + 2, y + 2, a.h);
  }
  R(g, x0, 167, x1 - x0, 2, "rgba(120,60,40,.2)");
}
// tường sọc + ốp chân tường + phào; kiểu sọc hay chấm bi
export function wall(g, x, w, base, deco, wains, trim) {
  const r = ramp(base), wr = ramp(wains), tr = ramp(trim);
  R(g, x, 0, w, 162, r.b);
  if (deco === "stripe") for (let i = 0; i < w; i += 14) { R(g, x + i, 0, 7, 148, r.l); R(g, x + i + 7, 0, 1, 148, r.d); }
  else for (let y = 14, k = 0; y < 140; y += 14, k++) for (let i = 6 + (k % 2) * 9; i < w; i += 18) { R(g, x + i, y, 2, 2, ramp(trim).l); }
  R(g, x, 0, w, 7, tr.b); R(g, x, 0, w, 1, tr.d); R(g, x, 2, w, 1, tr.l); R(g, x, 6, w, 1, tr.dd);
  R(g, x, 136, w, 26, wr.b); R(g, x, 135, w, 1, wr.dd); R(g, x, 136, w, 2, wr.h); R(g, x, 138, w, 1, wr.d);
  for (let i = 4; i < w - 30; i += 34) { R(g, x + i, 142, 28, 1, wr.d); R(g, x + i, 142, 1, 16, wr.d); R(g, x + i, 157, 28, 1, wr.l); R(g, x + i + 27, 142, 1, 16, wr.l); }
  R(g, x, 162, w, 5, "#fff6ee"); R(g, x, 162, w, 1, "#ffffff"); R(g, x, 166, w, 1, "#c9967a");
}
// cửa phòng: khung trắng, cánh màu, hai ô lõm, bảng tên trên cửa, hình nhỏ trên cánh
function roomDoor(g, x, name, col, icon) {
  at(g, x, B - 100, 38, 100, (t) => {
    const fr = ramp("#fffaf2"), d = ramp(col);
    box(t, 0, 0, 38, 100, fr); box(t, 3, 4, 32, 96, d); R(t, 33, 4, 2, 96, d.d);
    inset(t, 7, 50, 24, 40, d);
    ball(t, 29, 52, 2, 2, ramp("#ffd86b"));
    icon(t);
  });
  const tw = pixWidth(name, 1);
  at(g, x + 19 - (tw >> 1) - 4, B - 118, tw + 8, 12, (t) => { const c = ramp("#fff6ea"); box(t, 0, 0, tw + 8, 12, c); pixText(t, name, 4, 3, "#5a3a4a", 1); }, { drop: true });
}
// đèn thả chao hồng mép bèo
export function pendant(g, x) {
  at(g, x - 9, 0, 18, 28, (t) => {
    const s = ramp("#ffb8cc");
    R(t, 8, 0, 2, 14, ramp("#b7a2c8").b);
    E(t, 9, 19, 9, 6, s.b); R(t, 0, 19, 18, 3, s.b); E(t, 7, 17, 4, 2, s.l); P(t, 4, 17, s.h);
    for (let i = 0; i < 18; i += 4) E(t, i + 2, 22, 2, 2, s.d);
    R(t, 6, 24, 6, 2, "#fff4d0");
  });
}

export function drawHouseNew(season = "spring", { HW, BX, GX, MANNEQUINS }) {
  const c = document.createElement("canvas"); c.width = HW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  herring(g, 0, GX);

  // ===== phòng thay đồ: tường tím sọc, ốp chân tường tím nhạt =====
  wall(g, 0, 440, "#ece0fb", "stripe", "#ddd0f6", "#c9b6ef");
  // cửa ra phố: vòm trắng, cánh xanh ngọc, ô kính tròn
  at(g, 2, B - 108, 44, 108, (t) => {
    const fr = ramp("#fffaf2"), d = ramp("#4fb7c3");
    E(t, 22, 16, 22, 16, fr.b); R(t, 0, 16, 44, 92, fr.b); R(t, 0, 16, 1, 92, fr.l);
    E(t, 22, 18, 17, 13, d.b); box(t, 5, 18, 34, 90, d); R(t, 37, 18, 2, 90, d.d);
    E(t, 22.5, 32.5, 9, 9, "#e8d6c4"); E(t, 22, 32, 9, 9, ramp("#ffd86b").b); E(t, 22, 32, 7, 7, "#cfeaf5"); R(t, 21, 25, 2, 14, ramp("#ffd86b").b); R(t, 15, 31, 14, 2, ramp("#ffd86b").b);
    inset(t, 9, 54, 26, 20, d); inset(t, 9, 80, 26, 22, d);
    ball(t, 33, 64, 2.5, 2.5, ramp("#ffd86b"));
  });
  at(g, 1, B - 3, 46, 5, (t) => { box(t, 0, 0, 46, 5, ramp("#c9b6ff")); for (let x = 3; x < 44; x += 5) R(t, x, 2, 3, 1, "#f6efff"); });
  roomDoor(g, 54, "SEWING", "#ffaac2", (t) => {
    const sp = ramp("#e0485e"), cr = ramp("#f6e6d6"), st = ramp("#b8bfcf");
    box(t, 9, 12, 12, 3, cr); box(t, 10, 15, 10, 14, sp); box(t, 9, 29, 12, 3, cr); R(t, 16, 22, 9, 1, sp.d);
    // kéo vàng
    const gd = ramp("#e9b949"); E(t, 25, 34, 3, 3, gd.b); E(t, 30, 34, 3, 3, gd.b); E(t, 25, 34, 1.5, 1.5, ramp("#ffaac2").b); E(t, 30, 34, 1.5, 1.5, ramp("#ffaac2").b);
    for (let i = 0; i < 10; i++) { P(t, 26 + Math.round(i * 0.3), 31 - i, st.b); P(t, 29 - Math.round(i * 0.3), 31 - i, st.l); }
  });
  roomDoor(g, 98, "GALLERY", "#ffe08a", (t) => {
    const gd = ramp("#c98d5e"); box(t, 7, 12, 24, 20, gd); R(t, 9, 14, 20, 16, "#bfe8ff"); R(t, 9, 24, 20, 6, "#8fd07a"); E(t, 14, 24, 6, 4, "#6fbf62"); ball(t, 24, 18, 2, 2, ramp("#ffd86b"));
  });
  pendant(g, 120); pendant(g, 262);
  // gương soi đứng khung vàng
  at(g, 144, B - 124, 36, 124, (t) => {
    const gd = ramp("#e9b949");
    E(t, 18, 56, 17, 50, gd.b); E(t, 17, 55, 17, 50, gd.l); E(t, 18, 56, 13, 46, "#dff3fb"); E(t, 18, 56, 10, 42, "#eaf8fd");
    for (let i = 0; i < 26; i++) { P(t, 9 + Math.round(i * 0.3), 40 + i, "#ffffff"); P(t, 12 + Math.round(i * 0.3), 34 + i, "#ffffff"); }
    box(t, 16, 2, 4, 6, gd); ball(t, 18, 3, 3, 3, ramp("#ff9fb8"));
    box(t, 5, 100, 3, 22, gd, { hi: false }); box(t, 28, 100, 3, 22, gd, { hi: false }); box(t, 2, 120, 32, 4, gd);
  }, { floor: [2, 34] });
  // tủ áo mở: khung trắng, nơ hồng trên đỉnh, thanh treo áo, kệ túi + hộp mũ, kệ giày
  at(g, 186, B - 166, 100, 166, (t) => {
    const fr = ramp("#fffaf4"), bk = ramp("#f6e8f2"), sh = ramp("#efdccd");
    E(t, 50, 12, 40, 10, fr.b); box(t, 0, 10, 100, 156, fr); R(t, 2, 12, 96, 1, fr.h);
    R(t, 5, 22, 90, 140, bk.b); R(t, 5, 22, 90, 2, bk.dd); R(t, 5, 22, 2, 140, bk.d);
    const pk = ramp("#ff9fb8"); E(t, 44, 6, 6, 4, pk.b); E(t, 56, 6, 6, 4, pk.b); ball(t, 50, 6, 3, 3, pk); R(t, 46, 9, 2, 5, pk.d); R(t, 53, 9, 2, 5, pk.d);
    // ngăn trái: thanh treo + áo
    box(t, 7, 32, 56, 2, ramp("#c9a27a"));
    ["#ff9fb8", "#ffc2d1", "#9fd0f0", "#c9b6ff", "#fff6ea", "#ffd86b"].forEach((col, i) => {
      const r = ramp(col), x = 9 + i * 9, len = i % 2 ? 40 : 30;
      R(t, x + 3, 30, 2, 3, "#8a7a8a"); box(t, x, 34, 8, len, r); R(t, x, 34, 8, 2, r.l); R(t, x + 1, 36, 6, 1, r.d);
    });
    // ngăn phải: hai kệ, túi tím, hộp mũ hồng, hộp vàng
    box(t, 64, 22, 3, 120, sh);
    box(t, 67, 58, 28, 3, sh); box(t, 67, 96, 28, 3, sh);
    const pu = ramp("#9f8be0"); box(t, 72, 44, 16, 14, pu); R(t, 76, 38, 8, 2, pu.d); R(t, 76, 38, 2, 6, pu.d); R(t, 82, 38, 2, 6, pu.d); ball(t, 80, 50, 1.5, 1.5, ramp("#ffd86b"));
    const hb = ramp("#ffc2d1"); box(t, 69, 80, 18, 16, hb); E(t, 78, 80, 9, 3, hb.l); R(t, 69, 86, 18, 2, hb.d);
    box(t, 86, 86, 9, 10, ramp("#ffd86b"));
    // kệ giày dưới
    box(t, 5, 128, 90, 3, sh); box(t, 5, 150, 90, 3, sh);
    const shoe = (x, y, col) => { const r = ramp(col); box(t, x, y - 6, 9, 6, r); R(t, x + 9, y - 3, 4, 3, r.b); R(t, x, y - 1, 13, 1, r.dd); };
    ["#ff8fab", "#ffd6e2", "#c9b6ff", "#fff6ea", "#e0485e"].forEach((col, i) => shoe(8 + i * 17, 128, col));
    ["#4fb7c3", "#ffd86b", "#8f5f3c", "#9fd0f0", "#ff9fb8"].forEach((col, i) => shoe(8 + i * 17, 150, col));
  }, { floor: [4, 98] });
  // ray đèn rọi + 3 bục tròn đánh số (ma-nơ-canh vẽ trong index.html)
  at(g, 292, 8, 140, 14, (t) => {
    const rl = ramp("#8a8aa0"); box(t, 0, 0, 140, 3, rl);
    for (const x of MANNEQUINS) { const lx = x - 292, sp = ramp("#6a6a88"); box(t, lx - 1, 3, 2, 3, sp); box(t, lx - 4, 5, 8, 6, sp); R(t, lx - 3, 10, 6, 2, "#fff4d0"); }
  });
  MANNEQUINS.forEach((x, i) => {
    at(g, x - 22, B - 6, 44, 14, (t) => {
      const w = ramp("#fffaf4"), s = ramp("#e9b949");
      E(t, 22, 10, 22, 4, w.d); R(t, 0, 4, 44, 6, w.b); E(t, 22, 4, 22, 4, w.l); E(t, 20, 3, 12, 2, w.h);
      box(t, 17, 6, 10, 8, s); pixText(t, String(i + 1), 20, 7, "#7a5a20", 1);
    });
  });

  // ===== vòm ngăn giữa hai phòng =====
  at(g, 440, 0, 16, 167, (t) => { const w = ramp("#fffaf4"); box(t, 0, 0, 16, 167, w); R(t, 3, 0, 1, 160, w.d); R(t, 12, 0, 1, 160, w.l); box(t, -2, 160, 20, 7, ramp("#f6e6d6")); }, { outline: false });

  // ===== phòng ngủ: tường kem chấm hồng, ốp chân tường hồng =====
  wall(g, BX, 360, "#fff2ee", "dots", "#ffd6e0", "#ffc2d1");
  herring(g, BX, BX + 360);
  const { y: wy, w: ww, h: wh } = WINDOW, wx = BX - DX + WINDOW.x;
  at(g, wx - 6, wy - 6, ww + 12, wh + 16, (t) => {
    const fr = ramp("#fff6ee");
    box(t, 0, 0, ww + 12, wh + 12, fr); R(t, 2, 2, ww + 8, 1, fr.d);
    box(t, -3, wh + 8, ww + 18, 6, ramp("#fffaf4")); R(t, -2, wh + 13, ww + 16, 1, "#e6d2c2");
  });
  g.clearRect(wx, wy, ww, wh);
  R(g, wx, wy, ww, 1, "#d9c3b0"); R(g, wx, wy, 1, wh, "#e6d2c2");
  R(g, wx + ww / 2 - 1, wy, 2, wh, "#fff6ee"); R(g, wx + ww / 2 + 1, wy, 1, wh, "#e6d2c2");
  R(g, wx, wy + 30, ww, 2, "#fff6ee"); R(g, wx, wy + 32, ww, 1, "#e6d2c2");
  // cửa kính ra vườn (tờ: cửa đôi kính khung trắng)
  at(g, BX + 360, 0, 16, 167, (t) => {
    const w = ramp("#fffaf4"); box(t, 0, 0, 16, 167, w);
    glass(t, 2, 22, 12, 64, "#cfeaf5"); glass(t, 2, 92, 12, 66, "#cfeaf5"); R(t, 2, 54, 12, 1, w.b); R(t, 2, 124, 12, 1, w.b);
    box(t, 11, 84, 2, 8, ramp("#ffd86b"));
  }, { outline: false });

  // ===== vườn: bụi cây, hàng rào trắng, cỏ, lối đá =====
  const bush = ramp(winter ? "#e6eef8" : "#5fb46a");
  for (let x = GX; x < HW; x += 22) { E(g, x + 12, 126, 16, 12, bush.d); E(g, x + 10, 124, 14, 10, bush.b); E(g, x + 6, 120, 7, 5, bush.l); if (!winter && x % 44 === 0) bloom(g, x + 8, 118, "#fff6ea"); }
  at(g, GX, 122, HW - GX, 40, (t) => {
    const w = ramp("#fffaf2");
    box(t, 0, 14, HW - GX, 3, w); box(t, 0, 30, HW - GX, 3, w);
    for (let x = 2; x < HW - GX; x += 10) { box(t, x, 4, 7, 36, w); R(t, x + 1, 2, 5, 2, w.b); R(t, x + 2, 0, 3, 2, w.b); if (winter) R(t, x, 1, 7, 2, "#ffffff"); }
  }, { outline: false });
  const gr = ramp(winter ? "#eef3fa" : "#8fd07a");
  R(g, GX, 160, HW - GX, RH - 160, gr.b); R(g, GX, 160, HW - GX, 2, gr.l);
  for (let x = GX + 3; x < HW; x += 7) { R(g, x, 164 + (x % 5) * 6, 1, 3, gr.d); if (x % 3 === 0) P(g, x + 2, 166 + (x % 4) * 6, gr.h); }
  for (const [x, y] of [[GX + 8, 184], [GX + 40, 188], [GX + 78, 184], [GX + 118, 190], [GX + 160, 185], [GX + 200, 189]]) at(g, x, y - 5, 20, 9, (t) => { const s = ramp("#d8d2cc"); E(t, 10, 5, 10, 4, s.b); E(t, 9, 4, 7, 2, s.l); });
  // bảng tên MAPLE HOUSE xanh trên cọc
  const nm = "MAPLE HOUSE", nw = pixWidth(nm, 1);
  at(g, GX + 4, 96, nw + 12, 40, (t) => {
    const s = ramp("#4fa77a"), wd = ramp("#a8704a");
    box(t, 4, 14, 3, 26, wd, { hi: false }); box(t, nw + 5, 14, 3, 26, wd, { hi: false });
    box(t, 0, 0, nw + 12, 16, s); pixText(t, nm, 6, 5, s.dd, 1); pixText(t, nm, 6, 4, "#fff6ea", 1);
  });
  // luống hoa trong hộp gỗ, đổi theo mùa
  const fl = { spring: [["#ff8fb8", "#ffd36b", "#ffffff"], "tulip"], summer: [["#ffd36b", "#ff9a3a", "#ffe9a0"], "sun"], autumn: [["#e0603a", "#f0a030", "#c77dff"], "mum"], winter: [["#e0485e", "#ffffff", "#e0485e"], "berry"] }[season];
  at(g, 846, B - 60, 120, 60, (t) => {
    const st = ramp("#3f9e55"), lf = ramp("#4fbf6a");
    for (let i = 0; i < 10; i++) {
      const x = 6 + i * 11, col = ramp(fl[0][i % 3]), base = 46;
      if (fl[1] === "berry") { const p = ramp("#2f7f62"); box(t, x, base - 8, 9, 8, p); R(t, x, base - 10, 9, 3, "#ffffff"); R(t, x + 2, base - 4, 2, 2, col.b); R(t, x + 6, base - 6, 2, 2, col.b); continue; }
      const h = fl[1] === "sun" ? 30 + (i % 2) * 8 : 14 + (i % 3) * 4;
      R(t, x + 4, base - h, 2, h, st.b); R(t, x + 1, base - h / 2, 4, 2, lf.b); R(t, x + 6, base - 4 - h / 3, 4, 2, lf.b);
      if (fl[1] === "tulip") { box(t, x + 2, base - h - 7, 6, 7, col); R(t, x + 2, base - h - 9, 2, 3, col.b); R(t, x + 6, base - h - 9, 2, 3, col.b); }
      else if (fl[1] === "sun") { ball(t, x + 5, base - h - 3, 6, 6, col); ball(t, x + 5, base - h - 3, 2.5, 2.5, ramp("#7a4e30"), false); }
      else { ball(t, x + 5, base - h - 3, 4, 4, col); }
    }
    const wd = ramp("#b07a50"); box(t, 0, 46, 120, 14, wd); R(t, 2, 52, 116, 1, wd.d); for (let x = 30; x < 120; x += 30) R(t, x, 47, 1, 12, wd.d);
  });
  if (season === "autumn") for (const [x, c2] of [[870, "#f0a030"], [930, "#e0603a"], [1000, "#ffd04a"], [1070, "#e0603a"]]) R(g, x, B - 2, 4, 2, c2);
  // bồn tắm chim đá
  at(g, 970, B - 40, 30, 40, (t) => {
    const s = ramp("#e4e0dc"); box(t, 12, 8, 6, 28, s, { hi: false }); R(t, 13, 8, 2, 28, s.l);
    E(t, 15, 6, 15, 5, s.b); E(t, 14, 4, 12, 2, winter ? "#e6f2fa" : "#9fd0f0"); E(t, 15, 37, 8, 3, s.d); R(t, 7, 36, 16, 4, s.b);
  }, { floor: [6, 24] });
  // xích đu gỗ có dây leo, đệm hồng, dây đèn
  at(g, 1002, B - 124, 60, 124, (t) => {
    const wd = ramp("#a8704a"), pk = ramp("#ff9fb8"), lf = ramp(winter ? "#7a9a8a" : "#5cbf7a");
    for (let i = 0; i < 118; i++) { R(t, 6 - Math.round(i * 0.03), 6 + i, 4, 1, i % 2 ? wd.b : wd.l); R(t, 50 + Math.round(i * 0.03), 6 + i, 4, 1, wd.d); }
    box(t, 0, 2, 60, 6, wd);
    for (let x = 4; x < 58; x += 6) { E(t, x, 2, 3, 2, lf.b); if (!winter && x % 12 === 4) bloom(t, x - 1, 0, "#ff8fb8"); }
    R(t, 18, 8, 1, 70, wd.dd); R(t, 42, 8, 1, 70, wd.dd);
    box(t, 14, 78, 32, 6, pk); box(t, 14, 70, 32, 9, pk); R(t, 16, 72, 28, 1, pk.l);
    for (const x of [16, 24, 32, 40]) box(t, x, 4, 4, 3, ramp("#ffe7a6"));   // dây đèn: đúng chỗ đèn đêm (drawHouseLight)
    if (winter) R(t, 0, 0, 60, 2, "#ffffff");
  }, { floor: [4, 56] });
  treeNew(g, 1088, 10, season, 0.95);
  return c;
}
