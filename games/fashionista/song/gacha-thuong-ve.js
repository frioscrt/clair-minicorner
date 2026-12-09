// Hình máy gacha thường Lumi Capsule trên phố Neon Y2K (luật ở song/gacha-thuong.js).
// Mọi hình cắt thẳng từ tờ ref 37 bằng song/cong-cu-gacha-thuong.py, lưu ở icon/gacha/thuong/. Bảng máy + kết quả chờ tờ 63.
export const CUI = "icon/gacha/thuong/";
export const CAP_X = 256, CAP_FOOT = 164;   // góc trái, chân máy trên phố Neon Y2K (chỗ chậu cây sau cổng, Phong chọn 09/12 TẠM)
const img = (f) => { if (typeof Image === "undefined") return null; const i = new Image(); i.src = CUI + f; return i; };
const STREET = img("may.png");   // 52 × 74, cỡ gốc chấm từ tờ (bản thu nhỏ may-pho.png 42 × 60 nhìn bé quá cạnh Lina)

// vẽ ngoài phố (cam: camera của phố), vẽ vào lớp người để đêm chỉ tối đi một nửa như người. Đêm thì sao trên biển máy lấp lánh.
export function drawCapsuleStreet(g, cam, now, night) {
  const s = STREET;
  if (!s || !s.complete || !s.naturalWidth) return;
  const w = s.naturalWidth, h = s.naturalHeight, sx = Math.round(CAP_X - cam);
  if (sx < -w || sx > g.canvas.width + w) return;
  g.drawImage(s, sx, CAP_FOOT - h);
  if (!night) return;
  [[3, 6], [w - 3, 6], [Math.round(w / 2), 1]].forEach(([dx, dy], i) => {
    const p = ((now + i * 520) % 1560) / 1560, n = p < 0.4 ? Math.round(Math.sin((p / 0.4) * Math.PI) * 2) : 0;
    if (!n) return;
    const x = sx + dx, y = CAP_FOOT - h + dy;
    g.fillStyle = "#fff6b0"; g.fillRect(x - n, y, n * 2 + 1, 1); g.fillRect(x, y - n, 1, n * 2 + 1);
  });
}
