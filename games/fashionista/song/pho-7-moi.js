// Bản vẽ lại quảng trường Port Lumi Fashion Week theo tờ tham khảo 18, panel 1 (tham-khao/canh-2/18-fashion-week.png). Vẽ lại 07/12/2026.
// Bản cũ là drawFweek trong song/pho-7.js, giữ nguyên (chọn ở Menu > Hình cảnh, dòng "Fashion Week").
// Giữ đúng vùng chạm FW_SPOTS, cửa FW_DOOR, ô ảnh áp phích POSTER, ô bìa tạp chí MAG và các ô sáng ban đêm của bản cũ
// (cửa kính 672,126,56,64; cửa sổ vòm 520/548/816/844,126,20,40; ô quầy vé 964,112,52,32) để lớp quán quân và đèn đêm dùng chung.
// Thêm theo tờ: phố bên kia vịnh, lan can trắng dọc bến, chậu hoa, quầy TICKET kiêm sạp báo LUMI, cột đèn, áp phích WINNER có vương miện.
import { RH, B } from "./phong.js";
import { snowCap, pixText, pixWidth } from "./pho.js";
import { R, P, E, ramp, box, inset, ball, glass, heart, put } from "./ve.js";
import { FWW, FW_DOOR, POSTER, MAG } from "./pho-7.js";

const PINK = "#ffc2d1", HOT = "#ff8fab", CREAM = "#fff6ea", GOLD = "#ffd86b", GOLDD = "#d9a441", PLUM = "#6a3a5a",
  LAV = "#c9b6ff", STONE = "#ece4ee", DOME = "#bcd8f4", LEAF = "#6fc06a", ROSE = "#ff9fb8";

function at(g, x, y, w, h, fn, o = {}) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }
// sao lấp lánh 4 cánh
function spark(g, cx, cy, s, c) { const r = ramp(c); R(g, cx, cy - s, 1, 2 * s + 1, r.b); R(g, cx - s, cy, 2 * s + 1, 1, r.b); R(g, cx - 1, cy - 1, 3, 3, r.b); P(g, cx, cy, r.h); }
// cành nguyệt quế vàng (dir 1: mở sang phải)
function laurel(g, x, y, h, dir, c = GOLD) {
  const r = ramp(c);
  for (let j = 0; j < h; j++) P(g, x + Math.round(dir * Math.sin(j / h * Math.PI) * 3), y + j, r.d);
  for (let j = 1; j < h - 1; j += 3) { const bx = x + Math.round(dir * Math.sin(j / h * Math.PI) * 3); R(g, bx + (dir > 0 ? 1 : -3), y + j - 1, 3, 2, r.b); P(g, bx + (dir > 0 ? 1 : -1), y + j - 1, r.h); }
}
// bụi tròn có hoa hồng
function shrub(g, cx, cy, rx, ry, winter, flowers = true) {
  const lf = ramp(winter ? "#8fae9a" : LEAF);
  ball(g, cx, cy, rx, ry, lf);
  if (winter) { R(g, cx - rx + 2, cy - ry, 2 * rx - 4, 2, "#ffffff"); return; }
  if (flowers) for (let i = 0; i < 5; i++) { const x = cx - rx + 3 + ((i * 7) % (2 * rx - 5)), y = cy - ry + 3 + ((i * 5) % Math.max(2, ry)); ball(g, x, y, 2, 2, ramp(i % 2 ? ROSE : "#ffd6e2"), false); }
}
// chậu hoa hộp kem trên nền đá
function planter(g, x, w, winter) {
  shrub(g, x + w / 2, B - 16, w / 2 + 1, 8, winter);
  box(g, x, B - 12, w, 12, ramp(CREAM)); R(g, x - 1, B - 13, w + 2, 2, ramp("#efe0d0").b);
}

