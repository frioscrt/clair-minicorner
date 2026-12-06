// Mùa 60 ngày, các kết thúc, bộ sưu tập kết thúc, thưởng chơi lại (Phiên 5). Chữ ở js/data/ket-thuc-vi.js.
// Ván lưu: s.ended = { id, day, seen, isNew } (kết thúc đang chờ hiện) · s.endings = [id đã gặp ở tài khoản này]
//          s.over = true khi mùa đã khép (đã qua ngày 60 hoặc đã xong Chương 4) · s.grind = số ngày cày hết năng lượng liền
// Bộ sưu tập lưu riêng (không mất khi chơi lại): minicorner-yourIdol-endings = { id: { n, day, handle } }
import { ENDINGS, ENDING_ORDER, ENDING_RULES as R } from "./noi-dung.js";

export const ALBUM_KEY = "minicorner-yourIdol-endings";

export function loadAlbum() { try { return JSON.parse(localStorage.getItem(ALBUM_KEY)) || {}; } catch (e) { return {}; } }
function saveAlbum(a) { try { localStorage.setItem(ALBUM_KEY, JSON.stringify(a)); } catch (e) {} }
export const albumCount = (a = loadAlbum()) => ENDING_ORDER.filter(id => a[id]).length;

// Kết thúc theo chỉ số (hết ngày 60, hoặc lời phát biểu "kể thật" ở đêm trao giải).
export function statsEnding(s) {
  if (s.followers >= R.starF && s.rep >= R.starRep) return "quocdan";
  if (s.brand?.alive && s.money >= R.bossMoney) return "bachu";
  if (s.followers >= R.dramaF && s.rep < R.dramaRep) return "drama";
  return "danglen";
}

// Ghi một kết thúc. Mỗi kết thúc chỉ tính một lần cho mỗi tài khoản.
export function endWith(s, id) {
  if (!ENDINGS[id] || (s.endings ||= []).includes(id)) return false;
  s.endings.push(id);
  const a = loadAlbum(), isNew = !a[id];
  a[id] = a[id] ? { ...a[id], n: a[id].n + 1 } : { n: 1, day: s.day, handle: s.handle };
  saveAlbum(a);
  s.ended = { id, day: s.day, seen: false, isNew };
  return true;
}

// Gọi mỗi tối (trong sleep, trước khi sang ngày): cày liên tục, tẩy chay, hết mùa.
export function seasonNight(s) {
  const rested = s.energy > 0 || s.today?.outing;
  s.grind = rested ? 0 : (s.grind || 0) + 1;
  if (s.grind >= 5) s.mood = Math.max(0, s.mood - Math.min(12, 3 * (s.grind - 4)));
  s.burn = s.mood <= R.burnMood; // tâm trạng tối nay (trước khi ngủ hồi lại) chạm đáy thì sáng mai bạn thân nhắn
  if (s.rep <= 0) endWith(s, "taychay");
  // Hết mùa. Đang tuần bình chọn (Chương 4) thì chờ đêm trao giải.
  if (s.day >= R.season && !s.over && !(s.vote && !s.vote.done)) { s.over = true; if (!s.ended || s.ended.seen) endWith(s, statsEnding(s)) || endWith(s, "danglen"); }
}

// Sáng nay có tin "cậu ổn không" của bạn thân không (tối qua tâm trạng chạm đáy). Trả về id sự kiện hoặc null.
export function burnoutDue(s) {
  if (!s.burn || (s.endings || []).includes("chill")) return null;
  s.burn = false;
  const last = s.evSeen?.["kt-met"];
  if (last != null && s.day - last < R.burnGap) return null;
  return "kt-met";
}

// Chơi tiếp tài khoản này sau màn kết thúc.
export function keepPlaying(s) {
  const id = s.ended?.id;
  if (id === "taychay") s.rep = 15;
  if (id === "chill") s.mood = 70;
  if (["quocdan", "drama", "bachu", "chill"].includes(id) && s.chap?.[4]) s.over = true; // xong chương cuối là khép mùa
  if (s.ended) s.ended.seen = true;
}

// Thưởng chơi lại: giữ một nửa phần cấp kỹ năng đã lên (cấp 7 → 4, cấp 10 → 5).
export function bonusSkills(s) {
  return Object.fromEntries(Object.entries(s.skills).map(([k, lv]) => [k, 1 + Math.floor((lv - 1) / 2)]));
}
