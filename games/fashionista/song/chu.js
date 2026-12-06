// Chữ trong game, hai thứ tiếng (Clair chốt 05/12: mặc định tiếng Anh, có nút đổi sang tiếng Việt;
// tên 514 món đồ giữ tiếng Anh). Thêm chữ mới: thêm cùng một khoá vào cả en và vi.
export const LANGS = ["en", "vi"];
const LKEY = "fashionista:lang";

const en = {
  wardrobe: "Wardrobe", menu: "Menu", day: "Day {n}",
  hint: "Tap the floor to walk · tap the wardrobe to dress up · tap the bed to sleep",
  roomLabel: "Lina's apartment. Tap the floor to walk, the wardrobe to dress up, the bed to sleep.",
  rotateT: "Turn your device sideways", rotateS: "Fashionista plays in landscape.",
  saveLook: "Save look", surprise: "Surprise me", undo: "Undo", done: "Done ✓",
  face: "Face", closet: "My closet", none: "None", colour: "Colour", skin: "Skin", eyes: "Eyes",
  col0: "Main colour", col1: "Second colour", col2: "Details",
  tuckIn: "Tuck in", untuck: "Untuck",   // dành cho nút đóng thùng (luồng việc khác làm phần lớp áo)
  closetEmpty: "Saved looks show up here. Tap \"Save look\" to keep the outfit Lina is wearing.",
  closetFull: "Closet is full: delete a look first", savedLook: "Saved to My closet", removedLook: "Look removed", wearing: "Wearing this look",
  wearLook: "Wear look {n}", delLook: "Delete look {n}",
  bedtime: "Bedtime", sleepQ: "Go to sleep?", sleepP: "It's {t}. Lina will wake up at {w}{tmr}.", tomorrow: " tomorrow",
  sleep: "Sleep", notYet: "Not yet", morning: "Good morning!", morningDay: "Good morning! Day {n} in Port Lumi",
  vanity: ["Looking cute today!", "Hair: perfect.", "Ready for Port Lumi!", "Cute outfit, Lina!"],
  winNight: "The stars are out over Port Lumi.", winMorning: "What a sunny morning!", winDay: "Perfect weather for a walk.", winEve: "The sunset is so pretty.",
  back: "Back to Lina", saveBk: "Save backup file", openBk: "Open backup file", allItems: "All items", home: "Mini Corner",
  lang: "Language: EN", paused: "Time is paused",
  bkInfo: "Save Lina's game as a file (keep it in Files or iCloud). If the device loses the game, open the file to get everything back.",
  bkNone: "No backup yet.", bkToday: "Last backup: today.", bkYest: "Last backup: yesterday.", bkDays: "Last backup: {n} days ago.", bkOld: " Time for a new one.",
  bkSaved: "Backup saved", bkFile: "Backup file saved", bkBad: "This is not a Fashionista backup file.",
  bkTitle: "Backup", bkQ: "Open this backup?", bkP: "Day {d}, {t} · {n} saved look(s).", bkWarn: "The game on this device will be replaced by the backup.",
  bkYes: "Yes, use the backup", no: "No", bkOpened: "Backup opened",
  // Mốc 2: lịch
  wd: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  wdLong: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  seasons: ["Spring", "Summer", "Autumn", "Winter"],
  dateShort: "{w} · {s} {d}", dateLong: "{w}, {s} {d} · Year {y}",
  calendar: "Calendar", yearSeason: "{s} · Year {y}", today: "Today",
  evToday: "Today: {e}!", evTomorrow: "Tomorrow: {e}", evIn: "{e} in {n} days",
  ev: { newYear: "Lunar New Year", beachDay: "Beach Day", halloween: "Halloween", christmas: "Christmas" },
  evGreet: { newYear: "Happy Lunar New Year!", beachDay: "It's Beach Day!", halloween: "Happy Halloween!", christmas: "Merry Christmas!" },
  newSeason: "{s} is here!",
  coins: "Coins", coinsN: "{n} coins", ownedN: "{n}/{all} items",
  rarity: { common: "Common", rare: "Rare", super: "Super rare" },
  giftTitle: "Morning gift", giftCoins: "+{n} coins", giftItem: "A new item for your wardrobe!",
  giftNext: "Sunday's gift is a new item.", giftAll: "You already own every item, so here are coins!", yay: "Yay!",
  moreItems: "More items come in the Sunday gift 🎁",
  winSeason: { spring: "Cherry blossoms everywhere!", summer: "So sunny and warm!", autumn: "The leaves are turning gold.", winter: "Snow is falling outside." },
  // Mốc 3: ra phố, cửa hàng
  hint: "Tap the floor to walk · tap the wardrobe to dress up · tap the bed to sleep · tap the door to go out",
  hintStreet: "Tap to walk · tap people to chat · tap the boutique to shop · tap the blue door to go home · the sign leads to Maple Lane",
  streetLabel: "A street in Port Lumi. Tap to walk, the boutique to shop, the blue door to go home.",
  goHome: "Home", goingOut: "Off to Port Lumi!", backHome: "Home sweet home",
  cafeT: ["Mmm, fresh croissants…", "The café smells amazing.", "So cozy in here…"],
  benchT: ["What a lovely view of the sea.", "A little rest on the bench.", "The sea breeze feels nice."],
  seaT: ["Port Lumi's sea is so blue!", "I can see a sailboat!"],
  closedT: "The boutique is closed. It opens at {t}.",
  shop: "Lumi Boutique", shopToday: "Today's style: {th}", leave: "Leave", buy: "Buy · {p}", owned: "Owned",
  needMore: "Need {n} more", bought: "Bought {name}! It's in your wardrobe now.", wearIt: "Wear it ✓", wearNow: "Wearing it now!",
  tapItem: "Tap an item to try it on.", shopNote: "New items every morning · open {o}–{c}",
  shopLabel: "Lumi Boutique. Tap an item to try it on, then buy it with coins.",
  // Mốc 4: NPC
  friends: "Friends", notMet: "Not met yet", likesT: "Likes {s}", usually: "Usually at",
  friendsP: "Talk to people around Port Lumi once a day to become friends. Wear their style for an extra ♥.",
  wkdays: "Mon–Sat", sundays: "Sun",
  places: { cafe: "the café", bench: "the park bench", sea: "the seaside", park: "the park", shopFront: "outside Lumi Boutique", shop: "inside Lumi Boutique" },
  heartUp: "+{n} ♥ with {name}", chatWith: "Talk to {name}", npcGone: "{name} has gone for now.",
  hearts: "Friendship",
  styleName: { casual: "Casual", cute: "Cute", vintage: "Vintage", y2k: "Y2K", office: "Office", boho: "Boho", elegant: "Elegant", sporty: "Sporty", street: "Street" },
  theme: { date: "Date", interview: "Interview", beach: "Beach day", party: "Party", school: "School", picnic: "Picnic", winter: "Winter", rainy: "Rainy day", concert: "Concert", wedding: "Wedding", halloween: "Halloween", holiday: "Holiday", travel: "Travel", sports: "Sports day" },
  // Đợt 1 nhiệm vụ: buổi chụp với Kai
  jobs: "Photo shoots", jobsP: "Kai the photographer hires Lina as a model. One shoot a day: find Kai around Port Lumi.",
  jobTitle: "Kai's photo shoot", jobTheme: "Theme: {th}", jobGo: "Let's shoot! 📷", jobLater: "Not now", jobRedo: "Or redo a shoot:",
  jobBar: "📷 {name} · wear things for \"{th}\"", jobFit: "{h}/{n} pieces fit", shoot: "📷 Shoot!", jobCancel: "✕ Cancel shoot",
  jobFitTip: "📷 = fits the theme", jobLocked: "Locked", jobNew: "New!", jobStars: "{n}/{all} ★",
  photoT: "Photo shoot", photoCoins: "+{n} coins", photoGift: "Bonus for 3 stars: {name}!", photoBonus: "Bonus for 3 stars: +{n} coins",
  photoFits: "{h} of {n} pieces fit \"{th}\"", photoBest: "Best photo", jobCancelled: "Shoot cancelled",
  jobHint: "Tap Kai on the street to do a photo shoot (once a day).", jobToday: "Today's shoot is done ✓",
  // Mốc 5: đồ đạc, Maple Lane, tiệm nội thất
  decorate: "Decorate", decoHint: "Tap a piece of furniture to change its style", decoDone: "Done ✓",
  decoPick: "Choose a style", decoOnly: "Only Cozy so far. Find more styles at Lumi Home on Maple Lane.", decoMore: "More styles at Lumi Home on Maple Lane",
  inUse: "In use", useIt: "Use it", changed: "Room updated!",
  slotName: { bed: "Bed", nightstand: "Bedside lamp", plant: "Plant", vanity: "Vanity", wardrobe: "Wardrobe", picture: "Painting", shelf: "Wall shelf", clock: "Wall clock", rug: "Rug", curtains: "Curtains" },
  setOf: "{n}/{all} pieces",
  hintLane: "Tap to walk · tap Lumi Home to shop for furniture · tap the sign to go back",
  laneLabel: "Maple Lane in Port Lumi. Tap to walk, Lumi Home to shop for furniture, the sign to go back.",
  toLane: "Off to Maple Lane!", toStreet: "Back on the main street",
  furni: "Lumi Home", furniP: "Buy a style, then tap \"Use it\" to put it in Lina's room. Change it any time with Decorate at home.",
  furniClosed: "Lumi Home is closed. It opens at {t}.", boughtF: "Bought! Tap \"Use it\" to put it in your room.",
  soon: ["This building is still closed…", "Coming soon! I wonder what it will be."],
  sayLamp: ["So warm and cozy."], sayPlant: ["Lina waters the plant.", "Growing nicely!"], sayPicture: ["Such a pretty painting."], sayClock: "It's {t}.",
  // Mốc 6: nhà riêng Maple House
  hintLane: "Tap to walk · tap Lumi Home to shop for furniture · the little house is for sale · tap the sign to go back",
  hintLaneOwn: "Tap to walk · tap Lumi Home to shop for furniture · tap Maple House to go home · tap the sign to go back",
  hintHouse: "Tap to walk · open closet to dress up · tap a mannequin to wear a saved look · yellow door = photo gallery · bed to sleep · green door to go out",
  houseLabel: "Lina's Maple House: dressing room, bedroom and garden. Tap to walk.",
  houseName: "Maple House", houseSale: "For sale on Maple Lane",
  houseP: "A little house of your own: a dressing room with mannequins, a bedroom you can decorate, and a garden. Lina keeps her apartment too, so she can sleep in either place.",
  housePrice: "Price", buyHouse: "Buy the house · {p}", houseSave: "Save up {n} more coins. Morning gifts help!",
  houseBought: "Maple House is yours!", welcomeHome: "Welcome home!", leaveHouse: "Off to Maple Lane!",
  soonRoom: { sewing: "The sewing room isn't ready yet. Coming soon!" },
  mirrorT: ["Full outfit check: cute!", "Lina twirls in front of the mirror.", "This look works!"],
  closetT: "Open closet",
  flowersT: { spring: "The tulips are blooming!", summer: "Sunflowers taller than Lina!", autumn: "Autumn flowers, so cozy.", winter: "Red winter berries under the snow." },
  birdT: ["A little bird is splashing in the water.", "Tweet tweet!"], swingT: ["Wheee!", "Lina swings for a while.", "The swing creaks happily."],
  mqEmpty: "Save looks in My closet and they'll show up on the mannequins.",
  mqTitle: "Look {n}", mqQ: "Wear this look?", mqWear: "Wear it", mqWorn: "Wearing look {n}!",
  // phòng trưng bày ảnh trong Maple House
  galleryLabel: "Lina's photo gallery: the best photo from each shoot with Kai. Tap a frame to look closer.",
  hintGallery: "Tap a frame to see the photo · gold frame = 3 stars · Kai's camera opens Photo shoots · yellow door to go back",
  toGallery: "Lina's gallery!", leaveGallery: "Back to the dressing room",
  galTitle: "Frame {n}", galDay: "shot on {d}", galWear: "Wear this look", galWorn: "Wearing the {name} look!",
  galMore: "Shoot it again with Kai to get a shinier frame: silver for 2 stars, gold for 3.",
  galEmpty: "No photo yet. Ask Kai for the {name} shoot!", galLocked: "A mystery frame… get stars in earlier shoots to unlock it.",
  furniHouse: "Buy a style, then use Decorate at home to put it in the apartment or Maple House.",
  boughtFH: "Bought! Use Decorate at home to put it in.",
};
const vi = {
  wardrobe: "Tủ đồ", menu: "Menu", day: "Ngày {n}",
  hint: "Chạm sàn để đi · chạm tủ để thay đồ · chạm giường để ngủ",
  roomLabel: "Căn hộ của Lina. Chạm sàn để đi, chạm tủ để thay đồ, chạm giường để ngủ.",
  rotateT: "Xoay ngang máy nhé", rotateS: "Fashionista chơi ở màn hình ngang.",
  saveLook: "Lưu bộ", surprise: "Ngẫu nhiên", undo: "Hoàn tác", done: "Xong ✓",
  face: "Gương mặt", closet: "Bộ đã lưu", none: "Không", colour: "Màu", skin: "Màu da", eyes: "Màu mắt",
  col0: "Màu chính", col1: "Màu phụ", col2: "Chi tiết",
  tuckIn: "Đóng thùng", untuck: "Thả áo",
  closetEmpty: "Bộ đồ đã lưu sẽ hiện ở đây. Bấm \"Lưu bộ này\" để giữ bộ Lina đang mặc.",
  closetFull: "Tủ đầy rồi, xoá bớt một bộ trước nhé", savedLook: "Đã lưu bộ này", removedLook: "Đã xoá bộ đồ", wearing: "Đã mặc bộ này",
  wearLook: "Mặc bộ {n}", delLook: "Xoá bộ {n}",
  bedtime: "Giờ ngủ", sleepQ: "Đi ngủ nhé?", sleepP: "Bây giờ là {t}. Lina sẽ dậy lúc {w}{tmr}.", tomorrow: " sáng mai",
  sleep: "Ngủ thôi", notYet: "Chưa", morning: "Chào buổi sáng!", morningDay: "Chào buổi sáng! Ngày {n} ở Port Lumi",
  vanity: ["Hôm nay xinh ghê!", "Tóc: hoàn hảo.", "Sẵn sàng ra phố rồi!", "Bộ này dễ thương quá!"],
  winNight: "Port Lumi đầy sao rồi.", winMorning: "Sáng nay nắng đẹp quá!", winDay: "Trời đẹp, đi dạo thôi.", winEve: "Hoàng hôn đẹp ghê.",
  back: "Về với Lina", saveBk: "Lưu file sao lưu", openBk: "Mở file sao lưu", allItems: "Xem cả kho", home: "Mini Corner",
  lang: "Ngôn ngữ: VI", paused: "Đồng hồ đang dừng",
  bkInfo: "Lưu ván của Lina thành một file (cất trong Tệp hoặc iCloud). Lỡ máy mất ván thì mở file này để lấy lại.",
  bkNone: "Chưa sao lưu lần nào.", bkToday: "Lần sao lưu gần nhất: hôm nay.", bkYest: "Lần sao lưu gần nhất: hôm qua.", bkDays: "Lần sao lưu gần nhất: {n} ngày trước.", bkOld: " Nên lưu lại bản mới.",
  bkSaved: "Đã sao lưu", bkFile: "Đã lưu file sao lưu", bkBad: "File này không phải file sao lưu của Fashionista.",
  bkTitle: "Sao lưu", bkQ: "Mở bản sao lưu này?", bkP: "Ngày {d}, {t} · {n} bộ đồ đã lưu.", bkWarn: "Ván trên máy này sẽ được thay bằng bản sao lưu.",
  bkYes: "Ừ, dùng bản này", no: "Không", bkOpened: "Đã mở bản sao lưu",
  wd: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
  wdLong: ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"],
  seasons: ["Xuân", "Hè", "Thu", "Đông"],
  dateShort: "{w} · {s}, ngày {d}", dateLong: "{w}, ngày {d} mùa {s} · Năm {y}",
  calendar: "Lịch", yearSeason: "Mùa {s} · Năm {y}", today: "Hôm nay",
  evToday: "Hôm nay là {e}!", evTomorrow: "Ngày mai: {e}", evIn: "{e}: còn {n} ngày",
  ev: { newYear: "Tết", beachDay: "Ngày hội biển", halloween: "Halloween", christmas: "Giáng sinh" },
  evGreet: { newYear: "Chúc mừng năm mới!", beachDay: "Hôm nay là ngày hội biển!", halloween: "Halloween vui vẻ!", christmas: "Giáng sinh an lành!" },
  newSeason: "Mùa {s} tới rồi!",
  coins: "Xu", coinsN: "{n} xu", ownedN: "{n}/{all} món",
  rarity: { common: "Thường", rare: "Hiếm", super: "Siêu hiếm" },
  giftTitle: "Quà buổi sáng", giftCoins: "+{n} xu", giftItem: "Món mới cho tủ đồ!",
  giftNext: "Quà Chủ nhật là một món đồ mới.", giftAll: "Lina có đủ đồ rồi, nên quà là xu nhé!", yay: "Yay!",
  moreItems: "Đồ mới sẽ đến trong quà Chủ nhật 🎁",
  winSeason: { spring: "Hoa anh đào nở khắp nơi!", summer: "Nắng ấm quá!", autumn: "Lá vàng hết rồi.", winter: "Ngoài trời có tuyết rơi." },
  // Mốc 3: ra phố, cửa hàng
  hint: "Chạm sàn để đi · chạm tủ để thay đồ · chạm giường để ngủ · chạm cửa để ra phố",
  hintStreet: "Chạm để đi · chạm người để trò chuyện · chạm cửa hàng để mua đồ · chạm cửa xanh để về nhà · biển chỉ đường dẫn sang Maple Lane",
  streetLabel: "Một con phố ở Port Lumi. Chạm để đi, chạm cửa hàng để mua đồ, chạm cửa xanh để về nhà.",
  goHome: "Về nhà", goingOut: "Ra phố thôi!", backHome: "Về tới nhà rồi",
  cafeT: ["Thơm mùi bánh sừng bò ghê…", "Quán cà phê thơm quá.", "Quán ấm cúng ghê…"],
  benchT: ["Ngắm biển đẹp ghê.", "Ngồi nghỉ chút xíu.", "Gió biển mát quá."],
  seaT: ["Biển Port Lumi xanh quá!", "Có thuyền buồm kìa!"],
  closedT: "Cửa hàng đóng cửa rồi. {t} mới mở.",
  shop: "Lumi Boutique", shopToday: "Style hôm nay: {th}", leave: "Ra ngoài", buy: "Mua · {p}", owned: "Đã có",
  needMore: "Thiếu {n} xu", bought: "Đã mua {name}! Món này nằm trong tủ đồ rồi.", wearIt: "Mặc luôn ✓", wearNow: "Đang mặc rồi!",
  tapItem: "Chạm vào món để mặc thử.", shopNote: "Mỗi sáng có đồ mới · mở cửa {o}–{c}",
  shopLabel: "Lumi Boutique. Chạm vào món để mặc thử rồi mua bằng xu.",
  // Mốc 4: NPC
  friends: "Bạn bè", notMet: "Chưa gặp", likesT: "Thích {s}", usually: "Thường ở",
  friendsP: "Mỗi ngày nói chuyện với mọi người ở Port Lumi một lần để thân hơn. Mặc đúng gu họ được thêm ♥.",
  wkdays: "T2–T7", sundays: "CN",
  places: { cafe: "quán cà phê", bench: "ghế công viên", sea: "bờ biển", park: "công viên", shopFront: "trước Lumi Boutique", shop: "trong Lumi Boutique" },
  heartUp: "+{n} ♥ với {name}", chatWith: "Nói chuyện với {name}", npcGone: "{name} đi mất rồi.",
  hearts: "Độ thân",
  styleName: { casual: "Thường ngày", cute: "Dễ thương", vintage: "Cổ điển", y2k: "Y2K", office: "Công sở", boho: "Boho", elegant: "Thanh lịch", sporty: "Thể thao", street: "Đường phố" },
  theme: { date: "Hẹn hò", interview: "Phỏng vấn", beach: "Đi biển", party: "Tiệc", school: "Đến trường", picnic: "Dã ngoại", winter: "Mùa đông", rainy: "Ngày mưa", concert: "Đi concert", wedding: "Đám cưới", halloween: "Halloween", holiday: "Lễ hội", travel: "Du lịch", sports: "Thể thao" },
  // Đợt 1 nhiệm vụ: buổi chụp với Kai
  jobs: "Buổi chụp ảnh", jobsP: "Kai, anh chàng nhiếp ảnh, thuê Lina làm mẫu. Mỗi ngày một buổi: đi tìm Kai quanh Port Lumi.",
  jobTitle: "Buổi chụp của Kai", jobTheme: "Đề: {th}", jobGo: "Chụp thôi! 📷", jobLater: "Để sau", jobRedo: "Hoặc chụp lại buổi cũ:",
  jobBar: "📷 {name} · mặc đồ hợp đề \"{th}\"", jobFit: "{h}/{n} món hợp đề", shoot: "📷 Chụp!", jobCancel: "✕ Huỷ buổi chụp",
  jobFitTip: "📷 = hợp đề", jobLocked: "Chưa mở", jobNew: "Mới!", jobStars: "{n}/{all} ★",
  photoT: "Ảnh chụp", photoCoins: "+{n} xu", photoGift: "Thưởng 3 sao: {name}!", photoBonus: "Thưởng 3 sao: +{n} xu",
  photoFits: "{h}/{n} món hợp đề \"{th}\"", photoBest: "Ảnh đẹp nhất", jobCancelled: "Đã huỷ buổi chụp",
  jobHint: "Chạm Kai trên phố để chụp ảnh (mỗi ngày một buổi).", jobToday: "Hôm nay chụp xong rồi ✓",
  // Mốc 5: đồ đạc, Maple Lane, tiệm nội thất
  decorate: "Trang trí", decoHint: "Chạm vào đồ đạc để đổi kiểu", decoDone: "Xong ✓",
  decoPick: "Chọn kiểu", decoOnly: "Mới có kiểu Cozy. Kiểu khác có bán ở Lumi Home, phố Maple Lane.", decoMore: "Thêm kiểu ở Lumi Home, phố Maple Lane",
  inUse: "Đang dùng", useIt: "Dùng", changed: "Phòng mới rồi!",
  slotName: { bed: "Giường", nightstand: "Đèn đầu giường", plant: "Chậu cây", vanity: "Bàn trang điểm", wardrobe: "Tủ quần áo", picture: "Tranh", shelf: "Kệ treo tường", clock: "Đồng hồ", rug: "Thảm", curtains: "Rèm" },
  setOf: "{n}/{all} món",
  hintLane: "Chạm để đi · chạm Lumi Home để mua nội thất · chạm biển chỉ đường để quay lại",
  laneLabel: "Phố Maple Lane ở Port Lumi. Chạm để đi, chạm Lumi Home để mua nội thất, chạm biển chỉ đường để quay lại.",
  toLane: "Sang phố Maple Lane!", toStreet: "Về phố chính rồi",
  furni: "Lumi Home", furniP: "Mua kiểu mới rồi bấm \"Dùng\" để đặt vào phòng Lina. Ở nhà bấm Trang trí để đổi lại lúc nào cũng được.",
  furniClosed: "Lumi Home đóng cửa rồi. {t} mới mở.", boughtF: "Mua rồi! Bấm \"Dùng\" để đặt vào phòng.",
  soon: ["Toà này còn đóng cửa…", "Sắp mở! Không biết sẽ là tiệm gì nhỉ."],
  sayLamp: ["Ấm cúng ghê."], sayPlant: ["Lina tưới cây.", "Cây lớn nhanh ghê!"], sayPicture: ["Tranh đẹp quá."], sayClock: "Bây giờ là {t}.",
  // Mốc 6: nhà riêng Maple House
  hintLane: "Chạm để đi · chạm Lumi Home để mua nội thất · ngôi nhà nhỏ đang rao bán · chạm biển chỉ đường để quay lại",
  hintLaneOwn: "Chạm để đi · chạm Lumi Home để mua nội thất · chạm Maple House để về nhà · chạm biển chỉ đường để quay lại",
  hintHouse: "Chạm để đi · chạm tủ mở để thay đồ · chạm ma-nơ-canh để mặc bộ đã lưu · cửa vàng = phòng trưng bày · giường để ngủ · cửa xanh để ra phố",
  houseLabel: "Nhà Maple House của Lina: phòng thay đồ, phòng ngủ và vườn. Chạm để đi.",
  houseName: "Maple House", houseSale: "Rao bán ở phố Maple Lane",
  houseP: "Một ngôi nhà nhỏ của riêng Lina: phòng thay đồ có ma-nơ-canh, phòng ngủ trang trí được, và một khu vườn. Căn hộ cũ vẫn giữ, Lina ngủ ở đâu cũng được.",
  housePrice: "Giá", buyHouse: "Mua nhà · {p}", houseSave: "Còn thiếu {n} xu. Quà mỗi sáng sẽ giúp cậu!",
  houseBought: "Maple House là của Lina rồi!", welcomeHome: "Về nhà rồi!", leaveHouse: "Ra phố Maple Lane!",
  soonRoom: { sewing: "Phòng may chưa xong. Sắp mở!" },
  mirrorT: ["Soi cả bộ: xinh!", "Lina xoay một vòng trước gương.", "Bộ này ổn áp!"],
  closetT: "Tủ mở",
  flowersT: { spring: "Tulip nở rồi!", summer: "Hướng dương cao hơn cả Lina!", autumn: "Hoa thu, ấm áp ghê.", winter: "Quả mọng đỏ dưới tuyết." },
  birdT: ["Một chú chim nhỏ đang tắm.", "Chíp chíp!"], swingT: ["Víuuu!", "Lina đu đưa một lúc.", "Xích đu kẽo kẹt vui tai."],
  mqEmpty: "Lưu bộ đồ vào Bộ đã lưu thì ma-nơ-canh sẽ mặc bộ đó.",
  mqTitle: "Bộ {n}", mqQ: "Mặc bộ này nhé?", mqWear: "Mặc luôn", mqWorn: "Đã mặc bộ {n}!",
  // phòng trưng bày ảnh trong Maple House
  galleryLabel: "Phòng trưng bày ảnh của Lina: ảnh đẹp nhất của mỗi buổi chụp với Kai. Chạm khung để xem kỹ.",
  hintGallery: "Chạm khung để xem ảnh · khung vàng = 3 sao · máy ảnh của Kai mở Buổi chụp · cửa vàng để quay lại",
  toGallery: "Phòng trưng bày của Lina!", leaveGallery: "Về phòng thay đồ",
  galTitle: "Khung {n}", galDay: "chụp ngày {d}", galWear: "Mặc lại bộ này", galWorn: "Đã mặc bộ của buổi {name}!",
  galMore: "Chụp lại với Kai để khung sáng hơn: 2 sao khung bạc, 3 sao khung vàng.",
  galEmpty: "Chưa có ảnh. Hỏi Kai buổi {name} nhé!", galLocked: "Khung bí ẩn… lấy sao ở các buổi trước để mở.",
  furniHouse: "Mua kiểu mới rồi về nhà bấm Trang trí để đặt vào căn hộ hoặc Maple House.",
  boughtFH: "Mua rồi! Về nhà bấm Trang trí để đặt vào.",
};
export const STRINGS = { en, vi };

