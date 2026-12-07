// Đợt 3 phiên 3.6b: hình hộp quà nhãn hàng ở tủ gửi đồ sảnh Lumi Tower (luật ở song/nhan-hang.js). Vẽ thẳng lên cảnh mỗi khung hình.
// Hộp chờ: một ô tủ (hàng 3, cột 2) hé cửa, hộp hồng thắt nơ vàng nằm trong, đèn tủ chớp hồng, sao lấp lánh quanh ô.
// Mở hộp: hộp trượt ra khỏi ô, nhô lên trên nóc tủ, nắp bật lên, quà bay ra (xem drawBoxOpen).
// Vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md; có ảnh tờ 16 (hàng hộp quà) thì chỉnh lại theo ảnh.
import { R, ramp } from "./ve.js";
import { pixText } from "./pho.js";
import { LOCKER } from "./pho-5.js";
import { artOf } from "./ban-ve.js";
import { boxWaitNew, boxOpenNew } from "./hop-qua-moi.js";

const PINK = ramp("#ff9fb8"), GOLD = ramp("#ffd86b"), GREY = ramp("#c8c8d8");
// ô tủ có hộp: góc trên trái, rộng 14, cao 13 (khớp lưới 3 × 4 ở pho-5.js)
export const CELL = [LOCKER[0] + 3 + 15, LOCKER[1] + 3 + 2 * 14];
export const BOX_OUT = 700, BOX_LID = 500, BOX_END = 3800;   // ms: hộp trượt ra · nắp bật · hết cảnh

