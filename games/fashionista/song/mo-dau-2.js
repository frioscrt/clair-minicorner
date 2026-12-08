// Cảnh mở đầu Chapter 2 "Old Things, New Eyes" (C2.2, 08/12/2026): sáng sớm, Vintage Market thức dậy.
// Theo bản Chapter 2 đã chốt (cot-truyen/nhap-chapter-2.md, mục "Cảnh mở đầu") và hai tờ tham khảo
// tham-khao/chapter-2/39-mo-dau-khung-chinh.jpg (khung cuối, chốt màu trời) + 40-mo-dau-6-khoanh-khac.jpg (6 khoảnh khắc).
// 7 cảnh nối nhau: 1 cận cảnh kim máy hát hạ xuống đĩa · 2 Hazel giật khăn phủ sạp, dây đèn cổng chợ bật từng bóng
// · 3 đồng hồ quả lắc trong tủ kính Tick Tock, Daizy lật bảng CLOSED → OPEN · 4 cận cảnh cửa sổ Velvet Attic, Yena chỉnh váy nhung
// · 5 áp phích AUCTION 3 PM vừa dán lên cột đèn · 6 Margaret cầm tách trà cạnh đài phun nước, liếc sang · 7 Lina bước vào, ngẩng nhìn cổng chợ.
// Cảnh phố vẽ đúng phố Vintage Market trong game (drawVintage ở pho-3.js, tỉ lệ 1:1), người vẽ bằng drawLina như trong game.
// Lời kể và tấm bảng chương là chữ HTML (index.html), file này chỉ vẽ. Cao cố định CH = 200, rộng W theo màn hình (260–460).
// Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật (put), trời tô từng dải, không chuyển màu mượt, không toả mờ.
import { R, P, E, ramp, box, put, ball } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { drawVintage, VMW, VM_DX } from "./pho-3.js";   // L.5: phố nới VM_DX sau cổng chợ, toạ độ từ đèn đường trở đi cộng thêm VM_DX
import { ATTIC_KEEPER, TICK_KEEPER } from "./pho-3.js";
import { B } from "./phong.js";
import { npcById, npcLook } from "./npc.js";
import { ZONE_RIVALS } from "./thi.js";
import { drawLina, W as PW, H as PH } from "../lina-hd.js";

export const CH = 200;
// các cảnh (giây)
const SHOTS = [
  ["needle", 0, 4.6], ["hazel", 4.6, 9.4], ["tick", 9.4, 13.6], ["velvet", 13.6, 17.8],
  ["poster", 17.8, 21], ["marg", 21, 25.4], ["lina", 25.4, 99],
];
// 4 dòng kể [bắt đầu, dài]: 1 máy hát · 2 Hazel · 3 Tick Tock + Velvet Attic · 4 Margaret
export const LINES = [[0.8, 3.8], [5.2, 4], [10, 7.4], [21.4, 3.8]];
export const T_STOP = 30.6, T_FADE = 31, T_TITLE = 32.2;   // khung đứng yên · bắt đầu mờ · hiện tấm bảng
/** Dòng kể thứ mấy đang hiện ở giây t (-1 nếu không có). */
export function lineAt(t) { for (let i = 0; i < LINES.length; i++) if (t >= LINES[i][0] && t < LINES[i][0] + LINES[i][1]) return i; return -1; }

const BURG = "#8a3a4a", WAL = "#7a4e30", CREAM = "#fff3e0", BRASS = "#d9a441", PLUM = "#5a3a4a";
const ease = (k) => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k);
const step = (k, n) => Math.floor(Math.max(0, Math.min(1, k)) * n) / n;   // chuyển động theo bậc cho ra chất điểm ảnh
const lerp = (a, b, k) => a + (b - a) * k;
const hash = (n) => { let x = (n * 374761393) ^ 0x5bf03635; x = Math.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };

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
// đứng trên mặt đất y (mặc định vỉa hè phố): bóng mờ dưới chân rồi tới người; trả về toạ độ góc trên trái khung
function stand(g, p, sx, gy = B + 2, shadow = true) {
  if (shadow) E(g, sx, gy, 15, 3, "rgba(60,30,20,.25)");
  const x = Math.round(sx - PW / 2), y = gy - p.foot; g.drawImage(p.c, x, y); return [x, y];
}
// bàn tay giơ lên của dáng "wave" (tay bên trái màn hình) trong khung 72 × 144
const WAVE_HAND = [14, 41];
const hazelLook = () => ({ ...npcLook(npcById("hazel"), 1) });
const margLook = () => ZONE_RIVALS.find((r) => r.id === "margaret").look;

