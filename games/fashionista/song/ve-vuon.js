// L.7 Vườn hoa: hình vẽ bằng code theo tờ 54 (tham-khao/lo-trinh/54-vuon-hoa.png, prompt thiet-ke/prompt-fashionista-to-54-vuon-hoa.md).
// - plotCanvas(stage, f, wet, season): một luống (hộp gỗ 36 × 12 + cây), đáy hình = sàn. Lưu sẵn theo trạng thái.
// - flowerIcon(t, id): bó hoa / gói hạt trong khung 24 × 28 (ô túi đồ, như song/ve-mon.js).
// - seedRack(seeds): giá xoay gói hạt ở Lumi Home (46 × 112), gói theo 3 loại hạt của ngày.
import { R, P, E, ramp, box, ball, put } from "./ve.js";
import { flowerOf, isSeed } from "./vuon.js";

// màu từng loại hoa (theo tờ 54): c = cánh, k = nhuỵ / điểm nhấn, band = viền gói hạt, h = chiều cao thân khi nở
export const FCOL = {
  tulip:      { c: "#ff8fb0", k: "#ffd0dc", band: "#ff8fb0", h: 10 },
  rose:       { c: "#e0485e", k: "#a8283e", band: "#ef6b80", h: 10 },
  sunflower:  { c: "#ffcf3a", k: "#8a5a30", band: "#ffcf3a", h: 13 },
  lavender:   { c: "#a98ae6", k: "#7b5cc4", band: "#b9a0ee", h: 10 },
  cornflower: { c: "#4f7cf0", k: "#2f4fbf", band: "#a7a0ee", h: 10 },
  daisy:      { c: "#fffaf2", k: "#ffd36b", band: "#8fd07a", h: 10 },
  hibiscus:   { c: "#ff5a6a", k: "#ffe07a", band: "#ff6f7e", h: 10 },
  lily:       { c: "#fff0f4", k: "#ff8fb8", band: "#ffa8c8", h: 11 },
  orchid:     { c: "#d48ae6", k: "#fff0a8", band: "#c7a0ee", h: 10 },
};
const ST = "#4fae4a", LF = "#6cc45a";

