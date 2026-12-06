// Toàn bộ chữ và số liệu nội dung của Your Idol (tiếng Việt).
// Muốn thêm tiếng Anh sau này: chép file này thành en.js, dịch, rồi đổi chỗ import trong js/noi-dung.js.

export const UI = {
  gameName: "Your Idol",
  appName: "innex",
  season: 60,
    sleep: "Đi ngủ",
};

// Chủ đề bài đăng. best = khung giờ vàng của chủ đề đó.
export const TOPICS = {
  fashion: { name: "Thời trang", best: ["trua", "toi"], bg: "#ffd6e3" },
  food:    { name: "Ăn uống",    best: ["trua", "toi"], bg: "#ffe7b8" },
  travel:  { name: "Du lịch",    best: ["sang", "toi"], bg: "#bfe8ff" },
  study:   { name: "Học tập",    best: ["sang", "khuya"], bg: "#dfe6ff" },
  funny:   { name: "Hài",        best: ["toi", "khuya"], bg: "#fff3a6" },
  beauty:  { name: "Làm đẹp",    best: ["toi"],          bg: "#f4d9ff" },
  pets:    { name: "Thú cưng",   best: ["trua", "toi"], bg: "#d9f5d0" },
  life:    { name: "Đời sống",   best: ["sang", "khuya"], bg: "#f6e6d4" },
};

export const SLOTS = {
  sang:  { name: "Sáng",  hint: "6–10h" },
  trua:  { name: "Trưa",  hint: "11–14h" },
  toi:   { name: "Tối",   hint: "19–22h" },
  khuya: { name: "Khuya", hint: "23h–1h" },
};

// Loại bài. energy = năng lượng tốn; unlock = số follower để mở; soon = chưa làm ở bản này.
export const POST_TYPES = {
  story:   { name: "Tin 24h",     energy: 0, base: 0.7, reach: 0.45, skill: ["caption"], note: "Miễn phí, 1 lần/ngày, chỉ sống hôm nay" },
  photo:   { name: "Ảnh",         energy: 1, base: 1.0, reach: 1,    skill: ["photo", "caption"], note: "Bài cơ bản, hợp mọi chủ đề" },
  confess: { name: "Bài tâm sự",  energy: 1, base: 0.9, reach: 0.9,  skill: ["caption", "talk"], note: "Hợp caption thật lòng, tăng uy tín" },
  video:   { name: "Video ngắn",  energy: 2, base: 1.6, reach: 1.5,  skill: ["video"], unlock: 500, note: "Mở ở 500 follower" },
  live:    { name: "Livestream",  energy: 3, base: 2.2, reach: 1.8,  skill: ["talk"], unlock: 1000, note: "Mở ở 1K follower" },
};

// Kiểu caption. fits = chủ đề hợp; rep = uy tín cộng/trừ mỗi bài.
export const CAPTIONS = {
  honest:    { name: "Thật lòng",  fits: ["life", "study", "pets"], rep: 1,  hint: "Tăng uy tín" },
  funny:     { name: "Hài",        fits: ["funny", "food", "pets"], rep: 0,  hint: "Dễ được share" },
  classy:    { name: "Sang chảnh", fits: ["fashion", "beauty", "travel"], rep: 0, hint: "Hợp ảnh đẹp" },
  clickbait: { name: "Câu view",   fits: [], rep: -3, reachMul: 1.35, followMul: 0.7, hint: "Nhiều view, tụt uy tín" },
};

export const SKILLS = {
  photo: "Chụp ảnh", video: "Dựng video", talk: "Ăn nói", caption: "Viết caption",
};

export const RANKS = [
  { at: 0, name: "Vô danh" },
  { at: 500, name: "Tân binh" },
  { at: 1000, name: "Nano" },
  { at: 10000, name: "Micro" },
  { at: 100000, name: "Macro" },
  { at: 1000000, name: "Ngôi sao" },
];

// Mẫu trend. Mỗi ngày bảng trend có 2–3 cái lấy từ đây.
export const TRENDS = [
  { tag: "#ĐiHọcMặcGì", topic: "fashion", desc: "Khoe outfit đi học, càng đơn giản càng được khen." },
  { tag: "#PhốiĐồMộtMàu", topic: "fashion", desc: "Cả bộ một màu từ đầu tới chân." },
  { tag: "#ÁoKhoácMùaĐông", topic: "fashion", desc: "Trời trở lạnh, ai cũng lôi áo khoác ra khoe." },
  { tag: "#TrưaNayĂnGì", topic: "food", desc: "Chụp hộp cơm trưa, đẹp hay xấu đều được." },
  { tag: "#TràSữaTựPha", topic: "food", desc: "Tự pha trà sữa tại nhà, thành công hay thảm hoạ." },
  { tag: "#SănMâyĐầuNon", topic: "travel", desc: "Dậy sớm đi săn mây, ảnh bình minh tràn bảng tin." },
  { tag: "#PhốCổCuốiTuần", topic: "travel", desc: "Dạo phố cổ, chụp góc tường vàng." },
  { tag: "#HọcCùngTớ", topic: "study", desc: "Quay bàn học, bật nhạc, học chung với người xem." },
  { tag: "#ÔnThiCuốiKỳ", topic: "study", desc: "Mùa thi tới, ai cũng than mà vẫn phải học." },
  { tag: "#ThửThách5Giây", topic: "funny", desc: "Kể tên 3 thứ trong 5 giây. Toàn trả lời bậy." },
  { tag: "#MẹGọiDậy", topic: "funny", desc: "Nhại lại cách mẹ gọi dậy mỗi sáng." },
  { tag: "#Makeup5Phút", topic: "beauty", desc: "Trang điểm đi học trong 5 phút." },
  { tag: "#DưỡngDaMùaHanh", topic: "beauty", desc: "Da khô nứt, khoe bí kíp dưỡng ẩm." },
  { tag: "#BossNgủKiểuGì", topic: "pets", desc: "Chụp tư thế ngủ kỳ lạ của thú cưng." },
  { tag: "#MèoPhánXét", topic: "pets", desc: "Ánh mắt phán xét của mèo nhà cậu." },
  { tag: "#MộtNgàyCủaTớ", topic: "life", desc: "Ghi lại một ngày bình thường từ sáng tới tối." },
  { tag: "#GócPhòngNhỏ", topic: "life", desc: "Khoe góc phòng nhỏ mà xinh." },
];

