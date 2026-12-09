// Cảnh mở đầu Chapter 5 "Center Stage" (C5.2, 09/12/2026): đêm ở phố Neon Y2K.
// Theo bản Chapter 5 đã chốt (cot-truyen/nhap-chapter-5.md, mục "Cảnh mở đầu") và ba tờ tham khảo
// tham-khao/chapter-5/64-vex.jpg (Vex, Clair chọn bản nữ) · 65-mo-dau-khung-chinh.jpg (khung cuối, chốt màu đêm)
// · 66-mo-dau-8-khoanh-khac.jpg (8 khoảnh khắc).
// 9 cảnh nối nhau: 1 chữ NEON Y2K trên cổng bật từng chữ, rồi cả phố sáng · 2 Roxy sau bàn DJ gõ micro thử âm
// · 3 Momo đứng ghế treo dây kẹp bướm lên cửa kính Pixel Pop · 4 chị Suri xoay ghế làm tóc một vòng rồi tắt đèn Lumi Curl
// (09/12 Clair thấy người lệch cỡ với nhà ngoài phố: cảnh 2–5 vẽ cận theo cỡ người, Suri ở phòng trong Lumi Curl của game)
// · 5 Nova lướt patin ngang phố dưới quả cầu disco, xoay một vòng trước sân khấu · 6 máy viên nang nhả một viên, lăn lóc cóc
// · 7 thợ dán áp phích Ne.On đè lên áp phích TONIGHT cũ · 8 Vex trên mái nhà, máy tính bảng hiện bảng Style Chart
// · 9 xe buýt đêm dừng, Lina bước xuống, neon hắt hồng và xanh lên người.
// Phố là phố Neon Y2K trong game (tấm phố đêm ở pho-6-moi.js, tỉ lệ 1:1), máy viên nang là hình trong game (gacha-thuong-ve.js).
// Tường dán áp phích, mái nhà, xe buýt vẽ riêng ở đây. Người vẽ bằng drawLina như trong game.
// Lời kể và tấm bảng chương là chữ HTML (index.html), file này chỉ vẽ. Cao cố định CH = 200, rộng W theo màn hình (260–460).
// Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật (put), trời tô từng dải, neon là điểm sáng đặc, không toả mờ.
import { R, P, E, ramp, box, put, ball } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { NYW } from "./pho-6.js";
import { neonNight } from "./pho-6-moi.js";
import { drawCapsuleStreet, CAP_X, CAP_FOOT } from "./gacha-thuong-ve.js";
import { npcById, npcLook } from "./npc.js";
import { ZONE_RIVALS } from "./thi.js";
import { SURI, drawSalon, SLW } from "./tiem-2.js";
import { POP_KEEPER } from "./pho-6.js";
import { drawLina, W as PW, H as PH } from "../lina-hd.js";

export const CH = 200;
// các cảnh (giây)
const SHOTS = [
  ["gate", 0, 4.4], ["roxy", 4.4, 8.2], ["momo", 8.2, 11.8], ["suri", 11.8, 15.4], ["nova", 15.4, 19.2],
  ["capsule", 19.2, 22.4], ["poster", 22.4, 26.2], ["vex", 26.2, 30.4], ["lina", 30.4, 99],
];
// 4 dòng kể [bắt đầu, dài]: 1 cổng sáng · 2 Roxy + Momo · 3 viên nang + áp phích (đèn đổi người cầm) · 4 Lina xuống xe
export const LINES = [[0.8, 3.4], [4.8, 6.6], [19.6, 6.4], [31.4, 4.4]];
export const T_STOP = 36, T_FADE = 36.4, T_TITLE = 37.6;   // khung đứng yên · bắt đầu mờ · hiện tấm bảng
/** Dòng kể thứ mấy đang hiện ở giây t (-1 nếu không có). */
export function lineAt(t) { for (let i = 0; i < LINES.length; i++) if (t >= LINES[i][0] && t < LINES[i][0] + LINES[i][1]) return i; return -1; }

const PINK = "#ff8fc8", HOT = "#ff6fae", CYAN = "#7fe3ef", LILAC = "#c9b6ff", VIOLET = "#8a6ad0", SILVER = "#d8dcea", PEARL = "#fbf7f0",
  GOLD = "#e9c46a", STAR = "#ffd86b", PLUM = "#5a3a4a", CREAM = "#ffe7b0";
const ease = (k) => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k);
const step = (k, n) => Math.floor(Math.max(0, Math.min(1, k)) * n) / n;   // chuyển động theo bậc cho ra chất điểm ảnh
const lerp = (a, b, k) => a + (b - a) * k;
const clamp01 = (k) => Math.max(0, Math.min(1, k));
const hash = (n) => { let x = (n * 374761393) ^ 0x5bf03635; x = Math.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };

