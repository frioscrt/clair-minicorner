// Cảnh mở đầu Chapter 3 "Barefoot Days" (C3.2, 08/12/2026): bình minh, Boho Beach thức dậy.
// Theo bản Chapter 3 đã chốt (cot-truyen/nhap-chapter-3.md, mục "Cảnh mở đầu") và bốn tờ tham khảo
// tham-khao/chapter-3/45-coral.jpg (Coral) · 46-quay-nuoc-ep.jpg (quầy nước ép) · 47-mo-dau-khung-chinh.jpg (khung cuối, chốt màu trời)
// · 48-mo-dau-6-khoanh-khac.jpg (6 khoảnh khắc).
// 7 cảnh nối nhau: 1 Willow treo dreamcatcher ở chòi, lông vũ đung đưa · 2 Coral vác ván chạy dọc mép sóng
// · 3 quầy nước ép: ván dựng cạnh quầy, Coral lật bảng CLOSED → OPEN, kéo khăn phủ trái cây · 4 Marisol cuộn mành tre cửa sổ Driftwood
// · 5 Kiki xếp dép thành hàng trên bục gỗ trước Sandy Toes · 6 Sienna gảy guitar cạnh đống lửa tàn, ngẩng lên cười
// · 7 dấu chân trần trên cát ướt, máy lia sang thấy Lina chân trần, tay xách giày, đứng nhìn biển.
// Phố là phố Boho Beach trong game (drawBeach ở pho-4.js, tỉ lệ 1:1); cảnh mép sóng và quầy nước ép vẽ riêng ở đây
// (quầy chưa có ngoài phố: việc 5.5 / C3.3 sẽ đặt quầy vào phố theo tờ 46). Người vẽ bằng drawLina như trong game.
// Lời kể và tấm bảng chương là chữ HTML (index.html), file này chỉ vẽ. Cao cố định CH = 200, rộng W theo màn hình (260–460).
// Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật (put), trời tô từng dải, không chuyển màu mượt, không toả mờ.
import { R, P, E, ramp, box, put, ball } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { drawBeach, BBW, HUT_X, FIRE_X, DRIFT_KEEPER, SANDY_KEEPER, thatch } from "./pho-4.js";
import { B } from "./phong.js";
import { npcById, npcLook } from "./npc.js";
import { ZONE_RIVALS } from "./thi.js";
import { drawLina, W as PW, H as PH } from "../lina-hd.js";

export const CH = 200;
// các cảnh (giây)
const SHOTS = [
  ["willow", 0, 4.6], ["run", 4.6, 8.6], ["open", 8.6, 12.8], ["drift", 12.8, 16.8],
  ["kiki", 16.8, 20.8], ["sienna", 20.8, 25.2], ["lina", 25.2, 99],
];
// 4 dòng kể [bắt đầu, dài]: 1 Willow · 2 Coral chạy + mở quầy · 3 Marisol + Kiki · 4 Lina nhìn biển
export const LINES = [[0.8, 3.6], [5, 7.4], [13.2, 7.2], [26.4, 4.2]];
export const T_STOP = 30.6, T_FADE = 31, T_TITLE = 32.2;   // khung đứng yên · bắt đầu mờ · hiện tấm bảng
/** Dòng kể thứ mấy đang hiện ở giây t (-1 nếu không có). */
export function lineAt(t) { for (let i = 0; i < LINES.length; i++) if (t >= LINES[i][0] && t < LINES[i][0] + LINES[i][1]) return i; return -1; }

const SAND = "#f3dcb0", WET = "#d9b98a", STRAW = "#e8c07a", DRIFT = "#b89470", CORAL = "#ff8f7a", MINT = "#9fe0c0", TEAL = "#4fb7c3", CREAM = "#fff6ea", PLUM = "#5a3a4a", ROPE = "#c9a46a";
const ease = (k) => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k);
const step = (k, n) => Math.floor(Math.max(0, Math.min(1, k)) * n) / n;   // chuyển động theo bậc cho ra chất điểm ảnh
const lerp = (a, b, k) => a + (b - a) * k;
const clamp01 = (k) => Math.max(0, Math.min(1, k));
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
function person(key, look, extra) {
  if (PEOPLE.has(key)) return PEOPLE.get(key);
  const buf = drawLina(look), c = document.createElement("canvas"); c.width = PW; c.height = PH;
  const img = new ImageData(PW, PH); img.data.set(buf); const g = c.getContext("2d"); g.putImageData(img, 0, 0);
  if (extra) extra(g, buf);
  let foot = PH - 1; for (; foot > 0; foot--) { let any = false; for (let x = 0; x < PW; x++) if (buf[(foot * PW + x) * 4 + 3]) { any = true; break; } if (any) break; }
  const o = { c, foot }; PEOPLE.set(key, o); return o;
}
// đứng trên mặt đất gy: bóng mờ dưới chân rồi tới người; trả về toạ độ góc trên trái khung
function stand(g, p, sx, gy = B + 2, shadow = true) {
  if (shadow) E(g, sx, gy, 15, 3, "rgba(60,30,20,.22)");
  const x = Math.round(sx - PW / 2), y = gy - p.foot; g.drawImage(p.c, x, y); return [x, y];
}
// bàn tay giơ lên của dáng "wave" (tay bên trái màn hình) · hai tay trước bụng của dáng "heel" (bên trái, đối xứng bên phải)
const WAVE_HAND = [17, 34], HEEL_HAND = [33, 62];

const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
// Coral (tờ 45): da rám nắng, mắt nâu hổ phách, tóc nâu đen búi cao, cột tóc san hô, áo thun san hô, quần short jean, dép san hô,
// vòng cổ vỏ puka trắng; tạp dề xanh bạc hà in lát chanh vẽ chồng lên (tủ đồ chưa có tạp dề). C3.3 sẽ chuyển sang npc.js.
export const CORAL_LOOK = { ...BLANK, skin: "#d9a070", eye: "#7a4a28", hair: { id: "bunHigh", color: "#4a3022" }, tie: { id: "scrunchie", colors: [CORAL] },
  top: { id: "tee", colors: [CORAL, "#ffffff"] }, bottom: { id: "denimShorts" }, shoes: { id: "slides", colors: [CORAL] }, necklace: { id: "pearl" } };
