// Chữ Chapter 6 "Signature" (C6.3 phần 1: Đoạn 1–3; phần 2: Đoạn 4–6). Nạp SAU chu-chapter-5.js: trộn vào các bảng chữ đã có.
// Thoại lấy nguyên văn bản Clair đã chốt 09/12 (cot-truyen/nhap-chapter-6.md).
// Câu ghi "TẠM" là Claude viết thêm cho chỗ bản nháp chưa có chữ (tên việc, từng bước, câu Lina nghĩ lúc nhận việc, lời Madame Rose
// cho mượn phòng may, chữ trên tấm thư / bảng ghim ngoài các dòng có sẵn…), chờ Clair duyệt.
// Vivi, Bella, Rose không nói lóng. Bella nói chậm, lịch sự.
import { STRINGS } from "./chu.js";

// Đoạn 2: Lina nghĩ lúc vừa tới quảng trường, câu "Mới thứ Hai" đổi theo ngày thật (0 = thứ Hai … 5 = thứ Bảy; Chủ nhật bỏ câu này)
const WD_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WD_VI = ["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy"];
const square = (wd, f) => Object.fromEntries([...wd.map((d, i) => ["c6Sq" + i, [["lina", f(d)]]]), ["c6Sq6", []]]);

// Đoạn 2: Bella (cuối cảnh Lina nghĩ)
const BELLA_EN = [["bella", "So you're this year's new designer."],
  ["bella", "There's one every year. They're very brave on Monday."],
  ["bella", "None of them make it to a second Sunday."],
  ["lina", "I only need one Sunday."],
  ["bella", "(smiles softly) I like that. Don't be boring, Lina."],
  ["lina", "Okay. A collection. In a few days. Against someone who's never lost."],
  ["lina", "First step: go home and stare at the sewing table."]];
const BELLA_VI = [["bella", "Vậy cô là nhà thiết kế mới năm nay."],
  ["bella", "Năm nào cũng có một người. Thứ Hai ai cũng gan lắm."],
  ["bella", "Chưa ai trụ được tới Chủ nhật thứ hai."],
  ["lina", "Tớ chỉ cần một Chủ nhật thôi."],
  ["bella", "(cười nhẹ) Thích câu đó. Đừng nhàm chán nha, Lina."],
  ["lina", "Rồi. Một bộ sưu tập. Trong vài ngày. Đấu với người chưa thua bao giờ."],
  ["lina", "Bước một: về nhà ngồi nhìn bàn may."]];

