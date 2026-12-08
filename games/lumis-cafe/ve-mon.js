// Vẽ món theo tờ tham khảo 3 (`tham-khao/3-mon.png`) và luật vẽ chung: viền theo màu từng vật, đèn từ trên bên trái, tô khối.
// Mọi món vẽ từng điểm ảnh ở cỡ thật trong khung 24 × 28 (cốc và ly sát đáy khung, đĩa bánh đáy ở hàng 23 như trước).
// drawDrink(g, x, y, cup) vẽ ly đang pha (cup = { cup: "hot" | "iced" | "plate", parts: [...] }).
// drinkIcon(g, id, x, y) vẽ món làm xong (bong bóng gọi món, bảng menu, thẻ công thức).
import { DRINKS } from "./mon.js";

export const DW = 24, DH = 28;

// bảng 6 sắc mỗi màu (viền · bóng đậm · bóng · gốc · sáng · lóa), cùng sắc với quan.js
const C = {
  cream: { o: "#9c7a7e", d: "#dcc6bc", s: "#efe0d0", b: "#fff6ea", l: "#fffbf4", h: "#ffffff" },
  pink:  { o: "#a4506e", d: "#c9617f", s: "#e0708f", b: "#ff9fb8", l: "#ffc2d1", h: "#ffe6ee" },
  cup:   { o: "#7a86b8", d: "#a9b6dc", s: "#c4d0ee", b: "#e0e8fa", l: "#eef3ff", h: "#ffffff" },
  ice:   { o: "#94b4d6", d: "#c4d8ee", s: "#d6e6f6", b: "#ebf4fc", l: "#f7fbff", h: "#ffffff" },
  bake:  { o: "#9a5a2e", d: "#c0702e", s: "#d98c38", b: "#f0aa48", l: "#ffc864", h: "#ffe6a0" },
  sponge:{ o: "#a8783a", d: "#d8a85a", s: "#ecc678", b: "#ffe0a0", l: "#fff0c8", h: "#fffae6" },
  berry: { o: "#9a2a48", d: "#c23a56", s: "#e04a62", b: "#ff6478", l: "#ff98a4", h: "#ffe0e4" },
};
// nước trong ly: viền mặt (phía sau) · bóng · gốc · sáng
const LIQ = {
  none:   ["#d2b8aa", "#dcc6bc", "#e8d8cc", "#f0e4da"],
  shot:   ["#3a1c14", "#4a2418", "#5e3020", "#7a4430"],
  latte:  ["#8a5a36", "#a8703f", "#c98d5e", "#dcae7e"],
  milk:   ["#dcd0c0", "#eadfce", "#fffaf0", "#ffffff"],
  cocoa:  ["#3a1a12", "#4e2418", "#62301e", "#7e4430"],
  choco:  ["#4e2a1e", "#62341f", "#7a4430", "#965a40"],
  tea:    ["#9a5a20", "#bd722a", "#e0913a", "#f4b060"],
  milktea:["#b0885c", "#c99a6a", "#e6bf94", "#f4d8b4"],
};
function liqOf(parts) {
  const has = (p) => parts.includes(p), milk = has("milk");
  if (has("shot")) return milk ? LIQ.latte : LIQ.shot;
  if (has("cocoa")) return milk ? LIQ.choco : LIQ.cocoa;
  if (has("tea")) return milk ? LIQ.milktea : LIQ.tea;
  return milk ? LIQ.milk : null;
}

const px = (g, x, y, c) => { g.fillStyle = c; g.fillRect(x, y, 1, 1); };
// hình vẽ bằng chữ: mỗi ký tự là một màu trong pal, "." là trong suốt
function spr(g, x, y, rows, pal) { rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) px(g, x + i, y + j, pal[ch]); })); }
// khối tô theo hàng: rows[j] = [a, b] hoặc [[a, b], [c, d]] (các đoạn điểm ảnh của hàng j).
// Tự viền mép ngoài, mép trên trái sáng, mép dưới phải tối, vệt lóa dọc bên trái.
// open = true: bỏ viền mép trên (nước trong ly, mặt nước nằm dưới miệng ly).
function blob(g, x, y, rows, p, { glint = true, open = false, outline = p.o } = {}) {
  const segs = rows.map((r) => (Array.isArray(r[0]) ? r : [r]));
  const inside = (i, j) => (j < 0 ? open && segs[0].some(([a, b]) => i >= a && i < b) : j < segs.length && segs[j].some(([a, b]) => i >= a && i < b));
  segs.forEach((ss, j) => ss.forEach(([a, b]) => {
    for (let i = a; i < b; i++) {
      let c;
      if (!inside(i - 1, j) || !inside(i + 1, j) || !inside(i, j - 1) || !inside(i, j + 1)) c = outline;
      else if (!inside(i, j + 2)) c = !inside(i + 2, j) ? p.d : p.s;
      else if (!inside(i + 2, j)) c = p.s;
      else if (!inside(i, j - 2) || !inside(i - 2, j)) c = p.l;
      else if (glint && !inside(i - 3, j) && inside(i, j - 3) && inside(i, j + 4)) c = p.h;
      else c = p.b;
      px(g, x + i, y + j, c);
    }
  }));
}
const span = (w, ins) => ins.map((k) => [k, w - k]);
// tim nhỏ 6 × 4 (trên thân cốc, ly cà phê đá)
function heart(g, x, y, p = C.pink) {
  spr(g, x, y, ["lb..bb", "bbbbbs", ".bbbs.", "..ss.."], { l: p.l, b: p.b, s: p.s });
}
// khói: hai sợi lượn, đổi nhịp theo thời gian
function steam(g, x, y, t) {
  const k = Math.floor((t || 0) / 300) % 2;
  for (const sx of [x, x + 4]) for (let j = 0; j < 5; j++) px(g, sx + ((j + k) % 4 < 2 ? 0 : 1), y + j, "#d6b8c8");
}

