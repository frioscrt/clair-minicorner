// C5.3 phần 1, Chapter 5 Đoạn 2: màn LED trên đầu sân khấu Neon chiếu đoạn phim lookbook Virtual Realm của Ne.On (chạy lặp).
// Người mẫu đội kính che mắt, không thấy mặt (là Nova, lộ ra ở Đoạn 5: da + màu tóc của Nova). Mặc đủ set Virtual Realm
// (do/set/virtual-realm.js) với tóc hai bím xoăn vrTwin. Phim: màn bật (nhiễu) → toàn thân, cánh nhún, tai nghe nhấp nháy
// → máy quay đi chậm lại gần mái tóc, một vệt sáng tím chạy dọc từng lọn. Vẽ bằng code, khung LW×LH, phóng to bằng CSS.
import { drawLina, W, H } from "../lina-hd.js";
import { pixText, pixWidth } from "./pho.js";

export const LW = 200, LH = 120;
export const LOOK_T = { boot: 700, full: 3400, zoom: 2200, hold: 3600 };   // ms: bật màn · toàn thân · máy quay lại gần · lượn quanh tóc
export const LOOK_LOOP = LOOK_T.boot + LOOK_T.full + LOOK_T.zoom + LOOK_T.hold;

// Nova (song/thi.js) đội kính, mặc nguyên set Virtual Realm
export const VR_MODEL = {
  tall: "hi", skin: "#e8b896", eye: "#d85a9a", hair: { id: "vrTwin", color: "#ff9fc6" },
  hat: { id: "vrCatPhones" }, top: { id: "vrJacket" }, skirt: { id: "vrSkirt" }, back: { id: "vrWings" },
  necklace: { id: "vrChoker" }, earrings: { id: "vrCrystals" }, other: { id: "vrGloves" }, socks: { id: "vrWarmers" },
  shoes: { id: "vrSneakers" }, bag: { id: "vrCatTV" }, glasses: { id: "sunClassic", colors: ["#2a1a4a"] },
};
let model = null;
function modelCanvas() {
  if (model) return model;
  const buf = drawLina(VR_MODEL), c = document.createElement("canvas"); c.width = W; c.height = H;
  const img = new ImageData(W, H); img.data.set(buf); c.getContext("2d").putImageData(img, 0, 0);
  let top = 0; for (; top < H; top++) { let any = false; for (let x = 0; x < W; x++) if (buf[(top * W + x) * 4 + 3]) { any = true; break; } if (any) break; }
  let foot = H - 1; for (; foot > 0; foot--) { let any = false; for (let x = 0; x < W; x++) if (buf[(foot * W + x) * 4 + 3]) { any = true; break; } if (any) break; }
  return (model = { c, top, foot });
}
const ease = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k));
const fig = document.createElement("canvas"); fig.width = LW; fig.height = LH;

