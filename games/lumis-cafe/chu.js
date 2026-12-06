// Chữ trong game, hai thứ tiếng (như Fashionista: mặc định tiếng Anh, nút đổi sang tiếng Việt trong Menu).
// Thêm chữ mới: thêm cùng một khoá vào cả en và vi.
export const LANGS = ["en", "vi"];
const LKEY = "lumis-cafe:lang";

const en = {
  title: "Lumis Café", day: "Day {n}", menu: "Menu", coins: "Coins",
  rotateT: "Turn your device sideways", rotateS: "Lumis Café plays in landscape.",
  drinks: { espresso: "Espresso", latte: "Latte", iced: "Iced coffee", choco: "Hot chocolate", milktea: "Milk tea", croissant: "Croissant", cake: "Strawberry cake" },
  parts: { shot: "espresso shot", milk: "milk", ice: "ice", tea: "tea", cocoa: "cocoa" },
  cups: { hot: "mug", iced: "iced cup", plate: "plate" },
  rTea: "Tea", rCocoa: "Cocoa", rCase: "From the cake case",
  hNoCupCase: "A customer is waiting! Tap a mug (hot), a clear cup (iced) or the cake case.",
  hPlate: "Plate: {c}. Tap a customer to serve it, or the bin to toss it.",
  plate: "Nothing goes on a cake plate", oneMore: "Thanks! And my {d}?",
  shopBtn: "New menu items", shopT: "New menu items", shopP: "Spend coins to add new things to the menu. They stay forever.",
  owned: "On the menu", buyBtn: "Add · {n}", poor: "Need {n} more coins", bought: "{d} is on the menu now!",
  u: { choco: "Hot chocolate", milktea: "Milk tea", case: "Cake case" },
  uDesc: { choco: "Mug + cocoa + milk. A cocoa tin goes on the shelf.", milktea: "Clear cup + tea + milk + ice. Comes with boba.", case: "Croissant and strawberry cake. Just tap the case, no brewing." },
  twoTip: "Some customers now order two things. Serve them one at a time; they wait a bit longer.",
  openT: "Day {n} at Lumis Café", openP: "Mira ties her apron. Level {l}: {n} customers today.",
  openBtn: "Open the shop", recipes: "Recipes",
  rMug: "Mug", rIced: "Iced cup", rShot: "Espresso", rMilk: "Milk", rIce: "Ice",
  hNoCup: "A customer is waiting! Tap a mug (hot drinks) or a clear cup (iced drinks).",
  hEmpty: "Tap the coffee machine, the milk or the ice to fill the cup.",
  hCup: "Cup: {c}. Tap a customer to serve it, or the bin to toss it.",
  hIdle: "Waiting for customers…", hClosing: "That's the last customer today! Serve everyone left.", guestsN: "Guests {a}/{b}", levelUp: "Level {l}! From tomorrow the café gets {n} customers a day.",
  hasCup: "Finish or toss this cup first", twice: "It already has {p}", full: "The cup is full",
  noCup: "Take a cup first", hotIce: "Ice doesn't go in a hot mug", tapOrder: "{d}, please!", bkSaved: "Backup saved", tossed: "Tossed the cup", pouring: "Pouring…",
  wrong: ["That's not what I ordered…", "Hmm, I asked for something else.", "Oops, not mine!"],
  thanks: ["Thank you!", "Smells amazing!", "Yum, thanks Mira!", "Perfect!", "See you tomorrow!"],
  tipN: "+{n} tip", greet: ["One {d}, please!", "Can I get a {d}?", "A {d} for me, please.", "{d}, please!"],
  sumT: "Closed for today", sumP: "Day {n} is done. Mira counts the till.",
  served: "Customers served", sales: "Sold", tips: "Tips", total: "Total today",
  nextDay: "Next day", best: "New best day!",
  back: "Back to the shop", saveBk: "Save backup file", openBk: "Open backup file", home: "Mini Corner", lang: "Language: EN",
  menuInfo: "Day {d} · Level {l} · {c} coins · {s} customers served so far.",
  bkInfo: "Save the café as a file (keep it in Files or iCloud). If the device loses the game, open the file to get everything back.",
  bkNone: "No backup yet.", bkToday: "Last backup: today.", bkYest: "Last backup: yesterday.", bkDays: "Last backup: {n} days ago.", bkOld: " Time for a new one.",
  bkFile: "Backup file saved", bkBad: "This is not a Lumis Café backup file.",
  bkTitle: "Backup", bkQ: "Open this backup?", bkP: "Day {d} · {c} coins.", bkWarn: "The café on this device will be replaced by the backup.",
  bkYes: "Yes, use the backup", no: "No", bkOpened: "Backup opened", midShift: "This shift will start over.",
  paused: "Paused",
};