// ---------- chữ pixel: bộ chữ phố + "#" ----------
const EXTRA = { "#": "0101011111010101111101010", ".": "00001", "·": "00100" };
const cw = (ch) => EXTRA[ch] ? EXTRA[ch].length / 5 : pixWidth(ch, 1);
function txt(g, s, x, y, col, k = 1) {
  for (const ch of s) {
    const f = EXTRA[ch];
    if (f) { const w = f.length / 5; g.fillStyle = col; for (let i = 0; i < f.length; i++) if (f[i] === "1") g.fillRect(x + (i % w) * k, y + Math.floor(i / w) * k, k, k); }
    else pixText(g, ch, x, y, col, k);
    x += (cw(ch) + 1) * k;
  }
}
// logo Ne.On (tờ 64): chữ tròn xanh ngọc viền tím, chữ O có hai tai mèo. Nét 7 hàng.
const LOGO = {
  N: ["10001", "11001", "11001", "10101", "10011", "10011", "10001"],
  e: ["0000", "0000", "0110", "1001", "1111", "1000", "0111"],
  ".": ["0", "0", "0", "0", "0", "0", "1"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  n: ["0000", "0000", "1110", "1001", "1001", "1001", "1001"],
};
export const logoWidth = (k) => ("Ne.On".split("").reduce((n, ch) => n + (LOGO[ch][0].length + 1) * k, 0) - k);
function logo(g, x, y, k = 1, ears = true) {
  const draw = (dx, dy, col) => {
    let xx = x + dx;
    for (const ch of "Ne.On") {
      const f = LOGO[ch];
      g.fillStyle = col;
      f.forEach((row, r) => { for (let c = 0; c < row.length; c++) if (row[c] === "1") g.fillRect(xx + c * k, y + dy + r * k, k, k); });
      if (ch === "O" && ears) { g.fillRect(xx, y + dy - k, k, k); g.fillRect(xx + 4 * k, y + dy - k, k, k); }
      xx += (f[0].length + 1) * k;
    }
  };
  draw(k, k, "#5a3a9a"); draw(0, 0, CYAN);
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
function stand(g, p, sx, gy = 192, shadow = true, flip = false) {
  if (shadow) E(g, sx, gy, 15, 3, "rgba(30,16,60,.3)");
  const x = Math.round(sx - PW / 2), y = gy - p.foot;
  if (flip) { g.save(); g.translate(x + PW, y); g.scale(-1, 1); g.drawImage(p.c, 0, 0); g.restore(); } else g.drawImage(p.c, x, y);
  return [x, y];
}
const WAVE_HAND = [17, 34], CUP_HAND = [33, 62];
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
const roxyLook = () => ({ ...npcLook(npcById("roxy"), 0) });
const novaLook = () => ({ ...ZONE_RIVALS.find((r) => r.id === "nova").look });
// Vex (tờ 64, Clair chọn bản nữ 09/12): giám đốc sáng tạo Ne.On, bob bạch kim cắt lệch, mắt xanh ngọc, kính một mắt xanh hiện số,
// áo khoác bạc cổ cao, quần lilac ôm, bốt đế cao trắng. Lọn tóc xanh ngọc tô chồng sau khi vẽ (tủ đồ chưa có tóc hai màu).
export const VEX_LOOK = { ...BLANK, skin: "#f1d6c8", eye: "#3fb8c8", hair: { id: "asym", color: "#e6e6f2" },
  top: { id: "bomber", colors: [SILVER, "#5a4a8a", CYAN] }, bottom: { id: "slim", colors: [LILAC] }, shoes: { id: "platformBoots", colors: ["#fdfdff", "#e6e6f2", CYAN] },
  glasses: { id: "monocle", colors: [CYAN] }, earrings: { id: "stud", colors: [SILVER] } };
// người dán áp phích (vai phụ): mũ lưỡi trai xám, áo thun xám, quần yếm xám xanh
const PASTER = { ...BLANK, skin: "#e8b896", eye: "#5a3a4a", hair: { id: "messyShort", color: "#6a4a3a" },
  top: { id: "tee", colors: ["#b8bcd0", "#8a8ea8"] }, dress: { id: "dungarees", colors: ["#7a80a8", "#c8c8d8"] }, shoes: { id: "boots", colors: ["#6a5a5a"] },
  hat: { id: "baseball", colors: ["#9a9eb8", "#7a7e98"] } };
function streak(g, buf) {   // lọn tóc xanh ngọc bên phải màn hình của Vex: tô lại điểm tóc bạch kim trong một dải chéo
  for (let y = 14; y < 64; y++) for (let x = 40; x < 56; x++) {
    const i = (y * PW + x) * 4; if (!buf[i + 3]) continue;
    const r = buf[i], gg = buf[i + 1], b = buf[i + 2], d = x - 44 - (y - 14) * 0.12;
    if (d >= 0 && d < 2.2 && Math.abs(r - gg) < 24 && b > 150 && r > 150) P(g, x, y, r > 220 ? "#aef0f8" : CYAN);
  }
}
const vex = (key, extra) => person("vex" + key, { ...VEX_LOOK, ...extra }, streak);

// ---------- trời đêm (tờ 65): tím đêm trên cao, xuống chàm, sát mái nhà ửng hồng tím; vài ngôi sao 4 cánh ----------
const SKY = ["#241c50", "#2a2058", "#2e2560", "#352a6c", "#3e3078", "#4a3584", "#5c3c8c", "#74448f", "#8a4c92"];
function nightSky(g, W, t, hz = 130, sh = 0) {
  const bh = hz / SKY.length;
  SKY.forEach((c, i) => R(g, 0, Math.round(i * bh), W, Math.ceil(bh) + 1, c));
  for (let i = 1; i < SKY.length; i++) {   // mép dải: hàng chấm so le
    const y = Math.round(i * bh);
    for (let x = (i % 2); x < W; x += 2) P(g, x, y - 1, SKY[i]);
    for (let x = (i % 2) + 1; x < W; x += 4) P(g, x, y - 2, SKY[i]);
  }
  R(g, 0, hz, W, CH - hz, SKY[SKY.length - 1]);
  for (let i = 0; i < 14; i++) {
    const x = Math.round(((hash(i) * 997 - sh * 0.2) % W + W) % W), y = Math.round(4 + hash(i + 40) * (hz * 0.5));
    if ((Math.floor(t * 2 + hash(i + 9) * 8)) % 6 === 0) { P(g, x, y, "#ffffff"); P(g, x - 1, y, "#c8c0f0"); P(g, x + 1, y, "#c8c0f0"); P(g, x, y - 1, "#c8c0f0"); P(g, x, y + 1, "#c8c0f0"); }
    else P(g, x, y, i % 3 ? "#d8d0ff" : "#ffffff");
  }
}
function sparkle(g, x, y, c = "#fff6c8", big = false) {
  x = Math.round(x); y = Math.round(y);
  P(g, x, y, "#ffffff"); P(g, x - 1, y, c); P(g, x + 1, y, c); P(g, x, y - 1, c); P(g, x, y + 1, c);
  if (big) { P(g, x - 2, y, c); P(g, x + 2, y, c); P(g, x, y - 2, c); P(g, x, y + 2, c); P(g, x, y - 3, "#ffffff"); P(g, x, y + 3, "#ffffff"); }
}

// ---------- áp phích Ne.On (tờ 66 khung 7): nền tím, bóng cô gái Virtual Realm (hai bím xoăn, tai nghe tai mèo, cánh), logo ----------
function neonPoster(big) {
  const w = big ? 44 : 22, h = big ? 58 : 30, k = big ? 2 : 1;
  return sprite("np5" + (big ? "B" : ""), w, h, (t) => {
    const bg = ramp("#6a4ac0");
    box(t, 0, 0, w, h, bg); R(t, 1, 1, w - 2, h - 2, "#7a58d0");
    for (let y = 2; y < h - 12 * k; y += 3 * k) for (let x = 2 + (y % 2); x < w - 2; x += 4 * k) P(t, x, y, "#8a68e0");   // lưới số kiểu ảo
    const cx = Math.round(w / 2), c = "#c8f4fb", d = "#9ad8e8";
    // cánh hai bên
    for (const s of [-1, 1]) { E(t, cx + s * 7 * k, 14 * k, 5 * k, 6 * k, "#9fe8f4"); E(t, cx + s * 7 * k, 14 * k, 3 * k, 4 * k, "#c8f4fb"); }
    // bím xoăn hai bên
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) E(t, cx + s * (5 + (i % 2)) * k, (11 + i * 3) * k, 2.2 * k, 2 * k, d);
    // đầu + tai nghe tai mèo
    E(t, cx, 9 * k, 4.4 * k, 4.4 * k, c); R(t, cx - 5 * k, 8 * k, 2 * k, 3 * k, PINK); R(t, cx + 3 * k, 8 * k, 2 * k, 3 * k, PINK);
    for (const s of [-1, 1]) { R(t, cx + s * 3 * k - (s < 0 ? k : 0), 3 * k, k, 2 * k, PINK); R(t, cx + s * 2 * k - (s < 0 ? k : 0), 4 * k, k, k, PINK); }
    // thân áo khoác
    R(t, cx - 3 * k, 13 * k, 6 * k, 6 * k, c); R(t, cx - 4 * k, 15 * k, 8 * k, 3 * k, c); R(t, cx, 13 * k, k, 6 * k, d);
    // logo dưới cùng
    const lw = logoWidth(k); logo(t, Math.round((w - lw) / 2), h - 9 * k, k);
  }, 2);
}
function oldPoster() {   // áp phích TONIGHT cũ: tím có sao vàng, dải hồng chữ trắng, góc rách
  return sprite("op5", 44, 58, (t) => {
    box(t, 0, 0, 44, 58, ramp("#7a5ac8")); R(t, 2, 2, 40, 54, "#8a68d4");
    for (const [x, y] of [[6, 6], [36, 8], [8, 48], [34, 50]]) P(t, x, y, "#ffffff");
    const s = ramp(STAR); for (let i = 0; i < 9; i++) { R(t, 22 - i, 12 + Math.floor(i * 0.9), 1 + i * 2, 1, i > 6 ? s.l : s.b); }
    for (let i = 0; i < 6; i++) R(t, 22 - 7 + i, 20 + i, 15 - i * 2 > 0 ? 15 - i * 2 : 1, 1, s.b);
    R(t, 2, 30, 40, 12, HOT); pixText(t, "TONIGHT", 22 - (pixWidth("TONIGHT", 1) >> 1), 33, "#ffffff", 1);
    }, 2);
}
// áp phích Ne.On rải trên tường phố (tờ 65: dán đè lên áp phích sự kiện cũ)
const STREET_POSTERS = [[552, 76], [884, 66], [1470, 72]];
function streetPosters(g, cam, W) { for (const [x, y] of STREET_POSTERS) if (x - cam > -30 && x - cam < W + 4) blit(g, neonPoster(false), x - cam, y); }

// ---------- phố Neon Y2K về đêm (1:1 như trong game) ----------
const LIT = () => neonNight("spring", true, true), DARK = () => neonNight("spring", true, false);
function streetAt(g, W, t, cam, lit = true) {
  nightSky(g, W, t, 130, cam);
  g.drawImage(lit ? LIT() : DARK(), -Math.round(cam), 0);
  streetPosters(g, cam, W);
  drawCapsuleStreet(g, cam, t * 1000, lit);
  if (lit) puddles(g, W, cam);
}
// vệt neon phản chiếu trên vỉa hè (dải hồng, xanh đặc), nhịp theo vị trí trên phố
function puddles(g, W, cam) {
  for (let i = 0; i < 26; i++) {
    const wx = 30 + i * 61 + Math.round(hash(i) * 20), x = Math.round(wx - cam), y = 164 + (i % 3) * 8;
    if (x < -20 || x > W + 4) continue;
    g.fillStyle = i % 2 ? "rgba(127,227,239,.35)" : "rgba(255,143,200,.35)"; g.fillRect(x, y, 10 + (i % 4) * 3, 2);
  }
}
const camFor = (cx, W) => Math.round(Math.max(0, Math.min(NYW - W, cx - W / 2)));

// ================= 1 · chữ NEON Y2K trên cổng bật từng chữ, sao bật, rồi cả phố sáng =================
const GATE_S = "NEON Y2K", GATE_X = 155 - Math.round(pixWidth(GATE_S, 2) / 2);
function shotGate(g, W, t) {
  const cam = camFor(155 + Math.round(t * 2), W), on = t > 3.1;
  streetAt(g, W, t, cam, on);
  if (on) { if (t < 3.5) for (let i = 0; i < 5; i++) sparkle(g, 103 + i * 26 - cam, 10, "#fff6c8", i === 2); return; }
  // ống chưa bật: chữ và sao xỉn tím xám
  g.fillStyle = "rgba(46,30,80,.62)"; g.fillRect(GATE_X - cam - 2, 32, pixWidth(GATE_S, 2) + 5, 16); g.fillRect(92 - cam, 0, 126, 24);
  // từng chữ: chép phần cổng của tấm phố sáng, cắt tới chữ thứ n
  const n = Math.floor(clamp01((t - 0.6) / 2) * GATE_S.length + 0.0001), sub = GATE_S.slice(0, n).replace(/ $/, "");
  if (n > 0) {
    const w = pixWidth(sub, 2) + 3;
    g.save(); g.beginPath(); g.rect(GATE_X - cam - 1, 30, w, 20); g.clip(); g.drawImage(LIT(), -cam, 0); g.restore();
    if (Math.floor(t * 8) % 2) sparkle(g, GATE_X + w - 2 - cam, 32);
  }
  if (t > 2.7) { g.save(); g.beginPath(); g.rect(90 - cam, 0, 130, 24); g.clip(); g.drawImage(LIT(), -cam, 0); g.restore(); }
}

// ================= 2 · Roxy sau bàn DJ trên sân khấu TONIGHT, gõ micro thử âm =================
function soundMarks(g, x, y, t) { const k = Math.floor(t * 5) % 3; for (let i = 0; i <= k; i++) { const r = 4 + i * 4; for (let a = -2; a <= 2; a++) P(g, x - r, y + a * Math.round(r / 4), STAR); } }
// 09/12 (Clair: Roxy trên sân khấu ngoài phố nhìn như người khổng lồ): vẽ cận sân khấu theo cỡ người, như sảnh Glassway Chương 4
function stageClose(W) {   // phông tối có sao neon lớn, hai tháp giàn, vòm giàn, bảng TONIGHT, loa cao, bục hồng có đèn
  return sprite("stg5-" + W, W, CH, (t) => {
    R(t, 0, 0, W, CH, "#2e2a5e");
    for (let i = 0; i < 26; i++) { const x = Math.round(hash(i + 3) * W), y = Math.round(30 + hash(i + 30) * 120); P(t, x, y, "#6a66b0"); if (i % 4 === 0) { P(t, x - 1, y, "#4a4690"); P(t, x + 1, y, "#4a4690"); P(t, x, y - 1, "#4a4690"); P(t, x, y + 1, "#4a4690"); } }
    const m = ramp("#c8cce0");
    for (const x of [4, W - 16]) { R(t, x, 0, 3, 176, m.b); R(t, x + 9, 0, 3, 176, m.d); for (let y = 0; y < 170; y += 10) { for (let k = 0; k < 10; k++) { P(t, x + 1 + k, y + k, m.l); P(t, x + 10 - k, y + k, m.d); } R(t, x, y, 12, 1, m.b); } }
    R(t, 0, 4, W, 3, m.b); R(t, 0, 12, W, 2, m.d); for (let x = 0; x < W; x += 8) { R(t, x, 6, 1, 7, m.l); }
    // bục: mặt trên lilac, mặt trước hồng có đèn tròn
    const lv = ramp("#d8ccf6"), pk = ramp("#ffc2d1");
    box(t, 0, 174, W, 8, lv); R(t, 0, 175, W, 1, lv.h); box(t, 0, 182, W, 18, pk); for (let x = 30; x < W; x += 44) R(t, x, 183, 1, 17, pk.d);
    // hai loa cao trên bục
    for (const x of [18, W - 52]) { box(t, x, 112, 34, 62, ramp("#3a335e")); ball(t, x + 17, 128, 8, 8, ramp("#6a62a0")); ball(t, x + 17, 154, 12, 12, ramp("#6a62a0")); P(t, x + 17, 154, CYAN); P(t, x + 17, 128, CYAN); }
  }, 0);
}
function bigStar(g, cx, cy, r, c, w = 2) {   // ngôi sao năm cánh rỗng, nét ống neon
  const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
  g.fillStyle = c;
  for (let i = 0; i < 10; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % 10], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let j = 0; j <= n; j++) g.fillRect(Math.round(x0 + (x1 - x0) * j / n) - 1, Math.round(y0 + (y1 - y0) * j / n) - 1, w, w); }
}
function stageLights(g, W, t, star = true) {
  if (star) { bigStar(g, Math.round(W * 0.5) + 1, 99, 50, ramp(STAR).dd, 3); bigStar(g, Math.round(W * 0.5), 98, 50, STAR, 3); bigStar(g, Math.round(W * 0.5), 98, 50, "#fff3c0", 1); }
  // bảng TONIGHT khung hồng giữa vòm giàn
  const sw = pixWidth("TONIGHT", 2), bx = Math.round(W / 2 - sw / 2) - 8;
  box(g, bx, 16, sw + 16, 22, ramp(PINK)); R(g, bx + 3, 19, sw + 10, 16, "#2e2450");
  pixText(g, "TONIGHT", bx + 9, 23, ramp("#fdfdff").dd, 2); pixText(g, "TONIGHT", bx + 8, 22, "#fdfdff", 2);
  // dây bóng đèn võng giữa hai tháp, nháy theo nhịp
  for (let i = 0; i <= 14; i++) { const k = i / 14, x = Math.round(12 + (W - 24) * k), y = Math.round(44 + Math.sin(k * Math.PI) * 10); R(g, x, y - 2, 1, 2, "#8a86a8"); ball(g, x, y + 1, 2.5, 2.5, ramp((i + Math.floor(t * 4)) % 3 ? "#ffe48a" : "#fff6d8"), false); }
  for (let x = 30; x < W; x += 44) ball(g, x + 14, 190, 2.5, 2.5, ramp("#fff0c0"), false);
}
function djBig() {   // bàn DJ cỡ người: hai mâm đĩa, màn sóng nhạc, nút
  return sprite("djB5", 96, 44, (t) => {
    box(t, 0, 10, 96, 34, ramp("#4a4078")); box(t, 0, 0, 96, 11, ramp(LILAC)); R(t, 2, 1, 92, 1, "#e8deff");
    for (const cx of [20, 76]) { E(t, cx, 5, 13, 4, "#2e2450"); E(t, cx, 5, 4, 1.5, "#5a4a8a"); }
    box(t, 32, 16, 32, 18, ramp("#2e2450")); for (const x of [8, 14, 80, 86]) ball(t, x, 22, 2, 2, ramp(PINK), false);
    R(t, 4, 38, 88, 1, "#6a5ea8");
  }, 2);
}
function micStand() { return sprite("micS5", 14, 70, (t) => { const m = ramp("#6a62a0"), s = ramp(SILVER); R(t, 6, 10, 2, 58, m.b); R(t, 6, 10, 1, 58, m.l); box(t, 0, 66, 14, 4, m); ball(t, 7, 5, 4.5, 5.5, s); for (let y = 2; y < 9; y += 2) R(t, 4, y, 7, 1, s.d); }, 2); }
function shotRoxy(g, W, t) {
  const ox = Math.round(step(ease(t / 3.8), 8) * -6);
  g.save(); g.translate(ox, 0);
  blit(g, stageClose(W + 12), -6, 0);
  stageLights(g, W, t);
  const tap = Math.floor(t * 3) % 2 === 1 && t < 3.2, rx = Math.round(W * 0.5) + 6;
  const rp = person("roxy" + (t > 3.2 ? "W" : tap ? "T" : "N"), t > 3.2 ? { ...roxyLook(), pose: "peace", expr: "wink" } : { ...roxyLook(), pose: "wave", expr: tap ? { eyes: "closed", mouth: "open", brows: "up", extras: [] } : "smile" });
  const [px, py] = stand(g, rp, rx, 176, false);
  blit(g, djBig(), rx - 48, 176 - 44);
  for (let i = 0; i < 7; i++) { const h = 3 + ((Math.floor(t * 6) + i * 2) % 5) * 2; R(g, rx - 14 + i * 4, 168 - h, 3, h, [HOT, CYAN, "#c8f07a"][i % 3]); }
  // micro trên chân đế, đầu micro ngay chỗ tay Roxy giơ lên
  const mx = px - 10, my = py + WAVE_HAND[1] + 4;
  blit(g, micStand(), mx, my);
  if (tap) soundMarks(g, mx - 2, my + 4, t);
  if (t > 3.2 && t < 3.6) sparkle(g, mx + 6, my - 8, "#fff6c8", true);
  g.restore();
}

