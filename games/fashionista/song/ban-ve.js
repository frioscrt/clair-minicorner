// Chọn bản vẽ cho từng cảnh: bản cũ (vẽ trước 06/12/2026) hay bản vẽ lại theo luật vẽ chung.
// Clair dặn 06/12: giữ bản cũ, không xoá; mỗi cảnh Clair tự chọn giữ bản nào (Menu > Hình cảnh).
// Lưu riêng trên máy (như ngôn ngữ), không nằm trong ván lưu. Thêm cảnh vẽ lại = thêm một dòng vào SCENES.
const KEY = "fashionista:art";
export const SCENES = ["room", "furni", "street", "lane", "house", "sewing", "gallery", "photo", "small", "beach", "bshops", "map", "fw", "goffice", "neon", "auction"];   // room: tường, sàn, cửa, cửa sổ căn hộ · furni: 40 món nội thất (cả phòng ngủ Maple House) · street: phố chính · lane: Maple Lane · house: bên trong Maple House (06/12 tối, theo bộ ảnh tham khảo canh-2)
let cur = {};
try { cur = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
export const artOf = (scene) => cur[scene] === "old" ? "old" : "new";
export function setArt(scene, v) {
  if (!SCENES.includes(scene)) return;
  cur = { ...cur, [scene]: v === "old" ? "old" : "new" };
  try { localStorage.setItem(KEY, JSON.stringify(cur)); } catch (e) {}
}
export const artKey = () => SCENES.map(artOf).join(",");
