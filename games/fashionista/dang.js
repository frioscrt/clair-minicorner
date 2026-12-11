// Dáng người và các mảnh dùng chung cho mọi món đồ (đồ bám theo các đường này).
import { W, H, mask, ellipse, poly, stroke, mirror, flipX, clip, union, paint, ramp, dot, get } from "./hd.js";

// 11/12 dáng búp bê (cột C): tay khép sát thân, ngắn hơn chút, bàn tay nằm cạnh hông. Dáng cũ: [[28, 54], [22.5, 71], [21, 86]], bàn tay [21, 90.5].
// Clair chê tay gập ra ngoài ở khuỷu, bàn tay to đè váy: tay buông gần thẳng từ vai xuống, hơi chếch ra theo hông.
export const ARM = [[28, 54], [26, 67.2], [24.7, 78.9]];   // vai -> khuỷu -> cổ tay (tay trái; tay phải soi gương)
export const ARM_BEND = { on: false };   // 11/12: dáng có bend (ARM[1] là khuỷu thật); không bend thì tay vẽ cong Bézier, khuỷu thật ở giữa đường cong
export const HAND = [24.7, 83.3];
// 11/12: bàn tay hai bên lúc vẽ dáng hai bên khác nhau (lina-hd.js đặt trước khi vẽ, null = hai bên như nhau, dùng HAND). Đồ cầm tay (do/pixel.js) đọc đúng tay bên mình.
export const HANDS = { L: null, R: null };
// bo tay vẽ ở toạ độ cổ tay mặc định (21,86): khi tay đổi dáng (pose, chạy) thì xoay theo cẳng tay quanh cổ tay (07/12).
// Tay ở dáng mặc định thì góc xoay = 0, hình y như cũ.
const E0 = [22.5, 71], W0 = [21, 86];
function turnAt(a0, b0, a1, b1) {
  const u0 = Math.atan2(b0[1] - a0[1], b0[0] - a0[0]), u1 = Math.atan2(b1[1] - a1[1], b1[0] - a1[0]), c = Math.cos(u1 - u0), s = Math.sin(u1 - u0);
  return ([x, y]) => { const dx = x - b0[0], dy = y - b0[1]; return [b1[0] + c * dx - s * dy, b1[1] + s * dx + c * dy]; };
}
export const onForearm = (pts) => pts.map(turnAt(E0, W0, ARM[1], ARM[2]));      // toạ độ mặc định -> theo tay hiện tại
export const offForearm = (p) => turnAt(ARM[1], ARM[2], E0, W0)(p);             // ngược lại
// 11/12: đồ vẽ tay áo bằng đa giác cố định theo tay cũ (ARM_OLD) thì đổi toạ độ sang tay hiện tại (dáng mới, pose, đi):
// mỗi điểm giữ vị trí dọc theo khúc tay (vai-khuỷu hoặc khuỷu-cổ tay, tính theo tỉ lệ) và khoảng cách ngang so với tay.
const ARM_OLD = [[28, 54], [22.5, 71], [21, 86]];
export function onArm(pts) {
  const seg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return { t: ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (L * L), d: ((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / L }; };
  const put = (t, d, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return [a[0] + dx * t + d * dy / L, a[1] + dy * t - d * dx / L]; };
  return pts.map((p) => {
    const lo = seg(p, ARM_OLD[1], ARM_OLD[2]), r = lo.t >= 0 ? put(lo.t, lo.d, ARM[1], ARM[2]) : (() => { const u = seg(p, ARM_OLD[0], ARM_OLD[1]); return put(u.t, u.d, ARM[0], ARM[1]); })();
    return p.length > 2 ? [r[0], r[1], ...p.slice(2)] : r;
  });
}
export const LEG = [[31, 80], [30.6, 104], [30.2, 130]];   // hông -> gối -> mắt cá
export const both = (m) => union(m, flipX(m));
export const legPart = (r0, r1, y0 = 0, y1 = H) => clip(both(stroke(mask(), LEG[0], LEG[1], LEG[2], r0, r1)), (x, y) => y >= y0 && y <= y1);
export const sym = (m) => mirror(m);
export const L2 = (pts) => pts.flatMap(([x, y, t]) => [[x, y, t], [71 - x, y, t]]);   // nét chi tiết hai bên

export function torsoMask(yBot = 75, wide = 0) {
  return sym(poly(mask(), [[27 - wide, 51], [36, 49], [36, yBot], [29.5 - wide, yBot], [30.5 - wide * 0.6, 66], [29 - wide, 58]]));
}
// tay áo theo đường tay, t1 = độ dài (1 = tới cổ tay)
export function sleeves(cv, c, r0, r1, t1 = 1, puff = 0, lines = []) {
  const [a, b, e] = ARM, lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const b2 = lerp(a, b, t1), e2 = lerp(lerp(a, b, t1), lerp(b, e, t1), t1);
  const m = stroke(mask(), a, b2, e2, r0, r1);
  if (puff) ellipse(m, 27, 56, 5.5 * puff, 6 * puff);
  paint(cv, m, c, { R: 4, group: "slL", lines });
  paint(cv, flipX(m), c, { R: 4, group: "slR", lines: lines.map(([x, y, t]) => [71 - x, y, t]) });
}
// nét mảnh (gọng kính, dây chuyền, quai túi): tô thẳng một sắc của màu, không tô khối.
// tone: số sắc 0..5, hoặc hàm (x,y) => sắc. Mảnh vẽ sau đè lên được (tóc mái che gọng kính).
export function ink(cv, m, hex, tone = 3) {
  const r = ramp(hex);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++)
    if (m[y * W + x]) dot(cv, x, y, r[typeof tone === "function" ? tone(x, y) : tone]);
}
export { W, H, mask, ellipse, poly, stroke, mirror, flipX, clip, union, paint, get };
