// Cảnh mở đầu Chapter 4 "Fine Print" (C4.2, 08/12/2026): bình minh ở phố kính Glass Office.
// Theo bản Chapter 4 đã chốt (cot-truyen/nhap-chapter-4.md, mục "Cảnh mở đầu") và ba tờ tham khảo
// tham-khao/chapter-4/55-ivy.png (cô Ivy vẽ lại, khoảng 60 tuổi) · 56-mo-dau-khung-chinh.png (khung cuối, chốt màu trời)
// · 57-mo-dau-6-khoanh-khac.png (6 khoảnh khắc). Ở tờ 57 khung 3, Ivy bị vẽ trẻ tóc nâu: vẽ theo tờ 55.
// 7 cảnh nối nhau: 1 toà Glassway, nắng leo dần lên mặt kính, từng hàng ô kính loé sáng · 2 Fubuki đi vội, hai ly cà phê, điện thoại kẹp vai
// · 3 cô Ivy kéo rèm Crisp & Co. rồi chỉnh cổ áo vest trên ma-nơ-canh · 4 chị Juno lau kính Lumi Sparkle, chiếc giày cao gót lấp lánh xoay trên bục
// · 5 sảnh Glassway: màn LED chạy chữ, cái máy cao bằng người phủ vải satin (máy thật là việc của máy gacha, ở đây chỉ thấy dáng)
// · 6 Shika ở trạm xe buýt, vali bạc, xem đồng hồ rồi liếc máy quay · 7 Lina đứng giữa phố ngẩng nhìn toà kính, thấy mình phản chiếu, bóng loáng hơi quá tay.
// Phố là phố Glass Office trong game (drawGlass ở pho-5.js, tỉ lệ 1:1), bảng tên đổi sang tên mới (CRISP & CO., GLASSWAY) ngay trong cảnh;
// phố ngoài game đổi tên ở C4.3. Sảnh trong và cảnh cuối vẽ riêng ở đây. Người vẽ bằng drawLina như trong game.
// Lời kể và tấm bảng chương là chữ HTML (index.html), file này chỉ vẽ. Cao cố định CH = 200, rộng W theo màn hình (260–460).
// Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật (put), trời tô từng dải, không chuyển màu mượt, không toả mờ.
import { R, P, E, ramp, box, put, ball } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { drawGlass, GOW, TAILOR_KEEPER } from "./pho-5.js";
import { B } from "./phong.js";
import { npcById, npcLook } from "./npc.js";
import { ZONE_RIVALS } from "./thi.js";
import { JUNO } from "./tiem-2.js";
import { drawLina, W as PW, H as PH } from "../lina-hd.js";

export const CH = 200;
// các cảnh (giây)
const SHOTS = [
  ["tower", 0, 4.6], ["fubuki", 4.6, 8.8], ["ivy", 8.8, 12.8], ["juno", 12.8, 16.8],
  ["lobby", 16.8, 21.2], ["shika", 21.2, 25.2], ["lina", 25.2, 99],
];
// 4 dòng kể [bắt đầu, dài]: 1 toà kính · 2 Fubuki + Ivy · 3 Juno + sảnh · 4 Lina và hình phản chiếu
export const LINES = [[0.8, 3.6], [5, 7.4], [13.2, 7.6], [26.4, 4.2]];
export const T_STOP = 30.6, T_FADE = 31, T_TITLE = 32.2;   // khung đứng yên · bắt đầu mờ · hiện tấm bảng
/** Dòng kể thứ mấy đang hiện ở giây t (-1 nếu không có). */
export function lineAt(t) { for (let i = 0; i < LINES.length; i++) if (t >= LINES[i][0] && t < LINES[i][0] + LINES[i][1]) return i; return -1; }

const WHITE = "#fdfdff", STONE = "#eceaf4", NAVY = "#3f4f7f", GOLD = "#e9c46a", PEARL = "#fbf7f0", LAV = "#c9b6ff",
  GLASSA = "#a8d2f2", GLASSB = "#cfe6fa", HEDGE = "#79bf6a", TAPE = "#ffd86b", LANT = "#ffc89a";
const ease = (k) => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k);
const step = (k, n) => Math.floor(Math.max(0, Math.min(1, k)) * n) / n;   // chuyển động theo bậc cho ra chất điểm ảnh
const lerp = (a, b, k) => a + (b - a) * k;
const clamp01 = (k) => Math.max(0, Math.min(1, k));
const hash = (n) => { let x = (n * 374761393) ^ 0x5bf03635; x = Math.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };

