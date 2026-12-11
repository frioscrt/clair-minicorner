// Nhãn của mỗi món: độ hiếm, style, hợp đề, có phải đồ khởi đầu không.
// Danh sách chữ dùng chung để trang kho lọc được và để sau này gắn cơ chế nhận đồ.
export const RARITY = { common: "Common", rare: "Rare", super: "Super rare" };
export const STYLES = {
  casual: "Casual", cute: "Cute", vintage: "Vintage", y2k: "Y2K", office: "Office", boho: "Boho",
  elegant: "Elegant", sporty: "Sporty", street: "Street", fantasy: "Fantasy", seasonal: "Seasonal",
  gothic: "Gothic", virtual: "Virtual",   // 11/12 (Clair chọn B): hộp quà Rozalium / Wavekat, chưa vào xu hướng ngày / tiệm (đợi phiên 2 vẽ đồ virtual)
};
export const THEMES = {
  date: "Date", interview: "Interview", beach: "Beach day", party: "Party", school: "School", picnic: "Picnic",
  winter: "Winter", rainy: "Rainy day", concert: "Concert", wedding: "Wedding", halloween: "Halloween",
  holiday: "Holiday", travel: "Travel", sports: "Sports day",
};
export function tag(rarity = "common", styles = [], themes = [], starter = false) {
  for (const s of styles) if (!STYLES[s]) throw new Error("style lạ: " + s);
  for (const s of themes) if (!THEMES[s]) throw new Error("đề lạ: " + s);
  return { rarity, styles, themes, starter };
}
