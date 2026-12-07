// Cảnh mở đầu Chapter 1 "Hello, Port Lumi" (07/12/2026): xe tải nhỏ chở Lina và thùng đồ chạy dọc đường ven biển tới Port Lumi.
// Theo bản Chapter 1 đã chốt (thư mục dự án fashionista/chapter-1/nhap-chapter-1.md, mục "Cảnh mở đầu"):
// chiều muộn → hoàng hôn, xe chạy trái sang phải, biển lấp lánh, mây trôi, hải âu bay ngang, Lina thò tay ra cửa sổ giữ mũ,
// qua ngọn hải đăng, qua biển "PORT LUMI 2 KM", cuối cảnh phố hiện ra (nhà số 12, Lumi Boutique, Lumis Café như tờ 2),
// đèn phố bật lên, xe dừng trước nhà Lina, mờ dần. Lời kể và tấm bảng chương là chữ HTML (index.html), file này chỉ vẽ.
// Vẽ theo thiet-ke/luat-ve-chung.md: viền theo màu vật (put), đèn trên trái, trời tô từng dải, không toả mờ, không chuyển màu mượt.
// Cao cố định CH = 200 điểm ảnh, rộng W theo tỉ lệ màn hình (300–460) để lấp đầy cả iPad lẫn điện thoại nằm ngang.
import { R, P, E, ramp, box, put, ball, shade } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";

export const CH = 200;
// mốc thời gian (giây)
export const LINES_AT = [1.2, 5.8, 10.4, 15.0], LINE_LEN = 4.2;   // 4 dòng kể
export const T_STOP = 22, T_FADE = 22.6, T_TITLE = 24;             // xe dừng · bắt đầu mờ · hiện tấm bảng
const V = 36, T1 = 16, DEC = T_STOP - T1;                         // chạy đều 36 điểm/giây, từ giây 16 phanh dần
export const camAt = (t) => { if (t < T1) return V * t; const d = Math.min(DEC, t - T1); return V * T1 + V * (d - d * d / (2 * DEC)); };
const CAM_END = camAt(T_STOP);

const HZ = 96;          // đường chân trời
const ROAD = 152;       // mép trên mặt đường (xe chạy trên đây)
const KERB = 146;       // chân nhà / chân lan can

// ---------- màu theo giờ: k = 0 chiều muộn → 0.5 hoàng hôn → 1 chạng vạng; đổi theo bậc 0.1, không mượt ----------
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => "#" + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * k).toString(16).padStart(2, "0")).join("");
const key3 = (a, b, c, k) => k < 0.5 ? mix(a, b, k * 2) : mix(b, c, (k - 0.5) * 2);
// 07/12 vẽ lại theo tranh mẫu (tham-khao/canh-2/ch1-mo-dau.png): trời tím oải hương → hồng → đào ngay từ đầu, biển giữ màu xanh tới hoàng hôn
const SKY = [
  ["#aaa9f4", "#a39ce8", "#4a4290"], ["#c4b2f0", "#c0a6e8", "#5e4a9e"], ["#dfbaee", "#dcaee6", "#7e58aa"],
  ["#f7c0de", "#f6b4d4", "#a866ac"], ["#fec8c2", "#febeb4", "#d87aa2"], ["#fdd4b0", "#fcc6a0", "#f2968e"],
];
const SEA = [["#92b6e6", "#8aa8dc", "#6a5aa8"], ["#7eaee2", "#7a9fd6", "#58509c"], ["#72a6d8", "#6c94c8", "#4a4890"]];
const stageOf = (t) => Math.min(10, Math.max(0, Math.floor(t / T_STOP * 10 + 0.0001))) / 10;

// ---------- hình dựng sẵn (có viền), lưu lại theo khoá ----------
const SPR = new Map();
function sprite(id, w, h, fn) {
  if (SPR.has(id)) return SPR.get(id);
  const M = 6, c = document.createElement("canvas"); c.width = w + 2 * M; c.height = h + 2 * M;
  const g = c.getContext("2d"); g.translate(M, M); put(g, w, h, fn, { M }); const s = { c, M }; SPR.set(id, s); return s;
}
const blit = (g, s, x, y) => g.drawImage(s.c, Math.round(x) - s.M, Math.round(y) - s.M);
function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const hash = (n) => { let x = (n * 374761393) ^ 0x5bf03635; x = Math.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };

// ---------- trời, mặt trời, mây ----------
function sky(g, W, k) {
  const bh = HZ / SKY.length;
  SKY.forEach((c, i) => R(g, 0, Math.round(i * bh), W, Math.ceil(bh) + 1, key3(c[0], c[1], c[2], k)));
  // mép dải: một hàng chấm so le cho mềm mà vẫn là điểm ảnh
  for (let i = 1; i < SKY.length; i++) {
    const y = Math.round(i * bh), up = key3(SKY[i][0], SKY[i][1], SKY[i][2], k);
    for (let x = (i % 2); x < W; x += 2) P(g, x, y - 1, up);
    for (let x = (i % 2) + 1; x < W; x += 4) P(g, x, y - 2, up);
  }
  // sao lấm tấm khi chạng vạng
  if (k >= 0.8) { const r = rnd(9); for (let i = 0; i < 18; i++) P(g, Math.floor(r() * W), Math.floor(r() * 34), i % 3 ? "#fff1f8" : "#ffe7a6"); }
}
function sun(g, W, t) {
  // mặt trời vàng cao bên phải như tranh mẫu, nửa sau cảnh mới lặn dần xuống chân trời
  const p = Math.min(1, t / T_STOP), cx = Math.round(W * 0.8), cy = Math.round(24 + 64 * p ** 4), r = 11;
  const col = mix("#fff0a0", "#ffa06e", p * p), rr = ramp(col);
  g.save(); g.beginPath(); g.rect(0, 0, W, HZ); g.clip();
  E(g, cx, cy, r + 3, r + 3, mix("#ffd27a", "#ff9a6a", p * p));   // vành vàng đậm quanh mặt trời (một vòng điểm, không toả mờ)
  E(g, cx, cy, r + 1, r + 1, mix(col, "#ffe08a", 0.5));
  E(g, cx, cy, r, r, rr.b); E(g, cx - 2, cy - 2, r - 4, r - 4, rr.l); R(g, cx - 6, cy - 6, 3, 2, rr.h);
  g.restore();
  return { cx, cy, col };
}
function cloudSpr(n, k) {
  const base = key3("#ffe2ee", "#ffd2e2", "#c9a2d8", k);
  return sprite("cloud" + n + base, 48, 18, (t) => {
    const r = ramp(base), r2 = rnd(n * 7 + 3);
    const puffs = [[12, 11, 9, 6], [24, 8, 11, 8], [36, 11, 9, 6], [18 + r2() * 8, 6, 7, 5]];
    for (const [x, y, rx, ry] of puffs) E(t, x, y + 1, rx, ry, r.d);
    for (const [x, y, rx, ry] of puffs) E(t, x, y, rx, ry, r.b);
    for (const [x, y, rx, ry] of puffs) E(t, x - 2, y - 2, rx * 0.6, ry * 0.5, r.l);
    R(t, 4, 15, 40, 2, r.d);
  });
}
function clouds(g, W, t, k) {
  const list = [[30, 18, 0], [180, 34, 1], [330, 12, 2], [520, 26, 3], [700, 40, 4]];
  for (const [x0, y, n] of list) {
    const span = W + 140, x = ((x0 - camAt(t) * 0.08 - t * 3) % span + span) % span - 70;
    blit(g, cloudSpr(n % 3, k), x, y);
  }
}

