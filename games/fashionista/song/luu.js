// Ván lưu chung của Fashionista (Mốc 1 cuộc sống).
// v1, v2: chỉ có { look, closet } của phòng thử đồ. v3 (Mốc 1): thêm life = { day, min, lastMorning }.
// v4 (Mốc 2): thêm coins (xu), owned (mã món đã có, "ô/tên"), freeAll (công tắc mở hết đồ).
// Đọc ván cũ thì giữ look và tủ look, đồng hồ bắt đầu từ 8:00 sáng ngày 1 (v1, v2);
// ván v1–v3 chưa có owned thì trả owned = null, người gọi tự tính từ đồ khởi đầu + look + tủ look (song/qua.js).
import { START, norm } from "./dong-ho.js";

export const KEY = "fashionista";
export const BACKUP_AT = "fashionista:backup-at";
export const V = 4;

export function makeSave(look, closet, life, extra = {}) {
  const t = norm(life);
  return {
    v: V, look, closet, life: { day: t.day, min: Math.round(t.min * 100) / 100, lastMorning: life?.lastMorning || 0 },
    coins: Math.max(0, Math.floor(+extra.coins || 0)), owned: [...(extra.owned || [])].sort(), freeAll: !!extra.freeAll,
  };
}

// Trả về { look, closet, life } hoặc null nếu không phải ván Fashionista. look/closet còn thô: người gọi tự migrateLook.
export function readSave(d) {
  if (!d || typeof d !== "object" || ![1, 2, 3, 4].includes(d.v)) return null;
  if (d.look != null && typeof d.look !== "object") return null;
  const life = d.v >= 3 && d.life ? { ...norm(d.life), lastMorning: +d.life.lastMorning || 0 } : { ...START, lastMorning: 0 };
  const owned = d.v >= 4 && Array.isArray(d.owned) ? d.owned.filter((c) => typeof c === "string") : null;
  return { look: d.look || null, closet: Array.isArray(d.closet) ? d.closet : [], life, coins: Math.max(0, Math.floor(+d.coins || 0)), owned, freeAll: !!d.freeAll };
}

// ---------- sao lưu ra file / mở file (cách làm lấy từ Sunny Farm) ----------
export function backupName(date = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `fashionista-backup-${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}.json`;
}
export const backupText = (save) => JSON.stringify({ game: "fashionista", ...save }, null, 1);

// đọc chữ trong file sao lưu; không đúng thì trả null
export function parseBackup(text) {
  try {
    const d = JSON.parse(text);
    if (d && d.game && d.game !== "fashionista") return null;
    return readSave(d);
  } catch (e) { return null; }
}

export function backupNote(now = Date.now(), at = 0) {
  if (!at) return "No backup yet.";
  const d = Math.floor((now - at) / 864e5);
  return `Last backup: ${d <= 0 ? "today" : d === 1 ? "yesterday" : d + " days ago"}${d >= 7 ? " · time for a new one" : ""}.`;
}
