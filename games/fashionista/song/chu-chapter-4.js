// Chữ Chapter 4 "Fine Print" (C4.3 phần 1: Đoạn 1–3, phần 2: Đoạn 4–6, phần 3: Đoạn 7–9). Nạp SAU chu-chapter-3.js: trộn vào các bảng chữ đã có.
// Thoại lấy nguyên văn bản Clair đã chốt 08/12 (cot-truyen/nhap-chapter-4.md).
// Câu ghi "TẠM" là Claude viết thêm cho chỗ bản nháp chưa có chữ (tên việc, từng bước, câu Lina nghĩ lúc nhận việc…), chờ Clair duyệt.
// Người nói "audrey" = Fubuki (giữ id cũ để ván không lệch), "ivy" = cô Ivy chủ Crisp & Co. Cô Ivy không nói lóng.
// Phần 2: "juno" = chị Juno chủ Lumi Sparkle (xưng chị, gọi em), "celeste" = Shika (giữ id đối thủ cũ). Câu thắng/thua có sẵn của Shika
// (thi.js) đã hiện ở bảng kết quả trận nên cảnh sau trận chỉ có câu mới.
import { STRINGS } from "./chu.js";

// Đoạn 8: phần chung của lời Fubuki đêm ra mắt (câu kể vải rơi là TẠM)
const LAUNCH_EN = [["lina", "(The cloth slides off: a machine as tall as a person, pearl shell, tiny lanterns all around)"],   // TẠM
  ["audrey", "Special Limited. You can't buy these pieces in any shop. Only here."],
  ["audrey", "Pick a banner, use a ticket, and the machine picks for you."],
  ["audrey", "Tonight it's open just for the launch. After this, only on the first Sunday of each month."],
  ["audrey", "Here. Your first Pearl Ticket, from me. This machine only takes these."]];
const LAUNCH_VI = [["lina", "(Tấm vải phủ trượt xuống: một máy gacha cao bằng người, vỏ ngọc trai, đèn lồng nhỏ treo quanh)"],
  ["audrey", "Special Limited. Mấy món này không tiệm nào bán. Chỉ có ở đây."],
  ["audrey", "Chọn banner, bỏ vé vào, rồi máy chọn giùm cậu."],
  ["audrey", "Tối nay máy mở riêng cho buổi ra mắt. Sau này chỉ mở Chủ nhật đầu tiên mỗi tháng thôi."],
  ["audrey", "Nè. Vé Ngọc Trai đầu tiên, tớ tặng. Máy này chỉ nhận loại vé này thôi."]];
// Đoạn 9: Fubuki ở đài phun nước. Câu đầu theo lựa chọn Đoạn 7 (talk_c4A…), rồi chung cả ba nhánh, cuối là Lina nghĩ.
const FT_EN = ["Can I tell you something? I used to want to be the girl on the banner.", "Now I write the captions for her.",
  ["lina", "Do you like it?"], "Some days. Tonight, yes.",
  ["lina", "Ivy said a jacket is armor. Juno said an ad is the truth, dressed up."],
  ["lina", "I think a name is the one thing nobody else gets to edit."]];
const FT_VI = ["Kể cậu nghe cái này nha. Hồi trước tớ cũng muốn làm cô gái trên banner.", "Giờ tớ ngồi viết chú thích cho cô ấy.",
  ["lina", "Cậu có thích không?"], "Có hôm thích. Tối nay thì có.",
  ["lina", "Cô Ivy nói áo khoác là áo giáp. Chị Juno nói quảng cáo là sự thật được trang điểm."],
  ["lina", "Chắc cái tên mới là thứ duy nhất không ai được sửa thay mình."]];