// ---------- biển: đảo xa, mặt nước lấp lánh, vệt nắng, thuyền buồm ----------
function sea(g, W, t, k, s) {
  const cam = camAt(t);
  // dãy núi xa tím nhạt nối dài theo chân trời (cuộn rất chậm), hai lớp như tranh mẫu
  const far = key3("#b8aed8", "#b4a2d0", "#6e5ea6", k), farL = key3("#c6c0e2", "#c2b2da", "#7c6cb0", k);
  const ridge = (sp, amp, base, c, sd) => {
    const off = cam * sp;
    for (let x = 0; x < W; x++) {
      const wx = x + off, h = Math.round(base + amp * (0.55 * Math.sin(wx / 37 + sd) + 0.3 * Math.sin(wx / 15 + sd * 2) + 0.15 * Math.sin(wx / 7)));
      if (h > 0) R(g, x, HZ - h, 1, h, c);
    }
  };
  ridge(0.04, 5, 3, farL, 1.3); ridge(0.07, 4, 1, far, 4.1);
  const bands = SEA.map((c) => key3(c[0], c[1], c[2], k));
  R(g, 0, HZ, W, 14, bands[0]); R(g, 0, HZ + 14, W, 18, bands[1]); R(g, 0, HZ + 32, W, KERB - HZ - 32, bands[2]);
  R(g, 0, HZ, W, 1, mix(bands[0], "#ffffff", 0.35));
  // gợn sóng + lấp lánh: điểm cố định theo vị trí trên biển, nháy theo thời gian
  const off = cam * 0.3;
  for (let i = 0; i < 70; i++) {
    const wx = i * 37, y = HZ + 4 + Math.floor(hash(i) * (KERB - HZ - 10));
    const x = Math.round(((wx - off) % (W + 40) + W + 40) % (W + 40)) - 20;
    const on = Math.floor(t * 2 + hash(i + 99) * 4) % 3;
    const len = 3 + (i % 4);
    R(g, x, y, len, 1, mix(bands[Math.min(2, Math.floor((y - HZ) / 18))], "#ffffff", 0.3));
    if (on === 0) { P(g, x + 1, y - 1, "#ffffff"); R(g, x, y, 3, 1, "#ffffff"); }
  }
  // vệt nắng dưới mặt trời
  const gold = mix("#fff3b8", "#ffc078", k);
  for (let j = 0; j < 12; j++) {
    const y = HZ + 2 + j * 4; if (y > KERB - 4) break;
    const w = Math.max(2, 16 - j - (Math.floor(t * 3 + j) % 2) * 3), x = s.cx - (w >> 1) + ((j + Math.floor(t * 2)) % 3 - 1);
    R(g, x, y, w, 1, gold); if (j < 5) R(g, x + 2, y + 1, Math.max(1, w - 4), 1, mix(gold, bands[0], 0.5));
  }
  // thuyền buồm nhỏ (như bản đồ), trôi chậm
  const bx = Math.round(W * 0.44 + (432 - cam) * 0.16 + (t - 12) * 2), by = HZ + 12;
  if (bx > -30 && bx < W + 20) blit(g, sprite("boat", 24, 22, boat), bx, by - 18 + (Math.floor(t * 1.5) % 2));
}
function boat(t) {   // thuyền buồm trắng hai cánh, sọc hồng, thân gỗ nâu (như tranh mẫu)
  const wood = ramp("#c98d5e"), sail = ramp("#fff6ea"), pink = ramp("#ff9fb8");
  R(t, 11, 0, 1, 17, "#8f5f3c");
  for (let i = 0; i < 15; i++) R(t, 12, i + 1, Math.round(i * 0.62) + 1, 1, i > 9 && i < 12 ? pink.b : sail.b);
  for (let i = 0; i < 13; i++) R(t, 10 - Math.round(i * 0.6), i + 3, Math.round(i * 0.6) + 1, 1, i > 8 && i < 11 ? pink.d : sail.d);
  R(t, 1, 17, 22, 2, wood.l); R(t, 2, 18, 20, 2, wood.b); R(t, 4, 20, 16, 2, wood.d); R(t, 3, 18, 18, 1, "#fff6ea");
}

