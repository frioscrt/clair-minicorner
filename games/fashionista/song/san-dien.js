// Đợt 3 phiên 3.8: sảnh sàn diễn lớn Port Lumi Fashion Week (bên trong toà mái vòm, song/pho-7.js). Nhìn ngang, cuộn theo Lina.
// Trái sang phải (theo prompt tờ 18, panel 2): cửa EXIT ra quảng trường · cửa hậu trường có ngôi sao (vào thay đồ đấu vòng tới) ·
// hàng ghế trống · đèn rọi trên chân · phông lớn FASHION WEEK + ngôi sao · đèn rọi · bảng 3 đối thủ tuần này · bàn giám khảo (Mira,
// Madame Rose, Kai đứng sau bàn), bảng điểm, cúp vàng có bảng tên quán quân. Sàn là đường catwalk trắng bóng, mép có đèn hồng đặc.
// Vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md; có ảnh ChatGPT tờ 18 thì vẽ lại (giữ vùng chạm).
import { RH, B } from "./phong.js";
import { pixText, pixWidth } from "./pho.js";
import { R, P, E, ramp, box, inset, ball, glass, heart, put } from "./ve.js";
import { artOf } from "./ban-ve.js";
import { NEW_BOARD, NEW_BOARD_SPOT, CAT_BULBS, drawHallFwNew } from "./san-dien-moi.js";

export const FWHW = 1040;
export const FWH_WALK = [24, 830];
export const FWH_IN = 52;                     // vào từ cửa EXIT
export const JUDGE_X = [880, 930, 980];      // Mira, Rose, Kai đứng sau bàn
export const FWH_SPOTS = {
  fwexit:  { x0: 8,   x1: 76,   y0: 60, go: 46 },     // cửa EXIT: ra quảng trường
  fwback: { x0: 88,  x1: 166,  y0: 50, go: 128 },    // cửa hậu trường: vào thay đồ đấu vòng tới
  fwboard: { x0: 716, x1: 868,  y0: 20, y1: 128, go: 792 },   // bảng 3 đối thủ tuần này
  fwtrophy: { x0: 1004, x1: 1040, y0: 100, y1: 168, go: 830 }, // cúp: xem lại bìa tạp chí khi Lina là quán quân
  fwjudges: { x0: 862, x1: 1040, y0: 40, go: 890 },    // bàn giám khảo
};
// 3 ô ảnh đối thủ trên bảng (toạ độ thế giới)
export const BOARD = [0, 1, 2].map((i) => ({ x: 728 + i * 46, y: 46, w: 40, h: 56 }));
const OLD_BOARD = BOARD.map((b) => ({ ...b })), OLD_BOARD_SPOT = { ...FWH_SPOTS.fwboard };
export const PLATE = { x: 1008, y: 156 };      // bảng tên dưới cúp

const PLUM = "#6a3a5a", VELVET = "#7a3a62", GOLD = "#ffd86b", GOLDD = "#d9a441", PINK = "#ffc2d1", HOT = "#ff8fab", CREAM = "#fff6ea",
  WHITE = "#fdfdff", LAV = "#c9b6ff", INK = "#5a3a4a";

function at(g, x, y, fn) { g.save(); g.translate(x, y); fn(); g.restore(); }
function star(g, cx, cy, s, c) {
  const r = ramp(c);
  R(g, cx - s, cy - 3 * s, 2 * s + 1, 6 * s + 1, r.b); R(g, cx - 3 * s, cy - s, 6 * s + 1, 2 * s + 1, r.b); R(g, cx - 2 * s, cy - 2 * s, 4 * s + 1, 4 * s + 1, r.b);
  R(g, cx - s, cy - s, s, s, r.h);
}