// ---------- trời buổi sáng: dải màu từ xanh nhạt xuống đào vàng, mặt trời thấp bên phải, biển xa ----------
const SKY = ["#bfe8ff", "#cbe9fa", "#dbe6f2", "#ecdfe6", "#fbdcd2", "#ffd8b8", "#ffe2a8"];
const HZ = 118;
function morningSky(g, W, t, cam = 0) {
  const bh = HZ / SKY.length;
  SKY.forEach((c, i) => R(g, 0, Math.round(i * bh), W, Math.ceil(bh) + 1, c));
  for (let i = 1; i < SKY.length; i++) {   // mép dải: hàng chấm so le
    const y = Math.round(i * bh);
    for (let x = (i % 2); x < W; x += 2) P(g, x, y - 1, SKY[i]);
    for (let x = (i % 2) + 1; x < W; x += 4) P(g, x, y - 2, SKY[i]);
  }
  // mặt trời thấp bên phải: vành vàng một vòng điểm, không toả mờ
  const sx = Math.round(W * 0.84), sy = 104, sr = ramp("#ffe7a0");
  E(g, sx, sy, 15, 15, "#ffe9b8"); E(g, sx, sy, 13, 13, sr.b); E(g, sx - 2, sy - 2, 9, 9, sr.l); R(g, sx - 7, sy - 8, 3, 2, "#fffbe8");
  // mây hồng kem trôi chậm
  for (const [x0, y, n] of [[40, 20, 0], [210, 36, 1], [380, 14, 2], [560, 30, 0]]) {
    const span = W + 120, x = ((x0 - cam * 0.08 - t * 2.5) % span + span) % span - 60;
    blit(g, cloudSpr(n), x, y);
  }
  // biển xa: hai dải xanh, vệt nắng vàng dưới mặt trời, lấp lánh
  R(g, 0, HZ - 8, W, 8, "#a8d4ea"); R(g, 0, HZ - 8, W, 1, "#e6f4fa"); R(g, 0, HZ, W, 42, "#8cc4e0");
  for (let i = 0; i < 40; i++) {
    const x = Math.round(((i * 53 - cam * 0.3) % (W + 20) + W + 20) % (W + 20)) - 10, y = HZ - 6 + Math.floor(hash(i) * 40);
    R(g, x, y, 3 + (i % 3), 1, "#c6e6f4"); if (Math.floor(t * 2 + hash(i + 7) * 4) % 3 === 0) P(g, x + 1, y - 1, "#ffffff");
  }
  for (let j = 0; j < 9; j++) { const w = Math.max(2, 18 - j * 2 - (Math.floor(t * 3 + j) % 2) * 2); R(g, sx - (w >> 1) + ((j + Math.floor(t * 2)) % 3 - 1), HZ - 6 + j * 4, w, 1, "#fff1c0"); }
}
function cloudSpr(n) {
  return sprite("cl2-" + n, 48, 18, (t) => {
    const r = ramp(n === 1 ? "#ffe6ec" : "#fff0e6");
    const puffs = [[12, 11, 9, 6], [24, 8, 11, 8], [36, 11, 9, 6], [n === 2 ? 30 : 18, 6, 7, 5]];
    for (const [x, y, rx, ry] of puffs) E(t, x, y + 1, rx, ry, r.d);
    for (const [x, y, rx, ry] of puffs) E(t, x, y, rx, ry, r.b);
    for (const [x, y, rx, ry] of puffs) E(t, x - 2, y - 2, rx * 0.6, ry * 0.5, r.l);
  });
}

// ---------- phố Vintage Market (1:1 như trong game) ----------
let STREET = null;
const street = () => STREET || (STREET = drawVintage("spring"));
// phần phố bên trái mép x = 0 (cảnh cuối Lina bước vào từ ngoài khung): lan can, bụi cây, vỉa hè, lòng đường như pho-3.js
function leftEdge() {
  return sprite("vm-left", 96, 200, (g) => {
    g.translate(96, 0);
    const ir = ramp("#4a5068"), X0 = -96;
    R(g, X0, 150, 96, 10, "#c9bba4"); R(g, X0, 150, 96, 1, "#ddd0ba");
    R(g, X0, 124, 96, 3, ir.b); R(g, X0, 124, 96, 1, ir.l); R(g, X0, 144, 96, 2, ir.b);
    for (let x = -93; x < 0; x += 5) R(g, x, 127, 1, 23, ir.d);
    for (let x = -70; x < 0; x += 40) { R(g, x - 2, 120, 4, 30, ir.b); ball(g, x, 119, 2.5, 2.5, ir, false); for (let i = 0; i < 4; i++) P(g, x - 4 + i * 3, 134 + (i % 2), ir.l); }
    const hd = ramp("#4f8a4a"); for (let x = -104; x < 8; x += 14) ball(g, x, 151 + ((x * 7) % 4), 9, 7, hd, false);
    R(g, X0, 160, 96, 30, "#e6d8c2");
    for (let y = 162, k = 0; y < 186; y += 8, k++) for (let x = X0 + (k % 2) * 10; x < 0; x += 20) { R(g, x, y, 18, 6, "#dccab0"); R(g, x, y, 18, 1, "#f0e4d2"); R(g, x + 18, y, 2, 7, "#cdb898"); }
    R(g, X0, 160, 96, 2, "#c9b49a");
    for (let x = X0; x < 0; x += 10) { R(g, x, 186, 9, 4, "#b8735a"); R(g, x, 186, 9, 1, "#cc8a70"); }
    R(g, X0, 190, 96, 3, "#a89478"); R(g, X0, 193, 96, 7, "#7d7f8f");
    for (let x = -70; x < 0; x += 40) R(g, x, 197, 18, 2, "#f2efe6");
  }, 0);
}
function streetAt(g, W, t, cam) {
  morningSky(g, W, t, cam);
  if (cam < 0) blit(g, leftEdge(), -96 - cam, 0);
  g.drawImage(street(), -Math.round(cam), 0);
}
const camFor = (cx, W) => Math.round(Math.max(0, Math.min(VMW - W, cx - W / 2)));

// dây đèn cổng chợ: cùng công thức bulbs(78, 282, 52, 6) ở pho-3.js. on(i) = bóng thứ i đã bật chưa
const GATE_BULBS = (() => { const out = []; for (let x = 88; x < 276; x += 18) { const k = (x - 78) / 204; out.push([x, Math.round(52 + 24 * k * (1 - k)) + 1 + 4]); } return out; })();
function gateBulbs(g, cam, on, t) {
  GATE_BULBS.forEach(([x, y], i) => {
    const sx = x - cam, lit = on(i);
    if (!lit) { E(g, sx, y, 2.5, 3, "#cfc2a6"); P(g, sx - 1, y - 2, "#e8dfcc"); return; }
    E(g, sx, y, 2.5, 3, "#fff3b8"); R(g, sx - 1, y - 2, 2, 2, "#ffffff");
    if (Math.floor(t * 3 + i) % 3 === 0) { P(g, sx - 4, y, "#ffe7a6"); P(g, sx + 4, y, "#ffe7a6"); P(g, sx, y + 5, "#ffe7a6"); }
  });
}
// nốt nhạc bay ra từ loa kèn (x, y trên màn hình), n nốt, chạy vòng theo t
function notes(g, x, y, t, n = 3, big = 1) {
  for (let i = 0; i < n; i++) {
    const a = ((t * 0.45 + i / n) % 1), px = Math.round(x + a * 26 * big + Math.sin((a + i) * 6) * 3), py = Math.round(y - a * 34 * big);
    if (a > 0.92) continue;
    blit(g, noteSpr(i % 2, big > 1), px, py);
  }
}
function noteSpr(kind, big) {
  const s = big ? 2 : 1;
  return sprite("note" + kind + s, 7 * s, 9 * s, (t) => {
    const c = kind ? "#e0708f" : "#b8506e";
    if (kind) { R(t, 1 * s, 6 * s, 3 * s, 3 * s, c); R(t, 3 * s, 1 * s, 1 * s, 6 * s, c); R(t, 3 * s, 1 * s, 3 * s, 1 * s, c); R(t, 5 * s, 1 * s, 1 * s, 2 * s, c); }
    else { R(t, 0, 6 * s, 3 * s, 3 * s, c); R(t, 2 * s, 0, 1 * s, 7 * s, c); R(t, 4 * s, 4 * s, 3 * s, 3 * s, c); R(t, 6 * s, 0, 1 * s, 5 * s, c); R(t, 2 * s, 0, 5 * s, 1 * s, c); }
  }, 2);
}
function sparkle(g, x, y, c = "#fff6c8", big = false) {
  P(g, x, y, "#ffffff"); P(g, x - 1, y, c); P(g, x + 1, y, c); P(g, x, y - 1, c); P(g, x, y + 1, c);
  if (big) { P(g, x - 2, y, c); P(g, x + 2, y, c); P(g, x, y - 2, c); P(g, x, y + 2, c); }
}