// ---------- hải đăng trên mỏm đá (cuộn vừa) ----------
function lighthouse(t) {
  const stone = ramp("#c9a27a"), wall = ramp("#fff6ea"), red = ramp("#e0708f"), roof = ramp("#b8506e"), grass = ramp("#8fcf6a");
  E(t, 22, 52, 22, 9, stone.d); E(t, 21, 50, 21, 8, stone.b); E(t, 16, 47, 12, 4, stone.l);
  E(t, 22, 44, 14, 3, grass.b); R(t, 12, 43, 6, 1, grass.l);
  for (let j = 0; j < 30; j++) {
    const w = 10 - Math.floor(j / 10), x = 22 - (w >> 1), y = 14 + j;
    const band = Math.floor(j / 6) % 2 === 0 ? red : wall;
    R(t, x, y, w, 1, band.b); P(t, x, y, band.l); P(t, x + w - 1, y, band.d);
  }
  R(t, 18, 10, 9, 4, "#fff1a8"); R(t, 18, 10, 1, 4, "#e8d27a"); R(t, 26, 10, 1, 4, "#e8d27a"); R(t, 22, 10, 1, 4, "#e8d27a");
  R(t, 16, 8, 13, 2, roof.b); R(t, 18, 6, 9, 2, roof.b); R(t, 20, 4, 5, 2, roof.l); P(t, 22, 3, roof.d);
  R(t, 16, 14, 13, 1, roof.d);
  R(t, 20, 32, 4, 6, "#7c6fa8"); R(t, 20, 32, 4, 1, "#9a8fc8");
  // nhà nhỏ cạnh hải đăng
  box(t, 30, 34, 12, 9, ramp("#fff6ea")); R(t, 29, 31, 14, 3, red.b); R(t, 30, 30, 12, 1, red.l); R(t, 34, 37, 4, 4, "#8fc8e8");
}
function drawLighthouse(g, W, t, k) {
  const x = Math.round(LH_AT(W) - camAt(t) * 0.7);
  if (x < -60 || x > W + 10) return;
  const y = HZ + 2;
  blit(g, sprite("lh", 44, 58, lighthouse), x, y - 30);
  if (k >= 0.5) {   // đèn hải đăng bật: tia sáng điểm ảnh quét qua lại
    const cx = x + 22, cy = y - 18, dir = Math.floor(t * 1.6) % 2 ? 1 : -1;
    R(g, cx - 4, cy - 2, 9, 4, "#fffbd8");
    for (let i = 0; i < 26; i += 2) R(g, cx + dir * (6 + i), cy - 1 - Math.floor(i / 8), 2, 1 + Math.floor(i / 8) * 2, i % 4 ? "#fff3b8" : "#ffe7a6");
  }
}

// ---------- vách đá, lan can, biển chỉ đường ----------
function rocks(t) {
  const st = ramp("#d8b48a"), gr = ramp("#8fcf6a");
  const r = rnd(4);
  for (let x = 0; x < 120; x += 10 + Math.floor(r() * 6)) { const w = 9 + Math.floor(r() * 8); E(t, x + w / 2, 10, w / 2 + 1, 5, st.d); E(t, x + w / 2 - 1, 9, w / 2, 4.5, st.b); R(t, x + 2, 6, 3, 1, st.l); }
  R(t, 0, 0, 120, 5, gr.b); R(t, 0, 0, 120, 1, gr.l);
  for (let x = 2; x < 120; x += 7) R(t, x, 5, 2, 1 + (x % 3), gr.d);
}
function rail(g, W, cam, upto) {
  const wood = ramp("#fff6ea");
  for (let wx = Math.floor(cam / 28) * 28; wx < cam + W + 28; wx += 28) {
    if (wx >= upto) break;
    const x = Math.round(wx - cam);
    R(g, x, KERB - 9, 3, 10, wood.b); R(g, x, KERB - 9, 1, 10, wood.l); R(g, x + 2, KERB - 9, 1, 10, wood.d); R(g, x - 1, KERB - 10, 5, 1, wood.o);
    const end = Math.min(28, upto - wx);
    R(g, x + 3, KERB - 7, end - 3, 2, wood.b); R(g, x + 3, KERB - 7, end - 3, 1, wood.l); R(g, x + 3, KERB - 5, end - 3, 1, wood.o);
    R(g, x + 3, KERB - 2, end - 3, 1, wood.d);
  }
}
function signPost(t) {   // bảng trắng viền gỗ, chữ nâu đậm, mũi tên hồng hai ngạnh (như tranh mẫu)
  const wood = ramp("#c98d5e"), board = ramp("#fff6ea"), frame = ramp("#b07a50");
  R(t, 26, 22, 5, 30, wood.b); R(t, 26, 22, 1, 30, wood.l); R(t, 30, 22, 1, 30, wood.d);
  box(t, 0, 0, 56, 24, frame); R(t, 2, 2, 52, 20, board.b); R(t, 2, 2, 52, 1, board.l); R(t, 2, 21, 52, 1, board.d);
  R(t, 3, 3, 1, 1, "#ffc2d1"); R(t, 52, 20, 1, 1, "#ffc2d1");
  pixText(t, "PORT LUMI", 28 - (pixWidth("PORT LUMI") >> 1), 5, "#5a3040");
  const kx = 14; pixText(t, "2 KM", kx, 13, "#5a3040");
  // mũi tên hồng: thân + hai ngạnh »
  const ax = kx + pixWidth("2 KM") + 3, c = "#ff6f9a";
  R(t, ax, 15, 10, 1, c);
  for (const o of [6, 10]) for (let i = 0; i < 3; i++) { P(t, ax + o + i - 2, 13 + i, c); P(t, ax + o + i - 2, 17 - i, c); }
}
// đồ ven đường dạo bờ biển (tranh mẫu): ghế băng gỗ, thùng rác, bụi hoa hồng
function bench(t) {
  const wood = ramp("#c98d5e"), iron = ramp("#5a4a68");
  R(t, 2, 0, 26, 3, wood.b); R(t, 2, 0, 26, 1, wood.l); R(t, 2, 4, 26, 3, wood.b); R(t, 2, 4, 26, 1, wood.l);
  R(t, 0, 9, 30, 3, wood.b); R(t, 0, 9, 30, 1, wood.l); R(t, 0, 11, 30, 1, wood.d);
  for (const x of [3, 25]) { R(t, x, 0, 2, 18, iron.b); R(t, x, 0, 1, 18, iron.l); }
  R(t, 2, 16, 5, 2, iron.d); R(t, 24, 16, 5, 2, iron.d);
}
function bin(t) {
  const m = ramp("#b8b4c4");
  box(t, 0, 2, 10, 14, m); R(t, -1, 0, 12, 3, m.d); R(t, -1, 0, 12, 1, m.l);
  for (let x = 2; x < 9; x += 3) R(t, x, 4, 1, 10, m.d);
}
function bush2(t) {
  const gr = ramp("#7cc46a");
  for (const [x, y, rx, ry] of [[9, 10, 9, 7], [20, 8, 10, 8], [31, 10, 9, 7]]) E(t, x, y + 1, rx, ry, gr.d);
  for (const [x, y, rx, ry] of [[9, 10, 9, 7], [20, 8, 10, 8], [31, 10, 9, 7]]) E(t, x, y, rx, ry, gr.b);
  for (const [x, y, rx, ry] of [[7, 7, 4, 3], [17, 4, 5, 3], [29, 7, 4, 3]]) E(t, x, y, rx, ry, gr.l);
  for (const [x, y] of [[6, 10], [14, 6], [21, 11], [27, 5], [33, 11], [11, 14], [25, 14]]) { R(t, x - 1, y, 3, 1, "#ff9fb8"); R(t, x, y - 1, 1, 3, "#ff9fb8"); P(t, x, y, "#fff1a8"); }
}