function apron(g, buf) {   // tạp dề chỉ phủ chỗ đã có người (thân áo, quần), từ eo tới giữa đùi
  const m = ramp(MINT), at = (x, y) => buf[(y * PW + x) * 4 + 3] > 0;
  for (let y = 74; y < 93; y++) for (let x = 25; x < 47; x++) {
    if (!at(x, y)) continue;
    const edge = !at(x - 1, y) || !at(x + 1, y) || y === 92;
    const c = edge ? m.o : x < 28 ? m.l : x > 43 ? m.d : m.b; P(g, x, y, c);
  }
  R(g, 31, 82, 10, 1, m.d); R(g, 31, 82, 1, 7, m.d); R(g, 40, 82, 1, 7, m.d); R(g, 31, 89, 10, 1, m.d);   // túi trước
  E(g, 39, 87, 2.5, 2.5, "#ffd86b"); P(g, 39, 87, "#fff6c8"); P(g, 38, 86, "#e8b83a");                  // lát chanh
  R(g, 27, 74, 18, 1, m.dd);                                                                                 // dây buộc eo
}
const coral = (key, extra) => person("coral" + key, { ...CORAL_LOOK, ...extra }, apron);
const willowLook = () => ({ ...npcLook(npcById("willow"), 1) });
const siennaLook = () => ({ ...ZONE_RIVALS.find((r) => r.id === "sienna").look, glasses: null });   // tờ 48: kính đẩy lên đầu, vẽ thấy mắt

// ---------- trời bình minh: dải tím nhạt xuống hồng, đào, vàng; mặt trời nhô nửa trên mặt biển bên phải ----------
const SKY = ["#c9c6f0", "#d4c6ee", "#e2c6e8", "#efc6de", "#f6c8d4", "#fbd0c4", "#ffd8b0", "#ffe4a8"];
function dawnSky(g, W, t, cam = 0, hz = 118, seaTo = 160) {
  const bh = hz / SKY.length;
  SKY.forEach((c, i) => R(g, 0, Math.round(i * bh), W, Math.ceil(bh) + 1, c));
  for (let i = 1; i < SKY.length; i++) {   // mép dải: hàng chấm so le
    const y = Math.round(i * bh);
    for (let x = (i % 2); x < W; x += 2) P(g, x, y - 1, SKY[i]);
    for (let x = (i % 2) + 1; x < W; x += 4) P(g, x, y - 2, SKY[i]);
  }
  const sx = Math.round(W * 0.84), sr = ramp("#ffe7a0");
  E(g, sx, hz, 17, 17, "#fff0c0"); E(g, sx, hz, 15, 15, sr.b); E(g, sx - 3, hz - 3, 10, 10, sr.l); R(g, sx - 8, hz - 10, 3, 2, "#fffbe8");
  for (const [x0, y, n] of [[30, 18, 0], [200, 40, 1], [350, 12, 2], [540, 30, 1]]) {
    const span = W + 120, x = ((x0 - cam * 0.08 - t * 2.5) % span + span) % span - 60;
    blit(g, cloudSpr(n), x, Math.round(y * hz / 118));
  }
  // biển: dải xanh ngọc đậm dần xuống dưới, vệt nắng vàng dưới mặt trời, gợn trắng lấp lánh
  const bands = ["#8fd0dc", "#6fc0d0", "#5ab2c6", "#4aa4bc"], sh = (seaTo - hz) / bands.length;
  bands.forEach((c, i) => R(g, 0, Math.round(hz + i * sh), W, Math.ceil(sh) + 1, c));
  R(g, 0, hz, W, 1, "#e6f6f8");
  const n = Math.round(W / 10);
  for (let i = 0; i < n; i++) {
    const x = Math.round(((i * 53 - cam * 0.3) % (W + 20) + W + 20) % (W + 20)) - 10, y = hz + 3 + Math.floor(hash(i) * (seaTo - hz - 6));
    R(g, x, y, 3 + (i % 3), 1, "#b8e4ec"); if (Math.floor(t * 2 + hash(i + 7) * 4) % 3 === 0) P(g, x + 1, y - 1, "#ffffff");
  }
  for (let j = 0; j * 4 < seaTo - hz - 2; j++) { const w = Math.max(2, 22 - j * 2 - (Math.floor(t * 3 + j) % 2) * 2); R(g, sx - (w >> 1) + ((j + Math.floor(t * 2)) % 3 - 1), hz + 2 + j * 4, w, 1, "#ffe9a8"); }
}
function cloudSpr(n) {
  return sprite("cl3-" + n, 48, 18, (t) => {
    const r = ramp(n === 1 ? "#ffd6e4" : "#ffe6ea");
    const puffs = [[12, 11, 9, 6], [24, 8, 11, 8], [36, 11, 9, 6], [n === 2 ? 30 : 18, 6, 7, 5]];
    for (const [x, y, rx, ry] of puffs) E(t, x, y + 1, rx, ry, r.d);
    for (const [x, y, rx, ry] of puffs) E(t, x, y, rx, ry, r.b);
    for (const [x, y, rx, ry] of puffs) E(t, x - 2, y - 2, rx * 0.6, ry * 0.5, r.l);
  });
}
function sparkle(g, x, y, c = "#fff6c8", big = false) {
  P(g, x, y, "#ffffff"); P(g, x - 1, y, c); P(g, x + 1, y, c); P(g, x, y - 1, c); P(g, x, y + 1, c);
  if (big) { P(g, x - 2, y, c); P(g, x + 2, y, c); P(g, x, y - 2, c); P(g, x, y + 2, c); }
}
function notes(g, x, y, t, n = 3) {
  for (let i = 0; i < n; i++) {
    const a = ((t * 0.45 + i / n) % 1), px = Math.round(x + a * 22 + Math.sin((a + i) * 6) * 3), py = Math.round(y - a * 30);
    if (a > 0.92) continue;
    blit(g, noteSpr(i % 2), px, py);
  }
}
function noteSpr(kind) {
  return sprite("n3-" + kind, 7, 9, (t) => {
    const c = kind ? "#e0708f" : "#c0607e";
    if (kind) { R(t, 1, 6, 3, 3, c); R(t, 3, 1, 1, 6, c); R(t, 3, 1, 3, 1, c); R(t, 5, 1, 1, 2, c); }
    else { R(t, 0, 6, 3, 3, c); R(t, 2, 0, 1, 7, c); R(t, 4, 4, 3, 3, c); R(t, 6, 0, 1, 5, c); R(t, 2, 0, 5, 1, c); }
  }, 2);
}
function gull(g, x, y, t) {   // hải âu xa: hai cánh vỗ
  const up = Math.floor(t * 4) % 2, c = "#fffaf2", o = "#8a8aa8";
  R(g, x - 1, y, 3, 1, o); P(g, x, y, c);
  if (up) { P(g, x - 2, y - 1, o); P(g, x - 3, y - 2, o); P(g, x + 2, y - 1, o); P(g, x + 3, y - 2, o); }
  else { R(g, x - 4, y - 1, 3, 1, o); R(g, x + 2, y - 1, 3, 1, o); }
}