// ================= 3 · Momo đứng ghế treo dây kẹp bướm lên cửa kính Pixel Pop =================
const CLIP_COL = [PINK, CYAN, LILAC, STAR, "#9fe8a8"];
function clip(g, x, y, c) { const r = ramp(c); for (const s of [-1, 1]) { E(g, x + s * 3.5, y - 1, 3.2, 3, r.b); E(g, x + s * 3, y + 3, 2.2, 2.2, r.d); P(g, x + s * 3, y - 2, r.h); } R(g, x, y - 3, 1, 7, PLUM); }
function stoolSpr() {
  return sprite("stool5", 26, 18, (t) => { const s = ramp(PINK), m = ramp(SILVER); box(t, 0, 0, 26, 5, s); R(t, 1, 1, 24, 1, s.h); for (const x of [3, 20]) box(t, x, 5, 3, 13, m); R(t, 3, 11, 20, 2, m.d); }, 2);
}
// 09/12: cận mặt tiền Pixel Pop theo cỡ người (cửa kính cao hơn người một chút)
function popFront(W) {
  return sprite("pop5-" + W, W, CH, (t) => {
    const wl = ramp("#ffd6e2");
    R(t, 0, 0, W, CH, wl.b); for (let x = 0; x < W; x += 16) R(t, x, 40, 8, 146, "#ffcadb");
    // băng tên + mái hiên sọc hồng / xanh / trắng
    box(t, 0, 0, W, 22, ramp("#5a3a7a"));
    const cols = [PINK, "#bfeffa", "#fdfdff"];
    for (let x = -4, i = 0; x < W; x += 14, i++) { const c = ramp(cols[i % 3]); R(t, x, 22, 14, 14, c.b); R(t, x, 22, 14, 1, c.h); E(t, x + 7, 36, 7, 4, c.b); R(t, x + 13, 22, 1, 14, c.d); }
    // cửa sổ trưng bày bên trái: kính sáng hồng, áo thun sao trên móc
    const wx = 8, ww = Math.round(W * 0.42);
    box(t, wx, 52, ww, 112, ramp(SILVER)); R(t, wx + 3, 55, ww - 6, 106, "#ffe8f4"); for (let i = 0; i < ww; i += 30) for (let k = 0; k < 60; k++) { const xx = wx + 8 + i + Math.round(k * 0.5); if (xx < wx + ww - 4) P(t, xx, 60 + k, "#fff6fb"); }
    const cx = wx + Math.round(ww / 2); R(t, cx - 1, 62, 2, 8, SILVER); box(t, cx - 16, 70, 32, 30, ramp("#fdfdff")); box(t, cx - 24, 72, 10, 12, ramp("#fdfdff")); box(t, cx + 14, 72, 10, 12, ramp("#fdfdff"));
    for (let i = 0; i < 5; i++) R(t, cx - i, 80 + Math.floor(i / 2), i * 2 + 1, 1, PINK);
    box(t, wx, 160, ww, 6, ramp(LILAC));
    // cửa kính đôi bên phải: khung crôm, kính xanh nhạt, hai tim neon
    const dx = Math.round(W * 0.56), dw = Math.min(110, W - dx - 8);
    box(t, dx, 46, dw, 140, ramp(SILVER)); R(t, dx + 4, 50, dw - 8, 132, "#d8ecff"); R(t, dx + Math.round(dw / 2) - 1, 50, 3, 132, ramp(SILVER).d);
    for (let i = 0; i < 2; i++) for (let k = 0; k < 90; k++) { const xx = dx + 10 + i * Math.round(dw / 2) + Math.round(k * 0.3); P(t, xx, 56 + k, "#eef8ff"); }
    for (const hx of [dx + Math.round(dw / 4), dx + Math.round(dw * 3 / 4)]) { E(t, hx - 4, 120, 5, 5, HOT); E(t, hx + 4, 120, 5, 5, HOT); for (let k = 0; k < 8; k++) R(t, hx - 8 + k, 122 + k, 17 - k * 2, 1, HOT); E(t, hx - 5, 119, 1.5, 1.5, "#ffd0e6"); }
    R(t, dx + Math.round(dw / 2) - 8, 110, 2, 18, SILVER); R(t, dx + Math.round(dw / 2) + 7, 110, 2, 18, SILVER);
    // vỉa hè
    const tl = ramp("#e6ddf8"); R(t, 0, 186, W, 14, tl.b); R(t, 0, 186, W, 2, ramp(LILAC).d); for (let x = 0; x < W; x += 28) R(t, x, 188, 1, 12, tl.d);
  }, 0);
}
function shotMomo(g, W, t) {
  blit(g, popFront(W), 0, 0);
  pixText(g, "PIXEL POP", Math.round(W / 2 - pixWidth("PIXEL POP", 2) / 2) + 1, 7, ramp(HOT).dd, 2); pixText(g, "PIXEL POP", Math.round(W / 2 - pixWidth("PIXEL POP", 2) / 2), 6, HOT, 2);
  const dx = Math.round(W * 0.56), dw = Math.min(110, W - dx - 8), x0 = dx + 4, x1 = dx + dw - 4;
  const sag = (x) => Math.round(62 + Math.sin(((x - x0) / (x1 - x0)) * Math.PI) * 9);
  const n = Math.floor(clamp01((t - 0.3) / 2.6) * 8);
  // Momo đứng ghế đẩu sát cửa, tay giơ lên gắn kẹp vào dây
  const mx = dx - 14, done = t > 3;
  blit(g, stoolSpr(), mx - 13, 186 - 18);
  const mp = person("momo" + (done ? "H" : "W"), done ? { ...POP_KEEPER, pose: "peace", expr: "wink" } : { ...POP_KEEPER, pose: "wave", expr: "happy" });
  const [px, py] = stand(g, mp, mx, 169, false);
  // dây vắt ngang cửa kính, kẹp gắn dần từ trái sang phải
  const hx = px + WAVE_HAND[0], hy = py + WAVE_HAND[1];
  const reach = done ? x1 : Math.round(lerp(x0 + 12, x1, n / 8));
  for (let x = x0; x <= reach; x++) P(g, x, sag(x), "#fff0f8");
  if (!done) for (let i = 0; i < 8; i++) P(g, Math.round(lerp(hx, x0, i / 8)), Math.round(lerp(hy, sag(x0), i / 8)), "#fff0f8");
  for (let i = 0; i < n; i++) { const x = Math.round(lerp(x0 + 8, x1 - 6, i / 7)); clip(g, x, sag(x) + 4, CLIP_COL[i % 5]); }
  if (!done) clip(g, hx, hy - 3, CLIP_COL[n % 5]);
  else if (t < 3.4) for (let i = 0; i < 3; i++) sparkle(g, x0 + 14 + i * 28, 70 + (i % 2) * 8, "#fff6c8", i === 1);
}