// ---------- phố Port Lumi cuối cảnh (theo tờ 2: nhà số 12 gạch hồng cửa xanh, Lumi Boutique xanh bạc hà, Lumis Café vàng) ----------
function house12(t) {
  const brick = ramp("#f0a196"), trim = ramp("#fff1e0"), door = ramp("#3f8f86"), win = ramp("#bfe3f5"), roof = ramp("#b8506e");
  box(t, 0, 8, 88, 92, brick);
  for (let y = 14; y < 98; y += 6) for (let x = (y / 6) % 2 ? 4 : 10; x < 86; x += 14) R(t, x, y, 5, 1, brick.d);
  R(t, -2, 2, 92, 7, roof.b); R(t, -2, 2, 92, 1, roof.l); R(t, -2, 8, 92, 1, roof.dd);
  box(t, 70, -4, 8, 7, ramp("#c97a6a"));
  // cửa sổ tầng trên + hộp hoa
  for (const x of [8, 34, 62]) window1(t, x, 16, 18, 20, win, trim);
  // cửa vòm xanh
  E(t, 44, 62, 14, 10, trim.b); R(t, 30, 62, 28, 38, trim.b);
  E(t, 44, 63, 11, 8, door.b); R(t, 33, 63, 22, 37, door.b); R(t, 44, 56, 1, 44, door.d);
  R(t, 35, 70, 7, 12, door.l); R(t, 47, 70, 7, 12, door.l); R(t, 35, 86, 7, 10, door.d); R(t, 47, 86, 7, 10, door.d);
  R(t, 41, 80, 2, 3, "#ffd86b"); R(t, 46, 80, 2, 3, "#ffd86b");
  // biển số 12
  box(t, 62, 66, 12, 9, ramp("#fff6ea")); pixText(t, "12", 64, 68, "#8a3a5a");
  // cửa sổ tầng trệt
  window1(t, 6, 64, 18, 20, win, trim); window1(t, 64, 78, 14, 0, win, trim, true);
}
function window1(t, x, y, w, h, win, trim, none) {
  if (none) return;
  box(t, x - 1, y - 1, w + 2, h + 2, trim); R(t, x + 1, y + 1, w - 2, h - 2, win.b);
  R(t, x + (w >> 1), y + 1, 1, h - 2, trim.b); R(t, x + 1, y + (h >> 1), w - 2, 1, trim.b);
  P(t, x + 2, y + 2, win.h); P(t, x + 3, y + 3, win.h);
  const fl = ramp("#8fcf6a"); R(t, x - 1, y + h + 1, w + 2, 3, ramp("#c98d5e").b);
  for (let i = 0; i < w; i += 3) { E(t, x + i + 1, y + h, 2, 2, fl.b); P(t, x + i + 1, y + h - 1, i % 6 ? "#ff8fab" : "#ffd86b"); }
}
const WINDOWS_12 = [[8, 16, 18, 20], [34, 16, 18, 20], [62, 16, 18, 20], [6, 64, 18, 20]];
function boutique(t) {
  const wall = ramp("#9fdcc8"), trim = ramp("#fff6ea"), win = ramp("#bfe3f5"), pink = ramp("#ff9fb8");
  box(t, 0, 14, 88, 86, wall);
  R(t, -2, 8, 92, 7, ramp("#6fb8a6").b); R(t, -2, 8, 92, 1, ramp("#6fb8a6").l);
  for (const x of [10, 62]) window1(t, x, 20, 16, 16, win, trim);
  box(t, 22, 40, 44, 11, trim); pixText(t, "LUMI", 44 - (pixWidth("LUMI") >> 1), 43, "#c0507a");
  // mái hiên sọc hồng trắng, mép lượn
  for (let i = 0; i < 11; i++) { R(t, 2 + i * 8, 56, 8, 10, i % 2 ? trim.b : pink.b); E(t, 6 + i * 8, 66, 4, 3, i % 2 ? trim.b : pink.b); }
  R(t, 2, 56, 88, 1, pink.l);
  // tủ kính có váy
  box(t, 6, 72, 46, 28, trim); R(t, 8, 74, 42, 24, win.b);
  for (const [x, c] of [[18, "#ffb3c6"], [36, "#c9b6ff"]]) { const d = ramp(c); R(t, x - 3, 78, 6, 8, d.b); R(t, x - 6, 86, 12, 10, d.b); R(t, x - 6, 95, 12, 1, d.d); P(t, x, 76, "#c98d5e"); }
  box(t, 60, 70, 20, 30, trim); R(t, 62, 72, 16, 28, ramp("#3f8f86").b); R(t, 70, 72, 1, 28, ramp("#3f8f86").d);
}
function cafe(t) {
  const wall = ramp("#ffe08a"), trim = ramp("#fff6ea"), win = ramp("#bfe3f5"), teal = ramp("#4fb7c3"), navy = ramp("#3d4a8a");
  box(t, 0, 10, 88, 90, wall);
  for (let y = 16; y < 98; y += 6) for (let x = (y / 6) % 2 ? 4 : 10; x < 86; x += 14) R(t, x, y, 5, 1, wall.d);
  R(t, -2, 4, 92, 7, ramp("#d9a441").b); R(t, -2, 4, 92, 1, ramp("#d9a441").l);
  for (const x of [10, 62]) window1(t, x, 16, 16, 16, win, trim);
  box(t, 16, 38, 56, 12, navy); pixText(t, "LUMIS CAFE", 44 - (pixWidth("LUMIS CAFE") >> 1), 41, "#ffe7a6");
  for (let i = 0; i < 11; i++) { R(t, 2 + i * 8, 54, 8, 10, i % 2 ? trim.b : teal.b); E(t, 6 + i * 8, 64, 4, 3, i % 2 ? trim.b : teal.b); }
  R(t, 2, 54, 88, 1, teal.l);
  box(t, 6, 70, 44, 26, trim); R(t, 8, 72, 40, 22, win.b); R(t, 8, 82, 40, 1, trim.d);
  for (const x of [14, 26, 38]) { E(t, x, 79, 4, 3, "#fff6ea"); P(t, x, 76, "#e0708f"); }
  box(t, 58, 68, 22, 32, ramp("#b07a50")); R(t, 61, 72, 16, 10, win.b); P(t, 74, 86, "#ffd86b");
}
function lavHouse(t) {
  const wall = ramp("#c9b6ff"), trim = ramp("#fff6ea"), win = ramp("#bfe3f5");
  box(t, 0, 16, 80, 84, wall); R(t, -2, 10, 84, 7, ramp("#9a84d8").b); R(t, -2, 10, 84, 1, ramp("#9a84d8").l);
  for (const x of [8, 32, 56]) window1(t, x, 24, 14, 16, win, trim);
  window1(t, 8, 64, 18, 18, win, trim); box(t, 46, 64, 20, 36, ramp("#e0708f"));
}
const WIN_BOUT = [[10, 20, 16, 16], [62, 20, 16, 16]], WIN_CAFE = [[10, 16, 16, 16], [62, 16, 16, 16], [8, 72, 40, 22]], WIN_LAV = [[8, 24, 14, 16], [32, 24, 14, 16], [56, 24, 14, 16], [8, 64, 18, 18]];
function cherry(t) {
  const bark = ramp("#a0705a"), bl = ramp("#ffc2d1");
  R(t, 22, 30, 6, 30, bark.b); R(t, 22, 30, 2, 30, bark.l); R(t, 18, 56, 14, 4, bark.d);
  R(t, 14, 34, 10, 3, bark.b); R(t, 27, 30, 10, 3, bark.b);
  const puffs = [[25, 18, 18, 12], [10, 26, 10, 8], [40, 26, 10, 8], [24, 30, 16, 8], [16, 10, 10, 8], [34, 10, 10, 8]];
  for (const [x, y, rx, ry] of puffs) E(t, x + 1, y + 1, rx, ry, bl.d);
  for (const [x, y, rx, ry] of puffs) E(t, x, y, rx, ry, bl.b);
  for (const [x, y, rx, ry] of puffs) E(t, x - 3, y - 3, rx * 0.55, ry * 0.5, bl.l);
  const r = rnd(2); for (let i = 0; i < 16; i++) P(t, 4 + Math.floor(r() * 44), 4 + Math.floor(r() * 30), i % 2 ? bl.h : "#e0708f");
}
function bush(t) { const gr = ramp("#7cc46a"); E(t, 10, 9, 10, 7, gr.d); E(t, 9, 8, 9, 6, gr.b); E(t, 6, 5, 5, 3, gr.l); P(t, 4, 6, "#ff8fab"); P(t, 13, 4, "#ffd86b"); P(t, 15, 8, "#ff8fab"); }
function lampSpr(t) {
  const navy = ramp("#3d4a8a");
  R(t, 4, 12, 3, 44, navy.b); R(t, 4, 12, 1, 44, navy.l); box(t, 1, 52, 9, 4, navy);
  box(t, 0, 2, 11, 3, navy); R(t, 1, 5, 9, 7, "#8fa0c8"); R(t, 1, 11, 9, 2, navy.b); R(t, 4, 0, 3, 2, navy.d);
}
function lampLit(g, x, y, on) {
  if (!on) return;
  R(g, x + 2, y + 6, 7, 5, "#fff3b8"); R(g, x + 3, y + 7, 3, 2, "#ffffff");
  for (const [dx, dy] of [[-3, 8], [13, 8], [5, -4], [-2, 2], [12, 2], [-2, 14], [12, 14]]) P(g, x + dx, y + dy, "#ffe7a6");
}