// ---------- cốc sứ trên đĩa ----------
const HANDLE = [
  "ooooo..",
  "olbbbo.",
  "oooobso",
  "o..obso",
  "o..obso",
  "oooosdo",
  "obssdo.",
  "ooooo..",
];
const SAUCER = [
  "...oooooooooooooooooo...",
  ".oollllllllllllllllsoo..",
  "olhbbbbbbbbbbbbbbbbbbsso",
  ".osssssssssssssssssssddo",
  "..oooooooooooooooooooo..",
];
function mug(g, x, y, parts, t) {
  const cocoa = parts.includes("cocoa"), cream = cocoa && parts.includes("milk") && !parts.includes("shot");
  const liq = liqOf(parts) || LIQ.none;
  // đĩa lót + bóng cốc đổ xuống bên phải
  spr(g, x, y + 23, SAUCER, C.cream);
  for (let i = 13; i < 19; i++) px(g, x + i, y + 24, C.cream.s);
  // thân cốc: miệng thẳng, đáy bo
  blob(g, x + 1, y + 8, span(16, [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 4]), C.cream);
  spr(g, x + 16, y + 13, HANDLE, C.cream);
  // lòng cốc: thành sau, rồi mặt nước (hàng sau tối, hai mép tối, hàng trước thu vào)
  const X = x + 3, Y = y + 9;
  g.fillStyle = C.cream.d; g.fillRect(X, Y, 12, 1);
  g.fillStyle = liq[0]; g.fillRect(X, Y + 1, 12, 1);
  g.fillStyle = liq[2]; g.fillRect(X, Y + 2, 12, 2); g.fillRect(X + 1, Y + 4, 10, 1);
  g.fillStyle = liq[1]; g.fillRect(X + 11, Y + 2, 1, 2); g.fillRect(X + 10, Y + 4, 1, 1);
  g.fillStyle = liq[3]; g.fillRect(X, Y + 2, 1, 2);
  px(g, X, Y + 4, C.cream.s); px(g, X + 11, Y + 4, C.cream.s);
  if (parts.includes("shot") && !parts.includes("milk")) {          // vành crema vàng quanh espresso đặc
    g.fillStyle = "#c98a4a"; g.fillRect(X, Y + 1, 12, 1); g.fillRect(X + 1, Y + 4, 10, 1);
    px(g, X, Y + 2, "#c98a4a"); px(g, X, Y + 3, "#c98a4a"); px(g, X + 11, Y + 2, "#a8703f"); px(g, X + 11, Y + 3, "#a8703f");
    px(g, X + 3, Y + 2, liq[3]);
  }
  if (parts.includes("shot") && parts.includes("milk")) {           // trái tim latte art
    spr(g, X + 3, Y + 2, ["hh..hh", "hhhhhw", ".hhhw."], { h: "#fff8ec", w: "#f0dcc4" });
  }
  // dải hồng quanh thân (viền chỗ dải cũng thành hồng) + tim
  const B = y + 15;
  g.fillStyle = C.pink.l; g.fillRect(x + 2, B, 14, 1);
  g.fillStyle = C.pink.b; g.fillRect(x + 2, B + 1, 14, 1);
  g.fillStyle = C.pink.s; g.fillRect(x + 14, B, 2, 2);
  px(g, x + 1, B, C.pink.o); px(g, x + 1, B + 1, C.pink.o); px(g, x + 16, B, C.pink.o); px(g, x + 16, B + 1, C.pink.o);
  heart(g, x + 6, y + 18);
  if (cream) {                                                        // kem tươi xoáy + cốm hồng trên socola
    blob(g, x + 2, y + 2, [[6, 9], [4, 11], [3, 12], [2, 13], [1, 14], [0, 15], [0, 15], [1, 14]], C.cream, { glint: false });
    for (const [i, j] of [[5, 2], [6, 2], [7, 2], [8, 3], [3, 4], [4, 4], [5, 4], [9, 4], [10, 4], [11, 5], [6, 6], [7, 6], [8, 6], [12, 6]]) px(g, x + 2 + i, y + 2 + j, C.cream.s);
    for (const [i, j, c] of [[7, 1, C.pink.s], [4, 3, C.pink.b], [10, 3, C.pink.s], [2, 5, C.pink.s], [8, 5, "#c9b6ff"], [12, 5, C.pink.b], [5, 6, C.pink.b]]) px(g, x + 2 + i, y + 2 + j, c);
    steam(g, x + 15, y + 1, t);
  } else if (liqOf(parts) && !(parts.includes("milk") && parts.length === 1)) steam(g, x + 6, y + 2, t);
}

