// Hình máy gacha đặc biệt Maison Pearl ở sảnh toà kính (luật ở song/gacha.js). Vẽ lại 08/12 theo tờ ref 58–62
// (tham-khao/lo-trinh/58-may-maison-pearl.png … 62-xem-set-doi-manh.png), luật vẽ chung thiet-ke/luat-ve-chung.md.
// Máy: đèn lồng vàng trên nóc, vỏ sò ngọc trai xoè, bầu kính đầy ngọc nhiều màu, thân xanh đêm viền vàng loe xuống đế,
// màn nhỏ hình vỏ sò, tay quay vàng núm ngọc bên trái, khay vỏ sò đệm hồng bên phải. Chưa mở khoá banner thì phủ vải ngà.
// Một hình 26 × 44 dùng chung: ngoài phố vẽ đúng cỡ (sau kính sảnh), trong bảng máy phóng to.
// Kèm: viên ngọc 4 độ hiếm, vương miện, vé, mảnh, nền sân khấu nhung và màn quay (viên ngọc rơi vào vỏ sò rồi mở).
import { R, P, E, ramp, put, ball } from "./ve.js";

export const MW = 26, MH = 44;
export const MACHINE_X = 1146, MACHINE_FOOT = 156;   // góc trái, chân máy trên phố Glass Office (bản vẽ mới; chỗ chậu cây trong sảnh)
const GOLD = ramp("#f2c444"), AMBER = ramp("#ffc878"), NAVY = ramp("#3a4090"), PEARL = ramp("#e9ecff"), CLOTH = ramp("#f4ead8");
const SHELL = ramp("#f6e8f4"), PINK = ramp("#ff9fc0"), GLASS = ramp("#dfe4ff");
const PEARLS = ["#ff9fc0", "#6fd6d0", "#ffe27a", "#a58cff", "#fff6ea", "#bfe8ff"];
export const RARITY_COL = { gift: "#f4ead8", common: "#6fd6d0", rare: "#a58cff", set: "#ff9fc0" };

