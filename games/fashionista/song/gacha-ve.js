// Hình máy gacha đặc biệt Maison Pearl ở sảnh toà kính (luật ở song/gacha.js).
// 08/12 (Clair: vẽ bằng code nhìn thô): mọi hình lấy thẳng từ tờ ref 58–62, chấm về lưới điểm ảnh bằng
// song/cong-cu-gacha-ui.py, lưu ở icon/gacha/ui/. File này chỉ nạp ảnh, vẽ máy ngoài phố và chạy màn quay.
import { R } from "./ve.js";

export const UI = "icon/gacha/ui/";
export const MW = 32, MH = 58;                        // máy ngoài phố (may-pho.png); máy phủ vải 39 × 44 (may-phu-pho.png)
export const MACHINE_X = 1143, MACHINE_FOOT = 156;   // góc trái, chân máy trên phố Glass Office (chỗ chậu cây trong sảnh)
const img = (f) => { if (typeof Image === "undefined") return null; const i = new Image(); i.src = UI + f; return i; };
const STREET = { open: img("may-pho.png"), covered: img("may-phu-pho.png") };

// vẽ ngoài phố (cam: camera của phố). Máy mở thì sao lấp lánh quanh đèn lồng.
export function drawMachineStreet(g, cam, now, covered, lit) {
  const s = covered ? STREET.covered : STREET.open;
  if (!s || !s.complete || !s.naturalWidth) return;
  const w = s.naturalWidth, h = s.naturalHeight, sx = Math.round(MACHINE_X + MW / 2 - w / 2 - cam);
  if (sx < -w || sx > g.canvas.width + w) return;
  g.drawImage(s, sx, MACHINE_FOOT - h);
  if (!lit) return;
  [[-2, 10], [w + 1, 18], [w - 6, 2]].forEach(([dx, dy], i) => {
    const p = ((now + i * 650) % 1950) / 1950, n = p < 0.4 ? Math.round(Math.sin((p / 0.4) * Math.PI) * 2) : 0;
    if (!n) return;
    const x = sx + dx, y = MACHINE_FOOT - h + dy;
    g.fillStyle = "#fff6b0"; g.fillRect(x - n, y, n * 2 + 1, 1); g.fillRect(x, y - n, 1, n * 2 + 1);
  });
}

// ---------- hình nhỏ vẽ bằng code (không có trên tờ): ổ khoá, cuộn vải ----------
const cache = new Map();
const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
export function lockSprite() {
  if (cache.has("lock")) return cache.get("lock");
  const c = mk(8, 9), t = c.getContext("2d");
  R(t, 2, 0, 4, 1, "#7a7898"); R(t, 1, 1, 1, 3, "#7a7898"); R(t, 6, 1, 1, 3, "#7a7898"); R(t, 0, 4, 8, 5, "#a7a5c4"); R(t, 3, 5, 2, 2, "#5a5878");
  cache.set("lock", c); return c;
}
// cuộn vải nhỏ (quà nhỏ): màu tấm vải a, viền b
export function fabricSprite(a, b) {
  if (cache.has("fab" + a)) return cache.get("fab" + a);
  const c = mk(18, 14), t = c.getContext("2d");
  R(t, 2, 2, 14, 9, b); R(t, 3, 3, 12, 7, a); R(t, 1, 3, 3, 7, b); R(t, 2, 4, 1, 5, a); R(t, 8, 11, 8, 2, b); R(t, 9, 11, 6, 1, a);
  cache.set("fab" + a, c); return c;
}
const urls = new Map();
export function spriteURL(key, fn) { if (!urls.has(key)) urls.set(key, fn().toDataURL()); return urls.get(key); }

// ---------- màn quay (khung hình cắt từ tờ 60) ----------
// Một lượt: bỏ vé → quay tay quay → ngọc rơi → ngọc lắc → vỏ sò mở, nổ theo độ hiếm cao nhất.
// Nhiều lượt: khay nhung, ngọc trắng rơi lần lượt vào 2 hàng × 5 rồi lộ màu cùng lúc; viên hiếm nhất loé tia.
// box: phần tử chứa (đã có nền nhung). Trả về hàm dừng; done() gọi khi chạy xong hoặc bị dừng.
const ORDER = { set: 0, rare: 1, common: 2, gift: 3 };
export function playSpin(box, kinds, done) {
  const best = [...kinds].sort((a, b) => ORDER[a] - ORDER[b])[0] || "gift", one = kinds.length === 1;
  const timers = []; let over = false;
  const at = (ms, fn) => timers.push(setTimeout(() => { if (!over) fn(); }, ms));
  const end = () => { if (over) return; over = true; timers.forEach(clearTimeout); done(); };
  if (one) {
    box.innerHTML = `<img class="ga-fr ga-pix" alt="">`;
    const fr = box.querySelector(".ga-fr");
    const show = (f, cls = "") => { fr.src = UI + f; fr.className = "ga-fr ga-pix " + cls; };
    show("quay-1.png"); at(380, () => show("quay-2.png")); at(760, () => show("quay-3.png", "drop"));
    at(1140, () => show("quay-4.png", "shake")); at(1800, () => show("no-" + best + ".png", "wide pop" + (best === "set" ? " big" : "")));
    at(best === "set" ? 3000 : 2600, end);
  } else {
    box.innerHTML = `<div class="ga-tray"><img class="ga-pix" src="${UI}khay.png" alt="">${kinds.slice(0, 10).map((k, i) =>
      `<img class="ga-tp ga-pix" data-k="${k}" src="${UI}ngoc-trang.png" alt="" style="left:${27.7 + (i % 5) * 9.55}%;top:${i < 5 ? 19.5 : 64.6}%;animation-delay:${i * 110}ms">`).join("")}</div>`;
    const bi = kinds.indexOf(best);
    at(1500, () => box.querySelectorAll(".ga-tp").forEach((p, i) => { p.src = UI + "ngoc-" + p.dataset.k + ".png"; if (i === bi && ORDER[best] <= 1) p.classList.add("glow", best); }));
    at(best === "set" ? 2700 : 2400, end);
  }
  return end;
}
