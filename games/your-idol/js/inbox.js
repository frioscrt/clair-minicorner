// Hộp thư. Phiên 1: thư chào và mẹo theo ngày. Sự kiện có lựa chọn và deal nhãn hàng (Phiên 3) ở events.js.
import { DAY_MAIL, UNLOCK_MAIL, RANKS, RANK_PERKS, RANK_UI } from "./noi-dung.js";
import { fmt } from "./followers.js";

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
  // Lên hạng (Phiên 4): ghi lại để màn kết quả báo; từ Micro trở lên Innex nhắn thư (dưới đó đã có thư mở video/live).
  const idx = RANKS.reduce((a, r, i) => state.followers >= r.at ? i : a, 0);
  state.rankMax ??= idx;
  while (state.rankMax < idx) {
    const r = RANKS[++state.rankMax];
    state.rankUp = r.name;
    if (r.at >= 10000) {
      const o = { rank: r.name, name: state.name, f: fmt(r.at), perk: (RANK_PERKS[r.name] || "").toLowerCase() };
      const fill = t => t.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");
      state.inbox.unshift({ id: state.nextId++, day: state.day, from: "Innex", title: fill(RANK_UI.mailTitle), body: fill(RANK_UI.mailBody), read: false });
    }
  }
}
