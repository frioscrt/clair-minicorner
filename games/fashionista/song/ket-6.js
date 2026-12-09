// Cảnh kết Chapter 6 "Signature" (C6.2 phiên B, 09/12/2026): đêm pháo hoa sau buổi diễn, cả Port Lumi biết tên Lina.
// Theo bản Chapter 6 đã chốt (cot-truyen/nhap-chapter-6.md, mục "Đoạn 9 · cảnh kết") và hai tờ tham khảo
// tham-khao/chapter-6/69-ket-khung-chinh.png (khung chính, chốt màu đêm) · 70-ket-8-khoanh-khac.png (8 khoảnh khắc + đầm Hải Đăng).
// 9 cảnh nối nhau: 1 ba chùm pháo hoa nở trên bến cảng · 2 đèn hải đăng quét qua PHOTO WALL rồi dừng trên thảm hồng
// · 3 sạp báo: bìa LUMI mới "SIGNATURE", Lina mặc đầm Hải Đăng (bìa vẽ bằng drawSignatureCover trong song/bia-tap-chi.js)
// · 4 Mira dán bìa lên tủ kính Lumis Café · 5 Hazel kiễng chân giơ tạp chí cho cả Vintage Market xem
// · 6 Willow với Coral ngồi trên khúc gỗ trôi ở Boho Beach, điện thoại mở bài của Lina · 7 Fubuki tắt màn Style Chart, mở ảnh Lina
// · 8 Roxy chiếu chữ LINA lên màn LED sân khấu TONIGHT, Nova lướt patin bên dưới chỉ lên · 9 Lina, Mira, Kai ngồi bậc thềm
// quảng trường (khung tờ 69), hộp croissant, pháo hoa, hải đăng quét đèn. Mờ dần.
// Đầm Hải Đăng là món TẠM (tờ 70, chưa có trong kho): mượn dáng váy sundress màu xanh biển, vẽ thêm dải sáng chéo từ vai xuống hông
// và ghim sao bạc của Rose lên hình người (dressify). Khi có tờ bộ sưu tập "Port Lumi" (C6.3) thì thay bằng món thật.
// Dáng ngồi: drawLina chưa có dáng ngồi, nên cắt đùi khỏi hình đứng (seated): giữ thân tới hông + một dải lòng 5 hàng, cẳng chân
// nối ngay dưới, thả xuống trước mặt bậc. Người vẽ bằng drawLina (Kai thân nam có sẵn: tall "hi", build "m").
// Lời kể là chữ HTML (index.html), file này chỉ vẽ. Cao cố định CH = 200, rộng W theo màn hình (260–460). Chưa nối vào chuỗi
// (Đoạn 9 thuộc C6.3): chạy thử bằng window.__fashionista.playEnding6() trong index.html.
// Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật (put), trời tô từng dải, pháo hoa, tia hải đăng, đèn là mảng sáng đặc, không toả mờ.
import { R, P, E, ramp, box, put, ball, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { drawFweekNew } from "./pho-7-moi.js";
import { npcById, npcLook } from "./npc.js";
import { rivalById } from "./thi.js";
import { drawSignatureCover, SIG_W, SIG_H } from "./bia-tap-chi.js";
import { drawLina, rowFor, TALL, W as PW, H as PH } from "../lina-hd.js";

export const CH = 200;
// các cảnh (giây)
const SHOTS = [
  ["fire", 0, 3.6], ["sweep", 3.6, 7], ["issue", 7, 10.6], ["cafe", 10.6, 13.8], ["market", 13.8, 17],
  ["sand", 17, 20.2], ["chart", 20.2, 23.4], ["name", 23.4, 27], ["steps", 27, 99],
];
// 3 dòng kể [bắt đầu, dài]: 1 năm con phố (quán, chợ, biển) · 2 tên cô (kính, neon) · 3 bậc thềm
export const LINES = [[11, 8.6], [20.6, 6.2], [27.8, 4.8]];
export const T_STOP = 32.8, T_FADE = 33, T_END = 34.4;   // khung đứng yên · bắt đầu mờ · hết cảnh
/** Dòng kể thứ mấy đang hiện ở giây t (-1 nếu không có). */
export function lineAt(t) { for (let i = 0; i < LINES.length; i++) if (t >= LINES[i][0] && t < LINES[i][0] + LINES[i][1]) return i; return -1; }

// bảng màu đêm hội (prompt tờ 69–70)
const NAVY = "#2a2a5e", INDIGO = "#3e3f80", NBLUE = "#5a6aa8", STONE = "#8a86b0", STONEL = "#a8a4c8", CARPET = "#e88aae",
  FPINK = "#ff8fc8", FGOLD = "#ffd86b", FCYAN = "#7fe3ef", LILAC = "#c9b6ff", CROIS = "#e9b45a", CREAM = "#fff6ea", WARM = "#ffe7b0",
  SEA = "#3f7fc0", SILVER = "#d8dcea", PLUM = "#5a3a4a", HOT = "#f27aa6", PINK = "#ffc2d1", BEAM = "rgba(255,240,168,.36)";
const ease = (k) => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k);
const step = (k, n) => Math.floor(Math.max(0, Math.min(1, k)) * n) / n;   // chuyển động theo bậc cho ra chất điểm ảnh
const lerp = (a, b, k) => a + (b - a) * k;
const clamp01 = (k) => Math.max(0, Math.min(1, k));
const hash = (n) => { let x = (n * 374761393) ^ 0x5bf03635; x = Math.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };
const mid = (W, s) => Math.round(W / 2 - s / 2);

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
function person(key, look, fx) {
  if (PEOPLE.has(key)) return PEOPLE.get(key);
  const buf = drawLina(look); if (fx) fx(buf);
  const c = document.createElement("canvas"); c.width = PW; c.height = PH;
  const img = new ImageData(PW, PH); img.data.set(buf); c.getContext("2d").putImageData(img, 0, 0);
  let foot = PH - 1; for (; foot > 0; foot--) { let any = false; for (let x = 0; x < PW; x++) if (buf[(foot * PW + x) * 4 + 3]) { any = true; break; } if (any) break; }
  const o = { c, foot }; PEOPLE.set(key, o); return o;
}
// đêm: bóng ngắn tròn dẹt ngay dưới chân (pháo hoa trên cao)
function stand(g, p, sx, gy = 192, shadow = true, flip = false) {
  if (shadow) { R(g, Math.round(sx - 13), gy - 1, 26, 2, "rgba(20,16,60,.34)"); R(g, Math.round(sx - 9), gy + 1, 18, 1, "rgba(20,16,60,.26)"); }
  const x = Math.round(sx - PW / 2), y = gy - p.foot;
  if (flip) { g.save(); g.translate(x + PW, y); g.scale(-1, 1); g.drawImage(p.c, 0, 0); g.restore(); } else g.drawImage(p.c, x, y);
  return [x, y];
}
// dáng ngồi: bỏ đùi khỏi hình đứng. Hông, gối tính theo cùng công thức dáng của lina-hd.js (styleOf/figureOf: chân chạm y=140).
const LAP = 5;
function seated(key, look, fx) {
  const k = "sit:" + key; if (PEOPLE.has(k)) return PEOPLE.get(k);
  const p = person(key, look, fx);
  const kBy = TALL[look.tall] || 0.9, m = look.build === "m", kT = m ? kBy * 1.06 : kBy, kL = m ? kBy * 0.84 : kBy;
  const chin = 140 - 33.5 * kT - 60 * kL, hip = Math.round(chin + 33.5 * kT), knee = Math.round(hip + 24 * kL), seat = hip + LAP, cut = knee - seat;
  const c = document.createElement("canvas"); c.width = PW; c.height = PH; const g = c.getContext("2d");
  g.drawImage(p.c, 0, 0, PW, seat, 0, 0, PW, seat);
  g.drawImage(p.c, 0, knee, PW, PH - knee, 0, seat, PW, PH - knee);
  // gối nhô về phía trước: dải lòng giãn ngang thêm 2 điểm ảnh mỗi bên (giữ mép điểm ảnh, không mịn), dưới gối một hàng bóng
  const lap = document.createElement("canvas"); lap.width = PW; lap.height = LAP + 2; lap.getContext("2d").drawImage(p.c, 0, hip - 2, PW, LAP + 2, 0, 0, PW, LAP + 2);
  for (let y = 0; y < LAP + 2; y++) { g.drawImage(lap, 0, y, 36, 1, -2, hip - 2 + y, 36, 1); g.drawImage(lap, 36, y, 36, 1, 38, hip - 2 + y, 36, 1); g.drawImage(lap, 34, y, 4, 1, 34, hip - 2 + y, 4, 1); }
  const id = g.getImageData(0, seat, PW, 1);
  for (let x = 0; x < PW; x++) { const i = x * 4; if (id.data[i + 3]) { id.data[i] *= 0.72; id.data[i + 1] *= 0.7; id.data[i + 2] *= 0.82; } }
  g.putImageData(id, 0, seat);
  const o = { c, foot: p.foot - cut, seat }; PEOPLE.set(k, o); return o;
}
// ngồi: chân chạm footY (bậc dưới), mông trên mép bậc trên; bóng nhỏ dưới bàn chân
function sit(g, s, cx, footY) {
  R(g, Math.round(cx - 12), footY - 1, 24, 2, "rgba(20,16,60,.3)");
  const x = Math.round(cx - PW / 2), y = footY - s.foot; g.drawImage(s.c, x, y); return [x, y];
}
const WAVE_HAND = [17, 34], CUP_HAND = [33, 62];
const handY = (look, y) => rowFor(look)(y);   // tay theo chiều cao từng người
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
const npc = (id) => ({ ...npcLook(npcById(id), 0) });   // đồ mùa xuân, như các cảnh mở đầu
const rival = (id) => ({ ...rivalById(id).look });

