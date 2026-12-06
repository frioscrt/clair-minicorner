// Ván lưu của Lumi Curl: riêng, không đọc không ghi ván game khác.
// v1: { day: ngày đang tới, coins, xp: tổng sao (ra cấp), served: tổng khách, best: ngày nhiều xu nhất }
// Ván ghi khi xong một ngày; tắt game giữa ngày thì ngày đó làm lại từ đầu.
export const KEY = "lumi-curl";
export const BACKUP_AT = "lumi-curl:backup-at";
export const V = 1;
const n0 = (x, min = 0) => Math.max(min, Math.floor(+x || 0));
export function makeSave(s = {}) {
  return { v: V, day: n0(s.day, 1), coins: n0(s.coins), xp: n0(s.xp), served: n0(s.served), best: n0(s.best) };
}
export const NEW_SAVE = makeSave({ day: 1 });
export function readSave(d) {
  if (!d || typeof d !== "object" || d.v !== 1) return null;
  return makeSave(d);
}
export function endDay(save, sum) {
  return makeSave({ ...save, day: save.day + 1, coins: save.coins + sum.total, xp: save.xp + sum.stars, served: save.served + sum.served, best: Math.max(save.best, sum.total) });
}
export function backupName(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `lumi-curl-backup-${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}.json`;
}
export const backupText = (save) => JSON.stringify({ game: "lumi-curl", ...save }, null, 1);
export function parseBackup(text) {
  try { const d = JSON.parse(text); return d && d.game === "lumi-curl" ? readSave(d) : null; } catch (e) { return null; }
}
export const daysSince = (now, at) => (at ? Math.floor((now - at) / 864e5) : null);
