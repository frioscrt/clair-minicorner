// Danh mục góc "Nâng cấp & trang trí" của Lumi Curl (luật chung ở ../chung/goc-tiem.js).
// Giá và cấp mở là số tạm tớ đặt, Clair chỉnh ở đây. Một ngày cấp 1 kiếm chừng 100–150 xu.
export const CORNER = {
  upgrades: [
    { id: "showerFoam", price: 150, fx: { washSpeed: 1 } },           // gội nổi bọt nhanh gấp đôi
    { id: "dryerPro", price: 150, fx: { drySpeed: 1 } },              // sấy nhanh gấp đôi
    { id: "comfyChair", price: 300, lv: 2, fx: { tip2: 5, tip3: 5 } }, // khách 2–3 sao tip thêm 5
    { id: "teaCorner", price: 500, lv: 3, fx: { tip3: 10 } },         // khách 3 sao tip thêm 10
  ],
  // box = vùng trên cảnh 480 × 270 (chạm vào đó là chọn chỗ), thumb = phần cắt ra làm ảnh nhỏ trên thẻ
  slots: [
    { id: "wall", box: [0, 12, 480, 180], thumb: [324, 14, 64, 48], base: "wallMint",
      items: [{ id: "wallMint", price: 0 }, { id: "wallPink", price: 120 }, { id: "wallDots", price: 150 }, { id: "wallSky", price: 250, lv: 2 }] },
    { id: "floor", box: [0, 192, 480, 78], thumb: [300, 212, 72, 50], base: "floorWood",
      items: [{ id: "floorWood", price: 0 }, { id: "floorMint", price: 180 }, { id: "floorCheck", price: 220, lv: 2 }] },
    { id: "lamp", box: [98, 10, 52, 58], base: "lampNone",
      items: [{ id: "lampNone", price: 0 }, { id: "lampBulb", price: 100 }, { id: "lampChand", price: 400, lv: 3 }] },
    { id: "frame", box: [20, 26, 76, 64], base: "frameNone",
      items: [{ id: "frameNone", price: 0 }, { id: "framePoster", price: 60 }, { id: "frameClock", price: 90 }, { id: "frameNeon", price: 220, lv: 2 }] },
    { id: "plant", box: [382, 112, 42, 82], base: "plantBush",
      items: [{ id: "plantBush", price: 0 }, { id: "plantMonstera", price: 80 }, { id: "plantRose", price: 120 }] },
    { id: "curtain", box: [422, 58, 58, 76], base: "curtainNone",
      items: [{ id: "curtainNone", price: 0 }, { id: "curtainLace", price: 70 }, { id: "curtainPink", price: 110 }] },
    { id: "rug", box: [140, 230, 184, 36], base: "rugNone",
      items: [{ id: "rugNone", price: 0 }, { id: "rugRound", price: 90 }, { id: "rugStripe", price: 140 }] },
  ],
};
