// Icon app vẽ lại theo tờ tham khảo 2 (tham-khao/2-icon-app.png), theo luật vẽ chung:
// viền theo màu từng icon (không dùng mực gần đen), ô kẹo bóng có gờ dưới, vệt sáng góc trái trên.
// Hình bên trong 16×16, "." trong suốt, "o" là viền (màu viền của ô). Bánh răng và trăng tính bằng công thức.

// Bốn sắc của ô: L sáng (gờ trên), M thân, D gờ dưới, O viền.
const TILE = {
  innex:   { L: "#efe2ff", M: "#c4a8f5", D: "#a588e2", O: "#6c4ea6" },
  chat:    { L: "#dcf8ee", M: "#94dcc8", D: "#68c0aa", O: "#3a7c84" },
  trend:   { L: "#ffdcdc", M: "#ff9fa3", D: "#ec7a84", O: "#b04a62" },
  vi:      { L: "#fff4c8", M: "#ffd97c", D: "#f2ba55", O: "#ad7630" },
  shop:    { L: "#ffe3f0", M: "#ffb0d0", D: "#f08ab4", O: "#b4507c" },
  lich:    { L: "#e6f2ff", M: "#b6d6fb", D: "#8cb9ef", O: "#4c6ea6" },
  anh:     { L: "#d9f6fb", M: "#92d8e6", D: "#66bdd0", O: "#3a7c94" },
  thongke: { L: "#f7cfb0", M: "#dc9a70", D: "#bc7752", O: "#7a4831" },
  caidat:  { L: "#f3eefb", M: "#d8cfea", D: "#b8acd2", O: "#6a6186" },
  sleep:   { L: "#cdbff8", M: "#9f8ae6", D: "#7e6ac8", O: "#483c8c" },
};

// Màu hình bên trong (chung): c kem, C kem tối, y vàng sao, s bóng xám nhạt.
const COMMON = { c: "#fff4d8", C: "#efd9a6", y: "#ffd966", w: "#ffffff", s: "#e3e6ee" };