// ================= 1 · cận cảnh máy hát: kim hạ xuống đĩa, đĩa quay, nốt nhạc bay =================
function gramophone(t) {
  const br = ramp(BRASS), wd = ramp("#8a5a3a"), dk = ramp("#6a4430");
  // loa kèn: những vòng tròn nối nhau từ cổ (sau hộp) toả lên trên trái, miệng loa cánh hoa
  const bez = (k) => { const a = [76, 104], c = [88, 64], m = [50, 42]; return [lerp(lerp(a[0], c[0], k), lerp(c[0], m[0], k), k), lerp(lerp(a[1], c[1], k), lerp(c[1], m[1], k), k)]; };
  for (let i = 0; i <= 40; i++) { const k = i / 40, [x, y] = bez(k), r = 3 + Math.pow(k, 2.6) * 30; E(t, x + 1, y + 1, r * 0.95, r, br.d); E(t, x, y, r * 0.95, r, k > 0.85 ? br.l : br.b); }
  // miệng loa: vòng sáng ngoài, lòng tối dần, gân cánh hoa
  E(t, 50, 42, 32, 33, br.l); E(t, 51, 43, 26, 27, br.b); E(t, 52, 44, 19, 20, br.d); E(t, 53, 45, 12, 13, br.dd); E(t, 54, 46, 5, 6, "#5a3a2a");
  for (let a = 0; a < 8; a++) { const q = a * Math.PI / 4 + 0.3; for (let r = 8; r < 31; r += 1) P(t, Math.round(51 + Math.cos(q) * r), Math.round(43 + Math.sin(q) * r * 1.03), r > 26 ? br.b : br.d); }
  for (const [x, y] of [[32, 22], [36, 18], [28, 28]]) P(t, x, y, br.h);
  // hộp gỗ: viền đồng, ngăn kéo tay nắm
  box(t, 52, 108, 112, 38, wd); R(t, 52, 108, 112, 3, wd.l); R(t, 52, 116, 112, 2, br.b); R(t, 52, 116, 112, 1, br.l);
  R(t, 56, 140, 104, 2, wd.d); box(t, 92, 122, 32, 12, ramp("#9a6a44")); R(t, 105, 127, 6, 3, br.b); P(t, 105, 127, br.h);
  for (const x of [56, 156]) { R(t, x, 144, 6, 4, dk.b); }
  // mâm đĩa (đĩa vẽ riêng mỗi khung để quay)
  E(t, 102, 106, 46, 9, dk.dd); E(t, 102, 105, 45, 8, dk.b);
  // chân cần kim
  ball(t, 150, 102, 5, 4, br); R(t, 147, 96, 6, 6, br.b); R(t, 147, 96, 2, 6, br.l);
}
function record(g, ox, oy, spin) {
  const cx = ox + 102, cy = oy + 104;
  E(g, cx, cy, 40, 7.5, "#3a2a3a"); E(g, cx, cy, 34, 6, "#46344a"); E(g, cx, cy, 27, 4.8, "#3a2a3a"); E(g, cx, cy, 20, 3.6, "#46344a");
  E(g, cx, cy, 11, 2.6, "#f6e2c0"); E(g, cx, cy, 10, 2, "#e9a9b8"); R(g, cx - 1, cy - 1, 2, 1, PLUM);
  // vệt sáng trên rãnh đĩa quay theo góc
  for (const off of [0, Math.PI]) {
    const a = spin + off, x = Math.round(cx + Math.cos(a) * 28), y = Math.round(cy + Math.sin(a) * 5);
    R(g, x - 2, y, 5, 1, "#8a7a9a"); P(g, x, y, "#b8a8c8");
  }
  const la = spin * 1, lx = Math.round(cx + Math.cos(la) * 6), ly = Math.round(cy + Math.sin(la) * 1.3); P(g, lx, ly, BURG);
}
function toneArm(g, ox, oy, k) {   // k: 0 nhấc lên · 1 kim chạm đĩa
  const px = ox + 150, py = oy + 98, hx = Math.round(lerp(ox + 128, ox + 120, k)), hy = Math.round(lerp(oy + 82, oy + 99, k));
  const br = ramp(BRASS), n = 18;
  for (let i = 0; i <= n; i++) { const x = Math.round(lerp(px, hx, i / n)), y = Math.round(lerp(py, hy, i / n) - Math.sin(i / n * Math.PI) * 4); R(g, x - 1, y - 1, 3, 3, br.o); }
  for (let i = 0; i <= n; i++) { const x = Math.round(lerp(px, hx, i / n)), y = Math.round(lerp(py, hy, i / n) - Math.sin(i / n * Math.PI) * 4); R(g, x, y, 2, 1, br.l); P(g, x, y + 1, br.d); }
  R(g, hx - 5, hy - 1, 8, 5, "#4a3a3a"); R(g, hx - 5, hy - 1, 8, 1, "#6a5a5a"); R(g, hx - 3, hy + 4, 1, 2, "#c8c0c8");
}
function tableClock(t) {
  const wd = ramp(WAL), r = 9;
  E(t, 14, 12, 13, 11, wd.b); box(t, 1, 12, 26, 20, wd); E(t, 13, 11, 9, 7, wd.l); R(t, -1, 30, 30, 3, wd.d);
  E(t, 14, 16, r + 1, r + 1, ramp(BRASS).b); E(t, 14, 16, r - 1, r - 1, CREAM);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; P(t, Math.round(14 + Math.cos(a) * (r - 3)), Math.round(16 + Math.sin(a) * (r - 3)), PLUM); }
  R(t, 14, 10, 1, 6, PLUM); R(t, 14, 16, 4, 1, PLUM); R(t, 13, 15, 3, 3, BURG);
}
function vase(t) {
  const cr = ramp("#fff6ea"), lf = ramp("#5f9a52");
  E(t, 14, 40, 10, 12, cr.b); E(t, 12, 37, 5, 7, cr.l); R(t, 10, 26, 9, 6, cr.b); R(t, 8, 25, 13, 2, cr.l);
  ball(t, 6, 18, 5, 4, lf, false); ball(t, 24, 20, 5, 4, lf, false);
  for (const [x, y, c] of [[10, 10, "#ff9fb8"], [19, 9, "#ffc2d1"], [14, 3, "#f07a9a"], [6, 15, "#ffc2d1"], [23, 16, "#ff9fb8"], [15, 15, "#ffb8cc"]]) {
    const r = ramp(c); ball(t, x, y, 5, 4.5, r, false); for (let i = 0; i < 4; i++) P(t, x - 2 + (i % 2) * 3, y - 2 + (i >> 1) * 3, r.d); P(t, x, y, "#ffe7a6");
  }
}
function lace(g, x0, x1, y0, y1) {   // khăn ren kem: mép vỏ sò, lỗ ren thưa
  const cr = ramp("#fff6ea");
  R(g, x0, y0, x1 - x0, y1 - y0, cr.b); R(g, x0, y0, x1 - x0, 1, cr.h); R(g, x0, y0 + 3, x1 - x0, 1, cr.d);
  for (let x = x0 - ((x0 % 14) + 14) % 14; x < x1; x += 14) {
    E(g, x + 7, y1, 7, 5, cr.b); P(g, x + 7, y1 + 4, cr.o); R(g, x, y1 + 2, 1, 2, cr.o);
    for (const [dx, dy] of [[6, -8], [3, -14], [10, -14], [7, -20], [2, -4], [12, -4]]) R(g, x + dx, y1 + dy, 2, 2, cr.d);
    R(g, x + 6, y1 - 1, 2, 2, "#e8d6c8");
  }
}
function shotNeedle(g, W, t) {
  const cx = Math.round(W / 2 - t * 1.2);
  morningSky(g, W, t + 4, 0);
  // mép mái bạt sạp phía trên + cột gỗ trái: đứng dưới mái sạp nhìn ra
  const bu = ramp(BURG), cr = ramp(CREAM);
  for (let x = -16; x < W + 16; x += 16) { const k = ((x + 1600) / 16) % 2; R(g, x, 0, 16, 12, k ? cr.b : bu.b); E(g, x + 8, 12, 8, 5, k ? cr.b : bu.d); }
  R(g, 0, 0, W, 2, bu.d);
  const wd = ramp("#9a6a44"); box(g, cx - 172, 0, 14, 150, wd); box(g, cx + 166, 0, 14, 150, wd);
  // bàn gỗ phủ khăn ren
  R(g, 0, 146, W, 54, "#a8704a"); lace(g, -10, W + 10, 146, 188); R(g, 0, 194, W, 6, "#8a5a3a");
  // máy hát (hình có viền), đĩa quay, cần kim hạ
  const ox = cx - 118, oy = 2;
  blit(g, sprite("gramo", 170, 150, gramophone), ox, oy);
  const drop = 1.5, spin = t < drop ? 0 : (t - drop) * 5 + (t - drop) * (t - drop) * 0.6;
  record(g, ox, oy, spin);
  toneArm(g, ox, oy, t < 0.4 ? 0 : step(ease((t - 0.4) / (drop - 0.4)), 8));
  if (t >= drop) {   // đĩa quay: vạch chuyển động bên mép đĩa
    const f = Math.floor(t * 6) % 2;
    R(g, ox + 146, oy + 100 + f, 1, 3, "#f6e2e8"); R(g, ox + 149, oy + 99 + f, 1, 5, "#f6e2e8");
    if (t < drop + 0.35) { sparkle(g, ox + 118, oy + 96, "#fff6c8", true); }
    notes(g, ox + 44, oy + 20, t - drop, 4, 2);
  }
  blit(g, sprite("tclock", 28, 32, tableClock), cx + 62, 114);
  blit(g, sprite("vase2", 30, 52, vase), cx + 102, 94);
}

