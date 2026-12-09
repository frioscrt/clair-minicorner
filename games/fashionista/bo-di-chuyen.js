// Bộ di chuyển (09/12, Clair đổi): Lina mặc ĐỒNG PHỤC mặc định (DEFAULT_LOOK) thì đi / chạy bằng hình góc nghiêng riêng;
// mặc đồ khác (đổi món hay đổi màu món nào) thì đi kiểu cũ (di-bo.js). Clair chọn A: chỉ đồng phục đi nghiêng.
// Set Comfy Move cũ (đồ ChatGPT thiết kế, không có trong kho) đã bỏ: thay đồ bị khựng, nhìn kì. Ván cũ đang mặc món của set đó
// đổi về đồng phục (noComfy). Món do/set/comfy-move.js còn giữ để ván cũ đọc được, không hiện ở đâu.
// Màu da, màu mắt, màu tóc vẫn theo người chơi; tóc phải là tóc mặc định (dài thẳng + băng đô).
//
// Hình KHÔNG tự vẽ bằng code: lấy tờ ref ChatGPT theo prompt thiet-ke/prompt-lina-di-dong-phuc.md,
// cắt bằng dụng cụ thiet-ke/bo-di-chuyen/cong-cu/, ghi vào bo-di-chuyen-hinh.js.
// Chưa có hình đồng phục thì MOVE_READY = false: ai cũng đi kiểu cũ.
import { ramp, H } from "./hd.js";
import { DEFAULT_LOOK } from "./lina-hd.js";
import { FW, PAL, KEY, WALK, RUN } from "./bo-di-chuyen-hinh.js";

export const MOVE_READY = true;   // 09/12: có tờ đồng phục đi bộ; tờ chạy chưa có thì chạy kiểu cũ

const { skin, eye, ...UNIFORM } = DEFAULT_LOOK;
export const MOVE_SET = { id: "uniform", parts: UNIFORM };

// mặc lại đồng phục (nút #moveKit trên thanh trên): giữ da, mắt, màu tóc của người chơi
export function wearMoveSet(look) {
  const l = JSON.parse(JSON.stringify(UNIFORM));
  l.hair.color = look?.hair?.color || l.hair.color;
  return { skin: look?.skin, eye: look?.eye, ...l };
}
// ván cũ: món của set Comfy Move đã bỏ → mặc lại đồng phục, giữ da, mắt, màu tóc
export function noComfy(look) {
  if (!look || !Object.values(look).some((p) => p && typeof p.id === "string" && p.id.startsWith("comfy"))) return look;
  const l = JSON.parse(JSON.stringify(UNIFORM));
  l.hair.color = look.hair?.color || l.hair.color;
  return { skin: look.skin, eye: look.eye, ...l };
}

const same = (a, b) => JSON.stringify(a || null) === JSON.stringify(b || null);
// đang mặc đúng cả bộ chưa (màu tóc không tính, tóc chỉ so kiểu)
export function isMoveSet(look) {
  if (!look) return false;
  for (const [k, p] of Object.entries(MOVE_SET.parts)) {
    const cur = look[k];
    if (k === "hair") { if (cur?.id !== p.id) return false; continue; }
    if (!p) { if (cur) return false; continue; }
    if (cur?.id !== p.id || !same(cur.colors, p.colors)) return false;
  }
  return true;
}

// Hình đi riêng của bộ (bo-di-chuyen-hinh.js, cắt từ tờ 2, 3): 8 khung đi, 6 khung chạy, nhìn sang phải; trái soi gương.
// Khung rộng FW = 128 (tóc bay khi chạy), giữa khung trùng giữa người đứng; index.html canh theo bề rộng hình. Nhún đã có trong khung.
// Da / tóc / mắt lưu theo vai màu, tô theo look của người chơi.
const hexRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const PALRGB = PAL.map(hexRgb);
function frame(f) {
  return (look) => {
    const R = { s: ramp(look?.skin || "#ffe1cf", "skin"), h: ramp(look?.hair?.color || "#b9805a", "hair"), e: ramp(look?.eye || "#4f8fd8") };
    const buf = new Uint8ClampedArray(FW * H * 4);
    f.rows.forEach((row, dy) => { for (let x = 0; x < row.length; x++) {
      const k = KEY[row[x]]; if (!k) continue;
      const c = k[0] === "c" ? PALRGB[k[1]] : R[k[0]][k[1]], i = ((f.y + dy) * FW + x) * 4;
      buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255;
    } });
    return buf;
  };
}
export const MOVE_ART = { walk: WALK.map(frame), run: RUN.map(frame) };

// đang mặc đồng phục và có hình riêng cho kiểu đi này (run = chạy)
export const ownFrames = (look, run = false) => MOVE_READY && isMoveSet(look) && (run ? RUN : WALK).length > 0;
// khung đi của bộ cho một hướng (1 phải, -1 trái); null = chưa có hình, dùng cách đi thường
export function moveWalk(look, dir = 1, run = false) {
  if (!MOVE_READY || !MOVE_ART || !isMoveSet(look)) return null;
  const side = dir === -1 && MOVE_ART.left ? MOVE_ART.left : MOVE_ART, list = run ? side.run : side.walk;
  if (!list || !list.length) return null;
  const bufs = list.map((f) => f(look));
  return dir === -1 && !MOVE_ART.left ? bufs.map(flip) : bufs;
}
function flip(buf) {
  const W = buf.length / 4 / H, o = new Uint8ClampedArray(buf.length);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) o.set(buf.subarray((y * W + x) * 4, (y * W + x) * 4 + 4), (y * W + W - 1 - x) * 4);
  return o;
}