// ---------- chữ pixel: dùng bộ chữ phố, thêm "&", ".", "·" (bộ chữ phố chưa có) ----------
const EXTRA = { "&": "0110010010011011001001101", ".": "00001", "·": "00100" };
const cw = (ch) => EXTRA[ch] ? EXTRA[ch].length / 5 : pixWidth(ch, 1);
export function txtWidth(s, k = 1) { return [...s].reduce((n, ch) => n + (cw(ch) + 1) * k, 0) - k; }
export function txt(g, s, x, y, col, k = 1) {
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
function person(key, look, extra) {
  if (PEOPLE.has(key)) return PEOPLE.get(key);
  const buf = drawLina(look), c = document.createElement("canvas"); c.width = PW; c.height = PH;
  const img = new ImageData(PW, PH); img.data.set(buf); const g = c.getContext("2d"); g.putImageData(img, 0, 0);
  if (extra) extra(g, buf);
  let foot = PH - 1; for (; foot > 0; foot--) { let any = false; for (let x = 0; x < PW; x++) if (buf[(foot * PW + x) * 4 + 3]) { any = true; break; } if (any) break; }
  const o = { c, foot }; PEOPLE.set(key, o); return o;
}
function stand(g, p, sx, gy = B + 2, shadow = true) {
  if (shadow) E(g, sx, gy, 15, 3, "rgba(60,40,80,.2)");
  const x = Math.round(sx - PW / 2), y = gy - p.foot; g.drawImage(p.c, x, y); return [x, y];
}
// bàn tay giơ lên của dáng "wave" (tay bên trái màn hình) · hai tay trước bụng của dáng "teacup" (bên trái, đối xứng bên phải)
const WAVE_HAND = [17, 34], CUP_HAND = [33, 62];

// cô Ivy (tờ 55): khoảng 60 tuổi, tóc bạc búi thấp, kính nửa gọng, khuyên ngọc trai, vest navy, chân váy bút chì navy,
// thước dây vàng vắt cổ (vẽ chồng, tủ đồ chưa có). Ivy trong game (pho-5.js) vẫn dáng cũ: C4.3 chuyển look này sang.
export const IVY_LOOK = { ...TAILOR_KEEPER, hair: { id: "lowBunMed", color: "#c8c8d8" }, top: { id: "blazer", colors: [NAVY] }, skirt: { id: "pencil", colors: [NAVY] } };
function tape(g, buf) {   // thước dây: hai dải vàng từ hai bên cổ thả xuống ngực, vạch đậm cách 3 điểm
  const at = (x, y) => buf[(y * PW + x) * 4 + 3] > 0, t = ramp(TAPE);
  for (const x of [31, 40]) for (let y = 58; y < 84; y++) { if (!at(x, y)) continue; P(g, x, y, y % 3 ? t.b : t.d); P(g, x + 1, y, y % 3 ? t.l : t.d); }
  P(g, 31, 84, t.d); P(g, 41, 84, t.d);
}
const ivy = (key, extra) => person("ivy" + key, { ...IVY_LOOK, ...extra }, tape);
const fubukiLook = () => ({ ...npcLook(npcById("audrey"), 0) });
const shikaLook = () => ({ ...ZONE_RIVALS.find((r) => r.id === "celeste").look });

// ---------- trời bình minh phố kính (tờ 56): tím oải hương trên, hồng, đào, vàng nhạt sát mái nhà; mặt trời thấp bên trái ----------
const SKY = ["#c9c6f0", "#d2c4ee", "#dcc4ea", "#e8c4e2", "#f2c6d8", "#f8ccc8", "#fcd6b4", "#ffe2a8"];
function dawnSky(g, W, t, hz = 150, sunX = 0.16) {
  const bh = hz / SKY.length;
  SKY.forEach((c, i) => R(g, 0, Math.round(i * bh), W, Math.ceil(bh) + 1, c));
  for (let i = 1; i < SKY.length; i++) {   // mép dải: hàng chấm so le
    const y = Math.round(i * bh);
    for (let x = (i % 2); x < W; x += 2) P(g, x, y - 1, SKY[i]);
    for (let x = (i % 2) + 1; x < W; x += 4) P(g, x, y - 2, SKY[i]);
  }
  const sx = Math.round(W * sunX), sy = hz - 34, sr = ramp("#ffe7a0");
  E(g, sx, sy, 15, 15, "#fff0c0"); E(g, sx, sy, 13, 13, sr.b); E(g, sx - 3, sy - 3, 8, 8, sr.l); R(g, sx - 7, sy - 9, 3, 2, "#fffbe8");
  for (const [x0, y, n] of [[40, 14, 0], [190, 34, 1], [330, 10, 2], [520, 26, 1]]) {
    const span = W + 120, x = ((x0 - t * 3) % span + span) % span - 60;
    blit(g, cloudSpr(n), x, y);
  }
}
function cloudSpr(n) {
  return sprite("cl4-" + n, 48, 18, (t) => {
    const r = ramp(n === 1 ? "#ffd6e4" : "#ffe6ea");
    const puffs = [[12, 11, 9, 6], [24, 8, 11, 8], [36, 11, 9, 6], [n === 2 ? 30 : 18, 6, 7, 5]];
    for (const [x, y, rx, ry] of puffs) E(t, x, y + 1, rx, ry, r.d);
    for (const [x, y, rx, ry] of puffs) E(t, x, y, rx, ry, r.b);
    for (const [x, y, rx, ry] of puffs) E(t, x - 2, y - 2, rx * 0.6, ry * 0.5, r.l);
  });
}
function sparkle(g, x, y, c = "#fff6c8", big = false) {
  x = Math.round(x); y = Math.round(y);
  P(g, x, y, "#ffffff"); P(g, x - 1, y, c); P(g, x + 1, y, c); P(g, x, y - 1, c); P(g, x, y + 1, c);
  if (big) { P(g, x - 2, y, c); P(g, x + 2, y, c); P(g, x, y - 2, c); P(g, x, y + 2, c); P(g, x, y - 3, "#ffffff"); P(g, x, y + 3, "#ffffff"); }
}
// nắng sớm phủ lên phố: một lớp vàng nhạt rất mỏng + vệt sáng chéo trên các toà kính loé theo nhịp
function morningGlint(g, W, t, cam) {
  for (let i = 0; i < 7; i++) {
    const wx = 60 + i * 210 + (i % 2) * 40, x = Math.round(wx - cam), y = 14 + ((i * 37) % 60);
    if (x < -10 || x > W + 10) continue;
    if (Math.floor(t * 1.6 + hash(i) * 6) % 5 === 0) sparkle(g, x, y, "#fff6c8", i % 2 === 0);
  }
}

// ---------- phố Glass Office (1:1 như trong game), bảng tên đổi sang tên mới ----------
let STREET = null;
function street() {
  if (STREET) return STREET;
  const c = drawGlass("spring"), g = c.getContext("2d");
  const pick = (x, y) => { const d = g.getImageData(x, y, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };
  // THE TAILORED → CRISP & CO. (bảng navy viền vàng, giữa ở x 820, cao 22 từ y 52)
  const s = "CRISP & CO.", sw = txtWidth(s, 2), w = sw + 30, x = Math.round(820 - w / 2), ow = pixWidth("THE TAILORED", 2) + 30, ox = Math.round(820 - ow / 2);
  const wall = pick(ox - 6, 64); R(g, ox - 3, 50, ow + 8, 27, wall);
  const gd = ramp(GOLD), nv = ramp(NAVY);
  g.save(); g.translate(x, 52);
  put(g, w, 22, (t) => { box(t, 0, 0, w, 22, gd); box(t, 2, 2, w - 4, 18, nv); R(t, 4, 4, w - 8, 1, nv.l); for (const a of [5, w - 7]) R(t, a, 10, 2, 2, gd.b); txt(t, s, 15, 7, "#fff6ea", 2); }, { M: 2, drop: true });
  g.restore();
  // LUMI TOWER → GLASSWAY (chữ navy trên băng đá trắng, y 42)
  const stone = pick(1140, 48); R(g, 1138, 38, 168, 16, stone);
  const gw = "GLASSWAY"; pixText(g, gw, Math.round(1222 - pixWidth(gw, 2) / 2), 42, NAVY, 2);
  return (STREET = c);
}
function streetAt(g, W, t, cam) { dawnSky(g, W, t); g.drawImage(street(), -Math.round(cam), 0); morningGlint(g, W, t, cam); }
const camFor = (cx, W) => Math.round(Math.max(0, Math.min(GOW - W, cx - W / 2)));

// ================= 1 · toà Glassway: nắng leo dần lên mặt kính, từng hàng ô kính loé sáng =================
const TW = 600;   // chiều cao toà (khung hình nhìn từ đỉnh lia xuống chân)
function shotTower(g, W, t) {
  const pan = step(ease((t - 0.2) / 3.6), 40), cy = Math.round(lerp(0, TW - CH, pan));   // máy lia từ đỉnh xuống
  const skyY = -cy;   // trời vẽ theo khung (cố định), toà trượt lên
  R(g, 0, 0, W, CH, "#dcd8f2"); dawnSky(g, W, t, CH - 20, 0.12);
  const x0 = Math.round(W * 0.2), x1 = W - Math.round(W * 0.08), top = 40 - cy;
  // hai toà xa hai bên
  for (const [a, b, tp, c] of [[-10, x0 - 6, 190, "#c6dcf6"], [x1 + 8, W + 10, 230, "#d2d6f6"]]) {
    const r = ramp(c); R(g, a, tp - cy, b - a, TW, r.l);
    for (let xx = a + 3; xx < b - 2; xx += 7) for (let y = tp + 4; y < TW; y += 9) if (y - cy > -10 && y - cy < CH) R(g, xx, y - cy, 5, 6, r.b);
  }
  // mặt kính: ô 16 × 24, khung trắng; nắng phủ từ dưới lên tới mức lit
  const lit = ease(clamp01((t - 0.3) / 3.9)), litY = Math.round(lerp(TW, top + cy, lit)), ga = ramp(GLASSA), gb = ramp(GLASSB), fr = ramp(WHITE);
  R(g, x0 - 1, top - 1, x1 - x0 + 2, TW, ga.d); R(g, x0, top, x1 - x0, TW, ga.b);
  for (let y = top + 6, row = 0; y < TW - cy; y += 26, row++) {
    if (y + 24 < 0 || y > CH) continue;
    for (let x = x0 + 2, col = 0; x < x1 - 14; x += 18, col++) {
      const wy = y + cy, on = wy > litY, fresh = on && wy - litY < 40;
      const base = on ? (row + col) % 3 === 0 ? "#fff0c8" : gb.b : (row + col) % 4 === 0 ? LAV : ga.l;
      R(g, x, y, 16, 24, base);
      for (let k = 0; k < 22; k++) { const xx = x + 2 + Math.round(k * 0.55); if (xx < x + 15) P(g, xx, y + 1 + k, on ? "#fffbe8" : gb.l); }   // vệt sáng chéo
      if (fresh && (col + row) % 3 === 1) sparkle(g, x + 8, y + 8, "#fff6c8", (col % 2) === 0);
    }
  }
  for (let x = x0; x < x1; x += 18) R(g, x, top, 2, TW, fr.d);
  for (let y = top + 4; y < TW - cy; y += 26) R(g, x0, y, x1 - x0, 2, fr.d);
  R(g, x0, top, x1 - x0, 4, fr.b); R(g, x0, top, x1 - x0, 1, fr.h);
  // chóp toà + cột ăng-ten mảnh có đèn
  box(g, Math.round((x0 + x1) / 2) - 30, top - 14, 60, 14, ramp(STONE)); R(g, Math.round((x0 + x1) / 2), top - 40, 2, 26, ramp("#c8c8d8").d);
  if (Math.floor(t * 2) % 2) R(g, Math.round((x0 + x1) / 2) - 1, top - 42, 4, 3, "#ff8fab");
  // chân toà: băng đá trắng chữ GLASSWAY, cửa sảnh, hàng giậu
  const by = TW - 70 - cy;
  if (by < CH) {
    const st = ramp(STONE); box(g, x0 - 8, by, x1 - x0 + 16, 20, st); R(g, x0 - 8, by, x1 - x0 + 16, 1, st.h);
    const s = "GLASSWAY", k = W > 330 ? 3 : 2; pixText(g, s, Math.round((x0 + x1) / 2 - pixWidth(s, k) / 2), by + 10 - Math.round(2.5 * k), NAVY, k);
    for (let x = 0; x < W; x += 10) ball(g, x + 5, by + 62 + ((x / 10) % 2), 7, 6, ramp(HEDGE), false);
    R(g, 0, by + 66, W, 20, "#e8e6f0");
  }
  void skyY;
}

// ================= 2 · Fubuki đi vội qua phố, hai ly cà phê, điện thoại kẹp giữa vai và tai =================
function cupSpr() {   // ly cà phê mang đi: nắp trắng, thân kem, đai nâu
  return sprite("cup4", 7, 11, (t) => {
    const cr = ramp("#fff6ea"), br = ramp("#b08a6a"), w = ramp(WHITE);
    box(t, 0, 0, 7, 2, w); box(t, 1, 2, 5, 9, cr); R(t, 1, 5, 5, 3, br.b); R(t, 2, 5, 1, 3, br.l);
  }, 2);
}
function phoneSpr() {
  return sprite("phone4", 4, 9, (t) => { const p = ramp("#ff9fc6"); box(t, 0, 0, 4, 9, p); R(t, 1, 1, 2, 6, "#5a4a6a"); }, 2);
}
function shotFubuki(g, W, t) {
  const fx = Math.round(lerp(980, 1170, t / 4.2)), cam = camFor(fx - W * 0.08 + 0.5, W);
  streetAt(g, W, t, cam);
  const f = Math.floor(t * 8) % 4, bob = f % 2 ? 0 : -1;
  // bụi nhỏ + vệt tốc độ sau lưng
  for (let i = 0; i < 3; i++) { const a = (t * 2.4 + i / 3) % 1; ball(g, fx - cam - 16 - Math.round(a * 22), B - 2 - Math.round(a * 6), 3 - a * 2, 2.5 - a * 1.5, ramp("#f2f0f8"), false); }
  const fb = person("fub" + f, { ...fubukiLook(), pose: "teacup", walk: f, dir: 1, expr: { eyes: "normal", mouth: "open", brows: "up", extras: [] } });
  const [px, py] = stand(g, fb, fx - cam, B + 2 + bob);
  for (let i = 0; i < 3; i++) R(g, px + 6 - i * 4, py + 44 + i * 16, 8 - i * 2, 1, "#ffffff");
  blit(g, cupSpr(), px + CUP_HAND[0] - 6, py + CUP_HAND[1] - 8);
  blit(g, cupSpr(), px + PW - 1 - CUP_HAND[0] - 1, py + CUP_HAND[1] - 9);
  blit(g, phoneSpr(), px + 48, py + 30);                                   // điện thoại kẹp vai bên phải
  R(g, px + 47, py + 36, 3, 2, ramp(fubukiLook().skin).b);               // vai nhô lên giữ điện thoại
  if (Math.floor(t * 3) % 2) { R(g, px + 56, py + 24, 3, 1, "#ffd86b"); R(g, px + 57, py + 20, 1, 3, "#ffd86b"); R(g, px + 54, py + 19, 1, 3, "#ffd86b"); }   // vạch "đang nói"
}

// ================= 3 · cô Ivy kéo rèm Crisp & Co., rồi chỉnh cổ áo vest trên ma-nơ-canh =================
const CWIN = [716, 100, 204, 54];   // ô kính trưng bày Crisp & Co. (như ô sáng ban đêm ở pho-5.js)
function blind(g, cam, k) {   // rèm vải kem cuộn từ dưới lên; k: 0 thả kín · 1 cuộn hết
  const cr = ramp("#fff3e0"), [x, y, w, h] = CWIN, hh = Math.round(h * (1 - k));
  for (let yy = 0; yy < hh; yy += 4) { R(g, x - cam, y + yy, w, 3, (yy / 4) % 5 === 2 ? cr.l : cr.b); R(g, x - cam, y + yy + 3, w, 1, cr.d); }
  R(g, x - cam - 2, y + hh - 2, w + 4, 6, cr.o); R(g, x - cam - 1, y + hh - 1, w + 2, 4, cr.b); R(g, x - cam - 1, y + hh - 1, w + 2, 1, cr.l);
  R(g, x - cam + 100, y + hh + 3, 1, 6, "#c8a880"); E(g, x - cam + 100, y + hh + 10, 2, 2, ramp(GOLD).b);
  return y + hh;
}
function formSpr(tug) {   // ma-nơ-canh đứng cao bằng người, mặc vest navy; tug: cổ áo còn lệch (bên phải xệ xuống)
  return sprite("form4" + (tug ? "T" : ""), 36, 128, (t) => {
    const gd = ramp(GOLD), nv = ramp(NAVY), sk = ramp("#f4e6d6"), wt = ramp(WHITE);
    R(t, 17, 82, 2, 42, gd.b); R(t, 17, 82, 1, 42, gd.l); E(t, 18, 125, 12, 2.5, gd.b); R(t, 8, 124, 20, 2, gd.d);
    ball(t, 18, 6, 4, 4, gd); R(t, 16, 10, 4, 6, sk.b);
    box(t, 4, 16, 28, 66, nv);                           // thân áo vest
    R(t, 2, 20, 3, 44, nv.d); R(t, 31, 20, 3, 44, nv.d);
    R(t, 17, 18, 1, 62, nv.dd);
    // cổ áo sơ mi trắng + ve áo
    box(t, 12, 14, 12, 6, wt);
    for (let i = 0; i < 10; i++) { R(t, 10 + Math.floor(i / 2), 18 + i, 2, 1, nv.l); }
    const dy = tug ? 3 : 0;
    for (let i = 0; i < 10; i++) { R(t, 24 - Math.floor(i / 2), 18 + i + (i < 4 ? dy : 0), 2, 1, nv.l); }
    for (const y of [44, 56]) { ball(t, 14, y, 1.5, 1.5, gd, false); ball(t, 22, y, 1.5, 1.5, gd, false); }
    R(t, 6, 34, 8, 1, nv.l);                             // túi ngực
  }, 3);
}
function shotIvy(g, W, t) {
  const cam = camFor(850 + t * 1.5, W);
  streetAt(g, W, t, cam);
  const k = step(ease((t - 0.4) / 1.6), 10), roll = blind(g, cam, k), up = k < 1;
  const fx = 880, ix = 912, tug = t < 2.9;
  // ma-nơ-canh đứng ngoài cửa, ngay chỗ cô Ivy
  blit(g, formSpr(tug), fx - 18 - cam, B - 126);
  const iv = ivy(up ? "W" : t < 2.9 ? "C" : "P", up ? { pose: "wave", expr: "neutral" } : t < 2.9 ? { pose: "wave", expr: { eyes: "half", mouth: "neutral", brows: "normal", extras: [] } } : { expr: "pleased" });
  const [px, py] = stand(g, iv, ix - cam);
  const hx = px + WAVE_HAND[0], hy = py + WAVE_HAND[1];
  if (up) for (let y = roll + 9; y < hy; y++) P(g, CWIN[0] + 100 - cam + Math.round((hx - (CWIN[0] + 100 - cam)) * (y - roll - 9) / Math.max(1, hy - roll - 9)), y, "#c8a880");   // dây kéo rèm
  if (!up && t < 2.2) for (let i = 0; i < 5; i++) sparkle(g, 740 + i * 36 - cam, 108 + (i % 2) * 18, "#fff6c8", i % 2 === 0);
  if (!tug && t < 3.6) { sparkle(g, fx + 8 - cam, B - 112, "#fff6c8", true); sparkle(g, fx - 10 - cam, B - 104); }
}

// ================= 4 · chị Juno lau kính Lumi Sparkle, chiếc giày cao gót lấp lánh xoay trên bục =================
function heelSpr() {   // giày cao gót hồng kim tuyến nhìn ngang (tờ 57): gót nhọn bên trái, lòng giày cong xuống mũi bên phải
  return sprite("heel4", 38, 28, (t) => {
    const p = ramp("#ff9fc6"), lin = "#ffe4ef";
    const top = (x) => x < 9 ? 3 : x < 23 ? 3 + (x - 9) : 17 + (x - 23) * 0.12, bot = (x) => x < 9 ? 10 : x < 23 ? 10 + (x - 9) * 0.9 : 22.6 + (x - 23) * 0.15;
    for (let x = 4; x < 38; x++) {
      const a = Math.round(top(x)), b = Math.round(bot(x)), open = x >= 10 && x < 24;
      if (open) { R(t, x, b - 3, 1, 4, p.b); P(t, x, b - 3, lin); }                 // đế mỏng chỗ vòm chân
      else { const vt = x >= 24 ? Math.round(14 + (x - 24) * 0.35) : a; R(t, x, vt, 1, b - vt + 1, p.b); P(t, x, vt, p.l); if (x >= 24) P(t, x, b, p.d); }
    }
    E(t, 34, 22, 4, 3.5, p.b);                                                     // mũi giày tròn
    R(t, 4, 10, 4, 6, p.d); R(t, 5, 16, 2, 11, p.d); R(t, 5, 16, 1, 11, p.b);      // gót nhọn
    for (const [x, y] of [[6, 6], [9, 8], [26, 17], [30, 19], [33, 21], [28, 22], [13, 19], [18, 22], [35, 24]]) P(t, x, y, "#ffffff");
  }, 2);
}
const SWIN = [315, 89, 146, 59];   // ô kính tủ trưng bày Lumi Sparkle (bản vẽ mới ở pho-5-moi.js)
function shotJuno(g, W, t) {
  const cam = camFor(410 + t * 1.5, W), [wx, wy, ww, wh] = SWIN;
  streetAt(g, W, t, cam);
  // tủ kính dọn trống, giữa là bục tròn ngọc trai + chiếc giày kim tuyến xoay (bóp ngang theo cos, lật mặt khi quay qua phía sau)
  R(g, 330 - cam, 98, 112, 42, "#f1e6ff"); for (const y of [100, 106]) R(g, 330 - cam, y, 112, 2, "#e8dcfc");
  const bx = 372 - cam, pd = ramp(PEARL);
  box(g, bx - 20, 128, 40, 16, pd); E(g, bx, 128, 20, 4, pd.l); R(g, bx - 18, 140, 36, 1, pd.d);
  const a = t * 2.2, w = Math.cos(a), hs = heelSpr(), dw = Math.max(3, Math.round(Math.abs(w) * hs.c.width));
  g.save(); g.translate(bx, 0); if (w < 0) g.scale(-1, 1); g.drawImage(hs.c, -Math.round(dw / 2), 128 - hs.c.height + hs.M, dw, hs.c.height); g.restore();
  if (Math.floor(t * 4) % 3 === 0) sparkle(g, bx + 16, 100, "#fff6c8", true);
  if (Math.floor(t * 4 + 2) % 3 === 0) sparkle(g, bx - 18, 114);
  // chị Juno đứng ngoài lau kính: tay giơ lên với khăn, khăn vẽ vòng nhỏ; vệt sạch sáng trên kính chỗ đã lau (vẽ trước người)
  const jx = 474, jn = person("juno" + (t > 3 ? "H" : "W"), t > 3 ? { ...JUNO, expr: "happy" } : { ...JUNO, pose: "wave", expr: "smile" });
  const px = Math.round(jx - cam - PW / 2), py = B + 2 - jn.foot, hx = px + WAVE_HAND[0], hy = py + WAVE_HAND[1];
  const wiped = Math.min(1, t / 2.6);
  g.save(); g.beginPath(); g.rect(wx - cam, wy, ww, wh); g.clip();
  for (let i = 0; i < Math.round(wiped * 7); i++) for (let k = 0; k < 18; k++) P(g, hx - 24 + i * 3 + Math.round(k * 0.5), hy - 4 + k, "#ffffff");
  g.restore();
  stand(g, jn, jx - cam);
  if (t <= 3) {
    const cx = hx + Math.round(Math.cos(t * 9) * 4), cy = hy + Math.round(Math.sin(t * 9) * 3);
    blit(g, sprite("cloth4", 9, 8, (tt) => { const c = ramp("#e6d8ff"); box(tt, 0, 0, 9, 8, c); R(tt, 1, 2, 7, 1, c.l); R(tt, 2, 5, 6, 1, c.d); }, 2), cx - 4, cy - 4);
    if (Math.floor(t * 6) % 2) sparkle(g, cx - 12, cy + 8);
  } else if (t < 3.8) { sparkle(g, hx - 20, hy + 4, "#fff6c8", true); sparkle(g, hx - 6, hy + 18); }
}

// ================= 5 · sảnh Glassway: màn LED chạy chữ, cái máy cao bằng người phủ vải satin =================
const LED = "MAISON PEARL · LANTERN TIDE GALA · COMING SOON · ";
function lobbyBack(W) {   // sảnh trong: tường kính nhìn ra phố kính, cột đá, sàn đá trắng ô vuông
  return sprite("lobby4-" + W, W, CH, (t) => {
    const st = ramp(STONE);
    R(t, 0, 0, W, CH, "#e6e2f2");
    // tường kính sau: toà xa ngoài kia, khung trắng
    R(t, 0, 30, W, 116, "#dce8fa");
    for (const [x, w, top, c] of [[10, 40, 60, "#c6dcf6"], [64, 30, 44, "#d2d6f6"], [W - 120, 50, 50, "#c6dcf6"], [W - 60, 40, 70, "#d2d6f6"]]) {
      const r = ramp(c); R(t, x, top, w, 146 - top, r.l); for (let xx = x + 3; xx < x + w - 2; xx += 7) for (let y = top + 4; y < 146; y += 9) R(t, xx, y, 5, 6, r.b);
    }
    for (let x = 0; x < W; x += 36) R(t, x, 30, 2, 116, "#fdfdff");
    R(t, 0, 88, W, 2, "#fdfdff");
    for (let i = -100; i < W; i += 60) for (let k = 0; k < 110; k++) { const xx = i + Math.round(k * 0.6); if (xx >= 0 && xx < W) P(t, xx, 34 + k, "#eef6fe"); }
    // hai cột đá
    for (const x of [Math.round(W * 0.12), Math.round(W * 0.88) - 14]) { box(t, x, 26, 14, 122, st); R(t, x + 3, 30, 2, 114, st.h); }
    // trần + đèn trần ấm
    R(t, 0, 0, W, 30, "#f4f2fa"); for (let x = 30; x < W; x += 80) { R(t, x, 26, 22, 3, "#ffe08a"); R(t, x + 2, 29, 18, 1, "#fff1b8"); }
    // sàn đá trắng ô vuông, bóng phản chiếu nhạt
    R(t, 0, 146, W, CH - 146, st.l);
    for (let x = 0; x < W; x += 24) R(t, x, 146, 1, CH - 146, st.d);
    for (const y of [160, 178]) R(t, 0, y, W, 1, st.d);
    R(t, 0, 146, W, 2, st.b);
    // hai chậu cây
    for (const x of [Math.round(W * 0.05), Math.round(W * 0.95)]) { ball(t, x, 124, 10, 13, ramp(HEDGE)); box(t, x - 8, 134, 16, 16, ramp(WHITE)); }
  }, 0);
}
function ledPanel(g, W, t) {   // dải LED navy trên cửa sảnh, chữ ngọc trai + vàng chạy sang trái
  const y = 6, h = 18, pn = ramp("#2a3358");
  box(g, 8, y, W - 16, h, pn);
  for (let x = 10; x < W - 10; x += 3) for (let yy = y + 2; yy < y + h - 2; yy += 3) P(g, x, yy, "#34406a");   // lưới bóng LED
  g.save(); g.beginPath(); g.rect(10, y + 2, W - 20, h - 4); g.clip();
  const tw = txtWidth(LED, 2) + 2, off = Math.round((t * 40) % tw);
  for (let k = -1; k < Math.ceil(W / tw) + 1; k++) {
    let x = 12 + k * tw - off;
    for (const ch of LED) {   // MAISON PEARL màu ngọc trai, LANTERN TIDE GALA vàng, COMING SOON ngọc trai
      txt(g, ch, x, y + 4, "#fbf7f0", 2); x += (cw(ch) + 1) * 2;
    }
  }
  // tô lại đoạn LANTERN TIDE GALA màu vàng: vẽ chồng đúng vị trí
  for (let k = -1; k < Math.ceil(W / tw) + 1; k++) {
    const pre = "MAISON PEARL · ", x = 12 + k * tw - off + txtWidth(pre, 2) + 2;
    txt(g, "LANTERN TIDE GALA", x, y + 4, GOLD, 2);
  }
  g.restore();
}
function coveredSpr() {   // máy phủ vải satin ngọc trai, nơ vàng; mép vải xoè, nếp gấp dọc
  return sprite("cover4", 70, 118, (t) => {
    const p = ramp(PEARL), gd = ramp(GOLD);
    for (let y = 0; y < 118; y++) {
      const k = y / 117, hw = Math.round(y < 18 ? 16 + Math.sqrt(y / 18) * 6 : 22 + (k - 0.15) * 14 + (y > 104 ? (y - 104) * 0.6 : 0));
      R(t, 35 - hw, y, hw * 2, 1, p.b);
      if (y > 6) { P(t, 35 - hw + 1, y, p.l); P(t, 35 - hw + 2, y, p.l); R(t, 35 + hw - 4, y, 3, 1, p.d); }
    }
    for (const [x, s] of [[24, 0.7], [35, 1], [47, 0.8]]) for (let y = 24; y < 116; y++) P(t, Math.round(x + (y - 24) * (x < 35 ? -0.08 : x > 35 ? 0.08 : 0) * s), y, p.d);   // nếp gấp
    for (let y = 30; y < 110; y += 2) P(t, 30, y, "#ffffff");
    for (let x = 0; x < 70; x += 6) E(t, x + 3, 116, 3, 2, p.b);   // mép vải gợn
    // nơ vàng ở ngực + dải ruy băng quấn ngang
    R(t, 12, 40, 46, 3, gd.b); R(t, 12, 40, 46, 1, gd.l);
    E(t, 27, 37, 7, 5, gd.b); E(t, 43, 37, 7, 5, gd.b); E(t, 26, 36, 4, 2.5, gd.l); E(t, 42, 36, 4, 2.5, gd.l); box(t, 32, 35, 6, 7, gd);
    R(t, 31, 42, 3, 12, gd.b); R(t, 37, 42, 3, 10, gd.b);
  }, 3);
}
function stanchion(g, x) { const gd = ramp(GOLD); box(g, x - 2, 132, 4, 46, gd); ball(g, x, 130, 4, 4, gd); E(g, x, 178, 7, 2.5, gd.b); }
function shotLobby(g, W, t) {
  const push = step(ease(t / 4.4), 12), ox = Math.round(lerp(10, -10, push));
  blit(g, lobbyBack(W), ox * 0.3, 0);
  ledPanel(g, W, t);
  const cx = Math.round(W / 2) + ox, cv = coveredSpr();
  E(g, cx, 180, 40, 5, "rgba(80,60,110,.18)");
  // ánh đèn lồng hé dưới mép vải: dải điểm đào sáng nhấp nháy theo bậc
  const fl = Math.floor(t * 5) % 3;
  for (let i = -26; i <= 26; i += 2) if ((i / 2 + fl) % 3) P(g, cx + i, 181 + ((i / 2) % 2), LANT);
  R(g, cx - 10, 180, 20, 2, "#ffe0b8");
  blit(g, cv, cx - 35, 180 - 118 + 2);
  // cột vàng + dây nhung tím võng giữa
  const a = cx - 66, b = cx + 66;
  for (const x of [a, b]) stanchion(g, x);
  for (const [x0, x1] of [[a - 60, a], [b, b + 60]]) for (let x = x0; x <= x1; x++) { const k = (x - x0) / (x1 - x0), y = Math.round(138 + Math.sin(k * Math.PI) * 9); R(g, x, y, 1, 3, "#8f62d0"); P(g, x, y, "#b08ae8"); }
  for (let x = a; x <= b; x++) { const k = (x - a) / (b - a), y = Math.round(138 + Math.sin(k * Math.PI) * 14); R(g, x, y, 1, 3, "#8f62d0"); P(g, x, y, "#b08ae8"); }
  for (const x of [a, b]) stanchion(g, x);
  for (let i = 0; i < 3; i++) if (Math.floor(t * 3 + i) % 3 === 0) sparkle(g, cx - 20 + i * 20, 80 + (i % 2) * 30, "#fff6c8", i === 1);
}

// ================= 6 · Shika ở trạm xe buýt: vali bạc, xem đồng hồ, rồi liếc máy quay cười tự tin =================
function suitcaseSpr() {
  return sprite("case4", 20, 44, (t) => {
    const s = ramp("#d8dcea"), d = ramp("#8a8ea8");
    R(t, 6, 0, 8, 2, d.b); R(t, 6, 0, 2, 18, d.b); R(t, 12, 0, 2, 18, d.b);   // tay kéo
    box(t, 0, 16, 20, 26, s); for (const x of [5, 10, 15]) R(t, x, 18, 1, 22, s.d); R(t, 2, 18, 2, 22, s.h);
    ball(t, 4, 43, 1.5, 1.5, d, false); ball(t, 16, 43, 1.5, 1.5, d, false);
  }, 2);
}
function shotShika(g, W, t) {
  const cam = camFor(1430 + t * 1.5, W);
  streetAt(g, W, t, cam);
  const sx = 1438, look = t >= 1.9;
  blit(g, suitcaseSpr(), sx + 18 - cam, B - 44);
  const sk = person("shika" + (look ? "L" : "W"), look ? { ...shikaLook(), expr: "confident" } : { ...shikaLook(), pose: "teacup", expr: { eyes: "half", mouth: "neutral", brows: "normal", extras: [] } });
  const [px, py] = stand(g, sk, sx - cam);
  if (!look) { R(g, px + CUP_HAND[0] - 1, py + CUP_HAND[1] - 3, 4, 3, "#c8c8d8"); P(g, px + CUP_HAND[0], py + CUP_HAND[1] - 2, "#ffffff"); }   // mặt đồng hồ
  if (look && t < 2.8) { sparkle(g, px + 54, py + 26, "#fff6c8", true); }
  if (look) { const k = Math.floor(t * 3) % 2; R(g, px + 58, py + 30 - k, 4, 1, "#ffd86b"); R(g, px + 60, py + 26 - k, 1, 3, "#ffd86b"); }
}

// ================= 7 · Lina giữa phố ngẩng nhìn toà kính, thấy mình phản chiếu, bóng loáng hơi quá tay =================
const GL_TOP = 22, GL_BOT = 162;   // khung kính sảnh trong cảnh cuối
function facade(W) {   // mặt tiền Glassway sát mặt (tờ 56): băng đá chữ GLASSWAY trên cùng, kính ô lớn tới sát vỉa hè, giậu hai bên
  return sprite("fac4-" + W, W, CH, (t) => {
    const x0 = Math.round(W * 0.22), fr = ramp(WHITE), st = ramp(STONE);
    // băng đá + chữ
    box(t, x0, 0, W - x0, GL_TOP, st); R(t, x0, GL_TOP - 2, W - x0, 2, st.d);
    const s = "GLASSWAY", cx = Math.round((x0 + W) / 2); pixText(t, s, cx - (pixWidth(s, 2) >> 1), 6, NAVY, 2);
    // kính sảnh lớn, khung trắng, vệt sáng chéo, đèn trần sảnh ấm thấp thoáng
    R(t, x0, GL_TOP, W - x0, GL_BOT - GL_TOP, "#c4dcf6");
    R(t, x0, GL_TOP, W - x0, 8, "#fff6dc"); for (let x = x0 + 20; x < W; x += 60) R(t, x, GL_TOP + 3, 18, 2, "#ffe08a");
    for (let i = 0; i < W; i += 56) for (let k = 0; k < GL_BOT - GL_TOP - 12; k++) { const xx = x0 + 10 + i + Math.round(k * 0.45); if (xx < W - 2) { P(t, xx, GL_TOP + 10 + k, "#dcecfc"); if (k % 3 === 0) P(t, xx + 1, GL_TOP + 10 + k, "#e8f4fe"); } }
    for (let x = x0; x < W; x += 52) R(t, x, GL_TOP, 3, GL_BOT - GL_TOP, fr.b);
    R(t, x0, GL_TOP + 8, W - x0, 2, fr.b); R(t, x0, GL_BOT - 3, W - x0, 3, fr.d);
    // trái: phố thấp phía xa dưới trời
    box(t, 0, 104, x0 - 4, 58, ramp("#f4f2fa")); R(t, 6, 114, x0 - 16, 34, "#e3f0fc"); box(t, 4, 98, x0 - 8, 8, ramp(NAVY));
    // giậu hai bên (chừa khoảng giữa sau lưng Lina)
    for (let x = 0; x < W; x += 10) if (x < W * 0.3 || x > W * 0.74) ball(t, x + 5, 154 + ((x / 10) % 2), 7, 6, ramp(HEDGE), false);
    const tl = ramp("#e8e6f0"); R(t, 0, GL_BOT, W, CH - GL_BOT, tl.b);
    for (const [y0, off] of [[GL_BOT, 0], [GL_BOT + 14, 14], [GL_BOT + 28, 0]]) for (let x = -off; x < W; x += 28) { R(t, x, y0, 28, 1, tl.h); R(t, x + 27, y0, 1, 14, tl.d); }
    R(t, 0, GL_BOT, W, 2, "rgba(70,70,120,.16)");
  }, 0);
}
function lamp(g, x) { const ir = ramp("#3e4258"); R(g, x - 1, 70, 3, 118, ir.b); box(g, x - 5, 58, 11, 14, ramp("#fff0c0")); R(g, x - 6, 56, 13, 3, ir.b); R(g, x - 4, 184, 9, 4, ir.b); }
// hình phản chiếu: bản Lina nhạt, ngả xanh oải hương, lật ngang (nhìn sang Lina), mờ theo bậc
function reflection(src, a) {
  const c = document.createElement("canvas"); c.width = PW; c.height = PH; const g = c.getContext("2d");
  g.translate(PW, 0); g.scale(-1, 1); g.drawImage(src, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0);
  const im = g.getImageData(0, 0, PW, PH), d = im.data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3]) { d[i] = Math.round(d[i] * 0.55 + 200 * 0.45); d[i + 1] = Math.round(d[i + 1] * 0.55 + 216 * 0.45); d[i + 2] = Math.round(d[i + 2] * 0.5 + 255 * 0.5); d[i + 3] = Math.round(255 * a); }
  g.putImageData(im, 0, 0); return c;
}
const REFL = new Map();
function shotLina(g, W, t, look) {
  dawnSky(g, W, t, 120, 0.1);
  blit(g, facade(W), 0, 0);
  const lx = Math.round(W * 0.46), rx = lx + 40;
  const up = t > 0.8, key = JSON.stringify(look || {}) + up;
  const lp = person("l4" + key, { ...look, expr: up ? { eyes: "up", mouth: t > 0 ? "small" : "neutral", brows: "up", extras: ["blush"] } : "smile" });
  // hình phản chiếu trong kính sảnh (cắt theo khung kính), hiện dần theo 3 bậc
  const fade = step((t - 0.4) / 1.4, 3);
  if (fade > 0) {
    const rk = key + fade; if (!REFL.has(rk)) REFL.set(rk, reflection(lp.c, 0.25 + fade * 0.35));
    g.save(); g.beginPath(); g.rect(Math.round(W * 0.22) + 3, GL_TOP + 10, W, GL_BOT - GL_TOP - 13); g.clip();
    g.drawImage(REFL.get(rk), rx - PW / 2, GL_BOT + 4 - lp.foot);
    // "đánh bóng hơi quá tay": vệt sáng chéo quét qua hình phản chiếu, sao lấp lánh
    if (t > 2.2) { const sw = ((t - 2.2) * 40) % 120 - 30; for (let k = 0; k < 130; k++) R(g, rx - 50 + Math.round(sw) + Math.round(k * 0.45), GL_TOP + 10 + k, 3, 1, "rgba(255,255,255,.75)"); }
    g.restore();
    if (t > 2.4) for (let i = 0; i < 3; i++) if (Math.floor(t * 3 + i) % 3 === 0) sparkle(g, rx - 14 + i * 14, 60 + (i % 2) * 30, "#ffffff", i === 1);
  }
  lamp(g, Math.round(W * 0.2)); lamp(g, W - 22);
  // bóng dài đổ sang phải (nắng thấp bên trái)
  for (let i = 0; i < 26; i++) R(g, lx + i, 191 + Math.floor(i / 9), 2, 1, "rgba(90,70,140,.18)");
  stand(g, lp, lx, 192);
  if (up && t < 1.6) sparkle(g, lx + 18, 60, "#fff6c8", true);
}

