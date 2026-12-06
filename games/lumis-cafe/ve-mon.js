// Vẽ món (Clair 06/12: món cần đẹp hơn): cốc sứ và ly đá vẽ từng điểm ảnh ở cỡ thật 24 × 28, không phóng to khối.
// drawDrink(g, x, y, cup) vẽ ly đang pha (cup = { cup: "hot" | "iced", parts: [...] }) trong khung 24 × 28.
// drinkIcon(g, id, x, y) vẽ món làm xong (dùng cho bong bóng gọi món, bảng menu, thẻ công thức).
import { DRINKS } from "./mon.js";

export const DW = 24, DH = 28;
const INK = "#5a3a4a";

function sprite(g, x, y, rows, pal) {
  for (let j = 0; j < rows.length; j++) {
    const r = rows[j];
    for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c) { g.fillStyle = c; g.fillRect(x + i, y + j, 1, 1); } }
  }
}

// ---------- cốc sứ (24 × 24, đặt sát đáy khung) ----------
const MUG = [
  "........................",
  "........................",
  "........................",
  "....oooooooooooooo......",
  "...owLLLLLLLLLLLLwo.....",
  "...oLLLLLLLLLLLLLLo.....",
  "...olLLLLLLLLLLLLlo.....",
  "...owwwwwwwwwwwwcco.....",
  "...owWwwwwwwwwwwccoooo..",
  "...owWwwwwwwwwwwcccwwwo.",
  "...owWwwwwwwwwwwcco.cwo.",
  "...owWwwwwwwwwwwcco.cwo.",
  "...owwwwwwwwwwwwcco.cwo.",
  "...oppppppppppppPPo.cwo.",
  "...oPPPPPPPPPPPPddocwwo.",
  "...owwwwwwwwwwwwccooooo.",
  "...owwwwwwwwwwwwcco.....",
  "...occcccccccccccso.....",
  "....osccccccccccso......",
  ".....oooooooooooo.......",
  "..ooWWWWWWWWWWWWWWWWoo..",
  ".owwwwwwwwwwwwwwwwwwcco.",
  "..oocccccccccccccccsoo..",
  "....oooooooooooooooo....",
];
const MUG_PAL = { o: INK, w: "#fdf6ee", W: "#ffffff", c: "#efe0d0", s: "#dcc6b2", p: "#ffc2d1", P: "#ff9fb8", d: "#ef7f9c" };

function mug(g, x, y, parts, t) {
  const shot = parts.includes("shot"), milk = parts.includes("milk"), cocoa = parts.includes("cocoa"), tea = parts.includes("tea");
  let L = shot && milk ? "#c98d5e" : shot ? "#5a3020" : milk ? "#fffaf0" : "#efe3d4";
  let l = shot && milk ? "#a8703f" : shot ? "#a0603a" : milk ? "#e8dccb" : "#ddccb8";
  if (!shot && cocoa) { L = milk ? "#6b3826" : "#4a2418"; l = milk ? "#54281a" : "#3a1a12"; }
  else if (!shot && tea) { L = milk ? "#e0b58a" : "#d98b3a"; l = milk ? "#c49464" : "#b86f28"; }
  sprite(g, x, y + 4, MUG, { ...MUG_PAL, L, l });
  const Y = y + 4;
  const dots = (c, pts) => { g.fillStyle = c; for (const [i, j] of pts) g.fillRect(x + i, Y + j, 1, 1); };
  if (shot && !milk) dots("#a0603a", [[5, 4], [16, 4], [4, 5], [17, 5], [8, 5], [13, 4]]);                     // vành crema
  if (shot && milk) dots("#fffaf2", [[9, 4], [10, 4], [12, 4], [13, 4], [9, 5], [10, 5], [11, 5], [12, 5], [13, 5], [10, 6], [11, 6], [12, 6]]);   // trái tim latte art
  if (cocoa && milk && !shot) {   // kẹo dẻo hồng trắng nổi trên socola
    for (const [i, j, c] of [[5, 3, "#ffffff"], [9, 4, "#ffc2d1"], [13, 3, "#ffffff"], [11, 2, "#ffc2d1"]]) { g.fillStyle = c; g.fillRect(x + i, Y + j, 3, 3); g.fillStyle = "#e8dde2"; g.fillRect(x + i, Y + j + 2, 3, 1); }
  }
  if (shot || cocoa || tea) {   // khói
    const k = Math.floor((t || 0) / 300) % 2;
    g.fillStyle = "rgba(255,255,255,.85)";
    for (const [i, j] of [[8, 2], [9 - k, 1], [8 + k, 0], [13, 2], [14 - k, 1], [13 + k, 0]]) g.fillRect(x + i, y + j - 1, 1, 1);
  }
}