// Tài khoản dân mạng khác trên Innex (tên tự đặt).
export const NPCS = [
  { handle: "linh.mac.gi", color: "#ff7aa0", topic: "fashion" },
  { handle: "anhbeo_anvat", color: "#f2b33d", topic: "food" },
  { handle: "khoa.di.phuot", color: "#3aa3b0", topic: "travel" },
  { handle: "loan.hoc.bai", color: "#7b61ff", topic: "study" },
  { handle: "trum.ca.khia", color: "#e0623a", topic: "funny" },
  { handle: "nhi.son.moi", color: "#c45bd6", topic: "beauty" },
  { handle: "nha.co.3.meo", color: "#7cc35a", topic: "pets" },
  { handle: "thu.song.cham", color: "#a07850", topic: "life" },
];

// Caption mẫu của dân mạng theo chủ đề.
export const NPC_CAPTIONS = {
  fashion: [
    "Mặc lại đồ cũ mà như đồ mới, ai hiểu không", "Outfit hôm nay chấm mấy điểm nè",
    "Tủ đồ đầy mà sáng nào cũng không có gì mặc", "Đi học thôi mà phối đồ mất cả tiếng",
    "Áo mới về, ai khen thì tớ cảm ơn", "Mặc đồ một màu cho đỡ nghĩ", "Hôm nay thấy mình xinh, có ai phản đối không",
    "Chân váy này là nạn nhân của cơn mua sắm lúc nửa đêm", "Outfit đi cà phê, đẹp chưa mấy bà",
    "Tự hấp thụ aura bá khí của bản thân",
  ],
  food: [
    "Ăn xong mới nhớ ra chưa chụp", "Quán này ngon mà ít người biết, giữ bí mật giùm tớ",
    "Lần thứ ba thử làm bánh, lần này cháy ít hơn", "Ăn hết hộp kem lúc 2h sáng. +1 máy hối hận trong em",
    "Tự nấu lần đầu, đừng ai hỏi vị", "Ly trà sữa thứ hai trong ngày, đừng nói mẹ tớ", "Bữa sáng đơn giản mà vui",
    "Quán quen đổi chủ mà vẫn ngon", "Ăn xong mới thấy no, giờ hối hận", "Ai ăn chung không, tớ bao... tinh thần",
    "Không ai hỏi nhưng hôm nay tớ ăn ba bữa bún bò",
  ],
  travel: [
    "Dậy 4h sáng chỉ để thấy cảnh này, đáng", "Đi lạc mà lại gặp chỗ đẹp", "Cuối tuần trốn khỏi thành phố một chút",
    "Đi chơi về rồi mà chưa muốn đi học lại", "Chụp 100 tấm mới được 1 tấm ưng", "Mây đẹp tới mức quên chụp",
    "Biển hôm nay xanh dữ", "Một ngày ở phố cổ, mỏi chân mà vui", "Lên kế hoạch đi chơi 3 tháng, đi được 2 ngày",
  ],
  study: [
    "Còn 3 chương mà đã 11h đêm", "Bàn học sạch được đúng 1 ngày", "Ai thi chung môn này điểm danh",
    "Đi thi quên thẻ sinh viên. Cạn phước thật rồi", "Học tới khuya, ly cà phê thứ hai",
    "Ghi chép đẹp vậy mà không vào đầu chữ nào", "Ai cho tớ xin động lực với", "Thư viện hôm nay đông nghẹt",
    "Học nhóm mà toàn ngồi kể chuyện", "Mai thi rồi mà giờ mới mở sách",
    "Rớt môn lần ba. Chắc kiếp trước tặng máy sấy tóc cho chùa",
  ],
  funny: [
    "Tớ mà đi thi hài chắc rớt từ vòng gửi xe", "Mẹ: con ra đây mẹ nhờ tí. Tí của mẹ: 2 tiếng",
    "Hôm nay không có gì vui, nên tớ tự làm trò", "Bị gọi tên lên bảng mà chưa học bài. Xịt keo luôn",
    "Tưởng đi chơi, hoá ra làm tài xế cho cả nhóm", "Đặt 5 cái báo thức, tắt cả 5", "Mua đồ online, nhận về size em bé",
    "Tập thể dục 5 phút, nghỉ 50 phút", "Hỏi mẹ có thấy điện thoại đâu không, trong khi đang cầm nó",
    "Thề mai dậy sớm. Hôm qua cũng thề y vậy", "Cầm điện thoại đi tìm điện thoại. Trí thông minh giản dị",
    "Vẫy tay chào nhầm người lạ. Hướng nội hết phần đời còn lại",
  ],
  beauty: [
    "Son mới mua, màu ngoài đời khác màu trên mạng xíu", "Skincare 10 bước nhưng tớ chỉ làm 2",
    "Trang điểm xong thì hết giờ đi học", "Mặt mộc đi học, ai thấy thì đừng nói gì",
    "Thử kiểu tóc mới, chưa biết đẹp hay không", "Son này hợp tông da tớ ghê",
    "Đắp mặt nạ rồi lướt mạng, sống vậy là đủ", "Kẻ mắt bên trái đẹp, bên phải thì thôi",
    "Da đẹp lên nhờ ngủ sớm, tin không", "Có người khen xinh. Mắc cỡ quá 2 ơi",
  ],
  pets: [
    "Boss nhà tớ đòi ăn lúc 5h sáng", "Mèo ngồi lên bàn phím, gửi luôn tin nhắn", "Nó nhìn tớ như tớ vừa làm gì sai",
    "Mèo nhà tớ ngủ kiểu không giống ai", "Mua giường cho boss, boss nằm thùng giấy",
    "Chó nhà tớ mới học được trò bắt tay", "Ăn gì cũng phải chia cho boss", "Đi học về là có đứa chạy ra đón",
    "Boss ghét tắm, cả nhà ướt hết", "Mua pate xịn cho boss, còn mình ăn mì gói. Simp chính hiệu",
  ],
  life: [
    "Một buổi sáng chậm rãi hiếm hoi", "Dọn phòng xong thấy cuộc đời có ý nghĩa hơn",
    "Trời mưa, ở nhà, ly cacao, đủ rồi", "Dọn phòng xong rồi nằm lướt điện thoại tiếp",
    "Một ngày không có deadline, hiếm ghê", "Mua cây về trồng, mong lần này sống", "Ngồi ban công nghe mưa",
    "Tối nay ngủ sớm, hứa đó", "Đi chợ với mẹ, được mua kem",
    "Không thức khuya chạy deadline nữa, đi ngủ. Vì sức khỏe bán rẻ đồng tiền",
  ],
};

