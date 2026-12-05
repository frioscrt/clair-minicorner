// Chương truyện (Phiên 4): Chương 1 "Đối thủ cùng mảng" (mở ở 1K follower), Chương 2 "Công ty quản lý" (mở ở 10K).
// Viết y như sự kiện trong su-kien-vi.js (cùng các trường msgs, choices, ok, bad, fx, say, later), thêm vài trường riêng:
//   kind    "chuong" · chap: số chương · step: bước thứ mấy
//   next    { ev, days: [a, b] } = trả lời xong (chọn gì cũng vậy) thì bước kế tới sau a–b ngày
//   set     (trong ok/bad) bật một cờ để bước sau đọc: "shade", "collab", "expose", "signed", "trap"...
//   do      (trong ok/bad) việc đặc biệt máy làm: "race" (bắt đầu cuộc đua 7 ngày), "sign" (ký hợp đồng sạch),
//           "sign-trap" (ký hợp đồng dính điều 7), "unsign" (huỷ hợp đồng)
//   pay     tiền gốc như deal (thưởng ký hợp đồng...) · fx.fine: 1 = trả tiền phạt huỷ hợp đồng
//   pick    bước này có nhiều bản tuỳ chuyện trước đó: "race" (thắng / thua / collab) hoặc danh sách cờ,
//           lấy bản của cờ đầu tiên đang bật, không cờ nào thì bản "base". Mỗi bản ghi msgs + choices riêng trong variants.
//   need    lựa chọn chỉ hiện khi cờ này đang bật
// Tin chương truyện không hết hạn: để đó bao lâu cũng trả lời được.
//
// Chữ trong câu: {rival} tên đối thủ · {niche} mảng chính · {me} số follower cậu tăng · {them} số follower đối thủ tăng
//   {pay} tiền (tính theo follower như deal) · {salary} lương tuần · {fine} tiền phạt huỷ hợp đồng · {name} tên cậu
// Câu có ghi "lóng" lấy từ kho tiếng lóng (repo tools/kho-tieng-long.md), chờ Clair duyệt.

export const CHAPTERS = {
  1: { at: 1000, title: "Chương 1 · Đối thủ cùng mảng", line: "Một tài khoản mới nổi đang đăng y chang kiểu của cậu.", start: "c1-mo" },
  2: { at: 10000, title: "Chương 2 · Công ty quản lý", line: "Có người muốn biến cậu thành idol chuyên nghiệp. Đọc kỹ trước khi ký.", start: "c2-moi" },
};

export const CHAPTER_UI = {
  open: "Mở Tin nhắn",
  later: "Để sau",
  race: "Gương mặt mới tuần này",
  raceLine: "Còn {d} ngày · cậu +{me} · @{rival} +{them}",
  raceLast: "Tối nay chốt kết quả",
  contract: "Hợp đồng {who}",
  salary: "Lương công ty",
  cut: "Công ty giữ {n}% tiền deal",
  fine: "Phạt huỷ hợp đồng",
  boost: "Công ty đẩy bài: lượt xem +15%",
};

// Tên đối thủ theo mảng chính của cậu (tên tự đặt).
export const RIVALS = {
  fashion: "mac.gi.cung.dep", food: "an.gi.cung.ngon", travel: "di.dau.cung.chill", study: "hoc.gi.cung.gioi",
  funny: "noi.gi.cung.hai", beauty: "son.gi.cung.xinh", pets: "nuoi.gi.cung.cute", life: "song.sao.cung.vui",
};
export const AGENCY = "saomai.ent";
export const FRIEND = "be.na.2k7";

// Hợp đồng công ty: lương mỗi 7 ngày, phần deal công ty giữ (khi dính điều 7), tiền phạt huỷ. Tính theo follower như deal.
export const CONTRACT = { salary: 3000000, cutTrap: 0.5, cutClean: 0.15, fine: 12000000, reach: 1.15, mood: -2 };

