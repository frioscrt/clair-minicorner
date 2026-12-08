// Đợt 3 phiên 3.8: quảng trường Port Lumi Fashion Week (mở ở cấp 6). Nhìn ngang, đi tới bằng bản đồ.
// Trái sang phải (theo prompt tờ 18, panel 1): biển MAP · hàng cờ hồng–vàng "FW" · tường chụp ảnh PHOTO WALL · thảm hồng có cột
// dây vàng hai bên dẫn vào · toà sàn diễn lớn kem–vàng có mái vòm kính, bảng PORT LUMI FASHION WEEK, cửa kính vòm, hai cây cắt tỉa
// chậu vàng · quầy vé mái sọc · khung áp phích lớn 5 bóng người (5 đối thủ) · cổng hoa hồng. Phía sau: bến cảng, biển, hải đăng xa.
// Vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md; có ảnh ChatGPT tờ 18 thì vẽ lại (giữ vùng chạm).
// Ban đêm: phủ tối, mái vòm + cửa kính + quầy vé sáng vàng, dây bóng trên cờ bật (màu đặc, không toả mờ).
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { snowCap, pixText, pixWidth } from "./pho.js";
import { R, P, E, ramp, box, inset, ball, glass, heart, put } from "./ve.js";
import { artOf } from "./ban-ve.js";
import { drawFweekNew } from "./pho-7-moi.js";

export const FWW = 1260;
export const FW_WALK = [24, FWW - 24];
export const FW_IN = 76;                     // đi bản đồ sang thì đứng ở đây (ngay sau biển MAP)
export const FW_DOOR = 700;                  // cửa kính vòm vào sảnh sàn diễn
export const FW_SPOTS = {
  fwmap:    { x0: 0,    x1: 46,   y0: 100, go: 40 },         // biển MAP: mở bản đồ
  fwflags:   { x0: 56,   x1: 214,  y0: 20,  go: 136 },        // hàng cờ FW
  fwphoto:   { x0: 222,  x1: 334,  y0: 60,  go: 278 },        // tường chụp ảnh
  fwvenue:   { x0: 470,  x1: 930,  y0: 0,   go: FW_DOOR },    // toà sàn diễn: vào sảnh
  fwtickets: { x0: 946,  x1: 1032, y0: 50,  go: 990 },        // quầy vé + sạp báo (tạp chí LUMI)
  fwposter:  { x0: 1044, x1: 1176, y0: 30,  go: 1110 },       // áp phích quán quân tuần
  fwarch:    { x0: 1184, x1: 1256, y0: 40,  go: 1218 },       // cổng hoa hồng
};

const PINK = "#ffc2d1", HOT = "#ff8fab", CREAM = "#fff6ea", GOLD = "#ffd86b", GOLDD = "#d9a441", PLUM = "#6a3a5a",
  LAV = "#c9b6ff", MINT = "#4fb7c3", PEACH = "#ffcfb0", SKY = "#bfe8ff", INK = "#5a3a4a", STONE = "#f3e8dc";

function at(g, x, y, fn) { g.save(); g.translate(x, y); fn(); g.restore(); }
function star(g, cx, cy, c) { const r = ramp(c); R(g, cx - 1, cy - 4, 3, 9, r.b); R(g, cx - 4, cy - 1, 9, 3, r.b); R(g, cx - 2, cy - 2, 5, 5, r.b); P(g, cx - 1, cy - 1, r.h); }

// ---------- bến cảng phía sau: kè đá, cột neo, hải đăng xa ----------
function harbour(g, season) {
  const st = ramp("#d8cfc8");
  R(g, 0, 150, FWW, 10, st.b); R(g, 0, 150, FWW, 1, st.h);
  for (let x = 0; x < FWW; x += 18) R(g, x, 151, 1, 9, st.d);
  for (let x = 40; x < FWW; x += 160) { box(g, x, 142, 6, 10, ramp(PLUM)); R(g, x - 1, 141, 8, 2, ramp(PLUM).l); }
  // hải đăng xa trên mỏm đá (nhỏ, như ở xa)
  const lx = 404, rk = ramp("#a89aa8");
  E(g, lx, 122, 18, 6, rk.b); E(g, lx - 3, 120, 10, 3, rk.l);
  const wt = ramp("#fdfdff"), rd = ramp(HOT);
  for (let j = 0; j < 30; j++) { const w = 8 - Math.floor(j / 10); R(g, lx - w / 2 | 0, 88 + j, w, 1, Math.floor(j / 6) % 2 ? rd.b : wt.b); }
  R(g, lx - 4, 82, 8, 6, GOLD); R(g, lx - 5, 80, 10, 2, rd.d); R(g, lx - 1, 77, 2, 3, rd.d);
  if (season === "winter") R(g, lx - 5, 79, 10, 1, "#ffffff");
}

