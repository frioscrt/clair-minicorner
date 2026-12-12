// Khung nhiệm vụ (Đợt 4, phiên 4.1). Chỉ có dữ liệu + phép tính, không đụng màn hình: game nào cũng nhập được.
// Clair chốt 07/12: người giao việc là chính Lina (Lina tự nghĩ ra việc), có main quest theo cấp và nhiệm vụ ngày;
// chuỗi đếm tổng số ngày làm xong nhiệm vụ ngày, cứ đủ 7 ngày thì có một quà lớn.
// Ván cũ (Clair chọn 07/12): main quest các cấp đã qua tự xong, tặng một lần quà bù gộp; cấp hiện tại vẫn làm như thường.
//
// Một nhiệm vụ: { id, kind: "main" | "daily", lv (main: cấp mở), steps: [bước], reward: { coins, fans, fabric?: { loại: n } } }.
// Một bước: { on: loại việc, match: { khoá: giá trị | [các giá trị] }, n: số lần (mặc định 1), aim: chỗ chỉ đường }.
//   on là loại việc game báo qua report(): "go" (tới chỗ, có place), "talk" (nói chuyện, có npc), "use" (chạm vật, có spot, place),
//   "post" (đăng bài), "shoot" (buổi chụp với Kai), "duel" (trận Runway, có win), "dig" (lục giá), "buy" (mua đồ), "sew" (may), ...
//   aim: { place, x? , spot? } hoặc { npc } (đi tìm NPC đó) hoặc { npc: "any" } (người gần nhất); game tự đổi ra mũi tên.
// Chữ của nhiệm vụ (tên, suy nghĩ của Lina, từng bước) nằm ở song/chu-nhiem-vu.js theo id.
//
// Ván lưu: quests = { done: [id main đã xong], cur: { id, step, n } | null, daily: { day, seen, list: [{ id, step, n, done }] } | null,
//   streak: { n: tổng ngày đã xong nhiệm vụ ngày, last: ngày gần nhất được tính, big: số quà lớn đã nhận }, v: 1 }.

