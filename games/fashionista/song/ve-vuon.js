// L.7 Vườn hoa: hình vẽ bằng code (TẠM, chưa có ảnh tham khảo; có ảnh ChatGPT tờ 54 thì vẽ lại theo ảnh).
// - plotCanvas(stage, f, wet, season): một luống (hộp gỗ 36 × 12 + cây), đáy hình = sàn. Lưu sẵn theo trạng thái.
// - flowerIcon(t, id): bó hoa / gói hạt trong khung 24 × 28 (ô túi đồ, như song/ve-mon.js).
// - seedRack(seeds): giá xoay gói hạt ở Lumi Home (44 × 112), gói theo 3 loại hạt của ngày.
import { R, P, E, ramp, box, ball, put } from "./ve.js";
import { flowerOf, isSeed } from "./vuon.js";

// màu từng loại hoa: c = cánh, k = nhuỵ / điểm nhấn, h = chiều cao thân khi nở
export const FCOL = {
  tulip:      { c: "#ff6f9a", k: "#ffd36b", h: 15 },
  rose:       { c: "#e0485e", k: "#a8283e", h: 17 },
  sunflower:  { c: "#ffcf3a", k: "#7a4e30", h: 30 },
  lavender:   { c: "#a98ae6", k: "#7b5cc4", h: 18 },
  cornflower: { c: "#5a8cff", k: "#2f4fbf", h: 15 },
  daisy:      { c: "#fffaf2", k: "#ffd36b", h: 13 },
  hibiscus:   { c: "#ff5a6a", k: "#ffe07a", h: 18 },
  lily:       { c: "#fff0f4", k: "#ff8fb8", h: 22 },
  orchid:     { c: "#d070e0", k: "#fff0a8", h: 16 },
};
const ST = "#3f9e55", LF = "#5cbf6a";

// đầu hoa, tâm (x, y)
export function head(t, f, x, y) {
  const C = FCOL[f], c = ramp(C.c), k = ramp(C.k);
  switch (f) {
    case "tulip":   // chén hoa có 3 mũi cánh
      box(t, x - 3, y - 2, 6, 6, c); R(t, x - 3, y - 4, 2, 2, c.b); R(t, x + 1, y - 4, 2, 2, c.b); P(t, x - 1, y - 3, c.l); R(t, x - 2, y - 1, 1, 3, c.h); break;
    case "rose":   // nụ tròn xoáy
      ball(t, x, y, 3.5, 3.5, c); P(t, x, y - 1, c.dd); P(t, x + 1, y, c.dd); P(t, x - 1, y + 1, c.d); P(t, x - 1, y - 1, c.l); break;
    case "sunflower":   // vòng cánh vàng, nhuỵ nâu to
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; E(t, x + Math.cos(a) * 4.2, y + Math.sin(a) * 4.2, 2, 2, i % 2 ? c.b : c.l); }
      ball(t, x, y, 3, 3, k, false); P(t, x - 1, y - 1, k.l); P(t, x + 1, y + 1, k.dd); break;
    case "lavender":   // bông dài từng chấm tím
      for (let j = 0; j < 8; j++) { P(t, x - 1 + (j % 2), y - 4 + j, j % 3 ? c.b : c.l); P(t, x + (j % 2), y - 4 + j, c.d); }
      P(t, x, y - 5, c.h); break;
    case "cornflower":   // cánh tua xanh xoè
      for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, -2], [2, -2], [-2, 2], [2, 2]]) { P(t, x + dx, y + dy, c.b); P(t, x + Math.sign(dx) * (Math.abs(dx) - 1), y + Math.sign(dy) * (Math.abs(dy) - 1), c.l); }
      R(t, x - 1, y - 1, 3, 3, c.b); P(t, x, y, k.b); break;
    case "daisy":   // 8 cánh trắng, nhuỵ vàng
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; P(t, Math.round(x + Math.cos(a) * 3), Math.round(y + Math.sin(a) * 3), c.b); P(t, Math.round(x + Math.cos(a) * 2), Math.round(y + Math.sin(a) * 2), c.l); }
      R(t, x - 1, y - 1, 2, 2, k.b); P(t, x - 1, y - 1, k.h); break;
    case "hibiscus":   // 5 cánh to, nhị vàng chìa ra
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; E(t, x + Math.cos(a) * 3, y + Math.sin(a) * 3, 2.6, 2.6, i % 2 ? c.b : c.l); }
      P(t, x, y, c.dd); P(t, x + 1, y - 1, k.b); P(t, x + 2, y - 2, k.b); P(t, x + 3, y - 3, k.h); break;
    case "lily":   // loa kèn 3 cánh nhọn, sọc hồng
      R(t, x - 1, y - 1, 3, 4, c.b); R(t, x - 4, y - 3, 3, 2, c.b); P(t, x - 5, y - 4, c.b); R(t, x + 2, y - 3, 3, 2, c.b); P(t, x + 5, y - 4, c.b); R(t, x, y - 5, 1, 4, c.l);
      P(t, x, y, k.b); P(t, x - 3, y - 3, k.b); P(t, x + 3, y - 3, k.b); P(t, x, y + 3, c.d); break;
    case "orchid":   // cánh rộng hai bên, môi giữa vàng
      E(t, x - 3, y - 1, 2.5, 2, c.b); E(t, x + 3, y - 1, 2.5, 2, c.b); E(t, x, y - 3, 1.8, 2, c.l); E(t, x, y + 2, 2, 1.6, c.d);
      P(t, x, y, k.b); P(t, x, y + 1, k.d); break;
  }
}
function bud(t, f, x, y) {
  const c = ramp(FCOL[f].c);
  if (f === "lavender") { for (let j = 0; j < 5; j++) P(t, x, y - 2 + j, c.d); return; }
  if (f === "sunflower") { ball(t, x, y, 2.5, 2.5, ramp("#5fae4a"), false); P(t, x, y - 2, c.b); return; }
  R(t, x - 1, y - 2, 3, 4, ramp("#5fae4a").b); R(t, x - 1, y - 3, 2, 2, c.b); P(t, x, y - 3, c.l);
}
function stem(t, x, y0, h, leaf = true, col = ST) {
  R(t, x, y0 - h, 1, h, col);
  if (leaf && h > 5) { const l = ramp(col === ST ? LF : col); R(t, x - 3, y0 - Math.round(h * 0.45), 3, 2, l.b); R(t, x + 1, y0 - Math.round(h * 0.7), 3, 2, l.b); P(t, x - 3, y0 - Math.round(h * 0.45), l.l); }
}