// ---------- quảng trường lát đá nhạt ----------
function plaza(g, winter) {
  const tl = ramp(STONE);
  R(g, 0, 160, FWW, RH - 160, tl.b);
  for (const [y0, h, off] of [[160, 12, 0], [172, 12, 14], [184, 16, 0]]) for (let x = -off; x < FWW; x += 28) {
    R(g, x, y0, 28, 1, tl.h); R(g, x, y0, 1, h, tl.l); R(g, x + 27, y0, 1, h, tl.d); R(g, x, y0 + h - 1, 28, 1, tl.d);
  }
  R(g, 0, 160, FWW, 2, "rgba(110,70,90,.16)");
  if (winter) for (let x = 0; x < FWW; x += 11) { R(g, x, 197, 8 + (x % 4), 2, "#ffffff"); }
}

// ---------- biển MAP hồng viền vàng ----------
function mapSign(g, x) {
  const w = pixWidth("MAP", 2) + 16, y = 126, gd = ramp(GOLDD);
  box(g, x - 2, y - 6, 4, B - y + 6, gd); box(g, x - 6, B - 3, 13, 3, ramp(PLUM));
  at(g, x - 22, y, () => put(g, w + 22, 20, (t) => {
    const s = ramp(PINK);
    t.fillStyle = s.b; t.beginPath(); t.moveTo(0, 10); t.lineTo(10, 0); t.lineTo(w + 10, 0); t.lineTo(w + 10, 20); t.lineTo(10, 20); t.fill();
    R(t, 10, 0, w, 1, s.h); R(t, 10, 17, w, 3, GOLD);
    pixText(t, "MAP", 16, 5, PLUM, 2);
  }, { M: 2 }));
}

// ---------- hàng cờ FW: 3 cột vàng, cờ đứng hồng/vàng, dây bóng giữa các cột ----------
const FLAG_X = [72, 136, 200];
function flags(g, winter) {
  const gd = ramp(GOLDD);
  for (const x of FLAG_X) {
    box(g, x - 2, 28, 4, B - 28, gd); ball(g, x, 26, 4, 4, ramp(GOLD)); box(g, x - 6, B - 4, 13, 4, ramp(PLUM));
    const c = x === 136 ? GOLD : HOT;
    at(g, x + 2, 34, () => put(g, 22, 50, (t) => {
      const r = ramp(c); R(t, 0, 0, 22, 42, r.b); R(t, 0, 0, 22, 2, r.l); R(t, 20, 0, 2, 42, r.d);
      t.fillStyle = r.b; t.beginPath(); t.moveTo(0, 42); t.lineTo(11, 50); t.lineTo(22, 42); t.fill();
      pixText(t, "FW", 4, 10, x === 136 ? PLUM : CREAM, 2);
      heart(t, 7, 28, 3, x === 136 ? HOT : CREAM);
    }, { M: 2, drop: true }));
    if (winter) R(g, x - 4, 22, 8, 2, "#ffffff");
  }
  // dây bóng (tắt ban ngày)
  for (const [a, b] of [[72, 136], [136, 200]]) for (let i = 1; i < 8; i++) { const x = a + i * (b - a) / 8, y = 28 + Math.round(Math.sin(i / 8 * Math.PI) * 8); P(g, x, y - 1, INK); R(g, x - 1, y, 3, 2, "#f6e6b8"); }
}

