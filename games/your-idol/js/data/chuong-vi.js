// Chương truyện: Chương 1 "Đối thủ cùng mảng" (1K follower), Chương 2 "Công ty quản lý" (10K) (Phiên 4),
// Chương 3 "Thương hiệu riêng" (100K), Chương 4 "Idol của năm" (1M) (Phiên 5).
// Viết y như sự kiện trong su-kien-vi.js (cùng các trường msgs, choices, ok, bad, fx, say, later), thêm vài trường riêng:
//   kind    "chuong" · chap: số chương · step: bước thứ mấy
//   next    { ev, days: [a, b] } = trả lời xong (chọn gì cũng vậy) thì bước kế tới sau a–b ngày
//   set     (trong ok/bad) bật một cờ để bước sau đọc: "shade", "collab", "expose", "signed", "trap"...
//   do      (trong ok/bad) việc đặc biệt máy làm: "race" (bắt đầu cuộc đua 7 ngày), "sign" (ký hợp đồng sạch),
//           "sign-trap" (ký hợp đồng dính điều 7), "unsign" (huỷ hợp đồng)
//   pay     tiền gốc như deal (thưởng ký hợp đồng...) · fx.fine: 1 = trả tiền phạt huỷ hợp đồng
//   pick    bước này có nhiều bản tuỳ chuyện trước đó: "race" (thắng / thua / collab) hoặc danh sách cờ,
//           lấy bản của cờ đầu tiên đang bật, không cờ nào thì bản "base". Mỗi bản ghi msgs + choices riêng trong variants.
//   need    lựa chọn chỉ hiện khi cờ này đang bật ("brand" = đang có thương hiệu riêng)
//   cost    lựa chọn cần có sẵn bấy nhiêu tiền (thiếu thì nút mờ); nhớ trừ tiền trong fx.money
//   Phiên 5 thêm: fx.sale (tiền bán hàng, 1 = một đợt, âm = hoàn tiền) · fx.vote (điểm bình chọn Chương 4)
//           do: "brand-cheap" / "brand-good" (mở tiệm) · "brand-up" (mở rộng) · "brand-sell" (bán thương hiệu)
//           "vote" (mở tuần bình chọn) · "rest" (nghỉ, xoá chuỗi ngày cày) · "end-stats" / "end-drama" / "end-boss" / "end-chill" (ra kết thúc)
//   pick "vote" = bản thắng / thua theo điểm bình chọn · alias { cờ: bản } = cờ này dùng chung chữ với bản kia
// Tin chương truyện không hết hạn: để đó bao lâu cũng trả lời được.
//
// Chữ trong câu: {rival} tên đối thủ · {niche} mảng chính · {me} số follower cậu tăng · {them} số follower đối thủ tăng
//   {pay} tiền (tính theo follower như deal) · {salary} lương tuần · {fine} tiền phạt huỷ hợp đồng · {name} tên cậu
//   {product} món hàng của tiệm · {defect} lỗi lô hàng giá rẻ, viết thành câu riêng (theo mảng chính, xem BRANDS)
// Câu có ghi "lóng" lấy từ kho tiếng lóng (repo tools/kho-tieng-long.md), chờ Clair duyệt.

