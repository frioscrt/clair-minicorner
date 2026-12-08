// Vẽ quầy nước ép của Coral trên Boho Beach cho ca ở quầy (Fashionista C3.3 phần 2, 08/12/2026), chế độ ?shift=1&bar=juice.
// Cùng khung 480 × 270 và cùng chỗ đứng với quán Mira (quan.js): Lina sau quầy bên trái, khách xếp hàng bên phải.
// Quầy giống quầy ngoài phố Boho (Fashionista song/mo-dau-3.js, tờ 46): mái lá, bảng CORAL'S JUICE BAR, mặt quầy mây đan,
// tua macramé, dây đèn trái cây. Sau quầy là biển, xa xa Coral đang lướt sóng (Coral đi lướt 9:00–12:00 khi Lina đứng quầy).
// Món làm xong lấy hình của Fashionista (song/ve-mon.js foodIcon) cho giống hệt món Lina gọi khi làm khách.
// Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật (put), trời và biển tô từng dải, không chuyển màu mượt.
import { R, P, E, ramp, box, ball, put } from "../fashionista/song/ve.js";
import { pixText, pixWidth } from "../fashionista/song/pho.js";
import { thatch } from "../fashionista/song/pho-4.js";
import { foodIcon } from "../fashionista/song/ve-mon.js";
import { coralApron } from "../fashionista/song/mo-dau-3.js";
import { drawLina } from "../fashionista/lina-hd.js";
import { QW, QH, COUNTER_Y, CUP_SPOT } from "./quan.js";
import { DRINKS } from "./mon.js";
import { setCupArt } from "./ve-mon.js";
import { W, H, miraLook } from "./nguoi.js";

const SAND = "#f3dcb0", WET = "#e2c592", STRAW = "#e8c07a", DRIFT = "#b89470", CORAL = "#ff8f7a", MINT = "#9fe0c0", TEAL = "#4fb7c3", PLUM = "#5a3a4a";
const Y = COUNTER_Y;
// vẽ một vật cỡ w × h ở (x, y), tự viền theo màu vật (put của Fashionista vẽ ở gốc toạ độ)
function putAt(g, x, y, w, h, fn, o = {}) { g.save(); g.translate(Math.round(x), Math.round(y)); put(g, w, h, fn, { M: 4, ...o }); g.restore(); }
const SHORE = 150;            // mép cát ướt
// trời theo khúc ca (gói B ý 5): 9:00 dịu mát · 10:30 sáng hơn · 12:00 nắng gắt (sau sẽ vẽ lại theo tờ 52)
const SKIES = [
  ["#a9dcf6", "#b4e1f7", "#bfe6f8", "#cbebf9", "#d6effa", "#e1f3fb"],
  ["#93d4f6", "#a2daf7", "#b2e1f8", "#c3e8f9", "#d3eefa", "#e6f6fc"],
  ["#7ccaf4", "#8fd2f5", "#a4dbf7", "#bbe5f9", "#d4effb", "#f2f9fc"],
];
const SEAS = [
  ["#3aa3b0", "#44adb8", "#4fb7c3", "#62c2cb", "#79cfd3"],
  ["#36a8b6", "#42b3c0", "#50bfca", "#66cad2", "#82d8db"],
  ["#32adbd", "#3fb9c7", "#4fc6d1", "#6ad2d9", "#8ee2e2"],
];
const SANDS = ["#f3dcb0", "#f6e0b2", "#f9e5b6"];
let SKY = SKIES[0], SEA = SEAS[0], SAND_NOW = SANDS[0];

// vùng chạm trên quầy [x, y, rộng, cao], rộng hơn hình cho dễ chạm trên điện thoại
// gói B (08/12): thêm máy xay, chanh dây, dứa, khay đồ trang trí trên kệ sau lưng Lina; cup = ly đang cầm trên khay (chạm để chặt dừa / dứa)
export const JSPOTS = {
  bin: [0, 140, 30, 50],
  glass: [118, 126, 32, 64],
  mango: [150, 122, 44, 68],
  melon: [194, 122, 44, 68],
  blender: [238, 108, 30, 82],
  ice: [268, 128, 34, 62],
  coconut: [96, 190, 78, 56],
  passion: [178, 192, 50, 54],
  pine: [234, 184, 62, 62],
  cup: [50, 138, 40, 44],
  umbrella: [8, 40, 36, 42],
  lime: [46, 40, 34, 42],
  mint: [82, 40, 36, 42],
};
export const JUICE_PARTS = ["mango", "melon", "ice", "passion"];
// trái cây lăn ra quầy (xếp lại) và vết ly ướt (lau): vùng chạm
export const SPILL_RECT = [94, 150, 26, 22];
export const ringRect = (x) => [x - 8, 166, 18, 14];
export const shellRect = (sh) => [sh.x - 20, sh.y - 18, 40, 32];