// ---------- phố bên kia vịnh + hải đăng ----------
function farTown(g, season) {
  const winter = season === "winter", bd = ramp("#bfb0dc"), wn = "#e6dcf6";
  let x = 0, i = 0;
  while (x < FWW) {
    const w = 14 + (i * 7) % 16, h = 6 + (i * 11) % 18; i++;
    R(g, x, 118 - h, w, h, i % 3 ? bd.b : bd.l);
    if (i % 4 === 0) { R(g, x + 2, 118 - h - 4, w - 4, 4, bd.d); }
    for (let yy = 118 - h + 3; yy < 116; yy += 5) for (let xx = x + 2; xx < x + w - 2; xx += 4) P(g, xx, yy, wn);
    if (winter) R(g, x, 118 - h, w, 1, "#ffffff");
    x += w + (i % 5 === 0 ? 30 : 1);
  }
  // hải đăng trên mỏm đá
  const lx = 412, rk = ramp("#b4a6c4");
  E(g, lx, 124, 16, 5, rk.b); E(g, lx - 3, 122, 9, 3, rk.l);
  const wt = ramp("#fdfdff"), rd = ramp(HOT);
  for (let j = 0; j < 30; j++) { const w = 8 - Math.floor(j / 10); R(g, lx - w / 2 | 0, 90 + j, w, 1, Math.floor(j / 6) % 2 ? rd.b : wt.b); }
  R(g, lx - 4, 84, 8, 6, GOLD); R(g, lx - 5, 82, 10, 2, rd.d); R(g, lx - 1, 79, 2, 3, rd.d);
  if (winter) R(g, lx - 5, 81, 10, 1, "#ffffff");
}

// ---------- lan can trắng dọc bến ----------
function railing(g, winter) {
  const cr = ramp("#fbf3f6");
  R(g, 0, 150, FWW, 10, ramp("#e2d6e6").b); R(g, 0, 150, FWW, 1, ramp("#e2d6e6").l);
  for (let x = 2; x < FWW; x += 6) { R(g, x, 141, 3, 9, cr.b); R(g, x + 2, 141, 1, 9, cr.d); P(g, x, 145, cr.l); R(g, x - 1, 144, 5, 2, cr.b); }
  box(g, 0, 137, FWW, 4, cr, { hi: false }); R(g, 0, 137, FWW, 1, cr.h);
  for (let x = 0; x < FWW; x += 72) { box(g, x, 133, 8, 18, cr); R(g, x - 1, 132, 10, 2, cr.l); }
  if (winter) R(g, 0, 135, FWW, 2, "#ffffff");
}

// ---------- quảng trường lát đá oải hương nhạt ----------
function plaza(g, winter) {
  const tl = ramp(STONE);
  R(g, 0, 160, FWW, RH - 160, tl.b);
  for (const [y0, h, off] of [[160, 9, 0], [169, 10, 12], [179, 11, 0], [190, 10, 12]]) for (let x = -off; x < FWW; x += 24) {
    R(g, x, y0, 24, 1, tl.l); R(g, x, y0, 1, h, tl.l); R(g, x + 23, y0, 1, h, tl.d); P(g, x + 3, y0 + 2, tl.h);
  }
  R(g, 0, 160, FWW, 2, "rgba(110,70,120,.14)");
  if (winter) for (let x = 0; x < FWW; x += 11) R(g, x, 197, 8 + (x % 4), 2, "#ffffff");
}

// ---------- biển MAP: bảng trắng mũi tên, cột mận trên chân đá ----------
function mapSign(g, x, winter) {
  const w = pixWidth("MAP", 2) + 12;
  box(g, x - 2, 122, 4, B - 126, ramp("#7a6a80")); box(g, x - 7, B - 5, 15, 5, ramp("#d8cfdc"));
  at(g, x - 16, 120, w + 10, 18, (t) => {
    const s = ramp("#fdfaff");
    t.fillStyle = s.b; t.beginPath(); t.moveTo(0, 0); t.lineTo(w, 0); t.lineTo(w + 9, 9); t.lineTo(w, 18); t.lineTo(0, 18); t.fill();
    R(t, 0, 0, w, 1, s.h); R(t, 0, 16, w, 2, s.d);
    pixText(t, "MAP", 6, 4, PLUM, 2);
  }, { M: 2, drop: true });
  if (winter) R(g, x - 15, 118, w, 2, "#ffffff");
}

