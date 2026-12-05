// Hộp thư. Phiên 1: thư chào và mẹo theo ngày. Sự kiện có lựa chọn và deal nhãn hàng (Phiên 3) ở events.js.
import { DAY_MAIL, UNLOCK_MAIL } from "./noi-dung.js";

export function mailForDay(state) {
  const m = DAY_MAIL[state.day];
  if (!m) return;
  state.inbox.unshift({ id: state.nextId++, day: state.day, from: m.from, title: m.title,
    body: m.body.replaceAll("{name}", state.name), read: false });
}
// Số trên icon Tin nhắn: tin chưa đọc + tin sự kiện chưa trả lời (đọc rồi vẫn đếm tới khi trả lời).
export const unread = state => state.inbox.filter(m => !m.read || (m.ev && !m.ans && !m.expired)).length;

// Tới mốc follower thì Innex nhắn báo mở loại bài mới (mỗi loại một lần).
export function checkUnlocks(state) {
  state.unlocked ||= [];
  for (const [k, m] of Object.entries(UNLOCK_MAIL)) {
    if (state.followers < m.at || state.unlocked.includes(k)) continue;
    state.unlocked.push(k);
    state.inbox.unshift({ id: state.nextId++, day: state.day, from: m.from, title: m.title, body: m.body, read: false });
  }
}
