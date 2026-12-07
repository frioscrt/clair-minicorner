// Chữ của truyện (cờ nhớ chuyện L.1 + Chapter 1, 07/12/2026). Gộp vào bảng chữ chung (song/chu.js) lúc nạp.
// Thoại Chapter 1 lấy nguyên văn bản Clair đã chốt (thư mục dự án fashionista/chapter-1/nhap-chapter-1.md).
// "Chapter" và tên chapter KHÔNG dịch (Clair chốt). Bản VI có lóng ở vài câu (Mira, Kai, Coco), Rose không nói lóng.
// scene[mã] = [[người nói, câu], …]: cảnh thoại diễn ngay sau một bước nhiệm vụ (mã cảnh ở song/nhiem-vu.js).
// storyMsg[mã]: tin nhắn theo truyện (mã ở STORY_MSGS của song/chuyen.js). remark[mã][npc]: NPC nhắc chuyện Lina vừa làm.
import { STRINGS } from "./chu.js";

const en = {
  scene: {
    c1Dressed: [["mira", "Okay, that's perfect. Top to bottom."], ["lina", "Four years of hard work. Of course it is!"],
      ["mira", "Now, breakfast! My café's already open, and today it's my treat."]],
    c1KaiShot: [["kai", "…Okay. I take it back. You're good."], ["lina", "Was that a compliment or not?"],
      ["kai", "A compliment. Probably. Post that one, people will notice you."]],
    c1Judges: [["mira", "LINA! I didn't know you'd be up today! Good luck!!"],
      ["rose", "Remember, darling: every piece that fits the theme earns points. Then choose pieces with the stat the show calls for."],
      ["rose", "Nobody knows Coco's score until the end, darling. So give it everything you've got."],
      ["kai", "I'll get your best angle. Go."]],
    c1CocoWin: [["coco", "Okay… beginner's luck. Next time I won't go easy on you."]],
    c1CocoLose: [["coco", "Not bad for day one. Come back when you're ready."], ["lina", "Tomorrow, Coco. Tomorrow."]],
    c1Paid: [["mira", "You're a natural! Here's your pay."]],
    c1RoseBuy: [["rose", "Back already, darling? And with your own money this time."]],
  },
  // bình luận dưới bài đăng đầu tiên (Coco bình luận, Lina đáp)
  cocoCmt: "Cute outfit, new girl. Not quite there yet, though.",
  linaCmt: "Not quite there? We'll see about that!",
  storyMsg: {
    coco1: "Since you're so confident…", coco2: "Lumi Runway, Maple Lane. Today.", coco3: "Theme: picnic. Don't be late.", cocoMe: "I'll be there!",
    inc1: "Morning!! Did you sleep okay in the new place?", incMe1: "Like a baby! You can hear the waves all night haha",
    inc2: "Hey, can I ask you something?", inc3: "You just moved here… do you have any income yet?", incMe2: "Not yet… my savings are crying.",
    inc4: "I knew it!", inc5: "Scroll Innex often. Shops post part-time jobs there all the time.", inc6: "If you see one you like, just message whoever posted it. Easy!",
    incMe3: "Got it! Thanks, Mira!",
    bookMe: "Mira!! Your café is hiring?! Can I take tomorrow's shift?", book1: "Hehe, why do you think I told you to check Innex?", book2: "See you at 9!",
  },
  thinkLine: { c1Bed: ["Early shift tomorrow. Bedtime!"] },
  // NPC nhắc chuyện Lina vừa làm (lần đầu gặp trong hôm đó hoặc hôm sau). Câu Claude viết tạm, chờ Clair duyệt.
  remark: {
    house: { mira: "You bought Maple House?! Housewarming party, I'm bringing the cake!", rose: "A house of your own, darling. Now that is a statement piece.", kai: "Maple House, huh? Good light in that garden. Just saying." },
    runwayWin: { mira: "I saw you on the Runway! You were SO good!", rose: "I heard about the Runway, darling. Well walked.", kai: "Got some great shots of your walk. Not bad, Runway girl." },
    hotPost: { mira: "Your post is everywhere on my feed today!", kai: "Your last post blew up. Told you people would notice." },
  },
  // câu thoại có điều kiện (SAY_IF ở chuyen.js), mẫu Claude viết tạm
  sayIf: { roseCh1: "A job, a rival and a post people actually liked. Not bad for a girl with a diploma, darling.", kaiHearts3: "Still thinking about your Runway walk against Coco. You owe me a rematch shoot." },
  ch1End: "End of Chapter 1", ch1EndLine: "A diploma, new friends, a rival, a first job and her very first fans. Now Port Lumi needs to remember her name.",
  jobsLockedNote: "Lina hasn't started looking for a part-time job yet.",
  lvGate: "Finish Chapter {c} to reach level {n}!",
  lvGateShort: "Finish Chapter {c} first",
};
const vi = {
  scene: {
    c1Dressed: [["mira", "Đỉnh nóc, kịch trần."], ["lina", "Bốn năm học hành tử tế, nó phải thế!"],
      ["mira", "Giờ đi ăn sáng đã! Quán tớ mở cửa rồi, bữa nay tớ bao."]],
    c1KaiShot: [["kai", "Ra đường tớ nể mỗi cậu."], ["lina", "Câu đó khen hay mỉa vậy?"],
      ["kai", "Khen. Chắc vậy. Đăng tấm đó đi, mọi người sẽ chú ý đến cậu đấy."]],
    c1Judges: [["mira", "LINA! Ai ngờ hôm nay cậu lên sàn! Cố lên!!"],
      ["rose", "Nhớ nha cưng: món nào hợp đề cũng được cộng điểm. Rồi chọn món có chỉ số mà buổi diễn cần."],
      ["rose", "Điểm của Coco thì chẳng ai biết trước đâu cưng. Cứ dốc hết sức vào."],
      ["kai", "Tớ canh góc đẹp nhất cho cậu. Lên đi."]],
    c1CocoWin: [["coco", "Được rồi… hên thôi. Lần sau đừng mong tớ nhường."]],
    c1CocoLose: [["coco", "Ngày đầu vậy cũng được. Chuẩn bị kỹ rồi quay lại nha."], ["lina", "Mai nha Coco. Mai tính tiếp."]],
    c1Paid: [["mira", "Cậu có khiếu ghê! Lương của cậu nè."]],
    c1RoseBuy: [["rose", "Quay lại rồi à cưng? Lần này bằng tiền tự kiếm nữa."]],
  },
  cocoCmt: "Đồ xinh đó, người mới. Mà chưa đủ wow.",
  linaCmt: "Chưa đủ wow hả? Để xem!",
  storyMsg: {
    coco1: "Tự tin vậy thì…", coco2: "Lumi Runway, đường Maple Lane. Hôm nay.", coco3: "Đề: đi picnic. Đừng tới trễ nha.", cocoMe: "Tớ sẽ có mặt!",
    inc1: "Chào buổi sáng!! Đêm qua ngủ chỗ mới ngon không?", incMe1: "Ngủ say như chết luôn! Cả đêm nghe sóng biển haha",
    inc2: "Mà nè, hỏi thật nha.", inc3: "Cậu mới chuyển tới… có thu nhập gì chưa đó?", incMe2: "Chưa có gì hết… tiền tiết kiệm đang khóc ròng rồi.",
    inc4: "Biết ngay mà!", inc5: "Cậu lướt Innex thường xuyên nha. Mấy tiệm hay đăng tin tuyển part-time trên đó lắm.", inc6: "Thấy tin nào ưng thì nhắn cho người đăng là được. Dễ ợt!",
    incMe3: "Ok sốp! Cảm ơn Mira nha!",
    bookMe: "Mira!! Quán cậu đang tuyển hả?! Cho tớ nhận ca mai nha?", book1: "Hehe, chứ sao tớ bảo cậu lướt Innex?", book2: "Mai 9 giờ gặp nha!",
  },
  thinkLine: { c1Bed: ["Mai đi ca sớm. Về ngủ thôi!"] },
  remark: {
    house: { mira: "Cậu mua Maple House rồi hả?! Tân gia nha, tớ mang bánh kem tới!", rose: "Một căn nhà của riêng mình, cưng à. Đó mới là món đồ đáng giá.", kai: "Maple House hả? Khu vườn đó ánh sáng đẹp lắm. Nói vậy thôi." },
    runwayWin: { mira: "Tớ thấy cậu trên Runway rồi! Đỉnh quá trời!", rose: "Ta nghe chuyện ở Runway rồi, cưng. Bước đi khá lắm.", kai: "Tớ có mấy tấm cậu catwalk đẹp lắm. Được đó, cô gái Runway." },
    hotPost: { mira: "Bài cậu phủ sóng nguyên bảng tin của tớ luôn á!", kai: "Bài mới của cậu nổ rồi đó. Tớ nói rồi mà, mọi người sẽ chú ý." },
  },
  sayIf: { roseCh1: "Có việc làm, có đối thủ, có bài đăng được người ta thích. Cô bé có tấm bằng cũng khá đấy, cưng.", kaiHearts3: "Tớ vẫn nhớ màn catwalk của cậu với Coco. Nợ tớ một buổi chụp phục thù đó." },
  ch1End: "Hết Chapter 1", ch1EndLine: "Một tấm bằng, vài người bạn mới, một đối thủ, công việc đầu tiên và những follower đầu tiên. Giờ phải làm cho Port Lumi nhớ tên Lina.",
  jobsLockedNote: "Lina chưa bắt đầu tìm việc làm thêm.",
  lvGate: "Xong Chapter {c} mới lên được cấp {n}!",
  lvGateShort: "Cần xong Chapter {c} trước",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
