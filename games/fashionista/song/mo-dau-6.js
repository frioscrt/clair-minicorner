// Cảnh mở đầu Chapter 6 "Signature" (C6.2 phiên A, 09/12/2026): buổi sáng trước Fashion Week, bình minh.
// Theo bản Chapter 6 đã chốt (cot-truyen/nhap-chapter-6.md, mục "Cảnh mở đầu") và hai tờ tham khảo
// tham-khao/chapter-6/67-mo-dau-khung-chinh.png (khung chính, chốt màu bình minh) · 68-mo-dau-8-khoanh-khac.png (8 khoảnh khắc).
// 9 cảnh nối nhau: 1 hải đăng quay đèn lần cuối rồi tắt khi mặt trời lên · 2 hai công nhân trên thang kéo dây cờ FW
// · 3 cắt dây chồng tạp chí LUMI, bìa "WHO'S NEXT?" · 4 Vivi kẹp bảng ghi chép cạnh quầy vé, gạch một dòng
// · 5 Bella xoay một vòng trước PHOTO WALL, đèn flash nháy, xong cười nhạt · 6 Madame Rose mở Lumi Boutique, lau áp phích
// Fashion Week cũ ố vàng trong góc tủ kính · 7 cả quảng trường lúc bình minh (khung tờ 67, quảng trường là tấm trong game
// pho-7-moi.js, tỉ lệ 1:1) · 8 người đưa thư nhét phong thư dấu sáp vàng vào khe cửa căn hộ (ván có Maple House thì cửa
// Maple House) · 9 trong phòng, đèn bàn may vẫn bật cạnh bản vẽ dở, phong thư nằm dưới cửa. Mờ dần.
// Như Chương 5 (Clair 09/12: người lệch cỡ với nhà ngoài phố), cảnh 2–6, 8, 9 vẽ cận theo cỡ người. Người vẽ bằng drawLina.
// Lời kể và tấm bảng chương là chữ HTML (index.html), file này chỉ vẽ. Cao cố định CH = 200, rộng W theo màn hình (260–460).
// Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật (put), trời tô từng dải, tia hải đăng và đèn bàn là mảng sáng đặc, không toả mờ.
// Đèn chiếu từ mặt trời thấp bên phải (bình minh, như tờ 67): bóng đổ dài sang trái.
import { R, P, E, ramp, box, put, ball } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { FWW } from "./pho-7.js";
import { drawFweekNew } from "./pho-7-moi.js";
import { npcById, npcLook } from "./npc.js";
import { RIVALS } from "./thi.js";
import { drawLina, W as PW, H as PH } from "../lina-hd.js";

export const CH = 200;
// các cảnh (giây)
const SHOTS = [
  ["light", 0, 4.4], ["flags", 4.4, 8.2], ["lumi", 8.2, 11.8], ["vivi", 11.8, 15.2], ["bella", 15.2, 18.8],
  ["rose", 18.8, 22.6], ["plaza", 22.6, 26.6], ["mail", 26.6, 30.6], ["lamp", 30.6, 99],
];
// 4 dòng kể [bắt đầu, dài]: 1 hải đăng · 2 cờ + LUMI (đồ của người khác, tên của người khác) · 3 cả quảng trường · 4 phong thư + đèn bàn
export const LINES = [[0.8, 3.4], [4.8, 6.6], [23, 3.4], [27.2, 7]];
export const T_STOP = 35, T_FADE = 35.4, T_TITLE = 36.6;   // khung đứng yên · bắt đầu mờ · hiện tấm bảng
/** Dòng kể thứ mấy đang hiện ở giây t (-1 nếu không có). */
export function lineAt(t) { for (let i = 0; i < LINES.length; i++) if (t >= LINES[i][0] && t < LINES[i][0] + LINES[i][1]) return i; return -1; }

// bảng màu bình minh (prompt tờ 67)
const LAV = "#b8a8e0", LAVD = "#9a8ac8", PEACH = "#ffc9a8", DAWN = "#ffd98a", SEA = "#a8c4e8", SEAD = "#8aa6d8", STONE = "#e8e0ea",
  CARPET = "#ff9fbf", HOT = "#f27aa6", GOLD = "#e9c46a", CREAM = "#fff6ea", RED = "#e8706a", PLUM = "#5a3a4a", PINK = "#ffc2d1",
  WOOD = "#c98d5e", TEAL = "#4fb7c3", BEAM = "rgba(255,243,190,.42)";
const ease = (k) => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k);
const step = (k, n) => Math.floor(Math.max(0, Math.min(1, k)) * n) / n;   // chuyển động theo bậc cho ra chất điểm ảnh
const lerp = (a, b, k) => a + (b - a) * k;
const clamp01 = (k) => Math.max(0, Math.min(1, k));
const hash = (n) => { let x = (n * 374761393) ^ 0x5bf03635; x = Math.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };

// ---------- chữ pixel: bộ chữ phố + "?" ----------
const EXTRA = { "?": "111001011000010", ":": "01010" };
const cw = (ch) => EXTRA[ch] ? EXTRA[ch].length / 5 : pixWidth(ch, 1);
const tw = (s, k = 1) => [...s].reduce((n, ch) => n + (cw(ch) + 1) * k, 0) - k;
function txt(g, s, x, y, col, k = 1) {
  for (const ch of s) {
    const f = EXTRA[ch];
    if (f) { const w = f.length / 5; g.fillStyle = col; for (let i = 0; i < f.length; i++) if (f[i] === "1") g.fillRect(x + (i % w) * k, y + Math.floor(i / w) * k, k, k); }
    else pixText(g, ch, x, y, col, k);
    x += (cw(ch) + 1) * k;
  }
}

// ---------- hình dựng sẵn (có viền), lưu lại theo khoá ----------
const SPR = new Map();
function sprite(id, w, h, fn, M = 6) {
  if (SPR.has(id)) return SPR.get(id);
  const c = document.createElement("canvas"); c.width = w + 2 * M; c.height = h + 2 * M;
  const g = c.getContext("2d"); g.translate(M, M); put(g, w, h, fn, { M }); const s = { c, M }; SPR.set(id, s); return s;
}
const blit = (g, s, x, y) => g.drawImage(s.c, Math.round(x) - s.M, Math.round(y) - s.M);

// ---------- người (drawLina, khung 72 × 144 như trong game) ----------
const PEOPLE = new Map();
function person(key, look) {
  if (PEOPLE.has(key)) return PEOPLE.get(key);
  const buf = drawLina(look), c = document.createElement("canvas"); c.width = PW; c.height = PH;
  const img = new ImageData(PW, PH); img.data.set(buf); c.getContext("2d").putImageData(img, 0, 0);
  let foot = PH - 1; for (; foot > 0; foot--) { let any = false; for (let x = 0; x < PW; x++) if (buf[(foot * PW + x) * 4 + 3]) { any = true; break; } if (any) break; }
  const o = { c, foot }; PEOPLE.set(key, o); return o;
}
// bóng đổ dài sang trái (mặt trời thấp bên phải)
function stand(g, p, sx, gy = 192, shadow = true, flip = false) {
  if (shadow) { R(g, Math.round(sx - 30), gy - 1, 34, 2, "rgba(90,70,150,.26)"); R(g, Math.round(sx - 22), gy + 1, 22, 1, "rgba(90,70,150,.2)"); }
  const x = Math.round(sx - PW / 2), y = gy - p.foot;
  if (flip) { g.save(); g.translate(x + PW, y); g.scale(-1, 1); g.drawImage(p.c, 0, 0); g.restore(); } else g.drawImage(p.c, x, y);
  return [x, y];
}
const WAVE_HAND = [17, 34], CUP_HAND = [33, 62];
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
const rival = (id) => ({ ...RIVALS.find((r) => r.id === id).look });
const roseLook = () => ({ ...npcLook(npcById("rose"), 0) });
// công nhân (vai phụ): mũ lưỡi trai xám, áo thun, quần yếm xám xanh (như tờ 68 khung 2)
const WORKER = (hair, shirt) => ({ ...BLANK, skin: "#e8b896", eye: PLUM, hair: { id: "messyShort", color: hair },
  top: { id: "tee", colors: [shirt, "#8a8ea8"] }, dress: { id: "dungarees", colors: ["#7a80a8", "#c8c8d8"] }, shoes: { id: "boots", colors: ["#6a5a5a"] },
  hat: { id: "baseball", colors: ["#9a9eb8", "#7a7e98"] } });