// ---------- hàng cờ FW: cột vàng đầu tròn, cờ hồng–kem–hồng, mép đuôi nhọn, sao lấp lánh ----------
const FLAG_X = [72, 136, 200];
function flags(g, winter) {
  const gd = ramp(GOLD), gdd = ramp(GOLDD);
  for (const x of FLAG_X) {
    box(g, x - 2, 26, 4, B - 30, gdd); ball(g, x, 23, 4, 4, gd); R(g, x - 3, 28, 6, 2, gd.b);
    box(g, x - 6, B - 6, 13, 6, ramp(CREAM)); R(g, x - 7, B - 7, 15, 2, gd.b);
    const c = x === 136 ? CREAM : HOT, ink = x === 136 ? HOT : CREAM;
    at(g, x - 26, 34, 24, 56, (t) => {
      const r = ramp(c);
      R(t, 0, 0, 24, 4, gd.b); R(t, 0, 0, 24, 1, gd.h);
      R(t, 1, 4, 22, 42, r.b); R(t, 1, 4, 2, 42, r.l); R(t, 21, 4, 2, 42, r.d);
      for (let j = 0; j < 8; j++) { R(t, 1 + j, 46 + j, 11 - j, 1, r.b); R(t, 12, 46 + j, 11 - j, 1, r.b); }
      R(t, 3, 6, 18, 1, gd.b); R(t, 3, 43, 18, 1, gd.b);
      pixText(t, "FW", 12 - (pixWidth("FW", 2) >> 1), 11, x === 136 ? PLUM : CREAM, 2);
      spark(t, 12, 32, 4, x === 136 ? HOT : GOLD); P(t, 12, 32, ink);
    }, { M: 2, drop: true });
    if (winter) R(g, x - 4, 19, 8, 2, "#ffffff");
  }
  // dây bóng (tắt ban ngày)
  for (const [a, b] of [[72, 136], [136, 200]]) for (let i = 1; i < 8; i++) { const x = a + i * (b - a) / 8, y = 28 + Math.round(Math.sin(i / 8 * Math.PI) * 8); P(g, x, y - 1, "#5a3a4a"); R(g, x - 1, y, 3, 2, "#f6e6b8"); }
}

// ---------- tường chụp ảnh: bảng trắng viền hồng, tim hồng + sao vàng, bảng PHOTO WALL mận trên đỉnh ----------
function photoWall(g, winter) {
  const wt = ramp("#fffafc"), pk = ramp(PINK), gd = ramp(GOLDD);
  for (const px of [238, 324]) box(g, px, 140, 5, B - 140, gd);
  at(g, 234, 74, 96, 74, (t) => {
    box(t, 0, 0, 96, 74, pk); R(t, 4, 4, 88, 66, wt.b); R(t, 4, 4, 88, 1, wt.h); R(t, 4, 68, 88, 2, wt.d);
    for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) {
      const x = 10 + i * 12 + (j % 2 ? 6 : 0), y = 10 + j * 12; if (x > 86) continue;
      if ((i + j) % 2) spark(t, x + 2, y + 3, 2, GOLD); else heart(t, x, y, 2, HOT, "#ffd6e2");
    }
  }, { M: 2, drop: true });
  if (winter) snowCap(g, 234, 74, 96);
  const s = "PHOTO WALL", sw = pixWidth(s, 1) + 16;
  at(g, 282 - (sw >> 1), 64, sw, 13, (t) => {
    box(t, 0, 0, sw, 13, ramp(PLUM)); R(t, 2, 2, sw - 4, 1, ramp(PLUM).l); pixText(t, s, 8, 4, PINK, 1);
    R(t, -3, 4, 3, 5, ramp(PLUM).d); R(t, sw, 4, 3, 5, ramp(PLUM).d);
  }, { M: 4, drop: true });
  // vạch đứng chụp trên sàn
  R(g, 258, 184, 48, 2, HOT); R(g, 266, 182, 32, 1, ramp(HOT).l);
}

