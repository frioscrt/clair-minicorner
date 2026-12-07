// Bản vẽ lại hộp quà nhãn hàng theo hàng hộp quà cuối tờ 16 (tham-khao/canh-2/16-glass-office.png). Vẽ lại 07/12/2026.
// Bản cũ (hộp nhỏ nằm trong một ô tủ gửi đồ) ở song/hop-qua-ve.js, giữ nguyên; chọn ở Menu > Hình cảnh dòng "goffice".
// Hộp chờ: hộp to đặt trên tấm thảm xám trước tủ gửi đồ ("Box on doorstep"), màu theo nhãn, màn hình tủ chớp hồng, sao lấp lánh.
// Mở hộp: hộp nảy nhẹ, nắp bật lên nghiêng ("Box Opening"), giấy lụa trắng xoè ra ("Box Open"), quà bay lên, thiệp cảm ơn hồng
// dựng cạnh hộp ("Thank-you Card"). Mốc thời gian dùng chung BOX_OUT, BOX_LID, BOX_END của bản cũ.
import { R, P, E, ramp, ball } from "./ve.js";
import { pixText } from "./pho.js";
import { LOCKER } from "./pho-5.js";

// màu hộp theo nhãn (thứ tự BRANDS trong song/nhan-hang.js): thân, nơ/dải, kiểu (bow = nơ, seal = dấu vàng)
// Linea (office) tím dấu vàng · Sugar Loop (cute) hồng nơ tím · Maison Pearl (elegant) đen nơ vàng · Bolt Lab (sporty) xanh bạc hà nơ xanh
// · Asphalt (street) kem nơ hồng
const LOOK = [
  { body: "#c9b2f2", band: "#f4e0a0", kind: "seal" },
  { body: "#ffb8cc", band: "#d8c0ff", kind: "bow" },
  { body: "#3e3a52", band: "#e9c46a", kind: "bow" },
  { body: "#a8e2c4", band: "#7cc49a", kind: "bow" },
  { body: "#f4e6c8", band: "#ff9fb8", kind: "bow" },
];
const lookOf = (b) => LOOK[b] || LOOK[0];
export const DOOR_X = LOCKER[0] + 24, DOOR_Y = 172;   // giữa đáy hộp trên thảm, trước tủ gửi đồ (phố y 160–190)
const BW = 24, BH = 15;