// người đưa thư (tờ 68 khung 7): mũ lưỡi trai xanh chàm, áo khoác chàm, túi da nâu đeo chéo
const CARRIER = { ...BLANK, skin: "#f0c4a0", eye: PLUM, hair: { id: "messyShort", color: "#6a4a3a" },
  top: { id: "tee", colors: ["#6a74b0", "#4a5490"] }, bottom: { id: "straight", colors: ["#5a6090"] }, shoes: { id: "sneakers", colors: ["#8a6a5a"] },
  hat: { id: "baseball", colors: ["#5a64a8", "#3a4488"] }, bag: { id: "satchel" } };

// ---------- trời bình minh (tờ 67): oải hương trên cao, xuống đào, sát biển một dải vàng; vài sao cuối còn sót ----------
const SKY = ["#a898d8", "#b0a0dc", "#b8a8e0", "#c4aede", "#d4b4d6", "#e6bcc8", "#f6c4b4", "#ffc9a8", "#ffd49a", "#ffd98a"];
function dawnSky(g, W, t, hz = 120, sun = 0, sunX = null) {
  const bh = hz / SKY.length;
  SKY.forEach((c, i) => R(g, 0, Math.round(i * bh), W, Math.ceil(bh) + 1, c));
  for (let i = 1; i < SKY.length; i++) {   // mép dải: hàng chấm so le, không chuyển màu mịn
    const y = Math.round(i * bh);
    for (let x = (i % 2); x < W; x += 2) P(g, x, y - 1, SKY[i]);
    for (let x = (i % 2) + 1; x < W; x += 4) P(g, x, y - 2, SKY[i]);
  }
  // sao 4 cánh còn sót góc trái trên, mờ dần khi trời sáng
  if (sun < 0.7) for (const [x, y, big] of [[22, 9, 1], [44, 16, 0], [12, 26, 0]]) {
    if (Math.floor(t * 2 + x) % 5 === 0) continue;
    P(g, x, y, "#ffffff"); if (big) { P(g, x - 1, y, "#e8e0ff"); P(g, x + 1, y, "#e8e0ff"); P(g, x, y - 1, "#e8e0ff"); P(g, x, y + 1, "#e8e0ff"); }
  }
  // mặt trời nhô lên khỏi mặt biển theo bậc (đĩa vàng đặc, không toả)
  if (sun > 0) {
    const sx = sunX ?? Math.round(W * 0.82), r = 11, up = Math.round(step(sun, 8) * 14);
    g.save(); g.beginPath(); g.rect(0, 0, W, hz); g.clip();
    E(g, sx, hz + r - up, r, r, "#ffc070"); E(g, sx, hz + r - up, r - 2, r - 2, "#ffe08a"); E(g, sx - 3, hz + r - up - 3, 4, 3, "#fff3c0");
    g.restore();
  }
}
// biển phẳng: dải xanh tím nhạt, vài vệt vàng lấp lánh (đứng yên theo bậc)
function dawnSea(g, W, t, y0 = 120, y1 = 160, sx = null) {
  const bands = ["#c4d4f0", SEA, "#9cb6e0", SEAD];
  const bh = (y1 - y0) / bands.length;
  bands.forEach((c, i) => R(g, 0, Math.round(y0 + i * bh), W, Math.ceil(bh) + 1, c));
  R(g, 0, y0, W, 1, "#ffe8c0");
  const k = Math.floor(t * 3);
  for (let i = 0; i < 22; i++) {
    const x = Math.round(hash(i) * W), y = Math.round(y0 + 3 + hash(i + 50) * (y1 - y0 - 6));
    if ((i + k) % 4 === 0) continue;
    R(g, x, y, 4 + (i % 3) * 2, 1, i % 3 ? "#ffe8a8" : "#fff6dc");
  }
  if (sx != null) for (let j = 0; j < 7; j++) R(g, sx - 8 + (j % 2) * 3, y0 + 2 + j * 4, 16 - j * 2, 1, "#ffe08a");   // đường nắng trên mặt nước
}
function sparkle(g, x, y, c = "#fff6c8", big = false) {
  x = Math.round(x); y = Math.round(y);
  P(g, x, y, "#ffffff"); P(g, x - 1, y, c); P(g, x + 1, y, c); P(g, x, y - 1, c); P(g, x, y + 1, c);
  if (big) { P(g, x - 2, y, c); P(g, x + 2, y, c); P(g, x, y - 2, c); P(g, x, y + 2, c); P(g, x, y - 3, "#ffffff"); P(g, x, y + 3, "#ffffff"); }
}
// sao 4 cánh to (đèn flash, lóe sáng) — mảng đặc
function flash(g, cx, cy, s, c = "#fff6c8") {
  const r = ramp(c);
  for (let i = 0; i <= s; i++) { const w = Math.max(1, Math.round((s - i) / 2)); R(g, cx - w + 1, cy - i, 2 * w - 1, 1, r.b); R(g, cx - w + 1, cy + i, 2 * w - 1, 1, r.b); R(g, cx - i, cy - w + 1, 1, 2 * w - 1, r.b); R(g, cx + i, cy - w + 1, 1, 2 * w - 1, r.b); }
  R(g, cx - 1, cy - 1, 3, 3, "#ffffff");
}

