// Đồ vẽ tay từng điểm ảnh (08/12, cho 8 set giới hạn).
// Mỗi món vẽ một lần trên khung Lina đứng thẳng (72 × 144, dáng Lina gốc), rồi ghép vào hệ thống đồ cũ:
// - "body": điểm ảnh bám theo XF. Lina đứng yên thì hiện y nguyên từng điểm; NPC cao/thấp, nhấc chân khi đi thì kéo theo.
// - "arm":  tay áo, vẽ cho tay bên trái màn hình (tay phải tự soi gương). Bám theo xương tay (vai, khuỷu, cổ tay),
//           nên tay đánh khi đi, tay tạo dáng chụp ảnh đều kéo tay áo theo.
// - "hand": đồ cầm tay (quạt, đũa phép), dời nguyên khối theo bàn tay, không méo. side "L" | "R" = tay bên nào màn hình.
// Màu: mỗi họ màu có 6 sắc tự chọn tay (0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa), giống ramp() của hd.js,
// nên bóng dưới cằm, viền giáp đồ khác vẫn chạy như đồ cũ. Người chơi đổi màu (ô colors) thì họ màu đó tính lại bằng ramp().
import { W, H, XF, ramp, mask } from "../hd.js";
import { ARM, ARM_BEND, HAND, HANDS } from "../dang.js";

// dáng Lina gốc, giống setStyle(1.17, 0.9, 0.98) trong lina-hd.js
const kH = 1.17, kBy = 0.9, kBx = 0.98, CHIN = 140 - 93.5 * kBy;
const kx = (y) => (y < 44 ? kH : y > 54 ? kBx : kH + (kBx - kH) * ((y - 44) / 10));
const LINA = (x, y) => [36 + (x - 36) * kx(y), y < 46.5 ? CHIN - (46.5 - y) * kH : CHIN + (y - 46.5) * kBy];
const ARM0 = [[28, 54], [22.5, 71], [21, 86]], HAND0 = [21, 90.5];
// 11/12 tay mới khép sát thân (ARM lúc đứng yên). Tay áo vẽ theo tay cũ: khúc sát vai giữ nguyên chỗ (tay áo bồng phồng ra, vai liền),
// càng xuống khuỷu càng bám theo tay cũ ARM0 (cổ tay áo ôm theo tay).
const REST = ARM.map((p) => p.slice());
const smooth = (t) => { const u = Math.max(0, Math.min(1, t)); return u * u * (3 - 2 * u); };

const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };

// grid: { at: [x, y] góc trên trái trên khung Lina, rows: ["..."], mirror? } ; key: { "ký tự": "họ màu + sắc" } (vd "r3"); dấu cách = trống.
// mirror: true = chỉ vẽ nửa trái (tới cột 35), nửa phải tự soi gương (cột X -> 71 - X) và tối đi một bậc ở sắc sáng (đèn từ trái).
// Một phần có thể là mảng nhiều grid: grid sau đè grid trước (hoa thêu lệch một bên, chữ...).
const DIM = [0, 1, 2, 3, 3, 4];
function parse(grids, key) {
  const out = new Map();
  for (const grid of [].concat(grids)) {
    const [x0, y0] = grid.at;
    grid.rows.forEach((row, dy) => [...row].forEach((ch, dx) => {
      if (ch === " ") return;
      const k = key[ch]; if (!k) throw new Error(`ký tự lạ "${ch}" ở hàng ${dy}`);
      const X = x0 + dx, Y = y0 + dy, f = k.slice(0, -1), t = +k.slice(-1);
      out.set(Y * W + X, [f, t]);
      if (grid.mirror && X <= 35) out.set(Y * W + 71 - X, [f, DIM[t]]);
    }));
  }
  return out;
}

