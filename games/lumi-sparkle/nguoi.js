// Người và ảnh món đồ trong Lumi Sparkle. Vẽ bằng drawLina của Fashionista (khung 72 × 144), chỉ mượn cách vẽ.
import { drawLina, DEFAULT_LOOK } from "../fashionista/lina-hd.js";
import { cropFor } from "../fashionista/kho.js";
import { W, H } from "../fashionista/hd.js";
import { linaFace } from "../chung/ca-lam.js";
export { W, H };

const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };

export function toCanvas(buf, [sx, sy, sw, sh] = [0, 0, W, H], cv = document.createElement("canvas")) {
  cv.width = sw; cv.height = sh;
  const img = new ImageData(sw, sh);
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
    const s = ((y + sy) * W + x + sx) * 4, d = (y * sw + x) * 4;
    for (let k = 0; k < 4; k++) img.data[d + k] = buf[s + k];
  }
  cv.getContext("2d").putImageData(img, 0, 0);
  return cv;
}
const cache = new Map();
function pic(key, make) { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); }

// Lina: bộ mặc định của Fashionista, thêm kẹp ngôi sao cho hợp tiệm trang sức
let LINA = { ...DEFAULT_LOOK, headband: null, clip: { id: "star" } };
export const linaPic = (expr = "smile") => pic("lina:" + expr, () => toCanvas(drawLina({ ...LINA, expr })));
// chế độ ca bên Fashionista: Lina giữ da, mắt, tóc của ván Fashionista (vẫn đeo kẹp ngôi sao của tiệm)
export function setLinaFace(face) { LINA = linaFace(LINA, face, false); for (const k of [...cache.keys()]) if (k.startsWith("lina:")) cache.delete(k); }

// Chị Juno, chủ tiệm Lumi Sparkle (Clair chốt 1A): gu street/y2k, tóc bob tím, khuyên vòng, kính tròn đỏ
const JUNO = { ...BLANK, tall: "hi", skin: "#e3ad88", eye: "#5a3a4a", hair: { id: "bob", color: "#7a6a9a" },
  top: { id: "croppedhoodie", colors: ["#c9b6ff"] }, bottom: { id: "cargoPants", colors: ["#5a5a6e"] },
  shoes: { id: "platformSneakers" }, earrings: { id: "hoop" }, necklace: { id: "chainN" }, clip: { id: "xPins" } };
export const junoPic = (expr = "smile") => pic("juno:" + expr, () => toCanvas(drawLina({ ...JUNO, expr })));

// ảnh món dùng trong game: icon vẽ sẵn của kho đồ Fashionista (icon/hinh/ô/tên.png, 256 × 256, nền trong).
// Clair 06/12: ảnh cắt từ người mẫu khó nhìn, dùng bản kho đồ vẽ. Món nào chưa có icon thì lùi về thumb() bên dưới.
export const iconUrl = (code) => { const [slot, id] = code.split("/"); return `../fashionista/icon/hinh/${slot}/${id}.png`; };
// ảnh nhỏ từng món (dự phòng): mặc lên một người mẫu rồi cắt quanh chỗ món đó
const BASE = { ...BLANK, skin: DEFAULT_LOOK.skin, eye: DEFAULT_LOOK.eye, hair: { id: "pixie", color: "#b9805a" },
  top: { id: "tee" }, skirt: { id: "pleated" }, shoes: { id: "sneakers" } };
export function thumb(code) {
  return pic("t:" + code, () => {
    const [slot, id] = code.split("/");
    const l = { ...BASE, [slot]: { id } };
    if (slot === "socks") l.shoes = { id: "ballet" };
    if (slot === "earrings") l.hair = { id: "bunHigh", color: "#b9805a" };
    return toCanvas(drawLina(l), cropFor(slot, l));
  });
}
