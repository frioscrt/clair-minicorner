// Kệ kỷ niệm L.10 (Clair chốt 10/12: "1A 2A 3A"), vẽ theo tờ 74 (tham-khao/canh-2/74-ke-ky-niem.jpg) và luật vẽ chung.
// Nằm ở cuối hành lang phòng trưng bày ảnh, sau bục máy ảnh của Kai (toạ độ khung ảnh, cửa, bục giữ nguyên).
// - Tủ gỗ mật ong 3 khoang × 2 tầng, đèn đồng trên nóc mỗi khoang, bảng đồng "MEMORIES", cột vàng + dây nhung phía trước.
// - Khoang trái + phải tầng trên, khoang trái tầng dưới: 9 cúp đối thủ (cùng dáng, khác màu nơ và hình trên đế).
// - Khoang giữa: bìa LUMI (trên), cúp vô địch Fashion Week (dưới). Khoang phải tầng dưới: chậu hoa vàng, quầy cà phê mini, khung ảnh Port Lumi.
// - Bảng thành tựu treo tường bên phải: mỗi thành tựu đã đạt một huy chương (bậc cao nhất), dưới là số đã đạt / tổng.
// Món chưa có: bóng xám + dấu "?". Luật món nào có (shelfItems) thuần, máy kiểm ở song/kiem-ke-ky-niem.mjs.
import { R, P, E, ramp, box, inset, ball, put } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";

// ---------- toạ độ (trong canvas phòng trưng bày) ----------
export const SX = 884, SW = 300, ST = 46, SB = 166;   // tủ: mép trái, rộng, nóc, chân (sát chân tường)
const PIL = 9, BAY = 88, CORN = 11;                    // cột, lòng khoang, gờ nóc
const UP_FLOOR = 98, LO_FLOOR = 142;                    // mặt tầng trên, tầng dưới
export const bayX = (i) => SX + PIL + i * (BAY + PIL);
export const BOARD = { x: 1204, y: 50, w: 70, h: 52 };
export const SHELF_END = 1300;                          // phòng trưng bày rộng tới đây (GALW)

// 9 đối thủ theo thứ tự trên tờ 74 (id trong song/thi.js; Shika là "celeste")
export const RIVAL_CUPS = [
  { id: "coco", rib: "#ff8fab", emb: "bow" }, { id: "nina", rib: "#ffe066", emb: "sun" }, { id: "vivi", rib: "#3d4f86", emb: "pearl" },
  { id: "jade", rib: "#4fbf6a", emb: "leaf" }, { id: "bella", rib: "#e0485e", emb: "rose" }, { id: "margaret", rib: "#8f5f3c", emb: "brooch" },
  { id: "sienna", rib: "#4fc7c3", emb: "shell" }, { id: "celeste", rib: "#b8bccb", emb: "case" }, { id: "nova", rib: "#b45cff", emb: "star" },
];
const CUP_W = 16, CUP_H = 20;
function cupSpots() {
  const xs = (b) => [bayX(b) + 10, bayX(b) + 36, bayX(b) + 62];
  const a = xs(0), c = xs(2);
  return [
    [a[0], UP_FLOOR], [a[1], UP_FLOOR], [a[2], UP_FLOOR],
    [a[0], LO_FLOOR], [a[1], LO_FLOOR], [a[2], LO_FLOOR],
    [c[0], UP_FLOOR], [c[1], UP_FLOOR], [c[2], UP_FLOOR],
  ];
}