// ---------- đầm Hải Đăng (món TẠM, thẻ đầm tờ 70) ----------
// Lina giữ da, mắt, tóc, băng đô của người chơi; đầm xanh biển dáng sundress (dây mảnh, chữ A tới gối), giày búp bê bạc.
let LOOK = null;
const linaDress = (extra = {}) => {
  const lk = LOOK || {};
  return { ...BLANK, skin: lk.skin || "#ffe1cf", eye: lk.eye || "#4f8fd8", hair: lk.hair || { id: "long", color: "#b9805a" },
    headband: lk.headband === undefined ? { id: "plain" } : lk.headband,
    dress: { id: "sundress", colors: [SEA, SEA] }, shoes: { id: "maryjane", colors: [SILVER] }, ...extra };
};
// vẽ thêm lên hình người: dải sáng vàng nhạt chạy chéo từ vai trái màn hình xuống hông phải, ghim sao bạc trên ngực
function dressify(buf) {
  const ax = 29, ay = 60, bx = 45, by = 89, dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
  const at = (x, y) => (y * PW + x) * 4;
  for (let y = 56; y < 112; y++) for (let x = 0; x < PW; x++) {
    const i = at(x, y), r = buf[i], gg = buf[i + 1], b = buf[i + 2];
    if (!buf[i + 3] || !(b > r + 40 && b >= gg)) continue;                     // chỉ phần vải xanh của đầm
    const d = Math.abs((x - ax) * dy - (y - ay) * dx) / len, u = ((x - ax) * dx + (y - ay) * dy) / (len * len);
    if (d > 2.1 || u < -0.05 || u > 1.08) continue;
    const L = 0.3 * r + 0.59 * gg + 0.11 * b;
    const c = L > 132 ? [255, 251, 224] : L > 102 ? [255, 240, 168] : L > 70 ? [232, 212, 122] : null;   // viền ngoài giữ màu xanh đậm
    if (c) { buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; }
  }
  const sx = 40, sy = 64, set = (x, y, c) => { const i = at(x, y); buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255; };
  for (const [x, y] of [[0, -2], [0, -1], [-2, 0], [-1, 0], [1, 0], [2, 0], [0, 1], [0, 2]]) set(sx + x, sy + y, Math.abs(x) + Math.abs(y) === 2 ? [168, 172, 192] : [216, 220, 234]);
  set(sx, sy, [255, 255, 255]);
}

// ---------- chữ ----------
function txtC(g, s, cx, y, col, k = 1, shadow = null) { const w = pixWidth(s, k), x = Math.round(cx - w / 2); if (shadow) pixText(g, s, x + k, y + k, shadow, k); pixText(g, s, x, y, col, k); }

// ---------- trời đêm (tờ 69): tím than trên cao, chàm, xuống xanh đêm sát biển; sao nháy ----------
const SKY = ["#24244f", NAVY, "#30306a", "#363676", INDIGO, "#4a5294", NBLUE];
function nightSky(g, W, t, hz = 120) {
  const bh = hz / SKY.length;
  SKY.forEach((c, i) => R(g, 0, Math.round(i * bh), W, Math.ceil(bh) + 1, c));
  for (let i = 1; i < SKY.length; i++) {   // mép dải: hàng chấm so le, không chuyển màu mịn
    const y = Math.round(i * bh);
    for (let x = (i % 2); x < W; x += 2) P(g, x, y - 1, SKY[i]);
    for (let x = (i % 2) + 1; x < W; x += 4) P(g, x, y - 2, SKY[i]);
  }
  for (let i = 0; i < 16; i++) {
    const x = Math.round(hash(i + 900) * W), y = Math.round(4 + hash(i + 950) * hz * 0.55);
    if (Math.floor(t * 2 + i * 1.3) % 4 === 0) continue;
    P(g, x, y, i % 3 ? "#e8e0ff" : "#fff6d8");
    if (i % 5 === 0) { P(g, x - 1, y, "#8a86c8"); P(g, x + 1, y, "#8a86c8"); P(g, x, y - 1, "#8a86c8"); P(g, x, y + 1, "#8a86c8"); }
  }
}
// phố bên kia vịnh: dãy nhà tím sẫm, cửa sổ vàng ấm
function farTown(g, W, hz) {
  let x = 0, i = 0;
  while (x < W) {
    const w = 10 + Math.round(hash(i + 70) * 14), h = 5 + Math.round(hash(i + 170) * 13); i++;
    R(g, x, hz - h, w, h, i % 3 ? "#3a3470" : "#443c7e"); R(g, x, hz - h, w, 1, "#524a8e");
    for (let yy = hz - h + 3; yy < hz - 1; yy += 4) for (let xx = x + 2; xx < x + w - 1; xx += 3) if (hash(xx * 7 + yy) > 0.45) P(g, xx, yy, "#ffd98a");
    x += w + (i % 4 === 0 ? 7 : 1);
  }
}
// biển đêm: dải xanh chàm, vệt sóng; refl = [[x, màu]] vệt màu pháo hoa phản chiếu
function nightSea(g, W, t, y0, y1, refl = []) {
  const bands = ["#3a4a8a", "#34427e", "#2e3a72", "#283266"], bh = (y1 - y0) / bands.length;
  bands.forEach((c, i) => R(g, 0, Math.round(y0 + i * bh), W, Math.ceil(bh) + 1, c));
  R(g, 0, y0, W, 1, "#6a7ab8");
  const k = Math.floor(t * 3);
  for (let i = 0; i < 18; i++) {
    const x = Math.round(hash(i) * W), y = Math.round(y0 + 3 + hash(i + 50) * (y1 - y0 - 6));
    if ((i + k) % 4 === 0) continue;
    R(g, x, y, 4 + (i % 3) * 2, 1, "#4e5ea0");
  }
  for (const [x, c] of refl) for (let j = 0; j < 5; j++) { if ((j + k) % 3 === 2) continue; R(g, Math.round(x) - 6 + (j % 2) * 3, y0 + 3 + j * Math.max(2, Math.floor((y1 - y0 - 6) / 5)), 10 - j, 1, c); }
}
function spark(g, x, y, c = "#fff6c8", big = false) {
  x = Math.round(x); y = Math.round(y);
  P(g, x, y, "#ffffff"); P(g, x - 1, y, c); P(g, x + 1, y, c); P(g, x, y - 1, c); P(g, x, y + 1, c);
  if (big) { P(g, x - 2, y, c); P(g, x + 2, y, c); P(g, x, y - 2, c); P(g, x, y + 2, c); }
}
// pháo hoa (tờ 70 thẻ "Firework Burst"): 0,5 giây đầu là vệt bay lên, rồi nở thành tia khối 2×2 có đuôi, cuối cùng còn chấm thưa rơi
function burst(g, x, y, age, c, rad = 26, n = 18) {
  if (age < 0) return null;
  const r = ramp(c);
  if (age < 0.5) {   // vệt pháo bay lên theo bậc
    const yy = Math.round(lerp(y + 70, y, step(age / 0.5, 7)));
    for (let j = 0; j < 4; j++) if ((j + Math.floor(age * 12)) % 2 === 0) R(g, x, yy + 3 + j * 3, 1, 2, r.l);
    R(g, x - 1, yy, 2, 2, "#fffbe8"); return null;
  }
  const kk = (age - 0.5) / 1.5; if (kk >= 1) return null;
  const d = rad * Math.min(1, kk * 2.2), fall = kk * kk * 12;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    for (let s = 0; s < 4; s++) {
      const dd = d - s * 4; if (dd <= 2) continue;
      if (kk > 0.62 && s > 0) continue;                                   // tàn: chỉ còn chấm đầu tia
      if (kk > 0.8 && (i + Math.floor(kk * 24)) % 2) continue;            // chấm thưa nháy tắt
      const px = Math.round(x + Math.cos(a) * dd), py = Math.round(y + Math.sin(a) * dd + fall);
      R(g, px, py, s === 0 ? 2 : 1, s === 0 ? 2 : 1, s === 0 ? r.h : s === 1 ? r.b : r.d);
    }
    if (kk < 0.5 && i % 2 === 0) { const d2 = d * 0.45; P(g, Math.round(x + Math.cos(a + 0.2) * d2), Math.round(y + Math.sin(a + 0.2) * d2 + fall), r.l); }
  }
  if (kk < 0.16) { R(g, x - 2, y - 2, 4, 4, "#fffbe8"); R(g, x - 1, y - 4, 2, 8, "#fffbe8"); R(g, x - 4, y - 1, 8, 2, "#fffbe8"); }
  return kk < 0.7 ? c : null;
}
// lịch pháo hoa lặp: [giây bắt đầu, x theo phần rộng, y, màu, bán kính]; trả về vệt phản chiếu cho biển
function show(g, W, t, list, loop = 0) {
  const refl = [];
  for (const [a, fx, y, c, rad] of list) {
    let age = t - a; if (loop && age >= 0) age %= loop;
    const x = Math.round(W * fx), on = burst(g, x, y, age, c, rad);
    if (on) refl.push([x, on]);
  }
  return refl;
}
// tia hải đăng: nêm sáng đặc từ đèn (x0, y0) tới điểm (x1, y1), rộng dần; tô từng cột 1 điểm ảnh (không dùng đường xiên khử răng cưa)
function beam(g, x0, y0, x1, y1, w1 = 16) {
  const dx = x1 - x0, dy = y1 - y0, flat = Math.abs(dx) >= Math.abs(dy), n = Math.max(1, Math.abs(flat ? dx : dy));
  for (let i = 0; i <= n; i++) {   // nằm ngang thì tô từng cột, dốc đứng thì tô từng hàng
    const k = i / n, cx = Math.round(x0 + dx * k), cy = Math.round(y0 + dy * k), h = Math.max(1, Math.round(1 + k * w1));
    if (flat) R(g, cx, cy - (h >> 1), 1, h, BEAM); else R(g, cx - (h >> 1), cy, h, 1, BEAM);
  }
}