// ================= 4 · chị Suri xoay ghế làm tóc một vòng trong Lumi Curl rồi tắt đèn =================
// 09/12 (Clair: Suri sau ô kính nhìn ngộ): vào hẳn phòng trong Lumi Curl của game (drawSalon ở tiem-2.js, cỡ như lúc làm ca)
let SALON = null;
const salon = () => SALON || (SALON = drawSalon({}, ""));
function chairSpr(f) {   // ghế làm tóc hồng cỡ người: 0 mặt trước · 1 nghiêng · 2 lưng ghế
  return sprite("chairB5-" + f, 44, 66, (t) => {
    const p = ramp("#ff9fc6"), m = ramp(SILVER);
    R(t, 20, 44, 5, 16, m.b); R(t, 20, 44, 1, 16, m.h); box(t, 8, 60, 28, 6, m);
    if (f === 0) { box(t, 7, 2, 30, 28, p); R(t, 11, 6, 22, 20, p.l); box(t, 3, 28, 38, 14, p); R(t, 5, 29, 34, 1, p.h); box(t, 0, 18, 6, 18, p); box(t, 38, 18, 6, 18, p); }
    else if (f === 1) { box(t, 8, 2, 16, 30, p); R(t, 10, 5, 4, 24, p.l); box(t, 6, 28, 32, 14, p); box(t, 26, 20, 12, 6, p); }
    else { box(t, 6, 2, 32, 36, p); for (let y = 8; y < 34; y += 6) R(t, 9, y, 26, 1, p.d); box(t, 3, 30, 38, 10, p); }
  }, 2);
}
function shotSuri(g, W, t) {
  const S = salon(), cam = Math.round(Math.max(0, Math.min(SLW - W, 300 - W / 2 + t * 2)));
  g.drawImage(S.back, -cam, 0);
  const off = t > 2.5;
  const spin = t > 0.4 && t < 2.1 ? Math.floor((t - 0.4) * 7) % 3 : 0, chx = 280;
  blit(g, chairSpr(spin), chx - 22 - cam, 190 - 66);
  if (spin) for (let i = 0; i < 6; i++) P(g, chx - 30 - cam + i * 3, 150 - (i % 2) * 2, "#ffffff");
  const sp = person("suri" + (off ? "O" : t > 1.6 ? "H" : "S"), off ? { ...SURI, expr: { eyes: "closed", mouth: "smile", brows: "normal", extras: ["blush"] } } : { ...SURI, pose: t > 1.6 ? "wave" : "hip", expr: "laugh" });
  stand(g, sp, chx + 58 - cam, 192);
  g.drawImage(S.front, -cam, 0);
  // công tắc đèn trên tường cạnh Suri: tắt thì cả phòng tối, chỉ còn vệt trăng qua cửa
  const sx = chx + 92 - cam; box(g, sx, 92, 7, 11, ramp(SILVER)); R(g, sx + 2, off ? 98 : 94, 3, 4, off ? "#8a8aa8" : PINK);
  if (off) {
    g.fillStyle = "rgba(30,20,66,.78)"; g.fillRect(0, 0, W, CH);
    for (let k = 0; k < 120; k++) { const x = 10 + Math.round(k * 0.6); if (k % 2 === 0) R(g, x, 40 + k, 18, 1, "rgba(190,200,255,.12)"); }
    if (t < 2.8) sparkle(g, sx + 3, 88, "#fff6c8", true);
  }
}