// Nhận xét bài theo điểm.
export const RATINGS = [
  { below: 1, label: "Flop nhẹ", line: "Bài hơi chìm. Thử bắt trend hoặc đổi giờ đăng xem." },
  { below: 2, label: "Ổn áp", line: "Có người xem, có người thả tim. Ổn." },
  { below: 3.5, label: "Khá hot", line: "Bài chạy tốt, follower mới đang kéo tới." },
  { below: 6, label: "Nổ to!", line: "Bảng tin đang nói về cậu!" },
  { below: Infinity, label: "Bùng nổ!!", line: "Bốc trúng secret! Bài lên top Innex luôn rồi." },
];

// Thư trong hộp thư theo ngày (mẹo cho người mới). {name} thay bằng tên người chơi.
export const DAY_MAIL = {
  1: { from: "Innex", title: "Chào mừng đến Innex!", body: "Chào {name}! Mỗi ngày cậu có 3 năng lượng (pin góc trên màn hình). Sáng mở app Trend xem đang hot gì, rồi vào Innex đăng bài. Hết năng lượng thì bấm nút mặt trăng Đi ngủ ở dưới màn hình chính để sang ngày mới. Ván tự lưu sau mỗi lần bấm." },
  2: { from: "Innex", title: "Mẹo: bắt trend sớm", body: "Trong app Trend, cái có nhãn MỚI là vừa lên hôm nay. Đăng đúng chủ đề của nó ngay hôm đó thì điểm nhân đôi." },
  3: { from: "Innex", title: "Mẹo: mảng chính", body: "Đăng đúng mảng chính của cậu thì bài chạy tốt hơn và người xem dễ follow hơn." },
  4: { from: "Innex", title: "Mẹo: caption câu view", body: "Caption câu view kéo nhiều lượt xem, nhưng uy tín tụt, mà uy tín thấp thì ít người bấm follow." },
  5: { from: "Innex", title: "Mẹo: khung giờ vàng", body: "Mỗi chủ đề có khung giờ vàng riêng. Ăn uống hợp trưa, học tập hợp sáng hoặc khuya. Thử đổi giờ đăng xem sao." },
  7: { from: "Innex", title: "Mẹo: video và livestream", body: "Video ngắn mở ở 500 follower, livestream mở ở 1K. Tới mốc là Innex nhắn cậu liền." },
};

export const NIGHT_LINES = {
  great: "Một ngày rực rỡ. Ngủ ngon nha idol!",
  good: "Hôm nay cũng được phết. Mai làm tiếp.",
  quiet: "Hôm nay hơi im. Mai bắt trend nào nóng xem.",
  rest: "Cả ngày không đăng gì. Nghỉ ngơi cũng tốt mà.",
};

// Caption tự sinh cho bài của người chơi, theo kiểu caption. {topic} = tên chủ đề viết thường.
export const CAPTION_TEXT = {
  honest: ["Nói thật là hôm nay hơi mệt, nhưng vẫn muốn chia sẻ chút {topic}.", "Không filter, không màu mè, {topic} của tớ hôm nay đây.", "Đăng cái này hơi ngại, mà thôi kệ, {topic} là chuyện thật của tớ."],
  funny: ["Tưởng đăng {topic} sang chảnh ai ngờ thành phim hài.", "Chuyên gia {topic} (tự phong) xin phép lên sóng.", "Đừng hỏi vì sao, hỏi {topic} ấy."],
  classy: ["Một chút {topic} cho ngày thêm xinh.", "Sống chậm, nghĩ nhiều, {topic} đẹp.", "Không cần nhiều, chỉ cần đúng gu {topic}."],
  clickbait: ["KHÔNG AI NGỜ chuyện {topic} hôm nay lại thế này!!!", "Xem tới cuối mới hiểu vì sao {topic} gây sốc", "Bí mật {topic} mà 99% người không biết"],
};

// ---------- Điện thoại (Phiên 1b) ----------
// App trên màn hình chính, theo thứ tự lưới 4 cột. color = màu nền icon.
export const APPS = [
  { id: "innex",   name: "Innex",    color: "#7b61ff" },
  { id: "chat",    name: "Tin nhắn", color: "#3fbf7f" },
  { id: "trend",   name: "Trend",    color: "#ff6b4a" },
  { id: "vi",      name: "Ví",       color: "#f2b33d" },
  { id: "shop",    name: "Shop",     color: "#ff7aa0" },
  { id: "lich",    name: "Lịch",     color: "#6fa8e8" },
  { id: "anh",     name: "Ảnh",      color: "#4bb8d6" },
  { id: "thongke", name: "Thống kê", color: "#a07850" },
  { id: "caidat",  name: "Cài đặt",  color: "#8a8494" },
];
export const DOCK = ["innex", "chat", "anh"]; // + nút Đi ngủ ở cuối
export const SLEEP_APP = { id: "sleep", name: "Đi ngủ", color: "#4a3f8f" };

