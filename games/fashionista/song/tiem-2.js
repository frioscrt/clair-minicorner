// Phiên 3.3b: bên trong tiệm giày Lumi Sparkle (chị Juno) và salon Lumi Curl (Suri), nhìn ngang như Lumi Boutique.
// Clair 06/12: tiệm giày nằm bên khu Neon Y2K, salon bên khu Glass Office, chạm trên bản đồ là vào thẳng trong tiệm.
// Tên tiệm, chủ tiệm, dáng người lấy theo hai game nhỏ (games/lumi-sparkle, games/lumi-curl), chép bộ đồ sang đây, không đọc code hay ván của hai game đó.
// Phép tính kệ dùng chung với Lumi Boutique (song/tiem.js, SHOPS.shoes / SHOPS.salon). Ở đây chỉ vẽ phòng + vùng chạm.
// Vẽ tạm bằng code theo thiet-ke/luat-ve-chung.md, dùng lại tường, cửa, đèn của Lumi Boutique (tờ 12) đổi màu;
// khi Clair gửi ảnh ChatGPT tờ 13 thì vẽ lại, giữ đúng toạ độ vùng chạm.
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, heart, glass, put } from "./ve.js";
import { C, at, shell, door, hangingPlant, hangingLamp, signBoard, styleSign, vase, counterBack, rareCase, RARE_LV } from "./tiem.js";

// chủ tiệm (bộ đồ chép từ games/lumi-sparkle/nguoi.js và games/lumi-curl/nguoi.js, 06/12)
const BLANK = { top: null, bottom: null, skirt: null, dress: null, socks: null, shoes: null, hat: null, headband: null, clip: null, bow: null, tie: null,
  earrings: null, necklace: null, bracelet: null, glasses: null, bag: null, other: null, back: null };
export const JUNO = { ...BLANK, tall: "hi", skin: "#e3ad88", eye: "#5a3a4a", hair: { id: "bob", color: "#7a6a9a" },
  top: { id: "croppedhoodie", colors: ["#c9b6ff"] }, bottom: { id: "cargoPants", colors: ["#5a5a6e"] },
  shoes: { id: "platformSneakers" }, earrings: { id: "hoop" }, necklace: { id: "chainN" }, clip: { id: "xPins" } };
export const SURI = { ...BLANK, skin: "#f6cdb2", eye: "#7a4a2a", hair: { id: "sideBob", color: "#ff8fb8" },
  top: { id: "buttonup" }, bottom: { id: "slim" }, shoes: { id: "loafers" }, clip: { id: "star" } };

const colOf = (it, k = 0) => (it && it.colors && it.colors[k]) || "#ffc2d1";
// vẽ nhỏ rồi phóng 2 lần (như đồ trên giá Lumi Boutique)
export function big(g, x, y, w, h, fn, k = 2) {
  const c = document.createElement("canvas"); c.width = w + 4; c.height = h + 4;
  const t = c.getContext("2d"); t.translate(2, 2); put(t, w, h, fn, { M: 2 });
  g.save(); g.imageSmoothingEnabled = false; g.drawImage(c, Math.round(x - 2 * k), Math.round(y - 2 * k), (w + 4) * k, (h + 4) * k); g.restore();
}

