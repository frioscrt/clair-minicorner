// Tiền, Ví, Shop, cấp bậc (Phiên 4). File này chỉ có chữ và số; sửa giá, sửa tên món ở đây, không cần đụng code.
//
// Món trong Shop:
//   id     tên riêng, không trùng (ván lưu id này, đừng đổi id của món đã có)
//   tab    "gear" (đồ nghề, mua một lần dùng mãi) · "self" (chăm bản thân, dùng liền)
//   name   tên hiện trong Shop · desc: một dòng giải thích
//   price  giá (đ)
//   icon   hình pixel 12×12 (xem ITEM_ART bên dưới)
//   minF   cần bao nhiêu follower mới bán (không ghi = bán từ đầu)
//   Đồ nghề: boost = { loại bài: phần cộng thêm vào chất lượng } ("all" = mọi loại; topics = chỉ chủ đề đó)
//   Chăm bản thân: fx = { energy, mood, hot, inspired } · daily: true = mỗi ngày mua một lần
//
// Khoá học (tab "course") không ghi ở đây từng món: mỗi kỹ năng một khoá, giá tăng theo cấp (COURSE bên dưới).

export const START_MONEY = 300000; // tiền tiết kiệm lúc tạo tài khoản

export const SHOP = [
  // ---------- Đồ nghề ----------
  { id: "den-ring", tab: "gear", name: "Đèn ring", price: 450000, icon: "ring",
    desc: "Mặt sáng đều, hết bị chê ảnh tối.", boost: { photo: 0.05, story: 0.05, live: 0.03 } },
  { id: "mic-cai-ao", tab: "gear", name: "Mic cài áo", price: 700000, icon: "mic",
    desc: "Tiếng rõ, live với video nghe sướng tai.", boost: { live: 0.06, video: 0.03 } },
  { id: "dien-thoai-moi", tab: "gear", name: "Điện thoại camera xịn", price: 6500000, icon: "phone",
    desc: "Camera ba mắt, chụp gì cũng nét.", boost: { photo: 0.07, story: 0.06, video: 0.04 } },
  { id: "goc-phong", tab: "gear", name: "Góc phòng xinh", price: 2500000, icon: "room",
    desc: "Cây, đèn ngủ, kệ sách. Nền ảnh đời thường xịn hẳn.", boost: { all: 0.05, topics: ["life", "fashion", "beauty", "study"] } },
  { id: "gimbal", tab: "gear", name: "Gimbal chống rung", price: 3500000, icon: "gimbal", minF: 500,
    desc: "Video đi bộ mà không rung như động đất.", boost: { video: 0.07 } },
  { id: "phong-nen", tab: "gear", name: "Phông nền + đèn studio", price: 12000000, icon: "studio", minF: 3000,
    desc: "Biến góc phòng thành studio mini.", boost: { photo: 0.05, video: 0.05, live: 0.05 } },
  { id: "may-anh", tab: "gear", name: "Máy ảnh không gương lật", price: 28000000, icon: "camera", minF: 10000,
    desc: "Ảnh có chiều sâu, nhìn là biết dân có nghề.", boost: { photo: 0.11 } },
  { id: "laptop", tab: "gear", name: "Laptop dựng video", price: 40000000, icon: "laptop", minF: 10000,
    desc: "Dựng video không giật, xuất file không treo máy.", boost: { video: 0.11 } },

  // ---------- Chăm bản thân ----------
  { id: "nuoc-tang-luc", tab: "self", name: "Nước tăng lực", price: 25000, icon: "can", daily: true,
    desc: "+1 năng lượng. Uống xong hơi bồn chồn.", fx: { energy: 1, mood: -4 } },
  { id: "ca-phe", tab: "self", name: "Cà phê với bạn", price: 120000, icon: "coffee", daily: true,
    desc: "Ngồi tám chuyện một chút. Tâm trạng +10.", fx: { mood: 10 } },
  { id: "spa", tab: "self", name: "Đi spa thư giãn", price: 900000, icon: "spa", daily: true,
    desc: "Tâm trạng +25, quên hết anti-fan.", fx: { mood: 25 } },
  { id: "du-lich", tab: "self", name: "Du lịch cuối tuần", price: 7000000, icon: "bag", daily: true, minF: 1000,
    desc: "Tâm trạng +30, độ hot +5, bài kế tiếp đẹp hơn.", fx: { mood: 30, hot: 5, inspired: true } },
];