const FT_A_EN = "You did what the contract said. Nobody can blame you for that.";
const FT_B_EN = "You said no to Maison Pearl. Do you know how many people in that tower wish they could?";
const FT_C_EN = "\"Edited.\" One word. My boss almost fainted. I almost cheered.";
const FT_A_VI = "Cậu làm đúng hợp đồng. Không ai trách cậu được.";
const FT_B_VI = "Cậu dám từ chối Maison Pearl. Cậu biết trong toà đó bao nhiêu người ước được như vậy không?";
const FT_C_VI = "\"Ảnh có chỉnh.\" Mấy chữ thôi. Sếp tớ suýt xỉu. Tớ suýt vỗ tay.";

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
    // Đoạn 8: đêm ra mắt ở sảnh Glassway (câu thứ hai theo lựa chọn Đoạn 7, câu kể vải rơi là TẠM)
    c4LaunchAC: [["audrey", "You came! Okay, this is the real reason Maison Pearl built a machine in my lobby."], ["audrey", "Your photo is running on every screen in the building."], ...LAUNCH_EN],
    c4LaunchB: [["audrey", "You came! Okay, this is the real reason Maison Pearl built a machine in my lobby."], ["audrey", "Their model looks great. She's just not you."], ...LAUNCH_EN],
    c4Shards: [["audrey", "Duplicates turn into shards. Collect enough, and you pick any piece you want."],
      ["audrey", "And every thirty spins, the machine promises one piece of the set. Promise."]],
    c4NeOn: [["lina", "(Every phone in the lobby buzzes at once. A new Innex post.)"],   // TẠM
      ["neon", "Pearls? Lanterns? Cute."], ["neon", "Glass is boring. Neon never sleeps."], ["neon", "Coming soon: VIRTUAL REALM."],
      ["audrey", "Ugh. Ne.On. They own every wall in Neon Y2K, and they hate Maison Pearl."], ["audrey", "Don't worry about them. Yet."]],
  },
  // Đoạn 7: một dòng báo được/mất sau khi chọn (TẠM, số theo C4_PICK)
  c4PickT: { c4A: "Contract paid: +600 coins · +400 followers · Kai −1 ♥", c4B: "Shoot fee only: +100 coins · Kai +1 ♥ · Fubuki −1 ♥",
    c4C: "Contract paid: +600 coins · +100 followers · Maison Pearl won't send you requests anymore" },
  // Đoạn 8 (TẠM)
  c4LaunchWait: "The launch starts at 7 PM. The machine is still under its cloth…",
  c4LaunchLate: "The launch party is over. Fubuki said come back tomorrow evening.",
  c4TicketT: "Fubuki gave you 1 Pearl Ticket!",
  c4NeOnPost: "Pearls? Lanterns? Cute. Glass is boring. Neon never sleeps. Coming soon: VIRTUAL REALM.",
  c4HonestTag: "Stranger",
  c4HonestPost: "Saw Lina's Maison Pearl post. \"Edited\" right there in the caption. Respect for being honest.",   // câu cuối theo bản nháp, câu đầu TẠM
  // bảng Hết Chapter 4
  ch4Title: "Fine Print", ch4End: "End of Chapter 4",
  ch4EndLine: "A sharp jacket, a first contract, a photo that wasn't quite her, and a pearl machine glowing in the lobby. Somewhere across town, the neon is getting brighter.",
  // Đoạn 7: lần tới gặp (nói chuyện thường)
  sayIf: { c4KaiA: "I still have the real one. If you ever want it.", c4FubukiB: "My boss yelled for an hour. …I'd have said no too, honestly." },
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
    c4e1: "The final campaign photo is here!", c4e2: "Maison Pearl wants you to post it today. Launch is tomorrow night.",
    c4e3: "[Photo] Smaller waist, longer legs, skin smooth as plastic, bigger eyes. The lanterns behind her are exactly the same.",   // TẠM: ảnh kể bằng lời
    c4eMe: "…is that me?",
    c4ek1: "Lina. Did you see?", c4ek2: "That's my photo. They changed your face.",
    c4f1: "I know. I'm sorry. This is how big brands work.", c4f2: "The contract says \"post the final photo\". That's the fine print.",
    c4A1: "Okay. I'll post it.", c4A2: "…okay. It's your face, your call.",
    c4B1: "I can't post this. That's not me.", c4B2: "…I understand. I'll tell them. They won't be happy.",
    c4C1: "I'll post it. But I'm writing \"edited\" in the caption.", c4C2: "…that's bold. Maison Pearl won't love it.", c4C3: "Ha. That's my girl.",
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
    c4LaunchAC: [["audrey", "Tới rồi! Rồi, đây mới là lý do Maison Pearl dựng máy ngay sảnh toà tớ."], ["audrey", "Ảnh cậu đang chạy khắp toà kìa."], ...LAUNCH_VI],
    c4LaunchB: [["audrey", "Tới rồi! Rồi, đây mới là lý do Maison Pearl dựng máy ngay sảnh toà tớ."], ["audrey", "Người mẫu của họ đẹp, mà không phải cậu."], ...LAUNCH_VI],
    c4Shards: [["audrey", "Ra trùng thì thành mảnh. Gom đủ mảnh thì tự chọn món mình thích."],
      ["audrey", "Mà cứ ba mươi lượt là máy hứa chắc một món trong bộ. Hứa đó."]],
    c4NeOn: [["lina", "(Điện thoại mọi người trong sảnh cùng rung. Có bài mới trên Innex.)"],
      ["neon", "Ngọc trai? Đèn lồng? Dễ thương ghê."], ["neon", "Kính thì chán. Neon không bao giờ ngủ."], ["neon", "Sắp ra mắt: VIRTUAL REALM."],
      ["audrey", "Trời. Ne.On. Cả Neon Y2K tường nào cũng dán quảng cáo của họ, mà họ ghét Maison Pearl lắm."], ["audrey", "Kệ họ đi. Tạm thời."]],
  },
  c4PickT: { c4A: "Tiền hợp đồng: +600 xu · +400 follower · Kai −1 ♥", c4B: "Chỉ có phí chụp: +100 xu · Kai +1 ♥ · Fubuki −1 ♥",
    c4C: "Tiền hợp đồng: +600 xu · +100 follower · Maison Pearl không gửi lời nhờ cho cậu nữa" },
  c4LaunchWait: "7 giờ tối mới ra mắt. Cái máy vẫn còn phủ vải…",
  c4LaunchLate: "Buổi ra mắt tan rồi. Fubuki dặn tối mai quay lại.",
  c4TicketT: "Fubuki tặng 1 Vé Ngọc Trai!",
  c4NeOnPost: "Ngọc trai? Đèn lồng? Dễ thương ghê. Kính thì chán. Neon không bao giờ ngủ. Sắp ra mắt: VIRTUAL REALM.",
  c4HonestTag: "Người lạ",
  c4HonestPost: "Thấy bài Maison Pearl của Lina. Ghi hẳn \"ảnh có chỉnh\" ở dưới. Tôn trọng vì dám nói thật.",
  ch4Title: "Fine Print", ch4End: "Hết Chapter 4",
  ch4EndLine: "Một chiếc áo khoác gọn, hợp đồng đầu tiên, một tấm ảnh không hẳn là mình, và cái máy ngọc trai sáng đèn giữa sảnh. Ở đầu kia thị trấn, đèn neon đang sáng dần lên.",
  sayIf: { c4KaiA: "Tớ vẫn giữ tấm thật. Khi nào cậu muốn thì lấy.", c4FubukiB: "Sếp tớ la cả tiếng đồng hồ. …nói thật, tớ mà là cậu chắc cũng từ chối." },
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
    c4e1: "Ảnh chiến dịch bản cuối về rồi nè!", c4e2: "Maison Pearl muốn cậu đăng hôm nay. Tối mai ra mắt rồi.",
    c4e3: "[Ảnh] Eo nhỏ lại, chân dài ra, da trơn như nhựa, mắt to hơn. Đèn lồng sau lưng vẫn y nguyên.",
    c4eMe: "…đây là tớ hả?",
    c4ek1: "Lina. Cậu thấy chưa?", c4ek2: "Đó là ảnh tớ chụp. Họ đổi mặt cậu luôn rồi.",
    c4f1: "Tớ biết. Tớ xin lỗi. Nhãn lớn làm vậy đó.", c4f2: "Hợp đồng ghi \"đăng ảnh bản cuối\". Chữ nhỏ là vậy đó.",
    c4A1: "Ừ. Tớ đăng.", c4A2: "…ừ. Mặt cậu, cậu quyết.",
    c4B1: "Tớ không đăng được. Đó đâu phải tớ.", c4B2: "…tớ hiểu. Để tớ báo họ. Họ sẽ không vui đâu.",
    c4C1: "Tớ đăng. Mà tớ ghi \"ảnh có chỉnh\" ở dưới.", c4C2: "…gan ghê. Maison Pearl không thích đâu.", c4C3: "Ha. Đúng là Lina.",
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
    steps: ["Say hi at the Crisp & Co. counter", "Buy one office piece"],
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
    steps: ["Say hi at the Lumi Sparkle counter", "Message Juno for a shift"],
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
  c4Edit: {
    name: "The fine print",   // TẠM
    think: ["Fubuki sent the final photo. But… who is that girl?"],   // TẠM
    steps: ["Reply to Fubuki"],   // TẠM
    done: "",
  },
  c4Launch: {
    name: "Launch night",   // TẠM
    think: ["Maison Pearl launches tonight in the Glassway lobby. That machine under the cloth… finally!"],   // TẠM
    steps: ["Go to the Glassway lobby (19:00–22:00)", "Spin once at the special machine"],   // TẠM
    done: "",
  },
  c4Fountain: {
    name: "A name",   // TẠM
    think: ["Fubuki went to sit by the fountain. I'll go join her."],   // TẠM
    steps: ["Meet Fubuki at the fountain"],   // TẠM
    talk: { 0: FT_EN }, talk_c4A: { 0: [FT_A_EN, ...FT_EN] }, talk_c4B: { 0: [FT_B_EN, ...FT_EN] }, talk_c4C: { 0: [FT_C_EN, ...FT_EN] },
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
    steps: ["Chào chủ tiệm ở quầy Crisp & Co.", "Mua một món công sở"],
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
    steps: ["Chào chủ tiệm ở quầy Lumi Sparkle", "Nhắn chị Juno xin ca"],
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
  c4Edit: {
    name: "Chữ nhỏ",   // TẠM
    think: ["Fubuki gửi ảnh bản cuối rồi. Mà… cô gái trong ảnh là ai vậy?"],   // TẠM
    steps: ["Trả lời Fubuki"],
    done: "",
  },
  c4Launch: {
    name: "Đêm ra mắt",   // TẠM
    think: ["Tối nay Maison Pearl ra mắt ở sảnh Glassway. Cái máy phủ vải đó cuối cùng cũng lộ mặt!"],   // TẠM
    steps: ["Tới sảnh Glassway (19:00–22:00)", "Quay một lượt ở máy đặc biệt"],
    done: "",
  },
  c4Fountain: {
    name: "Cái tên",   // TẠM
    think: ["Fubuki ra ngồi ở đài phun nước rồi. Mình ra đó với Fubuki."],   // TẠM
    steps: ["Ra đài phun nước gặp Fubuki"],
    talk: { 0: FT_VI }, talk_c4A: { 0: [FT_A_VI, ...FT_VI] }, talk_c4B: { 0: [FT_B_VI, ...FT_VI] }, talk_c4C: { 0: [FT_C_VI, ...FT_VI] },
    done: "",
  },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
// Đoạn 8: Fubuki đứng ở sảnh Glassway đêm ra mắt (dòng giờ "c4launch"): tên chỗ + câu Innex (trộn sâu, giữ câu cũ của Fubuki)
const LOBBY = { en: { place: "in the Glassway lobby", cap: ["Launch night. The pearl machine is finally awake.", "Lobby full of lanterns tonight."] },
  vi: { place: "ở sảnh Glassway", cap: ["Đêm ra mắt. Máy ngọc trai cuối cùng cũng thức dậy.", "Tối nay sảnh toàn đèn lồng."] } };   // TẠM
for (const L of ["en", "vi"]) {
  const S = STRINGS[L];
  S.places = { ...S.places, lobby: LOBBY[L].place };
  S.feedCap = { ...S.feedCap, audrey: { ...(S.feedCap?.audrey || {}), lobby: LOBBY[L].cap } };
}