// ================= Lumi Sparkle =================
export const SPW = 900;
export const SP_WALK = [26, SPW - 150];
export const SP_IN = 40;
export const JUNO_X = 806;
export const SP_SPOTS = {
  sexit:  { x0: 0,   x1: 48,  y0: B - 120, go: SP_IN },
  sneak:  { x0: 62,  x1: 182, y0: 30,  go: 122 },
  boots:  { x0: 196, x1: 316, y0: 30,  go: 256 },
  bench:  { x0: 330, x1: 400, y0: 80,  go: 364 },
  heels:  { x0: 410, x1: 530, y0: 40,  go: 470 },
  socks:  { x0: 546, x1: 634, y0: 30,  go: 590 },
  srare:  { x0: 646, x1: 706, y0: 60,  go: 676 },
  counter:{ x0: 712, x1: 876, y0: 60,  go: 740 },
};
// một chiếc giày nhỏ (khung 16×12) theo kiểu: 0 sneaker/giày bệt, 1 boot, 2 cao gót
export function shoeS(t, it, kind) {
  const r = ramp(colOf(it)), c2 = it && it.colors && it.colors[1];
  if (kind === 1) { R(t, 2, 0, 6, 8, r.b); R(t, 2, 0, 6, 1, r.l); R(t, 2, 8, 12, 3, r.b); R(t, 2, 10, 12, 2, r.d); if (c2) R(t, 2, 2, 6, 1, c2); }
  else if (kind === 2) { R(t, 5, 5, 9, 3, r.b); R(t, 1, 3, 5, 4, r.b); R(t, 1, 7, 2, 5, r.d); R(t, 11, 8, 4, 2, r.d); R(t, 6, 5, 4, 1, r.l); if (c2) P(t, 4, 4, c2); }
  else { R(t, 1, 5, 14, 4, r.b); R(t, 1, 2, 7, 4, r.b); R(t, 1, 9, 14, 2, "#fff6ea"); R(t, 2, 3, 4, 1, r.l); R(t, 9, 5, 4, 1, c2 || "#fff6ea"); }
}
export function sockS(t, it) {
  const r = ramp(colOf(it)), c2 = it && it.colors && it.colors[1];
  R(t, 1, 0, 6, 14, r.b); R(t, 1, 0, 6, 2, c2 || r.l); R(t, 1, 12, 10, 4, r.b); R(t, 8, 14, 3, 2, r.d); R(t, 2, 3, 1, 9, r.l);
  if (c2) for (let y = 5; y < 12; y += 3) R(t, 1, y, 6, 1, c2);
}
// kệ tường 3 tầng (gỗ kem / tím), giày đặt trên từng tầng
function wallShelf(g, w, items, kind, col) {
  const fr = ramp(col), sh = ramp("#fff6ea");
  put(g, w, 128, (t) => {
    box(t, 0, 0, w, 128, fr); inset(t, 4, 4, w - 8, 120, ramp(fr.l));
    for (const y of [38, 78, 118]) { box(t, 2, y, w - 4, 5, sh); R(t, 2, y + 5, w - 4, 1, sh.d); }
    ball(t, w / 2, 0, 5, 3, ramp(C.gold));
  }, { floor: [0, w] });
  items.forEach((it, i) => {
    const tier = i % 3, col2 = Math.floor(i / 3), n = Math.ceil(items.length / 3);
    const x = Math.round(w / 2 - (n * 34) / 2 + col2 * 34) + 2, y = 38 + tier * 40 - 24;
    big(g, x, y, 16, 12, (t) => shoeS(t, it, kind));
  });
}
// bục bậc thang trắng có tấm thảm hồng cho giày cao gót
export function heelStand(g, items, mat = "#ffd6e2") {
  put(g, 120, 96, (t) => {
    const w = ramp("#fff6ea"), pk = ramp(mat);
    box(t, 0, 66, 120, 30, w); box(t, 12, 36, 96, 30, w); box(t, 30, 6, 60, 30, w);
    R(t, 2, 66, 116, 3, pk.b); R(t, 14, 36, 92, 3, pk.b); R(t, 32, 6, 56, 3, pk.b);
  }, { floor: [0, 120] });
  const spots = [[44, -18], [64, -18], [20, 12], [48, 12], [76, 12], [4, 42], [36, 42], [64, 42], [92, 42]];
  items.slice(0, spots.length).forEach((it, i) => big(g, spots[i][0], spots[i][1], 16, 12, (t) => shoeS(t, it, 2)));
}
// giá tất: cột tròn có các móc, tất treo
export function sockTree(g, items) {
  const gd = ramp(C.gold);
  put(g, 88, 136, (t) => {
    box(t, 41, 8, 6, 120, gd); ball(t, 44, 6, 5, 5, gd); box(t, 22, 128, 44, 6, gd);
    for (const y of [24, 64, 100]) { box(t, 6, y, 76, 3, gd); ball(t, 6, y + 1, 2, 2, gd); ball(t, 82, y + 1, 2, 2, gd); }
  }, { floor: [20, 68] });
  const spots = [[4, 28], [24, 28], [52, 28], [70, 28], [4, 68], [24, 68], [52, 68], [70, 68], [14, 104], [62, 104]];
  items.slice(0, spots.length).forEach((it, i) => big(g, spots[i][0], spots[i][1], 12, 17, (t) => sockS(t, it), 1.5));
}
// ghế đôn thử giày + gương soi chân
function bench(g, cushion = "#c9b6ff") {
  put(g, 70, 90, (t) => {
    const gd = ramp(C.gold), cu = ramp(cushion);
    E(t, 50, 20, 13, 20, gd.b); E(t, 50, 20, 10, 17, "#dff3fb"); for (let i = 0; i < 8; i++) P(t, 45 + i, 12 + i * 2, "#ffffff");
    R(t, 49, 40, 3, 40, gd.d); box(t, 42, 80, 16, 4, gd);
    ball(t, 22, 62, 20, 9, cu); R(t, 4, 62, 36, 16, cu.b); R(t, 4, 62, 36, 2, cu.l); box(t, 6, 78, 6, 8, gd); box(t, 32, 78, 6, 8, gd);
    for (let x = 8; x < 38; x += 8) ball(t, x, 66, 1.5, 1.5, ramp("#ffd86b"), false);
  }, { floor: [4, 60] });
}
// quầy kính trang sức tím (giống tiệm của chị Juno trong game nhỏ)
function sparkleCounter(g, body = "#c9b6ff", foot = "#8f7ad8") {
  const lv = ramp(body), cr = ramp("#fff6ea");
  put(g, 164, 62, (t) => {
    box(t, 0, 0, 164, 8, cr); glass(t, 4, 8, 156, 18, "#eaf6ff");
    for (let x = 12; x < 150; x += 20) { R(t, x, 18, 6, 4, ["#ff8fab", "#ffd86b", "#9fd0f0", "#c9b6ff"][(x / 20) % 4 | 0]); }
    box(t, 4, 26, 156, 36, lv); for (let x = 12; x < 148; x += 38) inset(t, x, 32, 32, 24, ramp(lv.l));
    box(t, 4, 56, 156, 6, ramp(foot));
  }, { floor: [0, 164] });
}
// bảng ghim trend bằng bần (trang trí, như game nhỏ)
function corkBoard(g) {
  put(g, 120, 56, (t) => {
    box(t, 0, 0, 120, 56, ramp("#b07a50")); R(t, 4, 4, 112, 48, "#d9a77f");
    for (let i = 0; i < 40; i++) P(t, 6 + (i * 37) % 108, 6 + (i * 23) % 44, "#c4895d");
    [["#fff6ea", 10], ["#ffe4ec", 44], ["#e8fff6", 78]].forEach(([c, x], i) => { box(t, x, 12 + (i % 2) * 2, 30, 34, ramp(c)); heart(t, x + 12, 6 + (i % 2) * 2, 3, "#ff8fab"); R(t, x + 6, 36, 18, 1, "#c4895d"); R(t, x + 9, 40, 12, 1, "#c4895d"); });
    ball(t, 25, 28, 6, 5, ramp("#9fd0f0")); R(t, 54, 24, 10, 8, "#ffd86b"); R(t, 58, 22, 2, 2, "#ff8fab"); heart(t, 88, 24, 5, "#ff8fab");
  }, { drop: true });
}

