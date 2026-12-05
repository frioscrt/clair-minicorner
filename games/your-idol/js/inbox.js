// Hộp thư. Phiên 1: thư chào và mẹo theo ngày. Phiên 3 thêm sự kiện có lựa chọn và deal nhãn hàng ở đây.
import { DAY_MAIL } from "./noi-dung.js";

export function mailForDay(state) {
  const m = DAY_MAIL[state.day];
  if (!m) return;
  state.inbox.unshift({ id: state.nextId++, day: state.day, from: m.from, title: m.title,
    body: m.body.replaceAll("{name}", state.name), read: false });
}
export const unread = state => state.inbox.filter(m => !m.read).length;