// Khoá học: mua xong kỹ năng lên 1 cấp ngay. Giá = base × grow^(cấp hiện tại − 1). Mỗi ngày học được một khoá.
export const COURSE = {
  base: 300000, grow: 2.4,
  name: { photo: "Khoá chụp ảnh", video: "Khoá dựng video", talk: "Khoá ăn nói", caption: "Khoá viết caption" },
  desc: "Học xong lên 1 cấp ngay. Mỗi ngày học một khoá thôi, học nhiều nhức đầu.",
};

export const SHOP_UI = {
  tabs: { gear: "Đồ nghề", course: "Khoá học", self: "Chăm bản thân" },
  buy: "Mua", owned: "Đã có", used: "mai mua tiếp", learned: "mai học tiếp", max: "Cấp tối đa",
  poor: "thiếu tiền", locked: "mở ở {f} follower",
  wallet: "Ví: {money}",
  bought: "Đã mua {name}!",
  gearNote: "Đồ nghề mua một lần dùng mãi, cộng vào chất lượng bài.",
  selfNote: "Dùng liền. Mỗi món mỗi ngày mua một lần.",
  boost: { photo: "ảnh", story: "tin 24h", video: "video", live: "live", confess: "tâm sự", all: "mọi bài" },
  ok: "Chốt đơn",
  cancel: "Thôi",
  confirm: "Mua {name} giá {price}?",
  after: "Còn lại {money}",
  energyFull: "pin đầy rồi",
};

export const WALLET_UI = {
  balance: "Số dư",
  today: "Hôm nay",
  in: "Thu", out: "Chi",
  history: "Lịch sử giao dịch",
  empty: "Chưa có giao dịch nào.",
  adsOn: "Tiền quảng cáo: về ví mỗi tối theo lượt xem bài hôm đó.",
  adsOff: "Tiền quảng cáo mở ở 10K follower (hạng Micro).",
  shop: "Đi Shop",
  day: "Ngày {d}",
  // tên từng loại giao dịch
  what: { start: "Tiền tiết kiệm", live: "Quà livestream", ads: "Tiền quảng cáo", buy: "Mua {name}", course: "Học {name}", event: "{title}", salary: "Lương công ty", brand: "Doanh thu Tiệm" },
};

// Tiền quảng cáo mỗi tối (từ hạng Micro): lượt xem hôm đó × rate × (0,5 + uy tín/100).
export const ADS = { at: 10000, rate: 10 };

// Quyền lợi của từng cấp bậc (hiện trong bảng cấp bậc và thư báo lên hạng).
export const RANK_PERKS = {
  "Vô danh": "Đăng ảnh, bài tâm sự, tin 24h",
  "Tân binh": "Mở video ngắn",
  "Nano": "Mở livestream, nhãn hàng bắt đầu nhắn, Chương 1",
  "Micro": "Tiền quảng cáo mỗi tối, Chương 2",
  "Macro": "Thương hiệu riêng, Chương 3",
  "Ngôi sao": "Chương 4: đêm trao giải Idol của năm",
};

export const RANK_UI = {
  title: "Cấp bậc",
  up: "Lên hạng {rank}!",
  mailTitle: "Cậu lên hạng {rank}!",
  mailBody: "Chúc mừng {name} chạm {f} follower! Từ giờ cậu là {rank} trên Innex. Mở thêm: {perk}.",
  you: "cậu ở đây",
};