// ================= quảng trường ban đêm (tấm trong game pho-7-moi.js, phủ màu đêm, thắp lại đèn) =================
let NL = null;
function nightLayer() {
  if (NL) return NL;
  const src = drawFweekNew("spring"), c = document.createElement("canvas"); c.width = src.width; c.height = src.height;
  const g = c.getContext("2d"); g.drawImage(src, 0, 0);
  g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(34,28,92,.46)"; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = "source-over";
  // ô sáng ban đêm của toà sàn diễn và quầy vé (giữ đúng toạ độ của bản cũ, xem đầu pho-7-moi.js)
  const lit = ramp(WARM);
  for (const [x, y, w, h] of [[520, 126, 20, 40], [548, 126, 20, 40], [816, 126, 20, 40], [844, 126, 20, 40], [672, 126, 56, 64], [964, 112, 52, 32]]) { R(g, x + 1, y + 1, w - 2, h - 2, lit.b); R(g, x + 1, y + 1, w - 2, 2, lit.h); }
  // dây đèn giữa ba cột cờ: bóng vàng đặc
  const tops = [72, 136, 200];
  for (let p = 0; p < tops.length - 1; p++) for (let k = 0; k <= 10; k++) { const x = Math.round(lerp(tops[p], tops[p + 1], k / 10)), y = 26 + Math.round(Math.sin(k / 10 * Math.PI) * 6); R(g, x - 1, y, 2, 2, k % 2 ? FGOLD : WARM); }
  // đèn hải đăng xa còn sáng
  R(g, 409, 82, 6, 4, "#fff1a8"); P(g, 410, 82, "#ffffff");
  NL = c; return c;
}
const LH = [412, 84];   // đèn hải đăng trên tấm quảng trường

// ================= 1 · ba chùm pháo hoa nở trên bến cảng =================
function railFront(W) {   // mép quảng trường nhìn ra biển: lan can trắng (đêm), cột vàng, dây hồng rủ, nền đá
  return sprite("rf6-" + W, W, CH, (t) => {
    const cr = ramp("#c8c0e0"), st = ramp(STONE);
    for (let x = 2; x < W; x += 6) { R(t, x, 152, 3, 14, cr.d); R(t, x, 152, 1, 14, cr.b); }
    box(t, 0, 148, W, 5, cr, { hi: false }); R(t, 0, 148, W, 1, cr.l);
    R(t, 0, 166, W, CH - 166, st.b); R(t, 0, 166, W, 1, st.l);
    for (let y = 174; y < CH; y += 9) for (let x = (y % 18 ? 0 : 14); x < W; x += 28) { R(t, x, y, 28, 1, st.d); R(t, x, y, 1, 9, st.d); }
    const posts = []; for (let x = 10; x < W; x += 52) { posts.push(x); box(t, x, 140, 7, 28, ramp("#d9a441")); ball(t, x + 3, 139, 4, 3, ramp(FGOLD)); }
    const rope = ramp(CARPET);
    for (let p = 0; p < posts.length - 1; p++) for (let k = 0; k <= 44; k++) R(t, posts[p] + 7 + k, 146 + Math.round(Math.sin(k / 44 * Math.PI) * 8), 1, 2, k % 5 ? rope.b : rope.l);
  }, 0);
}
const FIRE1 = [[0, 0.28, 52, FPINK, 36], [1.05, 0.58, 40, FGOLD, 34], [1.9, 0.84, 58, FCYAN, 26], [2.5, 0.12, 30, LILAC, 18]];
function shotFire(g, W, t) {
  nightSky(g, W, t, 122);
  farTown(g, W, 122);
  const refl = show(g, W, t, FIRE1);
  nightSea(g, W, t, 122, 160, refl);
  blit(g, railFront(W), 0, 0);
}

