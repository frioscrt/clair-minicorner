// Chữ trong Lumi Curl, hai thứ tiếng (mặc định tiếng Anh, đổi sang tiếng Việt trong Menu như các game khác).
// Thêm chữ mới: thêm cùng một khoá vào cả en và vi.
export const LANGS = ["en", "vi"];
const LKEY = "lumi-curl:lang";

const en = {
  title: "Lumi Curl", day: "Day {n}", menu: "Menu", lv: "Lv {n}",
  rotateT: "Turn your device sideways", rotateS: "Lumi Curl plays in landscape.",
  tools: { wash: "Wash", cut: "Cut", perm: "Curl / Straighten", dye: "Dye", dry: "Blow-dry", updo: "Updo / Braid", acc: "Clips & bows" },
  svc: { wash: "Wash", treat: "Hair mask", cut: "Cut", perm: "Curl", straighten: "Straighten", dye: "Dye", updo: "Updo", acc: "Accessory", dry: "Blow-dry" },
  tex: { straight: "Straight", wavy: "Wavy perm", curly: "Curly perm" },
  cuts: { long: "Long straight", layeredLong: "Long layers", himeLong: "Long hime", straightMed: "Shoulder length", layeredMed: "Shoulder layers", himeCut: "Hime cut",
    shaggyMed: "Shag", flip: "Flip ends", bob: "Bob", himeBob: "Hime bob", layeredShort: "Short layers", sideBob: "Side bob", asym: "Asymmetric", wolf: "Wolf cut", bixie: "Bixie", pixie: "Pixie" },
  forms: { halfUp: "Half-up", clawUp: "Claw clip up", lowBunMed: "Low bun", highPony: "High ponytail", sidePony: "Side ponytail", twintail: "Twin tails", lowTwin: "Low twin tails",
    braidSingle: "Single braid", twinBraids: "Twin braids", sideBraid: "Side braid", crownBraid: "Crown braid", bunHigh: "Top bun", bunLow: "Low chignon", doubleBuns: "Space buns",
    twistHalfUp: "Twisted half-up", ribbonUpdo: "Ribbon updo" },
  colors: { black: "Black", darkBrown: "Dark brown", brown: "Brown", caramel: "Caramel", blonde: "Blonde", auburn: "Auburn", pink: "Pastel pink", lilac: "Lilac", mint: "Mint", sky: "Sky blue" },
  accs: { "clip/star": "Star clip", "clip/heart": "Heart clips", "clip/flower": "Flower clip", "clip/butterfly": "Butterfly clips", "clip/barretteDeco": "Barrette",
    "bow/big": "Side bow", "bow/twin": "Twin bows", "bow/largeTop": "Big bow", "headband/plain": "Headband", "headband/bowBand": "Bow headband", "headband/lace": "Lace headband",
    "tie/scrunchie": "Scrunchie", "tie/ribbon": "Ribbon tie", "tie/pompom": "Pom-pom tie" },
  shampoo: "Shampoo", mask: "Shampoo + hair mask", none: "Take off", rub: "Rub the hair to make foam!", rubDry: "Move the dryer over the hair!",
  rinsed: "Rinsed! Hair is wet now.", dried: "All dry and fluffy!",
  why: { washFirst: "Wash first, sweetie!", dryFirst: "Blow-dry first, then style.", cantGrow: "Hair can't grow back! Pick something shorter.", tooShort: "Too short to curl.",
    curlyLong: "Curly perms need long hair.", tooShortForm: "Not long enough for that.", tieNeedsForm: "Tie the hair up first.", formOn: "Take the updo down first.",
    dryAlready: "Already dry!", same: "It's already like that.", bad: "Hmm?" },
  pickTool: "Pick a tool from the cart. Start with a wash!",
  suriTip: "Match the photo! Cuts can't be undone, so look twice.",
  needDone: "Wash and blow-dry before you finish.", done: "Done!", photo: "Wants this", from: "Now",
  ask: ["Can you make me look like this?", "I saw this online. Possible?", "This one, please! I'm so excited!", "My friend got this. I want it too!"],
  askTreat: "And a hair mask, please. My hair is so dry.",
  r3: ["Oh wow! It's exactly the photo!", "I love it! I'm coming back for sure!", "Perfect! Lina, you're a magician!"],
  r2: ["Pretty! Not quite the photo, but cute.", "I like it. Thank you!", "Nice! Close enough."],
  r1: ["Um… that's not what I showed you.", "It's… different. Thanks, I guess.", "Hmm. My hair will grow back."],
  tapGuest: "Tap the customer to start.", walking: "A customer is coming in…",
  openT: "Day {n} at Lumi Curl", openP: "Lina helps out at Suri's hair salon in Port Lumi. {g} customers are booked today.",
  suriHi: "Morning, Lina! Scissors sharp? Let's make some hair magic!",
  rules: "Each customer shows you a photo. Wash, cut, curl, dye, blow-dry and style until it matches. Cuts only go shorter, so a bad cut can't be fixed. Better match, better pay and tips.",
  unlocks: "Unlocked: {t}.", nextUnlock: "Next at Lv {n}: {t}.",
  openBtn: "Open the salon",
  sumT: "Closed for today", sumP: "Day {n} is done. Suri sweeps up the hair.",
  served: "Customers", fees: "Your pay", tips: "Tips", stars: "Stars", total: "Total today",
  nextDay: "Next day", best: "New best day!", lvUp: "Level up! Lv {n}: {g} customers a day. New: {t}.",
  xpTo: "{a}/{b} ★ to next level", xpMax: "Top level", pastel: "pastel colours",
  back: "Back to the salon", saveBk: "Save backup file", openBk: "Open backup file", home: "Mini Corner", lang: "Language: EN",
  menuInfo: "Day {d} · {c} coins · {s} customers · {x} ★.",
  bkInfo: "Save the salon as a file (keep it in Files or iCloud). If this device loses your game, open the file to get it back.",
  bkNone: "No backup yet.", bkToday: "Last backup: today.", bkYest: "Last backup: yesterday.", bkDays: "Last backup: {n} days ago.", bkOld: " Time for a new one.",
  bkFile: "Backup file saved", bkSaved: "Backed up", bkBad: "This isn't a Lumi Curl backup file.",
  bkTitle: "Backup", bkQ: "Open this backup?", bkP: "Day {d} · {c} coins.", bkWarn: "The game on this device will be replaced.",
  bkYes: "Yes, use the backup", no: "Cancel", bkOpened: "Backup opened", midShift: "Today starts over.",
  paused: "Paused", guestN: "Customer {a}/{b}", tip: "TIP", locked: "Lv {n}",
};
const vi = {
  title: "Lumi Curl", day: "Ngày {n}", menu: "Menu", lv: "Cấp {n}",
  rotateT: "Xoay ngang máy nhé", rotateS: "Lumi Curl chơi màn hình ngang.",
  tools: { wash: "Gội", cut: "Cắt", perm: "Uốn / Duỗi", dye: "Nhuộm", dry: "Sấy", updo: "Búi / Tết", acc: "Kẹp, nơ" },
  svc: { wash: "Gội", treat: "Ủ hấp", cut: "Cắt", perm: "Uốn", straighten: "Duỗi", dye: "Nhuộm", updo: "Búi/tết", acc: "Phụ kiện", dry: "Sấy" },
  tex: { straight: "Duỗi thẳng", wavy: "Uốn sóng", curly: "Uốn xoăn" },
  cuts: { long: "Dài thẳng", layeredLong: "Dài tỉa tầng", himeLong: "Hime dài", straightMed: "Ngang vai", layeredMed: "Ngang vai tỉa tầng", himeCut: "Hime ngang vai",
    shaggyMed: "Shag", flip: "Uốn cụp ngoài", bob: "Bob", himeBob: "Bob hime", layeredShort: "Ngắn tỉa tầng", sideBob: "Bob lệch", asym: "Bất đối xứng", wolf: "Wolf cut", bixie: "Bixie", pixie: "Pixie" },
  forms: { halfUp: "Buộc nửa đầu", clawUp: "Kẹp càng cua", lowBunMed: "Búi thấp", highPony: "Đuôi ngựa cao", sidePony: "Đuôi ngựa lệch", twintail: "Hai bên cao", lowTwin: "Hai bên thấp",
    braidSingle: "Tết một bím", twinBraids: "Tết hai bím", sideBraid: "Tết lệch", crownBraid: "Tết vương miện", bunHigh: "Búi cao", bunLow: "Búi thấp sang", doubleBuns: "Hai búi",
    twistHalfUp: "Xoắn nửa đầu", ribbonUpdo: "Búi ruy băng" },
  colors: { black: "Đen", darkBrown: "Nâu đậm", brown: "Nâu", caramel: "Nâu caramel", blonde: "Vàng", auburn: "Nâu đỏ", pink: "Hồng pastel", lilac: "Tím lilac", mint: "Xanh mint", sky: "Xanh da trời" },
  accs: { "clip/star": "Kẹp sao", "clip/heart": "Kẹp tim", "clip/flower": "Kẹp hoa", "clip/butterfly": "Kẹp bướm", "clip/barretteDeco": "Kẹp đính đá",
    "bow/big": "Nơ bên", "bow/twin": "Nơ đôi", "bow/largeTop": "Nơ to", "headband/plain": "Băng đô", "headband/bowBand": "Băng đô nơ", "headband/lace": "Băng đô ren",
    "tie/scrunchie": "Chun vải", "tie/ribbon": "Dây ruy băng", "tie/pompom": "Chun bông" },
  shampoo: "Dầu gội", mask: "Dầu gội + ủ hấp", none: "Gỡ ra", rub: "Xoa lên tóc cho nổi bọt!", rubDry: "Đưa máy sấy qua lại trên tóc!",
  rinsed: "Xả xong! Tóc đang ướt.", dried: "Khô rồi, phồng xinh!",
  why: { washFirst: "Gội trước đã cưng!", dryFirst: "Sấy khô rồi mới tạo kiểu nha.", cantGrow: "Tóc không mọc lại được đâu! Chọn kiểu ngắn hơn.", tooShort: "Tóc ngắn quá, uốn không lên.",
    curlyLong: "Uốn xoăn cần tóc dài.", tooShortForm: "Tóc chưa đủ dài cho kiểu này.", tieNeedsForm: "Buộc tóc lên trước đã.", formOn: "Gỡ búi ra trước đã.",
    dryAlready: "Khô rồi mà!", same: "Tóc đang y vậy rồi.", bad: "Hả?" },
  pickTool: "Chọn dụng cụ trên xe đẩy. Gội trước nha!",
  suriTip: "Làm giống ảnh nha! Cắt rồi là không sửa được, nhìn kỹ hai lần.",
  needDone: "Gội và sấy khô rồi mới xong.", done: "Xong!", photo: "Muốn thế này", from: "Hiện tại",
  ask: ["Làm giúp tớ giống ảnh này nha?", "Tớ thấy kiểu này trên mạng. Làm được không?", "Kiểu này nè! Háo hức ghê!", "Bạn tớ làm kiểu này, tớ cũng muốn!"],
  askTreat: "Ủ hấp luôn giúp tớ nha, tóc khô xơ quá.",
  r3: ["Trời ơi! Y chang ảnh luôn!", "Mê quá! Chắc chắn tớ quay lại!", "Hoàn hảo! Lina là phù thuỷ hả?"],
  r2: ["Xinh nè! Không giống ảnh lắm nhưng dễ thương.", "Tớ thích. Cảm ơn nha!", "Được đó! Gần giống rồi."],
  r1: ["Ơ… đâu phải kiểu tớ đưa.", "Nó… khác khác. Cảm ơn ha.", "Hừm. Thôi tóc còn mọc lại."],
  tapGuest: "Chạm vào khách để bắt đầu.", walking: "Có khách đang vào…",
  openT: "Ngày {n} ở Lumi Curl", openP: "Lina làm thêm ở tiệm tóc của Suri ở Port Lumi. Hôm nay có {g} khách đặt lịch.",
  suriHi: "Chào Lina! Kéo mài bén chưa? Làm phép cho tóc nào!",
  rules: "Mỗi khách đưa một tấm ảnh. Gội, cắt, uốn, nhuộm, sấy, tạo kiểu cho giống ảnh. Tóc chỉ cắt ngắn đi được, cắt lố là không sửa được. Càng giống ảnh càng nhiều tiền công và tip.",
  unlocks: "Đã mở: {t}.", nextUnlock: "Cấp {n} mở thêm: {t}.",
  openBtn: "Mở cửa tiệm",
  sumT: "Đóng cửa hôm nay", sumP: "Xong ngày {n}. Suri đang quét tóc.",
  served: "Số khách", fees: "Tiền công", tips: "Tip", stars: "Sao", total: "Tổng hôm nay",
  nextDay: "Sang ngày mới", best: "Ngày đắt khách nhất!", lvUp: "Lên cấp! Cấp {n}: mỗi ngày {g} khách. Mở thêm: {t}.",
  xpTo: "{a}/{b} ★ nữa lên cấp", xpMax: "Cấp cao nhất", pastel: "màu pastel",
  back: "Về tiệm", saveBk: "Lưu file sao lưu", openBk: "Mở file sao lưu", home: "Mini Corner", lang: "Ngôn ngữ: VI",
  menuInfo: "Ngày {d} · {c} xu · đã làm cho {s} khách · {x} ★.",
  bkInfo: "Lưu tiệm thành file (cất trong Tệp hoặc iCloud). Lỡ máy mất ván thì mở file là lấy lại hết.",
  bkNone: "Chưa sao lưu lần nào.", bkToday: "Lần sao lưu cuối: hôm nay.", bkYest: "Lần sao lưu cuối: hôm qua.", bkDays: "Lần sao lưu cuối: {n} ngày trước.", bkOld: " Nên lưu bản mới.",
  bkFile: "Đã lưu file sao lưu", bkSaved: "Đã sao lưu", bkBad: "File này không phải file sao lưu Lumi Curl.",
  bkTitle: "Sao lưu", bkQ: "Mở bản sao lưu này?", bkP: "Ngày {d} · {c} xu.", bkWarn: "Ván trên máy này sẽ bị thay bằng bản sao lưu.",
  bkYes: "Ừ, dùng bản sao lưu", no: "Thôi", bkOpened: "Đã mở bản sao lưu", midShift: "Ngày hôm nay sẽ làm lại từ đầu.",
  paused: "Đang tạm dừng", guestN: "Khách {a}/{b}", tip: "TIP", locked: "Cấp {n}",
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
