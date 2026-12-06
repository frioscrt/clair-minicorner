// Phông nền tấm ảnh chụp với Kai (Đợt 1 nhiệm vụ). Vẽ bằng code, kiểu pixel, khung PW×PH; Lina (72×144) đứng giữa.
// at: "park" | "street" | "cafe" | "sea" | "night" | "garden" (xem SHOOTS trong song/viec.js).
import { artOf } from "./ban-ve.js";
import { SCENES_NEW } from "./anh-moi.js";
export const PW = 120, PH = 150;
const LEAF = { spring: ["#7cc576", "#ffc4d8"], summer: ["#4fa85a", "#3d8f4a"], autumn: ["#e0913a", "#c9603a"], winter: ["#dfe8f0", "#b8c6d6"] };

function R(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function bands(g, cols, y0, y1) { const n = cols.length, h = (y1 - y0) / n; cols.forEach((c, i) => R(g, c, 0, Math.round(y0 + i * h), PW, Math.ceil(h) + 1)); }
function blob(g, c, cx, cy, r) { g.fillStyle = c; for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); g.fillRect(cx - w, cy + y, w * 2, 1); } }
function cloud(g, x, y) { blob(g, "#ffffff", x, y, 5); blob(g, "#ffffff", x + 7, y - 2, 6); blob(g, "#ffffff", x + 14, y, 5); R(g, "#ffffff", x - 3, y, 20, 5); }
function tree(g, x, y, se) { const [a, b] = LEAF[se] || LEAF.spring; R(g, "#7a5236", x - 2, y, 5, 26); blob(g, a, x, y - 4, 13); blob(g, b, x - 5, y - 8, 4); blob(g, b, x + 6, y - 1, 3); blob(g, b, x + 2, y - 12, 3); }
function flower(g, x, y, c) { R(g, c, x - 1, y, 3, 1); R(g, c, x, y - 1, 1, 3); R(g, "#ffe27a", x, y, 1, 1); }

