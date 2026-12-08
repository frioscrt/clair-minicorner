// Chữ Chapter 4 "Fine Print" (C4.3 phần 1: Đoạn 1–3, phần 2: Đoạn 4–6). Nạp SAU chu-chapter-3.js: trộn vào các bảng chữ đã có.
// Thoại lấy nguyên văn bản Clair đã chốt 08/12 (cot-truyen/nhap-chapter-4.md).
// Câu ghi "TẠM" là Claude viết thêm cho chỗ bản nháp chưa có chữ (tên việc, từng bước, câu Lina nghĩ lúc nhận việc…), chờ Clair duyệt.
// Người nói "audrey" = Fubuki (giữ id cũ để ván không lệch), "ivy" = cô Ivy chủ Crisp & Co. Cô Ivy không nói lóng.
// Phần 2: "juno" = chị Juno chủ Lumi Sparkle (xưng chị, gọi em), "celeste" = Shika (giữ id đối thủ cũ). Câu thắng/thua có sẵn của Shika
// (thi.js) đã hiện ở bảng kết quả trận nên cảnh sau trận chỉ có câu mới.
import { STRINGS } from "./chu.js";

const en = {
  scene: {
    // Đoạn 2: vừa tới phố
    c4Glass: [["lina", "Everything here is glass. I can see myself in every window."],
      ["lina", "Okay. Hair fine, outfit fine. I look like a professional. Probably."]],
    // Đoạn 3: lần đầu vào Crisp & Co.
    c4Ivy: [["ivy", "Fubuki sent you. She sends me everyone who's nervous."],
      ["ivy", "I'm Ivy. Forty years of cutting suits. A good jacket is armor, child."],
      ["lina", "Armor against what?"],
      ["ivy", "Against people who decide who you are before you open your mouth."]],
    c4Suit: [["lina", "Sharp lines. I feel like I could sign a contract in this."]],
    // Đoạn 3: mở hộp Linea
    c4Box: [["lina", "A free gift for one post? So this is what \"working with brands\" means."], ["lina", "…it can't always be this easy. Right?"]],
    // Đoạn 4: lần đầu vào Lumi Sparkle · đầu ca đầu · tan ca
    c4Juno: [["juno", "You're the Lina Fubuki keeps talking about? She's been texting me your posts all week."],
      ["juno", "I need someone for afternoons. Trend hunting, shoe ads. You in?"]],
    c4ShiftIn: [["juno", "One rule. An ad is a story, not a lie."],
      ["juno", "If the shoe pinches, we don't say it's comfy. We say it's made for dancing, not walking."],
      ["lina", "That's… still kind of a trick, isn't it?"],
      ["juno", "It's the truth, dressed up. There's a difference. You'll see."]],
    c4JunoPaid: [["lina", "\"The truth, dressed up.\" I think I get it. Kind of."]],
    // Đoạn 5: Shika ở trạm xe buýt · sau trận
    c4Shika: [["celeste", "You're the new girl Fubuki's hyping? I'm Shika."],
      ["celeste", "Founder. Three start-ups, four cities this month, one suitcase."],
      ["celeste", "Brands love new faces. Until a newer face shows up."],
      ["celeste", "Let's see if you can dress for a life on the move. Lumi Runway. Theme: travel."]],
    c4ShikaWin: [["celeste", "Fine. You're not just a new face."]],
    c4ShikaLose: [["celeste", "Lost because of the theme? Skill issue."], ["lina", "Tomorrow I pack better."]],
    // Đoạn 6: chụp xong ở đài phun nước
    c4KaiShot: [["kai", "Lina. Look at this one."], ["kai", "Lanterns, water, and you. That's my best photo this year."],
      ["lina", "(Lina looks at the camera screen longer than usual)"], ["lina", "That's me. That's really me. In Maison Pearl."]],
  },
  // Đoạn 6: chữ quanh buổi chụp (TẠM)
  c4PearlWait: "Kai said seven o'clock, at the fountain. A little longer…",
  c4PearlNoKai: "Kai's not here yet. He said seven.",
  c4PhotoT: "Maison Pearl",
  c4PhotoCap: "Lantern Tide Gala",
  c4PhotoNote: "Lina is wearing the whole Lantern Tide Gala set, on loan from Maison Pearl.",
  c4PhotoOk: "Show me!",
  c4PearlBack: "Lina gives the Gala set back to Maison Pearl.",
  storyMsg: {
    c4h1: "Hi Lina! Sorry for the random message.", c4h2: "I'm Fubuki. I do PR for fashion brands at Glassway Tower.",
    c4h3: "One of my brands saw your posts. They want to meet you.", c4h4: "It's a big one. I can't say the name in a DM. Come to Glass Office?",
    c4hMe: "On my way!",
    c4l1: "Ivy says you chose well. She never says that.", c4l2: "Before Maison Pearl, a little test run. Linea, my office brand.",
    c4l3: "Post a look with two office pieces. If they like it, there'll be a gift in the lobby locker.",
    c4p1: "LINA.", c4p2: "Maison Pearl said yes.",
    c4p3: "Shoot tonight at the fountain, 7 PM. They're lending you the whole Gala set.", c4p4: "Bring a photographer you trust.",
    c4kMe: "Kai. Are you free tonight? It's for Maison Pearl.", c4k1: "MAISON PEARL?? I'll bring every lens I own.",
  },
};
const vi = {
  scene: {
    c4Glass: [["lina", "Ở đây cái gì cũng bằng kính. Cửa sổ nào cũng thấy mình trong đó."],
      ["lina", "Được rồi. Tóc ổn, đồ ổn. Nhìn cũng ra dáng dân chuyên. Chắc vậy."]],
    c4Ivy: [["ivy", "Fubuki gửi cháu qua đây. Ai đang run là Fubuki gửi qua cô hết."],
      ["ivy", "Cô là Ivy. Bốn mươi năm cắt vest. Một cái áo khoác tốt là áo giáp đó cháu."],
      ["lina", "Áo giáp chống lại cái gì hả cô?"],
      ["ivy", "Chống lại những người quyết định cháu là ai trước khi cháu kịp mở miệng."]],
    c4Suit: [["lina", "Đường cắt gọn ghê. Mặc vô thấy ký hợp đồng được luôn."]],
    c4Box: [["lina", "Đăng một bài mà được quà? Vậy ra \"làm với nhãn hàng\" là vầy."], ["lina", "…chắc đâu phải lúc nào cũng dễ vậy. Đúng không?"]],
    c4Juno: [["juno", "Em là Lina mà Fubuki nhắc suốt đó hả? Cả tuần nó gửi bài em cho chị hoài."],
      ["juno", "Chị đang cần người ca chiều. Săn trend, chụp quảng cáo giày. Em làm không?"]],
    c4ShiftIn: [["juno", "Một luật thôi. Quảng cáo là kể chuyện, không phải nói dối."],
      ["juno", "Giày mà chật thì mình không nói nó êm. Mình nói nó sinh ra để nhảy, không phải để đi bộ."],
      ["lina", "Vậy… vẫn là mẹo mà chị?"],
      ["juno", "Là sự thật được trang điểm. Khác nhau đó. Rồi em sẽ thấy."]],
    c4JunoPaid: [["lina", "\"Sự thật được trang điểm.\" Hình như mình hiểu. Hơi hơi."]],
    c4Shika: [["celeste", "Cậu là cô gái mới mà Fubuki đang thổi lên đó hả? Tớ là Shika."],
      ["celeste", "Nhà sáng lập. Ba start-up, tháng này bốn thành phố, một cái vali."],
      ["celeste", "Nhãn hàng mê gương mặt mới lắm. Tới khi có gương mặt mới hơn."],
      ["celeste", "Để coi cậu có biết mặc cho một cuộc sống luôn di chuyển không. Lumi Runway. Đề: du lịch."]],
    c4ShikaWin: [["celeste", "Thôi được. Cậu không chỉ là gương mặt mới."]],
    c4ShikaLose: [["celeste", "Thua tại đề hả? Skill issue."], ["lina", "Mai mình \"xếp vali\" kỹ hơn."]],
    c4KaiShot: [["kai", "Lina. Coi tấm này nè."], ["kai", "Đèn lồng, nước, và cậu. Tấm đẹp nhất năm nay của tớ đó."],
      ["lina", "(Lina nhìn màn hình máy ảnh lâu hơn bình thường)"], ["lina", "Là mình. Đúng là mình. Trong đồ Maison Pearl."]],
  },
  c4PearlWait: "Kai hẹn 7 giờ tối ở đài phun nước. Chờ thêm chút nữa…",
  c4PearlNoKai: "Kai chưa tới. Kai hẹn 7 giờ mà.",
  c4PhotoT: "Maison Pearl",
  c4PhotoCap: "Lantern Tide Gala",
  c4PhotoNote: "Lina mặc nguyên bộ Lantern Tide Gala, Maison Pearl cho mượn.",
  c4PhotoOk: "Cho tớ coi!",
  c4PearlBack: "Lina trả bộ Gala lại cho Maison Pearl.",
  storyMsg: {
    c4h1: "Chào Lina! Xin lỗi tự nhiên nhắn vậy nha.", c4h2: "Tớ là Fubuki. Tớ làm PR cho mấy nhãn thời trang ở toà Glassway.",
    c4h3: "Một nhãn của tớ thấy bài cậu đăng. Họ muốn gặp cậu.", c4h4: "Nhãn lớn lắm. Nhắn tin không nói tên được. Cậu qua Glass Office nha?",
    c4hMe: "Tớ tới liền!",
    c4l1: "Cô Ivy khen cậu chọn khéo. Cô ấy chẳng bao giờ khen ai.", c4l2: "Trước Maison Pearl, chạy thử một vụ nhỏ nha. Linea, nhãn công sở của tớ.",
    c4l3: "Đăng một bộ có hai món công sở. Họ ưng thì sẽ có quà trong tủ gửi đồ ở sảnh.",
    c4p1: "LINA.", c4p2: "Maison Pearl gật rồi.",
    c4p3: "Tối nay chụp ở đài phun nước, 7 giờ. Họ cho mượn nguyên bộ Gala.", c4p4: "Dẫn theo một thợ chụp cậu tin nha.",
    c4kMe: "Kai. Tối nay rảnh không? Chụp cho Maison Pearl đó.", c4k1: "MAISON PEARL?? Tớ mang hết ống kính trong nhà theo.",
  },
};