// ---------- món: ly cao trong (đang pha) và trái dừa ----------
// ly trong thon dần như ly của Fashionista, nước vàng xoài / hồng dưa hấu, đá viên, miếng trái cây chưa xay
const GLASS = ramp("#e8f0fb");
function glassShell(g, x, y, h = 18) {
  for (let j = 0; j < h; j++) { const k = Math.floor(j / 6); R(g, x + k, y + j, 16 - 2 * k, 1, GLASS.b); R(g, x + k, y + j, 1, 1, GLASS.o); R(g, x + 15 - k, y + j, 1, 1, GLASS.o); }
  R(g, x + 3, y + h, 10, 1, GLASS.o);
  R(g, x, y, 16, 1, GLASS.h); R(g, x - 1, y, 1, 1, GLASS.o); R(g, x + 16, y, 1, 1, GLASS.o);
}
function fill(g, x, y, from, to, col) {   // tô nước từ hàng from tới to (tính từ miệng ly)
  const r = ramp(col);
  for (let j = from; j < to; j++) { const k = Math.floor(j / 6); R(g, x + k + 1, y + j, 14 - 2 * k, 1, r.b); R(g, x + k + 1, y + j, 2, 1, r.l); R(g, x + 12 - k, y + j, 2, 1, r.d); }
  R(g, x + 1, y + from, 14, 1, r.h);
}
function cube(g, x, y) { const c = ramp("#d6ecfb"); R(g, x, y, 4, 4, c.b); R(g, x, y, 4, 1, "#ffffff"); R(g, x + 3, y + 1, 1, 3, c.d); }
function chunk(g, x, y, col) { const c = ramp(col); R(g, x, y, 4, 3, c.b); P(g, x, y, c.h); R(g, x + 3, y + 1, 1, 2, c.d); R(g, x, y + 2, 4, 1, c.d); }
// cup = { cup: "glass" | "nut", parts }: đủ món thì vẽ hình món của Fashionista, chưa đủ thì vẽ ly đang pha
// Gói B, vẽ theo tờ 49 (đồ nghề) + tờ 50 (món, từng bước pha). Khung món 24 × 28 như ve-mon của Fashionista; put() tự viền theo màu vật.
// Sinh tố xoài, nước ép dưa hấu giữ hình đã có của Fashionista (tờ 27/46) cho giống món Lina gọi khi làm khách.
const LAYER = { mango: "#ffc23a", melon: "#ff8a9a", passion: "#ffd23a" };
function strawT(t, x0, y0, len, c = "#ff8f7a") {   // ống hút sọc nghiêng sang phải
  const r = ramp(c);
  for (let j = 0; j < len; j++) { const sx = x0 + Math.floor(j / 3), y = y0 + len - 1 - j; R(t, sx, y, 2, 1, (j >> 1) % 2 ? "#ffffff" : r.b); P(t, sx + 1, y, (j >> 1) % 2 ? "#e8e0e8" : r.d); }
}
// ly cao trong (tờ 50): thân thon, các lớp nước chồng từ đáy, vệt sáng trắng bên trái
function tallGlass(t, layers, h = 19) {   // layers = [[số hàng, màu]] tính từ đáy
  const sh = ramp("#e8f0fb"), x = 4, y = 8, rows = [];
  for (const [n, c] of layers) for (let i = 0; i < n; i++) rows.push(c);
  for (let j = 0; j < h; j++) {
    const k = Math.floor(j / 7), x0 = x + k, w = 16 - 2 * k, c = rows[h - 1 - j];
    if (!c) { R(t, x0, y + j, w, 1, sh.b); P(t, x0 + w - 1, y + j, sh.d); continue; }
    const r = ramp(c); R(t, x0, y + j, w, 1, r.b); R(t, x0, y + j, 2, 1, r.l); R(t, x0 + w - 3, y + j, 3, 1, r.d);
    if (!rows[h - j]) R(t, x0 + 1, y + j, w - 2, 1, r.h);   // mặt nước
  }
  R(t, x + 2, y + 2, 1, h - 6, "#ffffff"); R(t, x, y, 16, 1, sh.h);
}
const seeds = (t, pts) => { for (const [i, j] of pts) R(t, i, j, 2, 1, PLUM); };
function iceTop(t, pts) { const c = ramp("#d6ecfb"); for (const [i, j] of pts) { R(t, i, j, 4, 4, c.b); R(t, i, j, 4, 1, "#ffffff"); R(t, i + 3, j + 1, 1, 3, c.d); } }
function limeT(t, x, y) { const l = ramp("#a8dc6a"); E(t, x, y, 4.5, 4.5, l.d); E(t, x, y, 3.5, 3.5, "#eaf7c8"); for (const [i, j] of [[0, -3], [0, 3], [-3, 0], [3, 0]]) R(t, x + Math.min(0, i), y + Math.min(0, j), Math.abs(i) || 1, Math.abs(j) || 1, l.b); P(t, x, y, l.l); }
function coconutT(t, step) {   // dừa: 0 nguyên trái · 1–2 có vết chặt · 3 mở nắp thấy cùi trắng + nước
  const gr = ramp("#7cc25a"), wh = ramp("#fff6ea");
  ball(t, 12, 18, 9, 8.5, gr); R(t, 6, 23, 3, 1, gr.d); R(t, 15, 25, 4, 1, gr.d);
  if (step >= 3) { E(t, 12, 11, 7, 2.5, wh.b); E(t, 12, 11, 5, 1.5, "#bfe8ff"); R(t, 6, 12, 12, 1, wh.d); return; }
  E(t, 12, 9, 3, 2, gr.l); R(t, 11, 6, 2, 2, ramp("#8a6a4a").b);   // chóp
  if (step >= 1) { R(t, 5, 12, 14, 1, gr.dd); R(t, 6, 13, 12, 1, "#e8f6d8"); }   // nhát 1: đường chặt quanh chóp
  if (step >= 2) { R(t, 6, 10, 12, 2, wh.b); R(t, 8, 9, 8, 1, wh.d); E(t, 14, 7, 3, 2, gr.l); }   // nhát 2: nắp hé ra, thấy cùi trắng
}
function pineT(t, step) {   // dứa: lá xanh chĩa lên, thân vàng có ô chéo; mở nắp thì lá nằm cạnh, nước vàng trong lòng
  const b = ramp("#ffd06a"), lf = ramp("#5bbf7f");
  if (step < 3) for (const [dx, h, c] of [[11, 9, lf.b], [8, 7, lf.d], [14, 7, lf.d], [6, 5, lf.b], [16, 5, lf.b]]) R(t, dx, 10 - h, 2, h + 1, c);
  else for (const [dx, dy, h] of [[19, 14, 9], [21, 16, 8]]) R(t, dx, dy, 2, h, lf.b);
  ball(t, 12, 19, 8, 8.5, b); R(t, 5, 11, 14, 2, b.b);
  for (let j = 13; j < 27; j += 3) for (let i = 5 + ((j / 3) % 2 ? 1 : 0); i < 19; i += 3) { const dx = i - 12, dy = j - 19; if (dx * dx / 64 + dy * dy / 72 < 0.8) { P(t, i, j, b.d); P(t, i + 1, j + 1, b.h); } }
  if (step >= 3) { R(t, 5, 10, 14, 2, "#fff0a0"); R(t, 5, 11, 14, 1, b.d); }
  else if (step >= 1) R(t, 5, 12, 14, 1, "#fff0a0");
  if (step === 2) R(t, 6, 11, 12, 1, b.h);
}
export function decoIcon(g, k, x, y, col = "#ff8fab") {   // đồ trang trí cỡ 10 × 10 (trên ly, trong bong bóng, trên kệ)
  if (k === "umbrella") {
    const u = ramp(col);
    for (let j = 0; j < 4; j++) R(g, x + 3 - j, y + j, 5 + j * 2, 1, j === 3 ? u.d : j % 2 ? u.l : u.b);
    R(g, x + 5, y + 4, 1, 6, "#c98d5e"); P(g, x + 5, y - 1, u.d); P(g, x + 2, y + 2, "#ffffff");
  } else if (k === "lime") {
    const l = ramp("#a8dc6a"); E(g, x + 5, y + 5, 4.5, 4.5, l.d); E(g, x + 5, y + 5, 3.5, 3.5, "#eaf7c8");
    R(g, x + 5, y + 2, 1, 7, l.b); R(g, x + 2, y + 5, 7, 1, l.b); P(g, x + 3, y + 3, l.b); P(g, x + 7, y + 7, l.b); P(g, x + 7, y + 3, l.b); P(g, x + 3, y + 7, l.b);
  } else if (k === "mint") {
    const m = ramp("#5fbf7a"); E(g, x + 3, y + 5, 3, 2, m.b); E(g, x + 7, y + 4, 3, 2, m.l); E(g, x + 5, y + 2, 2, 2, m.b); R(g, x + 5, y + 4, 1, 6, m.d); P(g, x + 2, y + 4, m.h);
  }
}
const DRAW_J = {
  passion: (t) => { tallGlass(t, [[12, "#ffd23a"]]); seeds(t, [[7, 21], [11, 23], [14, 20], [9, 17], [13, 15]]); iceTop(t, [[6, 9], [11, 8], [9, 11]]); strawT(t, 12, 0, 12, "#9fe0c0"); limeT(t, 19, 8); },
  sunset: (t) => { tallGlass(t, [[8, "#ffc23a"], [8, "#ff8a9a"]]); strawT(t, 11, 0, 12); },
  pine: (t) => { pineT(t, 3); strawT(t, 10, 0, 12); },
};
const art = (g, x, y, fn) => putAt(g, x, y, 24, 28, fn);
function drawJuice(g, x, y, cup, t) {
  drawJuiceBody(g, x, y, cup, t);
  if (cup.deco) decoIcon(g, cup.deco, x + (cup.deco === "umbrella" ? 2 : 15), y + (cup.deco === "umbrella" ? 0 : 4));
}
function drawJuiceBody(g, x, y, cup, t) {
  const id = Object.keys(DRINKS).find((k) => DRINKS[k].cup === cup.cup && [...DRINKS[k].parts].sort().join() === [...new Set(cup.parts)].sort().join());
  if (id === "mango" || id === "melon") return foodIcon(g, id, x, y, t);
  if (DRAW_J[id]) return art(g, x, y, DRAW_J[id]);
  if (cup.cup === "nut") return art(g, x, y, (q) => { coconutT(q, cup.parts.length ? 3 : cup.cuts || 0); if (cup.parts.length) strawT(q, 12, 0, 11); });
  if (cup.cup === "pine") return art(g, x, y, (q) => pineT(q, cup.parts.length ? 3 : cup.cuts || 0));
  // ly cao đang pha: lớp xay / chanh dây chồng từ đáy theo thứ tự cho vào, đá nổi trên mặt
  const L = cup.parts.filter((p) => LAYER[p]).map((p) => [p === "passion" ? 6 : cup.parts.filter((q) => BL[q]).length > 1 ? 8 : 11, LAYER[p]]);
  art(g, x, y, (q) => {
    tallGlass(q, L);
    if (cup.parts.includes("passion")) seeds(q, [[7, 23], [12, 22], [10, 25]]);
    if (cup.parts.includes("ice")) { const top = 27 - L.reduce((a, [n]) => a + n, 0); iceTop(q, [[6, Math.min(22, top - 2)], [11, Math.min(23, top - 3)]]); }
  });
}
const BL = { mango: 1, melon: 1 };
setCupArt((g, x, y, cup, t) => drawJuice(g, x, y, cup, t));
export { drawJuice };