// ---------- thảm hồng: từ tường chụp ảnh tới cửa, loe ra trước cửa; cột dây vàng ----------
function carpet(g) {
  const pk = ramp(HOT);
  R(g, 330, 178, FW_DOOR - 330, 12, pk.b); R(g, 330, 178, FW_DOOR - 330, 1, pk.l); R(g, 330, 189, FW_DOOR - 330, 1, pk.d);
  for (let y = 190; y < RH; y++) { const k = y - 190; R(g, FW_DOOR - 50 - k * 3, y, 100 + k * 6, 1, k % 3 ? pk.b : pk.l); }
  for (let y = 178; y < 190; y++) R(g, FW_DOOR - 50, y, 100, 1, y % 4 ? pk.b : pk.l);
  for (let x = 334; x < FW_DOOR - 50; x += 10) P(g, x, 183, pk.h);
  const gd = ramp(GOLD), rope = ramp("#e0708f");
  const posts = []; for (let x = 352; x < 640; x += 48) posts.push(x);
  for (let i = 0; i < posts.length - 1; i++) for (let k = 0; k <= 48; k++) { const y = 157 + Math.round(Math.sin(k / 48 * Math.PI) * 6); R(g, posts[i] + k, y, 1, 2, k % 6 ? rope.b : rope.l); }
  for (const x of posts) { box(g, x - 2, 152, 4, 22, gd); ball(g, x, 150, 3, 3, gd); box(g, x - 5, 172, 11, 4, ramp(GOLDD)); }
}

