// Chữ trong game Lumi Sparkle, hai thứ tiếng (như các game Mini Corner khác: mặc định tiếng Anh, đổi trong Menu).
// Thêm chữ mới: thêm cùng một khoá vào cả en và vi.
export const LANGS = ["en", "vi"];
const LKEY = "lumi-sparkle:lang";

const en = {
  title: "Lumi Sparkle", day: "Day {n}", menu: "Menu", lv: "Lv {n}",
  rotateT: "Turn your device sideways", rotateS: "Lumi Sparkle plays in landscape.",
  tag: { casual: "Casual", cute: "Cute", office: "Office", sporty: "Sporty", vintage: "Vintage", boho: "Boho", street: "Street", y2k: "Y2K", elegant: "Elegant",
    date: "Date", beach: "Beach day", party: "Party", school: "School", picnic: "Picnic", concert: "Concert", travel: "Travel", interview: "Interview", sports: "Sports day" },
  cat: { shoes: "shoes", socks: "socks", jewel: "jewelry", bag: "bag", head: "hair piece", glasses: "glasses" },
  boardT: "Today's trends",
  junoHi: "Morning, Lina! Three trends are hot today. Build a collection for each, then we shoot the ads.",
  junoHi2: "Hey Lina! New day, new trends. Let's sell some sparkle.",
  startBtn: "Start the shift",
  shiftTtl: "Part-time shift", shiftHi: "Hey Lina, welcome to your shift! Three trends today: one collection each, then we shoot the ads. Job level {l}.", shiftN: "Shift {n}",
  shiftRules: "Each trend = one collection of 4 pieces. Pick the piece that fits the trend: 3 of 4 right and the collection is in. Every collection that's in becomes one ad shoot. Each ad adds a bonus to your wage.",
  shiftBonus: "Ad bonus", shiftOut: "Clock out", shiftSay: "Thanks for the help today! Your wage is waiting on your phone.",
  rules: "Each trend = one collection of 4 pieces. Pick the piece that fits the trend: 3 of 4 right and the collection is in. Every collection that's in becomes one ad shoot (a card-matching round). Pay: 50 coins a day, plus 50 for each ad, plus 30 if all three ads are done.",
  colN: "Collection {a}/{b}",
  ask: "Which {c} fits {t}?",
  right: "Yes! That fits.", wrong: "Hmm, not quite. This one fits:",
  passT: "Collection approved!", failT: "Collection not ready…", gotN: "{a}/{b} right",
  passSay: "Love it. This one goes in the ad!", failSay: "Close, but it won't sell the trend. Next one!",
  next: "Next", toStudio: "To the photo studio", noAds: "No collection made it today. Only the day's wage this time.",
  adN: "Ad shoot {a}/{b}", missLeft: "Misses left", pairsLeft: "Pairs",
  studioHint: "Flip two cards. Find all the matching pairs before you run out of misses.",
  adWin: "Click! Ad done ✨", adLose: "Out of misses… this ad didn't work out.",
  sumT: "End of the shift", sumSay: "Good work today, Lina. Here's your pay.",
  sumCols: "Collections approved", sumAds: "Ads done", wage: "Day wage", commission: "Ad commission", bonus: "All-3 bonus", total: "Total",
  nextDay: "Next day", lvUp: "Level up! Lv {n}", best: "Best day so far!",
  lvNote: { 2: "Rare pieces arrive in the shop.", 3: "Trends get trickier: two tags at once. 8 pairs per ad.", 4: "Fewer misses allowed.", 5: "Very rare pieces arrive. 10 pairs per ad." },
  xpTo: "{a}/{b} ads to next level", xpMax: "Top level",
  back: "Back", saveBk: "Save backup file", openBk: "Open backup file", home: "Mini Corner", lang: "Language: EN", sfxOn: "Sound: on", sfxOff: "Sound: off", musOn: "Music: on", musOff: "Music: off",
  menuInfo: "Day {d} · {c} coins · {x} ads done.",
  bkInfo: "Save the shop as a file (keep it in Files or iCloud). If the device loses the game, open the file to get everything back.",
  bkFile: "Backup file saved", bkSaved: "Backup saved", bkBad: "This is not a Lumi Sparkle backup file.",
  bkQ: "Open this backup?", bkP: "Day {d} · {c} coins. The shop on this device will be replaced.", bkYes: "Yes, use the backup", no: "No", bkOpened: "Backup opened",
  cornerBtn: "Upgrades & decor", hintT: "Juno's note: not this one",
  corner: { title: "Upgrades & decor", done: "Back to the shop", tabDecor: "Decor", tabUp: "Upgrades", buy: "Buy", using: "In the shop", owned: "Owned", ownedUp: "Owned",
    lockLv: "Lv {n}", needLv: "Unlocks at Lv {n}.", needCoins: "{c} more coins.", bought: "Bought! Juno says it's a whole vibe.",
    hint: "Tap a spot in the shop or pick from the list. Try things on before you buy.", hintUp: "Upgrades make the quiz and the ad shoots easier, or pay more per ad.",
    slots: { wall: "Wall", floor: "Floor", lamp: "Lamps", sign: "Sign", plant: "Plant", rug: "Rug" },
    names: { camera: "New camera", lookbook: "Trend notebook", softbox: "Studio lights", ledBoard: "LED screen",
      wallMint: "Mint stripes", wallPink: "Pink hearts", wallLav: "Lilac dots", wallNight: "Starry night",
      floorHoney: "Honey wood", floorCheck: "Lilac check", floorTerrazzo: "Terrazzo",
      lampStar: "Star lamps", lampGlobe: "Glass globes", lampMoon: "Moon lamps", lampDisco: "Disco balls",
      signLav: "Lilac sign", signPink: "Pink sign", signMint: "Mint sign", signNeon: "Neon sign",
      plantNone: "No plant", plantMonstera: "Monstera", plantCactus: "Heart cactus", plantPalm: "Little palm",
      rugNone: "No rug", rugLav: "Lilac dot rug", rugStar: "Star rug", rugCheck: "Y2K check rug" },
    desc: { camera: "+2 misses in every ad shoot.", lookbook: "Each quiz question crosses out 1 wrong piece for you.",
      softbox: "Every ad shoot starts by showing all cards for 1.5 s.", ledBoard: "+10 coins for every ad done." } },
  midShift: "Today's shift will start over.",
};