export const WEEKDAYS = ["Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy", "Chủ nhật"];
export const WEEKDAYS_SHORT = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

// Giờ trong game theo năng lượng còn lại: 3 → sáng sớm, 0 → tối muộn.
export const GAME_CLOCK = { 3: "07:00", 2: "11:30", 1: "16:00", 0: "21:30" };

export const INNEX_TABS = { feed: "Bảng tin", post: "Đăng bài", profile: "Cá nhân" };

// Chữ cho phần chưa làm.
export const SOUND_UI = {
  sfx: "Tiếng bấm, thông báo",
  music: "Nhạc nền",
  note: "Nhạc bắt đầu từ lần chạm đầu tiên. Máy để im lặng thì có thể không nghe.",
};

export const HOME_HINTS = {
  trendUp: "{tag} đang lên",
  noTrend: "Chưa có trend mới",
};

// ---------- Phiên 2: comment dân mạng, video ngắn, livestream ----------
// Câu có ghi chú "lóng" lấy từ kho tiếng lóng (repo tools/kho-tieng-long.md).

// Tài khoản dân mạng hay vào bình luận (tên tự đặt, không phải người thật).
export const FANS = [
  "be.na.2k7", "hoi.ghien.tra.sua", "meo.luoi.biet", "tui.la.ngoc", "bap.ngo.nuong", "kem.dau.tay", "minh.thu.ne",
  "ga.con.lon.ton", "dua.hau.do", "sua.chua.nep.cam", "cu.hanh.tim", "nhim.xu.xi", "bong.bong.hong", "an.vat.24h",
  "thich.di.choi", "ca.chep.bay", "ngu.som.di", "hai.ca.ro", "banh.flan.mem", "chua.hoc.bai", "tram.cam.nhe",
  "vit.vang.ne", "gau.truc.lan", "tom.tit.99", "ngoc.trai.den", "luot.top.dem", "xoai.lac.muoi", "be.bong.bi",
  "tra.dao.cam.sa", "hong.ngu.duoc", "ca.vien.chien", "pha.le.tim", "mot.con.vit", "sinh.vien.nam.nhat",
  "luot.toi.sang", "bun.bo.nong", "chi.thich.nam", "trang.tron.ne", "cun.con.mup", "ba.con.heo", "kho.ga.la.chanh",
  "nho.xanh.xanh", "lanh.qua.di", "dua.ban.than", "may.trang.bay", "deadline.doi.toi",
];
export const ANTIS = [
  "chuyen.gia.boc.phot", "khong.thich.ai", "anh.hung.ban.phim", "soi.ky.lam", "chi.noi.that", "thich.cmt.dao",
  "nguoi.qua.duong", "acc.phu.thoi", "khong.can.biet", "doc.mieng.chut",
];

