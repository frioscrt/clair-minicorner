// Lina đi bộ "bước thật" (07/12, kiểu B Clair chọn): vẫn vẽ đồ từ phía trước (514 món), nhưng
//  - bàn chân dịch tới dịch lui theo hướng đi (chân bám sàn, hết cảnh trượt),
//  - người quay chéo nhẹ: nửa phía xa bị ép hẹp lại, mặt ngó hẳn về hướng đi, người hơi ngả tới trước,
//  - váy dài quá gối (che chân): không tách chân, gấu váy đung đưa theo bước.
// Chỉ vẽ 3 hình gốc bằng drawLina (đắt, 100–400 ms mỗi hình), 8 khung còn lại uốn từ 3 hình đó trên ảnh đã vẽ xong (rẻ, ~1 ms).
// Uốn trên ảnh xong chứ không uốn lúc vẽ: nhiều món dựng một bên rồi soi gương theo điểm ảnh, uốn lúc vẽ sẽ lệch hai bên.
// drawLina({walk, dir}) cũ vẫn giữ nguyên cho Lumi Boutique mượn.
import { drawLina, longSkirt, DEFAULT_LOOK, W, H } from "./lina-hd.js";
import { XF } from "./hd.js";
import { LEG } from "./dang.js";
import { moveWalk } from "./bo-di-chuyen.js";

export const WALK_FRAMES = 8, WALK_MS = 75;          // 8 khung × 75 ms = một chu kỳ hai bước 600 ms (như cũ)
// mỗi khung: hình gốc (mid = hai chân đứng, lift = chân phía gần nhấc lên), độ dời chân xa / chân gần (điểm ảnh, dương = về phía trước), nhún
// chân xa = chân phía hướng đi (đi sang phải là chân bên phải màn hình), chân gần vẽ đè lên trên.
const CYCLE = [
  { base: "mid", far: 6, near: -6, bob: 0 },        // chân xa chạm đất phía trước, chân gần ở sau: hai chân choãi
  { base: "mid", far: 3, near: -3, bob: 1 },
  { base: "lift", far: 0, near: 0, bob: 2 },        // chân gần nhấc lên vượt qua
  { base: "lift", far: -2, near: 2, bob: 1 },
  { base: "mid", far: -3, near: 3, bob: 0 },        // chân gần chạm đất phía trước (bắt chéo nhẹ, chân gần đè lên)
  { base: "mid", far: -1, near: 1, bob: 1 },
  { base: "liftFar", far: 0, near: 0, bob: 2 },     // chân xa nhấc lên vượt qua
  { base: "liftFar", far: 3, near: -3, bob: 1 },
];
export const WALK_BOB = CYCLE.map((c) => c.bob);
export const WALK_STEPS = [0, 4];                    // khung chạm đất (tiếng bước chân)
// chạy (07/12, Clair: chạm hai lần thì chạy): 6 khung × 70 ms, bước dài, có khung hai chân rời đất (nhún cao), ngả tới nhiều hơn
export const RUN_FRAMES = 6, RUN_MS = 70;
const RCYCLE = [
  { base: "mid", far: 8, near: -8, bob: 0 },        // chân xa chạm đất phía trước
  { base: "lift", far: 2, near: -4, bob: 2 },       // đạp đi, chân gần co lên
  { base: "lift", far: -4, near: 4, bob: 4 },       // bay: hai chân rời đất
  { base: "mid", far: -6, near: 6, bob: 0 },        // chân gần chạm đất phía trước
  { base: "liftFar", far: -4, near: 2, bob: 2 },
  { base: "liftFar", far: 4, near: -4, bob: 4 },
];
export const RUN_BOB = RCYCLE.map((c) => c.bob);
export const RUN_STEPS = [0, 3];
export const TURN = { near: 1.08, far: 0.92 };   // quay chéo: nửa gần giãn, nửa xa ép, bề ngang giữ như lúc đứng (07/12: ép 0,82 làm Lina ốm đi, Clair chê)
let LEAN = 1;