export const CHAPTERS = {
  1: { at: 1000, title: "Chương 1 · Đối thủ cùng mảng", line: "Một tài khoản mới nổi đang đăng y chang kiểu của cậu.", start: "c1-mo" },
  2: { at: 10000, title: "Chương 2 · Công ty quản lý", line: "Có người muốn biến cậu thành idol chuyên nghiệp. Đọc kỹ trước khi ký.", start: "c2-moi" },
  3: { at: 100000, title: "Chương 3 · Thương hiệu riêng", line: "Một trăm nghìn người theo dõi. Tới lúc có món hàng mang tên cậu.", start: "c3-mo" },
  4: { at: 1000000, title: "Chương 4 · Idol của năm", line: "Một triệu follower. Đêm trao giải lớn nhất Innex đang chờ cậu.", start: "c4-mo" },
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
  brand: "Tiệm nhà {name}",
  brandLine: "{product} · xưởng {q}",
  brandQ: { cheap: "giá rẻ", good: "xịn" },
  brandPay: "Doanh thu: khoảng {money} / 7 ngày",
  brandBig: "Đã mở thêm dòng mới: doanh thu ×1,5",
  vote: "Bình chọn Idol của năm",
  voteLead: "Cậu đang dẫn đầu",
  voteBehind: "Cậu đang bám đuổi",
  voteLeft: "Còn {d} ngày · công bố ở đêm trao giải",
  voteLast: "Tối nay là đêm trao giải",
  cost: "−{money}",
  poor: "Thiếu tiền",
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

// Thương hiệu riêng (Chương 3). Món hàng theo mảng chính: {product} tên món, {defect} lỗi của lô hàng giá rẻ.
export const BRANDS = {
  fashion: { product: "áo thun in hình", defect: "Giặt một lần là phai màu, hình in bong tróc" },
  food:    { product: "hũ sốt chấm", defect: "Mới mở nắp đã có mùi lạ" },
  travel:  { product: "balo du lịch", defect: "Đeo vài hôm đã sứt quai" },
  study:   { product: "sổ planner", defect: "Giấy mỏng, viết bút gel là lem sang trang sau" },
  funny:   { product: "móc khoá meme", defect: "Móc chìa lần đầu là gãy" },
  beauty:  { product: "son kem", defect: "Son tách nước, mùi hơi hắc" },
  pets:    { product: "pate cho boss", defect: "Hộp móp, có hộp còn phồng nắp" },
  life:    { product: "nến thơm", defect: "Đốt lên mùi khét chứ không thơm" },
};
// sale: tiền một đợt bán = follower × sale × hệ số xưởng (fx.sale = 1 là một đợt). weekly: doanh thu mỗi 7 ngày
// = follower × weekly × (0,5 + uy tín/100) × hệ số xưởng × hệ số mở rộng. Vốn xưởng ghi ở cost của lựa chọn.
export const BRAND = { sale: 1500, weekly: 400, q: { cheap: 0.8, good: 1.3 }, up: 1.5, cap: 2000000 }; // cap: tính tối đa 2M follower

// Bình chọn Idol của năm (Chương 4): điểm khởi đầu = uy tín × start, cộng điểm từ các lựa chọn (fx.vote),
// cộng phần follower tăng trong tuần (tối đa growMax). Từ win điểm trở lên là thắng.
export const VOTE = { days: 7, start: 0.5, growMax: 25, grow: 250, win: 70 };
export const FAN0 = "fan.tu.ngay.dau";

export const CHAPTER_EVENTS = [
  // ================= Chương 1: Đối thủ cùng mảng =================
  {
    id: "c1-mo", kind: "chuong", chap: 1, step: 1, from: FRIEND,
    title: "Có acc đăng y chang cậu",
    msgs: ["Ê cậu ơi", "Có acc @{rival} mới nổi tuần này", "Đăng {niche} y chang kiểu cậu, góc chụp giống, caption cũng na ná", "Mà follower tăng nhanh lắm đó", "Tới công chuyện rồi"], // lóng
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
          { label: "Nói đối thủ mua follower", me: ["Tăng nhanh vậy chắc gì đã thật", "Check var đi"], risk: "talk",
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
      { label: "Kệ, ký luôn", me: ["Thôi kệ, ký đại"], ok: { say: ["Ủa thiệt hả cậu", "Gan vậy chắc làm 10 hộp pate còn được"], fx: { pay: 1 }, do: "sign-trap", set: "trap" } },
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
  // ================= Chương 3: Thương hiệu riêng =================
  {
    id: "c3-mo", kind: "chuong", chap: 3, step: 1, from: FRIEND,
    title: "Ra hàng riêng không cậu?",
    msgs: ["100K follower rồi đó cậu ơi", "Người ta nổi cỡ này là ra hàng riêng hết rồi", "Cậu làm {product} đi, đặt tên Tiệm nhà {name} nghe cũng xinh", "Tớ hỏi được hai xưởng rồi nè", "Xưởng A rẻ, làm nhanh. Xưởng B đắt gấp ba mà hàng chắc tay"],
    choices: [
      { label: "Chọn xưởng rẻ", me: ["Lấy xưởng rẻ đi", "Vốn ít lời nhiều"], cost: 40000000,
        ok: { say: ["Ok sốp, tuần sau có hàng"], fx: { money: -40000000, mood: 4 }, do: "brand-cheap", later: { ev: "c3-ban", days: [2, 2] } } },
      { label: "Chọn xưởng xịn", me: ["Lấy xưởng xịn", "Bán cho fan thì phải đàng hoàng"], cost: 120000000,
        ok: { say: ["Chuẩn, để tớ chốt với xưởng"], fx: { money: -120000000, rep: 2, mood: 4 }, do: "brand-good", later: { ev: "c3-ban", days: [2, 2] } } },
      { label: "Chưa, lo làm nội dung đã", me: ["Chưa đâu", "Tớ muốn lo nội dung trước"],
        ok: { say: ["Ừa, khi nào muốn thì nói tớ"], fx: { mood: 3 }, set: "nobrand" } },
    ],
  },
  {
    id: "c3-ban", kind: "chuong", chap: 3, step: 2, from: FRIEND,
    title: "Hàng về rồi!",
    msgs: ["Hàng về rồi nè!", "Tớ mở thử một cái, nhìn xinh lắm", "Giờ mở bán kiểu gì đây cậu"],
    next: { ev: "c3-loi", days: [3, 4] },
    choices: [
      { label: "Livestream mở bán", me: ["Tối nay tớ live mở bán luôn"], energy: 2, risk: "talk",
        ok: { say: ["Chốt đơn không kịp thở luôn cậu ơi", "Hết sạch hàng đợt đầu"], fx: { sale: 1.4, hot: 10, mood: 6, xp: { talk: 3 } } },
        bad: { say: ["Live lag giữa chừng, người ta thoát ra gần hết", "Bán được nhiêu đó thôi"], fx: { sale: 0.6, mood: -5 } } },
      { label: "Đăng bài mở bán", me: ["Đăng một bài thôi, ai thích thì mua"],
        ok: { say: ["Cũng ổn nha, đơn về đều đều"], fx: { sale: 0.9, mood: 3 } } },
      { label: "Nhờ @{rival} quảng cáo giùm", need: "collab", me: ["Để tớ nhờ @{rival}", "Hồi đó quay chung vui mà"],
        ok: { say: ["@{rival} đăng rồi nè", "Fan bên đó qua mua quá trời"], fx: { sale: 1.2, fol: 0.02, mood: 4 } } },
    ],
  },
  {
    id: "c3-loi", kind: "chuong", chap: 3, step: 3, from: FRIEND, pick: ["brandgood", "base"],
    title: "Có biến với Tiệm",
    variants: {
      base: {
        msgs: ["Cậu ơi có biến", "Mấy khách mua {product} đợt đầu đang than", "{defect}", "Có video bóc phốt hơn 200K lượt xem rồi", "Người ta đang tag cậu khắp nơi"],
        choices: [
          { label: "Nhận lỗi, hoàn tiền hết", me: ["Lỗi của tớ", "Ai mua đợt đầu tớ hoàn tiền hết"],
            ok: { say: ["Tốn thì tốn mà vậy mới đúng", "Khách đang quay qua khen cậu kìa"], fx: { sale: -0.5, rep: 6, mood: -2 }, set: "refund" } },
          { label: "Đổ cho xưởng", me: ["Xưởng làm ẩu chứ đâu phải tại tớ", "Tòa không chơi, tòa không hiểu được đâu"], risk: "caption", // lóng
            ok: { say: ["Ờ thì cũng có người tin"], fx: { rep: -2 }, set: "blame" },
            bad: { say: ["Người ta tìm ra cậu chọn xưởng rẻ nhất", "Giờ còn bị chửi gấp đôi"], fx: { rep: -12, hot: 12, mood: -8 }, set: "blamebad" } },
          { label: "Im lặng, xoá bình luận", me: ["Xoá hết bình luận đi", "Vài bữa người ta quên"],
            ok: { say: ["Ờm...", "Người ta chụp màn hình hết rồi đó cậu", "Trí thông minh giản dị"], fx: { rep: -10, hot: 15, mood: -4 }, set: "silent" } },
        ],
      },
      brandgood: {
        msgs: ["Cậu ơi có biến", "Có shop bán {product} nhái y chang Tiệm nhà {name}", "Giá rẻ một nửa, logo cũng chôm luôn", "Có khách mua nhầm, quay qua chửi cậu"],
        choices: [
          { label: "Đăng bài chỉ cách phân biệt", me: ["Để tớ đăng bài chỉ cách phân biệt hàng thật"],
            ok: { say: ["Bài đó được chia sẻ quá trời", "Khách còn rủ nhau báo cáo shop nhái"], fx: { sale: 0.3, rep: 4, fol: 0.01 } } },
          { label: "Tặng hàng thật cho khách mua nhầm", me: ["Ai lỡ mua nhầm thì nhắn tớ", "Tớ tặng một cái hàng thật"],
            ok: { say: ["Trời ơi", "Thua Phật mỗi cái áo cà sa"], fx: { sale: -0.3, rep: 8, mood: 4 }, set: "refund" } }, // lóng
          { label: "Kệ, hàng nhái ai cũng bị", me: ["Kệ đi, nổi thì bị nhái thôi"],
            ok: { say: ["Ừa, chắc vậy"], fx: { sale: -0.2, rep: -2 } } },
        ],
      },
    },
    next: { ev: "c3-ket", days: [4, 5] },
    choices: [],
  },
  {
    id: "c3-ket", kind: "chuong", chap: 3, step: 4, from: FRIEND, pick: ["silent", "blamebad", "base"], alias: { blamebad: "silent" }, pay: 20000000,
    title: "Tiệm sau tuần đầu",
    variants: {
      base: { msgs: ["Tổng kết tuần đầu của Tiệm nè", "Đơn về đều, khách cũ quay lại mua thêm", "Mà có một công ty lớn hỏi mua lại thương hiệu, trả {pay}", "Cậu tính sao?"] },
      silent: { msgs: ["Tổng kết tuần đầu của Tiệm nè", "Từ sau vụ lô hàng lỗi đơn chậm hẳn", "Nhưng vẫn có một công ty hỏi mua lại thương hiệu, trả {pay}", "Cậu tính sao?"] },
    },
    choices: [
      { label: "Mở thêm dòng mới", me: ["Làm thêm mẫu mới đi"], cost: 80000000,
        ok: { say: ["Chơi lớn luôn", "Để tớ gọi xưởng"], fx: { money: -80000000, mood: 4 }, do: "brand-up" } },
      { label: "Giữ nhỏ xinh vậy thôi", me: ["Giữ vậy thôi", "Vừa sức là vui"],
        ok: { say: ["Ừa, vậy cũng hay"], fx: { mood: 8 } } },
      { label: "Bán thương hiệu lấy tiền", me: ["Bán đi", "Tớ chỉ muốn làm nội dung thôi"],
        ok: { say: ["Chốt! Tiền về rồi đó"], fx: { pay: 1, mood: 5 }, do: "brand-sell", set: "sold" } },
    ],
  },

  // ================= Chương 4: Idol của năm =================
  {
    id: "c4-mo", kind: "chuong", chap: 4, step: 1, from: "Innex",
    title: "Cậu được đề cử!",
    msgs: ["Chúc mừng {name}!", "Cậu được đề cử Idol của năm, giải lớn nhất Innex năm nay.", "Bình chọn mở trong 7 ngày, đêm trao giải tổ chức tối ngày cuối.", "Theo dõi bình chọn trong app Trend nhé."],
    choices: [
      { label: "Kêu gọi fan bình chọn", me: ["Mọi người ơi bầu cho tớ nhaaa"], ok: { fx: { hot: 10, vote: 5 }, do: "vote" } },
      { label: "Cảm ơn, được đề cử là vui rồi", me: ["Được đề cử là vui lắm rồi", "Cảm ơn mọi người"], ok: { fx: { rep: 3, mood: 5, vote: 3 }, do: "vote" } },
    ],
  },
  {
    id: "c4-doi", kind: "chuong", chap: 4, step: 2, from: "{rival}", pick: ["collab", "expose", "shade", "backfire", "base"], alias: { backfire: "shade" },
    title: "Đối thủ cũng lọt đề cử",
    variants: {
      collab: {
        msgs: ["Ê, tớ cũng lọt đề cử nè", "Từ hồi Gương mặt mới tới giờ ghê ha", "Hay mình kêu fan bầu cho nhau đi, ai thắng cũng khao"],
        choices: [
          { label: "Bắt tay kêu gọi chung", me: ["Chốt luôn!"], ok: { say: ["Tớ đăng liền đây"], fx: { vote: 12, mood: 5 } } },
          { label: "Thôi, ai lo phần nấy", me: ["Thôi mình ai lo phần nấy nha"], ok: { say: ["Ok, chúc may mắn"], fx: { mood: -2 } } },
        ],
      },
      expose: {
        msgs: ["Chào cậu, lâu rồi ha", "Tớ cũng lọt đề cử nè", "Hồi đó cậu bóc tớ đúng, tớ đổi cách làm từ đó", "Giờ tớ có phong cách riêng rồi. Cảm ơn cậu"],
        choices: [
          { label: "Khen một câu", me: ["Ra đường tớ nể mỗi cậu"], ok: { say: ["Haha", "Bầu cho tớ một phiếu là được"], fx: { vote: 4, rep: 2, mood: 4 } } }, // lóng
          { label: "Chúc may mắn", me: ["Chúc cậu may mắn nha"], ok: { say: ["Cậu cũng vậy"], fx: { vote: 3, rep: 1 } } },
        ],
      },
      shade: {
        msgs: ["Lâu rồi không nói chuyện ha", "Tớ cũng lọt đề cử", "Mà nói trước, tớ còn giữ ảnh chụp bài cậu đá xéo tớ hồi đó", "Fan tớ mà thấy thì..."],
        choices: [
          { label: "Xin lỗi chuyện cũ", me: ["Hồi đó tớ nói hơi quá", "Xin lỗi cậu"], ok: { say: ["...", "Ừ, thôi bỏ qua"], fx: { vote: 6, rep: 4 } } },
          { label: "Doạ ngược lại", me: ["Đăng đi, tớ cũng còn giữ vài thứ đó"], risk: "talk",
            ok: { say: ["Thôi được rồi", "Coi như tớ chưa nói gì", "Mỏ hỗn có đào tạo ghê"], fx: { hot: 5 } },
            bad: { say: ["Đăng rồi đó"], fx: { vote: -12, rep: -6, hot: 12 } } },
          { label: "Kệ, muốn đăng thì đăng", me: ["Muốn đăng thì đăng", "Giữ ảnh chụp lâu vậy, đi làm công ty không tớ xin cho"], ok: { say: ["Đăng thật đó nha"], fx: { vote: -6, hot: 8 } } },
        ],
      },
      base: {
        msgs: ["Chào cậu, tớ {rival} nè", "Tớ cũng lọt đề cử", "Từ hồi Gương mặt mới tới giờ tớ vẫn xem kênh cậu", "Lần này đua sòng phẳng tiếp nha"],
        choices: [
          { label: "Đua sòng phẳng", me: ["Ok, chơi đẹp như hồi đó"], ok: { say: ["Chơi đẹp nha"], fx: { vote: 4, rep: 2 } } },
          { label: "Rủ live chung kêu gọi bầu", me: ["Hay tối nay live chung đi", "Kêu fan hai bên bầu một lượt"], energy: 1,
            ok: { say: ["Ok luôn! Tối nay nha"], fx: { vote: 10, hot: 10, fol: 0.01 } } },
        ],
      },
    },
    next: { ev: "c4-cty", days: [2, 2] },
    choices: [],
  },
  {
    id: "c4-cty", kind: "chuong", chap: 4, step: 3, from: AGENCY, pick: ["drama", "base"], pay: 15000000,
    title: "Sao Mai nhắn",
    variants: {
      drama: {
        msgs: ["Chào {name}, lâu rồi không gặp", "Nghe nói bạn đang tranh giải Idol của năm", "Bên mình vẫn giữ kịch bản vụ drama giả hồi đó", "Ký lại với công ty một năm thì kịch bản đó sẽ nằm yên trong ổ cứng"],
        choices: [
          { label: "Ký lại cho yên chuyện", me: ["Thôi được, mình ký"], ok: { say: ["Hợp tác vui vẻ nha"], fx: { mood: -10 }, do: "sign-trap" } },
          { label: "Tự kể trước với fan", me: ["Mình sẽ tự kể với fan trước"], risk: "caption",
            ok: { say: ["...", "Bạn chơi vậy là hết đường rồi đó"], fx: { vote: 10, rep: 8, hot: 15, mood: 5 } },
            bad: { say: ["Bên mình cũng đăng bản của bên mình rồi nha"], fx: { vote: -8, rep: -6, hot: 15, mood: -6 } } },
          { label: "Kệ, doạ thôi", me: ["Bên bạn không dám đâu"], p: 0.5,
            ok: { say: ["..."], fx: {} },
            bad: { say: ["Đã gửi kịch bản cho mấy trang tin"], fx: { vote: -15, rep: -12, hot: 20 } } },
        ],
      },
      base: {
        msgs: ["Chào {name}, bên mình là Sao Mai", "Bên mình có đội chuyên chạy bình chọn", "Chỉ cần {pay}, bảo đảm bạn lên top 1 trong ba ngày", "Phiếu ảo mà nhìn y như thật, không ai biết đâu"],
        choices: [
          { label: "Mua phiếu", me: ["Ok, mình chuyển khoản"], p: 0.6,
            ok: { say: ["Chạy liền nha bạn"], fx: { pay: -1, vote: 20 } },
            bad: { say: ["Innex phát hiện phiếu ảo rồi", "Bên mình không chịu trách nhiệm đâu nha"], fx: { pay: -1, vote: -10, rep: -15, hot: 20 } } },
          { label: "Từ chối", me: ["Thắng bằng phiếu ảo thì thắng làm gì", "Làm ăn kiểu này có ngày phải kính thưa hội đồng xét xử đó"], ok: { say: ["Tuỳ bạn"], fx: { vote: 2, rep: 3 } } },
          { label: "Chụp màn hình đăng lên", me: ["Để mọi người cùng xem lời mời này"], risk: "caption",
            ok: { say: ["Bạn làm gì vậy!"], fx: { vote: 8, rep: 6, hot: 12 } },
            bad: { say: ["Bên mình có nói gì đâu", "Bạn cắt ghép đó"], fx: { hot: 8, rep: -2 } } },
        ],
      },
    },
    next: { ev: "c4-khach", days: [1, 1] },
    choices: [],
  },
  {
    id: "c4-khach", kind: "chuong", chap: 4, step: 4, from: FRIEND, pick: ["refund", "silent", "blamebad", "base"], alias: { blamebad: "silent" },
    title: "Tuần bình chọn",
    variants: {
      refund: {
        msgs: ["Cậu ơi lên mạng coi nè", "Mấy khách được Tiệm nhà {name} hoàn tiền với tặng hàng hồi đó", "Rủ nhau quay video kêu gọi bầu cho cậu", "Có người nói vì vụ đó mà tin cậu tới giờ"],
        choices: [
          { label: "Đăng lại cảm ơn", me: ["Để tớ chia sẻ lại cảm ơn mọi người"], ok: { say: ["Lượt chia sẻ đang tăng vù vù"], fx: { vote: 12, rep: 4, mood: 8 } } },
          { label: "Nhắn cảm ơn từng người", me: ["Tớ nhắn cảm ơn từng người"], ok: { say: ["Cậu đúng là...", "Giành chùa với Phật luôn"], fx: { vote: 8, rep: 2, mood: 10 } } },
        ],
      },
      silent: {
        msgs: ["Cậu ơi có biến", "Có người đào lại vụ {product} lỗi hồi đó", "Bài đó lên top tìm kiếm đúng tuần bình chọn"],
        choices: [
          { label: "Xin lỗi, hoàn tiền dù muộn", me: ["Hồi đó tớ sai", "Giờ tớ hoàn tiền cho ai còn giữ hoá đơn"], ok: { say: ["Muộn còn hơn không"], fx: { sale: -0.5, rep: 5, vote: 2 } } },
          { label: "Im lặng chờ qua tuần", me: ["Kệ, qua tuần là hết"], ok: { say: ["Hừm...", "Dự án ma"], fx: { vote: -12, rep: -6 } } },
          { label: "Đổ cho anti-fan", me: ["Anti-fan dựng chuyện thôi"], risk: "talk",
            ok: { say: ["Cũng có người tin"], fx: { vote: -2 } },
            bad: { say: ["Khách cũ đăng luôn hoá đơn rồi kìa"], fx: { vote: -15, rep: -10, hot: 15 } } },
        ],
      },
      base: {
        msgs: ["Cậu ơi", "Có bạn fan từ hồi cậu mới mấy trăm follower nhắn tớ", "Bạn đó lập hẳn nhóm bầu cho cậu, giờ hơn hai chục nghìn người", "Bạn nhờ tớ hỏi cậu còn nhớ bạn không"],
        choices: [
          { label: "Nhắn cảm ơn, nhớ chứ", me: ["Nhớ chứ!", "Cảm ơn bạn nhiều lắm"], ok: { say: ["Bạn đó khóc luôn rồi kìa"], fx: { vote: 8, rep: 2, mood: 10 } } },
          { label: "Live cảm ơn nhóm bầu", me: ["Tối nay tớ live cảm ơn cả nhóm"], energy: 2,
            ok: { say: ["Nhóm bầu nổ tung luôn"], fx: { vote: 12, hot: 10, fol: 0.01, mood: 6 } } },
        ],
      },
    },
    choices: [],
  },
  {
    id: "c4-ket", kind: "chuong", chap: 4, step: 5, from: "Innex", pick: "vote",
    title: "Đêm trao giải",
    variants: {
      win: {
        msgs: ["Đêm trao giải Idol của năm!", "Người dẫn mở phong bì...", "Idol của năm là {name}!", "Mời cậu lên sân khấu phát biểu."],
        choices: [
          { label: "Cảm ơn, kể hành trình thật", me: ["Cảm ơn mọi người", "Hồi mới lập tài khoản tớ có 0 follower với một cái điện thoại", "Tớ đứng đây là nhờ mọi người"],
            ok: { fx: { rep: 5, mood: 10, fol: 0.03 }, do: "end-stats" } },
          { label: "Cà khịa đối thủ trên sân khấu", me: ["Cảm ơn ban tổ chức có mắt nhìn", "Mấy người kia năm sau cố lên nha"],
            ok: { fx: { hot: 30, rep: -20, fol: 0.05 }, do: "end-drama" } },
          { label: "Cảm ơn khách của Tiệm", need: "brand", me: ["Cảm ơn mọi người đã tin Tiệm nhà {name}", "Giải này là của tất cả khách hàng"],
            ok: { fx: { sale: 1, rep: 3 }, do: "end-boss" } },
          { label: "Tuyên bố nghỉ", me: ["Có giải này là đủ rồi", "Tớ xin nghỉ một thời gian, sống chậm lại"],
            ok: { fx: { mood: 30 }, do: "end-chill" } },
        ],
      },
      lose: {
        msgs: ["Đêm trao giải Idol của năm!", "Người dẫn mở phong bì...", "Idol của năm là @{rival}!", "Camera quay sang cậu..."],
        choices: [
          { label: "Vỗ tay chúc mừng", me: ["Chúc mừng @{rival}!", "Năm nay cậu xứng đáng lắm"],
            ok: { fx: { rep: 6, mood: 4 }, do: "end-stats" } },
          { label: "Bỏ về, đăng story than", me: ["Giải này dàn xếp hết rồi"],
            ok: { fx: { hot: 25, rep: -15 }, do: "end-drama" } },
          { label: "Cảm ơn khách của Tiệm", need: "brand", me: ["Không có giải thì vẫn có khách của Tiệm nhà {name}", "Cảm ơn mọi người"],
            ok: { fx: { sale: 1, rep: 3 }, do: "end-boss" } },
          { label: "Tuyên bố nghỉ", me: ["Tới đây là đủ rồi", "Tớ xin nghỉ một thời gian, sống chậm lại"],
            ok: { fx: { mood: 30 }, do: "end-chill" } },
        ],
      },
    },
    choices: [],
  },

  // ================= Tâm trạng chạm đáy (không thuộc chương nào) =================
  {
    id: "kt-met", kind: "chuong", chap: 0, step: 1, from: FRIEND,
    title: "Cậu ổn không?",
    msgs: ["Dạo này tớ thấy cậu đăng bài mà nhìn mệt lắm", "Story toàn ba giờ sáng", "Cậu có muốn nghỉ một chút không"],
    choices: [
      { label: "Nghỉ hẳn, sống chill", me: ["Chắc tớ nghỉ thật", "Tắt app, đi ngủ, về ăn cơm mẹ nấu"], ok: { say: ["Ừa, tớ ủng hộ cậu", "Vì sức khỏe bán rẻ đồng tiền"], do: "end-chill" } },
      { label: "Nghỉ vài ngày rồi quay lại", me: ["Tớ nghỉ vài ngày thôi"], ok: { say: ["Vậy mới đúng chứ"], fx: { mood: 35, hot: -20 }, do: "rest" } },
      { label: "Tớ ổn mà", me: ["Tớ ổn mà"], ok: { say: ["Ừa...", "Có gì nói tớ nha"], fx: { mood: 5 } } },
    ],
  },
];
