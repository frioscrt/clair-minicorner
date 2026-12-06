// Ván lưu của Lumi Sparkle: riêng, không đọc không ghi ván game khác.
// v1: { day: ca đang tới, coins, xp: tổng màn quảng cáo đã xong (ra cấp), cols: tổng bộ sưu tập đạt, best: ca nhiều xu nhất,
//       corner: { owned: [id đồ đã mua], decor: { chỗ: id đồ đang đặt } } (góc Nâng cấp & trang trí, danh mục ở goc.js) }
// Ván cũ chưa có corner thì coi như chưa mua gì.
// Ván chỉ ghi khi xong một ca; tắt game giữa ca thì ca đó làm lại từ đầu (cùng trend, cùng câu hỏi).
export const KEY = "lumi-sparkle";
export const BACKUP_AT = "lumi-sparkle:backup-at";
const n0 = (x, min = 0) => Math.max(min, Math.floor(+x || 0));
const cornerRaw = (c) => {
  const o = c && typeof c === "object" ? c : {}, d = o.decor && typeof o.decor === "object" ? o.decor : {};
  return { owned: Array.isArray(o.owned) ? o.owned.filter((x) => typeof x === "string") : [],
    decor: Object.fromEntries(Object.entries(d).filter(([, v]) => typeof v === "string")) };
};
export function makeSave(s = {}) {
  return { v: 1, day: n0(s.day, 1), coins: n0(s.coins), xp: n0(s.xp), cols: n0(s.cols), best: n0(s.best), corner: cornerRaw(s.corner) };
}
export const NEW_SAVE = makeSave({ day: 1 });
export function readSave(d) { return d && typeof d === "object" && d.v === 1 ? makeSave(d) : null; }
// cộng một ca: r = { cols: số bộ đạt, ads: số màn quảng cáo xong, pay: { total } }
export function endDay(save, r) {
  return makeSave({ ...save, day: save.day + 1, coins: save.coins + r.pay.total, xp: save.xp + r.ads, cols: save.cols + r.cols, best: Math.max(save.best, r.pay.total) });
}
export function backupName(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `lumi-sparkle-backup-${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}.json`;
}
export const backupText = (save) => JSON.stringify({ game: "lumi-sparkle", ...save }, null, 1);
export function parseBackup(text) {
  try { const d = JSON.parse(text); return d && d.game === "lumi-sparkle" ? readSave(d) : null; } catch (e) { return null; }
}
