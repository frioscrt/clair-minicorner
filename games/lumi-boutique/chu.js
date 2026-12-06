// Chữ trong game, hai thứ tiếng (như Fashionista, Lumis Café: mặc định tiếng Anh, nút đổi sang tiếng Việt trong Menu).
// Thêm chữ mới: thêm cùng một khoá vào cả en và vi.
export const LANGS = ["en", "vi"];
const LKEY = "lumi-boutique:lang";

const en = {
  title: "Lumi Boutique", day: "Day {n}", menu: "Menu", coins: "Coins", lv: "Lv {n}",
  rotateT: "Turn your device sideways", rotateS: "Lumi Boutique plays in landscape.",
  themes: { school: "school", picnic: "a picnic", beach: "the beach", date: "a date", interview: "a job interview", sports: "sports day", travel: "a trip", party: "a party", concert: "a concert" },
  themeT: { school: "School", picnic: "Picnic", beach: "Beach day", date: "Date", interview: "Interview", sports: "Sports day", travel: "Travel", party: "Party", concert: "Concert" },
  styles: { casual: "Casual", cute: "Cute", office: "Office", sporty: "Sporty", vintage: "Vintage", boho: "Boho", street: "Street", y2k: "Y2K", elegant: "Elegant" },
  ask: ["I'm off to {t}. Something {s}, please!", "Can you dress me for {t}? I love {s}.", "Help! I'm going to {t} tomorrow. {s} vibes?", "I need an outfit for {t}. {s}, if you can."],
  askMira: "Lina! I'm going to {t}. Make me {s}, pretty please?",
  askKai: "Yo Lina. Heading to {t} later. Keep it {s}.",
  racks: { top: "Tops", bottom: "Pants", skirt: "Skirts", dress: "Dresses", shoes: "Shoes", acc: "Extras" },
  none: "None",
  need: "Pick a top + pants or skirt (or a dress), and shoes.",
  done: "Done!", tapGuest: "Tap the customer to start styling.", walking: "A customer is coming in…",
  styleT: "Styling", forT: "Request",
  r3: ["I LOVE it! You're a genius!", "This is perfect, I'm buying all of it!", "Wow, exactly what I wanted!"],
  r2: ["Pretty nice, thank you!", "I like it. Good pick!", "Cute! Not quite what I pictured, but cute."],
  r1: ["Hmm… I'll take it, I guess.", "Not really my thing, but okay.", "It's… fine. Thanks."],
  roseHi: "Darling, the shop opens soon. Make our customers shine.",
  openT: "Day {n} at Lumi Boutique", openP: "Lina helps out at Madame Rose's boutique. {g} customers are booked today.",
  openBtn: "Open the shop", rules: "Each customer asks for an occasion and a style. Dress them from the racks: matching items earn stars. You get a cut of what they buy, plus tips. Happy customers buy the whole outfit; 2 stars, only the pieces that fit; 1 star, just one piece.",
  boughtN: "Bought {n}/{m}",
  sumT: "Closed for today", sumP: "Day {n} is done. Madame Rose counts the till.",
  served: "Customers styled", sales: "Your cut of sales", tips: "Tips", stars: "Stars", total: "Total today",
  nextDay: "Next day", best: "New best day!", lvUp: "Level up! Lv {n}: now {g} customers a day.",
  xpTo: "{a}/{b} ★ to next level", xpMax: "Top level",
  back: "Back to the shop", saveBk: "Save backup file", openBk: "Open backup file", home: "Mini Corner", lang: "Language: EN",
  menuInfo: "Day {d} · {c} coins · {s} customers styled · {x} ★.",
  bkInfo: "Save the boutique as a file (keep it in Files or iCloud). If the device loses the game, open the file to get everything back.",
  bkNone: "No backup yet.", bkToday: "Last backup: today.", bkYest: "Last backup: yesterday.", bkDays: "Last backup: {n} days ago.", bkOld: " Time for a new one.",
  bkFile: "Backup file saved", bkSaved: "Backup saved", bkBad: "This is not a Lumi Boutique backup file.",
  bkTitle: "Backup", bkQ: "Open this backup?", bkP: "Day {d} · {c} coins.", bkWarn: "The boutique on this device will be replaced by the backup.",
  bkYes: "Yes, use the backup", no: "No", bkOpened: "Backup opened", midShift: "Today's shift will start over.",
  paused: "Paused", guestN: "Customer {a}/{b}", tip: "TIP",
  racksBtn: "Shelves", shopT: "New shelves", shopP: "Spend coins to add shelves to the shop. A new style shelf brings customers who ask for that style.",
  shopItems: "{n} pieces", shopStyle: "Customers start asking for {s}.", shopRare: "Rare pieces: you earn 30 coins for each one sold.", shopSuper: "Very rare pieces: you earn 90 coins for each one sold.",
  shopThemes: "New occasions: {t}.", buy: "Open", owned: "Open ✓", needLv: "From Lv {n}", needCoins: "Need {p}", boughtRack: "{r} is open! Find the new pieces on the shelves.",
  rackNames: { boho: "Boho shelf", street: "Street shelf", y2k: "Y2K shelf", elegant: "Elegant shelf", rare: "Rare shelf", super: "Very rare shelf" },
  rarity: { rare: "Rare", super: "Very rare" }, roseShelf: "Which shelf shall we open, darling? Tap one to see it.",
};