// rèm nhung mận có nếp, viền vàng trên
function curtains(g) {
  const v = ramp(VELVET);
  R(g, 0, 0, FWHW, 160, v.b);
  for (let x = 0; x < FWHW; x += 14) { R(g, x, 0, 3, 160, v.l); R(g, x + 10, 0, 4, 160, v.d); P(g, x + 1, 12, v.h); }
  const gd = ramp(GOLD); R(g, 0, 0, FWHW, 8, gd.b); R(g, 0, 7, FWHW, 2, ramp(GOLDD).b);
  for (let x = 4; x < FWHW; x += 12) { R(g, x, 9, 6, 3, gd.d); P(g, x + 2, 12, gd.d); }
}
// sàn: catwalk trắng bóng, mép trên + dưới có đèn hồng (tắt/bật vẽ ở drawHallLight)
export const LAMP_ROW = [];
for (let x = 6; x < FWHW; x += 16) LAMP_ROW.push(x);
function runway(g) {
  R(g, 0, 160, FWHW, RH - 160, "#3e2440");
  const wt = ramp(WHITE);
  R(g, 0, 166, FWHW, 28, wt.b); R(g, 0, 166, FWHW, 2, wt.l); R(g, 0, 192, FWHW, 2, wt.d);
  for (let x = 0; x < FWHW; x += 40) { R(g, x + 6, 174, 20, 1, "#ffffff"); R(g, x + 14, 182, 12, 1, "#f2eef8"); }
  for (const x of LAMP_ROW) { R(g, x, 166, 4, 2, "#f4b6d2"); R(g, x, 192, 4, 2, "#f4b6d2"); }
}
// hàng ghế trống sát rèm
function chairs(g, x0, x1) {
  const c = ramp(PINK), gd = ramp(GOLDD);
  for (let x = x0; x < x1; x += 22) {
    at(g, x, 132, () => put(g, 16, 30, (t) => { box(t, 0, 0, 16, 16, c); R(t, 2, 2, 12, 1, c.h); box(t, -1, 15, 18, 5, c); R(t, 1, 20, 2, 10, gd.d); R(t, 13, 20, 2, 10, gd.d); }, { M: 2 }));
  }
}
// đèn rọi trên chân ba càng
function spot(g, x, dir) {
  const m = ramp("#d8dcea"), k = ramp(INK);
  R(g, x - 1, 70, 3, 94, m.d); for (const dx of [-10, 10]) for (let j = 0; j < 12; j++) P(g, x + Math.round(dx * j / 12), 152 + j, m.d);
  at(g, x - 10, 56, () => put(g, 22, 16, (t) => { box(t, 0, 2, 16, 12, k); R(t, dir > 0 ? 15 : -3, 0, 4, 16, k.l); E(t, dir > 0 ? 18 : -2, 8, 2, 6, "#fff1a8"); }, { M: 4 }));
}
// cửa EXIT vòm + cửa hậu trường có sao
function doors(g) {
  const gd = ramp(GOLD), dk = ramp("#4a2a40");
  R(g, 12, 70, 60, 96, gd.o); E(g, 42, 72, 30, 18, gd.o); R(g, 14, 72, 56, 94, gd.b); E(g, 42, 74, 28, 16, gd.b);
  R(g, 18, 78, 48, 88, dk.b); E(g, 42, 80, 24, 12, dk.b); R(g, 41, 70, 2, 96, gd.d);
  box(g, 22, 50, 40, 14, ramp(HOT)); pixText(g, "EXIT", 42 - (pixWidth("EXIT", 1) >> 1), 54, CREAM, 1);
  const bd = ramp(LAV);
  box(g, 94, 66, 68, 100, ramp(GOLDD)); box(g, 98, 70, 60, 96, bd);
  inset(g, 104, 78, 22, 34, bd); inset(g, 130, 78, 22, 34, bd); inset(g, 104, 118, 22, 40, bd); inset(g, 130, 118, 22, 40, bd);
  star(g, 128, 96, 3, GOLD);
  R(g, 150, 124, 3, 8, GOLDD);
  box(g, 96, 46, 64, 16, ramp(PLUM)); pixText(g, "BACKSTAGE", 128 - (pixWidth("BACKSTAGE", 1) >> 1), 51, GOLD, 1);
}
// phông lớn FASHION WEEK
function backdrop(g) {
  const pk = ramp(PINK), gd = ramp(GOLD);
  at(g, 330, 18, () => put(g, 340, 118, (t) => {
    box(t, 0, 0, 340, 118, gd); R(t, 5, 5, 330, 108, pk.b); R(t, 5, 5, 330, 3, pk.l);
    for (let y = 14; y < 110; y += 12) for (let x = 14 + (y % 24 ? 6 : 0); x < 330; x += 24) heart(t, x, y, 1, "#ffd6e2");
    star(t, 170, 40, 6, GOLD);
    const s = "FASHION WEEK", w = pixWidth(s, 3);
    pixText(t, s, 171 - (w >> 1), 79, ramp(HOT).dd, 3); pixText(t, s, 170 - (w >> 1), 78, PLUM, 3);
    const p = "PORT LUMI", pw = pixWidth(p, 1); pixText(t, p, 170 - (pw >> 1), 100, ramp(HOT).d, 1);
  }, { M: 2, drop: true }));
}
// bảng 3 đối thủ tuần này (ảnh vẽ ở drawHallBoard)
function board(g) {
  const gd = ramp(GOLD);
  at(g, 718, 26, () => put(g, 148, 100, (t) => {
    box(t, 0, 0, 148, 100, gd); R(t, 4, 4, 140, 92, ramp(PLUM).b);
    pixText(t, "THIS SUNDAY", 74 - (pixWidth("THIS SUNDAY", 1) >> 1), 9, GOLD, 1);
    for (const s of BOARD) { const x = s.x - 718, y = s.y - 26; R(t, x, y, s.w, s.h, "#7f4d6e"); E(t, x + 20, y + 16, 8, 9, "#9a6a8a"); E(t, x + 20, y + 46, 15, 16, "#9a6a8a"); }
  }, { M: 2, drop: true }));
}
// bàn giám khảo: phần sau (ghế) và phần trước (mặt bàn, bảng điểm, cúp)
function judgesBack(g) {
  const c = ramp(PINK), gd = ramp(GOLDD);
  for (const x of JUDGE_X) { box(g, x - 10, 104, 20, 30, c); R(g, x - 8, 106, 16, 1, c.h); R(g, x - 10, 102, 20, 3, gd.b); }
}
function judgesFront(g) {
  const cr = ramp(CREAM), gd = ramp(GOLD);
  at(g, 844, 128, () => put(g, 194, 38, (t) => {
    box(t, 0, 0, 194, 6, ramp(GOLDD)); box(t, 2, 6, 190, 32, cr);
    for (let x = 10; x < 188; x += 20) R(t, x, 10, 1, 26, cr.d);
    R(t, 2, 30, 190, 2, ramp(HOT).b);
  }, { M: 4 }));
  // bảng điểm giơ trên bàn
  for (const [i, x] of JUDGE_X.entries()) { box(g, x - 7, 116, 14, 12, ramp(WHITE)); pixText(g, String(8 + i), x - 1, 119, PLUM, 1); }
  // cúp vàng nhỏ
  at(g, 1010, 112, () => put(g, 24, 40, (t) => {
    E(t, 12, 10, 10, 10, gd.d); E(t, 12, 9, 9, 9, gd.b); R(t, 2, 0, 20, 8, gd.b); E(t, 9, 6, 3, 3, gd.h);
    R(t, 0, 4, 3, 8, gd.d); R(t, 21, 4, 3, 8, gd.d);
    R(t, 10, 19, 4, 8, gd.d); box(t, 5, 26, 14, 5, ramp(GOLDD)); box(t, 2, 31, 20, 8, ramp(PLUM));
  }, { M: 2 }));
}