// ---------- Lina đứng quầy: giữ tóc, da, mắt của Lina, áo thun kem + quần short + dép, tạp dề bạc hà lát chanh của Coral ----------
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
const JUICE_OUTFIT = { top: { id: "tee", colors: ["#fff6ea", CORAL] }, bottom: { id: "denimShorts" }, shoes: { id: "slides", colors: [MINT] } };
const pics = new Map();
const toCanvas = (buf) => { const c = document.createElement("canvas"); c.width = W; c.height = H; c.getContext("2d").putImageData(new ImageData(buf, W, H), 0, 0); return c; };
export function juiceLinaPic(face, expr = null) {
  const k = "lina:" + expr;
  if (!pics.has(k)) {
    const f = face || {}, m = miraLook();   // mở thử không có mặt Lina thì mượn mặt Mira
    const lk = { ...BLANK, skin: f.skin || m.skin, eye: f.eye || m.eye, hair: f.hair && f.hair.id ? f.hair : m.hair, ...JUICE_OUTFIT };
    const buf = drawLina(expr ? { ...lk, expr } : lk), c = toCanvas(buf);
    coralApron(c.getContext("2d"), buf); pics.set(k, c);
  }
  return pics.get(k);
}
// ông Fisher (khách thích tám chuyện): tóc bạc ngắn, kính, mũ bucket ô liu, áo sơ mi xanh biển, quần short kaki, râu bạc
// 08/12: dùng thân hình nam (build "m", tờ 53) + tóc bạc ngắn mSilver; áo sơ mi xanh nhạt như tờ 53 (áo tee có tay phồng, không hợp nam)
export const FISHER_LOOK = { ...BLANK, build: "m", skin: "#e8b48e", eye: "#5a4a3a", hair: { id: "mSilver", color: "#d8d4cc" },
  top: { id: "buttonup", colors: ["#9ac8ec"] }, bottom: { id: "cargoShorts", colors: ["#c9b088"] }, shoes: { id: "slides", colors: ["#8a6a4a"] },
  hat: { id: "bucket", colors: ["#8a9a6a"] }, glasses: { id: "round" } };
export function fisherBeard(c) {   // râu mép + chòm râu cằm bạc vẽ đè lên hình 72 × 144 (miệng ở hàng 51–52)
  const g = c.getContext("2d"), b = ramp("#ece8e0");
  R(g, 31, 48, 10, 2, b.b); R(g, 30, 49, 1, 2, b.d); R(g, 41, 49, 1, 2, b.d); R(g, 33, 48, 6, 1, b.h);   // râu mép
  for (let j = 0; j < 5; j++) { const k = j >> 1; R(g, 31 + k, 53 + j, 10 - 2 * k, 1, j === 4 ? b.d : b.b); }                    // chòm râu cằm
  R(g, 30, 52, 1, 2, b.d); R(g, 41, 52, 1, 2, b.d);
}

// ---------- nền tĩnh (vẽ một lần) ----------
function sky(g) {
  const h = 112, n = SKY.length;
  for (let i = 0; i < n; i++) R(g, 0, Math.round(i * h / n), QW, Math.ceil(h / n) + 1, SKY[i]);
  for (const [cx, cy, w] of [[380, 30, 34], [450, 54, 22], [230, 18, 26]]) {
    const c = ramp("#ffffff"); E(g, cx, cy, w / 2, 5, c.b); E(g, cx - w / 5, cy - 4, w / 4, 4, c.b); E(g, cx + w / 6, cy - 3, w / 5, 3.5, c.b); R(g, cx - w / 2 + 3, cy + 4, w - 6, 1, "#e6f0fa");
  }
}
function sea(g) {
  const top = 112, n = SEA.length, h = SHORE - top;
  for (let i = 0; i < n; i++) R(g, 0, top + Math.round(i * h / n), QW, Math.ceil(h / n) + 1, SEA[i]);
  R(g, 0, top, QW, 1, "#2f8f9c");
  for (let x = 0; x < QW; x += 9) R(g, x + ((x * 7) % 5), top + 6 + ((x * 3) % 14), 4, 1, "#9fe0e4");
}
function sand(g) {
  const s = ramp(SAND_NOW), w = ramp(WET);
  R(g, 0, SHORE, QW, QH - SHORE, s.b);
  R(g, 0, SHORE, QW, 5, w.b); R(g, 0, SHORE + 5, QW, 1, w.l);
  for (let x = 0; x < QW; x += 6) R(g, x, SHORE - 1 + ((x >> 3) % 2), 4, 1, "#ffffff");   // bọt sóng tràn lên cát
  for (let i = 0; i < 140; i++) { const x = (i * 97) % QW, y = SHORE + 8 + ((i * 53) % (QH - SHORE - 8)); P(g, x, y, i % 3 ? s.d : s.l); }
  // vỏ sò, sao biển nhỏ trên cát bên phải
  for (const [x, y, c] of [[338, 252, "#ffc2d1"], [420, 236, "#fff0d8"], [462, 258, "#ffb84d"]]) { const r = ramp(c); E(g, x, y, 3, 2, r.b); R(g, x - 2, y, 5, 1, r.d); P(g, x - 1, y - 1, r.h); }
}
function palm(g, x) {   // thân cong sang trái, tán lá trên cùng (sau lưng khách)
  const tr = ramp("#b88a5a"), lf = ramp("#5bbf7f");
  for (let y = 40; y < 262; y++) { const k = (262 - y) / 222, cx = Math.round(x + Math.sin(k * 1.6) * 14), w = 9 - Math.round(k * 3); R(g, cx, y, w, 1, (y >> 2) % 3 ? tr.b : tr.d); P(g, cx, y, tr.l); P(g, cx + w - 1, y, tr.dd); }
  const tx = x + 14, ty = 40;
  for (const [dx, dy, len] of [[-1, 0.15, 44], [1, 0.2, 40], [-0.8, -0.35, 30], [0.85, -0.3, 30], [-0.3, 0.6, 30], [0.4, 0.65, 28]]) {
    for (let i = 0; i < len; i++) { const px = Math.round(tx + dx * i), py = Math.round(ty + dy * i + (i * i) / 60); R(g, px, py, 2, 3, i % 4 ? lf.b : lf.d); if (i % 3 === 0) R(g, px, py + 3, 1, 3, lf.d); }
  }
  for (const [cx, cy] of [[tx - 3, ty + 4], [tx + 3, ty + 5]]) ball(g, cx, cy, 3, 3, ramp("#8a6a4a"));
}
function sign(g, cx, y) {   // bảng CORAL'S JUICE BAR (như ngoài phố), lát cam, hoa dâm bụt
  const text = "CORAL'S JUICE BAR", tw = pixWidth(text, 2), w = tw + 34, x = Math.round(cx - w / 2);
  putAt(g, x, y, w, 22, (t) => {
    box(t, 0, 0, w, 22, ramp("#c98d5e")); box(t, 2, 2, w - 4, 18, ramp("#fff3e6"));
    pixText(t, text, 8, 6, "#8a4a3a", 2);
    ball(t, w - 13, 11, 6, 6, ramp("#ffb84d")); for (let a = 0; a < 6.28; a += 1.05) R(t, Math.round(w - 13 + Math.cos(a) * 3), Math.round(11 + Math.sin(a) * 3), 1, 1, "#fff0c0");
    ball(t, 3, 4, 3.5, 3, ramp("#ff9fb8"), false); P(t, 3, 4, "#ffe48a");
  });
}
function coin(g, x, y) { const p = ramp("#ffcf5a"); R(g, x + 1, y, 4, 6, p.o); R(g, x, y + 1, 6, 4, p.o); R(g, x + 1, y + 1, 4, 4, p.b); P(g, x + 1, y + 1, p.h); R(g, x + 4, y + 3, 1, 2, p.d); }
function board(g, menu) {   // bảng ván gỗ trôi dạt treo dưới mái: 3 món + giá
  const bx = 150, by = 44, bw = 140, bh = 62, dw = ramp(DRIFT), cr = ramp("#fff6ea");
  R(g, bx + 20, 30, 1, by - 30, "#c9a46a"); R(g, bx + bw - 21, 30, 1, by - 30, "#c9a46a");   // dây treo
  putAt(g, bx, by, bw, bh, (t) => { box(t, 0, 0, bw, bh, dw); for (let y = 8; y < bh; y += 11) R(t, 2, y, bw - 4, 1, dw.d); box(t, 4, 4, bw - 8, bh - 8, cr); }, { drop: true });
  const n = menu.length, gap = (bw - 8) / n;
  if (n > 3) {   // nhiều món: chỉ vẽ hình, giá xem ở bảng công thức
    menu.forEach((id, i) => drawJuice(g, Math.round(bx + 4 + gap * (i + 0.5)) - 12, by + 18, { cup: DRINKS[id].cup, parts: DRINKS[id].parts }, 0));
    return;
  }
  menu.forEach((id, i) => {
    const cx = Math.round(bx + 4 + gap * (i + 0.5)), p = String(DRINKS[id].price), pw = pixWidth(p, 2), w = 8 + pw, x0 = cx - (w >> 1);
    foodIcon(g, id, cx - 12, by + 8);
    coin(g, x0, by + 47); pixText(g, p, x0 + 8, by + 45, "#8a4a3a", 2);
  });
}
function lights(g) {   // dây đèn trái cây vắt dưới mái
  for (let x = 14; x < 300; x += 14) {
    const y = 34 + Math.round(Math.sin((x - 14) / 286 * Math.PI) * 5);
    R(g, x, 30, 1, y - 30, "#c9a46a");
    const s = ramp(x % 28 ? "#ffd2c4" : "#ffe48a"); ball(g, x, y + 2, 3, 2.5, s, false); P(g, x - 1, y + 3, s.d);
  }
}
function shelf(g, deco) {   // kệ gỗ trôi dạt sau lưng Lina: hũ trái cây, ly, chén dừa, chậu cây; từ cấp 2 là khay đồ trang trí ly
  const dw = ramp(DRIFT);
  if (deco) {
    putAt(g, 8, 50, 128, 30, (t) => box(t, 0, 24, 128, 5, dw));
    for (const [k, x] of [["umbrella", 14], ["lime", 52], ["mint", 88]]) {   // ba hũ thấp, mỗi hũ cắm một kiểu
      const j = ramp("#e6f4f8"); putAt(g, x, 60, 24, 14, (t) => box(t, 0, 0, 24, 14, j));
      for (let i = 0; i < 3; i++) decoIcon(g, k, x + 1 + i * 7, 50 + (i % 2) * 3, ["#ff8fab", "#9fe0c0", "#ffd86b"][i]);
    }
    return;
  }
  putAt(g, 8, 50, 128, 30, (t) => {
    box(t, 0, 24, 128, 5, dw);
    for (const [x, c] of [[6, "#ffb84d"], [24, "#ff7a8a"], [42, "#9fd06a"]]) { const r = ramp("#e6f4f8"); box(t, x, 6, 14, 18, r); R(t, x + 2, 11, 10, 11, c); R(t, x + 1, 3, 12, 4, ramp(c).d); P(t, x + 3, 9, "#ffffff"); }
    for (let i = 0; i < 2; i++) ball(t, 68 + i * 12, 18, 6, 4.5, ramp("#8a6a4a"));
    ball(t, 104, 12, 7, 8, ramp("#6aa860"), false); box(t, 98, 16, 13, 8, ramp("#c9734a"));
    for (const [dx, dy] of [[-6, -6], [6, -7], [0, -10]]) R(t, 104 + dx, 12 + dy, 2, 6, "#5f9a52");
  });
}
export function drawJuiceRoom(g, menu, phase = 0) {
  SKY = SKIES[phase] || SKIES[0]; SEA = SEAS[phase] || SEAS[0]; SAND_NOW = SANDS[phase] || SANDS[0];
  sky(g); sea(g); sand(g);
  palm(g, 440);
  // cột chòi + mái lá
  const dw = ramp(DRIFT);
  for (const x of [2, 296]) box(g, x, 26, 8, Y - 26, dw);
  thatch(g, -18, 326, 0, 26, false);
  lights(g);
  sign(g, 222, 4);
  shelf(g, menu.length > 3);
  board(g, menu);
}