// ================= 2 · đèn hải đăng quét qua PHOTO WALL rồi dừng trên thảm hồng =================
function shotSweep(g, W, t) {
  const cam = 180;
  nightSky(g, W, t, 118);
  show(g, W, t + 2.2, [[0, 0.12, 24, FPINK, 18], [0.9, 0.86, 18, FGOLD, 16]], 2.6);
  nightSea(g, W, t, 118, 160);
  g.drawImage(nightLayer(), -cam, 0);
  // tia: đi từ PHOTO WALL (trái) vòng qua, dừng trên thảm hồng (phải, dưới)
  const k = step(ease((t - 0.3) / 2.4), 10);
  const [lx, ly] = [LH[0] - cam, LH[1]];
  const ang = lerp(Math.PI * 1.06, Math.PI * 0.2, k);   // góc từ trái ngang sang phải chúc xuống
  const reach = lerp(150, 120, k), tx = Math.round(lx + Math.cos(ang) * reach), ty = Math.round(ly + Math.abs(Math.sin(ang)) * reach * 0.8 + k * 30);
  beam(g, lx, ly, tx, ty, lerp(18, 26, k));
  R(g, lx - 3, ly - 3, 6, 6, "#fff1a8"); R(g, lx - 1, ly - 2, 2, 2, "#ffffff");
  // vệt sáng đậu trên thảm khi đèn dừng
  if (k >= 1) { R(g, tx - 22, ty - 2, 44, 4, BEAM); R(g, tx - 14, ty - 3, 28, 6, BEAM); if (t < 3.2) spark(g, tx + 4, ty - 8, "#fff6c8", true); }
  else if (k > 0.1 && k < 0.45) spark(g, 282 - cam + Math.round(Math.sin(t * 9) * 20), 100, "#fff6c8", true);   // PHOTO WALL loé lên
}

// ================= 3 · sạp báo: bìa LUMI mới "SIGNATURE" =================
function standBack(W) {   // trong sạp báo ban đêm: vách gỗ, mái sọc hồng kem, mặt quầy, đèn bàn nhỏ chiếu xuống
  return sprite("nst6k-" + W, W, CH, (t) => {
    const w = ramp("#8a5e48"), w2 = ramp("#7e5442");
    R(t, 0, 0, W, CH, w.b);
    for (let x = 0, i = 0; x < W; x += 16, i++) { R(t, x, 0, 15, 160, (i % 2 ? w2 : w).b); R(t, x + 15, 0, 1, 160, w.dd); R(t, x, 0, 1, 160, w.l); }
    for (let x = -4, i = 0; x < W; x += 24, i++) { const c = ramp(i % 2 ? "#e8dcd8" : "#e88aae"); R(t, x, 0, 24, 18, c.b); R(t, x, 0, 24, 2, c.l); E(t, x + 12, 18, 12, 6, c.b); R(t, x + 23, 0, 1, 18, c.d); }
    const ct = ramp("#b88a64"); box(t, 0, 160, W, 40, ct); R(t, 0, 161, W, 2, ct.h); for (let y = 170; y < CH; y += 10) R(t, 0, y, W, 1, ct.d);
    // đèn treo vàng ấm trên quầy + vùng sáng đặc
    for (let j = 0; j < 22; j++) P(t, 20, 18 + j, "#5a4a5a");
    box(t, 12, 40, 16, 8, ramp(FGOLD)); R(t, 14, 48, 12, 2, "#fff6c8");
  }, 0);
}
function stackSpr() { return sprite("stk6k", 200, 40, (t) => { for (let i = 0; i < 12; i++) { const c = ramp(i % 2 ? "#ffb8cc" : "#ffd6e2"), off = (i * 3) % 5 - 2; R(t, 2 + off, 37 - i * 3, 196, 3, c.b); R(t, 2 + off, 37 - i * 3, 196, 1, c.h); R(t, 197 + off, 37 - i * 3, 1, 3, c.d); } }, 2); }
let COVER = null;   // bìa SIGNATURE dựng sẵn (Lina trong đầm Hải Đăng, dáng chống hông)
function coverImg() {
  if (COVER) return COVER;
  const M = 6, c = document.createElement("canvas"); c.width = SIG_W + 2 * M; c.height = SIG_H + 2 * M;
  const lp = person("linaCover", linaDress({ pose: "hip", expr: "smile" }), dressify);
  drawSignatureCover(c.getContext("2d"), M, M, lp.c); COVER = { c, M }; return COVER;
}
function shotIssue(g, W, t) {
  blit(g, standBack(W), 0, 0);
  const sx = mid(W, 200), sy = 158;
  blit(g, stackSpr(), sx, sy);
  const rise = step(ease((t - 0.5) / 1), 6), cx = mid(W, SIG_W);
  if (rise === 0) { R(g, cx - 2, sy - 4, SIG_W + 4, 5, "#ffd6e2"); R(g, cx - 2, sy - 4, SIG_W + 4, 1, "#fff0f4"); pixText(g, "LUMI", cx + 70, sy - 4, HOT, 1); }
  else {
    blit(g, coverImg(), cx, Math.round(lerp(sy - 10, 8, rise)));
    if (rise >= 1) {   // vạch "tèn ten" vàng bên trái bìa + đèn flash
      const on = Math.floor(t * 4) % 2;
      for (let i = 0; i < 3; i++) R(g, cx - 18 + i * 2, 30 + i * 10, 8 - i * 2, 3, on ? FGOLD : "#fff0a8");
      if (t < 2.3) { spark(g, cx - 6, 20, "#fff6c8", true); spark(g, cx + SIG_W + 6, 70, "#fff6c8", true); }
    }
  }
}

// ---------- bìa nhỏ (dán kính, giơ cao, trong điện thoại): vẽ tay cùng bố cục bìa lớn ----------
function miniCover() {
  return sprite("mcv6", 44, 56, (t) => {
    box(t, 0, 0, 44, 56, ramp("#ff9fb8")); R(t, 2, 2, 40, 52, PINK);
    txtC(t, "LUMI", 22, 4, CREAM, 1, ramp(HOT).d);
    E(t, 22, 22, 10, 7, "#ece0ff"); R(t, 12, 22, 20, 22, "#ece0ff");
    const lk = LOOK || {}, hc = ramp((lk.hair && lk.hair.color) || "#b9805a"), sk = lk.skin || "#ffe1cf";
    E(t, 22, 19, 7, 6, hc.b); R(t, 15, 19, 14, 14, hc.b); E(t, 22, 21, 5, 5, sk); P(t, 20, 21, PLUM); P(t, 24, 21, PLUM); P(t, 19, 23, "#ffb0c0"); P(t, 25, 23, "#ffb0c0");
    R(t, 17, 15, 10, 1, "#6a8ad8");
    const d = ramp(SEA); for (let j = 0; j < 14; j++) R(t, 22 - 3 - (j >> 1), 28 + j, 6 + j, 1, d.b); for (let j = 0; j < 8; j++) P(t, 19 + j, 29 + j, "#fff0a8");
    box(t, 3, 44, 38, 10, ramp(HOT)); txtC(t, "SIGNATURE", 22, 46, CREAM, 1);
  }, 2);
}
function tape(g, x, y, flip) { const c = ramp("#f6eacc"); for (let i = 0; i < 4; i++) R(g, x + (flip ? 3 - i : i), y + i, 8, 1, i ? c.b : c.l); P(g, x + (flip ? 0 : 3), y + 3, c.d); }