// ---------- toà sàn diễn ----------
function dome(g, winter) {
  const cx = FW_DOOR, top = 18;
  at(g, cx - 140, top, 280, 66, (t) => {
    const gl = ramp(DOME), rib = ramp("#fdf6ee");
    E(t, 140, 66, 138, 64, gl.d); E(t, 140, 66, 135, 61, gl.b);
    E(t, 108, 30, 70, 20, gl.l); E(t, 96, 22, 28, 8, gl.h);
    const hw = (y) => 135 * Math.sqrt(Math.max(0, 1 - ((66 - y) / 61) ** 2));
    for (const k of [-0.85, -0.6, -0.3, 0, 0.3, 0.6, 0.85]) for (let y = 6; y < 66; y++) R(t, Math.round(140 + k * hw(y)) - 1, y, 3, 1, rib.b);
    for (const y of [24, 40, 54]) { const w = hw(y); R(t, Math.round(140 - w), y, Math.round(2 * w), 2, rib.b); R(t, Math.round(140 - w), y, Math.round(2 * w), 1, rib.h); }
    // đèn lồng trên đỉnh
    box(t, 130, -2, 20, 10, ramp(CREAM)); R(t, 134, 0, 4, 6, gl.b); R(t, 142, 0, 4, 6, gl.b);
    E(t, 140, -3, 11, 4, ramp(GOLD).b); R(t, 139, -12, 2, 8, ramp(GOLDD).b); ball(t, 140, -13, 2, 2, ramp(GOLD));
  }, { M: 16 });
  if (winter) { E(g, cx, top + 5, 46, 4, "#ffffff"); R(g, cx - 40, top + 6, 80, 1, "#e6eef8"); }
}
function pennant(g, x, y) {
  at(g, x - 10, y, 20, 40, (t) => {
    const r = ramp(HOT); R(t, 0, 0, 20, 3, ramp(GOLD).b);
    R(t, 1, 3, 18, 26, r.b); R(t, 1, 3, 2, 26, r.l); R(t, 17, 3, 2, 26, r.d);
    for (let j = 0; j < 10; j++) R(t, 1 + j, 29 + j, 18 - 2 * j, 1, r.b);
    spark(t, 10, 16, 4, GOLD);
  }, { M: 2, drop: true });
}
function wallLamp(g, x, y) {
  const gd = ramp(GOLDD);
  R(g, x - 4, y + 10, 8, 2, gd.b); R(g, x - 1, y + 6, 2, 6, gd.b);
  box(g, x - 4, y - 4, 8, 10, ramp("#ffe7a6")); R(g, x - 5, y - 6, 10, 2, gd.b); P(g, x, y - 8, gd.b); R(g, x - 2, y - 2, 1, 5, "#fff8d8");
}
function archWindow(g, x, w) {
  // khung vòm vàng, hai ô kính có song (ô kính khớp ô sáng ban đêm)
  const gd = ramp(GOLD), gdd = ramp(GOLDD), cx = x + w / 2;
  E(g, cx, 124, w / 2 + 3, 16, gdd.o); R(g, x - 3, 124, w + 6, 48, gdd.o);
  E(g, cx, 124, w / 2 + 2, 15, gd.b); R(g, x - 2, 124, w + 4, 46, gd.b);
  E(g, cx, 126, w / 2 - 2, 12, "#fde6f0");
  glass(g, x + 2, 126, 20, 40, "#fde6f0"); glass(g, x + w - 22, 126, 20, 40, "#fde6f0");
  R(g, cx - 2, 112, 4, 56, gd.b);
  for (const yy of [140, 154]) R(g, x + 2, yy, w - 4, 1, gdd.b);
  for (let k = 1; k < 4; k++) { const a = Math.PI * k / 4; R(g, Math.round(cx - Math.cos(a) * (w / 2 - 3)), Math.round(126 - Math.sin(a) * 11), 1, 1, gdd.b); }
  box(g, x - 4, 168, w + 8, 4, ramp(CREAM));
}
function venue(g, season) {
  const winter = season === "winter", cr = ramp(CREAM), gd = ramp(GOLD), gdd = ramp(GOLDD), cx = FW_DOOR;
  dome(g, winter);
  // thân toà kem, mái đua vàng
  box(g, 480, 84, 440, 106, cr);
  for (let y = 96; y < 182; y += 8) R(g, 482, y, 436, 1, cr.l);
  box(g, 470, 74, 460, 12, cr); R(g, 470, 84, 460, 2, gd.b); R(g, 470, 74, 460, 1, cr.h);
  for (let x = 474; x < 928; x += 8) R(g, x, 80, 4, 3, cr.d);
  if (winter) snowCap(g, 470, 74, 460);
  box(g, 474, 182, 452, 8, ramp("#efe0d0"));
  // cột vàng–kem có đầu cột
  for (const x of [492, 600, 790, 898]) { box(g, x, 104, 10, 78, ramp("#fbefd8")); R(g, x + 2, 106, 1, 74, "#ffffff"); box(g, x - 3, 98, 16, 6, gd); box(g, x - 3, 178, 16, 5, gd); }
  archWindow(g, 516, 56); archWindow(g, 812, 56);
  // cửa kính vòm lớn
  E(g, cx, 122, 40, 24, gdd.o); R(g, cx - 40, 122, 80, 68, gdd.o);
  E(g, cx, 122, 38, 22, gd.b); R(g, cx - 38, 122, 76, 68, gd.b); E(g, cx, 122, 34, 18, gd.l);
  glass(g, cx - 28, 126, 26, 64, "#fff1d8"); glass(g, cx + 2, 126, 26, 64, "#fff1d8");
  E(g, cx, 126, 28, 14, "#fff1d8");
  R(g, cx - 2, 108, 4, 82, gd.b); R(g, cx - 28, 146, 56, 2, gd.b);
  for (let k = 1; k < 6; k++) { const a = Math.PI * k / 6; R(g, Math.round(cx - Math.cos(a) * 26), Math.round(126 - Math.sin(a) * 12), 1, 2, gdd.b); }
  for (const x of [cx - 7, cx + 5]) R(g, x, 158, 2, 10, gdd.d);
  wallLamp(g, cx - 50, 126); wallLamp(g, cx + 50, 126);
  // bảng tên mận viền vàng, cành nguyệt quế hai bên, 2 dòng chữ kem
  const l1 = "PORT LUMI", l2 = "FASHION WEEK", bw = pixWidth(l2, 2) + 44;
  at(g, Math.round(cx - bw / 2), 86, bw, 32, (t) => {
    box(t, 0, 0, bw, 32, gd); box(t, 3, 3, bw - 6, 26, ramp(PLUM)); R(t, 5, 5, bw - 10, 1, ramp(PLUM).l);
    pixText(t, l1, (bw >> 1) - (pixWidth(l1, 2) >> 1), 6, CREAM, 2); pixText(t, l2, (bw >> 1) - (pixWidth(l2, 2) >> 1), 18, CREAM, 2);
    laurel(t, 10, 7, 18, -1); laurel(t, bw - 11, 7, 18, 1);
    for (const x of [-6, bw + 2]) { R(t, x, 12, 4, 8, gd.b); R(t, x + 1, 13, 2, 6, gd.l); }
  }, { M: 4, drop: true });
  pennant(g, 612, 96); pennant(g, 788, 96);
  // hai cây cắt tỉa trong chậu vàng
  for (const px of [636, 764]) {
    at(g, px - 12, 160, 24, 22, (t) => {
      E(t, 12, 5, 12, 5, gd.b); E(t, 12, 4, 11, 3, gd.l); box(t, 5, 6, 14, 10, gd); R(t, 8, 15, 8, 3, gdd.b); box(t, 4, 18, 16, 4, gd);
    }, { M: 2 });
    R(g, px - 1, 150, 3, 12, "#8a5a3c");
    shrub(g, px, 140, 13, 12, winter, false);
    if (!winter) for (const [dx, dy] of [[-5, -4], [4, 2], [-2, 5], [6, -6]]) P(g, px + dx, 140 + dy, ramp(LEAF).h);
  }
}

