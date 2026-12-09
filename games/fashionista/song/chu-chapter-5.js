// Chữ Chapter 5 "Center Stage" (C5.3 phần 1: Đoạn 1–3). Nạp SAU chu-chapter-4.js: trộn vào các bảng chữ đã có.
// Thoại lấy nguyên văn bản Clair đã chốt 09/12 (cot-truyen/nhap-chapter-5.md).
// Câu ghi "TẠM" là Claude viết thêm cho chỗ bản nháp chưa có chữ (tên việc, từng bước, chữ trên màn LED, bảng Style Chart…), chờ Clair duyệt.
// Người nói "audrey" = Fubuki (giữ id cũ), "momo" = Momo chủ Pixel Pop. Câu lóng chỉ giữ ở bản VI ("Bốc trúng secret"), bản EN dịch nghĩa.
import { STRINGS } from "./chu.js";

// Đoạn 2: Roxy gặp Lina lần đầu (thay lời chào thường)
const RX_EN = ["You came! Welcome to Neon Y2K. Loud, cheap, open late.",
  "See that stage? TONIGHT. Show nights, every week. Whole street shows up.",
  "Ne.On wants it. Virtual Realm showcase, every night. No more show nights.",
  ["lina", "Why here? They could rent any hall in Port Lumi."],
  "Because the crowd's already here. Free views, free votes.",
  "And because Maison Pearl got your face. They need a fight."];
const RX_VI = ["Tới rồi nè! Chào mừng tới Neon Y2K. Ồn, rẻ, mở khuya.",
  "Thấy sân khấu kia không? TONIGHT. Tuần nào cũng có đêm diễn. Cả phố kéo ra.",
  "Ne.On muốn lấy nó. Trình diễn Virtual Realm, đêm nào cũng vậy. Hết đêm diễn.",
  ["lina", "Sao lại là chỗ này? Họ thuê hội trường nào ở Port Lumi chẳng được."],
  "Vì đám đông có sẵn ở đây rồi. Lượt xem miễn phí, phiếu bầu miễn phí.",
  "Mà còn vì Maison Pearl có mặt cậu. Họ cần một trận để đánh."];
// Đoạn 2: Lina nhìn lookbook trên màn LED, rồi Roxy (câu cuối đổi khi Lina đang mặc ≥ 2 món y2k)
const LOOK_EN = [["lina", "Wait. Look at that hair."],
  ["lina", "Take the hair away and it's a nice jacket with wings. With the hair, it's a whole other world."],
  ["lina", "I've been dressing from the neck down this whole time."],
  ["roxy", "Yeah, yeah. It's gorgeous. That's the annoying part."]];
const LOOK_VI = [["lina", "Khoan. Nhìn cái tóc kìa."],
  ["lina", "Bỏ tóc ra thì chỉ là cái áo khoác có cánh. Có tóc vào là thành nguyên một thế giới khác."],
  ["lina", "Từ trước tới giờ mình toàn phối đồ từ cổ trở xuống."],
  ["roxy", "Ừ, ừ. Đẹp. Bực ở chỗ đó đó."]];
// Đoạn 3: sau khi quay máy viên nang, cả hai trường hợp
const CURL_EN = ["lina", "Lumi Curl is right on this street. …I'm just going to look."];
const CURL_VI = ["lina", "Lumi Curl nằm ngay phố này. …Mình ghé coi thôi."];

