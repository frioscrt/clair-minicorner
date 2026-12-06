// Cảnh nền pixel cho "ảnh" bài đăng (Phiên 6): mỗi chủ đề một khung cảnh, đổi nhẹ theo seed
// (màu tường, giờ trong ngày, đồ bày quanh) để bảng tin không lặp y hệt. Vẽ 1 chấm = 1 điểm ảnh.
import { TOPIC_ART, paint } from "./sprites.js";
const INK = "#2d2a32"; // giống sprites.js (không import để tránh vòng lặp lúc nạp)
import { seeded } from "./rand.js";

const PAL = { k: INK, w: "#ffffff", p: "#ff7aa0", r: "#e0435c", y: "#ffd25a", o: "#f29a3d", b: "#6fa8e8",
  g: "#5aa85a", a: "#4bb8d6", c: "#a07850" };

let X; // ctx đang vẽ
let P = null; // nhân vật đứng trong ảnh (canvas Lina 72×144 từ kho Fashionista, chân ở y=140) hoặc null
// Vẽ nhân vật: chân chạm footY, cao khoảng hT chấm. To thì phóng nguyên lần cho nét, nhỏ thì thu mịn.
function person(cx, footY, hT, shade = "rgba(0,0,0,.16)") {
  if (!P) return;
  let k = hT / 140;
  if (k >= 1) k = Math.floor(k);
  const w = Math.round(72 * k), h = Math.round(144 * k), x = Math.round(cx - w / 2), y = Math.round(footY - 140 * k);
  if (shade) shadow(cx, footY - 1, Math.round(26 * k), shade);
  X.save(); X.imageSmoothingEnabled = k < 1; X.imageSmoothingQuality = "high";
  X.drawImage(P, x, y, w, h);
  X.restore();
}
// nửa người sau bàn/bậu cửa: eo (y≈78 trên hình Lina) nằm ở waistY, đỉnh đầu chạm gần topY
function halfPerson(cx, waistY, topY) {
  if (!P) return;
  let k = (waistY - topY) / 76;
  if (k >= 1) k = Math.floor(k);
  person(cx, waistY + 62 * k, 140 * k, null);
}
const R = (x, y, w, h, c) => { X.fillStyle = c; X.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const pick = (r, a) => a[Math.floor(r() * a.length)];
// dải chuyển màu kiểu pixel: hai màu xen kẽ caro ở đường ranh
function band(y, h, W, top, bot) {
  R(0, y, W, h, top);
  for (let x = 0; x < W; x += 2) { X.fillStyle = bot; X.fillRect(x + (Math.floor(y + h) % 2), Math.round(y + h - 1), 1, 1); }
}
function dots(x0, y0, w, h, step, c, off = 0) {
  X.fillStyle = c;
  for (let y = y0 + 1; y < y0 + h; y += step) for (let x = x0 + ((y / step + off) % 2 ? 1 : step / 2); x < x0 + w; x += step) X.fillRect(Math.round(x), Math.round(y), 1, 1);
}
function sparkle(x, y, c) { R(x, y - 1, 1, 3, c); R(x - 1, y, 3, 1, c); }
function cloud(x, y, s, c) { R(x + s, y, s * 3, s, c); R(x, y + s, s * 5, s, c); }
// vật chủ đề (sprite 12×12), cỡ s, đáy đặt ở groundY
function subject(topic, cx, groundY, s) {
  const art = TOPIC_ART[topic];
  let bottom = art.length; while (bottom > 0 && !/[^.]/.test(art[bottom - 1])) bottom--;
  paint(X, art, PAL, Math.round(cx - 6 * s), Math.round(groundY - bottom * s), s);
}
function shadow(cx, y, w, c) { R(cx - w / 2 + 1, y, w - 2, 1, c); R(cx - w / 2 + 2, y + 1, w - 4, 1, c); }

// ---- đồ bày thêm (06/12: ảnh ăn uống, học tập, thú cưng không có người nên bày thêm đồ cho đỡ trống) ----
function plant(x, gy, c = "#5aa85a") { R(x, gy - 7, 9, 7, "#d07a50"); R(x - 1, gy - 8, 11, 2, "#b0603a"); R(x + 4, gy - 16, 1, 8, "#3f8a3f"); R(x, gy - 14, 4, 3, c); R(x + 5, gy - 18, 4, 3, c); R(x + 5, gy - 12, 5, 3, c); R(x + 1, gy - 19, 3, 3, c); }
function mug(x, gy, c) { R(x, gy - 8, 7, 8, c); R(x, gy - 8, 7, 1, "rgba(255,255,255,.5)"); R(x + 7, gy - 6, 2, 1, c); R(x + 8, gy - 6, 1, 4, c); R(x + 7, gy - 3, 2, 1, c); R(x + 2, gy - 12, 1, 2, "rgba(255,255,255,.8)"); R(x + 4, gy - 13, 1, 2, "rgba(255,255,255,.8)"); }
function vase(x, gy, r) { R(x, gy - 9, 6, 9, "#9fd0ff"); R(x + 1, gy - 8, 1, 6, "#fff"); const fc = ["#ff7aa0", "#ffd25a", "#ffffff", "#c79bff"];
  for (let i = 0; i < 3; i++) { const fx = x - 2 + i * 4, fy = gy - 16 - (i % 2) * 3; R(fx + 1, fy + 2, 1, 16 - (fy + 2 - (gy - 16)) - 9, "#3f8a3f"); R(fx, fy, 3, 3, pick(r, fc)); R(fx + 1, fy + 1, 1, 1, "#ffd25a"); } }
function cake(x, gy) { R(x, gy - 2, 14, 2, "#ffffff"); R(x, gy - 1, 14, 1, "#d9cfd6"); R(x + 3, gy - 9, 8, 7, "#ffe0b0"); R(x + 3, gy - 6, 8, 1, "#ff9db8"); R(x + 3, gy - 10, 8, 2, "#fff6f0"); R(x + 6, gy - 12, 2, 2, "#e0435c"); }
function notes(x, y, r) { const nc = ["#fff3a0", "#ffc2d4", "#bfe8ff", "#c9f2c9"]; for (let i = 0; i < 3; i++) { const nx = x + i * 9, ny = y + (i % 2) * 4; R(nx, ny, 7, 7, pick(r, nc)); R(nx + 1, ny + 2, 5, 1, "rgba(0,0,0,.2)"); R(nx + 1, ny + 4, 3, 1, "rgba(0,0,0,.2)"); R(nx + 3, ny - 1, 1, 1, "#e0435c"); } }
function clock(x, y) { R(x + 1, y, 8, 10, INK); R(x, y + 1, 10, 8, INK); R(x + 1, y + 1, 8, 8, "#ffffff"); R(x + 2, y + 1, 6, 8, "#ffffff"); R(x + 4, y + 2, 1, 3, INK); R(x + 4, y + 4, 3, 1, INK); }
function pencils(x, gy) { R(x, gy - 7, 7, 7, "#7b61ff"); R(x, gy - 7, 7, 1, "#9d8bff"); R(x + 1, gy - 12, 1, 5, "#ffd25a"); R(x + 3, gy - 13, 1, 6, "#e0435c"); R(x + 5, gy - 11, 1, 4, "#5aa85a"); }
function ball(x, gy, c) { R(x + 1, gy - 6, 4, 6, c); R(x, gy - 5, 6, 4, c); R(x + 1, gy - 5, 1, 1, "#fff"); R(x, gy - 3, 6, 1, "rgba(255,255,255,.6)"); }
function petBed(x, gy, c) { R(x, gy - 6, 26, 6, c); R(x + 2, gy - 8, 22, 2, c); R(x + 3, gy - 6, 20, 3, "rgba(255,255,255,.55)"); R(x, gy - 1, 26, 1, "rgba(0,0,0,.15)"); }
// vẽ đồ bày ở cỡ q (đồ vẽ theo 1 chấm, ảnh to thì phóng nguyên lần), đáy đặt ở (x, gy)
function at(q, x, gy, fn) { X.save(); X.translate(Math.round(x), Math.round(gy)); X.scale(q, q); fn(); X.restore(); }
function bone(x, y) { R(x, y, 2, 3, "#fff"); R(x + 2, y + 1, 6, 1, "#fff"); R(x + 8, y, 2, 3, "#fff"); }

const SCENES = {
  // Góc phòng thử đồ: tường sọc, sàn gỗ, giá treo đồ, gương.
  fashion(W, H, r, s) {
    const wall = pick(r, [["#ffd6e3", "#ffc2d4"], ["#f4dcff", "#e8c8fb"], ["#fff1c9", "#ffe4a6"]]);
    const gy = Math.round(H * 0.74);
    R(0, 0, W, gy, wall[0]);
    for (let x = (r() * 6) | 0; x < W; x += 8) R(x, 0, 3, gy, wall[1]);
    R(0, gy, W, H - gy, "#d9a77a"); R(0, gy, W, 1, "#b07a52");
    for (let y = gy + 4; y < H; y += 5) R(0, y, W, 1, "#c99366");
    // giá treo
    const rackL = r() < 0.5, rx = rackL ? 3 : W - Math.round(W * 0.3) - 3, rw = Math.round(W * 0.3), ry = Math.round(gy * 0.22);
    if (W > 70) {
      R(rx, ry, rw, 1, INK); R(rx + 1, ry, 1, gy - ry, INK); R(rx + rw - 2, ry, 1, gy - ry, INK);
      const cols = ["#ff7aa0", "#6fa8e8", "#ffd25a", "#5aa85a", "#b48cff", "#ffffff"];
      for (let x = rx + 4; x < rx + rw - 6; x += 6) {
        const c = pick(r, cols), h = 10 + ((r() * 8) | 0);
        R(x + 2, ry + 1, 1, 2, INK); R(x, ry + 3, 5, h, c); R(x, ry + 3, 1, h, "rgba(0,0,0,.12)");
      }
    }
    // gương đứng sau vật: khung gỗ vàng, mặt kính xanh nhạt có vệt sáng
    const mw = 10 * s, mh = Math.min(gy - 4, 15 * s), mx = Math.round((P ? (rackL ? W * 0.72 : W * 0.28) : W / 2) - mw / 2), my = gy - mh;
    R(mx - 2, my - 2, mw + 4, mh + 2, "#e0b050"); R(mx - 1, my - 1, mw + 2, mh + 1, "#c08a30");
    R(mx, my, mw, mh, "#e4f4ff"); R(mx + s, my + s, s, mh - 3 * s, "#ffffff"); R(mx + 3 * s, my + s, Math.max(1, s / 2), mh - 6 * s, "#ffffff");
    if (P) { person(W / 2, gy + Math.round((H - gy) * 0.6), H * 0.86, "rgba(80,40,30,.25)"); sparkle(mx + mw - 3, my + 6, "#fff"); return; }
    shadow(W / 2, gy - 1, 10 * s, "rgba(80,40,30,.25)");
    subject("fashion", W / 2, gy, s);
    sparkle(W / 2 + 5 * s, gy - 10 * s, "#fff");
  },
  // Bàn ăn nhìn nghiêng: khăn caro, bát, đũa, ly nước.
  food(W, H, r, s) {
    const s0 = s;
    const wall = pick(r, ["#ffe7b8", "#ffe0d0", "#e9f5d8"]);
    const gy = Math.round(H * 0.58);
    R(0, 0, W, gy, wall); dots(0, 0, W, gy, 6, "rgba(255,255,255,.6)", 1);
    if (H > 70) { // đèn thả trên bàn
      const lx = Math.round(W / 2), lh = Math.round(gy * 0.3), lc = pick(r, ["#ff7aa0", "#5aa85a", "#f29a3d"]);
      R(lx, 0, 1, lh, INK); R(lx - 7, lh, 15, 2, lc); R(lx - 9, lh + 2, 19, 3, lc); R(lx - 9, lh + 5, 19, 1, INK); R(lx - 2, lh + 6, 5, 2, "#fff6b0");
    }
    if (W > 70) { // cửa sổ
      const wx = r() < 0.5 ? 6 : W - 34;
      R(wx, 6, 28, Math.min(22, gy - 12), "#bfe8ff"); R(wx, 6, 28, 1, INK); R(wx, 6, 1, Math.min(22, gy - 12), INK); R(wx + 27, 6, 1, Math.min(22, gy - 12), INK); R(wx + 13, 6, 1, Math.min(22, gy - 12), "#fff");
      cloud(wx + 4, 10, 2, "#fff");
    }
    const cl = pick(r, [["#ff9db8", "#fff"], ["#7fc3ff", "#fff"], ["#ffcf5a", "#fff8e0"]]);
    R(0, gy, W, H - gy, cl[1]);
    for (let y = gy; y < H; y += 6) for (let x = ((y - gy) / 6) % 2 ? 0 : 6; x < W; x += 12) R(x, y, 6, 6, cl[0]);
    R(0, gy, W, 1, INK);
    const cy = gy + Math.round((H - gy) * 0.55);
    if (W > 120) s = Math.max(2, Math.round(s * 0.7));
    shadow(W / 2, cy, 12 * s, "rgba(0,0,0,.18)");
    subject("food", W / 2, cy, s);
    if (W > 60) { // đũa + ly
      const dx = W / 2 + 7 * s; R(dx, cy - 2, 14, 1, "#a07850"); R(dx + 1, cy, 14, 1, "#a07850");
      const lx = W / 2 - 9 * s - 6; R(lx, cy - 12, 7, 12, "rgba(255,255,255,.75)"); R(lx, cy - 12, 1, 12, INK); R(lx + 6, cy - 12, 1, 12, INK); R(lx, cy - 1, 7, 1, INK); R(lx + 1, cy - 7, 5, 6, "#ffb347");
    }
    if (W > 120) { // bày thêm: lọ hoa, bánh ngọt, cốc trà, khung thực đơn trên tường
      const q = Math.max(1, Math.floor(s0 / 3)), by = gy + 4 * q, side = r() < 0.5;
      at(q, side ? 6 * q : W - 10 * q, by, () => vase(0, 0, r));
      at(q, side ? W - 18 * q : 4 * q, cy + 2, () => cake(0, 0));
      at(q, side ? W - 32 * q : 18 * q, by + q, () => mug(0, 0, pick(r, ["#ff9db8", "#ffffff", "#ffd25a"])));
      at(q, side ? W - 32 * q : 6 * q, 6, () => { R(0, 0, 26, 18, "#7a5a3a"); R(1, 1, 24, 16, "#3d4a3f"); for (let i = 0; i < 4; i++) R(4, 4 + i * 3, 10 + ((i * 7) % 8), 1, "rgba(255,255,255,.7)"); });
    }
  },
  // Bờ biển: trời theo giờ (sáng/hoàng hôn/đêm), núi, biển, cát.
  travel(W, H, r, s) {
    const t = pick(r, ["day", "day", "dusk", "night"]);
    const sky = { day: ["#8fd3ff", "#bfe8ff", "#e4f6ff"], dusk: ["#ff9a8b", "#ffc29b", "#ffe2a8"], night: ["#2c2a5a", "#43407a", "#5d5a9a"] }[t];
    const hz = Math.round(H * 0.58);
    band(0, hz * 0.4, W, sky[0], sky[1]); band(hz * 0.4, hz * 0.35, W, sky[1], sky[2]); R(0, hz * 0.75, W, hz * 0.25 + 1, sky[2]);
    if (t === "night") { for (let i = 0; i < W / 6; i++) R(r() * W, r() * hz * 0.7, 1, 1, "#fff"); R(W * 0.75, 6, 6, 6, "#fff6c8"); R(W * 0.75 + 2, 6, 4, 4, sky[0]); }
    else { const sx = W * (0.25 + r() * 0.5), sy = t === "dusk" ? hz - 8 : 8; R(sx - 4, sy - 2, 8, 4, "#fff3a0"); R(sx - 2, sy - 4, 4, 8, "#fff3a0"); R(sx - 3, sy - 3, 6, 6, t === "dusk" ? "#ff8a5c" : "#ffd25a"); }
    if (t !== "night") { cloud(W * r(), hz * 0.2, 2, "#fff"); cloud(W * r(), hz * 0.45, 3, "rgba(255,255,255,.8)"); }
    // núi
    const m = t === "night" ? "#3b5a6a" : "#6dbb7a", m2 = t === "night" ? "#2e4a58" : "#4f9e60";
    for (let x = 0; x < W; x++) {
      const h1 = Math.max(0, 14 - Math.abs(((x + 20) % 60) - 30) * 0.6) * (Math.min(H, W * 0.8) / 100) * 1.6;
      R(x, hz - h1, 1, h1, m);
      const h2 = Math.max(0, 9 - Math.abs(((x + 50) % 44) - 22) * 0.5) * (Math.min(H, W * 0.8) / 100) * 1.4;
      R(x, hz - h2, 1, h2, m2);
    }
    const sea = t === "night" ? ["#2a4f7a", "#3a6a9a"] : ["#4bb8d6", "#7fd3ea"];
    const sy = hz, sh = Math.round((H - hz) * 0.55);
    R(0, sy, W, sh, sea[0]);
    for (let y = sy + 2; y < sy + sh; y += 3) for (let x = (y * 7) % 11; x < W; x += 11) R(x, y, 4, 1, sea[1]);
    const by = sy + sh;
    R(0, by, W, H - by, t === "night" ? "#b8a98a" : "#f3dca0"); R(0, by, W, 1, "#fff");
    dots(0, by, W, H - by, 5, "rgba(160,120,80,.4)");
    const uL = r() < 0.5;
    if (W > 60) { // ô dù
      const ux = uL ? W * 0.22 : W * 0.78, uy = by + Math.min(6, (H - by) / 2);
      R(ux, uy - 16, 1, 16, "#7a5a3a");
      const uc = pick(r, ["#ff7aa0", "#ffd25a", "#e0435c"]);
      for (let i = 0; i < 6; i++) R(ux - 10 + i * 2 + 2, uy - 18 - (i < 3 ? i : 5 - i), 16 - i * 4 + 0, 1, uc);
      R(ux - 10, uy - 17, 21, 2, uc); R(ux - 10, uy - 15, 21, 1, "rgba(0,0,0,.15)");
    }
    person(uL ? W * 0.6 : W * 0.4, by + Math.round((H - by) * 0.7), H * 0.74, "rgba(120,90,50,.25)");
  },
  // Bàn học: cửa sổ, đèn bàn, chồng sách, sách mở.
  study(W, H, r, s) {
    const night = r() < 0.4;
    const wall = night ? "#c7c9f0" : pick(r, ["#dfe6ff", "#e3f2e6", "#f6e6d4"]);
    const gy = Math.round(H * 0.66);
    R(0, 0, W, gy, wall);
    const ww = Math.round(Math.min(W * 0.42, 60)), wh = Math.round(gy * 0.55), wx = Math.round(W / 2 - ww / 2), wy = Math.round(gy * 0.1);
    R(wx - 1, wy - 1, ww + 2, wh + 2, INK); R(wx, wy, ww, wh, night ? "#33306a" : "#bfe8ff");
    if (night) { for (let i = 0; i < 8; i++) R(wx + r() * ww, wy + r() * wh, 1, 1, "#fff"); R(wx + ww - 9, wy + 3, 5, 5, "#fff6c8"); }
    else cloud(wx + 3, wy + 4, 2, "#fff");
    R(wx + ww / 2, wy, 1, wh, INK); R(wx, wy + wh / 2, ww, 1, INK);
    R(0, gy, W, H - gy, "#c08a5c"); R(0, gy, W, 2, "#8c5f3c"); R(0, gy + 2, W, 1, "#d8a578");
    if (W > 60) {
      const lx = r() < 0.5 ? 10 : W - 22; // đèn
      R(lx + 5, gy - 18, 2, 18, INK); R(lx, gy - 24, 12, 6, pick(r, ["#ff7aa0", "#6fa8e8", "#ffd25a"])); R(lx, gy - 18, 12, 1, INK); R(lx + 2, gy - 1, 8, 1, INK);
      if (night) for (let i = 0; i < 4; i++) R(lx + 2 - i, gy - 17 + i * 3, 8 + i * 2, 1, "rgba(255,240,160,.35)");
      const bx = lx < W / 2 ? W - 26 : 8; // chồng sách
      const bc = ["#e0435c", "#6fa8e8", "#5aa85a", "#ffd25a"];
      for (let i = 0; i < 3; i++) { R(bx + (i % 2), gy - 5 - i * 5, 18, 5, bc[(i + ((r() * 4) | 0)) % 4]); R(bx + (i % 2) + 1, gy - 4 - i * 5, 16, 1, "rgba(255,255,255,.6)"); }
    }
    if (W > 120) { // bày thêm: giấy nhớ, đồng hồ, cốc bút, cốc nóng, cây nhỏ
      const q = Math.max(1, Math.floor(s / 3));
      s = Math.max(2, Math.round(s * 0.7));
      at(q, wx + ww + 4, Math.round(gy * 0.12), () => notes(0, 0, r));
      at(q, wx - 14 * q, Math.round(gy * 0.12), () => clock(0, 0));
      at(q, W / 2 - 9 * s - 10 * q, gy + 5 * q, () => pencils(0, 0));
      at(q, W / 2 + 8 * s + 2 * q, gy + 6 * q, () => mug(0, 0, pick(r, ["#ffffff", "#9fd0ff", "#ffc2d4"])));
    }
    subject("study", W / 2, gy + Math.round((H - gy) * 0.7), s);
  },
  // Sân khấu hài: nền tia sáng truyện tranh, đèn rọi.
  funny(W, H, r, s) {
    const cs = pick(r, [["#fff3a6", "#ffe066"], ["#ffd6e3", "#ffb0c8"], ["#d6f0ff", "#a9dcff"]]);
    R(0, 0, W, H, cs[0]);
    const cx = W / 2, cy = H * 0.45, n = 16;
    X.fillStyle = cs[1];
    for (let i = 0; i < n; i += 2) {
      const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, L = W + H;
      X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(a0) * L, cy + Math.sin(a0) * L); X.lineTo(cx + Math.cos(a1) * L, cy + Math.sin(a1) * L); X.closePath(); X.fill();
    }
    // gờ sân khấu
    const gy = Math.round(H * 0.8);
    R(0, gy, W, H - gy, "#9b4dca"); R(0, gy, W, 2, "#c58af0"); R(0, gy + 2, W, 1, INK);
    // rèm hai bên
    if (W > 60) for (const side of [0, 1]) for (let i = 0; i < 4; i++) {
      const w = 5 - i, x = side ? W - (i + 1) * 5 : i * 5;
      R(x, 0, 4, gy - i * 3, i % 2 ? "#c2334d" : "#e0435c");
    }
    // chữ HA HA pixel
    if (W > 80) {
      const HA = ["k.k..k.", "k.k.k.k", "kkk.kkk", "k.k.k.k", "k.k.k.k"];
      paint(X, HA, { k: "#ff7aa0" }, Math.round(W * 0.12 + 10), Math.round(H * 0.12), 2);
      paint(X, HA, { k: "#6fa8e8" }, Math.round(W * 0.66), Math.round(H * 0.2), 2);
    }
    if (P) {
      person(cx, gy + 1, (gy + 1) * 0.86, "rgba(60,20,80,.3)");
      const s2 = Math.max(1, s >> 1); subject("funny", W - 14 * s2, Math.round(H * 0.42), s2);
      sparkle(cx - 22, gy - 40, "#fff"); sparkle(cx + 24, gy - 30, "#fff"); return;
    }
    subject("funny", cx, gy - 1, s);
    sparkle(cx - 7 * s, gy - 11 * s, "#fff"); sparkle(cx + 7 * s, gy - 9 * s, "#fff");
  },
  // Bàn trang điểm: gương có đèn bóng tròn, khăn ren, lấp lánh.
  beauty(W, H, r, s) {
    const wall = pick(r, ["#f4d9ff", "#ffe0ec", "#e0f4ff"]);
    const gy = Math.round(H * 0.68);
    R(0, 0, W, gy, wall);
    for (let y = 4; y < gy; y += 10) for (let x = ((y / 10) % 2) * 5 + 2; x < W; x += 10) { R(x, y, 1, 1, "#fff"); }
    const mw = Math.round(Math.min(W * 0.6, 80)), mh = Math.round(gy * 0.78), mx = Math.round(W / 2 - mw / 2), my = gy - mh;
    R(mx - 2, my - 2, mw + 4, mh + 2, "#f0c8a0"); R(mx, my, mw, mh, "#eaf6ff"); R(mx + 3, my + 3, 2, mh - 8, "#fff"); R(mx + 7, my + 3, 1, mh - 14, "#fff");
    for (let x = mx; x <= mx + mw; x += Math.max(8, Math.round(mw / 6))) { R(x - 1, my - 4, 3, 3, "#fff6b0"); }
    for (let y = my + 6; y < gy - 4; y += Math.max(8, Math.round(mh / 4))) { R(mx - 4, y, 3, 3, "#fff6b0"); R(mx + mw + 1, y, 3, 3, "#fff6b0"); }
    halfPerson(W / 2, gy + 2, my + 6);
    R(0, gy, W, H - gy, "#ffffff"); R(0, gy, W, 1, "#e6c0d6");
    for (let x = 0; x < W; x += 4) R(x + 1, gy + 2, 2, 1, "#f3c6dc");
    R(0, gy + 5, W, H - gy - 5, "#fbe6f0");
    if (W > 60) { // lọ nước hoa + hộp phấn
      const px = W / 2 + 8 * s; R(px, gy - 9, 7, 9, "#c6a8ff"); R(px + 2, gy - 12, 3, 3, "#ffd25a"); R(px + 1, gy - 8, 2, 4, "rgba(255,255,255,.6)");
      const qx = W / 2 - 8 * s - 12; R(qx, gy - 3, 12, 3, "#ff9db8"); R(qx + 1, gy - 5, 10, 2, "#ffc2d4");
    }
    if (P) subject("beauty", W / 2 - 13 * Math.max(1, s >> 1), gy + 3, Math.max(1, s >> 1)); else subject("beauty", W / 2, gy + 2, s);
    sparkle(mx + mw - 6, my + 8, "#fff"); sparkle(mx + 10, my + mh / 2, "#fff");
  },
  // Phòng khách: sàn gỗ, thảm tròn, cuộn len, bát ăn.
  pets(W, H, r, s) {
    const wall = pick(r, ["#d9f5d0", "#ffe9c9", "#dfe9ff"]);
    const gy = Math.round(H * 0.56);
    R(0, 0, W, gy, wall);
    R(0, gy - 8, W, 8, "#ffffff"); R(0, gy - 8, W, 1, "#cfc4b8"); // ván chân tường
    if (W > 70) { // khung ảnh cá
      const fx = r() < 0.5 ? 10 : W - 30; R(fx - 1, 7, 20, 14, INK); R(fx, 8, 18, 12, "#bfe8ff"); R(fx + 5, 12, 8, 4, "#f29a3d"); R(fx + 13, 11, 3, 6, "#f29a3d"); R(fx + 6, 13, 1, 1, INK);
    }
    R(0, gy, W, H - gy, "#c99366");
    for (let y = gy + 4; y < H; y += 6) R(0, y, W, 1, "#b07a52");
    if (W > 120) { // bày thêm: cửa sổ, cây, ổ nằm, bóng, xương đồ chơi
      const q = Math.max(1, Math.floor(s / 3)), left = r() < 0.5, wx = left ? W - 18 * q - 8 : 8 + 14 * q;
      at(q, wx, 4, () => { R(-1, 0, 18, 24, INK); R(0, 1, 16, 22, "#bfe8ff"); R(8, 1, 1, 22, INK); cloud(2, 4, 1, "#fff"); });
      at(q, left ? 4 : W - 12 * q, gy, () => plant(0, 0, "#5aa85a"));
      at(q, left ? W - 28 * q : 3, gy + Math.round((H - gy) * 0.45), () => petBed(0, 0, pick(r, ["#c79bff", "#ffb27a", "#9fd0ff"])));
      at(q, left ? 8 * q : W - 12 * q, H - 2 * q, () => ball(0, 0, pick(r, ["#ffd25a", "#6fa8e8", "#ff7aa0"])));
      at(q, left ? W - 40 * q : 30 * q, H - 5 * q, () => bone(0, 0));
      s = Math.max(2, Math.round(s * 0.75));
    }
    const rc = pick(r, ["#ff9db8", "#9fd0ff", "#ffd25a"]);
    const ry = gy + Math.round((H - gy) * 0.55), rw = Math.round(Math.min(W * 0.8, 20 * s)), rh = Math.max(6, Math.round((H - gy) * 0.4));
    for (let i = 0; i < rh; i++) { const k = 1 - Math.pow((i - rh / 2) / (rh / 2), 2), w = Math.round(rw * Math.sqrt(Math.max(0, k))); R(W / 2 - w / 2, ry - rh / 2 + i, w, 1, i % 3 ? rc : "#ffffff"); }
    subject("pets", W / 2, ry + 1, s);
    if (W > 60) { // cuộn len + bát
      const yx = W / 2 + 9 * s; R(yx, ry - 6, 6, 6, "#e0435c"); R(yx + 1, ry - 5, 4, 1, "#ff8aa0"); R(yx + 6, ry - 1, 6, 1, "#e0435c");
      const bx = W / 2 - 9 * s - 12; R(bx, ry - 4, 12, 4, "#6fa8e8"); R(bx + 1, ry - 5, 10, 1, "#a07850");
    }
  },
  // Góc cửa sổ buổi sáng: rèm, chậu cây, cốc nóng trên bậu cửa.
  life(W, H, r, s) {
    const t = pick(r, ["morning", "noon", "rain"]);
    const wall = pick(r, ["#f6e6d4", "#ffe0ec", "#e3f2e6"]);
    R(0, 0, W, H, wall);
    const gy = Math.round(H * 0.7), wx = Math.round(W * 0.12), ww = W - wx * 2, wy = Math.round(H * 0.08), wh = gy - wy;
    const sky = { morning: "#ffe2b8", noon: "#bfe8ff", rain: "#9fb0c8" }[t];
    R(wx - 1, wy - 1, ww + 2, wh + 1, INK); R(wx, wy, ww, wh, sky);
    if (t === "rain") for (let i = 0; i < ww / 2; i++) R(wx + r() * ww, wy + r() * (wh - 4), 1, 3, "#e8f0ff");
    else if (t === "morning") { R(wx + ww * 0.7, wy + wh * 0.55, 8, 8, "#ffb37a"); cloud(wx + 4, wy + 5, 2, "#fff"); }
    else { cloud(wx + 6, wy + 6, 2, "#fff"); cloud(wx + ww - 22, wy + wh * 0.4, 2, "#fff"); }
    // toà nhà xa
    for (let x = wx; x < wx + ww; x += 9) { const h = 6 + ((x * 13) % 11); R(x, gy - h, 8, h, t === "rain" ? "#7d8aa0" : "#c8b8e8"); for (let y = gy - h + 2; y < gy - 1; y += 3) R(x + 2, y, 1, 1, "#fff8c0"); }
    R(wx + ww / 2, wy, 1, wh, INK);
    // rèm
    const cc = pick(r, ["#ff9db8", "#ffd25a", "#9fd0ff"]);
    R(wx - 3, wy - 3, ww + 6, 2, "#a07850");
    R(wx - 2, wy - 1, Math.round(ww * 0.16), wh, cc); R(wx + ww - Math.round(ww * 0.16) + 2, wy - 1, Math.round(ww * 0.16), wh, cc);
    halfPerson(W / 2, gy + 2, wy + 8);
    // bậu cửa
    R(0, gy, W, 3, "#ffffff"); R(0, gy + 3, W, 1, "#cfc4b8"); R(0, gy + 4, W, H - gy - 4, "#e8d6c0");
    if (W > 60) { // chậu cây
      const px = wx + 6; R(px, gy - 7, 9, 7, "#d07a50"); R(px - 1, gy - 8, 11, 2, "#b0603a");
      R(px + 4, gy - 16, 1, 8, "#3f8a3f"); R(px, gy - 14, 4, 3, "#5aa85a"); R(px + 5, gy - 18, 4, 3, "#5aa85a"); R(px + 5, gy - 12, 5, 3, "#5aa85a");
    }
    if (P) { const s2 = Math.max(1, s >> 1); subject("life", wx + ww - 10 * s2, gy + 1, s2); } else subject("life", W / 2, gy + 1, s);
  },
};

export function drawScene(canvas, topic, seed = 0, body = null) {
  P = body;
  const W = canvas.width, H = canvas.height;
  X = canvas.getContext("2d"); X.imageSmoothingEnabled = false;
  const r = seeded((seed * 2654435761) >>> 0 || 1);
  const s = Math.max(2, Math.floor(Math.min(W, H * 1.25) / 28));
  (SCENES[topic] || SCENES.life)(W, H, r, s);
}