// toạ độ đồ ven đường (thế giới): mỗi cụm = cây anh đào, ghế, thùng rác, đèn, bụi hoa; cụm giây 12 khớp bố cục tranh mẫu
// bảng chỉ đường: đứng trọn ở mép phải màn khoảng giây 11–12 (như tranh mẫu), luôn trước đầu phố
const SIGN_AT = (W) => Math.min(432 + W - 62, town(W).start - 62);
// hải đăng cuộn chậm, đúng lúc bảng đứng mép phải thì hải đăng đứng ngay bên trái bảng
const LH_AT = (W) => (SIGN_AT(W) - (W - 60)) * 0.7 + W - 112;
function promenade(W) {
  const out = [], end = town(W).start - 6, sign = SIGN_AT(W);
  for (const G of [32, 232, 432 - 14]) {
    const full = G !== 232;   // cụm giữa chỉ có cây, đèn, bụi hoa cho đỡ lặp
    out.push({ s: "cherry", x: G - 14, y: KERB - 60, petals: 1 }, { s: "lamp", x: G + 74, y: KERB - 56, lit: 1 }, { s: "bush2", x: G + 90, y: KERB - 16 }, { s: "bush2", x: G + 150, y: KERB - 16 });
    if (full) out.push({ s: "bench", x: G + 26, y: KERB - 17 }, { s: "bin", x: G + 60, y: KERB - 15 });
    else out.push({ s: "bush2", x: G + 22, y: KERB - 16 });
  }
  out.push({ s: "bush2", x: sign - 44, y: KERB - 16 }, { s: "bush2", x: sign + 58, y: KERB - 16 });
  return out.filter((it) => it.x + 50 < end && !(it.s === "bush2" && it.x > sign - 40 && it.x < sign + 56));
}
const PROM_SPR = { bench: [bench, 30, 18], bin: [bin, 10, 16], bush2: [bush2, 40, 18] };
function drawPromenade(g, W, t, cam) {
  for (const it of promenade(W)) {
    const [fn, w, h] = PROM_SPR[it.s] || TOWN_SPR[it.s], x = Math.round(it.x - cam);
    if (x > W + 4 || x + w < -4) continue;
    blit(g, sprite("p-" + it.s, w, h, fn), x, it.y);
    if (it.lit) { R(g, x + 1, it.y + 5, 9, 6, "#ffe07a"); R(g, x + 3, it.y + 6, 4, 2, "#fff6d0"); }
    if (it.petals) for (let i = 0; i < 6; i++) {   // cánh hoa rơi chéo theo gió
      const a = (t * 0.35 + hash(i + it.x) ) % 1, px = x + 10 + Math.round(a * 40 + hash(i * 3) * 30), py = it.y + 14 + Math.round(a * 42);
      P(g, px, py, i % 2 ? "#ffc2d1" : "#ff9fb8"); if (i % 3 === 0) P(g, px + 1, py, "#ffc2d1");
    }
  }
}
// toạ độ phố tính theo chỗ xe dừng: giữa thân xe dừng đúng trước cửa nhà số 12
function town(W) {
  const TX = truckX(W), h12 = CAM_END + TX + 84;   // xe dừng trước nhà số 12, cửa vòm xanh lộ ra ngay cạnh đầu xe
  return {
    start: h12 - 150,
    items: [
      { s: "bush", x: h12 - 148, y: KERB - 12 }, { s: "cherry", x: h12 - 128, y: KERB - 60 }, { s: "bush", x: h12 - 76, y: KERB - 12 },
      { s: "lamp", x: h12 - 54, y: KERB - 56, lamp: 0 },
      { s: "house12", x: h12, y: KERB - 100, win: WINDOWS_12, light: 1 },
      { s: "lamp", x: h12 + 92, y: KERB - 56, lamp: 2 },
      { s: "boutique", x: h12 + 104, y: KERB - 100, win: WIN_BOUT, light: 3 },
      { s: "cafe", x: h12 + 196, y: KERB - 100, win: WIN_CAFE, light: 4 },
      { s: "lamp", x: h12 + 288, y: KERB - 56, lamp: 5 },
      { s: "lavHouse", x: h12 + 300, y: KERB - 100, win: WIN_LAV, light: 6 },
      { s: "cherry", x: h12 + 386, y: KERB - 60 },
    ],
  };
}
const TOWN_SPR = { house12: [house12, 88, 100], boutique: [boutique, 88, 100], cafe: [cafe, 88, 100], lavHouse: [lavHouse, 80, 100], cherry: [cherry, 50, 60], bush: [bush, 20, 16], lamp: [lampSpr, 11, 56] };
const LIGHT_AT = 17.6, LIGHT_GAP = 0.55;   // đèn phố, cửa sổ bật lần lượt
function drawTown(g, W, t, cam, tw, pass) {
  for (const it of tw.items) {
    const [fn, w, h] = TOWN_SPR[it.s], x = it.x - cam;
    if (x > W + 4 || x + w < -4) continue;
    if (pass === 0) { blit(g, sprite("t-" + it.s, w, h, fn), x, it.y); continue; }
    // lượt 2 (sau lớp tối chạng vạng): đèn và cửa sổ sáng
    if (it.lamp != null) lampLit(g, Math.round(x), it.y, t >= LIGHT_AT + it.lamp * LIGHT_GAP);
    if (it.win && t >= LIGHT_AT + it.light * LIGHT_GAP) for (const [wx, wy, ww, wh] of it.win) {
      const X = Math.round(x) + wx + 1, Y = it.y + wy + 1;
      R(g, X, Y, ww - 2, wh - 2, "#ffe7a6"); R(g, X, Y, ww - 2, 2, "#fff6d0");
      R(g, X + (ww >> 1) - 1, Y, 1, wh - 2, "#e8c87a"); if (wh > 10) R(g, X, Y + (wh >> 1) - 1, ww - 2, 1, "#e8c87a");
    }
  }
}

