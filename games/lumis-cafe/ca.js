// Ca làm theo số khách (Clair chốt 06/12, như Lumi Boutique): không tính giờ, mỗi ngày đón đủ N khách là đóng cửa.
// Số khách mỗi ngày tăng theo cấp; cấp tính theo tổng khách đã phục vụ (ván cũ có sẵn số này nên không cần lên ván).
// Chỉ phép tính, không vẽ, không đọc ván: Fashionista dùng lại được cho ca làm thêm của Lina ở quán.
import { levelOf as juiceLevel } from "./nuoc-ep.js";

// cấp 1 = 6 khách, mỗi cấp +2, tối đa 14 ở cấp 5. "at" = tổng khách đã phục vụ để lên cấp đó (tớ đặt tạm, Clair chỉnh ở đây).
export const LEVELS = [
  { at: 0, guests: 6 },
  { at: 20, guests: 8 },
  { at: 50, guests: 10 },
  { at: 90, guests: 12 },
  { at: 140, guests: 14 },
];
export function levelOf(served = 0) {
  let i = 0;
  while (i + 1 < LEVELS.length && served >= LEVELS[i + 1].at) i++;
  const next = LEVELS[i + 1] || null;
  return { level: i + 1, guests: LEVELS[i].guests, from: LEVELS[i].at, to: next ? next.at : null };
}

// khách tới: khách đầu sau 2 giây, sau đó cách nhau 9–16 giây; hàng tối đa 3 người.
// Quầy trống thì khách kế tới trong vòng 3 giây, khỏi đứng không.
export const FIRST_AT = 2, MAX_QUEUE = 3, EMPTY_GAP = 3, FULL_RETRY = 2;
export const nextGap = (r) => 9 + r() * 7;
// nhịp khách của quán Mira; quầy nước ép có nhịp riêng chậm hơn (PACE trong nuoc-ep.js)
export const CAFE_PACE = { first: FIRST_AT, maxQ: MAX_QUEUE, empty: EMPTY_GAP, retry: FULL_RETRY, gap: nextGap };
// ca mới: guests = số khách hôm nay
export const newShiftState = (guests, pace = CAFE_PACE) => ({ sec: 0, nextAt: pace.first, total: guests, arrived: 0, closing: false });
// một nhịp: trả true nếu đúng lúc này mời thêm một khách vào (và tự đặt giờ khách kế)
export function arrivalTick(st, dt, inLine, r, pace = CAFE_PACE) {
  st.sec += dt;
  if (st.closing) return false;
  if (inLine === 0 && st.nextAt > st.sec + pace.empty) st.nextAt = st.sec + pace.empty;
  if (st.sec < st.nextAt) return false;
  if (inLine >= pace.maxQ) { st.nextAt = st.sec + pace.retry; return false; }
  st.arrived++;
  if (st.arrived >= st.total) st.closing = true;   // khách cuối hôm nay đã vào
  else st.nextAt = st.sec + pace.gap(r);
  return true;
}

// ---------- chế độ ca (Fashionista 3.3c): Lina làm thêm ở quán của Mira ----------
// Cấp việc của Lina (lưu bên Fashionista, tính bằng levelOf ở trên theo tổng khách Lina đã phục vụ) quyết định món phải pha:
// cấp 1 ba món gốc · cấp 2 thêm socola nóng · cấp 3 thêm trà sữa · cấp 4+ thêm tủ bánh. Mã món mở như UNLOCKS của mon.js.
export const SHIFT_UNLOCKS = [[], ["choco"], ["choco", "milktea"], ["choco", "milktea", "case"]];
export const shiftOwned = (level) => SHIFT_UNLOCKS[Math.max(1, Math.min(SHIFT_UNLOCKS.length, level)) - 1];
// đọc tham số chế độ ca trên địa chỉ: ?shift=1&served=..&n=..&lina=<json tóc/da/mắt>[&bar=juice]. Không phải chế độ ca thì null.
// bar=juice (Fashionista C3.3 phần 2): ca ở quầy nước ép của Coral trên Boho Beach, cấp + số khách theo nuoc-ep.js
export function shiftParams(search) {
  const q = new URLSearchParams(search);
  if (q.get("shift") !== "1") return null;
  const served = Math.max(0, Math.floor(+q.get("served") || 0)), n = Math.max(0, Math.floor(+q.get("n") || 0));
  let lina = null; try { lina = JSON.parse(q.get("lina") || "null"); } catch (e) {}
  const bar = q.get("bar") === "juice" ? "juice" : "cafe";
  const lv = bar === "juice" ? juiceLevel(served) : levelOf(served);
  return { bar, served, n, day: n + 1, level: lv.level, guests: lv.guests, owned: bar === "juice" ? [] : shiftOwned(lv.level), lang: q.get("lang") === "vi" ? "vi" : q.get("lang") === "en" ? "en" : null, lina: lina && typeof lina === "object" ? lina : null };
}
