// Icon chỉ số đồ Fashionista (Sweet · Chic · Cool · Dreamy · Sức hút), 12 × 12, vẽ lại bằng tay theo tờ tham khảo ChatGPT
// (project files fashionista/icon-chi-so/tham-khao-icon.png). Thay cho emoji 🌸 💎 ⚡ ✨ của phiên 3.2.
// Mỗi icon là 12 dòng chữ, mỗi chữ là một điểm ảnh theo bảng màu PAL ('.' = trong suốt).
// Viền theo màu của chính vật (thiet-ke/luat-ve-chung.md), đèn từ trên trái.
export const PAL = {
  // hồng hoa (Sweet)
  P: "#a4506e", p: "#e0708f", q: "#ff9fb8", a: "#ffc2d1", A: "#ffe6ee",
  // hồng tim (Sức hút)
  R: "#9c3f62", j: "#d85c80", k: "#ff8fab", K: "#ffc8d6",
  // vàng bơ
  Y: "#a8783a", y: "#ecbc4e", u: "#ffd86b", U: "#fff2c0",
  // đồng (lấp lánh nhỏ)
  h: "#f2b43c", H: "#fff6c8",
  // tím oải hương
  L: "#5e4a8e", l: "#8f78c8", v: "#b9a4f4", w: "#d8cbff", V: "#f1ebff",
  // xanh trời (lõi đá Chic)
  B: "#5a86c8", b: "#8fc0f4", c: "#bfe8ff", C: "#eef9ff",
  // xanh bạc hà (Cool)
  T: "#2a6270", t: "#3a98a6", m: "#5cc6c8",
  // kem
  f: "#fff6ea", F: "#ffffff",
};
export const ICONS = {
  sweet: [
    "....PPPP....",
    "...PAaaqP...",
    ".PPPaaaqpPP.",
    "PAaapaqpaaqP",
    "PaaqpUuppaqP",
    ".PqqpuyppqP.",
    ".PPaapqaaPP.",
    "PAaaqppaaqqP",
    "PaaqqPPaqqpP",
    ".PqqP..PqpP.",
    "..PP....PP..",
    "............",
  ],
  chic: [
    "..........h.",
    "..LLLLLLLhHh",
    ".LVVwVCcwwhL",
    "LVwwvwCcvvlL",
    "LlllbCcblllL",
    ".LvvvccbvlL.",
    "..LvvcbblL..",
    "...LvcbblL..",
    "....LcbL....",
    ".....LL.....",
    "............",
    "............",
  ],
  cool: [
    ".....TTTTTT.",
    "....TUuuuyT.",
    "....TUuuyT..",
    "...TUuuyT...",
    "..TUuuyTTTT.",
    "..TUuuuuuyT.",
    ".TTTTuuuymT.",
    "....TuuymT..",
    "...TuuymT...",
    "...TuymT....",
    "..TymtT.....",
    "..TTTT......",
  ],
  dreamy: [
    "....L.......",
    "...LVL......",
    "...LwL......",
    ".LLVfvLL....",
    "LVwfFfvlL...",
    ".LLvfvlLL...",
    "...LvlL.....",
    "...LlL......",
    "....L....P..",
    ".........qP.",
    "........PAqP",
    ".........P..",
  ],
  charm: [
    ".h..........",
    "hHhRR..RRRR.",
    ".hKkkRRkkkjR",
    "RKKkkkkkkkjR",
    "RKkkkkkkkkjR",
    "RkkkkkkkkjjR",
    ".RkkkkkkkjR.",
    "..RkkkkkjR..",
    "...RkkkjR...",
    "....RkjR....",
    ".....RR.....",
    "............",
  ],
};
export const SIZE = 12;
// chỉ số → icon (sweet/chic/cool trùng tên icon); thêm "dreamy" và "charm"
const cache = {};
export function iconCanvas(id) {
  if (cache[id]) return cache[id];
  const cv = document.createElement("canvas"); cv.width = SIZE; cv.height = SIZE;
  const g = cv.getContext("2d");
  (ICONS[id] || []).forEach((row, y) => [...row].forEach((ch, x) => { if (PAL[ch]) { g.fillStyle = PAL[ch]; g.fillRect(x, y, 1, 1); } }));
  return (cache[id] = cv);
}
const urls = {};
export const iconURL = (id) => urls[id] || (urls[id] = iconCanvas(id).toDataURL());
const NAME = { sweet: "Sweet", chic: "Chic", cool: "Cool", dreamy: "Dreamy", charm: "Charm" };
// thẻ <img> chèn vào chữ; cls thêm cỡ (mặc định cao bằng chữ, xem CSS .sti trong index.html)
export const statIcon = (id, cls = "") => `<img class="sti ${cls}" src="${iconURL(id)}" alt="${NAME[id] || id}" title="${NAME[id] || id}">`;