// ---------- mặt đường, bờ cỏ ----------
function road(g, W, cam, k) {
  const tile = ramp(key3("#f8ece2", "#f4e0d6", "#b8a2c0", k));
  R(g, 0, KERB, W, ROAD - KERB, tile.b); R(g, 0, KERB, W, 1, tile.l);
  for (let wx = Math.floor(cam / 12) * 12; wx < cam + W; wx += 12) R(g, Math.round(wx - cam), KERB + 1, 1, ROAD - KERB - 1, tile.d);
  const asph = ramp(key3("#c4aec0", "#c0a8ba", "#7e6e9a", k));
  R(g, 0, ROAD, W, 26, asph.b); R(g, 0, ROAD, W, 2, asph.dd); R(g, 0, ROAD + 24, W, 2, asph.d);
  const line = key3("#fff6ea", "#fff0e0", "#e6d8ee", k);
  for (let wx = Math.floor(cam / 22) * 22; wx < cam + W; wx += 22) R(g, Math.round(wx - cam), ROAD + 13, 11, 2, line);
  for (let i = 0; i < 40; i++) { const wx = Math.floor(cam / 400) * 400 + Math.floor(hash(i) * 800); P(g, Math.round(wx - cam) % (W + 400), ROAD + 4 + Math.floor(hash(i + 7) * 18), asph.l); }
}
function bank(g, W, cam, k) {
  const gr = ramp(key3("#a8d272", "#a6cc74", "#5e8a78", k)), off = cam * 1.25;
  R(g, 0, ROAD + 26, W, CH - ROAD - 26, gr.b); R(g, 0, ROAD + 26, W, 1, gr.dd);
  for (let i = Math.floor(off / 9) - 1; i < (off + W) / 9 + 1; i++) {
    const x = Math.round(i * 9 - off), h = hash(i), y = ROAD + 30 + Math.floor(h * 14);
    R(g, x, y, 1, 3, gr.d); R(g, x + 2, y - 1, 1, 4, gr.l); R(g, x + 4, y, 1, 3, gr.d);
    if (h > 0.62) { const c = h > 0.85 ? "#ffd86b" : h > 0.75 ? "#ffffff" : "#ff8fab"; R(g, x + 1, y - 3, 3, 1, c); R(g, x + 2, y - 4, 1, 3, c); P(g, x + 2, y - 3, "#ffd86b"); R(g, x + 2, y - 1, 1, 2, gr.dd); }
  }
}