// st = { wins: {id: số trận thắng}, fwTitles, keep: [món kỷ niệm], meds: ["g","s","b",…] (huy chương thành tựu đã đạt), total }
// trả danh sách món: { id, kind, x, y, w, h, have, … }
export function shelfItems(st = {}) {
  const wins = st.wins || {}, keep = st.keep || [], fwT = Math.max(0, Math.floor(+st.fwTitles || 0));
  const out = [];
  const sp = cupSpots();
  RIVAL_CUPS.forEach((r, i) => out.push({ id: "cup:" + r.id, kind: "cup", rival: r.id, rib: r.rib, emb: r.emb, x: sp[i][0], y: sp[i][1] - CUP_H, w: CUP_W, h: CUP_H, have: (wins[r.id] || 0) > 0 }));
  const m = bayX(1);
  out.push({ id: "cover", kind: "cover", x: m + 29, y: UP_FLOOR - 38, w: 30, h: 38, have: fwT > 0 });
  out.push({ id: "fwTrophy", kind: "fw", x: m + 30, y: LO_FLOOR - 38, w: 28, h: 38, have: fwT > 0 || keep.includes("fwTrophy"), titles: fwT });
  const k = bayX(2);
  [["goldPot", 4], ["coffeeBar", 32], ["lumiFrame", 60]].forEach(([id, dx]) => out.push({ id, kind: "keep", x: k + dx, y: LO_FLOOR - 24, w: 24, h: 24, have: keep.includes(id) }));
  out.push({ id: "board", kind: "board", ...BOARD, h: BOARD.h + 16, have: true, meds: (st.meds || []).slice(), total: st.total || 0 });
  return out;
}
// món ở chỗ chạm (toạ độ phòng), null nếu không trúng
export function shelfAt(items, wx, ry) {
  for (const it of items) if (wx >= it.x - 3 && wx <= it.x + it.w + 3 && ry >= it.y - 4 && ry <= it.y + it.h + 4) return it;
  return null;
}
export const shelfGo = (it) => Math.round(it.x + it.w / 2);
// khoá để biết khi nào vẽ lại
export const shelfKey = (items) => items.map((it) => it.kind === "board" ? it.meds.join("") + "/" + it.total : it.have ? 1 : 0).join("");

