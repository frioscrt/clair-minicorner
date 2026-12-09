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

// màn quay (nhịp khớp tiếng CAPSULE_T ở song/am-gacha.js: tay quay 300, viên rơi 1000, mở 1700; ×10: rơi mỗi 120ms, lộ màu 1600).
// kinds: độ hiếm từng viên ("common" | "rare" | "super"). done(): gọi khi xong hoặc bấm bỏ qua. Trả hàm bỏ qua.
const ORDER = { super: 0, rare: 1, common: 2 };
export function playCapsuleSpin(box, kinds, done) {
  const best = [...kinds].sort((a, b) => ORDER[a] - ORDER[b])[0] || "common", one = kinds.length === 1;
  const timers = []; let over = false;
  const at = (ms, fn) => timers.push(setTimeout(() => { if (!over) fn(); }, ms));
  const end = () => { if (over) return; over = true; timers.forEach(clearTimeout); done(); };
  if (one) {
    box.innerHTML = `<div class="cp-rays" hidden></div><img class="cp-fr ga-pix" alt="">`;
    const fr = box.querySelector(".cp-fr"), rays = box.querySelector(".cp-rays");
    const show = (f, cls = "") => { fr.src = CUI + f; fr.className = "cp-fr ga-pix " + cls; };
    show("quay-1.png"); at(300, () => show("quay-1.png", "crank")); at(1000, () => show("quay-2.png", "drop")); at(1300, () => show("quay-3.png", "shake"));
    at(1700, () => { rays.hidden = false; rays.className = "cp-rays " + best; show("vien-" + best + ".png", "cap pop"); });
    at(2050, () => show("quay-4.png", "pop"));
    at(best === "super" ? 2900 : 2500, end);
  } else {
    box.innerHTML = `<div class="cp-tray">${kinds.slice(0, 10).map((k, i) =>
      `<img class="cp-tp ga-pix" data-k="${k}" src="${CUI}vien-trang.png" alt="" style="left:${14 + (i % 5) * 18}%;top:${i < 5 ? 30 : 72}%;animation-delay:${300 + i * 120}ms">`).join("")}</div>`;
    const bi = kinds.indexOf(best);
    at(1600, () => box.querySelectorAll(".cp-tp").forEach((p, i) => { p.src = CUI + "vien-" + p.dataset.k + ".png"; p.classList.add("open"); if (i === bi && best !== "common") p.classList.add("glow", best); }));
    at(best === "super" ? 2700 : 2300, end);
  }
  return end;
}