// ---------- quầy TICKET mái sọc kiêm sạp báo LUMI ----------
function tickets(g, winter) {
  const cr = ramp(CREAM), pk = ramp(PINK), wd = ramp("#c98d5e");
  box(g, 952, 96, 76, 90, cr);
  // mái sọc hồng–trắng mép lượn
  for (let i = 0; i < 88; i += 11) {
    const c = (i / 11) % 2 ? "#fffafc" : HOT;
    R(g, 946 + i, 82, 11, 12, c); R(g, 946 + i, 82, 11, 1, ramp(c).l); E(g, 951.5 + i, 94, 5.5, 3, c);
  }
  R(g, 944, 80, 90, 3, ramp(GOLDD).b); if (winter) R(g, 944, 77, 90, 3, "#ffffff");
  // bảng TICKET mận viền vàng trên mái
  const s = "TICKET", sw = pixWidth(s, 1) + 14;
  at(g, 990 - (sw >> 1), 66, sw, 12, (t) => { box(t, 0, 0, sw, 12, ramp(GOLD)); box(t, 2, 2, sw - 4, 8, ramp(PLUM)); pixText(t, s, 7, 4, CREAM, 1); }, { M: 2, drop: true });
  // ô cửa bán vé (khớp ô sáng 964,112,52,32)
  R(g, 962, 110, 56, 36, pk.o); R(g, 964, 112, 52, 32, "#fff1d8"); R(g, 964, 112, 52, 4, pk.b);
  for (let x = 966; x < 1014; x += 8) E(g, x + 4, 116, 4, 2, pk.b);
  glass(g, 966, 120, 22, 22, "#fde9f0"); glass(g, 992, 120, 22, 22, "#fde9f0");
  box(g, 1000, 132, 12, 8, ramp("#fffafc")); R(g, 1002, 134, 8, 1, HOT); R(g, 1002, 137, 6, 1, LAV);
  box(g, 958, 144, 64, 5, ramp(GOLDD));
  // giá báo LUMI phía trước: 3 ngăn bìa (ngăn giữa = bìa tuần này, vẽ ở drawFwChamp), chồng báo dưới
  box(g, 956, 152, 68, 38, wd); R(g, 958, 154, 64, 1, wd.h);
  R(g, 958, 156, 64, 34, wd.d);
  // ba ngăn bìa: hai bên là số cũ, ngăn giữa (MAG) là số tuần này, ảnh quán quân vẽ đè ở drawFwChamp
  for (const [x, w, h] of [[962, 12, 20], [MAG.x, MAG.w, MAG.h - 8], [1008, 12, 20]]) {
    const y = x === MAG.x ? MAG.y : 160;
    box(g, x, y, w, h, ramp(PINK)); R(g, x, y, w, 5, HOT); E(g, x + w / 2, y + h / 2 + 3, w / 4, h / 4, "#fffafc");
    if (x === MAG.x) pixText(g, "LUMI", x + (w >> 1) - (pixWidth("LUMI", 1) >> 1), y, CREAM, 1);
  }
  for (const x of [962, 1008]) { box(g, x - 1, 180, 14, 4, ramp("#fffafc")); R(g, x - 1, 184, 14, 4, ramp("#f3e8f0").b); }
  box(g, 976, 186, 30, 4, ramp("#fffafc"));
}

