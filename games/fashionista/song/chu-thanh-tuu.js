// Chữ thành tựu + danh hiệu (Đợt 6, 10/12/2026). Tên thành tựu, câu tả là TẠM, chờ Clair duyệt.
// Danh hiệu giữ tiếng Anh ở cả hai bản (Clair chốt Q1 10/12), nằm trong song/thanh-tuu.js (title), không dịch ở đây.
// Nạp sau chu-su-kien.js: trộn vào bảng chữ đã có. Luật ở song/thanh-tuu.js.
import { STRINGS } from "./chu.js";

const en = {
  acTab: "Achievements", acPostsTab: "Posts",
  acGroup: { collect: "Collection", fashion: "Fashion", life: "Life", friends: "Friends", work: "Part-time", hidden: "Secret" },
  acName: {
    closet: "Closet Collector", limited: "Limited Edition", seasons: "All Four Seasons", styles: "Sweet, Chic & Cool", slots: "Head to Toe", rare: "Rare Finds", spins: "Capsule Fan", parGala: "Emerald Gala", parVirtual: "Noir Rouge",
    wins: "Runway Winner", rivals: "Beat Them All", fwChamp: "Fashion Week Champion", shoot3: "Perfect Shot", fans: "Innex Star", posts: "Posting Daily", sewnWin: "Handmade Win",
    house: "Home Sweet Home", furni: "Interior Designer", flowers: "Blooming Garden", menu: "Tried Everything", sew: "Seamstress", rich: "Piggy Bank", auction: "Going, Going, Gone",
    heart3: "New Friend", heart10: "Inseparable", heartAll: "Everyone's Friend", loveGift: "Thoughtful Gifts", gift8: "A Gift for Me", life: "Everyday Stories", ch6: "Signature",
    shift1: "First Shift", jobTop: "Top of the Shop", jobAll: "Master of All Trades", shifts: "Hard Worker", perfect: "All Stars", jobCoins: "Earned It", double: "Double Shift",
    overslept: "Snooze Button", dye1: "First Dip", drinks3: "Caffeine Rush", lose3: "Rough Day", night: "Night Owl",
  },
  acDesc: {
    closet: "Own {n} items", limited: "Complete a limited set", seasons: "Complete Fairy Garden, Mermaid Lagoon, Autumn Forest and Snow Princess",
    styles: "Own {n}+ Sweet, {n}+ Chic and {n}+ Cool items", slots: "Own at least one item for every slot", rare: "Own {n} super rare items", spins: "Spin a gacha {n} times", parGala: "Own the whole Lantern Tide Gala set in Emerald", parVirtual: "Own the whole Virtual Realm set in Noir Rouge",
    wins: "Win {n} Runway battles", rivals: "Beat every Runway rival at least once", fwChamp: "Win Fashion Week", shoot3: "Get 3 stars on a photo shoot {n} times",
    fans: "Reach {n} followers", posts: "Post {n} times on Innex", sewnWin: "Win a Runway battle wearing only clothes you sewed",
    house: "Buy Maple House", furni: "Own {n} pieces of furniture", flowers: "Pick {n} flowers", menu: "Try all {n} café items (seasonal ones not needed)",
    sew: "Sew {n} items", rich: "Have {n} coins at once", auction: "Win {n} auctions at Hazel's",
    heart3: "Reach 3 hearts with someone", heart10: "Reach 10 hearts with someone", heartAll: "Reach 5 hearts with all {n} friends", loveGift: "Give a gift someone loves {n} times",
    gift8: "Receive your first 8-heart gift", life: "Live {n} everyday stories", ch6: "Finish Chapter 6",
    shift1: "Work your first shift", jobTop: "Reach the top job level at one shop", jobAll: "Reach the top job level at all {n} shops", shifts: "Work {n} shifts",
    perfect: "Get every star in a shift {n} times (Lumi Boutique, Lumi Curl)", jobCoins: "Earn {n} coins from part-time work", double: "Work 2 shifts in one day",
    overslept: "Overslept and missed a shift", dye1: "Dye something at Wren's Dye House", drinks3: "3 drinks in one day", lose3: "Lost 3 Runway battles in a row", night: "Still out on the street after 11:30 PM",
  },
  // bậc có mốc 1: câu số ít (tiếng Việt không cần)
  acDesc1: { rare: "Own 1 super rare item", wins: "Win 1 Runway battle", shoot3: "Get 3 stars on a photo shoot", sew: "Sew 1 item", auction: "Win 1 auction at Hazel's", perfect: "Get every star in a shift (Lumi Boutique, Lumi Curl)" },
  acSecret: "???", acSecretD: "Secret. Keep playing to find out.",
  acClaim: "Claim", acClaimAll: "Claim all ({n})", acAllGot: "Claimed {n} rewards", acDone: "Done", acNext: "{v}/{n}",
  acMed: { b: "Bronze", s: "Silver", g: "Gold" },
  acGot: "Achievement: {name} ({med})", acGotHidden: "Secret achievement: {name}!",
  acClaimed: "+{c} coins · +{f} followers", acPlan: "Blueprint: {item}", acItem: "New item: {item}", acKeep: "Keepsake: {item} (for the trophy shelf, coming soon)",
  acTickets: "+{n} Pearl tickets", acTitleGot: "New title: {t}", acTitles: "Title", acTitleNone: "None", acTitleHint: "Shown under your name and on your posts.",
  acCount: "{d}/{n} done", acBig: { plan: "+ super rare blueprint", item: "+ rare item", keep: "+ keepsake", tickets: "+ 3 Pearl tickets" },
  acKeepName: { fwTrophy: "Fashion Week trophy", goldPot: "Golden flower pot", coffeeBar: "Mini coffee bar", lumiFrame: "Port Lumi photo frame" },
};