// đầu hoa nở (rộng ~9–11), tâm (x, y)
export function head(t, f, x, y) {
  const C = FCOL[f], c = ramp(C.c), k = ramp(C.k);
  switch (f) {
    case "tulip":   // chén hoa tròn đáy, 3 mũi cánh tròn, vệt sáng giữa
      E(t, x, y, 4, 3.5, c.b); R(t, x - 4, y - 3, 8, 3, c.b); E(t, x - 2.5, y - 3, 1.6, 1.6, c.b); E(t, x + 2.5, y - 3, 1.6, 1.6, c.b); E(t, x, y - 4, 1.8, 1.8, c.l);
      R(t, x - 1, y - 2, 1, 4, c.l); P(t, x - 2, y - 3, c.h); R(t, x - 3, y + 2, 6, 1, c.d); P(t, x + 2, y - 1, c.d); break;
    case "rose":   // bông tròn, đường xoáy đậm
      ball(t, x, y, 4.5, 4, c, false); R(t, x - 2, y - 2, 4, 1, c.dd); P(t, x + 2, y - 1, c.dd); R(t, x - 1, y, 3, 1, c.dd); P(t, x - 2, y + 1, c.dd); R(t, x - 1, y + 2, 4, 1, c.d); P(t, x - 3, y - 2, c.h); break;
    case "sunflower":   // vòng cánh vàng, nhuỵ nâu có chấm
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; E(t, x + Math.cos(a) * 4.5, y + Math.sin(a) * 4.5, 2, 2, i % 2 ? c.b : c.l); }
      ball(t, x, y, 3, 3, k, false); P(t, x - 1, y - 1, k.l); P(t, x + 1, y, k.dd); P(t, x - 1, y + 1, k.dd); break;
    case "lavender":   // bông dài, từng hạt tím xen hai bên
      for (let j = 0; j < 10; j++) { const w = j < 2 ? 2 : 3; R(t, x - 1 - (j % 2), y - 6 + j, w, 1, j % 3 === 0 ? c.l : c.b); P(t, x + 1 - (j % 2), y - 6 + j, c.d); }
      P(t, x, y - 7, c.h); break;
    case "cornflower":   // cánh tua xanh xoè thành sao, giữa đậm
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; R(t, Math.round(x + Math.cos(a) * 4) - 1, Math.round(y + Math.sin(a) * 4) - 1, 2, 2, i % 2 ? c.b : c.l); }
      E(t, x, y, 3, 3, c.b); E(t, x, y, 1.5, 1.5, k.b); P(t, x - 1, y - 2, c.h); break;
    case "daisy":   // 8 cánh trắng tròn, nhuỵ vàng
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; E(t, x + Math.cos(a) * 3.5, y + Math.sin(a) * 3.5, 1.6, 1.6, i % 2 ? c.b : c.l); }
      ball(t, x, y, 2, 2, k, false); break;
    case "hibiscus":   // 5 cánh to, nhị vàng chìa lên
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; E(t, x + Math.cos(a) * 3.2, y + Math.sin(a) * 3.2, 2.8, 2.8, i % 2 ? c.b : c.l); }
      E(t, x, y, 1.5, 1.5, c.dd); R(t, x, y - 4, 1, 4, k.b); P(t, x, y - 5, k.h); P(t, x + 1, y - 4, k.h); break;
    case "lily":   // sao 6 cánh nhọn trắng, sọc hồng, nhuỵ vàng
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 - Math.PI / 2; for (let r = 1; r <= 5; r++) { const w = r < 4 ? 1 : 0; R(t, Math.round(x + Math.cos(a) * r) - w, Math.round(y + Math.sin(a) * r), 1 + w, 1, r === 2 ? k.b : c.b); } }
      E(t, x, y, 2, 2, c.l); P(t, x, y, "#ffd36b"); P(t, x + 1, y - 1, "#ffd36b"); break;
    case "orchid":   // 2 cánh bên rộng, cánh trên, môi giữa, nhuỵ vàng
      E(t, x - 3, y, 2.8, 2.4, c.b); E(t, x + 3, y, 2.8, 2.4, c.b); E(t, x, y - 3, 2.2, 2.2, c.l); E(t, x, y + 3, 2, 1.6, c.d);
      E(t, x, y, 1.6, 1.6, "#fff6ea"); P(t, x, y, k.b); P(t, x, y + 1, "#ffd36b"); break;
  }
}
// nụ: giọt màu hoa trên đài xanh
function bud(t, f, x, y) {
  const c = ramp(FCOL[f].c), g = ramp("#5fae4a");
  if (f === "lavender") { for (let j = 0; j < 6; j++) R(t, x - (j % 2), y - 4 + j, 2, 1, j % 2 ? c.d : c.b); return; }
  if (f === "sunflower") { ball(t, x, y, 2.5, 2.5, g, false); R(t, x - 1, y - 3, 3, 2, c.b); P(t, x, y - 3, c.l); return; }
  if (f === "daisy" || f === "lily") { E(t, x, y - 1, 1.8, 2.5, ramp(FCOL[f].c).b); P(t, x - 1, y - 2, "#ffffff"); P(t, x, y - 3, ramp(FCOL[f].k).b); R(t, x - 1, y + 1, 3, 1, g.b); return; }
  E(t, x, y - 1, 2, 2.8, c.b); P(t, x - 1, y - 2, c.l); P(t, x, y - 3, c.h); R(t, x - 2, y + 1, 1, 1, g.b); R(t, x + 1, y + 1, 1, 1, g.b); R(t, x - 1, y + 1, 2, 1, g.d);
}
// thân + hai lá chữ V
function stem(t, x, y0, h, leaf = true) {
  const l = ramp(LF);
  R(t, x, y0 - h, 1, h, ST);
  if (leaf && h > 4) { const ly = y0 - Math.max(3, Math.round(h * 0.4)); R(t, x - 2, ly - 1, 2, 1, l.b); P(t, x - 3, ly - 2, l.l); R(t, x + 1, ly, 2, 1, l.b); P(t, x + 3, ly - 1, l.l); }
}
// mầm: hai lá chữ V
function sprout(t, x, base) {
  const l = ramp(LF);
  R(t, x, base - 4, 1, 4, ST); R(t, x - 3, base - 6, 2, 2, l.b); R(t, x - 1, base - 5, 1, 1, l.b); R(t, x + 2, base - 6, 2, 2, l.b); P(t, x + 1, base - 5, l.b); P(t, x - 3, base - 6, l.h); P(t, x + 3, base - 6, l.h);
}

