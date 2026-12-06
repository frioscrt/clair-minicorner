// Sự kiện trong Tin nhắn (Phiên 3): sự kiện lẻ, deal nhãn hàng, và sự kiện nối tiếp.
// File này chỉ có chữ và số. Muốn sửa câu chữ hay thêm sự kiện thì sửa ở đây, không cần đụng code.
//
// Mỗi sự kiện:
//   id      tên riêng, không trùng
//   kind    "le" (sự kiện lẻ) · "deal" (nhãn hàng mời) · "tiep" (chỉ tới khi một lựa chọn trước đó gọi)
//   from    tên người nhắn; một danh sách thì bốc ngẫu nhiên một tên
//   minF    số follower tối thiểu để sự kiện này xuất hiện (maxF: tối đa)
//   w       độ hay gặp (mặc định 1)
//   cond    điều kiện thêm: didLive (đã từng live) · lowMood (tâm trạng dưới 35) · bigPost (đã có bài Nổ to) · rep55 (uy tín từ 55)
//   once    true = cả ván chỉ gặp một lần
//   pay     tiền deal gốc (đ) ở mốc 1K follower; follower càng đông nhãn hàng trả càng nhiều. {pay} trong câu = số tiền này
//   msgs    các tin người kia nhắn, mỗi dòng một bong bóng
//   choices 2–3 cách trả lời:
//     label   chữ trên nút
//     me      câu cậu nhắn đi (không ghi thì dùng label)
//     energy  tốn mấy năng lượng (không đủ thì nút mờ)
//     risk    "talk" / "caption" / "photo" / "video": thành hay hỏng tuỳ kỹ năng đó · p: tỉ lệ thành cố định (0–1)
//     ok      kết quả (khi thành) · bad: kết quả khi hỏng
//       say   người kia nhắn lại · fx: thay đổi chỉ số · later: gọi sự kiện nối tiếp
//   ignore  để quá hạn không trả lời thì sao (không ghi = không sao cả)
//
// fx: money (đ) · pay (bao nhiêu lần tiền deal, âm là trả lại) · rep (uy tín) · mood (tâm trạng) · hot (độ hot)
//     fol (phần follower: 0.03 = +3%; tài khoản còn nhỏ thì ít nhất 0.03 × 1000 = 30 người) · xp { photo: 4 } (điểm luyện kỹ năng)
// later: { ev: "id", p: 0.3, days: [2, 4] } = 30% sự kiện "id" tới sau 2–4 ngày.
//
// Câu có ghi "lóng" ở cuối dòng lấy từ kho tiếng lóng (repo tools/kho-tieng-long.md), chờ Clair duyệt.

export const EVENT_UI = {
  need: "Cần trả lời",
  expires: "Trả lời trước khi đi ngủ tối mai nha.",
  expired: "Đã quá hạn, không trả lời kịp.",
  ok: "Thành công",
  fail: "Không như ý",
  energy: "−{n} năng lượng",
  skill: "{skill} {lv}",
  fx: { money: " đ", rep: "Uy tín", mood: "Tâm trạng", hot: "Độ hot", fol: "follower", energy: "năng lượng", vote: "điểm bình chọn" },
  sleepWarn: "Còn {n} tin nhắn chờ cậu trả lời. Tin nào để quá đêm mai là hết hạn.",
};

