// Chữ của nhiệm vụ (Đợt 4). Gộp vào bảng chữ chung (song/chu.js) lúc nạp, nên gọi bằng t("qApp") như mọi chữ khác.
// Mỗi nhiệm vụ một mục trong qText theo id: name (tên), think (Lina tự nghĩ, từng câu một), steps (từng bước, cùng thứ tự với
// steps trong song/nhiem-vu.js), talk (lời NPC nói ở bước "nói chuyện", theo số bước), done (Lina nói khi xong).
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
    lv1Mira: {
      name: "First day in Port Lumi",
      think: ["My first morning in Port Lumi!", "Mira said she'd come and pick me up… is that a knock at the door?"],
      steps: ["Say hi to Mira", "Pick an outfit from the wardrobe", "Head out to Main Street"],
      talk: { 0: ["Lina! You're finally here in Port Lumi!", "I came to pick you up. Your apartment is so cute!",
        "Pick something pretty from your wardrobe, then let's go out to Main Street.",
        "I have to open the café now. Madame Rose's boutique is just down the street, go say hi!"] },
      done: "All dressed up! Port Lumi, here I come.",
    },
    lv1Rose: {
      name: "Lumi Boutique",
      think: ["Mira said Madame Rose runs the prettiest shop in town…", "Let's go say hi and see what's on her racks!"],
      steps: ["Say hi to Madame Rose", "Dig through a rack at Lumi Boutique"],
      talk: { 0: ["Ah, you must be the new girl Mira told me about. Welcome, darling.", "I'm Madame Rose. My racks get new pieces every day.",
        "Have a dig. If something speaks to you, bring it to the counter."] },
      done: "So many cute things… I want them all!",
    },
    lv1Kai: {
      name: "Say cheese!",
      think: ["Mira mentioned a street photographer called Kai…", "I'd love to be in one of his photos!"],
      steps: ["Find Kai and say hi", "Do your first photo shoot with Kai"],
      talk: { 0: ["Oh, hey. You're Lina, right? Mira texted me about you.", "I'm Kai. I shoot street style around Port Lumi.",
        "I need a model for today's shoot. Want to try?"] },
      done: "My very first photo shoot! Kai has a good eye.",
    },
    lv1Post: {
      name: "My first post",
      think: ["That photo came out so nice!", "I should post an outfit on Innex so people can see it."],
      steps: ["Open the phone and post your outfit"],
      done: "People are liking my post! I think I'm going to love it here.",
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
      think: ["Sáng đầu tiên ở Port Lumi rồi!", "Mira hẹn qua đón mình… hình như có ai gõ cửa kìa?"],
      steps: ["Chào Mira", "Chọn một bộ đồ trong tủ", "Ra phố chính"],
      talk: { 0: ["Lina! Cuối cùng cậu cũng tới Port Lumi rồi!", "Tớ qua đón cậu nè. Căn hộ xinh ghê ha!",
        "Chọn bộ nào thật xinh trong tủ đồ đi, rồi mình ra phố chính.",
        "Tớ phải đi mở quán cà phê đây. Tiệm Lumi Boutique của Madame Rose ở ngay dưới phố, ghé chào bà nha!"] },
      done: "Diện xong rồi! Port Lumi ơi, mình tới đây.",
    },
    lv1Rose: {
      name: "Lumi Boutique",
      think: ["Mira bảo Madame Rose có tiệm đồ xinh nhất phố…", "Ghé chào bà rồi xem kệ có gì nào!"],
      steps: ["Chào Madame Rose", "Lục thử một kệ ở Lumi Boutique"],
      talk: { 0: ["À, cô bé mới tới mà Mira kể đây. Chào mừng cưng.", "Ta là Madame Rose. Kệ của ta ngày nào cũng có món mới.",
        "Cứ lục thử đi. Ưng món nào thì mang ra quầy."] },
      done: "Nhiều món xinh quá… muốn mua hết luôn!",
    },
    lv1Kai: {
      name: "Cười lên nào!",
      think: ["Mira có kể về Kai, cậu ấy chụp ảnh đường phố…", "Mình cũng muốn được lên ảnh của cậu ấy!"],
      steps: ["Tìm Kai và chào cậu ấy", "Chụp buổi đầu tiên với Kai"],
      talk: { 0: ["Ơ, chào. Cậu là Lina hả? Mira nhắn tớ rồi.", "Tớ là Kai. Tớ chụp street style quanh Port Lumi.",
        "Buổi chụp hôm nay tớ đang thiếu người mẫu. Thử không?"] },
      done: "Buổi chụp đầu tiên! Kai chụp có gu ghê.",
    },
    lv1Post: {
      name: "Bài đăng đầu tiên",
      think: ["Ảnh vừa rồi đẹp ghê!", "Đăng một bộ đồ lên Innex cho mọi người xem thôi."],
      steps: ["Mở điện thoại, đăng bộ đồ"],
      done: "Có người thả tim rồi kìa! Chắc mình sẽ thích nơi này lắm.",
    },
  },
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