export const PW = 36, PH = 50;   // khung một luống; đáy = sàn
const STEMS = [7, 18, 29];
const cache = new Map();
// hộp gỗ mật ong tờ 54: vành trên sáng, hai tấm ván, mạch giữa; đất có lỗ
function planter(t, base, wet, stage) {
  const wd = ramp("#c99460");
  box(t, 0, base, PW, 12, wd, { hi: false });
  R(t, 0, base, PW, 2, wd.l); R(t, 1, base + 2, PW - 2, 1, wd.d);
  R(t, 1, base + 7, PW - 2, 1, wd.d); R(t, 1, base + 8, PW - 2, 1, wd.l); R(t, 17, base + 3, 1, 4, wd.d); R(t, 17, base + 9, 1, 2, wd.d);
  const soil = wet ? ramp("#4a2e1e") : ramp("#7a4e30");
  R(t, 2, base - 1, PW - 4, 2, soil.b); R(t, 2, base - 1, PW - 4, 1, soil.l);
  if (stage === "empty") for (const x of [6, 13, 21, 28]) R(t, x, base - 1, 2, 1, soil.dd);
}
// stage: empty | seed | sprout | bud | bloom | dead · wet: hôm nay đã tưới (đất sẫm, lấp lánh nước)
export function plotCanvas(stage, f, wet, season = "spring") {
  const key = [stage, f, wet ? 1 : 0, season === "winter" ? "w" : ""].join("|");
  if (cache.has(key)) return cache.get(key);
  const M = 8, c = document.createElement("canvas"); c.width = PW + 2 * M; c.height = PH + 2 * M;
  const g = c.getContext("2d"); g.translate(M, M);
  const base = PH - 12;   // mép trên hộp gỗ
  put(g, PW, PH, (t) => {
    if (stage === "sprout") for (const x of STEMS) sprout(t, x, base);
    else if (stage === "bud") for (const x of STEMS) { const h = 8; stem(t, x, base, h); bud(t, f, x, base - h - 2); }
    else if (stage === "bloom") STEMS.forEach((x, i) => { const h = FCOL[f].h + (i === 1 ? 2 : 0); stem(t, x, base, h); head(t, f, x, base - h - 3); });
    else if (stage === "dead") for (const x of STEMS) {   // thân vàng úa gục, móc cong
      const br = ramp("#b09a50");
      R(t, x, base - 8, 1, 8, br.d); R(t, x + 1, base - 9, 2, 1, br.b); R(t, x + 3, base - 8, 1, 3, br.b); P(t, x + 2, base - 5, br.d); R(t, x - 2, base - 4, 2, 1, br.l);
    }
    else if (stage === "seed") {   // ụ đất + bảng gỗ trắng có hình hoa
      const sl = ramp("#8a5a38");
      for (const x of [4, 13, 22]) { E(t, x + 3, base - 1, 3.5, 2, sl.b); P(t, x + 2, base - 2, sl.l); }
      R(t, 30, base - 8, 1, 8, "#b07a50"); box(t, 26, base - 15, 9, 8, ramp("#fff6ea")); head(t, f, 30, base - 11);
    }
    planter(t, base, wet, stage);
    if (wet) for (const [x, y] of [[4, base - 6], [33, base - 9], [14, base - 3]]) { const w = ramp("#8fd0f8"); P(t, x, y - 1, w.b); R(t, x - 1, y, 3, 1, w.l); P(t, x, y + 1, w.b); P(t, x, y, "#ffffff"); }
    if (season === "winter") R(t, 0, base, PW, 1, "#ffffff");
  }, { M, floor: [0, PW] });
  cache.set(key, c);
  return c;
}