const SCENES = {
  park(g, se) {
    bands(g, ["#9fd6f5", "#b5e0f7", "#cbe9f8", "#dff2fa"], 0, 96);
    cloud(g, 14, 22); cloud(g, 80, 14);
    tree(g, 16, 74, se); tree(g, 104, 70, se);
    R(g, se === "winter" ? "#eef3f8" : "#8fd07a", 0, 96, PW, PH - 96);
    R(g, se === "winter" ? "#dde6ef" : "#7cc068", 0, 96, PW, 3);
    // khăn picnic caro
    for (let y = 0; y < 4; y++) for (let x = 0; x < 9; x++) R(g, (x + y) % 2 ? "#ffffff" : "#ff7a8a", 18 + x * 9 + y * 2, 128 + y * 4, 9, 4);
    R(g, "#c9874a", 92, 120, 14, 9); R(g, "#a86a34", 92, 120, 14, 2); R(g, "#7a5236", 96, 116, 6, 2);   // giỏ
    if (se !== "winter") for (const [x, y, c] of [[8, 108, "#ff9fb8"], [112, 112, "#fff"], [60, 104, "#ffd36b"], [30, 116, "#c77dff"]]) flower(g, x, y, c);
  },
  street(g) {
    bands(g, ["#a8dcf5", "#c3e7f8"], 0, 40);
    R(g, "#ffd6c2", 0, 18, 42, 92); R(g, "#cfe8dc", 42, 10, 40, 100); R(g, "#e7d6f5", 82, 22, 38, 88);
    for (const [x0, w] of [[0, 42], [42, 40], [82, 38]]) for (let y = 26; y < 80; y += 18) for (let x = x0 + 6; x < x0 + w - 8; x += 12) { R(g, "#5a4a7a", x - 1, y - 1, 9, 12); R(g, "#9fd0f0", x, y, 7, 10); R(g, "#ffffff", x, y, 2, 3); }
    // mái hiên sọc
    for (let i = 0; i < 10; i++) R(g, i % 2 ? "#ffffff" : "#ff7aa0", 42 + i * 4, 84, 4, 8);
    R(g, "#5a4a7a", 50, 92, 24, 18); R(g, "#ffe6a8", 52, 94, 20, 16);
    R(g, "#c9c2cf", 0, 110, PW, PH - 110); for (let x = 0; x < PW; x += 16) R(g, "#b3abba", x, 110, 1, PH - 110);
    R(g, "#a39bab", 0, 110, PW, 2);
    R(g, "#5a4a7a", 106, 70, 2, 40); blob(g, "#ffe27a", 107, 68, 3);   // đèn đường
  },
  cafe(g) {
    R(g, "#fff1dc", 0, 0, PW, PH); for (let x = 0; x < PW; x += 12) R(g, "#ffe1c4", x, 0, 6, 104);
    R(g, "#8a5a3c", 0, 104, PW, 3); R(g, "#d9a679", 0, 107, PW, PH - 107);
    for (let x = 0; x < PW; x += 20) R(g, "#c99464", x, 107, 1, PH - 107);
    // cửa sổ có trời
    R(g, "#8a5a3c", 8, 16, 36, 44); R(g, "#bfe6fb", 11, 19, 30, 38); cloud(g, 18, 34); R(g, "#8a5a3c", 25, 19, 2, 38);
    // bảng menu
    R(g, "#5a3a2a", 82, 18, 30, 34); R(g, "#2e3a34", 84, 20, 26, 30); for (let y = 25; y < 46; y += 6) R(g, "#f4f1ec", 87, y, 14 + (y % 4) * 2, 1);
    // bàn tròn + cốc
    R(g, "#8a5a3c", 92, 112, 22, 3); R(g, "#6a4332", 102, 115, 3, 26); R(g, "#ffffff", 98, 106, 7, 6); R(g, "#ff9fb8", 98, 106, 7, 2); R(g, "#ffffff", 105, 108, 2, 2);
    // dây đèn
    for (let x = 4; x < PW; x += 10) { R(g, "#8a5a3c", x, 6 + ((x / 10) % 2), 10, 1); blob(g, "#ffd36b", x + 5, 9, 2); }
  },
  sea(g) {
    bands(g, ["#8fd3f7", "#a8ddf8", "#c2e8fa", "#dbf2fc"], 0, 70);
    blob(g, "#fff3a8", 96, 20, 9); blob(g, "#ffe27a", 96, 20, 7);
    cloud(g, 12, 18);
    bands(g, ["#3f8fd0", "#56a6dc", "#6fbbe6", "#8fcfee"], 70, 100);
    for (let x = 4; x < PW; x += 14) R(g, "#ffffff", x, 82 + (x % 3) * 4, 6, 1);
    R(g, "#f6e1b0", 0, 100, PW, PH - 100); R(g, "#ffffff", 0, 100, PW, 2);
    for (let i = 0; i < 18; i++) R(g, "#e9cf96", (i * 37) % PW, 108 + (i * 23) % 40, 2, 1);
    // ô che nắng
    R(g, "#ffffff", 101, 92, 2, 50);
    for (let i = -14; i <= 14; i++) { const h = Math.round(8 - Math.abs(i) / 2.2); R(g, Math.floor((i + 14) / 5) % 2 ? "#ffffff" : "#ff7a8a", 102 + i, 90 - h, 1, h + 1); }
    blob(g, "#ffd36b", 18, 136, 4); R(g, "#ffffff", 16, 134, 2, 2);   // phao/cát
  },
  night(g) {
    bands(g, ["#2b2245", "#33284f", "#3d2f5c", "#4a3668"], 0, 110);
    // chùm đèn sân khấu
    g.globalAlpha = 0.22;
    for (const [x, c] of [[20, "#ff9fd0"], [60, "#9fd0ff"], [100, "#ffe27a"]]) { g.fillStyle = c; g.beginPath(); g.moveTo(x - 3, 0); g.lineTo(x + 3, 0); g.lineTo(x + 26, 110); g.lineTo(x - 26, 110); g.closePath(); g.fill(); }
    g.globalAlpha = 1;
    for (let i = 0; i < 26; i++) R(g, ["#ff9fd0", "#9fd0ff", "#ffe27a", "#c7a8ff"][i % 4], (i * 53) % PW, (i * 31) % 100 + 4, 2, 2);
    for (let x = 2; x < PW; x += 12) { R(g, "#8a7aa8", x, 12 + ((x / 12) % 2) * 2, 12, 1); blob(g, ["#ffd36b", "#ff9fd0", "#9fe0ff"][(x / 12) % 3 | 0], x + 6, 16, 2); }
    R(g, "#5a3a6a", 0, 110, PW, PH - 110); R(g, "#7a5a8a", 0, 110, PW, 3);
    for (let x = 0; x < PW; x += 10) R(g, "#4a2e5a", x, 114, 5, PH - 114);
  },
  garden(g, se) {
    bands(g, ["#c7ecff", "#d8f2ff", "#e8f8ff"], 0, 100);
    const [a] = LEAF[se] || LEAF.spring;
    R(g, a, 0, 60, PW, 44); for (let x = 0; x < PW; x += 8) blob(g, a, x + 4, 60, 5);
    // vòm hoa
    g.fillStyle = "#ffffff";
    for (let t = 0; t <= 40; t++) { const ang = Math.PI * t / 40, x = 60 - Math.cos(ang) * 40, y = 96 - Math.sin(ang) * 64; g.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 4); }
    for (let t = 0; t <= 40; t += 2) { const ang = Math.PI * t / 40, x = 60 - Math.cos(ang) * 40, y = 96 - Math.sin(ang) * 64; blob(g, t % 4 ? "#ffb3c8" : "#ff7aa0", Math.round(x), Math.round(y), 3); }
    R(g, "#ffffff", 18, 96, 4, 40); R(g, "#ffffff", 98, 96, 4, 40);
    R(g, "#9ed58a", 0, 104, PW, PH - 104);
    g.fillStyle = "#f4ede2"; g.beginPath(); g.moveTo(46, 104); g.lineTo(74, 104); g.lineTo(96, PH); g.lineTo(24, PH); g.closePath(); g.fill();
    for (let i = 0; i < 14; i++) R(g, "#ffffff", (i * 41) % PW, (i * 13) % 40 + 6, 2, 2);   // cánh hoa bay
  },
};

// vẽ phông vào g (đã cỡ PW×PH)
// ver: "new" = bản vẽ lại 06/12 (song/anh-moi.js), "old" = bản cũ (giữ nguyên, chọn ở Menu > Hình cảnh)
export function drawBackdrop(g, at, season, ver = artOf("photo")) {
  g.imageSmoothingEnabled = false;
  const S = ver === "new" ? SCENES_NEW : SCENES;
  (S[at] || S.street)(g, season);
}
// góc ảnh: Lina đứng ở đâu, đứng tới chân y nào
export const STAND = { x: (PW - 72) / 2, foot: 142 };
