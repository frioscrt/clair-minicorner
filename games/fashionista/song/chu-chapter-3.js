// Chữ Chapter 3 "Barefoot Days" (C3.3 phần 1–3, Đoạn 1–9) + quầy nước ép của Coral. Nạp SAU chu-sap-vai.js: trộn vào các bảng chữ đã có.
// Thoại lấy nguyên văn bản Clair đã chốt 08/12 (cot-truyen/nhap-chapter-3.md).
// Câu ghi "TẠM" là Claude viết thêm cho chỗ bản nháp chưa có chữ (tên việc, câu Lina nghĩ lúc nhận việc, chữ quầy nước ép…), chờ Clair duyệt.
// "Chapter" và tên chapter không dịch. Marisol không nói lóng.
import { STRINGS } from "./chu.js";

const en = {
  scene: {
    // Đoạn 2: ngồi nghe sóng xong, Willow chỉ chỗ đào
    c3Sat: [["willow", "See? Thirty minutes, and the world didn't end."], ["lina", "…it really didn't."],
      ["willow", "Now, the fun part. See that sand sparkling over there? Something's buried there every day."],
      ["willow", "Go dig. Slowly. Treasure doesn't run away."]],
    c3Dug: [["willow", "Driftwood and Sandy Toes are just down the beach. Marisol and Kiki. You'll love them."],
      ["willow", "And when you're thirsty, go see Coral at the juice bar. Tell her I sent you."]],
    // Đoạn 3: lần đầu vào hai tiệm
    c3Marisol: [["marisol", "Come in, come in. Watch the shells by the door."],
      ["marisol", "I'm Marisol. Everything here was made slowly. The racks, the dresses, even the sign."],
      ["lina", "The sign is made of… driftwood?"],
      ["marisol", "Took the sea ten years to shape it. Took me one afternoon to paint it. The sea did the hard part."]],
    c3Kiki: [["kiki", "Welcome to Sandy Toes! Rule of the shop: you try them barefoot or not at all!"], ["lina", "Willow has the same rule."],
      ["kiki", "Who do you think taught me?"], ["kiki", "(Kiki points down at her feet: bare, and covered in sand)"]],
    c3Bought: [["lina", "I bought something without checking my savings first. Huh. That felt nice."]],
    // Đoạn 4: uống xong, Coral rủ đứng quầy buổi sáng
    c3CoralJob: [["coral", "Okay, real talk. I need someone at the bar from nine to noon."],
      ["coral", "The best waves come in the morning, and I keep missing them because of this bar."],
      ["lina", "You'd pay someone… so you can go surfing?"], ["coral", "Yep. I'd rather be happy than rich."],
      ["lina", "(Lina laughs, then stops, like that one hit a little close)"],
      ["lina", "Another shift… that's more coins for the house."], ["lina", "…but it's at the beach. That counts as resting, right?"]],
    // Đoạn 5: Sienna cạnh lửa trại
    c3Sienna: [["sienna", "Hey, beach girl! Nice bare feet. You learn fast."],
      ["sienna", "I'm Sienna. Every festival from here to the next town? I've danced at all of them."],
      ["sienna", "Willow says you're here to slow down. Cute."],
      ["sienna", "But I heard you can style. So let's see you style loud. Lumi Runway. Theme: concert."],
      ["lina", "Loud? I can do loud."]],
    c3SienWin: [["sienna", "Okay. That was top tier."], ["lina", "(Lina takes a bow to the stage; Sienna bursts out laughing)"]],
    c3SienLose: [["lina", "Louder. Tomorrow I go louder."]],
    // Đoạn 6 (phần 2): ca đầu ở quầy nước ép. Đầu ca Coral đưa tạp dề + luật quầy; tan ca Coral về, tóc còn ướt, ôm ván
    c3ShiftIn: [["lina", "(Coral hands Lina her mint apron, the one with the lemon slice)"],
      ["coral", "Rules: smile, don't rush, and if someone wants to chat, let them chat."],
      ["lina", "Don't rush? At Mira's café, the line goes out the door!"], ["coral", "This is the beach. Nobody here is late for anything."]],
    c3Paid: [["lina", "(Coral comes back, hair still wet, hugging her surfboard)"],
      ["coral", "Best waves of the week! How was the bar?"],
      ["lina", "An old man told me about his boat for forty minutes. He bought one juice."],
      ["coral", "Mr. Fisher! He loves you. He'll be back tomorrow."], ["coral", "Here's your pay. And a coconut, on the house."],
      ["lina", "Fewer coins than Madame Rose's shift… but I'm not tired at all."]],
    // ---- phần 3 (Đoạn 7–9) ----
    c3NightC: [["sienna", "One song and you ran? Bold."], ["willow", "You came. Just… out of breath."]],
    c3SienB: [["sienna", "Still scared of big stages?"]],
    c3Bread: [["coral", "Willow sent you, right? She always knows when I forget lunch."],
      ["coral", "Okay, you two. Mira's coming tomorrow. Sunset at the bar. No shifts, no phones."]],
    c3Four: [["mira", "She came! She actually came without a shift!"], ["willow", "Shoes?"],
      ["lina", "(Lina holds up the shoes she's been carrying) Off."], ["coral", "Proud of you."]],
    c3Dusk: [["lina", "Madame Rose said a designer needs a place to make things."], ["lina", "Maybe a designer also needs a place to stop."]],
  },
  storyMsg: {
    tiredMe0: "good night mira", tired1: "Lina.", tired2: "It's 9 AM.", tired3: "You just told me good night.", tired4: "Your system's glitching.",
    tiredMe: "…oh no.", tired5: "That's it. No café shift for you today. I'm banning you.",
    tired6: "Boho Beach just opened for you, right? Go. Take your shoes off. Talk to Willow.",
    tired7: "Willow is the only person in Port Lumi who has never been in a hurry.",
    gw1: "Lina! Tonight's the night.", gw2: "Once a season, the waves glow blue. Tiny sea creatures. Like the ocean turned on its lights.",
    gw3: "8 PM by the bonfire. I've got something for you too.",
    gs1: "Pop-up show on Main Street tonight! 8 PM!", gs2: "I want you on stage with me. Styled by you, worn by you.",
    gs3: "Half of Port Lumi will be there. Your Innex is going to explode.",
    glowA1: "Willow, I'm so sorry… Sienna asked me to go on stage tonight.", glowA2: "Oh! Go, go! The sea will glow again next season.",
    glowB1: "Sienna, I can't tonight. I promised Willow.", glowB2: "Seriously? The whole town will be there.", glowB3: "Fine. Your loss, beach girl.",
    glowC1: "I'll be there! A little late, but I'll be there!",
    fav1: "Little favor? Coral's been out on the water since six. Can you bring her a croissant from Mira's?", fav2: "She never remembers to eat.",
  },
  glowNightT: { c3A: "Lina stands on stage. Lights, music, cheers.", c3B: "The waves glow blue under their feet. Nobody says a word, and nobody needs to.",
    c3C: "Lina does one song on stage, then runs all the way to the sea. The waves glow a little longer, then fade." },
  glowFans: { c3A: "+300 followers from the show! Willow sounded a little sad, though.", c3B: "Closer to Willow. Sienna posted a jab on Innex: −100 followers.",   // TẠM
    c3C: "+100 followers. Both of them are a little miffed." },                                                                                    // TẠM
  lateWakeT: "Last night's double run caught up with her: Lina overslept by two hours.",   // TẠM
  c3SienPost: "Some people are scared of big stages.",
  posterT: ["A poster on the lifeguard chair: SIENNA, festival queen of Boho Beach. Every bonfire, every stage.", "Someone drew a tiny crown on Sienna's poster."],   // TẠM
  c3WreathT: "Willow tucked the wildflower wreath into Lina's bag.",   // TẠM
  giveQ: "Give this to {name}?", giveYes: "Give", giveNo: "Just chat", giveT: "{name} feels closer to Lina (+{n} ♥)",   // TẠM
  giveHow: "Tap the person you want to give it to.", bagGive: "Give",   // TẠM
  giveLina: "This is for you. You made my week a little better.",   // TẠM
  // người nhận vòng hoa nói một câu riêng (Mira theo bản chốt, còn lại TẠM)
  wreathThanks: { mira: "For me?! I'm putting it on the espresso machine.", rose: "A wreath? How lovely, dear. It's going in the window, next to the roses.",
    kai: "For me? …Hold still. I need a photo of this.", hazel: "Wildflowers! They'll dry beautifully. I'm keeping it forever.",
    coral: "Aww! It's going on the bar. The customers will love it.", wren: "Sea lavender… I could dye a whole bolt in this color. Thank you.", _: "Thank you! It's lovely." },
  duskT: "Nobody posts anything. Nobody checks the time. The sun sets slowly, like it doesn't want to leave yet.",
  saturdays: "Sat",
  ch3Title: "Barefoot Days", ch3End: "End of Chapter 3",
  ch3EndLine: "Bare feet, blue waves, a juice bar at sunset, and friends who made her sit down. Lina is still saving for the house… just a little slower now.",
  sitT: "Lina sits and listens to the waves. Her head hasn't felt this light in a long time.",
  // quầy nước ép (TẠM)
  foodN: { coconut: "Coconut Drink", melon: "Watermelon Juice", wreath: "Wildflower Wreath" },
  juiceMenuT: "Coral's Juice Bar", juiceMenuP: "Fresh every morning. Coral bags them to go. Keeps for 3 days.",   // TẠM
  cafeGroup: { juice: "Squeezed today" },                                                                     // TẠM
  juiceClosed: "Coral's juice bar is open {s}–{e}. Mornings she's out surfing!",                             // TẠM
  juiceT: ["A surfboard, a fruit basket, a sign that says CLOSED. Coral's out on the waves.", "Shells on a string, clinking in the wind."],   // TẠM
  places: { juice: "at the juice bar", bar: "at the juice bar seats" },
  msgHi: { coral: "Hi hi! Coral from the juice bar. Here's my number! Text me if the waves are good. Or if you're thirsty." },   // TẠM
  // ca ở quầy nước ép (phần 2, TẠM)
  shopName: { juice: "Coral's Juice Bar" },
  hireText: { juice: "Coral's Juice Bar needs someone at the bar, 9 to noon, while I surf! Slow mornings, sea breeze, free coconuts. Text Coral ♥" },
  c3CoconutT: "Coral tucked a coconut into Lina's bag!",
};
const vi = {
  scene: {
    c3Sat: [["willow", "Thấy chưa? Ba mươi phút, thế giới vẫn chưa tận thế."], ["lina", "…ừ, chưa thật."],
      ["willow", "Giờ tới phần vui nè. Thấy chỗ cát lấp lánh đằng kia không? Ngày nào cũng có thứ gì đó vùi ở đó."],
      ["willow", "Ra đào đi. Từ từ thôi. Kho báu không chạy mất đâu."]],
    c3Dug: [["willow", "Driftwood với Sandy Toes ở ngay dưới bãi. Cô Marisol với Kiki. Cậu sẽ mê cho coi."],
      ["willow", "Khát thì qua quầy nước ép tìm Coral. Nói là tớ giới thiệu."]],
    c3Marisol: [["marisol", "Vào đi cháu. Coi chừng vỏ sò ở cửa."],
      ["marisol", "Cô là Marisol. Mọi thứ ở đây đều làm chậm rãi. Giá treo, váy áo, cả tấm biển ngoài kia nữa."],
      ["lina", "Tấm biển làm bằng… gỗ trôi dạt hả cô?"],
      ["marisol", "Biển mất mười năm để mài nó. Cô mất một buổi chiều để sơn. Phần khó là biển làm."]],
    c3Kiki: [["kiki", "Chào mừng tới Sandy Toes! Luật của tiệm: thử dép thì chân trần, không thì thôi!"], ["lina", "Willow cũng có luật y vậy."],
      ["kiki", "Cậu nghĩ ai dạy tớ chứ?"], ["kiki", "(Kiki chỉ xuống chân mình: trần, dính đầy cát)"]],
    c3Bought: [["lina", "Mình mua đồ mà không mở sổ để dành ra xem trước. Ủa. Cũng dễ chịu ghê."]],
    c3CoralJob: [["coral", "Nói thật nè. Tớ đang cần người đứng quầy từ 9 giờ tới trưa."],
      ["coral", "Sóng đẹp nhất là buổi sáng, mà vì cái quầy này mà tớ lỡ hoài."],
      ["lina", "Cậu trả tiền thuê người… để cậu đi lướt sóng?"], ["coral", "Ừ. Vì sức khỏe bán rẻ đồng tiền."],
      ["lina", "(Lina bật cười, rồi khựng lại, như vừa nghe câu đó hơi trúng mình)"],
      ["lina", "Thêm một ca… vậy là thêm tiền mua nhà."], ["lina", "…mà ca ở biển. Vậy cũng tính là nghỉ ngơi ha?"]],
    c3Sienna: [["sienna", "Ê, cô gái bãi biển! Chân trần đẹp đó. Học nhanh ghê."],
      ["sienna", "Tớ là Sienna. Lễ hội nào từ đây tới thị trấn bên cạnh? Tớ quẩy hết rồi."],
      ["sienna", "Willow bảo cậu ra đây để sống chậm lại. Dễ thương ghê."],
      ["sienna", "Mà nghe nói cậu phối đồ giỏi. Vậy phối cho thật \"ồn\" tớ coi. Lumi Runway. Đề: concert."],
      ["lina", "\"Ồn\" hả? Tớ làm được."]],
    c3SienWin: [["sienna", "Đỉnh nóc, kịch trần."], ["lina", "(Lina làm động tác cúi chào sân khấu; Sienna phá ra cười)"]],
    c3SienLose: [["lina", "\"Ồn\" hơn nữa. Mai mình chơi lớn hơn."]],
    c3ShiftIn: [["lina", "(Coral đưa Lina chiếc tạp dề bạc hà in lát chanh)"],
      ["coral", "Luật nè: cười lên, đừng vội, ai muốn tám chuyện thì cho người ta tám."],
      ["lina", "Đừng vội á? Ở quán Mira khách xếp hàng ra tới cửa luôn!"], ["coral", "Đây là biển mà. Ở đây chẳng ai trễ cái gì hết."]],
    c3Paid: [["lina", "(Coral về, tóc còn ướt, ôm tấm ván)"],
      ["coral", "Sóng đẹp nhất tuần luôn! Quầy sao rồi?"],
      ["lina", "Có ông cụ kể chuyện chiếc thuyền của ổng bốn mươi phút. Ổng mua đúng một ly."],
      ["coral", "Ông Fisher đó! Ông mê cậu rồi. Mai ông quay lại cho coi."], ["coral", "Lương cậu nè. Thêm trái dừa, quầy mời."],
      ["lina", "Ít tiền hơn ca ở tiệm Madame Rose… mà mình không thấy mệt chút nào."]],
    c3NightC: [["sienna", "Một bài rồi chạy mất tiêu? Gan ghê."], ["willow", "Cậu tới rồi. Mà… thở không ra hơi."]],
    c3SienB: [["sienna", "Vẫn còn sợ sân khấu lớn hả?"]],
    c3Bread: [["coral", "Willow nhờ cậu phải không? Lúc nào tớ quên ăn trưa là bạn ấy biết."],
      ["coral", "Thôi, hai người nè. Mai Mira ra đây. Ngồi quầy ngắm hoàng hôn. Không ca, không điện thoại."]],
    c3Four: [["mira", "Tới rồi! Tới mà không có ca nào thật kìa!"], ["willow", "Giày đâu?"],
      ["lina", "(Lina giơ đôi giày đang xách trên tay) Cởi rồi."], ["coral", "Tự hào về cậu ghê."]],
    c3Dusk: [["lina", "Madame Rose nói nhà thiết kế cần một chỗ để làm ra đồ."], ["lina", "Chắc nhà thiết kế cũng cần một chỗ để dừng lại."]],
  },
  storyMsg: {
    tiredMe0: "chúc mira ngủ ngon", tired1: "Lina.", tired2: "Bây giờ là 9 giờ sáng.", tired3: "Cậu vừa chúc tớ ngủ ngon.", tired4: "Hệ điều hành lỗi rồi.",
    tiredMe: "…thôi chết.", tired5: "Vậy là đủ rồi. Hôm nay khỏi ca ở quán. Tớ cấm cửa cậu.",
    tired6: "Boho Beach vừa mở cho cậu rồi phải không? Đi đi. Cởi giày ra. Nói chuyện với Willow.",
    tired7: "Willow là người duy nhất ở Port Lumi chưa từng vội cái gì.",
    gw1: "Lina! Tối nay đó.", gw2: "Mỗi mùa có đúng một đêm sóng phát sáng màu xanh. Mấy sinh vật biển tí hon. Như biển tự bật đèn vậy.",
    gw3: "8 giờ tối ở lửa trại nha. Tớ cũng có cái này cho cậu.",
    gs1: "Tối nay tớ diễn ngoài phố chính! 8 giờ!", gs2: "Tớ muốn cậu lên sân khấu với tớ. Đồ cậu phối, cậu mặc.",
    gs3: "Nửa Port Lumi sẽ có mặt. Innex của cậu nổ tung cho coi.",
    glowA1: "Willow ơi, tớ xin lỗi… Sienna rủ tớ lên sân khấu tối nay.", glowA2: "Ồ! Đi đi! Mùa sau biển lại sáng mà.",
    glowB1: "Sienna ơi, tối nay tớ không đi được. Tớ hứa với Willow rồi.", glowB2: "Thiệt hả? Cả thị trấn sẽ có mặt đó.", glowB3: "Thôi được. Cậu tự bỏ lỡ nha, cô gái bãi biển.",
    glowC1: "Tớ tới! Hơi trễ chút, mà tớ sẽ tới!",
    fav1: "Nhờ cậu chút nha? Coral ở ngoài biển từ 6 giờ sáng rồi. Cậu mua giùm bạn ấy cái croissant ở quán Mira được không?", fav2: "Bạn ấy chẳng bao giờ nhớ ăn.",
  },
  glowNightT: { c3A: "Lina đứng trên sân khấu. Đèn, nhạc, tiếng hò reo.", c3B: "Sóng phát sáng xanh dưới chân hai người. Không ai nói gì, mà chẳng cần nói.",
    c3C: "Lina lên sân khấu một bài, rồi chạy một mạch ra biển. Sóng còn sáng được một lúc thì tắt." },
  glowFans: { c3A: "+300 follower nhờ đêm diễn! Mà nghe giọng Willow hơi buồn.", c3B: "Willow thân với Lina hơn. Sienna đăng bài nói xéo: −100 follower.",
    c3C: "+100 follower. Cả hai người đều hơi phật ý." },
  lateWakeT: "Tối qua chạy cả hai chỗ, sáng nay Lina ngủ quên mất 2 tiếng.",
  c3SienPost: "Có người sợ sân khấu lớn.",
  posterT: ["Áp phích dán trên ghế cứu hộ: SIENNA, nữ hoàng lễ hội của Boho Beach. Lửa trại nào, sân khấu nào cũng có mặt.", "Ai đó vẽ thêm cái vương miện tí xíu lên áp phích của Sienna."],
  c3WreathT: "Willow bỏ vòng hoa dại vào túi Lina.",
  giveQ: "Tặng món này cho {name} nha?", giveYes: "Tặng", giveNo: "Nói chuyện thôi", giveT: "{name} thân với Lina hơn (+{n} ♥)",
  giveHow: "Chạm vào người cậu muốn tặng.", bagGive: "Tặng",
  giveLina: "Tặng cậu nè. Tuần này nhờ cậu mà dễ chịu hơn chút.",
  wreathThanks: { mira: "Cho tớ hả?! Tớ treo lên máy pha cà phê luôn.", rose: "Vòng hoa à? Dễ thương quá cháu. Ta treo ở cửa sổ, cạnh mấy chậu hồng.",
    kai: "Cho tớ á? …Đứng yên đó. Phải chụp cái này mới được.", hazel: "Hoa dại! Phơi khô lên đẹp lắm. Tớ giữ luôn.",
    coral: "Ui! Treo lên quầy liền. Khách mê cho coi.", wren: "Oải hương biển… Màu này nhuộm được nguyên một cây vải. Cảm ơn cậu.", _: "Cảm ơn cậu! Đẹp ghê." },
  duskT: "Không ai đăng bài. Không ai xem giờ. Mặt trời lặn chậm như chưa muốn về.",
  saturdays: "T7",
  ch3Title: "Barefoot Days", ch3End: "Hết Chapter 3",
  ch3EndLine: "Chân trần, sóng xanh, quầy nước ép lúc hoàng hôn, và mấy người bạn bắt Lina ngồi xuống. Lina vẫn để dành mua nhà… chỉ là chậm lại một chút.",
  sitT: "Lina ngồi nghe sóng. Lâu lắm rồi mới thấy đầu nhẹ như vậy.",
  foodN: { coconut: "Nước dừa", melon: "Nước ép dưa hấu", wreath: "Vòng hoa dại" },
  juiceMenuT: "Coral's Juice Bar", juiceMenuP: "Sáng nào cũng ép tươi. Coral gói mang về, để được 3 ngày.",
  cafeGroup: { juice: "Ép hôm nay" },
  juiceClosed: "Quầy nước ép của Coral mở từ {s} tới {e}. Buổi sáng Coral đi lướt sóng!",
  juiceT: ["Một tấm ván lướt sóng, một giỏ trái cây, tấm bảng ghi CLOSED. Coral ra biển rồi.", "Dây vỏ sò kêu leng keng trong gió."],
  places: { juice: "ở quầy nước ép", bar: "ngồi quầy nước ép" },
  msgHi: { coral: "Chào chào! Coral ở quầy nước ép nè. Số tớ đây! Sóng đẹp thì nhắn tớ nha. Hoặc khát nước cũng được." },
  shopName: { juice: "Coral's Juice Bar" },
  hireText: { juice: "Quầy nước ép Coral cần người đứng quầy từ 9 giờ tới trưa để tớ đi lướt sóng! Sáng chậm rãi, gió biển, dừa miễn phí. Nhắn Coral nha ♥" },
  c3CoconutT: "Coral bỏ thêm một trái dừa vào túi Lina!",
};
// tin nhắn việc làm thêm của Coral (TẠM): trộn vào từng loại tin của jobMsg (không đè tin của chủ tiệm khác)
const jobEn = {
  ask: "Coral! Can I take the morning bar tomorrow, {t}?", off: "Coral, something came up. Can I skip tomorrow's bar shift?",
  ok: "YES! Tomorrow {t}. The waves thank you. Apron's on the hook ♥", offOk: "No worries! The sea's not going anywhere.",
  remind: "Morning! Bar shift today, {t}. Smile, don't rush ♥", paid: "Best waves ever, thanks to you! {n} coins sent.",
  noshow: "Lina? The bar stayed closed all morning… I'm keeping {n} coins, okay?",
};
const jobVi = {
  ask: "Coral ơi! Mai cho tớ đứng quầy buổi sáng, {t} nha?", off: "Coral ơi, tớ có việc đột xuất. Mai cho tớ nghỉ ca quầy nha?",
  ok: "Được luôn! Mai {t} nha. Sóng cảm ơn cậu. Tạp dề treo sẵn trên móc ♥", offOk: "Không sao! Biển có chạy đi đâu đâu.",
  remind: "Chào buổi sáng! Hôm nay cậu đứng quầy, {t}. Cười lên, đừng vội nha ♥", paid: "Sóng đỉnh luôn, nhờ cậu đó! Tớ gửi {n} xu rồi nha.",
  noshow: "Lina ơi? Quầy đóng nguyên buổi sáng luôn… Tớ giữ {n} xu nha.",
};