// ---------- vẽ từng món (mỗi hàm vẽ trong khung w×h, toạ độ từ 0) ----------
const GOLD = "#ffd86b", PLUM = "#5a3a4a";
function bits(g, rows, x, y, c) { rows.forEach((row, j) => [...row].forEach((b, i) => { if (b === "1") P(g, x + i, y + j, c); })); }
const EMB = {
  bow:    [["11011", "01110", "11011"], "#ff8fab"],
  sun:    [["10101", "01110", "10101"], "#ffe066"],
  pearl:  [["01110", "11111", "01110"], "#fbf6ff"],
  leaf:   [["00111", "01110", "11100"], "#6cd07a"],
  rose:   [["01110", "11111", "01110"], "#ff5a6e"],
  brooch: [["01110", "11011", "01110"], "#ffd86b"],
  shell:  [["01110", "11111", "10101"], "#ffd9c4"],
  case:   [["01110", "11111", "11111"], "#e0b07a"],
  star:   [["00100", "11111", "01010"], "#ffe066"],
};
// cúp nhỏ đối thủ 16×20: chén vàng hai quai, nơ màu riêng, chân ngắn, đế gỗ sẫm có hình nhỏ
function drawCup(t, rib, emb) {
  const g = ramp(GOLD), rb = ramp(rib), wd = ramp("#7a4a32");
  // quai: vòng tròn hai bên chén
  for (const cx of [2, 14]) { E(t, cx, 5, 2.5, 3, g.d); E(t, cx, 5, 1, 1.5, "#000"); }
  t.save(); t.globalCompositeOperation = "destination-out"; for (const cx of [2, 14]) E(t, cx, 5, 1, 1.5, "#000"); t.restore();
  // chén: từng hàng, trái sáng phải tối
  const half = [5.5, 5.5, 5.5, 5.5, 5, 4.5, 4, 3, 2];
  half.forEach((hw, j) => {
    const y = 1 + j, x0 = Math.round(8 - hw), x1 = Math.round(8 + hw);
    R(t, x0, y, x1 - x0, 1, g.b); R(t, x0, y, 2, 1, g.l); R(t, x1 - 2, y, 2, 1, g.d);
  });
  R(t, 3, 1, 10, 1, g.l); R(t, 4, 2, 8, 1, g.dd);              // miệng chén
  P(t, 4, 4, g.h); P(t, 4, 5, g.h); P(t, 5, 4, "#fffbe0");      // lóa
  // nơ
  E(t, 5, 9.5, 2.5, 2, rb.b); E(t, 11, 9.5, 2.5, 2, rb.b); P(t, 4, 9, rb.l); P(t, 10, 9, rb.l);
  R(t, 7, 8, 2, 3, rb.d); R(t, 6, 11, 1, 2, rb.d); R(t, 9, 11, 1, 2, rb.d);
  // chân
  R(t, 7, 11, 2, 2, g.d); R(t, 5, 13, 6, 1, g.b); P(t, 5, 13, g.l);
  // đế
  box(t, 2, 14, 12, 6, wd);
  const [rows, c] = EMB[emb] || EMB.star; bits(t, rows, 6, 15, c);
}
// cúp vô địch Fashion Week 28×38: ma-nơ-canh vàng trên chén, nơ hồng, đế đá hoa có bảng "FW"
function drawFw(t) {
  const g = ramp(GOLD), p = ramp("#ff8fab"), mb = ramp("#efe6f4");
  // ma-nơ-canh
  ball(t, 14, 2, 2, 2, g);
  R(t, 13, 4, 2, 1, g.d);
  for (const [y, hw] of [[5, 5], [6, 5], [7, 4.5], [8, 3.5], [9, 3], [10, 3.5], [11, 4], [12, 4.5]]) {
    const x0 = Math.round(14 - hw), x1 = Math.round(14 + hw);
    R(t, x0, y, x1 - x0, 1, g.b); R(t, x0, y, 2, 1, g.l); P(t, x1 - 1, y, g.d);
  }
  P(t, 10, 6, g.h); P(t, 11, 7, "#fffbe0");
  R(t, 13, 13, 2, 3, g.d);
  // chén
  for (const hx of [3, 24]) { E(t, hx + 0.5, 20, 3, 3.5, g.d); t.clearRect(hx, 19, 1, 2); }
  const half = [9, 9, 9, 8.5, 8, 7.5, 7, 6, 5, 4, 3];
  half.forEach((hw, j) => {
    const y = 16 + j, x0 = Math.round(14 - hw), x1 = Math.round(14 + hw);
    R(t, x0, y, x1 - x0, 1, g.b); R(t, x0, y, 3, 1, g.l); R(t, x1 - 3, y, 3, 1, g.d);
  });
  R(t, 5, 16, 18, 1, g.l); R(t, 6, 17, 16, 1, g.dd);
  P(t, 7, 19, g.h); P(t, 7, 20, g.h); P(t, 8, 19, "#fffbe0");
  // nơ hồng
  E(t, 9.5, 25, 3.5, 2.5, p.b); E(t, 18.5, 25, 3.5, 2.5, p.b); P(t, 8, 24, p.l); P(t, 17, 24, p.l);
  R(t, 12, 23, 4, 4, p.d); R(t, 13, 24, 2, 2, p.b);
  R(t, 10, 27, 2, 3, p.d); R(t, 16, 27, 2, 3, p.d);
  // chân
  R(t, 12, 27, 4, 3, g.d); R(t, 9, 30, 10, 1, g.b);
  // đế đá hoa + bảng FW
  box(t, 4, 31, 20, 7, mb);
  box(t, 8, 31, 12, 7, g); pixText(t, "FW", 10, 32, "#9a6a22", 1);
}
// bìa LUMI trên giá vẽ 30×38
function drawCover(t) {
  const gd = ramp(GOLD), ez = ramp("#a8704a");
  // giá vẽ (chân sau khung)
  for (let y = 26; y < 38; y++) { P(t, 4 - Math.floor((y - 26) / 4), y, ez.b); P(t, 25 + Math.floor((y - 26) / 4), y, ez.d); }
  R(t, 14, 30, 2, 8, ez.d);
  box(t, 1, 0, 28, 31, gd);
  R(t, 3, 2, 24, 27, "#ffd1dc"); R(t, 3, 2, 24, 1, "#ffe3ea");
  pixText(t, "LUMI", 3 + Math.round((24 - pixWidth("LUMI", 1)) / 2), 4, "#ff5c8a", 1);
  // cô gái tóc nâu dài (không vẽ mặt)
  const hr = ramp("#8f5a3c");
  E(t, 12, 19, 5.5, 8.5, hr.b); R(t, 7, 21, 2, 6, hr.d);
  R(t, 9, 22, 7, 7, "#c9b6ff"); R(t, 10, 21, 5, 1, "#c9b6ff"); R(t, 9, 22, 1, 7, "#b3a0ea"); P(t, 11, 23, "#ded2ff");
  E(t, 12, 15.5, 3, 3.5, "#ffd9c4"); P(t, 10, 15, "#ffe9dc");
  R(t, 9, 11, 6, 2, hr.b); P(t, 10, 11, hr.l); P(t, 11, 11, hr.l);
  for (const [y, w] of [[21, 6], [23, 6], [25, 4]]) R(t, 19, y, w, 1, "#a89cb0");
  box(t, 0, 29, 30, 3, ez);
}
// chậu hoa vàng 24×24
function drawPot(t) {
  const g = ramp(GOLD), lf = ramp("#6cc46a");
  ball(t, 6, 13, 3, 2, lf); ball(t, 18, 13, 3, 2, lf); ball(t, 12, 11, 2, 3, lf);
  for (const [x, y, c, mid] of [[6, 8, "#ff9fc0", "#fff0a0"], [18, 8, "#c9b6ff", "#fff0a0"], [12, 5, "#ffe066", "#ff9f4a"]]) {
    const r = ramp(c); ball(t, x, y, 3.5, 3.5, r, false); P(t, x - 2, y - 2, r.h); R(t, x - 1, y - 1, 2, 2, mid);
  }
  box(t, 3, 14, 18, 3, g);
  for (let y = 17, k = 0; y < 24; y++, k++) { const x0 = 5 + Math.floor(k / 3), x1 = 19 - Math.floor(k / 3); R(t, x0, y, x1 - x0, 1, g.b); R(t, x0, y, 2, 1, g.l); R(t, x1 - 2, y, 2, 1, g.d); }
  P(t, 7, 18, "#fffbe0"); P(t, 7, 19, g.h);
}
// quầy cà phê mini 24×24
function drawBar(t) {
  const cr = ramp("#fff3e0"), pk = ramp("#ff8fab");
  box(t, 4, 0, 16, 7, cr); pixText(t, "CAFE", 4 + Math.round((16 - pixWidth("CAFE", 1)) / 2), 1, "#ff5c8a", 1);
  R(t, 1, 7, 22, 4, "#fffaf4");
  for (let x = 1; x < 23; x += 4) R(t, x, 7, 2, 4, pk.b);
  for (let x = 1; x < 23; x += 2) P(t, x, 11, x % 4 === 1 ? pk.d : "#f0e0d8");
  R(t, 2, 11, 1, 5, pk.l); R(t, 21, 11, 1, 5, pk.l);
  box(t, 4, 12, 6, 5, pk); P(t, 6, 16, PLUM); P(t, 7, 16, PLUM);
  box(t, 12, 14, 3, 3, cr); box(t, 16, 14, 3, 3, cr); P(t, 13, 13, "#e8d8d0");
  box(t, 1, 17, 22, 7, cr);
  for (const x of [3, 10, 17]) inset(t, x, 19, 5, 3, ramp("#ffe6ec"));
}
// khung ảnh Port Lumi 24×24
function drawFrameLumi(t) {
  const fr = ramp("#8fc8ff"), an = ramp(GOLD);
  R(t, 5, 20, 3, 4, "#6a7aa0"); R(t, 16, 20, 3, 4, "#6a7aa0");
  box(t, 1, 1, 22, 20, fr);
  R(t, 3, 3, 18, 16, "#cfeeff"); R(t, 3, 12, 18, 7, "#4fb7c3"); for (const x of [5, 10, 15]) P(t, x, 16, "#e6fbff");
  for (const [x, w, h, c, rf] of [[4, 3, 3, "#ffc2d1", "#e07a8f"], [7, 3, 4, "#ffe08a", "#e0a050"], [10, 3, 3, "#ffd9c4", "#c77d6a"]]) { R(t, x, 12 - h, w, h, c); R(t, x, 11 - h, w, 1, rf); }
  R(t, 16, 6, 2, 6, "#fffaf4"); R(t, 16, 8, 2, 1, "#e0485e"); R(t, 16, 10, 2, 1, "#e0485e"); R(t, 15, 5, 4, 1, "#e0485e"); P(t, 16, 4, "#ffe066"); P(t, 17, 4, "#ffe066");
  bits(t, ["00100", "01110", "00100", "00100", "10101", "01110"], 17, 14, an.d);
  bits(t, ["00100", "00000", "00100", "00100", "00000", "00000"], 17, 14, an.l);
}
// bảng thành tựu 70×52 + bảng số dưới (tổng cao 68)
const MED_COL = { b: "#e0a06a", s: "#dfe3ee", g: GOLD };
function drawBoard(t, meds, total) {
  const W = BOARD.w, H = BOARD.h, gd = ramp(GOLD), vel = ramp("#a83a5a");
  box(t, 0, 4, W, H - 4, gd);
  R(t, 4, 8, W - 8, H - 12, vel.b); R(t, 4, 8, W - 8, 1, vel.dd); R(t, 4, 8, 1, H - 12, vel.d);
  for (const [x, y] of [[2, 6], [W - 3, 6], [2, H - 3], [W - 3, H - 3]]) P(t, x, y, gd.h);
  const ttl = "ACHIEVEMENTS", tw = pixWidth(ttl, 1);
  box(t, Math.round((W - tw) / 2) - 3, 0, tw + 6, 9, gd); pixText(t, ttl, Math.round((W - tw) / 2), 2, "#7a2e3a", 1);
  const order = { g: 0, s: 1, b: 2 }, ms = meds.slice().sort((a, b) => order[a] - order[b]);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
    const k = r * 6 + c, cx = 10 + c * 10, cy = 18 + r * 11, m = ms[k];
    if (m) {
      R(t, cx - 2, cy - 5, 2, 3, k % 2 ? "#5a8ae0" : "#e0485e"); R(t, cx, cy - 5, 2, 3, k % 2 ? "#e0485e" : "#5a8ae0");
      ball(t, cx, cy, 3, 3, ramp(MED_COL[m]));
    } else E(t, cx, cy, 3, 3, vel.dd);
  }
  // bảng số đã đạt / tổng
  const a = String(meds.length), b = String(total), aw = pixWidth(a, 1), sw = aw + pixWidth(b, 1) + 6, x0 = Math.round((W - sw) / 2);
  box(t, x0 - 4, H + 4, sw + 8, 11, gd);
  pixText(t, a, x0, H + 7, "#7a2e3a", 1);
  for (let k = 0; k < 5; k++) P(t, x0 + aw + 3 - (k >> 1), H + 7 + k, "#7a2e3a");   // dấu "/" vẽ tay (chữ pixel không có)
  pixText(t, b, x0 + aw + 6, H + 7, "#7a2e3a", 1);
}