// ================= 1 · hải đăng quay đèn lần cuối, rồi tắt khi mặt trời lên =================
function lighthouseSpr() {   // cận: thân sọc trắng đỏ, ban công, phòng đèn, mái đỏ; đứng trên mỏm đá
  return sprite("lh6", 40, 104, (t) => {
    const wt = ramp("#fdfaff"), rd = ramp(RED), rk = ramp("#b4a6c4");
    for (let j = 0; j < 62; j++) {
      const w = 18 + Math.round(j / 62 * 8), x = 20 - Math.round(w / 2), c = Math.floor(j / 12) % 2 ? rd : wt;
      R(t, x, 32 + j, w, 1, c.b); R(t, x, 32 + j, 3, 1, c.d); R(t, x + w - 3, 32 + j, 2, 1, c.l);   // mặt trời bên phải: mép phải sáng, mép trái tối
    }
    R(t, 17, 70, 6, 9, "#6a5a8a"); R(t, 18, 71, 4, 1, "#8a7aa8");                       // cửa sổ nhỏ
    box(t, 7, 28, 26, 4, ramp("#8a6a7a")); for (let x = 8; x < 32; x += 3) R(t, x, 25, 1, 3, "#8a6a7a"); R(t, 7, 24, 26, 1, "#8a6a7a");   // ban công + lan can
    box(t, 12, 12, 16, 13, ramp("#d8dcea"));                                                // khung phòng đèn
    R(t, 18, 12, 1, 13, "#a8acc0"); R(t, 23, 12, 1, 13, "#a8acc0");
    t.fillStyle = rd.b; t.beginPath(); t.moveTo(9, 12); t.lineTo(20, 2); t.lineTo(31, 12); t.fill();   // mái
    R(t, 20, 4, 6, 1, rd.l); R(t, 19, 0, 2, 3, rd.d);
    // mỏm đá dưới chân
    for (const [cx, cy, rx, ry] of [[6, 98, 10, 6], [34, 98, 10, 6], [20, 100, 16, 5]]) ball(t, cx, cy, rx, ry, rk);
  }, 2);
}
function rocks(W) {   // mỏm đá lớn ra biển + vài viên rời
  return sprite("rk6-" + W, W, 60, (t) => {
    const rk = ramp("#b4a6c4"), mo = ramp("#8a9a7a");
    for (const [cx, cy, rx, ry] of [[W * 0.6 - 40, 34, 26, 16], [W * 0.6 + 34, 36, 28, 14], [W * 0.6, 28, 34, 20], [W * 0.6 + 62, 46, 14, 8], [W * 0.6 - 66, 46, 14, 8]]) ball(t, Math.round(cx), cy, rx, ry, rk);
    for (const [cx, cy] of [[W * 0.6 - 20, 14], [W * 0.6 + 16, 16]]) ball(t, Math.round(cx), cy, 10, 4, mo, false);   // rêu cỏ trên đỉnh
  }, 2);
}
function beamWedge(g, x, y, dir, len, spread) {   // tia đèn: hình nêm sáng đặc, mỗi hàng một bậc (không mờ)
  for (let i = 0; i < len; i += 2) {
    const h = Math.max(1, Math.round(2 + i * spread)), xx = dir > 0 ? x + i : x - i - 2;
    R(g, xx, Math.round(y - h / 2), 2, h, BEAM);
  }
}
function shotLight(g, W, t) {
  const rise = clamp01((t - 1.4) / 3), off = t > 2.8;
  dawnSky(g, W, t, 120, rise, Math.round(W * 0.86));
  dawnSea(g, W, t, 120, CH, Math.round(W * 0.86));
  blit(g, rocks(W), 0, 132);
  const lx = Math.round(W * 0.6) - 20, ly = 48;
  blit(g, lighthouseSpr(), lx, ly);
  // đèn: quay (tia sang trái, thu lại, sang phải), tới lúc trời sáng thì tắt
  const cx = lx + 20, cy = ly + 18;
  if (!off) {
    const ph = Math.floor(t * 6) % 8;   // 8 bậc một vòng
    const w = [1, 0.7, 0.35, 0, 0, 0.35, 0.7, 1][ph], dir = ph < 4 ? -1 : 1;
    if (w > 0) beamWedge(g, dir < 0 ? cx - 4 : cx + 4, cy, dir, Math.round(W * 0.5 * w), 0.12 * w);
    R(g, cx - 4, cy - 4, 8, 8, "#fff1a8"); R(g, cx - 2, cy - 3, 3, 2, "#ffffff");
  } else {
    R(g, cx - 4, cy - 4, 8, 8, "#c8d0e8"); R(g, cx - 3, cy - 3, 2, 2, "#e8ecf8");
    if (t < 3.3) sparkle(g, cx + 6, cy - 8, "#fff6c8", true);
  }
  // hải âu nhỏ bay qua
  const bx = Math.round(W * 0.2 + t * 14), by = 40 - Math.round(Math.sin(t * 2) * 3), fl = Math.floor(t * 5) % 2;
  R(g, bx - 3, by + (fl ? 0 : -1), 3, 1, "#fdfaff"); R(g, bx + 1, by + (fl ? 0 : -1), 3, 1, "#fdfaff"); P(g, bx, by + 1, "#fdfaff");
}

// ================= 2 · hai công nhân trên thang kéo dây cờ FW lên =================
function railBack(W) {   // trời + biển + lan can trắng + sàn đá oải hương + mép thảm hồng (cận)
  return sprite("rail6-" + W, W, CH, (t) => {
    const cr = ramp("#fbf3f6"), st = ramp(STONE);
    for (let x = 4; x < W; x += 9) { R(t, x, 128, 4, 22, cr.b); R(t, x + 3, 128, 1, 22, cr.l); R(t, x, 128, 1, 22, cr.d); }
    box(t, 0, 122, W, 6, cr, { hi: false }); R(t, 0, 122, W, 1, cr.h);
    for (let x = 30; x < W; x += 110) { box(t, x, 116, 12, 34, cr); R(t, x - 2, 114, 16, 3, cr.l); }
    R(t, 0, 150, W, CH - 150, st.b);
    for (const [y0, h, off] of [[150, 12, 0], [162, 14, 18], [176, 24, 0]]) for (let x = -off; x < W; x += 36) { R(t, x, y0, 36, 1, st.l); R(t, x + 35, y0, 1, h, st.d); R(t, x, y0, 1, h, st.l); }
    R(t, 0, 150, W, 2, "rgba(110,80,150,.16)");
    const cp = ramp(CARPET); R(t, 0, 184, W, 16, cp.b); R(t, 0, 184, W, 2, cp.l); R(t, 0, 198, W, 2, cp.d);
  }, 0);
}
function ladderSpr() {   // thang chữ A gỗ, nhìn ngang
  return sprite("lad6", 30, 44, (t) => {
    const w = ramp(WOOD);
    for (let j = 0; j < 44; j++) { const k = j / 44; R(t, Math.round(12 - k * 11), j, 3, 1, w.b); R(t, Math.round(15 + k * 11), j, 3, 1, w.d); }
    for (let y = 11; y < 42; y += 10) { const k = y / 44; R(t, Math.round(12 - k * 11), y, Math.round(6 + k * 22), 2, w.l); }
    box(t, 9, 0, 12, 4, ramp("#a8acc0"));
  }, 2);
}
const FLAG_COL = [CARPET, CREAM, DAWN];
function pennant(g, x, y, i) {   // cờ đuôi nhọn 14 × 15, chữ FW
  const c = ramp(FLAG_COL[i % 3]);
  for (let j = 0; j < 15; j++) { const w = Math.max(1, Math.round(14 * (1 - j / 15))); R(g, x + 7 - (w >> 1), y + j, w, 1, j < 2 ? c.l : c.b); P(g, x + 7 + (w >> 1), y + j, c.d); }
  R(g, x, y, 14, 1, c.o);
  pixText(g, "FW", x + 2, y + 2, i % 3 === 1 ? HOT : PLUM, 1);
}
function stringPath(x0, y0, x1, y1, sag, u) { return [lerp(x0, x1, u), lerp(y0, y1, u) + Math.sin(u * Math.PI) * sag]; }
function drawString(g, x0, y0, x1, y1, sag, n) {
  for (let i = 0; i <= 60; i++) { const [x, y] = stringPath(x0, y0, x1, y1, sag, i / 60); R(g, Math.round(x), Math.round(y), 2, 1, "#8a6a7a"); }
  for (let i = 0; i < n; i++) { const u = 0.16 + 0.68 * (i + 0.5) / n, [x, y] = stringPath(x0, y0, x1, y1, sag, u); pennant(g, Math.round(x) - 7, Math.round(y) + 1, i); }
}
function shotFlags(g, W, t) {
  dawnSky(g, W, t, 120, 0.5);
  dawnSea(g, W, t, 120, 150, Math.round(W * 0.82));
  blit(g, railBack(W), 0, 0);
  const lx = Math.round(W * 0.2), rx = Math.round(W * 0.8), gy = 192;
  blit(g, ladderSpr(), lx - 15, gy - 44); blit(g, ladderSpr(), rx - 15, gy - 44);
  // hai người đứng bậc trên cùng (chân ở đỉnh thang), tay giơ lên
  const done = t > 2.8, top = gy - 42;
  const a = person("wkA" + (done ? "D" : "W"), { ...WORKER("#6a4a3a", "#c8b8a0"), pose: done ? "peace" : "wave", expr: done ? "happy" : { eyes: "normal", mouth: "small", brows: "normal", extras: [] } });
  const b = person("wkB", { ...WORKER("#3a2a2a", "#a8b8c8"), pose: "wave", expr: "smile" });
  const [ax, ay] = stand(g, a, lx + 4, top, false);
  const [bx, by] = stand(g, b, rx - 4, top, false, true);
  const h0 = [ax + WAVE_HAND[0], ay + WAVE_HAND[1]], h1 = [bx + PW - 1 - WAVE_HAND[0], by + WAVE_HAND[1]];
  // dây: lúc đầu đầu phải còn thõng xuống giữa sàn, người bên phải kéo lên theo bậc tới tay mình
  const k = step(ease((t - 0.5) / 2.2), 7);
  const ex = Math.round(lerp(W * 0.6, h1[0], k)), ey = Math.round(lerp(176, h1[1], k)), sag = Math.round(lerp(10, 16, k));
  drawString(g, h0[0], h0[1], ex, ey, sag, 7);
  if (k < 1) for (let i = 0; i < 4; i++) R(g, ex - 1 + (i % 2), ey + i * 2, 1, 2, "#8a6a7a");   // đầu dây lủng lẳng
  if (done && t < 3.4) for (let i = 0; i < 3; i++) sparkle(g, Math.round(lerp(h0[0], h1[0], 0.25 + i * 0.25)), Math.round(lerp(h0[1], h1[1], 0.25 + i * 0.25)) - 6, "#fff6c8", i === 1);
}