// ---------- xe tải và Lina ----------
const truckX = (W) => Math.round(W * 0.3 - 10);
function truck(t) {
  const mint = ramp("#8fd8c8"), pink = ramp("#ff9fb8"), wood = ramp("#e8c89a"), card = ramp("#d9a86a"), card2 = ramp("#e8bf86"), glassR = ramp("#cfeef5"), dark = ramp("#6a5a7a");
  // gầm
  R(t, 4, 40, 108, 6, dark.b); R(t, 4, 40, 108, 1, dark.l);
  // thùng đồ trên sàn xe
  box(t, 8, 8, 22, 18, card); R(t, 18, 8, 2, 18, card.l); R(t, 8, 15, 22, 1, card.d);
  box(t, 30, 14, 18, 12, card2); R(t, 30, 19, 18, 2, "#f6e2b8");
  box(t, 12, -4, 16, 12, card2); R(t, 19, -4, 2, 12, card.l);
  // ma-nơ-canh thời trang hồng
  const df = ramp("#ffc2d1");
  E(t, 58, 6, 5, 4, df.b); R(t, 54, 6, 9, 12, df.b); R(t, 54, 6, 2, 12, df.l); E(t, 58, 18, 6, 3, df.d); R(t, 57, 20, 2, 6, "#8f5f3c"); R(t, 56, 0, 4, 2, "#c98d5e");
  R(t, 54, 11, 9, 1, "#ff8fab");
  // chậu cây
  box(t, 34, 6, 9, 8, ramp("#e0866a"));
  const lf = ramp("#7cc46a"); E(t, 38, 3, 6, 4, lf.b); E(t, 34, 0, 3, 3, lf.b); E(t, 42, -1, 3, 3, lf.l); E(t, 37, 1, 3, 2, lf.l);
  // cuộn thảm sọc
  for (let i = 0; i < 8; i++) R(t, 64 + i, 14, 1, 12, i % 2 ? "#fff6ea" : "#c9b6ff");
  // thành thùng gỗ
  box(t, 4, 26, 68, 14, wood); for (let x = 12; x < 72; x += 10) R(t, x, 27, 1, 12, wood.d); R(t, 4, 32, 68, 1, wood.d);
  // dây chằng
  for (let i = 0; i < 18; i++) { P(t, 9 + i * 2, 26 - Math.round(i * 0.9), "#c0507a"); }
  // cabin
  box(t, 72, 8, 32, 34, mint); E(t, 86, 10, 14, 4, mint.b); R(t, 74, 6, 24, 3, mint.l);
  box(t, 100, 22, 14, 20, mint); R(t, 104, 22, 10, 1, mint.l);
  R(t, 72, 34, 42, 3, pink.b); R(t, 72, 34, 42, 1, pink.l);
  // cửa sổ (trống phía trong để vẽ Lina), khung
  R(t, 78, 12, 20, 15, glassR.d); R(t, 98, 13, 4, 14, glassR.b); P(t, 99, 14, glassR.h); P(t, 100, 15, glassR.h);
  R(t, 77, 27, 22, 1, mint.d); R(t, 76, 12, 1, 15, mint.d);
  R(t, 90, 30, 5, 1, mint.dd);   // tay nắm cửa
  // đèn pha + cản
  R(t, 111, 26, 3, 5, "#fff3b8"); R(t, 111, 26, 3, 1, "#ffffff"); box(t, 104, 40, 12, 4, ramp("#e6e0ea"));
  // gương chiếu hậu
  R(t, 101, 14, 4, 5, mint.dd); R(t, 102, 15, 2, 3, glassR.b);
}
function wheel(g, cx, cy, t) {
  const tire = ramp("#5a4a68"), rim = ramp("#e6e0ea");
  E(g, cx, cy, 7.5, 7.5, tire.o); E(g, cx, cy, 7, 7, tire.b); E(g, cx - 1, cy - 1, 4, 4, tire.l);
  E(g, cx, cy, 3.5, 3.5, rim.b); P(g, cx - 1, cy - 1, rim.h);
  const a = t * 14;
  for (let i = 0; i < 3; i++) { const q = a + i * 2.094; P(g, Math.round(cx - 0.5 + Math.cos(q) * 2.4), Math.round(cy - 0.5 + Math.sin(q) * 2.4), rim.d); }
}
// Lina trong cửa sổ cabin: tóc, da, mắt lấy theo bộ đồ đang chọn; mũ cói nơ hồng, một tay giơ ra giữ mũ, tóc và dải nơ bay về sau
function linaSpr(look, f) {
  const skin = look?.skin || "#ffe1cf", hair = look?.hair?.color || "#b9805a", eye = look?.eye || "#4f8fd8";
  return sprite("lina" + skin + hair + eye + f, 30, 30, (t) => {
    const s = ramp(skin), h = ramp(hair), straw = ramp("#f2d38a"), rib = ramp("#ff8fab"), top = ramp("#fff6ea");
    // tóc bay
    E(t, 10, 15, 7, 7, h.b);
    for (let i = 0; i < 4; i++) R(t, 1 - i - f, 11 + i * 2 + ((i + f) % 2), 6, 2, i % 2 ? h.d : h.b);
    // vai, áo
    R(t, 8, 24, 14, 6, top.b); R(t, 8, 24, 14, 1, top.l); R(t, 14, 24, 3, 2, "#ff9fb8");
    // mặt nghiêng sang phải
    E(t, 15, 16, 6, 6.5, s.b); E(t, 13, 14, 3, 3, s.l); R(t, 20, 16, 2, 2, s.b);
    R(t, 9, 10, 9, 5, h.b); R(t, 9, 10, 9, 1, h.l); R(t, 16, 12, 3, 2, h.b);
    R(t, 16, 15, 2, 3, eye); P(t, 16, 15, "#ffffff"); P(t, 17, 17, shade(eye, 0.2));
    R(t, 19, 18, 2, 1, "#ffb0b8"); P(t, 18, 21, "#c0507a"); P(t, 19, 20, "#c0507a");
    // mũ cói
    E(t, 15, 9, 12, 2.5, straw.b); R(t, 4, 9, 23, 1, straw.d);
    E(t, 15, 6, 6, 4, straw.b); E(t, 13, 4, 3, 2, straw.l); R(t, 9, 7, 12, 2, rib.b);
    R(t, 4 - f, 7 + f, 5, 2, rib.b); R(t, 2 - f * 2, 9, 3, 2, rib.d);
    // tay giơ lên giữ vành mũ
    R(t, 22, 10, 3, 14, s.b); R(t, 22, 10, 1, 14, s.l); E(t, 23, 9, 2.5, 2, s.b);
  });
}
function puffs(g, x, y, t) {
  for (let i = 0; i < 4; i++) {
    const a = ((t * 1.6 + i / 4) % 1), px = Math.round(x - a * 26), py = Math.round(y - a * 6), r = 1 + Math.round(a * 3);
    if (a > 0.85) continue;
    E(g, px, py, r, r, a < 0.5 ? "#fff6ea" : "#efe0e8");
  }
}
function drawTruck(g, W, t, look, moving) {
  const x = truckX(W), bob = moving && Math.floor(t * 5) % 2 ? 1 : 0, y = ROAD - 34 + bob;
  R(g, x + 8, ROAD + 16, 104, 3, "rgba(70,40,80,.28)");   // bóng xe dưới mặt đường
  if (moving) puffs(g, x + 2, ROAD + 10, t);
  const s = sprite("truck", 116, 46, truck);
  // Lina ngồi trong cabin: vẽ trước thân xe rồi lấp khung cửa sổ, để đầu và tay nhô ra ngoài khung
  const f = moving ? Math.floor(t * 8) % 2 : 0;
  blit(g, s, x, y);
  blit(g, linaSpr(look, f), x + 72, y - 2);
  const mint = ramp("#8fd8c8");
  R(g, x + 72, y + 27, 30, 7, mint.b); R(g, x + 77, y + 27, 22, 1, mint.d); R(g, x + 90, y + 30, 5, 1, mint.dd);   // mép dưới cửa sổ che vai
  const wt = moving ? t : camAt(t) / V;
  wheel(g, x + 22, y + 44, wt); wheel(g, x + 94, y + 44, wt);
}