// ================= 5 · Nova lướt patin dưới quả cầu disco, xoay một vòng trước sân khấu =================
function skates(g, x, gy) {   // hai chiếc giày patin pastel dưới chân: đế trắng, bánh xanh ngọc
  for (const s of [-1, 1]) { const cx = x + s * 5; R(g, cx - 4, gy - 3, 8, 2, "#fdfdff"); R(g, cx - 4, gy - 1, 8, 1, "#c8c8e0"); E(g, cx - 2, gy + 1, 1.5, 1.5, CYAN); E(g, cx + 2, gy + 1, 1.5, 1.5, CYAN); }
}
// 09/12: cận trước sân khấu theo cỡ người: quả cầu disco to treo giữa, sàn ô hồng tím, chấm sáng chạy trên sàn và tường
function discoBall(g, cx, cy, r, t) {
  R(g, cx, 0, 1, cy - r, "#a8acc8");
  ball(g, cx, cy, r, r, ramp("#d8dcf0"));
  for (let y = cy - r + 2; y < cy + r - 1; y += 3) for (let x = cx - r + 2; x < cx + r - 1; x += 3) {
    if ((x - cx) ** 2 + (y - cy) ** 2 > (r - 2) ** 2) continue;
    const k = (Math.floor(t * 6) + x + y) % 5; R(g, x, y, 2, 2, k === 0 ? "#ffffff" : k === 1 ? CYAN : k === 2 ? PINK : "#c8cce8");
  }
}
function discoDots(g, W, t) {
  for (let i = 0; i < 34; i++) {
    const a = t * 0.9 + i * 0.61, x = Math.round(((hash(i) * W + Math.sin(a) * 60) % W + W) % W), y = Math.round(i % 3 ? 150 + ((i * 13) % 46) : 30 + ((i * 29) % 100));
    R(g, x, y, 3, 2, ["#ffffff", CYAN, PINK, STAR][i % 4]);
  }
}
function floorClose(W) {
  return sprite("flr5-" + W, W, CH, (t) => {
    R(t, 0, 0, W, 150, "#2e2a5e");
    // bục sân khấu xa phía sau (thấp), mép đèn
    box(t, 0, 116, W, 34, ramp("#ffc2d1")); box(t, 0, 110, W, 7, ramp("#d8ccf6"));
    for (let x = 18; x < W; x += 36) ball(t, x, 132, 2.5, 2.5, ramp("#fff0c0"), false);
    for (const x of [24, W - 58]) { box(t, x, 60, 34, 50, ramp("#3a335e")); ball(t, x + 17, 74, 7, 7, ramp("#6a62a0")); ball(t, x + 17, 96, 10, 10, ramp("#6a62a0")); }
    // sàn ô hồng tím
    for (let y = 150, row = 0; y < CH; y += 12, row++) for (let x = row % 2 ? -14 : 0, i = 0; x < W; x += 28, i++) { const c = ramp((i + row) % 2 ? "#e6ddf8" : "#f6cde6"); R(t, x, y, 28, 12, c.b); R(t, x, y, 28, 1, c.h); R(t, x + 27, y, 1, 12, c.d); }
    R(t, 0, 150, W, 2, "#b8a8e0");
  }, 0);
}
function shotNova(g, W, t) {
  blit(g, floorClose(W), 0, 0);
  stageLights(g, W, t, false);
  discoBall(g, Math.round(W * 0.74), 66, 16, t);
  discoDots(g, W, t);
  const nx = Math.round(lerp(-30, W * 0.4, ease(Math.min(1, t / 2.6)))), spinning = t > 2.6, f = spinning ? Math.floor((t - 2.6) * 8) % 4 : 1;
  if (!spinning) for (let i = 0; i < 4; i++) R(g, nx - 30 - i * 8, 110 + i * 16, 14 - i * 2, 1, "#ffffff");
  const np = person("nova" + (spinning ? "S" : "G"), spinning ? { ...novaLook(), pose: "wave", expr: "laugh" } : { ...novaLook(), pose: "wave", walk: 1, dir: 1, expr: "happy" });
  stand(g, np, nx, 189, true, spinning && (f === 1 || f === 2));
  skates(g, nx, 190);
  if (spinning) { const r = 22; for (let a = 0; a < 18; a++) { const ang = a / 18 * Math.PI * 2 + t * 6; if (a % 2) P(g, Math.round(nx + Math.cos(ang) * r), Math.round(186 + Math.sin(ang) * 4), "#ffffff"); } }
}

