// Chữ Chapter 5 "Center Stage" (C5.3 phần 1: Đoạn 1–3, phần 2: Đoạn 4–6, phần 3: Đoạn 7–9). Nạp SAU chu-chapter-4.js: trộn vào các bảng chữ đã có.
// Thoại lấy nguyên văn bản Clair đã chốt 09/12 (cot-truyen/nhap-chapter-5.md).
// Câu ghi "TẠM" là Claude viết thêm cho chỗ bản nháp chưa có chữ (tên việc, từng bước, chữ trên màn LED, bảng Style Chart…), chờ Clair duyệt.
// Người nói "audrey" = Fubuki (giữ id cũ), "momo" = Momo chủ Pixel Pop, "suri" = chị Suri chủ Lumi Curl (xưng chị, gọi em),
// "nova" = Nova (đối thủ khu Neon), "vex" = Vex của Ne.On. Lời kể trong ngoặc (bản nháp in nghiêng) để Lina "nói" trong ngoặc như Chương 4.
// Câu thắng/thua có sẵn của Nova (thi.js) đã hiện ở bảng kết quả trận nên cảnh sau trận chỉ có câu mới. Câu lóng chỉ giữ ở bản VI ("Bốc trúng secret"), bản EN dịch nghĩa.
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

// Đoạn 9: lời chung cả ba nhánh ở xe đồ ăn
const TRUCK_EN = [["roxy", "Fries are on me. Stage is still ours. One night a week to Ne.On, whatever."],
  ["audrey", "I hate that I had fun on this street."],
  ["roxy", "I hate that you looked good doing it."],
  ["lina", "(Fubuki and Roxy laugh at the same time, then both look away)"],
  ["lina", "Suri said the customer is the star. Roxy holds the light for everyone."],
  ["lina", "I think center stage only shines when someone's holding the light for you."]];
