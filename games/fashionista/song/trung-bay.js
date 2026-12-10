// Phòng trưng bày ảnh trong Maple House (sau Đợt 1 nhiệm vụ). Cửa "GALLERY" trong phòng thay đồ dẫn vào
// một hành lang cuộn ngang: 10 khung ảnh trên tường, mỗi khung là ảnh đẹp nhất của một buổi chụp với Kai.
// Khung theo số sao: 1 sao gỗ, 2 sao bạc, 3 sao vàng có nơ. Buổi đã mở chưa chụp: khung trống có máy ảnh;
// buổi chưa mở: khung xám dấu "?". Dưới mỗi khung là bảng số buổi + sao, dây nhung chắn như bảo tàng.
// Sau bục máy ảnh của Kai (chạm mở Menu > Buổi chụp): kệ kỷ niệm L.10 (song/ke-ky-niem.js, 10/12/2026) rồi chậu cây cuối phòng.
// Ảnh do index.html vẽ (cần drawLina) rồi đưa vào drawGallery dưới dạng canvas PW×PH.
import { skyAt } from "./dong-ho.js";
import { sunMin } from "./lich.js";
import { RH, B } from "./phong.js";
import { R, pixText, pixWidth } from "./pho.js";
import { artOf } from "./ban-ve.js";
import { drawGalleryNew } from "./trung-bay-moi.js";
import { SHELF_END, shelfItems, drawShelf, drawShelfLight } from "./ke-ky-niem.js";

export const GALW = SHELF_END;                  // 10/12: nối dài từ 860 để có chỗ cho kệ kỷ niệm
export const GAL_WALK = [24, GALW - 24];
export const GAL_IN = 28;                       // vào phòng thì đứng cạnh cửa
export const FRAME0 = 74, FRAME_STEP = 72;      // mép trái ảnh thứ i = FRAME0 + i * FRAME_STEP
export const FW = 60, FH = 75, FY = 36;         // ảnh trên tường = nửa cỡ ảnh thật (120×150); chừa chỗ cho đồng hồ, nút ở trên
export const frameX = (i) => FRAME0 + i * FRAME_STEP;
export const CAMERA_X = 812;
export const GAL_SPOTS = {
  gexit:  { x0: 2, x1: 46, y0: B - 104, go: GAL_IN },
  camera: { x0: CAMERA_X - 16, x1: CAMERA_X + 16, y0: B - 70, go: CAMERA_X - 26 },
};
// khung thứ mấy ở chỗ chạm (toạ độ phòng), -1 nếu không trúng
export function frameAt(wx, ry, n = 10) {
  if (ry < FY - 8 || ry > FY + FH + 34) return -1;
  for (let i = 0; i < n; i++) { const x = frameX(i); if (wx >= x - 6 && wx <= x + FW + 6) return i; }
  return -1;
}
export const frameGo = (i) => frameX(i) + FW / 2;

const FRAME_COL = {
  1: ["#a8704a", "#c4895d", "#7a4e30"],     // gỗ
  2: ["#b8bfcf", "#e6eaf2", "#8a90a4"],     // bạc
  3: ["#e9b949", "#fff0a8", "#b98a22"],     // vàng
};
function O(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }
// ngôi sao pixel 5×5
const STAR = ["00100", "01110", "11111", "01110", "01010"];
export function pixStar(g, x, y, c) { STAR.forEach((row, j) => [...row].forEach((b, i) => { if (b === "1") R(g, x + i, y + j, 1, 1, c); })); }

