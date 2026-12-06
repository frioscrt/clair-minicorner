// Ván lưu của Lumis Café: riêng, không đọc không ghi ván game khác (Clair chốt 06/12: game nhỏ ghi phần của nó).
// v1 (Mốc 1): { day: ngày đang tới, coins, served: tổng khách đã phục vụ, best: ca nhiều xu nhất }.
// v2 (Mốc 2): thêm owned = các món đã mở bằng xu (mã trong UNLOCKS). Ván v1 tự lên v2 với owned rỗng.
// Cấp (số khách mỗi ngày, ca.js) tính từ served nên không cần trường mới: ván cũ vào là có cấp ngay.
// Góc Nâng cấp & trang trí: thêm corner = { owned: [id đồ đã mua], decor: { chỗ: id đồ đang đặt } } (danh mục ở goc.js).
// Ván cũ chưa có corner thì coi như chưa mua gì; vẫn là v2 vì chỉ thêm trường.
// Ván chỉ ghi khi đóng cửa xong một ca; tắt game giữa ca thì ca đó làm lại từ đầu.
export const KEY = "lumis-cafe";
export const BACKUP_AT = "lumis-cafe:backup-at";
export const V = 2;
import { UNLOCK_IDS } from "./mon.js";

const n0 = (x, min = 0) => Math.max(min, Math.floor(+x || 0));
const cornerRaw = (c) => {
  const o = c && typeof c === "object" ? c : {}, d = o.decor && typeof o.decor === "object" ? o.decor : {};
  return { owned: Array.isArray(o.owned) ? o.owned.filter((x) => typeof x === "string") : [],
    decor: Object.fromEntries(Object.entries(d).filter(([, v]) => typeof v === "string")) };
};
export function makeSave(s = {}) {
  const owned = UNLOCK_IDS.filter((u) => Array.isArray(s.owned) && s.owned.includes(u));
  return { v: V, day: n0(s.day, 1), coins: n0(s.coins), served: n0(s.served), best: n0(s.best), owned, corner: cornerRaw(s.corner) };
}
export const NEW_SAVE = makeSave({ day: 1 });

// đọc ván (từ máy hoặc từ file); không phải ván Lumis Café thì trả null
export function readSave(d) {
  if (!d || typeof d !== "object" || (d.v !== 1 && d.v !== 2)) return null;
  return makeSave(d);
}
// cộng một ca vừa xong vào ván
export function endDay(save, sum) {
  return makeSave({ ...save, day: save.day + 1, coins: save.coins + sum.total, served: save.served + sum.served, best: Math.max(save.best, sum.total) });
}

// ---------- sao lưu ra file / mở file (cách làm lấy từ Sunny Farm, như Fashionista) ----------
export function backupName(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `lumis-cafe-backup-${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}.json`;
}
export const backupText = (save) => JSON.stringify({ game: "lumis-cafe", ...save }, null, 1);
export function parseBackup(text) {
  try {
    const d = JSON.parse(text);
    if (!d || d.game !== "lumis-cafe") return null;
    return readSave(d);
  } catch (e) { return null; }
}
// số ngày từ lần sao lưu cuối (null = chưa từng)
export const daysSince = (now, at) => (at ? Math.floor((now - at) / 864e5) : null);