function star(g, x, y, n, col) {
  if (n <= 0) return;
  g.fillStyle = col; g.fillRect(x - n, y, n * 2 + 1, 1); g.fillRect(x, y - n, 1, n * 2 + 1);
  if (n > 1) { g.fillRect(x - 1, y - 1, 3, 3); }
  g.fillStyle = "#ffffff"; g.fillRect(x, y, 1, 1);
}
// tấm thảm xám dưới hộp
function mat(g, cx, by) {
  R(g, cx - 16, by - 1, 32, 4, "#b8bccc"); R(g, cx - 16, by - 1, 32, 1, "#d4d8e4"); R(g, cx - 15, by + 3, 30, 1, "#8e92a6");
}
// thân hộp (đáy giữa ở cx, by), có thể hở miệng (open: vẽ mép trong tối thay cho nắp)
function body(g, cx, by, L, open) {
  const r = ramp(L.body), bd = ramp(L.band), x = Math.round(cx - BW / 2), y = by - BH;
  R(g, x - 1, y - 1, BW + 2, BH + 2, r.o);
  R(g, x, y, BW, BH, r.b); R(g, x, y, 1, BH, r.l); R(g, x + BW - 2, y, 2, BH, r.d); R(g, x, by - 1, BW, 1, r.dd);
  if (L.kind === "bow") { R(g, Math.round(cx) - 1, y, 3, BH, bd.b); R(g, Math.round(cx) + 1, y, 1, BH, bd.d); }
  else { ball(g, cx, y + 6, 3, 3, ramp("#e9c46a")); P(g, Math.round(cx) - 1, y + 9, "#d08aa0"); P(g, Math.round(cx) + 1, y + 9, "#d08aa0"); }
  if (open) { R(g, x, y, BW, 2, r.dd); R(g, x + 1, y + 2, BW - 2, 1, r.d); }
}
// nắp (ly: mép dưới nắp; tilt: độ nghiêng −1…1 khi bật)
function lid(g, cx, ly, L, tilt = 0) {
  const r = ramp(L.body), bd = ramp(L.band), w = BW + 4, x0 = Math.round(cx - w / 2);
  for (let i = 0; i < w; i++) {
    const dy = Math.round((i - w / 2) * tilt * 0.4), x = x0 + i, y = ly - 5 + dy;
    R(g, x, y - 1, 1, 6, r.o); R(g, x, y, 1, 4, i < 2 ? r.l : r.b); P(g, x, y, r.l); P(g, x, y + 3, r.d);
  }
  const mid = Math.round(cx), my = ly - 5 + Math.round((mid - x0 - w / 2) * tilt * 0.4);
  if (L.kind === "bow") {
    R(g, mid - 1, my, 3, 4, bd.b);
    ball(g, mid - 4, my - 2, 3.5, 2.5, bd, false); ball(g, mid + 4, my - 2, 3.5, 2.5, bd, false);
    R(g, mid - 1, my - 3, 3, 3, bd.d); P(g, mid - 5, my - 3, bd.h); P(g, mid + 3, my - 3, bd.h);
    R(g, mid - 3, my + 1, 1, 3, bd.d); R(g, mid + 3, my + 1, 1, 3, bd.d);
  } else R(g, x0 + 2, my + 1, w - 4, 1, bd.b);
}
// hộp chờ trước tủ (cam: camera của phố)
export function boxWaitNew(g, cam, now, b = 0) {
  const cx = DOOR_X - cam, by = DOOR_Y, L = lookOf(b);
  if (cx < -40 || cx > g.canvas.width + 40) return;
  mat(g, cx, by);
  const hop = Math.floor(now / 1600) % 3 === 0 ? Math.max(0, Math.round(Math.sin(((now % 1600) / 400) * Math.PI) * 2)) : 0;
  body(g, cx, by - hop, L, false); lid(g, cx, by - hop - BH + 2, L, 0);
  // màn hình tủ chớp hồng (màn hình ở góc trên phải tủ, xem pho-5-moi.js)
  const blink = Math.floor(now / 420) % 2;
  g.fillStyle = blink ? "#ff9fc0" : "#ffd6e2"; g.fillRect(LOCKER[0] + 30 - cam, LOCKER[1] + 29, 13, 8);
  [[-14, -18], [14, -24], [17, -6]].forEach(([dx, dy], i) => {
    const p = ((now + i * 700) % 2100) / 2100, k = p < 0.4 ? Math.sin((p / 0.4) * Math.PI) : 0;
    star(g, Math.round(cx + dx), by + dy, Math.round(k * 3), "#fff6b0");
  });
}
// cảnh mở hộp: t = ms từ lúc mở; img = ảnh quà; coins = số xu (nếu quà là xu); b = nhãn
export function boxOpenNew(g, cam, t, img, coins = 0, b = 0, OUT = 700, LIDT = 500, END = 3800) {
  const cx = DOOR_X - cam, by = DOOR_Y, L = lookOf(b);
  mat(g, cx, by);
  // 0 → OUT: hộp nảy hai lần
  const hop = t < OUT ? Math.round(Math.abs(Math.sin((t / OUT) * Math.PI * 2)) * 3) : 0;
  const lt = Math.max(0, t - OUT), k = Math.min(1, lt / LIDT), e = 1 - (1 - k) * (1 - k);
  // vầng sáng sau hộp khi nắp bật
  if (lt > 0) {
    const a = Math.min(1, lt / 300) * (1 - Math.max(0, (t - END + 900) / 900));
    g.save(); g.globalCompositeOperation = "lighter";
    const gr = g.createRadialGradient(cx, by - 18, 1, cx, by - 18, 40);
    gr.addColorStop(0, `rgba(255,210,230,${0.6 * a})`); gr.addColorStop(1, "rgba(255,210,230,0)");
    g.fillStyle = gr; g.fillRect(cx - 40, by - 58, 80, 80); g.restore();
  }
  body(g, cx, by - hop, L, lt > 0);
  if (lt > 0) {
    // giấy lụa trắng xoè ra khỏi miệng hộp
    const tk = Math.min(1, lt / 400), top = by - BH;
    for (const [dx, h] of [[-8, 4], [-4, 6], [0, 5], [4, 7], [8, 4]]) { const hh = Math.round(h * tk); R(g, Math.round(cx + dx) - 2, top - hh, 4, hh + 1, "#ffffff"); P(g, Math.round(cx + dx) - 2, top - hh, "#e8e4f2"); }
    // nắp bay lên, nghiêng sang phải
    lid(g, cx + Math.round(10 * e), by - BH + 2 - Math.round(18 * e), L, e * 0.9);
    // thiệp cảm ơn hồng dựng bên trái hộp
    const ck = Math.min(1, Math.max(0, (lt - 300) / 400));
    if (ck > 0) {
      const x = Math.round(cx - BW / 2 - 16), y = by - Math.round(14 * ck);
      R(g, x - 1, y - 1, 15, Math.round(14 * ck) + 1, "#c88aa0"); R(g, x, y, 13, Math.round(14 * ck), "#ffe6ee");
      if (ck >= 1) { R(g, x + 3, y + 5, 7, 1, "#e07a9a"); R(g, x + 4, y + 8, 5, 1, "#e07a9a"); heartP(g, x + 9, y + 2); }
    }
    for (let i = 0; i < 6; i++) { const an = i * 1.05 + lt / 500, a = 1 - Math.max(0, (t - END + 900) / 900); star(g, Math.round(cx + Math.cos(an) * 22), Math.round(by - 18 - Math.sin(an) * 14), Math.round(2 * a), "#fff6b0"); }
  } else lid(g, cx, by - hop - BH + 2, L, 0);
  // quà bay lên khỏi hộp
  if (lt > LIDT * 0.6 && img && img.complete && img.naturalWidth) {
    const q = Math.min(1, (lt - LIDT * 0.6) / 900), s = 28, y = Math.round(by - BH - 8 - 34 * q);
    g.fillStyle = "#fff6ea"; g.fillRect(cx - s / 2 - 2, y - s - 2, s + 4, s + 4);
    g.strokeStyle = "#ff7aa0"; g.lineWidth = 1; g.strokeRect(cx - s / 2 - 1.5, y - s - 1.5, s + 3, s + 3);
    g.imageSmoothingEnabled = false; g.drawImage(img, cx - s / 2, y - s, s, s);
    if (coins) { const tx = Math.round(cx + 18), ty = y - 16, txt = "+" + coins; for (const [a, b2] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) pixText(g, txt, tx + a, ty + b2, "#5a3018"); pixText(g, txt, tx, ty, "#ffe27a"); }
  }
}
function heartP(g, x, y) { g.fillStyle = "#ff7aa0"; g.fillRect(x, y, 1, 1); g.fillRect(x + 2, y, 1, 1); g.fillRect(x, y + 1, 3, 1); g.fillRect(x + 1, y + 2, 1, 1); }