// ---------- phố Boho Beach (1:1 như trong game) ----------
let STREET = null;
const street = () => STREET || (STREET = drawBeach("spring"));
function streetAt(g, W, t, cam) { dawnSky(g, W, t, cam); g.drawImage(street(), -Math.round(cam), 0); }
const camFor = (cx, W) => Math.round(Math.max(0, Math.min(BBW - W, cx - W / 2)));

// ---------- bảng gỗ treo OPEN / CLOSED (tờ 46) ----------
function signSpr(text) {
  return sprite("s3-" + text, 44, 15, (t) => {
    const wd = ramp("#c98d5e"); box(t, 0, 0, 44, 15, wd); R(t, 1, 1, 42, 1, wd.h);
    pixText(t, text, 22 - (pixWidth(text) >> 1), 5, text === "OPEN" ? "#3f6a45" : "#8a3a4a");
  }, 2);
}
// lật bảng quanh trục dọc trong khoảng [t0, t0 + 0,5]; dây treo từ (sx, sy - 7)
function flipSign(g, sx, sy, t, t0, from = "CLOSED", to = "OPEN") {
  const k = clamp01((t - t0) / 0.5), q = step(k, 6), wid = Math.abs(Math.cos(q * Math.PI)), s = signSpr(q < 0.5 ? from : to);
  R(g, sx - 8, sy - 7, 1, 7, PLUM); R(g, sx + 7, sy - 7, 1, 7, PLUM); R(g, sx - 8, sy - 7, 16, 1, PLUM); R(g, sx - 1, sy - 9, 2, 2, "#d9a441");
  const dw = Math.max(2, Math.round((44 + 2 * s.M) * wid));
  g.drawImage(s.c, Math.round(sx - dw / 2), sy - s.M, dw, 15 + 2 * s.M);
  return k;
}

// ================= 1 · Willow treo dreamcatcher ở chòi, lông vũ đung đưa trong gió biển =================
function dcSpr(col) {
  return sprite("dc-" + col, 18, 18, (t) => {
    const c = ramp(col), wd = ramp(DRIFT);
    for (let a = 0; a < 6.28; a += 0.12) P(t, Math.round(9 + Math.cos(a) * 7), Math.round(9 + Math.sin(a) * 7), wd.d);
    for (let a = 0; a < 6.28; a += 0.12) P(t, Math.round(9 + Math.cos(a) * 6), Math.round(9 + Math.sin(a) * 6), wd.l);
    for (let a = 0; a < 6.28; a += 1.05) for (let i = 1; i < 6; i += 1) P(t, Math.round(9 + Math.cos(a + i * 0.25) * i), Math.round(9 + Math.sin(a + i * 0.25) * i), "#efe2c8");
    ball(t, 9, 9, 1.5, 1.5, c, false);
  }, 2);
}
// lông vũ: ba sợi dây treo dưới vòng, lắc theo góc sw (−1..1)
function feathers(g, cx, cy, sw, col) {
  const c = ramp(col);
  for (const dx of [-5, 0, 5]) {
    const len = 6 + (dx === 0 ? 4 : 0);
    for (let i = 0; i < len; i++) P(g, Math.round(cx + dx + sw * i * 0.35), cy + i, ROPE);
    const fx = Math.round(cx + dx + sw * len * 0.45), fy = cy + len + 1;
    E(g, fx, fy + 3, 2, 4.5, c.o); E(g, fx, fy + 3, 1.5, 4, c.b); R(g, fx, fy, 1, 7, c.l);
    ball(g, fx, fy - 1, 1, 1, ramp("#fff6ea"), false);
  }
}
function shotWillow(g, W, t) {
  const cam = camFor(HUT_X - 10 + t * 2, W);
  streetAt(g, W, t, cam);
  // gió biển: vài vệt gió trắng lướt ngang
  for (let i = 0; i < 3; i++) { const a = (t * 0.7 + i * 0.33) % 1, x = Math.round(lerp(W + 10, -30, a)), y = 70 + i * 22; R(g, x, y, 12, 1, "#ffffff"); R(g, x + 14, y, 4, 1, "#ffffff"); }
  const hang = 1.7, hung = t >= hang;
  const wl = person("willow" + (hung ? "D" : "W") + (t > 2.6 ? "L" : ""), hung ? { ...willowLook(), expr: t > 2.6 ? "laugh" : "smile" } : { ...willowLook(), pose: "wave", expr: "smile" });
  const wx = HUT_X + 6, [px, py] = stand(g, wl, wx - cam, B + 2);
  // dreamcatcher mới: nâng lên theo tay tới móc dưới mái rồi treo, đung đưa nhỏ dần
  const hook = [wx - 36 + WAVE_HAND[0] - 2, 80];
  const lift = step(ease(t / hang), 6);
  const dx = hook[0] - cam, dy = Math.round(lerp(py + WAVE_HAND[1] + 6, hook[1], lift));
  const sw = hung ? Math.sin((t - hang) * 4) * Math.max(0.15, 1 - (t - hang) * 0.35) : Math.sin(t * 6) * 0.3;
  R(g, dx, hung ? hook[1] - 8 : dy - 8, 1, hung ? 8 : 2, ROPE);
  if (hung) { R(g, dx - 2, hook[1] - 9, 5, 2, ramp(DRIFT).d); }
  const ox = Math.round(sw * 2);
  blit(g, dcSpr("#ff9fb8"), dx - 9 + ox, dy - 1);
  feathers(g, dx + ox, dy + 16, sw, "#ffc2d1");
  if (!hung) { const hx = px + WAVE_HAND[0], hy = py + WAVE_HAND[1]; ball(g, hx, hy, 2.5, 2.5, ramp(willowLook().skin), false); }
  if (hung && t < hang + 0.8) { sparkle(g, dx - 12, dy + 4, "#fff6c8", true); sparkle(g, dx + 12, dy + 16); }
  if (hung) for (let i = 0; i < 2; i++) { const a = Math.floor(t * 4 + i) % 2; R(g, dx + 12 + a, dy + 22 + i * 5, 3, 1, "#ffffff"); }   // vệt gió cạnh lông vũ
}