// điểm (x, y) toạ độ gốc -> vị trí trên xương tay (đoạn, t, lệch vuông góc), rồi dựng lại trên xương khác
function onBone(p, bone, fore) {
  // chỉ nhận đoạn mà điểm chiếu vuông góc rơi vào (đầu vai, đầu cổ tay để hở); vùng ngoài khuỷu khi tay gập thì bỏ,
  // để tay áo không phình cục ở khuỷu
  let best = null;
  // fore (11/12, găng dài Snow Princess): chỉ xét cẳng tay, t trong [-0.5, 1.1] (găng dài trùm qua khuỷu). Tay gập (ôm má, nhấc gót) cẳng tay chồng lên bắp tay,
  // điểm cẳng tay hay bị gán nhầm sang bắp tay -> món chỉ phủ cẳng tay (găng) lệch về khuỷu
  for (let s = fore ? 1 : 0; s < 2; s++) {
    const a = bone[s], b = bone[s + 1], vx = b[0] - a[0], vy = b[1] - a[1], L2 = vx * vx + vy * vy, L = Math.sqrt(L2);
    const t = ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L2;
    if (fore ? (t < -0.5 || t > 1.1) : (s === 0 ? t > 1 : t < 0)) continue;
    const off = ((p[0] - a[0]) * -vy + (p[1] - a[1]) * vx) / L;
    if (!best || Math.abs(off) < Math.abs(best.off)) best = { s, t, off, d2: off * off };
  }
  return best || { d2: 1e9 };
}
// tay vẽ bằng đường cong Bézier qua điểm kéo ARM[1] (trừ dáng bend): khuỷu thật nằm giữa đường cong. Món chỉ phủ cẳng tay (fore) bám theo khuỷu thật,
// không thì tay gập mạnh (ôm má, nhấc gót, chạy) găng rơi xuống dưới khuỷu, chỗ không có tay
const realArm = () => ARM_BEND.on ? ARM : [ARM[0], [0, 1].map((k) => .25 * ARM[0][k] + .5 * ARM[1][k] + .25 * ARM[2][k]), ARM[2]];
function fromBone({ s, t, off }, bone) {
  const a = bone[s], b = bone[s + 1], vx = b[0] - a[0], vy = b[1] - a[1], L = Math.hypot(vx, vy);
  return [a[0] + vx * t + (-vy / L) * off, a[1] + vy * t + (vx / L) * off];
}

