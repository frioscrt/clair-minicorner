// Chữ của nhiệm vụ (Đợt 4). Gộp vào bảng chữ chung (song/chu.js) lúc nạp, nên gọi bằng t("qApp") như mọi chữ khác.
// Mỗi nhiệm vụ một mục trong qText theo id: name (tên), think (Lina tự nghĩ, từng câu một), steps (từng bước, cùng thứ tự với
// steps trong song/nhiem-vu.js), talk (lời NPC nói ở bước "nói chuyện", theo số bước; ["lina", câu] = Lina nói), done (Lina nói khi xong,
// một câu hoặc mảng câu), thinkLost… (câu nghĩ thay thế, xem think2 trong nhiem-vu.js).
import { STRINGS } from "./chu.js";

const en = {
  qApp: "Quests", qAppS: "Quests",
  qMain: "Main quest", qDaily: "Today", qNone: "Nothing on Lina's mind right now. New ideas come when she levels up, and every morning.",
  qThinking: "Lina is thinking…", qTapThink: "Tap to hear what Lina is thinking",
  qNew: "New quest!", qAccept: "Let's go!", qTap: "Tap to continue",
  qStep: "Step {i}/{n}", qDoneT: "Quest done!", qGot: "Lina got", qClaim: "Yay!",
  qStreakT: "Daily streak", qStreakP: "Finish all of a day's quests to stamp a heart. Every 7 hearts = a big gift (days don't need to be in a row).",
  qBigT: "7-day gift!", qBonusT: "Welcome back gift",
  qBonusThink: ["Port Lumi feels like home already.", "I've been to so many places here… I deserve a little treat!"],
  qMapHere: "Quest", qGoMap: "Open the map", qOut: "Head outside", qNobody: "nobody around right now",
  qText: {
    // Chapter 1 "Hello, Port Lumi" (Clair duyệt 07/12). talk: chuỗi = NPC nói; ["lina", "…"] = Lina nói (mặt Lina hiện trong hộp thoại).
    lv1Mira: {
      name: "First day in Port Lumi",
      think: ["My first morning in Port Lumi! I can hear the sea from my bed.", "Three years of chatting with Mira on Innex, and today we finally meet in real life!",
        "Mira said she'd come by early… is that a knock?"],
      steps: ["Say hi to Mira", "Pick an outfit from the wardrobe", "Have breakfast with Mira at Lumis Café"],
      talk: {
        0: ["LINA! It's really you! You look exactly like your posts!", "Three years of me begging you to move here… and now you're actually here!",
          "Look at you. The future fashion expert!", "First rule of Port Lumi: nobody goes out looking boring. Wardrobe. Now."],
        2: ["One caramel latte. The same one I post every single morning!", ["lina", "It's even better than in your photos."], "Stop it, you'll make me blush!",
          ["lina", "(Lina laughs)"],
          "Okay, the morning rush is coming, I have to get back to work. Madame Rose's boutique is just down the street. Go say hi! She's a bit strict, but she has the best eye in town.",
          "Oh, and my friend Kai takes photos down by the sea. I'll text him about you!"],
      },
      done: "Port Lumi, here I come!",
    },
    lv1Rose: {
      name: "Lumi Boutique",
      think: ["Mira says Madame Rose has the best eye in Port Lumi…", "If I want to make a name here, I should start with her."],
      steps: ["Say hi to Madame Rose", "Dig through a shelf at Lumi Boutique"],
      talk: { 0: ["So you're Mira's friend. The one with the diploma.", "Welcome to Lumi Boutique, darling. I'm Madame Rose.",
        "School teaches you the rules. This town will teach you when to break them.", "Go on, dig through a shelf. Show me how sharp your eye really is."] },
      done: "Madame Rose watched me the whole time… I hope I passed!",
    },
    lv1Kai: {
      name: "Say cheese!",
      think: ["Mira said her friend Kai shoots street style all over town…", "Getting into his photos would be the perfect start!"],
      steps: ["Find Kai and say hi", "Do your first photo shoot with Kai"],
      talk: { 0: ["Hey. You're Lina, right? Mira's been texting me about you all morning.", "I'm Kai. I shoot street style around Port Lumi.",
        "She says you studied fashion. Mind if I check?", ["lina", "Be my guest!"]] },
      done: "My very first shoot in Port Lumi!",
    },
    lv1Post: {
      name: "My first post",
      think: ["Kai's photo turned out so good!", "Time for my first Innex post. Let Port Lumi see what I've got."],
      steps: ["Open the phone and post your outfit"],
      done: "Someone liked my post! … Okay, Port Lumi. I think I'm going to love it here.",
    },
    c1Coco: {
      name: "Lumi Runway",
      think: ["A runway duel on my very first day?!", "And the judges are Mira, Madame Rose and Kai… no pressure at all."],
      steps: ["Go to Lumi Runway on Maple Lane", "Win the duel against Coco"],
      done: "",
    },
    c1Sleep: {
      name: "Time for bed",
      think: ["What a first day! My legs are jelly…", "Time to go home and get some sleep."],
      thinkLost: ["I lost… but I learned a lot today.", "Home, sleep, and tomorrow I'm taking Coco on again!"],
      steps: ["Go back to the apartment", "Tap the bed to sleep"],
      done: "Goodnight, Port Lumi.",
    },
    c1Income: {
      name: "Making a living",
      think: ["A part-time job… then I can afford the cute stuff at Madame Rose's!"],
      steps: ["Open Innex and find a job post", "Message the poster to take a shift"],
      done: "",
    },
    c1Rematch: {
      name: "Coco, round two",
      think: ["Coco, round two. I'm ready this time."],
      steps: ["Beat Coco at Lumi Runway"],
      done: "",
    },
    c1Shift: {
      name: "My first shift",
      think: ["My first shift today! Lumis Café, 9 o'clock."],
      steps: ["Go to Lumis Café and work your first shift"],
      done: "",
    },
    c1Shop: {
      name: "A day in Port Lumi",
      think: ["My first paycheck in Port Lumi!", "Lumi Boutique, here I come."],
      steps: ["Buy something at Lumi Boutique", "Put on your new outfit", "Post it on Innex"],
      done: ["Work, shop, dress up, post… so that's how a day in Port Lumi goes!", "And when I'm ready… back to the Runway."],
    },
  },
};
const vi = {
  qApp: "Nhiệm vụ", qAppS: "Nhiệm vụ",
  qMain: "Nhiệm vụ chính", qDaily: "Hôm nay", qNone: "Lina chưa nghĩ ra việc gì. Lên cấp và mỗi sáng sẽ có việc mới.",
  qThinking: "Lina đang nghĩ gì đó…", qTapThink: "Chạm để nghe Lina nghĩ gì",
  qNew: "Việc mới!", qAccept: "Đi thôi!", qTap: "Chạm để tiếp",
  qStep: "Bước {i}/{n}", qDoneT: "Xong việc!", qGot: "Lina nhận được", qClaim: "Yay!",
  qStreakT: "Chuỗi ngày", qStreakP: "Làm xong hết việc của một ngày thì đóng một trái tim. Đủ 7 tim nhận quà lớn (không cần liền ngày).",
  qBigT: "Quà 7 ngày!", qBonusT: "Quà chào mừng trở lại",
  qBonusThink: ["Port Lumi giờ quen như nhà mình rồi.", "Mình đi được bao nhiêu chỗ ở đây rồi… tự thưởng chút nào!"],
  qMapHere: "Nhiệm vụ", qGoMap: "Mở bản đồ", qOut: "Ra ngoài", qNobody: "giờ chưa có ai",
  qText: {
    lv1Mira: {
      name: "Ngày đầu ở Port Lumi",
      think: ["Sáng đầu tiên ở Port Lumi! Nằm trên giường mà nghe được cả tiếng biển.", "Nói chuyện với Mira trên Innex ba năm trời, hôm nay mới được gặp ngoài đời!",
        "Mira hẹn qua sớm… hình như có ai đó đang gõ cửa?"],
      steps: ["Chào Mira", "Chọn một bộ đồ trong tủ", "Ăn sáng với Mira ở Lumis Café"],
      talk: {
        0: ["LINAAA! Đúng cậu thật nè! Ngoài đời y chang trên Innex luôn!", "Ba năm trời tớ rủ cậu sang đây đi, giờ thật sự được gặp cậu ở đây rồi nè!",
          "Chuyên gia tương lai đây rồi!", "Luật số một ở Port Lumi: ra đường không được nhạt. Mở tủ đồ đi."],
        2: ["Một ly latte caramel, đúng ly sáng nào tớ cũng đăng lên Innex nè!", ["lina", "Ngon hơn trên ảnh nữa luôn."], "Thôi thôi, khen nữa là tớ bay lên trời luôn á!",
          ["lina", "(Lina bật cười)"],
          "Thôi, khách sắp đông rồi, tớ phải vô làm đây. Tiệm của Madame Rose ở ngay dưới phố, ghé chào bà nha! Bà hơi khó tính, mà mắt nhìn đồ thì nhất phố.",
          "À, cậu bạn Kai của tớ hay ra biển chụp ảnh lắm. Để tớ nhắn cậu ấy!"],
      },
      done: "Port Lumi ơi, mình tới đây!",
    },
    lv1Rose: {
      name: "Lumi Boutique",
      think: ["Mira bảo Madame Rose có con mắt tinh tường nhất Port Lumi…", "Muốn xây dựng danh tiếng ở đây thì nên bắt đầu từ bà ấy trước."],
      steps: ["Chào Madame Rose", "Lục thử một kệ ở Lumi Boutique"],
      talk: { 0: ["Vậy ra cưng là bạn của Mira. Cô bé có tấm bằng thời trang.", "Chào mừng tới Lumi Boutique. Ta là Madame Rose.",
        "Trường lớp dạy cưng luật lệ. Còn Port Lumi sẽ dạy cưng lúc nào nên phá luật.", "Nào, lục thử một kệ đi. Cho ta xem, con mắt của cưng tinh tường tới đâu."] },
      done: "Madame Rose nhìn mình suốt… không biết mình đậu chưa nữa!",
    },
    lv1Kai: {
      name: "Cười lên nào!",
      think: ["Mira có kể cậu bạn Kai chụp street style khắp thị trấn…", "Lên được ảnh của cậu ấy thì quá hợp để mở màn!"],
      steps: ["Tìm Kai và chào cậu ấy", "Chụp buổi đầu tiên với Kai"],
      talk: { 0: ["Ê, cậu là Lina hả? Mira nhắn tớ về cậu nguyên buổi sáng.", "Tớ là Kai, chụp street style quanh Port Lumi.",
        "Nghe nói cậu học thời trang hả? Cho check var cái được không?", ["lina", "Thích thì chiều!"]] },
      done: "Buổi chụp đầu tiên ở Port Lumi!",
    },
    lv1Post: {
      name: "Bài đăng đầu tiên",
      think: ["Ảnh Kai chụp đẹp ghê!", "Đăng bài Innex đầu tiên thôi. Cho Port Lumi biết mình là ai."],
      steps: ["Mở điện thoại, đăng bộ đồ"],
      done: "Có người thả tim rồi kìa! … Port Lumi ơi, chắc mình mê nơi này mất rồi.",
    },
    c1Coco: {
      name: "Lumi Runway",
      think: ["Ngày đầu tiên mà đã có người thách đấu rồi?!", "Mà giám khảo là Mira, Madame Rose với Kai… không áp lực gì đâu ha."],
      steps: ["Tới Lumi Runway ở Maple Lane", "Đấu với Coco"],
      done: "",
    },
    c1Sleep: {
      name: "Về nhà ngủ",
      think: ["Ngày đầu gì mà dữ dội ghê! Chân mỏi nhừ luôn…", "Về nhà ngủ một giấc thôi."],
      thinkLost: ["Thua rồi… mà hôm nay học được nhiều ghê.", "Về nhà ngủ đã, mai đấu lại với Coco!"],
      steps: ["Về căn hộ", "Chạm vào giường để ngủ"],
      done: "Chúc ngủ ngon, Port Lumi.",
    },
    c1Income: {
      name: "Kiếm thu nhập",
      think: ["Đi làm thêm… vậy là có tiền mua mấy món xinh ở tiệm Madame Rose rồi!"],
      steps: ["Mở Innex, tìm tin tuyển", "Nhắn người đăng để nhận ca"],
      done: "",
    },
    c1Rematch: {
      name: "Coco, hiệp hai",
      think: ["Coco, hiệp hai nè. Lần này mình chuẩn bị kỹ rồi."],
      steps: ["Thắng Coco ở Lumi Runway"],
      done: "",
    },
    c1Shift: {
      name: "Ca làm đầu tiên",
      think: ["Hôm nay đi ca đầu tiên! Lumis Café, 9 giờ."],
      steps: ["Tới Lumis Café, làm ca đầu tiên"],
      done: "",
    },
    c1Shop: {
      name: "Một ngày ở Port Lumi",
      think: ["Đồng lương đầu tiên ở Port Lumi!", "Ghé tiệm Madame Rose thôi."],
      steps: ["Mua một món ở Lumi Boutique", "Thay đồ mới", "Đăng bài lên Innex"],
      done: ["Đi làm, mua đồ, phối đồ, đăng bài… ra một ngày ở Port Lumi là vậy!", "Rồi khi đủ sức… quay lại Runway."],
    },
  },
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
