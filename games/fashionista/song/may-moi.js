// Bản vẽ lại phòng may theo tờ tham khảo 7 (tham-khao/canh-2/7-phong-may.jpg) và luật vẽ chung. Vẽ lại 06/12/2026.
// Bản cũ là drawSewing trong song/may.js, giữ nguyên (chọn ở Menu > Hình cảnh).
// Giữ đúng vùng chạm của SEW_SPOTS: cửa 2–46, kệ vải 60–190, bàn máy may 206–330, ma-nơ-canh 352–396 (tâm 374),
// bảng ghim 428–502 y 26–82, bàn cắt 420–548, bàn ủi 570–646; đèn bàn ở x 227 (drawSewingLight), đèn trần 126 và 484.
import { R, P, E, box, inset, ball, ramp, glass, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { RH, B } from "./phong.js";
import { at, herring, wall, pendant } from "./nha-moi.js";

const COLS = { cotton: "#fffaf2", denim: "#5d84c8", lace: "#ffd6e2", silk: "#c9b6ff", wool: "#e0a070", tulle: "#bfe3f0" };
const KINDS = Object.keys(COLS);

function tag(g, text, cx, y, col) {
  const tw = pixWidth(text, 1);
  at(g, Math.round(cx - tw / 2) - 5, y, tw + 10, 13, (t) => { const c = ramp("#fff6ea"); box(t, 0, 0, tw + 10, 13, c); pixText(t, text, 5, 4, col, 1); }, { drop: true });
}
// cuộn vải tròn đứng trên kệ (tờ: cuộn vải nhìn ngang, đầu cuộn tròn), có hoạ tiết theo loại
function roll(t, kind, x, y, w, h) {
  const r = ramp(COLS[kind]);
  box(t, x, y, w, h, r); R(t, x, y + 2, w, 2, r.l); R(t, x, y + h - 3, w, 2, r.d);
  if (kind === "denim") for (let i = 3; i < w - 3; i += 4) R(t, x + i, y + 4, 1, h - 8, r.d);
  if (kind === "lace") for (let i = 3; i < w - 3; i += 6) { E(t, x + i + 1.5, y + h / 2, 2, 2, "#ffffff"); }
  if (kind === "silk") { R(t, x + 4, y + 5, w - 12, 1, r.h); R(t, x + 7, y + 8, w - 18, 1, r.h); }
  if (kind === "wool") for (let i = 2; i < w - 2; i += 6) { R(t, x + i, y + 3, 1, h - 6, r.d); R(t, x, y + (h >> 1), w, 1, r.d); }
  if (kind === "tulle") for (let j = 4; j < h - 3; j += 3) for (let i = 2 + (j % 2); i < w - 2; i += 3) P(t, x + i, y + j, "#ffffff");
  if (kind === "cotton") for (let i = 4; i < w - 4; i += 7) R(t, x + i, y + 6, 3, 3, "#ffc2d1");
  E(t, x + w, y + h / 2, 4, h / 2, r.d); E(t, x + w, y + h / 2, 2, 3, "#8a6a52");
}

export function drawSewingNew(SEWW) {
  const c = document.createElement("canvas"); c.width = SEWW; c.height = RH;
  const g = c.getContext("2d");
  herring(g, 0, SEWW);
  wall(g, 0, SEWW, "#ffe8ef", "dots", "#ffd6e0", "#ff9fb8");
  // thảm tròn hồng giữa phòng
  at(g, 200, B - 2, 136, 12, (t) => { const p = ramp("#ffb3c6"); E(t, 68, 6, 68, 6, p.b); E(t, 68, 6, 60, 4, p.l); for (let i = 10; i < 130; i += 8) P(t, i, 6, p.h); }, { outline: false });
  // dây cờ đuôi nheo
  for (let x = 56; x < SEWW - 10; x += 14) {
    const col = ["#ffd36b", "#9fd0f0", "#c9b6ff", "#7fd3b8", "#ff9fb8"][(x / 14) % 5 | 0], yy = 12 + Math.round(Math.sin(x / 40) * 2), r = ramp(col);
    R(g, x, yy, 14, 1, "#c96a86"); for (let j = 0; j < 7; j++) { R(g, x + 1 + j, yy + 1 + j, 12 - 2 * j, 1, j < 2 ? r.l : r.b); P(g, x + 12 - j, yy + 1 + j, r.d); }
  }
  pendant(g, 126); pendant(g, 484);

  // cửa về phòng thay đồ: khung trắng, cánh hồng, ống chỉ + kéo, bảng SEWING
  at(g, 4, B - 102, 40, 102, (t) => {
    const fr = ramp("#fffaf2"), d = ramp("#ffaac2");
    box(t, 0, 0, 40, 102, fr); box(t, 4, 5, 32, 97, d); R(t, 34, 5, 2, 97, d.d);
    inset(t, 8, 52, 24, 40, d); ball(t, 30, 56, 2.5, 2.5, ramp("#ffd86b"));
    const sp = ramp("#e0485e"), cr = ramp("#f6e6d6"); box(t, 9, 14, 12, 3, cr); box(t, 10, 17, 10, 14, sp); box(t, 9, 31, 12, 3, cr);
    const gd = ramp("#e9b949"); E(t, 26, 36, 3, 3, gd.b); E(t, 31, 36, 3, 3, gd.b);
    for (let i = 0; i < 10; i++) { P(t, 27 + Math.round(i * 0.3), 33 - i, "#b8bfcf"); P(t, 30 - Math.round(i * 0.3), 33 - i, "#dfe3ee"); }
  });
  at(g, 1, B - 3, 46, 5, (t) => box(t, 0, 0, 46, 5, ramp("#c9b6ff")));
  tag(g, "SEWING", 24, B - 120, "#e8607e");

  // ===== kệ vải gỗ 3 tầng, mỗi tầng 2 cuộn =====
  at(g, 60, B - 138, 130, 138, (t) => {
    const wd = ramp("#b07a50"), bk = ramp("#f6e6d6");
    box(t, 0, 0, 130, 138, wd); R(t, 5, 6, 120, 128, bk.b); R(t, 5, 6, 120, 2, bk.dd); R(t, 5, 6, 2, 128, bk.d);
    KINDS.forEach((k, i) => { const row = i >> 1, col = i % 2; roll(t, k, 9 + col * 58, 12 + row * 40, 46, 24); });
    for (let r = 0; r < 3; r++) { box(t, 0, 38 + r * 40, 130, 5, wd); }
    box(t, -2, 132, 134, 6, wd);
  }, { floor: [2, 128] });
  tag(g, "FABRIC", 108, B - 154, "#3d8f7a");
  at(g, 150, B - 156, 24, 14, (t) => { const y = ramp("#ffd86b"); box(t, 0, 0, 24, 14, y); ball(t, 5, 7, 3, 3, ramp("#e9a830")); pixText(t, "20", 10, 4, "#5a3a4a", 1); }, { drop: true });
  // giỏ mây vải vụn
  at(g, 190, B - 26, 26, 26, (t) => {
    const b = ramp("#d9a066");
    for (const [dx, k] of [[2, "lace"], [9, "denim"], [16, "silk"]]) box(t, dx + 1, 0, 8, 10, ramp(COLS[k]));
    box(t, 0, 8, 26, 18, b); for (let x = 3; x < 24; x += 4) R(t, x, 10, 1, 15, b.d); for (let y = 13; y < 25; y += 4) R(t, 1, y, 24, 1, b.l);
  }, { floor: [2, 24] });

  // ===== giá ống chỉ trên tường =====
  at(g, 218, 26, 100, 42, (t) => {
    const wd = ramp("#c98d5e"); box(t, 0, 0, 100, 42, wd); R(t, 3, 3, 94, 36, wd.l);
    box(t, 2, 18, 96, 3, wd); box(t, 2, 37, 96, 3, wd);
    ["#e0485e", "#ff9fb8", "#ffd36b", "#7fd3b8", "#5d84c8", "#c77dff", "#fffaf2", "#3fae86", "#ff8a5a", "#9f8be0", "#8f5f3c", "#9fd0f0"].forEach((col, i) => {
      const x = 6 + (i % 6) * 15, y = 4 + Math.floor(i / 6) * 19, r = ramp(col), cr = ramp("#f6e6d6");
      box(t, x, y, 11, 2, cr); box(t, x + 1, y + 2, 9, 10, r); box(t, x, y + 12, 11, 2, cr);
    });
  }, { drop: true });
  // ===== bàn máy may trắng + máy hồng LUMI, đèn tím, gối kim =====
  at(g, 206, B - 52, 124, 52, (t) => {
    const w = ramp("#fffaf4");
    box(t, 0, 0, 124, 7, w); box(t, 4, 7, 5, 45, w, { hi: false }); box(t, 115, 7, 5, 45, w, { hi: false });
    box(t, 70, 7, 46, 14, w); inset(t, 74, 9, 18, 10, w); inset(t, 95, 9, 18, 10, w); ball(t, 83, 14, 1.5, 1.5, ramp("#ffd86b")); ball(t, 104, 14, 1.5, 1.5, ramp("#ffd86b"));
  }, { floor: [2, 122] });
  const MX = 228, MY = B - 52;
  at(g, MX - 6, MY - 60, 98, 60, (t) => {
    const p = ramp("#ffb3c6"), dk = ramp("#ff8fab");
    box(t, 4, 50, 84, 10, dk);
    box(t, 60, 14, 24, 38, p); box(t, 10, 12, 76, 16, p); box(t, 10, 12, 16, 30, p);
    R(t, 18, 42, 2, 8, "#b8bfcf"); R(t, 18, 49, 2, 2, "#8a90a4");
    ball(t, 90, 30, 6, 10, ramp("#e88aa4"));
    box(t, 32, 16, 26, 8, ramp("#fff6ea")); pixText(t, "LUMI", 35, 18, "#e8607e", 1); heart(t, 52, 17, 1, "#ff8fab");
    R(t, 46, 4, 2, 8, "#b8bfcf"); box(t, 42, 0, 10, 5, ramp("#e0485e"));
    box(t, 0, 46, 32, 4, ramp("#9fd0f0"));
  });
  // đèn kẹp bàn tím (đèn sáng ở x 227)
  at(g, 210, MY - 40, 24, 40, (t) => { const l = ramp("#a99ae6"); box(t, 3, 8, 3, 32, l, { hi: false }); box(t, 3, 6, 12, 3, l); E(t, 17, 6, 7, 5, l.b); E(t, 15, 4, 3, 2, l.l); R(t, 12, 10, 10, 1, "#fff4d0"); });
  // gối cắm kim đỏ
  at(g, 312, MY - 10, 14, 10, (t) => { const r = ramp("#e0485e"); ball(t, 7, 6, 6, 4, r); for (const [x, c2] of [[3, "#ffd36b"], [7, "#9fd0f0"], [10, "#ffffff"]]) { R(t, x, 0, 1, 4, "#b8bfcf"); P(t, x, 0, c2); } });
  // ghế đẩu vàng
  at(g, 254, B - 28, 30, 28, (t) => { const y = ramp("#ffd86b"), w = ramp("#c98d5e"); E(t, 15, 3, 15, 3, y.b); box(t, 1, 3, 28, 4, y); box(t, 4, 7, 3, 21, w, { hi: false }); box(t, 23, 7, 3, 21, w, { hi: false }); R(t, 6, 18, 18, 2, w.d); }, { floor: [3, 27] });

  // ===== ma-nơ-canh với váy hồng may dở, thước dây vàng =====
  const FX = 374;
  at(g, FX - 24, B - 136, 48, 136, (t) => {
    const cx = 24, wd = ramp("#a8704a"), body = ramp("#f3e7d9"), d = ramp("#ffb3c6"), tp = ramp("#ffd86b");
    box(t, cx - 1, 84, 3, 50, wd, { hi: false }); E(t, cx, 134, 12, 2, wd.b); box(t, cx - 10, 132, 21, 4, wd);
    R(t, cx - 1, 0, 3, 6, wd.b); ball(t, cx, 2, 3, 2, wd);
    box(t, cx - 4, 6, 9, 6, body);
    E(t, cx, 26, 14, 16, body.b); E(t, cx - 3, 22, 7, 8, body.l);
    // áo ôm hồng + chân váy hai tầng
    E(t, cx, 30, 14, 13, d.b); R(t, cx - 12, 28, 24, 22, d.b); R(t, cx - 6, 16, 12, 3, d.l); E(t, cx - 4, 28, 4, 8, d.l);
    for (let j = 0; j < 34; j++) { const hw = 12 + Math.round(j * 0.55); R(t, cx - hw, 50 + j, hw * 2, 1, j > 20 ? "#ffd0dc" : d.b); P(t, cx - hw, 50 + j, d.l); R(t, cx + hw - 3, 50 + j, 3, 1, d.d); }
    for (let x = cx - 28; x < cx + 28; x += 6) E(t, x + 3, 84, 3, 2, "#ffd0dc");
    for (let x = cx - 18; x < cx + 18; x += 4) R(t, x, 70, 2, 1, "#ffffff");
    R(t, cx - 9, 12, 2, 26, tp.b); R(t, cx + 8, 12, 2, 18, tp.b); R(t, cx - 9, 11, 19, 2, tp.b); for (let y = 14; y < 36; y += 3) P(t, cx - 9, y, "#5a3a4a");
    for (const [dx, dy] of [[-8, 34], [6, 38], [-2, 56], [9, 62]]) { R(t, cx + dx, dy, 1, 4, "#b8bfcf"); P(t, cx + dx, dy - 1, "#ffd36b"); }
  }, { floor: [10, 38] });

  // ===== bảng ghim gỗ: hai phác thảo + bản vẽ xanh có sao (món rất hiếm) =====
  at(g, 430, 28, 70, 50, (t) => {
    const wd = ramp("#c98d5e"), ck = ramp("#e8c9a8");
    box(t, 0, 0, 70, 50, wd); R(t, 4, 4, 62, 42, ck.b); for (let x = 6; x < 64; x += 5) P(t, x, 6 + (x % 3) * 12, ck.d);
    const sk = (x, y, col, k) => { const p = ramp("#fffaf2"); box(t, x, y, 16, 22, p); ball(t, x + 8, y, 1.5, 1.5, ramp("#e0485e"), false); const r = ramp(col);
      if (k) { R(t, x + 6, y + 6, 4, 5, r.b); for (let j = 0; j < 8; j++) R(t, x + 6 - (j >> 1), y + 11 + j, 4 + (j & ~1), 1, r.b); } else { R(t, x + 5, y + 6, 6, 6, r.b); R(t, x + 5, y + 12, 2, 7, "#5d84c8"); R(t, x + 9, y + 12, 2, 7, "#5d84c8"); } };
    sk(7, 9, "#ff9fb8", 1); sk(26, 13, "#7fd3b8", 0);
    const bp = ramp("#4f7fcc"); box(t, 46, 6, 20, 28, bp); for (let y = 10; y < 32; y += 4) R(t, 48, y, 16, 1, bp.l);
    for (let j = 0; j < 12; j++) R(t, 56 - (j >> 1), 12 + j, 2 + (j >> 1) * 2, 1, "#ffffff");
    const st = ramp("#ffd86b"); R(t, 59, 24, 5, 5, st.b); R(t, 60, 23, 3, 7, st.b); R(t, 58, 25, 7, 3, st.b);
  }, { drop: true });
  tag(g, "PATTERN", 465, 14, "#3d6fb8");

  // ===== bàn cắt gỗ: sổ mẫu mở, kéo hồng, thước, 3 hộp đựng dưới gầm =====
  at(g, 420, B - 54, 128, 54, (t) => {
    const wd = ramp("#c98d5e");
    box(t, 0, 0, 128, 7, wd); box(t, 5, 7, 5, 47, wd, { hi: false }); box(t, 118, 7, 5, 47, wd, { hi: false }); box(t, 10, 32, 108, 3, wd);
    for (const [i, col] of [[0, "#9fd0f0"], [1, "#ffc2d1"], [2, "#ffe08a"]]) { const r = ramp(col); box(t, 13 + i * 35, 37, 32, 17, r); R(t, 13 + i * 35, 41, 32, 1, r.d); box(t, 26 + i * 35, 44, 6, 2, ramp("#fffaf4")); }
    box(t, 4, -3, 44, 3, ramp("#ffd86b")); for (let x = 6; x < 46; x += 4) P(t, x, -2, "#7a5a20");
  }, { floor: [2, 126] });
  at(g, 480, B - 74, 54, 18, (t) => {
    const p = ramp("#fffaf2"), cv = ramp("#e88aa4");
    box(t, 0, 12, 54, 4, cv);
    for (let i = 0; i < 25; i++) { R(t, i, 2 + Math.round(i * 0.08), 1, 11 - Math.round(i * 0.08), i ? p.b : p.d); R(t, 53 - i, 2 + Math.round(i * 0.08), 1, 11 - Math.round(i * 0.08), i ? p.l : p.d); }
    R(t, 26, 3, 2, 10, cv.d);
    for (let y = 5; y < 12; y += 3) { R(t, 4, y, 16, 1, "#d8c6f0"); R(t, 32, y, 16, 1, "#d8c6f0"); }
    box(t, 7, 4, 6, 7, ramp("#ff9fb8")); box(t, 38, 4, 6, 7, ramp("#7fd3b8"));
  });
  tag(g, "PATTERNS", 506, B - 92, "#9f8be0");
  at(g, 532, B - 62, 18, 8, (t) => { const pk = ramp("#ff8fab"); E(t, 13, 2, 3, 2, pk.b); E(t, 13, 6, 3, 2, pk.b); R(t, 0, 3, 11, 1, "#8a90a4"); R(t, 0, 4, 11, 1, "#dfe3ee"); });

  // ===== bàn ủi caro hồng + bàn là bạc hà có hơi nước =====
  at(g, 570, B - 82, 78, 82, (t) => {
    const p = ramp("#ffc2d1"), m = ramp("#c9cfdc");
    for (let i = 0; i < 70; i++) { const y = 24 + (i < 10 ? Math.round((10 - i) / 2) : 0); R(t, 4 + i, y, 1, 6, ((i >> 2) % 2) ? p.b : "#fff6ea"); }
    R(t, 4, 29, 70, 1, p.d);
    for (let i = 0; i < 52; i++) { P(t, 22 + Math.round(i * 0.5), 30 + i, m.b); P(t, 50 - Math.round(i * 0.5), 30 + i, m.d); R(t, 22 + Math.round(i * 0.5) + 1, 30 + i, 1, 1, m.l); }
    const ir = ramp("#7fd3b8"); box(t, 46, 12, 22, 9, ir); E(t, 46, 16, 4, 4, ir.b); box(t, 50, 6, 12, 4, ir); box(t, 44, 20, 26, 3, ramp("#dfe3ee"));
    for (const [x, y] of [[52, 0], [56, -4], [53, -8]]) R(t, x, y + 4, 2, 2, "#ffffff");
  }, { floor: [16, 60] });
  // cây xanh trong chậu trắng ở góc phải
  at(g, SEWW - 30, B - 52, 28, 52, (t) => {
    const lf = ramp("#5cbf7a");
    for (const [x, y, r] of [[8, 20, 7], [18, 14, 8], [14, 6, 6], [6, 10, 5], [21, 26, 6]]) ball(t, x, y, r, r - 1, lf);
    R(t, 13, 24, 2, 12, ramp("#3f9e55").b);
    const w = ramp("#fffaf4"); box(t, 4, 34, 20, 18, w); box(t, 2, 32, 24, 4, w);
  }, { floor: [3, 25] });
  return c;
}