// ================= 2 · Hazel giật khăn phủ sạp, dây đèn cổng bật từng bóng =================
// khăn phủ: các cột dọc u ∈ [0, 1]; p = 0 phủ kín sạp · 1 rủ xuống từ tay Hazel
function cloth(g, cam, p, hand, t) {
  const r = ramp("#cf8a9a"), N = 58;
  const topOf = (x) => x > 124 && x < 156 ? 78 + Math.abs(x - 140) * 0.5 : x > 172 && x < 204 ? 94 + Math.abs(x - 188) * 0.3 : x > 230 && x < 262 ? 98 : 104;
  const cols = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, wx = 104 + u * 182;
    const a = [wx, topOf(wx), 142 + Math.sin(u * 19) * 2];
    const sway = Math.sin(t * 5 + u * 4) * 3 * (1 - u * 0.4);
    const b = [hand[0] + 2 - u * 30 + sway * u, hand[1] + 2 + u * 14, hand[1] + 34 + u * 30 + Math.sin(t * 4 + u * 6) * 2];   // rủ từ tay, bay chếch ra sau lưng Hazel
    const k = ease(p), lift = Math.sin(Math.PI * k) * (26 + u * 18);
    cols.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k) - lift, lerp(a[2], b[2], k) - lift * 0.6, u]);
  }
  for (let i = 0; i < N; i++) {
    const [x0, y0, z0, u] = cols[i], [x1] = cols[i + 1];
    const x = Math.round(Math.min(x0, x1) - cam), w = Math.max(1, Math.round(Math.abs(x1 - x0)) + 1), top = Math.round(y0), bot = Math.round(z0);
    if (bot <= top) continue;
    const fold = (u * 13) % 1, c = fold < 0.22 ? r.d : fold > 0.7 ? r.l : r.b;
    R(g, x, top, w, bot - top, c); R(g, x, top - 1, w, 1, r.o); R(g, x, bot, w, 1, r.o); R(g, x, bot - 2, w, 2, r.d);
  }
  const [lx, ly, lz] = cols[0], [rx, ry, rz] = cols[N];
  R(g, Math.round(lx - cam) - 1, Math.round(ly), 1, Math.round(lz - ly), r.o); R(g, Math.round(rx - cam) + 1, Math.round(ry), 1, Math.round(rz - ry), r.o);
}
function shotHazel(g, W, t) {
  const cam = Math.round(Math.max(-20, 186 - W / 2 - 4 + t * 2));
  streetAt(g, W, t, cam);
  gateBulbs(g, cam, (i) => t >= 0.9 + i * 0.24, t);
  const pull = Math.max(0, Math.min(1, (t - 1.0) / 1.3));
  const hz = person("hazel" + (pull > 0 ? "L" : "S"), { ...hazelLook(), pose: "wave", expr: pull > 0 ? "laugh" : "smile" });
  const hx = 92, [px, py] = [hx - cam - PW / 2, B + 2 - hz.foot];
  const hand = [hx - PW / 2 + WAVE_HAND[0], py + WAVE_HAND[1]];
  if (pull <= 0) cloth(g, cam, 0, hand, t);
  stand(g, hz, hx - cam);
  if (pull > 0) cloth(g, cam, step(pull, 10), hand, t);
  if (pull > 0.4) {   // bụi lấp lánh bay lên khỏi sạp
    for (let i = 0; i < 9; i++) { const a = (t - 1.5 + hash(i) * 0.6) % 1.6; if (a < 0 || a > 1.2) continue; sparkle(g, Math.round(130 + hash(i + 3) * 140 - cam), Math.round(110 - a * 30 - hash(i + 5) * 20), "#fff1c0", i % 3 === 0); }
  }
  if (pull >= 1) notes(g, 150 - cam, 78, t - 2.3, 3);
}