// byRack: { sneak: [món], boots, heels, socks, srare }; lv: cấp Lina; style: tên style hôm nay
// th (phiên 3.4): đổi màu tường, kệ, quầy, bảng tên cho tiệm giày ở khu khác (TICK TOCK SHOES), giữ nguyên chỗ đặt kệ (vùng chạm)
export const SP_THEME = { wall: "#f1ecff", stripe: "#e2d9fb", trim: "#8f7ad8", wains: "#e4dafc", door: "#8f7ad8", sign: "LUMI SPARKLE", signCol: "#8f7ad8", signX: 486,
  shelf1: "#ffd6e2", shelf2: "#d9ccf5", counter: "#c9b6ff", counterD: "#8f7ad8", bench: "#c9b6ff", heel: "#ffd6e2" };
export function drawShoeShop(byRack, lv, style = "", th = SP_THEME) {
  const back = document.createElement("canvas"); back.width = SPW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, SPW, th.wall, th.stripe, th.trim, th.wains);
  at(g, 2, B - 128, () => door(g, 0, th.door));
  hangingPlant(g, 50);
  for (const x of [150, 300, 600, 870]) hangingLamp(g, x);
  signBoard(g, th.signX, 18, th.sign, th.signCol);
  if (style) styleSign(g, 330, 40, style);
  at(g, 62, B - 128, () => wallShelf(g, 120, byRack.sneak || [], 0, th.shelf1));
  at(g, 196, B - 128, () => wallShelf(g, 120, byRack.boots || [], 1, th.shelf2));
  at(g, 330, B - 90, () => bench(g, th.bench));
  at(g, 410, B - 96, () => heelStand(g, byRack.heels || [], th.heel));
  at(g, 546, B - 136, () => sockTree(g, byRack.socks || []));
  const open = lv >= RARE_LV;
  at(g, 646, B - 108, () => rareCase(g, open));
  if (open) (byRack.srare || []).slice(0, 2).forEach((it, i, a) => { const x = a.length > 1 ? 652 + i * 26 : 664; big(g, x, B - 76, it.slot === "socks" ? 12 : 16, it.slot === "socks" ? 17 : 12, (t) => it.slot === "socks" ? sockS(t, it) : shoeS(t, it, 0), 1.5); });
  at(g, 744, 30, () => corkBoard(g));
  const front = document.createElement("canvas"); front.width = SPW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => sparkleCounter(f, th.counter, th.counterD));
  at(f, 818, B - 88, () => counterBack(f));
  at(f, 718, B - 92, () => vase(f));
  return { back, front };
}