// ================= 3 · cắt dây chồng tạp chí LUMI, bìa trống chỉ có "WHO'S NEXT?" =================
function standBack(W) {   // trong sạp báo: vách gỗ, mái sọc hồng kem viền vỏ sò ở trên, mặt quầy gỗ dưới
  return sprite("nst6-" + W, W, CH, (t) => {
    const w = ramp("#b07a50"), w2 = ramp("#a06e48");
    R(t, 0, 0, W, CH, w.b);
    for (let x = 0, i = 0; x < W; x += 16, i++) { R(t, x, 0, 15, 150, (i % 2 ? w2 : w).b); R(t, x + 15, 0, 1, 150, w.dd); R(t, x, 0, 1, 150, w.l); }
    for (let x = -4, i = 0; x < W; x += 24, i++) { const c = ramp(i % 2 ? CREAM : "#ff9fb8"); R(t, x, 0, 24, 18, c.b); R(t, x, 0, 24, 2, c.h); E(t, x + 12, 18, 12, 6, c.b); R(t, x + 23, 0, 1, 18, c.d); }
    const ct = ramp("#d8a070"); box(t, 0, 150, W, 50, ct); R(t, 0, 151, W, 2, ct.h); for (let y = 160; y < CH; y += 10) R(t, 0, y, W, 1, ct.d);
  }, 0);
}
function stackSpr() {   // chồng tạp chí: mép giấy hồng nhiều lớp
  return sprite("stk6", 80, 30, (t) => {
    for (let i = 0; i < 10; i++) { const c = ramp(i % 2 ? "#ffb8cc" : "#ffd6e2"), off = (i * 3) % 4 - 1; R(t, 2 + off, 27 - i * 3, 76, 3, c.b); R(t, 2 + off, 27 - i * 3, 76, 1, c.h); R(t, 77 + off, 27 - i * 3, 1, 3, c.d); }
  }, 2);
}
function coverSpr() {   // bìa: kem nhạt, LUMI hồng ở trên, chữ WHO'S NEXT? to ở giữa
  return sprite("cov6", 64, 50, (t) => {
    const c = ramp("#fff6ea"); box(t, 0, 0, 64, 50, c); R(t, 2, 2, 60, 46, "#fffaf2");
    const lw = tw("LUMI", 2); txt(t, "LUMI", 32 - (lw >> 1) + 1, 6, ramp(HOT).d, 2); txt(t, "LUMI", 32 - (lw >> 1), 5, HOT, 2);
    const a = tw("WHO'S", 2), b = tw("NEXT?", 2);
    txt(t, "WHO'S", 32 - (a >> 1), 20, PLUM, 2); txt(t, "NEXT?", 32 - (b >> 1), 33, PLUM, 2);
  }, 2);
}
function scissorsSpr(open) {
  return sprite("sci6" + (open ? "O" : "C"), 30, 18, (t) => {
    const gd = ramp(GOLD), m = ramp("#d8dcea");
    E(t, 22, 4, 5, 4, gd.b); E(t, 22, 4, 2, 1.5, "#b08a5a"); E(t, 24, 13, 5, 4, gd.b); E(t, 24, 13, 2, 1.5, "#b08a5a");
    for (let i = 0; i < 16; i++) { const o = open ? Math.round(i * 0.35) : Math.round(i * 0.12); R(t, 16 - i, 8 - o, 1, 2, m.b); R(t, 16 - i, 9 + o, 1, 2, m.d); }
    P(t, 16, 9, PLUM);
  }, 2);
}
function sleeveSpr() {   // tay áo kem + bàn tay cầm kéo đưa vào từ mép phải
  return sprite("slv6", 40, 16, (t) => { const s = ramp("#f6eadf"), sk = ramp("#f6cdb2"); box(t, 12, 0, 28, 16, s); R(t, 12, 4, 28, 1, s.d); ball(t, 8, 8, 7, 6, sk); }, 2);
}
function shotLumi(g, W, t) {
  blit(g, standBack(W), 0, 0);
  const sx = Math.round(W / 2 - 40), sy = 122;
  blit(g, stackSpr(), sx, sy);
  const cut = t > 1.6, rise = step(ease((t - 1.8) / 0.8), 4);
  // bìa trên cùng: nằm trên chồng, cắt dây xong thì dựng lên khoe chữ
  const cs = coverSpr();
  if (!cut || rise === 0) {
    R(g, sx + 6, sy - 4, 68, 5, "#fffaf2"); R(g, sx + 6, sy - 4, 68, 1, "#ffffff"); R(g, sx + 6, sy, 68, 1, "#e8d8c8");
    txt(g, "LUMI", sx + 30, sy - 4, HOT, 1);
  } else {
    blit(g, cs, sx + 8, sy - 6 - Math.round(rise * 46));
    if (rise >= 1 && t < 3.2) { flash(g, sx + 4, sy - 46, 5, DAWN); flash(g, sx + 78, sy - 30, 4, DAWN); }
  }
  // dây buộc: hai vòng trắng ngang dọc; cắt xong thì hai đầu rơi thõng ra mép quầy
  const tw0 = "#fdfaf2", tw1 = "#d8ccc0";
  if (!cut) { R(g, sx + 38, sy - 6, 2, 38, tw0); R(g, sx + 39, sy - 6, 1, 38, tw1); R(g, sx - 2, sy + 12, 84, 2, tw0); }
  else { for (let i = 0; i < 6; i++) { R(g, sx + 4 - i * 2, sy + 24 + i, 2, 2, tw0); R(g, sx + 76 + i * 2, sy + 24 + i, 2, 2, tw0); } }
  // kéo + tay áo vào từ phải, cắt "tách"
  const hx = Math.round(lerp(W + 10, sx + 44, step(ease(t / 1.4), 8))), hy = sy + 2;
  if (t < 1.9) { blit(g, sleeveSpr(), hx + 22, hy - 2); blit(g, scissorsSpr(!cut || Math.floor(t * 6) % 2), hx, hy); }
  if (cut && t < 2) { for (let i = 0; i < 3; i++) R(g, sx + 32 + i * 6, sy - 10 - (i % 2) * 3, 2, 3, DAWN); }   // vạch "tách"
}