// Đoạn 2: lời Fubuki lúc gặp (thay lời chào lần đầu). Câu cuối khác nhau: đang mang dép đi biển (talk_@sandals) hay không.
const FB_EN = ["Lina! You're even cuter in person. I'm Fubuki.", "Okay, I can say it now. The brand is Maison Pearl.",
  ["lina", "MAISON PEARL? The one with the pearl buttons? The one my professors talked about?"],
  "That one. They're launching a Special Limited collection. Lantern Tide Gala.",
  "They want a fresh face for the campaign. Not a model. Someone real.",
  "Things are about to get serious.", ["lina", "(Lina covers her face; Fubuki laughs)"]];
const FB_VI = ["Lina! Ngoài đời còn xinh hơn trên ảnh. Tớ là Fubuki nè.", "Rồi, giờ nói được rồi. Nhãn đó là Maison Pearl.",
  ["lina", "MAISON PEARL? Cái nhãn nút ngọc trai đó hả? Cái mà thầy cô tớ nhắc suốt hồi đi học?"],
  "Đúng nó. Họ sắp ra mắt một bộ Special Limited. Tên là Lantern Tide Gala.",
  "Họ muốn một gương mặt mới cho chiến dịch. Không phải người mẫu. Một người thật.",
  "Tới công chuyện rồi.", ["lina", "(Lina ôm mặt; Fubuki bật cười)"]];
