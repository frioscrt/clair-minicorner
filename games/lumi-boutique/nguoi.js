// Người trong tiệm: Lina (người chơi, nhân viên làm thêm), Madame Rose (chủ tiệm, đứng quầy) và khách.
// Vẽ bằng drawLina của Fashionista (khung 72 × 144), chỉ mượn cách vẽ, không đọc ván Fashionista.
import { drawLina, DEFAULT_LOOK, CATALOG, SKINS } from "../fashionista/lina-hd.js";
import { NPCS } from "../fashionista/song/npc.js";
import { cropFor } from "../fashionista/kho.js";
import { W, H } from "../fashionista/hd.js";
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

// ---------- Lina: bộ mặc định của Fashionista, thêm bảng tên hồng trên ngực ----------
let LINA = { ...DEFAULT_LOOK, headband: null, bow: { id: "big", colors: ["#ff8fab"] } };
function badge(buf) {
  const put = (x, y, c) => { const i = (y * W + x) * 4; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255; };
  const O = [164, 80, 110], B = [255, 194, 209], L = [255, 230, 238], T = [164, 80, 110];
  for (let y = 66; y < 71; y++) for (let x = 40; x < 48; x++) put(x, y, y === 66 || y === 70 || x === 40 || x === 47 ? O : y === 67 ? L : B);
  for (const x of [42, 43, 45]) put(x, 68, T);
}
const cache = new Map();
function pic(key, make) { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); }
export const linaPic = (expr = "smile") => pic("lina:" + expr, () => { const b = drawLina({ ...LINA, expr }); badge(b); return toCanvas(b); });
// chế độ ca bên Fashionista: Lina giữ tóc, da, mắt của ván Fashionista, vẫn mặc đồ đi làm + nơ + bảng tên của tiệm
export function setLinaFace(face) { LINA = linaFace(LINA, face); for (const k of [...cache.keys()]) if (k.startsWith("lina:")) cache.delete(k); }

// ---------- Madame Rose đứng quầy (bộ mùa xuân của Rose bên Fashionista) ----------
const npc = (id) => NPCS.find((n) => n.id === id);
const npcLook = (id) => { const n = npc(id); return { ...BLANK, ...n.base, ...n.looks.spring }; };
export const rosePic = (expr = "smile") => pic("rose:" + expr, () => toCanvas(drawLina({ ...npcLook("rose"), expr })));

// ---------- khách: bộ đồ ngẫu nhiên từ kho Fashionista (đồ thường, bỏ đồ fantasy/theo mùa) ----------
const HAIRS = ["#2a1c18", "#5a3428", "#8a5a3c", "#b9805a", "#e0b070", "#c94f3a", "#7a6a9a"];
const EYES = ["#4f8fd8", "#7a4a2a", "#3fae86", "#5a3a4a"];
const OK = (it) => !(it.styles || []).some((s) => s === "fantasy" || s === "seasonal") && !(it.themes || []).includes("halloween") && it.rarity !== "super";
let POOLS = null;
export function guestLook(who, seed) {
  if (who) return npcLook(who);
  if (!POOLS) POOLS = Object.fromEntries(["hair", "top", "bottom", "skirt", "dress", "shoes", "hat", "glasses", "bag"].map((s) => [s, CATALOG.filter((it) => it.slot === s && OK(it)).map((it) => it.id)]));
  const r = rng(seed), one = (s) => ({ id: POOLS[s][Math.floor(r() * POOLS[s].length)] });
  const l = { ...BLANK, skin: SKINS[Math.floor(r() * SKINS.length)], eye: EYES[Math.floor(r() * EYES.length)],
    hair: { ...one("hair"), color: HAIRS[Math.floor(r() * HAIRS.length)] }, shoes: one("shoes") };
  const k = r();
  if (k < 0.3) l.dress = one("dress");
  else { l.top = one("top"); if (k < 0.65) l.bottom = one("bottom"); else l.skirt = one("skirt"); }
  if (r() < 0.2) l.hat = one("hat");
  if (r() < 0.15) l.glasses = one("glasses");
  if (r() < 0.25) l.bag = one("bag");
  return l;
}
// khách mặc bộ cậu chọn: giữ tóc, da, mắt; quần áo, giày thay theo bộ; phụ kiện cũ bỏ hết, chỉ đeo món cậu chọn
export function dressed(look, o) {
  const l = { ...look, top: null, bottom: null, skirt: null, dress: null, shoes: null, hat: null, glasses: null, bag: null, necklace: null, earrings: null, socks: null };
  if (!o) return look;
  for (const k of ["top", "bottom", "skirt", "dress", "shoes"]) if (o[k]) l[k] = { id: o[k].split("/")[1] };
  // chưa chọn đủ thì phần chưa chọn giữ đồ khách đang mặc
  if (!o.dress && !o.top && !o.bottom && !o.skirt) { l.top = look.top; l.bottom = look.bottom; l.skirt = look.skirt; l.dress = look.dress; }
  else if (!o.dress) {
    if (!o.top) l.top = look.top || { id: "tee" };
    if (!o.bottom && !o.skirt) { l.bottom = look.bottom; l.skirt = look.skirt; if (!l.bottom && !l.skirt) l.skirt = { id: "pleated" }; }
  }
  if (!o.shoes) l.shoes = look.shoes;
  if (o.acc) { const [s, id] = o.acc.split("/"); l[s] = { id }; }
  return l;
}
export const lookPic = (look) => toCanvas(drawLina(look));

// ---------- ảnh nhỏ từng món trên giá ----------
const BASE = { ...BLANK, skin: DEFAULT_LOOK.skin, eye: DEFAULT_LOOK.eye, hair: { id: "pixie", color: "#b9805a" },
  top: { id: "tee" }, skirt: { id: "pleated" }, shoes: { id: "sneakers" } };
export function thumb(code) {
  return pic("t:" + code, () => {
    const [slot, id] = code.split("/");
    const l = { ...BASE, [slot]: { id } };
    if (slot === "dress") { l.top = null; l.skirt = null; }
    if (slot === "bottom") l.skirt = null;
    return toCanvas(drawLina(l), cropFor(slot, l));
  });
}