// ================= 4 · Vivi kẹp bảng ghi chép cạnh quầy vé, gạch một dòng =================
function boothBack(W) {   // quầy vé cận: vách gỗ kem, mái sọc hồng, cửa cuốn còn kéo nửa chừng, bảng TICKET
  return sprite("bth6-" + W, W, CH, (t) => {
    const wl = ramp("#f3e2c8"), st = ramp(STONE);
    R(t, 0, 0, W, 160, "#cfc4e6");
    for (let x = 0; x < W; x += 20) R(t, x, 24, 1, 136, "#bfb4da");
    const bx = Math.round(W * 0.48), bw = W - bx + 10;
    box(t, bx, 30, bw, 130, wl); for (let x = bx + 10; x < W; x += 12) R(t, x, 34, 1, 126, wl.d);
    for (let x = bx - 6, i = 0; x < W; x += 18, i++) { const c = ramp(i % 2 ? CREAM : "#ff9fb8"); R(t, x, 22, 18, 14, c.b); R(t, x, 22, 18, 2, c.h); E(t, x + 9, 36, 9, 4, c.b); }
    const sh = ramp("#c8c8dc"); box(t, bx + 12, 52, bw - 30, 56, sh); for (let y = 56; y < 108; y += 4) R(t, bx + 13, y, bw - 32, 1, sh.d);   // cửa cuốn kéo nửa
    R(t, bx + 12, 108, bw - 30, 20, "#5a4a6a"); box(t, bx + 6, 128, bw - 18, 8, ramp(WOOD));
    box(t, bx + 22, 4, 64, 16, ramp("#8a3a5a")); pixText(t, "TICKET", bx + 54 - (pixWidth("TICKET", 1) >> 1), 9, CREAM, 1);
    R(t, 0, 160, W, CH - 160, st.b); for (let x = 0; x < W; x += 36) R(t, x, 160, 1, 40, st.d); R(t, 0, 160, W, 2, st.l);
  }, 0);
}
function clipSmall() { return sprite("clp6s", 14, 18, (t) => { box(t, 0, 2, 14, 16, ramp(WOOD)); R(t, 2, 4, 10, 12, "#fffaf2"); for (let y = 6; y < 15; y += 3) R(t, 4, y, 6, 1, "#a8a0b8"); box(t, 4, 0, 6, 4, ramp("#a8acc0")); }, 2); }
function checklist(g, x, y, t) {   // khung phóng to: bảng kẹp 4 dòng, 2 dòng đã tích, dòng 3 tích rồi gạch, dòng 4 còn trống
  const w = 92, h = 92, fr = ramp(WOOD);
  box(g, x, y, w, h, fr); R(g, x + 5, y + 8, w - 10, h - 13, "#fffaf2");
  box(g, x + w / 2 - 12, y - 4, 24, 10, ramp("#a8acc0"));
  const tick = (cx, cy, col) => { for (let i = 0; i < 3; i++) R(g, cx + i, cy + i, 2, 2, col); for (let i = 0; i < 6; i++) R(g, cx + 3 + i, cy + 2 - i, 2, 2, col); };
  for (let i = 0; i < 4; i++) {
    const ly = y + 16 + i * 18;
    box(g, x + 10, ly, 11, 11, ramp("#efe0d0")); R(g, x + 12, ly + 2, 7, 7, "#fffaf2");
    R(g, x + 28, ly + 5, 52, 2, "#b8b0c8");
    if (i < 2) tick(x + 11, ly + 3, HOT);
  }
  const k = clamp01((t - 1) / 1.2), ly = y + 16 + 2 * 18;
  if (k > 0.2) tick(x + 11, ly + 3, HOT);
  if (k > 0.4) R(g, x + 26, ly + 5, Math.round(56 * step((k - 0.4) / 0.6, 7)), 2, HOT);   // gạch dòng
}
function shotVivi(g, W, t) {
  blit(g, boothBack(W), 0, 0);
  const vx = Math.round(W * 0.3), done = t > 2.4;
  const vp = person("vivi" + (done ? "D" : "N"), { ...rival("vivi"), pose: "teacup", expr: done ? { eyes: "half", mouth: "smile", brows: "normal", extras: [] } : { eyes: "normal", mouth: "neutral", brows: "flat", extras: [] } });
  const [px, py] = stand(g, vp, vx, 194);
  blit(g, clipSmall(), px + CUP_HAND[0] - 6, py + CUP_HAND[1] - 12);
  if (t > 0.5) {
    const cx = Math.min(W - 98, vx + 44);
    for (let i = 0; i < 6; i++) R(g, cx - i, 120 - i, 1, 6 - i, "#c8a070");   // đuôi khung chỉ về bảng kẹp
    checklist(g, cx, 26, t);
  }
  if (t > 2.2 && t < 2.7) sparkle(g, px + 40, py + 30, "#fff6c8", true);   // kính loé
}

// ================= 5 · Bella xoay một vòng trước PHOTO WALL, flash nháy, xong cười nhạt =================
function photoWallBack(W) {
  return sprite("pw6-" + W, W, CH, (t) => {
    const pk = ramp("#ffd6e2");
    R(t, 0, 0, W, 176, pk.b);
    for (let y = 8, row = 0; y < 170; y += 26, row++) for (let x = row % 2 ? 14 : -6, i = 0; x < W; x += 40, i++) {
      if (i % 2) pixText(t, "FW", x, y, "#f6a8c4", 2);
      else { R(t, x + 3, y, 2, 8, "#f6a8c4"); R(t, x, y + 3, 8, 2, "#f6a8c4"); }
    }
    R(t, 0, 172, W, 4, pk.d);
    const cp = ramp(CARPET); R(t, 0, 176, W, 24, cp.b); R(t, 0, 176, W, 2, cp.l); for (let x = 0; x < W; x += 40) R(t, x, 186, 20, 1, cp.l);
  }, 0);
}
function cameraSpr() {   // máy ảnh của thợ chụp (bóng lilac đậm ở góc dưới)
  return sprite("cam6", 26, 20, (t) => { const b = ramp("#5a4a7a"); box(t, 0, 4, 26, 16, b); box(t, 4, 0, 8, 5, b); ball(t, 13, 12, 6, 6, ramp("#8a7ab0")); E(t, 13, 12, 3, 3, "#3a2a5a"); P(t, 11, 10, "#ffffff"); }, 2);
}
function shotBella(g, W, t) {
  const flashOn = [0.3, 0.9, 1.5, 2.6, 3.1].some((a) => t >= a && t < a + 0.12);
  blit(g, photoWallBack(W), 0, 0);
  const bx = Math.round(W / 2), spinning = t > 0.3 && t < 2.1, f = spinning ? Math.floor((t - 0.3) * 8) % 4 : 0, calm = t >= 2.1;
  const bp = person("bella" + (calm ? "C" : spinning ? "S" : "N"), calm ? { ...rival("bella"), pose: "hip", expr: { eyes: "half", mouth: "smile", brows: "normal", extras: [] } }
    : { ...rival("bella"), pose: "wave", expr: { eyes: "closed", mouth: "smile", brows: "normal", extras: ["blush"] } });
  stand(g, bp, bx, 192, true, spinning && (f === 1 || f === 2));
  if (spinning) { for (let a = 0; a < 20; a++) { const ang = a / 20 * Math.PI * 2 + t * 7; if (a % 2) P(g, Math.round(bx + Math.cos(ang) * 26), Math.round(170 + Math.sin(ang) * 4), "#ffffff"); } }
  // thợ chụp hai góc dưới
  blit(g, cameraSpr(), 6, 178); blit(g, cameraSpr(), W - 34, 180);
  if (flashOn) {
    g.fillStyle = "rgba(255,250,240,.35)"; g.fillRect(0, 0, W, CH);
    flash(g, 19, 170, 9); flash(g, W - 21, 172, 9);
  }
  for (const [x, y, a] of [[W * 0.18, 60, 0.9], [W * 0.84, 46, 1.5], [W * 0.72, 120, 2.6]]) if (t >= a && t < a + 0.4) flash(g, Math.round(x), y, 6, "#fff6c8");
}