// ================= Lumi Curl =================
export const SLW = 900;
export const SL_WALK = [26, SLW - 150];
export const SL_IN = 40;
export const SURI_X = 806;
export const SL_SPOTS = {
  lexit:  { x0: 0,   x1: 48,  y0: B - 120, go: SL_IN },
  wigs:   { x0: 60,  x1: 200, y0: 40,  go: 130 },
  chair:  { x0: 212, x1: 330, y0: 20,  go: 300 },
  clips:  { x0: 344, x1: 440, y0: 30,  go: 392 },
  bands:  { x0: 454, x1: 540, y0: 30,  go: 497 },
  hats:   { x0: 552, x1: 660, y0: 44,  go: 606 },
  basin:  { x0: 664, x1: 708, y0: 80,  go: 686 },
  counter:{ x0: 712, x1: 876, y0: 60,  go: 740 },
};
// kiểu tóc trên đầu ma-nơ-canh: nhận dạng thô theo tên kiểu (ngắn / dài / búi / buộc)
const HAIR_COLS = ["#b9805a", "#6b4433", "#2b2b3a", "#e8c07a", "#ff8fb8", "#c9b6ff"];
const shapeOf = (id) => /bun|Bun|clawUp|bunHigh|twist/.test(id) ? "bun" : /twin|Twin|Pony|pony|Braid|braid/.test(id) ? "tail" : /bob|Bob|short|Short|pixie|bixie|wolf|asym/.test(id) ? "short" : "long";
function wigHead(t, x, it, i) {
  const h = ramp(HAIR_COLS[i % HAIR_COLS.length]), sk = ramp("#fff1e4"), s = shapeOf(it.id);
  box(t, x - 2, 20, 5, 8, ramp("#d8c8e8")); box(t, x - 6, 27, 13, 3, ramp("#d8c8e8"));
  if (s === "long") { R(t, x - 8, 6, 17, 18, h.b); R(t, x - 8, 6, 2, 18, h.d); }
  ball(t, x, 10, 6, 7, sk);
  if (s === "short") { ball(t, x, 6, 7, 5, h); R(t, x - 7, 6, 3, 8, h.b); R(t, x + 5, 6, 3, 8, h.b); }
  else if (s === "bun") { ball(t, x, 6, 7, 4, h); ball(t, x, -1, 4, 3, h); }
  else if (s === "tail") { ball(t, x, 6, 7, 4, h); R(t, x - 10, 8, 3, 12, h.b); R(t, x + 8, 8, 3, 12, h.b); }
  else { ball(t, x, 6, 7, 5, h); }
  R(t, x - 3, 9, 6, 1, h.d);
}
function wigShelf(g, items) {
  put(g, 140, 120, (t) => {
    const wd = ramp("#c98d5e"), cr = ramp("#fff6ea");
    box(t, 0, 0, 140, 6, cr); heart(t, 66, 1, 2, "#ff8fab");
    for (const y of [50, 108]) { box(t, 2, y, 136, 5, wd); R(t, 6, y + 5, 3, 6, wd.d); R(t, 131, y + 5, 3, 6, wd.d); }
  }, { drop: true });
  items.slice(0, 8).forEach((it, i) => {
    const row = i < 4 ? 0 : 1, col = i % 4, x = 18 + col * 34, y = row ? 76 : 18;
    at(g, x - 12, y, () => put(g, 24, 32, (t) => wigHead(t, 12, it, i), { M: 3 }));
  });
}
// gương vòm vàng + ghế cắt hồng + xe đẩy dụng cụ
function station(g) {
  const gd = ramp(C.gold);
  put(g, 118, 150, (t) => {
    for (let y = 0; y < 96; y++) { const hw = y < 24 ? Math.round(Math.sqrt(Math.max(0, 1 - ((24 - y) / 24) ** 2)) * 26) : 26; R(t, 30 - hw, y, hw * 2, 1, gd.b); if (hw > 4) R(t, 34 - hw, y, hw * 2 - 8, 1, y > 4 && y < 92 ? "#dff3fb" : gd.b); }
    for (let i = 0; i < 16; i++) { P(t, 16 + i, 30 + i * 3, "#ffffff"); P(t, 17 + i, 30 + i * 3, "#f2fbff"); }
    box(t, 0, 96, 60, 6, ramp("#fff6ea"));
    const ch = ramp("#ff8fab");
    box(t, 52, 70, 34, 34, ch); box(t, 46, 98, 46, 12, ch); R(t, 54, 72, 30, 2, ch.l);
    R(t, 66, 110, 6, 28, "#9aa3c0"); box(t, 52, 136, 34, 6, ramp("#9aa3c0"));
    const cart = ramp("#c9b6ff"); box(t, 96, 102, 22, 6, cart); box(t, 96, 120, 22, 4, cart); R(t, 98, 108, 2, 36, cart.d); R(t, 114, 108, 2, 36, cart.d);
    for (const [x, c] of [[98, "#bfe8ff"], [104, "#ffd86b"], [110, "#9fdcd2"]]) { box(t, x, 92, 5, 10, ramp(c)); R(t, x + 1, 89, 3, 3, ramp(c).d); }
  }, { floor: [46, 118] });
}
// bảng ghim kẹp + nơ (khung hồng, lưới chấm)
function clipBoard(g, items) {
  put(g, 96, 110, (t) => {
    box(t, 0, 0, 96, 104, ramp("#ffc2d1")); R(t, 5, 5, 86, 94, "#fff1f5");
    for (let y = 10; y < 98; y += 8) for (let x = 10; x < 88; x += 8) P(t, x, y, "#ffd6e2");
    box(t, 8, 104, 8, 6, ramp(C.gold)); box(t, 80, 104, 8, 6, ramp(C.gold));
  }, { floor: [8, 88] });
  items.slice(0, 9).forEach((it, i) => {
    const x = 12 + (i % 3) * 26, y = 12 + Math.floor(i / 3) * 30;
    big(g, x, y, 14, 10, (t) => {
      const r = ramp(colOf(it));
      if (it.slot === "bow") { R(t, 0, 1, 5, 7, r.b); R(t, 9, 1, 5, 7, r.b); R(t, 5, 3, 4, 4, r.d); R(t, 1, 2, 2, 2, r.l); R(t, 4, 7, 2, 3, r.b); R(t, 8, 7, 2, 3, r.b); }
      else { R(t, 0, 3, 14, 4, r.b); R(t, 0, 3, 14, 1, r.l); R(t, 12, 4, 2, 2, r.d); ball(t, 4, 5, 2, 2, ramp(it.colors?.[1] || "#ffd86b"), false); }
    }, 1.5);
  });
}
// cây treo băng đô + dây buộc
function bandStand(g, items) {
  const gd = ramp(C.gold);
  put(g, 86, 136, (t) => { box(t, 40, 6, 6, 122, gd); ball(t, 43, 5, 5, 5, gd); box(t, 20, 128, 46, 6, gd); for (const y of [30, 70]) box(t, 6, y, 74, 3, gd); }, { floor: [20, 66] });
  items.slice(0, 8).forEach((it, i) => {
    const row = i < 4 ? 0 : 1, x = 4 + (i % 4) * 20, y = row ? 72 : 32;
    big(g, x, y, 12, 12, (t) => {
      const r = ramp(colOf(it));
      if (it.slot === "headband") { for (let k = 0; k < 12; k++) { const yy = Math.round(Math.abs(k - 5.5) * 1.3); R(t, k, 8 - yy + 4, 1, 3, k < 3 ? r.l : r.b); } }
      else { E(t, 6, 6, 5, 5, r.b); E(t, 6, 6, 2, 2, "#fff6ea"); R(t, 3, 2, 2, 1, r.l); }
    }, 1.5);
  });
}
// tường móc mũ + hộp mũ
function hatWall(g, items) {
  put(g, 108, 140, (t) => {
    const wd = ramp("#c98d5e");
    box(t, 0, 0, 108, 6, wd);
    for (let i = 0; i < 3; i++) box(t, 14 + i * 32, 6, 4, 6, ramp(C.gold));
    box(t, 4, 104, 40, 30, ramp("#ffd6e2")); R(t, 4, 112, 40, 2, "#ff8fab"); box(t, 50, 112, 34, 22, ramp("#bff0e4")); R(t, 50, 119, 34, 2, "#3aa3b0");
    heart(t, 20, 120, 3, "#fff6ea");
  }, { drop: true });
  items.slice(0, 6).forEach((it, i) => {
    const x = i < 3 ? 2 + i * 32 : 2 + (i - 3) * 32, y = i < 3 ? 14 : 58;
    big(g, x, y, 18, 12, (t) => {
      const r = ramp(colOf(it)), c2 = it.colors?.[1];
      if (/cap|baseball|newsboy/.test(it.id)) { ball(t, 9, 7, 7, 5, r); R(t, 0, 9, 9, 3, r.d); }
      else if (/beret/.test(it.id)) { ball(t, 9, 7, 8, 4, r); R(t, 8, 1, 2, 2, r.d); }
      else { R(t, 0, 9, 18, 3, r.b); R(t, 0, 9, 18, 1, r.l); ball(t, 9, 6, 6, 5, r); if (c2) R(t, 3, 8, 12, 1, c2); }
    }, 1.5);
  });
}
// bồn gội đầu + kệ chai lọ
function basin(g) {
  put(g, 44, 90, (t) => {
    const w = ramp("#fff6ea"), m = ramp("#9fdcd2");
    for (const [x, c] of [[4, "#bfe8ff"], [12, "#ffd6e2"], [20, "#c9b6ff"], [28, "#ffd86b"]]) { box(t, x, 4, 6, 12, ramp(c)); R(t, x + 2, 1, 2, 3, ramp(c).d); }
    box(t, 0, 16, 44, 4, ramp(C.wood));
    E(t, 22, 52, 20, 8, w.b); E(t, 22, 50, 16, 5, "#dff3fb"); R(t, 28, 38, 2, 10, "#9aa3c0"); R(t, 28, 38, 8, 2, "#9aa3c0");
    box(t, 8, 58, 28, 30, m);
  }, { floor: [8, 36] });
}
function salonCounter(g) {
  const pk = ramp("#ffc2d1"), cr = ramp("#fff6ea");
  put(g, 164, 62, (t) => {
    box(t, 0, 0, 164, 8, cr); box(t, 4, 8, 156, 54, pk);
    for (let x = 4; x < 160; x += 12) R(t, x, 8, 6, 48, pk.l);
    box(t, 60, 14, 44, 36, cr);
    // kéo trên ô giữa
    const k = ramp("#9aa3c0"); E(t, 72, 24, 5, 4, k.d); E(t, 72, 24, 2.5, 2, cr.b); E(t, 72, 40, 5, 4, k.d); E(t, 72, 40, 2.5, 2, cr.b);
    for (let i = 0; i < 20; i++) { P(t, 77 + i, 27 + Math.round(i * 0.25), k.b); P(t, 77 + i, 37 - Math.round(i * 0.25), k.b); }
    box(t, 4, 56, 156, 6, ramp("#e88aa4"));
  }, { floor: [0, 164] });
}