// ---------- ly đá (24 × 28) ----------
const LID = [
  "..............qQ........",
  "..............qQ........",
  "..............qQ........",
  "........oooooqQoo.......",
  "......ooHHHHHqQHoo......",
  "....ooHHHHHHHqQHHHoo....",
  "...oooooooooooooooooo...",
  "...oKKKKKKKKKKKKKKKKo...",
  "...oooooooooooooooooo...",
];
const LID_PAL = { o: INK, q: "#ff8fab", Q: "#e0708f", H: "#f4fcff", K: "#ffffff" };

function iced(g, x, y, parts, lid = true) {
  const shot = parts.includes("shot"), milk = parts.includes("milk"), ice = parts.includes("ice");
  const tea = parts.includes("tea"), cocoa = parts.includes("cocoa");
  const liq = shot ? (milk ? ["#c98d5e", "#a8703f", "#dcae7e"] : ["#7a4a2a", "#5e3520", "#9a6a48"])
    : tea ? (milk ? ["#e6bf94", "#c99a6a", "#f4d8b4"] : ["#e0913a", "#bd722a", "#f4b060"])
    : cocoa ? (milk ? ["#8a4f35", "#6e3a26", "#a8684a"] : ["#5a2e20", "#46221a", "#7a4632"])
    : milk ? ["#fffaf0", "#eadfce", "#ffffff"] : null;
  if (lid) sprite(g, x, y, LID, LID_PAL);
  const top = y + 9, rows = 17;
  for (let i = 0; i < rows; i++) {
    const inset = Math.floor(i / 6), xl = x + 4 + inset, xr = x + 19 - inset, yy = top + i;
    g.fillStyle = INK; g.fillRect(xl, yy, 1, 1); g.fillRect(xr, yy, 1, 1);
    const wet = liq && i >= 3;
    for (let px = xl + 1; px < xr; px++) {
      let c = wet ? (i >= rows - 3 ? liq[1] : liq[0]) : "#e4f6fb";
      if (px === xl + 2) c = wet ? liq[2] : "#ffffff";                 // vệt sáng bên trái
      if (px === xr - 1) c = wet ? liq[1] : "#c4e6f0";                 // bóng bên phải
      g.fillStyle = c; g.fillRect(px, yy, 1, 1);
    }
    if (wet && i === 3) { g.fillStyle = liq[2]; g.fillRect(xl + 1, yy, xr - xl - 1, 1); }   // mặt nước
  }
  const inB = Math.floor((rows - 1) / 6);
  g.fillStyle = INK; g.fillRect(x + 5 + inB, top + rows, 14 - inB * 2 - 1 + 1, 1);
  if (!lid) { g.fillStyle = INK; g.fillRect(x + 4, top - 1, 16, 1); g.fillStyle = "#ffffff"; g.fillRect(x + 5, top, 14, 1); }
  if (ice) {   // đá viên trong suốt
    for (const [i, j] of [[7, 3], [12, 5], [8, 8], [13, 10], [10, 12]]) {
      const cx = x + i, cy = top + j;
      g.globalAlpha = liq ? 0.8 : 1;
      g.fillStyle = "#b8e2ec"; g.fillRect(cx, cy, 4, 4);
      g.fillStyle = "#f2fdff"; g.fillRect(cx, cy, 3, 3);
      g.fillStyle = "#ffffff"; g.fillRect(cx, cy, 1, 1);
      g.globalAlpha = 1;
    }
  }
  if (tea && milk) {   // trân châu đen dưới đáy trà sữa
    for (const [i, j] of [[7, 14], [10, 15], [13, 14], [9, 13], [12, 12], [15, 13]]) {
      g.fillStyle = "#3a2a2a"; g.fillRect(x + i, top + j, 2, 2); g.fillStyle = "#6a5050"; g.fillRect(x + i, top + j, 1, 1);
    }
  }
  // nhãn trái tim hồng giữa ly
  g.fillStyle = "#ffc2d1"; g.fillRect(x + 9, top + 9, 6, 4);
  g.fillStyle = "#ff6f91"; for (const [i, j] of [[10, 10], [12, 10], [10, 11], [11, 11], [12, 11], [11, 12]]) g.fillRect(x + i, top + j - 0, 1, 1);
  // giọt nước đọng bên ngoài ly lạnh
  if (ice) { g.fillStyle = "rgba(255,255,255,.9)"; for (const [i, j] of [[16, 4], [6, 13], [17, 9]]) g.fillRect(x + i, top + j, 1, 1); }
}