// ================= 6 · Madame Rose lau áp phích Fashion Week cũ ố vàng trong góc tủ kính Lumi Boutique =================
function boutiqueBack(W) {   // mặt tiền cận: tường hồng kem, mái sọc hồng, tủ kính lớn có chữ LUMI BOUTIQUE
  return sprite("btq6-" + W, W, CH, (t) => {
    const wl = ramp("#fbe4ea");
    R(t, 0, 0, W, CH, wl.b); for (let y = 30; y < 180; y += 10) R(t, 0, y, W, 1, wl.l);
    for (let x = -4, i = 0; x < W; x += 22, i++) { const c = ramp(i % 2 ? CREAM : "#ff9fb8"); R(t, x, 0, 22, 18, c.b); R(t, x, 0, 22, 2, c.h); E(t, x + 11, 18, 11, 5, c.b); R(t, x + 21, 0, 1, 18, c.d); }
    const fx = 10, fw = W - 20, fr = ramp("#8a3a5a");
    box(t, fx, 30, fw, 140, fr); R(t, fx + 5, 35, fw - 10, 130, "#b8c8e8");
    R(t, fx + 5, 35, fw - 10, 40, "#c4d2ee");
    for (let i = 0; i < 3; i++) for (let k = 0; k < 70; k++) { const xx = fx + 30 + i * 80 + Math.round(k * 0.45); if (xx < fx + fw - 8) P(t, xx, 40 + k, "#dce6f8"); }   // vệt kính
    // ma-nơ-canh mờ bên trong
    for (const mx of [fx + 40, fx + 96]) { E(t, mx, 76, 6, 6, "#a8b4d8"); R(t, mx - 8, 84, 16, 34, "#a8b4d8"); R(t, mx - 1, 118, 2, 30, "#98a4c8"); }
    box(t, fx, 164, fw, 8, ramp("#d8a0b0"));
    R(t, 0, 172, W, CH - 172, ramp(STONE).b); R(t, 0, 172, W, 2, ramp(STONE).d);
  }, 0);
}
const DUST = Array.from({ length: 40 }, (_, i) => [hash(i + 300), hash(i + 400)]);
function oldPosterSpr() {   // áp phích cũ: giấy ố vàng, chữ FASHION WEEK nâu hồng, bóng người mẫu, cành nguyệt quế
  return sprite("ofw6", 48, 64, (t) => {
    const p = ramp("#e8d4a8"); box(t, 0, 0, 48, 64, p); R(t, 3, 3, 42, 58, "#efdcb4");
    const a = tw("FASHION", 1), b = tw("WEEK", 1);
    txt(t, "FASHION", 24 - (a >> 1), 6, "#b0706a", 1); txt(t, "WEEK", 24 - (b >> 1), 13, "#b0706a", 1);
    const s = "#c89a8a"; E(t, 24, 26, 3, 3, s); R(t, 22, 29, 5, 8, s); for (let j = 0; j < 16; j++) R(t, 24 - Math.round(j * 0.5) - 2, 37 + j, 4 + j, 1, s);   // bóng người mẫu váy xoè
    for (let j = 0; j < 18; j++) { P(t, 9 + Math.round(Math.sin(j / 18 * Math.PI) * 3), 36 + j, "#b0906a"); P(t, 38 - Math.round(Math.sin(j / 18 * Math.PI) * 3), 36 + j, "#b0906a"); }
    for (const [x, y] of [[4, 60], [44, 4], [42, 58]]) R(t, x, y, 2, 2, "#d0b888");   // vết ố
  }, 2);
}
function clothSpr() { return sprite("clo6", 12, 10, (t) => { const c = ramp("#fdfaf2"); E(t, 6, 5, 6, 5, c.b); R(t, 2, 6, 8, 1, c.d); R(t, 3, 3, 4, 1, c.h); }, 2); }
function shotRose(g, W, t) {
  blit(g, boutiqueBack(W), 0, 0);
  pixText(g, "LUMI", 30, 50, "#fdfaff", 2); pixText(g, "BOUTIQUE", 30, 64, "#fdfaff", 1);
  const ox = Math.round(W * 0.56), oy = 56;
  blit(g, oldPosterSpr(), ox, oy);
  // bụi phủ trên kính trước áp phích, lau tới đâu sạch tới đó (từ trái qua phải)
  const k = step(ease((t - 0.6) / 2.4), 10);
  for (const [a, b] of DUST) { const x = ox + Math.round(a * 46), y = oy + Math.round(b * 62); if ((x - ox) / 48 > k) R(g, x, y, 2, 2, "rgba(200,190,170,.75)"); }
  // Rose đứng bên phải áp phích, tay giơ lên lau (khăn đi qua đi lại)
  const rx = ox + 48 + 26, wiping = k < 1;
  const rp = person("rose" + (wiping ? "W" : "D"), { ...roseLook(), pose: wiping ? "wave" : "teacup", expr: wiping ? { eyes: "half", mouth: "neutral", brows: "normal", extras: [] } : { eyes: "closed", mouth: "small", brows: "normal", extras: [] } });
  const [px, py] = stand(g, rp, rx, 192);
  if (wiping) { const cx = Math.round(ox + 4 + k * 38 + Math.sin(t * 10) * 4), cy = py + WAVE_HAND[1] - 4; for (let i = 0; i < 5; i++) P(g, Math.round(lerp(px + WAVE_HAND[0], cx + 6, i / 5)), Math.round(lerp(py + WAVE_HAND[1], cy + 4, i / 5)), "#8a3a5a"); blit(g, clothSpr(), cx, cy); }
  else { blit(g, clothSpr(), px + CUP_HAND[0] - 6, py + CUP_HAND[1] - 6); if (t < 3.4) sparkle(g, ox + 24, oy + 30, "#fff6c8", true); }
}

// ================= 7 · cả quảng trường lúc bình minh (khung tờ 67, tấm quảng trường trong game) =================
let FW = null;
const fwLayer = () => FW || (FW = drawFweekNew("spring"));
function shotPlaza(g, W, t) {
  const cam = Math.round(Math.max(0, Math.min(FWW - W, step(t / 4, 12) * 120)));
  dawnSky(g, W, t, 118, 1, Math.round(W * 0.7));
  dawnSea(g, W, t, 118, 160, Math.round(W * 0.7));
  g.drawImage(fwLayer(), -cam, 0);
  // phủ màu bình minh: oải hương nhạt (mảng đặc một lớp, không chuyển màu) + bóng dài sang trái dưới chân cột cờ
  g.fillStyle = "rgba(200,170,230,.16)"; g.fillRect(0, 0, W, CH);
  for (const x of [72, 136, 200]) { const sx = x - cam; R(g, sx - 44, 188, 42, 2, "rgba(120,90,170,.22)"); }
  // hải đăng xa đã tắt; dải nắng vàng trên mặt biển
  const lx = 412 - cam; if (lx > -10 && lx < W + 10) { R(g, lx - 4, 84, 8, 6, "#c8d0e8"); }
}