// ================= 6 · máy viên nang nhả một viên, nảy rồi lăn lóc cóc =================
function capsuleSpr() {   // viên nang nửa hồng nửa trong
  return sprite("cap5", 9, 9, (t) => {
    const p = ramp(PINK), c = ramp("#eaf4ff");
    E(t, 4.5, 4.5, 4.5, 4.5, c.b);
    t.save(); t.beginPath(); t.rect(0, 0, 9, 4.5); t.clip(); E(t, 4.5, 4.5, 4.5, 4.5, p.b); E(t, 3.5, 3, 2, 1.5, p.l); t.restore();
    R(t, 0, 4, 9, 1, p.d); P(t, 6, 6, "#ffffff");
  }, 2);
}
function shotCapsule(g, W, t) {
  const cam = camFor(CAP_X + 70, W);
  streetAt(g, W, t, cam);
  const sx = CAP_X + 36, sy = CAP_FOOT - 18;   // miệng máng ra viên (giữa chân máy)
  if (t < 0.6) return;
  const k = t - 0.6;
  // rơi ra máng rồi nảy 3 lần, mỗi lần thấp dần, xong lăn tới khi dừng
  const bounces = [[0, 0.45, 18, 34], [0.45, 0.8, 10, 26], [0.8, 1.05, 5, 16]];
  let x = sx, y = sy, roll = 0;
  const gy = 182;
  if (k < 0.2) { y = Math.round(lerp(sy, gy, k / 0.2)); }
  else {
    let kk = k - 0.2, bx = sx;
    let done = true;
    for (const [a, b, hgt, dx] of bounces) {
      if (kk < b) { const u = (kk - a) / (b - a); x = Math.round(bx + dx * u); y = Math.round(gy - Math.sin(u * Math.PI) * hgt); done = false; break; }
      bx += dx;
    }
    if (done) { const u = Math.min(1, (kk - 1.05) / 1.2); roll = Math.round(40 * (1 - (1 - u) * (1 - u))); x = bx + roll; y = gy; }
  }
  const s = capsuleSpr();
  E(g, x - cam + 4, 191, 5, 1.5, "rgba(30,16,60,.3)");
  g.save(); g.translate(Math.round(x - cam) + 4, y + 4); g.rotate(Math.round((x - sx) / 6) * Math.PI / 4); g.drawImage(s.c, -4 - s.M, -4 - s.M); g.restore();
  // "lóc cóc": vạch nhỏ mỗi lần chạm đất
  for (const [a, , , dx] of bounces) { const tt = k - 0.2 - a; if (tt > -0.05 && tt < 0.12) { const bx = sx + bounces.filter((b) => b[0] < a).reduce((n, b) => n + b[3], 0); R(g, bx - cam - 4, 186, 3, 1, STAR); R(g, bx - cam + 10, 186, 3, 1, STAR); R(g, bx - cam + 3, 182, 1, 2, STAR); } }
}