// ---------- cột đèn ----------
function lampPost(g, x, winter) {
  const k = ramp("#7a6a80");
  box(g, x - 1, 70, 3, B - 72, k); box(g, x - 4, B - 4, 9, 4, k); R(g, x - 3, 100, 7, 2, k.b);
  box(g, x - 4, 60, 9, 12, ramp("#ffe7a6")); R(g, x - 5, 58, 11, 3, k.b); R(g, x - 3, 56, 7, 2, k.b); P(g, x, 54, k.b);
  R(g, x - 2, 62, 1, 8, "#fff8d8");
  if (winter) R(g, x - 5, 56, 11, 2, "#ffffff");
}

// ---------- áp phích WINNER: bảng kem viền vàng, vương miện trên đỉnh, nguyệt quế, nơ hồng; chân giá vẽ vàng ----------
function winnerPoster(g, winter) {
  const gd = ramp(GOLD), gdd = ramp(GOLDD);
  for (const [a, b] of [[1060, 1052], [1158, 1166]]) for (let y = 140; y < B; y++) { const x = Math.round(a + (b - a) * (y - 140) / (B - 140)); R(g, x - 2, y, 4, 1, gdd.b); }
  R(g, 1060, 172, 98, 3, gdd.b);
  at(g, 1048, 40, 122, 104, (t) => {
    box(t, 0, 0, 122, 104, gd); box(t, 4, 4, 114, 96, ramp("#fffaf2"));
    R(t, 7, 7, 108, 1, gd.b); R(t, 7, 96, 108, 1, gd.b); R(t, 7, 7, 1, 90, gd.b); R(t, 114, 7, 1, 90, gd.b);
    pixText(t, "WINNER", 61 - (pixWidth("WINNER", 1) >> 1), 9, PLUM, 1);
    const x = POSTER.x - 1048, y = POSTER.y - 40;
    // ô ảnh: bóng người trắng trên nền hồng nhạt (ảnh quán quân vẽ đè ở drawFwChamp)
    R(t, x, y, POSTER.w, POSTER.h, "#fde6f0");
    E(t, x + 28, y + 24, 12, 13, "#fffafc"); E(t, x + 28, y + 68, 24, 30, "#fffafc");
    R(t, x - 1, y - 1, POSTER.w + 2, 1, ramp(PINK).d); R(t, x - 1, y + POSTER.h, POSTER.w + 2, 1, ramp(PINK).d);
    R(t, x - 1, y, 1, POSTER.h, ramp(PINK).d); R(t, x + POSTER.w, y, 1, POSTER.h, ramp(PINK).d);
    laurel(t, x - 10, y + 22, 40, -1); laurel(t, x + POSTER.w + 9, y + 22, 40, 1);
    spark(t, 14, 26, 3, GOLD); spark(t, 108, 26, 3, GOLD); spark(t, 18, 80, 2, HOT); spark(t, 104, 80, 2, HOT);
    // nơ hồng dưới đáy
    const pk = ramp(HOT);
    for (let j = 0; j < 7; j++) { R(t, 50 - j, 94 + j - 3, 1 + j, 1, pk.b); R(t, 66, 94 + j - 3, 1 + j, 1, pk.b); }
    R(t, 44, 91, 8, 7, pk.b); R(t, 66, 91, 8, 7, pk.b); box(t, 56, 92, 6, 6, pk);
    R(t, 52, 98, 4, 6, pk.d); R(t, 62, 98, 4, 6, pk.d);
  }, { M: 4, drop: true });
  // vương miện trên đỉnh: ba mũi nhọn có ngọc tròn, dải đáy có đá
  at(g, 1095, 22, 28, 22, (t) => {
    for (let j = 0; j < 10; j++) { const w = Math.round(j * 0.7) + 1; R(t, 3 - (w >> 1), 6 + j, w, 1, gd.b); R(t, 14 - (w >> 1), 4 + j, w + 1, 1, gd.b); R(t, 25 - (w >> 1), 6 + j, w, 1, gd.b); }
    for (let j = 0; j < 6; j++) R(t, 1 + j, 16 - j, 26 - 2 * j, 1, gd.b);
    box(t, 0, 15, 28, 6, gd); R(t, 1, 16, 26, 1, gd.h);
    ball(t, 3, 5, 2, 2, ramp(HOT), false); ball(t, 14, 3, 2, 2, ramp(LAV), false); ball(t, 25, 5, 2, 2, ramp(HOT), false);
    R(t, 6, 17, 2, 2, HOT); R(t, 13, 17, 2, 2, LAV); R(t, 20, 17, 2, 2, HOT);
  }, { M: 4 });
  if (winter) snowCap(g, 1048, 40, 122);
}