const TRUCK_VI = [["roxy", "Khoai chiên tớ bao. Sân khấu vẫn là của tụi mình. Một đêm một tuần cho Ne.On, kệ."],
  ["audrey", "Ghét cái là tớ thấy vui ở phố này."],
  ["roxy", "Ghét cái là cậu vui mà nhìn cũng đẹp."],
  ["lina", "(Fubuki với Roxy cùng cười, rồi cùng quay mặt đi)"],
  ["lina", "Chị Suri nói khách là ngôi sao. Roxy thì cầm đèn cho tất cả mọi người."],
  ["lina", "Chắc giữa sân khấu chỉ sáng khi có ai đó cầm đèn cho mình."]];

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
    // Đoạn 4: lần đầu vào Lumi Curl · đầu ca đầu · tan ca
    c5Suri: [["suri", "You're the Gala girl? Sit, sit. Your ends are dry, by the way."],
      ["lina", "Suri, the twin waves on the Ne.On screen. Can you really do that?"],
      ["suri", "Close enough. Twelve heads a day this week."],
      ["lina", "I want to learn. Not just that one. How hair changes a whole look."],
      ["suri", "Then don't sit in the chair. Stand behind it. I need hands in the afternoon."]],
    c5ShiftIn: [["suri", "One rule. The customer is the star. Not the haircut, not you."],
      ["lina", "Even if they bring a photo of someone else?"],
      ["suri", "Especially then. Make the photo fit them, not them fit the photo."]],
    c5SuriPaid: [["suri", "Not bad for day one. Your curls lean left, though."],
      ["suri", "Come back any afternoon. Hair takes a hundred heads, not one."],
      ["lina", "Twelve twin waves today. And none of them looked the same. Good."],
      ["lina", "Next time I pick a look, I'm starting from the hair."]],
    // Đoạn 5: Nova thách đấu · thắng (sau câu thắng có sẵn) · thua
    c5Nova: [["nova", "Gala girl. Everyone's talking about you on my street."],
      ["nova", "I'm Nova. Fastest skates in Port Lumi."],
      ["nova", "Pretty dresses don't win races. Lumi Runway. Theme: sports day."]],
    c5NovaWin: [["nova", "…okay. You're fast too."],
      ["nova", "Ne.On picked me because I win. Don't make me lose on my own street."],
      ["lina", "Ne.On picked you? For what?"],
      ["nova", "I'm the face of Virtual Realm. Didn't Roxy tell you?"],
      ["lina", "(Nova skates off without waiting for an answer)"]],
    c5NovaLose: [["nova", "Told you. Dresses don't race."], ["lina", "Tomorrow I wear sneakers. Mentally."]],
    // Đoạn 6: buổi thử âm thanh
    c5Vex: [["vex", "So this is Maison Pearl's girl. Cute. Very… lantern."],
      ["vex", "Gala? Not wow enough."],
      ["lina", "(Roxy rolls her eyes. Lina tries not to laugh)"],
      ["vex", "Here's the deal. One night, this stage. Gala versus Virtual Realm. The street votes live on the chart."],
      ["vex", "Winner's set hangs over this stage for a month. And Ne.On gets one launch night a week. Forever."],
      ["roxy", "One night a week. Not every night."],
      ["vex", "You're welcome."],
      ["lina", "(Fubuki arrives, wobbling a little in heels on the neon street)"],   // TẠM: câu kể cho chỗ bản nháp ghi "Fubuki tới"
      ["audrey", "Maison Pearl accepts."],
      ["roxy", "Fubuki from the glass tower. On my street. In heels."],
      ["audrey", "Roxy from the noise. Still loud, I see."],
      ["lina", "(A beat of silence)"],
      ["audrey", "…we need your stage. And your crowd."],
      ["roxy", "Ugh. Fine. For the street. Not for you."],
      ["lina", "A pearl brand, a neon brand, and two people who hate each other. What could go wrong."]],
    // ---------- C5.3 phần 3: Đoạn 7–9 ----------
    // Đoạn 7: quay xong banner Virtual Realm
    c5Spun: [["lina", "Wings, headphones, a cat clip. …okay, it IS really cute."], ["lina", "That's the problem."]],
    // Đoạn 8: gương ở cánh gà
    c5Mirror: [["lina", "Start from the hair. Suri would be proud. Or she'd fix my left curl."]],
    c5HairNice: [["lina", "Okay. Lanterns, pearls, and hair that finally matches. I look like the night market's main character."]],   // TẠM
    c5HairDone: [["lina", "Hair done. Dress on. Breathe."]],   // TẠM
    c5Last: [["roxy", "Last song! Votes close when it ends!"],
      ["lina", "(The big screen: VIRTUAL REALM 50% · LANTERN TIDE GALA 50%)"],
      ["roxy", "(Mic off, to Lina) One spotlight left. Center stage. Your call."]],
    c5A: [["lina", "This one's mine."], ["lina", "(The spotlight falls on Lina. Nova stays at the edge of the stage)"]],
    c5B: [["lina", "(Lina steps back and holds out a hand to Nova) Go. It's your street."],
      ["lina", "(Roxy switches to their old skate song. Nova freezes for a second, then glides into the center)"]],
    c5C: [["lina", "Roxy. Get out here."],
      ["lina", "(Roxy leaves the DJ booth and runs out. Lina pulls Nova in. Three people, one spotlight, and the whole street sings along)"]],
    // Đoạn 9: xe đồ ăn lúc nửa đêm (câu đầu theo nhánh, rồi chung)
    c5TruckA: [["roxy", "You won it. Gala's hanging over my stage. Weird. Not bad."], ...TRUCK_EN],
    c5TruckB: [["nova", "You gave me the light. Why?"], ["lina", "You looked like you needed your street back."], ...TRUCK_EN],
    c5TruckC: [["audrey", "My boss will kill me. Ne.On's boss will kill Vex. Best night of my life."], ...TRUCK_EN],
    c5Fw: [["lina", "(Lina's phone buzzes. A message on Innex from an account with a gold badge)"],
      ["fwk", "We were in the crowd tonight. Expect a letter."]],
  },
  // Đoạn 1: bảng Style Chart ghim trên Innex (số phiếu cố định, không tính thật; Clair chốt mục 4)
  c5ChartTag: "Port Lumi Style Chart", c5ChartMeta: "@innex.chart · this week",   // TẠM
  c5ChartRows: ["#1 VIRTUAL REALM · Ne.On", "#2 LANTERN TIDE GALA · Maison Pearl"], c5ChartGap: "86 votes apart",
  // Đoạn 2: chữ chạy trên màn LED (TẠM)
  c5LookTop: "NE.ON PRESENTS", c5LookName: "VIRTUAL REALM", c5LookTap: "Tap to look away",
  // Đoạn 6: chạm sân khấu khi chưa tới giờ thử âm thanh (TẠM)
  c5SoundTmr: "Roxy said tomorrow night. Not tonight.", c5SoundTime: "The soundcheck is at night, 8 to 11 PM.",
  // C5.3 phần 3 (câu TẠM trừ chỗ lấy từ bản nháp)
  c5GalaBoxT: "A garment bag with a pearl tag: \"For the battle night. Return after. — F\"",
  c5VrHours: "The pearl machine runs {a}–{b}. Come back in machine hours.", c5VrTicketT: "Fubuki left a Pearl Ticket at the machine: +1",
  c5BattleWait: "Battle night starts at 8 PM.", c5BattleLate: "The show's over for tonight. The street will be back tomorrow night.",
  c5HairT: "Backstage mirror", c5HairNote: "Pick a hairstyle for the Gala set. Any style works.",
  c5CrowdT: ["The street is packed. Phones up, the chart glowing on the big screen.",
    "Nova skates out in Virtual Realm. Wings open. The crowd screams.",
    "Lina walks out in Lantern Tide Gala. Lanterns sway. The crowd screams louder. Maybe."],
  c5PickTtl: "Center stage", c5PickQ: "One spotlight left. Who stands in the middle?",
  c5PickBtn: { c5A: "Step into the center", c5B: "Give it to Nova", c5C: "Pull Roxy out, all three" },
  c5PickT: { c5A: "Gala wins the week! +500 followers, Maison Pearl sends 300 coins.", c5B: "Virtual Realm wins. +100 followers. Nova and Roxy share the stage again.",
    c5C: "A tie! Both sets share #1. +250 followers." },
  c5GalaBack: "Lina returns the Gala set. The hair stays.",
  c5TruckWait: "The snack truck after the battle night. From 8 PM.",
  c5FwPost: "We were in the crowd tonight. Expect a letter.", c5ChokeTag: "Neon after dark", c5ChokePost: "Gala girl choked?",
  ch5Title: "Center Stage", ch5End: "End of Chapter 5",
  ch5EndLine: "A packed street, a borrowed spotlight, two brands at war, and fries at midnight. Somewhere in town, a letter with a gold seal is being written.",
  storyMsg: {
    c5p1: "Battle night is in two days. Three things.", c5p2: "One. Maison Pearl is lending you the Gala set again. Pick it up at the lobby locker.",
    c5p3: "Two. Post something. Get people to vote.", c5p4: "Three. Ne.On rented a banner in MY machine. Go spin it. Know your enemy.",
    c5n1: "Roxy's still mad, right.", c5n2: "Don't tell her I asked.",
    c5u1: "Saw your hair on Roxy's stream.", c5u2: "Curls aren't leaning left anymore. Go get them.",
    c5x1: "Cute stunt. Ne.On doesn't do ties.",
    c5f1: "Lina. Did you see the chart.", c5f2: "Eighty-six votes. EIGHTY-SIX.",
    c5f3: "My boss has refreshed that page all night. I know because I have too.",
    c5fAC: "Your face is on our banner. Every vote is kind of for you.",
    c5fB: "They used another model. People keep asking where the real Gala girl went.",
    c5r1: "Yo. Gala girl, right?", c5r2: "I'm Roxy. I DJ on the neon street.", c5r3: "Come see my street while it's still mine. Tonight's fine.",
    c5rMe: "Still yours? What does that mean?", c5r4: "Come and see.",
    c5s1: "You met Nova.", c5s2: "Yeah. We used to do show nights together. My music, her skates.",
    c5s3: "Then Ne.On called. She picked up. I didn't.", c5s4: "Soundcheck tomorrow night. Come. Someone from Ne.On will be there.",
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
    c5Suri: [["suri", "Em là cô gái Gala hả? Ngồi đi, ngồi đi. Mà ngọn tóc em khô quá nha."],
      ["lina", "Chị Suri, cái tóc hai bím trên màn hình Ne.On đó. Chị làm được thật hả?"],
      ["suri", "Gần giống. Tuần này ngày mười hai đầu."],
      ["lina", "Em muốn học. Không chỉ kiểu đó. Học sao mà cái tóc đổi được cả bộ đồ."],
      ["suri", "Vậy đừng ngồi ghế. Đứng sau ghế. Chị đang cần thêm tay buổi chiều."]],
    c5ShiftIn: [["suri", "Một luật thôi. Khách là ngôi sao. Không phải kiểu tóc, không phải em."],
      ["lina", "Kể cả khi họ mang ảnh người khác tới hả chị?"],
      ["suri", "Càng phải vậy. Làm cho tấm ảnh hợp với họ, chứ không bắt họ thành tấm ảnh."]],
    c5SuriPaid: [["suri", "Ngày đầu vậy là được. Mà lọn xoăn của em toàn nghiêng bên trái."],
      ["suri", "Chiều nào rảnh thì qua. Tóc phải làm cả trăm đầu mới lên tay, một đầu chưa đủ."],
      ["lina", "Hôm nay mười hai cái đầu hai bím. Mà không cái nào giống cái nào. Tốt."],
      ["lina", "Lần sau phối đồ, mình bắt đầu từ cái tóc."]],
    c5Nova: [["nova", "Cô gái Gala. Cả phố tớ đang nói về cậu đó."],
      ["nova", "Tớ Nova. Patin nhanh nhất Port Lumi."],
      ["nova", "Váy đẹp không thắng được cuộc đua. Lumi Runway. Đề: ngày hội thể thao."]],
    c5NovaWin: [["nova", "…được rồi. Cậu cũng nhanh đó."],
      ["nova", "Ne.On chọn tớ vì tớ toàn thắng. Đừng làm tớ thua ngay trên phố của tớ."],
      ["lina", "Ne.On chọn cậu? Để làm gì?"],
      ["nova", "Tớ là gương mặt của Virtual Realm. Roxy không kể cậu hả?"],
      ["lina", "(Nova lướt đi, không chờ Lina trả lời)"]],
    c5NovaLose: [["nova", "Nói rồi mà. Váy không biết đua."], ["lina", "Mai mình mang giày thể thao. Trong đầu cũng được."]],
    c5Vex: [["vex", "Vậy đây là cô gái của Maison Pearl. Dễ thương. Rất… đèn lồng."],
      ["vex", "Gala hả? Chưa đủ wow."],
      ["lina", "(Roxy đảo mắt; Lina nhịn cười)"],
      ["vex", "Thế này. Một đêm, sân khấu này. Gala đấu Virtual Realm. Cả phố bình chọn trực tiếp trên bảng xếp hạng."],
      ["vex", "Bộ thắng được treo trên sân khấu này một tháng. Còn Ne.On được một đêm ra mắt mỗi tuần. Mãi mãi."],
      ["roxy", "Một đêm một tuần. Không phải đêm nào cũng vậy."],
      ["vex", "Không cần cảm ơn."],
      ["lina", "(Fubuki tới, đi giày cao gót trên phố neon, hơi lảo đảo)"],
      ["audrey", "Maison Pearl nhận lời."],
      ["roxy", "Fubuki trên toà kính. Ở phố tớ. Đi giày cao gót."],
      ["audrey", "Roxy của tiếng ồn. Vẫn ồn như xưa ha."],
      ["lina", "(im lặng một nhịp)"],
      ["audrey", "…tụi tớ cần sân khấu của cậu. Với đám đông của cậu."],
      ["roxy", "Trời. Thôi được. Vì cái phố. Không phải vì cậu."],
      ["lina", "Một nhãn ngọc trai, một nhãn neon, với hai người ghét nhau. Có gì mà sai được chứ."]],
    // ---------- C5.3 phần 3: Đoạn 7–9 ----------
    c5Spun: [["lina", "Cánh, tai nghe, kẹp mèo. …ừ, dễ thương thật."], ["lina", "Mới chết chứ."]],
    c5Mirror: [["lina", "Bắt đầu từ cái tóc. Chị Suri chắc sẽ tự hào. Hoặc sửa lọn bên trái của mình."]],
    c5HairNice: [["lina", "Được. Đèn lồng, ngọc trai, với cái tóc cuối cùng cũng hợp bộ. Nhìn mình như nữ chính của chợ đêm."]],   // TẠM
    c5HairDone: [["lina", "Tóc xong. Mặc đồ xong. Thở."]],   // TẠM
    c5Last: [["roxy", "Bài cuối! Hết bài là khoá phiếu!"],
      ["lina", "(Màn lớn: VIRTUAL REALM 50% · LANTERN TIDE GALA 50%)"],
      ["roxy", "(Tắt micro, nói nhỏ với Lina) Còn một đèn rọi. Giữa sân khấu. Cậu quyết."]],
    c5A: [["lina", "Bài này của tớ."], ["lina", "(Đèn rọi xuống Lina. Nova đứng lại ở mép sân khấu)"]],
    c5B: [["lina", "(Lina lùi lại, chìa tay về phía Nova) Đi đi. Phố của cậu mà."],
      ["lina", "(Roxy đổi sang bài patin cũ của hai người. Nova đứng sững một giây, rồi lướt vào giữa)"]],
    c5C: [["lina", "Roxy. Ra đây."],
      ["lina", "(Roxy bỏ bàn DJ chạy ra. Lina kéo Nova vào. Ba người chung một đèn rọi, cả phố hát theo)"]],
    c5TruckA: [["roxy", "Cậu thắng rồi. Gala treo trên sân khấu tớ. Lạ ghê. Mà không tệ."], ...TRUCK_VI],
    c5TruckB: [["nova", "Cậu nhường đèn cho tớ. Sao vậy?"], ["lina", "Nhìn cậu như đang cần lại cái phố của mình."], ...TRUCK_VI],
    c5TruckC: [["audrey", "Sếp tớ sẽ giết tớ. Sếp Ne.On sẽ giết Vex. Đêm vui nhất đời tớ."], ...TRUCK_VI],
    c5Fw: [["lina", "(Điện thoại Lina rung. Một tin Innex từ tài khoản lạ có huy hiệu vàng)"],
      ["fwk", "Tối nay tụi tôi có mặt trong đám đông. Chờ thư nhé."]],
  },
  c5ChartTag: "Port Lumi Style Chart", c5ChartMeta: "@innex.chart · tuần này",   // TẠM
  c5ChartRows: ["#1 VIRTUAL REALM · Ne.On", "#2 LANTERN TIDE GALA · Maison Pearl"], c5ChartGap: "cách nhau 86 phiếu",
  c5LookTop: "NE.ON PRESENTS", c5LookName: "VIRTUAL REALM", c5LookTap: "Chạm để rời mắt khỏi màn hình",   // TẠM
  c5SoundTmr: "Roxy nói tối mai mà. Không phải tối nay.", c5SoundTime: "Thử âm thanh buổi tối, 8 tới 11 giờ đêm.",   // TẠM
  c5GalaBoxT: "Túi đựng váy gắn thẻ ngọc trai: \"Cho đêm đối đầu. Xong nhớ trả. — F\"",
  c5VrHours: "Máy ngọc trai chạy {a}–{b}. Quay lại trong giờ máy mở nha.", c5VrTicketT: "Fubuki để sẵn một Vé Ngọc Trai ở máy: +1",
  c5BattleWait: "Đêm đối đầu bắt đầu lúc 8 giờ tối.", c5BattleLate: "Tối nay diễn xong rồi. Tối mai cả phố lại tụ ở đây.",
  c5HairT: "Gương cánh gà", c5HairNote: "Chọn một kiểu tóc cho bộ Gala. Kiểu nào cũng được.",
  c5CrowdT: ["Phố chật kín. Điện thoại giơ cao, bảng xếp hạng sáng trên màn lớn.",
    "Nova lướt ra trong bộ Virtual Realm. Cánh xoè. Đám đông hét lên.",
    "Lina bước ra trong bộ Lantern Tide Gala. Đèn lồng đung đưa. Đám đông hét to hơn. Chắc vậy."],
  c5PickTtl: "Giữa sân khấu", c5PickQ: "Còn một đèn rọi. Ai đứng giữa?",
  c5PickBtn: { c5A: "Bước ra giữa", c5B: "Nhường Nova", c5C: "Kéo Roxy ra, cả ba cùng diễn" },
  c5PickT: { c5A: "Gala thắng bảng tuần! +500 follower, Maison Pearl gửi 300 xu.", c5B: "Virtual Realm thắng. +100 follower. Nova với Roxy lại chung sân khấu.",
    c5C: "Hoà! Hai bộ cùng hạng 1. +250 follower." },
  c5GalaBack: "Lina trả lại bộ Gala. Kiểu tóc thì giữ.",
  c5TruckWait: "Xe đồ ăn sau đêm đối đầu. Từ 8 giờ tối.",
  c5FwPost: "Tối nay tụi tôi có mặt trong đám đông. Chờ thư nhé.", c5ChokeTag: "Neon về khuya", c5ChokePost: "Cô gái Gala chùn tay à?",
  ch5Title: "Center Stage", ch5End: "Hết Chapter 5",
  ch5EndLine: "Một con phố chật người, một ánh đèn mượn, hai nhãn hàng giành nhau, và khoai chiên lúc nửa đêm. Đâu đó trong thị trấn, một lá thư đóng dấu vàng đang được viết.",
  storyMsg: {
    c5p1: "Hai ngày nữa đêm đối đầu. Ba việc nha.", c5p2: "Một. Maison Pearl cho cậu mượn lại bộ Gala. Lấy ở tủ gửi đồ sảnh nha.",
    c5p3: "Hai. Đăng gì đó đi. Kéo người ta bình chọn.", c5p4: "Ba. Ne.On thuê một banner trong máy của TỚ. Qua quay thử đi. Biết người biết ta.",
    c5n1: "Roxy vẫn còn giận đúng không.", c5n2: "Đừng nói với nó là tớ hỏi.",
    c5u1: "Chị thấy tóc em trên livestream của Roxy rồi.", c5u2: "Lọn xoăn hết nghiêng trái rồi đó. Lên đi em.",
    c5x1: "Màn diễn dễ thương. Ne.On không chơi hoà.",
    c5f1: "Lina. Cậu thấy bảng xếp hạng chưa.", c5f2: "Tám mươi sáu phiếu. TÁM MƯƠI SÁU.",
    c5f3: "Sếp tớ bấm tải lại trang đó cả đêm. Tớ biết vì tớ cũng vậy.",
    c5fAC: "Mặt cậu đang nằm trên banner của tụi tớ. Phiếu nào cũng có phần cho cậu.",
    c5fB: "Họ dùng người mẫu khác. Mà người ta cứ hỏi cô gái Gala thật đi đâu rồi.",
    c5r1: "Ê. Cô gái Gala đúng không?", c5r2: "Tớ Roxy. Tớ làm DJ ở phố neon.", c5r3: "Qua xem phố tớ đi, lúc nó còn là của tớ. Tối nay cũng được.",
    c5rMe: "Còn là của cậu? Nghĩa là sao?", c5r4: "Qua rồi biết.",
    c5s1: "Cậu gặp Nova rồi.", c5s2: "Ừ. Hồi trước tớ với nó làm đêm diễn chung. Nhạc của tớ, patin của nó.",
    c5s3: "Rồi Ne.On gọi. Nó nghe máy. Tớ thì không.", c5s4: "Tối mai thử âm thanh. Qua nha. Có người của Ne.On tới.",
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
    steps: ["Say hi at the Pixel Pop counter", "Buy one piece"],   // TẠM
    done: "",
  },
  c5Capsule: {
    name: "Mostly socks",   // TẠM
    think: ["A free spin every morning? Okay, one try."],   // TẠM
    steps: ["Spin the capsule machine once"],   // TẠM
    done: "",
  },
  c5Curl: {
    name: "Behind the chair",   // TẠM
    think: ["Lumi Curl is right here. Suri's job post is still pinned on Innex…"],   // TẠM
    steps: ["Say hi at the Lumi Curl counter", "Message Suri for a shift"],
    done: "",
  },
  c5Shift: {
    name: "Afternoon at Lumi Curl",   // TẠM
    think: ["Tomorrow, 2 PM, Lumi Curl. I'm standing behind the chair!"],   // TẠM
    steps: ["Work your shift at Lumi Curl (14:00–18:00)"],
    done: "",
  },
  c5Nova: {
    name: "Fastest skates",   // TẠM
    think: ["That skater on the STREET STARS board… she's in the Runway lobby by day. Show nights, by the neon stage."],   // TẠM
    steps: ["Find Nova (Runway lobby by day, by the stage on show nights)"],   // TẠM
    done: "",
  },
  c5Duel: {
    name: "Theme: sports day",   // TẠM
    think: ["Sports day. Sneakers, track jacket, something that can run. Let's go!"],   // TẠM
    steps: ["Go to Lumi Runway", "Duel Nova"],
    done: "",
  },
  c5Rematch: {
    name: "Nova, next lap",   // TẠM
    think: ["Sneakers on. Mentally and for real. Round two."],   // TẠM
    steps: ["Beat Nova at Lumi Runway"],
    done: "",
  },
  c5Sound: {
    name: "Soundcheck",   // TẠM
    think: ["Soundcheck tomorrow night. Someone from Ne.On… I want to see who."],   // TẠM
    steps: ["Go to the Neon stage the next night (20:00–23:00)"],
    done: "",
  },
  c5Gala: {
    name: "Borrowed lanterns",   // TẠM
    think: ["The Gala set again. Lobby locker at Glassway."],   // TẠM
    steps: ["Pick up the Gala set at the Glassway lobby locker"],
    done: "",
  },
  c5Vote: {
    name: "Get out the vote",   // TẠM
    think: ["Post something. #GalaNight. Every vote counts."],   // TẠM
    steps: ["Post anything on Innex"],
    done: "",
  },
  c5Spin: {
    name: "Know your enemy",   // TẠM
    think: ["Ne.On rented a banner in Fubuki's machine. Bold."],   // TẠM
    steps: ["Spin the Virtual Realm banner once at Glass Office"],
    done: "",
  },
  c5Battle: {
    name: "Battle night",   // TẠM
    think: ["Tonight. Gala versus Virtual Realm. On Roxy's stage."],   // TẠM
    steps: ["Go to the Neon stage on battle night (20:00–23:00)"],
    done: "",
  },
  c5Truck: {
    name: "Fries at midnight",   // TẠM
    think: ["Roxy said fries are on her. The snack truck."],   // TẠM
    steps: ["Meet everyone at the snack truck (tonight, until midnight)"],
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
    steps: ["Chào chủ tiệm ở quầy Pixel Pop", "Mua một món"],   // TẠM
    done: "",
  },
  c5Capsule: {
    name: "Toàn ra tất",   // TẠM
    think: ["Sáng nào cũng được quay miễn phí một lượt? Thử một lần coi."],   // TẠM
    steps: ["Quay một lượt máy viên nang"],   // TẠM
    done: "",
  },
  c5Curl: {
    name: "Đứng sau ghế",   // TẠM
    think: ["Lumi Curl ngay đây rồi. Tin tuyển của chị Suri vẫn còn ghim trên Innex…"],   // TẠM
    steps: ["Chào chủ tiệm ở quầy Lumi Curl", "Nhắn chị Suri xin ca"],
    done: "",
  },
  c5Shift: {
    name: "Buổi chiều ở Lumi Curl",   // TẠM
    think: ["Mai 2 giờ chiều, Lumi Curl. Mình đứng sau ghế đó!"],   // TẠM
    steps: ["Làm ca ở Lumi Curl (14:00–18:00)"],
    done: "",
  },
  c5Nova: {
    name: "Patin nhanh nhất",   // TẠM
    think: ["Cô trượt patin trên bảng STREET STARS… ban ngày ở sảnh Runway, tối có đêm diễn thì quanh sân khấu Neon."],   // TẠM
    steps: ["Tìm Nova (ban ngày ở sảnh Runway, tối có đêm diễn cạnh sân khấu)"],   // TẠM
    done: "",
  },
  c5Duel: {
    name: "Đề: ngày hội thể thao",   // TẠM
    think: ["Ngày hội thể thao. Giày thể thao, áo khoác thể thao, đồ chạy được. Đi thôi!"],   // TẠM
    steps: ["Tới Lumi Runway", "Đấu với Nova"],
    done: "",
  },
  c5Rematch: {
    name: "Nova, vòng sau",   // TẠM
    think: ["Mang giày thể thao rồi. Trong đầu lẫn ngoài đời. Hiệp hai."],   // TẠM
    steps: ["Thắng Nova ở Lumi Runway"],
    done: "",
  },
  c5Sound: {
    name: "Thử âm thanh",   // TẠM
    think: ["Tối mai thử âm thanh. Người của Ne.On… mình muốn coi là ai."],   // TẠM
    steps: ["Tới sân khấu Neon tối hôm sau (20:00–23:00)"],
    done: "",
  },
  c5Gala: {
    name: "Đèn lồng đi mượn",   // TẠM
    think: ["Lại bộ Gala. Tủ gửi đồ sảnh Glassway."],   // TẠM
    steps: ["Lấy bộ Gala ở tủ gửi đồ sảnh Glassway"],
    done: "",
  },
  c5Vote: {
    name: "Kéo phiếu",   // TẠM
    think: ["Đăng gì đó đi. #GalaNight. Phiếu nào cũng quý."],   // TẠM
    steps: ["Đăng một bài bất kỳ trên Innex"],
    done: "",
  },
  c5Spin: {
    name: "Biết người biết ta",   // TẠM
    think: ["Ne.On thuê banner trong máy của Fubuki. Gan ghê."],   // TẠM
    steps: ["Quay một lượt banner Virtual Realm ở Glass Office"],
    done: "",
  },
  c5Battle: {
    name: "Đêm đối đầu",   // TẠM
    think: ["Tối nay. Gala đấu Virtual Realm. Trên sân khấu của Roxy."],   // TẠM
    steps: ["Tới sân khấu Neon đêm đối đầu (20:00–23:00)"],
    done: "",
  },
  c5Truck: {
    name: "Khoai chiên lúc nửa đêm",   // TẠM
    think: ["Roxy nói khoai chiên Roxy bao. Ra xe đồ ăn thôi."],   // TẠM
    steps: ["Ra xe đồ ăn với mọi người (tối nay, tới nửa đêm)"],
    done: "",
  },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