export const PW = 36, PH = 62;   // khung một luống; đáy = sàn
const STEMS = [[7, 0.9], [18, 1], [29, 0.85]];
const cache = new Map();
// stage: empty | seed | sprout | bud | bloom | dead · wet: hôm nay đã tưới (đất sẫm, ánh nước)
export function plotCanvas(stage, f, wet, season = "spring") {
  const key = [stage, f, wet ? 1 : 0, season === "winter" ? "w" : ""].join("|");
  if (cache.has(key)) return cache.get(key);
  const M = 8, c = document.createElement("canvas"); c.width = PW + 2 * M; c.height = PH + 2 * M;
  const g = c.getContext("2d"); g.translate(M, M);
  const base = PH - 12;   // mặt đất trong hộp
  put(g, PW, PH, (t) => {
    // cây trước, hộp gỗ sau (đè gốc cây)
    if (stage === "sprout") for (const [x] of STEMS) { R(t, x, base - 5, 1, 5, ST); R(t, x - 2, base - 6, 2, 2, LF); R(t, x + 1, base - 5, 2, 2, LF); }
    else if (stage === "bud") for (const [x, k] of STEMS) { const h = Math.round(FCOL[f].h * k * 0.75); stem(t, x, base, h); bud(t, f, x, base - h - 2); }
    else if (stage === "bloom") for (const [x, k] of STEMS) { const h = Math.round(FCOL[f].h * k); stem(t, x, base, h); head(t, f, x, base - h - 3); }
    else if (stage === "dead") for (const [x, k] of STEMS) {   // thân nâu gục, đầu hoa khô rủ xuống
      const h = Math.round(9 * k), br = ramp("#a08050");
      R(t, x, base - h, 1, h, br.d); R(t, x + 1, base - h - 1, 2, 1, br.d); R(t, x + 3, base - h, 1, 3, br.d); R(t, x + 2, base - h + 3, 3, 2, br.b); R(t, x - 3, base - 3, 3, 1, br.b);
    }
    const wd = ramp("#b07a50");
    box(t, 0, base, PW, 12, wd); R(t, 2, base + 6, PW - 4, 1, wd.d); R(t, 17, base + 1, 1, 10, wd.d);
    const soil = wet ? ramp("#4a2e1e") : ramp("#7a4e30");
    R(t, 2, base, PW - 4, 3, soil.b); R(t, 2, base, PW - 4, 1, soil.l);
    if (wet) for (const x of [6, 14, 25, 31]) P(t, x, base + 1, "#9fd0f0");
    if (stage === "empty") for (let x = 4; x < PW - 4; x += 5) P(t, x, base + 1, soil.dd);
    if (stage === "seed") { for (const [x] of STEMS) { R(t, x - 1, base - 1, 3, 1, soil.l); P(t, x, base, "#e8d4a0"); } }
    if (stage === "seed" || stage === "sprout") {   // que cắm nhãn màu hoa
      R(t, 32, base - 9, 1, 9, "#c98d5e"); box(t, 29, base - 13, 7, 5, ramp(FCOL[f].c));
    }
    if (season === "winter") R(t, 0, base - 1, PW, 1, "#ffffff");
  }, { M, floor: [0, PW] });
  cache.set(key, c);
  return c;
}

