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
const SKY = ["#a9dcf6", "#b4e1f7", "#bfe6f8", "#cbebf9", "#d6effa", "#e1f3fb"];
const SEA = ["#3aa3b0", "#44adb8", "#4fb7c3", "#62c2cb", "#79cfd3"];

// vùng chạm trên quầy [x, y, rộng, cao], rộng hơn hình cho dễ chạm trên điện thoại
export const JSPOTS = {
  bin: [0, 140, 30, 50],
  glass: [122, 126, 34, 64],
  mango: [156, 122, 48, 68],
  melon: [204, 122, 48, 68],
  ice: [252, 130, 48, 60],
  coconut: [96, 190, 78, 56],
};
export const JUICE_PARTS = ["mango", "melon", "ice"];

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
function drawJuice(g, x, y, cup, t) {
  const id = Object.keys(DRINKS).find((k) => DRINKS[k].cup === cup.cup && [...DRINKS[k].parts].sort().join() === [...new Set(cup.parts)].sort().join());
  if (id) return foodIcon(g, id, x, y, t);
  if (cup.cup === "nut") return foodIcon(g, "coconut", x, y, t);
  const gx = x + 4, gy = y + 9, has = (p) => cup.parts.includes(p);
  glassShell(g, gx, gy);
  if (has("mango")) { for (const [i, j] of [[2, 12], [7, 13], [4, 9], [9, 10]]) chunk(g, gx + i, gy + j, "#ffb030"); }
  if (has("melon")) { for (const [i, j] of [[2, 12], [7, 13], [4, 9], [9, 10]]) chunk(g, gx + i, gy + j, "#ff6478"); }
  if (has("ice")) for (const [i, j] of [[3, 5], [8, 4], [5, 1]]) cube(g, gx + i, gy + j + (has("mango") || has("melon") ? 0 : 8));
  R(g, gx + 2, gy + 2, 1, 6, "#ffffff");
}
setCupArt((g, x, y, cup, t) => drawJuice(g, x, y, cup, t));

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
export const FISHER_LOOK = { ...BLANK, skin: "#e8b48e", eye: "#5a4a3a", hair: { id: "pixie", color: "#d8d4cc" },
  top: { id: "tee", colors: ["#6a9ac8", "#fff6ea"] }, bottom: { id: "cargoShorts", colors: ["#c9b088"] }, shoes: { id: "slides", colors: ["#8a6a4a"] },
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
  const s = ramp(SAND), w = ramp(WET);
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
  const bx = 150, by = 44, bw = 140, bh = 66, dw = ramp(DRIFT), cr = ramp("#fff6ea");
  R(g, bx + 20, 30, 1, by - 30, "#c9a46a"); R(g, bx + bw - 21, 30, 1, by - 30, "#c9a46a");   // dây treo
  putAt(g, bx, by, bw, bh, (t) => { box(t, 0, 0, bw, bh, dw); for (let y = 8; y < bh; y += 11) R(t, 2, y, bw - 4, 1, dw.d); box(t, 4, 4, bw - 8, bh - 8, cr); }, { drop: true });
  const n = menu.length, gap = (bw - 8) / n;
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
function shelf(g) {   // kệ gỗ trôi dạt sau lưng Lina: hũ trái cây, ly, chén dừa, chậu cây
  const dw = ramp(DRIFT);
  putAt(g, 8, 50, 128, 30, (t) => {
    box(t, 0, 24, 128, 5, dw);
    for (const [x, c] of [[6, "#ffb84d"], [24, "#ff7a8a"], [42, "#9fd06a"]]) { const r = ramp("#e6f4f8"); box(t, x, 6, 14, 18, r); R(t, x + 2, 11, 10, 11, c); R(t, x + 1, 3, 12, 4, ramp(c).d); P(t, x + 3, 9, "#ffffff"); }
    for (let i = 0; i < 2; i++) ball(t, 68 + i * 12, 18, 6, 4.5, ramp("#8a6a4a"));
    ball(t, 104, 12, 7, 8, ramp("#6aa860"), false); box(t, 98, 16, 13, 8, ramp("#c9734a"));
    for (const [dx, dy] of [[-6, -6], [6, -7], [0, -10]]) R(t, 104 + dx, 12 + dy, 2, 6, "#5f9a52");
  });
}
export function drawJuiceRoom(g, menu) {
  sky(g); sea(g); sand(g);
  palm(g, 440);
  // cột chòi + mái lá
  const dw = ramp(DRIFT);
  for (const x of [2, 296]) box(g, x, 26, 8, Y - 26, dw);
  thatch(g, -18, 326, 0, 26, false);
  lights(g);
  sign(g, 222, 4);
  shelf(g);
  board(g, menu);
}

// ---------- quầy (vẽ sau Lina để che chân) ----------
export function drawJuiceCounter(g) {
  const rt = ramp("#d9b06a"), dw = ramp("#a8805a"), top = Y + 10, w = 302;
  R(g, 0, top, w, QH - top, rt.b);
  for (let y = top; y < QH; y += 4) for (let x = (y / 4) % 2 ? 0 : 2; x < w; x += 4) { R(g, x, y, 2, 2, rt.l); P(g, x + 2, y + 2, rt.d); }
  for (let x = 0; x < w; x += 30) R(g, x, top, 2, QH - top, dw.b);
  R(g, w - 2, top, 2, QH - top, dw.d); R(g, w, top, 1, QH - top, dw.o);
  g.globalAlpha = 0.2; R(g, w + 1, top, 4, QH - top, PLUM); R(g, 0, top, w, 3, PLUM); g.globalAlpha = 1;
  // tua macramé kem ở giữa mặt quầy
  const cr = ramp("#fff6ea"), mx = 200;
  R(g, mx, top + 2, 60, 4, cr.b); R(g, mx, top + 6, 60, 1, cr.d);
  for (let i = 0; i < 30; i++) { const l = 12 + Math.round(Math.sin(i / 29 * Math.PI) * 14); for (let y = top + 7; y < top + 7 + l; y += 2) P(g, mx + i * 2, y + (i % 2), y % 4 ? cr.b : cr.d); }
  // mặt quầy gỗ trôi dạt
  box(g, 0, Y, w + 2, 11, dw);
  for (let x = 10; x < w; x += 33) R(g, x, Y + 4 + (x % 3), 10 + (x % 7), 1, dw.d);
  coconutBasket(g);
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
function cooler(g, x, now, scoop) {   // thùng đá bạc hà, nắp mở, đá chất trên miệng
  const m = ramp(MINT), wt = ramp("#ffffff");
  for (const [dx, dy] of [[6, -40], [13, -42], [20, -41], [28, -40], [10, -37], [24, -37]]) cube(g, x + dx, Y + dy);
  putAt(g, x, Y - 34, 42, 34, (t) => { box(t, 0, 0, 42, 34, m); box(t, 2, 0, 38, 5, wt); R(t, 6, 14, 30, 2, m.d); R(t, 16, 20, 10, 4, wt.b); });
  if (scoop) { const p = Math.floor(now / 100) % 2; cube(g, x - 8 - p * 6, Y - 52 - p * 3); }
}
function basketBin(g, x) {   // giỏ mây đựng bã trái cây
  const b = ramp("#c9a46a");
  putAt(g, x, Y - 24, 24, 24, (t) => { for (let j = 0; j < 24; j++) { const k = Math.floor(j / 8); R(t, k, j, 24 - 2 * k, 1, j % 3 ? b.b : b.d); } for (let i = 2; i < 22; i += 4) R(t, i, 2, 1, 20, b.l); R(t, 0, 0, 24, 2, ramp("#a8805a").b); });
  for (const [dx, c] of [[6, "#ffb030"], [12, "#5bbf7f"], [17, "#ff6478"]]) R(g, x + dx, Y - 26, 4, 2, c);
}
export function drawJuiceStations(g, now, pour, hl) {
  const part = pour && pour.part;
  basketBin(g, 3);
  glassStack(g, 124);
  mangoes(g, 160, now, part === "mango");
  melon(g, 206, now, part === "melon");
  cooler(g, 256, now, part === "ice");
  // khay gỗ đặt ly đang pha
  const tx = CUP_SPOT.x - 4, wd = ramp("#a8805a");
  box(g, tx, Y - 5, 36, 5, wd); R(g, tx + 3, Y - 4, 30, 2, wd.d);
  if (hl) for (const k of hl) {
    const r = JSPOTS[k]; if (!r) continue;
    g.globalAlpha = 0.25 + 0.2 * Math.sin(now / 220);
    if (k === "coconut") R(g, r[0] + 8, r[1] + 2, r[2] - 16, 3, "#fff4b0");
    else R(g, r[0] + 2, Y + 2, r[2] - 4, 3, "#fff4b0");
    g.globalAlpha = 1;
  }
}

// ---------- cảnh sống (vẽ mỗi khung): sóng xô, Coral lướt sóng ngoài xa ----------
export function drawJuiceLive(g, now) {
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