// entries[i] = { state: "locked" | "empty" | "photo", stars, photo (canvas PW×PH khi state = "photo") }
// ver: "new" = bản vẽ lại 06/12 (song/trung-bay-moi.js), "old" = bản cũ bên dưới (giữ nguyên, chọn ở Menu > Hình cảnh)
// shelf: danh sách món trên kệ kỷ niệm (shelfItems ở song/ke-ky-niem.js); bỏ trống = kệ chưa có gì
export function drawGallery(entries, totalStars = 0, ver = artOf("gallery"), shelf = shelfItems()) {
  const c = drawGalleryBase(entries, totalStars, ver);
  drawShelf(c.getContext("2d"), shelf);
  return c;
}
function drawGalleryBase(entries, totalStars, ver) {
  if (ver === "new") return drawGalleryNew(entries, totalStars, { GALW, FW, FH, FY, frameX, CAMERA_X });
  const c = document.createElement("canvas"); c.width = GALW; c.height = RH;
  const g = c.getContext("2d");
  // sàn đá hoa caro pastel
  R(g, 0, 162, GALW, 4, "#fffaf4"); R(g, 0, 166, GALW, 1, "#d8c6f0");
  for (let y = 167, k = 0; y < RH; y += 11, k++) for (let x = (k % 2) * 16 - 16; x < GALW; x += 32) { R(g, x, y, 16, 11, "#f6efe6"); R(g, x + 16, y, 16, 11, "#ece2f4"); }
  for (let y = 167; y < RH; y += 11) R(g, 0, y, GALW, 1, "rgba(150,120,170,.18)");
  // tường kem ấm, nẹp treo tranh, ốp chân tường hồng phấn có ô viền
  R(g, 0, 0, GALW, 162, "#fff7ec");
  for (let x = 6; x < GALW; x += 24) R(g, x, 6, 1, 116, "#fbeedd");
  R(g, 0, 0, GALW, 6, "#d8c6f0"); R(g, 0, 6, GALW, 1, "#bfa9e6");
  R(g, 0, 14, GALW, 2, "#e8c9a8"); R(g, 0, 16, GALW, 1, "#d2ad88");
  R(g, 0, 124, GALW, 38, "#ffe6ec"); R(g, 0, 124, GALW, 2, "#fffaf4"); R(g, 0, 126, GALW, 1, "#efc2cf");
  for (let x = 54; x < GALW - 8; x += 36) { R(g, x, 132, 30, 24, "#ffd9e3"); R(g, x, 132, 30, 1, "#efc2cf"); R(g, x, 132, 1, 24, "#efc2cf"); R(g, x + 29, 132, 1, 24, "#fff0f4"); R(g, x, 155, 30, 1, "#fff0f4"); }
  R(g, 0, 158, GALW, 4, "#f6d0da");

  // cửa về phòng thay đồ (cánh vàng như cửa GALLERY bên kia) + bảng tên phòng trên cửa
  R(g, 4, B - 102, 40, 102, "#fffaf4"); R(g, 4, B - 102, 40, 2, "#ffffff");
  R(g, 8, B - 96, 32, 96, "#ffe3a8"); R(g, 8, B - 96, 32, 2, "#fff4cc"); R(g, 38, B - 96, 2, 96, "#e0b050");
  R(g, 11, B - 90, 26, 34, "#e0b050"); R(g, 12, B - 89, 24, 32, "#ffe3a8"); R(g, 11, B - 50, 26, 40, "#e0b050"); R(g, 12, B - 49, 24, 38, "#ffe3a8");
  R(g, 33, B - 52, 3, 3, "#f2d36b");
  // mũi tên "ra" trên cánh cửa
  R(g, 18, B - 74, 12, 2, "#c77dff"); R(g, 18, B - 76, 2, 6, "#c77dff"); R(g, 16, B - 74, 2, 2, "#c77dff");
  R(g, 2, B - 2, 44, 4, "#c9b6ff");
  const ttl = "GALLERY", tw = pixWidth(ttl, 1);
  R(g, 24 - tw / 2 - 4, B - 120, tw + 8, 13, "#5a3a4a"); R(g, 24 - tw / 2 - 3, B - 119, tw + 6, 11, "#fff6ea");
  pixText(g, ttl, Math.round(24 - tw / 2), B - 116, "#e0a030", 1);

  // thanh ray đèn rọi trên trần
  R(g, FRAME0 - 10, 8, FRAME_STEP * 10 - 4, 3, "#9f8be0");
  entries.forEach((e, i) => {
    const x = frameX(i), cx = x + FW / 2;
    // đèn rọi
    R(g, cx - 1, 11, 2, 13, "#7a68c0"); R(g, cx - 4, 22, 8, 5, "#9f8be0"); R(g, cx - 3, 27, 6, 1, e.state === "photo" ? "#fff4d0" : "#cbbde8");
    // khung
    const fc = e.state === "photo" ? FRAME_COL[e.stars] || FRAME_COL[1] : e.state === "empty" ? ["#fffaf4", "#ffffff", "#d8c6f0"] : ["#cfc6d8", "#e2dbe8", "#a89cb8"];
    R(g, x - 6, FY - 6, FW + 12, FH + 12, "rgba(90,58,74,.18)");        // bóng trên tường
    R(g, x - 5, FY - 5, FW + 10, FH + 10, fc[2]);
    R(g, x - 4, FY - 4, FW + 8, FH + 8, fc[0]);
    R(g, x - 4, FY - 4, FW + 8, 1, fc[1]); R(g, x - 4, FY - 4, 1, FH + 8, fc[1]);
    R(g, x - 1, FY - 1, FW + 2, FH + 2, fc[2]);
    if (e.state === "photo") {
      g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
      g.drawImage(e.photo, x, FY, FW, FH); g.restore();
      if (e.stars >= 3) {   // nơ huy chương vàng góc trên phải
        O(g, x + FW + 1, FY - 1, 6, 6, "#b98a22"); O(g, x + FW + 1, FY - 1, 5, 5, "#ffd36b");
        R(g, x + FW - 3, FY + 4, 3, 7, "#e0485e"); R(g, x + FW + 2, FY + 4, 3, 7, "#e0485e");
        pixStar(g, x + FW - 1, FY - 3, "#fff6ea");
      }
    } else if (e.state === "empty") {
      R(g, x, FY, FW, FH, "#f6efe6");
      // máy ảnh nhỏ: đi chụp đi!
      const mx = cx, my = FY + FH / 2;
      R(g, mx - 11, my - 6, 22, 15, "#ff9fb8"); R(g, mx - 11, my - 6, 22, 2, "#ffc2d1"); R(g, mx - 6, my - 9, 8, 3, "#ff9fb8");
      O(g, mx, my + 2, 5, 5, "#5a3a4a"); O(g, mx, my + 2, 3, 3, "#9fd0f0"); R(g, mx - 1, my, 1, 1, "#ffffff");
      R(g, mx + 6, my - 4, 3, 2, "#fff4b0");
      for (let k = 0; k < 3; k++) R(g, mx - 5 + k * 5, my + 14, 2, 2, "#d8c6f0");
    } else {
      R(g, x, FY, FW, FH, "#e6e0ec");
      const qx = cx - 4, qy = FY + FH / 2 - 9;
      R(g, qx, qy, 8, 2, "#a89cb8"); R(g, qx + 6, qy, 2, 7, "#a89cb8"); R(g, qx + 3, qy + 6, 4, 2, "#a89cb8"); R(g, qx + 3, qy + 8, 2, 3, "#a89cb8"); R(g, qx + 3, qy + 13, 2, 2, "#a89cb8");
      R(g, qx - 2, qy, 2, 3, "#a89cb8");
    }
    // bảng đồng dưới khung: số buổi + sao
    const py = FY + FH + 9, pw = 30;
    R(g, cx - pw / 2 - 1, py - 1, pw + 2, 20, "#5a3a4a"); R(g, cx - pw / 2, py, pw, 18, "#fff6ea"); R(g, cx - pw / 2, py, pw, 2, "#ffd9e3");
    const num = String(i + 1);
    pixText(g, num, Math.round(cx - pixWidth(num, 1) / 2), py + 3, "#9f8be0", 1);
    for (let s = 0; s < 3; s++) pixStar(g, cx - 9 + s * 6, py + 10, e.state === "photo" && s < e.stars ? "#e9b949" : "#e2dbe8");
  });
  // cột và dây nhung chắn trước tường
  const posts = [];
  for (let i = 0; i <= 10; i++) posts.push(frameX(i) - 6);
  g.strokeStyle = "#e0485e"; g.lineWidth = 2;
  for (let i = 0; i < posts.length - 1; i++) {
    g.beginPath(); g.moveTo(posts[i] + 1, 141); g.quadraticCurveTo((posts[i] + posts[i + 1]) / 2 + 1, 154, posts[i + 1] + 1, 141); g.stroke();
  }
  for (const x of posts) {
    R(g, x, 140, 3, 22, "#c9952e"); R(g, x, 140, 1, 22, "#f2d36b");
    O(g, x + 1.5, 139, 3, 3, "#e9b949"); R(g, x, 137, 2, 1, "#fff4b0"); R(g, x - 3, 160, 9, 3, "#c9952e");
  }

  // cuối phòng: bục trắng có máy ảnh của Kai + bảng tổng sao, chậu cây
  const bx = CAMERA_X;
  R(g, bx - 14, B - 52, 28, 52, "#fffaf4"); R(g, bx - 16, B - 56, 32, 5, "#f6efe6"); R(g, bx - 16, B - 56, 32, 1, "#ffffff"); R(g, bx + 12, B - 51, 2, 51, "#e6dccf");
  R(g, bx - 16, B - 4, 32, 4, "#f6efe6");
  R(g, bx - 12, B - 70, 24, 14, "#3d3a48"); R(g, bx - 12, B - 70, 24, 2, "#5a5668"); R(g, bx - 7, B - 74, 9, 4, "#3d3a48");
  O(g, bx, B - 63, 6, 6, "#c9b6ff"); O(g, bx, B - 63, 4, 4, "#2b2230"); R(g, bx - 2, B - 66, 2, 2, "#ffffff");
  R(g, bx + 6, B - 68, 4, 2, "#ff9fb8"); R(g, bx - 12, B - 66, 24, 1, "#ff9fb8");
  // bảng tổng sao trên tường phía trên bục
  const sa = String(totalStars), sb = "30", aw = pixWidth(sa, 1), sw = aw + pixWidth(sb, 1) + 9 + 6;
  const sx0 = Math.round(bx - sw / 2);
  R(g, sx0 - 4, 54, sw + 8, 15, "#5a3a4a"); R(g, sx0 - 3, 55, sw + 6, 13, "#fff6ea");
  pixStar(g, sx0, 59, "#e9b949"); pixText(g, sa, sx0 + 8, 59, "#5a3a4a", 1);
  for (let k = 0; k < 5; k++) R(g, sx0 + 8 + aw + 3 - Math.floor(k / 2), 59 + k, 1, 1, "#5a3a4a");   // dấu "/" vẽ tay
  pixText(g, sb, sx0 + 8 + aw + 6, 59, "#5a3a4a", 1);
  // nhãn "KAI" dưới máy ảnh
  pixText(g, "KAI", bx - Math.round(pixWidth("KAI", 1) / 2), B - 40, "#9f8be0", 1);
  // chậu cây cao ở góc
  const px = GALW - 16;
  R(g, px - 8, B - 20, 16, 20, "#ff9fb8"); R(g, px - 9, B - 22, 18, 3, "#ffc2d1");
  for (const [dx, dy, r] of [[0, -40, 9], [-6, -30, 7], [6, -32, 7], [-3, -50, 6], [4, -48, 6]]) O(g, px + dx, B - 20 + dy + 12, r, r + 3, "#3fae86");
  for (const [dx, dy] of [[-4, -38], [3, -30], [0, -46]]) R(g, px + dx, B - 20 + dy + 12, 2, 4, "#7fd3b8");
  return c;
}

// tối nhẹ theo giờ (phòng trong nhà, đèn vẫn bật nên tối ít hơn ngoài trời) + đèn rọi sáng lên trên các ảnh đã có
export function drawGalleryLight(g, cam, vw, min, season, entries) {
  const d = skyAt(sunMin(min, season)).dark;
  if (d > 0) { g.fillStyle = `rgba(22,26,66,${d * 0.4})`; g.fillRect(0, 0, vw, RH); }
  const k = 0.35 + Math.min(1, d * 2) * 0.65;
  g.save(); g.globalCompositeOperation = "lighter";
  entries.forEach((e, i) => {
    if (e.state !== "photo") return;
    const cx = frameX(i) + FW / 2 - cam; if (cx < -60 || cx > vw + 60) return;
    const gr = g.createRadialGradient(cx, 28, 2, cx, 70, 56);
    gr.addColorStop(0, `rgba(255,226,170,${0.4 * k})`); gr.addColorStop(1, "rgba(255,226,170,0)");
    g.fillStyle = gr; g.fillRect(cx - 56, 22, 112, 112);
  });
  drawShelfLight(g, cam, vw, k);
  g.restore();
  return d;
}