const vi = {
  title: "Lumis Café", day: "Ngày {n}", menu: "Menu", coins: "Xu",
  rotateT: "Xoay ngang máy nhé", rotateS: "Lumis Café chơi màn hình ngang.",
  drinks: { espresso: "Espresso", latte: "Latte", iced: "Cà phê đá", choco: "Socola nóng", milktea: "Trà sữa", croissant: "Croissant", cake: "Bánh kem dâu" },
  parts: { shot: "espresso", milk: "sữa", ice: "đá", tea: "trà", cocoa: "cacao" },
  cups: { hot: "cốc sứ", iced: "ly đá", plate: "đĩa" },
  rTea: "Trà", rCocoa: "Cacao", rCase: "Lấy ở tủ bánh",
  hNoCupCase: "Có khách đang chờ! Chạm cốc sứ (món nóng), ly trong (món đá) hoặc tủ bánh.",
  hPlate: "Đĩa: {c}. Chạm vào khách để giao, hoặc chạm thùng rác để bỏ.",
  plate: "Đĩa bánh thì không cho gì thêm đâu", oneMore: "Cảm ơn nha! Còn {d} của tớ nữa?",
  shopBtn: "Mở món mới", shopT: "Mở món mới", shopP: "Dùng xu để thêm món vào menu. Mở rồi là có mãi.",
  owned: "Đã có trong menu", buyBtn: "Mở · {n}", poor: "Còn thiếu {n} xu", bought: "Menu có thêm {d} rồi!",
  u: { choco: "Socola nóng", milktea: "Trà sữa", case: "Tủ bánh" },
  uDesc: { choco: "Cốc sứ + cacao + sữa. Có thêm hộp cacao trên kệ.", milktea: "Ly trong + trà + sữa + đá. Có trân châu.", case: "Croissant và bánh kem dâu. Chạm tủ là có bánh, không cần pha." },
  twoTip: "Giờ có khách gọi 2 món một lúc. Giao từng món một; khách chịu chờ lâu hơn chút.",
  openT: "Ngày {n} ở Lumis Café", openP: "Mira thắt tạp dề. Cấp {l}: hôm nay quán đón {n} khách.",
  openBtn: "Mở cửa quán", recipes: "Công thức",
  rMug: "Cốc sứ", rIced: "Ly đá", rShot: "Espresso", rMilk: "Sữa", rIce: "Đá",
  hNoCup: "Có khách đang chờ! Chạm cốc sứ (món nóng) hoặc ly trong (món đá).",
  hEmpty: "Chạm máy pha cà phê, bình sữa hoặc xô đá để cho vào ly.",
  hCup: "Ly: {c}. Chạm vào khách để giao, hoặc chạm thùng rác để bỏ.",
  hIdle: "Đang chờ khách…", hClosing: "Khách cuối hôm nay rồi! Giao nốt cho mọi người nhé.", guestsN: "Khách {a}/{b}", levelUp: "Lên cấp {l}! Từ mai quán đón {n} khách mỗi ngày.",
  hasCup: "Pha xong hoặc bỏ ly này trước đã", twice: "Ly có {p} rồi", full: "Ly đầy rồi",
  noCup: "Lấy ly trước đã", hotIce: "Cốc nóng không cho đá đâu", tapOrder: "Cho tớ {d} nha!", bkSaved: "Đã sao lưu", tossed: "Đã bỏ ly", pouring: "Đang rót…",
  wrong: ["Đâu phải món tớ gọi…", "Ơ, tớ gọi món khác mà.", "Nhầm rồi, không phải của tớ!"],
  thanks: ["Cảm ơn nha!", "Thơm quá đi!", "Ngon ghê, cảm ơn Mira!", "Chuẩn luôn!", "Mai gặp lại nha!"],
  tipN: "+{n} tip", greet: ["Cho tớ một {d} nha!", "Một {d} nhé!", "Tớ lấy {d}!", "{d} giúp tớ nha!"],
  sumT: "Hôm nay đóng cửa", sumP: "Ngày {n} xong rồi. Mira đếm tiền trong két.",
  served: "Khách đã phục vụ", sales: "Tiền bán món", tips: "Tiền tip", total: "Tổng hôm nay",
  nextDay: "Sang ngày mới", best: "Ngày đắt khách nhất!",
  back: "Về quán", saveBk: "Lưu file sao lưu", openBk: "Mở file sao lưu", home: "Mini Corner", lang: "Ngôn ngữ: VI",
  menuInfo: "Ngày {d} · Cấp {l} · {c} xu · đã phục vụ {s} khách.",
  bkInfo: "Lưu quán thành file (cất trong Tệp hoặc iCloud). Lỡ máy mất ván thì mở file là lấy lại hết.",
  bkNone: "Chưa sao lưu lần nào.", bkToday: "Lần sao lưu cuối: hôm nay.", bkYest: "Lần sao lưu cuối: hôm qua.", bkDays: "Lần sao lưu cuối: {n} ngày trước.", bkOld: " Nên lưu bản mới.",
  bkFile: "Đã lưu file sao lưu", bkBad: "File này không phải file sao lưu Lumis Café.",
  bkTitle: "Sao lưu", bkQ: "Mở bản sao lưu này?", bkP: "Ngày {d} · {c} xu.", bkWarn: "Ván trên máy này sẽ bị thay bằng bản sao lưu.",
  bkYes: "Ừ, dùng bản sao lưu", no: "Thôi", bkOpened: "Đã mở bản sao lưu", midShift: "Ca đang làm sẽ làm lại từ đầu.",
  paused: "Đang tạm dừng",
};

const DICT = { en, vi };
let lang = "en";
try { const s = localStorage.getItem(LKEY); if (LANGS.includes(s)) lang = s; } catch (e) {}
export const getLang = () => lang;
export function setLang(l) { lang = LANGS.includes(l) ? l : "en"; try { localStorage.setItem(LKEY, lang); } catch (e) {} }
// tr("day", { n: 3 }) → "Day 3"; khoá trỏ tới mảng/đối tượng thì trả nguyên
export function tr(k, vars) {
  let v = k.split(".").reduce((o, p) => (o == null ? o : o[p]), DICT[lang]);
  if (v == null) v = k.split(".").reduce((o, p) => (o == null ? o : o[p]), en);
  if (typeof v !== "string" || !vars) return v;
  return v.replace(/\{(\w+)\}/g, (_, n) => (vars[n] != null ? vars[n] : ""));
}
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