const vi = {
  title: "Lumi Boutique", day: "Ngày {n}", menu: "Menu", coins: "Xu", lv: "Cấp {n}",
  rotateT: "Xoay ngang máy nhé", rotateS: "Lumi Boutique chơi màn hình ngang.",
  themes: { school: "đi học", picnic: "đi picnic", beach: "đi biển", date: "đi hẹn hò", interview: "đi phỏng vấn", sports: "dự hội thao", travel: "đi du lịch", party: "đi tiệc", concert: "đi concert" },
  themeT: { school: "Đi học", picnic: "Picnic", beach: "Đi biển", date: "Hẹn hò", interview: "Phỏng vấn", sports: "Hội thao", travel: "Du lịch", party: "Tiệc", concert: "Concert" },
  styles: { casual: "Casual", cute: "Cute", office: "Công sở", sporty: "Thể thao", vintage: "Vintage", boho: "Boho", street: "Street", y2k: "Y2K", elegant: "Thanh lịch" },
  ask: ["Tớ sắp {t}. Chọn giúp tớ bộ nào {s} nha!", "Cậu phối giúp tớ bộ {t} được không? Tớ thích kiểu {s}.", "Cứu tớ với, mai tớ {t}. Kiểu {s} nhé?", "Tớ cần một bộ để {t}, theo kiểu {s} nha."],
  askMira: "Lina ơi! Tớ sắp {t}. Phối cho tớ bộ {s} đi mà!",
  askKai: "Ê Lina. Chút nữa tớ {t}. Cho bộ {s} là được.",
  racks: { top: "Áo", bottom: "Quần", skirt: "Chân váy", dress: "Đầm", shoes: "Giày", acc: "Phụ kiện" },
  none: "Không đeo",
  need: "Chọn áo + quần hoặc chân váy (hoặc một chiếc đầm), và giày.",
  done: "Xong!", tapGuest: "Chạm vào khách để bắt đầu phối đồ.", walking: "Có khách đang vào…",
  styleT: "Phối đồ", forT: "Khách muốn",
  r3: ["Mê quá trời! Cậu đỉnh thật!", "Chuẩn luôn, tớ lấy hết bộ này!", "Đúng y cái tớ muốn!"],
  r2: ["Xinh đó, cảm ơn cậu!", "Tớ thích nha. Chọn khéo ghê!", "Dễ thương! Không giống tớ tưởng lắm, mà vẫn xinh."],
  r1: ["Ừm… thôi tớ lấy vậy.", "Không hợp gu tớ lắm, nhưng được.", "Cũng… được. Cảm ơn nha."],
  roseHi: "Cưng à, tiệm sắp mở cửa. Làm khách của chúng ta toả sáng nhé.",
  openT: "Ngày {n} ở Lumi Boutique", openP: "Lina làm thêm ở tiệm của Madame Rose. Hôm nay có {g} khách đặt lịch.",
  openBtn: "Mở cửa tiệm", rules: "Mỗi khách nói dịp họ sắp đi và style họ thích. Lấy đồ trên kệ phối cho khách: món càng hợp càng nhiều sao. Cậu được phần trăm tiền đồ khách mua, cộng tip. Khách 3 sao mua cả bộ; 2 sao chỉ mua mấy món hợp; 1 sao mua đúng 1 món.",
  boughtN: "Mua {n}/{m} món",
  sumT: "Hôm nay đóng cửa", sumP: "Ngày {n} xong rồi. Madame Rose đếm tiền trong két.",
  served: "Khách đã phối đồ", sales: "Phần trăm tiền đồ", tips: "Tiền tip", stars: "Sao", total: "Tổng hôm nay",
  nextDay: "Sang ngày mới", best: "Ngày đắt khách nhất!", lvUp: "Lên cấp! Cấp {n}: giờ mỗi ngày có {g} khách.",
  xpTo: "{a}/{b} ★ nữa lên cấp", xpMax: "Cấp cao nhất",
  back: "Về tiệm", saveBk: "Lưu file sao lưu", openBk: "Mở file sao lưu", home: "Mini Corner", lang: "Ngôn ngữ: VI",
  menuInfo: "Ngày {d} · {c} xu · đã phối cho {s} khách · {x} ★.",
  bkInfo: "Lưu tiệm thành file (cất trong Tệp hoặc iCloud). Lỡ máy mất ván thì mở file là lấy lại hết.",
  bkNone: "Chưa sao lưu lần nào.", bkToday: "Lần sao lưu cuối: hôm nay.", bkYest: "Lần sao lưu cuối: hôm qua.", bkDays: "Lần sao lưu cuối: {n} ngày trước.", bkOld: " Nên lưu bản mới.",
  bkFile: "Đã lưu file sao lưu", bkSaved: "Đã sao lưu", bkBad: "File này không phải file sao lưu Lumi Boutique.",
  bkTitle: "Sao lưu", bkQ: "Mở bản sao lưu này?", bkP: "Ngày {d} · {c} xu.", bkWarn: "Ván trên máy này sẽ bị thay bằng bản sao lưu.",
  bkYes: "Ừ, dùng bản sao lưu", no: "Thôi", bkOpened: "Đã mở bản sao lưu", midShift: "Ca hôm nay sẽ làm lại từ đầu.",
  paused: "Đang tạm dừng", guestN: "Khách {a}/{b}", tip: "TIP",
  racksBtn: "Kệ đồ", shopT: "Mở thêm kệ", shopP: "Dùng xu mở thêm kệ đồ cho tiệm. Mở kệ style mới thì có khách bắt đầu đòi style đó.",
  shopItems: "{n} món", shopStyle: "Khách bắt đầu đòi style {s}.", shopRare: "Đồ hiếm: mỗi món khách mua, cậu được 30 xu.", shopSuper: "Đồ rất hiếm: mỗi món khách mua, cậu được 90 xu.",
  shopThemes: "Dịp mới: {t}.", buy: "Mở", owned: "Đã mở ✓", needLv: "Từ cấp {n}", needCoins: "Cần {p}", boughtRack: "Đã mở {r}! Món mới nằm trên các kệ.",
  rackNames: { boho: "Kệ Boho", street: "Kệ Street", y2k: "Kệ Y2K", elegant: "Kệ Thanh lịch", rare: "Kệ đồ hiếm", super: "Kệ đồ rất hiếm" },
  rarity: { rare: "Hiếm", super: "Rất hiếm" }, roseShelf: "Cưng muốn mở kệ nào? Chạm vào kệ để xem nhé.",
};

const DICT = { en, vi };
let lang = "en";
try { const s = localStorage.getItem(LKEY); if (LANGS.includes(s)) lang = s; } catch (e) {}
export const getLang = () => lang;
export function setLang(l) { lang = LANGS.includes(l) ? l : "en"; try { localStorage.setItem(LKEY, lang); } catch (e) {} }
export function tr(k, vars) {
  let v = k.split(".").reduce((o, p) => (o == null ? o : o[p]), DICT[lang]);
  if (v == null) v = k.split(".").reduce((o, p) => (o == null ? o : o[p]), en);
  if (typeof v !== "string" || !vars) return v;
  return v.replace(/\{(\w+)\}/g, (_, n) => (vars[n] != null ? vars[n] : ""));
}
export const pick = (a, r = Math.random) => a[Math.floor(r() * a.length)];
export const DICTS = DICT;