function star(g, x, y, n, col) {
  if (n <= 0) return;
  g.fillStyle = col; g.fillRect(x - n, y, n * 2 + 1, 1); g.fillRect(x, y - n, 1, n * 2 + 1);
  g.fillStyle = "#ffffff"; g.fillRect(x, y, 1, 1);
}
// hộp quà w × h (thân), góc dưới giữa ở (cx, by); lid: nắp nhấc lên bao nhiêu điểm
function giftBox(g, cx, by, w = 10, h = 7, lid = 0) {
  const x = Math.round(cx - w / 2), y = by - h;
  R(g, x, y, w, h, PINK.b); R(g, x, y, 1, h, PINK.l); R(g, x + w - 2, y, 2, h, PINK.d); R(g, x, by - 1, w, 1, PINK.dd);
  const rx = Math.round(cx) - 1; R(g, rx, y, 2, h, GOLD.b); R(g, rx + 1, y, 1, h, GOLD.d);
  // nắp + nơ
  const ly = y - 3 - lid;
  R(g, x - 1, ly, w + 2, 3, PINK.l); R(g, x - 1, ly + 2, w + 2, 1, PINK.d); R(g, rx, ly, 2, 3, GOLD.b);
  R(g, rx - 3, ly - 2, 3, 2, GOLD.b); R(g, rx + 2, ly - 2, 3, 2, GOLD.b); R(g, rx, ly - 1, 2, 1, GOLD.d);
  R(g, rx - 3, ly - 2, 1, 1, GOLD.l); R(g, rx + 4, ly - 2, 1, 1, GOLD.l);
}
// cửa ô tủ mở hé, ruột tối (sx, sy: góc trên trái ô trên màn)
function openCell(g, sx, sy) {
  R(g, sx, sy, 14, 13, "#3a3f5a"); R(g, sx, sy, 14, 1, "#262a40");
  // cánh cửa mở ra bên phải, nhìn nghiêng
  R(g, sx + 14, sy - 1, 3, 15, GREY.b); R(g, sx + 16, sy - 1, 1, 15, GREY.dd); R(g, sx + 15, sy + 6, 1, 1, GREY.dd);
}
// hộp đang chờ ở tủ (cam: camera của phố)
// b: số thứ tự nhãn trong BRANDS (bản vẽ lại theo tờ 16 tô hộp theo nhãn; bản cũ bỏ qua)
export function drawBoxWaiting(g, cam, now, b = 0) {
  if (artOf("goffice") === "new") return boxWaitNew(g, cam, now, b);
  const sx = CELL[0] - cam, sy = CELL[1];
  if (sx < -30 || sx > g.canvas.width + 30) return;
  openCell(g, sx, sy);
  giftBox(g, sx + 7, sy + 12, 8, 5, 0);
  // đèn tủ chớp hồng thay xanh
  const blink = Math.floor(now / 420) % 2;
  g.fillStyle = blink ? "#ff7aa0" : "#ffd6e2"; g.fillRect(LOCKER[0] + 30 - cam, LOCKER[1] - 4, 1, 1);
  // ba ngôi sao lấp lánh lệch nhịp quanh ô
  [[-4, 2], [19, -2], [16, 15]].forEach(([dx, dy], i) => {
    const p = ((now + i * 700) % 2100) / 2100, k = p < 0.4 ? Math.sin((p / 0.4) * Math.PI) : 0;
    star(g, sx + dx, sy + dy, Math.round(k * 3), "#fff6b0");
  });
}
// cảnh mở hộp: t = ms từ lúc mở; img = ảnh quà (món hoặc xu); coins = số xu (nếu quà là xu)
export function drawBoxOpen(g, cam, t, img, coins = 0, b = 0) {
  if (artOf("goffice") === "new") return boxOpenNew(g, cam, t, img, coins, b, BOX_OUT, BOX_LID, BOX_END);
  const sx = CELL[0] - cam, sy = CELL[1], cx = sx + 7, top = LOCKER[1] - 10;
  openCell(g, sx, sy);
  const k = Math.min(1, t / BOX_OUT), e = 1 - (1 - k) * (1 - k);
  const by = Math.round(sy + 12 + (top - (sy + 12)) * e), big = k;
  const w = Math.round(8 + 6 * big), h = Math.round(5 + 4 * big);
  const lt = Math.max(0, t - BOX_OUT), lid = Math.min(12, Math.round(lt / BOX_LID * 12));
  // vầng sáng sau hộp khi nắp bật
  if (lt > 0) {
    const a = Math.min(1, lt / 300) * (1 - Math.max(0, (t - BOX_END + 900) / 900));
    g.save(); g.globalCompositeOperation = "lighter";
    const gr = g.createRadialGradient(cx, by - 10, 1, cx, by - 10, 36);
    gr.addColorStop(0, `rgba(255,200,220,${0.6 * a})`); gr.addColorStop(1, "rgba(255,200,220,0)");
    g.fillStyle = gr; g.fillRect(cx - 36, by - 46, 72, 72); g.restore();
    for (let i = 0; i < 5; i++) { const an = i * 1.26 + lt / 500; star(g, Math.round(cx + Math.cos(an) * 18), Math.round(by - 12 - Math.sin(an) * 12), Math.round(2 * a), "#fff6b0"); }
  }
  giftBox(g, cx, by, w, h, lid);
  // quà bay lên khỏi hộp
  if (lt > BOX_LID * 0.6 && img && img.complete && img.naturalWidth) {
    const q = Math.min(1, (lt - BOX_LID * 0.6) / 900), s = 26, y = Math.round(by - h - 6 - 30 * q);
    g.fillStyle = "#fff6ea"; g.fillRect(cx - s / 2 - 2, y - s - 2, s + 4, s + 4);
    g.strokeStyle = "#ff7aa0"; g.lineWidth = 1; g.strokeRect(cx - s / 2 - 1.5, y - s - 1.5, s + 3, s + 3);
    g.imageSmoothingEnabled = false; g.drawImage(img, cx - s / 2, y - s, s, s);
    if (coins) { const tx = Math.round(cx + 17), ty = y - 16, txt = "+" + coins; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) pixText(g, txt, tx + a, ty + b, "#5a3018"); pixText(g, txt, tx, ty, "#ffe27a"); }
  }
}
