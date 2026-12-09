// Chữ 5.4 NPC nhờ mua giùm (song/nho-mua.js). Nạp sau chu.js. Câu nào cũng là câu TẠM Claude viết (08/12), chờ Clair duyệt.
// {item} tên món · {to} người nhận · {bar} chỗ mua · {from} người nhờ · {n} điểm/xu/follower
import { STRINGS } from "./chu.js";

const en = {
  favBar: { cafe: "Mira's café", juice: "Coral's juice bar" },
  // fAsk: nhờ mua cho chính mình (self) / mua rồi mang cho bạn (other)
  favAsk: {
    self: {
      mira: "Lina!! I'm stuck behind the counter all day and I'm craving {item} from {bar}. Grab me one? I'll pay you back 🙏",
      rose: "Darling, would you be so kind as to bring me a {item} from {bar}? I simply cannot leave the boutique today.",
      kai: "Yo Lina, editing photos all day, brain's dead. One {item} from {bar}? You're a lifesaver.",
      hazel: "Lina! I found a box of old buttons and can't stop sorting. Bring me a {item} from {bar}? Pretty please?",
      willow: "Hey Lina~ the sea's calm, I'm calm, but I'd love a {item} from {bar}. Only if you're passing by ♡",
      audrey: "Lina, back-to-back meetings. A {item} from {bar} would save my afternoon. I'll reimburse, obviously.",
      roxy: "LINA. Rehearsal till late. {item} from {bar}, I'm begging. You're the best!!",
      coral: "Lina! Waves are perfect, I'm not leaving the water. Bring me a {item} from {bar}? I'll pay you back, promise 🏄",
      _: "Could you grab me a {item} from {bar}? I'll pay you back!",
    },
    other: {
      mira: "Lina, can you do me a favour? {to} has had a long week. Grab a {item} from {bar} and bring it to them for me? I'll pay you back ♥",
      kai: "Lina, quick one: {to} loves {item}. Pick one up at {bar} and give it to them? From both of us, haha.",
      hazel: "Lina! {to} has been dyeing fabric since dawn. Bring them a {item} from {bar}? I'll pay, I'm just stuck at my stall.",
      coral: "Lina! {to} forgot to eat again, I just know it. Grab a {item} from {bar} and bring it over? I'll pay you back!",
      willow: "Lina~ {to} worked so hard today. Could you bring them a {item} from {bar}? It'd make their day ♡",
      _: "Could you bring {to} a {item} from {bar} for me? I'll pay you back!",
    },
  },
  favOk: "On it! 🛍", favThx: { _: "Yay, thank you!! ♥", rose: "You are a treasure, darling.", audrey: "Appreciated. Truly." },
  favDone: { _: "{to} just texted me, they loved it! Thanks Lina ♥" },
  favMiss: { _: "No worries about the {item}, I managed! 😅", rose: "Never mind the {item}, darling. Another time.", audrey: "Don't worry about the {item}. Next time." },
  // trong game
  favQ: "Give the {item} to {to}?", favQFrom: "{from} asked you to bring it.", favYes: "Give", favNo: "Just chat",
  favThanks: { self: "{to}: \"You remembered! Thank you, Lina!\"", other: "{to}: \"For me? From {from}? Aww!\"" },
  favGot: "+{p} friendship · +{c} coins back · +{f} followers",
  favLine: "Favour", favApp: "{from} asked: buy a {item} at {bar}", favAppTo: "{from} asked: buy a {item} at {bar} for {to}",
  favDue: { today: "until tonight", tmrw: "until tomorrow" }, favHave: "Got it! Bring it to {to}.",
  favStepBuy: "Buy a {item} at {bar}", favStepGive: "Bring the {item} to {to}",
  favRemind: { _: "Did you get the {item} yet?", mira: "Lina, where's my {item}? I'm craving it so bad 🥺", rose: "Did you buy the thing I asked for, dear?",
    kai: "Hey, how's my {item} coming? My brain's still frozen.", hazel: "Lina! Any luck with the {item}? I'm still sorting buttons.",
    willow: "My {item}~ I'm still waiting ♡", audrey: "Did you get the {item} for me? Still in meetings.", coral: "Lina! The {item}? I'm running on empty 🏄", roxy: "LINA. MY {item}. 😭" },
  favRemindTo: { _: "Don't forget to bring the {item} to {to}!", rose: "Don't forget to bring the {item} to {to}, dear.", audrey: "Remember to give the {item} to {to} for me." },
};
const vi = {
  favBar: { cafe: "quán Mira", juice: "quầy nước ép của Coral" },
  favAsk: {
    self: {
      mira: "Lina ơi, tớ kẹt sau quầy cả ngày, thèm {item} ở {bar} quá. Mua giùm tớ một phần nha, tớ gửi lại tiền 🙏",
      rose: "Cháu à, cháu mua giùm cô một {item} ở {bar} được không? Hôm nay cô không rời tiệm được.",
      kai: "Ê Lina, tớ chỉnh ảnh cả ngày, não đơ rồi. Mua giùm tớ một {item} ở {bar} nha, cứu tớ với.",
      hazel: "Lina ơi! Tớ mới thấy nguyên hộp cúc áo cũ, ngồi lựa không dứt ra được. Mua giùm tớ {item} ở {bar} nha?",
      willow: "Lina ơi~ biển êm, tớ cũng êm, mà tớ thèm {item} ở {bar}. Cậu đi ngang thì mua giùm tớ nha ♡",
      audrey: "Lina, chị họp liền mấy cuộc. Một {item} ở {bar} là cứu được buổi chiều của chị. Chị gửi lại tiền.",
      coral: "Lina ơi! Sóng đang đẹp, tớ không lên bờ nổi. Mua giùm tớ {item} ở {bar} nha, tớ gửi lại tiền, hứa luôn 🏄",
      roxy: "LINA ƠI. Tập tới khuya luôn. {item} ở {bar}, năn nỉ đó. Cậu là nhất!!",
      _: "Cậu mua giùm tớ một {item} ở {bar} nha? Tớ gửi lại tiền!",
    },
    other: {
      mira: "Lina ơi, nhờ cậu xíu. Tuần này {to} mệt lắm. Cậu mua một {item} ở {bar} mang cho {to} giùm tớ nha, tớ gửi lại tiền ♥",
      kai: "Lina, nhờ tí: {to} mê {item} lắm. Cậu ghé {bar} mua một phần đưa {to} giùm nha. Quà của hai đứa mình, haha.",
      hazel: "Lina ơi! {to} ngồi nhuộm vải từ sáng tới giờ. Mua giùm tớ {item} ở {bar} mang qua cho {to} nha, tớ kẹt ở sạp.",
      coral: "Lina ơi! Tớ cá là {to} lại quên ăn rồi. Cậu mua {item} ở {bar} mang qua cho {to} giùm tớ nha, tớ gửi lại tiền!",
      willow: "Lina ơi~ hôm nay {to} làm vất vả lắm. Cậu mua {item} ở {bar} mang cho {to} giùm tớ nha, chắc {to} vui lắm ♡",
      _: "Cậu mua {item} ở {bar} mang cho {to} giùm tớ nha? Tớ gửi lại tiền!",
    },
  },
  favOk: "Ok để tớ! 🛍", favThx: { _: "Yayy, cảm ơn cậu nha!! ♥", rose: "Cháu ngoan quá.", audrey: "Cảm ơn em. Thật đó." },
  favDone: { _: "{to} mới nhắn tớ, vui lắm luôn! Cảm ơn Lina nha ♥" },
  favMiss: { _: "Vụ {item} thôi không sao nha, tớ lo được rồi 😅", rose: "Thôi {item} không sao đâu cháu. Để dịp khác.", audrey: "Vụ {item} không sao đâu em. Lần sau nha." },
  favQ: "Đưa {item} cho {to} nha?", favQFrom: "{from} nhờ cậu mang tới.", favYes: "Đưa", favNo: "Nói chuyện thôi",
  favThanks: { self: "{to}: \"Cậu nhớ thật hả! Cảm ơn Lina nha!\"", other: "{to}: \"Cho tớ hả? {from} gửi hả? Thương ghê!\"" },
  favGot: "+{p} điểm thân · nhận lại {c} xu · +{f} follower",
  favLine: "Nhờ vả", favApp: "{from} nhờ: mua {item} ở {bar}", favAppTo: "{from} nhờ: mua {item} ở {bar} mang cho {to}",
  favDue: { today: "hạn tới tối nay", tmrw: "hạn tới mai" }, favHave: "Có rồi! Mang cho {to} thôi.",
  favStepBuy: "Mua {item} ở {bar}", favStepGive: "Đưa {item} cho {to}",
  favRemind: { _: "Cậu mua giùm tớ {item} chưa?", mira: "Lina, {item} tớ nhờ đâu rồi? Tớ thèm lắm luôn đó 🥺", rose: "Cháu đã mua giúp ta món đồ ta dặn chưa?",
    kai: "Ê, {item} của tớ sao rồi? Não tớ vẫn đơ nè.", hazel: "Lina ơi, {item} tớ nhờ sao rồi? Tớ vẫn chưa lựa xong đống cúc.",
    willow: "{item} của tớ đâu rồi~ Tớ vẫn chờ nè ♡", audrey: "Em mua giùm chị {item} chưa? Chị vẫn đang họp.", coral: "Lina! {item} tớ nhờ sao rồi? Tớ sắp đuối rồi nè 🏄", roxy: "LINA, {item} CỦA TỚ ĐÂU 😭" },
  favRemindTo: { _: "Nhớ mang {item} cho {to} giùm tớ nha!", rose: "Cháu nhớ mang {item} cho {to} giùm ta nhé.", audrey: "Nhớ đưa {item} cho {to} giùm chị nha em." },
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
