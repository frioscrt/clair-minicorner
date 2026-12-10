// Chữ chi phí sinh hoạt + hoá đơn tối + đòi nợ (song/sinh-hoat.js). Nạp sau chu.js.
// Tên chủ nhà (bà Doris), tên công ty điện nước và mọi câu là bản NHÁP Claude viết 10/12, chờ Clair duyệt. 10/12 Clair: bà Doris ok, tên công ty "Lighthouse Utilities", thêm câu lóng dưới hoá đơn.
// Tin đòi nợ: rentMsg[người][n]; n = 1 nhắc nhẹ · 3 gắt · 5 tới gõ cửa / dọa cắt · 6 sau khi Lina trốn · 7 đồng ý cho khất · 8 cho khất lần nữa (cáu) · 9 đã trả hết
//   · 70 / 71 câu Lina nhắn (xin khất lần đầu / lần sau).
import { STRINGS } from "./chu.js";

const en = {
  landlord: "Mrs. Doris", pwName: "Lighthouse Utilities",
  billT: "RECEIPT", billShop: "PORT LUMI · LIFE", billDay: "Day {n}",
  billIn: "Earned today", billOut: "Spent today", billLife: "Living costs", billLeft: "Balance",
  billNone: "nothing", billNoRec: "not recorded",
  billCat: { work: "Shifts", photo: "Photo shoots", runway: "Runway & stage", quest: "Quests & story", gift: "Gifts", favor: "Favours", garden: "Garden", shop: "Clothes & shoes", gacha: "Gacha", food: "Café & snacks", home: "House & furniture", sew: "Sewing", dye: "Dyeing", other: "Other" },
  billLine: { rent: "Rent (week)", elec: "Electricity", water: "Water", food: "Meals" },
  billWhere: { home: "Apartment", house: "Maple House" }, billLate: "late night", billSew: "sewing",
  billLv: "Living standard: level {n}", giftDebt: "No morning gift while you're in debt 🥲", billDebt: "Debt: {n} coins", billOk: "Sleep", billAgain: "(already paid tonight)",
  billQuip: {
    rent: ["Another week of volunteering for my landlord 🥲", "Rent day. My wallet just left the chat.", "My wallet said bye and ghosted."],
    debt: ["Did I gift a hairdryer to a monastery in my past life?", "Negative coins. Very fashion. Very broke.", "Your honour, I can explain.", "Objection! The rent framed me."],
    house: ["Big house, big bills. Hello??", "Maple House: lovely, cosy, eats electricity.", "Dream house, nightmare bills."],
    spend: ["Victim of shopping, that's me.", "+1 regret machine installed.", "Face frozen. Hairspray-level frozen."],
    good: ["Said one nice prayer and the luck showed up.", "Look at me, an actual adult with savings.", "Pulled the secret rare today.", "Absorbing my own main-character aura."],
    plain: ["Another day working for the bills 🥲", "Rich next month? Ghost project.", "Okey-dokey, back to the grind tomorrow.", "Nobody asked, but I survived another day."],
  },
  debtBuy: "You're {n} coins in debt. Pay it off first!", debtGacha: "No gacha while you're in debt 🥲",
  debtBtn: "In debt ({n})", paidT: "Debt cleared! 🎉",
  knockT: "Knock knock", knockSay: "Lina! I know you're in there. {n} coins, that's three weeks of tea for me!",
  knockSay2: "Lina! You promised last time. {n} coins. Today.",
  knockHide: "Hide under the blanket", knockBeg: "Open the door and ask for more time",
  knockHideT: "Lina held her breath until the footsteps faded…", knockBegT: "Mrs. Doris gave you until {d}.",
  rentMsg: {
    doris: {
      1: "Morning dear! Just a little reminder, the rent came up short last night. No rush. Well. Some rush.",
      3: "Lina. Three days now. I have bills too, you know. Coins in my hand, please.",
      5: "I'm coming up to your door this morning. Be home.",
      6: "I KNOW you were home. The radiator was ticking.",
      7: "Fine. Two days. And I'm writing it down.",
      8: "One day. ONE. My patience has a lease too.",
      9: "Paid in full. See, was that so hard? Have some biscuits, dear.",
      70: "Please, Mrs. Doris, give me two more days 🙏",
      71: "Just one more day, I promise 🙏",
    },
    pw: {
      1: "Lighthouse Utilities: your account is overdue. Please settle at your earliest convenience.",
      3: "Second notice: your Maple House account is still overdue. Late accounts may face service interruption.",
      5: "FINAL NOTICE: pay your balance to avoid disconnection. We'd hate to turn the lights off on your mannequins.",
      9: "Payment received. Thank you for keeping the lighthouse shining!",
    },
  },
};