// vỏ sò xoè (nửa trên): tâm (cx, cy), bán kính rx × ry, n múi; múi xen sáng / gốc, gân tối, mép lượn sóng
function fan(t, cx, cy, rx, ry, n, r = SHELL, rim = null) {
  for (let y = Math.floor(cy - ry); y < cy; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, q = dx * dx + dy * dy;
    if (q > 1 || dy >= 0) continue;
    const a = Math.atan2(-dy, dx) / Math.PI * n, s = Math.floor(a), f = a - s;
    if (q > 0.8 && f > 0.38 && f < 0.62) continue;                  // khía giữa hai múi ở mép
    const rib = f < 0.12 || f > 0.88;
    P(t, x, y, rib ? r.d : q > 0.82 ? (rim || r.b) : s % 2 ? r.b : r.l);
  }
}
function body(t, lit) {
  // đèn lồng trên nóc
  R(t, 12, 0, 2, 1, GOLD.d); R(t, 11, 1, 4, 1, GOLD.b); R(t, 10, 2, 6, 1, GOLD.l);
  R(t, 11, 3, 4, 4, GOLD.d); R(t, 12, 3, 2, 4, lit ? "#fff2b8" : "#b9b4d8"); if (lit) P(t, 12, 3, "#ffffff");
  R(t, 11, 7, 4, 1, GOLD.b);
  // vỏ sò xoè sau bầu kính
  fan(t, 13, 18, 13, 11, 7, SHELL, GOLD.l);
  // bầu kính: vành kính tối hơn, lòng kính sáng, ngọc chất đầy hai phần ba dưới
  E(t, 13, 22, 10.5, 9, GLASS.d); E(t, 13, 21.5, 9.5, 8, GLASS.b);
  const inGlobe = (x, y) => ((x + 0.5 - 13) / 9.3) ** 2 + ((y + 0.5 - 21.5) / 7.8) ** 2 <= 1;
  let i = 0;
  for (let y = 19; y <= 28; y += 3) for (let x = 3 + ((y / 3) % 2 ? 1 : 0); x <= 22; x += 3) {
    if (!inGlobe(x, y) || !inGlobe(x + 2, y + 2)) continue;
    const c = ramp(PEARLS[(i++ * 5 + y) % PEARLS.length]);
    R(t, x, y, 3, 3, c.b); P(t, x, y + 1, c.l); P(t, x + 1, y, c.h); P(t, x + 2, y + 1, c.d); P(t, x + 1, y + 2, c.d); for (const [a, b] of [[0, 0], [2, 0], [0, 2], [2, 2]]) P(t, x + a, y + b, c.dd);
  }
  R(t, 6, 16, 3, 1, "#ffffff"); R(t, 5, 17, 1, 2, "#ffffff"); P(t, 5, 19, GLASS.h);
  R(t, 12, 13, 2, 2, PEARL.h); P(t, 13, 14, PEARL.d);               // ngọc đính giữa vỏ sò
  // cổ vàng + ngọc đính
  R(t, 6, 30, 14, 2, GOLD.b); R(t, 6, 30, 14, 1, GOLD.l); R(t, 12, 30, 2, 2, PEARL.h); P(t, 13, 31, PEARL.d);
  // thân xanh đêm loe xuống, viền vàng hai bên
  for (let y = 32; y < 42; y++) {
    const w = 8 + Math.floor((y - 32) * 0.35), x0 = 13 - w, x1 = 13 + w;
    R(t, x0, y, x1 - x0, 1, NAVY.b); P(t, x0 + 1, y, NAVY.l); R(t, x1 - 3, y, 2, 1, NAVY.d); P(t, x0, y, GOLD.d); P(t, x1 - 1, y, GOLD.b);
  }
  // màn nhỏ hình vỏ sò
  R(t, 8, 33, 10, 5, GOLD.b); R(t, 9, 34, 8, 3, lit ? "#c9b6ff" : "#2e3274");
  if (lit) { R(t, 12, 34, 2, 1, PINK.l); R(t, 11, 35, 4, 1, PINK.b); R(t, 12, 36, 2, 1, PINK.d); P(t, 9, 34, "#fff6d0"); P(t, 16, 34, "#fff6d0"); }
  // khe bỏ vé
  R(t, 10, 38, 6, 2, GOLD.d); R(t, 11, 39, 4, 1, "#1e1f4a");
  // biển tên vàng
  R(t, 7, 41, 12, 1, GOLD.l); R(t, 10, 41, 6, 1, GOLD.h);
  // đế vàng
  R(t, 2, 42, 22, 2, GOLD.d); R(t, 2, 42, 22, 1, GOLD.b); R(t, 3, 42, 4, 1, GOLD.h);
  // tay quay vàng, núm ngọc
  R(t, 4, 34, 2, 5, GOLD.b); P(t, 4, 34, GOLD.l); R(t, 2, 33, 3, 1, GOLD.d);
  R(t, 0, 30, 3, 3, PEARL.b); P(t, 0, 30, PEARL.h); P(t, 2, 32, PEARL.d);
  // khay vỏ sò bên phải, đệm hồng
  fan(t, 22.5, 37, 3.5, 3.5, 3, SHELL);
  R(t, 19, 37, 7, 1, PINK.b); R(t, 19, 38, 7, 1, GOLD.b); R(t, 20, 39, 5, 1, GOLD.d);
}
function closedSign(t) {
  // biển "đóng cửa" treo trên tay quay: tấm kem nhỏ, dòng chữ mận
  P(t, 3, 36, GOLD.d); R(t, 0, 37, 6, 4, "#fff6ea"); R(t, 1, 38, 4, 1, "#a0506a"); R(t, 1, 39, 3, 1, "#c98aa0");
}
function cloth(t) {
  // tấm vải ngà phủ hình chuông, nếp rủ, dải ruy băng vàng thắt nơ, tua hai bên, thẻ "sắp ra mắt"
  for (let y = 2; y < 44; y++) {
    const w = y < 12 ? Math.sqrt(Math.max(0, 1 - ((y - 12) / 10) ** 2)) * 9 : Math.min(13, 9 + (y - 12) * 0.14);
    const x0 = Math.round(13 - w), x1 = Math.round(13 + w);
    R(t, x0, y, x1 - x0, 1, CLOTH.b); P(t, x0 + 1, y, CLOTH.l); P(t, x1 - 1, y, CLOTH.d);
  }
  for (const [x, y0] of [[7, 14], [11, 19], [15, 19], [19, 14]]) for (let y = y0; y < 43; y++) P(t, x + ((y >> 3) & 1), y, CLOTH.d);
  R(t, 6, 5, 3, 2, CLOTH.h); R(t, 0, 43, 26, 1, CLOTH.dd);
  R(t, 5, 17, 16, 2, GOLD.b); R(t, 5, 17, 16, 1, GOLD.l);          // dải ruy băng
  R(t, 9, 15, 3, 2, GOLD.b); R(t, 14, 15, 3, 2, GOLD.b); R(t, 12, 16, 2, 3, GOLD.d); P(t, 12, 16, PEARL.h);   // nơ + ngọc
  for (const x of [5, 20]) { R(t, x, 19, 1, 4, GOLD.d); R(t, x - 1, 23, 3, 2, GOLD.b); }   // tua
  R(t, 8, 25, 10, 6, "#fff6ea"); R(t, 8, 25, 10, 1, GOLD.b); R(t, 9, 27, 8, 1, "#8a6a7a"); R(t, 10, 29, 6, 1, "#c9a7b7");   // thẻ
}
const cache = new Map();
// hình máy (canvas, có viền tự động); covered: phủ vải; lit: đèn sáng (máy đang mở); sign: treo biển đóng cửa
export function machineSprite(covered, lit, sign = false) {
  const k = (covered ? "c" : "m") + (lit ? 1 : 0) + (sign ? "s" : "");
  if (cache.has(k)) return cache.get(k);
  const c = document.createElement("canvas"); c.width = MW + 4; c.height = MH + 4;
  const g = c.getContext("2d"); g.translate(2, 2);
  put(g, MW, MH, (t) => { if (covered) cloth(t); else { body(t, lit); if (sign) closedSign(t); } }, { M: 2 });
  cache.set(k, c); return c;
}
// vẽ ngoài phố (cam: camera của phố). Máy mở thì đèn lồng chớp + sao lấp lánh.
export function drawMachineStreet(g, cam, now, covered, lit) {
  const sx = MACHINE_X - cam;
  if (sx < -30 || sx > g.canvas.width + 30) return;
  g.drawImage(machineSprite(covered, lit && Math.floor(now / 600) % 2 === 0), sx - 2, MACHINE_FOOT - MH - 2);
  if (!lit) return;
  [[-2, 8], [MW + 1, 14], [MW - 2, 1]].forEach(([dx, dy], i) => {
    const p = ((now + i * 650) % 1950) / 1950, n = p < 0.4 ? Math.round(Math.sin((p / 0.4) * Math.PI) * 2) : 0;
    if (!n) return;
    const x = sx + dx, y = MACHINE_FOOT - MH + dy;
    g.fillStyle = "#fff6b0"; g.fillRect(x - n, y, n * 2 + 1, 1); g.fillRect(x, y - n, 1, n * 2 + 1);
  });
}
// vẽ phóng to lên một canvas (bảng máy)
export function paintMachine(cv, covered, lit, scale = 4, sign = false) {
  const s = machineSprite(covered, lit, sign);
  cv.width = s.width * scale; cv.height = s.height * scale;
  const g = cv.getContext("2d"); g.imageSmoothingEnabled = false; g.clearRect(0, 0, cv.width, cv.height);
  g.drawImage(s, 0, 0, cv.width, cv.height);
}

