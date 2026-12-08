// C4.3 phần 2, Chapter 4 Đoạn 6: buổi chụp cho Maison Pearl ở đài phun nước Glass Office (tối 19:00–21:00, chụp với Kai).
// Lina mặc nguyên bộ Lantern Tide Gala MƯỢN (không vào kho, chụp xong trả lại); phông ảnh riêng: trời đêm, toà kính, dây đèn lồng, đài phun nước.
// Vẽ bằng code, khung PW×PH như song/anh.js; Lina 72×144 đứng giữa, chân ở y 142.
import { PW, PH } from "./anh.js";

// bộ Gala đắp lên Lina: giữ da, mắt, màu tóc của Lina; bỏ hết món đang mặc rồi mặc 10 món của set (tóc Wavy Long kiểu Gala)
export const GALA_LOOK = {
  hat: { id: "galaTiara" }, dress: { id: "galaGown" }, back: { id: "galaCape" }, necklace: { id: "galaChoker" },
  earrings: { id: "galaLanterns" }, bracelet: { id: "galaCuff" }, shoes: { id: "galaHeels" }, bag: { id: "galaClutch" }, other: { id: "galaWand" },
};
const BARE = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
export function galaLook(base) {
  const b = JSON.parse(JSON.stringify(base || {}));
  return { ...b, ...BARE, ...GALA_LOOK, hair: { id: "galaWaves", color: b.hair?.color || "#b9805a" } };
}

function R(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function blob(g, c, cx, cy, r) { g.fillStyle = c; for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); g.fillRect(cx - w, cy + y, w * 2, 1); } }
// đèn lồng tròn: viền nâu, thân cam vàng, quầng sáng mờ
function lantern(g, x, y, c = "#ffb85a") {
  g.globalAlpha = 0.18; blob(g, "#ffe2a0", x, y + 3, 7); g.globalAlpha = 1;
  R(g, "#5a3a4a", x, y - 5, 1, 3);
  R(g, "#8a4422", x - 3, y - 2, 7, 1); R(g, "#8a4422", x - 3, y + 7, 7, 1);
  R(g, "#8a4422", x - 4, y - 1, 9, 8); R(g, c, x - 3, y - 1, 7, 8); R(g, "#ffe27a", x - 1, y, 3, 6); R(g, "#fff6c8", x, y + 1, 1, 3);
  R(g, "#c4662a", x - 3, y + 2, 7, 1); R(g, "#c4662a", x - 3, y + 5, 7, 1);
  R(g, "#d99a32", x, y + 8, 1, 3);
}
export function drawGalaBack(g) {
  g.imageSmoothingEnabled = false;
  // trời đêm xanh tím, vài ngôi sao
  const sky = ["#1f1d4e", "#25235e", "#2e3274", "#3a3482", "#4e2c76"];
  sky.forEach((c, i) => R(g, c, 0, i * 20, PW, 21));
  for (let i = 0; i < 18; i++) R(g, i % 3 ? "#cfb2ec" : "#fff6c8", (i * 47 + 7) % PW, (i * 23) % 60 + 2, 1, 1);
  // toà kính phía sau, cửa sổ sáng vàng / tím
  for (const [x, w, top] of [[0, 30, 34], [30, 26, 22], [88, 32, 28]]) {
    R(g, "#2a2a5e", x, top, w, 100 - top); R(g, "#3a4090", x, top, w, 2);
    for (let y = top + 6; y < 96; y += 8) for (let xx = x + 3; xx < x + w - 3; xx += 6) R(g, (xx * 7 + y) % 5 ? "#4b54ac" : "#ffd878", xx, y, 3, 4);
  }
  // dây đèn lồng võng qua khung (tránh giữa khung, chỗ đầu Lina)
  g.fillStyle = "#8a7aa8";
  for (let x = 0; x < PW; x++) { const y = Math.round(10 + 14 * Math.pow((x - 60) / 60, 2)); g.fillRect(x, y, 1, 1); }
  for (const [x, c] of [[8, "#ffb85a"], [22, "#ff9fb0"], [96, "#ffb85a"], [111, "#ff9fb0"]]) lantern(g, x, Math.round(10 + 14 * Math.pow((x - 60) / 60, 2)) + 5, c);
  // đài phun nước: vòi nước hai bên, bồn đá kem, mặt nước phản chiếu đèn
  g.globalAlpha = 0.7;
  for (const sx of [14, 106]) for (let t = 0; t < 22; t++) { const k = t / 22, x = Math.round(sx + (sx < 60 ? 1 : -1) * k * 10), y = Math.round(96 - Math.sin(k * Math.PI) * 26); R(g, t % 3 ? "#bfe8ff" : "#ffffff", x, y, 2, 2); }
  g.globalAlpha = 1;
  R(g, "#5a3a4a", 0, 99, PW, 1); R(g, "#fff6ea", 0, 100, PW, 5); R(g, "#e0d4c4", 0, 105, PW, 2);
  R(g, "#2e7486", 0, 107, PW, 12);
  for (let i = 0; i < 9; i++) R(g, i % 2 ? "#4fb7c3" : "#8ed6d6", (i * 29) % (PW - 10), 109 + (i * 5) % 8, 8, 1);
  for (const x of [8, 22, 96, 111]) R(g, "#ffd878", x - 1, 111 + (x % 3), 3, 1);   // đèn lồng in bóng xuống nước
  R(g, "#5a3a4a", 0, 119, PW, 1); R(g, "#fff6ea", 0, 120, PW, 4); R(g, "#e0d4c4", 0, 124, PW, 2);
  // sân lát đá trước bồn
  R(g, "#4a4470", 0, 126, PW, PH - 126);
  for (let y = 126; y < PH; y += 8) { R(g, "#3a3460", 0, y, PW, 1); for (let x = (y / 8) % 2 ? 0 : 8; x < PW; x += 16) R(g, "#3a3460", x, y, 1, 8); }
}