// ---------- main quest ----------
// Cấp 1 = Chapter 1 "Hello, Port Lumi" (Clair duyệt thoại 07/12, bản chốt ở thư mục dự án fashionista/chapter-1/nhap-chapter-1.md).
// Truyện 3 ngày, các việc nối nhau: xong việc này Lina mới nghĩ ra việc sau (nextMain lấy việc đầu chưa xong mà điều kiện đúng).
// Giữ id lv1Mira…lv1Post của chuỗi 4.2 để ván đang chơi dở đi tiếp được.
// guest: NPC đứng ở chỗ đó trong lúc làm bước này (ngoài giờ giấc thường), chạm vào để nói chuyện.
// aim.slot: đồ đạc trong căn hộ (song/noi-that.js), game tự đổi ra chỗ đứng.
// when: điều kiện để Lina nghĩ ra việc này (song/chuyen.js, check). side: việc phụ chạy song song với việc chính
//   (Chapter 1: đấu lại Coco khi thua). after / afterWin / afterLose: cảnh thoại diễn ra ngay khi xong bước (chữ ở chu-chuyen.js: scene).
// Thưởng là số tạm, chờ Clair duyệt.
// 09/12 (Clair): NPC không tự nói khi Lina vừa tới khu. Cảnh có NPC chờ Lina chạm người đó (game vẽ dấu "!" trên đầu):
//   quiet: bước "talk" mà chạm người đó thì chỉ diễn cảnh after, không nói câu chào thường trước.
//   pre: cảnh diễn ngay trước khi việc của bước bắt đầu (bấm Đấu ở Runway, vào phiên đấu giá), một lần (game ghi cờ "pre_<cảnh>").
//   Margaret (Chapter 2 Đoạn 4) đứng ở MARG_X trên phố Vintage Market trong lúc làm bước đó, chạm cô ấy = use "margaret".
export const MARG_X = 796;
//   owner: chủ tiệm nhỏ nói lần đầu khi Lina chạm quầy / chủ tiệm (không còn nói ngay lúc bước vào). OWNER_GO = chỗ đứng trước quầy.
export const OWNER_GO = 740;
export const MIRA_HOME_X = 96;   // chỗ Mira đứng trong căn hộ, cạnh cửa
const MIRA_HOME = { npc: "mira", place: "home", x: MIRA_HOME_X };
// C6.3 Chapter 6 Đoạn 2: chỗ đứng của Vivi (cạnh quầy vé) và Bella (trước tường PHOTO WALL) trên quảng trường Fashion Week, giờ có mặt
export const C6_VIVI_X = 1012, C6_BELLA_X = 300, C6_SQ_FROM = 9 * 60, C6_SQ_TO = 20 * 60;
// C6.3 phần 2: bộ sưu tập Port Lumi theo thứ tự ô trên bảng ghim (MAIN STREET · VINTAGE MARKET · BOHO BEACH · GLASS OFFICE · NEON Y2K · ?)
//   và việc phụ cho bản vẽ từng món; giờ Kai chờ chụp lookbook; giờ "đêm" để vẽ món thứ sáu
export const PL_CODES = ["bow/plBow", "top/plBlouse", "skirt/plSkirt", "other/plJacket", "shoes/plBoots", "dress/plLighthouse"];
export const PL_QUESTS = ["c6PcMira", "c6PcHazel", "c6PcWillow", "c6PcIvy", "c6PcMomo"];
export const C6_LOOK_FROM = 17 * 60, C6_LOOK_TO = 19 * 60, PL_NIGHT = 20 * 60;
export const MAIN = [
  // Đoạn 1: Mira gõ cửa → thay đồ (Mira đứng xem rồi nói một câu) → ăn sáng với Mira ở Lumis Café
  { id: "lv1Mira", kind: "main", lv: 1, reward: { coins: 50, fans: 20 },
    steps: [
      { on: "talk", match: { npc: "mira" }, guest: MIRA_HOME, aim: { place: "home", x: MIRA_HOME_X } },
      { on: "dress", guest: MIRA_HOME, aim: { place: "home", slot: "wardrobe" }, after: "c1Dressed" },
      { on: "talk", match: { npc: "mira" }, aim: { npc: "mira" } },
    ] },
  // Đoạn 2: Madame Rose
  { id: "lv1Rose", kind: "main", lv: 1, reward: { coins: 100, fans: 30 },
    steps: [
      { on: "talk", match: { npc: "rose" }, aim: { npc: "rose" } },
      { on: "dig", match: { place: "boutique" }, aim: { place: "boutique", x: 122 } },
    ] },
  // Đoạn 3: Kai (Lina có câu đáp; chụp xong Kai nói thêm)
  { id: "lv1Kai", kind: "main", lv: 1, reward: { coins: 100, fans: 40 },
    steps: [
      { on: "talk", match: { npc: "kai" }, aim: { npc: "kai" } },
      { on: "shoot", aim: { npc: "kai" }, after: "c1KaiShot" },
    ] },
  // Đoạn 4: bài đăng đầu (xong thì Coco bình luận rồi nhắn tin: TRIGGERS c1Coco ở chuyen.js)
  { id: "lv1Post", kind: "main", lv: 1, reward: { coins: 200, fans: 60 },
    steps: [
      { on: "post" },
    ] },
  // Đoạn 5: Lumi Runway. Thua cũng qua việc này (tối vẫn về ngủ), nhưng chapter chưa xong tới khi thắng (c1Rematch).
  { id: "c1Coco", kind: "main", lv: 1, reward: { coins: 50, fans: 30 }, when: { flag: "convo_coco1" },
    steps: [
      { on: "go", match: { place: "runway" }, aim: { place: "runway", x: 230 } },
      { on: "duel", match: { rival: "coco" }, aim: { place: "runway", x: 230 }, pre: "c1Judges", afterWin: "c1CocoWin", afterLose: "c1CocoLose" },
    ] },
  // Đoạn 6: về nhà chạm giường ngủ
  { id: "c1Sleep", kind: "main", lv: 1, reward: { coins: 30, fans: 10 }, think2: { when: { flag: "lost_coco", notFlag: "beat_coco" }, key: "thinkLost" },
    steps: [
      { on: "go", match: { place: "home" }, aim: { place: "home", x: 200 } },
      { on: "sleep", aim: { place: "home", slot: "bed" } },
    ] },
  // Đoạn 7: sáng ngày 2 Mira nhắn hỏi thu nhập (TRIGGERS c1Income), xong thì mở làm thêm; tìm tin tuyển, nhắn Mira nhận ca
  { id: "c1Income", kind: "main", lv: 1, reward: { coins: 50, fans: 20 }, when: { flag: "jobsOpen" },
    steps: [
      { on: "hire" },
      { on: "msg", match: { id: "book" } },
    ] },
  // thua Coco: hôm sau đấu lại, thua nữa thì hôm sau nữa, tới khi thắng (việc phụ, không chặn ngày 3)
  { id: "c1Rematch", kind: "main", lv: 1, side: true, reward: { coins: 50, fans: 30 },
    when: { flag: "lost_coco", notFlag: "beat_coco", dayAfter: "lost_coco", done: "c1Sleep" },
    steps: [
      { on: "duel", match: { rival: "coco", win: true }, aim: { place: "runway", x: 230 }, afterWin: "c1CocoWin", afterLose: "c1CocoLose" },
    ] },
  // Đoạn 8: ngày 3, ca đầu ở quán Mira → mua một món ở Lumi Boutique → thay đồ → đăng bài
  { id: "c1Shift", kind: "main", lv: 1, reward: { coins: 0, fans: 20 }, when: { dayAfter: "c1Booked" },
    steps: [
      { on: "shift", match: { job: "cafe" }, aim: { place: "street", x: 856 }, after: "c1Paid" },
    ] },
  { id: "c1Shop", kind: "main", lv: 1, reward: { coins: 100, fans: 50 },
    steps: [
      { on: "buy", match: { place: "boutique" }, aim: { place: "boutique", x: 122 }, after: "c1RoseBuy" },
      { on: "dress" },
      { on: "post" },
    ] },
  // ---------- Cấp 2 = Chapter 2 "Old Things, New Eyes" (Clair duyệt thoại 08/12, bản chốt ở thư mục dự án fashionista/chapter-2/nhap-chapter-2.md) ----------
  // C2.3 phần 1 (Clair chọn 07/12): dựng Đoạn 2–8. Đoạn 9 (sạp vải Wren, L.5) làm 08/12. Đoạn 1 chèn trước Đoạn 2 (08/12, sau 5.1/5.2/L.3).
  // Đoạn 1: lên cấp 2, Lina nghĩ → Mira nhắn (TRIGGERS c2Menu), Lina chạm "Tớ tới liền!" → gặp Mira ở quầy trong Lumis Café (Mira đứng quầy 7:00–15:00)
  //   → gọi một món (Mira đưa thêm croissant vào túi, game tặng ở cảnh c2Croissant) → uống/ăn một món trong túi cho icon buff hiện (bước thêm, TẠM)
  { id: "c2Menu", kind: "main", lv: 2, reward: { coins: 40, fans: 20 },
    steps: [
      { on: "msg", match: { id: "menu" } },
      { on: "talk", match: { npc: "mira", place: "cafein" }, aim: { place: "cafein", x: 490 } },   // 490 = MIRA_X, 436 = CF_ORDER ở song/trong-quan.js
      { on: "order", aim: { place: "cafein", x: 436 }, after: "c2Croissant" },
      { on: "eat" },
    ] },
  // Đoạn 2: Vintage Market, gặp Hazel ở sạp (thứ Hai chợ nghỉ: chờ ngày chợ mở) → Velvet Attic → Tick Tock Shoes → mua một món vintage
  { id: "c2Hazel", kind: "main", lv: 2, reward: { coins: 60, fans: 30 }, when: { weekday: [1, 2, 3, 4, 5, 6] },
    steps: [
      { on: "go", match: { place: "vmarket" }, aim: { place: "vmarket", x: 200 }, after: "c2Market" },
      { on: "talk", match: { npc: "hazel" }, aim: { npc: "hazel" } },
    ] },
  { id: "c2Shops", kind: "main", lv: 2, reward: { coins: 80, fans: 40 },
    steps: [
      { on: "owner", match: { place: "vclothes" }, aim: { place: "vclothes", x: OWNER_GO }, after: "c2Yena" },
      { on: "owner", match: { place: "vshoes" }, aim: { place: "vshoes", x: OWNER_GO }, after: "c2Daizy" },
      { on: "buy", match: { place: ["vclothes", "vshoes"] } },   // câu Lina nghĩ sau món đầu tiên = think của c2Margaret
    ] },
  // Đoạn 4: ra phố gặp Margaret (xong thì Margaret đăng Innex, Mira nhắn: TRIGGERS c2Marg) → Lumi Runway
  { id: "c2Margaret", kind: "main", lv: 2, reward: { coins: 30, fans: 20 },
    steps: [
      { on: "use", match: { spot: "margaret", place: "vmarket" }, aim: { place: "vmarket", x: MARG_X }, after: "c2Margaret" },
    ] },
  { id: "c2Duel", kind: "main", lv: 2, reward: { coins: 60, fans: 40 }, when: { flag: "convo_marg" },
    steps: [
      { on: "go", match: { place: "runway" }, aim: { place: "runway", x: 230 } },
      { on: "duel", match: { rival: "margaret" }, aim: { place: "runway", x: 230 }, afterWin: "c2MargWin", afterLose: "c2MargLose" },
    ] },
  // thua Margaret: hôm sau đấu lại tới khi thắng (như Coco)
  { id: "c2Rematch", kind: "main", lv: 2, side: true, reward: { coins: 50, fans: 30 },
    when: { flag: "lost_margaret", notFlag: "beat_margaret", dayAfter: "lost_margaret" },
    steps: [
      { on: "duel", match: { rival: "margaret", win: true }, aim: { place: "runway", x: 230 }, afterWin: "c2MargWin", afterLose: "c2MargLose" },
    ] },
  // Đoạn 5: phiên đấu giá đầu tiên với Hazel (trả giá hay bỏ đều tính là xong)
  { id: "c2Auction", kind: "main", lv: 2, reward: { coins: 60, fans: 30 },
    steps: [
      { on: "go", match: { place: "auction" }, aim: { place: "auction" } },
      { on: "auction", aim: { place: "auction" }, pre: "c2AuHall", afterWin: "c2AuWin", afterLose: "c2AuLose" },
    ] },
  // Đoạn 6: Madame Rose nhận Lina làm ca chiều ở Lumi Boutique (nhận ca trong app Làm thêm / nhắn Rose)
  { id: "c2Rose", kind: "main", lv: 2, reward: { coins: 40, fans: 20 },
    steps: [
      { on: "talk", match: { npc: "rose" }, aim: { npc: "rose" } },
      { on: "book", match: { job: "boutique" } },
    ] },
  // Đoạn 7–8: sáng hôm ca đầu Hazel nhắn nhờ trông sạp (lựa chọn: TRIGGERS c2Sos) → ca đầu → Rose trả lương, nhắc căn nhà ở Maple Lane
  { id: "c2Shift", kind: "main", lv: 2, reward: { coins: 0, fans: 30 }, when: { dayAfter: "book_boutique" },
    steps: [
      { on: "shift", match: { job: "boutique" }, aim: { place: "boutique", x: 122 }, after: "c2Paid" },
    ] },
  // Đoạn 9 (L.5, 08/12): lần tới sang Vintage Market, Hazel giới thiệu Wren ở sạp vải mới → ghé sạp (mua hay không tuỳ người chơi)
  { id: "c2Wren", kind: "main", lv: 2, reward: { coins: 50, fans: 30 }, when: { weekday: [1, 2, 3, 4, 5, 6] },
    steps: [
      { on: "talk", match: { npc: "hazel" }, aim: { npc: "hazel" }, quiet: true, after: "c2WrenMeet" },
      { on: "go", match: { place: "wren" }, aim: { place: "vmarket", x: 402 }, after: "c2WrenIn" },
    ] },
  // ---------- Cấp 3 = Chapter 3 "Barefoot Days" (Clair duyệt thoại 08/12, bản chốt ở cot-truyen/nhap-chapter-3.md) ----------
  // C3.3 phần 1 (08/12): Đoạn 1–5. Phần 2 (phiên sau): nhận ca + ca đầu ở quầy nước ép (cuối Đoạn 4, Đoạn 6). Phần 3: Đoạn 7–9.
  // Chapter 3 chỉ xong khi có Đoạn 9 (c3Sunset, phần 3): trước đó Lina ở cấp 3, không lỡ đoạn nào (xem CHAPTERS ở song/chuyen.js).
  // Đoạn 1: sáng hôm sau cảnh mở đầu (cờ op3) Lina thức dậy mệt → 9:00 Lina nhắn nhầm "chúc ngủ ngon", Mira nhắn (TRIGGERS c3Tired) → tới Boho Beach
  { id: "c3Tired", kind: "main", lv: 3, reward: { coins: 30, fans: 20 }, when: { flag: "op3" },
    steps: [
      { on: "msg", match: { id: "tired" } },
      { on: "go", match: { place: "bbeach" }, aim: { place: "bbeach", x: 200 } },
    ] },
  // Đoạn 2: Willow (chòi 10:00–17:00, Chủ nhật từ 12:00; nói ở chỗ khác cũng tính) → ngồi nghe sóng với Willow (màn mờ, đồng hồ +30 phút) → đào rương → quay lại chạm Willow
  { id: "c3Willow", kind: "main", lv: 3, reward: { coins: 60, fans: 30 },
    steps: [
      { on: "talk", match: { npc: "willow" }, aim: { npc: "willow" } },
      { on: "sit", aim: { npc: "willow" }, after: "c3Sat" },
      { on: "chest", aim: { chest: true } },
      { on: "talk", match: { npc: "willow" }, aim: { npc: "willow" }, quiet: true, after: "c3Dug" },   // 09/12 (Cle): đào xong quay lại chạm Willow (có "!") mới ra thoại
    ] },
  // Đoạn 3: Driftwood (cô Marisol) → Sandy Toes (Kiki) → mua một món ở tiệm nào cũng được
  { id: "c3Shops", kind: "main", lv: 3, reward: { coins: 80, fans: 40 },
    steps: [
      { on: "owner", match: { place: "bclothes" }, aim: { place: "bclothes", x: OWNER_GO }, after: "c3Marisol" },
      { on: "owner", match: { place: "bshoes" }, aim: { place: "bshoes", x: OWNER_GO }, after: "c3Kiki" },
      { on: "buy", match: { place: ["bclothes", "bshoes"] }, after: "c3Bought" },
    ] },
  // Đoạn 4: quầy nước ép (Coral 9:00–18:00) → gọi một món → Coral rủ đứng quầy buổi sáng (cảnh) → nhận ca (phần 2, 08/12):
  // nhắn Coral xin ca sáng mai trong Tin nhắn, như ca ở quán Mira. Tin tuyển + nút xin ca của Coral chỉ hiện từ bước này (index.html jobShown).
  { id: "c3Coral", kind: "main", lv: 3, reward: { coins: 50, fans: 30 },
    steps: [
      { on: "talk", match: { npc: "coral" }, aim: { npc: "coral" } },
      { on: "order", match: { bar: "juice" }, aim: { place: "bbeach", x: 1440 }, after: "c3CoralJob" },
      { on: "book", match: { job: "juice" } },
    ] },
  // Đoạn 5: Sienna ngồi cạnh lửa trại (chỉ hiện trong lúc làm bước này, như khách của chuỗi) → Lumi Runway, đề Concert (chỉ số Cool)
  { id: "c3Sienna", kind: "main", lv: 3, reward: { coins: 30, fans: 20 },
    steps: [
      { on: "use", match: { spot: "bonfire", place: "bbeach" }, aim: { place: "bbeach", x: 1110 }, after: "c3Sienna" },
    ] },
  { id: "c3Duel", kind: "main", lv: 3, reward: { coins: 60, fans: 40 },
    steps: [
      { on: "go", match: { place: "runway" }, aim: { place: "runway", x: 230 } },
      { on: "duel", match: { rival: "sienna" }, aim: { place: "runway", x: 230 }, afterWin: "c3SienWin", afterLose: "c3SienLose" },
    ] },
  // Đoạn 6 (phần 2, 08/12): ca đầu ở quầy nước ép, 9:00–12:00. Việc phụ chạy song song với Sienna (Đoạn 5), nhận ngay khi vừa
  // nhận ca, nên ca sáng mai tính dù Lina còn đang làm bước nào của Sienna. Coral đưa tạp dề + luật quầy trước khi vào ca
  // (cảnh c3ShiftIn, chỉ ca đầu, index.html tryShift); tan ca Coral về, ông Fisher, lương + trái dừa quầy mời (cảnh c3Paid).
  // Phần 3 (Đoạn 9) cần việc này xong: when { done: "c3Shift" }.
  { id: "c3Shift", kind: "main", lv: 3, side: true, wait: "shift", reward: { coins: 0, fans: 30 }, when: { flag: "book_juice" },
    steps: [
      { on: "shift", match: { job: "juice" }, aim: { place: "bbeach", x: 1440 }, after: "c3Paid" },
    ] },
  // ---------- C3.3 phần 3 (08/12): Đoạn 7–9 ----------
  // Đoạn 7: chiều (từ 15:00) ít nhất một hôm sau ca đầu ở quầy, đã thắng Sienna: Willow + Sienna cùng nhắn (TRIGGERS c3Glow ở chuyen.js),
  // Lina chọn một câu (A sân khấu Sienna / B sóng với Willow / C chạy cả hai) → 20:00 màn mờ + dòng kể, đồng hồ nhảy (index.html glowNight).
  { id: "c3Glow", kind: "main", lv: 3, reward: { coins: 40, fans: 20 }, when: { flag: "t_c3Glow" },
    steps: [
      { on: "msg", match: { id: ["glowA", "glowB", "glowC"] } },
      { on: "night" },
    ] },
  // Đoạn 8: hôm sau, Willow đưa vòng hoa dại (lời khác theo nhánh: talkBy) → tặng cho một người (chạm người đó, xác nhận tặng)
  //   → Willow nhắn nhờ mua croissant (TRIGGERS c3Favor) → mua ở quán Mira → đưa cho Coral ở quầy nước ép
  { id: "c3Wreath", kind: "main", lv: 3, reward: { coins: 50, fans: 30 }, when: { dayAfter: "c3Night" }, talkBy: ["c3A", "c3B", "c3C"],
    steps: [
      { on: "talk", match: { npc: "willow" }, aim: { npc: "willow" }, after: "c3WreathGift" },
      { on: "give", match: { item: "wreath" }, aim: { npc: "any" } },
    ] },
  { id: "c3Bread", kind: "main", lv: 3, reward: { coins: 40, fans: 20 }, when: { flag: "convo_favor" },
    steps: [
      { on: "order", match: { bar: "cafe", item: "croissant" }, aim: { place: "street", x: 900 } },
      { on: "give", match: { npc: "coral", item: "croissant" }, aim: { npc: "coral" }, after: "c3Bread" },
    ] },
  // Đoạn 9: sáng hôm sau Lina nghĩ "hôm nay không đi ca" → từ 16:00 Mira, Willow ngồi ở quầy nước ép với Coral (lịch "sunset" ở npc.js)
  //   → chạm quầy: bốn người nói chuyện → chạm quầy lần nữa: ngồi tới hoàng hôn (màn mờ, đồng hồ 18:30) → Lina nghĩ → bảng "Hết Chapter 3"
  { id: "c3Sunset", kind: "main", lv: 3, reward: { coins: 60, fans: 40 }, when: { done: "c3Shift", dayAfter: "gave_croissant" },
    steps: [
      { on: "meet", aim: { place: "bbeach", x: 1440 }, after: "c3Four" },
      { on: "dusk", aim: { place: "bbeach", x: 1440 }, after: "c3Dusk" },
    ] },
  // thua Sienna: hôm sau đấu lại tới khi thắng (như Coco, Margaret)
  { id: "c3Rematch", kind: "main", lv: 3, side: true, reward: { coins: 50, fans: 30 },
    when: { flag: "lost_sienna", notFlag: "beat_sienna", dayAfter: "lost_sienna" },
    steps: [
      { on: "duel", match: { rival: "sienna", win: true }, aim: { place: "runway", x: 230 }, afterWin: "c3SienWin", afterLose: "c3SienLose" },
    ] },
  // ---------- C4.3 phần 1 (08/12): Đoạn 1–3 Chapter 4 "Fine Print" (cot-truyen/nhap-chapter-4.md) ----------
  // Id NPC giữ cũ để ván không lệch: Fubuki = "audrey", Shika = "celeste", Crisp & Co. = "gclothes".
  // Đoạn 1: sáng hôm sau cảnh mở đầu (cờ op4) Lina nghĩ "Cấp 4" → Fubuki nhắn như người lạ (TRIGGERS c4Hi), Lina chạm "Tớ tới liền!" → tới Glass Office
  { id: "c4Hi", kind: "main", lv: 4, reward: { coins: 30, fans: 20 }, when: { flag: "op4" },
    steps: [
      { on: "msg", match: { id: "c4Hi" } },
      { on: "go", match: { place: "goffice" }, aim: { place: "goffice", x: 1100 }, after: "c4Glass" },
    ] },
  // Đoạn 2: Fubuki chờ ở quầy cà phê suốt bước này (dòng giờ "c4meet" ở npc.js, 7:00–21:00), lời gặp lần đầu thay lời chào thường.
  //   talkBy "@sandals": Lina đang mang dép đi biển thì Fubuki nói câu dép (index.html LIVE_BY), không thì câu "đồ cuối tuần".
  { id: "c4Fubuki", kind: "main", lv: 4, reward: { coins: 50, fans: 30 }, talkBy: ["@sandals"],
    steps: [
      { on: "talk", match: { npc: "audrey" }, aim: { npc: "audrey" } },
    ] },
  // Đoạn 3: Crisp & Co. (cô Ivy nói lần đầu bước vào) → mua một món (tiệm chỉ bán đồ office) → Fubuki nhắn lời nhờ Linea (TRIGGERS c4Linea)
  { id: "c4Ivy", kind: "main", lv: 4, reward: { coins: 60, fans: 30 },
    steps: [
      { on: "owner", match: { place: "gclothes" }, aim: { place: "gclothes", x: OWNER_GO }, after: "c4Ivy" },
      { on: "buy", match: { place: "gclothes" }, after: "c4Suit" },
    ] },
  // lời nhờ Linea chạy trên hộp quà nhãn hàng có sẵn (song/nhan-hang.js): đăng bài mặc ≥ 2 món office → sáng hôm sau mở tủ gửi đồ ở sảnh Glassway.
  // Lời nhờ hết hạn mà chưa đăng thì sáng nào Fubuki cũng nhắc lại (index.html brandMorning), không kẹt việc.
  { id: "c4Linea", kind: "main", lv: 4, reward: { coins: 60, fans: 40 }, when: { flag: "convo_c4Linea" },
    steps: [
      { on: "brand", match: { b: 0 } },
      { on: "box", aim: { place: "goffice", x: 1220 }, after: "c4Box" },
    ] },
  // ---------- C4.3 phần 2 (08/12): Đoạn 4–6 ----------
  // Đoạn 4: vào Lumi Sparkle, chị Juno nói lần đầu (cảnh c4Juno) → nhắn chị Juno xin ca (tin tuyển Lumi Sparkle có sẵn từ cấp 4)
  { id: "c4Juno", kind: "main", lv: 4, reward: { coins: 40, fans: 20 },
    steps: [
      { on: "owner", match: { place: "shoeshop" }, aim: { place: "shoeshop", x: OWNER_GO }, after: "c4Juno" },
      { on: "book", match: { job: "sparkle" } },
    ] },
  // ca đầu 13:00–17:00 (việc phụ, chạy song song với Shika). Đầu ca chị Juno nói luật quảng cáo (cảnh c4ShiftIn, index.html tryShift,
  // một lần), tan ca Lina nghĩ (cảnh c4JunoPaid). when done c4Juno (không dùng cờ book_sparkle: ván có thể đã nhận ca Sparkle trước truyện).
  { id: "c4Shift", kind: "main", lv: 4, side: true, wait: "shift", reward: { coins: 0, fans: 30 }, when: { done: "c4Juno" },
    steps: [
      { on: "shift", match: { job: "sparkle" }, aim: { place: "shoeshop" }, after: "c4JunoPaid" },
    ] },
  // Đoạn 5: Shika đứng cạnh trạm xe buýt Glass Office trong lúc làm bước này (như Sienna, index.html drawShika) → Lumi Runway, đề Du lịch (Cool)
  { id: "c4Shika", kind: "main", lv: 4, reward: { coins: 30, fans: 20 },
    steps: [
      { on: "use", match: { spot: "busstop", place: "goffice" }, aim: { place: "goffice", x: 1452 }, after: "c4Shika" },
    ] },
  { id: "c4Duel", kind: "main", lv: 4, reward: { coins: 60, fans: 40 },
    steps: [
      { on: "go", match: { place: "runway" }, aim: { place: "runway", x: 230 } },
      { on: "duel", match: { rival: "celeste" }, aim: { place: "runway", x: 230 }, afterWin: "c4ShikaWin", afterLose: "c4ShikaLose" },
    ] },
  // thua Shika: hôm sau đấu lại tới khi thắng (như Coco, Margaret, Sienna). done c4Shika: ván thua Shika trước khi vào truyện không nhận sớm.
  { id: "c4Rematch", kind: "main", lv: 4, side: true, reward: { coins: 50, fans: 30 },
    when: { flag: "lost_celeste", notFlag: "beat_celeste", dayAfter: "lost_celeste", done: "c4Shika" },
    steps: [
      { on: "duel", match: { rival: "celeste", win: true }, aim: { place: "runway", x: 230 }, afterWin: "c4ShikaWin", afterLose: "c4ShikaLose" },
    ] },
  // Đoạn 6: đã đấu Shika + xong ca đầu, ban ngày (8:00–18:00) Fubuki nhắn "Maison Pearl gật rồi" (TRIGGERS c4Pearl) → Lina nhắn Kai
  //   (cuộc nhắn c4Kai, index.html convoEnd mở ngay sau tin Fubuki) → tối 19:00–21:00 Kai chờ ở đài phun nước Glass Office (dòng giờ
  //   "c4shoot" ở npc.js) → chạm Kai hoặc đài phun nước: Lina mặc bộ Lantern Tide Gala MƯỢN, chụp (chọn dáng như buổi chụp thường),
  //   Kai nói, Lina nghĩ (cảnh c4KaiShot, index.html pearlDone), rồi trả bộ Gala (không vào kho). Lỡ tối nay thì tối nào Kai cũng chờ ở đó tới khi chụp.
  { id: "c4Pearl", kind: "main", lv: 4, reward: { coins: 0, fans: 60 }, when: { flag: "convo_c4Pearl" },
    steps: [
      { on: "msg", match: { id: "c4Kai" } },
      { on: "pearl", aim: { place: "goffice", x: 1360 } },   // cảnh c4KaiShot do index.html pearlDone diễn trước khi báo xong (để Lina còn mặc bộ Gala lúc Kai nói)
    ] },
  // ---------- C4.3 phần 3 (09/12): Đoạn 7–9 ----------
  // Đoạn 7: sáng hôm sau buổi chụp, Fubuki gửi ảnh đã sửa, Kai nhắn, Lina chọn (TRIGGERS c4Edit, cuộc nhắn c4Edit ở chuyen.js).
  //   Được/mất theo nhánh ở C4_PICK (chuyen.js, index.html c4Choice); cờ c4A / c4B / c4C bật ngày chọn.
  { id: "c4Edit", kind: "main", lv: 4, reward: { coins: 0, fans: 20 }, when: { flag: "t_c4Edit" },
    steps: [
      { on: "msg", match: { id: ["c4A", "c4B", "c4C"] } },
    ] },
  // Đoạn 8: tối hôm sau (19:00–22:00; lỡ thì tối nào cũng được) Fubuki đứng ở sảnh Glassway (dòng giờ "c4launch" ở npc.js)
  //   → chạm sảnh hoặc Fubuki: Fubuki nói (lời theo nhánh), máy gỡ vải, tặng 1 Vé Ngọc Trai (index.html launchTap → gachaLaunch)
  //   → quay một lượt banner Gala → Fubuki nói về mảnh + bảo hiểm (c4Shards), rồi bài Innex của Ne.On (cảnh c4NeOn, index.html SCENE_THEN)
  { id: "c4Launch", kind: "main", lv: 4, reward: { coins: 50, fans: 50 }, when: { any: [{ dayAfter: "c4A" }, { dayAfter: "c4B" }, { dayAfter: "c4C" }] },
    steps: [
      { on: "launch", aim: { place: "goffice", x: 1220 } },
      { on: "gacha", match: { banner: "gala" }, aim: { place: "goffice", x: 1220 }, after: "c4Shards" },
    ] },
  // Đoạn 9: cùng tối, Fubuki ngồi trên thành đài phun nước (dòng giờ "c4night", 19:00–24:00, lỡ thì tối sau) → nói chuyện (lời theo nhánh: talkBy)
  //   → Lina nghĩ → bảng "Hết Chapter 4" (CHAPTERS ở chuyen.js). Sáng hôm sau thẻ chuyện đời thường đầu tiên (L.2).
  { id: "c4Fountain", kind: "main", lv: 4, reward: { coins: 100, fans: 80 }, talkBy: ["c4A", "c4B", "c4C"],
    steps: [
      { on: "talk", match: { npc: "audrey" }, aim: { npc: "audrey" } },
    ] },
  // ---------- C5.3 phần 1 (09/12): Đoạn 1–3 Chapter 5 "Center Stage" (cot-truyen/nhap-chapter-5.md) ----------
  // Đoạn 1: sáng hôm sau cảnh mở đầu (cờ op5) Lina nghĩ "Cấp 5" → Innex ghim bảng Style Chart, Fubuki nhắn (TRIGGERS c5Chart),
  //   rồi Roxy nhắn như người lạ (index.html convoEnd mở c5Roxy), Lina chạm "Còn là của cậu?" → tới Neon Y2K
  { id: "c5Chart", kind: "main", lv: 5, reward: { coins: 30, fans: 20 }, when: { flag: "op5" },
    steps: [
      { on: "msg", match: { id: "c5Roxy" } },
      { on: "go", match: { place: "neon" }, aim: { place: "neon", x: 1156 }, after: "c5Neon" },
    ] },
  // Đoạn 2: gặp Roxy ở chỗ lịch có sẵn (buồng chụp, xe đồ ăn, sân khấu); lời gặp lần đầu thay lời chào thường.
  //   Nói xong: màn LED chiếu lookbook Virtual Realm (index.html SCENE_PRE), Lina nghĩ, Roxy bảo qua Pixel Pop
  //   (đang mặc ≥ 2 món y2k thì câu cuối khác: SCENE_ALT)
  { id: "c5Roxy", kind: "main", lv: 5, reward: { coins: 50, fans: 30 },
    steps: [
      { on: "talk", match: { npc: "roxy" }, aim: { npc: "roxy" }, after: "c5Look" },
    ] },
  // Đoạn 3: Pixel Pop (Momo nói lần đầu bước vào) → mua một món (Momo nhắc máy viên nang) → quay một lượt máy viên nang ngoài phố
  //   → Lina nghĩ theo độ hiếm viên tốt nhất (ev.win = hiếm / rất hiếm, index.html capsuleSpin)
  { id: "c5Momo", kind: "main", lv: 5, reward: { coins: 60, fans: 30 },
    steps: [
      { on: "owner", match: { place: "nclothes" }, aim: { place: "nclothes", x: OWNER_GO }, after: "c5Momo" },
      { on: "buy", match: { place: "nclothes" }, after: "c5MomoBuy" },
    ] },
  { id: "c5Capsule", kind: "main", lv: 5, reward: { coins: 50, fans: 30 },
    steps: [
      { on: "capsule", aim: { place: "neon", x: 276 }, afterWin: "c5Lucky", afterLose: "c5Socks" },
    ] },
  // ---------- C5.3 phần 2 (09/12): Đoạn 4–6 ----------
  // Đoạn 4: vào Lumi Curl, chị Suri nói lần đầu (cảnh c5Suri) → nhắn chị Suri xin ca (tin tuyển Lumi Curl có sẵn từ cấp 5)
  { id: "c5Curl", kind: "main", lv: 5, reward: { coins: 40, fans: 20 },
    steps: [
      { on: "owner", match: { place: "salon" }, aim: { place: "salon", x: OWNER_GO }, after: "c5Suri" },
      { on: "book", match: { job: "curl" } },
    ] },
  // ca đầu 14:00–18:00 (việc phụ, chạy song song với Nova). Đầu ca chị Suri nói luật (cảnh c5ShiftIn, index.html tryShift, một lần),
  // tan ca chị Suri nói + Lina nghĩ (cảnh c5SuriPaid). when done c5Curl (ván có thể đã nhận ca Lumi Curl trước truyện).
  { id: "c5Shift", kind: "main", lv: 5, side: true, wait: "shift", reward: { coins: 0, fans: 30 }, when: { done: "c5Curl" },
    steps: [
      { on: "shift", match: { job: "curl" }, aim: { place: "salon" }, after: "c5SuriPaid" },
    ] },
  // Đoạn 5: Nova đứng ở sảnh Lumi Runway cạnh áp phích của mình (giờ Runway mở), tối có đêm diễn (thứ Tư, Sáu, Bảy 20–23h) thì
  // lướt patin cạnh sân khấu Neon (index.html drawNova; aim.nova chỉ đúng chỗ theo giờ). Chạm Nova: cảnh c5Nova diễn trước rồi mới báo xong.
  { id: "c5Nova", kind: "main", lv: 5, reward: { coins: 30, fans: 20 },
    steps: [
      { on: "nova", aim: { nova: true } },
    ] },
  { id: "c5Duel", kind: "main", lv: 5, reward: { coins: 60, fans: 40 },
    steps: [
      { on: "go", match: { place: "runway" }, aim: { place: "runway", x: 230 } },
      { on: "duel", match: { rival: "nova" }, aim: { place: "runway", x: 230 }, afterWin: "c5NovaWin", afterLose: "c5NovaLose" },
    ] },
  // thua Nova: hôm sau đấu lại tới khi thắng (như các đối thủ trước). done c5Nova: ván thua Nova trước khi vào truyện không nhận sớm.
  { id: "c5Rematch", kind: "main", lv: 5, side: true, reward: { coins: 50, fans: 30 },
    when: { flag: "lost_nova", notFlag: "beat_nova", dayAfter: "lost_nova", done: "c5Nova" },
    steps: [
      { on: "duel", match: { rival: "nova", win: true }, aim: { place: "runway", x: 230 }, afterWin: "c5NovaWin", afterLose: "c5NovaLose" },
    ] },
  // Đoạn 6: thắng Nova + xong ca đầu Lumi Curl thì Roxy nhắn (TRIGGERS c5Sound) → tối hôm sau 20:00–23:00 (lỡ thì tối nào cũng được)
  //   Vex đứng giữa sân khấu Neon, Fubuki tới sau (index.html drawSoundcheck) → chạm sân khấu / Roxy: cảnh c5Vex diễn trước rồi mới báo xong.
  { id: "c5Sound", kind: "main", lv: 5, reward: { coins: 60, fans: 40 }, when: { flag: "convo_c5Sound" },
    steps: [
      { on: "sound", aim: { place: "neon", x: 1156 } },
    ] },
  // ---------- C5.3 phần 3 (09/12): Đoạn 7–9, hết Chapter 5 ----------
  // Đoạn 7: thử âm thanh xong, Fubuki nhắn ba việc (TRIGGERS c5Prep). Ba việc phụ làm thứ tự nào cũng được:
  //   lấy bộ Gala mượn ở tủ gửi đồ sảnh Glassway (index.html lockerTap) · đăng một bài bất kỳ · quay một lượt banner Virtual Realm ở máy
  //   Maison Pearl (máy mở riêng hôm đó + Fubuki tặng 1 vé: index.html vrTap). Quay xong Lina nghĩ (cảnh c5Spun).
  { id: "c5Gala", kind: "main", lv: 5, side: true, reward: { coins: 0, fans: 10 }, when: { flag: "convo_c5Prep" },
    steps: [
      { on: "locker5", aim: { place: "goffice", x: 1214 } },
    ] },
  { id: "c5Vote", kind: "main", lv: 5, side: true, reward: { coins: 0, fans: 20 }, when: { flag: "convo_c5Prep" },
    steps: [
      { on: "post" },
    ] },
  { id: "c5Spin", kind: "main", lv: 5, side: true, reward: { coins: 0, fans: 10 }, when: { flag: "convo_c5Prep" },
    steps: [
      { on: "gacha", match: { banner: "virtual" }, aim: { place: "goffice", x: 1220 }, after: "c5Spun" },
    ] },
  // Đoạn 8: xong ba việc + từ đêm thứ hai sau buổi thử âm thanh (cờ c5Eve = ngày thử âm thanh + 1; lỡ thì đêm sau vẫn diễn), 20:00–23:00
  //   chạm sân khấu / Roxy: Lina ngồi trước gương ở cánh gà, chọn kiểu tóc, mặc bộ Gala mượn, đêm đối đầu, chọn A/B/C (index.html battle*).
  //   Được/mất theo nhánh ở C5_PICK (chuyen.js, index.html c5Choice); cờ c5A / c5B / c5C bật đêm chọn.
  { id: "c5Battle", kind: "main", lv: 5, reward: { coins: 80, fans: 60 }, when: { done: ["c5Gala", "c5Vote", "c5Spin"], dayAfter: "c5Eve" },
    steps: [
      { on: "battle", aim: { place: "neon", x: 1156 } },
    ] },
  // Đoạn 9: cùng đêm (tới 24:00; lỡ thì tối sau từ 20:00) cả bọn ngồi ở xe đồ ăn SNACKS → lời theo nhánh (index.html truckTap)
  //   → tin Innex của Port Lumi Fashion Week → bảng "Hết Chapter 5" (CHAPTERS ở chuyen.js).
  { id: "c5Truck", kind: "main", lv: 5, reward: { coins: 100, fans: 80 },
    steps: [
      { on: "truck", aim: { place: "neon", x: 1360 } },
    ] },
  // ---------- C6.3 phần 1 (09/12): Đoạn 1–3 Chapter 6 "Signature" (cot-truyen/nhap-chapter-6.md) ----------
  // Đoạn 1: sáng hôm sau cảnh mở đầu (cờ op6) Lina nghĩ "Cấp 6" → chạm phong thư dấu sáp vàng ở cửa (căn hộ, hoặc Maple House nếu có;
  //   index.html openLetter: tấm thư hiện từng dòng, xong Lina nghĩ cảnh c6Letter, bật cờ c6Read) → Mira nhắn (TRIGGERS c6Mira),
  //   Lina chạm "Của tớ." → Mira tới cửa, chỉ thoại (cảnh c6MiraDoor) → tới quảng trường Fashion Week, Lina nghĩ theo thứ trong tuần
  //   (cảnh c6Square → c6Sq<thứ>, index.html SCENE_ALT; Chủ nhật không nghĩ câu này)
  { id: "c6Letter", kind: "main", lv: 6, reward: { coins: 50, fans: 30 }, when: { flag: "op6" },
    steps: [
      { on: "letter", aim: { letter: true } },
      { on: "msg", match: { id: "c6Mira" }, after: "c6MiraDoor" },
      { on: "go", match: { place: "fweek" }, aim: { place: "fweek", x: 600 }, after: "c6Square" },
    ] },
  // Đoạn 2: Vivi đứng cạnh quầy vé, Bella ở tường PHOTO WALL, C6_SQ_FROM–C6_SQ_TO trong bước này (index.html drawSquare6).
  //   Chạm Vivi (hoặc quầy vé) → cảnh c6Vivi; rồi chạm Bella (hoặc PHOTO WALL) → cảnh c6Bella, Lina nghĩ ở cuối cảnh
  //   (index.html sq6Tap: cảnh diễn trước rồi mới báo xong bước, để Vivi / Bella còn đứng đó lúc nói).
  { id: "c6Square", kind: "main", lv: 6, reward: { coins: 60, fans: 40 },
    steps: [
      { on: "vivi", aim: { place: "fweek", x: C6_VIVI_X - 28 } },
      { on: "bella", aim: { place: "fweek", x: C6_BELLA_X + 28 } },
    ] },
  // Đoạn 3: vào phòng may. Có Maple House thì phòng may trong nhà; chưa có thì gặp Madame Rose (cảnh c6Rose), Rose cho mượn phòng may sau
  //   Lumi Boutique tới hết chương (cờ c6Room; Clair chốt điểm 3a; index.html roseLends). Chạm bảng ghim: màn mờ, đồng hồ nhích 2 giờ,
  //   Lina nghĩ (cảnh c6Board), rồi bảng ghim trống hiện năm ô tên khu + ô "?" (index.html openPinboard).
  { id: "c6Board", kind: "main", lv: 6, reward: { coins: 60, fans: 40 },
    steps: [
      { on: "go", match: { place: "sewing" }, aim: { room6: true } },
      { on: "pinboard", aim: { place: "sewing", x: 465 } },
    ] },
  // ---------- C6.3 phần 2 (09/12): Đoạn 4–6 ----------
  // Đoạn 4: năm việc phụ, thứ tự nào cũng được (cùng hiện trong app Nhiệm vụ). Mỗi việc: chạm đúng người (có dấu "!") trong giờ có sẵn
  //   của họ → cảnh → có bản vẽ món Port Lumi (index.html plSync đưa bản vẽ vào sew.plans ngay khi qua bước 1, Hazel kèm 1 tấm ren)
  //   → về phòng may may món đó (sổ mẫu, vải như luật cũ) → Lina nghĩ một câu theo số món đã may (cảnh c6Sewn → c6Sewn1..5, SCENE_ALT).
  //   Cô Ivy (Crisp & Co.) và Momo (Pixel Pop) là chủ tiệm: chạm quầy. Xong cảnh Ivy thì Fubuki nhắn, xong cảnh Momo thì Roxy nhắn (TRIGGERS).
  //   Đêm may: lần đầu may xong món thứ ba trở lên mà đã quá 22:00 thì Mira nhắn "Mở cửa." rồi Lina nghĩ (TRIGGERS c6Night, c6Crois).
  { id: "c6PcMira", kind: "main", lv: 6, side: true, reward: { coins: 40, fans: 30 }, when: { done: "c6Board" },
    steps: [
      { on: "talk", match: { npc: "mira" }, quiet: true, aim: { npc: "mira" }, after: "c6PcMira" },
      { on: "sew", match: { code: "bow/plBow" }, aim: { room6: true }, after: "c6Sewn" },
    ] },
  { id: "c6PcHazel", kind: "main", lv: 6, side: true, reward: { coins: 40, fans: 30 }, when: { done: "c6Board" },
    steps: [
      { on: "talk", match: { npc: "hazel" }, quiet: true, aim: { npc: "hazel" }, after: "c6PcHazel" },
      { on: "sew", match: { code: "top/plBlouse" }, aim: { room6: true }, after: "c6Sewn" },
    ] },
  { id: "c6PcWillow", kind: "main", lv: 6, side: true, reward: { coins: 40, fans: 30 }, when: { done: "c6Board" },
    steps: [
      { on: "talk", match: { npc: "willow" }, quiet: true, aim: { npc: "willow" }, after: "c6PcWillow" },
      { on: "sew", match: { code: "skirt/plSkirt" }, aim: { room6: true }, after: "c6Sewn" },
    ] },
  { id: "c6PcIvy", kind: "main", lv: 6, side: true, reward: { coins: 40, fans: 30 }, when: { done: "c6Board" },
    steps: [
      { on: "owner", match: { place: "gclothes" }, aim: { place: "gclothes", x: OWNER_GO }, after: "c6PcIvy" },
      { on: "sew", match: { code: "other/plJacket" }, aim: { room6: true }, after: "c6Sewn" },
    ] },
  { id: "c6PcMomo", kind: "main", lv: 6, side: true, reward: { coins: 40, fans: 30 }, when: { done: "c6Board" },
    steps: [
      { on: "owner", match: { place: "nclothes" }, aim: { place: "nclothes", x: OWNER_GO }, after: "c6PcMomo" },
      { on: "sew", match: { code: "shoes/plBoots" }, aim: { room6: true }, after: "c6Sewn" },
    ] },
  // Đoạn 5: may đủ năm món thì Kai nhắn (TRIGGERS c6Kai). Kai chờ 17:00–19:00 ở vườn Maple House (chưa có nhà thì trước Lumi Boutique;
  //   dòng giờ "c6lookH" / "c6lookS" ở npc.js). Chạm Kai khi mặc đủ năm món: tấm ảnh lookbook (chọn dáng, biểu cảm), đóng ảnh thì
  //   Kai nói + Lina nghĩ (cảnh c6KaiShot, index.html look6Done) rồi mới báo xong bước.
  { id: "c6Look", kind: "main", lv: 6, reward: { coins: 60, fans: 50 }, when: { flag: "convo_c6Kai" },
    steps: [
      { on: "look6", aim: { look6: true } },
    ] },
  // Đoạn 6: hỏi Madame Rose về chữ ký (Lumi Boutique, giờ tiệm; chạm Rose có dấu "!") → cảnh c6Sign, Rose đưa cây ghim sao bạc
  //   → đêm nào cũng được (từ PL_NIGHT) chạm bảng ghim phòng may: màn mờ, Lina nghĩ từng dòng, đồng hồ nhích tới sáng, may xong đầm
  //   Hải Đăng (vào tủ luôn, không tốn vải), ô "?" đổi thành LINA, Lina nghĩ (cảnh c6Dawn, sáng Chủ nhật thì c6DawnSun). index.html allNight.
  { id: "c6Sign", kind: "main", lv: 6, reward: { coins: 50, fans: 40 }, when: { done: "c6Look" },
    steps: [
      { on: "talk", match: { npc: "rose" }, quiet: true, aim: { npc: "rose" }, after: "c6Sign" },
    ] },
  { id: "c6Sixth", kind: "main", lv: 6, reward: { coins: 80, fans: 60 },
    steps: [
      { on: "sixth", aim: { room6: true, board: true } },
    ] },
  // ---------- C6.3 phần 3 (09/12): Đoạn 7–9, hết Chương 6 ----------
  // Đoạn 7: Chủ nhật đầu tiên sau món thứ sáu (sáng đó cả bọn nhắn: TRIGGERS c6Sun). Vào sảnh Fashion Week, cửa BACKSTAGE (12:00–22:00):
  //   ba vòng truyện cố định Sienna → Shika → Bella, đề "Made in Port Lumi" (song/tuan-le.js STORY6, storyLookWhy). Trước vòng một chị Suri
  //   làm tóc (cảnh c6Suri + chọn kiểu tóc). Đoạn 8: thắng vòng hai thì cảnh cánh gà, Lina chọn A/B/C (index.html tear6*; cờ c6A/c6B/c6C,
  //   được/mất ở chuyen.js C6_PICK). Thua vòng nào thì Chủ nhật sau đấu lại cả ba vòng (Vivi nhắn), lựa chọn không hỏi lại.
  //   Đoạn 9: thắng vòng cuối → thoại trên sàn diễn → cảnh kết (playEnding6) → bậc thềm + thư phà → báo xong bước (cờ c6Win) → bảng Hết Chapter 6.
  // 12/12 (Clair: việc mai mới làm được thì mai mới hiện): chỉ hiện từ Chủ nhật (sảnh Fashion Week chỉ mở Chủ nhật)
  { id: "c6Fw", kind: "main", lv: 6, reward: { coins: 150, fans: 100 }, when: { weekday: [6] },
    steps: [
      { on: "fw6", aim: { place: "fwhall", x: 128 } },
    ] },
];
// bước đang làm (main hoặc việc phụ) chờ chạm NPC này: { quest, step } | null. Game dùng để vẽ "!" và bỏ câu chào thường (quiet).
export function talkStep(q, npc) {
  for (const p of [q.cur, ...(q.side || [])].filter(Boolean)) {
    const st = questById(p.id)?.steps[p.step];
    if (st && st.on === "talk" && st.match?.npc === npc) return { quest: p.id, step: st };
  }
  return null;
}
// cảnh pre của bước đang làm (main hoặc việc phụ) có on = type: id cảnh | null
export function preScene(q, type) {
  for (const p of [q.cur, ...(q.side || [])].filter(Boolean)) {
    const st = questById(p.id)?.steps[p.step];
    if (st && st.on === type && st.pre) return st.pre;
  }
  return null;
}
// main quest có NPC đứng tạm ở chỗ này (bước đang làm có guest): { npc, x } hoặc null
export function guestAt(q, place) {
  if (!q || !q.cur) return null;
  const st = questById(q.cur.id)?.steps[q.cur.step], g = st && st.guest;
  return g && g.place === place ? { npc: g.npc, x: g.x } : null;
}
// ---------- nhiệm vụ ngày (phiên 4.3) ----------
// Mở sau Chapter 1. Mỗi sáng game bốc DAILY_N việc từ kho dưới đây (pickDaily), chỉ bốc việc làm được ngay hôm đó.
// need: điều kiện để việc vào kho bốc, game tự kiểm (index.html dailyOk):
//   npc (đã quen + khu của NPC đã mở), house (đã mua Maple House), chest (bãi Boho đã mở, hôm nay chưa đào),
//   duel (còn đối thủ để đấu, hôm nay chưa đấu), post (hôm nay chưa đăng), garden (có Maple House + luống đang lớn chưa tưới, L.7).
//   09/12 (Clair: việc ngày chạm mọi cơ chế, để ngày nào cũng có việc, không quên chỗ nào trên bản đồ):
//   shift (hôm nay có ca đã nhận) · book (chưa có ca, còn chỗ nhận ca) · auction (Vintage Market mở, hôm nay chưa đấu giá, có món)
//   · capsule (máy gacha thường mở, từ cấp 5) · gacha (máy đặc biệt có banner và hôm nay là ngày mở) · show (tối nay có đêm diễn Neon)
//   · gift (có quà trong túi tặng được ai đó) · eat (túi có món quán) · plant (có luống trống) · pick (có luống đã nở) · wren (sạp vải Wren đã mở).
// group: mỗi ngày tối đa một việc mỗi nhóm (không bao giờ hai việc "nói chuyện" cùng ngày).
//   Bốc theo nhóm trước rồi mới bốc việc trong nhóm, để nhóm nhiều việc (nói chuyện, mua ở từng tiệm) không lấn các nhóm khác.
// prio: có trong kho hôm đó thì luôn được chọn (ca làm đã nhận, ngày máy gacha đặc biệt mở).
// retired: việc cũ không bốc nữa, chỉ giữ để ván đang dở hôm nay vẫn đọc được.
// Thưởng là số tạm, chờ Clair duyệt. items: món quán cà phê vào túi đồ (L.3, 08/12; Clair chốt "thỉnh thoảng thêm một món của quán").
export const DAILY_N = 3;   // 09/12: 2 → 4 việc mỗi ngày; 12/12 (Clair: sáng ra 4 việc dồn dập): còn 3, hiện lần lượt từng việc (số tạm)
const talkD = (npc, lv = 1) => ({ id: "dTalk_" + npc, kind: "daily", group: "talk", lv, need: { npc }, reward: { coins: 30, fans: 15 },
  steps: [{ on: "talk", match: { npc }, aim: { npc } }] });