const en = {
  scene: {
    // Đoạn 1: đọc thư xong · Mira tới cửa (chỉ thoại)
    c6Letter: [["lina", "My own collection. Made by me."],
      ["lina", "I have a design degree. I have a sewing room. And I've never made a single look of my own."]],
    c6MiraDoor: [["mira", "You have to do it. You moved here with a degree and a truck full of clothes. This is what the degree is for."],
      ["lina", "What if I make something and it's just… nothing?"],
      ["mira", "Then you'll have made something. That's already more than nothing."]],
    c6Square: [["lina", "The flags are already up. It's only Monday."]],
    ...square(WD_EN, (d) => `The flags are already up. It's only ${d}.`),
    // Đoạn 2: Vivi cạnh quầy vé · Bella ở PHOTO WALL
    c6Vivi: [["vivi", "Lina. New Designer Showcase. I'm Vivi, LUMI magazine. I'm covering you."],
      ["vivi", "Rules. Three rounds, one Sunday. Your collection in every round. Nothing from a shop, nothing from a label."],
      ["vivi", "Round one, Sienna. Round two, Shika. Final round, Bella."],
      ["lina", "Bella. The one who's never lost?"],
      ["vivi", "I have a spreadsheet of everyone she's beaten. It needs a second page."]],
    c6Bella: BELLA_EN,
    // Đoạn 3: chưa có Maple House, Madame Rose cho mượn phòng may sau tiệm (TẠM: bản nháp chỉ ghi "không nói vì sao")
    c6Rose: [["rose", "A collection, darling? Then you need more than a fitting room."],
      ["rose", "There's a sewing room behind the shop. No one has used it in a long time."],
      ["lina", "You'd lend it to me? Why?"],
      ["rose", "Use it until your show is over. Mind the third drawer, it sticks."]],
    // Đoạn 3: trước bảng ghim, hai tiếng sau
    c6Board: [["lina", "Two hours. One sketch. I erased it."],
      ["lina", "Every look I've ever loved, someone else made. Hazel's vintage. Willow's flowers. Ivy's jackets. Roxy's neon."],
      ["lina", "…wait."],
      ["lina", "That's not a problem. That's the collection."],
      ["lina", "Five streets. Five people who taught me something. One piece from each."]],
    // Đoạn 4: năm mảnh (thoại nguyên văn bản chốt; câu trong ngoặc là lời kể TẠM)
    c6PcMira: [["mira", "You need something from me? I make coffee, Lina. I don't make clothes."],
      ["lina", "You make people come back. Every morning. That's what I want my clothes to do."],
      ["mira", "…okay, that's the nicest thing anyone's said to me before nine."],
      ["mira", "Here. The ribbon from our pastry boxes. Pink, gold edge. Use it."],
      ["lina", "(Lina sketches a bow on a napkin, right there at the counter.)"]],
    c6PcHazel: [["hazel", "Lina!! The gold letter!! The whole market knows!!"],
      ["hazel", "Take this. Antique lace collar. Nineteen-something. I was saving it for someone who'd make it new."],
      ["wren", "And a pattern to go with it. Don't cut the lace. Sew around it."]],
    c6PcWillow: [["willow", "Shoes off first. Then you can ask."],
      ["lina", "(Lina takes off her shoes and sits down in the sand.)"],
      ["willow", "Wildflowers. Pressed, from the glowing-wave night. Embroider them, don't glue them."],
      ["willow", "And Lina. Sleep. Mira will text me in capital letters again."]],
    c6PcIvy: [["ivy", "A collection. Good. Then you need one thing that stands up straight."],
      ["ivy", "Shoulder, waist, hem. Three lines. Get those right and the rest forgives you."],
      ["ivy", "Armor, remember? Make yourself some."]],
    c6PcMomo: [["momo", "Neon trim! Reflective tape, the real kind. It glows when the spotlight hits it."],
      ["momo", "Roxy said give you the good one. She said it like a threat."]],
    // may xong món thứ n (TẠM, câu 1 và 5 theo bản nháp)
    c6Sewn1: [["lina", "One down."]], c6Sewn2: [["lina", "Two."]], c6Sewn3: [["lina", "Three. Halfway there."]],
    c6Sewn4: [["lina", "Four."]], c6Sewn5: [["lina", "Five. And one empty square."]],
    // Đoạn 5: chưa mặc đủ năm món (TẠM) · sau buổi chụp
    c6LookFive: [["kai", "All five, Lina. That's the whole point of a lookbook."]],
    c6KaiShot: [["kai", "It's good. It's really good."],
      ["kai", "It looks like Port Lumi. It doesn't look like you yet."],
      ["lina", "…yeah. I know."],
      ["lina", "Five streets. But where am I in it?"]],
    // Đoạn 6: Madame Rose ở quầy
    c6Sign: [["rose", "Yes, darling. I signed it."],
      ["rose", "Twenty years ago, I had a letter just like this. New Designer Showcase."],
      ["rose", "I won two rounds. Then in the final, I wore what I thought the judges wanted."],
      ["rose", "I lost. Not to the other girl. To myself."],
      ["rose", "So I opened a shop and spent twenty years helping other people look like themselves."],
      ["lina", "Do you regret it?"],
      ["rose", "Not the shop. Only the dress."],
      ["rose", "My pin from that night. For the sixth piece."],
      ["rose", "The last piece must be one only you could make. Not Mira's, not Hazel's. Not mine."],
      ["rose", "Now go. I don't cry in front of customers."]],
    c6Dawn: [["lina", "Six pieces. My collection."], ["lina", "…I need to sleep for one hour. Maybe two."]],
    c6DawnSun: [["lina", "Six pieces. My collection."], ["lina", "No time to sleep. It's Sunday."]],
  },
  // Đoạn 1: tấm thư (khung giấy kem, dấu sáp vàng). Nhãn ở c6LetterTap, c6Sign là TẠM.
  c6LetterHead: "PORT LUMI FASHION WEEK · New Designer Showcase",
  c6LetterBody: ["Dear Lina. We saw you under the neon lights. We'd like to see what you make, not only what you wear.",
    "{w}, three rounds. One collection, made by your own hands. No label but yours."],
  c6ThisSun: "This Sunday", c6NextSun: "Next Sunday",
  c6Sign: "Sponsor:", c6LetterTap: "Tap to fold the letter",   // TẠM
  // Đoạn 3: bảng ghim (tên khu theo bản nháp; tiêu đề, dòng nhắc là TẠM)
  c6PinT: "My collection", c6PinNote: "Five streets. One piece from each.", c6PinTap: "Tap to close",
  c6PinZones: ["MAIN STREET", "VINTAGE MARKET", "BOHO BEACH", "GLASS OFFICE", "NEON Y2K", "?"],
  c6Hours: "Two hours later…",   // TẠM: chữ trên màn mờ
  c6RoomT: "Madame Rose's sewing room",   // TẠM: dòng báo lúc bước vào phòng may mượn
  c6RoomOut: "Back in Lumi Boutique",   // TẠM
  c6SqAway: "Vivi and Bella come by the square between 9:00 and 20:00.",   // TẠM
  c6BellaWait: "Bella is busy with the cameras. The ticket booth first.",   // TẠM
  storyMsg: {
    c6m1: "LINA", c6m2: "Kai says there's a gold letter going around. Is it yours. Tell me it's yours.",
    c6mMe: "It's mine.", c6m3: "…", c6m4: "Coming over. Bringing croissants. Don't move.",
    c6f1: "Ivy never gives out her pattern. NEVER.", c6f2: "What did you do.",
    c6x1: "Put it on something you can walk in. You'll need to walk fast. Trust me.",
    c6n1: "Open the door.",
    c6k1: "Heard you're making a collection.", c6k2: "Every collection needs a lookbook. Every lookbook needs me.", c6k3: "Garden. Golden hour. Wear all five.", c6k3s: "Outside Lumi Boutique. Golden hour. Wear all five.",   // c6k3s: TẠM, chưa có Maple House
  },
  thinkLine: { c6Crois: ["Croissants at midnight. Mira's love language."] },
  // C6.3 phần 2 (TẠM: dòng báo, chữ tấm ảnh lookbook, nhắc giờ)
  c6PlanT: "New sketch: {name}", c6PlanLace: "New sketch: {name} · Hazel adds 1 lace",
  c6PinNote6: "Six pieces. My collection.",
  c6LookWait: "Kai wants golden hour. 17:00.", c6LookLate: "Golden hour's gone. Kai will wait again tomorrow at 17:00.",
  c6LookT: "Lookbook", c6LookCap: "Port Lumi · lookbook", c6LookNote: "Kai: \"Move a little. Don't smile on purpose.\"", c6LookOk: "That's the one",
  c6SixthWait: "Not yet. Tonight. (from 20:00)", c6PinGift: "Madame Rose's silver star pin",
  c6NightLines: ["The first thing I ever sketched was the sea from the moving truck.",
    "Blue, and a little light at the end. The lighthouse.",
    "That's me. The new girl who kept walking toward the light."],
};
const vi = {
  scene: {
    c6Letter: [["lina", "Bộ sưu tập của mình. Do mình làm."],
      ["lina", "Mình có bằng thiết kế. Mình có phòng may. Vậy mà chưa từng làm ra một bộ nào của chính mình."]],
    c6MiraDoor: [["mira", "Cậu phải đi. Cậu chuyển tới đây với tấm bằng và một xe tải quần áo. Tấm bằng là để dành cho lúc này đó."],
      ["lina", "Lỡ tớ làm ra cái gì đó mà nó… chẳng ra gì thì sao?"],
      ["mira", "Thì cậu cũng đã làm ra một cái gì đó. Vậy là hơn chẳng ra gì rồi."]],
    c6Square: [["lina", "Cờ treo hết rồi. Mới thứ Hai thôi mà."]],
    ...square(WD_VI, (d) => `Cờ treo hết rồi. Mới ${d} thôi mà.`),
    c6Vivi: [["vivi", "Lina. Suất Nhà Thiết Kế Mới. Tôi là Vivi, tạp chí LUMI. Tôi phụ trách viết về cô."],
      ["vivi", "Luật. Ba vòng, một ngày Chủ nhật. Vòng nào cũng mặc bộ sưu tập của cô. Không đồ mua ở tiệm, không đồ của nhãn nào."],
      ["vivi", "Vòng một, Sienna. Vòng hai, Shika. Vòng cuối, Bella."],
      ["lina", "Bella. Người chưa thua ai đó hả?"],
      ["vivi", "Tôi có bảng tính những người cô ấy đã thắng. Sắp phải sang trang thứ hai."]],
    c6Bella: BELLA_VI,
    c6Rose: [["rose", "Một bộ sưu tập hả cưng? Vậy cưng cần nhiều hơn một phòng thử đồ."],
      ["rose", "Sau tiệm có một phòng may. Lâu lắm rồi không ai dùng."],
      ["lina", "Cô cho con mượn ạ? Sao vậy cô?"],
      ["rose", "Cứ dùng tới khi diễn xong. Ngăn kéo thứ ba hơi kẹt đó."]],
    c6Board: [["lina", "Hai tiếng. Một bản phác. Mình xoá rồi."],
      ["lina", "Bộ nào mình từng thích cũng là người khác làm. Đồ vintage của Hazel. Hoa của Willow. Áo khoác của cô Ivy. Neon của Roxy."],
      ["lina", "…khoan."],
      ["lina", "Đó đâu phải vấn đề. Đó chính là bộ sưu tập."],
      ["lina", "Năm con phố. Năm người đã dạy mình một điều. Mỗi nơi một món."]],
    c6PcMira: [["mira", "Cậu cần gì ở tớ? Tớ pha cà phê đó Lina. Tớ đâu có may đồ."],
      ["lina", "Cậu làm người ta quay lại. Sáng nào cũng vậy. Tớ muốn đồ của tớ làm được vậy."],
      ["mira", "…ờ, đó là câu dễ thương nhất ai nói với tớ trước chín giờ sáng."],
      ["mira", "Nè. Ruy băng hộp bánh của quán. Hồng, viền vàng. Lấy mà dùng."],
      ["lina", "(Lina phác cái nơ lên khăn giấy, ngay tại quầy.)"]],
    c6PcHazel: [["hazel", "Lina!! Lá thư vàng!! Cả chợ biết rồi!!"],
      ["hazel", "Cầm lấy. Cổ áo ren cổ. Năm một chín mấy đó. Tớ để dành cho ai biết làm nó mới lại."],
      ["wren", "Kèm cái rập này. Đừng cắt ren. May vòng quanh nó."]],
    c6PcWillow: [["willow", "Cởi giày trước. Rồi mới được hỏi."],
      ["lina", "(Lina cởi giày, ngồi xuống cát.)"],
      ["willow", "Hoa dại. Ép từ đêm sóng phát sáng đó. Thêu lên, đừng có dán."],
      ["willow", "Mà Lina. Ngủ đi. Không là Mira lại nhắn tớ viết hoa nữa."]],
    c6PcIvy: [["ivy", "Bộ sưu tập. Tốt. Vậy cháu cần một món đứng thẳng lưng."],
      ["ivy", "Vai, eo, gấu. Ba đường. Ba đường đó đúng thì phần còn lại tha thứ cho cháu."],
      ["ivy", "Áo giáp, nhớ không? Tự may cho mình một bộ."]],
    c6PcMomo: [["momo", "Viền neon! Băng phản quang xịn. Đèn rọi chiếu vào là sáng lên."],
      ["momo", "Roxy dặn đưa cậu cuộn xịn nhất. Nói như doạ á."]],
    c6Sewn1: [["lina", "Một món."]], c6Sewn2: [["lina", "Hai món."]], c6Sewn3: [["lina", "Ba món. Được một nửa rồi."]],
    c6Sewn4: [["lina", "Bốn món."]], c6Sewn5: [["lina", "Năm. Còn một ô trống."]],
    c6LookFive: [["kai", "Đủ năm món nha Lina. Lookbook là để vậy mà."]],
    c6KaiShot: [["kai", "Đẹp. Đẹp thật."],
      ["kai", "Nhìn ra Port Lumi. Mà chưa nhìn ra cậu."],
      ["lina", "…ừ. Tớ biết."],
      ["lina", "Năm con phố. Mà mình nằm ở đâu trong đó?"]],
    c6Sign: [["rose", "Ừ, cưng. Ta ký đó."],
      ["rose", "Hai mươi năm trước, ta cũng nhận một lá thư y như vậy. Suất Nhà Thiết Kế Mới."],
      ["rose", "Ta thắng hai vòng. Tới vòng cuối, ta mặc thứ ta nghĩ giám khảo muốn thấy."],
      ["rose", "Ta thua. Không phải thua cô gái kia. Thua chính mình."],
      ["rose", "Nên ta mở tiệm, dành hai mươi năm giúp người khác trông giống chính họ."],
      ["lina", "Cô có tiếc không?"],
      ["rose", "Tiệm thì không. Chỉ tiếc cái váy."],
      ["rose", "Cây ghim của ta đêm đó. Cho món thứ sáu."],
      ["rose", "Món cuối phải là món chỉ mình cưng làm ra được. Không phải của Mira, của Hazel. Cũng không phải của ta."],
      ["rose", "Giờ đi đi. Ta không khóc trước mặt khách."]],
    c6Dawn: [["lina", "Sáu món. Bộ sưu tập của mình."], ["lina", "…Mình cần ngủ một tiếng. Hai tiếng."]],
    c6DawnSun: [["lina", "Sáu món. Bộ sưu tập của mình."], ["lina", "Hết giờ ngủ. Chủ nhật rồi."]],
  },
  c6LetterHead: "PORT LUMI FASHION WEEK · Suất Nhà Thiết Kế Mới",
  c6LetterBody: ["Gửi Lina. Tụi tôi đã thấy cô dưới ánh neon. Tụi tôi muốn xem cô làm ra gì, không chỉ cô mặc gì.",
    "{w}, ba vòng. Một bộ sưu tập do chính tay cô làm. Không nhãn nào ngoài tên cô."],
  c6ThisSun: "Chủ nhật này", c6NextSun: "Chủ nhật tuần sau",
  c6Sign: "Người bảo lãnh:", c6LetterTap: "Chạm để gấp thư lại",   // TẠM
  c6PinT: "Bộ sưu tập của mình", c6PinNote: "Năm con phố. Mỗi nơi một món.", c6PinTap: "Chạm để đóng",
  c6PinZones: ["MAIN STREET", "VINTAGE MARKET", "BOHO BEACH", "GLASS OFFICE", "NEON Y2K", "?"],
  c6Hours: "Hai tiếng sau…",   // TẠM
  c6RoomT: "Phòng may của Madame Rose",   // TẠM
  c6RoomOut: "Về lại Lumi Boutique",   // TẠM
  c6SqAway: "Vivi với Bella chỉ ở quảng trường từ 9:00 tới 20:00.",   // TẠM
  c6BellaWait: "Bella đang bận với máy ảnh. Ghé quầy vé trước đã.",   // TẠM
  storyMsg: {
    c6m1: "LINA", c6m2: "Kai nói có lá thư dấu vàng đang được gửi đi. Của cậu hả. Nói là của cậu đi.",
    c6mMe: "Của tớ.", c6m3: "…", c6m4: "Tớ qua liền. Mang croissant theo. Đứng yên đó.",
    c6f1: "Cô Ivy không bao giờ cho rập. KHÔNG BAO GIỜ.", c6f2: "Cậu làm gì vậy.",
    c6x1: "Gắn lên cái gì đi được ấy. Cậu sẽ phải đi nhanh. Tin tớ.",
    c6n1: "Mở cửa.",
    c6k1: "Nghe nói cậu đang làm bộ sưu tập.", c6k2: "Bộ sưu tập nào cũng cần lookbook. Lookbook nào cũng cần tớ.", c6k3: "Ra vườn. Giờ vàng. Mặc đủ năm món.", c6k3s: "Trước Lumi Boutique. Giờ vàng. Mặc đủ năm món.",   // c6k3s: TẠM
  },
  thinkLine: { c6Crois: ["Croissant lúc nửa đêm. Kiểu thương người của Mira."] },
  c6PlanT: "Bản vẽ mới: {name}", c6PlanLace: "Bản vẽ mới: {name} · Hazel cho thêm 1 tấm ren",
  c6PinNote6: "Sáu món. Bộ sưu tập của mình.",
  c6LookWait: "Kai muốn chụp giờ vàng. 17:00 nha.", c6LookLate: "Hết giờ vàng rồi. Mai 17:00 Kai lại chờ.",
  c6LookT: "Lookbook", c6LookCap: "Port Lumi · lookbook", c6LookNote: "Kai: \"Nhúc nhích chút. Đừng cố cười.\"", c6LookOk: "Tấm này",
  c6SixthWait: "Chưa. Tối nay đã. (từ 20:00)", c6PinGift: "Cây ghim sao bạc của Madame Rose",
  c6NightLines: ["Thứ đầu tiên mình từng phác là biển nhìn từ xe tải chuyển nhà.",
    "Màu xanh, với một đốm sáng ở cuối. Ngọn hải đăng.",
    "Đó là mình. Cô gái mới cứ đi về phía ánh đèn."],
};