// ================= 2 · Coral vác ván lướt sóng chạy dọc mép sóng =================
// cảnh mép sóng (dùng chung cho cảnh 7): trời, biển tới y = 150, bọt sóng ra vào, cát ướt, cát khô ở mép dưới
const SHORE = 150;
function waveEdge(t, x) { return SHORE + 6 + Math.round((Math.sin(t * 2.1 + x * 0.018) * 0.5 + 0.5) * 10 + Math.sin(x * 0.07 + t) * 2); }
function shore(g, W, t, cam, gull0 = 0) {
  dawnSky(g, W, t, cam, 96, SHORE);
  const wt = ramp(WET), sd = ramp(SAND);
  R(g, 0, SHORE, W, CH - SHORE, wt.b);
  // cát khô phía trước (mép lượn), cát ướt bóng phản chiếu trời hồng
  for (let x = 0; x < W; x++) { const wx = x + cam, y = 188 + Math.round(Math.sin(wx * 0.03) * 3 + Math.sin(wx * 0.11) * 1); R(g, x, y, 1, CH - y, sd.b); P(g, x, y, sd.l); }
  for (let i = 0; i < 26; i++) { const x = Math.round(((i * 71 - cam) % (W + 40) + W + 40) % (W + 40)) - 20, y = SHORE + 22 + Math.floor(hash(i + 3) * 12); R(g, x, y, 8 + (i % 4) * 3, 1, i % 3 ? "#ecc8b8" : wt.l); }
  // vệt nắng vàng kéo xuống cát ướt
  const sx = Math.round(W * 0.84); for (let j = 0; j < 6; j++) R(g, sx - 6 + ((j + Math.floor(t * 2)) % 3), SHORE + 20 + j * 3, 10 - j, 1, "#ffe9a8");
  // sóng ra vào: lớp nước mỏng xanh nhạt + viền bọt trắng
  for (let x = 0; x < W; x++) {
    const wx = x + cam, y = waveEdge(t, wx);
    R(g, x, SHORE, 1, y - SHORE, (Math.floor(wx / 3) + Math.floor(t * 2)) % 7 === 0 ? "#a8dce6" : "#8fd0dc");
    R(g, x, y - 2, 1, 2, "#f4fbff"); if ((wx + Math.floor(t * 6)) % 5 === 0) P(g, x, y, "#f4fbff");
    if ((wx * 7) % 11 === 0) P(g, x, y - 4, "#ffffff");
  }
  for (let i = 0; i < 2; i++) { const x = Math.round(((gull0 + i * 90 + t * 14) % (W + 40)) - 20); gull(g, x, 30 + i * 12, t + i * 0.3); }
}
function boardSpr(vert) {   // ván lướt sóng kem, sọc san hô giữa, logo sóng xanh ngọc (tờ 45)
  const w = vert ? 16 : 70, h = vert ? 70 : 16;
  return sprite("board" + (vert ? "V" : "H"), w, h, (t) => {
    const cr = ramp("#fff0d8"), co = ramp(CORAL), tq = ramp(TEAL);
    if (vert) {
      for (let y = 0; y < 70; y++) { const k = y / 69, hw = Math.round(7.5 * Math.sqrt(Math.max(0, 1 - Math.pow(2 * k - 1, 2)))); R(t, 8 - hw, y, hw * 2, 1, cr.b); if (hw > 2) P(t, 8 - hw, y, cr.l); }
      R(t, 6, 3, 4, 64, co.b); R(t, 6, 3, 1, 64, co.l); for (const y of [28, 31]) { R(t, 3, y, 10, 2, tq.b); } P(t, 4, 27, tq.l);
    } else {
      for (let x = 0; x < 70; x++) { const k = x / 69, hh = Math.round(7.5 * Math.sqrt(Math.max(0, 1 - Math.pow(2 * k - 1, 2)))); R(t, x, 8 - hh, 1, hh * 2, cr.b); if (hh > 2) P(t, x, 8 - hh, cr.l); }
      R(t, 3, 6, 64, 4, co.b); R(t, 3, 6, 64, 1, co.l); for (const x of [44, 47]) R(t, x, 3, 2, 10, tq.b);
    }
  }, 2);
}
function shotRun(g, W, t) {
  const cam = Math.round(t * 70);
  shore(g, W, t, cam);
  const f = Math.floor(t * 9) % 4, bob = f % 2 ? 0 : -2, cx = Math.round(W * 0.42);
  // bọt nước bắn sau chân
  for (let i = 0; i < 6; i++) { const a = (t * 3 + i / 6) % 1; R(g, cx - 14 - Math.round(a * 26), 184 - Math.round(Math.sin(a * Math.PI) * 9) - (i % 3), 2, 2, a < 0.5 ? "#ffffff" : "#d8f0f4"); }
  const c = coral("run" + f, { walk: f, run: true, dir: 1 }), [px, py] = stand(g, c, cx, 188 + bob);
  blit(g, boardSpr(false), px + 2, py + 66);          // ván kẹp dưới tay, ngang hông
  R(g, px + 22, py + 69, 4, 3, ramp(CORAL_LOOK.skin).b);   // bàn tay ôm mép ván
  for (let i = 0; i < 3; i++) R(g, px - 6 - i * 3, py + 40 + i * 14, 4, 1, "#ffffff");   // vệt tốc độ
}

