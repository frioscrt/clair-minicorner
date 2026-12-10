// Đồ đạc căn hộ (Mốc 5 cuộc sống). Clair chốt 06/12: đồ đạc KHÔNG dời chỗ. Phòng có 10 chỗ cố định
// (giường, tủ, bàn trang điểm, tủ đầu giường + đèn, chậu cây, tranh, kệ, đồng hồ, thảm, rèm); mỗi chỗ có nhiều kiểu
// vẽ bằng code. Mua kiểu mới bằng xu rồi chọn để thay món ở chỗ đó.
// Kiểu đi theo bộ: Cozy (phòng có sẵn), Princess, Mint, Vintage. Thêm bộ = thêm một khoá vào mọi chỗ trong SLOTS + SETS.
// Toạ độ: `box` của chỗ tính trong hệ vẽ phòng sau khi dịch DX (như code phòng Mốc 1–4). Hàm vẽ kiểu nhận g đã dịch
// về góc trên trái của box (sàn ở y = h), trừ kiểu Cozy vẽ y như cũ theo toạ độ phòng (abs).
// Ván lưu: home = { use: { [chỗ]: bộ }, own: ["chỗ/bộ", ...] }; kiểu Cozy luôn có, không ghi vào own.
import { B, DX } from "./phong.js";
import { artOf } from "./ban-ve.js";
import { NEW } from "./noi-that-moi.js";
// kiểu vẽ của một chỗ theo bản đang chọn: bản vẽ lại 06/12 (song/noi-that-moi.js) hoặc bản cũ trong SLOTS bên dưới
export const variant = (s, set, ver = artOf("furni")) => (ver === "new" && NEW[s.id]?.[set]) || s.v[set] || s.v.cozy;