// Đoạn 8: lời Willow lúc đưa vòng hoa (nhánh A thêm câu đầu, nhánh B đổi câu đầu)
const WR_EN = ["This is what I had for you. Beach daisies and sea lavender. I made it while I waited.", ["lina", "For me?"], "Nope. For someone else.",
  "Give it to someone who made your week a little better. That's the whole rule.",
  "Gifts aren't about price. A juice, a croissant, a flower. It's the \"I thought of you\" that counts.",
  ["lina", "Then… can I give one back to you someday?"], "You'd better."];
const WR_VI = ["Đây là cái tớ định đưa cậu. Cúc biển với oải hương biển. Tớ kết trong lúc ngồi chờ.", ["lina", "Cho tớ hả?"], "Không. Cho người khác.",
  "Tặng cho ai làm tuần này của cậu dễ chịu hơn một chút. Luật chỉ có vậy.",
  "Quà đâu phải ở giá tiền. Một ly nước ép, một cái croissant, một bông hoa. Cái quý là \"tớ có nghĩ tới cậu\".",
  ["lina", "Vậy… hôm nào tớ tặng lại cậu được không?"], "Phải tặng chứ sao."];

// tên việc, câu Lina nghĩ lúc nhận việc, từng bước, lời NPC ở bước "nói chuyện"
const qEn = {
  dTalk_coral: { name: "Visit Coral", think: ["Something cold at Coral's juice bar sounds perfect."], steps: ["Chat with Coral"], done: "Coral talked waves the whole time. I loved it." },   // TẠM
  c3Tired: {
    name: "Running on empty",   // TẠM
    think: ["Level 3… I should be happy. Why do my eyes feel like sandpaper?",
      "Café shift, boutique shift, post, sleep, repeat. I can't even remember the last time I sat down."],
    steps: ["Read Mira's messages (9:00)", "Go to Boho Beach"],
    done: "",
  },
  c3Willow: {
    name: "Shoes off",   // TẠM
    think: ["The sea is so loud here… in a good way.", "Mira said the girl with the dreamcatchers. That must be her hut!"],
    steps: ["Talk to Willow (hut 10:00–17:00)", "Sit with Willow and listen to the sea", "Dig up a chest on the beach", "Go back and tell Willow"],
    talk: { 0: ["Hey hey! New face on the beach? I'm Willow.", "Wait. You're Lina. Mira texted me. Twice. In capital letters.",
      "She said, and I quote, \"PLEASE MAKE HER SIT DOWN\".", ["lina", "I'm fine! I just… have a lot to do."],
      "Mm-hm. Beach rule number one: shoes off.", "Rule number two: sit. The sea talks if you let it."] },
    done: "",
  },
  c3Shops: {
    name: "Down the beach",   // TẠM
    think: ["Driftwood and Sandy Toes… Willow says I'll love them."],   // TẠM
    steps: ["Say hi at the Driftwood counter", "Say hi at the Sandy Toes counter", "Buy something boho (either shop)"],
    done: "",
  },
  c3Coral: {
    name: "Coral's juice bar",   // TẠM
    think: ["Willow said Coral, at the juice bar. I could really use something cold."],
    steps: ["Find Coral at the juice bar (9:00–18:00)", "Order something at the juice bar", "Text Coral to take tomorrow's morning shift (9:00–12:00)"],
    talk: { 0: ["Hi hi! You must be Lina. Willow told me you'd come. She also said you look tired.", "She's right. You look like you need two.",
      "I'm Coral. Mango, coconut, watermelon. I surf in the morning and squeeze fruit the rest of the day.",
      "Every juice here does a little something, like Mira's coffee. Pick one!"] },
    done: "",
  },
  c3Shift: {
    name: "Morning at the bar",   // TẠM
    think: ["Tomorrow, nine to noon, Coral's juice bar. A shift… at the beach."],   // TẠM
    steps: ["Work the morning shift at the juice bar (9:00–12:00)"],
    done: "",
  },
  c3Sienna: {
    name: "The festival queen",   // TẠM
    think: ["There's a poster on the lifeguard chair… and someone's playing guitar by the bonfire."],   // TẠM
    steps: ["Go to the bonfire on Boho Beach"],
    done: "",
  },
  c3Duel: {
    name: "Style it loud",   // TẠM
    think: ["Concert theme. Okay, Sienna… let's get loud."],   // TẠM
    steps: ["Go to Lumi Runway", "Duel Sienna"],
    done: "",
  },
  // ---- phần 3 ----
  c3Glow: {
    name: "Two invitations",   // TẠM
    think: ["8 PM… both of them."],
    steps: ["Reply to Willow or Sienna", "Tonight, 8 PM"],   // TẠM
    done: "",
  },
  c3Wreath: {
    name: "Wildflower wreath",   // TẠM
    think: ["Willow said she had something for me…"],   // TẠM
    steps: ["Visit Willow (hut 10:00–17:00)", "Give the wreath to someone who made your week better"],
    talk: { 0: WR_EN },
    talk_c3A: { 0: ["It was so blue last night. I took a photo, but it's not the same.", ...WR_EN] },
    talk_c3B: { 0: ["This is what I had for you. Beach daisies and sea lavender. I made it while we watched the waves.", ...WR_EN.slice(1)] },
    done: "",
  },
  c3Bread: {
    name: "A croissant for Coral",   // TẠM
    think: ["A croissant from Mira's, for Coral. Easy."],   // TẠM
    steps: ["Buy a croissant at Mira's café", "Bring it to Coral at the juice bar"],
    done: "",
  },
  c3Sunset: {
    name: "Sunset at the bar",   // TẠM
    think: ["No shifts today. Not because I can't. Because I don't want to."],
    steps: ["Go to the juice bar in the afternoon (from 16:00)", "Sit until sunset"],
    done: "",
  },
  c3Rematch: {
    name: "Sienna, encore",   // TẠM
    think: ["Encore time. Louder than yesterday."],   // TẠM
    steps: ["Beat Sienna at Lumi Runway"],
    done: "",
  },
};
const qVi = {
  dTalk_coral: { name: "Ghé Coral", think: ["Ra quầy Coral uống gì mát mát thôi."], steps: ["Nói chuyện với Coral"], done: "Coral kể chuyện sóng suốt buổi. Mê ghê." },
  c3Tired: {
    name: "Cạn pin",
    think: ["Cấp 3 rồi… đáng lẽ phải vui chứ. Sao mắt mình rát như giấy nhám vậy nè?",
      "Ca quán, ca tiệm, đăng bài, ngủ, lặp lại. Mình còn không nhớ lần cuối được ngồi yên là khi nào."],
    steps: ["Đọc tin nhắn của Mira (9:00)", "Tới Boho Beach"],
    done: "",
  },
  c3Willow: {
    name: "Cởi giày ra",
    think: ["Biển ở đây ồn ghê… mà ồn dễ chịu.", "Mira bảo tìm cô gái làm dreamcatcher. Chắc chòi kia rồi!"],
    steps: ["Nói chuyện với Willow (chòi mở 10:00–17:00)", "Ngồi nghe sóng với Willow", "Đào một rương trên bãi", "Quay lại kể Willow nghe"],
    talk: { 0: ["Ê ê! Mặt mới trên bãi hả? Tớ là Willow.", "Khoan. Cậu là Lina. Mira nhắn tớ rồi. Hai lần. Viết hoa hết.",
      "Nguyên văn là \"LÀM ƠN BẮT NÓ NGỒI XUỐNG\".", ["lina", "Tớ ổn mà! Chỉ là… tớ nhiều việc quá."],
      "Ừ hử. Luật số một của bãi biển: cởi giày ra.", "Luật số hai: ngồi xuống. Biển sẽ nói chuyện nếu cậu chịu nghe."] },
    done: "",
  },
  c3Shops: {
    name: "Dưới bãi",
    think: ["Driftwood với Sandy Toes… Willow bảo mình sẽ mê."],
    steps: ["Chào chủ tiệm ở quầy Driftwood", "Chào chủ tiệm ở quầy Sandy Toes", "Mua một món boho (tiệm nào cũng được)"],
    done: "",
  },
  c3Coral: {
    name: "Quầy nước ép của Coral",
    think: ["Willow bảo tìm Coral ở quầy nước ép. Đang thèm cái gì mát mát ghê."],
    steps: ["Tìm Coral ở quầy nước ép (9:00–18:00)", "Gọi một món ở quầy nước ép", "Nhắn Coral nhận ca sáng mai (9:00–12:00)"],
    talk: { 0: ["Chào chào! Chắc cậu là Lina. Willow báo cậu sẽ tới. Bạn ấy còn nói nhìn cậu mệt lắm.", "Bạn ấy nói đúng. Nhìn cậu chắc phải uống hai ly.",
      "Tớ là Coral. Xoài, dừa, dưa hấu. Sáng tớ lướt sóng, cả ngày còn lại thì ép trái cây.",
      "Ly nào ở đây cũng có chút \"phép\", giống cà phê của Mira đó. Chọn đi!"] },
    done: "",
  },
  c3Shift: {
    name: "Buổi sáng ở quầy",
    think: ["Mai, 9 giờ tới trưa, quầy nước ép Coral. Đi ca… mà ở biển."],
    steps: ["Làm ca sáng ở quầy nước ép (9:00–12:00)"],
    done: "",
  },
  c3Sienna: {
    name: "Nữ hoàng lễ hội",
    think: ["Có tấm áp phích dán trên ghế cứu hộ… với ai đó đang gảy guitar cạnh lửa trại."],
    steps: ["Tới lửa trại trên Boho Beach"],
    done: "",
  },
  c3Duel: {
    name: "Phối cho thật \"ồn\"",
    think: ["Đề concert. Được thôi Sienna… chơi lớn luôn."],
    steps: ["Tới Lumi Runway", "Đấu với Sienna"],
    done: "",
  },
  c3Glow: {
    name: "Hai lời mời",
    think: ["8 giờ… cả hai luôn."],
    steps: ["Trả lời Willow hoặc Sienna", "Tối nay, 8 giờ"],
    done: "",
  },
  c3Wreath: {
    name: "Vòng hoa dại",
    think: ["Willow bảo có cái này cho mình…"],
    steps: ["Ghé Willow (chòi mở 10:00–17:00)", "Tặng vòng hoa cho ai làm tuần này dễ chịu hơn"],
    talk: { 0: WR_VI },
    talk_c3A: { 0: ["Đêm qua xanh lắm. Tớ có chụp, mà ảnh không giống thật.", ...WR_VI] },
    talk_c3B: { 0: ["Đây là cái tớ định đưa cậu. Cúc biển với oải hương biển. Tớ kết trong lúc hai đứa ngồi ngắm sóng.", ...WR_VI.slice(1)] },
    done: "",
  },
  c3Bread: {
    name: "Croissant cho Coral",
    think: ["Một cái croissant ở quán Mira cho Coral. Dễ ợt."],
    steps: ["Mua một croissant ở quán Mira", "Mang ra quầy nước ép cho Coral"],
    done: "",
  },
  c3Sunset: {
    name: "Hoàng hôn ở quầy",
    think: ["Hôm nay không đi ca. Không phải vì không được. Vì mình không muốn."],
    steps: ["Ra quầy nước ép lúc chiều (từ 16:00)", "Ngồi tới hoàng hôn"],
    done: "",
  },
  c3Rematch: {
    name: "Sienna, bài nữa nha",
    think: ["Tới giờ hát lại. \"Ồn\" hơn hôm qua."],
    steps: ["Thắng Sienna ở Lumi Runway"],
    done: "",
  },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
for (const [L, add] of [["en", jobEn], ["vi", jobVi]]) {
  const J = STRINGS[L].jobMsg;
  for (const [k, v] of Object.entries(add)) J[k] = { ...J[k], coral: v };
}