const vi = {
  landlord: "Bà Doris", pwName: "Lighthouse Utilities",
  billT: "HOÁ ĐƠN", billShop: "PORT LUMI · SINH HOẠT", billDay: "Ngày {n}",
  billIn: "Thu hôm nay", billOut: "Chi hôm nay", billLife: "Sinh hoạt", billLeft: "Còn lại",
  billNone: "không có", billNoRec: "chưa ghi",
  billCat: { work: "Ca làm thêm", photo: "Chụp ảnh", runway: "Runway, sân khấu", quest: "Nhiệm vụ, truyện", gift: "Quà", favor: "Nhờ mua giùm", garden: "Vườn", shop: "Quần áo, giày", gacha: "Gacha", food: "Cà phê, đồ ăn", home: "Nhà, nội thất", sew: "May đồ", dye: "Nhuộm đồ", other: "Khác" },
  billLine: { rent: "Tiền nhà (tuần)", elec: "Điện", water: "Nước", food: "Ăn uống" },
  billWhere: { home: "Căn hộ", house: "Maple House" }, billLate: "thức khuya", billSew: "may đồ",
  billLv: "Mức sống: cấp {n}", giftDebt: "Đang nợ nên sáng nay không có quà 🥲", billDebt: "Đang nợ: {n} xu", billOk: "Đi ngủ", billAgain: "(đêm nay đã trả rồi)",
  billQuip: {
    rent: ["Lại một tuần đi làm từ thiện cho chủ nhà 🥲", "Tới công chuyện rồi. Ngày đóng tiền nhà.", "Ví mình nói sủi là sủi."],
    debt: ["Chắc kiếp trước tặng máy sấy tóc cho chùa.", "Cạn phước thật rồi.", "Kính thưa hội đồng xét xử.", "Tòa không chơi, tòa không hiểu được đâu."],
    house: ["Nhà to thì hoá đơn cũng to. Ủa alo?", "Maple House đẹp thật, mà ăn điện cũng thật.", "Nhà đỉnh nóc, hoá đơn kịch trần."],
    spend: ["Nạn nhân của mua sắm.", "+1 máy hối hận trong em.", "Nhìn hoá đơn mà chị đơ cái mặt chị ra luôn, xịt keo luôn."],
    good: ["Mới niệm Phật cái phước tới liền.", "Đỉnh nóc, kịch trần. Hôm nay dư tiền.", "Hôm nay bốc trúng secret.", "Tự hấp thụ aura bá khí của bản thân."],
    plain: ["Lại một ngày đi làm để đóng tiền điện 🥲", "Tháng sau giàu? Dự án ma.", "Ô kê con dê, mai cày tiếp.", "Không ai hỏi nhưng hôm nay mình vẫn sống sót."],
  },
  debtBuy: "Cậu đang nợ {n} xu. Trả nợ trước đã!", debtGacha: "Đang nợ thì đừng quay gacha 🥲",
  debtBtn: "Đang nợ ({n})", paidT: "Trả hết nợ rồi! 🎉",
  knockT: "Cốc cốc", knockSay: "Lina! Bà biết cháu ở trong đó. {n} xu, bằng tiền trà của bà ba tuần đấy!",
  knockSay2: "Lina! Lần trước cháu hứa rồi đấy. {n} xu. Hôm nay.",
  knockHide: "Trùm chăn trốn", knockBeg: "Mở cửa xin khất",
  knockHideT: "Lina nín thở tới khi tiếng bước chân đi xa…", knockBegT: "Bà Doris cho khất tới {d}.",
  rentMsg: {
    doris: {
      1: "Chào buổi sáng cháu! Bà nhắc nhẹ thôi, tối qua tiền nhà còn thiếu. Không gấp đâu. À mà cũng hơi gấp.",
      3: "Lina. Ba ngày rồi đấy. Bà cũng có hoá đơn phải trả. Bà cần tiền cầm tay.",
      5: "Sáng nay bà lên gõ cửa. Cháu ở nhà đấy.",
      6: "Bà BIẾT cháu ở nhà. Lò sưởi còn kêu tích tích kìa.",
      7: "Thôi được. Hai ngày. Bà ghi sổ rồi đấy.",
      8: "Một ngày. MỘT. Sự kiên nhẫn của bà cũng có hạn thuê.",
      9: "Đủ rồi nhé. Thấy chưa, có khó gì đâu. Qua bà lấy bánh quy mà ăn.",
      70: "Bà Doris ơi, cho cháu khất hai hôm nữa nha bà 🙏",
      71: "Một hôm nữa thôi, cháu hứa mà 🙏",
    },
    pw: {
      1: "Lighthouse Utilities: tài khoản của quý khách đã quá hạn. Vui lòng thanh toán sớm.",
      3: "Thông báo lần hai: tài khoản Maple House vẫn quá hạn. Tài khoản trễ hạn có thể bị tạm ngưng dịch vụ.",
      5: "THÔNG BÁO CUỐI: vui lòng thanh toán để tránh bị cắt điện. Tụi mình cũng không nỡ tắt đèn mấy cô ma-nơ-canh đâu.",
      9: "Đã nhận thanh toán. Cảm ơn quý khách đã giữ cho ngọn hải đăng luôn sáng!",
    },
  },
};

Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
