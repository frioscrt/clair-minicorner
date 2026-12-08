// 5.1b (08/12/2026): bên trong Lumis Café, Lina vào làm khách. Vẽ lại từ tờ 44 (tham-khao/chapter-2/44-trong-quan-cafe.jpg)
// theo thiet-ke/luat-ve-chung.md. Mặt tiền quán ngoài phố vẽ ở song/pho-moi.js (cafe) và song/pho.js.
// Tường vàng bơ sọc kem mảnh, chân tường ốp ván bạc hà, sàn ván gỗ mật ong, xà gỗ trên trần với 3 đèn thả hồng. Trái sang phải:
// cửa gỗ (ra phố) có chuông đồng + thảm tròn · cửa sổ lớn nhìn ra biển + bàn tròn 2 ghế · kệ đồ mang về
// · quầy chính sọc hồng–kem (lớp front): tủ bánh kính, máy pha bạc hà, [chỗ trống cho Mira], hũ tip, chuông gọi
//   trên tường: bảng phấn CLASSICS / NEW! / SEASON + kệ treo 3 hũ · góc sofa: ghế đệm hồng, bàn nhỏ bình hoa, tranh tách cà phê,
//   bảng ghim có tờ "NEW MENU".
// Hai chỗ sửa so với tờ (Clair dặn): ban tối biển trên cửa ghi CLOSED (tờ vẫn ghi OPEN); giữa máy pha và hũ tip chừa trống cho Mira đứng.
// Biển OPEN/CLOSED trên cửa và biển CLOSED trên quầy vẽ theo Mira có đứng quầy hay không (cafeSigns), không theo giờ trời.
import { RH, B } from "./phong.js";
import { R, P, E, ramp, box, inset, ball, glass, put, heart } from "./ve.js";
import { pixText, pixWidth } from "./pho.js";
import { at } from "./tiem.js";

// ---------- giờ (số tạm, chờ Clair chốt) ----------
// Cửa quán mở 7:00–21:00. Mira đứng quầy theo lịch của Mira (song/npc.js, 7:00–15:00); ngoài giờ đó quầy úp biển CLOSED,
// Lina vẫn vào ngồi được nhưng không gọi món.
export const CAFE_OPEN = 7 * 60, CAFE_CLOSE = 21 * 60;
export const isOpenCafeIn = (min) => min >= CAFE_OPEN && min < CAFE_CLOSE;

// ---------- phòng ----------
export const CFW = 800;
export const CF_WALK = [24, 776];
export const CF_IN = 48;              // đứng ngay trong cửa
export const MIRA_X = 490, MIRA_FOOT = 176;   // Mira đứng sau quầy, giữa máy pha và hũ tip
export const CF_ORDER = 436;          // chỗ Lina đứng gọi món (trước máy pha, cạnh Mira)
export const CF_SPOTS = {
  cexit:   { x0: 8,   x1: 82,  y0: 30,  go: CF_IN },
  window:  { x0: 86,  x1: 232, y0: 20,  go: 158 },
  shelf:   { x0: 238, x1: 312, y0: 24,  go: 276 },
  board:   { x0: 350, x1: 516, y0: 16, y1: 82, go: CF_ORDER },
  counter: { x0: 324, x1: 584, y0: 76,  go: CF_ORDER },
  jars:    { x0: 594, x1: 676, y0: 36, y1: 74, go: 634 },
  sofa:    { x0: 594, x1: 746, y0: 100, go: 660 },
  cork:    { x0: 680, x1: 796, y0: 16, y1: 80, go: 740 },
};
export const CF_LAMPS = [300, 432, 590];   // x đèn thả (sáng khi trời tối)

const WOOD = "#c98d5e", DWOOD = "#8f5f3c", PINK = "#ffc2d1", HOT = "#ff8fab", CREAM = "#fff6ea", BUTTER = "#ffd86b",
  MINT = "#4fb7c3", SLATE = "#4a4458", NAVY = "#3d4f86", INK = "#5a3a4a", BRASS = "#e0b040";

