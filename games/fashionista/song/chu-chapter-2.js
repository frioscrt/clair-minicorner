// Chữ Chapter 2 "Old Things, New Eyes" (C2.3 phần 1, Đoạn 2–8; Đoạn 1 thêm 08/12). Nạp SAU chu-chuyen.js và chu-nhiem-vu.js: trộn vào các bảng chữ đã có.
// Thoại lấy nguyên văn bản Clair đã chốt 08/12 (thư mục dự án fashionista/chapter-2/nhap-chapter-2.md).
// Câu ghi "TẠM" là Claude viết thêm cho chỗ bản nháp chưa có chữ (tên việc, câu Lina nghĩ lúc nhận việc, bài Innex của Margaret…), chờ Clair duyệt.
// "Chapter" và tên chapter không dịch. Rose, Yena, Daizy, Margaret không nói lóng.
import { STRINGS } from "./chu.js";

const en = {
  scene: {
    // Đoạn 1: gọi món xong, Mira đưa thêm croissant
    c2Croissant: [["mira", "And this croissant is for later. Bag it, but don't forget it in there for three days. It'll go stale."], ["lina", "Yes, chef!"],
      ["mira", "Now go! Hazel's at her stall till six. Say hi for me!"]],
    // Đoạn 2: vừa tới Vintage Market
    c2Market: [["lina", "So this is Vintage Market… it smells like old books and cinnamon."], ["lina", "That must be Hazel's stall!"]],
    // Đoạn 3: lần đầu vào hai tiệm
    c2Yena: [["yena", "Welcome, dear. Mind the step. This floor is older than I am."], ["yena", "I'm Yena. Every piece here has lived a life before you."],
      ["lina", "It's like a museum where you can try everything on!"], ["yena", "That's the idea. A dress in a box is just fabric. On someone, it becomes a story again."]],
    c2Daizy: [["daizy", "Tick tock! A new pair of feet!"], ["daizy", "I'm Daizy. A good pair of boots lasts fifty years. I've checked."],
      ["lina", "You've… checked?"], ["daizy", "(taps her boot heel on the floor) These ones. Fifty-one years and counting."],
      ["lina", "(Lina looks at the boots, then at Daizy, not sure whether to laugh or clap)"]],
    // Đoạn 4: Margaret ở đài phun nước
    c2Margaret: [["margaret", "Velvet Attic and Tick Tock on the same day? Someone's in a hurry."], ["margaret", "You're the girl with the diploma. Lina, isn't it?"],
      ["lina", "And you are…?"], ["margaret", "Margaret. Forty berets, one rule: vintage is not a costume, dear."],
      ["margaret", "Anyone can buy an old coat. Wearing it like it's yours takes years."], ["margaret", "Lumi Runway. Theme: tea date. Let's see what school taught you."],
      ["lina", "I'll be there. Beret and all."]],
    c2MargWin: [["margaret", "Oh my. Old pieces, new eyes… You've earned my beret salute."], ["margaret", "Come by my tea table sometime. I'll tell you where I find my berets."]],
    c2MargLose: [["margaret", "Good taste is like good tea, dear. It needs time to steep."], ["lina", "She's right about one thing… I need to steep. Tomorrow."]],
    // Đoạn 5: phiên đấu giá đầu tiên (câu "Psst!" của Hazel đã có sẵn trong nhà đấu giá)
    c2AuHall: [["hazel", "You came! Sit here, best seat. You can see every paddle."],
      ["hazel", "That's Odette with the hammer. Miss Finch never gives up. Lady Plum only bids on things that sparkle."]],
    c2AuWin: [["hazel", "You WON?! On your first try?! I've been coming for two years!"], ["hazel", "Another auction addict is born."],
      ["lina", "(Lina hugs her prize, grinning ear to ear)"], ["hazel", "Oh, and Lina? Madame Rose came by my stall this morning. She was asking about you."]],
    c2AuLose: [["hazel", "Don't worry. The best part is watching Miss Finch's face when she loses."], ["hazel", "There's a new lot tomorrow. There's always a new lot."],
      ["hazel", "Oh, and Lina? Madame Rose came by my stall this morning. She was asking about you."]],
    // Đoạn 7 nhánh B: vào ca muộn
    c2RoseLate: [["rose", "Punctuality is part of style too, darling."]],
    // Đoạn 8: tan ca đầu, Rose trả lương và nhắc căn nhà ở Maple Lane
    c2Paid: [["rose", "Not bad for a first day, darling. Here's your pay."], ["rose", "Tell me. What are you saving for?"],
      ["lina", "Saving? Honestly… coffee and clothes."],
      ["rose", "Hmm. Have you walked down Maple Lane lately? The little house at the end. There's a FOR SALE sign on it."],
      ["rose", "There's a room with beautiful light. Perfect for a sewing table."],
      ["rose", "12,000 coins. A designer needs a place to make things, darling. Not just a place to sleep."],
      ["lina", "12,000 coins… that's a lot of shifts."], ["lina", "But a sewing room of my own… Okay. New goal!"]],
  },
  storyMsg: {
    menu1: "LINAAA", menu2: "Did you see your follower count??", menu3: "Okay, celebration. I've got a NEW MENU and you're tasting it first.", menuMe: "On my way!",
    mg1: "Margaret just posted about you on Innex.", mg2: "Oh, it's on.", mgMe: "Wish me luck!",
    mg3: "Tea date… wear something you'd actually drink tea in. Not a ballgown, Lina.",
    sos1: "Lina, emergency!!", sos2: "Someone's selling a whole trunk of 1950s dresses across town. Today only.", sos3: "Can you watch my stall from noon? Just a few hours!",
    sosA1: "I'm so sorry, Hazel. It's my first shift at Madame Rose's…", sosA2: "Oh! No, of course, go! Good luck!",
    sosB1: "Go! I've got your stall.", sosB2: "You're an angel.", sosBRose: "Madame Rose, I'm so sorry, I'll be an hour late today.",
    sosC1: "Mira… can you watch Hazel's stall at noon? I have my first shift!", sosC2: "At lunch rush??", sosC3: "Fine. But you owe me. A whole cake.",
  },
  thinkLine: { c2Monday: ["Market's closed on Mondays… tomorrow!"] },
  sayIf: { hazelTrunkA: "Miss Finch got the trunk. Of course she did." },
  ch2Title: "Old Things, New Eyes", ch2End: "End of Chapter 2",
  ch2EndLine: "Old clocks, velvet coats, a rival in a beret, a real job… and a house to dream about. Port Lumi keeps getting bigger, and so does Lina's dream.",
  c2CroissantT: "Mira slipped a croissant into Lina's bag!",           // TẠM
  c2StallT: "Lina minds the stall. She sells two things for Hazel.",
  c2CakeT: "Lina paid {n} coins for Mira's cake.",                       // TẠM
  c2TrunkGift: "Hazel gave Lina a {item} from the trunk!",                // TẠM
  c2TrunkCoins: "Hazel slipped Lina {n} coins from the trunk sale!",      // TẠM
  c2MargPost: "New girl in town, Lina, thinks a diploma makes a wardrobe. Tea date at Lumi Runway, dear. Bring your best beret.",   // TẠM
  qSave: "Saving for the house: {n} / {of}",
};
const vi = {
  scene: {
    c2Croissant: [["mira", "Còn cái croissant này để dành ăn sau. Bỏ vô túi đi, mà đừng bỏ quên trong đó ba ngày nha, hư đó."], ["lina", "Rõ, thưa bếp trưởng!"],
      ["mira", "Giờ đi đi! Hazel ngồi sạp tới 6 giờ chiều. Gửi lời chào bạn ấy giùm tớ nha!"]],
    c2Market: [["lina", "Đây là Vintage Market… thơm mùi sách cũ với quế."], ["lina", "Chắc kia là sạp của Hazel!"]],
    c2Yena: [["yena", "Vào đi cháu. Coi chừng bậc cửa, sàn này còn già hơn cô."], ["yena", "Cô là Yena. Món nào ở đây cũng từng có một cuộc đời trước khi tới tay cháu."],
      ["lina", "Như vô bảo tàng mà được mặc thử hết vậy!"], ["yena", "Cô cũng nghĩ vậy. Váy nằm trong hộp thì chỉ là vải. Có người mặc vào, nó lại thành một câu chuyện."]],
    c2Daizy: [["daizy", "Tích tắc! Có đôi chân mới tới!"], ["daizy", "Cô là Daizy. Một đôi bốt tốt đi được năm mươi năm. Cô thử rồi."],
      ["lina", "Cô… thử rồi á?"], ["daizy", "(gõ gót bốt xuống sàn) Đôi này nè. Năm mươi mốt năm, vẫn đang đếm tiếp."],
      ["lina", "(Lina nhìn đôi bốt, rồi nhìn cô Daizy, không biết nên cười hay nên vỗ tay)"]],
    c2Margaret: [["margaret", "Velvet Attic với Tick Tock trong cùng một ngày? Có người vội ghê ta."], ["margaret", "Cưng là cô bé có tấm bằng đó hả? Lina phải không?"],
      ["lina", "Còn cậu là…?"], ["margaret", "Margaret. Bốn mươi cái mũ nồi, một nguyên tắc: vintage không phải đồ hoá trang, cưng ạ."],
      ["margaret", "Mua áo cũ thì ai mua chẳng được. Mặc nó như đồ của chính mình mới tốn nhiều năm."], ["margaret", "Lumi Runway. Đề: hẹn uống trà. Để xem trường dạy cưng được gì."],
      ["lina", "Tớ sẽ tới. Đội luôn mũ nồi."]],
    c2MargWin: [["margaret", "Ôi chà. Đồ cũ mà mắt nhìn mới… Tớ ngả mũ nồi chào cậu đấy."], ["margaret", "Hôm nào ghé bàn trà của tớ. Tớ chỉ cho chỗ tớ săn mũ nồi."]],
    c2MargLose: [["margaret", "Gu đẹp cũng như trà ngon, cưng ạ. Phải có thời gian để ngấm."], ["lina", "Có một chuyện cậu ấy nói đúng: mình cần thời gian để ngấm. Mai đấu lại."]],
    c2AuHall: [["hazel", "Cậu tới rồi! Ngồi đây nè, chỗ đẹp nhất, thấy hết mấy cái bảng số."],
      ["hazel", "Người cầm búa là cô Odette. Miss Finch không bao giờ chịu thua. Còn Lady Plum chỉ trả giá món nào lấp lánh."]],
    c2AuWin: [["hazel", "Cậu THẮNG hả?! Lần đầu luôn?! Tớ đi hai năm nay rồi đó!"], ["hazel", "Thêm một nạn nhân của đấu giá."],
      ["lina", "(Lina ôm món đồ, cười không khép miệng)"], ["hazel", "À Lina nè, sáng nay Madame Rose ghé sạp tớ. Bà hỏi thăm cậu đó."]],
    c2AuLose: [["hazel", "Không sao. Vui nhất là ngắm mặt Miss Finch lúc thua."], ["hazel", "Mai có món mới. Lúc nào cũng có món mới hết."],
      ["hazel", "À Lina nè, sáng nay Madame Rose ghé sạp tớ. Bà hỏi thăm cậu đó."]],
    c2RoseLate: [["rose", "Đúng giờ cũng là một phần của phong cách đó cưng."]],
    c2Paid: [["rose", "Ngày đầu vậy là được rồi, cưng. Lương của cưng đây."], ["rose", "Nói ta nghe. Cưng để dành tiền để làm gì?"],
      ["lina", "Để dành ạ? Nói thật thì… cà phê với quần áo."],
      ["rose", "Hừm. Dạo này cưng có đi ngang Maple Lane không? Căn nhà nhỏ cuối đường. Đang treo bảng FOR SALE đó."],
      ["rose", "Có một phòng nắng vào đẹp lắm. Kê bàn may thì hết ý."],
      ["rose", "12.000 xu. Nhà thiết kế cần một chỗ để làm ra đồ, cưng ạ. Không phải chỉ chỗ để ngủ."],
      ["lina", "12.000 xu… vậy là nhiều ca lắm đây."], ["lina", "Mà có phòng may của riêng mình… Chốt. Mục tiêu mới!"]],
  },
  storyMsg: {
    menu1: "LINAAA", menu2: "Thấy số follower của cậu chưa??", menu3: "Ăn mừng thôi. Quán tớ có THỰC ĐƠN MỚI, cậu phải thử đầu tiên.", menuMe: "Tớ tới liền!",
    mg1: "Margaret vừa đăng bài nhắc cậu trên Innex kìa.", mg2: "Tới công chuyện rồi.", mgMe: "Chúc tớ may mắn đi!",
    mg3: "Đề hẹn uống trà… mặc đồ mà ngồi uống trà được ấy. Đừng mặc váy dạ hội nha Lina.",
    sos1: "Lina ơi, cấp cứu!!", sos2: "Có người bán nguyên rương váy thập niên 50 ở đầu kia thị trấn. Chỉ hôm nay thôi.", sos3: "Trưa nay cậu trông sạp giùm tớ được không? Vài tiếng thôi!",
    sosA1: "Xin lỗi Hazel nhiều lắm. Hôm nay tớ đi ca đầu ở tiệm Madame Rose…", sosA2: "Ơ! Không sao, đi đi! Chúc may mắn nha!",
    sosB1: "Đi đi! Sạp để tớ lo.", sosB2: "Thua Phật mỗi cái áo cà sa.", sosBRose: "Bà ơi cháu xin lỗi, hôm nay cháu tới trễ một tiếng ạ.",
    sosC1: "Mira ơi… trưa nay cậu trông sạp Hazel giùm tớ được không? Tớ có ca đầu!", sosC2: "Ngay giờ trưa đông khách á??", sosC3: "Thôi được. Mà cậu nợ tớ. Nguyên cái bánh kem.",
  },
  thinkLine: { c2Monday: ["Thứ Hai chợ nghỉ… mai quay lại!"] },
  sayIf: { hazelTrunkA: "Miss Finch hốt mất cái rương rồi. Biết ngay mà." },
  ch2Title: "Old Things, New Eyes", ch2End: "Hết Chapter 2",
  ch2EndLine: "Đồng hồ cũ, áo khoác nhung, một đối thủ đội mũ nồi, một công việc thật… và một căn nhà để mơ tới. Port Lumi cứ rộng dần ra, giấc mơ của Lina cũng vậy.",
  c2CroissantT: "Mira bỏ thêm một cái bánh sừng bò vào túi Lina!",
  c2StallT: "Lina trông sạp. Bán được hai món cho Hazel.",
  c2CakeT: "Lina trả {n} xu tiền bánh kem cho Mira.",
  c2TrunkGift: "Hazel tặng Lina {item} trong rương váy!",
  c2TrunkCoins: "Hazel dúi cho Lina {n} xu tiền bán rương váy!",
  c2MargPost: "Cô bé mới tới, Lina, tưởng có tấm bằng là có tủ đồ. Hẹn uống trà ở Lumi Runway nhé, cưng. Đội cái mũ nồi đẹp nhất tới.",
  qSave: "Để dành mua nhà: {n} / {of}",
};