// ---------- quầy (vẽ sau Lina để che chân) ----------
export function drawJuiceCounter(g, menu = []) {
  const rt = ramp("#d9b06a"), dw = ramp("#a8805a"), top = Y + 10, w = 302;
  R(g, 0, top, w, QH - top, rt.b);
  for (let y = top; y < QH; y += 4) for (let x = (y / 4) % 2 ? 0 : 2; x < w; x += 4) { R(g, x, y, 2, 2, rt.l); P(g, x + 2, y + 2, rt.d); }
  for (let x = 0; x < w; x += 30) R(g, x, top, 2, QH - top, dw.b);
  R(g, w - 2, top, 2, QH - top, dw.d); R(g, w, top, 1, QH - top, dw.o);
  g.globalAlpha = 0.2; R(g, w + 1, top, 4, QH - top, PLUM); R(g, 0, top, w, 3, PLUM); g.globalAlpha = 1;
  // tua macramé kem ở giữa mặt quầy
  const cr = ramp("#fff6ea"), mx = 32;
  R(g, mx, top + 2, 60, 4, cr.b); R(g, mx, top + 6, 60, 1, cr.d);
  for (let i = 0; i < 30; i++) { const l = 10 + Math.round(Math.sin(i / 29 * Math.PI) * 10); for (let y = top + 7; y < top + 7 + l; y += 2) P(g, mx + i * 2, y + (i % 2), y % 4 ? cr.b : cr.d); }
  // mặt quầy gỗ trôi dạt
  box(g, 0, Y, w + 2, 11, dw);
  for (let x = 10; x < w; x += 33) R(g, x, Y + 4 + (x % 3), 10 + (x % 7), 1, dw.d);
  coconutBasket(g);
  if (menu.includes("passion")) passionBowl(g);
  if (menu.includes("pine")) pineCrate(g);
}
function passionBowl(g) {   // giỏ chanh dây tím treo trước quầy (chạm = múc ruột chanh dây vào ly)
  const b = ramp("#c9a46a"), [x, y] = [180, 206];
  for (const [cx, cy] of [[192, 206], [204, 203], [216, 207]]) { ball(g, cx, cy, 6, 6, ramp("#9a6ac8")); P(g, cx - 2, cy - 3, "#d8c0f0"); }
  const hx = 198; E(g, hx, 199, 5, 3, ramp("#9a6ac8").d); E(g, hx, 199, 4, 2, "#ffd23a"); for (const [i, j] of [[-2, 0], [1, -1], [2, 1]]) P(g, hx + i, 199 + j, "#7a5a3a");   // một nửa đã bổ
  putAt(g, x, y, 46, 20, (t) => { for (let j = 0; j < 20; j++) { const k = Math.round(j / 5); R(t, k, j, 46 - 2 * k, 1, j % 3 ? b.b : b.d); } });
  R(g, x - 2, y - 2, 50, 3, ramp("#a8805a").b);
}
function pineCrate(g) {   // thùng dứa nguyên trái
  const w = ramp("#c99a6e"), x = 238, y = 214;
  for (const dx of [2, 26]) putAt(g, x + dx, y - 24, 24, 28, (t) => pineT(t, 0));
  putAt(g, x, y, 56, 24, (t) => { box(t, 0, 0, 56, 24, w); R(t, 2, 8, 52, 1, w.d); R(t, 2, 16, 52, 1, w.d); });
}
function coconutBasket(g) {   // giỏ mây ba trái dừa xanh treo trước quầy (chạm = lấy một trái)
  const [x, y] = [104, 204], b = ramp("#c9a46a");
  for (const [cx, cy] of [[118, 206], [134, 203], [150, 207]]) { ball(g, cx, cy, 9, 8, ramp("#7cc25a")); R(g, cx - 3, cy - 7, 6, 1, "#a8dc82"); }
  putAt(g, x, y, 62, 22, (t) => { for (let j = 0; j < 22; j++) { const k = Math.round(j / 5); R(t, k, j, 62 - 2 * k, 1, j % 3 ? b.b : b.d); } for (let i = 2; i < 60; i += 5) R(t, i, 0, 1, 20, b.l); });
  R(g, x - 2, y - 2, 66, 3, ramp("#a8805a").b);
}

