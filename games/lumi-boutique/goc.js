// Danh mục góc "Nâng cấp & trang trí" của Lumi Boutique (luật chung ở ../chung/goc-tiem.js, cùng kiểu Lumi Curl).
// Giá và cấp mở là số tạm tớ đặt, Clair chỉnh ở đây. Một ca cấp 1 (4 khách) kiếm chừng 150–200 xu; kệ style mới 300 xu.
// Đồ mặc định (giá 0) vẽ y như tiệm bản đầu.
export const CORNER = {
  upgrades: [
    { id: "prettyBags", price: 150, fx: { tip2: 5, tip3: 5 } },          // túi giấy in tim: khách 2–3 sao tip thêm 5
    { id: "mirrorLights", price: 250, fx: { tip3: 10 } },                // gương viền đèn: khách 3 sao tip thêm 10
    { id: "radio", price: 400, lv: 2, fx: { tip1: 5 } },                 // máy hát: khách 1 sao cũng vui, tip 5
    { id: "vipCard", price: 600, lv: 3, fx: { perItem: 2 } },            // thẻ khách quen: mỗi món khách mua thêm 2 xu
  ],
  // box = vùng trên cảnh 480 × 270 (chạm vào đó là chọn chỗ), thumb = phần cắt ra làm ảnh nhỏ trên thẻ
  slots: [
    { id: "wall", box: [0, 12, 480, 180], thumb: [36, 14, 64, 46], base: "wallPink",
      items: [{ id: "wallPink", price: 0 }, { id: "wallMint", price: 120 }, { id: "wallLav", price: 150 }, { id: "wallDamask", price: 250, lv: 2 }] },
    { id: "floor", box: [0, 192, 480, 78], thumb: [300, 212, 72, 50], base: "floorCheck",
      items: [{ id: "floorCheck", price: 0 }, { id: "floorWood", price: 180 }, { id: "floorMarble", price: 300, lv: 2 }] },
    { id: "lamp", box: [150, 10, 236, 38], thumb: [150, 10, 130, 40], base: "lampPink",
      items: [{ id: "lampPink", price: 0 }, { id: "lampGlobe", price: 120 }, { id: "lampStars", price: 180 }, { id: "lampChand", price: 400, lv: 3 }] },
    { id: "sign", box: [8, 60, 136, 34], base: "signPink",
      items: [{ id: "signPink", price: 0 }, { id: "signMint", price: 80 }, { id: "signLav", price: 100 }, { id: "signGold", price: 300, lv: 2 }] },
    { id: "frame", box: [144, 52, 50, 56], base: "frameDress",
      items: [{ id: "frameDress", price: 0 }, { id: "framePoster", price: 60 }, { id: "frameClock", price: 90 }, { id: "frameNeon", price: 220, lv: 2 }] },
    { id: "plant", box: [386, 112, 42, 82], base: "plantLeaf",
      items: [{ id: "plantLeaf", price: 0 }, { id: "plantCactus", price: 80 }, { id: "plantRose", price: 120 }, { id: "plantTopiary", price: 200, lv: 2 }] },
    { id: "rug", box: [184, 250, 110, 20], thumb: [180, 244, 120, 26], base: "rugRound",
      items: [{ id: "rugRound", price: 0 }, { id: "rugLav", price: 90 }, { id: "rugStar", price: 140 }, { id: "rugRed", price: 300, lv: 2 }] },
  ],
};

// cộng hiệu ứng nâng cấp vào tiền một khách: pay = { sales, tip, n: số món khách mua, of }
export function withBonus(pay, stars, fx = {}) {
  return { ...pay, sales: pay.sales + (fx.perItem || 0) * pay.n, tip: pay.tip + (fx["tip" + stars] || 0) };
}
