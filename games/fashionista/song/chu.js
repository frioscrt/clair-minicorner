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
