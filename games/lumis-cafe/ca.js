// Ca làm theo số khách (Clair chốt 06/12, như Lumi Boutique): không tính giờ, mỗi ngày đón đủ N khách là đóng cửa.
// Số khách mỗi ngày tăng theo cấp; cấp tính theo tổng khách đã phục vụ (ván cũ có sẵn số này nên không cần lên ván).
// Chỉ phép tính, không vẽ, không đọc ván: Fashionista dùng lại được cho ca làm thêm của Lina ở quán.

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
// ca mới: guests = số khách hôm nay
export const newShiftState = (guests) => ({ sec: 0, nextAt: FIRST_AT, total: guests, arrived: 0, closing: false });
// một nhịp: trả true nếu đúng lúc này mời thêm một khách vào (và tự đặt giờ khách kế)
export function arrivalTick(st, dt, inLine, r) {
  st.sec += dt;
  if (st.closing) return false;
  if (inLine === 0 && st.nextAt > st.sec + EMPTY_GAP) st.nextAt = st.sec + EMPTY_GAP;
  if (st.sec < st.nextAt) return false;
  if (inLine >= MAX_QUEUE) { st.nextAt = st.sec + FULL_RETRY; return false; }
  st.arrived++;
  if (st.arrived >= st.total) st.closing = true;   // khách cuối hôm nay đã vào
  else st.nextAt = st.sec + nextGap(r);
  return true;
}