const vi = {
  acTab: "Thành tựu", acPostsTab: "Bài đăng",
  acGroup: { collect: "Sưu tập", fashion: "Thời trang", life: "Cuộc sống", friends: "Bạn bè", work: "Làm thêm", hidden: "Bí mật" },
  acName: {
    closet: "Tủ đồ đầy dần", limited: "Bản giới hạn", parGala: "Gala Ngọc lục bảo", parVirtual: "Noir Rouge", seasons: "Đủ bốn mùa", styles: "Ngọt, sang và chất", slots: "Từ đầu tới chân", rare: "Đồ hiếm khó tìm", spins: "Mê viên nang",
    wins: "Thắng trên sàn", rivals: "Thắng hết", fwChamp: "Vô địch Fashion Week", shoot3: "Ảnh trọn sao", fans: "Ngôi sao Innex", posts: "Ngày nào cũng đăng", sewnWin: "Thắng bằng đồ tự may",
    house: "Nhà của mình", furni: "Trang trí nhà", flowers: "Vườn nở hoa", menu: "Thử hết thực đơn", sew: "Thợ may", rich: "Heo đất đầy", auction: "Gõ búa",
    heart3: "Bạn mới", heart10: "Thân thiết", heartAll: "Ai cũng quý", loveGift: "Tặng đúng gu", gift8: "Quà của mình", life: "Chuyện thường ngày", ch6: "Dấu ấn riêng",
    shift1: "Ca đầu tiên", jobTop: "Giỏi nhất tiệm", jobAll: "Việc gì cũng giỏi", shifts: "Chăm chỉ", perfect: "Trọn sao", jobCoins: "Tự kiếm tiền", double: "Hai ca một ngày",
    overslept: "Ngủ quên", dye1: "Thợ nhuộm tập sự", drinks3: "Ngập cà phê", lose3: "Ngày xui", night: "Cú đêm",
  },
  acDesc1: {},   // tiếng Việt không đổi số ít/số nhiều; để trống cho khỏi mượn câu tiếng Anh
  acDesc: {
    closet: "Có {n} món đồ", limited: "Đủ trọn một set giới hạn", seasons: "Đủ trọn Fairy Garden, Mermaid Lagoon, Autumn Forest và Snow Princess",
    styles: "Có từ {n} món Sweet, {n} món Chic và {n} món Cool", slots: "Ô đồ nào cũng có ít nhất một món", rare: "Có {n} món rất hiếm", spins: "Quay gacha {n} lần", parGala: "Có đủ cả set Lantern Tide Gala bản Ngọc lục bảo", parVirtual: "Có đủ cả set Virtual Realm bản Noir Rouge",
    wins: "Thắng {n} trận Runway", rivals: "Thắng mỗi đối thủ Runway ít nhất một lần", fwChamp: "Vô địch Fashion Week", shoot3: "Chụp ảnh được 3 sao {n} lần",
    fans: "Có {n} follower", posts: "Đăng {n} bài trên Innex", sewnWin: "Thắng một trận Runway chỉ mặc đồ tự may",
    house: "Mua Maple House", furni: "Có {n} món nội thất", flowers: "Hái {n} bông hoa", menu: "Thử hết {n} món ở quán (không cần món theo mùa)",
    sew: "May {n} món", rich: "Có {n} xu cùng lúc", auction: "Thắng {n} phiên đấu giá ở chỗ Hazel",
    heart3: "Được 3 tim với một người", heart10: "Được 10 tim với một người", heartAll: "Được 5 tim với cả {n} người bạn", loveGift: "Tặng đúng món người ta thích {n} lần",
    gift8: "Nhận món quà 8 tim đầu tiên", life: "Gặp {n} chuyện đời thường", ch6: "Xong Chapter 6",
    shift1: "Làm ca đầu tiên", jobTop: "Lên cấp cao nhất ở một tiệm", jobAll: "Lên cấp cao nhất ở cả {n} tiệm", shifts: "Làm {n} ca",
    perfect: "Trọn sao trong một ca {n} lần (Lumi Boutique, Lumi Curl)", jobCoins: "Kiếm {n} xu nhờ làm thêm", double: "Làm 2 ca trong một ngày",
    overslept: "Ngủ quên, lỡ mất ca làm", dye1: "Nhuộm một món ở sạp Wren", drinks3: "Uống 3 ly trong một ngày", lose3: "Thua 3 trận Runway liền", night: "Còn ngoài phố sau 23:30",
  },
  acSecret: "???", acSecretD: "Bí mật. Cứ chơi rồi sẽ biết.",
  acClaim: "Nhận", acClaimAll: "Nhận hết ({n})", acAllGot: "Đã nhận {n} phần thưởng", acDone: "Xong", acNext: "{v}/{n}",
  acMed: { b: "Đồng", s: "Bạc", g: "Vàng" },
  acGot: "Thành tựu: {name} ({med})", acGotHidden: "Thành tựu bí mật: {name}!",
  acClaimed: "+{c} xu · +{f} follower", acPlan: "Bản vẽ: {item}", acItem: "Món mới: {item}", acKeep: "Món kỷ niệm: {item} (để bày ở kệ kỷ niệm, sắp có)",
  acTickets: "+{n} vé Ngọc Trai", acTitleGot: "Danh hiệu mới: {t}", acTitles: "Danh hiệu", acTitleNone: "Không đeo", acTitleHint: "Hiện dưới tên Lina và trên bài đăng.",
  acCount: "Xong {d}/{n}", acBig: { plan: "+ bản vẽ món rất hiếm", item: "+ một món hiếm", keep: "+ món kỷ niệm", tickets: "+ 3 vé Ngọc Trai" },
  acKeepName: { fwTrophy: "Cúp Fashion Week", goldPot: "Chậu hoa vàng", coffeeBar: "Quầy cà phê mini", lumiFrame: "Khung ảnh Port Lumi" },
};

for (const [L, add] of [["en", en], ["vi", vi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
}
