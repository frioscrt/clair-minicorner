// Chia 514 món thành các lượt (~12 món / ảnh) để nhờ ChatGPT vẽ icon, và soạn prompt cho từng lượt.
// Trang cắt ảnh (cat.html) và file prompt (PROMPT-ICON.md, dựng bằng tao-prompt.js) đều đọc từ đây,
// nên thứ tự món trong prompt và tên file icon luôn khớp nhau.
import { CATALOG, SLOTS, GROUPS } from "../kho.js";

export const COLS = 4, ROWS = 3, PER = COLS * ROWS;   // lưới 4 cột × 3 hàng trên ảnh ngang 1536×1024

// mô tả ngắn từng ô để ChatGPT hiểu món thuộc loại gì
const KIND = {
  hair: "hairstyle", top: "top", bottom: "pants/shorts", skirt: "skirt", dress: "one-piece",
  socks: "socks/legwear", shoes: "shoes", hat: "headwear", headband: "headband", clip: "hair clip",
  bow: "hair bow", tie: "hair tie", earrings: "earrings", necklace: "necklace", bracelet: "bracelet/ring",
  glasses: "glasses", bag: "bag", other: "accessory", back: "back accessory",
};

// gom theo nhóm (Tóc, Quần áo, Tất giày, Trên đầu, Trang sức, Phụ kiện khác), mỗi nhóm chia đều thành lượt ≤ 12 món
export const BATCHES = (() => {
  const out = [];
  for (const g of GROUPS) {
    const items = CATALOG.filter((c) => c.group === g.k);
    const n = Math.ceil(items.length / PER), base = Math.floor(items.length / n), extra = items.length % n;
    let i = 0;
    for (let b = 0; b < n; b++) {
      const size = base + (b < extra ? 1 : 0);
      out.push({ group: g, items: items.slice(i, i + size) }); i += size;
    }
  }
  return out.map((b, i) => ({ no: i + 1, ...b }));
})();

// ---------- tên màu: đổi mã hex sang chữ cho prompt dễ hiểu ----------
const NAMED = {
  white: "#ffffff", "off-white": "#f6f1e7", cream: "#f3e6c8", ivory: "#fbf6e2", beige: "#d9c4a0", tan: "#c19a6b",
  camel: "#b98a5e", brown: "#7a4e2d", "dark brown": "#4a2e1c", chocolate: "#5b3a29", khaki: "#a8946a", olive: "#6b6a3a",
  black: "#1e1e24", charcoal: "#3b3d4a", grey: "#8c8f99", "light grey": "#c9ccd3", silver: "#d4d7de",
  navy: "#2b3560", "royal blue": "#3b5bd6", blue: "#4a7fd0", "sky blue": "#8ec4ee", "baby blue": "#bcd8f4", denim: "#5878a8",
  teal: "#2f8f8a", turquoise: "#3fc4c0", mint: "#a8e6cf", sage: "#9db59a", green: "#4f9a5a", "forest green": "#2e5e3e", lime: "#b6dd5a",
  yellow: "#f7d94c", "butter yellow": "#f9eaa0", mustard: "#d4a52a", gold: "#d8b04a", orange: "#f08a3c", peach: "#f8c4a0", coral: "#f27b6b",
  red: "#d8323e", crimson: "#a3192e", burgundy: "#6e1f2e", wine: "#5a1e34", "hot pink": "#f0508c", pink: "#f490a8", "pastel pink": "#f6c0cc",
  "dusty rose": "#c98a92", blush: "#f3d3d0", magenta: "#c8287a", lavender: "#c4b2ea", lilac: "#d8bfe8", purple: "#7a4bb0", plum: "#5e2f5c",
};
const lab = (hex) => {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92));
  const [x, y, z] = [
    (v[0] * 0.4124 + v[1] * 0.3576 + v[2] * 0.1805) / 0.95047, v[0] * 0.2126 + v[1] * 0.7152 + v[2] * 0.0722,
    (v[0] * 0.0193 + v[1] * 0.1192 + v[2] * 0.9505) / 1.08883,
  ].map((t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116));
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const NL = Object.entries(NAMED).map(([n, h]) => [n, lab(h)]);
export function colorName(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return hex;
  const p = lab(hex.toLowerCase()); let best = "", bd = 1e9;
  for (const [n, q] of NL) { const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2; if (d < bd) { bd = d; best = n; } }
  return best;
}
const colorsText = (cs) => { const ns = [...new Set(cs.map(colorName))]; return ns.length ? ns.join(" + ") : ""; };

export function itemLine(c, i) {
  const col = c.slot === "hair" ? "chestnut brown" : colorsText(c.colors);
  return `${i + 1}. ${c.name} (${KIND[c.slot]})${col ? ", " + col : ""}`;
}

// ---------- khuôn prompt cố định: giống nhau ở mọi lượt, chỉ danh sách món đổi ----------
export const STYLE = `STYLE (same for every image in this series):
- Original pixel-art game icons for a cozy anime dress-up game. Kawaii pixel anime style, soft pastel palette, crisp visible pixels, clean dark outline around every item, 2–3 tone cel shading, light from the top-left. No blur, no gradients, no realistic textures, no drop shadows.
- Every item is shown ON ITS OWN, front view, as a neat flat-lay product icon: no person, no body, no mannequin, no hands. Shoes, socks and earrings are shown as a pair. A hairstyle is shown as a wig floating on an invisible head (just the hair, front view, chestnut brown).
- Original designs only: no logos, no brand marks, no existing characters.
- Background: fully transparent. If transparency is not possible, use one flat solid pure white background (#FFFFFF) with no texture, no shadow, no floor.
- NO text anywhere: no labels, no numbers, no letters, no captions, no watermark.`;

export const LAYOUT = (n) => `LAYOUT:
- One landscape image, 1536×1024, an invisible grid of ${COLS} columns × ${ROWS} rows of equal cells. Do NOT draw grid lines, borders, frames or boxes.
- Item 1 is in the top-left cell, then left to right, then the next row (row 1 = items 1–4, row 2 = items 5–8, row 3 = items 9–12).${n < PER ? `\n- There are only ${n} items: fill cells 1–${n} in that order and leave the last ${PER - n} cell${PER - n > 1 ? "s" : ""} (bottom-right) completely empty.` : ""}
- Each item is centred in its own cell, fills about 70% of the cell, and never touches or overlaps a neighbour. All items share the same scale and style.`;

export function promptFor(b) {
  return `Create ONE image: a sheet of ${b.items.length} game inventory icons.\n\n${STYLE}\n\n${LAYOUT(b.items.length)}\n\nITEMS (in cell order):\n${b.items.map(itemLine).join("\n")}`;
}

// prompt vẽ lại một món lẻ (khi một ô trong lưới hỏng)
export function promptOne(c) {
  return `Create ONE square image (1024×1024) with a single game inventory icon, centred, filling about 70% of the image.\n\n${STYLE}\n\nITEM:\n${itemLine(c, 0).replace(/^1\. /, "")}`;
}

export { SLOTS };