// vẽ một món thành canvas riêng (có viền, lề 1 điểm), dùng cho kệ và cho tấm xem kỹ
export function itemSprite(it) {
  const c = document.createElement("canvas"); c.width = it.w + 2; c.height = it.h + 2;
  const g = c.getContext("2d"); g.translate(1, 1);
  const fn = it.kind === "cup" ? (t) => drawCup(t, it.rib, it.emb) : it.kind === "fw" ? drawFw : it.kind === "cover" ? drawCover
    : it.kind === "board" ? (t) => drawBoard(t, it.meds, it.total) : it.id === "goldPot" ? drawPot : it.id === "coffeeBar" ? drawBar : drawFrameLumi;
  put(g, it.w, it.h, fn, { M: 1 });
  return it.have ? c : ghost(c);
}
// món chưa có: bóng xám giữ khối sáng tối + dấu "?"
const Q = ["01110", "10001", "00010", "00100", "00100", "00000", "00100"];
function ghost(c) {
  const g = c.getContext("2d"), im = g.getImageData(0, 0, c.width, c.height), d = im.data;
  const G = [[0x8e, 0x86, 0xa0], [0xaa, 0xa2, 0xbb], [0xc4, 0xbd, 0xd2], [0xdd, 0xd8, 0xe6]];
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const l = (d[i] * 0.3 + d[i + 1] * 0.55 + d[i + 2] * 0.15) / 255, k = l > 0.82 ? 3 : l > 0.62 ? 2 : l > 0.42 ? 1 : 0;
    d[i] = G[k][0]; d[i + 1] = G[k][1]; d[i + 2] = G[k][2]; d[i + 3] = 230;
  }
  g.putImageData(im, 0, 0);
  const qx = Math.round(c.width / 2 - 2.5), qy = Math.round(c.height / 2 - 4);
  bits(g, Q, qx + 1, qy + 1, "#7d7290"); bits(g, Q, qx, qy, "#fffaf4");
  return c;
}