// ---------- ly nhựa đá ----------
const CUP_ROWS = (n) => Array.from({ length: n }, (_, j) => { const k = Math.floor(j / 6); return [k, 16 - k]; });
const DROP = [".a", "ah", "aa"];
function straw(g, x, y, y0, y1) {    // ống hút hồng nghiêng, từ hàng y0 tới y1
  for (let j = y0; j <= y1; j++) {
    const sx = x + 15 - Math.floor(j / 4), yy = y + j;
    px(g, sx, yy, C.pink.l); px(g, sx + 1, yy, C.pink.s);
    if (j < 4) { px(g, sx - 1, yy, C.pink.o); px(g, sx + 2, yy, C.pink.o); }
  }
  if (y0 === 0) { px(g, x + 15, y, C.pink.o); px(g, x + 16, y, C.pink.o); }
}
function iced(g, x, y, parts, lid = true) {
  const liq = liqOf(parts), ice = parts.includes("ice"), pearls = parts.includes("tea") && parts.includes("milk");
  const top = y + 10, n = 17, cx = x + 4;
  if (ice) for (const [i, j] of [[1, 14], [21, 11], [20, 19]]) spr(g, x + i, y + j, DROP, { a: "#79cfd3", h: "#ffffff" });
  // thân ly trong
  blob(g, cx, top, CUP_ROWS(n), C.cup);
  const rows = CUP_ROWS(n);
  // nước: từ hàng 4 xuống đáy, tô khối theo màu nước, viền là thành ly
  if (liq) {
    const lp = { o: C.cup.o, d: liq[0], s: liq[1], b: liq[2], l: liq[3], h: liq[3] };
    blob(g, cx, top + 4, rows.slice(4), lp, { open: true, glint: false, outline: C.cup.o });
    const [a, b] = rows[4]; g.fillStyle = liq[3]; g.fillRect(cx + a + 1, top + 4, b - a - 2, 1);   // mặt nước
    px(g, cx + a + 1, top + 6, "#ffffff"); px(g, cx + a + 1, top + 7, "#ffffff");                   // vệt sáng thành ly
  }
  if (lid || liq || ice) straw(g, x, y, lid ? 11 : 11, 17);
  if (ice) {   // đá viên: có nước thì nổi trên mặt, không thì chất dưới đáy
    const cubes = liq ? [[2, 2], [8, 2], [5, 4]] : [[3, 10], [8, 10], [5, 6], [9, 6], [5, 2]];
    for (const [i, j] of cubes) blob(g, cx + i, top + j, span(5, [1, 0, 0, 0, 1]), C.ice, { glint: false });
  }
  if (pearls) {   // trân châu đen to dưới đáy
    for (const [i, j] of [[3, 12], [7, 12], [11, 12], [5, 9], [9, 9]])
      spr(g, cx + i, top + j, [".dd.", "dhDd", "dDDd", ".dd."], { d: "#3a2630", D: "#54363e", h: "#a08088" });
  }
  if (parts.includes("shot")) heart(g, cx + 5, top + 10);
  if (lid) {   // nắp vòm trong + vành nắp
    blob(g, x + 5, y + 4, [[4, 10], [2, 12], [1, 13], [0, 14], [0, 14]], C.cup);
    blob(g, x + 3, y + 8, [[0, 18], [0, 18], [0, 18]], C.cup, { glint: false });
    straw(g, x, y, 0, 8);
    px(g, x + 3 + 1, y + 9, C.cup.h); px(g, x + 3 + 2, y + 9, C.cup.h);
  } else {     // miệng ly hở: vành trắng
    g.fillStyle = C.cup.o; g.fillRect(cx, top - 1, 16, 1);
    g.fillStyle = C.cup.h; g.fillRect(cx + 1, top, 14, 1);
  }
}