const vi = {
  title: "Lumi Sparkle", day: "Ngày {n}", menu: "Menu", lv: "Cấp {n}",
  rotateT: "Xoay ngang máy nhé", rotateS: "Lumi Sparkle chơi màn hình ngang.",
  tag: { casual: "Casual", cute: "Cute", office: "Công sở", sporty: "Thể thao", vintage: "Vintage", boho: "Boho", street: "Street", y2k: "Y2K", elegant: "Thanh lịch",
    date: "Hẹn hò", beach: "Đi biển", party: "Tiệc", school: "Đi học", picnic: "Picnic", concert: "Concert", travel: "Du lịch", interview: "Phỏng vấn", sports: "Hội thao" },
  cat: { shoes: "đôi giày", socks: "đôi tất", jewel: "món trang sức", bag: "chiếc túi", head: "món cài tóc", glasses: "cặp kính" },
  boardT: "Trend hôm nay",
  junoHi: "Chào Lina! Hôm nay có ba trend đang hot. Gom cho chị mỗi trend một bộ sưu tập, rồi mình chụp quảng cáo nhé.",
  junoHi2: "Lina ơi, ngày mới trend mới. Mình đi bán chút lấp lánh nào.",
  startBtn: "Bắt đầu ca",
  shiftTtl: "Ca làm thêm", shiftHi: "Lina ơi, vào ca thôi! Hôm nay ba trend: mỗi trend một bộ sưu tập, rồi mình chụp quảng cáo. Cấp việc {l}.", shiftN: "Ca {n}",
  shiftRules: "Mỗi trend là một bộ sưu tập 4 món. Chọn món hợp trend: đúng 3/4 là bộ đạt. Mỗi bộ đạt mở một màn chụp quảng cáo, mỗi màn xong được thưởng thêm vào lương ca.",
  shiftBonus: "Thưởng quảng cáo", shiftOut: "Tan ca", shiftSay: "Cảm ơn em hôm nay nha! Lương chị gửi qua điện thoại rồi.",
  rules: "Mỗi trend là một bộ sưu tập 4 món. Chọn món hợp trend: đúng 3/4 là bộ đạt. Mỗi bộ đạt mở một màn chụp quảng cáo (lật hình tìm cặp). Lương: 50 xu mỗi ngày, mỗi màn quảng cáo xong thêm 50, xong cả 3 màn thưởng thêm 30.",
  colN: "Bộ sưu tập {a}/{b}",
  ask: "{c} nào hợp {t}?",
  right: "Đúng rồi! Món này hợp.", wrong: "Chưa đúng lắm. Món hợp là:",
  passT: "Bộ sưu tập đạt!", failT: "Bộ sưu tập chưa đạt…", gotN: "Đúng {a}/{b}",
  passSay: "Xinh ghê. Bộ này lên quảng cáo nha!", failSay: "Gần được rồi, mà chưa ra trend lắm. Qua bộ sau nào!",
  next: "Tiếp", toStudio: "Sang phòng chụp", noAds: "Hôm nay chưa bộ nào đạt. Lần này chỉ có lương ngày thôi.",
  adN: "Chụp quảng cáo {a}/{b}", missLeft: "Lượt sai còn", pairsLeft: "Cặp",
  studioHint: "Lật hai thẻ một lần. Tìm hết các cặp giống nhau trước khi hết lượt sai.",
  adWin: "Tách! Xong quảng cáo ✨", adLose: "Hết lượt sai… quảng cáo này hỏng rồi.",
  sumT: "Hết ca", sumSay: "Hôm nay em làm tốt lắm. Lương của em đây.",
  sumCols: "Bộ sưu tập đạt", sumAds: "Quảng cáo xong", wage: "Lương ngày", commission: "Hoa hồng quảng cáo", bonus: "Thưởng đủ 3 màn", total: "Tổng",
  nextDay: "Sang ngày mới", lvUp: "Lên cấp! Cấp {n}", best: "Ngày nhiều xu nhất!",
  lvNote: { 2: "Tiệm có thêm đồ hiếm.", 3: "Trend khó hơn: hai nhãn cùng lúc. Mỗi màn 8 cặp.", 4: "Ít lượt sai hơn.", 5: "Tiệm có đồ rất hiếm. Mỗi màn 10 cặp." },
  xpTo: "{a}/{b} quảng cáo nữa lên cấp", xpMax: "Cấp cao nhất",
  back: "Quay lại", saveBk: "Lưu file sao lưu", openBk: "Mở file sao lưu", home: "Mini Corner", lang: "Ngôn ngữ: VI", sfxOn: "Tiếng: bật", sfxOff: "Tiếng: tắt", musOn: "Nhạc: bật", musOff: "Nhạc: tắt",
  menuInfo: "Ngày {d} · {c} xu · đã xong {x} quảng cáo.",
  bkInfo: "Lưu tiệm thành file (cất trong Tệp hoặc iCloud). Lỡ máy mất ván thì mở file là lấy lại hết.",
  bkFile: "Đã lưu file sao lưu", bkSaved: "Đã sao lưu", bkBad: "File này không phải file sao lưu Lumi Sparkle.",
  bkQ: "Mở bản sao lưu này?", bkP: "Ngày {d} · {c} xu. Ván trên máy này sẽ bị thay.", bkYes: "Ừ, dùng bản sao lưu", no: "Thôi", bkOpened: "Đã mở bản sao lưu",
  cornerBtn: "Nâng cấp & trang trí", hintT: "Juno ghi: không phải món này",
  corner: { title: "Nâng cấp & trang trí", done: "Về tiệm", tabDecor: "Trang trí", tabUp: "Nâng cấp", buy: "Mua", using: "Đang dùng", owned: "Đã có", ownedUp: "Đã có",
    lockLv: "Cấp {n}", needLv: "Cấp {n} mới mua được.", needCoins: "Còn thiếu {c} xu.", bought: "Mua rồi! Chị Juno khen tiệm lên đời hẳn.",
    hint: "Chạm vào một chỗ trong tiệm hoặc chọn trong danh sách. Ướm thử trước rồi hãy mua.", hintUp: "Nâng cấp giúp quiz và màn chụp quảng cáo dễ hơn, hoặc mỗi màn được thêm xu.",
    slots: { wall: "Tường", floor: "Sàn", lamp: "Đèn", sign: "Bảng hiệu", plant: "Cây", rug: "Thảm" },
    names: { camera: "Máy ảnh mới", lookbook: "Sổ tay trend", softbox: "Đèn studio", ledBoard: "Màn LED",
      wallMint: "Sọc bạc hà", wallPink: "Tim hồng", wallLav: "Chấm bi tím", wallNight: "Trời sao",
      floorHoney: "Gỗ mật ong", floorCheck: "Caro tím", floorTerrazzo: "Đá mài",
      lampStar: "Đèn ngôi sao", lampGlobe: "Đèn cầu kính", lampMoon: "Đèn mặt trăng", lampDisco: "Bóng disco",
      signLav: "Bảng tím", signPink: "Bảng hồng", signMint: "Bảng bạc hà", signNeon: "Bảng neon",
      plantNone: "Chưa có cây", plantMonstera: "Trầu bà lá xẻ", plantCactus: "Xương rồng tim", plantPalm: "Cây cọ nhỏ",
      rugNone: "Chưa có thảm", rugLav: "Thảm chấm tím", rugStar: "Thảm ngôi sao", rugCheck: "Thảm caro Y2K" },
    desc: { camera: "Màn chụp quảng cáo được sai thêm 2 lần.", lookbook: "Mỗi câu quiz gạch sẵn giúp cậu 1 món sai.",
      softbox: "Đầu mỗi màn chụp, mọi thẻ lộ mặt 1,5 giây.", ledBoard: "Mỗi màn quảng cáo xong thêm 10 xu." } },
  midShift: "Ca hôm nay sẽ làm lại từ đầu.",
};

export const DICTS = { en, vi };
let lang = "en";
try { const s = localStorage.getItem(LKEY); if (LANGS.includes(s)) lang = s; } catch (e) {}
export const getLang = () => lang;
// chế độ ca bên Fashionista: theo ngôn ngữ Fashionista, không ghi đè lựa chọn ngôn ngữ của game nhỏ
export function useLang(l) { lang = LANGS.includes(l) ? l : lang; }
export function setLang(l) { lang = LANGS.includes(l) ? l : "en"; try { localStorage.setItem(LKEY, lang); } catch (e) {} }
export function tr(k, vars) {
  let v = k.split(".").reduce((o, p) => (o == null ? o : o[p]), DICTS[lang]);
  if (v == null) v = k.split(".").reduce((o, p) => (o == null ? o : o[p]), en);
  if (typeof v !== "string" || !vars) return v;
  return v.replace(/\{(\w+)\}/g, (_, n) => (vars[n] != null ? vars[n] : ""));
}
