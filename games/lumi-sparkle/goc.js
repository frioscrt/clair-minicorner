// Danh mục góc "Nâng cấp & trang trí" của Lumi Sparkle (luật chung ở ../chung/goc-tiem.js, cùng kiểu Lumi Curl, Lumi Boutique).
// Giá và cấp mở là số tạm tớ đặt, Clair chỉnh ở đây. Một ca cấp 1 kiếm 50–230 xu.
// Đồ mặc định (giá 0) vẽ y như tiệm bản đầu; cây và thảm bản đầu chưa có nên mặc định là "chưa có".
export const CORNER = {
  upgrades: [
    { id: "camera", price: 200, fx: { miss: 2 } },                       // máy ảnh mới: chụp quảng cáo được sai thêm 2 lần
    { id: "lookbook", price: 250, fx: { hint: 1 } },                     // sổ tay trend: mỗi câu quiz gạch sẵn 1 món sai
    { id: "softbox", price: 400, lv: 2, fx: { peek: 1 } },               // đèn studio: đầu màn chụp, mọi thẻ lộ mặt 1,5 giây
    { id: "ledBoard", price: 600, lv: 3, fx: { perAd: 10 } },            // màn LED ngoài cửa: mỗi màn quảng cáo xong thêm 10 xu
  ],
  // box = vùng trên cảnh 480 × 270 (chạm vào đó là chọn chỗ), thumb = phần cắt ra làm ảnh nhỏ trên thẻ
  slots: [
    { id: "wall", box: [0, 12, 480, 180], thumb: [34, 12, 86, 40], base: "wallMint",
      items: [{ id: "wallMint", price: 0 }, { id: "wallPink", price: 120 }, { id: "wallLav", price: 150 }, { id: "wallNight", price: 250, lv: 2 }] },
    { id: "floor", box: [0, 192, 480, 78], thumb: [300, 212, 72, 50], base: "floorHoney",
      items: [{ id: "floorHoney", price: 0 }, { id: "floorCheck", price: 180 }, { id: "floorTerrazzo", price: 300, lv: 2 }] },
    { id: "lamp", box: [166, 10, 256, 30], thumb: [150, 8, 120, 28], base: "lampStar",
      items: [{ id: "lampStar", price: 0 }, { id: "lampGlobe", price: 120 }, { id: "lampMoon", price: 180 }, { id: "lampDisco", price: 400, lv: 3 }] },
    { id: "sign", box: [6, 54, 140, 30], base: "signLav",
      items: [{ id: "signLav", price: 0 }, { id: "signPink", price: 80 }, { id: "signMint", price: 100 }, { id: "signNeon", price: 300, lv: 2 }] },
    { id: "plant", box: [132, 128, 30, 66], thumb: [126, 128, 42, 66], base: "plantNone",
      items: [{ id: "plantNone", price: 0 }, { id: "plantMonstera", price: 80 }, { id: "plantCactus", price: 100 }, { id: "plantPalm", price: 200, lv: 2 }] },
    { id: "rug", box: [184, 236, 140, 30], thumb: [180, 232, 148, 36], base: "rugNone",
      items: [{ id: "rugNone", price: 0 }, { id: "rugLav", price: 90 }, { id: "rugStar", price: 140 }, { id: "rugCheck", price: 220, lv: 2 }] },
  ],
};

// cộng hiệu ứng nâng cấp vào tiền một ca: pay = payFor(ads) của bo-suu-tap.js
export function withBonus(pay, ads, fx = {}) {
  const extra = (fx.perAd || 0) * ads;
  return { ...pay, led: extra, total: pay.total + extra };
}
// số lần sai được phép khi chụp quảng cáo
export const missWith = (miss, fx = {}) => miss + (fx.miss || 0);
// món bị gạch sẵn trong một câu quiz (sổ tay trend): một món sai, cố định theo câu hỏi để chơi lại vẫn y vậy
export function hintFor(q, seed = 0) {
  const wrong = q.options.filter((c) => c !== q.answer);
  if (!wrong.length) return null;
  let h = seed >>> 0;
  for (const ch of q.answer) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  return wrong[h % wrong.length];
}