const G = {
  innex: { pal: {}, rows: [
    "................",
    "................",
    ".....ooo........",
    "....occco....y..",
    "....occco...yyy.",
    ".....ooo.....y..",
    "................",
    "...oooooo.......",
    "...occcco.......",
    "....occco.......",
    "....occco.......",
    "....occco.......",
    "...occccco......",
    "...oCCCCCo......",
    "...ooooooo......",
    "................"] },
  chat: { pal: { d: "#4aa3ac" }, rows: [
    "................",
    "................",
    "...oooooooooo...",
    "..owwwwwwwwwwo..",
    ".owwwwwwwwwwwwo.",
    ".owwwwwwwwwwwwo.",
    ".owddwwddwwddwo.",
    ".owddwwddwwddwo.",
    ".owwwwwwwwwwwwo.",
    ".osssssssssssso.",
    "..owoooooooooo..",
    "..owo...........",
    "..oo............",
    "................",
    "................",
    "................"] },
  trend: { pal: { p: "#ffb38c", r: "#ff8a7a" }, rows: [
    "......o.........",
    ".....oco........",
    ".....occo.......",
    "....occco...o...",
    "....occcco.oco..",
    "...occcccoocco..",
    "...occccccccco..",
    "..occcccpcccco..",
    "..occccpppccco..",
    ".occccpppppccco.",
    ".occcpppppppcco.",
    ".occcppprpppcco.",
    ".occcpprrrppcco.",
    "..occcppppppco..",
    "...occcccccco...",
    "....oooooooo...."] },
  vi: { pal: { L: "#ffb4a4", M: "#f4927f", D: "#d8746a", y: "#ffd24d", Y: "#e0a93a" }, rows: [
    "................",
    "................",
    "................",
    "..oooooooooooo..",
    ".oLLLLLLLLLLLLo.",
    ".oMMMMMMMMMMMMo.",
    ".oMMMMMMMooooooo",
    ".oMMMMMMMoLLLLLo",
    ".oMMMMMMMoLLyyLo",
    ".oMMMMMMMoLLYYLo",
    ".oMMMMMMMoDDDDDo",
    ".oMMMMMMMooooooo",
    ".oMMMMMMMMMMMMo.",
    ".oDDDDDDDDDDDDo.",
    "..oooooooooooo..",
    "................"] },
  shop: { pal: { L: "#ffd6e8", M: "#ffbfda", D: "#f39cc0" }, rows: [
    "................",
    ".....oooooo.....",
    "....oo....oo....",
    "....o......o....",
    "....o......o....",
    "..oooooooooooo..",
    "..oLLLLLLLLLLo..",
    "..oMMMMMMMMMMo..",
    "..oMMccMMccMMo..",
    "..oMccccccccMo..",
    "..oMccccccccMo..",
    "..oMMccccccMMo..",
    "..oMMMccccMMMo..",
    "..oMMMMccMMMMo..",
    "..oDDDDDDDDDDo..",
    "...oooooooooo..."] },
  lich: { pal: { P: "#ff9dba", Q: "#ef7fa2", p: "#ffa8c2" }, rows: [
    "................",
    "....oo....oo....",
    ".oooooooooooooo.",
    ".oPPooPPPPooPPo.",
    ".oPPPPPPPPPPPPo.",
    ".oQQQQQQQQQQQQo.",
    ".owwwwwwwwwwwwo.",
    ".owppwwppwwppwo.",
    ".owppwwppwwppwo.",
    ".owwwwwwwwwwwwo.",
    ".owppwwppwwppwo.",
    ".owppwwppwwppwo.",
    ".osssssssssssso.",
    ".oooooooooooooo.",
    "................",
    "................"] },
  anh: { pal: { B: "#c4ecff", g: "#86cf86", G: "#5fae6c", y: "#ffd25a" }, rows: [
    "................",
    "................",
    ".oooooooooooooo.",
    ".owwwwwwwwwwwwo.",
    ".owBBBBBBByyBwo.",
    ".owBBBBBBByyBwo.",
    ".owBBBBBBBBBBwo.",
    ".owBBBgBBBBBBwo.",
    ".owBBgggBBBgBwo.",
    ".owBgggggBgggwo.",
    ".owggggGgggGgwo.",
    ".owGGGGGGGGGGwo.",
    ".owwwwwwwwwwwwo.",
    ".osssssssssssso.",
    ".oooooooooooooo.",
    "................"] },
  thongke: { pal: {}, rows: [
    "................",
    "................",
    "...........oooo.",
    "...........occo.",
    "...........occo.",
    "......oooo.occo.",
    "......occo.occo.",
    "......occo.occo.",
    ".oooo.occo.occo.",
    ".occo.occo.occo.",
    ".occo.occo.occo.",
    ".occo.occo.occo.",
    ".oCCo.oCCo.oCCo.",
    ".oooo.oooo.oooo.",
    "................",
    "................"] },
  caidat: { pal: { c: "#fbf8ff", C: "#e6ddf5" }, rows: gear() },
  sleep: { pal: {}, rows: moon() },
};

// Bánh răng 8 răng, lỗ giữa; viền tự thêm quanh hình và quanh lỗ, nửa dưới tối hơn.
function gear() {
  const f = [
    "................", "......cccc......", "..cc..cccc..cc..", "..cccccccccccc..",
    "...cccccccccc...", "...cccccccccc...", ".cccccc..cccccc.", ".ccccc....ccccc.",
    ".ccccc....ccccc.", ".cccccc..cccccc.", "...cccccccccc...", "...cccccccccc...",
    "..cccccccccccc..", "..cc..cccc..cc..", "......cccc......", "................"];
  return outline(f.map((r, y) => r.split("").map(v => v === "c" && y >= 10 ? "C" : v)));
}

// Trăng khuyết vàng + hai ngôi sao lấp lánh.
function moon() {
  const fill = [];
  for (let y = 0; y < 16; y++) { fill.push([]); for (let x = 0; x < 16; x++) {
    const big = Math.hypot(x + 0.5 - 7, y + 0.5 - 8) <= 6.2, cut = Math.hypot(x + 0.5 - 10.6, y + 0.5 - 6.6) <= 4.9;
    fill[y].push(big && !cut ? (x + y > 15 ? "C" : "c") : ".");
  } }
  const rows = outline(fill).map(r => r.split(""));
  for (const [x, y] of [[13, 1], [12, 2], [13, 2], [14, 2], [13, 3], [13, 11], [12, 12], [14, 12], [13, 12], [13, 13]]) if (rows[y][x] === ".") rows[y][x] = "y";
  return rows.map(r => r.join(""));
}