// ================= 3 · quầy nước ép: Coral lật bảng CLOSED → OPEN, kéo khăn phủ trái cây =================
function barSign() {
  const text = "CORAL'S JUICE BAR", tw = pixWidth(text, 2), w = tw + 34;
  return sprite("barSign", w, 22, (t) => {
    const cr = ramp("#fff3e6"), co = ramp("#c98d5e");
    box(t, 0, 0, w, 22, co); box(t, 2, 2, w - 4, 18, cr);
    pixText(t, text, 8, 6, "#8a4a3a", 2);
    ball(t, w - 13, 11, 6, 6, ramp("#ffb84d")); for (let a = 0; a < 6.28; a += 1.05) R(t, Math.round(w - 13 + Math.cos(a) * 3), Math.round(11 + Math.sin(a) * 3), 1, 1, "#fff0c0");   // lát cam
    ball(t, 3, 4, 3.5, 3, ramp("#ff9fb8"), false); P(t, 3, 4, "#ffe48a");   // hoa dâm bụt
  }, 2);
}
function barBack(t) {   // kệ gỗ trôi dạt sau quầy: hũ trái cây, ly, chén dừa
  const dw = ramp(DRIFT);
  box(t, 0, 20, 120, 4, dw); box(t, 0, 46, 120, 4, dw);
  for (const [x, c] of [[8, "#ffb84d"], [26, "#ff7a8a"], [44, "#9fd06a"]]) { const r = ramp("#e6f4f8"); box(t, x, 4, 14, 16, r); R(t, x + 2, 9, 10, 10, c); R(t, x + 1, 2, 12, 3, ramp(c).d); P(t, x + 3, 7, "#ffffff"); }
  for (let i = 0; i < 3; i++) box(t, 70 + i * 10, 34 - (i === 1 ? 4 : 0), 8, 12 + (i === 1 ? 4 : 0), ramp("#fff6ea"));
  for (let i = 0; i < 2; i++) ball(t, 104 + i * 8, 14 - i * 3, 6, 4, ramp("#8a6a4a"));
  ball(t, 100, 40, 5, 6, ramp("#6aa860"), false); box(t, 96, 42, 9, 4, ramp("#c9734a"));
}
function counterFront(t, w) {   // mặt quầy mây đan + tua macramé kem ở giữa
  const rt = ramp("#d9b06a"), dw = ramp("#a8805a");
  box(t, 0, 0, w, 6, dw);
  R(t, 0, 6, w, 58, rt.b);
  for (let y = 6; y < 64; y += 4) for (let x = (y / 4) % 2 ? 0 : 2; x < w; x += 4) { R(t, x, y, 2, 2, rt.l); P(t, x + 2, y + 2, rt.d); }
  for (let x = 0; x < w; x += 30) R(t, x, 6, 2, 58, dw.b);
  const cr = ramp("#fff6ea"), mx = (w >> 1) - 22;
  R(t, mx, 6, 44, 4, cr.b);
  for (let i = 0; i < 22; i++) { const l = 10 + Math.round(Math.sin(i / 21 * Math.PI) * 10); for (let y = 10; y < 10 + l; y += 2) P(t, mx + i * 2, y + (i % 2), y % 4 ? cr.b : cr.d); }
}
function fruit(t) {   // trên mặt quầy: bình cam có vòi, dừa, chậu xoài + nửa quả dưa hấu, dứa, máy xay
  const gl = ramp("#e6f4f8"), or = ramp("#ffb84d");
  box(t, 0, 6, 18, 24, gl); R(t, 2, 12, 14, 16, or.b); R(t, 2, 12, 14, 2, or.l); R(t, 1, 3, 16, 4, ramp("#c98d5e").b); R(t, 7, 26, 4, 4, "#d9a441");
  for (let i = 0; i < 2; i++) { ball(t, 26 + i * 11, 24, 5, 5, ramp(i ? "#8a6a4a" : "#8fcf6a")); R(t, 26 + i * 11, 12, 1, 9, "#ff8fab"); }
  E(t, 64, 26, 14, 5, ramp("#c99a6e").b);
  for (const [x, y] of [[56, 20], [64, 18], [70, 21]]) ball(t, x, y, 4.5, 3.5, ramp("#ffb84d"));
  E(t, 78, 22, 7, 6, ramp("#5f9a52").b); E(t, 78, 22, 5.5, 4.5, "#ff7a8a"); for (const x of [76, 79]) P(t, x, 22, PLUM);
  ball(t, 94, 20, 5, 8, ramp("#ffd86b")); for (let i = 0; i < 4; i++) R(t, 91 + i * 2, 6 + (i % 2), 1, 6, "#5f9a52");
  box(t, 106, 22, 12, 8, ramp(MINT)); box(t, 107, 6, 10, 16, gl); R(t, 109, 10, 6, 6, "#ffd0a8");
}
function shotOpen(g, W, t) {
  const cx = Math.round(W / 2 - 8 + t * 1.2);
  dawnSky(g, W, t, 0, 104, 150);
  const sd = ramp(SAND); R(g, 0, 150, W, CH - 150, sd.b); for (let x = 0; x < W; x += 13) R(g, x, 160 + (x * 7) % 30, 6, 1, sd.d);
  // bốn cột gỗ trôi dạt, kệ sau quầy, mái lá, bảng tên, dây vỏ sò
  const dw = ramp(DRIFT), x0 = cx - 118, x1 = cx + 118;
  for (const x of [x0, x1 - 8]) box(g, x, 28, 8, 152, dw);
  blit(g, sprite("barBack", 120, 50, barBack), cx - 104, 64);
  thatch(g, x0 - 16, x1 + 16, 0, 30, false);
  const bs = barSign(); blit(g, bs, cx - (bs.c.width - 2 * bs.M) / 2, 22);
  for (let x = x0 + 10; x < x1 - 6; x += 14) { const y = 50 + Math.round(Math.sin((x - x0) / (x1 - x0) * Math.PI) * 4); R(g, x, 46, 1, y - 46, ROPE); const s = ramp(x % 28 ? "#ffd2c4" : "#ffe48a"); ball(g, x, y + 2, 3, 2.5, s, false); P(g, x - 1, y + 3, s.d); }
  // Coral sau quầy (quầy che từ thắt lưng trở xuống)
  const flip = 1.5, done = t >= flip + 0.5;
  const c = coral(done ? (t > 2.4 ? "openL" : "openS") : "openW", done ? { expr: t > 2.4 ? "laugh" : "happy" } : { pose: "wave", expr: "smile" });
  const kx = cx - 20, [px, py] = stand(g, c, kx, 190, false);
  // bảng treo ở góc mái, ngay chỗ tay Coral
  const sx = px + WAVE_HAND[0] - 18, sy = 62;
  R(g, sx - 9, 40, 1, sy - 47, ROPE); R(g, sx + 8, 40, 1, sy - 47, ROPE);
  flipSign(g, sx, sy, t, flip);
  if (!done) ball(g, px + WAVE_HAND[0], py + WAVE_HAND[1], 2.5, 2.5, ramp(CORAL_LOOK.skin), false);
  if (done && t < flip + 1.2) { sparkle(g, sx - 28, sy + 2, "#fff6c8", true); sparkle(g, sx + 27, sy + 12); }
  // mặt quầy + trái cây, khăn phủ kéo dần sang phải từ 2,4 giây
  const cw = 220; g.save(); g.translate(cx - cw / 2, 126); put(g, cw, 64, (tt) => counterFront(tt, cw), { M: 4 }); g.restore();
  blit(g, sprite("fruit", 120, 30, fruit), cx - 60, 96);
  const pull = step(ease((t - 2.4) / 0.9), 6);
  if (pull < 1) {
    const cr = ramp("#fff3ea"), cl0 = cx - 18 + Math.round(pull * 110), cl1 = cx + 58 + Math.round(pull * 40);
    for (let x = cl0; x < cl1; x++) { const h = 22 - Math.round(Math.abs(x - (cl0 + cl1) / 2) / ((cl1 - cl0) / 2) * 6) - Math.round(pull * 10); R(g, x, 126 - h, 1, h + 4, (x >> 2) % 3 ? cr.b : cr.l); P(g, x, 126 - h, cr.o); }
    for (let x = cl0; x < cl1; x += 8) R(g, x, 128, 4, 1, "#ff9fb8");
  }
  if (pull >= 1 && t < 4) for (let i = 0; i < 3; i++) sparkle(g, cx - 6 + i * 22, 98 + (i % 2) * 6, "#fff6c8", i === 1);
  // ván dựng nghiêng vào cột phải, hai ghế đẩu trước quầy
  blit(g, boardSpr(true), x1 + 2, 112);
  for (const sx2 of [cx - 60, cx + 40]) { const wd = ramp("#a8805a"); box(g, sx2 - 12, 168, 24, 5, ramp(STRAW)); R(g, sx2 - 10, 173, 3, 22, wd.b); R(g, sx2 + 7, 173, 3, 22, wd.b); R(g, sx2 - 10, 186, 20, 2, wd.d); }
}