// dời cẳng chân: mỗi nửa ảnh (trái / phải đường giữa x=36) dời ngang, dốc dần từ trên gối xuống mắt cá
function shiftLegs(src, oL, oR, nearLeft, y0, y1) {
  const out = new Uint8ClampedArray(src.length);
  out.set(src.subarray(0, y0 * W * 4));
  const sides = nearLeft ? [["R", oR], ["L", oL]] : [["L", oL], ["R", oR]];
  for (let y = y0; y < H; y++) {
    const t = Math.min(1, (y - y0) / (y1 - y0));
    for (const [side, o] of sides) {
      const s = Math.round(o * t), xa = side === "L" ? 0 : 36, xb = side === "L" ? 36 : W;
      for (let x = xa; x < xb; x++) {
        const i = (y * W + x) * 4; if (!src[i + 3]) continue;
        const X = x + s; if (X < 0 || X >= W) continue;
        const j = (y * W + X) * 4; out[j] = src[i]; out[j + 1] = src[i + 1]; out[j + 2] = src[i + 2]; out[j + 3] = src[i + 3];
      }
    }
  }
  return out;
}
// gấu váy dài đung đưa: các hàng dưới gối dời ngang cả hàng
function swayHem(src, o, y0, y1) {
  const out = new Uint8ClampedArray(src.length);
  for (let y = 0; y < H; y++) {
    const s = y < y0 ? 0 : Math.round(o * Math.min(1, (y - y0) / (y1 - y0)));
    for (let x = 0; x < W; x++) { const X = x - s; if (X < 0 || X >= W) continue; const i = (y * W + x) * 4, j = (y * W + X) * 4; out[i] = src[j]; out[i + 1] = src[j + 1]; out[i + 2] = src[j + 2]; out[i + 3] = src[j + 3]; }
  }
  return out;
}
// quay chéo: ép nửa phía hướng đi lại (FAR), cả người ngả tới trước LEAN điểm ảnh ở đỉnh đầu
function turn(src, dir) {
  const out = new Uint8ClampedArray(src.length);
  for (let y = 0; y < H; y++) {
    const ln = Math.round(LEAN * dir * (1 - y / (H - 4)));
    for (let X = 0; X < W; X++) {
      const d = (X - ln + 0.5 - 36) * dir, sx = Math.floor(36 + dir * (d > 0 ? d / TURN.far : d / TURN.near));
      if (sx < 0 || sx >= W) continue;
      const i = (y * W + X) * 4, j = (y * W + sx) * 4; out[i] = src[j]; out[i + 1] = src[j + 1]; out[i + 2] = src[j + 2]; out[i + 3] = src[j + 3];
    }
  }
  return out;
}
// 8 khung đi bộ cho một hướng (dir = 1 sang phải, -1 sang trái). Trả mảng 8 ảnh RGBA W×H.
// run = true: 6 khung chạy (tay co đánh mạnh, chân nhấc cao).
export function drawWalk(look = DEFAULT_LOOK, dir = 1, run = false) {
  const own = moveWalk(look, dir, run);   // set Comfy Move (bo-di-chuyen.js): có hình đi riêng thì dùng
  if (own) return own;
  const lk = { ...DEFAULT_LOOK, ...look }, long = longSkirt(lk), nearLeft = dir === 1;
  LEAN = run ? 3 : 1;
  // drawLina: walk 0 nhấc chân bên phải màn hình, 2 nhấc chân bên trái, 1 hai chân chụm
  const pic = (f) => drawLina({ ...look, walk: f, dir, faceDx: run ? 2.4 : 2.2, run });
  const B = { mid: pic(1), lift: pic(nearLeft ? 2 : 0), liftFar: pic(nearLeft ? 0 : 2) };
  const knee = Math.round(XF.fwd(36, LEG[1][1])[1]), ankle = Math.round(XF.fwd(36, LEG[2][1])[1]);
  const sw = run ? 3 : 2;
  return (run ? RCYCLE : CYCLE).map((c) => {
    let a = B[c.base];
    if (long) a = swayHem(a, Math.max(-sw, Math.min(sw, Math.round(-c.far / 3))) * dir, knee - 6, H - 2);
    else {
      const oFar = c.far * dir, oNear = c.near * dir;
      a = shiftLegs(a, nearLeft ? oNear : oFar, nearLeft ? oFar : oNear, nearLeft, knee - 5, ankle + 4);
    }
    return turn(a, dir);
  });
}
export { W, H };