// ================= 8 · người đưa thư nhét phong thư dấu sáp vàng vào khe cửa =================
let MAPLE = false;   // ván đã có Maple House thì đổi sang cửa Maple House (warmOpening6 đặt)
function doorBack(W, maple) {   // cận cửa: căn hộ (tường kem, cửa xanh ngọc ô kính tròn) · Maple House (tường hồng phấn, ốp gỗ trắng, cửa hồng đậm vòm trắng, vòng hoa)
  return sprite("dr6-" + W + (maple ? "M" : "A"), W, CH, (t) => {
    const wl = ramp(maple ? "#ffd6e2" : "#f3e2c8");
    R(t, 0, 0, W, CH, wl.b);
    if (maple) for (let x = 0; x < W; x += 10) R(t, x, 0, 1, 150, wl.d); else for (let y = 6; y < 150; y += 12) for (let x = (y / 12) % 2 ? 0 : 12; x < W; x += 24) { R(t, x, y, 23, 1, wl.l); R(t, x + 23, y, 1, 12, wl.d); }
    if (maple) { const wd = ramp("#fdfaff"); box(t, 0, 140, W, 32, wd); for (let x = 0; x < W; x += 14) R(t, x, 142, 1, 30, wd.d); }
    const dx = Math.round(W * 0.56), dw = 52, dc = ramp(maple ? "#e0708f" : TEAL);
    box(t, dx - 6, 34, dw + 12, 142, ramp(maple ? "#fdfaff" : "#efe0d0"));
    if (maple) E(t, dx + dw / 2, 36, dw / 2 + 6, 14, ramp("#fdfaff").b);
    box(t, dx, 40, dw, 136, dc); R(t, dx + 6, 90, dw - 12, 1, dc.d); R(t, dx + 6, 130, dw - 12, 1, dc.d);
    if (maple) { box(t, dx + 12, 48, dw - 24, 30, ramp("#bfe3f5")); R(t, dx + dw / 2, 48, 1, 30, ramp(maple ? "#e0708f" : TEAL).d); }
    else { E(t, dx + dw / 2, 60, 12, 12, dc.dd); E(t, dx + dw / 2, 60, 10, 10, "#bfe3f5"); R(t, dx + dw / 2, 50, 1, 20, dc.d); R(t, dx + dw / 2 - 10, 60, 20, 1, dc.d); P(t, dx + dw / 2 - 4, 55, "#ffffff"); }
    box(t, dx + 14, 104, 24, 6, ramp(GOLD)); R(t, dx + 16, 106, 20, 2, "#7a5a3a");                         // khe thư đồng
    ball(t, dx + dw - 8, 118, 3, 3, ramp(GOLD));                                                            // tay nắm
    if (maple) { for (let a = 0; a < 16; a++) { const ang = a / 16 * Math.PI * 2; ball(t, Math.round(dx + dw / 2 + Math.cos(ang) * 9), Math.round(62 + Math.sin(ang) * 9), 3, 3, ramp(a % 3 ? "#7cc860" : "#ff9fb8"), false); } }
    const st = ramp(STONE); box(t, dx - 12, 176, dw + 24, 8, st); R(t, 0, 184, W, CH - 184, st.b); R(t, 0, 184, W, 1, st.d);
    // chậu hoa hồng bên phải cửa
    const px = dx + dw + 18; box(t, px, 156, 30, 20, ramp(CREAM)); for (let i = 0; i < 6; i++) ball(t, px + 4 + i * 4, 152 - (i % 2) * 3, 4, 4, ramp(i % 2 ? "#ff9fb8" : "#7cc860"), false);
  }, 0);
}
function envSpr() { return sprite("env6", 16, 11, (t) => { const c = ramp("#fff6ea"); box(t, 0, 0, 16, 11, c); for (let i = 0; i < 8; i++) { P(t, i, i * 0.6 | 0, c.d); P(t, 15 - i, i * 0.6 | 0, c.d); } ball(t, 8, 6, 2.5, 2.5, ramp("#e9b040"), false); P(t, 8, 6, "#fff3c0"); }, 2); }
function envBig(g, x, y) {   // khung phóng to phong thư dấu sáp vàng
  const w = 70, h = 46, c = ramp("#fff6ea"), fr = ramp("#d8ccc0");
  box(g, x - 4, y - 4, w + 8, h + 8, fr); box(g, x, y, w, h, c);
  for (let i = 0; i < 35; i++) { R(g, x + i, y + Math.round(i * 0.62), 1, 1, c.dd); R(g, x + w - 1 - i, y + Math.round(i * 0.62), 1, 1, c.dd); }
  const gd = ramp("#e9b040"); ball(g, x + w / 2, y + 23, 8, 8, gd); E(g, x + w / 2, y + 23, 5, 5, gd.d);
  const s = "#fff3c0"; R(g, x + w / 2 - 1, y + 19, 2, 8, s); R(g, x + w / 2 - 4, y + 22, 8, 2, s);   // sao trên dấu sáp
}
function shotMail(g, W, t) {
  blit(g, doorBack(W, MAPLE), 0, 0);
  const dx = Math.round(W * 0.56), slotX = dx + 26, slotY = 106;
  // đi vào từ trái, dừng trước cửa, đưa thư vào khe
  const k = step(ease(Math.min(1, t / 1.3)), 8), cx = Math.round(lerp(-30, dx - 22, k)), walking = k < 1;
  const f = walking ? Math.floor(t * 8) % 4 : 1;
  const cp = person("car" + (walking ? "w" + f : "s"), walking ? { ...CARRIER, walk: f, dir: 1, expr: "smile" } : { ...CARRIER, pose: "teacup", expr: { eyes: "normal", mouth: "small", brows: "normal", extras: [] } });
  const [px, py] = stand(g, cp, cx, 184);
  if (!walking) {
    const u = step(ease((t - 1.5) / 1), 6);   // phong thư trượt từ tay vào khe
    if (u < 1) {
      const ex = Math.round(lerp(px + CUP_HAND[0] + 2, slotX - 4, u)), ey = Math.round(lerp(py + CUP_HAND[1] - 4, slotY - 4, u));
      g.save(); if (u > 0.6) { g.beginPath(); g.rect(0, 0, slotX + 2 - Math.round((u - 0.6) / 0.4 * 12), CH); g.clip(); } blit(g, envSpr(), ex, ey); g.restore();
    } else if (t < 3.1) { for (let i = 0; i < 3; i++) R(g, slotX + 12 + i * 4, slotY - 8 - (i % 2) * 3, 2, 3, DAWN); }
    if (t > 1.3) envBig(g, Math.min(W - 80, dx + 64), 30);
  }
}

