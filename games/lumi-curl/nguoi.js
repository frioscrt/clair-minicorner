// Người trong tiệm tóc: Lina (người chơi), Suri (chủ tiệm, NPC mới) và khách.
// Vẽ bằng drawLina của Fashionista (khung 72 × 144), chỉ mượn cách vẽ, không đọc ván Fashionista.
import { drawLina, DEFAULT_LOOK, CATALOG, SKINS } from "../fashionista/lina-hd.js";
import { W, H } from "../fashionista/hd.js";
import { COLORS, showId } from "./dich-vu.js";
import { rng } from "./khach.js";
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
function pic(key, make) { if (!cache.has(key)) { if (cache.size > 400) cache.clear(); cache.set(key, make()); } return cache.get(key); }

// Lina: bộ mặc định của Fashionista, tóc buộc gọn khi đi làm, tạp dề hồng
let LINA = { ...DEFAULT_LOOK, headband: null, hair: { id: "highPony", color: "#b9805a" }, tie: { id: "scrunchie", colors: ["#ff8fab"] } };
export const linaPic = (expr = "smile") => pic("lina:" + expr, () => toCanvas(drawLina({ ...LINA, expr })));
// chế độ ca bên Fashionista: Lina giữ da, mắt, tóc của ván Fashionista (tóc vẫn buộc đuôi ngựa cao khi đi làm, chỉ lấy màu tóc)
export function setLinaFace(face) { LINA = linaFace(LINA, face, true); for (const k of [...cache.keys()]) if (k.startsWith("lina:")) cache.delete(k); }

// Suri: thợ tóc tóc hồng bob lệch, áo sơ mi trắng, quần đen, kẹp sao (NPC mới của Lumi Curl)
export const SURI = { ...BLANK, skin: "#f6cdb2", eye: "#7a4a2a", hair: { id: "sideBob", color: "#ff8fb8" },
  top: { id: "buttonup" }, bottom: { id: "slim" }, shoes: { id: "loafers" }, clip: { id: "star" }, earrings: null };
export const suriPic = (expr = "smile") => pic("suri:" + expr, () => toCanvas(drawLina({ ...SURI, expr })));

// khách: da, mắt, quần áo ngẫu nhiên từ kho Fashionista (đồ thường); tóc theo trạng thái tóc
const EYES = ["#4f8fd8", "#7a4a2a", "#3fae86", "#5a3a4a"];
const OK = (it) => !(it.styles || []).some((s) => s === "fantasy" || s === "seasonal") && !(it.themes || []).includes("halloween") && it.rarity === "common";
let POOLS = null;
export function guestBase(seed) {
  if (!POOLS) POOLS = Object.fromEntries(["top", "bottom", "skirt", "dress", "shoes"].map((s) => [s, CATALOG.filter((it) => it.slot === s && OK(it)).map((it) => it.id)]));
  const r = rng(seed * 7 + 3), one = (s) => ({ id: POOLS[s][Math.floor(r() * POOLS[s].length)] });
  const l = { ...BLANK, skin: SKINS[Math.floor(r() * SKINS.length)], eye: EYES[Math.floor(r() * EYES.length)], shoes: one("shoes") };
  const k = r();
  if (k < 0.3) l.dress = one("dress");
  else { l.top = one("top"); if (k < 0.65) l.bottom = one("bottom"); else l.skirt = one("skirt"); }
  return l;
}
// tóc ướt: tối đi, hơi xanh xám
function wetHex(hex) {
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.round(v * 0.62);
  return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join("");
}
export function lookWith(base, h) {
  const hex = COLORS[h.color].hex, l = { ...base, hair: { id: showId(h), color: h.wet ? wetHex(hex) : hex } };
  if (h.acc) { const [s, id] = h.acc.split("/"); l[s] = { id }; }
  return l;
}
export const hairKey = (h) => [showId(h), h.color, h.wet ? 1 : 0, h.acc || ""].join(":");
// cả người (đi trong tiệm)
export function guestPic(base, seed, h, o = {}) {
  return pic(["g", seed, hairKey(h), o.walk ?? "", o.dir ?? "", o.expr || ""].join("|"), () => {
    const l = { ...lookWith(base, h), expr: o.expr || "smile" };
    if (o.walk != null) { l.walk = o.walk; l.dir = o.dir; }
    return toCanvas(drawLina(l));
  });
}
// khung đầu + vai cho gương và ảnh mẫu
export const HEAD = [4, 0, 64, 80], THUMB = [10, 0, 52, 60];
export function headPic(base, seed, h, expr = "smile", crop = HEAD) {
  return pic(["h", seed, hairKey(h), expr, crop.join(",")].join("|"), () => toCanvas(drawLina({ ...lookWith(base, h), expr }), crop));
}