// ---------- tường chụp ảnh PHOTO WALL: bảng trắng logo sao + tim lặp lại ----------
function photoWall(g, winter) {
  const wt = ramp(CREAM), gd = ramp(GOLDD);
  for (const px of [226, 326]) box(g, px, 64, 6, B - 64, gd);
  at(g, 230, 70, () => put(g, 98, 108, (t) => {
    box(t, 0, 0, 98, 108, wt);
    R(t, 0, 0, 98, 14, ramp(PINK).b); R(t, 0, 13, 98, 1, ramp(PINK).d);
    pixText(t, "PHOTO WALL", 49 - Math.round(pixWidth("PHOTO WALL", 1) / 2), 4, PLUM, 1);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
      const x = 6 + i * 15 + (j % 2 ? 7 : 0), y = 20 + j * 14; if (x > 88) continue;
      if ((i + j) % 2) star(t, x + 3, y + 4, GOLD); else heart(t, x, y + 1, 2, HOT);
    }
  }, { M: 2, drop: true }));
  if (winter) snowCap(g, 230, 70, 98);
  // vạch đứng chụp trên sàn
  R(g, 254, 184, 48, 2, HOT); R(g, 262, 182, 32, 1, ramp(HOT).l);
}

// ---------- thảm hồng + cột dây vàng ----------
function carpet(g) {
  const pk = ramp(HOT);
  R(g, 340, 178, FW_DOOR - 340, 14, pk.b); R(g, 340, 178, FW_DOOR - 340, 2, pk.l); R(g, 340, 190, FW_DOOR - 340, 2, pk.d);
  for (let x = 344; x < FW_DOOR; x += 10) P(g, x, 184, pk.h);
  const gd = ramp(GOLD), rope = ramp("#c94f72");
  const posts = []; for (let x = 352; x < 640; x += 48) posts.push(x);
  for (let i = 0; i < posts.length - 1; i++) for (let k = 0; k <= 48; k++) { const y = 156 + Math.round(Math.sin(k / 48 * Math.PI) * 5); R(g, posts[i] + k, y, 1, 2, rope.b); }
  for (const x of posts) { box(g, x - 2, 152, 4, 22, gd); ball(g, x, 151, 3, 3, gd); box(g, x - 5, 172, 11, 3, ramp(GOLDD)); }
}