// ---------- tủ + cả khu kệ, vẽ vào canvas phòng trưng bày ----------
function at(g, x, y, w, h, fn, o) { g.save(); g.translate(x, y); put(g, w, h, fn, o); g.restore(); }
export function drawShelf(g, items) {
  const wd = ramp("#e0a05a"), back = ramp("#f7d9b5");
  // tủ
  at(g, SX - 4, ST, SW + 8, SB - ST, (t) => {
    const ox = 4;
    // lòng khoang
    for (let i = 0; i < 3; i++) {
      const x = ox + PIL + i * (BAY + PIL);
      for (const [y0, y1] of [[CORN, UP_FLOOR - ST], [UP_FLOOR - ST + 4, LO_FLOOR - ST]]) {
        R(t, x, y0, BAY, y1 - y0, back.b); R(t, x, y0, BAY, 3, back.dd); R(t, x, y0 + 3, 3, y1 - y0 - 3, back.d);
        R(t, x + BAY / 2 - 14, y0 + 3, 28, y1 - y0 - 3, back.l);   // vệt sáng đèn rọi trên vách sau
        for (let xx = x + 11; xx < x + BAY; xx += 11) R(t, xx, y0 + 3, 1, y1 - y0 - 3, back.d);
      }
      box(t, x, UP_FLOOR - ST, BAY, 4, wd);                         // ván tầng
      box(t, x, LO_FLOOR - ST, BAY, 4, wd, { hi: false });
    }
    // cột
    for (let i = 0; i < 4; i++) { const x = ox + i * (BAY + PIL); box(t, x, CORN - 1, PIL, SB - ST - CORN - 20, wd); R(t, x + 3, CORN + 2, 1, SB - ST - CORN - 26, wd.d); }
    // gờ nóc
    box(t, 0, 2, SW + 8, CORN - 2, wd); R(t, 0, 0, SW + 8, 2, wd.l); R(t, 2, CORN - 2, SW + 4, 1, wd.dd);
    // bệ dưới có ô
    box(t, ox, LO_FLOOR - ST + 4, SW, SB - LO_FLOOR - 4, wd);
    for (let i = 0; i < 3; i++) inset(t, ox + PIL + i * (BAY + PIL) + 4, LO_FLOOR - ST + 8, BAY - 8, 10, wd);
    box(t, 0, SB - ST - 4, SW + 8, 4, ramp("#c98d5e"));
  }, { floor: [0, SW + 8] });
  // đèn đồng trên nóc mỗi khoang
  for (let i = 0; i < 3; i++) {
    const cx = bayX(i) + BAY / 2;
    at(g, cx - 7, ST - 12, 14, 12, (t) => { const s = ramp("#c9b6ef"), b = ramp(GOLD); R(t, 6, 8, 2, 4, b.d); box(t, 3, 10, 8, 2, b); E(t, 7, 5, 6, 4, s.b); R(t, 2, 6, 10, 2, s.d); P(t, 4, 3, s.h); R(t, 3, 8, 8, 1, "#fff4d0"); });
  }
  // bảng đồng MEMORIES trên gờ nóc
  const ttl = "MEMORIES", tw = pixWidth(ttl, 1), px = SX + SW / 2 - (tw + 8) / 2;
  at(g, Math.round(px), ST + 1, tw + 8, 9, (t) => { box(t, 0, 0, tw + 8, 9, ramp(GOLD)); P(t, 1, 4, "#c9952e"); P(t, tw + 6, 4, "#c9952e"); pixText(t, ttl, 4, 2, "#7a5a20", 1); });
  // đồ trên kệ, bảng thành tựu
  for (const it of items) {
    const s = itemSprite(it);
    if (it.kind === "board") { g.save(); g.fillStyle = "rgba(150,90,80,.28)"; g.fillRect(it.x + 1, it.y + 5, BOARD.w, BOARD.h - 4); g.restore(); }
    g.drawImage(s, it.x - 1, it.y - 1);
  }
  // cột vàng + dây nhung trước tủ
  const posts = [SX - 8, SX + 101, SX + 198, SX + SW + 4];
  g.strokeStyle = ramp("#b0284a").b; g.lineWidth = 3;
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(posts[i] + 2, 146); g.quadraticCurveTo((posts[i] + posts[i + 1]) / 2 + 2, 160, posts[i + 1] + 2, 146); g.stroke(); }
  g.strokeStyle = ramp("#b0284a").l; g.lineWidth = 1;
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(posts[i] + 2, 145); g.quadraticCurveTo((posts[i] + posts[i + 1]) / 2 + 2, 159, posts[i + 1] + 2, 145); g.stroke(); }
  for (const x of posts) at(g, x - 3, 138, 10, 30, (t) => { const y = ramp("#f0c24a"); box(t, 3, 6, 4, 20, y, { hi: false }); R(t, 3, 6, 1, 20, y.l); ball(t, 5, 4, 4, 4, y); box(t, 0, 25, 10, 5, y); }, { floor: [0, 9] });
}
// đèn rọi trên kệ sáng lên (chồng "lighter" như đèn khung ảnh); k: độ mạnh 0..1
export function drawShelfLight(g, cam, vw, k) {
  for (let i = 0; i < 3; i++) {
    const cx = bayX(i) + BAY / 2 - cam; if (cx < -80 || cx > vw + 80) continue;
    const gr = g.createRadialGradient(cx, ST + 4, 2, cx, ST + 50, 60);
    gr.addColorStop(0, `rgba(255,226,170,${0.38 * k})`); gr.addColorStop(1, "rgba(255,226,170,0)");
    g.fillStyle = gr; g.fillRect(cx - 60, ST, 120, LO_FLOOR - ST);
  }
}
