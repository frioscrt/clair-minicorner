// Chữ sự kiện theo lịch (Đợt 7, 09/12/2026): bảng sự kiện, banner Innex, banner set lễ trên máy Lumi Capsule, Runway đề hoá trang.
// Mọi câu đều TẠM, chờ Clair duyệt. Nạp sau chu-gacha.js: trộn vào bảng chữ đã có. Luật ở song/su-kien.js.
import { STRINGS } from "./chu.js";

const en = {
  feName: { halloween: "Halloween · Midnight Candy" },
  feShort: { halloween: "Halloween" },
  feTag: "EVENT",
  feBlurb: { halloween: "Three spooky-cute days in Port Lumi! Dress up, win costume battles at the Runway and collect Spin Tickets for the Midnight Candy banner." },
  feDay: "Day {n}/{m}", feEve: "Halloween night!", feLeftN: "{n} days left", feLast: "Last day!",
  feOpen: "See event", feQuestsT: "Event tasks", feWearT: "Dress the theme", feGotT: "Tickets from this event: {n}/{m}",
  feWearLine: "Post, battle or do a photo shoot wearing {n}+ Halloween or Dreamy items: +1 ticket ({k}/{m} today)",
  feQ: {
    halloween: {
      post: "Post on Innex wearing 2+ costume pieces",
      duel: "Win a costume battle at Lumi Runway",
      shoot: "Do a photo shoot with Kai",
      treat: "Trick or treat: give a friend a gift",
      night: "On Halloween night (after 7 PM), walk the streets in 2+ costume pieces",
    },
  },
  feTix: "+{n}", feDone: "Done", feMachine: "Spend tickets on the Midnight Candy banner at the Lumi Capsule machine (Neon Y2K).",
  feMachineLock: "Tickets are saved for the Lumi Capsule machine, which opens at level {n}.",
  feRunway: "Lumi Runway: every battle is a costume battle. Wear at least {n} Dreamy items or you can't win.",
  feGetT: "🎃 {q} · +{n} Spin Tickets", feWearGet: "🎃 Costume bonus · +1 Spin Ticket",
  feStart: "✨ The {e} event has started! Check the banner on Innex.", feEnded: "The event has ended.",
  feSoon: "{e} event in {n} days",
  // Runway
  feDuelTheme: "Costume", feDreamyNeed: "Costume battle: wear {n}+ Dreamy items ({k}/{n})", feDreamyLose: "Costume battle, but no Dreamy look. The judges couldn't pick you.",
  // máy Lumi Capsule
  feBnNormal: "Lumi Capsule", feBnSet: "{s} banner", feTopIn: "{item} in {n} spins", feTopNow: "Next: {item}!", feTopHave: "You have {item}",
  feSetHave: "Set {n}/{m}", feOddsT: "{s} banner odds", feOddsTop: "{item}", feOddsSet: "Other set pieces", feOddsElse: "Normal capsule",
  fePityLine: "{p} spins = {item} guaranteed", feOnlyLine: "Only during the event · same Spin Tickets", feSetHit: "Midnight Candy piece!", feTopHit: "TOP PRIZE!",
};

const vi = {
  feName: { halloween: "Halloween · Midnight Candy" },
  feShort: { halloween: "Halloween" },
  feTag: "SỰ KIỆN",
  feBlurb: { halloween: "Ba ngày ma quái mà dễ thương ở Port Lumi! Hoá trang, thắng đề hoá trang ở Runway và gom Vé Viên Nang cho banner Midnight Candy." },
  feDay: "Ngày {n}/{m}", feEve: "Đêm Halloween!", feLeftN: "Còn {n} ngày", feLast: "Ngày cuối!",
  feOpen: "Xem sự kiện", feQuestsT: "Nhiệm vụ sự kiện", feWearT: "Mặc hợp đề", feGotT: "Vé nhận từ sự kiện: {n}/{m}",
  feWearLine: "Đăng bài, đấu Runway hay chụp ảnh khi mặc từ {n} món Halloween hoặc Dreamy: +1 vé (hôm nay {k}/{m})",
  feQ: {
    halloween: {
      post: "Đăng bài Innex mặc từ 2 món hoá trang",
      duel: "Thắng một trận đề hoá trang ở Lumi Runway",
      shoot: "Làm một buổi chụp ảnh với Kai",
      treat: "Kẹo hay ghẹo: tặng quà cho một người bạn",
      night: "Tối Halloween (sau 19:00) mặc từ 2 món hoá trang ra phố",
    },
  },
  feTix: "+{n}", feDone: "Xong", feMachine: "Dùng vé ở banner Midnight Candy trên máy Lumi Capsule (phố Neon Y2K).",
  feMachineLock: "Vé được để dành cho máy Lumi Capsule, máy mở ở cấp {n}.",
  feRunway: "Lumi Runway: trận nào cũng là đề hoá trang. Mặc ít nhất {n} món Dreamy, không thì không thắng được.",
  feGetT: "🎃 {q} · +{n} Vé Viên Nang", feWearGet: "🎃 Thưởng hoá trang · +1 Vé Viên Nang",
  feStart: "✨ Sự kiện {e} bắt đầu rồi! Xem banner trên Innex nhé.", feEnded: "Sự kiện đã kết thúc.",
  feSoon: "Sự kiện {e}: còn {n} ngày",
  feDuelTheme: "Hoá trang", feDreamyNeed: "Đề hoá trang: mặc từ {n} món Dreamy ({k}/{n})", feDreamyLose: "Đề hoá trang mà bộ đồ chưa đủ Dreamy, giám khảo không chọn được cậu.",
  feBnNormal: "Lumi Capsule", feBnSet: "Banner {s}", feTopIn: "{item}: còn {n} lượt", feTopNow: "Lượt tới: {item}!", feTopHave: "Đã có {item}",
  feSetHave: "Set {n}/{m}", feOddsT: "Tỉ lệ banner {s}", feOddsTop: "{item}", feOddsSet: "Món khác của set", feOddsElse: "Viên nang thường",
  fePityLine: "{p} lượt chắc ra {item}", feOnlyLine: "Chỉ có trong mấy ngày sự kiện · dùng chung Vé Viên Nang", feSetHit: "Món Midnight Candy!", feTopHit: "MÓN ĐỈNH!",
};

for (const [L, add] of [["en", en], ["vi", vi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
}