// ---------- hình nhỏ: ngọc, vương miện, vé, mảnh ----------
const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
function sprite(key, w, h, fn, M = 1) {
  if (cache.has(key)) return cache.get(key);
  const c = mk(w + 2 * M, h + 2 * M), g = c.getContext("2d"); g.translate(M, M);
  put(g, w, h, fn, { M });
  cache.set(key, c); return c;
}
function star4(t, x, y, n, c) { R(t, x - n, y, 2 * n + 1, 1, c); R(t, x, y - n, 1, 2 * n + 1, c); }
// viên ngọc đường kính d; kind: gift / common / rare / set / blank (ngọc trắng chưa lộ màu)
export function pearlSprite(kind, d = 12) {
  return sprite("p" + kind + d, d, d, (t) => {
    const r = d / 2, col = kind === "blank" ? "#f4f0ff" : kind === "set" ? "#ffe27a" : RARITY_COL[kind];
    ball(t, r - 0.5, r - 0.5, r - 0.5, r - 0.5, ramp(col));
    if (kind === "set") { t.save(); t.beginPath(); t.rect(0, 0, d, Math.round(d * 0.5)); t.clip(); ball(t, r - 0.5, r - 0.5, r - 0.5, r - 0.5, PINK); t.restore(); }
    if (kind === "rare" && d >= 9) star4(t, Math.round(r), Math.round(r), Math.max(1, Math.round(d / 8)), "#ffffff");
    R(t, Math.round(d * 0.25), Math.round(d * 0.22), Math.max(1, Math.round(d / 7)), Math.max(1, Math.round(d / 10)), "#ffffff");
  });
}
export function crownSprite(s = 1) {
  return sprite("crown" + s, 11 * s, 7 * s, (t) => {
    t.scale(s, s);
    R(t, 0, 2, 11, 5, GOLD.b); R(t, 0, 6, 11, 1, GOLD.d); R(t, 0, 2, 1, 4, GOLD.l);
    for (const x of [0, 5, 10]) R(t, x, 0, 1, 2, GOLD.b);
    t.clearRect(2, 2, 2, 1); t.clearRect(7, 2, 2, 1);
    P(t, 5, 0, "#ffffff"); R(t, 5, 3, 1, 2, PINK.b); P(t, 2, 4, "#c9b6ff"); P(t, 8, 4, "#c9b6ff"); R(t, 1, 5, 9, 1, GOLD.h);
  });
}
export function ticketSprite() {
  return sprite("ticket", 16, 10, (t) => {
    R(t, 0, 1, 16, 8, "#fff2c8"); R(t, 1, 0, 14, 10, "#fff2c8"); t.clearRect(0, 4, 1, 2); t.clearRect(15, 4, 1, 2);
    R(t, 1, 8, 14, 1, GOLD.d); R(t, 1, 1, 14, 1, "#fffbe8"); R(t, 11, 2, 1, 6, GOLD.b);
    E(t, 6, 5, 2.5, 2.5, PEARL.b); P(t, 5, 4, "#ffffff"); P(t, 6, 6, PEARL.d);
  });
}
export function shardSprite() {
  return sprite("shard", 10, 9, (t) => {
    const c = ramp("#d6b8ff");
    for (let y = 0; y < 9; y++) { const a = Math.abs(4 - y), x0 = 1 + Math.floor(a * 0.6), x1 = 9 - Math.floor(a * 0.4); R(t, x0, y, x1 - x0, 1, y < 4 ? c.l : c.b); }
    R(t, 3, 2, 2, 1, "#ffffff"); P(t, 3, 3, "#fff0fa"); R(t, 5, 6, 3, 1, c.d); P(t, 6, 3, PINK.l);
  });
}
export function lockSprite() {
  return sprite("lock", 8, 9, (t) => { R(t, 2, 0, 4, 1, "#7a7898"); R(t, 1, 1, 1, 3, "#7a7898"); R(t, 6, 1, 1, 3, "#7a7898"); R(t, 0, 4, 8, 5, "#a7a5c4"); R(t, 3, 5, 2, 2, "#5a5878"); });
}
export function checkSprite() {
  return sprite("check", 11, 9, (t) => { for (let i = 0; i < 3; i++) R(t, i, 4 + i, 2, 2, GOLD.b); for (let i = 0; i < 7; i++) R(t, 3 + i, 6 - i, 2, 2, GOLD.l); R(t, 9, 0, 2, 1, GOLD.h); });
}
// cuộn vải nhỏ (quà nhỏ): màu tấm vải a, viền b
export function fabricSprite(a, b) {
  return sprite("fab" + a, 18, 14, (t) => {
    const c = ramp(a); R(t, 2, 2, 14, 9, c.b); R(t, 2, 2, 14, 2, c.l); R(t, 2, 9, 14, 2, c.d);
    E(t, 3, 6.5, 2.5, 4.5, c.l); E(t, 3, 6.5, 1.2, 2, b);
    for (let x = 4; x < 16; x += 3) P(t, x, 11, c.dd);
    R(t, 8, 11, 8, 2, c.b); R(t, 8, 13, 8, 1, c.d);                  // mép vải buông
  });
}
const urls = new Map();
// dataURL cho thẻ <img> trong bảng máy
export function spriteURL(key, fn) { if (!urls.has(key)) urls.set(key, fn().toDataURL()); return urls.get(key); }