// Bình luận dưới bài của người chơi. Theo độ nổ của bài: 0 Flop nhẹ · 1 Ổn áp · 2 Khá hot · 3 Nổ to · 4 Bùng nổ.
export const COMMENTS = {
  tier: [
    [
      "Ủa bài này đăng lúc nào vậy", "Lướt qua thả tim cho đỡ buồn nè", "Hơi nhạt xíu nha", "Chưa đủ wow",
      "Tớ là người thứ ba thấy bài này hả", "Cố lên, bài sau chắc chắn hay hơn", "Ghé qua để lại dấu chân nè",
      "Sao ít tim vậy, thả giúp một cái nè", "Thuật toán ngủ quên rồi hả", "Bài này chìm oan ghê",
      "Lướt mỏi tay mới thấy", "Comment cho bài lên xu hướng nè", "Ai đi ngang thả tim giúp bạn này với",
      "Hơi flop nhưng tớ vẫn thích", "Ủa sao không ai tương tác vậy", "Tim đầu tiên là của tớ nha",
      "Không sao, ai rồi cũng từng flop", "Từ chuyển qua dầu gội này mình thấy tóc mượt hẳn",
      "Không ai hỏi nhưng tớ thấy bài này xinh mà",
    ],
    [
      "Thả tim cho cậu nè", "Cũng được phết", "Ghé chơi nè", "Đủ wow rồi đó", "Lần đầu thấy bài cậu mà thích ghê",
      "Xinh xỉu", "Xinh dữ vậy bà", "Thấy là lướt chậm lại liền", "Ổn áp nha", "Đăng nhiều lên đi cậu", "Hợp gu tớ ghê",
      "Tim nè, đừng hỏi", "Nhìn chill ghê", "Dễ thương khum chịu được", "Lần này đủ wow thật", "Thích ghê á",
      "Comment dạo nhưng thật lòng", "Bảnh ơi, đăng nhiều lên đi", "Bá khí ghê",
    ],
    [
      "Bài này lên bảng tin tớ ba lần rồi", "Follow liền chứ chờ gì", "Ra đường tớ nể mỗi cậu", "Slay quá trời",
      "Ai cho cậu giỏi vậy", "Đỉnh nóc kịch trần", "Đỉnh chóp luôn", "U là trời, đẹp gì đâu", "Cái này phải share liền",
      "Mê rồi đó, chịu trách nhiệm đi", "Follow từ bài này nè", "Sao giờ mới thấy acc này", "Xỉu ngang",
      "Cho tớ xin vía với", "Ủa alo, ai cho đẹp vậy", "Real luôn, không đùa", "Lưu về máy rồi nha", "Bá khí ngút trời",
      "Slay",
    ],
    [
      "Lướt đâu cũng thấy bài này", "Tới đây từ trang thịnh hành nè", "Lưu lại để tối xem tiếp",
      "Bài này nổ rồi mọi người ơi", "Đỉnh nóc kịch trần bay phấp phới", "Ra đường tớ nể mỗi cậu",
      "Bài này đi khắp bảng tin rồi", "Ai lướt tới đây điểm danh", "Lên xu hướng là xứng đáng",
      "Tớ đã xem bài này ba lần", "Từ hôm qua tới giờ toàn thấy bài này", "Tag đứa bạn vô coi nè",
      "Bạn thân tớ gửi bài này qua đó", "Comment để khi nào nổi hơn quay lại", "Hot dữ thần",
      "Nhóm chat tớ đang bàn về bài này",
    ],
    [
      "Ai đưa bài này lên top vậy, đỉnh quá", "Lướt mạng hôm nay toàn thấy cậu",
      "Vừa mở app là gặp bài này. Mới niệm Phật cái phước tới liền", "Bài này vào lịch sử Innex rồi",
      "Share cho cả nhóm chat rồi nha", "Tớ là fan từ hồi chưa nổi nha mọi người", "Cả Innex đang nói về cậu đó",
      "Đi đâu cũng nghe nhắc bài này", "Hồi đó mới mấy trăm follower, giờ nhìn mà muốn khóc",
      "Từ fan cứng lên fan cứng nhất", "Comment ở đây để sau này kể với con cháu", "Chứng kiến lịch sử rồi mọi người ơi",
      "Bốc trúng secret thật sự", "Lên top rồi, mở tiệc thôi", "Mấy acc lớn cũng share bài này kìa",
      "Check var rồi, lên top thật nha mọi người", "Tới công chuyện rồi",
    ],
  ],
  clickbait: [
    "Xem tới cuối mà có gì đâu", "Tiêu đề một đằng, nội dung một nẻo", "Lại câu view, unfollow",
    "Câu view vượt mức pickleball rồi đó", "Biết là câu view mà vẫn bấm vào", "Mất ba phút cuộc đời",
    "Trả lại thời gian cho tớ", "Câu view lộ liễu ghê", "Ủa rồi sốc chỗ nào", "Tưởng gì, hoá ra chỉ vậy",
    "Lần sau tớ không bị lừa nữa đâu", "Tiêu đề gắt mà nội dung hiền khô", "Xem xong muốn đòi lại lượt view",
    "Dự án ma", "Ủa alo? Sốc chỗ nào", "Bạn ấy đã nói như vậy thì ok đi", "Check var đi rồi nói",
  ],
  offTrend: [
    "Gắn hashtag gì lạc quẻ vậy", "Spam hashtag hả cậu", "Trend này đâu phải chủ đề này đâu", "Gắn sai hashtag rồi kìa",
    "Hashtag một đằng, ảnh một nẻo", "Ủa liên quan gì trend vậy", "Tưởng bài về trend, vào xem hụt hẫng",
    "Ké trend hơi gượng nha",
  ],
  earlyTrend: [
    "Bắt trend nhanh dữ", "Trend mới lên đã có bài rồi", "Người đầu tiên làm trend này mà tớ thấy",
    "Trend vừa lên đã thấy cậu rồi", "Bắt trend nhanh hơn tớ lướt", "Đúng là người đi đầu xu hướng",
    "Trend nóng hổi luôn", "Tớ mới thấy trend này năm phút trước",
  ],
  lateTrend: [
    "Trend cũ rồi bà ơi", "Giờ mới bắt trend này hả", "Trend này hôm qua hot lắm", "Trend này nguội rồi cậu ơi",
    "Hôm qua mới hot, hôm nay hết rồi", "Bắt trend hơi trễ chuyến nha", "Chậm một nhịp rồi nè",
    "Thôi muộn còn hơn không",
  ],
  caption: {
    honest: [
      "Đọc mà thương ghê", "Cảm ơn cậu đã chia sẻ thật lòng", "Tớ cũng từng vậy nè", "Thích cái kiểu không màu mè này",
      "Đọc xong thấy ấm lòng", "Ai cũng có ngày mệt mà, cố lên", "Tớ đọc ba lần luôn", "Không filter mà vẫn xinh",
      "Thật lòng vậy nên mới thương", "Ôm cậu một cái nè", "Giành chùa với Phật luôn", "Nói ít hiểu nhiều",
    ],
    funny: [
      "Cười xỉu", "Tào lao bí đao mà tớ cười quá trời", "Ai cho cậu hài vậy", "Đọc caption xong cười một mình như dở",
      "Caption mặn quá trời", "Ai viết caption này, ra đây", "Chưa xem ảnh đã cười vì caption", "Mặn mòi ghê",
      "Hài vậy chắc ngoài đời vui lắm", "Ủa sao cười hoài vậy nè", "Mỏ hỗn có đào tạo", "Khó vậy cũng nghĩ ra",
    ],
    classy: [
      "Sang chảnh dữ", "Màu mè ba lá hẹ", "Sống chậm ghê ha", "Gu này tớ mê", "Sang dữ thần", "Đẹp như ảnh tạp chí",
      "Nhìn mà muốn đổi đời", "Có ai sống sang hơn cậu không", "Gu thẩm mỹ đỉnh ghê", "Thần thái này ai chịu nổi",
      "Tự hấp thụ aura bá khí của bản thân luôn hả",
    ],
  },
  topic: {
    fashion: [
      "Áo mua ở đâu vậy cậu", "Outfit này mười điểm", "Phối đồ khéo ghê", "Xin link đồ với", "Cho xin info cái váy với",
      "Phối kiểu này tớ chưa nghĩ ra luôn", "Màu này hợp cậu ghê", "Mặc gì cũng đẹp là sao", "Tủ đồ cậu chắc to lắm",
      "Mai tớ mặc y chang", "Đôi giày đó mua ở đâu vậy", "Cái túi xinh xỉu", "Học phối đồ từ cậu nè",
      "Flex nhẹ outfit mới hả", "Bộ này slay quá trời",
    ],
    food: [
      "Đói rồi đó", "Quán ở đâu chỉ tớ với", "Đăng đồ ăn giờ này? Anh nhắc em", "Nhìn thôi đã thấy ngon",
      "Mới ăn xong mà đói lại", "Đăng lúc tớ đang nhịn ăn. Hơn cả khu tự trị", "Xin địa chỉ quán gấp",
      "Tớ là nạn nhân của mấy bài đồ ăn", "Mai đi ăn liền", "Tag đứa bạn, đòi nó bao", "Giá bao nhiêu vậy cậu",
      "Món này tớ ăn rồi, ngon thật",
    ],
    travel: [
      "Cho tớ đi ké với", "Chỗ này ở đâu vậy cậu", "Đẹp như ảnh lịch", "Lưu lại để hè đi", "Muốn xách balo lên đi liền",
      "Ảnh này làm hình nền được luôn", "Đi một mình hay đi với ai vậy", "Chỗ này phải đi một lần trong đời",
      "Ghen tị ghê", "Tớ đang ngồi học mà thấy cái này", "Cho xin lịch trình với", "Nắng đẹp quá trời",
      "Đang flex chuyến đi đó hả",
    ],
    study: [
      "Học chung với cậu nè", "Ai thi chung môn này điểm danh", "Bàn học gọn ghê", "Xem xong thấy có động lực hẳn",
      "Cho xin bí kíp tập trung", "Học giỏi mà còn xinh, ai chịu nổi", "Tớ mở bài này lấy động lực nè",
      "Bàn học tớ bừa như bãi chiến trường", "Ba ngày nữa thi mà tớ chưa học chữ nào", "Học chung đi, tớ cũng đang ôn",
      "Chữ đẹp ghê", "Chúc cậu thi tốt nha",
    ],
    funny: [
      "Cười đau bụng", "Gửi cho đứa bạn thân liền", "Hài mà thật quá trời", "Xem đi xem lại vẫn cười",
      "Cười tới mức mẹ hỏi bị gì", "Hài quá xá", "Lầy hết chỗ nói", "Xem lúc nửa đêm mà cười thành tiếng",
      "Ai cũng có một đứa bạn như vầy", "Thề là cười không ngậm được miệng", "Tag bạn thân vô coi gấp",
      "Về độ lầy thì tớ phải gọi cậu bằng số điện thoại", "Hệ điều hành lỗi rồi", "Trí thông minh giản dị",
    ],
    beauty: [
      "Son màu gì vậy cậu", "Da đẹp ghê", "Chỉ tớ cách đánh mắt này với", "Thử theo liền tối nay", "Xin tên kem dưỡng",
      "Da căng bóng ghê", "Tay nghề makeup đỉnh", "Trước với sau khác ghê", "Mặt mộc cũng xinh luôn",
      "Tớ thử theo mà ra con gấu trúc", "Lưu lại học dần",
    ],
    pets: [
      "Boss cute xỉu", "Cho tớ xin bé về nuôi", "Mặt bé đáng yêu quá trời", "Mèo nhà tớ cũng y vậy", "Bé tên gì vậy cậu",
      "Nhìn mặt bé phán xét ghê", "Bé ngủ kiểu gì kỳ vậy", "Cho tớ xoa đầu bé với", "Boss nhà ai mà đáng yêu dữ",
      "Đi làm kiếm tiền nuôi boss thôi", "Bé mập ú dễ thương ghê", "Mèo nhà tớ mà thấy chắc ghen",
    ],
    life: [
      "Góc này chill ghê", "Một ngày bình yên ghê", "Xem mà muốn sống chậm lại", "Thích mấy bài đời thường của cậu",
      "Ước gì ngày nào cũng chậm vậy", "Xem bài cậu tớ thấy bình yên", "Cái đèn đó mua ở đâu vậy", "Sống vậy mới là sống",
      "Đời thường mà cuốn ghê", "Hôm nay tớ cũng y vậy", "Lưu lại làm động lực dọn phòng", "Vì sức khỏe bán rẻ đồng tiền",
    ],
  },
  skillLow: {
    photo: [
      "Ảnh hơi mờ xíu nha", "Chụp nghiêng nghiêng sao á", "Ảnh bị lóa nè", "Ảnh tối quá xíu", "Góc này dìm cậu rồi",
      "Skill issue",
    ],
    video: [
      "Video giật giật", "Dựng hơi rối mắt nha", "Âm thanh bị rè", "Cắt hơi gấp nha", "Nhạc với hình không khớp",
      "Quay rung tay quá", "Skill issue",
    ],
    talk: ["Nói nhỏ quá nghe không rõ", "Hơi run ha", "Nói hơi vấp nè", "Nói nhanh quá", "Hơi ngượng ha"],
    caption: [
      "Caption hơi lủng củng", "Đọc caption không hiểu lắm", "Caption sai chính tả kìa", "Đọc hai lần vẫn chưa hiểu",
      "Caption hơi dài dòng", "Caption cringe dữ",
    ],
  },
  skillHigh: {
    photo: [
      "Góc chụp có nghề ghê", "Ánh sáng đẹp quá", "Ảnh như chụp máy xịn", "Bố cục đẹp ghê",
      "Chụp kiểu gì mà lung linh vậy", "Màu ảnh xinh xỉu",
    ],
    video: [
      "Chuyển cảnh mượt ghê", "Dựng video xịn quá", "Dựng kiểu này đi thi được luôn", "Xem như phim ngắn",
      "Nhạc khớp từng nhịp", "Video mượt như bơ",
    ],
    talk: [
      "Nói chuyện duyên ghê", "Nghe cậu nói mà cuốn", "Nghe hoài không chán", "Giọng dễ thương ghê",
      "Ăn nói khéo quá trời",
    ],
    caption: [
      "Caption đỉnh, ai viết vậy", "Caption hay muốn chép về", "Caption chạm tới tim", "Caption có nghề",
      "Viết hay vậy ra sách đi",
    ],
  },
  type: {
    video: [
      "Xem lại năm lần rồi", "Nhạc nền tên gì vậy", "Lướt tới đây phải dừng lại liền", "Làm phần hai đi",
      "Ai còn xem tới đây giơ tay", "Lướt qua rồi lướt lại", "Đoạn cuối hay nhất", "Vừa xem vừa nhún theo nhạc",
      "Comment để quay lại xem tiếp", "Video này phải lên xu hướng", "Quay ở đâu vậy cậu",
    ],
    live: [
      "Hôm qua xem live vui ghê", "Live tiếp đi cậu", "Tiếc ghê, vào trễ không kịp xem live",
      "Live hôm qua cười muốn xỉu", "Mai mấy giờ live vậy cậu", "Live nhiều lên đi mà", "Bỏ lỡ live là tiếc cả đời",
      "Lần sau live nhớ báo nha",
    ],
    story: [
      "Ghé xem tin nè", "Tin 24h mà muốn lưu lại ghê", "Tin nay xinh ghê", "Lướt tin thấy cậu là dừng lại",
      "Xem tin xong qua đây thả tim", "Đã xem tin, đã thả tim", "Mai có tin nữa không",
    ],
    photo: [
      "Ảnh này đẹp thật", "Lưu về làm hình nền", "Ảnh có hồn ghê", "Bức này xứng đáng ghim lên đầu trang",
      "Nhìn ảnh mà vui lây",
    ],
    confess: [
      "Đọc xong ngồi im một lúc", "Ai cũng có lúc vậy mà", "Thương cậu ghê", "Viết ra được là giỏi rồi",
      "Tớ hiểu cảm giác này", "Có gì cứ kể, tụi tớ nghe nè", "Đọc mà thấy chính mình trong đó", "Nói ít hiểu nhiều",
    ],
  },
  fans: [
    "Fan cứng có mặt", "Bật thông báo rồi nha", "Ngày nào cũng đợi bài của cậu", "Thấy thông báo là chạy vô liền",
    "Đu cậu từ hồi mới lập acc", "Một ngày không thấy bài cậu là thấy thiếu", "Ủng hộ cậu dài dài nha",
    "Cậu đăng gì tớ cũng thả tim", "Có ai fan cứng giống tớ không", "Bài nào của cậu tớ cũng lưu",
    "Luôn ở đây ủng hộ cậu nha",
  ],
  anti: [
    "Lại là người này", "Unfollow cho nhẹ đầu", "Giả trân ghê", "Nổi nhờ câu view thôi mà",
    "Bình thường mà cũng nổi ha", "Tưởng gì, xem xong thất vọng", "Nhạt như nước ốc", "Ai follow nổi vậy",
    "Diễn hơi lố rồi", "Xem cho biết thôi chứ có gì đâu", "Đăng hoài, spam ghê", "Lại khoe nữa rồi",
    "Ảnh chỉnh hơi quá tay nha", "Cũng thường thôi mà", "Check var đi, chắc chỉnh ảnh", "Flex hoài",
    "Bài nào cũng y chang, NPC hả", "Cringe ghê",
  ],
  empty: "Chưa có bình luận nào.",
};