// ================= 4 · Mira dán bìa LUMI lên tủ kính Lumis Café =================
function cafeBack(W) {
  return sprite("cafe6-" + W, W, CH, (t) => {
    const wl = ramp("#8a6474");
    R(t, 0, 0, W, CH, wl.b); for (let y = 8; y < 172; y += 8) for (let x = (y / 8) % 2 ? 0 : 10; x < W; x += 20) { R(t, x, y, 19, 1, wl.l); R(t, x + 19, y, 1, 8, wl.d); }
    // biển LUMIS CAFE
    const sw = pixWidth("LUMIS CAFE", 2) + 16, sx = Math.round(W * 0.36 - sw / 2);
    box(t, sx, 6, sw, 20, ramp("#5a3a5a")); txtC(t, "LUMIS CAFE", sx + sw / 2, 11, CREAM, 2);
    for (let j = 0; j < 3; j++) P(t, sx + sw + 6 + (j % 2), 6 + j * 3, CREAM);   // khói tách cà phê
    E(t, sx + sw + 7, 18, 4, 3, CREAM); R(t, sx + sw + 11, 16, 2, 3, CREAM);
    // tủ kính lớn sáng vàng kem: khung gỗ, song chia ô
    const fx = 8, fw = Math.round(W * 0.62), fr = ramp("#8f5f3c");
    box(t, fx, 34, fw, 132, fr); R(t, fx + 4, 38, fw - 8, 124, WARM);
    R(t, fx + 4, 38, fw - 8, 24, "#fff0c8");
    for (let x = fx + 4 + Math.round((fw - 8) / 3); x < fx + fw - 6; x += Math.round((fw - 8) / 3)) R(t, x, 38, 3, 124, fr.b);
    R(t, fx + 4, 98, fw - 8, 3, fr.b);
    // bên trong: bóng quầy, ly, bánh mờ
    R(t, fx + 10, 132, fw - 20, 30, "#f0c890"); for (let x = fx + 16; x < fx + fw - 16; x += 22) { E(t, x, 126, 5, 5, "#e8b878"); R(t, x - 3, 118, 6, 8, "#f6dcb0"); }
    // vệt kính
    for (let i = 0; i < 3; i++) for (let k = 0; k < 40; k++) { const xx = fx + 14 + i * 50 + Math.round(k * 0.5); if (xx < fx + fw - 8) P(t, xx, 44 + k, "#fff8e0"); }
    box(t, fx - 2, 164, fw + 4, 6, ramp("#c98d5e"));
    // chậu cây cạnh cửa
    const px = W - 34; for (let i = 0; i < 5; i++) ball(t, px + 8 + (i % 3) * 6, 140 - i * 5, 7, 6, ramp("#4f9a62"), false); box(t, px, 160, 26, 18, ramp(CREAM));
    // vỉa hè đá + vệt đèn kính hắt xuống
    const st = ramp(STONE); R(t, 0, 176, W, CH - 176, st.b); R(t, 0, 176, W, 1, st.l); for (let x = 0; x < W; x += 30) R(t, x, 176, 1, 24, st.d);
    R(t, fx + 4, 177, fw - 8, 5, "rgba(255,231,176,.34)");
  }, 0);
}
function shotCafe(g, W, t) {
  blit(g, cafeBack(W), 0, 0);
  const mira = npc("mira"), mx = Math.round(W * 0.7);
  const pressing = t < 2.2;
  const mp = person("miraTape" + (pressing ? "P" : "D"), { ...mira, pose: pressing ? "wave" : "peace", expr: pressing ? { eyes: "smile", mouth: "grin", brows: "normal", extras: ["blush"] } : "happy" });
  // bìa đã dán trên kính, ngay bên trái tay giơ
  const hx = mx - 36 + WAVE_HAND[0], hy = handY(mira, WAVE_HAND[1]);
  const cx = hx - 46, cy = hy - 16, slide = step(ease(t / 0.8), 5);
  blit(g, miniCover(), Math.round(lerp(cx + 30, cx, slide)), cy);
  if (t > 1.1) tape(g, cx - 3, cy - 2, false);
  if (t > 1.6) tape(g, cx + 38, cy + 52, true);
  stand(g, mp, mx, 190);
  if (!pressing && t < 2.9) { for (let i = 0; i < 3; i++) R(g, cx - 10 - i * 2, cy + 6 + i * 10, 6, 2, FGOLD); spark(g, cx + 44, cy - 6, "#fff6c8", true); }
}

// ================= 5 · Hazel kiễng chân giơ tạp chí giữa Vintage Market =================
function marketBack(W) {
  return sprite("mkt6-" + W, W, CH, (t) => {
    // trời đêm phía sau (một mảng chàm)
    R(t, 0, 0, W, CH, "#363676"); R(t, 0, 0, W, 40, NAVY);
    // các sạp hai bên: mái sọc hồng kem, quầy gỗ, đồ bày
    for (const [x0, w] of [[-10, Math.round(W * 0.34)], [Math.round(W * 0.7), Math.round(W * 0.36)]]) {
      for (let x = x0, i = 0; x < x0 + w; x += 14, i++) { const c = ramp(i % 2 ? "#e8dcd8" : "#e88aae"); R(t, x, 70, 14, 14, c.b); E(t, x + 7, 84, 7, 4, c.b); R(t, x, 70, 14, 1, c.l); }
      const wd = ramp("#8f5f3c"); box(t, x0, 88, 4, 80, wd); box(t, x0 + w - 4, 88, 4, 80, wd);
      box(t, x0, 140, w, 28, ramp("#a8744e"));
      for (let x = x0 + 8; x < x0 + w - 8; x += 12) { box(t, x, 126, 8, 14, ramp(["#c9b6ff", "#e9c27a", "#7f9a6a", "#e8706a"][(((x >> 3) % 4) + 4) % 4])); }
    }
    // cổng chữ VINTAGE MARKET bên trái
    const ax = Math.round(W * 0.06), aw = 74, wd = ramp("#a8744e");
    box(t, ax, 38, aw, 26, wd); R(t, ax + 3, 41, aw - 6, 20, "#f3e2c8");
    txtC(t, "VINTAGE", ax + aw / 2, 43, "#7a4e30"); txtC(t, "MARKET", ax + aw / 2, 52, "#7a4e30");
    // nền lát đá
    const st = ramp("#7a6e98"); R(t, 0, 168, W, CH - 168, st.b); R(t, 0, 168, W, 1, st.l);
    for (let y = 176; y < CH; y += 8) for (let x = (y % 16 ? 0 : 10); x < W; x += 20) { R(t, x, y, 20, 1, st.d); R(t, x, y, 1, 8, st.d); }
  }, 0);
}
function stringLights(g, W, t, y0 = 20) {   // dây đèn võng qua chợ, bóng đèn nháy theo bậc
  for (let s = 0; s < 2; s++) {
    const yy = y0 + s * 22;
    for (let x = 0; x < W; x++) { const y = yy + Math.round(Math.sin((x / W) * Math.PI * 2 + s) * 5 + 5); P(g, x, y, "#5a4a6a"); if (x % 14 === 7) { const on = (x / 14 + Math.floor(t * 3) + s) % 4 !== 0; R(g, x - 1, y + 1, 3, 3, on ? (s ? FGOLD : WARM) : "#a8946a"); } }
  }
}
const EXTRA = (hair, shirt, hat) => ({ ...BLANK, skin: "#f0c4a0", eye: PLUM, hair: { id: "messyShort", color: hair }, top: { id: "tee", colors: [shirt, shirt] }, bottom: { id: "straight", colors: ["#6a6a8a"] }, shoes: { id: "sneakers" }, hat, expr: { eyes: "up", mouth: "ooh", brows: "up", extras: [] } });
function shotMarket(g, W, t) {
  blit(g, marketBack(W), 0, 0);
  stringLights(g, W, t, 8);
  const hazel = npc("hazel"), hx = Math.round(W / 2), tip = t > 0.4 && Math.floor(t * 3) % 2 ? 3 : 0;   // kiễng chân nhún nhún
  const hp = person("hazelUp", { ...hazel, pose: "wave", expr: { eyes: "smile", mouth: "laugh", brows: "normal", extras: ["blush"] } });
  const [px, py] = stand(g, hp, hx, 186 - tip);
  const cx = px + WAVE_HAND[0] - 22, cy = py + handY(hazel, WAVE_HAND[1]) - 54, lift = step(ease(t / 0.6), 4);
  blit(g, miniCover(), cx, Math.round(cy + (1 - lift) * 30));
  if (t > 0.7) { const on = Math.floor(t * 4) % 2; for (let i = 0; i < 3; i++) { R(g, cx + 50, cy + 6 + i * 9, 6 - i, 2, on ? FGOLD : WARM); R(g, cx - 10 + i, cy + 6 + i * 9, 6 - i, 2, on ? WARM : FGOLD); } }
  // hai người xem ở hai góc dưới, ngước nhìn
  stand(g, person("exA", EXTRA("#4a3428", "#8a9ad0", { id: "baseball", colors: ["#8a8eb8", "#6a6e98"] })), Math.round(W * 0.13), 250, false);
  stand(g, person("exB", EXTRA("#6a4a3a", "#e0b070", { id: "sunhat" })), Math.round(W * 0.87), 254, false);
}