// ================= 9 · trong phòng: đèn bàn may còn bật cạnh bản vẽ dở, phong thư dưới cửa =================
function roomBack(W) {
  return sprite("rm6-" + W, W, CH, (t) => {
    const wl = ramp("#d8c8ee");
    R(t, 0, 0, W, CH, wl.b); for (let x = 0; x < W; x += 12) R(t, x, 0, 1, 130, wl.l);
    R(t, 0, 130, W, 2, wl.d);
    // cửa bên trái (có ô kính tròn), sàn gỗ
    const dc = ramp(MAPLE ? "#e0708f" : TEAL); box(t, 10, 40, 44, 140, dc); E(t, 32, 64, 9, 9, "#ffd9a8"); E(t, 32, 64, 7, 7, "#ffe8c0"); ball(t, 46, 112, 2.5, 2.5, ramp(GOLD));
    const fl = ramp("#c98d5e"); R(t, 0, 180, W, 20, fl.b); for (let x = 0; x < W; x += 30) R(t, x, 180, 1, 20, fl.d); R(t, 0, 180, W, 1, fl.l);
    // kệ ống chỉ trên tường
    const sx = Math.round(W * 0.6); box(t, sx, 30, 120, 6, ramp("#b07a50")); box(t, sx, 60, 120, 6, ramp("#b07a50"));
    const cols = ["#ff9fb8", "#ffd86b", TEAL, "#c9b6ff", "#7cc860", "#ffc9a8", "#fdfaff", "#e8706a"];
    for (let i = 0; i < 9; i++) for (const y of [16, 46]) { const x = sx + 6 + i * 12; if (x > W - 8) continue; box(t, x, y, 8, 14, ramp(cols[(i + y) % 8])); R(t, x - 1, y, 10, 2, "#e8d8c0"); R(t, x - 1, y + 12, 10, 2, "#e8d8c0"); }
    // bàn may gỗ dài
    const dk = ramp("#c98d5e"); box(t, 70, 132, W - 70, 10, dk); R(t, 70, 133, W - 70, 1, dk.h); box(t, 80, 142, 8, 38, ramp("#b07a50")); box(t, W - 16, 142, 8, 38, ramp("#b07a50"));
  }, 0);
}
function machineSpr() {   // máy may hồng chữ LUMI
  return sprite("mc6", 58, 40, (t) => {
    const p = ramp("#ff9fb8"); box(t, 0, 32, 58, 8, p); box(t, 40, 4, 16, 30, p); box(t, 2, 0, 54, 12, p); box(t, 4, 12, 8, 16, p);
    R(t, 4, 28, 8, 2, "#d8dcea"); pixText(t, "LUMI", 16, 4, CREAM, 1); ball(t, 49, 20, 4, 4, ramp(CREAM));
  }, 2);
}
function lampSpr(on) {   // đèn bàn tím oải hương: đế tròn, cần gập, chao
  return sprite("lmp6" + (on ? "1" : "0"), 34, 50, (t) => {
    const l = ramp("#a898d8"); box(t, 2, 44, 18, 6, l);
    for (let j = 0; j < 22; j++) R(t, 10 + Math.round(j * 0.5), 44 - j, 2, 1, l.d);
    for (let j = 0; j < 14; j++) R(t, 21 + Math.round(j * 0.4), 22 - j * 0.6 | 0, 2, 1, l.d);
    t.fillStyle = l.b; t.beginPath(); t.moveTo(16, 4); t.lineTo(30, 2); t.lineTo(34, 16); t.lineTo(20, 18); t.fill();
    R(t, 18, 6, 10, 1, l.h);
    if (on) R(t, 22, 14, 10, 3, "#fff3c0");
  }, 2);
}
function sketchSpr() {   // giấy vẽ dở: dáng đầm nét hồng, một nửa còn chưa tô
  return sprite("skt6", 40, 10, (t) => {
    R(t, 0, 0, 40, 10, "#fffaf2"); R(t, 0, 9, 40, 1, "#e8d8c8");
    const s = "#e0708f"; R(t, 18, 1, 4, 2, s); for (let j = 0; j < 6; j++) { P(t, 18 - j, 3 + j, s); P(t, 21 + j, 3 + j, s); } R(t, 12, 8, 16, 1, s);
    for (let j = 0; j < 5; j++) R(t, 19, 3 + j, 2, 1, "#ffc2d1");
    R(t, 30, 3, 6, 1, "#a8a0b8"); R(t, 30, 5, 4, 1, "#a8a0b8");
  }, 2);
}
function shotLamp(g, W, t) {
  blit(g, roomBack(W), 0, 0);
  // nắng sớm qua ô kính cửa hắt một vệt vàng nhạt lên sàn, dài dần theo bậc
  const sun = step(t / 4, 6);
  if (sun > 0) for (let i = 0; i < Math.round(30 * sun); i++) R(g, 40 + i, 182 + (i % 3), 10, 1, "rgba(255,217,138,.45)");
  // phong thư nằm dưới khe cửa
  blit(g, envSpr(), 58, 184);
  if (Math.floor(t * 2) % 3 === 0) sparkle(g, 64, 180, "#ffe08a");
  const lx = 96, ly = 84;
  // vùng sáng đèn bàn trên mặt bàn và tờ giấy: mảng hình thang sáng đặc
  for (let j = 0; j < 30; j++) { const w = 14 + j * 1.6; R(g, Math.round(lx + 27 - w / 2 + j * 0.6), ly + 18 + j, Math.round(w), 1, "rgba(255,243,190,.4)"); }
  blit(g, sketchSpr(), lx + 18, 124);
  // bút chì cạnh tờ giấy
  R(g, lx + 62, 128, 12, 2, "#ffd86b"); R(g, lx + 74, 128, 2, 2, "#f6cdb2"); P(g, lx + 76, 128, PLUM);
  blit(g, lampSpr(true), lx, ly);
  blit(g, machineSpr(), Math.min(W - 66, lx + 96), 92);
}

// ---------- ghép cảnh ----------
const SHOT_FN = { light: shotLight, flags: shotFlags, lumi: shotLumi, vivi: shotVivi, bella: shotBella, rose: shotRose, plaza: shotPlaza, mail: shotMail, lamp: shotLamp };
/** Vẽ một khung hình cảnh mở đầu Chapter 6 vào g (rộng W, cao CH) ở giây t. */
export function drawOpening6(g, W, t) {
  g.imageSmoothingEnabled = false;
  const tt = Math.min(t, T_STOP), sh = SHOTS.find(([, a, b]) => tt >= a && tt < b) || SHOTS[SHOTS.length - 1];
  g.save(); g.beginPath(); g.rect(0, 0, W, CH); g.clip();
  SHOT_FN[sh[0]](g, W, tt - sh[1]);
  g.restore();
  // chuyển cảnh: tối xuống rồi sáng lên trong 0,24 giây quanh mỗi chỗ cắt (4 bậc), màu tím bình minh
  for (let i = 1; i < SHOTS.length; i++) {
    const d = Math.abs(t - SHOTS[i][1]);
    if (d < 0.24) { g.fillStyle = `rgba(70,52,110,${(Math.ceil((1 - d / 0.24) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  }
  if (t < 0.3) { g.fillStyle = `rgba(70,52,110,${(Math.ceil((1 - t / 0.3) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  if (t >= T_FADE) { const a = Math.min(1, Math.floor((t - T_FADE) / (T_TITLE - T_FADE) * 6) / 6); g.fillStyle = `rgba(52,38,86,${a})`; g.fillRect(0, 0, W, CH); }
}
/** Vẽ trước người và quảng trường (gọi lúc chờ chạm) để lúc chiếu khỏi khựng. maple = ván đã có Maple House (đổi cửa). */
export function warmOpening6(look, maple = false) {
  MAPLE = !!maple;
  // vẽ thử mỗi cảnh hai khung vào một tấm nháp: dựng sẵn hết người, hình, quảng trường
  const c = document.createElement("canvas"); c.width = 460; c.height = CH; const g = c.getContext("2d");
  for (const [, a, b] of SHOTS) for (const k of [0.1, 3]) drawOpening6(g, 460, Math.min(a + k, b - 0.01, T_STOP));
  void look;
}