const en = {
  scene: {
    // Đoạn 2: vừa tới phố
    c5Neon: [["lina", "So many lights. My eyes need sunglasses at night."], ["lina", "…and that logo is on every single wall."]],
    c5Look: [...LOOK_EN, ["roxy", "Anyway. You can't fight in office clothes. Go see Momo at Pixel Pop."]],
    c5LookY: [...LOOK_EN, ["roxy", "Okay, you already dress like us. Still, go say hi to Momo."]],
    // Đoạn 3: lần đầu vào Pixel Pop · mua xong
    c5Momo: [["momo", "Roxy sent you? Welcome to the year 2000!"],
      ["momo", "Everyone wants the Virtual Realm twin waves this week. Half my customers bring the same photo."],
      ["lina", "Me too, honestly. Who even does hair like that?"],
      ["momo", "Ne.On's stylist, behind three locked doors. But Suri at Lumi Curl gets pretty close."],
      ["momo", "I sell butterfly clips. Ne.On sells a dream. Hard to compete."]],
    c5MomoBuy: [["momo", "Oh! Have you tried the capsule machine outside? First spin of the day is free."], ["momo", "Mostly socks. Sometimes something wild."]],
    // Đoạn 3: quay xong, theo viên hiếm nhất
    c5Socks: [["lina", "Socks. Momo was right."], CURL_EN],
    c5Lucky: [["lina", "Lucky pull."], CURL_EN],
  },
  // Đoạn 1: bảng Style Chart ghim trên Innex (số phiếu cố định, không tính thật; Clair chốt mục 4)
  c5ChartTag: "Port Lumi Style Chart", c5ChartMeta: "@innex.chart · this week",   // TẠM
  c5ChartRows: ["#1 VIRTUAL REALM · Ne.On", "#2 LANTERN TIDE GALA · Maison Pearl"], c5ChartGap: "86 votes apart",
  // Đoạn 2: chữ chạy trên màn LED (TẠM)
  c5LookTop: "NE.ON PRESENTS", c5LookName: "VIRTUAL REALM", c5LookTap: "Tap to look away",
  storyMsg: {
    c5f1: "Lina. Did you see the chart.", c5f2: "Eighty-six votes. EIGHTY-SIX.",
    c5f3: "My boss has refreshed that page all night. I know because I have too.",
    c5fAC: "Your face is on our banner. Every vote is kind of for you.",
    c5fB: "They used another model. People keep asking where the real Gala girl went.",
    c5r1: "Yo. Gala girl, right?", c5r2: "I'm Roxy. I DJ on the neon street.", c5r3: "Come see my street while it's still mine. Tonight's fine.",
    c5rMe: "Still yours? What does that mean?", c5r4: "Come and see.",
  },
};
const vi = {
  scene: {
    c5Neon: [["lina", "Đèn nhiều quá. Mắt mình cần kính râm ban đêm luôn."], ["lina", "…mà cái logo kia dán trên mọi bức tường."]],
    c5Look: [...LOOK_VI, ["roxy", "Thôi. Đồ công sở thì đánh đấm gì. Qua Pixel Pop gặp Momo đi."]],
    c5LookY: [...LOOK_VI, ["roxy", "Ờ, cậu mặc ra dáng dân ở đây rồi đó. Mà vẫn qua chào Momo đi."]],
    c5Momo: [["momo", "Roxy gửi qua hả? Chào mừng tới năm 2000!"],
      ["momo", "Tuần này ai cũng muốn kiểu tóc hai bím Virtual Realm. Nửa số khách mang cùng một tấm ảnh."],
      ["lina", "Nói thật tớ cũng muốn. Ai làm được cái tóc đó vậy?"],
      ["momo", "Thợ của Ne.On, giấu sau ba lớp cửa. Mà chị Suri ở Lumi Curl làm cũng gần giống lắm."],
      ["momo", "Tớ bán kẹp bướm. Ne.On bán giấc mơ. Khó đua lắm."]],
    c5MomoBuy: [["momo", "À! Cậu thử máy viên nang ngoài kia chưa? Lượt đầu mỗi ngày miễn phí đó."], ["momo", "Toàn ra tất. Thỉnh thoảng ra món dữ dằn."]],
    c5Socks: [["lina", "Tất. Momo nói đúng thiệt."], CURL_VI],
    c5Lucky: [["lina", "Bốc trúng secret."], CURL_VI],
  },
  c5ChartTag: "Port Lumi Style Chart", c5ChartMeta: "@innex.chart · tuần này",   // TẠM
  c5ChartRows: ["#1 VIRTUAL REALM · Ne.On", "#2 LANTERN TIDE GALA · Maison Pearl"], c5ChartGap: "cách nhau 86 phiếu",
  c5LookTop: "NE.ON PRESENTS", c5LookName: "VIRTUAL REALM", c5LookTap: "Chạm để rời mắt khỏi màn hình",   // TẠM
  storyMsg: {
    c5f1: "Lina. Cậu thấy bảng xếp hạng chưa.", c5f2: "Tám mươi sáu phiếu. TÁM MƯƠI SÁU.",
    c5f3: "Sếp tớ bấm tải lại trang đó cả đêm. Tớ biết vì tớ cũng vậy.",
    c5fAC: "Mặt cậu đang nằm trên banner của tụi tớ. Phiếu nào cũng có phần cho cậu.",
    c5fB: "Họ dùng người mẫu khác. Mà người ta cứ hỏi cô gái Gala thật đi đâu rồi.",
    c5r1: "Ê. Cô gái Gala đúng không?", c5r2: "Tớ Roxy. Tớ làm DJ ở phố neon.", c5r3: "Qua xem phố tớ đi, lúc nó còn là của tớ. Tối nay cũng được.",
    c5rMe: "Còn là của cậu? Nghĩa là sao?", c5r4: "Qua rồi biết.",
  },
};