// ================= 6 · Willow với Coral ngồi trên khúc gỗ trôi ở Boho Beach =================
function beachBack(W) {
  return sprite("bch6-" + W, W, CH, (t) => {
    const sd = ramp("#c8b08a"); R(t, 0, 140, W, CH - 140, sd.b); R(t, 0, 140, W, 2, sd.l);
    for (let i = 0; i < 40; i++) P(t, Math.round(hash(i + 400) * W), 144 + Math.round(hash(i + 460) * 54), i % 2 ? sd.d : sd.l);
    // cây dừa bên phải
    const tx = W - 30, tr = ramp("#8f6a4a");
    for (let j = 0; j < 110; j++) { const x = tx + Math.round(Math.sin(j / 110 * 1.4) * 12); R(t, x - 3, 150 - j, 7, 1, j % 8 < 2 ? tr.d : tr.b); }
    const lf = ramp("#3f7a5a"), top = [tx + 12, 40];
    for (const [ang, len] of [[-2.7, 44], [-2.2, 38], [-0.4, 42], [-0.9, 36], [-1.6, 30], [0.2, 30], [-3.2, 30]]) for (let k = 0; k < len; k++) { const x = top[0] + Math.round(Math.cos(ang) * k), y = top[1] + Math.round(Math.sin(ang) * k + (k * k) / 70); R(t, x, y, 2, 3 - (k > len * 0.7 ? 1 : 0), lf.b); if (k % 4 === 0) P(t, x, y + 3, lf.d); }
  }, 0);
}
function logSpr(w) { return sprite("log6-" + w, w, 18, (t) => { const c = ramp("#a88a6a"); box(t, 0, 2, w, 16, c); R(t, 4, 5, w - 8, 1, c.l); for (let x = 10; x < w - 6; x += 16) R(t, x, 9, 8, 1, c.d); E(t, 3, 10, 3, 7, c.d); E(t, 3, 10, 2, 5, "#c8aa88"); }, 2); }
function fire(g, x, y, t) {   // lửa trại: đá vòng, củi chéo + ngọn lửa 3 khung đặc
  R(g, x - 44, y - 2, 88, 6, "rgba(255,180,90,.2)"); R(g, x - 30, y - 4, 60, 10, "rgba(255,180,90,.16)");   // ánh lửa trên cát (mảng đặc)
  const wd = ramp("#7a5a3a"); for (let i = 0; i < 24; i++) { R(g, x - 16 + i, y - 4 + (i >> 2), 3, 3, wd.b); R(g, x + 16 - i, y - 4 + (i >> 2), 3, 3, wd.d); }
  for (let i = 0; i < 7; i++) ball(g, x - 21 + i * 7, y + 4, 3, 2, ramp("#9a92b0"), false);
  const f = Math.floor(t * 6) % 3, H = [26, 32, 22][f], cols = ["#ff8a5a", "#ffb84a", "#ffe08a"];
  for (let l = 0; l < 3; l++) { const h = H - l * 7, w = 18 - l * 5; for (let j = 0; j < h; j++) { const ww = Math.max(1, Math.round(w * (1 - j / h))), sw = (f + l) % 2 && j > h / 2 ? 2 : 0; R(g, x - (ww >> 1) + sw, y - 5 - j, ww, 1, cols[l]); } }
  const e = Math.floor(t * 5); for (let i = 0; i < 3; i++) P(g, x - 6 + ((e + i * 5) % 13), y - 30 - ((e * 3 + i * 7) % 16), i % 2 ? "#ffe08a" : "#ffb84a");   // tàn lửa bay
}
function phone(g, x, y, big = false) {   // điện thoại hồng: ảnh Lina mặc đầm xanh + tim hồng
  const w = big ? 18 : 12, h = big ? 28 : 19, c = ramp("#ff9fb8");
  box(g, x, y, w, h, c); R(g, x + 2, y + 2, w - 4, h - 5, "#fdf6ff");
  const lk = LOOK || {}, cx = x + (w >> 1);
  E(g, cx, y + 6, 3, 3, (lk.hair && lk.hair.color) || "#b9805a"); P(g, cx, y + 7, lk.skin || "#ffe1cf");
  R(g, cx - 2, y + 9, 5, big ? 9 : 5, SEA); P(g, cx - 1, y + 10, "#fff0a8");
  if (big) { R(g, x + 3, y + 21, 3, 2, HOT); R(g, x + 7, y + 21, 7, 1, "#c8b8d8"); }
  else R(g, x + 3, y + 14, 2, 1, HOT);
}
function shotSand(g, W, t) {
  nightSky(g, W, t, 104);
  show(g, W, t + 1.4, [[0, 0.2, 26, FPINK, 16], [1.4, 0.55, 20, FCYAN, 14]], 3);
  nightSea(g, W, t, 104, 140);
  blit(g, beachBack(W), 0, 0);
  const lw = 110, lx = Math.round(W * 0.42) - lw / 2;
  blit(g, logSpr(lw), lx, 160);
  const wil = npc("willow"), cor = npc("coral"), wx = Math.round(W * 0.42) - 20, cx = Math.round(W * 0.42) + 20;
  const happy = t > 1.4;
  sit(g, seated("wilS" + (happy ? "H" : ""), { ...wil, expr: happy ? { eyes: "smile", mouth: "laugh", brows: "normal", extras: ["blush"] } : { eyes: "normal", mouth: "smile", brows: "normal", extras: [] } }), wx, 194);
  const cs = seated("corS" + (happy ? "H" : ""), { ...cor, pose: "teacup", expr: happy ? { eyes: "smile", mouth: "grin", brows: "normal", extras: ["blush"] } : { eyes: "normal", mouth: "smile", brows: "normal", extras: [] } });
  const [qx, qy] = sit(g, cs, cx, 194);
  phone(g, qx + CUP_HAND[0] - 14, qy + handY(cor, CUP_HAND[1]) - 9);
  if (happy) { const u = step((t - 1.4) / 1.2, 6); heart(g, qx + CUP_HAND[0] - 10, Math.round(qy + handY(cor, CUP_HAND[1]) - 15 - u * 18), 3, FPINK, "#ffd6e8"); }
  fire(g, Math.round(W * 0.76), 188, t);
}

// ================= 7 · Fubuki tắt màn Style Chart ở sảnh Glass Office, mở ảnh Lina =================
function officeBack(W) {
  return sprite("off6-" + W, W, CH, (t) => {
    R(t, 0, 0, W, CH, "#2e3466");
    for (let x = 0; x < W; x += 30) { R(t, x, 0, 2, 150, "#4a5290"); }
    for (let y = 0; y < 150; y += 36) R(t, 0, y, W, 2, "#4a5290");
    for (let i = 0; i < 50; i++) { const x = Math.round(hash(i + 600) * W), y = 20 + Math.round(hash(i + 650) * 110); if (x % 30 > 3) R(t, x, y, 2, 2, i % 3 ? "#ffd98a" : "#8ac0f0"); }   // đèn phố qua kính
    R(t, 0, 150, W, 50, "#3a3a6a");
    // cây cảnh góc phải
    const px = W - 38; for (let i = 0; i < 6; i++) ball(t, px + 8 + (i % 3) * 7, 112 - i * 6, 8, 6, ramp("#4f9a62"), false); box(t, px, 128, 28, 22, ramp("#e8e0f0"));
  }, 0);
}
function chartScreen(g, x, y, w, h, off) {   // màn STYLE CHART: tắt dần từng cột (off = số cột đã tắt, 0..7)
  const fr = ramp("#5a4a8a"); box(g, x, y, w, h, fr);
  const on = off < 7, sc = on ? "#24284e" : "#14162e"; R(g, x + 4, y + 4, w - 8, h - 8, sc);
  if (off < 7) txtC(g, "STYLE CHART", x + w / 2, y + 7, off < 6 ? "#c8d8ff" : "#6a7aa8");
  const n = 6, bw = Math.floor((w - 24) / n);
  for (let i = 0; i < n; i++) {
    const bh = Math.round((h - 30) * (0.35 + hash(i + 7) * 0.6)), bx = x + 12 + i * bw, by = y + h - 8 - bh, dark = i >= n - off;
    R(g, bx, by, bw - 4, bh, dark ? "#2e3258" : [LILAC, FCYAN, "#ff9fc8"][i % 3]); if (!dark) R(g, bx, by, bw - 4, 1, "#ffffff");
  }
  if (!on) P(g, x + w - 8, y + h - 7, "#ff6a6a");   // đèn chờ
}
function shotChart(g, W, t) {
  blit(g, officeBack(W), 0, 0);
  const sw = Math.min(170, Math.round(W * 0.46)), sx = W - sw - 46;
  const off = Math.min(7, Math.floor(clamp01((t - 0.5) / 1.6) * 7.99));
  chartScreen(g, sx, 18, sw, 96, off);
  const fub = npc("audrey"), fx = Math.round(W * 0.28);
  const fp = person("fubPh", { ...fub, pose: "teacup", expr: t > 2 ? { eyes: "half", mouth: "smile", brows: "normal", extras: ["blush"] } : { eyes: "normal", mouth: "neutral", brows: "flat", extras: [] } });
  const [px, py] = stand(g, fp, fx, 196, false);
  // bàn kính trắng che nửa người dưới, laptop
  const dk = ramp("#e8e4f4"); box(g, 0, 148, Math.round(W * 0.62), 8, dk); R(g, 0, 156, Math.round(W * 0.62), 44, "#c8c4e0"); R(g, 0, 156, Math.round(W * 0.62), 1, "#a8a4c8");
  box(g, fx + 30, 132, 34, 16, ramp("#a8acc0")); R(g, fx + 46, 138, 2, 2, "#ffffff");
  // điện thoại trong tay, có ảnh Lina; phóng to ở khung bên cạnh khi màn đã tắt
  phone(g, px + CUP_HAND[0] - 6, py + handY(fub, CUP_HAND[1]) - 7);
  if (t > 2.1) {
    const zx = Math.min(W - 40, px + 74), zy = 116;
    for (let i = 0; i < 5; i++) R(g, zx - 4 - i, zy + 14 + i, 1, 4, "#a8a4c8");
    box(g, zx - 3, zy - 3, 30, 40, ramp("#e8e4f4")); phone(g, zx + 3, zy, true);
  }
}