// ---------- ô túi đồ (khung 24 × 28) ----------
// hoa: bó 3 bông gói giấy kraft, nơ hồng · hạt: gói giấy có hình hoa
export function flowerIcon(t, id) {
  const f = flowerOf(id); if (!f) return;
  if (isSeed(id)) {
    const pk = ramp("#fff1dc"), band = ramp(FCOL[f].c === "#fffaf2" || FCOL[f].c === "#fff0f4" ? FCOL[f].k : FCOL[f].c);
    box(t, 4, 4, 16, 21, pk); for (let x = 4; x < 20; x += 2) P(t, x, 4, pk.d);
    R(t, 5, 20, 14, 3, band.b); R(t, 5, 20, 14, 1, band.l);
    R(t, 5, 7, 14, 12, "#e6f4ff"); R(t, 5, 15, 14, 4, "#9fd88a");
    R(t, 12, 12, 1, 5, ST); head(t, f, 12, 10);
    for (const x of [8, 11, 14]) P(t, x, 22, "#7a4e30");
    return;
  }
  const kp = ramp("#e0b07a");
  for (const [x, y] of [[8, 9], [16, 9], [12, 6]]) { R(t, x, y, 1, 10, ST); }
  for (const [x, y] of [[8, 8], [16, 8], [12, 5]]) head(t, f, x, y);
  for (let j = 0; j < 12; j++) R(t, 6 + Math.floor(j / 2), 14 + j, 12 - j, 1, j < 2 ? kp.l : kp.b);   // phễu giấy
  R(t, 6, 14, 1, 2, kp.d); R(t, 17, 14, 1, 2, kp.d);
  const rb = ramp("#ff9fb8"); R(t, 8, 18, 3, 2, rb.b); R(t, 13, 18, 3, 2, rb.b); P(t, 11, 18, rb.d); P(t, 12, 18, rb.d); R(t, 10, 20, 1, 3, rb.d); R(t, 13, 20, 1, 3, rb.d);
}

// ---------- giá xoay gói hạt ở Lumi Home ----------
export const RACK_W = 44, RACK_H = 112;
const rackCache = new Map();
export function seedRack(seeds) {
  const key = seeds.join(",");
  if (rackCache.has(key)) return rackCache.get(key);
  const M = 8, c = document.createElement("canvas"); c.width = RACK_W + 2 * M; c.height = RACK_H + 2 * M;
  const g = c.getContext("2d"); g.translate(M, M);
  put(g, RACK_W, RACK_H, (t) => {
    const mt = ramp("#6cc4b8"), wh = ramp("#fff6ea");
    R(t, 21, 14, 2, RACK_H - 18, mt.d); R(t, 21, 14, 1, RACK_H - 18, mt.l);
    box(t, 8, RACK_H - 6, 28, 6, mt);
    box(t, 4, 0, 36, 13, wh); R(t, 4, 0, 36, 2, mt.b);
    // chữ SEEDS bằng chấm (không dùng font): vẽ 5 ô màu thay chữ cho gọn
    for (let i = 0; i < 5; i++) R(t, 9 + i * 6, 6, 4, 4, ["#ff8fab", "#ffd36b", "#7cc46a", "#5a8cff", "#c9b6ff"][i]);
    for (let row = 0; row < 3; row++) {
      const y = 18 + row * 28;
      R(t, 2, y + 22, 40, 2, mt.b);
      for (let k = 0; k < 3; k++) {
        const f = seeds[(row + k) % Math.max(1, seeds.length)] || "daisy", x = 3 + k * 13;
        const pk = ramp("#fff1dc"), band = ramp(FCOL[f].c === "#fffaf2" || FCOL[f].c === "#fff0f4" ? FCOL[f].k : FCOL[f].c);
        box(t, x, y + 2, 12, 19, pk); R(t, x + 1, y + 4, 10, 9, "#e6f4ff"); R(t, x + 1, y + 10, 10, 3, "#9fd88a");
        R(t, x + 6, y + 9, 1, 3, ST); head(t, f, x + 6, y + 7);
        R(t, x + 1, y + 15, 10, 4, band.b);
      }
    }
  }, { M, floor: [6, 38] });
  rackCache.set(key, c);
  return c;
}
