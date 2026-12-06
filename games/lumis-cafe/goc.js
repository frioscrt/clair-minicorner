// Danh mục góc "Nâng cấp & trang trí" của Lumis Café (luật chung ở ../chung/goc-tiem.js, cùng kiểu Lumi Curl, Lumi Boutique, Lumi Sparkle).
// Giá và cấp mở là số tạm tớ đặt, Clair chỉnh ở đây. Một ngày cấp 1 (6 khách) kiếm chừng 80–120 xu.
// Đồ mặc định (giá 0) vẽ y như quán trước khi có góc tiệm; thảm bản đầu chưa có nên mặc định là "chưa có".
// Cấp ở đây là cấp quán (ca.js, theo tổng khách đã phục vụ). File này chỉ có số và phép tính, không vẽ, không đọc ván.
export const CORNER = {
  upgrades: [
    { id: "machine", price: 200, fx: { fastPour: 1 } },               // máy pha mới: rót cà phê, sữa, đá, trà, cacao nhanh gấp đôi
    { id: "tipJar", price: 250, fx: { tipX: 1 } },                    // hũ tip thủy tinh: tip gấp đôi
    { id: "bench", price: 400, lv: 2, fx: { patience: 10 } },         // ghế chờ êm: khách chờ thêm 10 giây mỗi mốc mới bớt tip
    { id: "logoCups", price: 600, lv: 3, fx: { perItem: 3 } },        // cốc in logo Lumis: mỗi món giao xong thêm 3 xu
  ],
  // box = vùng trên cảnh 480 × 270 (chạm vào đó là chọn chỗ), thumb = phần cắt ra làm ảnh nhỏ trên thẻ
  slots: [
    { id: "wall", box: [0, 8, 480, 127], thumb: [0, 50, 104, 60], base: "wallButter",
      items: [{ id: "wallButter", price: 0 }, { id: "wallPink", price: 120 }, { id: "wallMint", price: 150 }, { id: "wallLav", price: 250, lv: 2 }] },
    { id: "floor", box: [300, 158, 180, 112], thumb: [304, 160, 80, 50], base: "floorHoney",
      items: [{ id: "floorHoney", price: 0 }, { id: "floorCheck", price: 180 }, { id: "floorTile", price: 300, lv: 2 }] },
    { id: "lamp", box: [118, 6, 206, 24], thumb: [116, 4, 42, 26], base: "lampPink",
      items: [{ id: "lampPink", price: 0 }, { id: "lampGlobe", price: 120 }, { id: "lampCup", price: 180 }, { id: "lampFairy", price: 400, lv: 3 }] },
    { id: "counter", box: [0, 184, 300, 82], thumb: [0, 172, 96, 60], base: "counterPink",
      items: [{ id: "counterPink", price: 0 }, { id: "counterMint", price: 120 }, { id: "counterLav", price: 150 }, { id: "counterWood", price: 250, lv: 2 }] },
    { id: "flowers", box: [322, 76, 70, 32], thumb: [314, 72, 88, 42], base: "flowersMix",
      items: [{ id: "flowersMix", price: 0 }, { id: "flowersSun", price: 60 }, { id: "flowersTulip", price: 90 }, { id: "flowersBerry", price: 200, lv: 2 }] },
    { id: "rug", box: [304, 238, 174, 32], thumb: [300, 236, 180, 34], base: "rugNone",
      items: [{ id: "rugNone", price: 0 }, { id: "rugHeart", price: 90 }, { id: "rugStripe", price: 140 }, { id: "rugMint", price: 220, lv: 2 }] },
  ],
};

// thời gian rót một thứ vào ly (mili giây), máy pha mới thì nhanh gấp đôi
export const pourMs = (ms, fx = {}) => Math.round(ms / (1 + (fx.fastPour || 0)));
// số giây khách đã chờ, tính theo tip: ghế chờ êm trừ bớt (khách thấy đỡ lâu)
export const waitedWith = (waited, fx = {}) => Math.max(0, waited - (fx.patience || 0));
// tip khách để lại, hũ tip to thì gấp đôi
export const tipWith = (tip, fx = {}) => tip * (1 + (fx.tipX || 0));
// xu thêm cho mỗi món giao xong (cốc in logo)
export const perItem = (fx = {}) => fx.perItem || 0;
// cộng xu cốc in logo vào tổng kết một ca: sum = summary(list) của mon.js
export function withBonus(sum, list, fx = {}) {
  const n = list.reduce((k, x) => k + (x.items || [x.drink]).length, 0), extra = perItem(fx) * n;
  return { ...sum, cups: extra, total: sum.total + extra };
}