const qEn = {
  c5Chart: {
    name: "The chart",   // TẠM
    think: ["Level 5. Style Star. Okay, that one sounds made up.", "…why is Innex showing me a chart?"],
    steps: ["Read your messages", "Go to Neon Y2K"],   // TẠM
    done: "",
  },
  c5Roxy: {
    name: "Neon Y2K",   // TẠM
    think: ["Roxy said come see her street. She DJs there… she must be around somewhere."],   // TẠM
    steps: ["Find Roxy (photo booth, food truck or stage, afternoon to night)"],   // TẠM
    talk: { 0: RX_EN },
    done: "",
  },
  c5Momo: {
    name: "Pixel Pop",   // TẠM
    think: ["Pixel Pop. Momo. Can't fight in office clothes, apparently."],   // TẠM
    steps: ["Visit Pixel Pop", "Buy one piece"],   // TẠM
    done: "",
  },
  c5Capsule: {
    name: "Mostly socks",   // TẠM
    think: ["A free spin every morning? Okay, one try."],   // TẠM
    steps: ["Spin the capsule machine once"],   // TẠM
    done: "",
  },
};
const qVi = {
  c5Chart: {
    name: "Bảng xếp hạng",   // TẠM
    think: ["Cấp 5. Style Star. Nghe như tên ai bịa ra vậy.", "…ủa sao Innex hiện cái bảng xếp hạng gì đây?"],
    steps: ["Đọc tin nhắn", "Tới Neon Y2K"],   // TẠM
    done: "",
  },
  c5Roxy: {
    name: "Neon Y2K",   // TẠM
    think: ["Roxy rủ qua xem phố. Roxy làm DJ ở đó… chắc đang đứng đâu quanh đây."],   // TẠM
    steps: ["Tìm Roxy (buồng chụp ảnh, xe đồ ăn hoặc sân khấu, chiều tới tối)"],   // TẠM
    talk: { 0: RX_VI },
    done: "",
  },
  c5Momo: {
    name: "Pixel Pop",   // TẠM
    think: ["Pixel Pop. Momo. Nghe nói đồ công sở thì đánh đấm gì."],   // TẠM
    steps: ["Ghé Pixel Pop", "Mua một món"],   // TẠM
    done: "",
  },
  c5Capsule: {
    name: "Toàn ra tất",   // TẠM
    think: ["Sáng nào cũng được quay miễn phí một lượt? Thử một lần coi."],   // TẠM
    steps: ["Quay một lượt máy viên nang"],   // TẠM
    done: "",
  },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