// món vẽ tay. def = { pal: { họ: [6 màu] }, key, recolor: [họ màu cho colors[0], colors[1]...], parts: [{ mode, grid, group, side, underArm? }] }
// trả về { colors, draw, onHand? } để gộp vào món trong do/*.js
export function pixelItem(def) {
  const parts = def.parts.map((p) => ({ ...p, px: parse(p.grid, def.key) }));
  const recolor = def.recolor || [];
  const drop = def.drop || 0;   // 11/12: món vẽ cao quá (vai áo trên vai Lina) thì hạ cả món xuống drop điểm ảnh (trừ đồ cầm tay)
  const colors = recolor.map((f) => def.pal[f][3]);
  // bản song song của set Limited (nhuộm đồ PR 4): def.alt = { họ: [6 màu] } thay họ màu gốc khi cols.alt (ô mặc có p: 1)
  const ramps = (cols) => {
    const r = {}, alt = cols && cols.alt && def.alt;
    for (const f in def.pal) r[f] = ((alt && alt[f]) || def.pal[f]).map(hex);
    if (!alt) recolor.forEach((f, i) => { if (cols && cols[i] && cols[i] !== colors[i]) r[f] = ramp(cols[i]); });
    return r;
  };
  // gom điểm ảnh (chỉ số màn hình -> [họ, sắc]) thành mảnh, mỗi họ màu một mảnh
  function put(cv, hits, rp, group) {
    const byFam = new Map();
    for (const [i, fs] of hits) { if (!byFam.has(fs[0])) byFam.set(fs[0], []); byFam.get(fs[0]).push([i, fs[1]]); }
    for (const [f, list] of byFam) {
      const m = mask(), px = new Map();
      for (const [i, t] of list) { m[i] = 1; px.set(i, t); }
      const id = cv.pieces.length;
      cv.pieces.push({ ramp: rp[f], group, m, opts: {}, px });
      for (const [i, t] of px) { cv.owner[i] = id; cv.tone[i] = t; cv.fixed.delete(i); }
    }
  }
  function drawPart(cv, p, rp, ctx) {
    const hits = [];
    if (p.mode === "hand") {
      const side = p.side || "L", hd = HANDS[side] || HAND, hx = side === "L" ? hd[0] : 72 - hd[0], h0 = side === "L" ? HAND0 : [72 - HAND0[0], HAND0[1]];
      const [X1, Y1] = XF.fwd(hx, hd[1]), [X0, Y0] = LINA(h0[0], h0[1]), dx = Math.round(X1 - X0), dy = Math.round(Y1 - Y0);
      for (const [i, fs] of p.px) { const x = (i % W) + dx, y = ((i / W) | 0) + dy; if (x >= 0 && y >= 0 && x < W && y < H) hits.push([y * W + x, fs]); }
      put(cv, hits, rp, p.group || "held");
      return;
    }
    if (p.mode === "arm") {
      const L = [], R = [];
      for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
        let [x, y] = XF.inv(X + 0.5, Y + 0.5); if (x < -50) continue;
        const right = x > 36; if (right && p.only === "L") continue; if (right) x = 72 - x;   // only L (11/12, vòng tay Gala): chỉ tay trái màn hình
        const b = onBone([x, y], p.fore || p.real ? realArm() : ARM, p.fore); if (b.d2 > 81) continue;   // real (11/12, tay phồng Gala): bám khuỷu thật của đường cong tay như fore, nhưng cả bắp tay
        const [ox, oy] = fromBone(b, ARM0), [rx, ry] = fromBone(b, REST), w = b.s === 0 ? smooth(b.t) : 1;
        const [X0, Y1] = LINA(rx + (ox - rx) * w, ry + (oy - ry) * w), Y0 = Y1 - drop;
        const fs = p.px.get(Math.floor(Y0) * W + Math.floor(X0));          // tay phải đã soi gương sang trái ở trên
        if (fs) (right ? R : L).push([Y * W + X, right ? [fs[0], DIM[fs[1]]] : fs]);
      }
      put(cv, L, rp, "slL"); put(cv, R, rp, "slR");
      return;
    }
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const [x, y] = XF.inv(X + 0.5, Y + 0.5); if (x < -50) continue;
      const [X0, Y1] = LINA(x, y), Y0 = Y1 - drop, fs = p.px.get(Math.floor(Y0) * W + Math.floor(X0));
      if (fs && X0 >= 0 && X0 < W) hits.push([Y * W + X, fs]);
    }
    if (p.underArm) {   // váy phồng rộng hơn tay: tay trần của Lina nằm trên váy (08/12, đầm Lolita, Fantasy...)
      const own = (i) => { const o = cv.owner[i]; return o >= 0 && /^arm[LR]$/.test(cv.pieces[o].group); };
      for (let k = hits.length - 1; k >= 0; k--) if (own(hits[k][0])) hits.splice(k, 1);
    }
    if (p.cap && ctx) { const m = mask(); for (const [i] of hits) m[i] = 1; p.cap(cv, m, ctx); }   // mũ: cắt tóc nhô trên vành (capHair của do/dau.js)
    put(cv, hits, rp, p.group || "px");
  }
  const by = (k) => parts.filter((p) => (p.when || "draw") === k);
  const out = { colors, draw(cv, cols, ctx) { const rp = ramps(cols); for (const p of by("draw")) drawPart(cv, p, rp, ctx); } };
  for (const k of ["back", "overHairBack", "onHand", "afterHair"]) if (by(k).length) out[k] = (cv, cols, ctx) => { const rp = ramps(cols); for (const p of by(k)) drawPart(cv, p, rp, ctx); };
  return out;
}