// ================= 3 · Tick Tock: đồng hồ quả lắc trong tủ kính, Daizy lật bảng CLOSED → OPEN =================
function grandClock(t) {
  const wd = ramp("#8a5a3a"), br = ramp(BRASS);
  box(t, 2, 10, 20, 40, wd); E(t, 12, 10, 11, 8, wd.b); E(t, 12, 9, 8, 5, wd.l); R(t, 0, 48, 24, 4, wd.d); R(t, 9, 0, 6, 3, br.b);
  E(t, 12, 12, 7, 7, br.b); E(t, 12, 12, 5.5, 5.5, CREAM);
  for (let i = 0; i < 12; i += 3) { const a = i * Math.PI / 6; P(t, Math.round(12 + Math.cos(a) * 4), Math.round(12 + Math.sin(a) * 4), PLUM); }
  R(t, 12, 8, 1, 4, PLUM); R(t, 12, 12, 3, 1, PLUM);
  R(t, 6, 22, 12, 24, "#4a3a3a"); R(t, 6, 22, 12, 1, "#6a5a5a");   // ô kính tối cho quả lắc
}
function signSpr(text) {
  return sprite("sign-" + text, 54, 17, (t) => {
    const wd = ramp("#c98d5e"); box(t, 0, 0, 54, 17, wd); R(t, 1, 1, 52, 1, wd.h);
    pixText(t, text, 27 - (pixWidth(text, 2) >> 1), 4, text === "OPEN" ? "#3f6a45" : BURG, 2);
  }, 2);
}
function shotTick(g, W, t) {
  const cam = camFor(930 + VM_DX + t * 2, W);
  streetAt(g, W, t, cam);
  // đồng hồ quả lắc đứng trong tủ kính, quả lắc đung đưa
  const cx = 908 + VM_DX - cam; blit(g, sprite("gclock", 24, 52, grandClock), cx - 12, 100);
  const sw = Math.sin(t * Math.PI / 0.6), bx = Math.round(cx + sw * 4);
  for (let i = 0; i < 16; i++) P(g, Math.round(cx + sw * 4 * i / 16), 124 + i, BRASS);
  ball(g, bx, 142, 3, 3, ramp(BRASS)); if (Math.abs(sw) > 0.92) { P(g, bx + (sw > 0 ? 5 : -5), 140, "#fff6ea"); P(g, bx + (sw > 0 ? 6 : -6), 143, "#fff6ea"); }
  const k = Math.max(0, Math.min(1, (t - 1.7) / 0.5)), q = step(k, 6), wid = Math.abs(Math.cos(q * Math.PI)), text = q < 0.5 ? "CLOSED" : "OPEN";   // bảng lật lúc 1,7–2,2 giây
  // Daizy đứng cạnh cửa, tay giơ lên lật bảng (vẽ trước, bảng đè lên tay cho thấy đang cầm mép bảng)
  const dz = person("daizy" + (k >= 1 ? "H" : "S"), { ...TICK_KEEPER, pose: "wave", expr: k >= 1 ? "happy" : "smile" });
  stand(g, dz, 966 + VM_DX + 30 - cam);
  // bảng gỗ treo trên cửa: lật quanh trục dọc (co bề ngang), qua nửa thì đổi mặt
  const s = signSpr(text), sx = 966 + VM_DX - cam, sy = 88;
  R(g, sx - 9, sy - 7, 1, 7, PLUM); R(g, sx + 8, sy - 7, 1, 7, PLUM); R(g, sx - 9, sy - 7, 18, 1, PLUM); R(g, sx - 1, sy - 9, 2, 2, BRASS);
  const dw = Math.max(2, Math.round((54 + 2 * s.M) * wid));
  g.drawImage(s.c, Math.round(sx - dw / 2), sy - s.M, dw, 17 + 2 * s.M);
  if (k >= 1 && t < 3.4) { sparkle(g, sx - 32, sy + 2, "#fff6c8", true); sparkle(g, sx + 31, sy + 12); }
}