// ---------- ghép cảnh ----------
const SHOT_FN = { tower: shotTower, fubuki: shotFubuki, ivy: shotIvy, juno: shotJuno, lobby: shotLobby, shika: shotShika, lina: shotLina };
/** Vẽ một khung hình cảnh mở đầu Chapter 4 vào g (rộng W, cao CH) ở giây t. look = bộ đồ Lina đang mặc. */
export function drawOpening4(g, W, t, look) {
  g.imageSmoothingEnabled = false;
  const tt = Math.min(t, T_STOP), sh = SHOTS.find(([, a, b]) => tt >= a && tt < b) || SHOTS[SHOTS.length - 1];
  g.save(); g.beginPath(); g.rect(0, 0, W, CH); g.clip();
  SHOT_FN[sh[0]](g, W, tt - sh[1], look);
  g.restore();
  // chuyển cảnh: tối xuống rồi sáng lên trong 0,24 giây quanh mỗi chỗ cắt (4 bậc)
  for (let i = 1; i < SHOTS.length; i++) {
    const d = Math.abs(t - SHOTS[i][1]);
    if (d < 0.24) { g.fillStyle = `rgba(42,40,72,${(Math.ceil((1 - d / 0.24) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  }
  if (t < 0.3) { g.fillStyle = `rgba(42,40,72,${(Math.ceil((1 - t / 0.3) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  if (t >= T_FADE) { const a = Math.min(1, Math.floor((t - T_FADE) / (T_TITLE - T_FADE) * 6) / 6); g.fillStyle = `rgba(36,40,78,${a})`; g.fillRect(0, 0, W, CH); }
}
/** Vẽ trước người và phố (gọi lúc chờ chạm) để lúc chiếu khỏi khựng. */
export function warmOpening4(look) {
  street();
  for (let f = 0; f < 4; f++) person("fub" + f, { ...fubukiLook(), pose: "teacup", walk: f, dir: 1, expr: { eyes: "normal", mouth: "open", brows: "up", extras: [] } });
  ivy("W", { pose: "wave", expr: "neutral" });
  const key = JSON.stringify(look || {}) + false; person("l4" + key, { ...look, expr: "smile" });
}
