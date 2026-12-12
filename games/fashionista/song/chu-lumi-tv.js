// Chữ app Lumi TV (song/lumi-tv.js, 12/12). Nạp sau chu.js. Tên phim, bài, kênh là tên Claude bịa (TẠM), chờ Clair duyệt.
// {t} tên phim/bài · {d} thời lượng · {shop} tiệm · {time} giờ
import { STRINGS } from "./chu.js";

const en = {
  appTv: "Lumi TV",
  tvHint: "Free time? Kill it here. Costs no coins.",
  tvAct: { clips: "Scroll short videos", music: "Listen to music", episode: "Watch 1 episode", movie: "Watch a movie" },
  tvBtn: { clips: "Scroll", music: "Listen", episode: "Watch", movie: "Watch" },
  tvLen: { 30: "30 min", 60: "1 hour", 120: "2 hours" },
  tvWhy: { night: "Too close to midnight", shift: "Shift time" },
  tvCut: "Stops at {time} (shift at {shop})",
  tvShiftSoon: "Shift at {shop} today at {time}. Lina turns the TV off right then.",
  tvShiftNow: "It's shift time at {shop}. Off to work!",
  tvCutT: "Almost time for the shift at {shop}. Lina turns the TV off.",
  tvDo: { clips: "Lina scrolls: “{t}”", music: "Lina listens to “{t}”", episode: "Lina watches an episode of “{t}”", movie: "Lina watches “{t}”" },
  tvTitles: {
    clips: ["Cat in a tiny sweater", "5-second outfit hacks", "A day at a corner bakery", "1 shirt, 7 ways", "Folding clothes ASMR", "Puppy's first beach day"],
    music: ["Afternoon kalimba", "Port Lumi lofi", "Pixel Pop's new single", "Waves & ukulele", "Neon Y2K dance mix", "Bossa at Mira's café"],
    episode: ["The Corner Bakery", "Saturday Runway", "Neighbors on the 3rd Floor", "Detective Tabby", "Hearts of Glass Office", "The Antique Girl"],
    movie: ["Rain over Port Lumi", "The Last Dress", "The Sleepless Lighthouse", "Dear Seamstress", "Summer at Boho Beach", "Neon Never Sleeps"],
  },
};
const vi = {
  appTv: "Lumi TV",
  tvHint: "Rảnh thì giết thời gian ở đây. Không mất xu.",
  tvAct: { clips: "Lướt video ngắn", music: "Nghe nhạc", episode: "Xem 1 tập phim bộ", movie: "Xem phim lẻ" },
  tvBtn: { clips: "Lướt", music: "Nghe", episode: "Xem", movie: "Xem" },
  tvLen: { 30: "30 phút", 60: "1 tiếng", 120: "2 tiếng" },
  tvWhy: { night: "Sắp nửa đêm rồi", shift: "Đang giờ ca" },
  tvCut: "Dừng lúc {time} (ca ở {shop})",
  tvShiftSoon: "Hôm nay có ca ở {shop} lúc {time}. Tới giờ đó Lina tự tắt TV.",
  tvShiftNow: "Tới giờ ca ở {shop} rồi, đi làm thôi!",
  tvCutT: "Sắp tới giờ ca ở {shop}, Lina tắt TV.",
  tvDo: { clips: "Lina lướt video “{t}”", music: "Lina nghe “{t}”", episode: "Lina xem một tập “{t}”", movie: "Lina xem phim “{t}”" },
  tvTitles: {
    clips: ["Mèo mặc áo len", "Mẹo phối đồ 5 giây", "Một ngày ở tiệm bánh góc phố", "Một chiếc áo, bảy cách mặc", "ASMR gấp quần áo", "Cún lần đầu đi biển"],
    music: ["Kalimba buổi chiều", "Lofi Port Lumi", "Bài mới của Pixel Pop", "Sóng biển và ukulele", "Nhạc nhảy Neon Y2K", "Bossa quán Mira"],
    episode: ["Tiệm Bánh Góc Phố", "Runway Thứ Bảy", "Hàng Xóm Tầng Ba", "Thám Tử Mèo Mướp", "Trái Tim Ở Glass Office", "Cô Nàng Đồ Cổ"],
    movie: ["Mưa Ở Cảng Lumi", "Chiếc Váy Cuối Cùng", "Hải Đăng Không Ngủ", "Gửi Cô Thợ May", "Mùa Hè Ở Boho Beach", "Đêm Neon Không Tắt"],
  },
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
