// Nhân vật vẽ từ kho Fashionista (Clair chọn 06/12/2026): mỗi tài khoản một bộ ngẫu nhiên cố định theo "hạt giống"
// (tên tài khoản NPC, hoặc mã S.look của người chơi). Vẽ Lina cả người 72×144 rồi cắt đầu làm ảnh đại diện.
// Kho Fashionista nặng (~430KB) nên tải sau khi game đã hiện; vẽ lần lượt từng người cho máy không khựng,
// vẽ xong thì báo qua onLinaReady để giao diện tô lại. Ảnh đã vẽ lưu tạm ở localStorage cho lần mở sau.
const HAIRC = ["#2b2228", "#4a3328", "#7a4e33", "#b9805a", "#e2b878", "#f3d9a0", "#d9667f", "#9b7fd6", "#6fa8dc", "#f2a0b8", "#e8e4ec"];
const EYEC = ["#4f8fd8", "#6b4a3a", "#3f8f6a", "#8a5ac8", "#c9606f", "#5a4636"];
const CACHE_KEY = "minicorner-yourIdol-lina2";
const MAX_SAVED = 60;

let F = null, loading = null;           // module Fashionista
const bodies = new Map();               // hạt giống → canvas 72×144
const queue = [], queued = new Set();
const listeners = new Set();
let saved = {};
try { saved = JSON.parse(localStorage.getItem(CACHE_KEY)) || {}; } catch (e) { saved = {}; }

export const onLinaReady = fn => listeners.add(fn);
const tell = seed => listeners.forEach(fn => fn(seed));

function rng(seed) { // FNV-1a rồi mulberry32: hạt giống gần giống nhau vẫn ra bộ khác hẳn
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let a = h >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Bộ đồ ngẫu nhiên cố định theo hạt giống.
export function lookFor(seed) {
  const r = rng(seed), pick = a => a[Math.floor(r() * a.length)], { SLOT, SKINS } = F;
  const ids = k => Object.keys(SLOT[k].set);
  const one = k => ({ id: pick(ids(k)) });
  const lk = { skin: pick(SKINS), eye: pick(EYEC), hair: { id: pick(ids("hair")), color: pick(HAIRC) },
    top: one("top"), bottom: null, skirt: null, dress: null, socks: r() < 0.6 ? one("socks") : null, shoes: one("shoes"),
    hat: null, headband: null, clip: null, bow: null, tie: null, earrings: r() < 0.3 ? one("earrings") : null,
    necklace: r() < 0.3 ? one("necklace") : null, bracelet: null, glasses: r() < 0.15 ? one("glasses") : null, bag: null, other: null, back: null };
  const wear = r();
  if (wear < 0.25) lk.dress = one("dress"); else if (wear < 0.6) lk.skirt = one("skirt"); else lk.bottom = one("bottom");
  const deco = r();
  if (deco < 0.12) lk.hat = one("hat"); else if (deco < 0.3) lk.headband = one("headband");
  else if (deco < 0.42) lk.clip = one("clip"); else if (deco < 0.56) lk.bow = one("bow");
  return lk;
}

function load() {
  return loading ||= Promise.all([import("../../fashionista/lina-hd.js"), import("../../fashionista/kho.js")])
    .then(([L, K]) => { F = { drawLina: L.drawLina, SKINS: L.SKINS, SLOT: K.SLOT }; pump(); });
}

function fromSaved(seed) {
  const url = saved[seed];
  if (!url) return false;
  const img = new Image();
  img.onload = () => { const c = blank(); c.getContext("2d").drawImage(img, 0, 0); bodies.set(seed, c); queued.delete(seed); tell(seed); };
  img.onerror = () => { delete saved[seed]; queue.push(seed); load(); };
  img.src = url;
  return true;
}
function blank() { const c = document.createElement("canvas"); c.width = 72; c.height = 144; return c; }

let busy = false;
function pump() {
  if (busy || !F || !queue.length) return;
  busy = true;
  setTimeout(() => {
    const seed = queue.shift();
    try {
      const px = F.drawLina(lookFor(seed)), c = blank();
      c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(px), 72, 144), 0, 0);
      bodies.set(seed, c);
      remember(seed, c);
      tell(seed);
    } catch (e) { console.warn("Lina", seed, e); }
    queued.delete(seed);
    busy = false;
    pump();
  }, 0);
}
function remember(seed, c) {
  try {
    saved[seed] = c.toDataURL();
    const keys = Object.keys(saved);
    if (keys.length > MAX_SAVED) for (const k of keys.slice(0, keys.length - MAX_SAVED)) delete saved[k];
    localStorage.setItem(CACHE_KEY, JSON.stringify(saved));
  } catch (e) {}
}

// Canvas cả người 72×144 nếu đã vẽ xong; chưa thì xếp hàng vẽ và trả null.
export function linaBody(seed) {
  const b = bodies.get(seed);
  if (b) return b;
  if (!queued.has(seed)) {
    queued.add(seed);
    if (!fromSaved(seed)) { queue.push(seed); load().then(pump); }
  }
  return null;
}

// Vùng đầu trên hình 72×144 (dáng nửa chibi): cắt vuông 60×60 quanh mặt.
export const HEAD = [3, 0, 66, 66];

// Hạt giống mới cho người chơi (nút "Đổi kiểu khác").
export const newSeed = () => "p" + Math.floor(Math.random() * 1e9).toString(36);
