// Bản vẽ lại căn hộ của Lina (tường, sàn, cửa ra phố, cửa sổ) theo tờ tham khảo 4 (tham-khao/canh/4-can-ho.png)
// và luật vẽ chung. Vẽ lại 06/12/2026; bản cũ là drawStatic cũ trong song/phong.js, vẫn giữ nguyên.
// Giữ đúng mọi toạ độ của bản cũ: cửa ra phố x 4–44, ô kính cửa sổ WINDOW (để trống cho trời vẽ phía sau), sàn ở B.
import { R, P, E, box, inset, ball, ramp, put } from "./ve.js";

export function drawStaticNew(c, width, { RH, DX, BASE_W, B, WINDOW }) {
  const g = c.getContext("2d"), ox = Math.round((width - BASE_W) / 2);
  // ---- tường sọc: sọc đậm 6 điểm, mép phải sọc có đường bóng mảnh ----
  R(g, 0, 0, width, RH, "#ffe6d3");
  for (let x = (ox % 12 + 12) % 12; x < width; x += 12) { R(g, x, 0, 6, 150, "#ffdcc6"); R(g, x + 6, 0, 1, 150, "#fbd3bb"); R(g, x - 1, 0, 1, 150, "#fff0e4"); }
  // phào trần
  R(g, 0, 0, width, 7, "#f3c9ae"); R(g, 0, 0, width, 1, "#e8b99c"); R(g, 0, 2, width, 1, "#f8d8c2"); R(g, 0, 6, width, 1, "#ddab90"); R(g, 0, 7, width, 1, "rgba(180,110,90,.18)");
  // ốp tường dưới: nẹp trên, các ô lõm
  R(g, 0, 148, width, 14, "#f6d2bb"); R(g, 0, 147, width, 1, "#e0ad92"); R(g, 0, 148, width, 2, "#fff3ea"); R(g, 0, 150, width, 1, "#ecc0a6");
  for (let x = (ox % 40 + 40) % 40 - 40; x < width; x += 40) { R(g, x + 4, 153, 32, 1, "#e9bda3"); R(g, x + 4, 153, 1, 7, "#e9bda3"); R(g, x + 4, 159, 32, 1, "#fbe0cf"); R(g, x + 35, 153, 1, 7, "#fbe0cf"); }
  // chân tường trắng
  R(g, 0, 162, width, 5, "#fff6ee"); R(g, 0, 162, width, 1, "#ffffff"); R(g, 0, 165, width, 1, "#efdccd"); R(g, 0, 166, width, 1, "#c9967a");
  // ---- sàn ván gỗ: mỗi ván một sắc, mép trên sáng, khe tối, mạch nối so le ----
  const PL = ["#c98d5e", "#c38656", "#cf9566", "#c68a5a"];
  R(g, 0, 167, width, RH - 167, PL[0]);
  for (let y = 167, k = 0; y < RH; y += 6, k++) {
    let x = -((k * 29) % 53) - ((ox % 53) + 53) % 53, j = 0;
    while (x < width) {
      const w = 40 + ((k * 7 + j * 13) % 4) * 7, col = PL[(k + j) % PL.length];
      R(g, x, y, w, 6, col); R(g, x, y, w, 1, "#dca677"); R(g, x, y + 5, w, 1, "#a8704a"); R(g, x + w - 1, y, 1, 6, "#9c6644"); R(g, x, y + 1, 1, 4, "#d79f70");
      if ((k + j) % 3 === 0) { R(g, x + 9, y + 3, 5, 1, "#b47a4e"); }
      x += w; j++;
    }
  }
  R(g, 0, 167, width, 2, "rgba(120,60,40,.22)");   // bóng chân tường đổ xuống sàn
  g.translate(ox, 0);

  // ---- cửa ra phố: khung gỗ, cánh xanh biển có ô kính tròn, hai ô lõm, tay nắm vàng, thảm chùi chân ----
  g.save(); g.translate(4, B - 102);
  put(g, 40, 102, (t) => {
    const fr = ramp("#b07a50"), dr = ramp("#3aa3b0");
    box(t, 0, 0, 40, 102, fr); R(t, 0, 0, 40, 3, fr.l); R(t, 0, 3, 40, 1, fr.dd);
    box(t, 4, 5, 32, 97, dr); R(t, 34, 5, 2, 97, dr.d);
    inset(t, 8, 46, 24, 22, dr); inset(t, 8, 74, 24, 22, dr);
    E(t, 20.5, 26.5, 10, 10, "#e8d6c4"); E(t, 20, 26, 10, 10, "#fff6ee"); E(t, 20, 26, 7.5, 7.5, "#a8d8ea");
    E(t, 20, 26, 7, 7, "#cfeaf5"); for (let i = 0; i < 6; i++) { P(t, 16 + i, 28 - i, "#ffffff"); } P(t, 23, 29, "#ffffff");
    ball(t, 30, 58, 2.5, 2.5, ramp("#ffd86b"));
  });
  g.restore();
  g.save(); g.translate(1, B - 3);
  put(g, 46, 5, (t) => { box(t, 0, 0, 46, 5, ramp("#ff9fb8")); for (let x = 3; x < 44; x += 5) R(t, x, 2, 3, 1, "#fff0f4"); });
  g.restore();
  // túi vàng treo trên móc cạnh cửa (có bông hoa như tờ tham khảo)
  g.save(); g.translate(44, B - 94);
  put(g, 10, 22, (t) => {
    const y = ramp("#ffd86b");
    box(t, 4, 0, 2, 3, ramp("#8f5f3c")); R(t, 2, 3, 1, 6, y.d); R(t, 7, 3, 1, 6, y.d); R(t, 2, 3, 6, 1, y.d);
    box(t, 0, 9, 10, 12, y); R(t, 4, 13, 2, 2, "#ffffff"); P(t, 3, 14, "#ffffff"); P(t, 6, 14, "#ffffff"); P(t, 4, 12, "#ffffff"); P(t, 5, 15, "#ffffff"); P(t, 4, 14, "#ffb040");
  }, { drop: true });
  g.restore();
  g.translate(DX, 0);

  // ---- cửa sổ: khung trắng có viền, bậu cửa, song chữ thập; ô kính để trống ----
  const { y: wy, w: ww, h: wh } = WINDOW, wx = WINDOW.x - DX;
  g.save(); g.translate(wx - 6, wy - 6);
  put(g, ww + 12, wh + 16, (t) => {
    const fr = ramp("#fff6ee");
    box(t, 0, 0, ww + 12, wh + 12, fr); R(t, 2, 2, ww + 8, 1, fr.d);
    box(t, -3, wh + 8, ww + 18, 6, ramp("#fffaf4")); R(t, -2, wh + 13, ww + 16, 1, "#e6d2c2");
  });
  g.restore();
  g.clearRect(wx, wy, ww, wh);
  R(g, wx, wy, ww, 1, "#d9c3b0"); R(g, wx, wy, 1, wh, "#e6d2c2");
  R(g, wx + ww / 2 - 1, wy, 2, wh, "#fff6ee"); R(g, wx + ww / 2 + 1, wy, 1, wh, "#e6d2c2");
  R(g, wx, wy + 30, ww, 2, "#fff6ee"); R(g, wx, wy + 32, ww, 1, "#e6d2c2");
  g.setTransform(1, 0, 0, 1, 0, 0);
  return c;
}
