// L.6 NPC có đời sống riêng (Clair chốt 08/12, làm cùng 5.3). Chỉ dữ liệu + phép tính, không vẽ (máy kiểm song/kiem-than.mjs).
// Không mô phỏng NPC tự quyết, không có điểm quan hệ giữa NPC tự đổi: mọi thứ ghi sẵn.
// - Sinh nhật: mỗi người một ngày trong năm game (mùa 0–3, ngày 1–7), tránh 4 ngày lễ. Hôm đó quà được nhân đôi điểm (món ghét vẫn −20),
//   nói chuyện lần đầu trong ngày thì họ nói câu sinh nhật; sáng hôm đó Lina tự nhắc nếu đã thân từ 3 tim.
// - Quan hệ ghi sẵn: chỉ để chọn câu thoại (thỉnh thoảng nhắc người kia, khi Lina đã gặp người kia).
// - Lịch riêng: mỗi người một dòng giờ thêm (SPECIAL ở song/npc.js), mở sau Chapter 3.
// - Hoa thích: dùng khi có vườn (L.7). Chưa có hoa trong game nên chưa hiện ở đâu.
// Ngày, cặp, hoa đều TẠM chờ Clair duyệt.
import { dateOf, EVENTS } from "./lich.js";

export const BIRTHDAY = {
  mira: { season: 0, date: 3 }, coral: { season: 0, date: 6 },
  willow: { season: 1, date: 2 }, kai: { season: 1, date: 6 },
  rose: { season: 2, date: 2 }, hazel: { season: 2, date: 5 },
  wren: { season: 3, date: 2 }, roxy: { season: 3, date: 3 }, audrey: { season: 3, date: 6 },
  bella: { season: 1, date: 7 },   // 10/12 TẠM
};
export const BIRTHDAY_X = 2;   // quà sinh nhật nhân đôi điểm
export const isBirthday = (id, day) => { const b = BIRTHDAY[id], d = dateOf(day); return !!b && b.season === d.season && b.date === d.date; };
export const birthdaysOn = (day) => Object.keys(BIRTHDAY).filter((id) => isBirthday(id, day));
export const clashes = () => Object.entries(BIRTHDAY).filter(([, b]) => EVENTS.some((e) => e.season === b.season && e.date === b.date)).map(([id]) => id);

// quan hệ: friend = thân, rival = kình. Câu thoại ở song/chu-doi-song.js (relLine[a][b]).
export const RELATIONS = [
  { a: "mira", b: "willow", kind: "friend" },
  { a: "coral", b: "willow", kind: "friend" },
  { a: "hazel", b: "wren", kind: "friend" },
  { a: "kai", b: "mira", kind: "friend" },
  { a: "audrey", b: "roxy", kind: "rival" },
];
export const relationsOf = (id) => RELATIONS.filter((r) => r.a === id || r.b === id).map((r) => ({ other: r.a === id ? r.b : r.a, kind: r.kind }));
// câu nhắc người kia: một người Lina đã gặp, xác suất 1/4 mỗi lần nói chuyện thường. r = hàm ngẫu nhiên (để máy kiểm cố định).
export function relMention(id, metIds, r = Math.random) {
  const list = relationsOf(id).filter((x) => metIds.includes(x.other));
  if (!list.length || r() >= 0.25) return null;
  return list[Math.floor(r() * list.length) % list.length];
}

// hoa thích (L.7 vườn hoa dùng): tên loại hoa TẠM, khớp với 6 loại hoa sẽ có ở vườn
export const FLOWER = { mira: "tulip", rose: "rose", kai: "sunflower", hazel: "lavender", wren: "cornflower", willow: "daisy", coral: "hibiscus", audrey: "lily", roxy: "orchid", bella: "rose" };
