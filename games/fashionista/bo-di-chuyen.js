// Set "Comfy Move" (09/12, Clair): bộ đồ mặc định để sẵn trong tủ (tab My closet), mặc vào để Lina di chuyển thoải mái hơn.
// Chỉ chọn theo cả bộ: mặc đúng cả bộ (đúng món, đúng màu) thì Lina dùng hình đi riêng (góc thẳng, ngang phải, ngang trái);
// đổi bất kỳ món nào hay màu món nào thì về cách đi bộ thường (di-bo.js). Tính năng tuỳ chọn: thay đồ giữa chừng (mua đồ mặc luôn,
// thay đồ đi chụp…) thì về hoạt ảnh cũ, nút #moveKit trong index.html mặc lại cả bộ.
// Màu da, màu mắt, màu tóc vẫn theo người chơi; tóc là tóc mặc định của Lina (dài thẳng + băng đô xanh, Clair dặn 09/12).
// Đồ do ChatGPT thiết kế (Y2K / casual để đi làm, đi phiêu lưu), không lấy món có sẵn trong kho (Clair chốt 09/12).
//
// Hình KHÔNG tự vẽ bằng code (Clair chốt 09/12): lấy tờ ref ChatGPT theo prompt
// thiet-ke/prompt-lina-bo-di-chuyen.md, đưa qua dây chuyền thiet-ke/pixel-hoa/:
//  - góc thẳng: các món của bộ thành món mới của set, điền vào MOVE_SET.parts (đứng yên, chụp ảnh, chấm điểm vẫn vẽ bằng drawLina);
//  - góc nghiêng: khung đi / chạy điền vào MOVE_ART.
// Chưa có hình thì MOVE_READY = false: thẻ set không hiện trong tủ.
import { ramp, H } from "./hd.js";
import { FW, PAL, KEY, WALK, RUN } from "./bo-di-chuyen-hinh.js";

export const MOVE_READY = true;   // 09/12: có đủ 3 tờ ref (tham-khao/bo-di-chuyen/)

// món của bộ (do/set/comfy-move.js, cắt từ tờ 1 ô Front)
export const MOVE_SET = {
  id: "comfyMove",
  parts: {
    hair: { id: "long" },
    top: { id: "comfyJacket" }, bottom: { id: "comfyCargo" },
    skirt: null, dress: null, socks: null, shoes: { id: "comfySneaker" },
    hat: null, headband: { id: "plain" }, clip: null, bow: null, tie: null,
    earrings: null, necklace: null, bracelet: null, glasses: null, bag: { id: "comfyBag" }, other: null, back: null,
  },
};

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
// mặc cả bộ: giữ da, mắt, màu tóc của người chơi
export function wearMoveSet(look) {
  const l = JSON.parse(JSON.stringify(MOVE_SET.parts));
  l.hair.color = look?.hair?.color || "#b9805a";
  return { skin: look?.skin, eye: look?.eye, ...l };
}

// Hình đi riêng của bộ (bo-di-chuyen-hinh.js, cắt từ tờ 2, 3): 8 khung đi, 6 khung chạy, nhìn sang phải; trái soi gương.
// Khung rộng FW = 96 (tóc bay khi chạy), giữa khung trùng giữa người đứng; index.html canh theo bề rộng hình. Nhún đã có trong khung.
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

// khung đi của bộ cho một hướng (1 phải, -1 trái); null = chưa có hình, dùng cách đi thường
export function moveWalk(look, dir = 1, run = false) {
  if (!MOVE_ART || !isMoveSet(look)) return null;
  const side = dir === -1 && MOVE_ART.left ? MOVE_ART.left : MOVE_ART, list = run ? side.run : side.walk;
  if (!list) return null;
  const bufs = list.map((f) => f(look));
  return dir === -1 && !MOVE_ART.left ? bufs.map(flip) : bufs;
}
function flip(buf) {
  const W = buf.length / 4 / H, o = new Uint8ClampedArray(buf.length);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) o.set(buf.subarray((y * W + x) * 4, (y * W + x) * 4 + 4), (y * W + W - 1 - x) * 4);
  return o;
}