// ---------- toà sàn diễn: kem–vàng, mái vòm kính, bảng tên, cửa kính vòm, hai cây cắt tỉa ----------
function venue(g, season) {
  const winter = season === "winter", cr = ramp(CREAM), gd = ramp(GOLD), gdd = ramp(GOLDD);
  // mái vòm kính (nửa bầu dục), sườn vàng
  const cx = FW_DOOR, top = 24;
  at(g, cx - 130, top, () => put(g, 260, 60, (t) => {
    E(t, 130, 60, 128, 58, ramp(SKY).d); E(t, 130, 60, 124, 54, ramp(SKY).b);
    E(t, 104, 34, 60, 18, ramp(SKY).l);
    for (const k of [-0.75, -0.4, 0, 0.4, 0.75]) for (let y = 4; y < 60; y++) { const hw = 124 * Math.sqrt(Math.max(0, 1 - ((60 - y) / 54) ** 2)); R(t, Math.round(130 + k * hw), y, 2, 1, gdd.b); }
    for (const y of [26, 44]) { const hw = 124 * Math.sqrt(Math.max(0, 1 - ((60 - y) / 54) ** 2)); R(t, Math.round(130 - hw), y, Math.round(2 * hw), 1, gdd.b); }
    R(t, 128, -2, 4, 8, gdd.b); ball(t, 130, -4, 4, 4, gd);
  }, { M: 6 }));
  if (winter) { E(g, cx, top + 6, 70, 6, "#ffffff"); }
  // thân toà
  box(g, 480, 84, 440, 106, cr);
  for (let x = 484; x < 916; x += 4) if ((x / 4) % 6 === 0) R(g, x, 100, 1, 88, cr.d);
  box(g, 472, 76, 456, 10, gd); R(g, 472, 76, 456, 1, gd.h); if (winter) snowCap(g, 472, 76, 456);
  box(g, 476, 182, 448, 8, ramp("#efe0cc"));
  // bảng tên
  const s = "PORT LUMI FASHION WEEK", sw = pixWidth(s, 2), bw = sw + 28;
  at(g, Math.round(cx - bw / 2), 88, () => put(g, bw, 20, (t) => { box(t, 0, 0, bw, 20, ramp(PLUM)); R(t, 3, 3, bw - 6, 1, ramp(PLUM).l); pixText(t, s, 14, 6, GOLD, 2); }, { M: 2, drop: true }));
  // cột vàng
  for (const x of [492, 600, 790, 898]) { box(g, x, 112, 10, 70, gd); R(g, x - 2, 110, 14, 3, gdd.b); R(g, x - 2, 180, 14, 3, gdd.b); }
  // cửa sổ vòm hai bên
  for (const x of [520, 548, 816, 844]) {
    R(g, x - 1, 117, 22, 50, gdd.b); glass(g, x, 126, 20, 40, "#fde6f0"); E(g, x + 10, 126, 10, 9, "#fde6f0"); R(g, x + 9, 118, 2, 48, gdd.d);
  }
  // cửa kính vòm lớn
  R(g, cx - 34, 120, 68, 70, gdd.o); E(g, cx, 122, 34, 22, gdd.o);
  R(g, cx - 32, 122, 64, 68, gd.b); E(g, cx, 124, 32, 20, gd.b);
  glass(g, cx - 28, 126, 26, 64, "#fff1d8"); glass(g, cx + 2, 126, 26, 64, "#fff1d8");
  E(g, cx, 126, 28, 16, "#fff1d8"); R(g, cx - 1, 110, 2, 80, gdd.b);
  star(g, cx, 116, CREAM);
  for (const x of [cx - 6, cx + 4]) R(g, x, 156, 2, 8, gdd.d);
  // hai cây cắt tỉa trong chậu vàng
  for (const px of [630, 760]) {
    box(g, px - 10, 168, 20, 14, gd); R(g, px - 12, 166, 24, 3, gdd.b);
    R(g, px - 1, 150, 3, 18, "#8a5a3c");
    const lf = ramp(winter ? "#8fae9a" : "#6fc06a");
    ball(g, px, 140, 13, 12, lf); ball(g, px, 120, 9, 8, lf);
    if (winter) { R(g, px - 7, 111, 14, 2, "#ffffff"); R(g, px - 9, 129, 18, 2, "#ffffff"); }
    else { P(g, px - 4, 136, HOT); P(g, px + 5, 142, HOT); P(g, px + 2, 116, HOT); }
  }
}

// ---------- quầy vé mái sọc ----------
function tickets(g, winter) {
  const cr = ramp(CREAM), pk = ramp(PINK);
  box(g, 952, 96, 76, 94, cr);
  for (let i = 0; i < 84; i += 12) { R(g, 948 + i, 80, 12, 14, i % 24 ? CREAM : HOT); R(g, 948 + i, 80, 12, 1, "#ffffff"); E(g, 954 + i, 94, 6, 3, i % 24 ? CREAM : HOT); }
  R(g, 946, 78, 86, 3, ramp(GOLDD).b); if (winter) R(g, 946, 75, 86, 3, "#ffffff");
  R(g, 962, 110, 56, 36, pk.o); R(g, 964, 112, 52, 32, "#fff1d8"); R(g, 964, 112, 52, 6, pk.b);
  pixText(g, "TICKETS", 990 - Math.round(pixWidth("TICKETS", 1) / 2), 104, PLUM, 1);
  inset(g, 980, 132, 20, 8, ramp(GOLD));
  // sạp báo trước quầy: giá gỗ nghiêng, bìa tạp chí LUMI tuần này vẽ ở drawFwChamp
  box(g, 958, 150, 64, 6, ramp(GOLDD));
  box(g, 962, 182, 56, 6, ramp("#c98d5e")); for (const x of [964, 1012]) R(g, x, 156, 3, 28, ramp("#c98d5e").d);
  for (const [x, c] of [[966, LAV], [1006, MINT]]) { box(g, x, 160, 10, 22, ramp(c)); R(g, x + 2, 163, 6, 2, CREAM); }
}