function outline(fill) {
  const at = (x, y) => fill[y] && fill[y][x] && fill[y][x] !== "." && fill[y][x] !== "o";
  return fill.map((row, y) => row.map((v, x) => v !== "." ? v : (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1) ? "o" : ".")).join(""));
}

G.innex.rows = G.innex.rows.map(r => "." + r.slice(0, 15)); // nhích sang phải cho cân

for (const [k, g] of Object.entries(G)) g.rows.forEach((r, i) => {
  if (r.length !== 16 || g.rows.length !== 16) throw new Error(`icon ${k} dòng ${i} dài ${r.length}`);
});

export const ICON_IDS = Object.keys(G);

const R = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
function box(x, a, b, w, h, c, r) {
  R(x, a + r, b, w - 2 * r, h, c); R(x, a, b + r, w, h - 2 * r, c);
  for (let i = 1; i < r; i++) { const d = Math.round(r - Math.sqrt(r * r - (r - i) * (r - i))); R(x, a + d, b + i, w - 2 * d, h - 2 * i, c); }
}

// Vẽ icon vào canvas cỡ sz × (sz+2). color chỉ dùng khi id lạ (icon chưa vẽ lại).
export function drawIconTile(canvas, id, color, sz = 30) {
  canvas.width = sz; canvas.height = sz + 2;
  const x = canvas.getContext("2d"); x.imageSmoothingEnabled = false;
  x.clearRect(0, 0, sz, sz + 2);
  const t = TILE[id] || { L: "#ffffff88", M: color, D: color, O: "#00000066" };
  const r = sz >= 26 ? 5 : 4, bev = sz >= 26 ? 2 : 1;
  box(x, 1, 2, sz - 1, sz, t.O + "40", r);          // bóng đổ mềm cùng sắc viền
  box(x, 0, 0, sz, sz, t.O, r);                       // viền
  box(x, 1, 1, sz - 2, sz - 2, t.D, r - 1);           // gờ dưới
  box(x, 1, 1, sz - 2, sz - 2 - bev, t.M, r - 1);     // thân
  R(x, r, 1, sz - 2 * r, 1, t.L); R(x, 1, r, 1, sz - 2 * r - bev, t.L); // gờ sáng trên + trái
  R(x, r, 2, 3, 1, "#ffffffcc"); R(x, 2, r, 1, 2, "#ffffffcc");          // vệt bóng góc
  const g = G[id]; if (!g) return;
  const pal = { ...COMMON, ...g.pal, o: t.O };
  // Ô to: hình 16×16 giữa mặt ô (nhích lên vì gờ dưới). Ô nhỏ (<26): co hình 16 → 12 bằng cách bỏ hàng/cột trống ở mép.
  const rows = sz >= 26 ? g.rows : shrink(g.rows, sz - 6);
  const n = rows.length, ox = Math.floor((sz - n) / 2), oy = Math.floor((sz - bev - n) / 2);
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const c = pal[row[i]]; if (c) R(x, ox + i, oy + j, 1, 1, c); } });
}

// Co hình vuông 16 về cỡ k: lấy mẫu gần nhất nhưng ưu tiên giữ ô viền để nét không đứt.
function shrink(rows, k) {
  const N = rows.length, out = [];
  for (let j = 0; j < k; j++) {
    let s = "";
    for (let i = 0; i < k; i++) {
      const y0 = Math.floor(j * N / k), y1 = Math.floor((j + 1) * N / k), x0 = Math.floor(i * N / k), x1 = Math.floor((i + 1) * N / k);
      const cells = [];
      for (let y = y0; y < Math.max(y1, y0 + 1); y++) for (let xx = x0; xx < Math.max(x1, x0 + 1); xx++) cells.push(rows[y][xx]);
      const solid = cells.filter(c => c !== ".");
      if (solid.length * 2 < cells.length) { s += "."; continue; }
      const cnt = {}; solid.forEach(c => cnt[c] = (cnt[c] || 0) + 1);
      s += Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0];
    }
    out.push(s);
  }
  return out;
}