// vẽ một khung phim lúc t (ms, đã tính lặp); txt = { top, name }
export function paintLookbook(g, t, txt) {
  g.imageSmoothingEnabled = false;
  t = ((t % LOOK_LOOP) + LOOK_LOOP) % LOOK_LOOP;
  // nền màn LED: tím đêm, lưới ô vuông mờ, vạch quét
  g.fillStyle = "#140b2c"; g.fillRect(0, 0, LW, LH);
  for (let y = 0; y < LH; y++) { g.fillStyle = y % 2 ? "#1a1036" : "#170e31"; g.fillRect(0, y, LW, 1); }
  // tia sáng tím xanh xoay chậm sau lưng người mẫu
  g.save(); g.globalAlpha = 0.18; g.translate(LW / 2, LH * 0.55);
  for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.fillStyle = i % 2 ? "#7fe3ef" : "#c48cff"; g.beginPath(); g.moveTo(0, 0); g.lineTo(-6, -LW); g.lineTo(6, -LW); g.fill(); }
  g.restore();
  if (t < LOOK_T.boot) {   // bật màn: nhiễu rồi vạch sáng mở ra
    const k = t / LOOK_T.boot;
    for (let i = 0; i < 260; i++) { const x = (i * 97 + Math.floor(t / 40) * 31) % LW, y = (i * 53 + Math.floor(t / 40) * 17) % LH; g.fillStyle = i % 3 ? "#5a4a8a" : "#c9b6ff"; g.fillRect(x, y, 2, 1); }
    const h = Math.round(LH * k); g.fillStyle = "rgba(255,255,255,.5)"; g.fillRect(0, Math.round(LH / 2 - h / 2), LW, Math.max(1, Math.round(h * 0.08)));
    frameEdge(g, t);
    return;
  }
  const m = modelCanvas(), t1 = t - LOOK_T.boot;
  // máy quay: toàn thân → lại gần đầu → lượn trái phải quanh tóc
  const zk = ease((t1 - LOOK_T.full) / LOOK_T.zoom), inHair = t1 > LOOK_T.full + LOOK_T.zoom;
  const s = 0.82 + zk * 0.78;                                     // cỡ người: vừa màn → gần mái tóc
  const fy = m.top + (m.foot - m.top) * (0.5 - zk * 0.2);         // điểm nhìn: giữa người → ngang vai, thấy trọn hai bím
  const pan = inHair ? Math.sin((t1 - LOOK_T.full - LOOK_T.zoom) / 900) * 26 : 0;
  const bob = Math.round(Math.sin(t / 260) * 1.2);                // nhún nhẹ như đang bước tại chỗ
  const f = fig.getContext("2d"); f.imageSmoothingEnabled = false; f.clearRect(0, 0, LW, LH);
  f.save(); f.translate(Math.round(LW / 2 + pan), Math.round(LH * 0.52)); f.scale(s, s);
  f.drawImage(m.c, -W / 2, -fy + bob);
  f.restore();
  // vệt sáng tím chạy dọc từ trên xuống (chỉ đè lên người mẫu)
  f.save(); f.globalCompositeOperation = "source-atop";
  const sy = ((t1 / 9) % (LH + 40)) - 20; f.globalAlpha = 0.4; f.fillStyle = "#e8d1fe"; f.fillRect(0, sy, LW, 5); f.globalAlpha = 0.22; f.fillStyle = "#c48cff"; f.fillRect(0, sy - 6, LW, 6);
  // tai nghe phát sáng: cả người hơi loé hồng xanh theo nhịp
  f.globalAlpha = 0.07 + 0.05 * Math.sin(t / 180); f.fillStyle = Math.floor(t / 520) % 2 ? "#7fe3ef" : "#ff8fd0"; f.fillRect(0, 0, LW, LH);
  f.restore();
  // bóng hắt tím quanh người mẫu
  g.save(); g.globalAlpha = 0.35; g.filter = "blur(2px)"; g.drawImage(fig, 0, 0); g.restore();
  g.drawImage(fig, 0, 0);
  // chữ chạy: trên NE.ON PRESENTS, dưới VIRTUAL REALM (lúc lại gần tóc thì chữ trượt đi)
  const top = txt?.top || "NE.ON PRESENTS", name = txt?.name || "VIRTUAL REALM";
  const ty = Math.round(-zk * 14);
  pixText(g, top, Math.round(LW / 2 - pixWidth(top, 1) / 2), 5 + ty, "#7fe3ef", 1);
  const nw = pixWidth(name, 2), nx = Math.round(LW / 2 - nw / 2), ny = LH - 16 - ty;
  pixText(g, name, nx + 1, ny + 1, "#5a2a8a", 2); pixText(g, name, nx, ny, Math.floor(t / 300) % 4 ? "#ff8fd0" : "#ffffff", 2);
  frameEdge(g, t);
}
// viền màn: bóng đèn nhỏ chạy quanh
function frameEdge(g, t) {
  g.fillStyle = "#2a1a4a"; g.fillRect(0, 0, LW, 2); g.fillRect(0, LH - 2, LW, 2); g.fillRect(0, 0, 2, LH); g.fillRect(LW - 2, 0, 2, LH);
  const on = Math.floor(t / 140);
  for (let x = 4; x < LW - 2; x += 8) { g.fillStyle = (x / 8 + on) % 3 ? "#5a3a8a" : "#ff8fd0"; g.fillRect(x, 0, 2, 2); g.fillRect(LW - x - 2, LH - 2, 2, 2); }
}