// ================= 7 · thợ dán áp phích Ne.On đè lên áp phích TONIGHT cũ =================
function wallBack(W) {   // tường gạch tím ban đêm, hai đèn hắt trên cao, vỉa hè dưới
  return sprite("wall5-" + W, W, CH, (t) => {
    const br = ramp("#6a5aa8"), br2 = ramp("#5e4f9a");
    R(t, 0, 0, W, 168, br.b);
    for (let row = 0, y = 0; y < 168; y += 8, row++) for (let x = row % 2 ? -10 : 0, i = 0; x < W; x += 20, i++) {
      const c = (i + row) % 3 ? br : br2; R(t, x, y, 19, 7, c.b); R(t, x, y, 19, 1, c.l); R(t, x, y + 7, 20, 1, br.dd);
    }
    for (const lx of [Math.round(W * 0.3), Math.round(W * 0.78)]) { box(t, lx - 8, 4, 16, 6, ramp("#3a3164")); for (let k = 0; k < 18; k++) R(t, lx - 8 - k, 10 + k * 2, 16 + k * 2, 2, `rgba(255,230,190,${(0.16 - k * 0.008).toFixed(3)})`); }
    const tl = ramp("#5a4f7a"); R(t, 0, 168, W, CH - 168, tl.b); for (let x = 0; x < W; x += 28) R(t, x, 168, 1, 32, tl.d); R(t, 0, 168, W, 2, tl.dd); R(t, 0, 184, W, 1, tl.d);
  }, 0);
}
function bucketSpr() { return sprite("bkt5", 16, 16, (t) => { const m = ramp("#c8c8d8"); box(t, 1, 3, 14, 13, m); R(t, 3, 5, 2, 9, m.h); R(t, 0, 2, 16, 2, m.d); R(t, 2, 1, 12, 2, "#fdfdff"); for (let x = 2; x < 14; x++) P(t, x, Math.round(-2 + Math.abs(x - 8) * 0.4), "#8a8ea8"); }, 2); }
function brushSpr() { return sprite("brs5", 8, 30, (t) => { const w = ramp("#c8a070"); R(t, 3, 0, 2, 22, w.b); R(t, 3, 0, 1, 22, w.l); box(t, 0, 22, 8, 8, ramp("#e8dcc8")); R(t, 1, 28, 6, 2, "#fdfdff"); }, 2); }
function shotPoster(g, W, t) {
  const ox = Math.round(step(ease(t / 3.8), 10) * -14);
  blit(g, wallBack(W), 0, 0);
  const px = Math.round(W * 0.42) + ox, py = 70, NP = neonPoster(true), OP = oldPoster();
  // hai áp phích Ne.On đã dán sẵn xa hơn
  blit(g, NP, px + 64, py + 4); if (W > 320) blit(g, NP, px + 120, py - 2);
  // áp phích cũ + áp phích mới trải từ trên xuống theo bậc (đè lên)
  blit(g, OP, px, py);
  const k = step(ease((t - 0.4) / 2.6), 12), h = Math.round(58 * k);
  if (h > 0) {
    g.save(); g.beginPath(); g.rect(px - 4, py - 4, 54, h + 4); g.clip(); blit(g, NP, px + 1, py - 1); g.restore();
    if (k < 1) { R(g, px - 1, py + h - 1, 48, 3, "#8a68e0"); R(g, px - 1, py + h - 1, 48, 1, "#b8a0f0"); }   // mép cuộn giấy
  }
  // thợ dán: đứng bên trái, chổi quét dọc theo mép giấy
  const wx = px - 38;
  blit(g, bucketSpr(), wx - 34, 172);
  const wp = person("paster" + (k >= 1 ? "D" : "W"), { ...PASTER, pose: k >= 1 ? "hip" : "wave", expr: k >= 1 ? "smile" : { eyes: "half", mouth: "neutral", brows: "normal", extras: [] } });
  const [ppx, ppy] = stand(g, wp, wx, 186);
  if (k < 1) { const bx = px + 6 + Math.round(Math.sin(t * 9) * 12), by = py + Math.max(0, h - 26); for (let i = 0; i < 6; i++) P(g, Math.round(lerp(ppx + WAVE_HAND[0], bx + 4, i / 6)), Math.round(lerp(ppy + WAVE_HAND[1], by + 4, i / 6)), "#c8a070"); blit(g, brushSpr(), bx, by); }
  else if (t < 3.6) for (let i = 0; i < 3; i++) sparkle(g, px + 6 + i * 16, py + 10 + (i % 2) * 20, "#c8f4fb", i === 1);
}

// ================= 8 · Vex trên mái nhà, máy tính bảng hiện bảng Style Chart =================
function skyline(W, t) {   // dãy toà nhà xa dưới chân, cửa sổ sáng vàng/hồng, ánh neon dưới phố là dải màu đặc
  return sprite("sky5-" + W, W, CH, (tt) => {
    for (let i = 0, x = -6; x < W + 10; i++) {
      const w = 22 + Math.round(hash(i) * 26), top = 90 + Math.round(hash(i + 7) * 46), c = ["#41367a", "#4a3d88", "#3a3170"][i % 3], r = ramp(c);
      R(tt, x, top, w, CH - top, r.b); R(tt, x, top, w, 1, r.l);
      for (let y = top + 5, row = 0; y < 170; y += 8, row++) for (let xx = x + 3, col = 0; xx < x + w - 4; xx += 6, col++) if ((i + row * 3 + col) % 4) R(tt, xx, y, 3, 4, (row + col + i) % 5 ? "#ffd98a" : "#ffb8d8");
      x += w + 2;
    }
    for (let y = 150; y < 170; y += 4) R(tt, 0, y, W, 2, y % 8 ? "rgba(255,143,200,.35)" : "rgba(127,227,239,.35)");
  }, 0);
}
function tabletSpr() { return sprite("tab5", 16, 11, (t) => { const s = ramp(SILVER); box(t, 0, 0, 16, 11, s); R(t, 2, 2, 12, 7, "#2e2560"); R(t, 3, 3, 6, 1, CYAN); R(t, 3, 5, 9, 1, CYAN); R(t, 3, 7, 7, 1, GOLD); }, 2); }
function chartPanel(g, x, y, t) {   // khung phóng to màn máy tính bảng: STYLE CHART, #1 VIRTUAL REALM (xanh ngọc), #2 LANTERN TIDE GALA (ngọc trai, vàng)
  const w = 124, h = 52, fr = ramp(SILVER);
  box(g, x, y, w, h, fr); R(g, x + 3, y + 3, w - 6, h - 6, "#2e2560");
  R(g, x + 3, y + 3, w - 6, 11, "#6a4ac0");
  for (let i = 0; i < 3; i++) R(g, x + 7 + i * 3, y + 10 - i * 2, 2, 2 + i * 2, CYAN);
  txt(g, "STYLE CHART", x + 20, y + 6, "#ffffff", 1);
  const blink = Math.floor(t * 3) % 2;
  R(g, x + 6, y + 18, w - 12, 12, "#3a3170"); R(g, x + 6, y + 18, 2, 12, CYAN);
  txt(g, "#1 VIRTUAL REALM", x + 11, y + 21, CYAN, 1);
  R(g, x + 6, y + 33, w - 12, 12, "#3a3170"); R(g, x + 6, y + 33, 2, 12, GOLD);
  txt(g, "#2 LANTERN TIDE GALA", x + 11, y + 36, PEARL, 1);
  if (blink) { R(g, x + w - 12, y + 22, 1, 5, CYAN); R(g, x + w - 14, y + 23, 5, 1, CYAN); P(g, x + w - 12, y + 21, "#ffffff"); }   // mũi tên lên
  // đuôi khung chỉ về máy tính bảng
  for (let i = 0; i < 6; i++) R(g, x - i, y + h - 14 + i, 1, 6 - i, SILVER);
}
function shotVex(g, W, t) {
  nightSky(g, W, t, 120);
  const rise = Math.round(step(ease(t / 1.4), 8) * 10);
  blit(g, skyline(W, t), 0, 10 - rise);
  // mái nhà: gờ tường thấp + lan can crôm
  const ry = 150, rf = ramp("#4a3f7a");
  R(g, 0, ry, W, CH - ry, rf.b); R(g, 0, ry, W, 2, rf.l); for (let x = 0; x < W; x += 24) R(g, x, ry + 2, 1, CH, rf.d);
  const m = ramp(SILVER); R(g, 0, ry - 18, W * 0.32, 2, m.b); for (let x = 4; x < W * 0.32; x += 14) R(g, x, ry - 18, 2, 18, m.d);
  const vx = Math.round(W * 0.3), look = t > 2.2;
  const vp = vex(look ? "L" : "N", look ? { pose: "teacup", expr: { eyes: "half", mouth: "smile", brows: "up", extras: [] } } : { pose: "teacup", expr: { eyes: "normal", mouth: "neutral", brows: "flat", extras: [] } });
  const [px, py] = stand(g, vp, vx, 192);
  blit(g, tabletSpr(), px + CUP_HAND[0] - 2, py + CUP_HAND[1] - 8);
  // áo khoác bay nhẹ trong gió: vài điểm bạc sau vai
  if (Math.floor(t * 4) % 2) { R(g, px + 52, py + 60, 3, 1, SILVER); R(g, px + 54, py + 63, 2, 1, SILVER); }
  if (t > 0.8) chartPanel(g, Math.min(W - 130, vx + 40), 26, t);
  if (look && t < 2.8) sparkle(g, px + 44, py + 36, "#aef0f8", true);   // kính một mắt loé số
}

