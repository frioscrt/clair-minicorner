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
  video:   { name: "Video ngắn",  energy: 2, base: 1.6, reach: 1.5,  skill: ["video"], unlock: 500, soon: true, note: "Mở ở 500 follower" },
  live:    { name: "Livestream",  energy: 3, base: 2.2, reach: 1.8,  skill: ["talk"], unlock: 1000, soon: true, note: "Mở ở 1K follower" },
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
  fashion: ["Mặc lại đồ cũ mà như đồ mới, ai hiểu không", "Outfit hôm nay chấm mấy điểm nè", "Tủ đồ đầy mà sáng nào cũng không có gì mặc"],
  food: ["Ăn xong mới nhớ ra chưa chụp", "Quán này ngon mà ít người biết, giữ bí mật giùm tớ", "Lần thứ ba thử làm bánh, lần này cháy ít hơn", "Ăn hết hộp kem lúc 2h sáng. +1 máy hối hận trong em"],
  travel: ["Dậy 4h sáng chỉ để thấy cảnh này, đáng", "Đi lạc mà lại gặp chỗ đẹp", "Cuối tuần trốn khỏi thành phố một chút"],
  study: ["Còn 3 chương mà đã 11h đêm", "Bàn học sạch được đúng 1 ngày", "Ai thi chung môn này điểm danh", "Đi thi quên thẻ sinh viên. Cạn phước thật rồi"],
  funny: ["Tớ mà đi thi hài chắc rớt từ vòng gửi xe", "Mẹ: con ra đây mẹ nhờ tí. Tí của mẹ: 2 tiếng", "Hôm nay không có gì vui, nên tớ tự làm trò", "Bị gọi tên lên bảng mà chưa học bài. Xịt keo luôn"],
  beauty: ["Son mới mua, màu ngoài đời khác màu trên mạng xíu", "Skincare 10 bước nhưng tớ chỉ làm 2", "Trang điểm xong thì hết giờ đi học"],
  pets: ["Boss nhà tớ đòi ăn lúc 5h sáng", "Mèo ngồi lên bàn phím, gửi luôn tin nhắn", "Nó nhìn tớ như tớ vừa làm gì sai"],
  life: ["Một buổi sáng chậm rãi hiếm hoi", "Dọn phòng xong thấy cuộc đời có ý nghĩa hơn", "Trời mưa, ở nhà, ly cacao, đủ rồi"],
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
  7: { from: "Innex", title: "Sắp có: video ngắn", body: "Video ngắn mở ở 500 follower, livestream mở ở 1K. Hai loại này sẽ có trong bản cập nhật tới." },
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

// App chưa có nội dung.
export const SOON = {
  vi:   { title: "Ví đang khoá", lines: ["Tiền từ deal nhãn hàng sẽ về đây.", "Hiện có: {money}đ. Nghèo nhưng vui."], note: "Mở ở bản cập nhật tiền + cửa hàng" },
  shop: { title: "Shop đang nhập hàng", lines: ["Váy, đèn ring, máy ảnh xịn... đang trên đường giao.", "Chưa mua được, đỡ thành nạn nhân của mua sắm."], note: "Mở ở bản cập nhật tiền + cửa hàng" },
  sound: "Âm thanh: sắp có",
};

export const HOME_HINTS = {
  trendUp: "{tag} đang lên",
  noTrend: "Chưa có trend mới",
};