let cur = "en";
try { const s = localStorage.getItem(LKEY); if (LANGS.includes(s)) cur = s; } catch (e) {}
export const lang = () => cur;
export function setLang(l) { if (!LANGS.includes(l)) return; cur = l; try { localStorage.setItem(LKEY, l); } catch (e) {} document.documentElement.lang = l; }
export function t(k, vars = {}) {
  let s = STRINGS[cur][k] ?? en[k] ?? k;
  if (typeof s === "string") for (const v in vars) s = s.replaceAll("{" + v + "}", vars[v]);
  return s;
}
// giờ: tiếng Anh 12 giờ (7:05 AM), tiếng Việt 24 giờ (19:05)
export function timeText(min) {
  const m = Math.floor(min), h = Math.floor(m / 60) % 24, mm = String(m % 60).padStart(2, "0");
  if (cur === "vi") return `${h}:${mm}`;
  return `${h % 12 === 0 ? 12 : h % 12}:${mm} ${h < 12 ? "AM" : "PM"}`;
}
export function backupNoteT(now, at) {
  if (!at) return t("bkNone");
  const d = Math.floor((now - at) / 864e5);
  return (d <= 0 ? t("bkToday") : d === 1 ? t("bkYest") : t("bkDays", { n: d })) + (d >= 7 ? t("bkOld") : "");
}
// ngày trong game ra chữ: "Mon · Spring 3" / "T2 · Xuân, ngày 3"; long thì kèm năm
import { dateOf } from "./lich.js";
export function dateText(day, long = false) {
  const d = dateOf(day);
  return t(long ? "dateLong" : "dateShort", { w: t(long ? "wdLong" : "wd")[d.weekday], s: t("seasons")[d.season], d: d.date, y: d.year });
}