// ================= 9 · xe buýt đêm dừng, Lina bước xuống, neon hắt hồng + xanh lên người =================
function busSpr() {   // xe buýt đêm lilac nhìn ngang, cửa trước mở, cửa sổ sáng kem, biển NIGHT
  return sprite("bus5", 150, 76, (t) => {
    const b = ramp("#c9b6ff"), d = ramp("#3a3164"), w = ramp(CREAM);
    box(t, 0, 4, 150, 62, b); R(t, 2, 6, 146, 2, b.h); R(t, 0, 50, 150, 6, b.d); R(t, 0, 56, 150, 2, ramp(PINK).b);
    for (let x = 6; x < 108; x += 26) { box(t, x, 14, 22, 22, w); R(t, x + 2, 16, 18, 3, w.h); }
    box(t, 112, 12, 30, 44, d); R(t, 114, 14, 26, 40, "#ffe9b8"); R(t, 126, 14, 2, 40, "#e8c890");   // cửa mở, trong sáng
    R(t, 116, 52, 24, 3, b.d);
    box(t, 140, 8, 10, 40, ramp("#bcd8f8")); R(t, 142, 12, 6, 2, "#ffffff");   // kính chắn gió
    box(t, 4, 0, 50, 10, d); pixText(t, "NIGHT", 9, 2, STAR, 1);
    box(t, 146, 44, 4, 6, ramp(STAR));
    for (const x of [30, 120]) { E(t, x, 66, 10, 10, "#2a2450"); E(t, x, 66, 4, 4, SILVER); }
  }, 2);
}
function stopSpr() { return sprite("stop5", 18, 80, (t) => { const m = ramp(SILVER); R(t, 8, 18, 2, 62, m.b); box(t, 0, 0, 18, 18, ramp("#6a62c0")); R(t, 4, 6, 10, 6, "#ffffff"); R(t, 5, 12, 2, 2, "#3a3164"); R(t, 11, 12, 2, 2, "#3a3164"); box(t, 2, 30, 14, 18, ramp(PEARL)); for (let y = 33; y < 46; y += 3) R(t, 4, y, 10, 1, "#8a86b0"); }, 2); }
// Lina nhuốm neon: nửa trái màn ửng hồng, nửa phải ửng xanh ngọc (hai vùng màu đặc, không mờ)
const TINT = new Map();
function tinted(src, key) {
  if (TINT.has(key)) return TINT.get(key);
  const c = document.createElement("canvas"); c.width = PW; c.height = PH; const g = c.getContext("2d"); g.drawImage(src, 0, 0);
  const im = g.getImageData(0, 0, PW, PH), d = im.data;
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
    const i = (y * PW + x) * 4; if (!d[i + 3]) continue;
    const [tr, tg, tb, a] = x < 30 ? [255, 120, 200, 0.22] : x > 42 ? [110, 230, 245, 0.22] : [0, 0, 0, 0];
    d[i] = Math.round(d[i] * (1 - a) + tr * a); d[i + 1] = Math.round(d[i + 1] * (1 - a) + tg * a); d[i + 2] = Math.round(d[i + 2] * (1 - a) + tb * a);
  }
  g.putImageData(im, 0, 0); TINT.set(key, c); return c;
}
function shotLina(g, W, t, look) {
  const cam = 0;
  streetAt(g, W, t, cam);
  // xe tới từ trái, khựng lại theo bậc, đứng yên
  const arrive = step(ease(Math.min(1, t / 1.1)), 10), bx = Math.round(lerp(-170, -24, arrive)), by = 192 - 76 + 4;
  blit(g, stopSpr(), bx + 150 + 4, 112);
  blit(g, busSpr(), bx, by);
  if (t < 1.1) for (let i = 0; i < 3; i++) R(g, bx - 8 - i * 6, by + 30 + i * 10, 6, 1, "#ffffff");
  if (t < 1.4) return;
  // Lina hiện ở cửa xe rồi bước xuống vỉa hè, sang phải
  const k = step(ease((t - 1.4) / 1.4), 6), door = bx + 126, lx = Math.round(lerp(door, 196, k)), gy = Math.round(lerp(186, 192, Math.min(1, k * 3)));
  const walking = k < 1, f = walking ? Math.floor(t * 8) % 4 : 1, up = t > 3;
  const key = JSON.stringify(look || {}) + (walking ? "w" + f : up ? "u" : "s");
  const lp = person("l5" + key, walking ? { ...look, walk: f, dir: 1, expr: "smile" } : { ...look, expr: up ? { eyes: "wide", mouth: "small", brows: "up", extras: ["blush"] } : "smile" });
  stand(g, { c: tinted(lp.c, key), foot: lp.foot }, lx, gy);
  if (up && t < 3.8) { sparkle(g, lx + 16, 40, "#fff6c8", true); sparkle(g, lx - 14, 56, PINK); }
}

// ---------- ghép cảnh ----------
const SHOT_FN = { gate: shotGate, roxy: shotRoxy, momo: shotMomo, suri: shotSuri, nova: shotNova, capsule: shotCapsule, poster: shotPoster, vex: shotVex, lina: shotLina };
/** Vẽ một khung hình cảnh mở đầu Chapter 5 vào g (rộng W, cao CH) ở giây t. look = bộ đồ Lina đang mặc. */
export function drawOpening5(g, W, t, look) {
  g.imageSmoothingEnabled = false;
  const tt = Math.min(t, T_STOP), sh = SHOTS.find(([, a, b]) => tt >= a && tt < b) || SHOTS[SHOTS.length - 1];
  g.save(); g.beginPath(); g.rect(0, 0, W, CH); g.clip();
  SHOT_FN[sh[0]](g, W, tt - sh[1], look);
  g.restore();
  // chuyển cảnh: tối xuống rồi sáng lên trong 0,24 giây quanh mỗi chỗ cắt (4 bậc)
  for (let i = 1; i < SHOTS.length; i++) {
    const d = Math.abs(t - SHOTS[i][1]);
    if (d < 0.24) { g.fillStyle = `rgba(30,22,64,${(Math.ceil((1 - d / 0.24) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  }
  if (t < 0.3) { g.fillStyle = `rgba(30,22,64,${(Math.ceil((1 - t / 0.3) * 4) / 4).toFixed(2)})`; g.fillRect(0, 0, W, CH); }
  if (t >= T_FADE) { const a = Math.min(1, Math.floor((t - T_FADE) / (T_TITLE - T_FADE) * 6) / 6); g.fillStyle = `rgba(30,22,64,${a})`; g.fillRect(0, 0, W, CH); }
}
/** Vẽ trước người và phố (gọi lúc chờ chạm) để lúc chiếu khỏi khựng. */
export function warmOpening5(look) {
  LIT(); DARK();
  person("roxyN", { ...roxyLook(), pose: "wave", expr: "smile" });
  person("momoW", { ...POP_KEEPER, pose: "wave", expr: "happy" });
  vex("N", { pose: "teacup", expr: { eyes: "normal", mouth: "neutral", brows: "flat", extras: [] } });
  void look;
}