// ================= 4 · Marisol cuộn mành tre cửa sổ Driftwood =================
const WIN = [348, 98, 184, 46];   // ô cửa sổ Driftwood (như ô sáng ban đêm ở pho-4.js)
function blind(g, cam, k) {   // k: 0 thả kín · 1 cuộn hết; mành tre ngang, ống cuộn ở mép dưới
  const st = ramp(STRAW), [x, y, w, h] = WIN, hh = Math.round(h * (1 - k));
  for (let yy = 0; yy < hh; yy += 3) { R(g, x - cam, y + yy, w, 2, (yy / 3) % 4 === 1 ? st.l : st.b); R(g, x - cam, y + yy + 2, w, 1, st.d); }
  for (const dx of [30, w - 30]) R(g, x - cam + dx, y, 1, hh, "#8a6a4a");
  R(g, x - cam - 2, y + hh - 2, w + 4, 6, st.o); R(g, x - cam - 1, y + hh - 1, w + 2, 4, st.b); R(g, x - cam - 1, y + hh - 1, w + 2, 1, st.l);
  return y + hh;
}
function shotDrift(g, W, t) {
  const cam = camFor(440 + t * 1.5, W);
  streetAt(g, W, t, cam);
  const k = step(ease((t - 0.6) / 1.8), 9), roll = blind(g, cam, k);
  const up = k < 1, mx = 368;
  const m = person("mari" + (up ? "W" : "P"), up ? { ...DRIFT_KEEPER, pose: "wave", expr: "smile" } : { ...DRIFT_KEEPER, expr: "pleased" });
  const [px, py] = stand(g, m, mx - cam);
  const hx = px + WAVE_HAND[0], hy = py + WAVE_HAND[1];
  if (up) { for (let y = roll + 4; y < hy; y++) P(g, WIN[0] + 14 - cam + Math.round((hx - (WIN[0] + 14 - cam)) * (y - roll) / Math.max(1, hy - roll)), y, ROPE); }   // dây kéo mành
  if (!up && t < 3.4) for (let i = 0; i < 5; i++) sparkle(g, 400 + i * 16 - cam, 104 + (i % 2) * 14, "#fff6c8", i % 2 === 0);
}

