// Kết thúc mùa, chơi tiếp / chơi lại có thưởng, bộ sưu tập kết thúc (Phiên 5). File này chỉ có chữ và số.
//
// Mỗi kết thúc:
//   title  tên kết thúc · head: dòng tít kiểu bản tin · desc: đoạn kể ngắn · how: gợi ý cách gặp (hiện ở ô còn khoá)
//   art    hình pixel 12×12 trong END_ART · color: màu thẻ
// Chữ trong câu: {name} tên cậu · {handle} tên tài khoản · {followers} số follower
//
// Luật chọn kết thúc (máy chạy ở js/season.js):
//   Giữa mùa: uy tín về 0 → Bị tẩy chay · tâm trạng chạm đáy → bạn thân nhắn, chọn nghỉ hẳn → Bỏ mạng sống chill
//   Đêm trao giải (Chương 4): lời phát biểu chọn kết thúc
//   Hết ngày 60: 1M follower + uy tín từ 60 → Idol quốc dân · có thương hiệu + từ 1 tỷ → Bà chủ
//     · từ 100K follower mà uy tín dưới 30 → Ngôi sao drama · còn lại → Ngôi sao đang lên

export const ENDING_RULES = { season: 60, starF: 1000000, starRep: 60, bossMoney: 1000000000, dramaF: 100000, dramaRep: 30, burnMood: 15, burnGap: 8 };

export const ENDINGS = {
  quocdan: {
    title: "Idol quốc dân", art: "crown", color: "#ffd25a",
    head: "Cả mạng gọi tên {name}",
    desc: "Một triệu người theo dõi, và họ tin cậu. Cậu nổi vì cậu là chính mình.",
    how: "1M follower, uy tín từ 60 trở lên.",
  },
  bachu: {
    title: "Bà chủ", art: "bag", color: "#5ab88a",
    head: "Tiệm nhà {name} cán mốc tiền tỷ",
    desc: "Cậu không chỉ đăng bài, cậu làm chủ. Thương hiệu riêng chạy đều, tiền về đều.",
    how: "Có thương hiệu riêng và từ 1 tỷ trong ví.",
  },
  drama: {
    title: "Ngôi sao drama", art: "mega", color: "#ff5e7e",
    head: "@{handle}: cái tên ồn ào nhất năm",
    desc: "Ai cũng biết tên cậu, nhưng nửa số đó vào để chửi. Hot thì hot thật, mà mệt cũng mệt thật.",
    how: "Follower cao mà uy tín dưới 30.",
  },
  taychay: {
    title: "Bị tẩy chay", art: "broken", color: "#8a8494",
    head: "Cộng đồng mạng quay lưng với @{handle}",
    desc: "Uy tín về 0. Bài nào đăng lên cũng chỉ toàn bình luận đòi xin lỗi. Tài khoản tạm ẩn.",
    how: "Để uy tín rơi về 0.",
  },
  chill: {
    title: "Bỏ mạng sống chill", art: "cloud", color: "#7ac0e8",
    head: "@{handle} tạm biệt Innex",
    desc: "Cậu tắt app, ngủ đủ tám tiếng, ăn cơm nhà. Follower vẫn còn đó, mà lòng nhẹ tênh.",
    how: "Tâm trạng chạm đáy rồi chọn nghỉ.",
  },
  danglen: {
    title: "Ngôi sao đang lên", art: "star", color: "#b48cff",
    head: "@{handle} khép lại mùa đầu tiên",
    desc: "Chưa tới đỉnh, nhưng {followers} người đang chờ bài tiếp theo của cậu. Mùa sau sẽ khác.",
    how: "Hết 60 ngày mà chưa gặp kết thúc nào khác.",
  },
};
export const ENDING_ORDER = ["quocdan", "bachu", "drama", "taychay", "chill", "danglen"];

