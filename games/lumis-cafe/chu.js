// Chữ trong game, hai thứ tiếng (như Fashionista: mặc định tiếng Anh, nút đổi sang tiếng Việt trong Menu).
// Thêm chữ mới: thêm cùng một khoá vào cả en và vi.
export const LANGS = ["en", "vi"];
const LKEY = "lumis-cafe:lang";

const en = {
  title: "Lumis Café", day: "Day {n}", menu: "Menu", coins: "Coins",
  rotateT: "Turn your device sideways", rotateS: "Lumis Café plays in landscape.",
  drinks: { espresso: "Espresso", latte: "Latte", iced: "Iced coffee" },
  parts: { shot: "espresso shot", milk: "milk", ice: "ice" },
  cups: { hot: "mug", iced: "iced cup" },
  openT: "Day {n} at Lumis Café", openP: "Mira ties her apron. The shop is open from 8:00 to 14:00.",
  openBtn: "Open the shop", recipes: "Recipes",
  rMug: "Mug", rIced: "Iced cup", rShot: "Espresso", rMilk: "Milk", rIce: "Ice",
  hNoCup: "A customer is waiting! Tap a mug (hot drinks) or a clear cup (iced drinks).",
  hEmpty: "Tap the coffee machine, the milk or the ice to fill the cup.",
  hCup: "Cup: {c}. Tap a customer to serve it, or the bin to toss it.",
  hIdle: "Waiting for customers…", hClosing: "Closing time! Serve the last customers.",
  hasCup: "Finish or toss this cup first", twice: "It already has {p}", full: "The cup is full",
  noCup: "Take a cup first", hotIce: "Ice doesn't go in a hot mug", tapOrder: "{d}, please!", bkSaved: "Backup saved", tossed: "Tossed the cup", pouring: "Pouring…",
  wrong: ["That's not what I ordered…", "Hmm, I asked for something else.", "Oops, not mine!"],
  thanks: ["Thank you!", "Smells amazing!", "Yum, thanks Mira!", "Perfect!", "See you tomorrow!"],
  tipN: "+{n} tip", greet: ["One {d}, please!", "Can I get a {d}?", "A {d} for me, please.", "{d}, please!"],
  sumT: "Closed for today", sumP: "Day {n} is done. Mira counts the till.",
  served: "Customers served", sales: "Drinks sold", tips: "Tips", total: "Total today",
  nextDay: "Next day", best: "New best day!",
  back: "Back to the shop", saveBk: "Save backup file", openBk: "Open backup file", home: "Mini Corner", lang: "Language: EN",
  menuInfo: "Day {d} · {c} coins · {s} customers served so far.",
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
  drinks: { espresso: "Espresso", latte: "Latte", iced: "Cà phê đá" },
  parts: { shot: "espresso", milk: "sữa", ice: "đá" },
  cups: { hot: "cốc sứ", iced: "ly đá" },
  openT: "Ngày {n} ở Lumis Café", openP: "Mira thắt tạp dề. Quán mở cửa từ 8:00 tới 14:00.",
  openBtn: "Mở cửa quán", recipes: "Công thức",
  rMug: "Cốc sứ", rIced: "Ly đá", rShot: "Espresso", rMilk: "Sữa", rIce: "Đá",
  hNoCup: "Có khách đang chờ! Chạm cốc sứ (món nóng) hoặc ly trong (món đá).",
  hEmpty: "Chạm máy pha cà phê, bình sữa hoặc xô đá để cho vào ly.",
  hCup: "Ly: {c}. Chạm vào khách để giao, hoặc chạm thùng rác để bỏ.",
  hIdle: "Đang chờ khách…", hClosing: "Hết giờ rồi! Giao nốt cho mấy khách cuối.",
  hasCup: "Pha xong hoặc bỏ ly này trước đã", twice: "Ly có {p} rồi", full: "Ly đầy rồi",
  noCup: "Lấy ly trước đã", hotIce: "Cốc nóng không cho đá đâu", tapOrder: "Cho tớ {d} nha!", bkSaved: "Đã sao lưu", tossed: "Đã bỏ ly", pouring: "Đang rót…",
  wrong: ["Đâu phải món tớ gọi…", "Ơ, tớ gọi món khác mà.", "Nhầm rồi, không phải của tớ!"],
  thanks: ["Cảm ơn nha!", "Thơm quá đi!", "Ngon ghê, cảm ơn Mira!", "Chuẩn luôn!", "Mai gặp lại nha!"],
  tipN: "+{n} tip", greet: ["Cho tớ một {d} nha!", "Một {d} nhé!", "Tớ lấy {d}!", "{d} giúp tớ nha!"],
  sumT: "Hôm nay đóng cửa", sumP: "Ngày {n} xong rồi. Mira đếm tiền trong két.",
  served: "Khách đã phục vụ", sales: "Tiền bán nước", tips: "Tiền tip", total: "Tổng hôm nay",
  nextDay: "Sang ngày mới", best: "Ngày đắt khách nhất!",
  back: "Về quán", saveBk: "Lưu file sao lưu", openBk: "Mở file sao lưu", home: "Mini Corner", lang: "Ngôn ngữ: VI",
  menuInfo: "Ngày {d} · {c} xu · đã phục vụ {s} khách.",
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