// ================= 5 · Kiki xếp dép thành hàng trên bục gỗ trước Sandy Toes =================
const PAIRS = [CORAL, "#ffd86b", TEAL, "#8fae7a", "#c9b6ff", "#ff9fb8"];
function sandalSpr(col) {   // một đôi dép kẹp nhìn ngang, chiếc sau lệch lên
  return sprite("sd-" + col, 20, 9, (t) => {
    const c = ramp(col);
    for (const [ox, oy] of [[3, 0], [0, 2]]) { R(t, ox, oy + 5, 16, 2, c.b); R(t, ox, oy + 5, 16, 1, c.l); R(t, ox + 1, oy + 7, 15, 1, c.d); R(t, ox + 5, oy + 2, 2, 3, "#fffaf2"); R(t, ox + 5, oy + 2, 6, 1, "#fffaf2"); }
  }, 2);
}
function shotKiki(g, W, t) {
  const cam = camFor(900 + t * 1.5, W);
  streetAt(g, W, t, cam);
  const kx = 822, every = 0.55, n = Math.min(PAIRS.length, Math.floor(t / every));
  const k = person("kiki" + (n >= PAIRS.length ? "H" : "S"), { ...SANDY_KEEPER, pose: "teacup", expr: n >= PAIRS.length ? "happy" : "smile" });
  const [px, py] = stand(g, k, kx - cam);
  // bục gỗ thấp trước mặt Kiki, dép xếp từ trái sang phải
  const bx = kx - 62, bw = 124, wd = ramp("#c99a6e");
  box(g, bx - cam, B - 12, bw, 8, wd); R(g, bx - cam + 4, B - 4, 4, 6, wd.d); R(g, bx - cam + bw - 8, B - 4, 4, 6, wd.d);
  for (let i = 0; i < n; i++) blit(g, sandalSpr(PAIRS[i]), bx - cam + 4 + i * 20, B - 21);
  if (n < PAIRS.length) blit(g, sandalSpr(PAIRS[n]), px + HEEL_HAND[0] - 8, py + HEEL_HAND[1] - 4 - (Math.floor(t * 4) % 2));   // đôi đang cầm
  const last = (t - n * every); if (n > 0 && n <= PAIRS.length && last < 0.25) sparkle(g, bx - cam + 14 + (n - 1) * 20, B - 24, "#fff6c8", true);
}

// ================= 6 · Sienna gảy guitar cạnh đống lửa tàn, ngẩng lên cười =================
function guitarSpr() {   // đàn guitar thùng gỗ, cầm chéo
  return sprite("guitar", 56, 22, (t) => {
    const wd = ramp("#d9a060"), dk = ramp("#8a5a3a");
    ball(t, 10, 13, 9, 8, wd); ball(t, 21, 12, 7, 6, wd); E(t, 16, 12, 3, 3, "#5a3a2a");
    R(t, 26, 10, 26, 3, dk.b); R(t, 26, 10, 26, 1, dk.l); box(t, 50, 8, 6, 7, dk);
    for (let x = 30; x < 50; x += 4) P(t, x, 11, "#e8d0a8");
    R(t, 6, 12, 2, 4, dk.b);
  }, 2);
}
function shotSienna(g, W, t) {
  const cam = camFor(FIRE_X - 20 + t * 1.5, W);
  streetAt(g, W, t, cam);
  // đống lửa tàn: than hồng nhấp nháy + một làn khói mảnh bay lên
  const fx = FIRE_X - cam;
  for (let i = 0; i < 6; i++) if ((Math.floor(t * 3) + i) % 3) P(g, fx - 8 + i * 3, 173 + (i % 2), i % 2 ? "#ff8a4a" : "#ffb84d");
  for (let i = 0; i < 14; i++) { const a = ((t * 0.35 + i / 14) % 1), y = Math.round(170 - a * 70), x = Math.round(fx + Math.sin(a * 9 + t) * (3 + a * 6)); if (a < 0.9) R(g, x, y, a > 0.5 ? 2 : 1, 2, a > 0.6 ? "#f0e8f0" : "#e0d6e0"); }
  const look = t >= 2.2;
  const s = person("sienna" + (look ? "G" : "S"), { ...siennaLook(), pose: "teacup", expr: look ? { eyes: "happy", mouth: "grin", brows: "up", extras: ["blush"] } : { eyes: "closed", mouth: "smile", brows: "normal", extras: [] } });
  const sx = FIRE_X - 52, [px, py] = stand(g, s, sx - cam);
  blit(g, guitarSpr(), px + 10, py + 56);
  const strum = Math.floor(t * 5) % 2; R(g, px + 26, py + 54 + strum * 2, 1, 4, "#ffffff"); R(g, px + 29, py + 56 - strum * 2, 1, 4, "#ffffff");
  notes(g, px + 40, py + 48, t, 3);
  if (look && t < 3) sparkle(g, px + 54, py + 22, "#fff6c8", true);
}

// ================= 7 · dấu chân trần trên cát ướt, máy lia sang thấy Lina xách giày đứng nhìn biển =================
function shoesSpr(col) {   // đôi giày xách ở cổ giày: cổ giày trên, bàn giày chĩa sang phải, đế sẫm
  return sprite("shoes-" + col, 18, 18, (t) => {
    const c = ramp(col);
    for (const [ox, oy] of [[0, 0], [5, 3]]) {
      box(t, ox, oy, 6, 10, c); R(t, ox, oy, 6, 2, c.dd);
      box(t, ox, oy + 9, 12, 5, c); E(t, ox + 11, oy + 11.5, 2.5, 2.5, c.b);
      R(t, ox, oy + 14, 13, 1, "#5a3a2a");
    }
  }, 2);
}
function footprints(g, cam, x0, x1) {
  for (let x = x0, i = 0; x < x1; x += 13, i++) {
    const sx = Math.round(x - cam), y = 178 + (i % 2) * 5; if (sx < -6 || sx > 600) continue;
    E(g, sx, y, 3, 1.6, "#c4a070"); R(g, sx - 2, y - 1, 3, 1, "#b8946a");
    for (let k = 0; k < 3; k++) P(g, sx + 3, y - 1 + k, "#c4a070");
  }
}
function shotLina(g, W, t, look) {
  const pan = step(ease(t / 3), 14), cam = Math.round(lerp(-W * 0.4, 0, pan));
  shore(g, W, t, cam, 40);
  const lx = Math.round(W * 0.6);
  footprints(g, cam, -W * 0.5, lx - 16);
  // vỏ sò, sao biển trên cát
  ball(g, 30 - cam, 192, 4, 3, ramp("#ffd2c4")); for (let i = 0; i < 3; i++) R(g, 28 - cam + i * 2, 190, 1, 4, "#e8b0a0");
  const st = ramp("#ffb84d"); R(g, W - 40 - cam, 190, 9, 3, st.b); R(g, W - 37 - cam, 187, 3, 9, st.b); P(g, W - 36 - cam, 191, "#ffe48a");
  const key = JSON.stringify(look || {});
  const lp = person("l3" + key, { ...look, shoes: null, socks: null, walk: 1, dir: 1, expr: { eyes: "normal", mouth: "smile", brows: "normal", extras: ["blush"] } });
  const [px, py] = stand(g, lp, lx - cam, 186);
  const sc = (look && look.shoes && look.shoes.colors && look.shoes.colors[0]) || "#8a5a3a";
  blit(g, shoesSpr(sc), px + 44, py + 80);
  // con sóng chạm mũi chân: lớp nước mỏng tràn tới chân rồi rút
  const k = Math.max(0, Math.sin(t * 1.3 - 1)), y = Math.round(lerp(176, 189, k));
  if (k > 0.15) { for (let x = -18; x <= 22; x++) { const yy = y - Math.round(Math.abs(x) * 0.15); R(g, lx - cam + x, yy - 1, 1, 2, "#f4fbff"); } }
  if (t > 3.2) for (let i = 0; i < 2; i++) if (Math.floor(t * 2 + i) % 3 === 0) sparkle(g, lx - cam + 24 + i * 10, 150 + i * 6, "#ffe9a8");
}