const FB_END_EN = ["Crisp & Co., right there. Tell Ivy I sent you."], FB_END_VI = ["Crisp & Co. ngay kia. Nói với cô Ivy là tớ giới thiệu."];

const qEn = {
  c4Hi: {
    name: "A message from a stranger",   // TẠM
    think: ["Level 4. Four! Mira's going to make me a cake again.", "…why does my Innex have a message from someone I don't know?"],
    steps: ["Read Fubuki's messages", "Go to Glass Office"],   // TẠM
    done: "",
  },
  c4Fubuki: {
    name: "Fubuki",   // TẠM
    think: ["Someone who does PR for fashion brands. Fubuki said Glass Office… she must be around here."],   // TẠM
    steps: ["Meet Fubuki at the kiosk (7:00–21:00)"],   // TẠM
    talk: { 0: [...FB_EN, "But first. You can't walk into a Maison Pearl meeting looking like a weekend.", ...FB_END_EN] },
    "talk_@sandals": { 0: [...FB_EN, "But first. You can't walk into a Maison Pearl meeting in beach sandals.", ["lina", "(Lina looks down at her feet)"], ...FB_END_EN] },
    done: "",
  },
  c4Ivy: {
    name: "Armor",   // TẠM
    think: ["Crisp & Co. Fubuki said to tell Ivy she sent me."],   // TẠM
    steps: ["Visit Crisp & Co.", "Buy one office piece"],
    done: "",
  },
  c4Linea: {
    name: "A little test run",   // TẠM
    think: ["Two office pieces, one post. For Linea. I can do that."],   // TẠM
    steps: ["Post a look with 2+ office pieces", "Open the gift in the Glassway lobby locker (next morning)"],   // TẠM
    done: "",
  },
  c4Juno: {
    name: "Truth, dressed up",   // TẠM
    think: ["Lumi Sparkle is Juno's shoe shop. Her job post said afternoons… let's drop by."],   // TẠM
    steps: ["Visit Lumi Sparkle", "Message Juno for a shift"],
    done: "",
  },
  c4Shift: {
    name: "Afternoon at Lumi Sparkle",   // TẠM
    think: ["Tomorrow, 1 PM, Lumi Sparkle. Trend hunting and shoe ads!"],   // TẠM
    steps: ["Work your shift at Lumi Sparkle (13:00–17:00)"],
    done: "",
  },
  c4Shika: {
    name: "One suitcase",   // TẠM
    think: ["Someone with a silver suitcase has been standing at the Glass Office bus stop all day…"],   // TẠM
    steps: ["Go to the bus stop in Glass Office"],
    done: "",
  },
  c4Duel: {
    name: "Theme: travel",   // TẠM
    think: ["A travel look. Easy to walk in, cute in photos. Let's pack!"],   // TẠM
    steps: ["Go to Lumi Runway", "Duel Shika"],
    done: "",
  },
  c4Rematch: {
    name: "Shika, next trip",   // TẠM
    think: ["Suitcase packed better this time. Round two."],   // TẠM
    steps: ["Beat Shika at Lumi Runway"],
    done: "",
  },
  c4Pearl: {
    name: "Maison Pearl",   // TẠM
    think: ["Maison Pearl. Tonight. In the Gala set. Okay, breathe, Lina.", "Fubuki said bring a photographer I trust. That's Kai."],   // TẠM
    steps: ["Message Kai", "Shoot at the Glass Office fountain (19:00–21:00)"],
    done: "",
  },
};
const qVi = {
  c4Hi: {
    name: "Tin nhắn người lạ",   // TẠM
    think: ["Cấp 4. Bốn luôn! Thế nào Mira cũng lại làm bánh cho coi.", "…ủa sao Innex có tin nhắn của người lạ vậy?"],
    steps: ["Đọc tin nhắn của Fubuki", "Tới Glass Office"],
    done: "",
  },
  c4Fubuki: {
    name: "Fubuki",
    think: ["Người làm PR cho nhãn thời trang. Fubuki bảo Glass Office… chắc đang đứng đâu quanh đây."],   // TẠM
    steps: ["Gặp Fubuki ở quầy cà phê (7:00–21:00)"],
    talk: { 0: [...FB_VI, "Mà trước hết nè. Không ai bước vào phòng họp Maison Pearl với bộ đồ cuối tuần hết.", ...FB_END_VI] },
    "talk_@sandals": { 0: [...FB_VI, "Mà trước hết nè. Không ai bước vào phòng họp của Maison Pearl bằng dép đi biển hết.", ["lina", "(Lina nhìn xuống chân)"], ...FB_END_VI] },
    done: "",
  },
  c4Ivy: {
    name: "Áo giáp",   // TẠM
    think: ["Crisp & Co. Fubuki dặn nói với cô Ivy là Fubuki giới thiệu."],   // TẠM
    steps: ["Ghé Crisp & Co.", "Mua một món công sở"],
    done: "",
  },
  c4Linea: {
    name: "Chạy thử một vụ nhỏ",   // TẠM
    think: ["Hai món công sở, một bài đăng. Cho Linea. Dễ mà."],   // TẠM
    steps: ["Đăng bài mặc ít nhất 2 món công sở", "Sáng hôm sau mở hộp quà ở tủ gửi đồ sảnh Glassway"],
    done: "",
  },
  c4Juno: {
    name: "Sự thật được trang điểm",   // TẠM
    think: ["Lumi Sparkle là tiệm giày của chị Juno. Tin tuyển ghi ca chiều… ghé thử coi."],   // TẠM
    steps: ["Ghé Lumi Sparkle", "Nhắn chị Juno xin ca"],
    done: "",
  },
  c4Shift: {
    name: "Buổi chiều ở Lumi Sparkle",   // TẠM
    think: ["Mai 1 giờ chiều, Lumi Sparkle. Săn trend với chụp quảng cáo giày!"],   // TẠM
    steps: ["Làm ca ở Lumi Sparkle (13:00–17:00)"],
    done: "",
  },
  c4Shika: {
    name: "Một cái vali",   // TẠM
    think: ["Có ai kéo vali bạc đứng ở trạm xe buýt Glass Office cả ngày nay…"],   // TẠM
    steps: ["Tới trạm xe buýt ở Glass Office"],
    done: "",
  },
  c4Duel: {
    name: "Đề: du lịch",   // TẠM
    think: ["Đồ đi du lịch. Đi bộ thoải mái mà lên ảnh vẫn xinh. Xếp vali thôi!"],   // TẠM
    steps: ["Tới Lumi Runway", "Đấu với Shika"],
    done: "",
  },
  c4Rematch: {
    name: "Shika, chuyến sau",   // TẠM
    think: ["Lần này vali xếp kỹ rồi. Hiệp hai."],   // TẠM
    steps: ["Thắng Shika ở Lumi Runway"],
    done: "",
  },
  c4Pearl: {
    name: "Maison Pearl",
    think: ["Maison Pearl. Tối nay. Mặc bộ Gala. Bình tĩnh, Lina.", "Fubuki dặn dẫn theo thợ chụp mình tin. Vậy là Kai rồi."],   // TẠM
    steps: ["Nhắn Kai", "Chụp ở đài phun nước Glass Office (19:00–21:00)"],
    done: "",
  },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