// ================= 4 · cận cảnh cửa sổ Velvet Attic: Yena chỉnh chiếc váy nhung vừa mặc cho ma-nơ-canh =================
function brickWall(g, W, H) {
  const r = ramp("#b4574a"); R(g, 0, 0, W, H, r.b);
  for (let y = 0, k = 0; y < H; y += 8, k++) { R(g, 0, y + 7, W, 1, r.d); for (let x = (k % 2) * 9; x < W; x += 18) { R(g, x, y, 1, 7, r.d); const n = (x * 7 + y * 13) % 11; if (n === 0) R(g, x + 1, y, 17, 7, r.l); else if (n === 5) R(g, x + 1, y, 17, 7, r.dd); } }
}
function velvetDress(t) {   // váy nhung đỏ rượu cổ ren kem trên ma-nơ-canh (không kể chân đế)
  const v = ramp(BURG), cr = ramp("#fff6ea"), sk = ramp("#efe0cc");
  R(t, 28, 0, 6, 5, sk.d); E(t, 31, 0, 4, 2, sk.b);
  // thân áo + tay phồng
  box(t, 18, 6, 26, 26, v); ball(t, 16, 12, 6, 6, v); ball(t, 46, 12, 6, 6, v); R(t, 20, 8, 8, 20, v.l);
  // cổ ren tròn kem
  for (const s of [-1, 1]) { E(t, 31 + s * 6, 8, 8, 5, cr.b); E(t, 31 + s * 6, 7, 6, 3, cr.l); for (let i = 0; i < 4; i++) P(t, 31 + s * (2 + i * 3), 12, cr.d); }
  ball(t, 31, 13, 2, 2, ramp("#fff1f0"));
  // nơ eo
  R(t, 18, 30, 26, 4, v.d); ball(t, 26, 31, 4, 3, ramp("#a84a5a")); ball(t, 36, 31, 4, 3, ramp("#a84a5a")); ball(t, 31, 31, 2, 2, ramp("#c05a6a"));
  // chân váy xoè, nếp gấp, gấu ren
  for (let i = 0; i < 46; i++) { const hw = 13 + Math.round(i * 0.42); R(t, 31 - hw, 34 + i, hw * 2 + 1, 1, v.b); }
  for (let x = -6; x <= 6; x++) if (x % 3 === 0) { for (let i = 0; i < 44; i++) P(t, 31 + Math.round(x * (13 + i * 0.42) / 7), 35 + i, x > 0 ? v.d : v.l); }
  for (let x = 12; x < 52; x += 6) { E(t, x, 80, 3.5, 2.5, cr.b); }
  R(t, 12, 78, 40, 2, cr.d);
}
function sageDress(t) {
  const v = ramp("#8fae7a"), cr = ramp("#fff6ea");
  R(t, 20, 0, 4, 4, "#d8c8b0"); box(t, 13, 4, 18, 18, v); ball(t, 11, 8, 4, 4, v); ball(t, 33, 8, 4, 4, v); R(t, 16, 4, 12, 3, cr.b);
  for (let i = 0; i < 32; i++) { const hw = 9 + Math.round(i * 0.4); R(t, 22 - hw, 22 + i, hw * 2 + 1, 1, v.b); }
  R(t, 12, 21, 20, 2, ramp("#5f8a52").b); R(t, 20, 54, 4, 14, WAL); R(t, 12, 66, 20, 3, WAL);
}
function curtain(g, x, w, side, tie) {   // rèm nhung: nếp dọc, thắt lại ở y = tie
  const v = ramp(BURG);
  for (let y = 34; y < 168; y++) {
    const k = y < tie ? (y - 34) / (tie - 34) : 1 - (y - tie) / (168 - tie), ww = Math.round(w * (y < tie ? 1 - k * 0.55 : 0.45 + (1 - k) * 0.55));
    const x0 = side < 0 ? x : x + w - ww;
    for (let i = 0; i < ww; i++) { const f = (i + (side < 0 ? 0 : w - ww)) % 8; R(g, x0 + i, y, 1, 1, f < 2 ? v.d : f > 5 ? v.l : v.b); }
    P(g, side < 0 ? x0 + ww : x0 - 1, y, v.o);
  }
  const br = ramp(BRASS); box(g, side < 0 ? x : x + w - 18, tie - 3, 18, 5, br);
}
function shotVelvet(g, W, t) {
  const cx = Math.round(W / 2 + 6 - t * 1.2), ww = 296, wx0 = cx - ww / 2;
  brickWall(g, W, CH);
  // khung cửa sổ kem dày + giấy dán tường sọc trong tiệm
  const cr = ramp(CREAM); box(g, wx0 - 8, 26, ww + 16, 152, cr);
  R(g, wx0, 34, ww, 134, "#f4e2cc"); for (let x = wx0 + 6; x < wx0 + ww; x += 14) R(g, x, 34, 5, 134, "#ecd6bc");
  R(g, wx0, 34, ww, 3, "#e0c8ac");
  // ma-nơ-canh váy xanh xô thơm phía sau bên phải
  blit(g, sprite("sageD", 44, 70, sageDress), cx + 74, 84);
  // ma-nơ-canh váy nhung: váy đung đưa nhẹ lúc mới chỉnh
  const fx = cx - 52, sway = t < 2.4 ? Math.round(Math.sin(t * 9) * Math.max(0, 1.6 - t * 0.6)) : 0;
  R(g, fx - 1, 128, 3, 36, WAL); R(g, fx - 12, 162, 25, 4, ramp(WAL).d);
  blit(g, sprite("velD", 62, 84, velvetDress), fx - 31 + sway, 58);
  // Yena đứng cạnh, tay giơ lên chạm vai váy
  const yn = person("yena" + (t > 2 ? "P" : "S"), { ...ATTIC_KEEPER, pose: "wave", expr: t > 2 ? "pleased" : "smile" });
  stand(g, yn, fx + 42, 176, false);
  // rèm hai bên + diềm trên + bệ cửa + hộp hoa
  curtain(g, wx0, 44, -1, 110); curtain(g, wx0 + ww - 44, 44, 1, 110);
  const v = ramp(BURG); R(g, wx0, 34, ww, 10, v.b); for (let x = wx0; x < wx0 + ww; x += 12) E(g, x + 6, 44, 6, 4, v.b); R(g, wx0, 34, ww, 1, v.l);
  for (let i = 0; i < 5; i++) R(g, wx0 + 140 + i * 6, 52 + i * 18, 2, 12, "rgba(255,255,255,.22)");   // vệt kính
  box(g, wx0 - 12, 166, ww + 24, 6, cr);
  box(g, wx0 - 6, 172, ww + 12, 20, ramp("#8a5a3a"));
  const lf = ramp("#4a8a48");
  for (let x = wx0 - 4; x < wx0 + ww + 6; x += 6) ball(g, x, 170 + (x % 3), 5, 4, lf, false);
  for (let i = 0; i < 46; i++) { const x = wx0 - 2 + Math.round(hash(i) * (ww + 4)), y = 164 + Math.round(hash(i + 50) * 8), c = ramp(["#ff9fb8", "#ffc2d1", "#fff6ea", "#f07a9a"][i % 4]); R(g, x, y, 3, 2, c.b); R(g, x + 1, y - 1, 1, 4, c.b); P(g, x + 1, y, "#ffd86b"); }
  // bảng VELVET ATTIC trên tường gạch
  const s = "VELVET ATTIC", sw = pixWidth(s, 2), pw = sw + 24, px = Math.round(cx - pw / 2), br = ramp(BRASS);
  R(g, px - 3, 1, pw + 6, 22, br.o); R(g, px - 2, 2, pw + 4, 20, br.b); R(g, px - 2, 2, pw + 4, 1, br.h);
  R(g, px, 4, pw, 16, v.b); R(g, px, 4, pw, 1, v.l); pixText(g, s, px + 12, 7, CREAM, 2);
  for (const sx of [px - 8, px + pw + 4]) { R(g, sx, 8, 4, 8, br.o); R(g, sx + 1, 9, 2, 6, br.b); }
  if (t > 1.6) for (let i = 0; i < 4; i++) { const a = (t * 1.3 + i * 0.27) % 1; if (a < 0.6) sparkle(g, fx - 24 + Math.round(hash(i) * 48), 70 + Math.round(hash(i + 9) * 60), "#fff1c0", a < 0.2); }
}

