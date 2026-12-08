// Chữ L.2 chuyện đời thường (song/doi-thuong.js). Nạp sau chu-chuyen.js. MỌI CÂU LÀ CÂU TẠM Claude viết 08/12, chờ Clair duyệt.
// lifeMsg[mã]: tin nhắn của thẻ (mã ở LIFE_MSGS) · lifeLine[mã]: câu thoại / nút lựa chọn của thẻ talk, street
// lifeFade[thẻ][k]: chữ trên màn mờ khi đồng hồ nhảy · sayIf: câu nhắc lại lựa chọn hôm sau (gộp vào sayIf của chu-chuyen)
import { STRINGS } from "./chu.js";
import "./chu-chuyen.js";   // sayIf có sẵn ở đây

const en = {
  lifeMsg: {
    // 1. Công việc: người mẫu thay gấp (Fubuki)
    spo1: "Lina, emergency. Spority's model for this morning's running shoot just cancelled.",
    spo2: "They need someone in an hour. 150 coins, it's yours if you want it. 🏃‍♀️",
    spoA: "I'm in! Send me the address.", spoA1: "Lifesaver. Wear nothing, they'll dress you. Go go go!",
    spoB: "Sorry, I can't make it today.", spoB1: "Okay… I'll ask someone else. Spority won't forget a no, just so you know.",
    spoC: "I can't, but Kai shoots sporty stuff. Ask him?", spoC1: "Hm. A photographer isn't a model, but fine, I'll call him.",
    // 2. Công việc: nhãn hàng chê bài đăng (Fubuki chuyển lời Linea)
    lin1: "Lina… Linea saw your last post. They say the look \"doesn't fit the brand image\".",
    lin2: "They'd like you to take it down. Their words, not mine.",
    linA: "Okay, I'll delete it.", linA1: "Thank you. They'll remember that. Your followers might notice, though.",
    linB: "No. That post is me.", linB1: "Respect. Linea won't love it. I'll try to smooth it over.",
    linC: "What if I reshoot it in a look that fits both of us?", linC1: "They said yes! You'll have to pay the reshoot yourself, though. Sorry 😅",
    // 3. Quan hệ: hai lời mời một tối (Mira + Kai)
    inv1k: "Night shoot at the harbor tonight. The lights are crazy good right now.", inv2k: "Come model for me? 8pm.",
    inv1m: "LINA. Movie night at my place tonight?? I made popcorn already 🍿", inv2m: "8pm! Don't be late!!",
    invA: "Mira, I'm coming! Save me the big blanket.", invA1: "YAY. Kai's gonna sulk, but whatever 😛",
    invB: "Kai, I'm in. See you at the harbor.", invB1: "Nice. Bring the jacket with the shiny buttons.",
    invC: "Why not both? Movie first, harbor after!", invC1: "…both? Okay. I guess. Kai's coming too then?",
  },
  lifeLine: {
    // 4. Tiền bạc: món hiếm ở sạp Hazel
    haz1: "Lina! Look what came in this morning. A coat from an old Port Lumi tailor, one of a kind.",
    haz2: "Someone's coming back for it tonight. If you want it, it's {price} coins, today only.",
    hazA: "I'll take it! ({price} coins)", hazA1: "It was waiting for you, I swear. Wear it well!",
    hazB: "Could you do {deal} coins?", hazBwin: "…Fine. For you. Don't tell Wren.", hazBlose: "{deal}? It's hand-stitched, Lina. I'll keep it, thanks.",
    hazC: "It's beautiful, but I'll pass.", hazC1: "Your loss! Someone will snap it up by tonight.",
    // 5. Thị trấn: chú cún lạc
    pup1: "A small dog with a blue collar runs up and won't stop following me.",
    pup2: "No owner in sight. What do I do?",
    pupA: "Walk around and find the owner", pupA1: "Two hours later, at the beach…", pupA2: "BISCUIT! Lina, you found him?! Here, a mango juice, on me!",
    pupB: "Leave him at Mira's café for now", pupB1: "Lina, I'm slammed!! …Fine, he can sit behind the counter.",
    pupC: "Post on Innex and print a few flyers", pupC1: "Comments pour in. Someone says print flyers too. 40 coins at the print shop…",
  },
  lifeFade: { spority: { A: "A whole morning of running shots…" }, twoInvites: { A: "Movie night at Mira's…", B: "Night lights at the harbor…", C: "A movie, then the harbor…" }, lostPup: { A: "Looking for the owner…" } },
  lifeTitle: { work: "Work", friends: "Friends", money: "Money", town: "Town", innex: "Innex" },
  lifeSkipT: "Lina never replied to {name}.",
  lifeNeed: "Not enough coins",
  lifeGot: { coins: "{n} coins", fans: "{n} followers", pts: "{name} {n} friendship", item: "Got {item}!", wait: "+{n} min" },
};
const vi = {
  lifeMsg: {
    spo1: "Lina, cấp cứu nè. Người mẫu buổi chụp đồ chạy bộ sáng nay của Spority vừa huỷ.",
    spo2: "Họ cần người trong một tiếng nữa. 150 xu, cậu muốn thì nhận liền. 🏃‍♀️",
    spoA: "Tớ nhận! Gửi tớ địa chỉ đi.", spoA1: "Cứu tinh! Khỏi mang đồ, họ lo hết. Đi đi đi!",
    spoB: "Xin lỗi, hôm nay tớ không đi được.", spoB1: "Ừm… để tớ hỏi người khác. Mà Spority nhớ dai lắm đó nha.",
    spoC: "Tớ không đi được, nhưng Kai chụp đồ thể thao giỏi lắm. Hỏi Kai thử?", spoC1: "Hừm. Thợ chụp đâu phải người mẫu, nhưng thôi, để tớ gọi.",
    lin1: "Lina… Linea xem bài mới nhất của cậu rồi. Họ bảo bộ đồ \"không hợp hình ảnh nhãn\".",
    lin2: "Họ muốn cậu gỡ bài xuống. Lời của họ nha, không phải tớ.",
    linA: "Ừ, để tớ xoá.", linA1: "Cảm ơn cậu. Họ sẽ nhớ chuyện này. Mà chắc follower của cậu cũng để ý đó.",
    linB: "Không. Bài đó là tớ mà.", linB1: "Nể. Linea không vui đâu. Để tớ nói đỡ cho.",
    linC: "Hay tớ chụp lại một bộ hợp cả hai bên?", linC1: "Họ chịu rồi! Mà tiền chụp lại cậu tự lo nha. Xin lỗi 😅",
    inv1k: "Tối nay tớ chụp đêm ở bến cảng. Đèn dạo này đẹp điên luôn.", inv2k: "Qua làm mẫu cho tớ không? 8 giờ.",
    inv1m: "LINA. Tối nay qua nhà tớ xem phim không?? Tớ nổ bắp rồi đó 🍿", inv2m: "8 giờ nha! Đừng trễ!!",
    invA: "Mira, tớ qua! Chừa tớ cái chăn to.", invA1: "YEAH. Kai dỗi cho coi, kệ đi 😛",
    invB: "Kai, tớ đi. Gặp ở bến cảng nha.", invB1: "Ổn. Mặc cái áo khoác nút bóng á.",
    invC: "Sao không đi cả hai? Xem phim trước, ra bến cảng sau!", invC1: "…cả hai hả? Ừ. Chắc vậy. Vậy Kai đi chung luôn hả?",
  },
  lifeLine: {
    haz1: "Lina! Coi nè, sáng nay mới về. Áo khoác của một thợ may Port Lumi ngày xưa, có một cái thôi.",
    haz2: "Tối nay có người quay lại lấy. Cậu muốn thì {price} xu, chỉ hôm nay.",
    hazA: "Tớ lấy! ({price} xu)", hazA1: "Nó chờ cậu đó, thề luôn. Mặc cho đẹp nha!",
    hazB: "Bớt còn {deal} xu được không?", hazBwin: "…Thôi được. Vì cậu đó. Đừng kể Wren nha.", hazBlose: "{deal} hả? Khâu tay đó Lina. Thôi tớ giữ lại.",
    hazC: "Đẹp thật, mà thôi tớ không lấy.", hazC1: "Tiếc cho cậu! Tối nay có người hốt liền.",
    pup1: "Một chú cún đeo vòng cổ xanh chạy tới, cứ lẽo đẽo theo mình.",
    pup2: "Không thấy chủ đâu hết. Giờ sao đây?",
    pupA: "Dắt đi tìm chủ", pupA1: "Hai tiếng sau, ở bãi biển…", pupA2: "BÁNH QUY! Lina, cậu tìm được nó hả?! Nè, ly nước ép xoài, tớ mời!",
    pupB: "Gửi tạm ở quán Mira", pupB1: "Lina, tớ đang đông khách mà!! …Thôi được, cho nó ngồi sau quầy.",
    pupC: "Đăng Innex rồi in vài tờ rơi", pupC1: "Bình luận ào ào. Có người bảo in tờ rơi nữa. Tiệm in lấy 40 xu…",
  },
  lifeFade: { spority: { A: "Cả buổi sáng chạy tới chạy lui cho máy ảnh…" }, twoInvites: { A: "Đêm xem phim ở nhà Mira…", B: "Đèn đêm ở bến cảng…", C: "Xem phim xong rồi ra bến cảng…" }, lostPup: { A: "Đi tìm chủ chú cún…" } },
  lifeTitle: { work: "Công việc", friends: "Bạn bè", money: "Tiền bạc", town: "Thị trấn", innex: "Innex" },
  lifeSkipT: "Lina chưa trả lời {name}.",
  lifeNeed: "Không đủ xu",
  lifeGot: { coins: "{n} xu", fans: "{n} follower", pts: "{name} {n} điểm thân", item: "Nhận {item}!", wait: "+{n} phút" },
};
const sayEn = {
  dtSpoB: "Spority found another model, by the way. She's great. Just saying.",
  dtSpoSkip: "You left me on read last time. Spority did not love that.",
  dtSpoC: "Hey, Spority put my photos on their wall. Thanks for the push, Lina.",
  dtInvC: "Movie plus harbor was… a lot. Next time, just me, okay?",
  dtInvSkip: "Mira and I both waited for your text, you know.",
  dtCoatC: "Look what I found at Hazel's! One of a kind, she said.",
  dtPupB: "Biscuit chewed my apron. Coral says sorry. You owe me, Lina.",
  dtPupA: "Biscuit still looks for you every time we walk past the café, haha.",
};
const sayVi = {
  dtSpoB: "À mà Spority tìm được người mẫu khác rồi. Giỏi lắm. Nói vậy thôi.",
  dtSpoSkip: "Bữa đó cậu seen tớ luôn. Spority không vui lắm đâu.",
  dtSpoC: "Ê, Spority treo ảnh tớ chụp lên tường tiệm luôn. Cảm ơn cậu đẩy tớ đi nha Lina.",
  dtInvC: "Vừa xem phim vừa ra bến cảng… mệt ghê. Lần sau chỉ hai đứa thôi nha?",
  dtInvSkip: "Tớ với Mira ngồi chờ tin cậu hoài đó.",
  dtCoatC: "Coi nè, mới lụm ở sạp Hazel! Có một cái thôi, chị ấy nói vậy.",
  dtPupB: "Bánh Quy cắn rách tạp dề tớ rồi. Coral xin lỗi rồi đó. Cậu nợ tớ nha Lina.",
  dtPupA: "Bánh Quy đi ngang quán là ngó tìm cậu hoài, haha.",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
Object.assign(STRINGS.en.sayIf, sayEn);
Object.assign(STRINGS.vi.sayIf, sayVi);
