// Bản vẽ lại sảnh sàn diễn Fashion Week theo tờ tham khảo 18, panel 2 (tham-khao/canh-2/18-fashion-week.png). Vẽ lại 07/12/2026.
// Bản cũ là drawHallFw trong song/san-dien.js, giữ nguyên (chọn ở Menu > Hình cảnh, dòng "Fashion Week").
// Theo tờ, bảng THIS SUNDAY (3 khung đối thủ) dời sang trái, cạnh cửa hậu trường; ô ảnh + vùng chạm của bảng đổi theo bản vẽ
// (NEW_BOARD, NEW_BOARD_SPOT; san-dien.js chép vào BOARD, FWH_SPOTS.fwboard khi vẽ). Cửa EXIT, cửa hậu trường, bàn giám khảo,
// cúp, chỗ ba giám khảo đứng (JUDGE_X) giữ như bản cũ. Sàn: đường catwalk bóng ở giữa, mép có đèn tròn (CAT_BULBS, bật ở drawHallLight).
import { RH, B } from "./phong.js";
import { pixText, pixWidth } from "./pho.js";
import { R, P, E, ramp, box, inset, ball, glass, heart, put } from "./ve.js";

const W = 1040;
export const NEW_BOARD = [0, 1, 2].map((i) => ({ x: 192 + i * 46, y: 52, w: 40, h: 56 }));
export const NEW_BOARD_SPOT = { x0: 176, x1: 336, y0: 20, y1: 128, go: 256 };
// đèn tròn hai mép catwalk: [x, y]
export const CAT_BULBS = [];
const CAT = { x0: 516, x1: 644, y0: 160, k: 1.6 };   // mép trên catwalk; loe ra k điểm mỗi hàng xuống
for (let y = 164; y < RH; y += 7) { const d = Math.round((y - CAT.y0) * CAT.k); CAT_BULBS.push([CAT.x0 - d - 2, y], [CAT.x1 + d, y]); }

const PLUM = "#6a3a5a", VELVET = "#7a3a62", GOLD = "#ffd86b", GOLDD = "#d9a441", PINK = "#ffc2d1", HOT = "#ff8fab", CREAM = "#fff6ea",
  WHITE = "#fffafc", LAV = "#c9b6ff", MAG = "#d0679f", INK = "#5a3a4a";

function at(g, x, y, w, h, fn, o = {}) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }
function spark(g, cx, cy, s, c) { const r = ramp(c); R(g, cx, cy - s, 1, 2 * s + 1, r.b); R(g, cx - s, cy, 2 * s + 1, 1, r.b); R(g, cx - 1, cy - 1, 3, 3, r.b); P(g, cx, cy, r.h); }
function star(g, cx, cy, s, c) {
  const r = ramp(c);
  R(g, cx - s, cy - 3 * s, 2 * s + 1, 6 * s + 1, r.b); R(g, cx - 3 * s, cy - s, 6 * s + 1, 2 * s + 1, r.b); R(g, cx - 2 * s, cy - 2 * s, 4 * s + 1, 4 * s + 1, r.b);
  R(g, cx - s, cy - s, s, s, r.h);
}
function laurel(g, x, y, h, dir, c = GOLD, a = 5) {
  const r = ramp(c);
  for (let j = 0; j < h; j++) R(g, x + Math.round(dir * Math.sin(j / h * Math.PI) * a), y + j, 2, 1, r.d);
  for (let j = 1; j < h - 1; j += 4) { const bx = x + Math.round(dir * Math.sin(j / h * Math.PI) * a); R(g, bx + (dir > 0 ? 2 : -5), y + j - 1, 5, 3, r.b); R(g, bx + (dir > 0 ? 2 : -5), y + j - 1, 2, 1, r.h); R(g, bx + (dir > 0 ? -4 : 2), y + j + 1, 4, 2, r.b); }
}

