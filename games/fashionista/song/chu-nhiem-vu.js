// Chữ của nhiệm vụ (Đợt 4). Gộp vào bảng chữ chung (song/chu.js) lúc nạp, nên gọi bằng t("qApp") như mọi chữ khác.
// Mỗi nhiệm vụ một mục trong qText theo id: name (tên), think (Lina tự nghĩ, từng câu một), steps (từng bước, cùng thứ tự với
// steps trong song/nhiem-vu.js), done (Lina nói khi xong).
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
    hello: {
      name: "Hello, Port Lumi",
      think: ["Hmm, I just moved to Port Lumi…", "It's so pretty here. I should go for a little walk!"],
      steps: ["Go out to Main Street", "Peek inside Lumi Boutique", "Say hi to someone in town"],
      done: "That was fun! I already love this town.",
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
    hello: {
      name: "Chào Port Lumi",
      think: ["Hmm, chuyển đến Port Lumi rồi…", "Ở đây đẹp thật, mình nên đi dạo chút nhỉ!"],
      steps: ["Ra phố chính", "Ghé xem Lumi Boutique", "Chào một người trong phố"],
      done: "Vui ghê! Mình thích thị trấn này rồi đó.",
    },
  },
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