// mua một món ở đúng tiệm; lv = cấp mở khu của tiệm. Mọi tiệm đứng trước quầy ở x 740 (OWNER_GO)
const buyD = (place, lv, fabric) => ({ id: "dBuy_" + place, kind: "daily", group: "shop", lv, reward: { coins: 30 + 10 * lv, fans: 20 + 5 * lv, fabric: { [fabric]: 1 } },
  steps: [{ on: "buy", match: { place }, aim: { place, x: OWNER_GO } }] });
// chỗ đi làm theo việc (giống bước ca đầu trong main quest)
export const SHIFT_AIM = { cafe: { place: "street", x: 856 }, boutique: { place: "boutique", x: 122 }, juice: { place: "bbeach", x: 1440 },
  sparkle: { place: "shoeshop", x: OWNER_GO }, curl: { place: "salon", x: OWNER_GO } };
export const DAILY = [
  { id: "dPost", kind: "daily", group: "post", lv: 1, need: { post: true }, reward: { coins: 60, fans: 40 },
    steps: [{ on: "post", match: { hit: true } }] },
  { id: "dShoot", kind: "daily", group: "kai", lv: 1, reward: { coins: 50, fans: 30, items: { croissant: 1 } },
    steps: [{ on: "shoot", aim: { npc: "kai" } }] },
  { id: "dDuel", kind: "daily", group: "duel", lv: 1, need: { duel: true }, reward: { coins: 80, fans: 40, fabric: { silk: 1 } },
    steps: [{ on: "duel", match: { win: true }, aim: { place: "runway", x: 230 } }] },
  { id: "dDig", kind: "daily", group: "shop", lv: 1, reward: { coins: 40, fans: 20, items: { latte: 1 } },
    steps: [{ on: "dig", aim: { place: "boutique", x: 122 } }] },
  { id: "dBuy", kind: "daily", group: "shop", lv: 1, retired: true, reward: { coins: 30, fans: 30, fabric: { cotton: 1 } },
    steps: [{ on: "buy" }] },
  buyD("boutique", 1, "cotton"), buyD("vclothes", 2, "cotton"), buyD("vshoes", 2, "cotton"), buyD("bclothes", 3, "lace"), buyD("bshoes", 3, "lace"),
  buyD("gclothes", 4, "silk"), buyD("shoeshop", 4, "silk"), buyD("nclothes", 5, "tulle"), buyD("salon", 5, "tulle"),
  { id: "dSew", kind: "daily", group: "sew", lv: 1, need: { house: true }, reward: { coins: 60, fans: 30, fabric: { lace: 1 } },
    steps: [{ on: "sew", aim: { place: "sewing" } }] },
  // 09/12: mua vải hoặc bản vẽ ở sạp Wren (Vintage Market), cùng nhóm may vá
  { id: "dWren", kind: "daily", group: "sew", lv: 2, need: { wren: true }, reward: { coins: 40, fans: 20 },
    steps: [{ on: "wren", aim: { place: "vmarket", x: 402 } }] },
  { id: "dChest", kind: "daily", group: "chest", lv: 3, need: { chest: true }, reward: { coins: 30, fans: 20, fabric: { tulle: 1 } },
    steps: [{ on: "chest", aim: { chest: true } }] },
  // 08/12 (5.1): gọi một món ở quầy Lumis Café, mở từ cấp 2 (Chapter 2 giới thiệu quầy)
  { id: "dCafe", kind: "daily", group: "cafe", lv: 2, reward: { coins: 20, fans: 20 },
    steps: [{ on: "order", match: { bar: "cafe" }, aim: { place: "street", x: 900 } }] },
  // 09/12: quầy nước ép của Coral (cấp 4 = đã xong Chapter 3, quầy đã giới thiệu) · ăn/uống một món trong túi cho có buff
  { id: "dJuice", kind: "daily", group: "cafe", lv: 4, reward: { coins: 30, fans: 20 },
    steps: [{ on: "order", match: { bar: "juice" }, aim: { place: "bbeach", x: 1460 } }] },
  { id: "dEat", kind: "daily", group: "cafe", lv: 2, need: { eat: true }, reward: { coins: 20, fans: 15 },
    steps: [{ on: "eat" }] },
  // 08/12 (L.7): tưới một luống ở vườn Maple House; chỉ bốc khi sáng đó có luống đang lớn chưa tưới (need.garden)
  { id: "dWater", kind: "daily", group: "garden", lv: 1, need: { garden: true }, reward: { coins: 30, fans: 15 },
    steps: [{ on: "water", aim: { place: "house", x: 906 } }] },
  // 09/12: gieo hạt vào luống trống (hạt bán ở Lumi Home) · hái hoa đã nở
  { id: "dPlant", kind: "daily", group: "garden", lv: 1, need: { plant: true }, reward: { coins: 30, fans: 15 },
    steps: [{ on: "plant", aim: { place: "house", x: 906 } }] },
  { id: "dPick", kind: "daily", group: "garden", lv: 1, need: { pick: true }, reward: { coins: 30, fans: 15 },
    steps: [{ on: "pick", aim: { place: "house", x: 906 } }] },
  // 09/12: đi làm (ca đã nhận hôm nay, aim theo việc: game đổi { shift: true } ra chỗ làm) · chưa có ca thì nhận một ca cho ngày mai
  { id: "dShift", kind: "daily", group: "work", lv: 1, prio: true, need: { shift: true }, reward: { coins: 30, fans: 30 },
    steps: [{ on: "shift", aim: { shift: true } }] },
  { id: "dBook", kind: "daily", group: "work", lv: 1, need: { book: true }, reward: { coins: 20, fans: 15 },
    steps: [{ on: "book" }] },
  // 09/12: tham gia phiên đấu giá ở Vintage Market (thắng hay thua đều tính)
  { id: "dAuction", kind: "daily", group: "auction", lv: 2, need: { auction: true }, reward: { coins: 40, fans: 30 },
    steps: [{ on: "auction", aim: { auction: true } }] },
  // 09/12: gacha. Máy thường ở Neon Y2K (khoá trước cấp 5, mỗi ngày có 1 lượt miễn phí) · máy đặc biệt ở Glass Office (chỉ ngày mở)
  { id: "dCapsule", kind: "daily", group: "gacha", lv: 5, need: { capsule: true }, reward: { coins: 30, fans: 20 },
    steps: [{ on: "capsule", aim: { place: "neon", x: 252 } }] },
  { id: "dGacha", kind: "daily", group: "gacha", lv: 4, prio: true, need: { gacha: true }, reward: { coins: 60, fans: 40 },
    steps: [{ on: "gacha", aim: { place: "goffice", x: 1156 } }] },
  // 09/12: lên sân khấu đêm diễn ở Neon Y2K (tối thứ Tư, Sáu, Bảy)
  { id: "dShow", kind: "daily", group: "show", lv: 5, need: { show: true }, reward: { coins: 50, fans: 40 },
    steps: [{ on: "show", aim: { place: "neon", x: 1212 } }] },
  // 09/12: tặng một món trong túi cho người đã quen
  { id: "dGift", kind: "daily", group: "gift", lv: 1, need: { gift: true }, reward: { coins: 20, fans: 20 },
    steps: [{ on: "gift", aim: { npc: "any" } }] },
  talkD("mira"), talkD("rose"), talkD("kai"), talkD("hazel", 2), talkD("willow", 3), talkD("coral", 3), talkD("audrey", 4), talkD("roxy", 5), talkD("bella", 6),
];
// số ngẫu nhiên cố định theo ngày (cùng ngày thì cùng kết quả, tải lại trang không đổi việc)
function dayRng(day) { let a = (day * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// Bốc việc của ngày: đúng cấp, ok(def) đúng, mỗi nhóm một việc, tránh lặp việc hôm qua (prev) nếu còn đủ việc khác.
// Việc prio luôn vào trước; còn lại bốc nhóm (đều nhau) rồi bốc một việc trong nhóm.
export function pickDaily(day, lv, ok = () => true, prev = [], n = DAILY_N) {
  const pool = DAILY.filter((d) => !d.retired && d.lv <= lv && ok(d));
  const R = dayRng(day), out = [], groups = new Set();
  const take = (d) => { out.push(d.id); groups.add(d.group); };
  for (const d of pool) if (d.prio && out.length < n && !groups.has(d.group)) take(d);
  const fresh = pool.filter((d) => !prev.includes(d.id));
  for (const src of [fresh, pool]) {
    while (out.length < n) {
      const left = src.filter((d) => !groups.has(d.group));
      if (!left.length) break;
      const gs = [...new Set(left.map((d) => d.group))], g = gs[Math.floor(R() * gs.length)];
      const inG = left.filter((d) => d.group === g);
      take(inG[Math.floor(R() * inG.length)]);
    }
  }
  return out;
}
export const STREAK = 7;                                // đủ 7 ngày (cộng dồn, không cần liền nhau) thì quà lớn
export const BIG_GIFT = { coins: 500, fans: 300, fabric: { silk: 2 }, items: { macaron: 1 } };   // số tạm, chờ Clair duyệt

const ALL = () => [...MAIN, ...DAILY];
export const questById = (id) => ALL().find((q) => q.id === id) || null;

// side: việc phụ đang làm song song với việc chính ([{ id, step, n }], Chapter 1: đấu lại Coco)
export const defaultQuests = () => ({ v: 1, done: [], cur: null, side: [], daily: null, streak: { n: 0, last: 0, big: 0 } });
const int = (v, d = 0) => (Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : d);
function cleanProg(p) {
  if (!p || typeof p.id !== "string" || !questById(p.id)) return null;
  const q = questById(p.id);
  return { id: p.id, step: Math.min(int(p.step), q.steps.length), n: int(p.n) };
}
export function cleanQuests(x) {
  if (!x || typeof x !== "object") return null;   // null = ván chưa có nhiệm vụ (ván cũ): người gọi chạy migrate()
  const out = defaultQuests();
  if (Array.isArray(x.done)) out.done = [...new Set(x.done.filter((id) => typeof id === "string"))];
  out.cur = cleanProg(x.cur);
  if (out.cur && out.done.includes(out.cur.id)) out.cur = null;
  if (Array.isArray(x.side)) out.side = x.side.map(cleanProg).filter((p) => p && questById(p.id).side && !out.done.includes(p.id));
  if (x.daily && Number.isFinite(+x.daily.day) && Array.isArray(x.daily.list)) {
    out.daily = { day: int(x.daily.day), seen: !!x.daily.seen,
      list: x.daily.list.map((p) => { const c = cleanProg(p); return c && { ...c, done: !!p.done, ...(p.t ? { t: 1 } : {}) }; }).filter(Boolean) };
  }
  if (x.streak) out.streak = { n: int(x.streak.n), last: int(x.streak.last), big: int(x.streak.big) };
  return out;
}

const addReward = (a, b) => {
  const f = { ...(a.fabric || {}) };
  for (const k in b.fabric || {}) f[k] = (f[k] || 0) + b.fabric[k];
  const it = { ...(a.items || {}) };
  for (const k in b.items || {}) it[k] = (it[k] || 0) + b.items[k];
  return { coins: (a.coins || 0) + (b.coins || 0), fans: (a.fans || 0) + (b.fans || 0), fabric: f, items: it };
};

// Ván chưa có nhiệm vụ: main quest có lv nhỏ hơn cấp hiện tại tự xong; bonus = tổng thưởng của chúng (tặng một lần).
// Ván mới ở cấp 1 thì không có gì bù.
export function migrate(lv) {
  const q = defaultQuests(), past = MAIN.filter((m) => m.lv < lv);
  q.done = past.map((m) => m.id);
  const bonus = past.reduce((s, m) => addReward(s, m.reward), { coins: 0, fans: 0, fabric: {} });
  return { q, bonus: past.length ? bonus : null };
}

// main quest kế tiếp Lina có thể nghĩ ra (đã tới cấp, chưa xong, chưa nhận, điều kiện when đúng).
// ok(when) = hàm kiểm điều kiện của game (song/chuyen.js check); bỏ trống = không kiểm (việc nào có when coi như chưa tới).
const can = (m, q, lv, ok) => m.lv <= lv && !q.done.includes(m.id) && (!m.when || (ok ? ok(m.when) : false));
// Việc chính đi đúng thứ tự: việc đầu tiên chưa xong mà điều kiện chưa đúng thì chờ, không nhảy sang việc sau.
export function nextMain(q, lv, ok) {
  if (q.cur) return null;
  const m = MAIN.find((x) => !x.side && x.lv <= lv && !q.done.includes(x.id));
  return m && can(m, q, lv, ok) ? m : null;
}
// wait: "shift" (12/12, Clair: việc mai mới làm được thì mai mới hiện): việc phụ ca đầu nhận ngay lúc nhận ca (để ca được tính),
//   nhưng game giấu nó (không nghĩ, không hiện ở dòng nhắc, app) tới đúng ngày có ca. index.html questWaiting.
// việc phụ chờ Lina nghĩ ra
export const nextSide = (q, lv, ok) => MAIN.filter((m) => m.side && can(m, q, lv, ok) && !(q.side || []).some((p) => p.id === m.id));
// có việc mới chờ Lina nghĩ ra không: { main, side, daily }
export function pending(q, lv, day, ok) {
  const main = nextMain(q, lv, ok), side = nextSide(q, lv, ok);
  return { main: main || side[0] || null, side, daily: !!(q.daily && q.daily.day === day && !q.daily.seen && q.daily.list.length) };
}
// Lina nghĩ xong thì nhận việc. Trả { q, got: [id các nhiệm vụ vừa nhận] }
export function accept(q, lv, day, ok) {
  const p = pending(q, lv, day, ok), got = [], m = nextMain(q, lv, ok);
  let out = q;
  if (m) { out = { ...out, cur: { id: m.id, step: 0, n: 0 } }; got.push(m.id); }
  if (p.side.length) { out = { ...out, side: [...(out.side || []), ...p.side.map((x) => ({ id: x.id, step: 0, n: 0 }))] }; got.push(...p.side.map((x) => x.id)); }
  if (p.daily) { out = { ...out, daily: { ...out.daily, seen: true } }; got.push(...out.daily.list.map((d) => d.id)); }
  return { q: out, got };
}
// chapter của cấp n đã xong chưa (mọi main quest cấp n trừ việc phụ đã xong). Điều kiện thêm (thắng Coco…) game tự kiểm.
export const mainsDone = (q, n) => MAIN.filter((m) => m.lv === n && !m.side).every((m) => q.done.includes(m.id));
// ván cũ đã qua cấp n theo follower (trước khi có chapter): coi như xong mọi main quest cấp < lv, không thưởng gì thêm
export function catchUp(q, lv) {
  const add = MAIN.filter((m) => m.lv < lv && !q.done.includes(m.id)).map((m) => m.id);
  if (!add.length) return q;
  return { ...q, done: [...q.done, ...add], cur: q.cur && add.includes(q.cur.id) ? null : q.cur, side: (q.side || []).filter((p) => !add.includes(p.id)) };
}

// Sáng mới: đặt nhiệm vụ ngày (ids do game chọn ở 4.3). Bỏ qua ngày cũ không bị phạt.
export function startDay(q, day, ids) {
  if (q.daily && q.daily.day === day) return q;
  const list = ids.filter((id) => questById(id)).map((id) => ({ id, step: 0, n: 0, done: false }));
  return { ...q, daily: list.length ? { day, seen: false, list } : null };
}

// 12/12 (Clair: sáng ra 4 việc dồn dập, cho làm lần lượt): việc ngày hiện từng việc theo thứ tự trong list (game xếp chỗ đóng sớm lên trước).
//   Việc đang hiện = việc đầu tiên chưa xong mà còn kịp làm hôm nay (alive(id), game kiểm giờ; lỡ giờ thì nhảy sang việc sau).
//   Việc chưa hiện mà Lina tình cờ làm xong vẫn được tính (report không đổi). Trả chỉ số trong list | -1.
//   now(id): việc làm được ngay lúc này; có việc như thế thì nó hiện trước (khỏi kẹt chờ chỗ chưa mở trong khi việc sau làm được liền).
export function curDaily(q, day, alive = () => true, now = () => true) {
  if (!q.daily || q.daily.day !== day || !q.daily.seen) return -1;
  const L = q.daily.list, i = L.findIndex((p) => !p.done && alive(p.id) && now(p.id));
  return i >= 0 ? i : L.findIndex((p) => !p.done && alive(p.id));
}
// đánh dấu việc ngày thứ i đã được Lina nghĩ tới (t), để tải lại trang không nghĩ lại
export function markDailyThought(q, i) {
  if (!q.daily || !q.daily.list[i]) return q;
  return { ...q, daily: { ...q.daily, list: q.daily.list.map((p, k) => (k === i ? { ...p, t: 1 } : p)) } };
}
// việc đang làm: [{ quest, kind, step (chỉ số), n, stepDef, done }]
export function active(q, day) {
  const out = [];
  if (q.cur) { const d = questById(q.cur.id); out.push({ quest: d, kind: "main", step: q.cur.step, n: q.cur.n, stepDef: d.steps[q.cur.step] || null, done: false }); }
  for (const p of q.side || []) { const d = questById(p.id); out.push({ quest: d, kind: "side", step: p.step, n: p.n, stepDef: d.steps[p.step] || null, done: false }); }
  if (q.daily && q.daily.day === day && q.daily.seen) for (const p of q.daily.list) {
    const d = questById(p.id); out.push({ quest: d, kind: "daily", step: p.step, n: p.n, stepDef: d.steps[p.step] || null, done: p.done });
  }
  return out;
}

const matches = (step, ev) => step && step.on === ev.type &&
  Object.entries(step.match || {}).every(([k, v]) => (Array.isArray(v) ? v.includes(ev[k]) : ev[k] === v));

// bước tiến một nhịp; trả { p (tiến độ mới), moved, finished, passed: bước vừa xong | null }
function advance(def, p, ev) {
  const step = def.steps[p.step];
  if (!matches(step, ev)) return { p, moved: false, finished: false, passed: null };
  const n = p.n + 1;
  if (n < (step.n || 1)) return { p: { ...p, n }, moved: true, finished: false, passed: null };
  const next = { ...p, step: p.step + 1, n: 0 };
  return { p: next, moved: true, finished: next.step >= def.steps.length, passed: step };
}
// cảnh thoại sau bước vừa xong (theo thắng/thua nếu là trận đấu): mã cảnh | null
// afterWin / afterLose: trận đấu (win) hoặc phiên đấu giá (won)
export const sceneAfter = (step, ev) => (!step ? null : (step.afterWin || step.afterLose) ? ((ev.win ?? ev.won) ? step.afterWin : step.afterLose) || null : step.after || null);

// Game báo một việc vừa xảy ra. Trả { q, moved: bool, finished: [{ quest, kind, reward }], big: quà lớn | null, scenes: [mã cảnh] }.
// Thưởng chỉ báo ra; game tự cộng (xu, follower, vải) và tự ghi ván.
// Bước đấu có cả afterLose mà người chơi thua (ev.win false) thì cảnh thua vẫn diễn dù bước không qua (việc phụ đấu lại Coco).
export function report(q, ev, day) {
  let out = q, moved = false, big = null;
  const finished = [], scenes = [];
  if (out.cur) {
    const def = questById(out.cur.id), r = advance(def, out.cur, ev);
    if (r.moved) moved = true;
    const sc = sceneAfter(r.passed, ev); if (sc) scenes.push(sc);
    if (r.finished) { out = { ...out, cur: null, done: [...out.done, def.id] }; finished.push({ quest: def, kind: "main", reward: def.reward }); }
    else if (r.moved) out = { ...out, cur: r.p };
  }
  if ((out.side || []).length) {
    const keep = [];
    for (const p of out.side) {
      const def = questById(p.id), r = advance(def, p, ev);
      const sc = sceneAfter(r.passed, ev); if (sc) scenes.push(sc);
      if (!r.moved) {   // trận thua ở bước "phải thắng": không qua bước, vẫn diễn cảnh thua
        const st = def.steps[p.step];
        if (ev.type === "duel" && st && st.on === "duel" && st.afterLose && !ev.win && st.match?.rival === ev.rival) scenes.push(st.afterLose);
        keep.push(p); continue;
      }
      moved = true;
      if (r.finished) { out = { ...out, done: [...out.done, def.id] }; finished.push({ quest: def, kind: "main", reward: def.reward }); }
      else keep.push(r.p);
    }
    out = { ...out, side: keep };
  }
  if (out.daily && out.daily.day === day && out.daily.seen) {
    let changed = false;
    const list = out.daily.list.map((p) => {
      if (p.done) return p;
      const def = questById(p.id), r = advance(def, p, ev);
      if (!r.moved) return p;
      changed = true;
      if (r.finished) { finished.push({ quest: def, kind: "daily", reward: def.reward }); return { ...r.p, done: true }; }
      return r.p;
    });
    if (changed) {
      moved = true; out = { ...out, daily: { ...out.daily, list } };
      if (list.every((p) => p.done) && out.streak.last !== day) {
        const n = out.streak.n + 1, gift = n % STREAK === 0;
        out = { ...out, streak: { n, last: day, big: out.streak.big + (gift ? 1 : 0) } };
        if (gift) big = BIG_GIFT;
      }
    }
  }
  return { q: out, moved, finished, big, scenes };
}

// ô thẻ chuỗi: đã đóng mấy ô trong vòng 7 hiện tại (vừa đủ 7 thì hiện đủ 7)
export const streakCells = (q) => { const n = q.streak.n; return n && n % STREAK === 0 ? STREAK : n % STREAK; };
// ván có cần ghi trường quests không (ván cũ chưa đụng tới nhiệm vụ giữ y như trước)
export const questsUsed = (q) => !!q;