export const CHAPTER_EVENTS = [
  // ================= Chương 1: Đối thủ cùng mảng =================
  {
    id: "c1-mo", kind: "chuong", chap: 1, step: 1, from: FRIEND,
    title: "Có acc đăng y chang cậu",
    msgs: ["Ê cậu ơi", "Có acc @{rival} mới nổi tuần này", "Đăng {niche} y chang kiểu cậu, góc chụp giống, caption cũng na ná", "Mà follower tăng nhanh lắm đó"],
    next: { ev: "c1-dua", days: [1, 1] },
    choices: [
      { label: "Kệ, làm tốt phần mình", me: ["Kệ đi cậu", "Mình làm tốt phần mình là được"],
        ok: { say: ["Ừa, cậu nói vậy tớ yên tâm"], fx: { rep: 2, mood: 2 }, set: "calm" } },
      { label: "Vào xem acc đó", me: ["Để tớ vào xem thử"],
        ok: { say: ["Thấy chưa, giống ghê không"], fx: { mood: -3, xp: { caption: 2 } }, set: "calm" } },
      { label: "Đăng bài đá xéo", me: ["Để tớ đăng một bài", "Ai nhái thì tự hiểu"],
        ok: { say: ["Ủa khoan", "Anh nhắc em"], fx: { hot: 8, rep: -3 }, set: "shade" } }, // lóng
    ],
  },
  {
    id: "c1-dua", kind: "chuong", chap: 1, step: 2, from: "Innex",
    title: "Tuần lễ Gương mặt mới",
    msgs: ["Tuần lễ Gương mặt mới bắt đầu!", "Trong 7 ngày tới, tài khoản {niche} tăng nhiều follower nhất sẽ lên trang Khám phá của Innex.", "Hai tài khoản đang dẫn đầu: cậu và @{rival}.", "Theo dõi cuộc đua trong app Trend nhé."],
    next: { ev: "c1-giua", days: [3, 3] },
    choices: [
      { label: "Chiến luôn!", me: ["Chiến!"], ok: { fx: { hot: 5, mood: 3 }, do: "race" } },
      { label: "Tham gia cho vui thôi", me: ["Tham gia cho vui thôi"], ok: { fx: { mood: 5 }, do: "race" } },
    ],
  },
  {
    id: "c1-giua", kind: "chuong", chap: 1, step: 3, from: "{rival}", pick: ["shade", "base"],
    title: "Tin nhắn từ đối thủ",
    variants: {
      base: {
        msgs: ["Chào cậu, tớ là {rival}", "Nói thật tớ xem cậu từ hồi cậu mới mấy trăm follower", "Tớ học theo cậu nhiều quá, chắc giống quá nên mọi người nói", "Xin lỗi nha"],
      },
      shade: {
        msgs: ["Bài hôm trước là cậu nói tớ phải không", "Tớ thích cách cậu làm nên học theo thôi", "Có cần đá xéo vậy không"],
      },
    },
    choices: [
      { label: "Rủ quay chung một video", me: ["Hay mình quay chung một video đi", "Đằng nào người ta cũng so hai đứa"], energy: 1,
        ok: { say: ["Thật hả", "Đại đại đi, nghĩ chi nhiều", "Mai quay luôn nha"], fx: { fol: 0.03, hot: 10, mood: 5, xp: { video: 3 } }, set: "collab" } },
      { label: "Chơi đẹp, đua tiếp", me: ["Không sao đâu", "Mình đua sòng phẳng nha, ai thắng cũng vui"],
        ok: { say: ["Ok, chơi đẹp nha"], fx: { rep: 3, mood: 2 } } },
      { label: "Đăng bài bóc đạo nhái", me: ["Học theo mà giống từng cái caption thì không còn là học nữa đâu"], risk: "caption",
        ok: { say: ["...", "Tớ xoá mấy bài giống rồi", "Xin lỗi"], fx: { hot: 15, fol: 0.02, rep: 2 }, set: "expose" },
        bad: { say: ["Cậu cũng đâu phải người nghĩ ra mấy cái đó", "Người ta đang bênh tớ kìa"], fx: { hot: 10, rep: -8, mood: -8 }, set: "backfire" } },
    ],
  },
  {
    id: "c1-ket", kind: "chuong", chap: 1, step: 4, from: "Innex", pick: "race",
    title: "Kết quả Gương mặt mới",
    variants: {
      win: {
        msgs: ["Tuần lễ Gương mặt mới kết thúc!", "Cậu +{me} follower, @{rival} +{them}.", "Chúc mừng, cậu là Gương mặt mới của mảng {niche}! Tuần này cậu nằm trên trang Khám phá."],
        choices: [
          { label: "Đăng bài cảm ơn fan", me: ["Cảm ơn mọi người nhiều lắm!"], ok: { fx: { fol: 0.05, rep: 4, hot: 10, mood: 8 } } },
          { label: "Đăng bài khoe chiến thắng", me: ["Bản gốc bao giờ cũng hơn bản sao nha"], ok: { fx: { fol: 0.05, hot: 20, rep: -5, mood: 6 } } },
        ],
      },
      lose: {
        msgs: ["Tuần lễ Gương mặt mới kết thúc!", "Cậu +{me} follower, @{rival} +{them}.", "Gương mặt mới tuần này là @{rival}. Cậu vẫn được nhắc tên trong mục Đáng chú ý."],
        choices: [
          { label: "Chúc mừng đối thủ", me: ["Chúc mừng @{rival} nha, xứng đáng lắm"], ok: { fx: { fol: 0.02, rep: 5, mood: -2 } } },
          { label: "Nói đối thủ mua follower", me: ["Tăng nhanh vậy chắc gì đã thật"], risk: "talk",
            ok: { fx: { hot: 12, rep: -3 } }, bad: { fx: { hot: 8, rep: -10, mood: -6 } } },
        ],
      },
      collab: {
        msgs: ["Tuần lễ Gương mặt mới kết thúc!", "Cậu +{me} follower, @{rival} +{them}.", "Video quay chung của hai cậu là video {niche} được xem nhiều nhất tuần. Lần đầu tiên Innex chọn hai Gương mặt mới cùng lúc!"],
        choices: [
          { label: "Hẹn làm series chung", me: ["Làm thêm vài tập nữa đi @{rival}"], ok: { fx: { fol: 0.06, hot: 15, mood: 8 } } },
          { label: "Cảm ơn, ai về nhà nấy", me: ["Vui ghê, cảm ơn cậu nha", "Mình mỗi người một đường"], ok: { fx: { fol: 0.04, rep: 3, mood: 5 } } },
        ],
      },
    },
    choices: [],
  },

  // ================= Chương 2: Công ty quản lý =================
  {
    id: "c2-moi", kind: "chuong", chap: 2, step: 1, from: AGENCY, pay: 5000000,
    title: "Lời mời ký hợp đồng",
    msgs: ["Chào {name}, bên mình là Sao Mai Entertainment", "Bên mình theo dõi kênh bạn mấy tuần nay và rất thích", "Ký với bên mình: lương cứng {salary} mỗi tuần, đội ngũ lo deal, lo đẩy bài", "Bạn chỉ cần đăng bài theo lịch công ty lên", "Hợp đồng mình gửi kèm nha, ký sớm trong tuần này có thưởng nóng"],
    choices: [
      { label: "Ký luôn", me: ["Ok, mình ký"], ok: { say: ["Tuyệt vời! Chào mừng bạn về nhà Sao Mai"], fx: { pay: 1, mood: 5 }, do: "sign-trap", set: "trap" } },
      { label: "Đọc kỹ hợp đồng đã", me: ["Cho mình đọc kỹ hợp đồng đã nha"], risk: "caption",
        ok: { say: ["Dạ bạn cứ đọc thoải mái ạ"], later: { ev: "c2-dieu-7", p: 1, days: [1, 1] } },
        bad: { say: ["Dạ bạn đọc xong thì ký luôn giúp mình nha", "Mình đánh dấu là bạn đồng ý rồi ạ"], fx: { pay: 1 }, do: "sign-trap", set: "trap" } },
      { label: "Từ chối, tự do vẫn hơn", me: ["Cảm ơn bên bạn", "Mình muốn tự làm thêm một thời gian"], ok: { say: ["Dạ tiếc quá", "Khi nào đổi ý cứ nhắn bên mình"], fx: { rep: 3, mood: 5 }, set: "free" } },
    ],
  },
  {
    id: "c2-dieu-7", kind: "chuong", chap: 2, step: 2, from: FRIEND, pay: 5000000,
    title: "Điều 7 trong hợp đồng",
    msgs: ["Tớ đọc hợp đồng cậu gửi rồi nè", "Điều 7: công ty giữ 50% tiền mọi deal", "Huỷ trước một năm thì phạt {fine}", "Đọc tới đó chị đơ cái mặt chị ra luôn"], // lóng
    choices: [
      { label: "Đòi bỏ điều 7", me: ["Mình chỉ ký nếu bỏ điều 7 nha"], risk: "talk",
        ok: { say: ["Dạ... để bên mình hỏi sếp", "Ok bạn, bên mình sửa còn 15% và bỏ phạt", "Hợp đồng mới gửi bạn rồi ạ"], fx: { pay: 1, rep: 2, mood: 6 }, do: "sign", set: "clean" },
        bad: { say: ["Điều khoản này áp dụng cho tất cả nghệ sĩ ạ", "Vậy chắc bên mình chưa hợp nhau rồi"], fx: { mood: -3 }, set: "free" } },
      { label: "Kệ, ký luôn", me: ["Thôi kệ, ký đại"], ok: { say: ["Ủa thiệt hả cậu"], fx: { pay: 1 }, do: "sign-trap", set: "trap" } },
      { label: "Không ký nữa", me: ["Thôi, không ký nữa"], ok: { say: ["Chuẩn, giữ tiền của mình"], fx: { rep: 2, mood: 4 }, set: "free" } },
    ],
  },
  {
    id: "c2-ep", kind: "chuong", chap: 2, step: 3, from: AGENCY, pick: ["trap", "base"],
    title: "Kế hoạch tuần này",
    variants: {
      base: { msgs: ["Tuần này công ty muốn bạn dựng một vụ drama giả với một idol cùng công ty", "Hai bên cãi nhau vài hôm rồi làm lành, bảo đảm lên xu hướng", "Kịch bản bên mình viết sẵn rồi"] },
      trap: { msgs: ["Tuần này công ty muốn bạn dựng một vụ drama giả với một idol cùng công ty", "Hai bên cãi nhau vài hôm rồi làm lành, bảo đảm lên xu hướng", "Nhắc nhẹ: hợp đồng ghi rõ bạn đăng theo lịch công ty nha"] },
    },
    next: { ev: "c2-ket", days: [4, 5] },
    choices: [
      { label: "Làm theo kịch bản", me: ["Ok, gửi kịch bản qua"], ok: { say: ["Đúng là người chuyên nghiệp"], fx: { hot: 25, fol: 0.04, rep: -10, mood: -6 }, set: "drama" } },
      { label: "Đề nghị làm video chung thay vào", me: ["Hay quay chung một video vui thôi, khỏi drama"], risk: "talk",
        ok: { say: ["Ừm... cũng được, thử xem"], fx: { hot: 10, fol: 0.02, rep: 2 } },
        bad: { say: ["Công ty cần drama, không cần video vui"], fx: { mood: -6 } } },
      { label: "Từ chối", me: ["Mình không làm drama giả đâu"], ok: { say: ["Bên mình sẽ ghi nhận thái độ này"], fx: { rep: 4, mood: -4 }, set: "refused" } },
    ],
  },
  {
    id: "c2-ket", kind: "chuong", chap: 2, step: 4, from: AGENCY, pick: ["trap", "base"], pay: 8000000,
    title: "Về hợp đồng của bạn",
    variants: {
      base: {
        msgs: ["Hai tuần qua kênh bạn chạy tốt lắm", "Công ty muốn gia hạn thêm một năm, lương tăng gấp rưỡi", "Bạn tính sao?"],
        choices: [
          { label: "Gia hạn", me: ["Gia hạn nha"], ok: { say: ["Hợp tác lâu dài nha bạn"], fx: { pay: 1, mood: 2 } } },
          { label: "Cảm ơn, mình ra riêng", me: ["Cảm ơn công ty", "Mình muốn tự làm thương hiệu riêng"], ok: { say: ["Chúc bạn may mắn", "Cửa công ty luôn mở"], fx: { rep: 3, mood: 8 }, do: "unsign", set: "solo" } },
        ],
      },
      trap: {
        msgs: ["Thấy bạn hỏi bộ phận pháp lý về việc huỷ hợp đồng", "Nhắc bạn điều 7: huỷ trước một năm phạt {fine}", "Bạn cứ yên tâm làm tiếp với công ty nha"],
        choices: [
          { label: "Ở lại cho yên", me: ["Thôi, mình làm tiếp"], ok: { say: ["Quyết định sáng suốt"], fx: { mood: -8 } } },
          { label: "Trả phạt, ra đi", me: ["Mình trả phạt", "Từ giờ mình tự làm"], ok: { say: ["Đã nhận tiền phạt", "Chúc bạn may mắn"], fx: { fine: 1, mood: 15, rep: 2 }, do: "unsign", set: "solo" } },
          { label: "Đăng bài kể hết", me: ["Mình sẽ kể hết với fan"], risk: "caption",
            ok: { say: ["...", "Bên mình xin huỷ hợp đồng, không tính phạt", "Mong bạn gỡ bài giúp"], fx: { hot: 25, rep: 10, fol: 0.04, mood: 10 }, do: "unsign", set: "solo" },
            bad: { say: ["Bên mình đã gửi văn bản cho luật sư", "Tiền phạt vẫn tính nha bạn"], fx: { hot: 15, rep: -4, fine: 1, mood: -5 }, do: "unsign", set: "solo" } },
        ],
      },
    },
    choices: [],
  },
];