// ---------- ghép cảnh ----------
const SHOT_FN = { willow: shotWillow, run: shotRun, open: shotOpen, drift: shotDrift, kiki: shotKiki, sienna: shotSienna, lina: shotLina };
/** Vẽ một khung hình cảnh mở đầu Chapter 3 vào g (rộng W, cao CH) ở giây t. look = bộ đồ Lina đang mặc. */
export function drawOpening3(g, W, t, look) {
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
  if (t >= T_FADE) { const a = Math.min(1, Math.floor((t - T_FADE) / (T_TITLE - T_FADE) * 6) / 6); g.fillStyle = `rgba(20,40,56,${a})`; g.fillRect(0, 0, W, CH); }
}
/** Vẽ trước người và phố (gọi lúc chờ chạm) để lúc chiếu khỏi khựng. */
export function warmOpening3(look) {
  street();
  person("willowW", { ...willowLook(), pose: "wave", expr: "smile" });
  for (let f = 0; f < 4; f++) coral("run" + f, { walk: f, run: true, dir: 1 });
  coral("openW", { pose: "wave", expr: "smile" });
  const key = JSON.stringify(look || {}); person("l3" + key, { ...look, shoes: null, socks: null, walk: 1, dir: 1, expr: { eyes: "normal", mouth: "smile", brows: "normal", extras: ["blush"] } });
}

// ================= C3.3 (08/12): quầy nước ép của Coral đứng thật trên phố Boho Beach =================
// Cùng hình với cảnh 3 ở trên (tờ 46). index.html vẽ quầy thành hai lớp quanh người: juiceBack trước NPC (Coral đứng sau quầy),
// juiceFront sau NPC (mặt quầy che Coral từ thắt lưng trở xuống). cx = giữa quầy, toạ độ trên canvas đang vẽ (đã trừ camera).
// open: Coral đứng quầy (bảng OPEN, trái cây bày ra); đóng thì bảng CLOSED, khăn phủ trái cây, ghế úp lên quầy.
export function juiceBack(g, cx, open) {
  const dw = ramp(DRIFT), x0 = cx - 118, x1 = cx + 118;
  for (const x of [x0, x1 - 8]) box(g, x, 28, 8, B - 28, dw);
  blit(g, sprite("barBack", 120, 50, barBack), cx - 104, 64);
  thatch(g, x0 - 16, x1 + 16, 0, 30, false);
  const bs = barSign(); blit(g, bs, cx - (bs.c.width - 2 * bs.M) / 2, 22);
  for (let x = x0 + 10; x < x1 - 6; x += 14) { const y = 50 + Math.round(Math.sin((x - x0) / (x1 - x0) * Math.PI) * 4); R(g, x, 46, 1, y - 46, ROPE); const s = ramp(x % 28 ? "#ffd2c4" : "#ffe48a"); ball(g, x, y + 2, 3, 2.5, s, false); P(g, x - 1, y + 3, s.d); }
  // bảng OPEN / CLOSED treo góc mái bên phải
  const sx = x1 - 34, sy = 62, s = signSpr(open ? "OPEN" : "CLOSED");
  R(g, sx - 8, 40, 1, sy - 47, ROPE); R(g, sx + 7, 40, 1, sy - 47, ROPE);
  R(g, sx - 8, sy - 7, 1, 7, PLUM); R(g, sx + 7, sy - 7, 1, 7, PLUM); R(g, sx - 8, sy - 7, 16, 1, PLUM);
  g.drawImage(s.c, Math.round(sx - 22 - s.M), sy - s.M);
}
export function juiceFront(g, cx, open) {
  const cw = 220; g.save(); g.translate(cx - cw / 2, 126); put(g, cw, 64, (tt) => counterFront(tt, cw), { M: 4 }); g.restore();
  blit(g, sprite("fruit", 120, 30, fruit), cx - 60, 96);
  if (!open) {   // khăn kem phủ trái cây, hai ghế đẩu úp trên quầy
    const cr = ramp("#fff3ea"), a = cx - 62, b = cx + 62;
    for (let x = a; x < b; x++) { const h = 24 - Math.round(Math.abs(x - (a + b) / 2) / ((b - a) / 2) * 6); R(g, x, 126 - h, 1, h + 4, (x >> 2) % 3 ? cr.b : cr.l); P(g, x, 126 - h, cr.o); }
    for (let x = a; x < b; x += 8) R(g, x, 128, 4, 1, "#ff9fb8");
  }
  blit(g, boardSpr(true), cx + 120, 112);
  const wd = ramp("#a8805a");
  for (const sx2 of [cx - 60, cx + 40]) {
    if (open) { box(g, sx2 - 12, 168, 24, 5, ramp(STRAW)); R(g, sx2 - 10, 173, 3, B - 173, wd.b); R(g, sx2 + 7, 173, 3, B - 173, wd.b); R(g, sx2 - 10, 184, 20, 2, wd.d); }
  }
}
export { apron as coralApron };