// ---------- bánh trên đĩa (đáy đĩa ở hàng 23 của khung, như trước) ----------
const PLATE = [
  "....oooooooooooooooo....",
  "..oohllllllllllllllsoo..",
  ".oqqbbbbbbbbbbbbbbbbPPo.",
  "..ooPPPPPPPPPPPPPPPPoo..",
  "....oooooooooooooooo....",
];
function plateBase(g, x, y) {
  spr(g, x, y + 19, PLATE, { o: C.pink.o, h: "#ffffff", l: C.cream.l, b: C.cream.b, s: C.cream.s, q: C.pink.l, P: C.pink.s });
}
function croissant(g, x, y) {      // 22 × 10, hai đầu cong xuống
  const X = x + 1, Y = y + 11;
  blob(g, X, Y, [[7, 15], [5, 17], [3, 19], [2, 20], [1, 21], [0, 22], [0, 22], [[0, 5], [4, 18], [17, 22]], [[1, 4], [5, 17], [18, 21]], [[6, 16]]], C.bake, { glint: false });
  // khía giữa các múi (bóng, không viền) + lóa trên đỉnh từng múi
  for (const [i, j] of [[5, 2], [5, 3], [4, 4], [4, 5], [4, 6], [16, 2], [16, 3], [17, 4], [17, 5], [17, 6], [9, 1], [9, 2], [9, 3], [9, 4], [9, 5], [9, 6], [9, 7], [13, 1], [13, 2], [13, 3], [13, 4], [13, 5], [13, 6], [13, 7]]) px(g, X + i, Y + j, C.bake.s);
  for (const [i, j] of [[10, 1], [11, 1], [10, 2], [7, 2], [6, 3], [14, 2], [15, 3], [2, 5], [19, 5]]) px(g, X + i, Y + j, C.bake.h);
}
function cake(g, x, y) {          // lát bánh kem dâu 17 × 14 + quả dâu
  const X = x + 4, Y = y + 8;
  // kem phủ mặt trên
  blob(g, X, Y + 4, [[1, 15], [0, 16], [0, 16]], C.cream, { glint: false });
  // mặt cắt: bông lan · kem + dâu · bông lan
  blob(g, X, Y + 7, [[0, 16], [0, 16], [0, 16], [0, 16], [0, 16], [0, 16], [0, 16], [0, 16]], C.sponge, { glint: false });
  g.fillStyle = C.cream.b; g.fillRect(X + 1, Y + 10, 14, 2);
  for (const i of [2, 7, 12]) spr(g, X + i, Y + 10, ["lbb", ".s."], { l: C.berry.l, b: C.berry.b, s: C.berry.s });
  px(g, X + 15, Y + 10, C.sponge.o); px(g, X + 15, Y + 11, C.sponge.o);
  // chóp kem + quả dâu trên cùng
  blob(g, X + 5, Y + 2, [[1, 5], [0, 6], [0, 6]], C.cream, { glint: false });
  spr(g, X + 5, Y - 4, [
    "..gg..",
    ".oggo.",
    "olhbbo",
    "obybso",
    "obbyso",
    ".osso.",
    "..oo..",
  ], { g: "#5bbf7f", o: C.berry.o, l: C.berry.l, h: C.berry.h, b: C.berry.b, s: C.berry.s, y: "#ffe7a6" });
}
function plate(g, x, y, parts) {
  plateBase(g, x, y);
  if (parts.includes("croissant")) croissant(g, x, y);
  if (parts.includes("cake")) cake(g, x, y);
}
export const pastryIcon = (g, id, x, y) => plate(g, x, y, [id]);

// đồ đựng của quầy nước ép (glass, nut) do quay-nuoc-ep.js vẽ: nạp file đó thì nó tự gắn vào đây (tránh nạp vòng với Fashionista)
let cupArt = null;
export const setCupArt = (f) => { cupArt = f; };
export function drawDrink(g, x, y, cup, t = 0) {
  if (!cup) return;
  if (cup.cup === "glass" || cup.cup === "nut" || cup.cup === "pine") { if (cupArt) cupArt(g, x, y, cup, t); return; }
  if (cup.cup === "hot") mug(g, x, y, cup.parts, t); else if (cup.cup === "plate") plate(g, x, y, cup.parts); else iced(g, x, y, cup.parts);
}
export function drinkIcon(g, id, x, y, t = 0) {
  const d = DRINKS[id];
  drawDrink(g, x, y, { cup: d.cup, parts: d.parts }, t);
}
// đồ trống bày trên quầy: cốc sứ trống, ly nhựa chưa nắp
export const emptyMug = (g, x, y) => mug(g, x, y, [], 0);
export const emptyIced = (g, x, y) => iced(g, x, y, [], false);
