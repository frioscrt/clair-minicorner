// Ván lưu của Lumi Boutique: riêng, không đọc không ghi ván game khác (như Lumis Café).
// v1: { day: ca đang tới, coins, xp: tổng sao đã nhận (ra cấp), served: tổng khách, best: ca nhiều xu nhất }.
// Ván chỉ ghi khi xong một ca; tắt game giữa ca thì ca đó làm lại từ đầu.
export const KEY = "lumi-boutique";
export const BACKUP_AT = "lumi-boutique:backup-at";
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
// cộng một ca vừa xong vào ván
export function endDay(save, sum) {
  return makeSave({ ...save, day: save.day + 1, coins: save.coins + sum.total, xp: save.xp + sum.stars, served: save.served + sum.served, best: Math.max(save.best, sum.total) });
}

// ---------- sao lưu ra file / mở file (cách làm như Lumis Café, Sunny Farm) ----------
export function backupName(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `lumi-boutique-backup-${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}.json`;
}
export const backupText = (save) => JSON.stringify({ game: "lumi-boutique", ...save }, null, 1);
export function parseBackup(text) {
  try {
    const d = JSON.parse(text);
    if (!d || d.game !== "lumi-boutique") return null;
    return readSave(d);
  } catch (e) { return null; }
}
export const daysSince = (now, at) => (at ? Math.floor((now - at) / 864e5) : null);