// tường vàng bơ sọc kem mảnh, xà trần, ốp chân tường ván bạc hà, sàn ván mật ong
function walls(g, w) {
  const y = ramp("#ffe7a6"), cr = ramp(CREAM);
  R(g, 0, 0, w, 126, y.b);
  for (let x = 6; x < w; x += 16) { R(g, x, 8, 4, 118, cr.b); R(g, x + 4, 8, 1, 118, y.l); }
  // xà gỗ trên trần
  const wd = ramp(WOOD); box(g, 0, 0, w, 8, wd, { hi: false }); R(g, 0, 8, w, 1, "rgba(120,80,60,.25)");
  for (let x = 40; x < w; x += 120) R(g, x, 2, 1, 4, wd.d);
  // nẹp chân tường + ván bạc hà dọc
  const mt = ramp(MINT);
  R(g, 0, 122, w, 5, cr.b); R(g, 0, 122, w, 1, cr.h); R(g, 0, 126, w, 1, cr.d);
  R(g, 0, 127, w, 35, mt.b);
  for (let x = 0; x < w; x += 12) { R(g, x, 127, 1, 35, mt.d); R(g, x + 1, 127, 1, 35, mt.l); }
  R(g, 0, 127, w, 2, mt.dd);
  R(g, 0, 160, w, 3, cr.d); R(g, 0, 162, w, 4, wd.d); R(g, 0, 165, w, 1, wd.o);
  // sàn ván gỗ mật ong
  const fl = ramp("#d9a066");
  R(g, 0, 166, w, RH - 166, fl.b);
  for (let yy = 166, k = 0; yy < RH; yy += 8, k++) {
    R(g, 0, yy, w, 1, fl.d); R(g, 0, yy + 1, w, 1, fl.l);
    for (let x = (k * 43) % 72; x < w; x += 72) R(g, x, yy + 1, 1, 7, fl.d);
  }
}
// đèn thả hồng; lit = trời tối, đèn bật (chỉ là mảng sáng phẳng, không toả)
function pendant(g, x, lit) {
  R(g, x, 8, 1, 6, INK);
  at(g, x - 9, 13, () => put(g, 19, 11, (t) => {
    const pk = ramp(HOT);
    R(t, 7, 0, 5, 2, pk.d);
    for (let yy = 2; yy < 9; yy++) { const hw = 3 + Math.round((yy - 2) * 0.9); R(t, 9 - hw, yy, hw * 2 + 1, 1, pk.b); P(t, 9 - hw, yy, pk.l); P(t, 9 + hw, yy, pk.d); }
    R(t, 5, 3, 2, 1, pk.h);
    R(t, 2, 9, 15, 1, pk.dd);
    R(t, 6, 10, 7, 1, lit ? "#fff3b0" : "#f6e6c8");
  }));
}
// cửa gỗ có ô kính + chuông đồng + thảm tròn
function door(g) {
  // giá chuông + chuông đồng
  const br = ramp(BRASS);
  R(g, 46, 30, 10, 2, ramp(DWOOD).b); R(g, 55, 28, 2, 6, ramp(DWOOD).b);
  at(g, 40, 32, () => put(g, 13, 12, (t) => { R(t, 5, 0, 3, 2, br.d); E(t, 6.5, 7, 5, 5, br.b); R(t, 1, 9, 12, 2, br.b); R(t, 3, 4, 2, 3, br.h); R(t, 5, 11, 3, 1, br.d); }));
  at(g, 18, 48, () => put(g, 56, 118, (t) => {
    const fr = ramp(DWOOD), d = ramp("#b07a50");
    R(t, 0, 6, 56, 112, fr.b); E(t, 28, 8, 28, 8, fr.b); R(t, 0, 6, 1, 112, fr.l);
    R(t, 4, 8, 48, 110, d.b); E(t, 28, 10, 24, 6, d.b); R(t, 4, 8, 1, 110, d.l); R(t, 51, 8, 1, 110, d.d);
    R(t, 8, 12, 40, 40, fr.d); glass(t, 10, 14, 36, 36, "#cfeaf5"); R(t, 27, 14, 2, 36, d.b);
    inset(t, 9, 58, 17, 24, d); inset(t, 30, 58, 17, 24, d); inset(t, 9, 88, 17, 24, d); inset(t, 30, 88, 17, 24, d);
    ball(t, 46, 70, 2.5, 2.5, ramp(BUTTER)); R(t, 44, 72, 4, 6, ramp(BRASS).d);
  }));
  // thảm tròn hồng có hoa
  at(g, 22, 176, () => put(g, 52, 10, (t) => { const pk = ramp(PINK); E(t, 26, 5, 26, 5, pk.d); E(t, 26, 4.5, 24, 4.5, pk.b); E(t, 26, 4.5, 18, 3, pk.l); for (const [x, c] of [[22, "#fff6ea"], [26, "#fff6ea"], [24, "#ffd86b"]]) P(t, x, x === 24 ? 4 : 3, c); }));
}
// biển treo trên kính cửa: OPEN khi Mira đứng quầy, CLOSED khi không (vẽ mỗi khung, nhỏ)
function doorSign(g, open) {
  const s = open ? "OPEN" : "CLOSED", w = pixWidth(s, 1) + 8;
  const x = 46 - (w >> 1), y = 76;
  g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 3, y); g.lineTo(46, y - 8); g.lineTo(x + w - 3, y); g.stroke();
  at(g, x, y, () => put(g, w, 11, (t) => { const c = ramp(CREAM); box(t, 0, 0, w, 11, c); pixText(t, s, 4, 3, open ? "#c0506e" : INK, 1); }, { drop: true }));
}
// cửa sổ lớn: biển + trời (ngày) / trời sao + hải đăng (tối), hộp hoa ở bậu
function bigWindow(g, night) {
  const x0 = 88, y0 = 24, w = 142, h = 96, fr = ramp("#b07a50");
  at(g, x0, y0, () => put(g, w, h, (t) => {
    box(t, 0, 0, w, h, fr);
    const panes = [[5, 5, 42], [50, 5, 42], [95, 5, 42]];
    for (const [px, py, pw] of panes) {
      const ph = h - 18;
      if (!night) {
        R(t, px, py, pw, ph, "#bfe8ff"); R(t, px, py, pw, 20, "#a8dcff");
        R(t, px, py + 50, pw, ph - 50, "#5fb6d8"); R(t, px, py + 50, pw, 1, "#d6f2ff"); R(t, px, py + 58, pw, 1, "#7cc8e4");
        for (let x = px + 3; x < px + pw - 3; x += 9) R(t, x, py + 64, 4, 1, "#8fd4ec");
      } else {
        R(t, px, py, pw, ph, "#2e3a78"); R(t, px, py, pw, 16, "#26306a");
        R(t, px, py + 50, pw, ph - 50, "#25407a"); R(t, px, py + 50, pw, 1, "#4a64a8");
        for (let x = px + 4; x < px + pw - 3; x += 10) R(t, x, py + 60, 4, 1, "#3a5a9a");
      }
    }
    if (!night) {
      // mây
      for (const [cx, cy] of [[20, 18], [70, 14], [118, 22]]) { E(t, cx, cy, 8, 3.5, "#ffffff"); E(t, cx + 5, cy - 2, 5, 3, "#ffffff"); R(t, cx - 7, cy + 2, 16, 1, "#e6f4ff"); }
      // thuyền buồm nhỏ
      R(t, 118, 47, 1, 8, "#8f5f3c"); for (let i = 0; i < 7; i++) R(t, 119, 48 + i, Math.round(i * 0.9) + 1, 1, "#fff6ea");
      for (let i = 0; i < 5; i++) R(t, 117 - Math.round(i * 0.7), 50 + i, Math.round(i * 0.7) + 1, 1, "#ffc2d1");
      R(t, 112, 55, 14, 2, "#c0506e");
    } else {
      // sao + trăng nhỏ + hải đăng xa (đèn sáng, chỉ là mảng phẳng)
      for (const [sx, sy] of [[10, 12], [30, 8], [44, 24], [58, 14], [74, 30], [86, 10], [104, 18], [128, 9], [20, 34], [64, 40]]) { P(t, sx, sy, "#fff6c8"); if ((sx + sy) % 3 === 0) { P(t, sx - 1, sy, "#d8d8ff"); P(t, sx + 1, sy, "#d8d8ff"); P(t, sx, sy - 1, "#d8d8ff"); P(t, sx, sy + 1, "#d8d8ff"); } }
      E(t, 82, 22, 4, 4, "#fff3b0"); E(t, 84, 21, 3, 3.5, "#2e3a78");
      R(t, 120, 38, 6, 17, "#e8e0f0"); R(t, 120, 42, 6, 3, "#e0485e"); R(t, 120, 49, 6, 3, "#e0485e"); R(t, 119, 34, 8, 4, "#ffe680"); R(t, 121, 31, 4, 3, "#5a3a4a");
      R(t, 112, 35, 7, 1, "#ffe680"); R(t, 127, 35, 8, 1, "#ffe680");
      R(t, 116, 55, 14, 3, "#3a4a6a");
    }
    // song cửa
    R(t, 47, 5, 3, h - 18, fr.d); R(t, 92, 5, 3, h - 18, fr.d);
    // vệt kính
    for (const px of [5, 50, 95]) for (let i = 0; i < 12; i++) P(t, px + 4 + i, 30 - i, night ? "rgba(255,255,255,.25)" : "#ffffff");
    // bậu + hộp hoa
    box(t, -3, h - 13, w + 6, 4, ramp("#d9a066"));
    const bx = ramp("#ffffff");
    R(t, 4, h - 9, w - 8, 9, ramp(PINK).b); R(t, 4, h - 9, w - 8, 1, ramp(PINK).l); R(t, 4, h - 1, w - 8, 1, ramp(PINK).d);
    for (let x = 10, i = 0; x < w - 8; x += 12, i++) {
      E(t, x + 2, h - 12, 5, 2.5, "#5cbf7a"); P(t, x - 1, h - 13, "#8ad89a");
      const c = i % 2 ? ramp(CREAM) : ramp(HOT);
      E(t, x, h - 15, 3.5, 3.5, c.b); E(t, x - 1, h - 16, 1.5, 1.5, c.h); R(t, x, h - 15, 1, 1, "#ffd86b");
    }
    void bx;
  }, { drop: true }));
}
// bàn tròn khăn kem + 2 ghế bistro bạc hà đệm hồng + tách + bánh
function windowTable(g) {
  const mt = ramp(MINT), pk = ramp(PINK);
  const chair = (x, flip) => at(g, x, 128, () => put(g, 26, 58, (t) => {
    // lưng ghế cong
    const bx = flip ? 4 : 0;
    R(t, bx + 2, 0, 18, 3, mt.b); R(t, bx + 2, 0, 18, 1, mt.l);
    E(t, bx + 11, 3, 9, 3, mt.b);
    for (const xx of [bx + 2, bx + 8, bx + 14, bx + 19]) R(t, xx, 3, 2, 26, mt.b);
    R(t, bx + 2, 3, 1, 26, mt.l);
    // đệm hồng
    E(t, 13, 31, 12, 4, pk.d); E(t, 13, 30, 12, 3.5, pk.b); R(t, 5, 28, 10, 1, pk.l); P(t, 6, 28, pk.h);
    // chân ghế
    for (const xx of [3, 21]) R(t, xx, 34, 2, 24, mt.b);
    R(t, 4, 46, 18, 2, mt.d); R(t, 3, 34, 1, 24, mt.l);
  }, { floor: [0, 26] }));
  chair(98, false); chair(194, true);
  // bàn tròn: chân gỗ + khăn kem
  at(g, 128, 132, () => put(g, 64, 54, (t) => {
    const wd = ramp(DWOOD), cr = ramp(CREAM);
    R(t, 30, 18, 5, 32, wd.b); R(t, 30, 18, 1, 32, wd.l); E(t, 32, 51, 13, 3, wd.b); R(t, 20, 50, 24, 1, wd.l);
    // khăn bàn tròn buông xuống, mép lượn
    E(t, 32, 6, 30, 6, cr.b);
    R(t, 4, 6, 56, 14, cr.b);
    for (let x = 4; x < 60; x += 8) E(t, x + 4, 20, 4, 2.5, cr.b);
    E(t, 30, 5, 24, 4, cr.h); R(t, 6, 8, 3, 10, cr.l); R(t, 54, 8, 3, 12, cr.d);
    for (let x = 10; x < 58; x += 8) R(t, x, 9, 1, 11, cr.d);
  }, { floor: [16, 48] }));
  // tách + đĩa, lát bánh dâu
  at(g, 140, 126, () => put(g, 14, 10, (t) => { const c = ramp(CREAM); R(t, 0, 8, 14, 2, c.d); R(t, 2, 2, 9, 7, c.b); R(t, 2, 2, 9, 1, "#8f5f3c"); R(t, 11, 3, 2, 4, c.b); R(t, 3, 3, 2, 4, c.h); }, { drop: true }));
  at(g, 164, 124, () => put(g, 16, 12, (t) => { const cr = ramp(CREAM), pk = ramp(PINK); R(t, 0, 10, 16, 2, cr.d); for (let yy = 2; yy < 10; yy++) R(t, 2 + Math.max(0, 8 - yy * 1), yy, 12 - Math.max(0, 8 - yy), 1, yy % 3 === 0 ? pk.b : cr.b); ball(t, 11, 2, 2, 2, ramp("#e0485e")); P(t, 11, 0, "#5cbf7a"); }, { drop: true }));
}
// kệ gỗ đồ mang về: túi giấy kraft logo sao, cốc nắp xanh, hũ ống hút, chồng cốc, chậu cây trên nóc
function takeawayShelf(g) {
  const x0 = 242, top = 40, w = 66, h = 146, wd = ramp(WOOD);
  at(g, x0, top, () => put(g, w, h, (t) => {
    box(t, 0, 0, w, h, wd); R(t, 4, 4, w - 8, h - 12, ramp("#b07a50").dd);
    for (const yy of [44, 88]) box(t, 2, yy, w - 4, 5, wd);
    box(t, 0, h - 10, w, 10, wd);
  }, { floor: [0, w] }));
  // tầng 1: 2 túi kraft logo sao
  for (const bx of [x0 + 8, x0 + 36]) at(g, bx, top + 14, () => put(g, 22, 30, (t) => {
    const kr = ramp("#d9b07a"); box(t, 0, 4, 22, 26, kr); R(t, 2, 0, 18, 4, kr.d); R(t, 0, 4, 22, 1, kr.l);
    for (let i = 0; i < 4; i++) { R(t, 9 - i, 14 + i, 4 + i * 2, 1, BUTTER); } R(t, 7, 18, 8, 2, BUTTER); R(t, 7, 20, 2, 2, BUTTER); R(t, 13, 20, 2, 2, BUTTER); P(t, 11, 13, BUTTER);
  }));
  // tầng 2: 3 cốc nắp xanh trời
  for (let i = 0; i < 3; i++) at(g, x0 + 8 + i * 18, top + 64, () => put(g, 14, 24, (t) => {
    const cp = ramp(CREAM), sk = ramp("#9fd4f5");
    R(t, 0, 0, 14, 4, sk.b); R(t, 0, 0, 14, 1, sk.l); R(t, 2, -2, 10, 2, sk.d);
    for (let yy = 4; yy < 24; yy++) { const ix = Math.round((yy - 4) * 0.1); R(t, 1 + ix, yy, 12 - ix * 2, 1, cp.b); P(t, 1 + ix, yy, cp.l); P(t, 12 - ix, yy, cp.d); }
    R(t, 2, 10, 10, 6, ramp(PINK).b); P(t, 7, 12, "#fff6ea");
  }));
  // tầng 3: hũ ống hút + chồng cốc trắng
  at(g, x0 + 8, top + 108, () => put(g, 20, 28, (t) => {
    for (const [sx, c] of [[4, "#ff8fab"], [7, "#ffffff"], [10, "#ff8fab"], [13, "#ffffff"], [15, "#ff8fab"]]) R(t, sx, 0, 2, 14, c);
    R(t, 1, 10, 18, 18, "#e6f6ff"); R(t, 1, 10, 18, 1, "#ffffff"); R(t, 2, 12, 1, 14, "#ffffff"); R(t, 1, 26, 18, 2, "#bcd8ea");
  }));
  at(g, x0 + 36, top + 102, () => put(g, 22, 34, (t) => {
    const cp = ramp(CREAM);
    for (let k = 0; k < 6; k++) { R(t, 3, k * 5, 16, 5, cp.b); R(t, 3, k * 5, 16, 1, cp.d); R(t, 3, k * 5 + 1, 2, 3, cp.h); }
    R(t, 4, 30, 14, 4, cp.d);
  }));
  // chậu cây trên nóc, lá rủ
  at(g, x0 + 16, top - 18, () => put(g, 40, 30, (t) => {
    const pt = ramp(CREAM), lf = ramp("#5cbf7a");
    E(t, 20, 8, 15, 8, lf.b); E(t, 14, 6, 6, 4, lf.l); E(t, 27, 5, 6, 4, lf.l); E(t, 20, 3, 5, 3, lf.h);
    for (const [lx, ly] of [[4, 14], [36, 16], [38, 22]]) E(t, lx, ly, 3, 2.5, lf.b);
    R(t, 34, 12, 2, 8, lf.d);
    R(t, 11, 12, 18, 6, pt.b); R(t, 13, 18, 14, 4, pt.d); R(t, 11, 12, 18, 1, pt.h);
  }));
}
// bảng phấn khung gỗ: CLASSICS / NEW! / SEASON + vẽ phấn ly nước (không có chữ dài)
function chalkboard(g) {
  const x0 = 352, y0 = 22, w = 164, h = 58;
  at(g, x0, y0, () => put(g, w, h, (t) => {
    const fr = ramp("#b07a50"), sl = ramp(SLATE);
    box(t, 0, 0, w, h, fr); R(t, 4, 4, w - 8, h - 8, sl.b); R(t, 4, 4, w - 8, 1, sl.dd); R(t, 4, 4, 1, h - 8, sl.d);
    const ch = "#fff6ea", col = [["CLASSICS", 6], ["NEW!", 62], ["SEASON", 110]];
    col.forEach(([s, x], i) => {
      const cw = i === 0 ? 52 : i === 1 ? 44 : 50, mx = x + (cw >> 1);
      pixText(t, s, mx - (pixWidth(s, 1) >> 1), 8, ch, 1);
      for (let xx = mx - 10; xx < mx + 10; xx += 2) P(t, xx, 15, i === 1 ? "#ff9fb8" : "#ffe7a6");
      if (i < 2) for (let yy = 8; yy < h - 8; yy += 3) P(t, x + cw + 2, yy, "#8a8498");
    });
    // vẽ phấn: tách cà phê bốc khói · ly trà sữa trân châu · ly kem mùa
    const cx1 = 32, cy = 26;
    R(t, cx1 - 7, cy + 6, 13, 9, ch); R(t, cx1 - 6, cy + 7, 11, 7, sl.b); R(t, cx1 - 5, cy + 8, 9, 2, "#c98d5e"); R(t, cx1 + 6, cy + 8, 2, 4, ch); R(t, cx1 - 9, cy + 15, 17, 1, ch);
    for (const sx of [cx1 - 3, cx1 + 1]) { P(t, sx, cy + 3, ch); P(t, sx + 1, cy + 1, ch); P(t, sx, cy - 1, ch); }
    const cx2 = 84;
    R(t, cx2 - 5, cy, 11, 1, ch); for (let yy = cy; yy < cy + 18; yy++) { const ix = Math.round((yy - cy) * 0.15); P(t, cx2 - 5 + ix, yy, ch); P(t, cx2 + 5 - ix, yy, ch); }
    R(t, cx2 - 4, cy + 4, 9, 6, "#ff9fb8"); for (const [bx, by] of [[cx2 - 2, cy + 13], [cx2 + 1, cy + 14], [cx2 - 1, cy + 16]]) R(t, bx, by, 2, 2, ch);
    R(t, cx2 + 1, cy - 6, 1, 7, "#ff8fab"); R(t, cx2 + 2, cy - 7, 2, 1, "#ff8fab");
    const cx3 = 135;
    for (let yy = cy + 4; yy < cy + 18; yy++) { const ix = Math.round((yy - cy - 4) * 0.2); P(t, cx3 - 6 + ix, yy, ch); P(t, cx3 + 6 - ix, yy, ch); }
    R(t, cx3 - 5, cy + 6, 11, 5, "#ffd86b");
    E(t, cx3, cy + 2, 6, 3, ch); E(t, cx3, cy, 3.5, 2.5, ch); P(t, cx3, cy - 3, "#ff8fab"); P(t, cx3 + 1, cy - 4, "#ff8fab");
    for (const [sx, sy] of [[cx3 - 10, cy + 4], [cx3 + 10, cy + 2], [cx3 + 9, cy + 10]]) { P(t, sx, sy, "#ffe7a6"); P(t, sx + 1, sy, "#ffe7a6"); }
    // gờ phấn dưới bảng
    R(t, 10, h - 4, w - 20, 2, fr.d); R(t, 20, h - 5, 6, 1, ch); R(t, 30, h - 5, 4, 1, "#ff9fb8");
  }, { drop: true }));
}
// kệ treo 3 hũ (nắp hồng, vàng, tím) + cây rủ
function jarShelf(g) {
  const wd = ramp(WOOD);
  at(g, 596, 64, () => put(g, 80, 10, (t) => { box(t, 0, 0, 80, 5, wd); R(t, 6, 5, 4, 5, wd.d); R(t, 70, 5, 4, 5, wd.d); }, { drop: true }));
  [[602, PINK, "heart"], [622, BUTTER, "leaf"], [642, "#c9b6ff", "dots"]].forEach(([x, lid, mk]) => at(g, x, 44, () => put(g, 16, 20, (t) => {
    const l = ramp(lid), gl = ramp("#e6f6ff");
    box(t, 0, 0, 16, 5, l); box(t, 1, 5, 14, 15, gl); R(t, 2, 6, 1, 12, "#ffffff");
    const fill = ramp(lid === PINK ? "#ffb0c4" : lid === BUTTER ? "#f2c070" : "#b8a4f0"); R(t, 2, 10, 12, 9, fill.b); R(t, 2, 10, 12, 1, fill.l);
    if (mk === "heart") heart(t, 5, 12, 2, "#e0485e");
    else if (mk === "leaf") { E(t, 8, 14, 3, 2, "#7ab060"); R(t, 6, 14, 5, 1, "#5a8a48"); }
    else for (const [dx, dy] of [[5, 12], [9, 13], [7, 16], [11, 16]]) R(t, dx, dy, 2, 2, "#fff6ea");
  })));
  // cây rủ ở đầu kệ
  at(g, 660, 42, () => put(g, 20, 40, (t) => {
    const lf = ramp("#5cbf7a"), pt = ramp(CREAM);
    E(t, 9, 6, 8, 5, lf.b); E(t, 7, 4, 4, 3, lf.l); R(t, 4, 10, 10, 8, pt.b); R(t, 4, 10, 10, 1, pt.h);
    for (let yy = 16; yy < 40; yy += 5) { E(t, 15 + (yy % 10 ? 1 : -1), yy, 3, 2, lf.b); P(t, 14, yy - 1, lf.l); }
    R(t, 15, 14, 1, 24, lf.d);
  }));
}
// tranh tách cà phê khung gỗ
function coffeePicture(g) {
  at(g, 686, 28, () => put(g, 30, 34, (t) => {
    const fr = ramp("#b07a50"), pp = ramp(CREAM), pk = ramp(PINK);
    box(t, 0, 0, 30, 34, fr); R(t, 3, 3, 24, 28, pp.b);
    R(t, 8, 16, 12, 9, pk.b); R(t, 8, 16, 12, 1, pk.l); R(t, 20, 18, 3, 4, pk.b); R(t, 6, 25, 18, 2, pk.d); heart(t, 12, 19, 1, "#e0485e");
    for (const sx of [11, 15]) { P(t, sx, 12, "#b07a50"); P(t, sx + 1, 10, "#b07a50"); P(t, sx, 8, "#b07a50"); }
  }, { drop: true }));
}
// bảng ghim bần: 2 tờ ghim + áp phích "NEW MENU"
function corkBoard(g) {
  at(g, 724, 22, () => put(g, 70, 56, (t) => {
    const fr = ramp("#b07a50"), ck = ramp("#d9a066");
    box(t, 0, 0, 70, 56, fr); R(t, 4, 4, 62, 48, ck.b);
    for (const [dx, dy] of [[8, 40], [20, 10], [33, 46], [48, 8], [60, 44], [12, 26]]) P(t, dx, dy, ck.d);
    // 2 tờ ghim
    R(t, 8, 8, 18, 16, "#fff6ea"); R(t, 10, 12, 12, 1, "#d6c4b4"); R(t, 10, 15, 10, 1, "#d6c4b4"); R(t, 10, 18, 12, 1, "#d6c4b4"); R(t, 16, 6, 3, 3, "#e0485e");
    R(t, 12, 30, 14, 14, "#ffe7a6"); R(t, 14, 34, 9, 1, "#d9b070"); R(t, 14, 37, 7, 1, "#d9b070"); R(t, 18, 28, 3, 3, "#4fb7c3");
    // áp phích NEW MENU
    R(t, 32, 8, 32, 40, "#fff6ea"); R(t, 32, 8, 32, 1, "#ffffff"); R(t, 63, 8, 1, 40, "#efe0d0");
    pixText(t, "NEW", 48 - (pixWidth("NEW", 1) >> 1), 13, "#c0506e", 1); pixText(t, "MENU", 48 - (pixWidth("MENU", 1) >> 1), 21, "#c0506e", 1);
    heart(t, 44, 32, 3, "#ff8fab", "#ffffff");
    R(t, 47, 5, 3, 3, "#c9b6ff");
  }, { drop: true }));
}
// ghế sofa đệm hồng caro + bàn nhỏ bình hoa
function sofaCorner(g) {
  at(g, 594, 130, () => put(g, 108, 56, (t) => {
    const wd = ramp(WOOD), pk = ramp(PINK);
    // tựa lưng + tay vịn gỗ
    box(t, 0, 16, 12, 30, wd); box(t, 96, 16, 12, 30, wd);
    box(t, 8, 0, 92, 30, pk);
    for (let x = 14; x < 96; x += 10) R(t, x, 2, 4, 26, pk.l);
    for (let y = 6; y < 28; y += 10) R(t, 10, y, 88, 3, pk.l);
    // đệm ngồi
    box(t, 10, 28, 88, 14, pk); R(t, 10, 28, 88, 2, pk.h); for (let x = 16; x < 96; x += 10) R(t, x, 30, 4, 10, pk.l);
    R(t, 10, 41, 88, 1, pk.dd);
    // chân gỗ
    box(t, 2, 42, 104, 6, wd); R(t, 6, 48, 4, 8, wd.d); R(t, 98, 48, 4, 8, wd.d);
  }, { floor: [0, 108] }));
  // 2 gối: hồng caro + kem
  at(g, 610, 132, () => put(g, 24, 20, (t) => { const pk = ramp(HOT); box(t, 0, 0, 24, 20, pk); for (let x = 3; x < 22; x += 6) R(t, x, 1, 3, 18, pk.l); for (let y = 3; y < 18; y += 6) R(t, 1, y, 22, 3, pk.l); }));
  at(g, 664, 134, () => put(g, 22, 18, (t) => { const cr = ramp(CREAM); box(t, 0, 0, 22, 18, cr); R(t, 3, 3, 6, 2, cr.h); }));
  // bàn nhỏ tròn + bình hoa
  at(g, 708, 140, () => put(g, 34, 46, (t) => {
    const wd = ramp(WOOD);
    E(t, 17, 3, 17, 3, wd.b); R(t, 0, 3, 34, 3, wd.b); R(t, 0, 3, 34, 1, wd.l); R(t, 0, 6, 34, 1, wd.d);
    R(t, 15, 7, 4, 33, wd.b); R(t, 15, 7, 1, 33, wd.l); E(t, 17, 43, 10, 3, wd.b);
  }, { floor: [6, 30] }));
  at(g, 712, 112, () => put(g, 26, 28, (t) => {
    const gl = ramp("#e6f6ff");
    R(t, 9, 16, 9, 12, gl.b); R(t, 10, 17, 1, 9, "#ffffff"); R(t, 9, 27, 9, 1, gl.d);
    R(t, 12, 10, 1, 8, "#5cbf7a"); R(t, 15, 8, 1, 10, "#5cbf7a");
    for (const [fx, fy, c] of [[6, 6, HOT], [13, 3, PINK], [20, 6, HOT], [10, 11, PINK], [18, 12, "#ffffff"]]) { const r = ramp(c); E(t, fx, fy, 3, 3, r.b); P(t, fx, fy, "#ffd86b"); P(t, fx - 1, fy - 1, r.h); }
  }));
}
// quầy chính (lớp front): mặt gỗ, thân sọc hồng–kem, chân gỗ
function counterFront(g) {
  const x0 = 326, w = 256, top = 116, wd = ramp(WOOD), pk = ramp(PINK), cr = ramp(CREAM);
  at(g, x0, top, () => put(g, w, 68, (t) => {
    box(t, -4, 0, w + 8, 8, wd); R(t, -4, 1, w + 8, 1, wd.h);
    for (let x = 0; x < w; x += 16) { R(t, x, 8, 8, 52, pk.b); R(t, x + 8, 8, 8, 52, cr.b); R(t, x, 8, 1, 52, pk.l); R(t, x + 15, 8, 1, 52, cr.d); }
    R(t, 0, 8, w, 2, "rgba(120,60,80,.18)");
    R(t, w - 3, 8, 3, 52, pk.dd);
    box(t, -2, 60, w + 4, 8, wd);
  }, { floor: [0, w] }));
}
// đồ trên mặt quầy (lớp front, đặt trên y 116): tủ bánh kính, máy pha bạc hà, hũ tip, chuông gọi. Chừa trống 462–518 cho Mira.
function counterTop(g) {
  // tủ bánh kính: bánh sừng bò, bánh kem dâu, hộp macaron
  at(g, 332, 86, () => put(g, 86, 30, (t) => {
    const wd = ramp(WOOD), cr = ramp(CREAM);
    E(t, 43, 6, 43, 6, "#dff2fa"); R(t, 0, 6, 86, 20, "#dff2fa"); R(t, 0, 26, 86, 4, wd.b); R(t, 0, 26, 86, 1, wd.l);
    R(t, 2, 22, 82, 4, cr.b);
    // bánh sừng bò
    const cs = ramp("#f2b45a"); for (let i = 0; i < 5; i++) E(t, 8 + i * 4, 17 - (i === 2 ? 2 : i === 1 || i === 3 ? 1 : 0), 3.5, 4 - Math.abs(2 - i) * 0.5, i % 2 ? cs.l : cs.b); R(t, 6, 21, 18, 1, cs.d);
    // bánh kem dâu (lát tam giác)
    for (let yy = 12; yy < 22; yy++) { const ww = Math.round((yy - 10) * 1.8); R(t, 50 - ww, yy, ww, 1, (yy - 12) % 4 === 1 ? ramp(PINK).b : cr.b); }
    R(t, 32, 21, 18, 1, cr.d); ball(t, 46, 11, 2, 2, ramp("#e0485e")); P(t, 46, 8, "#5cbf7a");
    // hộp macaron
    R(t, 58, 12, 24, 10, ramp(PINK).d); R(t, 59, 13, 22, 8, "#fff6ea");
    for (const [mx, c] of [[61, "#ffb0c4"], [66, "#bfe8a6"], [71, "#c9b6ff"], [76, "#ffe08a"]]) { R(t, mx, 14, 4, 6, c); R(t, mx, 16, 4, 1, "#fff6ea"); }
    // vệt kính
    for (let i = 0; i < 8; i++) { P(t, 6 + i, 12 - i, "#ffffff"); P(t, 60 + i, 13 - i, "#ffffff"); }
    R(t, 0, 4, 86, 1, "#ffffff");
  }, { drop: true }));
  // máy pha bạc hà dễ thương + 2 tách trên nóc
  at(g, 422, 80, () => put(g, 36, 36, (t) => {
    const mt = ramp("#7fd0c4"), st = ramp("#c8ccd8"), cr = ramp(CREAM);
    R(t, 6, 0, 10, 6, cr.b); R(t, 6, 0, 10, 1, cr.h); R(t, 19, 0, 10, 6, cr.b); R(t, 19, 0, 10, 1, cr.h);
    box(t, 0, 6, 36, 16, mt);
    for (const dx of [8, 16, 24]) { E(t, dx + 1, 13, 2.5, 2.5, cr.b); P(t, dx + 1, 13, "#5a3a4a"); }
    box(t, 2, 22, 32, 10, st); R(t, 8, 22, 4, 4, st.d); R(t, 22, 22, 4, 4, st.d);
    R(t, 4, 30, 28, 2, st.dd);
    box(t, 0, 32, 36, 4, mt);
  }, { drop: true }));
  // hũ tip có tim
  at(g, 522, 98, () => put(g, 18, 18, (t) => {
    const gl = ramp("#e6f6ff");
    R(t, 2, 0, 14, 3, ramp(PINK).b); box(t, 1, 3, 16, 15, gl); R(t, 3, 4, 1, 12, "#ffffff");
    pixText(t, "TIP", 4, 6, "#c0506e", 1); heart(t, 6, 12, 2, "#ff8fab");
  }));
  // chuông gọi đồng
  at(g, 550, 104, () => put(g, 20, 12, (t) => {
    const br = ramp(BRASS); R(t, 9, 0, 2, 2, br.d); E(t, 10, 7, 8, 6, br.b); R(t, 2, 7, 16, 1, br.b); E(t, 7, 4, 3, 2, br.h); R(t, 0, 9, 20, 3, ramp(WOOD).b); R(t, 0, 9, 20, 1, ramp(WOOD).l);
  }, { drop: true }));
}
// biển CLOSED dựng trên quầy (khi Mira không đứng quầy): đứng vào chỗ trống của Mira
function counterClosed(g) {
  at(g, 470, 96, () => put(g, 42, 20, (t) => {
    const wd = ramp("#b07a50"), cr = ramp(CREAM);
    R(t, 4, 16, 4, 4, wd.d); R(t, 34, 16, 4, 4, wd.d);
    box(t, 0, 0, 42, 17, wd); R(t, 2, 2, 38, 13, cr.b); R(t, 2, 2, 38, 1, cr.h);
    pixText(t, "CLOSED", 21 - (pixWidth("CLOSED", 1) >> 1), 6, INK, 1);
  }, { drop: true }));
}