// ================= 5 · áp phích AUCTION 3 PM vừa dán lên cột đèn =================
function poster(t) {
  const cr = ramp("#fff3e0"), br = ramp(BRASS);
  box(t, 0, 2, 44, 46, cr); R(t, 2, 4, 40, 1, "#e8d6bc"); R(t, 2, 45, 40, 1, "#e8d6bc");
  // búa đấu giá
  R(t, 15, 6, 12, 6, br.b); R(t, 15, 6, 12, 1, br.l); R(t, 15, 11, 12, 1, br.d); R(t, 20, 12, 3, 8, WAL); R(t, 13, 20, 16, 2, ramp(WAL).d);
  pixText(t, "AUCTION", 22 - (pixWidth("AUCTION") >> 1), 25, BURG);
  pixText(t, "3 PM", 22 - (pixWidth("3 PM", 2) >> 1), 33, BURG, 2);
  for (const [x, y] of [[-2, 0], [38, 0], [-2, 44], [38, 44]]) R(t, x, y, 8, 4, "#f0e6d0");   // băng dính góc
}
function bucket(t) {
  const m = ramp("#a8b0c0"), wd = ramp("#c98d5e");
  R(t, 12, 0, 3, 12, wd.b); R(t, 10, -3, 7, 4, ramp("#e8d6bc").b);   // cán chổi quét hồ
  box(t, 2, 8, 20, 16, m); R(t, 0, 7, 24, 3, m.l); R(t, 3, 10, 18, 2, "#fff6ea"); R(t, 6, 12, 2, 4, "#fff6ea");
}
function shotPoster(g, W, t) {
  const cam = camFor(1032 + VM_DX + t * 2, W);
  streetAt(g, W, t, cam);
  const px = 1022 + VM_DX - cam, py = 82;
  blit(g, sprite("poster", 44, 48, poster), px, py);
  if (Math.floor(t * 3) % 2 === 0) sparkle(g, px + 36, py + 10, "#ffffff");   // hồ còn ướt bóng
  const d = Math.min(1, t / 1.6); R(g, px + 30, py + 48, 2, 1 + Math.round(d * 4), "#fff6ea");
  if (t > 1.8) { const f = (t - 1.8) * 40; if (f < 60) R(g, px + 30, py + 54 + Math.round(f), 2, 2, "#fff6ea"); }
  blit(g, sprite("bucket", 24, 24, bucket), 1052 + VM_DX - cam, B - 24);
  // bàn tay áo nâu vừa dán xong, rút ra khỏi khung
  const hx = Math.round(lerp(px - 2, -40, step(ease(t / 1.1), 8))), hy = py + 22;
  if (hx > -40) {
    const sl = ramp("#8a5a3a"), sk = ramp("#f3d2b8");
    box(g, hx - 60, hy - 6, 54, 14, sl); R(g, hx - 10, hy - 6, 4, 14, sl.d);
    ball(g, hx, hy + 1, 5, 5, sk); R(g, hx + 2, hy - 3, 4, 2, sk.b); P(g, hx - 2, hy - 2, sk.h);
    if (t < 1.1) { R(g, hx + 10, hy - 4, 1, 3, "#c06060"); R(g, hx + 13, hy - 2, 1, 4, "#c06060"); }
  }
}