// ---------- đồ trên quầy ----------
function glassStack(g, x) {   // chồng ly cao trong
  for (let n = 0; n < 3; n++) glassShell(g, x + 3, Y - 40 + n * 6, 18);
  g.globalAlpha = 0.2; R(g, x + 6, Y - 3, 18, 3, PLUM); g.globalAlpha = 1;
}
function crate(g, x, items) {   // thùng gỗ thưa, trái cây chất trên miệng
  const w = ramp("#c99a6e");
  for (const it of items) it();
  putAt(g, x, Y - 22, 42, 22, (t) => { box(t, 0, 0, 42, 22, w); R(t, 2, 7, 38, 1, w.d); R(t, 2, 14, 38, 1, w.d); for (const i of [0, 39]) R(t, i, 0, 3, 22, w.l); });
}
function mangoes(g, x, now, chop) {
  crate(g, x, [() => { for (const [dx, dy] of [[9, -26], [20, -28], [31, -25], [14, -31], [26, -32]]) { const m = ramp(dx % 2 ? "#ffb030" : "#ffc848"); ball(g, x + dx, Y + dy, 6, 4.5, m); P(g, x + dx + 4, Y + dy - 4, "#5f9a52"); } }]);
  if (chop) { const p = Math.floor(now / 110) % 3; chunk(g, x - 12 - p * 6, Y - 46 + p * 5, "#ffb030"); }
}
function melon(g, x, now, chop) {   // nửa trái dưa hấu trên thớt + vài lát
  const wd = ramp("#c98d5e"), rk = ramp("#5bbf7f"), rd = ramp("#ff6478");
  putAt(g, x, Y - 6, 44, 6, (t) => box(t, 0, 0, 44, 6, wd));
  putAt(g, x + 4, Y - 26, 31, 20, (t) => {   // nửa trái dưa (mặt cắt quay ra trước): vỏ xanh, cùi trắng, ruột đỏ, hạt
    E(t, 15, 20, 15, 18, rk.b); E(t, 15, 20, 13, 16, "#e8f6d8"); E(t, 15, 20, 11.5, 14.5, rd.b);
    t.clearRect(-4, 20, 40, 20);
    for (const [i, j] of [[8, 12], [14, 9], [20, 12], [11, 16], [18, 16]]) P(t, i, j, PLUM);
    R(t, 7, 8, 4, 1, rd.h);
  });
  for (let i = 0; i < 2; i++) { const sx = x + 34 + i * 5; for (let j = 0; j < 8; j++) R(g, sx + Math.floor(j / 3), Y - 14 + j, 5 - Math.floor(j / 2), 1, j > 5 ? rk.b : rd.b); }
  if (chop) { const p = Math.floor(now / 110) % 3; chunk(g, x - 12 - p * 6, Y - 46 + p * 5, "#ff6478"); }
}
function cooler(g, x, now, scoop, w = 42) {   // thùng đá bạc hà, nắp mở, đá chất trên miệng
  const m = ramp(MINT), wt = ramp("#ffffff"), k = w / 42;
  for (const [dx, dy] of [[6, -40], [13, -42], [20, -41], [28, -40], [10, -37], [24, -37]]) cube(g, x + Math.round(dx * k), Y + dy);
  putAt(g, x, Y - 34, w, 34, (t) => { box(t, 0, 0, w, 34, m); box(t, 2, 0, w - 4, 5, wt); R(t, 5, 14, w - 10, 2, m.d); R(t, (w >> 1) - 5, 20, 10, 4, wt.b); });
  if (scoop) { const p = Math.floor(now / 100) % 2; cube(g, x - 8 - p * 6, Y - 52 - p * 3); }
}
function basketBin(g, x) {   // giỏ mây đựng bã trái cây
  const b = ramp("#c9a46a");
  putAt(g, x, Y - 24, 24, 24, (t) => { for (let j = 0; j < 24; j++) { const k = Math.floor(j / 8); R(t, k, j, 24 - 2 * k, 1, j % 3 ? b.b : b.d); } for (let i = 2; i < 22; i += 4) R(t, i, 2, 1, 20, b.l); R(t, 0, 0, 24, 2, ramp("#a8805a").b); });
  for (const [dx, c] of [[6, "#ffb030"], [12, "#5bbf7f"], [17, "#ff6478"]]) R(g, x + dx, Y - 26, 4, 2, c);
}
export function drawJuiceStations(g, now, pour, hl, st = {}) {
  const part = pour && !pour.from && pour.part, bl = st.blender || {};
  basketBin(g, 3);
  glassStack(g, 118);
  mangoes(g, 151, now, bl.chop === "mango" && now < bl.chopUntil);
  melon(g, 194, now, bl.chop === "melon" && now < bl.chopUntil);
  blender(g, 239, now, bl, pour && pour.from === "blender" ? pour : null);
  cooler(g, 268, now, part === "ice", 34);
  // khay gỗ đặt ly đang pha
  const tx = CUP_SPOT.x - 4, wd = ramp("#a8805a");
  box(g, tx, Y - 5, 36, 5, wd); R(g, tx + 3, Y - 4, 30, 2, wd.d);
  if (hl) for (const k of hl) {
    const r = JSPOTS[k]; if (!r) continue;
    g.globalAlpha = 0.25 + 0.2 * Math.sin(now / 220);
    if (k === "coconut" || k === "passion" || k === "pine") R(g, r[0] + 8, r[1] + 2, r[2] - 16, 3, "#fff4b0");
    else if (k === "umbrella" || k === "lime" || k === "mint") R(g, r[0] + 4, 76, r[2] - 8, 3, "#fff4b0");
    else if (k === "cup") R(g, r[0] + 4, r[1] - 2, r[2] - 8, 3, "#fff4b0");
    else R(g, r[0] + 2, Y + 2, r[2] - 4, 3, "#fff4b0");
    g.globalAlpha = 1;
  }
}

// ---------- cảnh sống (vẽ mỗi khung): sóng xô, Coral lướt sóng ngoài xa ----------
export function drawJuiceLive(g, now, st = {}) {
  // tờ 52: nắng về trưa có lấp lánh trên mặt biển; 12:00 có hơi nóng uốn lượn trên cát
  if (st.phase >= 1) for (let i = 0; i < (st.phase >= 2 ? 9 : 5); i++) { const x = (i * 53 + 17) % QW, y = 118 + (i * 7) % 26, on = (Math.floor(now / 400) + i) % 3 === 0; R(g, x, y, 3, 1, "#ffffff"); if (on) { R(g, x + 1, y - 1, 1, 3, "#ffffff"); } }
  if (st.phase >= 2) for (let i = 0; i < 3; i++) { const bx = 330 + i * 52, by = 214 + (i % 2) * 10; for (let j = 0; j < 10; j++) P(g, bx + Math.round(Math.sin(j / 2 + now / 250 + i) * 1.5), by + j, "#fff4d8"); }
  if (st.idle) crab(g, now);
  if (st.waveT && now - st.waveT < 12000) return bigWave(g, now, now - st.waveT);
  // vệt sóng trắng trôi chậm
  for (let i = 0; i < 6; i++) { const x = Math.round(((now / 60 + i * 83) % (QW + 40)) - 20), y = 120 + (i * 5) % 24; R(g, x, y, 10, 1, "#ffffff"); R(g, x + 2, y - 1, 5, 1, "#e6fafa"); }
  // Coral ngoài xa: ván kem sọc san hô, người nhỏ tóc búi, nhấp nhô theo sóng, trôi qua lại sau lưng khách
  const k = (now / 18000) % 2, t = k < 1 ? k : 2 - k, cx = Math.round(320 + t * 110), cy = 128 + Math.round(Math.sin(now / 400) * 1.5);
  const cr = ramp("#fff0d8"), co = ramp(CORAL), sk = ramp("#d9a070");
  R(g, cx - 9, cy + 6, 18, 2, cr.b); R(g, cx - 8, cy + 6, 16, 1, co.b); R(g, cx - 10, cy + 7, 1, 1, cr.d); R(g, cx + 9, cy + 7, 1, 1, cr.d);   // ván
  R(g, cx - 2, cy - 2, 4, 5, co.b); R(g, cx - 2, cy + 3, 2, 3, sk.b); R(g, cx + 1, cy + 3, 2, 3, sk.b);   // áo san hô, chân
  R(g, cx - 4, cy - 1, 2, 1, sk.b); R(g, cx + 2, cy - 2, 2, 1, sk.b);   // tay dang
  R(g, cx - 1, cy - 6, 3, 3, sk.b); R(g, cx - 1, cy - 8, 3, 2, "#4a3022"); P(g, cx, cy - 9, "#4a3022");   // đầu, tóc búi
  for (let i = -12; i < 13; i += 3) P(g, cx + i, cy + 8 + ((i + Math.floor(now / 200)) % 2), "#ffffff");   // bọt quanh ván
}