export const EVENTS = [
  // ---------- Sự kiện lẻ ----------
  {
    id: "anti-chui", kind: "le", from: ["anh.hung.ban.phim", "khong.thich.ai"], minF: 0, w: 1.2,
    title: "Ảnh gì mà xấu hoắc",
    msgs: ["Ảnh gì mà xấu hoắc", "Đăng làm gì cho chật mạng vậy"],
    choices: [
      { label: "Lờ đi", ok: { fx: { mood: -3 } } },
      { label: "Đáp lại cho hài", me: ["Cảm ơn đã ghé xem ảnh xấu của tớ", "Lần sau ghé xem ảnh xấu hơn nha"], risk: "caption",
        ok: { say: ["...", "Ờ thì cũng có duyên", "Bái bai con nai"], fx: { hot: 6, fol: 0.01, rep: 2 } }, // lóng
        bad: { say: ["Ai hỏi", "Chụp màn hình đăng nhóm rồi nha"], fx: { mood: -5, rep: -2, hot: 4 } } },
      { label: "Chặn luôn", ok: { fx: { mood: 2 } } },
    ],
  },
  {
    id: "an-cap-anh", kind: "le", from: ["be.na.2k7", "tui.la.ngoc", "kem.dau.tay"], minF: 200,
    title: "Shop này lấy ảnh cậu kìa",
    msgs: ["Ơ cậu ơi", "Có shop quần áo lấy ảnh cậu làm ảnh bán hàng nè", "Còn che mặt cậu bằng cái logo to đùng"],
    choices: [
      { label: "Đăng bài bóc shop", me: ["Cảm ơn cậu nha, để tớ đăng bài"], ok: { say: ["Bài cậu lên xu hướng rồi kìa", "Shop xoá ảnh rồi"], fx: { hot: 10, fol: 0.015, rep: 1 } },
        later: { ev: "shop-moi-mau", p: 0.4, days: [3, 5] } },
      { label: "Nhắn riêng đòi gỡ", me: ["Để tớ nhắn shop gỡ ảnh"], ok: { say: ["Shop xin lỗi rồi gỡ liền đó", "Cậu xử lý văn minh ghê"], fx: { rep: 2, mood: 2 } } },
      { label: "Kệ, ảnh thôi mà", ok: { say: ["Ờ ha, tuỳ cậu"], fx: { mood: -4 } } },
    ],
  },
  {
    id: "kol-collab", kind: "le", from: ["linh.mac.gi", "trum.ca.khia", "khoa.di.phuot"], minF: 300,
    title: "Mai quay chung không?",
    msgs: ["Ê mai quay chung một video không", "Kênh tớ với kênh cậu cùng có lời", "Đại đại đi, nghĩ chi nhiều"], // lóng
    choices: [
      { label: "Nhận, quay chung", me: ["Ok chốt, mai gặp"], energy: 1, p: 0.8,
        ok: { say: ["Video lên rồi nha", "Fan hai bên qua lại follow quá trời"], fx: { fol: 0.03, hot: 8, mood: 3 }, later: { ev: "fan-ghep-doi", p: 0.4, days: [2, 4] } },
        bad: { say: ["Ê xin lỗi nha, tớ kẹt lịch đột xuất", "Cho tớ bùng kèo bữa nay nha"], fx: { mood: -6 } } }, // lóng
      { label: "Rủ live chung thay vì quay", me: ["Live chung đi, đỡ phải dựng video"], risk: "talk",
        ok: { say: ["Ý hay đó", "Live xong ai cũng khen hai đứa hợp nhau"], fx: { fol: 0.02, hot: 6, money: 300000 } },
        bad: { say: ["Live ngượng ghê", "Hai đứa im re mười giây luôn"], fx: { mood: -4, hot: 2 } } },
      { label: "Để lần sau", ok: { say: ["Ok, hẹn lần sau"] } },
    ],
  },
  {
    id: "fan-nho", kind: "le", from: ["chua.hoc.bai", "tram.cam.nhe", "nhim.xu.xi"], minF: 100,
    title: "Tớ buồn ghê",
    msgs: ["Cậu ơi tớ xin lỗi nhắn đột ngột", "Hôm nay tớ bị bạn cùng lớp chê ảnh", "Tớ buồn ghê, không muốn đăng gì nữa"],
    choices: [
      { label: "Nhắn dài động viên", me: ["Hồi đầu ảnh tớ còn tệ hơn nhiều", "Cứ đăng thứ cậu thích, người hợp sẽ tự tới"],
        ok: { say: ["Cảm ơn cậu nhiều lắm", "Tớ khoe tin nhắn này với cả nhóm rồi", "Thua Phật mỗi cái áo cà sa"], fx: { rep: 3, mood: 3, fol: 0.005, hot: 3 } }, later: { ev: "fan-nho-tiep", p: 0.5, days: [5, 8] } }, // lóng
      { label: "Gửi sticker ôm", ok: { say: ["Hihi cảm ơn cậu"], fx: { rep: 1 } } },
      { label: "Xem rồi để đó", ok: { fx: { rep: -1 } } },
    ],
    ignore: { fx: { rep: -1 } },
  },
  {
    id: "anh-cu", kind: "le", from: ["ban.than.nhat"], minF: 400,
    title: "Ảnh hồi lớp 6 của cậu kìa",
    msgs: ["Ê", "Ai đào được ảnh hồi lớp 6 của cậu đăng lên nhóm kìa", "Tóc mái bằng, răng niềng, áo đồng phục rộng thùng thình", "Đang lan quá trời"],
    choices: [
      { label: "Tự đăng lại, tự giễu", me: ["Thấy ảnh xong chị đơ cái mặt chị ra luôn", "Thôi đăng luôn cho rồi"], risk: "caption", // lóng
        ok: { say: ["Ai cũng khen cậu chịu chơi", "Bài đó còn nhiều tim hơn bài thường"], fx: { hot: 12, fol: 0.02, mood: 3 } },
        bad: { say: ["Caption hơi quê", "Có đứa còn chế ảnh thêm nữa"], fx: { mood: -5, hot: 6 } } },
      { label: "Nhờ người đăng gỡ", me: ["Cậu nhắn người ta gỡ giùm tớ với"], ok: { say: ["Gỡ rồi đó", "Mà chắc nhiều đứa lưu rồi"], fx: { mood: -2 } } },
      { label: "Im lặng chờ nguội", ok: { say: ["Ờ, vài bữa là quên thôi"], fx: { hot: 4, mood: -2 } } },
    ],
  },
  {
    id: "tin-don", kind: "le", from: ["ban.than.nhat"], minF: 2000, once: true,
    title: "Người ta đồn cậu hẹn hò",
    msgs: ["Cậu đọc bình luận chưa", "Người ta đồn cậu đang hẹn hò với @bach.ma.cuoi.troi", "Chỉ vì hai đứa đăng ảnh cùng một quán cà phê"],
    choices: [
      { label: "Đính chính thẳng", me: ["Tớ đăng đính chính luôn"], ok: { say: ["Ok rõ ràng rồi", "Mà hơi tiếc, đang vui"], fx: { rep: 2, hot: -5 } } },
      { label: "Úp mở cho vui", me: ["Đăng một tấm hai ly cà phê thôi"], ok: { say: ["Trời ơi bình luận nổ tung", "Cậu chơi lớn ghê"], fx: { hot: 15, fol: 0.015, rep: -3 } },
        later: { ev: "tin-don-tiep", p: 0.5, days: [2, 3] } },
      { label: "Không nói gì", ok: { say: ["Ờ, im lặng cũng là một cách"], fx: { hot: 5 } } },
    ],
  },
  {
    id: "tin-don-tiep", kind: "tiep", from: ["bach.ma.cuoi.troi"],
    title: "Ủa sao đồn kỳ vậy",
    msgs: ["Chào cậu", "Fan tớ đang hỏi dồn chuyện hai đứa mình", "Tớ có người yêu rồi, người yêu tớ hơi buồn"],
    choices: [
      { label: "Xin lỗi, đăng đính chính", me: ["Xin lỗi cậu, tớ đính chính liền"], ok: { say: ["Cảm ơn cậu nha"], fx: { rep: 3, hot: -6 } } },
      { label: "Đùa tiếp cho nổ", me: ["Thôi cứ để fan đoán cho vui"], ok: { say: ["Cậu làm vậy kỳ lắm đó"], fx: { hot: 10, rep: -6, mood: -3 } } },
    ],
    ignore: { fx: { rep: -3 } },
  },
  {
    id: "loi-live", kind: "le", from: ["chuyen.gia.boc.phot"], minF: 1000, cond: "didLive", once: true,
    title: "Clip cậu lỡ lời trên live",
    msgs: ["Clip cậu lỡ lời trên live đang bị cắt ra chia sẻ khắp nơi", "Nghe cứ như cậu chê fan nghèo", "Giải thích sao đây"],
    choices: [
      { label: "Xin lỗi thật lòng", me: ["Tớ xin lỗi, tớ nói vụng"], ok: { say: ["Ờ, vậy còn được"], fx: { rep: 2, hot: -5, mood: -3 } } },
      { label: "Kêu oan kiểu hài", me: ["Clip bị cắt mất nửa câu sau mà", "Tòa không chơi, tòa không hiểu được đâu"], risk: "talk", // lóng
        ok: { say: ["Ủa xem bản đủ thì đúng là bị cắt thật", "Thôi, rút lại"], fx: { rep: 2, hot: 8, fol: 0.005 } },
        bad: { say: ["Còn đùa được nữa hả", "Bài bóc phốt của tớ lên top rồi nha"], fx: { rep: -6, hot: 10, mood: -4 } } },
      { label: "Im lặng", ok: { fx: { rep: -3, hot: 3 } } },
    ],
    ignore: { fx: { rep: -3 } },
  },
  {
    id: "can-pin", kind: "le", from: ["ban.than.nhat"], minF: 0, cond: "lowMood", w: 2.5,
    title: "Dạo này cậu ổn không",
    msgs: ["Dạo này thấy cậu đăng bài liên tục", "Mà caption nghe mệt mệt", "Có ổn không đó"],
    choices: [
      { label: "Nghỉ ngơi một buổi", me: ["Ừ, chắc tớ nghỉ một buổi"], energy: 1, ok: { say: ["Ngoan", "Ngủ sớm đi nha"], fx: { mood: 20 } } },
      { label: "Rủ đi ăn", me: ["Đi ăn lẩu không, tớ bao"], ok: { say: ["Đi liền!"], fx: { money: -150000, mood: 12 } } },
      { label: "Kệ, cày tiếp", me: ["Không sao, cày tiếp thôi"], ok: { say: ["Ờ, đừng quá sức là được"], fx: { mood: -5 } }, later: { ev: "om-vi-cay", p: 0.6, days: [2, 3] } },
    ],
  },
  {
    id: "bi-copy", kind: "le", from: ["meo.luoi.biet", "hoi.ghien.tra.sua"], minF: 600,
    title: "Có người làm y chang cậu",
    msgs: ["Cậu xem kênh @copy.y.chang chưa", "Đăng y chang ý tưởng bài hôm trước của cậu", "View còn cao hơn cậu nữa"],
    choices: [
      { label: "Bóc công khai", me: ["Để tớ đăng ảnh so sánh"], p: 0.6,
        ok: { say: ["Dân mạng đứng về phía cậu hết", "Bên kia xin lỗi rồi"], fx: { hot: 10, fol: 0.015, rep: 1 }, later: { ev: "copy-xin-loi", p: 0.5, days: [2, 4] } },
        bad: { say: ["Ơ, người ta nói cậu làm lố", "Cãi nhau tưng bừng dưới bình luận"], fx: { hot: 10, rep: -4, mood: -4 } } },
      { label: "Làm bản xịn hơn", me: ["Thôi, tớ làm bản khác xịn hơn"], energy: 1, ok: { say: ["Bản của cậu đỉnh hơn hẳn", "Giờ ai cũng biết ai là bản gốc"], fx: { fol: 0.015, mood: 2, xp: { video: 3, photo: 3 } } } },
      { label: "Kệ", ok: { say: ["Ờ, tuỳ cậu"], fx: { mood: -3 } } },
    ],
  },
  {
    id: "xin-dia-chi", kind: "le", from: ["be.na.2k7", "banh.flan.mem", "ga.con.lon.ton"], minF: 1500, once: true,
    title: "Cho em xin địa chỉ gửi quà",
    msgs: ["Em là fan từ hồi cậu mới có 100 follower", "Em làm tặng cậu cái móc khoá len", "Cho em xin địa chỉ nhà để gửi nha"],
    choices: [
      { label: "Gửi địa chỉ nhà", me: ["Thương ghê, địa chỉ nè"], ok: { say: ["Em gửi rồi đó!"], fx: { mood: 6 } }, later: { ev: "lo-dia-chi", p: 0.5, days: [3, 5] } },
      { label: "Gửi qua điểm nhận hàng", me: ["Cảm ơn em, gửi tới điểm nhận hàng này giùm nha"], ok: { say: ["Dạ ok luôn", "Cậu cẩn thận ghê"], fx: { mood: 5, rep: 1 } } },
      { label: "Cảm ơn, xin không nhận", me: ["Cảm ơn em nhiều, có lòng là vui rồi"], ok: { say: ["Dạ... vậy em giữ làm kỷ niệm"], fx: { mood: -1 } } },
    ],
  },
  {
    id: "lo-dia-chi", kind: "tiep", from: ["ban.than.nhat"],
    title: "Có người đứng trước nhà cậu",
    msgs: ["Ê", "Có tài khoản lạ đăng ảnh chụp trước cổng nhà cậu", "Ghi là 'nhà idol nè mọi người'"],
    choices: [
      { label: "Đăng nhắc fan tôn trọng", me: ["Tớ đăng bài nhắc mọi người liền"], ok: { say: ["Bài đó được ủng hộ lắm", "Người kia xoá ảnh rồi"], fx: { rep: 2, mood: -6 } } },
      { label: "Lờ đi", ok: { say: ["Cẩn thận đó nha"], fx: { mood: -12 } } },
    ],
    ignore: { fx: { mood: -10 } },
  },
  {
    id: "ban-mo-quan", kind: "le", from: ["ban.than.nhat"], minF: 800, once: true,
    title: "Đăng giùm quán tớ nha",
    msgs: ["Tớ mới mở quán trà sữa nhỏ đầu hẻm", "Cậu đăng giùm một bài nha", "Bạn bè mà, free nha"],
    choices: [
      { label: "Đăng giùm", me: ["Ok, mai tớ ghé chụp"], energy: 1, ok: { say: ["Khách kéo tới quá trời", "Cảm ơn cậu nhiều"], fx: { rep: 2, mood: 4, fol: 0.005 } }, later: { ev: "quan-ban-tiep", p: 1, days: [6, 9] } },
      { label: "Đòi tiền cho rõ ràng", me: ["Tớ lấy giá bạn bè 300 nghìn nha"], ok: { say: ["Ô kê con dê", "Bạn bè mà tính toán dữ"], fx: { money: 300000, mood: -3 } } }, // lóng
      { label: "Từ chối khéo", me: ["Tuần này tớ kín lịch rồi, xin lỗi nha"], ok: { say: ["Ờ, không sao"], fx: { mood: -2 } } },
    ],
  },
  {
    id: "de-cu", kind: "le", from: ["Innex"], minF: 500, cond: "bigPost", once: true,
    title: "Bài của cậu được đề cử",
    msgs: ["Chúc mừng! Một bài của cậu được đề cử Bài đăng của tuần", "Bình chọn mở tới hết ngày mai"],
    choices: [
      { label: "Kêu gọi fan bình chọn", ok: { say: ["Cậu về nhì tuần này. Bài được đẩy lên trang khám phá."], fx: { hot: 10, fol: 0.01 } }, later: { ev: "mua-binh-chon", p: 0.4, days: [1, 2] } },
      { label: "Để tự nhiên", ok: { say: ["Cậu về thứ năm. Fan khen cậu không ham giải."], fx: { rep: 2, mood: 2 } } },
    ],
  },

  // ---------- Deal nhãn hàng ----------
  {
    id: "kem-tron", kind: "deal", from: ["kemtrangda.xinh"], minF: 1000, pay: 5000000, once: true,
    title: "Hợp tác review kem trắng da",
    msgs: ["Chào bạn ạ", "Bên em gửi {pay} cho một bài review kem trắng da", "Bạn chỉ cần khen thôi, không cần dùng thử đâu ạ"],
    choices: [
      { label: "Nhận, khen hết lời", me: ["Ok, gửi hàng qua nha"], ok: { say: ["Dạ em chuyển khoản liền ạ"], fx: { pay: 1, rep: -8 } }, later: { ev: "boc-phot-kem", p: 0.3, days: [2, 4] } },
      { label: "Nhận nhưng review thật", me: ["Mình nhận, nhưng dùng thử rồi nói thật nha"], ok: { say: ["Dạ...", "Bên em gửi trước một phần ạ", "Chắc lần sau bên em không làm nữa"], fx: { pay: 0.4, rep: 4 } } },
      { label: "Từ chối", me: ["Cảm ơn, mình không nhận"], ok: { fx: { mood: 3, rep: 1 } } },
    ],
  },
  {
    id: "boc-phot-kem", kind: "tiep", from: ["chuyen.gia.boc.phot"],
    title: "Kem cậu khen là kem trộn nha",
    msgs: ["Cái kem trắng da cậu khen hôm trước", "Bị phát hiện là kem trộn rồi nha", "Mấy bạn mua theo cậu nổi mẩn đỏ hết", "Giải thích sao đây"],
    choices: [
      { label: "Xin lỗi, trả lại tiền", me: ["Tớ sai, tớ trả lại tiền cho nhãn hàng và xin lỗi mọi người"], ok: { say: ["Ờ, ít ra cũng biết nhận"], fx: { pay: -1, rep: 3, hot: -5, mood: -4 } } },
      { label: "Chối", me: ["Tớ đâu biết đó là kem trộn"], ok: { say: ["Có ảnh tin nhắn bên kia gửi cậu đây nè"], fx: { rep: -10, hot: 15, mood: -6 } } },
      { label: "Im lặng", ok: { fx: { rep: -6, hot: 6 } } },
    ],
    ignore: { fx: { rep: -6 } },
  },
  {
    id: "tra-sua", kind: "deal", from: ["tiem.tra.sua.meo"], minF: 1000, pay: 1500000,
    title: "Mời review trà sữa",
    msgs: ["Hi bạn, tiệm mình mới ra vị trà sữa khoai môn", "Gửi bạn ba ly và {pay} cho một bài review", "Khen chê gì cũng được, miễn thật lòng"],
    choices: [
      { label: "Nhận, review thật", me: ["Deal nha, mai mình chụp"], energy: 1, ok: { say: ["Bài lên là khách tới liền", "Cảm ơn bạn nhiều"], fx: { pay: 1, rep: 1, fol: 0.005, xp: { photo: 2 } } }, later: { ev: "dai-su-tra-sua", p: 0.4, days: [4, 7] } },
      { label: "Đòi giá gấp đôi", me: ["Giá này hơi thấp, gấp đôi được không"], risk: "talk",
        ok: { say: ["Ừm... thôi được, chốt nha"], fx: { pay: 2, rep: 1 } },
        bad: { say: ["Dạ thôi, chắc bên mình tìm bạn khác"], fx: { mood: -2 } } },
      { label: "Từ chối", me: ["Dạo này mình không nhận quảng cáo, xin lỗi nha"], ok: { say: ["Ok bạn, hẹn dịp khác"] } },
    ],
  },
  {
    id: "vay-nhanh", kind: "deal", from: ["vay.nhanh.24h"], minF: 1000, pay: 4000000, once: true,
    title: "Giới thiệu app vay tiền",
    msgs: ["Chào idol", "Chỉ cần đăng một tin 24h giới thiệu app vay tiền nhanh", "Không cần giấy tờ, duyệt trong 5 phút", "Thù lao {pay}"],
    choices: [
      { label: "Nhận", me: ["Ok, gửi nội dung qua"], ok: { say: ["Đã chuyển khoản ạ"], fx: { pay: 1, rep: -12 } }, later: { ev: "vay-nhanh-tiep", p: 0.6, days: [1, 3] } },
      { label: "Từ chối", me: ["Mình không quảng cáo app vay tiền"], ok: { fx: { rep: 1, mood: 2 } } },
    ],
  },
  {
    id: "vay-nhanh-tiep", kind: "tiep", from: ["sua.chua.nep.cam"],
    title: "Tớ vay theo cậu rồi bị gọi đòi nợ",
    msgs: ["Cậu ơi", "Tớ vay thử app cậu giới thiệu", "Giờ lãi gấp ba, ngày nào cũng bị gọi điện", "Sao cậu lại quảng cáo cái này vậy"],
    choices: [
      { label: "Xin lỗi, gỡ tin", me: ["Tớ xin lỗi, tớ gỡ liền và đăng cảnh báo"], ok: { say: ["Ừ, mong ai cũng thấy"], fx: { rep: 4, mood: -6 } } },
      { label: "Bảo bạn tự chịu", me: ["Vay là quyết định của cậu mà"], ok: { say: ["Tớ chụp màn hình rồi đó"], fx: { rep: -8, hot: 8, mood: -3 } } },
    ],
    ignore: { fx: { rep: -4 } },
  },
  {
    id: "deadline-gat", kind: "deal", from: ["agency.chay.deal"], minF: 3000, pay: 6000000,
    title: "Brief gấp, nộp trước 6h sáng",
    msgs: ["Chào bạn, bên mình có deal quay video quảng cáo nước tăng lực", "Thù lao {pay}", "Brief: sửa tối đa 10 lần, nộp trước 6 giờ sáng mai"],
    choices: [
      { label: "Nhận, thức trắng", me: ["Ok, mình làm"], energy: 1, ok: { say: ["Bản cuối duyệt rồi, cảm ơn bạn"], fx: { pay: 1, mood: -15, xp: { video: 3 } } }, later: { ev: "agency-khach-quen", p: 0.4, days: [3, 6] } },
      { label: "Xin dời sang tối mai", me: ["Cho mình tới tối mai được không, mình làm kỹ hơn"], risk: "talk",
        ok: { say: ["Ok, tối mai cũng được"], fx: { pay: 1, mood: -4, xp: { video: 3 } } },
        bad: { say: ["Không được bạn ơi, bên mình tìm người khác"] } },
      { label: "Từ chối", me: ["Sửa 10 lần, nộp 6 giờ sáng?", "Hơn cả khu tự trị"], ok: { say: ["Dạ... ok bạn"], fx: { mood: 2 } } }, // lóng
    ],
  },
  {
    id: "may-anh", kind: "deal", from: ["may.anh.ti.hon"], minF: 2000, pay: 2000000, once: true,
    title: "Tặng máy ảnh, đổi video mở hộp",
    msgs: ["Hi bạn, bên mình tặng bạn một chiếc máy ảnh mini", "Kèm {pay}, đổi lại một video mở hộp", "Nói thật cảm nhận là được"],
    choices: [
      { label: "Nhận, quay mở hộp", me: ["Mê máy ảnh lắm, nhận nha"], energy: 1, ok: { say: ["Video của bạn chạy tốt quá", "Bên mình cảm ơn nhiều"], fx: { pay: 1, fol: 0.01, xp: { photo: 6 } } } },
      { label: "Nhận máy, không lấy tiền", me: ["Mình nhận máy dùng thử thôi, không lấy tiền đâu"], energy: 1, ok: { say: ["Bạn dễ thương ghê"], fx: { rep: 3, fol: 0.01, xp: { photo: 6 } } } },
      { label: "Từ chối", me: ["Cảm ơn, nhưng mình chưa cần"], ok: { say: ["Ok bạn"] } },
    ],
  },
  {
    id: "giay-the-thao", kind: "deal", from: ["giay.chay.bo.nhe"], minF: 5000, pay: 8000000, cond: "rep55",
    title: "Hợp tác dài hạn 3 bài",
    msgs: ["Chào bạn, bên mình là hãng giày chạy bộ", "Thấy bạn uy tín nên muốn hợp tác ba bài trong tháng", "Tổng thù lao {pay}"],
    choices: [
      { label: "Nhận", me: ["Mình nhận nha"], energy: 1, ok: { say: ["Hợp đồng gửi bạn rồi nhé"], fx: { pay: 1, rep: 1, hot: 5 } } },
      { label: "Xin tự lên ý tưởng", me: ["Mình nhận, nhưng cho mình tự lên ý tưởng nha"], energy: 1, risk: "talk",
        ok: { say: ["Ok, bên mình tin bạn", "Bài của bạn hiệu quả nhất đợt này"], fx: { pay: 1.3, rep: 2, hot: 6, fol: 0.005 } },
        bad: { say: ["Bên mình vẫn cần làm theo kịch bản", "Giảm chút phí vì sửa nhiều nha"], fx: { pay: 0.8, mood: -3 } } },
      { label: "Từ chối", me: ["Cảm ơn, đợt này mình kín lịch"], ok: { say: ["Tiếc ghê, hẹn dịp khác"] } },
    ],
  },

  // ---------- Nối tiếp thêm (06/12, Clair nhờ) ----------
  {
    id: "shop-moi-mau", kind: "tiep", from: ["shop.ao.xinh.xinh"],
    title: "Shop lấy ảnh hôm trước nhắn nè",
    msgs: ["Dạ chào bạn, bên em là shop lấy ảnh bạn hôm trước", "Em xin lỗi lần nữa ạ", "Bên em muốn mời bạn chụp mẫu thật, trả đàng hoàng 800 nghìn một buổi"],
    choices: [
      { label: "Nhận, chụp một buổi", me: ["Ok, lần này làm đàng hoàng nha"], energy: 1, ok: { say: ["Ảnh đẹp quá trời", "Bên em đăng có ghi tên bạn nha"], fx: { money: 800000, rep: 2, fol: 0.01, xp: { photo: 3 } } } },
      { label: "Từ chối", me: ["Thôi, mình chưa tin shop lắm"], ok: { say: ["Dạ em hiểu ạ"], fx: { mood: 1 } } },
    ],
  },
  {
    id: "fan-ghep-doi", kind: "tiep", from: ["ban.than.nhat"],
    title: "Fan đang ghép đôi cậu kìa",
    msgs: ["Video quay chung hôm trước đó", "Fan hai bên đang ghép đôi cậu với bạn kia", "Còn lập hẳn một trang fan riêng cho hai đứa"],
    choices: [
      { label: "Quay thêm video chung", me: ["Fan muốn thì chiều fan"], energy: 1, ok: { say: ["Trang fan hai đứa lên một nghìn người theo dõi rồi"], fx: { hot: 12, fol: 0.02, rep: -1 } } },
      { label: "Đăng nói chỉ là bạn", me: ["Tớ đăng nói rõ là bạn thân thôi"], ok: { say: ["Fan hơi tiếc mà vẫn thương"], fx: { rep: 2, hot: -3 } } },
      { label: "Kệ cho fan vui", ok: { say: ["Ờ, để vậy cũng vui"], fx: { hot: 5 } } },
    ],
  },
  {
    id: "fan-nho-tiep", kind: "tiep", from: ["chua.hoc.bai", "tram.cam.nhe", "nhim.xu.xi"],
    title: "Tớ đăng lại rồi nè",
    msgs: ["Cậu còn nhớ tớ không", "Bữa tớ buồn vì bị chê ảnh đó", "Nghe cậu xong tớ đăng lại, giờ có 300 người theo dõi rồi", "Tớ làm video cảm ơn cậu, cho tớ gắn tên cậu nha"],
    choices: [
      { label: "Gắn đi, tớ chia sẻ luôn", me: ["Gắn đi, tớ chia sẻ cho mọi người xem"], ok: { say: ["Video được chia sẻ quá trời", "Ai cũng khen cậu"], fx: { rep: 4, hot: 6, fol: 0.01, mood: 6 } } },
      { label: "Cảm ơn, không cần gắn", me: ["Vui cho cậu lắm, không cần gắn tên tớ đâu"], ok: { say: ["Cậu khiêm tốn ghê"], fx: { rep: 2, mood: 5 } } },
    ],
  },
  {
    id: "om-vi-cay", kind: "tiep", from: ["ban.than.nhat"],
    title: "Cậu sốt hả",
    msgs: ["Nghe nói cậu sốt", "Hết hồn con chồn", "Cày tới mức đó luôn hả"], // lóng
    choices: [
      { label: "Nghỉ hẳn hôm nay", me: ["Ừ, hôm nay tớ tắt máy ngủ"], energy: 2, ok: { say: ["Ngoan, tối tớ mang cháo qua"], fx: { mood: 25 } } },
      { label: "Uống thuốc rồi cày tiếp", me: ["Uống thuốc rồi, vẫn đăng bài được"], ok: { say: ["Cậu lì ghê", "Caption hôm nay nghe mệt lắm luôn"], fx: { mood: -10, rep: -1 } } },
    ],
    ignore: { fx: { mood: -8 } },
  },
  {
    id: "copy-xin-loi", kind: "tiep", from: ["copy.y.chang"],
    title: "Mình xin lỗi chuyện hôm trước",
    msgs: ["Chào bạn, mình là kênh bị bóc hôm trước", "Mình sai, mình gỡ video rồi", "Nếu bạn đồng ý, mình muốn làm chung một video ghi rõ ý tưởng của bạn"],
    choices: [
      { label: "Đồng ý làm chung", me: ["Ok, làm chung cho đẹp"], energy: 1, ok: { say: ["Video chung được khen là cách làm hoà văn minh nhất năm"], fx: { rep: 3, fol: 0.015, hot: 6 } } },
      { label: "Nhận lời xin lỗi thôi", me: ["Mình nhận lời xin lỗi, còn làm chung thì thôi"], ok: { say: ["Dạ, cảm ơn bạn"], fx: { rep: 1, mood: 2 } } },
      { label: "Không trả lời", ok: { fx: {} } },
    ],
  },
  {
    id: "quan-ban-tiep", kind: "tiep", from: ["ban.than.nhat"],
    title: "Quán tớ đông khách rồi",
    msgs: ["Từ bữa cậu đăng, quán tớ đông hẳn", "Tớ mới làm một món đặt tên theo cậu", "Mai khai trương món mới, cậu ghé không"],
    choices: [
      { label: "Ghé, quay video luôn", me: ["Ghé chứ, quay luôn cho"], energy: 1, ok: { say: ["Món mang tên cậu bán hết trong một buổi"], fx: { fol: 0.01, hot: 6, mood: 8 } } },
      { label: "Ghé chơi, không quay", me: ["Tớ ghé uống thôi, nay nghỉ quay"], ok: { say: ["Ok, ly này tớ mời"], fx: { mood: 10 } } },
      { label: "Bận, hẹn bữa khác", me: ["Mai tớ kẹt, bữa khác nha"], ok: { say: ["Ờ, nhớ đó"], fx: { mood: -1 } } },
    ],
  },
  {
    id: "mua-binh-chon", kind: "tiep", from: ["soi.ky.lam"],
    title: "Bình chọn của cậu đáng ngờ",
    msgs: ["Bài của cậu tăng ba nghìn lượt bình chọn trong một tiếng", "Toàn tài khoản không ảnh đại diện", "Mua bình chọn hả"],
    choices: [
      { label: "Đưa bằng chứng", me: ["Đây, ảnh nhóm fan rủ nhau bình chọn"], risk: "talk",
        ok: { say: ["Ờ, vậy là fan cậu chăm thật"], fx: { rep: 2, hot: 4 } },
        bad: { say: ["Ảnh này ai chụp chẳng được"], fx: { rep: -3, hot: 6, mood: -3 } } },
      { label: "Lờ đi", ok: { fx: { rep: -2, hot: 3 } } },
    ],
    ignore: { fx: { rep: -2 } },
  },
  {
    id: "dai-su-tra-sua", kind: "tiep", from: ["tiem.tra.sua.meo"], pay: 3000000,
    title: "Mời làm gương mặt của tiệm",
    msgs: ["Hi bạn, từ bài review của bạn tiệm mình đông hẳn", "Tiệm muốn mời bạn làm gương mặt đại diện một tháng", "Thù lao {pay}, mỗi tuần một tin 24h"],
    choices: [
      { label: "Nhận", me: ["Nhận nha, mình thích trà sữa tiệm thật mà"], ok: { say: ["Hợp đồng gửi bạn rồi nha"], fx: { pay: 1, rep: 1 } } },
      { label: "Từ chối", me: ["Cảm ơn tiệm, mình chưa muốn gắn với một nhãn hàng"], ok: { say: ["Ok bạn, lúc nào cần cứ ghé"] } },
    ],
  },
  {
    id: "agency-khach-quen", kind: "tiep", from: ["agency.chay.deal"], pay: 5000000,
    title: "Bên mình có deal nữa nè",
    msgs: ["Lần trước bạn làm nhanh quá, khách khen lắm", "Bên mình có thêm một deal, thù lao {pay}", "Lần này cũng hơi gấp, nộp trước trưa mai"],
    choices: [
      { label: "Nhận tiếp", me: ["Ok, gửi brief đi"], energy: 1, ok: { say: ["Duyệt rồi, cảm ơn bạn"], fx: { pay: 1, mood: -10, xp: { video: 3 } } } },
      { label: "Nhận nếu dời được hạn", me: ["Lần này cho mình thêm một ngày nha"], risk: "talk",
        ok: { say: ["Ok, khách đồng ý"], fx: { pay: 1, mood: -3, xp: { video: 3 } } },
        bad: { say: ["Khách không chịu, bên mình nhờ người khác nha"] } },
      { label: "Từ chối", me: ["Đợt này mình xin nghỉ"], ok: { say: ["Ok bạn, có deal thong thả mình báo"] } },
    ],
  },
];