// ---------- lớp tĩnh ----------
// { back, front } cho ngày hoặc tối (night: cửa sổ trời sao + hải đăng, đèn thả bật)
export function drawCafeRoom(night) {
  const back = document.createElement("canvas"); back.width = CFW; back.height = RH;
  const g = back.getContext("2d");
  walls(g, CFW);
  for (const x of CF_LAMPS) pendant(g, x, night);
  door(g);
  bigWindow(g, night);
  windowTable(g);
  takeawayShelf(g);
  chalkboard(g);
  jarShelf(g);
  coffeePicture(g);
  corkBoard(g);
  sofaCorner(g);
  const front = document.createElement("canvas"); front.width = CFW; front.height = RH;
  const f = front.getContext("2d");
  counterFront(f);
  counterTop(f);
  return { back, front };
}
// biển cửa + biển quầy theo việc Mira có đứng quầy không: { door, counter } canvas cỡ phòng, vẽ đè lên back / front
export function cafeSigns(open) {
  const d = document.createElement("canvas"); d.width = 100; d.height = RH;
  doorSign(d.getContext("2d"), open);
  const c = document.createElement("canvas"); c.width = CFW; c.height = RH;
  if (!open) counterClosed(c.getContext("2d"));
  return { door: d, counter: c };
}
// đèn thả bật: mảng sáng phẳng dưới chao (không toả, không chuyển màu)
export function drawCafeLamps(g, cam, k) {
  if (k <= 0) return;
  g.fillStyle = `rgba(255,243,176,${Math.min(1, k)})`;
  for (const x of CF_LAMPS) { g.fillRect(x - 3 - cam, 23, 7, 2); g.fillRect(x - 1 - cam, 25, 3, 1); }
}