// byRack: { wigs, clips, bands, hats }
export function drawSalon(byRack, style = "") {
  const back = document.createElement("canvas"); back.width = SLW; back.height = RH;
  const g = back.getContext("2d");
  shell(g, SLW, "#fff1f5", "#ffe0ea", "#ff8fab", "#ffe7a6");
  at(g, 2, B - 128, () => door(g, 0, "#ff9fb8"));
  hangingPlant(g, 50);
  for (const x of [150, 300, 600, 870]) hangingLamp(g, x);
  signBoard(g, 556, 16, "LUMI CURL", "#ff8fab");
  if (style) styleSign(g, 664, 52, style);
  at(g, 60, 34, () => wigShelf(g, byRack.wigs || []));
  at(g, 212, B - 150, () => station(g));
  at(g, 344, 40, () => clipBoard(g, byRack.clips || []));
  at(g, 454, B - 136, () => bandStand(g, byRack.bands || []));
  at(g, 552, 50, () => hatWall(g, byRack.hats || []));
  at(g, 664, B - 90, () => basin(g));
  const front = document.createElement("canvas"); front.width = SLW; front.height = RH;
  const f = front.getContext("2d");
  at(f, 712, B - 62, () => salonCounter(f));
  at(f, 818, B - 88, () => counterBack(f));
  at(f, 718, B - 92, () => vase(f));
  return { back, front };
}
