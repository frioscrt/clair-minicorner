// C5.3 phần 1, Chapter 5 Đoạn 2: màn LED trên đầu sân khấu Neon chiếu đoạn phim lookbook Virtual Realm của Ne.On (chạy lặp).
// Hình là ô "Full Set" cắt từ tờ ref 40 (tham-khao/lo-trinh/40-set-virtual-realm.jpg → icon/gacha/virtual-lookbook.jpg),
// có cả nền thành phố ảo; Clair chốt 09/12: chỉ là minh hoạ, không cần giống Nova. Phim: màn bật (nhiễu) → toàn thân,
// nhún nhẹ → máy quay đi chậm lại gần mái tóc, lượn trái phải, một vệt sáng tím chạy dọc. Khung LW×LH, phóng to bằng CSS.
import { pixText, pixWidth } from "./pho.js";

export const LW = 200, LH = 120;
export const LOOK_T = { boot: 700, full: 3400, zoom: 2200, hold: 3600 };   // ms: bật màn · toàn thân · máy quay lại gần · lượn quanh tóc
export const LOOK_LOOP = LOOK_T.boot + LOOK_T.full + LOOK_T.zoom + LOOK_T.hold;

// ảnh 1000×272; người mẫu đứng giữa x≈468, đầu y≈10, chân y≈270
const SHOT = new Image(); SHOT.src = new URL("../icon/gacha/virtual-lookbook.jpg", import.meta.url).href;
const CAM_FULL = { cx: 468, cy: 136, h: 272 };   // toàn thân, thấy cả phố ảo hai bên
const CAM_HAIR = { cx: 468, cy: 100, h: 165 };   // ngang vai, thấy trọn hai bím
const ease = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k));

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
  if (!SHOT.complete || !SHOT.naturalWidth) { frameEdge(g, t); return; }
  const t1 = t - LOOK_T.boot;
  // máy quay: toàn thân → lại gần đầu → lượn trái phải quanh tóc
  const zk = ease((t1 - LOOK_T.full) / LOOK_T.zoom), inHair = t1 > LOOK_T.full + LOOK_T.zoom;
  const h = CAM_FULL.h + (CAM_HAIR.h - CAM_FULL.h) * zk, w = h * LW / LH;
  const pan = inHair ? Math.sin((t1 - LOOK_T.full - LOOK_T.zoom) / 900) * 28 : 0;
  const bob = Math.sin(t / 260) * 1.5;                             // nhún nhẹ như đang bước tại chỗ
  const cx = CAM_FULL.cx + pan, cy = CAM_FULL.cy + (CAM_HAIR.cy - CAM_FULL.cy) * zk;
  const sy = Math.min(Math.max(cy - h / 2 + bob, 0), SHOT.naturalHeight - h);
  g.imageSmoothingEnabled = true;
  g.drawImage(SHOT, cx - w / 2, sy, w, h, 0, 0, LW, LH);
  g.imageSmoothingEnabled = false;
  // vạch quét màn LED
  g.fillStyle = "rgba(20,11,44,.1)"; for (let y = 0; y < LH; y += 2) g.fillRect(0, y, LW, 1);
  // vệt sáng tím chạy dọc từ trên xuống
  const ly = ((t1 / 9) % (LH + 40)) - 20; g.globalAlpha = 0.28; g.fillStyle = "#e8d1fe"; g.fillRect(0, ly, LW, 5); g.globalAlpha = 0.16; g.fillStyle = "#c48cff"; g.fillRect(0, ly - 6, LW, 6);
  // tai nghe phát sáng: cả màn hơi loé hồng xanh theo nhịp
  g.globalAlpha = 0.05 + 0.04 * Math.sin(t / 180); g.fillStyle = Math.floor(t / 520) % 2 ? "#7fe3ef" : "#ff8fd0"; g.fillRect(0, 0, LW, LH);
  g.globalAlpha = 1;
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