export const ENDING_UI = {
  kicker: "Kết thúc · Ngày {d}",
  newOne: "Mới mở khoá!",
  stats: { followers: "follower", rep: "uy tín", money: "trong ví", posts: "bài đã đăng" },
  chapters: "Đã qua: {list}",
  noChapter: "Chưa mở chương truyện nào",
  keep: "Chơi tiếp @{handle}",
  keepNote: "Mùa đã xong, chơi tiếp bao lâu cũng được. Kết thúc nào chưa gặp vẫn mở được.",
  keepBan: "Xin lỗi công khai rồi chơi tiếp",
  keepBanNote: "Uy tín về lại 15, tài khoản mở lại.",
  keepChill: "Nghỉ xong rồi, quay lại",
  keepChillNote: "Tâm trạng về lại 70.",
  again: "Chơi lại có thưởng",
  againNote: "Tài khoản mới giữ một nửa cấp kỹ năng: {list}.",
  againAsk: "Chơi lại từ đầu?",
  againWarn: "Tài khoản @{handle} sẽ mất hẳn. Kết thúc đã gặp vẫn còn trong bộ sưu tập.",
  againGo: "Chơi lại",
  album: "Bộ sưu tập kết thúc",
  albumN: "Bộ sưu tập ({n}/{total})",
  albumLine: "Đã gặp {n}/{total} kết thúc. Chụp màn hình khoe bạn bè nha!",
  locked: "???",
  firstBy: "Lần đầu: @{handle} · ngày {d}",
  times: "Gặp {n} lần",
  bonusSetup: "Thưởng chơi lại: kỹ năng bắt đầu từ {list}.",
  seasonCal: "Ngày {d}: ngày cuối mùa. Ngủ xong đêm nay là ra kết thúc theo chỉ số.",
  seasonDone: "Mùa đầu đã xong. Kết thúc: {title}.",
  sleepGrind: "Cày {n} ngày liền rồi. Mai còn cày hết sức là tâm trạng tụt.",
  sleepLast: "Đêm cuối mùa! Ngủ xong là biết kết thúc.",
};

// Màu cho hình pixel kết thúc (giống ITEM_PAL, thêm m xám, v tím).
export const END_PAL = { k: "#2d2a32", w: "#ffffff", p: "#ff7aa0", r: "#e0435c", y: "#ffd25a", o: "#f29a3d", b: "#6fa8e8",
  g: "#5aa85a", a: "#4bb8d6", m: "#8a8494", v: "#b48cff" };

export const END_ART = {
  crown:  ["............", ".k...kk...k.", "kyk.kyyk.kyk", "kyykyyyykyyk", "kyyyyyyyyyyk", "kyyryyyyryyk",
           "kyyyyppyyyyk", "kyyyyyyyyyyk", "kkkkkkkkkkkk", "kyyyyyyyyyyk", "kkkkkkkkkkkk", "............"],
  bag:    ["....kkkk....", "...k....k...", ".kkkkkkkkkk.", ".kggggggggk.", ".kggwwwwggk.", ".kggwgggggk.",
           ".kggwwwwggk.", ".kggggggwgk.", ".kggwwwwggk.", ".kggggggggk.", ".kkkkkkkkkk.", "............"],
  mega:   ["............", ".........kk.", "......kkkrk.", "...kkkrrrrk.", "kkkrrrrrrrk.", "kwkrrrrrrrk.",
           "kwkrrrrrrrk.", "kkkrrrrrrrk.", "..kkkkrrrrk.", "..kk..kkkrk.", "..kk.....kk.", "............"],
  broken: ["............", ".kkk....kkk.", "kmmmk..kmmmk", "kmmmmkkmmmmk", "kmmmmkmmmmmk", "kmmmmmkmmmmk",
           ".kmmmkmmmmk.", "..kmmmkmmk..", "...kmkmmk...", "....kkmk....", ".....kk.....", "............"],
  cloud:  ["............", "........a...", "....kkkk.a..", "...kwwwwk...", ".kkkwwwwwkk.", "kwwwwwwwwwwk",
           "kwwwwwwwwwwk", ".kkkkkkkkkk.", "............", "..b...b...b.", ".b...b...b..", "............"],
  star:   [".....kk.....", "....kvvk....", "....kvvk....", "kkkkkvvkkkkk", "kvvvvvvvvvvk", ".kvvvvvvvvk.",
           "..kvvvvvvk..", "..kvvvvvvk..", ".kvvvkkvvvk.", ".kvvk..kvvk.", ".kkk....kkk.", "............"],
};