function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function O(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
function heart(g, x, y, s, c) { g.fillStyle = c; g.fillRect(x, y, s, s); g.fillRect(x + s + 1, y, s, s); g.fillRect(x - 1 + 1, y + s, 2 * s + 1, s); g.fillRect(x + Math.floor(s / 2), y + 2 * s, s + 1, Math.max(1, Math.floor(s / 2) + 1)); }

export const SETS = ["cozy", "princess", "mint", "vintage"];
export const SET_NAME = { cozy: "Cozy", princess: "Pastel Princess", mint: "Mint Modern", vintage: "Vintage" };

// ---------------- khuôn dùng chung (toạ độ trong box) ----------------
// giường 102×86: khung, đệm, gối, chăn; đầu/cuối giường vẽ riêng từng bộ
function bedBase(g, p) {
  R(g, 10, 56, 82, 16, p.rail); R(g, 10, 56, 82, 2, p.railL); R(g, 10, 70, 82, 2, p.railD);
  R(g, 14, 72, 4, 14, p.railD); R(g, 84, 72, 4, 14, p.railD);
  R(g, 10, 42, 82, 14, p.sheet); R(g, 10, 54, 82, 2, "#efe0d0");
  R(g, 12, 34, 22, 10, p.pillow); R(g, 12, 42, 22, 2, "#e6d8ca"); R(g, 13, 33, 20, 1, p.pillow);
  R(g, 34, 38, 58, 22, p.blanket); R(g, 34, 38, 58, 2, p.blanketL); R(g, 34, 58, 58, 2, p.blanketD);
  R(g, 90, 38, 2, 26, p.blanketD);
}
// tủ 90×170
function wardBase(g, p) {
  R(g, 4, 20, 82, 150, p.body);
  R(g, 0, 14, 90, 7, p.top); R(g, 0, 21, 90, 1, p.dark);
  R(g, 4, 162, 82, 8, p.top); R(g, 8, 168, 6, 2, p.dark); R(g, 76, 168, 6, 2, p.dark);
  for (const dx of [8, 46]) {
    R(g, dx, 26, 36, 132, p.door); R(g, dx, 26, 36, 1, p.doorL);
    if (p.panel) { R(g, dx + 4, 32, 28, 52, p.panel); R(g, dx + 4, 90, 28, 62, p.panel); R(g, dx + 4, 32, 28, 1, p.panelD); R(g, dx + 4, 90, 28, 1, p.panelD); }
  }
  R(g, 45, 26, 1, 132, p.dark);
}
// rèm 80×92: thanh treo, hai vạt 12 cột, dây buộc
function curtainBase(g, p) {
  for (const [x0, dir] of [[0, 1], [80, -1]]) {
    for (let i = 0; i < 12; i++) R(g, dir > 0 ? x0 + i : x0 - i - 1, 3, 1, p.len || 88, p.cols[i % p.cols.length]);
    R(g, dir > 0 ? x0 : x0 - 12, 50, 12, 3, p.tie);
  }
  R(g, 0, 0, 80, 3, p.rod);
}
const tick4 = (g, cx, cy, r, c) => { for (const [x, y] of [[0, -r], [0, r], [-r, 0], [r, 0]]) R(g, cx + x - 1, cy + y - 1, 2, 2, c); };
function hands(g, cx, cy, min, c, lh = 4, lm = 6) {
  const h = ((min / 60) % 12) / 12 * Math.PI * 2, m = (min % 60) / 60 * Math.PI * 2;
  g.fillStyle = c;
  for (let i = 0; i <= lh; i++) g.fillRect(Math.round(cx + Math.sin(h) * i) - 1, Math.round(cy - Math.cos(h) * i) - 1, 2, 2);
  for (let i = 0; i <= lm; i++) g.fillRect(Math.round(cx + Math.sin(m) * i), Math.round(cy - Math.cos(m) * i), 1, 1);
}

// ---------------- 10 chỗ ----------------
// price: giá mỗi kiểu mới của chỗ đó (kiểu Cozy có sẵn). use: chạm món trong phòng thì làm gì.
export const SLOTS = [
  { id: "bed", name: "Bed", box: [6, B - 86, 102, 86], price: 800, use: "bed", go: 64, v: {
    cozy: { abs: true, draw(g) {
      R(g, 8, B - 82, 9, 82, "#8f5f3c"); R(g, 6, B - 86, 13, 6, "#a8704a"); R(g, 10, B - 78, 5, 70, "#a8704a");
      R(g, 98, B - 54, 7, 54, "#8f5f3c"); R(g, 96, B - 57, 11, 5, "#a8704a");
      R(g, 16, B - 30, 82, 16, "#a8704a"); R(g, 16, B - 30, 82, 2, "#c4895d"); R(g, 16, B - 16, 82, 2, "#7a4e30");
      R(g, 20, B - 14, 4, 14, "#7a4e30"); R(g, 90, B - 14, 4, 14, "#7a4e30");
      R(g, 16, B - 44, 82, 14, "#fff8f0"); R(g, 16, B - 32, 82, 2, "#efe0d0");
      R(g, 18, B - 52, 22, 10, "#ffffff"); R(g, 18, B - 44, 22, 2, "#e6d8ca"); R(g, 19, B - 53, 20, 1, "#f4ece2");
      R(g, 40, B - 48, 58, 22, "#ff9fb8"); R(g, 40, B - 48, 58, 2, "#ffc0d0"); R(g, 40, B - 28, 58, 2, "#e07a96");
      for (let x = 46; x < 96; x += 10) for (let y = B - 43; y < B - 30; y += 7) R(g, x + ((y >> 2) & 4), y, 2, 2, "#fff0f4");
      R(g, 96, B - 48, 2, 26, "#e07a96");
    } },
    princess: { draw(g) {
      // đầu giường vòm trắng viền vàng, tim hồng; cuối giường thấp có quả cầu vàng; chăn hồng có tim, mép ren
      O(g, 9, 14, 9, 12, "#f2d36b"); O(g, 9, 14, 7, 10, "#fffaf4"); R(g, 0, 14, 18, 72, "#f2d36b"); R(g, 2, 14, 14, 72, "#fffaf4");
      heart(g, 5, 10, 3, "#ff7aa0"); R(g, 2, 40, 14, 2, "#ffd6e2"); R(g, 2, 60, 14, 2, "#ffd6e2");
      bedBase(g, { rail: "#fffaf4", railL: "#ffffff", railD: "#e8d2c0", sheet: "#fff8f0", pillow: "#ffd6e2", blanket: "#ff9fc0", blanketL: "#ffc0d6", blanketD: "#e07a9e" });
      for (let x = 40; x < 88; x += 12) heart(g, x + ((x >> 2) & 4), 44, 2, "#fff0f6");
      for (let x = 34; x < 92; x += 4) R(g, x, 60, 2, 2, "#ffffff");
      R(g, 92, 30, 8, 56, "#fffaf4"); R(g, 92, 30, 8, 1, "#e8d2c0"); O(g, 96, 27, 4, 4, "#f2d36b"); R(g, 95, 25, 2, 1, "#fff4b0");
    } },
    mint: { draw(g) {
      // giường bục thấp, đầu giường tấm nệm xám, chăn mint, gối trắng + xám
      R(g, 0, 18, 14, 68, "#d8dbe4"); R(g, 2, 20, 10, 64, "#e8ebf2"); for (let y = 26; y < 80; y += 12) R(g, 2, y, 10, 1, "#c8ccd8");
      R(g, 8, 62, 88, 18, "#e8ebf2"); R(g, 8, 62, 88, 2, "#ffffff"); R(g, 8, 78, 88, 2, "#b8bcc8"); R(g, 12, 80, 3, 6, "#9aa0b0"); R(g, 89, 80, 3, 6, "#9aa0b0");
      R(g, 12, 48, 82, 14, "#ffffff"); R(g, 12, 60, 82, 2, "#e0e4ec");
      R(g, 14, 40, 20, 10, "#ffffff"); R(g, 14, 48, 20, 2, "#dfe3ea"); R(g, 26, 42, 14, 8, "#b8bcc8");
      R(g, 38, 44, 56, 20, "#8fd8c0"); R(g, 38, 44, 56, 2, "#b8eadb"); R(g, 38, 62, 56, 2, "#5fae96"); R(g, 92, 44, 2, 22, "#5fae96");
      R(g, 38, 52, 56, 3, "#ffffff");
    } },
    vintage: { draw(g) {
      // gỗ óc chó, cột đầu giường có núm, tấm khắc; chăn đỏ rượu hoạ tiết kem
      R(g, 0, 0, 6, 86, "#5a3a24"); R(g, 14, 6, 6, 80, "#5a3a24"); O(g, 3, -1, 4, 4, "#7a4e30"); O(g, 17, 5, 4, 4, "#7a4e30");
      R(g, 6, 10, 8, 60, "#7a4e30"); O(g, 10, 12, 4, 4, "#8f5f3c"); R(g, 7, 24, 6, 1, "#c4895d"); R(g, 7, 44, 6, 1, "#c4895d");
      bedBase(g, { rail: "#6a4430", railL: "#8f5f3c", railD: "#4a2e1c", sheet: "#fff6e6", pillow: "#fff6e6", blanket: "#9a2f45", blanketL: "#b8485e", blanketD: "#6e1f30" });
      for (let x = 40; x < 90; x += 8) for (let y = 43; y < 58; y += 7) { R(g, x + ((y >> 1) & 4), y, 2, 1, "#f2dcb8"); R(g, x + ((y >> 1) & 4) - 1 + 1, y + 1, 1, 1, "#f2dcb8"); }
      R(g, 92, 28, 7, 58, "#5a3a24"); O(g, 95, 26, 4, 4, "#7a4e30");
    } },
  } },
  { id: "nightstand", name: "Bedside lamp", box: [106, B - 56, 24, 56], price: 320, say: "lamp", v: {
    cozy: { abs: true, draw(g) {
      R(g, 108, B - 34, 20, 34, "#a8704a"); R(g, 106, B - 36, 24, 3, "#c4895d");
      R(g, 111, B - 28, 14, 10, "#c4895d"); R(g, 116, B - 24, 4, 2, "#f2d36b");
      R(g, 115, B - 44, 6, 8, "#fff4e6"); R(g, 117, B - 48, 2, 4, "#d9c8b8");
      R(g, 111, B - 56, 14, 12, "#ffd6e2"); R(g, 111, B - 45, 14, 1, "#ffb8cc");
    }, shade: [5, 0, 14, 12] },
    princess: { draw(g) {
      O(g, 12, 24, 12, 3, "#fffaf4"); R(g, 1, 24, 22, 32, "#ffd6e2"); for (let x = 1; x < 23; x += 3) R(g, x, 26, 1, 30, "#ffc0d6"); for (let x = 1; x < 23; x += 4) R(g, x, 53, 3, 3, "#ffffff");
      R(g, 10, 12, 4, 10, "#f2d36b"); R(g, 8, 20, 8, 2, "#f2d36b");
      R(g, 4, 0, 16, 12, "#ffb8d0"); for (let x = 4; x < 20; x += 3) R(g, x, 11, 2, 2, "#ffffff"); R(g, 4, 0, 16, 1, "#ffd6e6");
    }, shade: [4, 0, 16, 12] },
    mint: { draw(g) {
      R(g, 2, 24, 20, 32, "#e8ebf2"); R(g, 2, 24, 20, 2, "#ffffff"); R(g, 2, 38, 20, 1, "#c8ccd8"); R(g, 9, 30, 6, 2, "#8fd8c0"); R(g, 9, 44, 6, 2, "#8fd8c0");
      R(g, 11, 12, 2, 12, "#9aa0b0"); R(g, 7, 22, 10, 2, "#9aa0b0");
      O(g, 12, 9, 8, 7, "#ffffff"); R(g, 4, 9, 16, 4, "#ffffff"); R(g, 4, 12, 16, 1, "#dfe3ea");
    }, shade: [4, 2, 16, 11] },
    vintage: { draw(g) {
      R(g, 2, 22, 20, 30, "#6a4430"); R(g, 0, 20, 24, 3, "#8f5f3c"); R(g, 5, 26, 14, 9, "#7a4e30"); R(g, 11, 30, 2, 2, "#e0b050"); R(g, 5, 38, 14, 9, "#7a4e30"); R(g, 11, 42, 2, 2, "#e0b050");
      R(g, 3, 52, 3, 4, "#4a2e1c"); R(g, 18, 52, 3, 4, "#4a2e1c");
      R(g, 11, 8, 2, 12, "#e0b050"); R(g, 7, 18, 10, 2, "#e0b050");
      R(g, 4, 2, 16, 7, "#2f7f62"); R(g, 4, 2, 16, 1, "#4fa080"); R(g, 4, 8, 16, 1, "#1f5f48");
    }, shade: [4, 2, 16, 7] },
  } },
  { id: "plant", name: "Plant", box: [124, B - 52, 24, 52], price: 200, say: "plant", v: {
    cozy: { abs: true, draw(g, season) {
      R(g, 130, B - 16, 12, 16, "#e86a3a"); R(g, 129, B - 18, 14, 3, "#ff8a5a");
      const leaf = { spring: "#3fae86", summer: "#2f9e6a", autumn: "#e0913a", winter: "#2f7f62" }[season] || "#3fae86";
      g.fillStyle = leaf;
      for (const [x, y, w, h] of [[134, B - 44, 4, 26], [128, B - 36, 6, 4], [138, B - 40, 6, 4], [126, B - 28, 8, 4], [138, B - 30, 8, 4], [131, B - 48, 3, 6]]) g.fillRect(x, y, w, h);
      if (season === "summer") for (const [x, y, w, h] of [[124, B - 42, 6, 4], [142, B - 46, 6, 4], [140, B - 22, 6, 3]]) g.fillRect(x, y, w, h);
      R(g, 135, B - 40, 1, 20, season === "autumn" ? "#a85a24" : "#2b8a6a");
      if (season === "autumn") { g.fillStyle = "#f2c34a"; for (const [x, y] of [[129, B - 35], [141, B - 39], [127, B - 27], [131, B - 47]]) g.fillRect(x, y, 2, 2); R(g, 145, B - 2, 3, 2, "#e0913a"); }
      if (season === "spring") for (const [x, y] of [[131, B - 50], [126, B - 38], [143, B - 42], [125, B - 30], [145, B - 32]]) { R(g, x, y, 3, 3, "#ff9fc0"); R(g, x + 1, y + 1, 1, 1, "#fff0a8"); }
      if (season === "summer") { R(g, 131, B - 52, 5, 5, "#ffd34a"); R(g, 133, B - 50, 1, 1, "#e86a3a"); }
      if (season === "winter") {
        for (const [x, y] of [[128, B - 38], [143, B - 42], [126, B - 30], [145, B - 32], [132, B - 49]]) R(g, x, y, 2, 2, "#e0303e");
        R(g, 129, B - 13, 14, 3, "#e0303e"); R(g, 133, B - 15, 6, 6, "#ff4a5a"); R(g, 135, B - 13, 2, 2, "#b0202e");
      }
    } },
    princess: { draw(g) {
      // bụi hồng trong chậu vàng có chân
      R(g, 6, 38, 12, 10, "#f2d36b"); R(g, 4, 36, 16, 3, "#fff1a8"); R(g, 9, 48, 6, 2, "#e0a030"); R(g, 7, 50, 10, 2, "#f2d36b");
      O(g, 12, 24, 10, 12, "#3fae86"); R(g, 11, 30, 2, 8, "#2b8a6a");
      for (const [x, y] of [[6, 16], [14, 13], [17, 22], [8, 26], [12, 31], [4, 22]]) { O(g, x + 2, y + 2, 3, 3, "#ff7aa0"); R(g, x + 1, y + 1, 2, 2, "#ffc0d6"); }
    } },
    mint: { draw(g) {
      // xương rồng trong chậu trắng tròn
      O(g, 12, 44, 9, 8, "#ffffff"); R(g, 3, 36, 18, 8, "#ffffff"); R(g, 3, 36, 18, 1, "#dfe3ea"); R(g, 3, 42, 18, 2, "#8fd8c0");
      R(g, 9, 10, 7, 27, "#3fae86"); O(g, 12.5, 10, 3.5, 3, "#3fae86"); R(g, 11, 12, 1, 24, "#2b8a6a"); R(g, 14, 12, 1, 24, "#5fc89a");
      R(g, 3, 20, 4, 10, "#3fae86"); R(g, 3, 28, 7, 3, "#3fae86"); R(g, 18, 16, 4, 9, "#3fae86"); R(g, 16, 23, 6, 3, "#3fae86");
      R(g, 11, 6, 3, 2, "#ff9fc0");
    } },
    vintage: { draw(g) {
      // dương xỉ trong chậu đồng
      R(g, 6, 34, 12, 14, "#c08a3a"); R(g, 4, 32, 16, 3, "#e0b050"); R(g, 8, 48, 8, 4, "#a8702a"); R(g, 6, 40, 12, 1, "#a8702a");
      g.fillStyle = "#4f8f3a";
      for (const [x, y, dx] of [[12, 32, -1], [12, 32, 1], [12, 30, -2], [12, 30, 2], [12, 31, 0]]) for (let i = 0; i < 12; i++) g.fillRect(Math.round(x + dx * i * 0.9), Math.round(y - i * (dx ? 1.6 : 2.4) + (Math.abs(dx) > 1 ? i * i * 0.08 : 0)), 3, 2);
      g.fillStyle = "#6faf4a"; for (let i = 0; i < 6; i++) g.fillRect(11, 30 - i * 4, 2, 1);
    } },
  } },
  { id: "vanity", name: "Vanity", box: [218, B - 99, 44, 99], price: 560, use: "vanity", v: {
    cozy: { abs: true, draw(g) {
      O(g, 240, B - 76, 16, 23, "#fff6ee"); O(g, 240, B - 76, 12, 19, "#cfeaf5");
      R(g, 232, B - 90, 3, 12, "#eaf7fc"); R(g, 236, B - 94, 2, 6, "#eaf7fc");
      R(g, 218, B - 46, 44, 5, "#fffaf4"); R(g, 218, B - 41, 44, 1, "#d9c3b0");
      R(g, 222, B - 41, 36, 10, "#fff6ee"); R(g, 238, B - 37, 4, 2, "#f2d36b");
      R(g, 222, B - 31, 3, 31, "#fff6ee"); R(g, 255, B - 31, 3, 31, "#fff6ee");
      R(g, 222, B - 54, 5, 8, "#ff9fb8"); R(g, 223, B - 56, 3, 2, "#f2d36b");
      R(g, 252, B - 52, 6, 6, "#c77dff"); R(g, 228, B - 50, 3, 4, "#9fd0f0");
    } },
    princess: { draw(g) {
      // gương vòm viền vàng có vương miện, bàn hồng phủ váy ren tới sàn
      O(g, 22, 22, 15, 20, "#f2d36b"); R(g, 7, 22, 30, 28, "#f2d36b"); O(g, 22, 22, 12, 17, "#cfeaf5"); R(g, 10, 22, 24, 26, "#cfeaf5");
      R(g, 14, 12, 3, 12, "#eaf7fc"); R(g, 18, 9, 2, 6, "#eaf7fc");
      R(g, 17, 0, 10, 4, "#f2d36b"); R(g, 17, -2, 2, 2, "#f2d36b"); R(g, 21, -3, 2, 3, "#f2d36b"); R(g, 25, -2, 2, 2, "#f2d36b"); R(g, 21, 1, 2, 2, "#ff7aa0");
      R(g, 0, 50, 44, 5, "#fffaf4"); R(g, 0, 54, 44, 1, "#e8d2c0");
      R(g, 1, 55, 42, 44, "#ffc0d6"); for (let x = 3; x < 43; x += 5) R(g, x, 57, 1, 42, "#ffa8c6"); for (let x = 1; x < 43; x += 4) R(g, x, 96, 3, 3, "#ffffff");
      R(g, 1, 55, 42, 3, "#ffd6e6"); heart(g, 19, 64, 2, "#ff7aa0");
      R(g, 4, 43, 5, 7, "#ff9fc0"); R(g, 5, 41, 3, 2, "#f2d36b"); R(g, 34, 45, 6, 5, "#c77dff"); R(g, 36, 43, 2, 2, "#f2d36b");
    } },
    mint: { draw(g) {
      // gương tròn trên chân, bàn trắng ngăn kéo mint, chân kim loại mảnh
      O(g, 22, 22, 14, 14, "#e8ebf2"); O(g, 22, 22, 12, 12, "#cfeaf5"); R(g, 16, 14, 3, 9, "#eaf7fc"); R(g, 21, 36, 2, 14, "#9aa0b0"); R(g, 15, 48, 14, 2, "#9aa0b0");
      R(g, 0, 50, 44, 4, "#ffffff"); R(g, 0, 54, 44, 1, "#c8ccd8"); R(g, 4, 55, 18, 9, "#8fd8c0"); R(g, 22, 55, 18, 9, "#a8e4d2"); R(g, 11, 58, 4, 1, "#ffffff"); R(g, 29, 58, 4, 1, "#ffffff");
      R(g, 4, 64, 2, 35, "#9aa0b0"); R(g, 38, 64, 2, 35, "#9aa0b0");
      R(g, 34, 44, 4, 6, "#ffffff"); R(g, 35, 42, 2, 2, "#8fd8c0"); R(g, 4, 46, 6, 4, "#3fae86");
    } },
    vintage: { draw(g) {
      // gương chữ nhật vòm gỗ tối, bàn chân cong, núm đồng
      O(g, 22, 12, 14, 10, "#5a3a24"); R(g, 8, 12, 28, 38, "#5a3a24"); O(g, 22, 13, 11, 8, "#cfe2e0"); R(g, 11, 13, 22, 34, "#cfe2e0");
      R(g, 14, 10, 3, 14, "#e6f2f0"); R(g, 19, 8, 2, 6, "#e6f2f0"); R(g, 21, 1, 2, 2, "#e0b050");
      R(g, 0, 50, 44, 5, "#7a4e30"); R(g, 0, 50, 44, 1, "#a8704a"); R(g, 3, 55, 38, 12, "#6a4430"); R(g, 12, 60, 3, 2, "#e0b050"); R(g, 29, 60, 3, 2, "#e0b050");
      for (const [x, d] of [[4, 1], [38, -1]]) for (let y = 67; y < 99; y++) R(g, x + Math.round(Math.sin((y - 67) / 32 * Math.PI) * 3 * d), y, 3, 1, "#5a3a24");
      R(g, 4, 44, 4, 6, "#f2dcb8"); R(g, 5, 42, 2, 2, "#e0b050"); R(g, 34, 46, 6, 4, "#9a2f45");
    } },
  } },
  { id: "wardrobe", name: "Wardrobe", box: [264, B - 170, 90, 170], price: 880, use: "wardrobe", v: {
    cozy: { abs: true, draw(g) {
      R(g, 268, B - 150, 82, 150, "#c4895d");
      R(g, 264, B - 156, 90, 7, "#a8704a"); R(g, 264, B - 149, 90, 1, "#7a4e30");
      R(g, 268, B - 8, 82, 8, "#a8704a"); R(g, 272, B - 2, 6, 2, "#7a4e30"); R(g, 340, B - 2, 6, 2, "#7a4e30");
      for (const dx of [272, 310]) {
        R(g, dx, B - 144, 36, 132, "#d49a6c"); R(g, dx, B - 144, 36, 1, "#e4b088");
        R(g, dx + 4, B - 138, 28, 52, "#c98d5e"); R(g, dx + 4, B - 80, 28, 62, "#c98d5e");
        R(g, dx + 4, B - 138, 28, 1, "#b27a4f"); R(g, dx + 4, B - 80, 28, 1, "#b27a4f");
      }
      R(g, 309, B - 144, 1, 132, "#8f5f3c");
      R(g, 302, B - 88, 3, 8, "#f2d36b"); R(g, 313, B - 88, 3, 8, "#f2d36b");
      R(g, 280, B - 168, 26, 12, "#ff9fb8"); R(g, 278, B - 170, 30, 3, "#ffc0d0"); R(g, 290, B - 168, 4, 12, "#fff0f4");
      R(g, 318, B - 164, 20, 8, "#9fd0f0"); R(g, 317, B - 165, 22, 2, "#bfe3f0");
    } },
    princess: { draw(g) {
      wardBase(g, { body: "#fffaf4", top: "#f2d36b", dark: "#e0b050", door: "#ffffff", doorL: "#fff4f8", panel: "#ffd6e6", panelD: "#ffb8d0" });
      for (let x = 0; x < 90; x += 6) O(g, x + 3, 14, 3, 2, "#f2d36b");
      heart(g, 22, 56, 3, "#ff9fc0"); heart(g, 60, 56, 3, "#ff9fc0");
      O(g, 41, 84, 2, 3, "#f2d36b"); O(g, 50, 84, 2, 3, "#f2d36b");
      // vương miện trên nóc
      R(g, 33, 4, 24, 8, "#f2d36b"); for (const x of [33, 41, 49, 55]) R(g, x, 0, 2, 4, "#f2d36b"); O(g, 45, 1, 2, 2, "#f2d36b");
      R(g, 37, 7, 3, 3, "#ff7aa0"); R(g, 44, 6, 3, 3, "#9fd0f0"); R(g, 51, 7, 3, 3, "#c77dff");
    } },
    mint: { draw(g) {
      wardBase(g, { body: "#e8ebf2", top: "#ffffff", dark: "#b8bcc8", door: "#a8e4d2", doorL: "#c8f0e2" });
      R(g, 8, 110, 36, 1, "#8fd8c0"); R(g, 46, 110, 36, 1, "#8fd8c0");
      R(g, 40, 60, 2, 40, "#9aa0b0"); R(g, 49, 60, 2, 40, "#9aa0b0");
      // chậu cây nhỏ + hộp trên nóc
      R(g, 14, 4, 26, 10, "#ffffff"); R(g, 14, 4, 26, 1, "#dfe3ea"); R(g, 22, 7, 10, 2, "#8fd8c0");
      R(g, 60, 6, 10, 8, "#ffffff"); R(g, 62, -2, 2, 8, "#3fae86"); R(g, 65, -4, 2, 10, "#3fae86"); R(g, 59, 1, 3, 2, "#3fae86"); R(g, 67, 0, 3, 2, "#3fae86");
    } },
    vintage: { draw(g) {
      wardBase(g, { body: "#6a4430", top: "#5a3a24", dark: "#3a2414", door: "#7a4e30", doorL: "#8f5f3c", panel: "#6a4430", panelD: "#4a2e1c" });
      // đỉnh vòm khắc
      O(g, 45, 14, 30, 8, "#5a3a24"); O(g, 45, 12, 6, 4, "#8f5f3c"); R(g, 43, 9, 4, 2, "#e0b050");
      for (const dx of [8, 46]) { O(g, dx + 18, 50, 8, 10, "#8f5f3c"); O(g, dx + 18, 50, 6, 8, "#7a4e30"); }
      O(g, 41, 84, 2, 2, "#e0b050"); O(g, 50, 84, 2, 2, "#e0b050");
      R(g, 6, 162, 4, 8, "#3a2414"); R(g, 80, 162, 4, 8, "#3a2414");
      // hộp mũ đỏ rượu
      R(g, 10, -2, 22, 12, "#9a2f45"); R(g, 8, -4, 26, 3, "#b8485e"); R(g, 20, -2, 2, 12, "#f2dcb8");
    } },
  } },
  { id: "picture", name: "Painting", box: [38, 44, 40, 36], price: 160, say: "picture", v: {
    cozy: { abs: true, draw(g) {
      R(g, 38, 44, 40, 36, "#8f5f3c"); R(g, 41, 47, 34, 30, "#bfe3d0");
      R(g, 41, 66, 34, 11, "#3aa3b0"); R(g, 41, 64, 34, 2, "#fff1c9");
      O(g, 64, 58, 5, 5, "#ff9f7a");
      R(g, 48, 58, 2, 8, "#e86a3a"); R(g, 47, 57, 4, 1, "#fff4e6");
    } },
    princess: { draw(g) {
      // khung vàng có góc tròn, lâu đài hồng
      R(g, 0, 0, 40, 36, "#f2d36b"); for (const [x, y] of [[0, 0], [36, 0], [0, 32], [36, 32]]) O(g, x + 2, y + 2, 3, 3, "#fff1a8");
      R(g, 3, 3, 34, 30, "#ffe9f2"); R(g, 3, 26, 34, 7, "#bfe3d0");
      R(g, 13, 14, 14, 14, "#ffc0d6"); R(g, 10, 10, 5, 18, "#ff9fc0"); R(g, 25, 10, 5, 18, "#ff9fc0");
      g.fillStyle = "#c77dff"; for (const x of [10, 25]) { g.beginPath(); g.moveTo(x - 1, 10); g.lineTo(x + 6, 10); g.lineTo(x + 2.5, 4); g.fill(); }
      R(g, 18, 21, 4, 7, "#e07a9e"); R(g, 17, 16, 2, 2, "#fff6ee"); R(g, 21, 16, 2, 2, "#fff6ee");
    } },
    mint: { draw(g) {
      // khung đen mảnh, tranh hình khối tối giản
      R(g, 0, 0, 40, 36, "#2b2230"); R(g, 2, 2, 36, 32, "#fffaf4");
      O(g, 14, 14, 7, 7, "#8fd8c0"); R(g, 18, 18, 14, 12, "#ffd36b"); R(g, 6, 24, 10, 6, "#ff9fb8");
      for (let i = 0; i < 18; i++) R(g, 20 + i, 8 + Math.round(Math.sin(i / 3) * 2), 1, 1, "#2b2230");
    } },
    vintage: { draw(g) {
      // khung bầu dục vàng sẫm, tranh bình hoa
      O(g, 20, 18, 18, 18, "#a8702a"); O(g, 20, 18, 16, 16, "#e0b050"); O(g, 20, 18, 14, 14, "#3a2a3a");
      R(g, 16, 22, 8, 9, "#cfe2e0"); R(g, 17, 21, 6, 1, "#e6f2f0");
      for (const [x, y, c] of [[14, 10, "#e86a7a"], [20, 8, "#f2dcb8"], [25, 11, "#e86a7a"], [17, 15, "#f2d36b"], [23, 16, "#e8a0b0"]]) { O(g, x, y, 3, 3, c); }
      R(g, 13, 14, 2, 4, "#4f8f3a"); R(g, 26, 14, 2, 4, "#4f8f3a");
    } },
  } },
  { id: "shelf", name: "Wall shelf", box: [18, 86, 30, 13], price: 160, v: {
    cozy: { abs: true, draw(g) { R(g, 18, 96, 30, 3, "#a8704a"); R(g, 22, 88, 6, 8, "#ff9fb8"); R(g, 30, 90, 5, 6, "#9fd0f0"); R(g, 38, 86, 4, 10, "#c77dff"); } },
    princess: { draw(g) {
      R(g, 0, 10, 30, 3, "#fffaf4"); R(g, 0, 12, 30, 1, "#f2d36b"); R(g, 2, 13, 2, 2, "#f2d36b"); R(g, 26, 13, 2, 2, "#f2d36b");
      R(g, 3, 4, 7, 6, "#f2d36b"); for (const x of [3, 6, 8]) R(g, x, 2, 2, 2, "#f2d36b"); R(g, 5, 6, 2, 2, "#ff7aa0");
      R(g, 14, 3, 5, 7, "#ffc0d6"); R(g, 15, 1, 3, 2, "#c77dff"); heart(g, 22, 4, 2, "#ff7aa0");
    } },
    mint: { draw(g) {
      R(g, 0, 10, 30, 3, "#ffffff"); R(g, 0, 12, 30, 1, "#c8ccd8");
      R(g, 2, 4, 3, 6, "#8fd8c0"); R(g, 5, 2, 3, 8, "#b8bcc8"); R(g, 8, 3, 3, 7, "#ffd36b");
      R(g, 18, 6, 7, 4, "#ffffff"); R(g, 20, 1, 3, 5, "#3fae86"); R(g, 18, 3, 2, 2, "#3fae86");
    } },
    vintage: { draw(g) {
      R(g, 0, 10, 30, 3, "#6a4430"); R(g, 0, 10, 30, 1, "#8f5f3c"); R(g, 2, 13, 3, 3, "#5a3a24"); R(g, 25, 13, 3, 3, "#5a3a24");
      R(g, 3, 6, 7, 4, "#fff6e6"); R(g, 10, 7, 2, 2, "#fff6e6"); R(g, 3, 6, 7, 1, "#9a2f45");
      R(g, 15, 3, 3, 7, "#f2dcb8"); R(g, 16, 1, 1, 2, "#ffb040"); R(g, 21, 2, 6, 8, "#e0b050"); O(g, 24, 5, 2, 2, "#fff6e6");
    } },
  } },
  { id: "clock", name: "Wall clock", box: [94, 46, 22, 22], price: 200, say: "clock", v: {
    cozy: { draw(g) { O(g, 11, 11, 11, 11, "#a8704a"); O(g, 11, 11, 9, 9, "#fff6ee"); tick4(g, 11, 11, 7, "#8f5f3c"); },
      live(g, min) { hands(g, 11, 11, min, "#5a3a24"); R(g, 10, 10, 2, 2, "#e86a3a"); } },
    princess: { draw(g) {
      O(g, 11, 12, 11, 10, "#ff9fc0"); O(g, 11, 12, 9, 8, "#fffaf4"); tick4(g, 11, 12, 6, "#f2d36b");
      R(g, 6, -1, 4, 3, "#ff7aa0"); R(g, 12, -1, 4, 3, "#ff7aa0"); R(g, 10, 0, 2, 2, "#e0485e");
    }, live(g, min) { hands(g, 11, 12, min, "#e0485e"); } },
    mint: { draw(g) {
      R(g, 1, 1, 20, 20, "#ffffff"); R(g, 1, 1, 20, 1, "#e0e4ec"); R(g, 1, 20, 20, 1, "#c8ccd8"); R(g, 1, 1, 1, 20, "#e0e4ec"); R(g, 20, 1, 1, 20, "#c8ccd8");
      R(g, 10, 3, 2, 2, "#8fd8c0");
    }, live(g, min) { hands(g, 11, 11, min, "#2b2230", 4, 7); } },
    vintage: { draw(g) {
      // đồng hồ đồng có quả lắc ló xuống
      R(g, 10, 20, 2, 10, "#a8702a"); O(g, 11, 31, 3, 3, "#e0b050");
      O(g, 11, 11, 11, 11, "#a8702a"); O(g, 11, 11, 10, 10, "#e0b050"); O(g, 11, 11, 8, 8, "#fff6e6"); tick4(g, 11, 11, 6, "#5a3a24");
    }, live(g, min) { hands(g, 11, 11, min, "#3a2414"); } },
  } },
  { id: "rug", name: "Rug", box: [150, B - 3, 64, 6], price: 160, flat: true, v: {
    cozy: { abs: true, draw(g) { R(g, 150, B - 3, 64, 6, "#5d84c8"); R(g, 152, B - 2, 60, 4, "#9fd0f0"); for (let x = 156; x < 210; x += 6) R(g, x, B - 1, 2, 2, "#fff4e6"); } },
    princess: { draw(g) { R(g, 0, 0, 64, 6, "#ff9fc0"); R(g, 2, 1, 60, 4, "#ffd6e6"); for (let x = 4; x < 60; x += 8) { R(g, x, 2, 2, 2, "#ff7aa0"); R(g, x + 4, 2, 2, 2, "#ffffff"); } for (let x = 0; x < 64; x += 3) R(g, x, 5, 2, 1, "#ffffff"); } },
    mint: { draw(g) { R(g, 0, 0, 64, 6, "#b8bcc8"); for (let x = 0; x < 64; x += 8) R(g, x, 1, 4, 4, "#a8e4d2"); R(g, 0, 0, 64, 1, "#d8dbe4"); } },
    vintage: { draw(g) { R(g, 0, 0, 64, 6, "#9a2f45"); R(g, 3, 1, 58, 4, "#6e1f30"); for (let x = 6; x < 58; x += 6) R(g, x, 2, 3, 2, "#e0b050"); for (let x = -3; x < 67; x += 2) { R(g, x < 0 ? 0 : x, 2, 1, 2, "#f2dcb8"); } R(g, -3, 2, 3, 2, "#f2dcb8"); R(g, 64, 2, 3, 2, "#f2dcb8"); } },
  } },
  { id: "curtains", name: "Curtains", box: [136, 28, 80, 92], price: 240, v: {
    cozy: { draw(g) { curtainBase(g, { cols: ["#e8586e", "#ff7a8c", "#ff8e9e"], tie: "#f2d36b", rod: "#8f5f3c" }); } },
    princess: { draw(g) {
      curtainBase(g, { cols: ["#ffd6e6", "#ffe9f2", "#ffc0d6"], tie: "#ff7aa0", rod: "#f2d36b" });
      for (let x = 0; x < 80; x += 1) R(g, x, 3, 1, 7 + Math.round(Math.abs(Math.sin(x / 80 * Math.PI * 5)) * 4), "#ffffff");
      for (let x = 2; x < 80; x += 8) R(g, x, 12, 2, 2, "#ffc0d6");
      heart(g, 3, 47, 2, "#ff7aa0"); heart(g, 72, 47, 2, "#ff7aa0");
      O(g, 0, 1, 3, 3, "#f2d36b"); O(g, 80, 1, 3, 3, "#f2d36b");
    } },
    mint: { draw(g) {
      curtainBase(g, { cols: ["#a8e4d2", "#b8eadb", "#a8e4d2", "#8fd8c0"], tie: "#ffffff", rod: "#9aa0b0" });
      for (let x = 0; x < 80; x += 6) R(g, x + 1, 3, 2, 2, "#ffffff");
    } },
    vintage: { draw(g) {
      curtainBase(g, { cols: ["#8a2438", "#9a2f45", "#b03a52", "#9a2f45"], tie: "#e0b050", rod: "#a8702a" });
      R(g, -4, 2, 88, 10, "#9a2f45"); R(g, -4, 2, 88, 2, "#b8485e"); for (let x = -4; x < 84; x += 3) R(g, x, 12, 2, 3, "#e0b050");
      O(g, -4, 1, 3, 3, "#e0b050"); O(g, 84, 1, 3, 3, "#e0b050");
    } },
  } },
];
export const slotById = (id) => SLOTS.find((s) => s.id === id);
export const priceOfStyle = (slot, set) => set === "cozy" ? 0 : slotById(slot)?.price ?? 0;

// ---------------- ván ----------------
export const defaultHome = () => ({ use: Object.fromEntries(SLOTS.map((s) => [s.id, "cozy"])), own: [] });
export const owns = (home, slot, set) => set === "cozy" || home.own.includes(`${slot}/${set}`);
const okCode = (c) => { const [s, k] = String(c).split("/"); return slotById(s) && SETS.includes(k) && k !== "cozy"; };
export function cleanHome(h) {
  const d = defaultHome();
  if (!h || typeof h !== "object") return d;
  const own = [...new Set((Array.isArray(h.own) ? h.own : []).filter(okCode))].sort();
  const use = {};
  for (const s of SLOTS) { const k = h.use && h.use[s.id]; use[s.id] = SETS.includes(k) && (k === "cozy" || own.includes(`${s.id}/${k}`)) ? k : "cozy"; }
  return { use, own };
}
// mua kiểu `set` cho chỗ `slot`: trả { ok, coins, home, why }; why = "owned" | "coins" | "gone". Mua xong dùng luôn.
export function buyStyle(slot, set, coins, home) {
  if (!slotById(slot) || !SETS.includes(set) || set === "cozy") return { ok: false, coins, home, why: "gone" };
  if (owns(home, slot, set)) return { ok: false, coins, home, why: "owned" };
  const p = priceOfStyle(slot, set);
  if (coins < p) return { ok: false, coins, home, why: "coins" };
  return { ok: true, coins: coins - p, home: { use: { ...home.use, [slot]: set }, own: [...home.own, `${slot}/${set}`].sort() } };
}
// đổi sang kiểu đã có
export function useStyle(home, slot, set) {
  if (!slotById(slot) || !owns(home, slot, set)) return home;
  return { ...home, use: { ...home.use, [slot]: set } };
}
// số món của bộ đã có / tổng
export const setCount = (home, set) => SLOTS.filter((s) => owns(home, s.id, set)).length;

// ---------------- chạm, vẽ ----------------
// chỗ ở điểm (bx, y) trong dải BASE_W (đã cộng DX); thảm xét sau cùng. Đồ vẽ trước nằm sau nên xét ngược.
const DRAW_ORDER = ["rug", "curtains", "picture", "shelf", "clock", "bed", "nightstand", "plant", "vanity", "wardrobe"];
export function slotAt(bx, y) {
  const hit = (s) => { const [x0, y0, w, h] = s.box; return bx >= x0 + DX && bx <= x0 + DX + w && y >= y0 - (s.flat ? 2 : 0) && y <= y0 + h + (s.flat ? 2 : 0); };
  const list = DRAW_ORDER.slice().reverse().map(slotById);
  return list.find((s) => !s.flat && hit(s)) || list.find((s) => s.flat && hit(s)) || null;
}
export const goOf = (s) => DX + s.box[0] + (s.go ?? Math.round(s.box[2] / 2));

function inBox(g, s, v, fn) {
  g.save(); g.translate(DX, 0);
  if (!v.abs) g.translate(s.box[0], s.box[1]);
  fn(); g.restore();
}
// lớp đồ đạc (vẽ lại khi đổi kiểu hoặc đổi mùa); g đã dịch ox
export function drawFurniture(g, home, season, ver = artOf("furni")) {
  for (const id of DRAW_ORDER) { const s = slotById(id), v = variant(s, home.use[id], ver); inBox(g, s, v, () => v.draw(g, season)); }
}
// kim đồng hồ treo tường (mỗi khung hình)
export function drawLive(g, home, ox, min, ver = artOf("furni")) {
  const s = slotById("clock"), v = variant(s, home.use.clock, ver);
  if (!v.live) return;
  g.save(); g.translate(ox, 0); inBox(g, s, v, () => v.live(g, min)); g.restore();
}
// đèn đầu giường sáng khi tối (gọi sau lớp tối)
export function drawLamp(g, home, ox, dark) {
  if (dark <= 0.2) return;
  const k = Math.min(1, (dark - 0.2) * 3), s = slotById("nightstand"), v = variant(s, home.use.nightstand);
  const [sx, sy, sw, sh] = v.shade, lx = ox + DX + s.box[0] + sx + sw / 2, ly = s.box[1] + sy + sh / 2;
  g.save(); g.globalCompositeOperation = "lighter";
  const gr = g.createRadialGradient(lx, ly, 2, lx, ly, 70);
  gr.addColorStop(0, `rgba(255,190,110,${0.42 * k})`); gr.addColorStop(1, "rgba(255,190,110,0)");
  g.fillStyle = gr; g.fillRect(lx - 70, ly - 70, 140, 140);
  g.restore();
  g.fillStyle = `rgba(255,236,170,${k})`; g.fillRect(ox + DX + s.box[0] + sx, s.box[1] + sy, sw, sh);
}
// hình nhỏ một kiểu cho bảng chọn: vừa khung size×size, phóng nguyên lần
export function thumb(cv, slot, set, season = "spring", size = 72) {
  const s = slotById(slot), v = variant(s, set), [bx, by, w, h] = s.box, pad = 6;
  const tw = w + pad * 2, th = h + pad * 2, sc = Math.max(1, Math.floor(Math.min(size / tw, size / th)));
  const tmp = document.createElement("canvas"); tmp.width = tw; tmp.height = th;
  const t = tmp.getContext("2d"); t.translate(pad, pad);
  if (v.abs) t.translate(-bx, -by);
  v.draw(t, season); if (v.live) v.live(t, 600);
  cv.width = size; cv.height = size;
  const g = cv.getContext("2d"); g.imageSmoothingEnabled = false;
  const f = Math.min(size / tw, size / th), k = sc <= f ? sc : f;
  g.drawImage(tmp, Math.round((size - tw * k) / 2), Math.round((size - th * k) / 2), Math.round(tw * k), Math.round(th * k));
}