// ---------- cổng hoa hồng: cột trắng, vòm lá dày, hoa hồng hồng–kem ----------
function arch(g, season) {
  const winter = season === "winter", lf = ramp(winter ? "#8fae9a" : "#5fb06a"), lf2 = ramp(winter ? "#a8c4b0" : "#7fc89a"), rose = ramp(winter ? "#f6dce4" : ROSE), pk = ramp("#ffd6e2");
  for (const px of [1190, 1244]) { box(g, px, 84, 6, B - 88, ramp("#fdfdff")); box(g, px - 3, B - 6, 12, 6, ramp(CREAM)); }
  const pt = (k) => [1220 + Math.round(Math.cos(Math.PI - k * Math.PI) * 27), 86 - Math.round(Math.sin(k * Math.PI) * 34)];
  for (let a = 0; a <= 40; a++) { const [x, y] = pt(a / 40); ball(g, x, y, 8, 7, lf, false); }
  for (let a = 0; a <= 40; a += 2) { const [x, y] = pt(a / 40); ball(g, x - 1 + (a % 4 ? 2 : -2), y - 2, 5, 4, lf2, false); }
  for (const px of [1193, 1247]) for (let y = 90; y < 186; y += 6) ball(g, px + ((y / 6) % 2 ? 1 : -1), y, 7, 5, (y / 6) % 2 ? lf : lf2, false);
  for (let a = 1; a < 40; a += 3) { const [x, y] = pt(a / 40); ball(g, x + (a % 2 ? 3 : -3), y + (a % 3) - 1, 3, 3, a % 2 ? rose : pk); }
  for (const px of [1193, 1247]) for (let y = 96; y < 184; y += 13) ball(g, px + ((y / 13) % 2 ? 3 : -3), y, 3, 3, (y / 13 | 0) % 2 ? rose : pk);
  if (winter) for (let x = 1194; x < 1250; x += 6) R(g, x, 50 + (Math.abs(x - 1220) / 2 | 0), 4, 1, "#ffffff");
}

export function drawFweekNew(season = "spring") {
  const c = document.createElement("canvas"); c.width = FWW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  farTown(g, season);
  railing(g, winter);
  plaza(g, winter);
  planter(g, 30, 22, winter);
  mapSign(g, 20, winter);
  flags(g, winter);
  planter(g, 206, 26, winter);
  photoWall(g, winter);
  venue(g, season);
  carpet(g);
  planter(g, 928, 16, winter);
  tickets(g, winter);
  lampPost(g, 1040, winter);
  winnerPoster(g, winter);
  arch(g, season);
  return c;
}