// ---------- nền sân khấu nhung + màn quay ----------
export const SW = 192, SH = 96;
function stageBg(g, w = SW, h = SH) {
  R(g, 0, 0, w, h, "#2b2f6b");
  E(g, w / 2, h * 0.78, w * 0.34, h * 0.2, "#363b80");
  E(g, w / 2, h * 0.78, w * 0.26, h * 0.13, "#3d4390");
  for (let x = 0; x < w; x += 7) for (let y = (x * 5) % 11; y < h * 0.62; y += 13) P(g, x + 3, y + 2, "#3a3f86");   // nhung lấm tấm
  // rèm tím hai bên + tua vàng
  for (const [x0, dir] of [[0, 1], [w - 1, -1]]) {
    for (let i = 0; i < 18; i++) {
      const bot = h - Math.round(Math.sin(((i + 1) / 19) * Math.PI) * 10) - (i > 12 ? (i - 12) * 6 : 0);
      R(g, x0 + dir * i, 0, 1, bot, i % 5 === 0 ? "#4a3d86" : i % 5 === 2 ? "#7a68c0" : "#6152a8");
    }
    const tx = dir > 0 ? 14 : w - 17;
    R(g, tx, 34, 4, 3, GOLD.b); R(g, tx + 1, 37, 2, 6, GOLD.d); R(g, tx, 43, 4, 2, GOLD.b);
  }
  // dây ngọc trai võng trên đầu
  for (let x = 6; x < w - 6; x += 4) { const y = 4 + Math.round(Math.sin((x / w) * Math.PI) * 9); R(g, x, y, 2, 2, "#f4f0ff"); P(g, x, y, "#ffffff"); }
}
const STAGE = new Map();
export function stageURL(w = SW, h = SH) {
  const k = w + "x" + h; if (STAGE.has(k)) return STAGE.get(k);
  const c = mk(w, h); stageBg(c.getContext("2d"), w, h); const u = c.toDataURL(); STAGE.set(k, u); return u;
}
// tia sáng khối (không nhoè): n tia quanh (cx, cy) từ r1 tới r2, xoay theo rot
function rays(g, cx, cy, r1, r2, n, col, rot = 0) {
  g.fillStyle = col;
  for (let k = 0; k < n; k++) {
    const a = rot + (k / n) * Math.PI * 2, L = k % 2 ? r2 * 0.75 : r2;
    for (let s = r1; s < L; s += 1) g.fillRect(Math.round(cx + Math.cos(a) * s), Math.round(cy + Math.sin(a) * s), 2, 2);
  }
}
function spark(g, x, y, n, c) { g.fillStyle = c; g.fillRect(x - n, y, 2 * n + 1, 1); g.fillRect(x, y - n, 1, 2 * n + 1); }
const clamSprite = () => sprite("clam", 40, 30, (t) => {
  fan(t, 20, 19, 19, 18, 9, SHELL, PINK.l);                        // nửa trên xoè sau lưng viên ngọc
  E(t, 20, 22, 18, 7, GOLD.b); E(t, 20, 21, 17, 5, PINK.b); E(t, 20, 20, 14, 3, PINK.l);   // nửa dưới: vành vàng, đệm hồng
  R(t, 6, 26, 28, 1, GOLD.d);
});
const RAY_COL = { gift: "#fff6ea", common: "#6fd6d0", rare: "#c9b6ff", set: "#ffd86b" };
const ORDER = { set: 0, rare: 1, common: 2, gift: 3 };
// màn quay trên canvas cv (SW × SH, phóng to bằng CSS). kinds: độ hiếm từng lượt (gift/common/rare/set).
// Một lượt: viên ngọc trắng rơi vào vỏ sò, lắc, rồi nổ sáng theo màu độ hiếm. Nhiều lượt: ngọc rơi vào khay 2 hàng, rồi lộ màu cùng lúc.
// Trả về hàm dừng. done() gọi khi chạy xong.
export function playSpin(cv, kinds, done) {
  cv.width = SW; cv.height = SH;
  const g = cv.getContext("2d"); g.imageSmoothingEnabled = false;
  const bg = mk(SW, SH); stageBg(bg.getContext("2d"));
  const best = [...kinds].sort((a, b) => ORDER[a] - ORDER[b])[0] || "gift", one = kinds.length === 1;
  const END = one ? (best === "set" ? 2300 : 1900) : 2300;
  let t0 = 0, raf = 0, over = false;
  const frame = (now) => {
    if (!t0) t0 = now; const t = now - t0;
    g.drawImage(bg, 0, 0);
    if (one) {
      const cx = SW / 2, foot = 82, clam = clamSprite();
      g.drawImage(clam, cx - clam.width / 2, foot - clam.height + 2);
      const pd = 16, landY = foot - 14 - pd / 2;
      let x = cx, y = landY;
      if (t < 450) { const p = t / 450; y = -pd + (landY + pd) * p * p; }
      else if (t < 1150) { x += Math.round(Math.sin((t - 450) / 45) * 2); if (t < 560) y -= Math.round(Math.sin(((t - 450) / 110) * Math.PI) * 3); }
      const lit = t >= 1150;
      if (lit) {
        rays(g, cx, landY, 13, best === "set" ? 46 : 36, best === "set" ? 16 : 12, RAY_COL[best], (t - 1150) / 1400);
        if (best === "set") { const cr = crownSprite(2); g.drawImage(cr, cx - cr.width / 2, landY - 24); }
      }
      if (t > 600) [[-22, -10], [20, -16], [-14, 8], [24, 4], [0, -24]].forEach(([dx, dy], i) => {
        const p = ((t + i * 230) % 900) / 900, n = p < 0.5 ? Math.round(Math.sin(p * 2 * Math.PI) * 3) : 0;
        if (n > 0) spark(g, cx + dx, landY + dy, n, lit ? RAY_COL[best] : "#fff6d0");
      });
      const ps = pearlSprite(lit ? best : "blank", pd);
      g.drawImage(ps, Math.round(x - ps.width / 2), Math.round(y - ps.height / 2));
    } else {
      // khay nhung dài viền vàng, 2 hàng × 5 chỗ
      R(g, 34, 44, 124, 42, GOLD.d); R(g, 35, 45, 122, 40, GOLD.b); R(g, 37, 47, 118, 36, "#3a3f86"); R(g, 37, 64, 118, 1, "#2e3274");
      const lit = t >= 1350;
      kinds.slice(0, 10).forEach((k, i) => {
        const col = i % 5, row = Math.floor(i / 5), cx = 52 + col * 22, cy = 56 + row * 18, start = i * 95, p = Math.min(1, Math.max(0, (t - start) / 260));
        if (p <= 0) return;
        const y = -10 + (cy + 10) * p * p;
        if (lit && i === kinds.indexOf(best) && ORDER[k] <= 1) rays(g, cx, cy, 7, 16, 10, RAY_COL[k], (t - 1350) / 1200);
        const ps = pearlSprite(lit ? k : "blank", 12);
        g.drawImage(ps, Math.round(cx - ps.width / 2), Math.round(y - ps.height / 2));
      });
      if (lit && best === "set") { const cr = crownSprite(1), i = kinds.indexOf("set"); g.drawImage(cr, 52 + (i % 5) * 22 - 6, 56 + Math.floor(i / 5) * 18 - 16); }
    }
    if (t >= END) { over = true; done(); return; }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => { if (over) return; over = true; cancelAnimationFrame(raf); done(); };
}