// Coral (người dẫn hướng dẫn chơi lần đầu ở quầy): mặt cắt từ hình Coral đeo tạp dề
import { CORAL_LOOK } from "../fashionista/song/mo-dau-3.js";
let coralC = null;
export function coralPic() {
  if (coralC) return coralC;
  const buf = drawLina({ ...CORAL_LOOK, expr: "happy" }); coralC = toCanvas(buf); coralApron(coralC.getContext("2d"), buf);
  return coralC;
}
// bong bóng "…" trên đầu ông Fisher (chưa gọi món, đang muốn kể chuyện); ba chấm nhấp nháy lần lượt
export function drawTalkBubble(g, cx, y, now) {
  const w = 30, h = 20, x = cx - (w >> 1);
  R(g, x + 1, y, w - 2, h, PLUM); R(g, x, y + 1, w, h - 2, PLUM);
  R(g, x + 2, y + 1, w - 4, h - 2, "#ffffff"); R(g, x + 1, y + 2, w - 2, h - 4, "#ffffff");
  R(g, cx - 3, y + h, 6, 1, PLUM); R(g, cx - 2, y + h + 1, 4, 1, PLUM); R(g, cx - 1, y + h + 2, 2, 1, PLUM); R(g, cx - 2, y + h - 1, 4, 1, "#ffffff"); R(g, cx - 1, y + h, 2, 1, "#ffffff");
  const k = Math.floor(now / 350) % 4;
  for (let i = 0; i < 3; i++) R(g, x + 7 + i * 6, y + (i === k ? 7 : 9), 4, 4, i === k ? "#6a9ac8" : "#c9b6ff");
}
// tiếng cắt trái cây (thớt gỗ): tiếng va nhẹ có sẵn của quán, hai nhịp
import { play } from "../chung/am-thanh.js";
export const chopSound = () => { play("cafe-soft", { rate: 1.3, vol: 0.6 }); play("cafe-soft", { rate: 1.5, vol: 0.5, at: 0.18 }); };

// ---------- gói B: đợt sóng đẹp (Coral lướt gần bờ, to hơn) ----------
function surfer(g, cx, cy, k, now) {   // Coral trên ván, k = cỡ (1 = ngoài xa, 2 = gần bờ)
  const cr = ramp("#fff0d8"), co = ramp(CORAL), sk = ramp("#d9a070"), Rk = (x, y, w, h, c) => R(g, cx + x * k, cy + y * k, w * k, h * k, c);
  Rk(-9, 6, 18, 2, cr.b); Rk(-8, 6, 16, 1, co.b);
  Rk(-2, -2, 4, 5, co.b); Rk(-2, 3, 2, 3, sk.b); Rk(1, 3, 2, 3, sk.b);
  Rk(-5, -2, 3, 1, sk.b); Rk(2, -3, 3, 1, sk.b);
  Rk(-1, -6, 3, 3, sk.b); Rk(-1, -8, 3, 2, "#4a3022"); Rk(0, -9, 1, 1, "#4a3022");
  for (let i = -12; i < 13; i += 3) R(g, cx + i * k, cy + (8 + ((i + Math.floor(now / 200)) % 2)) * k, k, k, "#ffffff");
}
function bigWave(g, now, dt) {
  const t = dt / 12000, rise = Math.sin(Math.min(1, t) * Math.PI);   // sóng dâng lên rồi hạ
  const top = 128 - Math.round(rise * 10);
  for (let x = 0; x < QW; x += 2) {   // tờ 52 "Wave Rising": thân sóng xanh, mép trên bọt trắng cuộn, vệt sáng
    const y = top + Math.round(Math.sin(x / 18 + now / 260) * 2);
    R(g, x, y, 2, 150 - y, x % 6 ? "#62c2cb" : "#4fb7c3"); R(g, x, y + 6, 2, 2, "#79cfd3");
    R(g, x, y - 1, 2, 3, "#ffffff"); if ((x + Math.floor(now / 120)) % 14 < 4) R(g, x, y - 3, 2, 2, "#f4fbff");
  }
  const cx = Math.round(QW + 20 - t * 260), cy = top - 6 + Math.round(Math.sin(now / 300) * 1.5);
  surfer(g, cx, cy, 2, now);
  const dw = ramp(DRIFT); for (const x of [2, 296]) box(g, x, 26, 8, Y - 26, dw);   // cột chòi + cây dừa vẽ lại trước sóng
  palm(g, 440);
}

// ---------- gói B: máy xay + thanh xay ----------
const FRUIT_COL = { mango: "#ffc23a", melon: "#ff8a9a" };
function blender(g, x, now, bl, pour) {   // tờ 49: cối thuỷ tinh có quai bên phải, nắp xám, đế bạc hà có nút tròn trắng
  const base = ramp(MINT), lid = ramp("#d8dde6"), jar = ramp("#e8f0fb");
  putAt(g, x + 1, Y - 13, 26, 13, (t) => { box(t, 0, 3, 26, 10, base); R(t, 3, 0, 20, 4, base.d); ball(t, 13, 8, 3, 3, ramp(bl.holding ? "#ff8fab" : "#ffffff")); });
  const shake = bl.holding ? (Math.floor(now / 50) % 2) : 0, jx = x + 2 + shake, jy = Y - 50;
  putAt(g, jx, jy - 4, 26, 42, (t) => {
    for (let j = 4; j < 41; j++) { const k = j > 34 ? 1 : 0; R(t, k, j, 20 - 2 * k, 1, jar.b); P(t, 19 - k, j, jar.d); }
    R(t, 20, 10, 4, 2, jar.d); R(t, 22, 12, 2, 16, jar.d); R(t, 20, 28, 4, 2, jar.d);   // quai
    box(t, -1, 0, 22, 5, lid); R(t, 7, -2, 6, 2, lid.d);   // nắp
    let fruit = bl.fruit, lvl = 26;
    if (pour) { fruit = pour.part; lvl = Math.round(26 * Math.max(0, (pour.until - now) / (pour.ms || 700))); }
    if (fruit) {
      const c = ramp(FRUIT_COL[fruit]);
      if (pour || bl.q) {
        R(t, 1, 40 - lvl, 18, lvl, bl.q === "runny" ? c.l : c.b); R(t, 1, 40 - lvl, 18, 1, c.h); R(t, 16, 40 - lvl, 3, lvl, c.d);
        if (bl.q === "chunky") for (const [i, j] of [[3, 34], [9, 30], [14, 36], [6, 24]]) if (j > 40 - lvl) R(t, i, j, 3, 2, c.d);
        if (bl.q === "runny") for (const [i, j] of [[4, 22], [12, 26]]) if (j > 40 - lvl) R(t, i, j, 2, 2, "#ffffff");
      } else if (bl.holding) {   // đang xay: xoáy vàng / hồng hai khung
        const f = Math.floor(now / 90) % 2;
        R(t, 1, 18, 18, 22, c.b);
        for (let j = 0; j < 22; j += 3) R(t, 2 + ((j / 3 + f) % 2) * 7, 18 + j, 8, 1, c.h);
        R(t, 8 + f, 26, 4, 4, c.l);
      } else for (const [i, j] of [[2, 34], [8, 35], [13, 33], [5, 29], [11, 28], [3, 23]]) { R(t, i, j, 4, 4, c.b); P(t, i, j, c.h); R(t, i + 3, j + 1, 1, 3, c.d); }
    }
    R(t, 2, 7, 1, 26, "#ffffff");
  });
  g.globalAlpha = 0.2; R(g, x + 3, Y - 1, 28, 2, PLUM); g.globalAlpha = 1;
}
// thanh xay: hiện khi máy xay có trái cây chưa xay hoặc đang xay; vùng giữa (mịn) màu bạc hà, có tim nhỏ
export function drawMeter(g, bl, p, zones, now) {
  if (!bl.fruit || bl.q) return;
  const x = 218, y = 106, w = 70, h = 11, a = Math.round(zones[0] * (w - 4)), b = Math.round(zones[1] * (w - 4));
  R(g, x + 1, y, w - 2, h, PLUM); R(g, x, y + 1, w, h - 2, PLUM);
  R(g, x + 2, y + 2, a, h - 4, "#ffd86b"); R(g, x + 2 + a, y + 2, b - a, h - 4, "#6fd0a0"); R(g, x + 2 + b, y + 2, w - 4 - b, h - 4, "#8cc8f0");
  for (const i of [4, 10, 16]) if (i < a) P(g, x + 2 + i, y + 4, "#e0b040");
  const hx = x + 2 + ((a + b) >> 1) - 2, hy = y + 3; R(g, hx, hy, 2, 1, "#ffffff"); R(g, hx + 3, hy, 2, 1, "#ffffff"); R(g, hx, hy + 1, 5, 2, "#ffffff"); R(g, hx + 1, hy + 3, 3, 1, "#ffffff");
  for (const i of [w - 14, w - 8]) { R(g, x + i, y + 3, 2, 2, "#4fa0d8"); P(g, x + i, y + 2, "#4fa0d8"); }
  const px = x + 2 + Math.round(p * (w - 4)), pk = "#ff6f91";   // kim: tam giác hồng phía trên thanh
  R(g, px - 3, y - 4, 7, 1, PLUM); R(g, px - 2, y - 3, 5, 1, pk); R(g, px - 3, y - 3, 1, 1, PLUM); R(g, px + 3, y - 3, 1, 1, PLUM); R(g, px - 1, y - 2, 3, 1, pk); P(g, px - 2, y - 2, PLUM); P(g, px + 2, y - 2, PLUM); P(g, px, y - 1, PLUM);
  R(g, px, y + 1, 1, h - 2, "#ffffff");
  if (!bl.holding) { g.globalAlpha = 0.35 + 0.3 * Math.sin(now / 200); R(g, x - 1, y - 1, w + 2, 1, "#fff4b0"); R(g, x - 1, y + h, w + 2, 1, "#fff4b0"); g.globalAlpha = 1; }   // chưa xay: thanh nhấp nháy mời giữ nút
}