const qEn = {
  c6Letter: {
    name: "The gold letter",   // TẠM (theo tên Đoạn 1)
    think: ["Level 6. Port Lumi Icon. …I'm going to need a minute.", "There's something under the door."],
    steps: ["Open the letter by the door", "Read your messages", "Go to the Fashion Week square"],   // TẠM
    done: "",
  },
  c6Square: {
    name: "Who's next",   // TẠM
    think: ["LUMI magazine runs the showcase. Someone at the ticket booth will know the rules."],   // TẠM
    steps: ["Talk to Vivi by the ticket booth (9:00–20:00)", "Meet Bella at the PHOTO WALL"],   // TẠM
    done: "",
  },
  c6Board: {
    name: "The empty board",   // TẠM (theo tên Đoạn 3)
    think: ["A sewing table and a pin board. Let's see what I've got."],   // TẠM
    thinkNoHouse: ["I need a sewing room. A real one. …Madame Rose would know."],   // TẠM: chưa có Maple House
    steps: ["Go to your sewing room", "Sit at the pin board"],   // TẠM
    stepsNoHouse: ["Ask Madame Rose for a sewing room", "Sit at the pin board"],   // TẠM
    done: "",
  },
  // C6.3 phần 2 (tên việc, từng bước, câu nghĩ lúc nhận việc là TẠM; câu nghĩ c6Sign theo bản nháp)
  c6PcMira: { name: "Main Street piece", think: ["Five streets. One piece from each. Let's go ask."], steps: ["Talk to Mira at Lumis Café", "Sew the pastry ribbon bow"], done: "" },
  c6PcHazel: { name: "Vintage Market piece", think: [], steps: ["Talk to Hazel at her stall", "Sew the lace collar blouse"], done: "" },
  c6PcWillow: { name: "Boho Beach piece", think: [], steps: ["Talk to Willow at the beach", "Sew the wildflower skirt"], done: "" },
  c6PcIvy: { name: "Glass Office piece", think: [], steps: ["Talk to Ms. Ivy at Crisp & Co.", "Sew the tailored crop jacket"], done: "" },
  c6PcMomo: { name: "Neon Y2K piece", think: [], steps: ["Talk to Momo at Pixel Pop", "Sew the neon trim boots"], done: "" },
  c6Look: { name: "Lookbook", think: ["Golden hour. All five pieces."], steps: ["Shoot the lookbook with Kai (17:00–19:00), wearing all five"], done: "" },
  c6Sign: { name: "The signature", think: ["The signature on the letter… I've seen that R before. On every receipt at Lumi Boutique."], steps: ["Ask Madame Rose about the signature"], done: "" },
  c6Sixth: { name: "The sixth piece", think: ["The last piece. Only mine. Tonight."], steps: ["At night, sit at the pin board in the sewing room"], done: "" },
};
const qVi = {
  c6Letter: {
    name: "Lá thư dấu vàng",
    think: ["Cấp 6. Port Lumi Icon. …Cho mình một phút đã.", "Có gì đó dưới khe cửa."],
    steps: ["Mở phong thư ở cửa", "Đọc tin nhắn", "Tới quảng trường Fashion Week"],   // TẠM
    done: "",
  },
  c6Square: {
    name: "Ai là người tiếp theo",   // TẠM
    think: ["Tạp chí LUMI lo suất này. Chắc ở quầy vé có người biết luật."],   // TẠM
    steps: ["Gặp Vivi cạnh quầy vé (9:00–20:00)", "Gặp Bella ở tường PHOTO WALL"],   // TẠM
    done: "",
  },
  c6Board: {
    name: "Bảng ghim trống",
    think: ["Một cái bàn may với một bảng ghim. Coi mình có gì nào."],   // TẠM
    thinkNoHouse: ["Mình cần một phòng may. Phòng may thật. …Madame Rose chắc biết chỗ."],   // TẠM
    steps: ["Vào phòng may", "Ngồi trước bảng ghim"],   // TẠM
    stepsNoHouse: ["Hỏi Madame Rose chỗ may đồ", "Ngồi trước bảng ghim"],   // TẠM
    done: "",
  },
  c6PcMira: { name: "Mảnh Main Street", think: ["Năm con phố. Mỗi nơi một món. Đi xin thôi."], steps: ["Gặp Mira ở Lumis Café", "May nơ ruy băng hộp bánh"], done: "" },
  c6PcHazel: { name: "Mảnh Vintage Market", think: [], steps: ["Gặp Hazel ở sạp", "May áo blouse cổ ren"], done: "" },
  c6PcWillow: { name: "Mảnh Boho Beach", think: [], steps: ["Gặp Willow ở bãi biển", "May chân váy thêu hoa dại"], done: "" },
  c6PcIvy: { name: "Mảnh Glass Office", think: [], steps: ["Gặp cô Ivy ở Crisp & Co.", "May áo khoác cắt gọn"], done: "" },
  c6PcMomo: { name: "Mảnh Neon Y2K", think: [], steps: ["Gặp Momo ở Pixel Pop", "May bốt viền neon"], done: "" },
  c6Look: { name: "Lookbook", think: ["Giờ vàng. Mặc đủ năm món."], steps: ["Chụp lookbook với Kai (17:00–19:00), mặc đủ năm món"], done: "" },
  c6Sign: { name: "Chữ ký", think: ["Chữ ký trong thư… mình thấy chữ R này rồi. Trên mọi hoá đơn ở Lumi Boutique."], steps: ["Hỏi Madame Rose về chữ ký"], done: "" },
  c6Sixth: { name: "Món thứ sáu", think: ["Món cuối. Của riêng mình. Tối nay."], steps: ["Tối, ngồi trước bảng ghim phòng may"], done: "" },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