// rèm nhung mận có nếp; diềm rủ trên cùng viền tua vàng, tua rua vàng thả xuống từng đoạn
function curtains(g) {
  const v = ramp(VELVET);
  R(g, 0, 0, W, 160, v.b);
  for (let x = 0; x < W; x += 14) { R(g, x, 0, 3, 160, v.l); R(g, x + 3, 0, 1, 160, v.h); R(g, x + 10, 0, 4, 160, v.d); }
  // diềm rủ hình vỏ sò
  const sw = ramp("#8a4672");
  for (let x = 0; x < W; x += 40) {
    for (let i = 0; i < 40; i++) { const h = 10 + Math.round(Math.sin(i / 40 * Math.PI) * 8); R(g, x + i, 0, 1, h, i < 3 || i > 36 ? sw.d : sw.b); P(g, x + i, h, ramp(GOLD).b); if (i % 3 === 0) P(g, x + i, h + 1, ramp(GOLDD).b); }
    R(g, x + 6, 6, 28, 1, sw.l);
  }
  R(g, 0, 0, W, 3, ramp(GOLD).b); R(g, 0, 3, W, 1, ramp(GOLDD).b);
  for (let x = 40; x < W; x += 80) tassel(g, x, 20);
}
function tassel(g, x, y, cord = true) {
  const gd = ramp(GOLD);
  if (cord) R(g, x, 4, 1, y - 4, gd.d); ball(g, x, y + 1, 3, 2, gd); R(g, x - 3, y + 3, 7, 8, gd.b); R(g, x - 3, y + 3, 1, 8, gd.l); R(g, x + 3, y + 3, 1, 8, gd.d);
  for (let i = -3; i <= 3; i += 2) P(g, x + i, y + 11, gd.d);
}

// sàn gỗ hồng mận bóng + catwalk trắng hồng loe ra phía trước
function floor(g) {
  const fl = ramp("#8a5078");
  R(g, 0, 160, W, RH - 160, fl.b);
  for (const y of [168, 178, 190]) R(g, 0, y, W, 1, fl.d);
  for (let x = 0; x < W; x += 34) for (const [y, o] of [[160, 0], [168, 17], [178, 8], [190, 25]]) R(g, x + o, y + 1, 1, y === 190 ? 9 : y === 160 ? 7 : 9, fl.d);
  for (let x = 10; x < W; x += 34) R(g, x, 162, 8, 1, fl.l);
  R(g, 0, 160, W, 2, "rgba(60,20,50,.3)");
  const cw = ramp("#f4e2f2");
  for (let y = CAT.y0; y < RH; y++) {
    const d = Math.round((y - CAT.y0) * CAT.k), x0 = CAT.x0 - d, x1 = CAT.x1 + d;
    R(g, x0, y, x1 - x0, 1, cw.b);
    R(g, x0, y, 3, 1, ramp(HOT).b); R(g, x1 - 3, y, 3, 1, ramp(HOT).b);
    if (y % 6 === 0) R(g, x0 + 4, y, x1 - x0 - 8, 1, "#efe2f4");
  }
  // phản chiếu bóng loáng giữa catwalk
  for (let y = 166; y < RH; y += 3) R(g, 576 - (y - 160) / 3, y, 8 + (y - 160) / 2, 1, "#ffffff");
  for (const [x, y] of CAT_BULBS) { R(g, x - 2, y - 2, 6, 5, ramp(GOLDD).b); R(g, x - 2, y - 2, 6, 1, ramp(GOLD).b); R(g, x - 1, y - 1, 4, 3, "#ffe7c8"); P(g, x - 1, y - 1, "#ffffff"); }
}