// ---------- khung áp phích lớn: ảnh quán quân Fashion Week tuần gần nhất (ảnh vẽ ở drawFwChamp) ----------
function lineup(g, winter) {
  const gd = ramp(GOLD), gdd = ramp(GOLDD);
  for (const px of [1056, 1162]) box(g, px, 140, 6, B - 140, gdd);
  at(g, 1048, 40, () => put(g, 122, 104, (t) => {
    box(t, 0, 0, 122, 104, gd); R(t, 5, 5, 112, 94, ramp(PLUM).b); R(t, 5, 5, 112, 2, ramp(PLUM).l);
    pixText(t, "WINNER", 61 - Math.round(pixWidth("WINNER", 1) / 2), 9, GOLD, 1);
    const x = POSTER.x - 1048, y = POSTER.y - 40;
    R(t, x, y, POSTER.w, POSTER.h, "#7f4d6e");
    E(t, x + 28, y + 22, 12, 14, "#9a6a8a"); E(t, x + 28, y + 66, 24, 30, "#9a6a8a");
    R(t, x - 2, y + POSTER.h, POSTER.w + 4, 12, CREAM);
    star(t, 12, 20, GOLD); star(t, 110, 20, GOLD);
  }, { M: 2, drop: true }));
  if (winter) snowCap(g, 1048, 40, 122);
}
// ô ảnh trên áp phích (toạ độ thế giới) + bảng tên dưới ảnh
export const POSTER = { x: 1081, y: 56, w: 56, h: 74 };

// ---------- cổng hoa hồng ----------
function arch(g, season) {
  const winter = season === "winter", lf = ramp(winter ? "#8fae9a" : "#7fc89a"), rose = ramp(winter ? "#f6dce4" : HOT), pk = ramp(PINK);
  for (const px of [1190, 1244]) box(g, px, 80, 6, B - 80, ramp("#fdfdff"));
  for (let a = 0; a <= 24; a++) {
    const k = a / 24, x = 1193 + Math.round(27 + Math.cos(Math.PI - k * Math.PI) * 27), y = 82 - Math.round(Math.sin(k * Math.PI) * 30);
    ball(g, x, y, 5, 4, lf, false);
    if (a % 3 === 0) ball(g, x, y - 1, 3, 3, a % 6 ? rose : pk);
  }
  for (const px of [1193, 1247]) for (let y = 92; y < 186; y += 14) { ball(g, px, y, 5, 4, lf, false); ball(g, px + (y % 28 ? 1 : -1), y - 1, 3, 3, (y / 14) % 2 ? rose : pk); }
  if (winter) for (let x = 1196; x < 1244; x += 6) R(g, x, 50 + Math.abs(x - 1220) / 2 | 0, 4, 1, "#ffffff");
}

// ver: "new" = bản vẽ lại theo tờ 18 (song/pho-7-moi.js), "old" = bản cũ bên dưới (giữ nguyên, chọn ở Menu > Hình cảnh)
export function drawFweek(season = "spring", ver = artOf("fw")) {
  if (ver === "new") return drawFweekNew(season);
  const c = document.createElement("canvas"); c.width = FWW; c.height = RH;
  const g = c.getContext("2d"), winter = season === "winter";
  harbour(g, season);
  plaza(g, winter);
  mapSign(g, 22);
  flags(g, winter);
  photoWall(g, winter);
  venue(g, season);
  carpet(g);
  tickets(g, winter);
  lineup(g, winter);
  arch(g, season);
  return c;
}

