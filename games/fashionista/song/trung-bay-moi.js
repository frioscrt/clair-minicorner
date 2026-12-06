// Bản vẽ lại phòng trưng bày ảnh theo tờ tham khảo 8 (tham-khao/canh-2/8-trung-bay.jpg) và luật vẽ chung. Vẽ lại 06/12/2026.
// Bản cũ là drawGallery trong song/trung-bay.js, giữ nguyên (chọn ở Menu > Hình cảnh).
// Giữ đúng toạ độ: khung ảnh dáng đứng FW×FH ở frameX(i), FY; cửa 2–46; bục máy ảnh ở CAMERA_X; ảnh do index.html đưa vào.
// Khung theo sao như tờ: 1 sao gỗ, 2 sao bạc, 3 sao vàng có nơ hồng; khung trống có máy ảnh hồng; khung khoá xám có dấu ? và ổ khoá.
import { R, P, E, box, inset, ball, ramp, glass, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { RH, B } from "./phong.js";
import { at, pendant } from "./nha-moi.js";

const FR = { 1: "#b07a50", 2: "#c3c3d8", 3: "#f0c24a" };
const STAR = ["00100", "01110", "11111", "01110", "01010"];
const star = (g, x, y, c) => STAR.forEach((row, j) => [...row].forEach((b, i) => { if (b === "1") R(g, x + i, y + j, 1, 1, c); }));

export function drawGalleryNew(entries, totalStars, { GALW, FW, FH, FY, frameX, CAMERA_X }) {
  const c = document.createElement("canvas"); c.width = GALW; c.height = RH;
  const g = c.getContext("2d");
  // sàn caro kem / tím nhạt
  const fa = ramp("#f8f0f6"), fb = ramp("#ddd0f2");
  for (let y = 167, k = 0; y < RH; y += 11, k++) for (let x = (k % 2) * 16 - 16; x < GALW; x += 32) {
    R(g, x, y, 16, 11, fa.b); R(g, x + 16, y, 16, 11, fb.b); R(g, x, y, 16, 1, fa.h); R(g, x + 16, y + 10, 16, 1, fb.d);
  }
  R(g, 0, 167, GALW, 2, "rgba(120,80,120,.18)");
  // tường kem, phào tím, ốp chân tường hồng có ô
  const w = ramp("#fff6e8"), tr = ramp("#c9b6ef"), wn = ramp("#ffd9e3");
  R(g, 0, 0, GALW, 162, w.b); for (let x = 6; x < GALW; x += 24) R(g, x, 8, 1, 116, w.d);
  R(g, 0, 0, GALW, 7, tr.b); R(g, 0, 0, GALW, 1, tr.d); R(g, 0, 6, GALW, 1, tr.dd);
  R(g, 0, 122, GALW, 40, wn.b); R(g, 0, 121, GALW, 1, wn.dd); R(g, 0, 122, GALW, 3, "#fffaf4"); R(g, 0, 125, GALW, 1, wn.d);
  for (let x = 54; x < GALW - 8; x += 36) { R(g, x, 131, 30, 1, wn.d); R(g, x, 131, 1, 24, wn.d); R(g, x, 154, 30, 1, wn.l); R(g, x + 29, 131, 1, 24, wn.l); }
  R(g, 0, 162, GALW, 5, "#fff6ee"); R(g, 0, 166, GALW, 1, "#bfa9e6");

  // cửa vàng về phòng thay đồ, khung ảnh nhỏ trên cánh, bảng GALLERY
  at(g, 4, B - 102, 40, 102, (t) => {
    const fr = ramp("#fffaf2"), d = ramp("#ffe08a");
    box(t, 0, 0, 40, 102, fr); box(t, 4, 5, 32, 97, d); R(t, 34, 5, 2, 97, d.d);
    inset(t, 8, 52, 24, 40, d); ball(t, 30, 56, 2.5, 2.5, ramp("#e9b949"));
    const gd = ramp("#c98d5e"); box(t, 9, 14, 22, 18, gd); R(t, 11, 16, 18, 14, "#bfe8ff"); R(t, 11, 24, 18, 6, "#8fd07a");
  });
  at(g, 1, B - 3, 46, 5, (t) => box(t, 0, 0, 46, 5, ramp("#c9b6ff")));
  const ttl = "GALLERY", tw = pixWidth(ttl, 1);
  at(g, 24 - (tw >> 1) - 5, B - 120, tw + 10, 13, (t) => { box(t, 0, 0, tw + 10, 13, ramp("#fff6ea")); pixText(t, ttl, 5, 4, "#5a3a4a", 1); }, { drop: true });

  // ray đèn rọi
  const n = entries.length;
  at(g, frameX(0) - 12, 8, frameX(n - 1) + FW - frameX(0) + 24, 4, (t) => box(t, 0, 0, frameX(n - 1) + FW - frameX(0) + 24, 4, ramp("#9f8be0")), { outline: false });
  entries.forEach((e, i) => {
    const x = frameX(i), cx = x + FW / 2;
    // đèn rọi tím
    at(g, cx - 6, 12, 12, 16, (t) => { const s = ramp("#8a78c8"); R(t, 5, 0, 2, 5, s.d); box(t, 1, 4, 10, 8, s); R(t, 2, 12, 8, 2, e.state === "photo" ? "#fff4d0" : "#d8cff0"); });
    // khung
    const col = e.state === "photo" ? FR[e.stars] || FR[1] : e.state === "empty" ? "#fffaf4" : "#bdb6cc";
    at(g, x - 6, FY - 6, FW + 12, FH + 12, (t) => {
      const r = ramp(col);
      box(t, 0, 0, FW + 12, FH + 12, r); R(t, 2, 2, FW + 8, 1, r.h); R(t, 2, 2, 1, FH + 8, r.h);
      R(t, 4, 4, FW + 4, FH + 4, r.dd);
      if (e.state === "photo" && e.stars === 2) for (const [qx, qy] of [[0, 0], [FW + 6, 0], [0, FH + 6], [FW + 6, FH + 6]]) box(t, qx, qy, 6, 6, ramp("#e2e2f0"));
      if (e.state === "locked") for (const [qx, qy] of [[0, 0], [FW + 6, 0], [0, FH + 6], [FW + 6, FH + 6]]) box(t, qx, qy, 6, 6, ramp("#c8c2d4"));
      if (e.state === "photo" && e.stars === 3) for (let k = 8; k < FW + 4; k += 8) { P(t, k, 1, r.h); P(t, k, FH + 10, r.d); }
    }, { drop: true });
    if (e.state === "photo") {
      g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(e.photo, x, FY, FW, FH); g.restore();
      if (e.stars >= 3) at(g, cx - 10, FY - 12, 20, 12, (t) => { const p = ramp("#ff8fab"); E(t, 5, 6, 6, 5, p.b); E(t, 15, 6, 6, 5, p.b); E(t, 4, 5, 3, 2, p.l); E(t, 14, 5, 3, 2, p.l); ball(t, 10, 6, 3, 3, p); R(t, 6, 10, 2, 2, p.d); R(t, 12, 10, 2, 2, p.d); });
    } else if (e.state === "empty") {
      R(g, x, FY, FW, FH, "#fbf4ec");
      at(g, cx - 12, FY + FH / 2 - 10, 24, 18, (t) => {
        const p = ramp("#ff9fb8"); box(t, 0, 4, 24, 14, p); box(t, 5, 1, 8, 4, p);
        ball(t, 12, 11, 5, 5, ramp("#7a5a7a"), false); E(t, 12, 11, 3, 3, "#9fd0f0"); P(t, 11, 9, "#ffffff"); box(t, 18, 6, 4, 2, ramp("#fff4b0"));
      });
    } else {
      R(g, x, FY, FW, FH, "#aaa4ba"); R(g, x, FY, FW, 2, "#948ea8");
      at(g, cx - 7, FY + 18, 14, 40, (t) => {
        const q = ramp("#d8d2e6");
        R(t, 2, 0, 10, 3, q.b); R(t, 10, 2, 3, 8, q.b); R(t, 5, 9, 6, 3, q.b); R(t, 5, 12, 3, 4, q.b); R(t, 5, 19, 3, 3, q.b); R(t, 0, 2, 3, 4, q.b);
        const y = ramp("#f0c24a"); R(t, 3, 26, 2, 6, y.d); R(t, 9, 26, 2, 6, y.d); R(t, 3, 25, 8, 2, y.d); box(t, 1, 30, 12, 10, y); R(t, 6, 33, 2, 4, y.dd);
      });
    }
    // bảng đồng dưới khung: số buổi + sao
    const py = FY + FH + 10, pw = 32;
    at(g, cx - pw / 2, py, pw, 18, (t) => {
      const b = ramp("#f0c24a"); box(t, 0, 0, pw, 18, b); E(t, 0, 9, 2, 5, b.b); E(t, pw, 9, 2, 5, b.b);
      const num = String(i + 1); pixText(t, num, Math.round(pw / 2 - pixWidth(num, 1) / 2), 2, "#7a5a20", 1);
      for (let s = 0; s < 3; s++) star(t, pw / 2 - 9 + s * 6, 10, e.state === "photo" && s < e.stars ? "#fff6ea" : b.d);
    });
  });
  // cột vàng + dây nhung đỏ rượu
  const posts = []; for (let i = 0; i <= n; i++) posts.push(frameX(i) - 6);
  g.strokeStyle = ramp("#b0284a").b; g.lineWidth = 3;
  for (let i = 0; i < posts.length - 1; i++) { g.beginPath(); g.moveTo(posts[i] + 2, 142); g.quadraticCurveTo((posts[i] + posts[i + 1]) / 2 + 2, 156, posts[i + 1] + 2, 142); g.stroke(); }
  g.strokeStyle = ramp("#b0284a").l; g.lineWidth = 1;
  for (let i = 0; i < posts.length - 1; i++) { g.beginPath(); g.moveTo(posts[i] + 2, 141); g.quadraticCurveTo((posts[i] + posts[i + 1]) / 2 + 2, 155, posts[i + 1] + 2, 141); g.stroke(); }
  for (const x of posts) at(g, x - 3, 134, 10, 30, (t) => { const y = ramp("#f0c24a"); box(t, 3, 6, 4, 20, y, { hi: false }); R(t, 3, 6, 1, 20, y.l); ball(t, 5, 4, 4, 4, y); box(t, 0, 25, 10, 5, y); }, { floor: [0, 9] });

  // cuối phòng: biển sao trên tường, bục trắng có máy ảnh hồng của Kai + bảng KAI, chậu cây
  const bx = CAMERA_X;
  const s1 = String(totalStars), w1 = pixWidth(s1, 1), sw = w1 + pixWidth("30", 1) + 18;
  at(g, bx - (sw >> 1) - 6, 44, sw + 12, 24, (t) => {
    const r = ramp("#a83a5a"); box(t, 0, 0, sw + 12, 24, r);
    star(t, 6, 4, "#ffd86b"); pixText(t, s1, 14, 4, "#fff6ea", 1);
    for (let k = 0; k < 5; k++) P(t, 14 + w1 + 3 - (k >> 1), 4 + k, "#fff6ea");   // dấu "/" vẽ tay (chữ pixel không có)
    pixText(t, "30", 14 + w1 + 6, 4, "#fff6ea", 1);
    for (let k = 0; k < 4; k++) { P(t, 4 + k, 16 - k, "#ffd86b"); P(t, sw + 7 - k, 16 - k, "#ffd86b"); }
    R(t, 8, 15, sw - 4, 1, r.l);
  }, { drop: true });
  at(g, bx - 18, B - 80, 36, 80, (t) => {
    const w2 = ramp("#fff6ee"), p = ramp("#ff9fb8");
    box(t, 2, 26, 32, 54, w2); box(t, 0, 22, 36, 6, w2); box(t, 0, 74, 36, 6, w2);
    inset(t, 7, 34, 22, 34, w2);
    box(t, 8, 38, 20, 9, ramp("#ffe08a")); pixText(t, "KAI", 11, 40, "#7a5a20", 1);
    box(t, 6, 6, 24, 16, p); box(t, 11, 2, 9, 5, p); ball(t, 18, 14, 6, 6, ramp("#7a5a7a"), false); E(t, 18, 14, 4, 4, "#bfe3f5"); P(t, 16, 12, "#ffffff"); box(t, 24, 8, 4, 3, ramp("#fff4b0"));
  }, { floor: [2, 34] });
  const px = GALW - 18;
  at(g, px - 16, B - 64, 32, 64, (t) => {
    const lf = ramp("#5cbf7a");
    for (const [x, y, rx, ry] of [[16, 14, 8, 10], [8, 22, 7, 9], [24, 22, 7, 9], [12, 8, 5, 7], [21, 7, 5, 7], [16, 30, 7, 6]]) ball(t, x, y, rx, ry, lf);
    const pt = ramp("#ffb3c6"); box(t, 6, 42, 20, 22, pt); box(t, 4, 40, 24, 4, pt);
  }, { floor: [5, 27] });
  return c;
}