// cửa EXIT vòm (giữ như bản cũ, tô lại màu)
function exitDoor(g) {
  const gd = ramp(GOLD), dk = ramp("#5a2a4a");
  R(g, 12, 70, 60, 96, gd.o); E(g, 42, 72, 30, 18, gd.o); R(g, 14, 72, 56, 94, gd.b); E(g, 42, 74, 28, 16, gd.b);
  R(g, 18, 78, 48, 88, dk.b); E(g, 42, 80, 24, 12, dk.b); R(g, 41, 70, 2, 96, gd.d);
  for (const x of [22, 46]) { inset(g, x, 96, 16, 24, dk); inset(g, x, 126, 16, 32, dk); }
  at(g, 22, 50, 40, 14, (t) => { box(t, 0, 0, 40, 14, ramp(GOLD)); box(t, 2, 2, 36, 10, ramp(PLUM)); pixText(t, "EXIT", 20 - (pixWidth("EXIT", 1) >> 1), 4, CREAM, 1); }, { M: 2, drop: true });
}
// cửa hậu trường: hai cánh mận viền vàng, sao vàng; bảng BACKSTAGE mận viền vàng
function backstage(g) {
  const gd = ramp(GOLD), dr = ramp("#7a3a5e");
  at(g, 92, 68, 72, 98, (t) => {
    box(t, 0, 0, 72, 98, gd); box(t, 4, 4, 31, 94, dr); box(t, 37, 4, 31, 94, dr);
    for (const x of [8, 41]) { inset(t, x, 10, 23, 34, dr); inset(t, x, 50, 23, 42, dr); }
    R(t, 31, 52, 2, 10, gd.b); R(t, 39, 52, 2, 10, gd.b);
    star(t, 54, 30, 2, GOLD);
  }, { M: 4 });
  at(g, 94, 46, 68, 16, (t) => { box(t, 0, 0, 68, 16, ramp(GOLD)); box(t, 2, 2, 64, 12, ramp(PLUM)); pixText(t, "BACKSTAGE", 34 - (pixWidth("BACKSTAGE", 1) >> 1), 5, CREAM, 1); }, { M: 2, drop: true });
}
// bảng THIS SUNDAY: tấm mận viền vàng, dải tên trên, 3 khung vàng (ảnh đối thủ vẽ ở drawHallBoard), bảng tên vàng dưới mỗi khung
function board(g) {
  const gd = ramp(GOLD), x0 = 178, y0 = 30;
  at(g, x0, y0, 156, 102, (t) => {
    box(t, 0, 0, 156, 102, ramp(GOLDD)); box(t, 3, 3, 150, 96, ramp("#5a2a4a"));
    for (const s of NEW_BOARD) {
      const x = s.x - x0, y = s.y - y0;
      box(t, x - 3, y - 3, s.w + 6, s.h + 6, gd); R(t, x, y, s.w, s.h, "#fff3f6");
      E(t, x + 20, y + 18, 8, 9, "#f3dcea"); E(t, x + 20, y + 48, 15, 16, "#f3dcea");
      box(t, x + 6, y + s.h + 6, s.w - 12, 5, gd);
    }
  }, { M: 2, drop: true });
  const s = "THIS SUNDAY", sw = pixWidth(s, 1) + 26;
  at(g, 256 - (sw >> 1), 22, sw, 14, (t) => {
    box(t, 0, 0, sw, 14, gd); box(t, 2, 2, sw - 4, 10, ramp(PLUM)); pixText(t, s, 13, 5, CREAM, 1);
    spark(t, 7, 7, 2, GOLD); spark(t, sw - 8, 7, 2, GOLD);
  }, { M: 2, drop: true });
}
// ghế khán giả: lưng kem bo tròn, nệm hồng, chân vàng; hai hàng so le
function chair(g, x, y, s = 1) {
  at(g, x, y, 14, 26, (t) => {
    const c = ramp(WHITE), p = ramp(PINK), gd = ramp(GOLDD);
    E(t, 7, 4, 7, 4, c.b); box(t, 0, 3, 14, 12, c); box(t, 3, 4, 8, 8, p);
    box(t, -1, 14, 16, 4, p); R(t, -1, 14, 16, 1, p.h);
    R(t, 0, 18, 2, 8, gd.b); R(t, 12, 18, 2, 8, gd.b); R(t, 0, 22, 14, 1, gd.d);
  }, { M: 2, floor: s ? [0, 14] : null });
}
function chairs(g, x0, x1, dir) {
  for (let x = x0; x < x1; x += 18) chair(g, x, 128, 0);
  for (let x = x0 + 9 * dir; x < x1 + 9 * dir; x += 18) chair(g, x, 138);
}
// đèn rọi trên chân ba càng, chụp đèn đen mận, mặt kính vàng nhạt hướng vào sân khấu
function spot(g, x, dir) {
  const m = ramp("#8a8aa0"), k = ramp(INK);
  R(g, x - 1, 66, 3, 90, m.d); R(g, x, 66, 1, 90, m.l);
  for (const dx of [-12, 0, 12]) for (let j = 0; j < 16; j++) P(g, x + Math.round(dx * j / 16), 150 + j, m.d);
  at(g, x - 12, 50, 24, 20, (t) => {
    box(t, 2, 2, 18, 16, k); R(t, 4, 4, 6, 1, k.h);
    R(t, dir > 0 ? 18 : -2, 0, 6, 20, k.l);
    E(t, dir > 0 ? 22 : 0, 10, 2, 7, "#fff1a8"); R(t, dir > 0 ? 22 : -1, 6, 1, 3, "#ffffff");
    R(t, 9, -4, 4, 6, k.d);
  }, { M: 4 });
}
// phông giữa: hai cột kem, rèm hồng vén buộc tua vàng, tấm hồng đậm có FASHION WEEK, nguyệt quế, sao
function backdrop(g) {
  const pk = ramp(PINK), mg = ramp(MAG), gd = ramp(GOLD), cr = ramp(CREAM);
  // tấm giữa
  R(g, 500, 14, 160, 146, mg.b);
  for (let y = 14; y < 160; y += 8) R(g, 500, y, 160, 1, mg.l);
  for (let i = 0; i < 26; i++) P(g, 506 + (i * 37) % 148, 20 + (i * 23) % 130, "#f6b6d6");
  // rèm hồng hai bên: xếp nếp, vén ở giữa
  for (const [x0, dir] of [[480, 1], [680, -1]]) {
    for (let y = 10; y < 160; y++) {
      const tie = 92, bulge = y < tie ? Math.round((y - 10) / (tie - 10) * 34) : Math.round(34 - (y - tie) / (160 - tie) * 22);
      const w = 10 + bulge, x = dir > 0 ? x0 : x0 - w;
      R(g, x, y, w, 1, pk.b);
      for (let f = 4; f < w; f += 7) R(g, dir > 0 ? x + f : x + w - f - 2, y, 2, 1, pk.d);
      R(g, dir > 0 ? x + w - 1 : x, y, 1, 1, pk.dd);
      R(g, dir > 0 ? x + 2 : x + w - 3, y, 1, 1, pk.h);
    }
    const tx = dir > 0 ? x0 + 42 : x0 - 44;
    R(g, tx - 3, 89, 7, 4, gd.b); R(g, tx - 3, 89, 7, 1, gd.h); tassel(g, tx, 94, false);
  }
  // diềm trên: vòm kem viền vàng
  at(g, 470, 4, 220, 20, (t) => {
    box(t, 0, 0, 220, 12, cr); R(t, 0, 10, 220, 2, gd.b);
    for (let x = 0; x < 220; x += 20) { E(t, x + 10, 12, 10, 6, cr.b); P(t, x + 10, 16, gd.b); }
    spark(t, 110, 6, 3, GOLD);
  }, { M: 2 });
  for (const x of [470, 678]) { box(g, x, 18, 12, 142, cr); R(g, x + 3, 20, 1, 138, "#ffffff"); box(g, x - 2, 16, 16, 5, gd); box(g, x - 2, 154, 16, 6, gd); }
  // chữ
  const a = "FASHION", b = "WEEK";
  for (const [s, y] of [[a, 40], [b, 62]]) { const w = pixWidth(s, 3); pixText(g, s, 581 - (w >> 1), y + 1, mg.dd, 3); pixText(g, s, 580 - (w >> 1), y, CREAM, 3); }
  spark(g, 528, 34, 3, GOLD); spark(g, 632, 34, 3, GOLD);
  laurel(g, 566, 90, 36, -1, GOLD, 9); laurel(g, 594, 90, 36, 1, GOLD, 9);
  star(g, 580, 108, 4, GOLD);
  R(g, 556, 132, 48, 1, gd.b);
}
// băng rôn hồng treo trên bàn giám khảo, sao vàng giữa
function banner(g) {
  at(g, 902, 16, 56, 62, (t) => {
    const r = ramp(HOT); R(t, -2, 0, 60, 4, ramp(GOLD).b);
    R(t, 0, 4, 56, 44, r.b); R(t, 0, 4, 3, 44, r.l); R(t, 53, 4, 3, 44, r.d);
    for (let j = 0; j < 14; j++) { R(t, 0, 48 + j, 28 - 2 * j, 1, r.b); R(t, 28 + 2 * j, 48 + j, 28 - 2 * j, 1, r.b); }
    star(t, 28, 26, 3, GOLD); laurel(t, 14, 16, 22, -1); laurel(t, 42, 16, 22, 1);
    R(t, 4, 8, 48, 1, ramp(GOLD).b);
  }, { M: 4, drop: true });
}
// ghế giám khảo (lưng trắng có tim hồng) và bàn phủ khăn kem, ba tấm hồng; bảng điểm; cúp vàng
function judgesBack(g) {
  for (const x of [880, 930, 980]) at(g, x - 11, 98, 22, 34, (t) => {
    const c = ramp(WHITE); E(t, 11, 6, 11, 6, c.b); box(t, 0, 5, 22, 29, c); heart(t, 6, 6, 4, HOT, "#ffd6e2");
  }, { M: 2 });
}
function judgesFront(g) {
  const cr = ramp(CREAM), gd = ramp(GOLD);
  at(g, 844, 128, 194, 40, (t) => {
    box(t, 0, 0, 194, 5, ramp(WHITE)); box(t, 1, 5, 192, 35, cr);
    for (let x = 8; x < 190; x += 10) R(t, x, 8, 1, 30, cr.d);
    for (let y = 35; y < 40; y++) for (let x = 2 + (y % 2); x < 192; x += 6) P(t, x, y, cr.l);
    for (const x of [24, 84, 144]) { box(t, x, 5, 26, 26, ramp(HOT)); for (let j = 0; j < 5; j++) R(t, x + j, 31 + j, 26 - 2 * j, 1, ramp(HOT).b); R(t, x + 2, 7, 22, 1, ramp(HOT).l); }
  }, { M: 4 });
  // bảng điểm giơ trên bàn
  for (const [i, x] of [880, 930, 980].entries()) at(g, x - 7, 114, 14, 12, (t) => { box(t, 0, 0, 14, 12, ramp(WHITE)); R(t, 0, 0, 14, 2, HOT); pixText(t, String(8 + i), i === 2 ? 3 : 5, 4, PLUM, 1); }, { M: 2, drop: true });
  // cúp vàng
  at(g, 1008, 104, 28, 46, (t) => {
    E(t, 14, 12, 12, 12, gd.d); E(t, 14, 11, 11, 11, gd.b); R(t, 3, 0, 22, 10, gd.b); E(t, 10, 8, 3, 5, gd.l); R(t, 8, 4, 2, 4, gd.h);
    for (let j = 0; j < 10; j++) { P(t, 2 - Math.round(Math.sin(j / 10 * Math.PI) * 3), 2 + j, gd.d); P(t, 26 + Math.round(Math.sin(j / 10 * Math.PI) * 3), 2 + j, gd.d); }
    R(t, 12, 22, 4, 8, gd.d); box(t, 7, 29, 14, 5, ramp(GOLDD)); box(t, 4, 34, 20, 10, ramp(PLUM)); R(t, 7, 37, 14, 1, gd.b);
  }, { M: 4 });
  // bảng tên dưới cúp (tên quán quân vẽ ở drawHallBoard, PLATE 1008,156)
  box(g, 1002, 153, 38, 10, ramp(PLUM));
}

export function drawHallFwNew() {
  const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = RH; return c; };
  const back = mk(), g = back.getContext("2d");
  curtains(g); floor(g); exitDoor(g); backstage(g); board(g);
  chairs(g, 350, 446, 1); chairs(g, 718, 830, -1);
  backdrop(g); spot(g, 458, 1); spot(g, 702, -1);
  banner(g); judgesBack(g);
  const front = mk(); judgesFront(front.getContext("2d"));
  return { back, front };
}