// hai lớp tĩnh: back (sau giám khảo) và front (mặt bàn trước giám khảo)
// ver: "new" = bản vẽ lại theo tờ 18 (song/san-dien-moi.js, bảng THIS SUNDAY dời sang trái), "old" = bản cũ bên dưới
export function drawHallFw(ver = artOf("fw")) {
  const nw = ver === "new";
  (nw ? NEW_BOARD : OLD_BOARD).forEach((b, i) => Object.assign(BOARD[i], b));
  Object.assign(FWH_SPOTS.fwboard, nw ? NEW_BOARD_SPOT : OLD_BOARD_SPOT);
  if (nw) return drawHallFwNew();
  const mk = () => { const c = document.createElement("canvas"); c.width = FWHW; c.height = RH; return c; };
  const back = mk(), g = back.getContext("2d");
  curtains(g); runway(g); doors(g);
  chairs(g, 180, 318); chairs(g, 684, 710);
  backdrop(g); spot(g, 300, 1); spot(g, 700, -1);
  board(g); judgesBack(g);
  const front = mk(); judgesFront(front.getContext("2d"));
  return { back, front };
}

// ảnh đè lên lớp tĩnh: 3 đối thủ tuần này (đã thắng: dấu tích; thua: tên ghi đỏ), vòng đang đấu nháy khung; tên quán quân dưới cúp
// rivals: [{ img, state: "won"|"lost"|"next"|"" }], champ: tên quán quân gần nhất hay ""
export function drawHallBoard(g, cam, rivals, champ, now) {
  g.save(); g.translate(-cam, 0);
  rivals.forEach((r, i) => {
    const s = BOARD[i]; if (!r || !r.img) return;
    g.drawImage(r.img, 16, 4, s.w, s.h, s.x, s.y, s.w, s.h);
    if (r.state === "won") { g.fillStyle = "rgba(60,30,50,.45)"; g.fillRect(s.x, s.y, s.w, s.h); R(g, s.x + 12, s.y + 30, 4, 4, "#7fdc9a"); R(g, s.x + 16, s.y + 34, 4, 4, "#7fdc9a"); R(g, s.x + 20, s.y + 22, 4, 12, "#7fdc9a"); R(g, s.x + 24, s.y + 18, 4, 6, "#7fdc9a"); }
    if (r.state === "lost") { R(g, s.x, s.y + s.h - 9, s.w, 9, HOT); pixText(g, "WIN", s.x + (s.w >> 1) - (pixWidth("WIN", 1) >> 1), s.y + s.h - 7, CREAM, 1); }
    if (r.state === "next" && Math.floor(now / 450) % 2) { R(g, s.x - 2, s.y - 2, s.w + 4, 2, GOLD); R(g, s.x - 2, s.y + s.h, s.w + 4, 2, GOLD); R(g, s.x - 2, s.y, 2, s.h, GOLD); R(g, s.x + s.w, s.y, 2, s.h, GOLD); }
  });
  if (champ) { const t = champ.toUpperCase(), w = pixWidth(t, 1); pixText(g, t, PLATE.x + 14 - (w >> 1), PLATE.y, GOLD, 1); }
  g.restore();
}
// ánh sáng: đèn mép catwalk sáng hồng đặc, đèn rọi sáng nhấp nháy theo nhịp chậm; không toả mờ
export function drawHallLight(g, cam, now) {
  g.save(); g.translate(-cam, 0);
  const on = Math.floor(now / 500);
  if (artOf("fw") === "new") { CAT_BULBS.forEach(([x, y], i) => R(g, x - 1, y - 1, 4, 3, ((i >> 1) + on) % 3 ? "#ff8fab" : "#fff1a8")); g.restore(); return; }
  LAMP_ROW.forEach((x, i) => { const c = (i + on) % 3 ? "#ff8fab" : "#fff1a8"; R(g, x, 166, 4, 2, c); R(g, x, 192, 4, 2, c); });
  g.restore();
}