// Hình pixel 12×12 cho món trong Shop. k viền · w trắng · p hồng · y vàng · o cam · b xanh dương · a xanh ngọc · g xanh lá · c nâu
export const ITEM_ART = {
  ring:   ["....kkkk....", "..kkyyyykk..", ".kyykkkkyyk.", ".kyk....kyk.", "kyk......kyk", "kyk......kyk",
           ".kyk....kyk.", ".kyykkkkyyk.", "..kkyyyykk..", "....kkkk....", ".....kk.....", "...kkkkkk..."],
  mic:    ["....kkkk....", "...kwwwwk...", "...kwkwwk...", "...kwwwwk...", "...kwkwwk...", "...kkkkkk...",
           "..k.kkkk.k..", "..k......k..", "...kk..kk...", ".....kk.....", ".....kk.....", "...kkkkkk..."],
  phone:  ["..kkkkkkkk..", "..kwwwwwwk..", "..kbbbbbbk..", "..kbwbbbbk..", "..kbbbbbbk..", "..kbbbwbbk..",
           "..kbbbbbbk..", "..kbbbbbbk..", "..kwwwwwwk..", "..kwwkkwwk..", "..kkkkkkkk..", "............"],
  room:   ["............", "......kk....", ".....kggk...", "....kggggk..", ".....kggk...", "......kk....",
           "......kk....", ".....kcck...", ".....kcck...", "kkkkkkkkkkkk", "kcccccccccck", "kkkkkkkkkkkk"],
  gimbal: ["..kkkkkkkk..", "..kbbbbbbk..", "..kbwbbbbk..", "..kkkkkkkk..", ".....kk.....", "...kkkkkk...",
           "...k....k...", "...kkkkkk...", ".....kk.....", ".....kk.....", "....kppk....", "....kkkk...."],
  studio: ["k..........k", "kk........kk", "kyk.pppp.kyk", "kk.pppppp.kk", "k..pppppp..k", "k..pppppp..k",
           "k..pppppp..k", "k..pppppp..k", "k..pppppp..k", "k..pppppp..k", "k..........k", "kk........kk"],
  camera: ["............", "...kkk......", ".kkkkkkkkkk.", ".kwwwkkkwwk.", ".kwwkaakwwk.", ".kwkabbakwk.",
           ".kwkabbakwk.", ".kwwkaakwwk.", ".kwwwkkkwwk.", ".kkkkkkkkkk.", "............", "............"],
  laptop: ["............", "..kkkkkkkk..", "..kbbbbbbk..", "..kbwwbbbk..", "..kbbbbbbk..", "..kbbbbbbk..",
           "..kkkkkkkk..", ".kwwwwwwwwk.", "kwwwwwwwwwwk", "kkkkkkkkkkkk", "............", "............"],
  can:    ["....kkkk....", "...kwwwwk...", "...kaaaak...", "...kaaaak...", "...kayyak...", "...kyyyak...",
           "...kaayak...", "...kayaak...", "...kaaaak...", "...kaaaak...", "...kwwwwk...", "....kkkk...."],
  coffee: ["............", "....w..w....", ".....w..w...", "....w..w....", "..kkkkkkk...", "..kcccccckk.",
           "..kcccccck.k", "..kcccccck.k", "..kcccccckk.", "...kccccck..", "....kkkkk...", "............"],
  spa:    ["............", ".....pp.....", "....pyyp....", "...ppyypp...", "....pyyp....", ".....pp.....",
           ".....gg.....", "...gggg.....", ".....g......", "..kkkkkkkk..", "..kwwwwwwk..", "...kkkkkk..."],
  bag:    ["....kkkk....", "....k..k....", "..kkkkkkkk..", "..kooooook..", "..kowwwwok..", "..kooooook..",
           "..kowwwwok..", "..kooooook..", "..kooooook..", "..kkkkkkkk..", "...k....k...", "............"],
  book:   ["............", ".kkkk..kkkk.", "kwwwwkkwwwwk", "kwkkwkkwkkwk", "kwwwwkkwwwwk", "kwkkwkkwkkwk",
           "kwwwwkkwwwwk", "kwkkwkkwkkwk", "kwwwwkkwwwwk", "kkkkkkkkkkkk", ".....kk.....", "............"],
};