// ---------- bánh trên đĩa (Mốc 2), cũng trong khung 24 × 28 ----------
const CROISSANT = [
  "....oooooooooo....",
  "..ooAAaAAAaAAAoo..",
  ".oAAaBBaBBBaBBAAo.",
  "oAAaBBBaBBBaBBBAAo",
  "oAaBBBBaBBBaBBBBao",
  ".oaaBBBaBBBaBBBaao",
  "..ooaaaaaaaaaaaoo.",
  "....oooooooooo....",
];
const CROI_PAL = { o: INK, A: "#e8a04a", a: "#b8702a", B: "#f6c069" };
const CAKE = [
  "........r.......",
  ".......rRr......",
  "......orRro.....",
  "....ooWWWWWoo...",
  "..ooWWWWWWWWWoo.",
  "ooWWWWWWWWWWWWWo",
  "oSSSSSSSSSSSSSSo",
  "oPPPPPPPPPPPPPPo",
  "oSSSSSSSSSSSSSSo",
  "oPPPPPPPPPPPPPPo",
  "oSSSSSSSSSSSSSSo",
  "oooooooooooooooo",
];
const CAKE_PAL = { o: INK, r: "#e0485e", R: "#ff6f7f", W: "#ffffff", S: "#fff0dc", P: "#ff9fb8" };
function plateBase(g, x, y) {
  sprite(g, x, y + 20, [
    "..oooooooooooooooooooo..",
    ".oWWWWWWWWWWWWWWWWWWWWo.",
    ".occcccccccccccccccccco.",
    "..oooooooooooooooooooo..",
  ], { o: INK, W: "#ffffff", c: "#d8eef6" });
}
function plate(g, x, y, parts) {
  plateBase(g, x, y);
  if (parts.includes("croissant")) sprite(g, x + 3, y + 13, CROISSANT, CROI_PAL);
  if (parts.includes("cake")) sprite(g, x + 4, y + 9, CAKE, CAKE_PAL);
}
export const pastryIcon = (g, id, x, y) => plate(g, x, y, [id]);

export function drawDrink(g, x, y, cup, t = 0) {
  if (!cup) return;
  if (cup.cup === "hot") mug(g, x, y, cup.parts, t); else if (cup.cup === "plate") plate(g, x, y, cup.parts); else iced(g, x, y, cup.parts);
}
export function drinkIcon(g, id, x, y, t = 0) {
  const d = DRINKS[id];
  drawDrink(g, x, y, { cup: d.cup, parts: d.parts }, t);
}
// đồ trống bày trên quầy: cốc sứ trống, ly nhựa chưa nắp
export const emptyMug = (g, x, y) => mug(g, x, y, [], 0);
export const emptyIced = (g, x, y) => iced(g, x, y, [], false);