// ================= 8 · sân khấu TONIGHT ở Neon Y2K: chữ LINA trên màn LED, Nova lướt patin =================
function stageBack(W) {
  return sprite("stg6-" + W, W, CH, (t) => {
    R(t, 0, 0, W, CH, "#2a1e52"); for (let y = 0; y < 150; y += 12) R(t, 0, y, W, 1, "#34266a");
    // giàn khung sắt hai bên
    const tr = ramp("#8a86b0");
    for (const x0 of [6, W - 18]) { box(t, x0, 0, 12, 160, tr); for (let y = 0; y < 160; y += 12) { for (let k = 0; k < 12; k++) { P(t, x0 + k, y + k, tr.d); P(t, x0 + 11 - k, y + k, tr.d); } } }
    box(t, 0, 0, W, 8, tr);
    // loa hai bên
    for (const x0 of [22, W - 50]) { box(t, x0, 112, 28, 40, ramp("#3a3058")); ball(t, x0 + 14, 124, 7, 7, ramp("#5a4a88")); ball(t, x0 + 14, 142, 5, 5, ramp("#5a4a88")); }
    // sàn sân khấu tím sọc
    R(t, 0, 152, W, CH - 152, "#4a3a7a"); for (let x = 0; x < W; x += 24) R(t, x, 152, 12, CH - 152, "#54448a"); R(t, 0, 152, W, 2, "#c9b6ff");
  }, 0);
}
function ledScreen(g, x, y, w, h, lit, t) {   // màn LED: lưới chấm tím, chữ LINA sáng hồng từng chữ (lit = số chữ đã sáng)
  box(g, x, y, w, h, ramp("#5a4a7a")); R(g, x + 3, y + 3, w - 6, h - 6, "#241a44");
  for (let yy = y + 5; yy < y + h - 4; yy += 3) for (let xx = x + 5; xx < x + w - 4; xx += 3) P(g, xx, yy, "#3a2e62");
  const k = 5, word = "LINA", tw = pixWidth(word, k); let cx = Math.round(x + w / 2 - tw / 2); const cy = Math.round(y + h / 2 - 2.5 * k);
  [...word].forEach((ch, i) => {
    const on = i < lit, blink = on && lit >= 4 && Math.floor(t * 3) % 4 === 0;
    pixText(g, ch, cx + 1, cy + 1, on ? "#8a2a6a" : "#2e2452", k); pixText(g, ch, cx, cy, on ? (blink ? "#ffd6ea" : FPINK) : "#3e3270", k);
    cx += pixWidth(ch, k) + k;
  });
}
function shotName(g, W, t) {
  blit(g, stageBack(W), 0, 0);
  const lw = Math.min(190, Math.round(W * 0.5)), lx = W - lw - 26;
  ledScreen(g, lx, 34, lw, 64, Math.min(4, Math.floor(Math.max(0, t - 0.4) / 0.3)), t);
  // bảng neon TONIGHT nghiêng trên góc trái màn
  const nx = lx - 10, ny = 14; box(g, nx, ny, pixWidth("TONIGHT", 2) + 10, 20, ramp("#ff6fae")); R(g, nx + 2, ny + 2, pixWidth("TONIGHT", 2) + 6, 16, "#3a1e4a");
  pixText(g, "TONIGHT", nx + 5, ny + 4, Math.floor(t * 4) % 5 ? "#ffd6ea" : FPINK, 2);
  if (t > 1.6) for (const [x, y] of [[lx + 8, 40], [lx + lw - 10, 92], [lx + lw - 14, 30]]) if (Math.floor(t * 4 + x) % 3) spark(g, x, y, FGOLD, true);
  // Roxy sau bàn DJ, một tay giơ
  const rox = npc("roxy"), rx = Math.round(W * 0.26);
  stand(g, person("roxUp", { ...rox, pose: "wave", expr: { eyes: "smile", mouth: "grin", brows: "normal", extras: ["blush"] } }), rx, 196, false);
  const dj = ramp("#6a4aa8"); box(g, rx - 46, 144, 92, 56, dj); for (let x = rx - 40; x < rx + 40; x += 10) R(g, x, 150, 5, 44, "#7a5ab8");
  ball(g, rx - 24, 140, 9, 3, ramp("#3a3058")); ball(g, rx + 24, 140, 9, 3, ramp("#3a3058")); R(g, rx - 4, 138, 8, 3, FCYAN);
  // Nova lướt patin ngang tiền cảnh, chỉ lên màn
  const nova = rival("nova"), nx2 = Math.round(lerp(W * 0.46, W * 0.8, step(t / 3.6, 18)));
  for (let i = 0; i < 4; i++) R(g, nx2 - 30 - i * 6, 160 + i * 9, 14 - i * 2, 1, "#c9b6ff");   // vệt tốc độ
  stand(g, person("novaSk", { ...nova, pose: "wave", expr: { eyes: "up", mouth: "open", brows: "up", extras: ["blush"] } }), nx2, 204, false, true);
}