// Video ngắn
export const VIDEO_UI = { sound: "Âm thanh gốc", views: "lượt xem", watch: "Xem video" };

// Livestream. Ba tình huống mỗi buổi. Lựa chọn risk: true thì thành hay hỏng tuỳ kỹ năng Ăn nói.
// good/bad: mul = nhân điểm buổi live, rep = uy tín, mood = tâm trạng, hot = độ hot, gift = nhân tiền quà, say = dòng chat sau đó.
export const LIVE = {
  start: "Cậu đang phát trực tiếp",
  chatter: [
    "Chào cả nhà", "Mới vào nè", "Thả tim nè", "Live lâu lâu nha", "Ủa có tiếng không", "Ghé chơi nè",
    "Hôm nay live gì vậy", "Xinh quá", "Tim tim tim", "Đang ăn cơm vừa xem", "Ai từ trang thịnh hành qua điểm danh",
    "Hello hello", "Nghe rõ nè", "Ủa mới live hả", "Bật thông báo mà giờ mới thấy", "Lần đầu vô live nè",
    "Ai từ bảng tin qua điểm danh", "Hôm nay xinh ghê", "Tiếng nhỏ quá cậu ơi", "Cho xin tên bài nhạc nền",
    "Chào từ Đà Nẵng", "Hà Nội có mặt", "Sài Gòn có mặt", "Đang học bài mà lén vô xem", "Live tới khuya đi",
    "Thả tim mỏi tay luôn", "Đọc tên tớ với", "Đọc comment tớ đi mà", "Cười dễ thương ghê", "Haha", "Ủa lag hả",
    "Hết lag rồi nè", "Cậu đang ăn gì đó", "Mai live tiếp không", "Hóng hóng", "Fan cứng có mặt",
    "Ai còn thức điểm danh", "Đang nằm trên giường xem nè", "Chill ghê", "Bảnh ơi chào nha", "Ok sốp", "Bá khí ghê",
    "Slay quá",
  ],
  gifts: [{ name: "trái tim", v: 1000 }, { name: "ly trà sữa", v: 5000 }, { name: "bó hoa", v: 10000 }, { name: "vương miện", v: 50000 }],
  giftLine: "tặng {n} {gift}",
  joinLine: "vừa vào xem",
  events: [
    { id: "ask", text: "@{fan}: Chỉ tớ {ask} với", choices: [
      { label: "Trả lời thật kỹ", risk: true, good: { mul: 1.25, rep: 2, say: "Hay quá, ghi chép liền" }, bad: { mul: 0.95, mood: -3, say: "Nói gì loạn xạ vậy" } },
      { label: "Hẹn làm video riêng", good: { mul: 1.05, say: "Đợi video nha" } },
    ] },
    { id: "troll", text: "@{anti}: Live chán thế, ai xem nổi", choices: [
      { label: "Đáp lại cho hài", risk: true, good: { mul: 1.3, hot: 6, say: "Đáp hay quá cười xỉu" }, bad: { mul: 0.85, mood: -5, say: "Ơ, quê ghê" } },
      { label: "Lờ đi, nói tiếp", good: { mul: 1, rep: 1, say: "Kệ nó đi cậu" } },
      { label: "Cãi tay đôi", good: { mul: 1.1, hot: 12, rep: -4, mood: -4, say: "Có biến, hóng hóng" } },
    ] },
    { id: "slip", text: "Cậu lỡ miệng chê quán trà sữa đầu ngõ dở tệ. Chat bắt đầu nhao lên.", choices: [
      { label: "Xin lỗi liền", good: { mul: 0.95, rep: 2, mood: -2, say: "Biết sai là được" } },
      { label: "Đùa cho qua", risk: true, good: { mul: 1.15, say: "Thôi tha cho đó" }, bad: { mul: 0.8, rep: -3, say: "Đùa vậy mà cũng đùa" } },
      { label: "Chê thêm cho đã", good: { mul: 1.1, hot: 10, rep: -5, say: "Ủa căng vậy" } },
    ] },
    { id: "sing", text: "@{fan} tặng 10 ly trà sữa, xin cậu hát một bài", choices: [
      { label: "Hát luôn", risk: true, good: { mul: 1.3, gift: 2, say: "Hát hay vậy trời" }, bad: { mul: 1.05, mood: -4, say: "Lệch tông mà vẫn thương" } },
      { label: "Cảm ơn, hẹn hôm khác", good: { mul: 1, gift: 1.2, say: "Hứa rồi đó nha" } },
    ] },
    { id: "lag", text: "Mạng lag, hình đứng mất năm giây. Người xem bắt đầu thoát.", choices: [
      { label: "Kể chuyện giữ chân", risk: true, good: { mul: 1.1, say: "Kể tiếp đi cậu" }, bad: { mul: 0.8, say: "Lag quá, thoát đây" } },
      { label: "Tắt mở lại live", good: { mul: 0.85, say: "Vào lại rồi nè" } },
    ] },
    { id: "crush", text: "@{fan}: Cậu có người yêu chưa?", choices: [
      { label: "Bí mật nha", good: { mul: 1.05, say: "Úi úi có gì đó" } },
      { label: "Đang ế, ai nhận không", risk: true, good: { mul: 1.2, hot: 5, say: "Tớ nhận tớ nhận" }, bad: { mul: 0.95, mood: -3, say: "Thôi khỏi nha" } },
      { label: "Hỏi chuyện khác đi", good: { mul: 0.95, rep: 1, say: "Ok ok" } },
    ] },
    { id: "copy", text: "@{anti}: Nội dung này giống hệt bên @trum.ca.khia", choices: [
      { label: "Nhận là lấy cảm hứng", good: { mul: 1, rep: 3, say: "Thật thà vậy là quý" } },
      { label: "Chối phăng", risk: true, good: { mul: 1.05, say: "Chắc trùng hợp thôi" }, bad: { mul: 0.85, rep: -5, say: "Có ảnh so sánh đây nè" } },
      { label: "Lờ đi", good: { mul: 0.95, say: "Im lặng là đồng ý hả" } },
    ] },
    { id: "kol", text: "@linh.mac.gi vào live, rủ cậu chơi thử thách năm giây", choices: [
      { label: "Chơi luôn", risk: true, good: { mul: 1.35, hot: 8, say: "Hai người này lầy ghê" }, bad: { mul: 1, mood: -3, say: "Xịt keo luôn" } },
      { label: "Hẹn live chung hôm khác", good: { mul: 1.05, say: "Hóng live chung" } },
    ] },
  ],
  ask: {
    fashion: "cách phối áo khoác", food: "cách làm món hôm trước", travel: "chỗ chụp ảnh đẹp", study: "cách học thuộc nhanh",
    funny: "cách nghĩ ra trò hài", beauty: "cách đánh son cho đều", pets: "cách cho mèo uống thuốc", life: "cách dọn phòng cho gọn",
  },
  ok: "Đáp khéo ghê!", fail: "Hơi hỏng rồi...",
  end: "Kết thúc", ended: "Buổi live kết thúc", gifts: "tiền quà", peak: "người xem cao nhất",
  leaveAsk: "Kết thúc live sớm? Tình huống chưa xử lý sẽ làm buổi live kém đi.",
};

// Thư khi mở loại bài mới.
export const UNLOCK_MAIL = {
  video: { at: 500, from: "Innex", title: "Đã mở video ngắn!", body: "Chúc mừng cậu chạm 500 follower! Giờ đăng được video ngắn (2 năng lượng). Video dễ nổ nhất nhưng cũng dễ chìm nhất, dựa vào kỹ năng Dựng video." },
  live: { at: 1000, from: "Innex", title: "Đã mở livestream!", body: "1K follower rồi! Livestream tốn cả 3 năng lượng: người xem tặng quà ra tiền, và sẽ có tình huống bất ngờ cần cậu xử lý. Ăn nói càng giỏi càng dễ đáp khéo." },
};