// ---------- gói B: việc lúc vắng ----------
// vỏ sò theo tờ 52 (khung 16 × 12, tâm (x, y)); vẽ gấp đôi trên cát
const SHELL_COL = { scallop: "#ffa8b8", spiral: "#fff0dc", cowrie: "#fbe6c8", dollar: "#f6e6c8", star: "#ffa040", glass: "#8fdcc0", conch: "#ffc49a", pearl: "#e8c8e0", rainbow: "#ffb3c6" };
const fan = (g, x, y, cols) => {   // vỏ sò quạt: các gân toả từ chân, mép trên tròn
  for (let j = 0; j < 8; j++) { const w = j < 2 ? 10 + j * 2 : j < 6 ? 14 : 14 - (j - 5) * 3; R(g, x - (w >> 1), y - 5 + j, w, 1, cols[j % cols.length] || cols[0]); }
  R(g, x - 3, y + 3, 6, 2, cols[0]); R(g, x - 4, y + 4, 2, 1, cols[0]); R(g, x + 2, y + 4, 2, 1, cols[0]);
};
export function shellArt(g, k, x, y) {
  const c = ramp(SHELL_COL[k] || "#ffc2d1");
  if (k === "scallop") { fan(g, x, y, [c.b]); for (const i of [-5, -2, 1, 4]) R(g, x + i, y - 4, 1, 7, c.d); R(g, x - 5, y - 5, 4, 1, c.h); return; }
  if (k === "rainbow") { const rb = ["#ffb3c6", "#ffd8a0", "#fff0a0", "#a8e8c0", "#a8d8f8", "#c9b6ff"]; for (let i = 0; i < 6; i++) { const cc = ramp(rb[i]); for (let j = 0; j < 8; j++) R(g, x - 7 + i * 2 + 1 + (j > 5 ? 1 : 0), y - 5 + j + (i === 0 || i === 5 ? 1 : 0), 2, 1, j === 0 ? cc.h : cc.b); } R(g, x - 3, y + 3, 6, 2, "#ffd0dc"); return; }
  if (k === "spiral") {   // ốc xoắn: vòng xoắn nâu nhạt từ ngoài vào tâm
    E(g, x + 1, y, 5.5, 4.5, c.b); R(g, x - 6, y + 1, 4, 3, c.l);
    const d = "#c9a07a"; for (const [i, j] of [[-3, -2], [-2, -3], [0, -3], [2, -3], [4, -2], [4, 0], [3, 2], [1, 2], [-1, 1], [-1, -1], [1, -1], [2, 0]]) P(g, x + 1 + i, y + j, d);
    P(g, x - 2, y - 3, "#ffffff"); return;
  }
  if (k === "cowrie") { E(g, x, y, 6.5, 4, c.b); R(g, x - 4, y, 9, 1, "#6a3a2a"); for (const i of [-3, -1, 1, 3]) P(g, x + i, y + 1, "#fff6ea"); for (const [i, j] of [[-3, -2], [0, -3], [3, -2], [-2, 2], [2, 2]]) P(g, x + i, y + j, "#c08a5a"); P(g, x - 3, y - 3, "#ffffff"); return; }
  if (k === "dollar") { E(g, x, y, 5.5, 5, c.b); E(g, x - 1, y - 1, 3, 3, c.l); const d = "#c9a07a"; for (const [i, j] of [[0, -3], [0, -2], [-3, -1], [-2, -1], [3, -1], [2, -1], [-2, 2], [-1, 1], [2, 2], [1, 1]]) P(g, x + i, y + j, d); P(g, x, y, d); return; }
  if (k === "star") { for (const [dx, dy] of [[0, -5], [-5, -1], [5, -1], [-3, 4], [3, 4]]) for (let t = 0; t <= 4; t++) { const px = Math.round(x + dx * t / 5), py = Math.round(y + dy * t / 5); R(g, px - (t < 3 ? 1 : 0), py - (t < 3 ? 1 : 0), t < 3 ? 3 : 2, t < 3 ? 3 : 2, c.b); } R(g, x - 2, y - 2, 4, 4, c.b); for (const [i, j] of [[0, -3], [-2, 0], [2, 0]]) P(g, x + i, y + j, c.h); return; }
  if (k === "glass") { E(g, x, y, 5.5, 3.5, c.b); R(g, x - 3, y - 2, 4, 1, c.h); R(g, x + 2, y + 2, 3, 1, c.d); return; }
  if (k === "conch") {   // ốc tù và: thân tròn bên trái, chóp nhọn sang phải, sọc vòng, miệng hồng
    E(g, x - 2, y, 4.5, 3.5, c.b); for (let i = 0; i < 6; i++) R(g, x + 2 + i, y - 2 + Math.floor(i / 2), 1, Math.max(1, 4 - i), c.b);
    for (const i of [0, 3, 5]) R(g, x + i - 1, y - 2, 1, 4 - Math.floor(i / 2), c.d); E(g, x - 3, y + 1, 2.5, 1.5, "#ff9fb8"); P(g, x - 4, y - 2, "#ffffff"); return;
  }
  if (k === "pearl") { const o = ramp(SHELL_COL.pearl); fan(g, x, y - 1, [o.l]); E(g, x, y + 2, 7, 2.5, o.b); for (const i of [-4, 0, 4]) R(g, x + i, y - 5, 1, 4, o.d); E(g, x, y + 1, 2.5, 2.5, "#ffffff"); P(g, x - 1, y, "#fff0f8"); return; }
}
const shellBig = new Map();   // vỏ sò vẽ gấp đôi cho dễ thấy, dễ chạm trên điện thoại
function bigShell(k) {
  if (shellBig.has(k)) return shellBig.get(k);
  const a = document.createElement("canvas"); a.width = 16; a.height = 12; shellArt(a.getContext("2d"), k, 8, 6);
  const c = document.createElement("canvas"); c.width = 18; c.height = 14; put(c.getContext("2d"), 18, 14, (t) => t.drawImage(a, 1, 1), { M: 0 });
  const b = document.createElement("canvas"); b.width = 36; b.height = 28; const bg = b.getContext("2d"); bg.imageSmoothingEnabled = false; bg.drawImage(c, 0, 0, 36, 28);
  shellBig.set(k, b); return b;
}
export function drawShells(g, shells, now) {
  for (const sh of shells) {
    g.drawImage(bigShell(sh.kind), sh.x - 18, sh.y - 14);
    const k = Math.floor((now + sh.x * 37) / 260) % 4, big = k === 0 || (sh.rare && k === 2);
    const c = sh.rare ? "#ffe48a" : "#ffffff", tx = sh.x + 9, ty = sh.y - 12;
    R(g, tx - 1, ty - 1, 3, 3, c); if (big) { R(g, tx - 4, ty, 9, 1, c); R(g, tx, ty - 4, 1, 9, c); }
  }
}
export function drawRings(g, rings) {   // vết ly ướt trên mặt quầy
  for (const r of rings) { g.globalAlpha = 0.55; E(g, r.x, Y + 5, 6, 2, "#8a6a4a"); E(g, r.x, Y + 5, 4, 1, "#a8805a"); P(g, r.x + 8, Y + 4, "#d6ecfb"); g.globalAlpha = 1; }
}
export function drawSpill(g, sp) {   // một trái lăn ra quầy
  if (!sp) return;
  if (sp.kind === "melon") { const rd = ramp("#ff6478"), rk = ramp("#5bbf7f"); for (let j = 0; j < 8; j++) R(g, 100 + Math.floor(j / 3), Y - 9 + j, 8 - Math.floor(j / 2), 1, j > 5 ? rk.b : rd.b); }
  else { ball(g, 106, Y - 5, 6, 4.5, ramp("#ffb030")); P(g, 110, Y - 9, "#5f9a52"); }
}
let shellURL = null;
export function shellIconURL() {
  if (shellURL) return shellURL;
  const c = document.createElement("canvas"); c.width = 14; c.height = 11; shellArt(c.getContext("2d"), "scallop", 7, 5);
  return (shellURL = c.toDataURL());
}
export const blendSound = () => play("cafe-machine", { rate: 1.6, vol: 0.7 });
export const pourSound = () => play("cafe-milk", { rate: 0.9 });
export const tidySound = () => play("sparkle");