// ================= 6 · Margaret cạnh đài phun nước, nhấp trà rồi liếc sang =================
function teacup(t) {
  const cr = ramp("#fff6ea"), pk = ramp("#ff9fb8");
  E(t, 8, 9, 8, 2, cr.b); R(t, 1, 9, 14, 1, cr.d); R(t, 2, 8, 12, 1, pk.b);
  R(t, 3, 2, 10, 6, cr.b); R(t, 3, 2, 10, 1, cr.l); R(t, 3, 7, 10, 1, cr.d); P(t, 6, 4, pk.b); P(t, 9, 5, pk.d); P(t, 7, 5, "#8fcf6a");
  R(t, 13, 3, 3, 1, cr.b); R(t, 15, 3, 1, 3, cr.b); R(t, 13, 5, 3, 1, cr.b);
}
function shotMarg(g, W, t) {
  const cam = camFor(728 + VM_DX + t * 1.5, W);
  streetAt(g, W, t, cam);
  // tia nước chạy theo vòng cung của đài phun nước
  const fc = 702 + VM_DX - cam;
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
    const a = (t * 1.4 + k / 4) % 1, i = a * 7; R(g, Math.round(fc + s * (3 + i * 2)), Math.round(89 + i * i * 0.35), 2, 2, "#ffffff");
    const b = (t * 1.1 + k / 4 + 0.5) % 1; R(g, Math.round(fc + s * (19 + b * 4)), Math.round(120 + b * 18), 1, 2, "#e6f6ff");
  }
  const glance = t >= 2.1;
  const mg = person("marg" + (glance ? "G" : "S"), { ...margLook(), pose: "teacup",
    expr: glance ? { eyes: "side", mouth: "small", brows: "flat", extras: [] } : { eyes: "closed", mouth: "small", brows: "normal", extras: ["blush"] } });
  const mx = 764 + VM_DX, [x, y] = stand(g, mg, mx - cam);
  const cupY = glance ? y + 66 : y + 58 - (t < 1.6 ? Math.round(Math.sin(Math.min(1, t / 0.8) * Math.PI / 2) * 6) : 0);
  blit(g, sprite("cup", 16, 10, teacup, 2), x + 28, cupY);
  for (let i = 0; i < 3; i++) { const a = (t * 0.8 + i / 3) % 1; P(g, x + 34 + Math.round(Math.sin(a * 8 + i) * 2), cupY - 2 - Math.round(a * 10), a < 0.6 ? "#ffffff" : "#efe6f0"); }
  if (glance && t < 2.6) sparkle(g, x + 48, y + 34, "#fff6c8", true);
}

// ================= 7 · Lina bước vào từ mép trái, dừng lại ngẩng nhìn cổng chợ =================
function shotLina(g, W, t, look) {
  const cam = -64;
  streetAt(g, W, t, cam);
  gateBulbs(g, cam, () => true, t);
  notes(g, 150 - cam, 78, t, 3);
  const k = Math.min(1, t / 2.6), lx = Math.round(lerp(-112, -30, k)), walking = k < 1;
  const key = JSON.stringify(look || {});
  const lp = walking ? person("lw" + (Math.floor(t * 6) % 4) + key, { ...look, walk: Math.floor(t * 6) % 4, dir: 1 })
    : person("ls" + key, { ...look, expr: { eyes: "up", mouth: "small", brows: "up", extras: ["blush"] } });
  stand(g, lp, lx - cam);
  if (!walking && t > 2.9) {   // mắt lấp lánh nhìn lên bảng VINTAGE MARKET
    const b = Math.floor(t * 3) % 2, x = lx - cam + 22, y = B + 2 - lp.foot + 18;
    sparkle(g, x, y - b, "#ffe7a6", true); sparkle(g, x + 7, y + 8 + b, "#ffe7a6"); if (t > 3.4) sparkle(g, x - 2, y + 14, "#fff6c8");
  }
}

// ---------- ghép cảnh ----------
const SHOT_FN = { needle: shotNeedle, hazel: shotHazel, tick: shotTick, velvet: shotVelvet, poster: shotPoster, marg: shotMarg, lina: shotLina };
/** Vẽ một khung hình cảnh mở đầu Chapter 2 vào g (rộng W, cao CH) ở giây t. look = bộ đồ Lina đang mặc. */
export function drawOpening2(g, W, t, look) {
  g.imageSmoothingEnabled = false;
  const tt = Math.min(t, T_STOP), sh = SHOTS.find(([, a, b]) => tt >= a && tt < b) || SHOTS[SHOTS.length - 1];
  g.save(); g.beginPath(); g.rect(0, 0, W, CH); g.clip();
  SHOT_FN[sh[0]](g, W, tt - sh[1], look);
  g.restore();
  // chuyển cảnh: tối xuống rồi sáng lên trong 0,24 giây quanh mỗi chỗ cắt (4 bậc)
  for (let i = 1; i < SHOTS.length; i++) {
    const d = Math.abs(t - SHOTS[i][1]);
    if (d < 0.24) { g.fillStyle = `rgba(40,24,44,${(Math.ceil((1 - d / 0.24) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  }
  if (t < 0.3) { g.fillStyle = `rgba(40,24,44,${(Math.ceil((1 - t / 0.3) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  if (t >= T_FADE) { const a = Math.min(1, Math.floor((t - T_FADE) / (T_TITLE - T_FADE) * 6) / 6); g.fillStyle = `rgba(42,20,34,${a})`; g.fillRect(0, 0, W, CH); }
}
/** Vẽ trước người và phố (gọi lúc chờ chạm) để lúc chiếu khỏi khựng. */
export function warmOpening2(look) {
  street(); leftEdge();
  person("hazelS", { ...hazelLook(), pose: "wave", expr: "smile" }); person("hazelL", { ...hazelLook(), pose: "wave", expr: "laugh" });
  person("daizyS", { ...TICK_KEEPER, pose: "wave", expr: "smile" }); person("yenaS", { ...ATTIC_KEEPER, pose: "wave", expr: "smile" });
  const key = JSON.stringify(look || {}); for (let f = 0; f < 4; f++) person("lw" + f + key, { ...look, walk: f, dir: 1 });
}