// ---------- tin quán quân trên quảng trường: băng rôn giữa hàng cờ, ảnh trên áp phích, bìa tạp chí LUMI ----------
// champ = { name, img (hình người 72×144), dy (đỉnh đầu lệch so với Lina, headDy) } hoặc null (chưa có Fashion Week nào); vẽ đè lên lớp phố, toạ độ thế giới − cam
export function drawFwChamp(g, cam, champ) {
  g.save(); g.translate(-cam, 0);
  // băng rôn giữa hai cột cờ đầu
  const txt = champ ? "WINNER " + champ.name.toUpperCase() : "SUNDAY SHOW", tw = pixWidth(txt, 1), bx = 136 - Math.round((tw + 16) / 2);
  R(g, 76, 94, 120, 1, ramp(GOLDD).d);
  at(g, bx, 96, () => put(g, tw + 16, 13, (t) => { box(t, 0, 0, tw + 16, 13, ramp(CREAM)); R(t, 0, 11, tw + 16, 2, HOT); pixText(t, txt, 8, 3, PLUM, 1); }, { M: 1, drop: true }));
  if (champ) {
    // áp phích: cắt nửa trên người
    g.drawImage(champ.img, 8, Math.max(0, 4 + (champ.dy || 0)), POSTER.w, POSTER.h, POSTER.x, POSTER.y, POSTER.w, POSTER.h);
    const nm = champ.name.toUpperCase(), nw = pixWidth(nm, 1);
    pixText(g, nm, POSTER.x + (POSTER.w >> 1) - (nw >> 1), POSTER.y + POSTER.h + 3, PLUM, 1);
    // bìa tạp chí: nền hồng, chữ LUMI, mặt quán quân
    const m = MAG;
    at(g, m.x, m.y, () => put(g, m.w, m.h, (t) => {
      R(t, 0, 0, m.w, m.h, "#ffd6e2"); t.drawImage(champ.img, 14, 22 + (champ.dy || 0), 44, 58, 0, 6, m.w, m.h - 6);
      R(t, 0, 0, m.w, 7, HOT); pixText(t, "LUMI", (m.w >> 1) - (pixWidth("LUMI", 1) >> 1), 1, CREAM, 1);
    }, { M: 1, drop: true }));
  }
  g.restore();
}

// ban đêm: phủ tối; mái vòm, cửa kính, cửa sổ vòm, quầy vé sáng vàng khi sàn diễn mở; dây bóng trên cờ và mép mái vòm bật
export const MAG = { x: 978, y: 158, w: 26, h: 34 };   // bìa tạp chí trên sạp báo
const LIT = [[672, 126, 56, 64], [520, 126, 20, 40], [548, 126, 20, 40], [816, 126, 20, 40], [844, 126, 20, 40], [964, 112, 52, 32]];
export function drawFweekLight(g, cam, vw, min, season, open) {
  const d = skyAt(sunMin(min, season)).dark;
  if (d <= 0) return;
  g.fillStyle = `rgba(36,26,74,${d * 0.85})`; g.fillRect(0, 0, vw, RH);
  if (d < 0.2) return;
  const k = Math.min(1, (d - 0.2) * 3);
  g.save(); g.translate(-cam, 0); g.globalAlpha = k;
  // mái vòm sáng ấm (tô lại kính, giữ sườn vàng)
  if (open) {
    g.fillStyle = "rgba(255,226,160,.55)";
    for (let y = 30; y < 84; y++) { const hw = 124 * Math.sqrt(Math.max(0, 1 - ((84 - y) / 54) ** 2)); g.fillRect(Math.round(FW_DOOR - hw), y, Math.round(2 * hw), 1); }
    for (const [x, y, w, h] of LIT) { g.fillStyle = "rgba(255,224,150,.6)"; g.fillRect(x, y, w, h); }
  }
  // dây bóng: cờ + vành mái vòm
  const bulbs = ["#ffd86b", "#ff8fab", "#fff6ea", "#c9b6ff"];
  let n = 0;
  for (const [a, b] of [[72, 136], [136, 200]]) for (let i = 1; i < 8; i++) { const x = a + i * (b - a) / 8, y = 28 + Math.round(Math.sin(i / 8 * Math.PI) * 8); R(g, x - 1, y, 3, 2, bulbs[n++ % 4]); }
  for (let x = 476; x < 926; x += 10) R(g, x, 78, 3, 2, bulbs[n++ % 4]);
  for (let x = 1052; x < 1168; x += 8) { R(g, x, 42, 2, 2, bulbs[n++ % 4]); R(g, x, 140, 2, 2, bulbs[n++ % 4]); }
  // ngọn hải đăng
  R(g, 400, 82, 8, 6, "#fff1a8");
  g.restore();
}