// cua nhỏ bò ngang trên cát lúc vắng (tờ 52 "Crab Walk"), 3 khung chân
function crab(g, now) {
  const period = 16000, t = now % period; if (t > 9000) return;
  const x = Math.round(470 - t / 9000 * 150), y = 258, f = Math.floor(now / 150) % 3, c = ramp("#ff7a5a");
  E(g, x, y, 5, 3, c.b); R(g, x - 3, y - 2, 6, 1, c.l);
  R(g, x - 2, y - 5, 1, 2, c.d); R(g, x + 2, y - 5, 1, 2, c.d); P(g, x - 2, y - 6, PLUM); P(g, x + 2, y - 6, PLUM);   // mắt
  R(g, x - 8, y - 3, 3, 2, c.b); R(g, x + 6, y - 3, 3, 2, c.b);   // càng
  for (const i of [-4, -2, 2, 4]) P(g, x + i + (f === 1 ? 1 : f === 2 ? -1 : 0), y + 3, c.d);
}

// ---------- khách đi biển (tờ 51) ----------
// 6 khách nữ dựng từ kho đồ Fashionista (thân hình Lina), màu theo tờ 51; mỗi lần ra khách đổi da, mắt, màu tóc cho khỏi giống hệt.
// 3 khách nam của tờ 51 dùng thân hình nam (build "m", tờ 53) + tóc nam NPC.
const B0 = { ...BLANK };
export const BEACH = [
  // cô lướt sóng: tóc cột lệch, áo rash-guard bạc hà, quần đùi san hô, chân trần
  { hair: { id: "sidePony" }, top: { id: "raglan", colors: ["#7fd0b8", "#fff6ea"] }, bottom: { id: "sportShorts", colors: ["#ff8f7a", "#fff6ea"] } },
  // cô mũ rộng vành: mũ cói nơ hồng, kính tròn, váy vàng, giỏ cói, dép
  { hair: { id: "wavyLong" }, hat: { id: "sunhat", colors: ["#e8c07a", "#ff8fab", "#fff6ea"] }, glasses: { id: "sunRound", colors: ["#c98d5e", "#5a3a4a"] },
    dress: { id: "sundress", colors: ["#ffd86b", "#fff6ea"] }, bag: { id: "rattan", colors: ["#e0b070", "#c98d5e"] }, shoes: { id: "slides", colors: ["#ff9fb8", "#fff6ea"] } },
  // cô lặn ống thở: kính lặn trên đầu, áo sọc xanh kem, khăn quấn xanh nhạt, dép
  { hair: { id: "bunHigh" }, glasses: { id: "goggles", colors: ["#9fe0e4", "#4fb7c3", "#ff8fab"] }, top: { id: "striped", colors: ["#4fb7c3", "#fff6ea"] },
    skirt: { id: "wrap", colors: ["#bfe0f8", "#fff6ea"] }, shoes: { id: "slides", colors: ["#9fe0c0", "#fff6ea"] } },
  // cô đi dạo: mũ bucket kem, sơ mi trắng, quần jean ngắn, dép
  { hair: { id: "messyShort" }, hat: { id: "bucket", colors: ["#f3dcb0", "#e8c07a"] }, top: { id: "buttonup", colors: ["#fff6ea"] },
    bottom: { id: "cuffedShorts", colors: ["#7fa8d8", "#fff6ea"] }, shoes: { id: "slides", colors: ["#e8c07a", "#fff6ea"] } },
  // cô bóng chuyền: tóc cột cao, áo crop tím nhạt, quần thể thao xanh than, giày
  { hair: { id: "highPony" }, top: { id: "crop", colors: ["#c9b6ff"] }, bottom: { id: "sportShorts", colors: ["#3a4a7a", "#fff6ea"] }, shoes: { id: "sneakers", colors: ["#fff6ea", "#c9b6ff"] } },
  // cô du lịch boho: vòng hoa, áo ren kem, váy quấn đất nung, túi đeo chéo, dép
  { hair: { id: "curlyLong" }, hat: { id: "floralCrown", colors: ["#ff9fb8", "#ffd86b", "#5bbf7f"] }, top: { id: "lace", colors: ["#fff0d8"] },
    skirt: { id: "wrap", colors: ["#d9825a", "#fff6ea"] }, bag: { id: "crossbody", colors: ["#8f6a4a", "#c98d5e"] }, shoes: { id: "slides", colors: ["#c98d5e", "#fff6ea"] } },
  // anh lướt sóng: tóc rối, áo ba lỗ xanh mòng két, quần đùi san hô, chân trần
  { build: "m", hair: { id: "mSpiky" }, top: { id: "tank", colors: ["#3f9aa8"] }, bottom: { id: "sportShorts", colors: ["#ff8f7a", "#fff6ea"] } },
  // ông bố đi nghỉ: mũ cói, sơ mi hồng (áo hoa), quần kaki, dép
  { build: "m", hair: { id: "mSidePart" }, hat: { id: "boater", colors: ["#e8c07a", "#5a3a4a"] }, top: { id: "buttonup", colors: ["#ffb3c6"] },
    bottom: { id: "cargoShorts", colors: ["#c9b088"] }, shoes: { id: "slides", colors: ["#8a6a4a", "#fff6ea"] } },
  // anh chạy bộ: băng đô trắng, áo ba lỗ trắng, quần bạc hà, giày
  { build: "m", hair: { id: "mCrop" }, headband: { id: "plain", colors: ["#ffffff"] }, top: { id: "tank", colors: ["#fff6ea"] },
    bottom: { id: "sportShorts", colors: ["#9fe0c0", "#fff6ea"] }, shoes: { id: "sneakers", colors: ["#fff6ea", "#bfc8d8"] } },
];
const B_SKIN = ["#ffe2cc", "#f6cfae", "#e8b48e", "#d9a070", "#b87a50"], B_EYE = ["#4f8fd8", "#7a4a2a", "#3fae86", "#5a3a4a"];
const B_HAIR = [["#5a3428", "#8a5a3c"], ["#e0b070", "#c9905a"], ["#2a2a4a", "#3a2620"], ["#ff9fb8", "#c94f3a"], ["#5a3428", "#3a2620"], ["#8a5a3c", "#b9805a"],
  ["#8a5a3c", "#5a3428"], ["#5a3428", "#3a2620"], ["#2a1c18", "#3a2620"]];
export function beachLook(r) {
  const i = Math.floor(r() * BEACH.length), p = BEACH[i], hc = B_HAIR[i][Math.floor(r() * 2)];
  return { ...B0, ...p, hair: { ...p.hair, color: hc }, skin: B_SKIN[Math.floor(r() * B_SKIN.length)], eye: B_EYE[Math.floor(r() * B_EYE.length)] };
}
