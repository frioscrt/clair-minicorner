// Giờ mở cửa / giờ có mặt (12/12, Clair: "giờ giấc NPC, tiệm… tự chơi tớ còn thấy khó"). Chỉ phép tính, không vẽ.
// Một "khung" = { from, to } (phút trong ngày). Dùng để: ghi giờ cụ thể lên dòng nhắc nhiệm vụ, chỉ bốc việc ngày còn làm kịp,
// và biết việc ngày nào đã lỡ giờ trong hôm nay.
import { dateOf } from "./lich.js";
import { OPEN, CLOSE } from "./cua-hang.js";
import { OPEN_RW, CLOSE_RW } from "./thi.js";
import { AU_OPEN, AU_CLOSE } from "./dau-gia.js";
import { CAFE_OPEN, CAFE_CLOSE } from "./trong-quan.js";
import { FW_OPEN, FW_CLOSE } from "./tuan-le.js";

const ALL = [{ from: 0, to: 24 * 60 }];
export const SHOPS = ["boutique", "homeshop", "shoeshop", "salon", "vclothes", "vshoes", "bclothes", "bshoes", "gclothes", "nclothes"];
// khung giờ của một chỗ trong ngày `day` (chỗ không có giờ thì cả ngày)
export function placeHours(place, day) {
  const wd = dateOf(day).weekday;
  if (SHOPS.includes(place)) return [{ from: OPEN, to: CLOSE }];
  if (place === "runway") return [{ from: OPEN_RW, to: CLOSE_RW }];
  if (place === "auction") return [{ from: AU_OPEN, to: AU_CLOSE }];
  if (place === "cafein") return [{ from: CAFE_OPEN, to: CAFE_CLOSE }];
  if (place === "wren") return wd === 0 ? [] : [{ from: 9 * 60, to: 18 * 60 }];   // thứ Hai chợ nghỉ (song/sap-vai.js isOpenWren)
  if (place === "fwhall") return wd === 6 ? [{ from: FW_OPEN, to: FW_CLOSE }] : [];   // chỉ Chủ nhật
  return ALL;
}
export const isAllDay = (w) => w.length === 1 && w[0].from <= 0 && w[0].to >= 24 * 60;
// gộp khung chồng / liền nhau, xếp theo giờ
export function merge(w) {
  const s = [...w].sort((a, b) => a.from - b.from), out = [];
  for (const x of s) { const l = out[out.length - 1]; if (l && x.from <= l.to) l.to = Math.max(l.to, x.to); else out.push({ ...x }); }
  return out;
}
// khung đang mở hoặc khung kế tiếp còn lại trong ngày tính từ phút `min`: { from, to, now } | null (hôm nay hết giờ)
export function nextWin(w, min) {
  for (const x of merge(w)) if (x.to > min) return { ...x, now: min >= x.from };
  return null;
}
// giờ đóng cuối cùng trong ngày (để xếp việc ngày: chỗ đóng sớm làm trước); không có khung thì -1
export const lastClose = (w) => (w.length ? Math.max(...w.map((x) => x.to)) : -1);
// còn kịp làm trong hôm nay không (còn ít nhất `need` phút trong một khung, mặc định 20)
export function stillOpen(w, min, need = 20) {
  return merge(w).some((x) => x.to - Math.max(min, x.from) >= need);
}