// ---------- hải âu ----------
function gull(g, x, y, f) {
  const w = "#ffffff", d = "#b8b0d0", o = "#6a5a8a";
  if (f) { R(g, x, y, 3, 1, o); R(g, x + 3, y + 1, 2, 1, o); R(g, x + 5, y, 3, 1, o); P(g, x + 4, y + 1, w); R(g, x + 1, y - 1, 2, 1, w); R(g, x + 5, y - 1, 2, 1, w); }
  else { R(g, x + 1, y - 2, 1, 2, o); R(g, x + 2, y, 2, 1, o); R(g, x + 4, y, 2, 1, o); R(g, x + 6, y - 2, 1, 2, o); P(g, x + 3, y + 1, w); P(g, x + 4, y + 1, d); }
}
function gulls(g, W, t) {
  for (const [t0, y, sp] of [[2, 36, 30], [2.6, 46, 26], [9, 28, 34], [13.5, 54, 28]]) {
    const a = t - t0; if (a < 0) continue;
    const x = Math.round(-12 + a * sp), yy = Math.round(y + Math.sin(a * 2.2) * 4);
    if (x > W + 10) continue;
    gull(g, x, yy, Math.floor(a * 4) % 2);
  }
}

const LAYERS = [];
function layer(W, i) {
  const L = LAYERS[i] || (LAYERS[i] = document.createElement("canvas").getContext("2d"));
  if (L.canvas.width !== W || L.canvas.height !== CH) { L.canvas.width = W; L.canvas.height = CH; } else L.clearRect(0, 0, W, CH);
  L.imageSmoothingEnabled = false; return L;
}
function tint(L, W, c) { if (!c) return; L.globalCompositeOperation = "source-atop"; L.fillStyle = c; L.fillRect(0, 0, W, CH); L.globalCompositeOperation = "source-over"; }
/** Vẽ một khung hình cảnh mở đầu vào g (rộng W, cao CH) ở giây t. look = bộ đồ Lina (lấy màu da, tóc, mắt). */
export function drawOpening(g, W, t, look) {
  g.imageSmoothingEnabled = false;
  const k = stageOf(t), cam = camAt(t), tw = town(W), moving = t < T_STOP - 0.05;
  sky(g, W, k);
  const s = sun(g, W, t);
  clouds(g, W, t, k);
  gulls(g, W, t);
  // đất liền + biển vẽ vào một lớp riêng để phủ lớp tím chạng vạng đúng theo hình (nhà cao quá chân trời cũng được phủ đều, trời thì không)
  const dusk = k >= 0.6 ? `rgba(70,40,120,${((k - 0.5) * 0.36).toFixed(2)})` : null;
  const land = layer(W, 0);
  sea(land, W, t, k, s);
  drawLighthouse(land, W, t, k);
  // vách đá ven đường (cuộn gần bằng xe), lan can tới đầu phố
  const rk = sprite("rocks", 120, 14, rocks), roff = cam * 0.9;
  for (let i = Math.floor(roff / 120) - 1; i < (roff + W) / 120 + 1; i++) blit(land, rk, Math.round(i * 120 - roff), KERB - 8);
  drawTown(land, W, t, cam, tw, 0);
  rail(land, W, cam, tw.start);
  drawPromenade(land, W, t, cam);
  const sx = SIGN_AT(W);   // biển chỉ đường: giây 12 đứng bên phải mũi xe, trước khi vào phố
  if (sx - cam > -60 && sx - cam < W + 4) blit(land, sprite("sign2", 56, 52, signPost), sx - cam, KERB - 50);
  road(land, W, cam, k);
  tint(land, W, dusk); g.drawImage(land.canvas, 0, 0);
  drawTown(g, W, t, cam, tw, 1);
  // xe và bờ cỏ ở lớp trước: vẽ riêng rồi phủ cùng lớp tím, để đèn cửa sổ phía sau không đè lên xe
  const fg = layer(W, 1);
  drawTruck(fg, W, t, look, moving);
  bank(fg, W, cam, k);
  tint(fg, W, dusk);
  g.drawImage(fg.canvas, 0, 0);
  if (k >= 0.7 && t >= LIGHT_AT) { const x = truckX(W); R(g, x + 111, ROAD - 8, 3, 4, "#fff3b8"); for (let i = 0; i < 14; i += 2) R(g, x + 116 + i, ROAD - 7 + (i >> 2), 2, 1, "#fff3b8"); }
  // mờ dần (6 bậc)
  if (t >= T_FADE) { const a = Math.min(1, Math.floor((t - T_FADE) / (T_TITLE - T_FADE) * 6) / 6); g.fillStyle = `rgba(26,18,48,${a})`; g.fillRect(0, 0, W, CH); }
}
/** Dòng kể thứ mấy đang hiện ở giây t (-1 nếu không có). */
export function lineAt(t) { for (let i = 0; i < LINES_AT.length; i++) if (t >= LINES_AT[i] && t < LINES_AT[i] + LINE_LEN) return i; return -1; }