// tên việc, câu Lina nghĩ lúc nhận việc, từng bước (cùng thứ tự với song/nhiem-vu.js); talk = lời NPC ở bước "nói chuyện"
const qEn = {
  c2Menu: {
    name: "Mira's new menu",
    think: ["Level 2! Port Lumi is starting to know my name."],
    steps: ["Reply to Mira", "Meet Mira at the Lumis Café counter (7:00–15:00)", "Order something from the menu", "Eat or drink something from your bag"],   // TẠM
    talk: { 1: ["Ta-da! Same café, brand new menu.", "Here's the secret: every item does a little something. This one keeps your legs going all day.",
      ["lina", "Coffee with superpowers? Really? Let me fact-check that!"],
      "You'll need it. Hazel posted again this morning, and Vintage Market is all the way across town."] },
    done: "Legs fully charged. Next stop: Vintage Market!",
  },
  c2Hazel: {
    name: "Vintage Market",
    think: ["Hazel from Innex has a stall at Vintage Market…", "Let's go see it!"],   // TẠM
    steps: ["Go to Vintage Market", "Say hi to Hazel at her stall"],
    talk: { 1: ["Oh! You're Lina! Mira's Lina!", "I've seen all your posts. That picnic look? Iconic.",
      "I'm Hazel. Everything on this stall has a story. Ask me about anything!", ["lina", "What about this brooch?"],
      "1960s. I found it in a box of buttons. Two coins.", ["lina", "Two coins?!"], "Total jackpot.", ["lina", "(Lina bursts out laughing)"],
      "You have to meet Yena and Daizy. Velvet Attic for clothes, Tick Tock Shoes for… well, shoes.",
      "And at three, the auction starts. You've never seen anything like it. Come with me sometime!"] },
    done: "",
  },
  c2Shops: {
    name: "Old shops, new friends",
    think: ["Velvet Attic and Tick Tock Shoes… Hazel says I have to meet them!"],   // TẠM
    steps: ["Say hi at the Velvet Attic counter", "Say hi at the Tick Tock Shoes counter", "Buy one vintage piece (either shop)"],
    done: "",
  },
  c2Margaret: {
    name: "A beret on the street",   // TẠM
    think: ["My first vintage piece! It already has a story… now I get to write what happens next."],
    steps: ["Meet the girl in the beret at Vintage Market"],
    done: "",
  },
  c2Duel: {
    name: "Tea date",
    think: ["Tea date… something I'd actually drink tea in."],   // TẠM
    steps: ["Go to Lumi Runway", "Duel Margaret"],
    done: "",
  },
  c2Rematch: {
    name: "Margaret, round two",   // TẠM
    think: ["I've had time to steep. Margaret, round two."],   // TẠM
    steps: ["Beat Margaret at Lumi Runway"],
    done: "",
  },
  c2Auction: {
    name: "My first auction",
    think: ["Hazel said the auction starts at three. I can't miss my first one!"],
    steps: ["Go to the auction house (opens 14:00)", "Sit through a sale with Hazel"],
    done: "",
  },
  c2Rose: {
    name: "Madame Rose's offer",
    think: ["Madame Rose was asking about me? …Did I do something wrong?"],
    steps: ["Go see Madame Rose", "Take a shift at Lumi Boutique (Part-time app)"],
    talk: { 0: ["There you are, darling. I hear you spend your days in Vintage Market now.",
      "Good. A designer who only knows new clothes only knows half of fashion.",
      "My afternoons are getting busy. I need someone with an eye. Noon to four.",
      ["lina", "You mean… work here? At Lumi Boutique?"], "Don't make me ask twice, darling."] },
    done: "",
  },
  c2Shift: {
    name: "First shift at Lumi Boutique",
    think: ["First shift at Lumi Boutique today. Noon to four!"],   // TẠM
    steps: ["Work your first shift at Lumi Boutique"],
    done: "",
  },
};
const qVi = {
  c2Menu: {
    name: "Thực đơn mới của Mira",
    think: ["Cấp 2 rồi! Port Lumi bắt đầu biết tên mình rồi nè."],
    steps: ["Trả lời tin nhắn của Mira", "Gặp Mira ở quầy trong Lumis Café (7:00–15:00)", "Gọi một món trong thực đơn", "Ăn hoặc uống một món trong túi"],
    talk: { 1: ["Tèn ten! Vẫn quán cũ, thực đơn mới toanh.", "Bí mật nè: món nào cũng có chút \"phép\". Ly này uống vào đi cả ngày không mỏi chân.",
      ["lina", "Thiệc hông? Để check var cái nhé!"],
      "Cậu sẽ cần đó. Sáng nay Hazel lại đăng bài, mà Vintage Market ở tận đầu kia thị trấn lận."] },
    done: "Chân sạc đầy pin rồi. Thẳng tiến Vintage Market!",
  },
  c2Hazel: {
    name: "Vintage Market",
    think: ["Hazel trên Innex có sạp ở Vintage Market…", "Đi xem thử thôi!"],
    steps: ["Tới Vintage Market", "Chào Hazel ở sạp đồ cổ"],
    talk: { 1: ["Ơ! Cậu là Lina! Lina của Mira!", "Tớ xem hết bài cậu rồi. Bộ đi picnic đó hả? Để đời luôn.",
      "Tớ là Hazel. Món nào trên sạp này cũng có một câu chuyện. Cậu hỏi món nào tớ kể món đó!", ["lina", "Còn cái ghim cài áo này?"],
      "Thập niên 60. Tớ moi được trong một hộp cúc. Có hai xu.", ["lina", "Hai xu á?!"], "Bốc trúng secret.", ["lina", "(Lina phì cười)"],
      "Cậu phải gặp cô Yena với cô Daizy. Velvet Attic bán quần áo, Tick Tock Shoes bán… ừ thì giày.",
      "Ba giờ chiều là nhà đấu giá vào phiên. Cậu chưa thấy cái gì giống vậy đâu. Hôm nào đi với tớ nha!"] },
    done: "",
  },
  c2Shops: {
    name: "Tiệm cũ, bạn mới",
    think: ["Velvet Attic với Tick Tock Shoes… Hazel bảo nhất định phải ghé!"],
    steps: ["Chào chủ tiệm ở quầy Velvet Attic", "Chào chủ tiệm ở quầy Tick Tock Shoes", "Mua một món vintage (tiệm nào cũng được)"],
    done: "",
  },
  c2Margaret: {
    name: "Mũ nồi giữa phố",
    think: ["Món vintage đầu tiên! Nó có câu chuyện riêng rồi… giờ tới lượt mình viết tiếp."],
    steps: ["Gặp cô gái đội mũ nồi ở Vintage Market"],
    done: "",
  },
  c2Duel: {
    name: "Hẹn uống trà",
    think: ["Đề hẹn uống trà… mặc đồ mà ngồi uống trà được."],
    steps: ["Tới Lumi Runway", "Đấu với Margaret"],
    done: "",
  },
  c2Rematch: {
    name: "Margaret, hiệp hai",
    think: ["Ngấm đủ rồi. Margaret, hiệp hai nha."],
    steps: ["Thắng Margaret ở Lumi Runway"],
    done: "",
  },
  c2Auction: {
    name: "Phiên đấu giá đầu tiên",
    think: ["Hazel bảo 3 giờ chiều vào phiên. Phiên đầu tiên thì không được lỡ!"],
    steps: ["Tới nhà đấu giá (mở 14:00)", "Ngồi một phiên với Hazel"],
    done: "",
  },
  c2Rose: {
    name: "Lời mời của Madame Rose",
    think: ["Madame Rose hỏi thăm mình á? …Mình có làm gì sai không ta?"],
    steps: ["Tới gặp Madame Rose", "Nhận ca ở Lumi Boutique (app Làm thêm)"],
    talk: { 0: ["Cưng đây rồi. Nghe nói dạo này cưng toàn la cà ở Vintage Market.",
      "Tốt. Nhà thiết kế mà chỉ biết đồ mới thì mới biết được một nửa thời trang.",
      "Buổi chiều tiệm ta đông dần. Ta cần một người có con mắt. Từ trưa tới bốn giờ.",
      ["lina", "Ý bà là… cháu làm ở đây? Ở Lumi Boutique?"], "Đừng để ta phải hỏi lần hai, cưng."] },
    done: "",
  },
  c2Shift: {
    name: "Ca đầu ở Lumi Boutique",
    think: ["Hôm nay ca đầu ở Lumi Boutique. Từ trưa tới bốn giờ!"],
    steps: ["Làm ca đầu ở Lumi Boutique"],
    done: "",
  },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
