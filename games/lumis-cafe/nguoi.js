// Người trong quán: Mira (chủ quán, người chơi vào vai) và khách. Vẽ bằng drawLina của Fashionista (khung 72 × 144),
// chỉ mượn cách vẽ, không đọc ván Fashionista. Mira mặc bộ đồ mùa xuân của Mira bên Fashionista, thêm tạp dề.
import { drawLina, CATALOG, SKINS, rowFor, headDy } from "../fashionista/lina-hd.js";
import { NPCS } from "../fashionista/song/npc.js";
import { W, H } from "../fashionista/hd.js";
export { W, H };

const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };

export function miraLook() {
  const m = NPCS.find((n) => n.id === "mira");
  return { ...BLANK, ...m.base, ...m.looks.spring };
}

// tạp dề kem viền hồng vẽ đè lên hình (toạ độ khung 72 × 144)
function apron(buf, m = (y) => y) {   // m: đổi hàng thân Lina sang thân người mặc (Mira thấp hơn Lina, rowFor ở lina-hd.js)
  const put = (x, y0, c) => { const y = m(y0), i = (y * W + x) * 4; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255; };
  const CR = [255, 250, 240], PK = [255, 143, 171], IN = [90, 58, 74], SH = [240, 226, 214];
  const top = 60, waist = 72, hem = 100;
  for (let y = top; y <= hem; y++) {
    const hw = y < waist ? 7 : 7 + Math.round((y - waist) * 0.28);
    for (let x = 36 - hw; x < 36 + hw; x++) {
      const edge = x === 36 - hw || x === 36 + hw - 1 || y === hem;
      put(x, y, edge ? IN : (y >= hem - 2 ? PK : x > 36 + hw - 4 ? SH : CR));
    }
  }
  for (let x = 28; x < 44; x++) { put(x, waist, PK); put(x, waist + 1, PK); }       // dây thắt eo
  for (let y = 50; y < top; y++) { put(29 + Math.round((y - 50) * 0.1), y, PK); put(42 - Math.round((y - 50) * 0.1), y, PK); }   // dây đeo cổ
  for (let x = 32; x < 40; x++) put(x, 82, SH);                                     // túi trước
  for (let y = 82; y < 88; y++) { put(32, y, SH); put(39, y, SH); }
  for (let x = 32; x < 40; x++) put(x, 88, SH);
}

const cache = new Map();
function toCanvas(buf) {
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  c.getContext("2d").putImageData(new ImageData(buf, W, H), 0, 0);
  return c;
}
// hình Mira với một biểu cảm (nhớ hình theo biểu cảm)
export function miraPic(expr = null) {
  const k = "mira:" + expr;
  if (!cache.has(k)) { const buf = drawLina(expr ? { ...miraLook(), expr } : miraLook()); apron(buf, rowFor(miraLook())); cache.set(k, toCanvas(buf)); }
  return cache.get(k);
}
export const miraBuf = (expr = null) => { const b = drawLina(expr ? { ...miraLook(), expr } : miraLook()); apron(b, rowFor(miraLook())); return b; };
// khung mặt Mira dời xuống bao nhiêu hàng so với Lina (Mira thấp hơn Lina)
export const MIRA_DY = headDy(miraLook());

// Lina đi làm thêm (Fashionista 3.3c): giữ tóc, da, mắt của Lina, mặc đồng phục quán (bộ của Mira) + tạp dề
export function linaPic(face, expr = null) {
  const k = "lina:" + expr;
  if (!cache.has(k)) {
    const f = face || {}, base = miraLook();
    const lk = { ...base, skin: f.skin || base.skin, eye: f.eye || base.eye, hair: f.hair && f.hair.id ? f.hair : base.hair, tall: null, build: null };   // Lina giữ chiều cao của Lina, không lấy chiều cao Mira
    const buf = drawLina(expr ? { ...lk, expr } : lk); apron(buf); cache.set(k, toCanvas(buf));
  }
  return cache.get(k);
}

// ---------- khách: bộ đồ ngẫu nhiên từ kho Fashionista (đồ thường, bỏ đồ fantasy/theo mùa) ----------
const HAIRS = ["#2a1c18", "#5a3428", "#8a5a3c", "#b9805a", "#e0b070", "#c94f3a", "#7a6a9a"];
const EYES = ["#4f8fd8", "#7a4a2a", "#3fae86", "#5a3a4a"];
const OK = (it) => !(it.styles || []).some((s) => s === "fantasy" || s === "seasonal") && !(it.themes || []).includes("halloween") && it.rarity !== "super";
const pool = (slot) => CATALOG.filter((it) => it.slot === slot && OK(it)).map((it) => it.id);
let POOLS = null;
export function randomLook(r = Math.random) {
  if (!POOLS) POOLS = Object.fromEntries(["hair", "top", "bottom", "skirt", "dress", "shoes", "hat", "glasses", "bag", "earrings"].map((s) => [s, pool(s)]));
  const one = (s) => ({ id: POOLS[s][Math.floor(r() * POOLS[s].length)] });
  const l = { ...BLANK, skin: SKINS[Math.floor(r() * SKINS.length)], eye: EYES[Math.floor(r() * EYES.length)],
    hair: { ...one("hair"), color: HAIRS[Math.floor(r() * HAIRS.length)] }, shoes: one("shoes") };
  const k = r();
  if (k < 0.3) l.dress = one("dress");
  else { l.top = one("top"); if (k < 0.65) l.bottom = one("bottom"); else l.skirt = one("skirt"); }
  if (r() < 0.2) l.hat = one("hat");
  if (r() < 0.15) l.glasses = one("glasses");
  if (r() < 0.25) l.bag = one("bag");
  if (r() < 0.2) l.earrings = one("earrings");
  return l;
}
export function guestPic(guest, expr) {
  const k = guest.id + ":" + expr;
  if (!guest.pics) guest.pics = {};
  if (!guest.pics[k]) guest.pics[k] = toCanvas(drawLina({ ...guest.look, expr }));
  return guest.pics[k];
}