// ================= 9 · bậc thềm quảng trường: Lina, Mira, Kai, hộp croissant (khung tờ 69) =================
const STEP_TOP = 157, FOOT_Y = 191;
function stepsFront(W) {   // bậc đá rộng: mặt bậc trên sáng, mặt dựng tối hơn, bậc dưới, mặt dựng nữa; hai bồn hoa đá ở hai đầu
  return sprite("stp6-" + W, W, CH, (t) => {
    const st = ramp("#76729e"), sl = ramp(STONEL);
    R(t, 0, STEP_TOP - 8, W, 8, sl.b); R(t, 0, STEP_TOP - 8, W, 1, sl.l); for (let x = 12; x < W; x += 36) R(t, x, STEP_TOP - 8, 1, 8, sl.d);   // mặt bậc trên
    R(t, 0, STEP_TOP, W, 2, sl.h);                                                                       // mép bậc
    R(t, 0, STEP_TOP + 2, W, FOOT_Y - STEP_TOP - 5, st.b); R(t, 0, STEP_TOP + 2, W, 2, st.d);             // mặt dựng (bóng dưới mép)
    for (let x = 0; x < W; x += 40) R(t, x, STEP_TOP + 4, 1, FOOT_Y - STEP_TOP - 7, st.d);
    R(t, 0, FOOT_Y - 3, W, 6, sl.b); R(t, 0, FOOT_Y - 3, W, 1, sl.h);                                   // bậc dưới
    R(t, 0, FOOT_Y + 3, W, CH - FOOT_Y - 3, st.d); R(t, 0, FOOT_Y + 3, W, 1, st.dd);
    for (const x0 of [-6, W - 46]) {   // bồn hoa
      box(t, x0, 138, 52, 62, sl);
      R(t, x0 + 2, 140, 48, 3, sl.l);
      for (let i = 0; i < 7; i++) ball(t, x0 + 6 + (i % 4) * 12, 132 - (i >> 2) * 7, 6, 5, ramp("#5f9a6a"), false);
      for (let i = 0; i < 8; i++) ball(t, x0 + 6 + ((i * 7) % 42), 126 + ((i * 5) % 12), 2, 2, ramp(i % 2 ? "#ff9fc8" : "#ffc2e0"), false);
    }
    for (let i = 0; i < 14; i++) { const x = Math.round(hash(i + 800) * W), y = [STEP_TOP - 4, FOOT_Y - 1, FOOT_Y, STEP_TOP - 6][i % 4]; R(t, x, y, 3, 1, "#ffb8d4"); P(t, x + 1, y - 1, "#ffd6e8"); }   // cánh hoa rơi
  }, 0);
}
function pastryBox(open = true) {   // hộp bánh kem nơ hồng, mở nắp, ba cái croissant
  return sprite("pbx6", 30, 18, (t) => {
    const c = ramp(CREAM); box(t, 0, 6, 30, 12, c); R(t, 2, 8, 26, 2, c.d);
    if (open) box(t, 2, 0, 26, 6, ramp("#f6eadc"));
    const cr = ramp(CROIS); for (const x of [6, 15, 24]) { ball(t, x, 8, 5, 3, cr); R(t, x - 2, 7, 1, 2, cr.d); R(t, x + 1, 7, 1, 2, cr.d); }
    const pk = ramp(HOT); R(t, 13, 6, 4, 12, pk.b); E(t, 11, 13, 3, 2, pk.b); E(t, 19, 13, 3, 2, pk.b); P(t, 15, 13, pk.d);
  }, 2);
}
function croissant(g, x, y, bitten) {   // ăn dở: còn nửa cái, mép cắn lộ ruột bánh kem
  const cr = ramp(CROIS);
  if (!bitten) { ball(g, x, y, 5, 3, cr); R(g, x - 2, y - 1, 1, 2, cr.d); R(g, x + 1, y - 1, 1, 2, cr.d); return; }
  ball(g, x - 1, y, 3, 3, cr); R(g, x - 2, y - 1, 1, 2, cr.d); R(g, x + 2, y - 2, 1, 4, "#fff0c8");
}
function shotSteps(g, W, t) {
  const cam = Math.max(0, LH[0] - (W - 30)), dy = -24;
  nightSky(g, W, t, 118 + dy);
  const refl = show(g, W, t, [[0, 0.24, 26, FPINK, 26], [0.8, 0.5, 18, FGOLD, 24], [1.6, 0.74, 28, FCYAN, 22], [2.4, 0.38, 40, LILAC, 16]], 3.2);
  nightSea(g, W, t, 118 + dy, 160 + dy, refl);
  g.drawImage(nightLayer(), -cam, dy);
  // hải đăng quét đèn qua trời (qua lại theo bậc)
  const lx = LH[0] - cam, ly = LH[1] + dy, sw = step((Math.sin(t * 1.1) + 1) / 2, 8), tx = Math.round(lerp(lx - 170, lx - 60, sw)), ty = Math.round(lerp(ly - 10, ly - 40, sw));
  if (lx < W + 4) { beam(g, lx, ly, tx, ty, 14); R(g, lx - 2, ly - 2, 5, 4, "#fff1a8"); }
  blit(g, stepsFront(W), 0, 0);
  const cx = Math.round(W / 2), mira = npc("mira"), kai = npc("kai");
  for (const dx of [-38, 0, 40]) R(g, cx + dx - 17, STEP_TOP + 2, 34, 4, "rgba(30,24,70,.35)");   // bóng lòng đổ xuống mặt dựng
  const bite = Math.floor(t * 1.5) % 3 === 0;
  // Mira trái, nghiêng vào cười, cầm croissant ăn dở
  const [mx, my] = sit(g, seated("miraSit" + (bite ? "B" : ""), { ...mira, pose: "teacup", expr: bite ? { eyes: "smile", mouth: "open", brows: "normal", extras: ["blush"] } : { eyes: "smile", mouth: "laugh", brows: "normal", extras: ["blush"] } }), cx - 38, FOOT_Y);
  croissant(g, mx + CUP_HAND[0] + 3, my + handY(mira, CUP_HAND[1]) - 2, true);
  // Kai phải (thân nam, cao hơn Lina), ngước nhìn pháo hoa
  sit(g, seated("kaiSit", { ...kai, expr: { eyes: "up", mouth: "smile", brows: "normal", extras: [] } }), cx + 40, FOOT_Y);
  // Lina giữa, đầm Hải Đăng, hộp croissant mở trên lòng
  const ls = seated("linaSit", linaDress({ expr: { eyes: "up", mouth: "open", brows: "normal", extras: ["blush"] } }), dressify);
  const [lx2, ly2] = sit(g, ls, cx, FOOT_Y);
  blit(g, pastryBox(), lx2 + 36 - 15, ly2 + ls.seat - 14);
  if (Math.floor(t * 2) % 4 === 1) spark(g, lx2 + 46, ly2 + ls.seat - 18, "#fff6c8");
}

// ---------- ghép cảnh ----------
const SHOT_FN = { fire: shotFire, sweep: shotSweep, issue: shotIssue, cafe: shotCafe, market: shotMarket, sand: shotSand, chart: shotChart, name: shotName, steps: shotSteps };
/** Vẽ một khung hình cảnh kết Chapter 6 vào g (rộng W, cao CH) ở giây t. */
export function drawEnding6(g, W, t) {
  g.imageSmoothingEnabled = false;
  const tt = Math.min(t, T_STOP), sh = SHOTS.find(([, a, b]) => tt >= a && tt < b) || SHOTS[SHOTS.length - 1];
  g.save(); g.beginPath(); g.rect(0, 0, W, CH); g.clip();
  SHOT_FN[sh[0]](g, W, tt - sh[1]);
  g.restore();
  // chuyển cảnh: tối xuống rồi sáng lên trong 0,24 giây quanh mỗi chỗ cắt (4 bậc), màu tím than đêm
  for (let i = 1; i < SHOTS.length; i++) {
    const d = Math.abs(t - SHOTS[i][1]);
    if (d < 0.24) { g.fillStyle = `rgba(26,22,60,${(Math.ceil((1 - d / 0.24) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  }
  if (t < 0.3) { g.fillStyle = `rgba(26,22,60,${(Math.ceil((1 - t / 0.3) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  if (t >= T_FADE) { const a = Math.min(1, Math.floor((t - T_FADE) / (T_END - T_FADE) * 6) / 6); g.fillStyle = `rgba(26,22,60,${a})`; g.fillRect(0, 0, W, CH); }
}
/** Vẽ trước người, bìa và quảng trường (gọi trước khi chiếu) để lúc chiếu khỏi khựng. look = đồ Lina đang mặc (lấy da, mắt, tóc). */
export function warmEnding6(look) {
  const key = JSON.stringify([look && look.skin, look && look.eye, look && look.hair, look && look.headband]);
  if (warmEnding6.key !== key) { warmEnding6.key = key; LOOK = look || null; PEOPLE.clear(); SPR.delete("mcv6"); COVER = null; }
  const c = document.createElement("canvas"); c.width = 460; c.height = CH; const g = c.getContext("2d");
  for (const [, a, b] of SHOTS) for (const k of [0.1, 2.5]) drawEnding6(g, 460, Math.min(a + k, b - 0.01, T_STOP));
}