// ---------- ô túi đồ (khung 24 × 28) ----------
// hoa: bó hoa gói giấy kraft, nơ hồng ở chóp · hạt: gói giấy kem, viền trên dưới màu hoa, hình hoa ở giữa
function packet(t, f, x, y, w, h) {
  const pk = ramp("#fff6ea"), band = ramp(FCOL[f].band);
  box(t, x, y, w, h, pk, { hi: false });
  R(t, x, y, w, 3, band.b); R(t, x, y, w, 1, band.l); R(t, x, y + h - 3, w, 3, band.b); R(t, x, y + h - 1, w, 1, band.d);
  for (let i = x + 1; i < x + w - 1; i += 2) P(t, i, y, band.d);   // mép răng cưa
}
// hình hoa trên gói: nền nhạt màu viền gói để hoa trắng vẫn rõ
function packPic(t, f, x, y, w, h) {
  const bd = ramp(FCOL[f].band), white = f === "daisy" || f === "lily";
  R(t, x, y, w, h, white ? bd.l : bd.h); R(t, x, y + h - 1, w, 1, white ? bd.b : bd.l);
}
export function flowerIcon(t, id) {
  const f = flowerOf(id); if (!f) return;
  if (isSeed(id)) { packet(t, f, 3, 3, 18, 22); packPic(t, f, 6, 7, 12, 13); R(t, 12, 15, 1, 4, ST); head(t, f, 12, 12); return; }
  const kp = ramp("#e8b880");
  for (const [x, y] of [[6, 8], [18, 8], [12, 6]]) R(t, x, y, 1, 8, ST);
  for (const [x, y] of [[6, 8], [18, 8], [12, 5]]) head(t, f, x, y);
  for (let j = 0; j < 12; j++) { const w = Math.max(3, 16 - Math.round(j * 1.2)); R(t, 12 - Math.floor(w / 2), 13 + j, w, 1, j < 1 ? kp.l : j > 8 ? kp.d : kp.b); }   // phễu giấy kraft
  R(t, 4, 12, 3, 3, kp.l); R(t, 17, 12, 3, 3, kp.b); R(t, 9, 15, 1, 6, kp.d);   // mép giấy loe, nếp gấp
  const rb = ramp("#ff9fb8");   // nơ hồng ở chóp phễu
  R(t, 8, 23, 3, 3, rb.b); R(t, 13, 23, 3, 3, rb.b); R(t, 11, 23, 2, 2, rb.d); P(t, 8, 23, rb.h); R(t, 10, 26, 1, 2, rb.d); R(t, 13, 26, 1, 2, rb.d);
}

export const RACK_W = 46, RACK_H = 112;
const rackCache = new Map();
// theo tờ 54: chân đế tròn, cột bạc hà, 3 tầng đĩa tròn, mỗi tầng 2 gói hạt, bảng 5 ô màu trên đỉnh
export function seedRack(seeds) {
  const key = seeds.join(",");
  if (rackCache.has(key)) return rackCache.get(key);
  const M = 8, c = document.createElement("canvas"); c.width = RACK_W + 2 * M; c.height = RACK_H + 2 * M;
  const g = c.getContext("2d"); g.translate(M, M);
  put(g, RACK_W, RACK_H, (t) => {
    const mt = ramp("#7fd0bf"), wh = ramp("#fff6ea");
    R(t, 22, 8, 3, RACK_H - 12, mt.b); R(t, 22, 8, 1, RACK_H - 12, mt.l); R(t, 24, 8, 1, RACK_H - 12, mt.d);
    E(t, 23.5, RACK_H - 3, 12, 3, mt.d); E(t, 23.5, RACK_H - 4, 11, 2.5, mt.b); R(t, 18, RACK_H - 10, 11, 6, mt.b);
    box(t, 6, 0, 35, 10, wh); for (let i = 0; i < 5; i++) R(t, 10 + i * 6, 3, 4, 4, ["#ff8fab", "#ffd36b", "#8fd07a", "#6cc4e8", "#c9b6ff"][i]);
    for (let row = 0; row < 3; row++) {
      const y = 14 + row * 30;
      for (let k = 0; k < 2; k++) {
        const f = seeds[(row * 2 + k) % Math.max(1, seeds.length)] || "daisy", x = k ? 25 : 5;
        packet(t, f, x, y + 4, 16, 19); packPic(t, f, x + 2, y + 8, 12, 11); R(t, x + 8, y + 15, 1, 3, ST); head(t, f, x + 8, y + 12);
      }
      E(t, 23.5, y + 24, 22, 3, mt.d); E(t, 23.5, y + 23, 22, 2.5, mt.b); R(t, 3, y + 22, 41, 1, mt.l);
    }
  }, { M, floor: [10, 38] });
  rackCache.set(key, c);
  return c;
}
